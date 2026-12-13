use crate::config_pickers::{agy_home_dir, mime_from_ext, new_file_dialog};
use crate::md5::md5_hex;
use futures_util::StreamExt;
use once_cell::sync::Lazy;
use regex::Regex;
use serde_json::{json, Map, Value};
use std::collections::{HashMap, HashSet};
use std::fs;
use std::path::PathBuf;
use std::sync::Arc;
use std::time::{Duration, Instant};
use tokio::io::AsyncWriteExt;
use tokio::sync::{broadcast, Mutex, RwLock};

static YM_HOST_RE: Lazy<Regex> = Lazy::new(|| Regex::new(r"<host>([^<]+)</host>").unwrap());
static YM_PATH_RE: Lazy<Regex> = Lazy::new(|| Regex::new(r"<path>([^<]+)</path>").unwrap());
static YM_TS_RE: Lazy<Regex> = Lazy::new(|| Regex::new(r"<ts>([^<]+)</ts>").unwrap());
static YM_S_RE: Lazy<Regex> = Lazy::new(|| Regex::new(r"<s>([^<]+)</s>").unwrap());
static SC_SCRIPT_RE: Lazy<Regex> =
    Lazy::new(|| Regex::new(r#"https://a-v2\.sndcdn\.com/assets/[0-9a-zA-Z_-]+\.js"#).unwrap());
static SC_CID_RE: Lazy<Regex> =
    Lazy::new(|| Regex::new(r#"client_id\s*[:=]\s*["']([a-zA-Z0-9]{20,40})["']"#).unwrap());
static SP_NEXT_RE: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r#"<script id="__NEXT_DATA__" type="application/json">([\s\S]*?)</script>"#).unwrap()
});
static SKY_ITEM_RE: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r#"(?s)<li class="__adv_list_track">(.*?)</li>"#).unwrap()
});
static SKY_URL_RE: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r#"data-url="([^"]+)""#).unwrap()
});
static SKY_TITLE_RE: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r#"class="playlist-name-title[^"]*"><a[^>]*>([^<]+)<"#).unwrap()
});
static SKY_ARTIST_RE: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r#"class="playlist-name-artist[^"]*"><a[^>]*>([^<]+)<"#).unwrap()
});
static SKY_DUR_RE: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r#"class="playlist-duration">([^<]+)<"#).unwrap()
});

fn norm_match_text(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut prev_space = true;
    for ch in s.to_lowercase().chars() {
        let mapped = match ch {
            'ё' => 'е',
            'a' => 'а',
            'c' => 'с',
            'e' => 'е',
            'h' => 'н',
            'k' => 'к',
            'm' => 'м',
            'o' => 'о',
            'p' => 'р',
            't' => 'т',
            'x' => 'х',
            'y' => 'у',
            other => other,
        };
        if mapped.is_alphanumeric() {
            out.push(mapped);
            prev_space = false;
        } else if !prev_space {
            out.push(' ');
            prev_space = true;
        }
    }
    out.trim().to_string()
}

fn title_matches_strict(cand_title: &str, want_title: &str) -> bool {
    let ct = norm_match_text(cand_title);
    let wt = norm_match_text(want_title);
    if wt.is_empty() || ct.is_empty() {
        return false;
    }
    if ct == wt {
        return true;
    }
    // Require target title to be contained in candidate (never accept "17" for "семнадцать ножевых"!)
    if wt.chars().count() >= 4 && ct.contains(&wt) {
        return true;
    }
    false
}

#[derive(Clone)]
pub struct ResolvedAudio {
    pub url: String,
    pub content_type: String,
    pub source: String,
    pub cached_at: Instant,
}

#[derive(Clone)]
pub struct MusicEngine {
    client: reqwest::Client,
    stream_port: Arc<RwLock<u16>>,
    resolved_cache: Arc<RwLock<HashMap<String, ResolvedAudio>>>,
    local_map: Arc<RwLock<HashMap<String, PathBuf>>>,
    sc_client_id: Arc<Mutex<Option<(String, Instant)>>>,
    sp_token_cache: Arc<Mutex<Option<(String, Instant)>>>,
    home_cache: Arc<Mutex<Option<(String, Value, Instant)>>>,
    in_flight_cache: Arc<Mutex<HashSet<String>>>,
    events_tx: broadcast::Sender<Value>,
}

impl MusicEngine {
    pub fn new(events_tx: broadcast::Sender<Value>) -> Self {
        let client = reqwest::Client::builder()
            .connect_timeout(Duration::from_secs(2))
            .timeout(Duration::from_secs(15))
            .user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
            .build()
            .expect("reqwest client");
        let eng = Self {
            client,
            stream_port: Arc::new(RwLock::new(0)),
            resolved_cache: Arc::new(RwLock::new(HashMap::new())),
            local_map: Arc::new(RwLock::new(HashMap::new())),
            sc_client_id: Arc::new(Mutex::new(None)),
            sp_token_cache: Arc::new(Mutex::new(None)),
            home_cache: Arc::new(Mutex::new(None)),
            in_flight_cache: Arc::new(Mutex::new(HashSet::new())),
            events_tx,
        };
        eng.seed_local_map();
        eng
    }

    pub fn prewarm_sc_probe(&self) {
        let me = self.clone();
        tokio::spawn(async move {
            let _ = me.get_sc_client_id().await;
        });
    }

    pub fn http_client(&self) -> reqwest::Client {
        self.client.clone()
    }

    pub async fn get_resolved_direct(&self, id: &str) -> Option<ResolvedAudio> {
        let r = self.resolved_cache.read().await.get(id).cloned()?;
        if r.content_type == "application/x-sc-hls-mp3"
            || r.content_type == "application/x-sc-hls-m4a"
        {
            return None;
        }
        Some(r)
    }

    pub fn spawn_background_cache(&self, id: String) {
        if self.find_local_or_cached_file(&id).is_some() {
            return;
        }
        let me = self.clone();
        tokio::spawn(async move {
            {
                let mut g = me.in_flight_cache.lock().await;
                if !g.insert(id.clone()) {
                    return;
                }
            }
            let _ = me.ensure_audio_file_for_playback(&id).await;
            me.in_flight_cache.lock().await.remove(&id);
        });
    }

    pub async fn set_port(&self, port: u16) {
        *self.stream_port.write().await = port;
    }

    fn lib_path() -> PathBuf {
        agy_home_dir().join("qusa-music-lib.json")
    }

    fn downloads_dir() -> PathBuf {
        agy_home_dir().join("qusa-music-downloads")
    }

    fn cache_dir() -> PathBuf {
        agy_home_dir().join("qusa-music-cache")
    }

    fn seed_local_map(&self) {
        let lib = self.load_library();
        if let Ok(mut g) = self.local_map.try_write() {
            for key in ["localTracks", "downloadedTracks"] {
                if let Some(arr) = lib.get(key).and_then(|v| v.as_array()) {
                    for item in arr {
                        if let (Some(id), Some(lp)) = (
                            item.get("id").and_then(|v| v.as_str()),
                            item.get("localPath").and_then(|v| v.as_str()),
                        ) {
                            let p = PathBuf::from(lp);
                            if p.is_file() {
                                g.insert(id.to_string(), p);
                            }
                        }
                    }
                }
            }
        }
    }

    pub fn load_library(&self) -> Value {
        let default_lib = json!({
            "favorites": [],
            "playlists": [],
            "recentlyPlayed": [],
            "downloadedTracks": [],
            "localTracks": [],
            "listenHistory": {},
            "tasteTrackSeeds": [],
            "eqPreset": "Плоский",
            "eqGains": [0, 0, 0, 0, 0, 0],
            "yandexToken": "",
            "spotifyConnected": false,
            "spotifyUserName": "",
            "spotifyUserAvatar": "",
            "spotifySpDc": "",
            "spotifyToken": ""
        });
        let raw = match fs::read_to_string(Self::lib_path()) {
            Ok(s) => s,
            Err(_) => return default_lib,
        };
        match serde_json::from_str::<Value>(&raw) {
            Ok(Value::Object(mut obj)) => {
                if let Value::Object(def_map) = default_lib {
                    for (k, v) in def_map {
                        obj.entry(k).or_insert(v);
                    }
                }
                Value::Object(obj)
            }
            _ => default_lib,
        }
    }

    pub fn save_library_patch(&self, patch: &Value) -> bool {
        let mut cur = match self.load_library() {
            Value::Object(m) => m,
            _ => Map::new(),
        };
        if let Value::Object(p) = patch {
            for (k, v) in p {
                if k == "yandexToken" {
                    let clean = v.as_str().map(Self::sanitize_ym_token).unwrap_or_default();
                    cur.insert(k.clone(), Value::String(clean));
                } else {
                    cur.insert(k.clone(), v.clone());
                }
            }
        }
        let dir = agy_home_dir();
        if fs::create_dir_all(&dir).is_err() {
            return false;
        }
        let json_str = serde_json::to_string_pretty(&Value::Object(cur)).unwrap_or_else(|_| "{}".into());
        fs::write(Self::lib_path(), json_str).is_ok()
    }

    pub fn built_in_eq_presets() -> Value {
        json!({
            "Плоский": [0, 0, 0, 0, 0, 0],
            "Басс+": [7.0, 5.0, 2.0, 0.0, -1.0, -1.5],
            "Вокал": [-2.0, 0.0, 3.5, 4.0, 2.0, 0.5],
            "Рок": [4.5, 2.5, -1.0, 2.0, 3.5, 4.0],
            "Спотифай": [3.0, 2.0, 0.5, 1.5, 2.5, 3.0],
            "Электро": [6.0, 4.0, -0.5, 2.0, 4.0, 5.5]
        })
    }

    pub async fn init_payload(&self) -> Value {
        let port = *self.stream_port.read().await;
        let zapret = check_zapret_running().await;
        json!({
            "ok": true,
            "library": self.load_library(),
            "builtInEqPresets": Self::built_in_eq_presets(),
            "zapretRunning": zapret,
            "streamBase": format!("http://127.0.0.1:{port}"),
        })
    }

    fn make_stream_url(&self, port: u16, id: &str) -> String {
        let enc = encode_uri(id);
        if port > 0 {
            format!("http://127.0.0.1:{port}/audio/{enc}")
        } else {
            format!("agy-theme://audio/{enc}")
        }
    }

    fn ym_cover_url(uri: Option<&str>, size: &str) -> String {
        let raw = match uri {
            Some(s) if !s.trim().is_empty() => s.trim(),
            _ => return String::new(),
        };
        let replaced = raw.replace("%%", size);
        if replaced.starts_with("http://") || replaced.starts_with("https://") {
            replaced
        } else {
            format!("https://{}", replaced.trim_start_matches('/'))
        }
    }

    fn format_dur(sec: u64) -> String {
        if sec == 0 {
            return "--:--".to_string();
        }
        format!("{}:{:02}", sec / 60, sec % 60)
    }

    fn map_ym_track(t: &Value) -> Option<Value> {
        let id_str = match t.get("id") {
            Some(Value::String(s)) if !s.is_empty() => s.clone(),
            Some(Value::Number(n)) => n.to_string(),
            _ => return None,
        };
        let title_base = t.get("title").and_then(|v| v.as_str()).unwrap_or("Без названия");
        let ver = t.get("version").and_then(|v| v.as_str()).unwrap_or("");
        let title = if ver.is_empty() {
            title_base.to_string()
        } else {
            format!("{title_base} ({ver})")
        };

        let artists_arr = t.get("artists").and_then(|v| v.as_array());
        let first_art = artists_arr.and_then(|a| a.first());
        let artist_names: Vec<&str> = artists_arr
            .map(|a| a.iter().filter_map(|x| x.get("name").and_then(|n| n.as_str())).collect())
            .unwrap_or_default();
        let artist = if artist_names.is_empty() {
            "Неизвестный исполнитель".to_string()
        } else {
            artist_names.join(", ")
        };

        let artist_id = first_art
            .and_then(|a| a.get("id"))
            .map(|v| format!("ym-art-{}", val_to_id(v)))
            .unwrap_or_default();
        let artist_avatar = Self::ym_cover_url(
            first_art
                .and_then(|a| a.get("cover").and_then(|c| c.get("uri")).or_else(|| a.get("ogImage")))
                .and_then(|v| v.as_str()),
            "200x200",
        );

        let artists_list: Vec<Value> = artists_arr
            .map(|a| {
                a.iter()
                    .take(6)
                    .filter_map(|x| {
                        let name = x.get("name").and_then(|v| v.as_str())?.trim();
                        if name.is_empty() {
                            return None;
                        }
                        let aid = x
                            .get("id")
                            .map(|v| format!("ym-art-{}", val_to_id(v)))
                            .unwrap_or_default();
                        let av = Self::ym_cover_url(
                            x.get("cover")
                                .and_then(|c| c.get("uri"))
                                .or_else(|| x.get("ogImage"))
                                .and_then(|v| v.as_str()),
                            "200x200",
                        );
                        Some(json!({ "id": aid, "name": name, "avatarUrl": av }))
                    })
                    .collect()
            })
            .unwrap_or_default();

        let first_alb = t.get("albums").and_then(|v| v.as_array()).and_then(|a| a.first());
        let album = first_alb
            .and_then(|a| a.get("title"))
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .to_string();
        let album_id = first_alb
            .and_then(|a| a.get("id"))
            .map(|v| format!("ym-alb-{}", val_to_id(v)))
            .unwrap_or_default();
        let dur_ms = t.get("durationMs").and_then(|v| v.as_u64()).unwrap_or(0);
        let dur_sec = (dur_ms + 500) / 1000;
        let cover_uri = t
            .get("coverUri")
            .or_else(|| t.get("ogImage"))
            .or_else(|| first_alb.and_then(|a| a.get("coverUri")))
            .and_then(|v| v.as_str());
        let cover_url = Self::ym_cover_url(cover_uri, "400x400");

        Some(json!({
            "id": format!("ym-{id_str}"),
            "ymId": id_str,
            "title": title,
            "artist": artist,
            "artistId": artist_id,
            "artistAvatar": artist_avatar,
            "artistsList": artists_list,
            "album": album,
            "albumId": album_id,
            "duration": Self::format_dur(dur_sec),
            "durationSec": dur_sec,
            "coverUrl": cover_url,
            "source": "yandex"
        }))
    }

    fn map_ym_artist(a: &Value) -> Option<Value> {
        let id = val_to_id(a.get("id")?);
        if id.is_empty() {
            return None;
        }
        let name = a.get("name").and_then(|v| v.as_str())?.trim();
        let cover = Self::ym_cover_url(
            a.get("cover")
                .and_then(|c| c.get("uri"))
                .or_else(|| a.get("ogImage"))
                .and_then(|v| v.as_str()),
            "400x400",
        );
        let genres: Vec<String> = a
            .get("genres")
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter_map(|x| x.as_str().map(|s| s.to_string()))
                    .take(4)
                    .collect()
            })
            .unwrap_or_default();
        Some(json!({
            "id": format!("ym-art-{id}"),
            "ymId": id,
            "name": name,
            "coverUrl": cover,
            "avatarUrl": cover,
            "genres": genres,
            "source": "yandex"
        }))
    }

    fn map_ym_album(a: &Value) -> Option<Value> {
        let id = val_to_id(a.get("id")?);
        if id.is_empty() {
            return None;
        }
        let title = a.get("title").and_then(|v| v.as_str()).unwrap_or("Альбом");
        let artists: Vec<&str> = a
            .get("artists")
            .and_then(|v| v.as_array())
            .map(|arr| arr.iter().filter_map(|x| x.get("name").and_then(|n| n.as_str())).collect())
            .unwrap_or_default();
        let cover = Self::ym_cover_url(
            a.get("coverUri")
                .or_else(|| a.get("ogImage"))
                .and_then(|v| v.as_str()),
            "400x400",
        );
        let year = a.get("year").and_then(|v| v.as_u64()).unwrap_or(0);
        let track_count = a.get("trackCount").and_then(|v| v.as_u64()).unwrap_or(0);
        Some(json!({
            "id": format!("ym-alb-{id}"),
            "ymId": id,
            "title": title,
            "artist": artists.join(", "),
            "year": year,
            "trackCount": track_count,
            "coverUrl": cover,
            "type": a.get("type").and_then(|v| v.as_str()).unwrap_or("album"),
            "source": "yandex"
        }))
    }

    fn sanitize_ym_token(raw: &str) -> String {
        let mut s = raw.trim();
        if s.is_empty() {
            return String::new();
        }
        if let Some(idx) = s.find("access_token=") {
            s = &s[idx + "access_token=".len()..];
        }
        if let Some(rest) = s.strip_prefix("OAuth ").or_else(|| s.strip_prefix("oauth ")) {
            s = rest.trim();
        } else if let Some(rest) = s.strip_prefix("Bearer ").or_else(|| s.strip_prefix("bearer ")) {
            s = rest.trim();
        }
        if let Some(idx) = s.find(['&', '#', '?', ' ', '\r', '\n']) {
            s = &s[..idx];
        }
        s.trim().to_string()
    }

    fn get_ym_token(&self) -> Option<String> {
        let lib = self.load_library();
        for key in ["yandexToken", "ymToken", "ymOAuthToken"] {
            if let Some(raw) = lib.get(key).and_then(|v| v.as_str()) {
                let clean = Self::sanitize_ym_token(raw);
                if !clean.is_empty() {
                    return Some(clean);
                }
            }
        }
        let bak_path = agy_home_dir().join("qusa_ym_token_backup.txt");
        if let Ok(raw) = fs::read_to_string(bak_path) {
            let clean = Self::sanitize_ym_token(&raw);
            if !clean.is_empty() {
                return Some(clean);
            }
        }
        None
    }

    async fn ym_get_json(&self, path: &str) -> Option<Value> {
        let url = format!("https://api.music.yandex.net{path}");
        let user_tok = self.get_ym_token().unwrap_or_default();
        let mut req = self
            .client
            .get(&url)
            .header("X-Yandex-Music-Client", "YandexMusicAndroid/24023621")
            .header("Accept-Language", "ru");
        if !user_tok.is_empty() {
            req = req.header("Authorization", format!("OAuth {user_tok}"));
        }
        let resp = req.send().await.ok()?;
        if !resp.status().is_success() {
            return None;
        }
        resp.json::<Value>().await.ok()
    }

    async fn get_sc_client_id(&self) -> Option<String> {
        {
            let g = self.sc_client_id.lock().await;
            if let Some((ref cid, at)) = *g {
                // Negative cache ("") lasts 5 min so blocked soundcloud.com NEVER stalls tracks!
                let ttl = if cid.is_empty() {
                    Duration::from_secs(300)
                } else {
                    Duration::from_secs(3600)
                };
                if at.elapsed() < ttl {
                    return if cid.is_empty() { None } else { Some(cid.clone()) };
                }
            }
        }
        let html = match tokio::time::timeout(Duration::from_millis(2200), async {
            let r = self
                .client
                .get("https://soundcloud.com")
                .timeout(Duration::from_secs(2))
                .send()
                .await
                .ok()?;
            if !r.status().is_success() {
                return None;
            }
            r.text().await.ok()
        })
        .await
        {
            Ok(Some(t)) => t,
            _ => {
                *self.sc_client_id.lock().await = Some((String::new(), Instant::now()));
                return None;
            }
        };
        let scripts: Vec<String> = SC_SCRIPT_RE
            .find_iter(&html)
            .map(|m| m.as_str().to_string())
            .collect();
        for sc_url in scripts.into_iter().rev().take(6) {
            if let Ok(resp) = self
                .client
                .get(&sc_url)
                .timeout(Duration::from_secs(3))
                .send()
                .await
            {
                if let Ok(js) = resp.text().await {
                    if let Some(caps) = SC_CID_RE.captures(&js) {
                        let cid = caps[1].to_string();
                        *self.sc_client_id.lock().await = Some((cid.clone(), Instant::now()));
                        return Some(cid);
                    }
                }
            }
        }
        *self.sc_client_id.lock().await = Some((String::new(), Instant::now()));
        None
    }

    async fn get_spotify_access_token(&self) -> Option<String> {
        {
            let g = self.sp_token_cache.lock().await;
            if let Some((ref tok, at)) = *g {
                if at.elapsed() < Duration::from_secs(1500) {
                    return Some(tok.clone());
                }
            }
        }
        let lib = self.load_library();
        let sp_dc = lib
            .get("spotifySpDc")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim()
            .to_string();
        let direct_tok = lib
            .get("spotifyToken")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim()
            .to_string();

        if !sp_dc.is_empty() {
            if let Ok(resp) = self
                .client
                .get("https://open.spotify.com/get_access_token?reason=transport&productType=web_player")
                .header("Cookie", format!("sp_dc={sp_dc}"))
                .send()
                .await
            {
                if let Ok(v) = resp.json::<Value>().await {
                    if let Some(tok) = v.get("accessToken").and_then(|x| x.as_str()) {
                        if tok.len() > 20 {
                            *self.sp_token_cache.lock().await = Some((tok.to_string(), Instant::now()));
                            return Some(tok.to_string());
                        }
                    }
                }
            }
        }
        if direct_tok.len() > 20 {
            return Some(direct_tok);
        }
        // Try anonymous web token
        if let Ok(resp) = self
            .client
            .get("https://open.spotify.com/get_access_token?reason=transport&productType=web_player")
            .send()
            .await
        {
            if let Ok(v) = resp.json::<Value>().await {
                if let Some(tok) = v.get("accessToken").and_then(|x| x.as_str()) {
                    if tok.len() > 20 {
                        *self.sp_token_cache.lock().await = Some((tok.to_string(), Instant::now()));
                        return Some(tok.to_string());
                    }
                }
            }
        }
        None
    }

    fn map_sp_track(t: &Value) -> Option<Value> {
        let id = t.get("id").and_then(|v| v.as_str())?;
        let title = t.get("name").and_then(|v| v.as_str()).unwrap_or("Без названия");
        let artists_arr = t.get("artists").and_then(|v| v.as_array());
        let artist_names: Vec<&str> = artists_arr
            .map(|a| a.iter().filter_map(|x| x.get("name").and_then(|n| n.as_str())).collect())
            .unwrap_or_default();
        let first_art_id = artists_arr
            .and_then(|a| a.first())
            .and_then(|a| a.get("id"))
            .and_then(|v| v.as_str())
            .map(|s| format!("sp-art-{s}"))
            .unwrap_or_default();
        let artists_list: Vec<Value> = artists_arr
            .map(|a| {
                a.iter()
                    .take(6)
                    .filter_map(|x| {
                        let name = x.get("name").and_then(|v| v.as_str())?;
                        let aid = x
                            .get("id")
                            .and_then(|v| v.as_str())
                            .map(|s| format!("sp-art-{s}"))
                            .unwrap_or_default();
                        Some(json!({ "id": aid, "name": name, "avatarUrl": "" }))
                    })
                    .collect()
            })
            .unwrap_or_default();
        let alb = t.get("album");
        let album = alb.and_then(|a| a.get("name")).and_then(|v| v.as_str()).unwrap_or("");
        let album_id = alb
            .and_then(|a| a.get("id"))
            .and_then(|v| v.as_str())
            .map(|s| format!("sp-alb-{s}"))
            .unwrap_or_default();
        let cover = alb
            .and_then(|a| a.get("images"))
            .and_then(|i| i.as_array())
            .and_then(|arr| arr.first())
            .and_then(|img| img.get("url"))
            .and_then(|v| v.as_str())
            .unwrap_or("");
        let dur_sec = (t.get("duration_ms").and_then(|v| v.as_u64()).unwrap_or(0) + 500) / 1000;
        Some(json!({
            "id": format!("sp-{id}"),
            "spId": id,
            "title": title,
            "artist": if artist_names.is_empty() { "Unknown".to_string() } else { artist_names.join(", ") },
            "artistId": first_art_id,
            "artistsList": artists_list,
            "album": album,
            "albumId": album_id,
            "duration": Self::format_dur(dur_sec),
            "durationSec": dur_sec,
            "coverUrl": cover,
            "source": "spotify"
        }))
    }

    fn norm_artist_key(s: &str) -> String {
        s.trim().to_lowercase().replace('ё', "е")
    }

    fn extract_ym_track_id(v: &Value) -> Option<String> {
        let raw = v
            .get("ymId")
            .and_then(|x| x.as_str())
            .map(|s| s.to_string())
            .or_else(|| {
                v.get("id")
                    .and_then(|x| x.as_str())
                    .and_then(|s| s.strip_prefix("ym-"))
                    .map(|s| s.to_string())
            })?;
        if !raw.is_empty() && raw.chars().all(|c| c.is_ascii_digit()) {
            Some(raw)
        } else {
            None
        }
    }

    fn extract_ym_artist_ids(v: &Value) -> Vec<(String, String)> {
        let mut out = Vec::new();
        if let Some(arr) = v.get("artistsList").and_then(|x| x.as_array()) {
            for a in arr {
                let id_raw = a
                    .get("id")
                    .and_then(|x| x.as_str())
                    .and_then(|s| s.strip_prefix("ym-art-"))
                    .or_else(|| a.get("ymId").and_then(|x| x.as_str()))
                    .unwrap_or("");
                let name = a.get("name").and_then(|x| x.as_str()).unwrap_or("").trim();
                if !id_raw.is_empty() && id_raw.chars().all(|c| c.is_ascii_digit()) {
                    out.push((id_raw.to_string(), name.to_string()));
                }
            }
        }
        if out.is_empty() {
            if let Some(aid) = v
                .get("artistId")
                .and_then(|x| x.as_str())
                .and_then(|s| s.strip_prefix("ym-art-"))
            {
                if !aid.is_empty() && aid.chars().all(|c| c.is_ascii_digit()) {
                    let name = v
                        .get("artist")
                        .and_then(|x| x.as_str())
                        .unwrap_or("")
                        .split(',')
                        .next()
                        .unwrap_or("")
                        .trim();
                    out.push((aid.to_string(), name.to_string()));
                }
            }
        }
        out
    }

    fn compute_taste_signature(lib: &Value) -> String {
        let mut parts: Vec<String> = Vec::new();
        for key in ["tasteTrackSeeds", "favorites", "notInterested", "subscriptions"] {
            if let Some(arr) = lib.get(key).and_then(|v| v.as_array()) {
                let ids: Vec<String> = arr
                    .iter()
                    .take(25)
                    .filter_map(|x| {
                        x.as_str()
                            .map(|s| s.to_string())
                            .or_else(|| x.get("id").and_then(|i| i.as_str()).map(|s| s.to_string()))
                    })
                    .collect();
                parts.push(format!("{key}:{}", ids.join(",")));
            }
        }
        if let Some(hist) = lib.get("listenHistory").and_then(|v| v.as_object()) {
            let mut entries: Vec<(String, u64)> = hist
                .iter()
                .map(|(k, v)| (k.clone(), v.get("playCount").and_then(|n| n.as_u64()).unwrap_or(1)))
                .collect();
            entries.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
            let s: Vec<String> = entries.into_iter().take(15).map(|(k, c)| format!("{k}={c}")).collect();
            parts.push(format!("hist:{}", s.join(",")));
        }
        if let Some(prefs) = lib.get("tasteArtistPrefs").and_then(|v| v.as_object()) {
            let mut entries: Vec<String> = prefs
                .iter()
                .map(|(k, v)| format!("{k}={}", v.as_str().unwrap_or("")))
                .collect();
            entries.sort();
            parts.push(format!("prefs:{}", entries.join(",")));
        }
        parts.join("|")
    }

    pub async fn get_home_feed(&self) -> Value {
        let lib = self.load_library();
        let taste_sig = Self::compute_taste_signature(&lib);
        {
            let g = self.home_cache.lock().await;
            if let Some((ref sig, ref v, at)) = *g {
                if *sig == taste_sig && at.elapsed() < Duration::from_secs(180) {
                    return v.clone();
                }
            }
        }

        // 1. Disliked tracks & artist preferences
        let mut disliked_ids: HashSet<String> = HashSet::new();
        if let Some(arr) = lib.get("notInterested").and_then(|v| v.as_array()) {
            for x in arr {
                if let Some(s) = x.as_str() {
                    disliked_ids.insert(s.to_string());
                }
            }
        }
        let mut artist_prefs: HashMap<String, String> = HashMap::new();
        if let Some(obj) = lib.get("tasteArtistPrefs").and_then(|v| v.as_object()) {
            for (k, v) in obj {
                if let Some(s) = v.as_str() {
                    artist_prefs.insert(Self::norm_artist_key(k), s.to_string());
                }
            }
        }

        // 2. Gather weighted taste seeds from ALL library signals (seeds, favorites, listenHistory, recentlyPlayed, playlists, subscriptions)
        let mut seed_scores: HashMap<String, (f64, Value)> = HashMap::new();
        let mut played_ids: HashSet<String> = HashSet::new();
        let mut positive_artist_scores: HashMap<String, (f64, String, String)> = HashMap::new(); // norm_name -> (score, ym_art_id, display_name)
        let mut disliked_artist_names: HashSet<String> = HashSet::new();

        if let Some(obj) = lib.get("notInterestedTracks").and_then(|v| v.as_object()) {
            for (_k, tr) in obj {
                if let Some(a) = tr.get("artist").and_then(|x| x.as_str()) {
                    for part in a.split(',') {
                        let nk = Self::norm_artist_key(part);
                        if !nk.is_empty() {
                            disliked_artist_names.insert(nk);
                        }
                    }
                }
            }
        }

        let mut add_seed = |tr: &Value, weight: f64, is_played: bool| {
            let tid = tr.get("id").and_then(|x| x.as_str()).unwrap_or("").to_string();
            if tid.is_empty() || disliked_ids.contains(&tid) {
                return;
            }
            if is_played {
                played_ids.insert(tid.clone());
            }
            if let Some(ym_id) = Self::extract_ym_track_id(tr) {
                seed_scores
                    .entry(ym_id)
                    .and_modify(|e| {
                        e.0 += weight;
                    })
                    .or_insert_with(|| (weight, tr.clone()));
            }
            for (aid, aname) in Self::extract_ym_artist_ids(tr) {
                let nk = Self::norm_artist_key(&aname);
                if nk.is_empty() || artist_prefs.get(&nk).map(|s| s == "NONE").unwrap_or(false) {
                    continue;
                }
                let mult = match artist_prefs.get(&nk).map(|s| s.as_str()) {
                    Some("MORE") => 2.2,
                    Some("LESS") => 0.35,
                    _ => 1.0,
                };
                positive_artist_scores
                    .entry(nk)
                    .and_modify(|e| {
                        e.0 += weight * mult;
                        if e.1.is_empty() && !aid.is_empty() {
                            e.1 = aid.clone();
                        }
                    })
                    .or_insert_with(|| (weight * mult, aid, aname));
            }
        };

        if let Some(arr) = lib.get("tasteTrackSeeds").and_then(|v| v.as_array()) {
            for t in arr {
                add_seed(t, 14.0, false);
            }
        }
        if let Some(arr) = lib.get("favorites").and_then(|v| v.as_array()) {
            for t in arr {
                add_seed(t, 10.0, true);
            }
        }
        if let Some(hist) = lib.get("listenHistory").and_then(|v| v.as_object()) {
            for (_k, t) in hist {
                let plays = t.get("playCount").and_then(|n| n.as_u64()).unwrap_or(1) as f64;
                add_seed(t, 4.0 + (plays * 2.5).min(16.0), true);
            }
        }
        if let Some(arr) = lib.get("recentlyPlayed").and_then(|v| v.as_array()) {
            for (idx, item) in arr.iter().take(20).enumerate() {
                if let Some(tr) = item.get("track") {
                    let decay = (1.0 - (idx as f64) * 0.03).max(0.4);
                    add_seed(tr, 3.0 * decay, true);
                }
            }
        }
        if let Some(pls) = lib.get("playlists").and_then(|v| v.as_object()) {
            for (_k, pl) in pls {
                if let Some(arr) = pl.as_array() {
                    for t in arr.iter().take(30) {
                        add_seed(t, 3.2, false);
                    }
                }
            }
        }
        if let Some(subs) = lib.get("subscriptions").and_then(|v| v.as_array()) {
            for s in subs {
                let aid = s
                    .get("id")
                    .and_then(|x| x.as_str())
                    .and_then(|x| x.strip_prefix("ym-art-"))
                    .or_else(|| s.get("ymId").and_then(|x| x.as_str()))
                    .unwrap_or("")
                    .to_string();
                let name = s.get("name").and_then(|x| x.as_str()).unwrap_or("").trim().to_string();
                let nk = Self::norm_artist_key(&name);
                if !nk.is_empty() && !artist_prefs.get(&nk).map(|p| p == "NONE").unwrap_or(false) {
                    positive_artist_scores
                        .entry(nk)
                        .and_modify(|e| {
                            e.0 += 11.0;
                            if e.1.is_empty() && !aid.is_empty() {
                                e.1 = aid.clone();
                            }
                        })
                        .or_insert_with(|| (11.0, aid, name));
                }
            }
        }

        // Remove positively liked/listened artists from disliked-only set
        for k in positive_artist_scores.keys() {
            disliked_artist_names.remove(k);
        }

        let mut ranked_seeds: Vec<(String, f64, Value)> = seed_scores
            .into_iter()
            .map(|(id, (sc, tr))| (id, sc, tr))
            .collect();
        ranked_seeds.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap_or(std::cmp::Ordering::Equal));
        let top_track_seeds: Vec<String> = ranked_seeds.iter().take(4).map(|x| x.0.clone()).collect();

        let mut ranked_artists: Vec<(String, f64, String, String)> = positive_artist_scores
            .iter()
            .map(|(nk, (sc, aid, name))| (nk.clone(), *sc, aid.clone(), name.clone()))
            .collect();
        ranked_artists.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap_or(std::cmp::Ordering::Equal));
        let top_artist_ids: Vec<(String, String)> = ranked_artists
            .iter()
            .filter(|x| !x.2.is_empty())
            .take(3)
            .map(|x| (x.2.clone(), x.3.clone()))
            .collect();
        let taste_seed_names: Vec<String> = ranked_artists
            .iter()
            .take(4)
            .map(|x| x.3.clone())
            .filter(|s| !s.is_empty())
            .collect();

        // 3. Fetch Chart, New Releases, Mood stations, Track Waves/Similar, and Artist Brief-Info/Waves IN PARALLEL!
        let chart_fut = self.ym_get_json("/landing3/chart");
        let new_rel_fut = self.ym_get_json("/landing3/new-releases");
        let drive_fut = self.ym_get_json("/rotor/station/mood:energetic/tracks");
        let chill_fut = self.ym_get_json("/rotor/station/mood:calm/tracks");

        let seed_futs = futures_util::future::join_all(top_track_seeds.iter().map(|yid| {
            let r_path = format!("/rotor/station/track:{yid}/tracks");
            let s_path = format!("/tracks/{yid}/similar");
            async move { tokio::join!(self.ym_get_json(&r_path), self.ym_get_json(&s_path)) }
        }));

        let artist_futs = futures_util::future::join_all(top_artist_ids.iter().map(|(aid, _)| {
            let b_path = format!("/artists/{aid}/brief-info");
            let r_path = format!("/rotor/station/artist:{aid}/tracks");
            async move { tokio::join!(self.ym_get_json(&b_path), self.ym_get_json(&r_path)) }
        }));

        let (chart_res, new_rel_res, drive_res, chill_res, seed_results, artist_results) = tokio::join!(
            chart_fut,
            new_rel_fut,
            drive_fut,
            chill_fut,
            seed_futs,
            artist_futs
        );

        let mut chart_tracks = Vec::new();
        if let Some(d) = chart_res {
            if let Some(arr) = d.pointer("/result/chart/tracks").and_then(|v| v.as_array()) {
                for item in arr.iter().take(100) {
                    let tr = item.get("track").unwrap_or(item);
                    if let Some(m) = Self::map_ym_track(tr) {
                        chart_tracks.push(m);
                    }
                }
            }
        }

        // Fetch details for new releases album IDs
        let mut new_releases: Vec<Value> = Vec::new();
        if let Some(d) = new_rel_res {
            if let Some(ids) = d.pointer("/result/newReleases").and_then(|v| v.as_array()) {
                let id_list: Vec<String> = ids
                    .iter()
                    .take(14)
                    .map(val_to_id)
                    .filter(|s| !s.is_empty())
                    .collect();
                if !id_list.is_empty() {
                    if let Some(albs) = self
                        .ym_get_json(&format!("/albums?album-ids={}", id_list.join(",")))
                        .await
                    {
                        if let Some(arr) = albs.get("result").and_then(|v| v.as_array()) {
                            for a in arr {
                                if let Some(ma) = Self::map_ym_album(a) {
                                    new_releases.push(ma);
                                }
                            }
                        }
                    }
                }
            }
        }

        // 4. Score every candidate track by multi-seed overlap + artist taste affinity!
        let mut cand_map: HashMap<String, (f64, usize, Value)> = HashMap::new(); // id -> (score, hits, track)
        let mut similar_artist_names: HashSet<String> = HashSet::new();
        let mut rec_artists: Vec<Value> = Vec::new();
        let mut seen_art_ids: HashSet<String> = top_artist_ids.iter().map(|x| format!("ym-art-{}", x.0)).collect();
        let mut rec_albums: Vec<Value> = Vec::new();
        let mut seen_alb_ids: HashSet<String> = HashSet::new();
        let mut fav_artist_releases: Vec<Value> = Vec::new();

        let is_track_disliked = |tr: &Value| -> bool {
            let tid = tr.get("id").and_then(|x| x.as_str()).unwrap_or("");
            if tid.is_empty() || disliked_ids.contains(tid) {
                return true;
            }
            if let Some(art_str) = tr.get("artist").and_then(|x| x.as_str()) {
                let parts: Vec<String> = art_str
                    .split(',')
                    .map(Self::norm_artist_key)
                    .filter(|s| !s.is_empty())
                    .collect();
                if !parts.is_empty()
                    && parts.iter().all(|nk| {
                        artist_prefs.get(nk).map(|p| p == "NONE").unwrap_or(false)
                            || disliked_artist_names.contains(nk)
                    })
                {
                    return true;
                }
            }
            false
        };

        let mut push_cand = |tr: Value, base_score: f64| {
            if is_track_disliked(&tr) {
                return;
            }
            let tid = tr.get("id").and_then(|x| x.as_str()).unwrap_or("").to_string();
            if tid.is_empty() {
                return;
            }
            cand_map
                .entry(tid)
                .and_modify(|e| {
                    e.0 += base_score + 16.0; // Multi-seed consensus boost!
                    e.1 += 1;
                })
                .or_insert_with(|| (base_score, 1, tr));
        };

        // Process Artist Brief-Info (similar artists, artist popular tracks, albums) + Artist Rotor Waves
        for (idx, (brief, a_rotor)) in artist_results.into_iter().enumerate() {
            let rank_w = (1.0 - (idx as f64) * 0.12).max(0.65);
            if let Some(b) = brief {
                if let Some(sim_arr) = b.pointer("/result/similarArtists").and_then(|v| v.as_array()) {
                    for sa in sim_arr.iter().take(10) {
                        if let Some(ma) = Self::map_ym_artist(sa) {
                            let aid = ma.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string();
                            let aname = ma.get("name").and_then(|v| v.as_str()).unwrap_or("");
                            let nk = Self::norm_artist_key(aname);
                            if !nk.is_empty() && !disliked_artist_names.contains(&nk) {
                                similar_artist_names.insert(nk);
                                if seen_art_ids.insert(aid) && rec_artists.len() < 16 {
                                    rec_artists.push(ma);
                                }
                            }
                        }
                    }
                }
                if let Some(pop_arr) = b.pointer("/result/popularTracks").and_then(|v| v.as_array()) {
                    for (ti, t) in pop_arr.iter().take(8).enumerate() {
                        if let Some(mt) = Self::map_ym_track(t) {
                            push_cand(mt, (22.0 - ti as f64) * rank_w);
                        }
                    }
                }
                if let Some(alb_arr) = b.pointer("/result/albums").and_then(|v| v.as_array()) {
                    for a in alb_arr.iter().take(5) {
                        if let Some(ma) = Self::map_ym_album(a) {
                            let alb_id = ma.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string();
                            let yr = ma.get("year").and_then(|v| v.as_u64()).unwrap_or(0);
                            if seen_alb_ids.insert(alb_id) {
                                if yr >= 2025 && fav_artist_releases.len() < 10 {
                                    fav_artist_releases.push(ma.clone());
                                }
                                if rec_albums.len() < 14 {
                                    rec_albums.push(ma);
                                }
                            }
                        }
                    }
                }
            }
            if let Some(r) = a_rotor {
                if let Some(seq) = r.pointer("/result/sequence").and_then(|v| v.as_array()) {
                    for (si, s) in seq.iter().take(18).enumerate() {
                        if let Some(mt) = Self::map_ym_track(s.get("track").unwrap_or(s)) {
                            push_cand(mt, (30.0 - si as f64 * 0.7) * rank_w);
                        }
                    }
                }
            }
        }

        // Process Track Rotor Waves + Similar Tracks for top taste track seeds
        for (idx, (rotor, sim)) in seed_results.into_iter().enumerate() {
            let rank_w = (1.0 - (idx as f64) * 0.12).max(0.60);
            if let Some(r) = rotor {
                if let Some(seq) = r.pointer("/result/sequence").and_then(|v| v.as_array()) {
                    for (si, s) in seq.iter().take(20).enumerate() {
                        if let Some(mt) = Self::map_ym_track(s.get("track").unwrap_or(s)) {
                            push_cand(mt, (34.0 - si as f64 * 0.75) * rank_w);
                        }
                    }
                }
            }
            if let Some(s) = sim {
                if let Some(arr) = s.pointer("/result/similarTracks").and_then(|v| v.as_array()) {
                    for (si, t) in arr.iter().take(18).enumerate() {
                        if let Some(mt) = Self::map_ym_track(t) {
                            push_cand(mt, (32.0 - si as f64 * 0.7) * rank_w);
                        }
                    }
                }
            }
        }

        // Add artist affinity bonuses and sort candidates
        let mut scored_cands: Vec<(f64, Value)> = cand_map
            .into_values()
            .map(|(mut sc, _hits, tr)| {
                let tid = tr.get("id").and_then(|x| x.as_str()).unwrap_or("");
                if let Some(art_str) = tr.get("artist").and_then(|x| x.as_str()) {
                    for part in art_str.split(',') {
                        let nk = Self::norm_artist_key(part);
                        if nk.is_empty() {
                            continue;
                        }
                        if let Some(p) = artist_prefs.get(&nk) {
                            match p.as_str() {
                                "MORE" => sc *= 1.85,
                                "LESS" => sc *= 0.4,
                                _ => {}
                            }
                        }
                        if positive_artist_scores.contains_key(&nk) {
                            sc += 7.0;
                        } else if similar_artist_names.contains(&nk) {
                            sc += 11.0;
                        }
                    }
                }
                // Slight novelty bonus so fresh discoveries lead while familiar gems stay mixed in
                if !played_ids.contains(tid) {
                    sc += 5.0;
                }
                (sc, tr)
            })
            .collect();
        scored_cands.sort_by(|a, b| b.0.partial_cmp(&a.0).unwrap_or(std::cmp::Ordering::Equal));

        // Build diverse personalized forYouTracks (max 3 tracks per artist) + sprinkle top user tracks!
        let mut for_you: Vec<Value> = Vec::new();
        let mut for_you_ids: HashSet<String> = HashSet::new();
        let mut artist_counts: HashMap<String, usize> = HashMap::new();

        for (_sc, tr) in &scored_cands {
            let tid = tr.get("id").and_then(|x| x.as_str()).unwrap_or("").to_string();
            let main_art = Self::norm_artist_key(
                tr.get("artist")
                    .and_then(|x| x.as_str())
                    .unwrap_or("")
                    .split(',')
                    .next()
                    .unwrap_or(""),
            );
            let cnt = artist_counts.get(&main_art).copied().unwrap_or(0);
            if cnt >= 3 {
                continue;
            }
            if for_you_ids.insert(tid) {
                artist_counts.insert(main_art, cnt + 1);
                for_you.push(tr.clone());
                if for_you.len() >= 40 {
                    break;
                }
            }
        }

        // Sprinkle 1-2 of user's own top seeds into positions 3 and 9 so mix immediately feels "theirs"
        for (slot, (_yid, _sc, seed_tr)) in [3usize, 9usize].into_iter().zip(ranked_seeds.iter().take(2)) {
            let tid = seed_tr.get("id").and_then(|x| x.as_str()).unwrap_or("").to_string();
            if !tid.is_empty() && !disliked_ids.contains(&tid) && for_you_ids.insert(tid) {
                let pos = slot.min(for_you.len());
                for_you.insert(pos, seed_tr.clone());
            }
        }

        let personalized = !for_you.is_empty() && (!top_track_seeds.is_empty() || !top_artist_ids.is_empty());

        // Discovery = fresh tracks user has NOT played yet
        let mut discovery_tracks: Vec<Value> = for_you
            .iter()
            .filter(|t| {
                let tid = t.get("id").and_then(|x| x.as_str()).unwrap_or("");
                !played_ids.contains(tid)
            })
            .take(30)
            .cloned()
            .collect();

        // Drive & Chill mixes: blend mood rotor with user's personalized tracks!
        let mut drive_tracks: Vec<Value> = Vec::new();
        let mut drive_seen: HashSet<String> = HashSet::new();
        if let Some(d) = drive_res {
            if let Some(seq) = d.pointer("/result/sequence").and_then(|v| v.as_array()) {
                for s in seq.iter().take(24) {
                    if let Some(mt) = Self::map_ym_track(s.get("track").unwrap_or(s)) {
                        let tid = mt.get("id").and_then(|x| x.as_str()).unwrap_or("").to_string();
                        if !is_track_disliked(&mt) && drive_seen.insert(tid) {
                            drive_tracks.push(mt);
                        }
                    }
                }
            }
        }
        let mut chill_tracks: Vec<Value> = Vec::new();
        let mut chill_seen: HashSet<String> = HashSet::new();
        if let Some(d) = chill_res {
            if let Some(seq) = d.pointer("/result/sequence").and_then(|v| v.as_array()) {
                for s in seq.iter().take(24) {
                    if let Some(mt) = Self::map_ym_track(s.get("track").unwrap_or(s)) {
                        let tid = mt.get("id").and_then(|x| x.as_str()).unwrap_or("").to_string();
                        if !is_track_disliked(&mt) && chill_seen.insert(tid) {
                            chill_tracks.push(mt);
                        }
                    }
                }
            }
        }

        if for_you.is_empty() {
            for_you = chart_tracks
                .iter()
                .filter(|t| !is_track_disliked(t))
                .take(28)
                .cloned()
                .collect();
        }
        if discovery_tracks.is_empty() {
            discovery_tracks = for_you.iter().take(20).cloned().collect();
        }

        let res = json!({
            "ok": true,
            "personalized": personalized,
            "tasteSeedNames": taste_seed_names,
            "chartTracks": chart_tracks,
            "forYouTracks": for_you,
            "discoveryTracks": discovery_tracks,
            "driveTracks": drive_tracks,
            "chillTracks": chill_tracks,
            "newReleases": new_releases,
            "favArtistReleases": fav_artist_releases,
            "recommendedAlbums": rec_albums,
            "recommendedArtists": rec_artists,
            "recommended": for_you,
            "waveTracks": for_you,
            "artists": rec_artists
        });

        *self.home_cache.lock().await = Some((taste_sig, res.clone(), Instant::now()));
        res
    }

    pub async fn search_catalog(&self, arg: &Value) -> Value {
        let raw_q = arg
            .as_str()
            .or_else(|| arg.get("query").and_then(|v| v.as_str()))
            .or_else(|| arg.get("q").and_then(|v| v.as_str()))
            .unwrap_or("");
        let q = raw_q.trim();
        if q.is_empty() {
            return json!({ "ok": true, "tracks": [], "artists": [], "albums": [], "bestResult": null, "spotifyNotice": null });
        }

        let requested_sources: Vec<String> = arg
            .get("sources")
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter_map(|x| x.as_str().map(|s| s.trim().to_lowercase()))
                    .filter(|s| !s.is_empty())
                    .collect()
            })
            .unwrap_or_default();

        let use_all = requested_sources.is_empty();
        let want_ym = use_all || requested_sources.iter().any(|s| s == "yandex");
        let want_sc = use_all || requested_sources.iter().any(|s| s == "soundcloud");
        let want_sp = use_all || requested_sources.iter().any(|s| s == "spotify");

        let ym_path = format!("/search?text={}&type=all&page=0", encode_uri(q));
        let ym_fut = async {
            if want_ym {
                self.ym_get_json(&ym_path).await
            } else {
                None
            }
        };
        let sc_fut = async {
            if want_sc {
                self.search_soundcloud(q).await
            } else {
                Vec::new()
            }
        };
        let sp_fut = async {
            if want_sp {
                let has_tok = self.get_spotify_access_token().await.is_some();
                if has_tok {
                    (self.search_spotify(q).await, false)
                } else {
                    ((Vec::new(), Vec::new(), Vec::new()), true)
                }
            } else {
                ((Vec::new(), Vec::new(), Vec::new()), false)
            }
        };

        let (ym_res, sc_tracks, ((sp_tracks, sp_artists, sp_albums), sp_needs_login)) =
            tokio::join!(ym_fut, sc_fut, sp_fut);

        let mut tracks = Vec::new();
        let mut artists = Vec::new();
        let mut albums = Vec::new();
        let mut seen = HashSet::new();

        if let Some(d) = ym_res {
            if let Some(arr) = d.pointer("/result/tracks/results").and_then(|v| v.as_array()) {
                for t in arr.iter().take(24) {
                    if let Some(m) = Self::map_ym_track(t) {
                        let id = m["id"].as_str().unwrap_or("").to_string();
                        if seen.insert(id) {
                            tracks.push(m);
                        }
                    }
                }
            }
            if let Some(arr) = d.pointer("/result/artists/results").and_then(|v| v.as_array()) {
                for a in arr.iter().take(10) {
                    if let Some(m) = Self::map_ym_artist(a) {
                        artists.push(m);
                    }
                }
            }
            if let Some(arr) = d.pointer("/result/albums/results").and_then(|v| v.as_array()) {
                for a in arr.iter().take(10) {
                    if let Some(m) = Self::map_ym_album(a) {
                        albums.push(m);
                    }
                }
            }
        }

        for t in sp_tracks {
            let id = t["id"].as_str().unwrap_or("").to_string();
            if seen.insert(id) {
                tracks.push(t);
            }
        }
        for a in sp_artists {
            artists.push(a);
        }
        for a in sp_albums {
            albums.push(a);
        }
        for t in sc_tracks {
            let id = t["id"].as_str().unwrap_or("").to_string();
            if seen.insert(id) {
                tracks.push(t);
            }
        }

        let best = artists
            .first()
            .map(|a| {
                json!({
                    "type": "artist",
                    "id": a.get("id").and_then(|v| v.as_str()).unwrap_or(""),
                    "title": a.get("name").and_then(|v| v.as_str()).unwrap_or(""),
                    "subtitle": "Артист",
                    "coverUrl": a.get("avatarUrl")
                        .or_else(|| a.get("coverUrl"))
                        .and_then(|v| v.as_str())
                        .unwrap_or("")
                })
            })
            .or_else(|| {
                tracks.first().map(|t| {
                    json!({
                        "type": "track",
                        "id": t.get("id").and_then(|v| v.as_str()).unwrap_or(""),
                        "title": t.get("title").and_then(|v| v.as_str()).unwrap_or(""),
                        "subtitle": t.get("artist").and_then(|v| v.as_str()).unwrap_or(""),
                        "coverUrl": t.get("coverUrl").and_then(|v| v.as_str()).unwrap_or(""),
                        "track": t
                    })
                })
            });

        let spotify_notice = if want_sp && sp_needs_login && !use_all {
            json!({ "message": "Для поиска по Spotify войди в аккаунт Spotify" })
        } else {
            Value::Null
        };

        json!({
            "ok": true,
            "tracks": tracks,
            "artists": artists,
            "albums": albums,
            "bestResult": best,
            "sources": { "yandex": want_ym, "soundcloud": want_sc, "spotify": want_sp },
            "spotifyNotice": spotify_notice
        })
    }

    async fn search_soundcloud(&self, q: &str) -> Vec<Value> {
        let cid = match self.get_sc_client_id().await {
            Some(c) => c,
            None => return Vec::new(),
        };
        let url = format!(
            "https://api-v2.soundcloud.com/search/tracks?q={}&client_id={}&limit=12",
            encode_uri(q),
            encode_uri(&cid)
        );
        let v = match self
            .client
            .get(&url)
            .timeout(Duration::from_secs(4))
            .send()
            .await
        {
            Ok(r) if r.status().is_success() => r.json::<Value>().await.ok(),
            _ => None,
        };
        let mut out = Vec::new();
        if let Some(arr) = v.and_then(|x| x.get("collection").cloned()).and_then(|x| x.as_array().cloned()) {
            for t in arr {
                let id = match t.get("id").map(val_to_id) {
                    Some(s) if !s.is_empty() => s,
                    _ => continue,
                };
                let title = t.get("title").and_then(|v| v.as_str()).unwrap_or("Track");
                let artist = t
                    .pointer("/user/username")
                    .and_then(|v| v.as_str())
                    .unwrap_or("SoundCloud");
                let dur_sec = (t.get("duration").and_then(|v| v.as_u64()).unwrap_or(0) + 500) / 1000;
                let cover = t
                    .get("artwork_url")
                    .and_then(|v| v.as_str())
                    .or_else(|| t.pointer("/user/avatar_url").and_then(|v| v.as_str()))
                    .unwrap_or("")
                    .replace("-large", "-t500x500");
                let permalink = t.get("permalink_url").and_then(|v| v.as_str()).unwrap_or("");
                let transcodings = t
                    .pointer("/media/transcodings")
                    .cloned()
                    .unwrap_or(Value::Array(Vec::new()));
                out.push(json!({
                    "id": format!("sc-{id}"),
                    "scId": id,
                    "title": title,
                    "artist": artist,
                    "duration": Self::format_dur(dur_sec),
                    "durationSec": dur_sec,
                    "coverUrl": cover,
                    "permalinkUrl": permalink,
                    "scTranscodings": transcodings,
                    "source": "soundcloud"
                }));
            }
        }
        out
    }

    async fn search_spotify(&self, q: &str) -> (Vec<Value>, Vec<Value>, Vec<Value>) {
        let tok = match self.get_spotify_access_token().await {
            Some(t) => t,
            None => return (Vec::new(), Vec::new(), Vec::new()),
        };
        let url = format!(
            "https://api.spotify.com/v1/search?q={}&type=track,artist,album&limit=12",
            encode_uri(q)
        );
        let resp = match self
            .client
            .get(&url)
            .header("Authorization", format!("Bearer {tok}"))
            .send()
            .await
        {
            Ok(r) if r.status().is_success() => r.json::<Value>().await.ok(),
            _ => None,
        };
        let mut tracks = Vec::new();
        let mut artists = Vec::new();
        let mut albums = Vec::new();
        if let Some(v) = resp {
            if let Some(arr) = v.pointer("/tracks/items").and_then(|x| x.as_array()) {
                for t in arr {
                    if let Some(m) = Self::map_sp_track(t) {
                        tracks.push(m);
                    }
                }
            }
            if let Some(arr) = v.pointer("/artists/items").and_then(|x| x.as_array()) {
                for a in arr.iter().take(6) {
                    if let (Some(id), Some(name)) = (
                        a.get("id").and_then(|x| x.as_str()),
                        a.get("name").and_then(|x| x.as_str()),
                    ) {
                        let img = a
                            .pointer("/images/0/url")
                            .and_then(|x| x.as_str())
                            .unwrap_or("");
                        artists.push(json!({
                            "id": format!("sp-art-{id}"),
                            "spId": id,
                            "name": name,
                            "coverUrl": img,
                            "avatarUrl": img,
                            "source": "spotify"
                        }));
                    }
                }
            }
            if let Some(arr) = v.pointer("/albums/items").and_then(|x| x.as_array()) {
                for a in arr.iter().take(6) {
                    if let (Some(id), Some(name)) = (
                        a.get("id").and_then(|x| x.as_str()),
                        a.get("name").and_then(|x| x.as_str()),
                    ) {
                        let img = a
                            .pointer("/images/0/url")
                            .and_then(|x| x.as_str())
                            .unwrap_or("");
                        let art = a
                            .pointer("/artists/0/name")
                            .and_then(|x| x.as_str())
                            .unwrap_or("");
                        albums.push(json!({
                            "id": format!("sp-alb-{id}"),
                            "spId": id,
                            "title": name,
                            "artist": art,
                            "coverUrl": img,
                            "source": "spotify"
                        }));
                    }
                }
            }
        }
        (tracks, artists, albums)
    }

    pub async fn get_artist_detail(&self, raw_id: &str) -> Value {
        if let Some(sp_id) = raw_id.strip_prefix("sp-art-") {
            if let Some(tok) = self.get_spotify_access_token().await {
                let art_r = self
                    .client
                    .get(&format!("https://api.spotify.com/v1/artists/{sp_id}"))
                    .header("Authorization", format!("Bearer {tok}"))
                    .send()
                    .await;
                let top_r = self
                    .client
                    .get(&format!("https://api.spotify.com/v1/artists/{sp_id}/top-tracks?market=US"))
                    .header("Authorization", format!("Bearer {tok}"))
                    .send()
                    .await;
                if let Ok(r) = art_r {
                    if let Ok(a) = r.json::<Value>().await {
                        let img = a.pointer("/images/0/url").and_then(|v| v.as_str()).unwrap_or("");
                        let tracks: Vec<Value> = match top_r {
                            Ok(tr) => tr
                                .json::<Value>()
                                .await
                                .ok()
                                .and_then(|v| v.get("tracks").and_then(|x| x.as_array()).cloned())
                                .map(|arr| arr.iter().filter_map(Self::map_sp_track).collect())
                                .unwrap_or_default(),
                            Err(_) => Vec::new(),
                        };
                        return json!({
                            "ok": true,
                            "artist": {
                                "id": raw_id,
                                "name": a.get("name").and_then(|v| v.as_str()).unwrap_or(""),
                                "coverUrl": img,
                                "avatarUrl": img,
                                "source": "spotify"
                            },
                            "tracks": tracks,
                            "albums": [],
                            "singles": [],
                            "collaborations": [],
                            "related": []
                        });
                    }
                }
            }
            return json!({ "ok": false, "error": "Не удалось загрузить артиста Spotify" });
        }

        let ym_id = raw_id.strip_prefix("ym-art-").unwrap_or(raw_id);
        let brief_path = format!("/artists/{ym_id}/brief-info");
        let sim_path = format!("/artists/{ym_id}/similar");
        let (brief, sim) = tokio::join!(
            self.ym_get_json(&brief_path),
            self.ym_get_json(&sim_path)
        );
        let art_obj = match brief.as_ref().and_then(|b| b.pointer("/result/artist")) {
            Some(a) => a,
            None => return json!({ "ok": false, "error": "Не удалось загрузить артиста" }),
        };
        let tracks: Vec<Value> = brief
            .as_ref()
            .and_then(|b| b.pointer("/result/popularTracks"))
            .and_then(|v| v.as_array())
            .map(|arr| arr.iter().filter_map(Self::map_ym_track).collect())
            .unwrap_or_default();
        let all_albums: Vec<Value> = brief
            .as_ref()
            .and_then(|b| b.pointer("/result/albums"))
            .and_then(|v| v.as_array())
            .map(|arr| arr.iter().filter_map(Self::map_ym_album).collect())
            .unwrap_or_default();
        let singles: Vec<Value> = all_albums
            .iter()
            .filter(|a| a.get("type").and_then(|v| v.as_str()) == Some("single"))
            .cloned()
            .collect();
        let albums: Vec<Value> = all_albums
            .into_iter()
            .filter(|a| a.get("type").and_then(|v| v.as_str()) != Some("single"))
            .collect();
        let related: Vec<Value> = sim
            .as_ref()
            .and_then(|s| s.pointer("/result/similarArtists"))
            .and_then(|v| v.as_array())
            .map(|arr| arr.iter().filter_map(Self::map_ym_artist).collect())
            .unwrap_or_default();

        json!({
            "ok": true,
            "artist": Self::map_ym_artist(art_obj),
            "tracks": tracks,
            "albums": albums,
            "singles": singles,
            "collaborations": [],
            "related": related
        })
    }

    pub async fn get_album_detail(&self, raw_id: &str) -> Value {
        if let Some(sp_id) = raw_id.strip_prefix("sp-alb-") {
            if let Some(tok) = self.get_spotify_access_token().await {
                if let Ok(r) = self
                    .client
                    .get(&format!("https://api.spotify.com/v1/albums/{sp_id}"))
                    .header("Authorization", format!("Bearer {tok}"))
                    .send()
                    .await
                {
                    if let Ok(a) = r.json::<Value>().await {
                        let cover = a.pointer("/images/0/url").and_then(|v| v.as_str()).unwrap_or("");
                        let alb_name = a.get("name").and_then(|v| v.as_str()).unwrap_or("Альбом");
                        let tracks: Vec<Value> = a
                            .pointer("/tracks/items")
                            .and_then(|v| v.as_array())
                            .map(|arr| {
                                arr.iter()
                                    .filter_map(|t| {
                                        let mut t_clone = t.clone();
                                        if let Some(obj) = t_clone.as_object_mut() {
                                            obj.insert(
                                                "album".into(),
                                                json!({ "id": sp_id, "name": alb_name, "images": [{ "url": cover }] }),
                                            );
                                        }
                                        Self::map_sp_track(&t_clone)
                                    })
                                    .collect()
                            })
                            .unwrap_or_default();
                        return json!({
                            "ok": true,
                            "album": {
                                "id": raw_id,
                                "title": alb_name,
                                "artist": a.pointer("/artists/0/name").and_then(|v| v.as_str()).unwrap_or(""),
                                "coverUrl": cover,
                                "source": "spotify"
                            },
                            "tracks": tracks
                        });
                    }
                }
            }
            return json!({ "ok": false, "error": "Не удалось загрузить альбом Spotify" });
        }

        let ym_id = raw_id.strip_prefix("ym-alb-").unwrap_or(raw_id);
        let d = match self.ym_get_json(&format!("/albums/{ym_id}/with-tracks")).await {
            Some(v) => v,
            None => return json!({ "ok": false, "error": "Не удалось загрузить альбом" }),
        };
        let res = match d.get("result") {
            Some(r) => r,
            None => return json!({ "ok": false, "error": "Не удалось загрузить альбом" }),
        };
        let mut tracks = Vec::new();
        if let Some(vols) = res.get("volumes").and_then(|v| v.as_array()) {
            for vol in vols {
                if let Some(arr) = vol.as_array() {
                    for t in arr {
                        if let Some(m) = Self::map_ym_track(t) {
                            tracks.push(m);
                        }
                    }
                }
            }
        }
        json!({
            "ok": true,
            "album": Self::map_ym_album(res),
            "tracks": tracks
        })
    }

    pub async fn get_track_wave(&self, seed: &Value) -> Value {
        let mut ym_id = seed
            .get("ymId")
            .and_then(|v| v.as_str())
            .or_else(|| {
                seed.get("id")
                    .and_then(|v| v.as_str())
                    .and_then(|s| s.strip_prefix("ym-"))
            })
            .unwrap_or("")
            .to_string();

        if !ym_id.chars().all(|c| c.is_ascii_digit()) || ym_id.is_empty() {
            let q = format!(
                "{} {}",
                seed.get("artist").and_then(|v| v.as_str()).unwrap_or(""),
                seed.get("title").and_then(|v| v.as_str()).unwrap_or("")
            );
            if let Some(sr) = self
                .ym_get_json(&format!("/search?text={}&type=track&page=0", encode_uri(q.trim())))
                .await
            {
                if let Some(id_v) = sr.pointer("/result/tracks/results/0/id") {
                    ym_id = val_to_id(id_v);
                }
            }
        }

        let mut tracks = Vec::new();
        let mut seen = HashSet::new();
        if let Some(sid) = seed.get("id").and_then(|v| v.as_str()) {
            seen.insert(sid.to_string());
        }

        if !ym_id.is_empty() && ym_id.chars().all(|c| c.is_ascii_digit()) {
            let rotor_path = format!("/rotor/station/track:{ym_id}/tracks");
            let sim_path = format!("/tracks/{ym_id}/similar");
            let (rotor, sim) = tokio::join!(
                self.ym_get_json(&rotor_path),
                self.ym_get_json(&sim_path)
            );
            if let Some(seq) = rotor.as_ref().and_then(|r| r.pointer("/result/sequence")).and_then(|v| v.as_array()) {
                for s in seq {
                    if let Some(m) = Self::map_ym_track(s.get("track").unwrap_or(s)) {
                        if seen.insert(m["id"].as_str().unwrap_or("").to_string()) {
                            tracks.push(m);
                        }
                    }
                }
            }
            if let Some(arr) = sim.as_ref().and_then(|r| r.pointer("/result/similarTracks")).and_then(|v| v.as_array()) {
                for s in arr {
                    if let Some(m) = Self::map_ym_track(s) {
                        if seen.insert(m["id"].as_str().unwrap_or("").to_string()) {
                            tracks.push(m);
                        }
                    }
                }
            }
        }
        tracks.truncate(45);
        json!({ "ok": true, "tracks": tracks })
    }

    pub async fn get_similar_for_seeds(&self, seeds: &Value) -> Value {
        let arr = match seeds.as_array() {
            Some(a) if !a.is_empty() => a,
            _ => return json!({ "ok": true, "tracks": [] }),
        };
        let lib = self.load_library();
        let mut excluded: HashSet<String> = HashSet::new();
        if let Some(dis) = lib.get("notInterested").and_then(|v| v.as_array()) {
            for x in dis {
                if let Some(s) = x.as_str() {
                    excluded.insert(s.to_string());
                }
            }
        }
        for s in arr {
            if let Some(id) = s.get("id").and_then(|v| v.as_str()) {
                excluded.insert(id.to_string());
            }
        }

        // Query up to 4 taste seeds in parallel and rank tracks recommended by multiple seeds first!
        let futs = futures_util::future::join_all(
            arr.iter().take(4).map(|seed| self.get_track_wave(seed)),
        );
        let results = futs.await;
        let mut score_map: HashMap<String, (f64, Value)> = HashMap::new();
        for (s_idx, res) in results.into_iter().enumerate() {
            let w = (1.0 - (s_idx as f64) * 0.12).max(0.6);
            if let Some(trs) = res.get("tracks").and_then(|v| v.as_array()) {
                for (t_idx, tr) in trs.iter().enumerate() {
                    let tid = tr.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string();
                    if tid.is_empty() || excluded.contains(&tid) {
                        continue;
                    }
                    let base = (40.0 - (t_idx as f64) * 0.7) * w;
                    score_map
                        .entry(tid)
                        .and_modify(|e| {
                            e.0 += base + 22.0;
                        })
                        .or_insert_with(|| (base, tr.clone()));
                }
            }
        }
        let mut ranked: Vec<(f64, Value)> = score_map.into_values().collect();
        ranked.sort_by(|a, b| b.0.partial_cmp(&a.0).unwrap_or(std::cmp::Ordering::Equal));
        let tracks: Vec<Value> = ranked.into_iter().take(50).map(|x| x.1).collect();
        json!({ "ok": true, "tracks": tracks })
    }

    pub async fn import_external_url(&self, raw_url: &str) -> Value {
        let u = raw_url.trim();
        if u.is_empty() {
            return json!({ "ok": false, "error": "Пустая ссылка" });
        }

        // 1. Yandex Music Playlist / Album / Track
        let re_ym_pl = Regex::new(r"(?i)music\.yandex\.[a-z]+/users/([^/]+)/playlists/(\d+)").unwrap();
        if let Some(c) = re_ym_pl.captures(u) {
            if let Some(d) = self
                .ym_get_json(&format!("/users/{}/playlists/{}", encode_uri(&c[1]), &c[2]))
                .await
            {
                if let Some(pl) = d.get("result") {
                    let tracks: Vec<Value> = pl
                        .get("tracks")
                        .and_then(|v| v.as_array())
                        .map(|arr| {
                            arr.iter()
                                .filter_map(|x| Self::map_ym_track(x.get("track").unwrap_or(x)))
                                .collect()
                        })
                        .unwrap_or_default();
                    return json!({
                        "ok": true,
                        "kind": "playlist",
                        "name": pl.get("title").and_then(|v| v.as_str()).unwrap_or("Плейлист Яндекс"),
                        "coverUrl": Self::ym_cover_url(pl.get("ogImage").and_then(|v| v.as_str()), "400x400"),
                        "tracks": tracks
                    });
                }
            }
            return json!({ "ok": false, "error": "Не удалось открыть плейлист Яндекс Музыки" });
        }

        let re_ym_alb = Regex::new(r"(?i)music\.yandex\.[a-z]+/album/(\d+)(?:$|[/?#])").unwrap();
        if let Some(c) = re_ym_alb.captures(u) {
            let det = self.get_album_detail(&format!("ym-alb-{}", &c[1])).await;
            if det.get("ok") == Some(&Value::Bool(true)) {
                return json!({
                    "ok": true,
                    "kind": "album",
                    "name": det.pointer("/album/title").and_then(|v| v.as_str()).unwrap_or("Альбом"),
                    "coverUrl": det.pointer("/album/coverUrl").and_then(|v| v.as_str()).unwrap_or(""),
                    "tracks": det.get("tracks").cloned().unwrap_or(json!([]))
                });
            }
        }

        let re_ym_tr = Regex::new(r"(?i)music\.yandex\.[a-z]+/(?:album/\d+/)?track/(\d+)").unwrap();
        if let Some(c) = re_ym_tr.captures(u) {
            if let Some(d) = self.ym_get_json(&format!("/tracks/{}", &c[1])).await {
                let tr_obj = d.pointer("/result/0").or_else(|| d.get("result"));
                if let Some(m) = tr_obj.and_then(Self::map_ym_track) {
                    return json!({
                        "ok": true,
                        "kind": "track",
                        "name": m["title"],
                        "coverUrl": m["coverUrl"],
                        "tracks": [m]
                    });
                }
            }
        }

        // 2. Spotify Playlist / Album / Track (up to 500 tracks via API + embed fallback)
        let re_sp_pl = Regex::new(r"(?i)open\.spotify\.com/(?:intl-[^/]+/)?playlist/([a-zA-Z0-9]+)").unwrap();
        if let Some(c) = re_sp_pl.captures(u) {
            let pid = &c[1];
            if let Some(tok) = self.get_spotify_access_token().await {
                if let Ok(r) = self
                    .client
                    .get(&format!("https://api.spotify.com/v1/playlists/{pid}?fields=name,images,tracks(items(track(id,name,duration_ms,artists(id,name),album(id,name,images))),next,total)"))
                    .header("Authorization", format!("Bearer {tok}"))
                    .send()
                    .await
                {
                    if r.status().is_success() {
                        if let Ok(pl) = r.json::<Value>().await {
                            let name = pl.get("name").and_then(|v| v.as_str()).unwrap_or("Spotify Playlist").to_string();
                            let cover = pl.pointer("/images/0/url").and_then(|v| v.as_str()).unwrap_or("").to_string();
                            let mut tracks = Vec::new();
                            let mut next_url = pl.pointer("/tracks/next").and_then(|v| v.as_str()).map(|s| s.to_string());
                            if let Some(items) = pl.pointer("/tracks/items").and_then(|v| v.as_array()) {
                                for it in items {
                                    if let Some(m) = it.get("track").and_then(Self::map_sp_track) {
                                        tracks.push(m);
                                    }
                                }
                            }
                            while let Some(nu) = next_url {
                                if tracks.len() >= 500 {
                                    break;
                                }
                                let page = match self
                                    .client
                                    .get(&nu)
                                    .header("Authorization", format!("Bearer {tok}"))
                                    .send()
                                    .await
                                {
                                    Ok(pr) if pr.status().is_success() => pr.json::<Value>().await.ok(),
                                    _ => None,
                                };
                                next_url = None;
                                if let Some(pv) = page {
                                    if let Some(items) = pv.get("items").and_then(|v| v.as_array()) {
                                        for it in items {
                                            if let Some(m) = it.get("track").and_then(Self::map_sp_track) {
                                                tracks.push(m);
                                            }
                                        }
                                    }
                                    next_url = pv.get("next").and_then(|v| v.as_str()).map(|s| s.to_string());
                                }
                            }
                            if !tracks.is_empty() {
                                return json!({
                                    "ok": true,
                                    "kind": "playlist",
                                    "name": name,
                                    "coverUrl": cover,
                                    "tracks": tracks
                                });
                            }
                        }
                    }
                }
            }
            // Anonymous embed fallback (works even without sp_dc!)
            if let Ok(resp) = self
                .client
                .get(&format!("https://open.spotify.com/embed/playlist/{pid}"))
                .send()
                .await
            {
                if let Ok(html) = resp.text().await {
                    if let Some(caps) = SP_NEXT_RE.captures(&html) {
                        if let Ok(nd) = serde_json::from_str::<Value>(&caps[1]) {
                            let entity = nd.pointer("/props/pageProps/state/data/entity");
                            let name = entity
                                .and_then(|e| e.get("name"))
                                .and_then(|v| v.as_str())
                                .unwrap_or("Spotify Playlist");
                            let cover = entity
                                .and_then(|e| e.pointer("/coverArt/sources/0/url"))
                                .and_then(|v| v.as_str())
                                .unwrap_or("");
                            let tracks: Vec<Value> = entity
                                .and_then(|e| e.get("trackList"))
                                .and_then(|v| v.as_array())
                                .map(|arr| {
                                    arr.iter()
                                        .filter_map(|t| {
                                            let title = t.get("title").and_then(|v| v.as_str())?;
                                            let artist = t.get("subtitle").and_then(|v| v.as_str()).unwrap_or("Unknown");
                                            let uri = t.get("uri").and_then(|v| v.as_str()).unwrap_or("");
                                            let tid = uri.rsplit(':').next().unwrap_or("unk");
                                            let dur_sec = (t.get("duration").and_then(|v| v.as_u64()).unwrap_or(0) + 500) / 1000;
                                            Some(json!({
                                                "id": format!("sp-{tid}"),
                                                "spId": tid,
                                                "title": title,
                                                "artist": artist,
                                                "duration": Self::format_dur(dur_sec),
                                                "durationSec": dur_sec,
                                                "coverUrl": cover,
                                                "source": "spotify"
                                            }))
                                        })
                                        .collect()
                                })
                                .unwrap_or_default();
                            if !tracks.is_empty() {
                                return json!({
                                    "ok": true,
                                    "kind": "playlist",
                                    "name": name,
                                    "coverUrl": cover,
                                    "tracks": tracks
                                });
                            }
                        }
                    }
                }
            }
            return json!({ "ok": false, "error": "Не удалось импортировать плейлист Spotify" });
        }

        let re_sp_alb = Regex::new(r"(?i)open\.spotify\.com/(?:intl-[^/]+/)?album/([a-zA-Z0-9]+)").unwrap();
        if let Some(c) = re_sp_alb.captures(u) {
            let det = self.get_album_detail(&format!("sp-alb-{}", &c[1])).await;
            if det.get("ok") == Some(&Value::Bool(true)) {
                return json!({
                    "ok": true,
                    "kind": "album",
                    "name": det.pointer("/album/title").and_then(|v| v.as_str()).unwrap_or("Spotify Album"),
                    "coverUrl": det.pointer("/album/coverUrl").and_then(|v| v.as_str()).unwrap_or(""),
                    "tracks": det.get("tracks").cloned().unwrap_or(json!([]))
                });
            }
        }

        json!({ "ok": false, "error": "Поддерживаются ссылки Яндекс Музыки и Spotify (плейлисты, альбомы, треки)" })
    }

    async fn is_ym_track_censored(&self, ym_id: &str) -> bool {
        let Some(meta) = self.ym_get_json(&format!("/tracks/{ym_id}")).await else {
            return false;
        };
        let Some(t) = meta.pointer("/result/0") else {
            return false;
        };
        // Unavailable / blocked by rights on Yandex (e.g. RKN-removed track like ym-151855578)
        if t.get("available").and_then(|v| v.as_bool()) == Some(false)
            || t.get("error").is_some()
        {
            return true;
        }
        if let Some(ver) = t.get("version").and_then(|v| v.as_str()) {
            let low = ver.to_lowercase();
            if low.contains("clean") || low.contains("цензур") || low.contains("edited") || low.contains("no mat") {
                return true;
            }
        }
        if let Some(arr) = t.get("disclaimers").and_then(|v| v.as_array()) {
            for d in arr {
                if let Some(s) = d.as_str() {
                    // Only modal/censored/clean disclaimers indicate censorship or removal;
                    // exclamationIcon/descriptionText appear on every normal explicit track.
                    if s == "modal"
                        || s.starts_with("modal:")
                        || s.eq_ignore_ascii_case("censored")
                        || s.eq_ignore_ascii_case("clean")
                    {
                        return true;
                    }
                }
            }
        }
        false
    }

    async fn resolve_skysound7(&self, artist: &str, title: &str, target_dur_sec: u64) -> Option<(String, String)> {
        let primary_artist = artist.split(',').next().unwrap_or(artist).trim();
        let q = format!("{primary_artist} {title}").trim().to_string();
        if q.is_empty() {
            return None;
        }
        let search_url = format!("https://skysound7.com/search?q={}", encode_uri(&q));
        let html = match self
            .client
            .get(&search_url)
            .header("Accept-Language", "ru-RU,ru;q=0.9")
            .timeout(Duration::from_secs(6))
            .send()
            .await
        {
            Ok(r) if r.status().is_success() => r.text().await.ok()?,
            _ => return None,
        };

        let wt = norm_match_text(title);
        let wa = norm_match_text(primary_artist);
        if wt.is_empty() {
            return None;
        }

        let bad_words = [
            "slowed", "reverb", "sped up", "speed up", "nightcore", "remix",
            "hardtekk", "phonk", "cover", "кавер", "минус", "minus", "instrumental",
            "no voice", "no mat", "без мата", "clean", "censored", "цензур",
            "synth", "8d", "bass boosted", "live", "концерт", "reupload",
        ];

        let mut cands: Vec<(i32, String)> = Vec::new();
        for cap in SKY_ITEM_RE.captures_iter(&html) {
            let block = &cap[1];
            let Some(url) = SKY_URL_RE.captures(block).and_then(|c| c.get(1)).map(|m| m.as_str().trim().to_string()) else {
                continue;
            };
            if !url.starts_with("http://") && !url.starts_with("https://") {
                continue;
            }
            let raw_t = SKY_TITLE_RE
                .captures(block)
                .and_then(|c| c.get(1))
                .map(|m| m.as_str().trim())
                .unwrap_or("");
            let raw_a = SKY_ARTIST_RE
                .captures(block)
                .and_then(|c| c.get(1))
                .map(|m| m.as_str().trim())
                .unwrap_or("");
            let raw_dur = SKY_DUR_RE
                .captures(block)
                .and_then(|c| c.get(1))
                .map(|m| m.as_str().trim())
                .unwrap_or("");

            let ct = norm_match_text(raw_t);
            let ca = norm_match_text(raw_a);
            let mut score: i32 = 0;
            if ct == wt {
                score += 100;
            } else if wt.chars().count() >= 4 && ct.contains(&wt) {
                score += 55;
            } else {
                continue;
            }
            if !wa.is_empty() && (ca == wa || ca.contains(&wa) || wa.contains(&ca)) {
                score += 50;
            }

            let raw_t_low = raw_t.to_lowercase();
            let want_t_low = title.to_lowercase();
            for bw in bad_words {
                if raw_t_low.contains(bw) && !want_t_low.contains(bw) {
                    score -= 80;
                }
            }

            if target_dur_sec >= 40 {
                let mut parts = raw_dur.split(':');
                if let (Some(ms), Some(ss)) = (parts.next(), parts.next()) {
                    if let (Ok(mut mins), Ok(secs)) = (ms.trim().parse::<u64>(), ss.trim().parse::<u64>()) {
                        // skysound7 occasionally glitches "02:24" as "62:24"
                        if mins >= 60 && mins < 75 {
                            mins -= 60;
                        }
                        let d = mins * 60 + secs;
                        let diff = d.abs_diff(target_dur_sec);
                        if diff <= 15 {
                            score += 20;
                        } else if diff > 45 {
                            score -= 35;
                        }
                    }
                }
            }

            if score >= 90 {
                cands.push((score, url));
            }
        }

        cands.sort_by(|a, b| b.0.cmp(&a.0));
        for (_sc, url) in cands.into_iter().take(3) {
            if let Ok(resp) = self
                .client
                .head(&url)
                .header("Referer", "https://skysound7.com/")
                .timeout(Duration::from_secs(4))
                .send()
                .await
            {
                if !resp.status().is_success() {
                    continue;
                }
                let cl = resp
                    .headers()
                    .get(reqwest::header::CONTENT_LENGTH)
                    .and_then(|v| v.to_str().ok())
                    .and_then(|s| s.parse::<u64>().ok())
                    .unwrap_or(0);
                // Reject tiny error payloads (< 500 KB) or 30s previews
                if cl > 0 && cl < 500_000 {
                    continue;
                }
                let ct = resp
                    .headers()
                    .get(reqwest::header::CONTENT_TYPE)
                    .and_then(|v| v.to_str().ok())
                    .map(|s| s.split(';').next().unwrap_or(s).trim())
                    .filter(|s| s.starts_with("audio/"))
                    .unwrap_or("audio/mpeg")
                    .to_string();
                return Some((url, ct));
            }
        }
        None
    }

    async fn resolve_yandex_direct(&self, ym_id: &str) -> Option<(String, String, bool)> {
        let info = self
            .ym_get_json(&format!("/tracks/{ym_id}/download-info"))
            .await?;
        let arr = info.get("result")?.as_array()?;
        // Strongly prefer FULL (non-preview) streams; only fall back to preview=true if no full stream exists.
        let full_mp3 = arr
            .iter()
            .filter(|x| {
                x.get("preview").and_then(|v| v.as_bool()) != Some(true)
                    && x.get("codec").and_then(|v| v.as_str()) == Some("mp3")
            })
            .max_by_key(|x| x.get("bitrateInKbps").and_then(|v| v.as_u64()).unwrap_or(0));
        let full_any = arr
            .iter()
            .filter(|x| x.get("preview").and_then(|v| v.as_bool()) != Some(true))
            .max_by_key(|x| x.get("bitrateInKbps").and_then(|v| v.as_u64()).unwrap_or(0));
        let preview_mp3 = arr
            .iter()
            .filter(|x| x.get("codec").and_then(|v| v.as_str()) == Some("mp3"))
            .max_by_key(|x| x.get("bitrateInKbps").and_then(|v| v.as_u64()).unwrap_or(0));

        let best = full_mp3.or(full_any).or(preview_mp3).or_else(|| arr.first())?;
        let is_preview = best.get("preview").and_then(|v| v.as_bool()).unwrap_or(false);
        let dl_url = best.get("downloadInfoUrl")?.as_str()?;
        let xml = self.client.get(dl_url).send().await.ok()?.text().await.ok()?;
        let host = YM_HOST_RE.captures(&xml)?.get(1)?.as_str();
        let path = YM_PATH_RE.captures(&xml)?.get(1)?.as_str();
        let ts = YM_TS_RE.captures(&xml)?.get(1)?.as_str();
        let s = YM_S_RE.captures(&xml)?.get(1)?.as_str();
        let sign_input = format!("XGRlBW9FXlekgbPrRHuSiA{}{}", path.trim_start_matches('/'), s);
        let sign = md5_hex(sign_input.as_bytes());
        let final_url = format!("https://{host}/get-mp3/{sign}/{ts}{path}");
        Some((final_url, "audio/mpeg".to_string(), is_preview))
    }

    async fn resolve_soundcloud_direct(&self, track: &Value) -> Option<(String, String)> {
        let cid = self.get_sc_client_id().await?;
        if track.get("snipped").and_then(|v| v.as_bool()) == Some(true) {
            return None;
        }
        let transcodings = track.get("scTranscodings").and_then(|v| v.as_array())?;
        // 1) Prefer progressive MP3
        if let Some(tc) = transcodings
            .iter()
            .find(|t| t.pointer("/format/protocol").and_then(|v| v.as_str()) == Some("progressive"))
        {
            if let Some(tc_url) = tc.get("url").and_then(|v| v.as_str()) {
                let sep = if tc_url.contains('?') { '&' } else { '?' };
                let req_url = format!("{tc_url}{sep}client_id={}", encode_uri(&cid));
                if let Ok(r) = self.client.get(&req_url).send().await {
                    if let Ok(v) = r.json::<Value>().await {
                        if let Some(final_url) = v.get("url").and_then(|x| x.as_str()) {
                            return Some((final_url.to_string(), "audio/mpeg".to_string()));
                        }
                    }
                }
            }
        }
        // 2) Fallback to SoundCloud HLS (MP3 or fMP4 M4A segments -> full-length playable file)
        let hls_mp3 = transcodings.iter().find(|t| {
            let proto = t.pointer("/format/protocol").and_then(|v| v.as_str()).unwrap_or("");
            let mime = t.pointer("/format/mime_type").and_then(|v| v.as_str()).unwrap_or("").to_lowercase();
            proto == "hls" && (mime.contains("audio/mpeg") || mime.contains("mpegurl"))
        });
        let hls_mp4 = transcodings.iter().find(|t| {
            let proto = t.pointer("/format/protocol").and_then(|v| v.as_str()).unwrap_or("");
            let mime = t.pointer("/format/mime_type").and_then(|v| v.as_str()).unwrap_or("").to_lowercase();
            proto == "hls" && mime.contains("audio/mp4")
        });
        let chosen = hls_mp3
            .map(|t| (t, "application/x-sc-hls-mp3"))
            .or_else(|| hls_mp4.map(|t| (t, "application/x-sc-hls-m4a")));
        if let Some((tc, kind)) = chosen {
            let tc_url = tc.get("url")?.as_str()?;
            let sep = if tc_url.contains('?') { '&' } else { '?' };
            let req_url = format!("{tc_url}{sep}client_id={}", encode_uri(&cid));
            let v = self.client.get(&req_url).send().await.ok()?.json::<Value>().await.ok()?;
            let m3u8_url = v.get("url")?.as_str()?.to_string();
            return Some((m3u8_url, kind.to_string()));
        }
        None
    }

    async fn download_hls_to_file(&self, m3u8_url: &str, tmp: &PathBuf) -> bool {
        let m3u8_text = match self.client.get(m3u8_url).timeout(Duration::from_secs(12)).send().await {
            Ok(r) if r.status().is_success() => match r.text().await {
                Ok(t) => t,
                Err(_) => return false,
            },
            _ => return false,
        };
        let base_url = reqwest::Url::parse(m3u8_url).ok();
        let resolve_seg = |raw: &str| -> String {
            let trimmed = raw.trim();
            if trimmed.starts_with("http://") || trimmed.starts_with("https://") {
                return trimmed.to_string();
            }
            if let Some(ref b) = base_url {
                if let Ok(joined) = b.join(trimmed) {
                    return joined.to_string();
                }
            }
            trimmed.to_string()
        };

        let mut seg_urls: Vec<String> = Vec::new();
        for line in m3u8_text.lines() {
            let l = line.trim();
            if l.is_empty() {
                continue;
            }
            if let Some(rest) = l.strip_prefix("#EXT-X-MAP:") {
                if let Some(uri_idx) = rest.find("URI=\"") {
                    let after = &rest[uri_idx + 5..];
                    if let Some(end_q) = after.find('"') {
                        seg_urls.push(resolve_seg(&after[..end_q]));
                    }
                }
                continue;
            }
            if l.starts_with('#') {
                continue;
            }
            seg_urls.push(resolve_seg(l));
        }
        if seg_urls.is_empty() {
            return false;
        }

        // Download HLS segments concurrently in ordered batches of 8
        let mut all_bytes: Vec<u8> = Vec::new();
        for batch in seg_urls.chunks(8) {
            let mut js = tokio::task::JoinSet::new();
            for (idx, u) in batch.iter().enumerate() {
                let c = self.client.clone();
                let u = u.clone();
                js.spawn(async move {
                    let res = match c.get(&u).timeout(Duration::from_secs(15)).send().await {
                        Ok(r) if r.status().is_success() => r.bytes().await.ok(),
                        _ => None,
                    };
                    (idx, res)
                });
            }
            let mut ordered: Vec<Option<bytes::Bytes>> = vec![None; batch.len()];
            while let Some(joined) = js.join_next().await {
                if let Ok((idx, data)) = joined {
                    if idx < ordered.len() {
                        ordered[idx] = data;
                    }
                }
            }
            for item in ordered {
                let Some(b) = item else {
                    return false;
                };
                all_bytes.extend_from_slice(&b);
            }
        }
        if all_bytes.len() < 8192 {
            return false;
        }
        fs::write(tmp, &all_bytes).is_ok()
    }

    async fn resolve_by_query(&self, artist: &str, title: &str) -> Option<(String, String, String, bool)> {
        let q = format!("{artist} {title}").trim().to_string();
        if q.is_empty() {
            return None;
        }
        let mut ym_preview_fallback: Option<(String, String, String, bool)> = None;
        // 1) Try Yandex Music ONLY for tracks whose title actually matches (never let "17" hijack "семнадцать ножевых"!)
        if let Some(sr) = self
            .ym_get_json(&format!("/search?text={}&type=track&page=0", encode_uri(&q)))
            .await
        {
            if let Some(arr) = sr.pointer("/result/tracks/results").and_then(|v| v.as_array()) {
                for item in arr.iter().take(4) {
                    let cand_title = item.get("title").and_then(|v| v.as_str()).unwrap_or("");
                    if !title.trim().is_empty() && !title_matches_strict(cand_title, title) {
                        continue;
                    }
                    if item.get("available").and_then(|v| v.as_bool()) == Some(false) {
                        continue;
                    }
                    if let Some(yid) = item.get("id").map(val_to_id) {
                        if let Some((u, ct, is_prev)) = self.resolve_yandex_direct(&yid).await {
                            if !is_prev {
                                return Some((u, ct, "yandex".to_string(), false));
                            }
                            if ym_preview_fallback.is_none() {
                                ym_preview_fallback = Some((u, ct, "yandex".to_string(), true));
                            }
                        }
                    }
                }
            }
        }
        // 1.5) Try SkySound7 (full uncensored MP3/AAC, works directly in Russia without VPN)
        if let Some((u, ct)) = self.resolve_skysound7(artist, title, 0).await {
            return Some((u, ct, "skysound7".to_string(), false));
        }
        // 2) Try SoundCloud (progressive + HLS full-length!), preferring matching full-length tracks
        let sc_list = self.search_soundcloud(&q).await;
        let title_low = title.trim().to_lowercase();
        let artist_low = artist.split(',').next().unwrap_or(artist).trim().to_lowercase();
        let mut scored_sc: Vec<(i32, &Value)> = sc_list
            .iter()
            .filter(|tr| {
                let dur = tr.get("durationSec").and_then(|v| v.as_u64()).unwrap_or(0);
                dur == 0 || dur >= 40
            })
            .map(|tr| {
                let t = tr.get("title").and_then(|v| v.as_str()).unwrap_or("").to_lowercase();
                let a = tr.get("artist").and_then(|v| v.as_str()).unwrap_or("").to_lowercase();
                let combined = format!("{a} {t}");
                let mut sc = 0i32;
                if !title_low.is_empty() && t.contains(&title_low) {
                    sc += 50;
                }
                if !artist_low.is_empty() && combined.contains(&artist_low) {
                    sc += 35;
                }
                if (t.contains("slowed") || t.contains("reverb") || t.contains("sped up") || t.contains("nightcore") || t.contains("remix") || t.contains("cover"))
                    && !title_low.contains("slowed")
                    && !title_low.contains("remix")
                    && !title_low.contains("cover")
                {
                    sc -= 25;
                }
                (sc, tr)
            })
            .collect();
        scored_sc.sort_by(|a, b| b.0.cmp(&a.0));
        for (_, tr) in scored_sc.into_iter().take(4) {
            if let Some((u, ct)) = self.resolve_soundcloud_direct(tr).await {
                return Some((u, ct, "soundcloud".to_string(), false));
            }
        }
        // 3) Try Piped YouTube Music fallback
        for inst in [
            "https://pipedapi.kavin.rocks",
            "https://api.piped.private.coffee",
        ] {
            let su = format!("{inst}/search?q={}&filter=music_songs", encode_uri(&q));
            if let Ok(r) = self.client.get(&su).timeout(Duration::from_secs(6)).send().await {
                if let Ok(v) = r.json::<Value>().await {
                    if let Some(vid_url) = v.pointer("/items/0/url").and_then(|x| x.as_str()) {
                        if let Some(vid) = vid_url.split("v=").nth(1) {
                            if let Ok(sr) = self
                                .client
                                .get(&format!("{inst}/streams/{vid}"))
                                .timeout(Duration::from_secs(7))
                                .send()
                                .await
                            {
                                if let Ok(sv) = sr.json::<Value>().await {
                                    if let Some(best) = sv
                                        .get("audioStreams")
                                        .and_then(|x| x.as_array())
                                        .and_then(|a| {
                                            a.iter()
                                                .filter(|s| {
                                                    s.get("mimeType")
                                                        .and_then(|m| m.as_str())
                                                        .unwrap_or("")
                                                        .starts_with("audio/")
                                                })
                                                .max_by_key(|s| {
                                                    s.get("bitrate").and_then(|b| b.as_u64()).unwrap_or(0)
                                                })
                                        })
                                    {
                                        if let Some(au) = best.get("url").and_then(|x| x.as_str()) {
                                            let mt = best
                                                .get("mimeType")
                                                .and_then(|x| x.as_str())
                                                .unwrap_or("audio/mp4")
                                                .split(';')
                                                .next()
                                                .unwrap_or("audio/mp4")
                                                .to_string();
                                            return Some((au.to_string(), mt, "youtube".to_string(), false));
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        ym_preview_fallback
    }

    pub fn find_local_or_cached_file(&self, id: &str) -> Option<PathBuf> {
        if let Ok(g) = self.local_map.try_read() {
            if let Some(p) = g.get(id) {
                if p.is_file() {
                    return Some(p.clone());
                }
            }
        }
        let safe_id = safe_track_filename(id);
        for dir in [Self::downloads_dir(), Self::cache_dir()] {
            for ext in ["mp3", "aac", "m4a", "ogg", "flac", "wav", "opus", "webm"] {
                let p = dir.join(format!("{safe_id}.{ext}"));
                if p.is_file() {
                    return Some(p);
                }
            }
        }
        None
    }

    pub async fn resolve_track_stream(&self, payload: &Value) -> Value {
        let track = match payload.get("track") {
            Some(t) if t.is_object() => t,
            _ => return json!({ "ok": false, "error": "Нет данных трека" }),
        };
        let force = payload.get("forceRefresh").and_then(|v| v.as_bool()).unwrap_or(false);
        let id = track.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string();
        if id.is_empty() {
            return json!({ "ok": false, "error": "Пустой ID трека" });
        }
        let port = *self.stream_port.read().await;

        if let Some(lp) = track.get("localPath").and_then(|v| v.as_str()) {
            let p = PathBuf::from(lp);
            if p.is_file() {
                self.local_map.write().await.insert(id.clone(), p);
                return json!({
                    "ok": true,
                    "streamUrl": self.make_stream_url(port, &id),
                    "source": "local",
                    "previewOnly": false
                });
            }
        }

        let dur_sec = track.get("durationSec").and_then(|v| v.as_u64()).unwrap_or(0);
        if !force {
            if let Some(fp) = self.find_local_or_cached_file(&id) {
                let is_in_cache = fp.starts_with(Self::cache_dir());
                let file_len = fs::metadata(&fp).map(|m| m.len()).unwrap_or(0);
                // Auto-invalidate stale 30s preview files (~470 KB @ 128kbps) cached before OAuth token was fixed!
                let looks_like_stale_preview = is_in_cache && file_len > 0 && file_len < 560_000 && (dur_sec == 0 || dur_sec >= 50);
                if looks_like_stale_preview && self.get_ym_token().is_some() {
                    let _ = fs::remove_file(&fp);
                } else {
                    return json!({
                        "ok": true,
                        "streamUrl": self.make_stream_url(port, &id),
                        "source": "cache",
                        "previewOnly": false
                    });
                }
            }
        }

        if !force {
            if let Some(cached) = self.resolved_cache.read().await.get(&id).cloned() {
                if cached.cached_at.elapsed() < Duration::from_secs(1200) {
                    return json!({
                        "ok": true,
                        "streamUrl": self.make_stream_url(port, &id),
                        "source": cached.source,
                        "previewOnly": false
                    });
                }
            }
        }

        let artist = track.get("artist").and_then(|v| v.as_str()).unwrap_or("");
        let title = track.get("title").and_then(|v| v.as_str()).unwrap_or("");
        let mut resolved: Option<(String, String, String, bool)> = None;
        let mut preview_fallback: Option<(String, String, String, bool)> = None;

        let mut ym_censored_fallback: Option<(String, String, String, bool)> = None;
        if let Some(yid) = track
            .get("ymId")
            .and_then(|v| v.as_str())
            .or_else(|| id.strip_prefix("ym-"))
        {
            if yid.chars().all(|c| c.is_ascii_digit()) && !yid.is_empty() {
                // Run censorship check and Yandex stream resolution IN PARALLEL (0 extra latency!)
                let (is_censored, ym_direct) = tokio::join!(
                    self.is_ym_track_censored(yid),
                    self.resolve_yandex_direct(yid),
                );
                if is_censored || ym_direct.is_none() {
                    // Track is censored or removed/no-rights on Yandex Music:
                    // 1) Try uncensored SoundCloud original if SC is reachable (0ms skip when negatively cached!)
                    let q = format!("{artist} {title}").trim().to_string();
                    if !q.is_empty() && self.get_sc_client_id().await.is_some() {
                        let sc_list = self.search_soundcloud(&q).await;
                        for tr in sc_list.iter().take(4) {
                            let sc_dur = tr.get("durationSec").and_then(|v| v.as_u64()).unwrap_or(0);
                            if dur_sec >= 60 && sc_dur > 0 && sc_dur.abs_diff(dur_sec) > 25 {
                                continue;
                            }
                            if let Some((u, ct)) = self.resolve_soundcloud_direct(tr).await {
                                resolved = Some((u, ct, "soundcloud".to_string(), false));
                                break;
                            }
                        }
                    }
                    // 2) Try SkySound7 (full uncensored original, works directly in RU without VPN/Zapret!)
                    if resolved.is_none() {
                        if let Some((u, ct)) = self.resolve_skysound7(artist, title, dur_sec).await {
                            resolved = Some((u, ct, "skysound7".to_string(), false));
                        }
                    }
                }
                if resolved.is_none() {
                    if let Some((u, ct, is_prev)) = ym_direct {
                        if !is_prev {
                            if is_censored {
                                ym_censored_fallback = Some((u, ct, "yandex".to_string(), false));
                            } else {
                                resolved = Some((u, ct, "yandex".to_string(), false));
                            }
                        } else {
                            preview_fallback = Some((u, ct, "yandex".to_string(), true));
                        }
                    }
                }
            }
        }
        if resolved.is_none() && id.starts_with("sc-") {
            if let Some((u, ct)) = self.resolve_soundcloud_direct(track).await {
                resolved = Some((u, ct, "soundcloud".to_string(), false));
            }
        }
        if resolved.is_none() && ym_censored_fallback.is_none() {
            if let Some(qres) = self.resolve_by_query(artist, title).await {
                if !qres.3 {
                    resolved = Some(qres);
                } else if preview_fallback.is_none() {
                    preview_fallback = Some(qres);
                }
            }
        }
        if resolved.is_none() {
            resolved = ym_censored_fallback.or(preview_fallback);
        }

        match resolved {
            Some((url, content_type, source, is_preview)) => {
                self.resolved_cache.write().await.insert(
                    id.clone(),
                    ResolvedAudio {
                        url,
                        content_type,
                        source: source.clone(),
                        cached_at: Instant::now(),
                    },
                );
                if payload.get("isPrefetch").and_then(|v| v.as_bool()) == Some(true) {
                    self.spawn_background_cache(id.clone());
                }
                json!({
                    "ok": true,
                    "streamUrl": self.make_stream_url(port, &id),
                    "source": source,
                    "previewOnly": is_preview
                })
            }
            None => json!({ "ok": false, "error": "Не удалось получить аудиопоток" }),
        }
    }

    pub async fn ensure_audio_file_for_playback(&self, id: &str) -> Option<(PathBuf, String)> {
        if let Some(fp) = self.find_local_or_cached_file(id) {
            let ext = fp
                .extension()
                .and_then(|s| s.to_str())
                .map(|s| format!(".{s}"))
                .unwrap_or_else(|| ".mp3".into());
            return Some((fp, mime_from_ext(&ext).to_string()));
        }
        let resolved = self.resolved_cache.read().await.get(id).cloned()?;
        let cache_dir = Self::cache_dir();
        let _ = fs::create_dir_all(&cache_dir);
        let is_hls_mp3 = resolved.content_type == "application/x-sc-hls-mp3";
        let is_hls_m4a = resolved.content_type == "application/x-sc-hls-m4a";
        let ext = if is_hls_m4a || resolved.content_type.contains("mp4") {
            "m4a"
        } else if resolved.content_type.contains("aac") {
            "aac"
        } else if resolved.content_type.contains("ogg") {
            "ogg"
        } else if resolved.content_type.contains("webm") {
            "webm"
        } else {
            "mp3"
        };
        let target = cache_dir.join(format!("{}.{ext}", safe_track_filename(id)));
        let tmp = target.with_extension("part");

        if is_hls_mp3 || is_hls_m4a {
            if !self.download_hls_to_file(&resolved.url, &tmp).await {
                let _ = fs::remove_file(&tmp);
                return None;
            }
            if fs::rename(&tmp, &target).is_err() {
                let _ = fs::copy(&tmp, &target);
                let _ = fs::remove_file(&tmp);
            }
            prune_music_cache(&cache_dir, 200 * 1024 * 1024, &target);
            let mime = if is_hls_m4a { "audio/mp4" } else { "audio/mpeg" };
            return Some((target, mime.to_string()));
        }

        let mut req = self.client.get(&resolved.url).timeout(Duration::from_secs(45));
        if resolved.url.contains("sunproxy.net") || resolved.url.contains("skysound7.com") {
            req = req.header("Referer", "https://skysound7.com/");
        }
        let resp = req.send().await.ok()?;
        if !resp.status().is_success() {
            return None;
        }
        let mut out = tokio::fs::File::create(&tmp).await.ok()?;
        let mut stream = resp.bytes_stream();
        while let Some(chunk) = stream.next().await {
            let data = chunk.ok()?;
            out.write_all(&data).await.ok()?;
        }
        let _ = out.flush().await;
        drop(out);
        let _ = fs::rename(&tmp, &target);
        prune_music_cache(&cache_dir, 200 * 1024 * 1024, &target);
        Some((target, resolved.content_type))
    }

    pub async fn download_track(&self, track: &Value) -> Value {
        let id = track.get("id").and_then(|v| v.as_str()).unwrap_or("").to_string();
        if id.is_empty() {
            return json!({ "ok": false, "error": "Пустой ID трека" });
        }
        let _ = self.events_tx.send(json!({
            "channel": "qusa:music-app-dl-progress",
            "payload": { "id": id, "progress": 5, "status": "resolving" }
        }));

        let res = self
            .resolve_track_stream(&json!({ "track": track, "forceRefresh": false }))
            .await;
        if res.get("ok") != Some(&Value::Bool(true)) {
            return res;
        }

        let dl_dir = Self::downloads_dir();
        if let Err(e) = fs::create_dir_all(&dl_dir) {
            return json!({ "ok": false, "error": e.to_string() });
        }
        let target = dl_dir.join(format!("{}.mp3", safe_track_filename(&id)));

        if let Some(existing) = self.find_local_or_cached_file(&id) {
            if existing != target {
                let _ = fs::copy(&existing, &target);
            }
        } else if let Some(resolved) = self.resolved_cache.read().await.get(&id).cloned() {
            match self
                .client
                .get(&resolved.url)
                .timeout(Duration::from_secs(120))
                .send()
                .await
            {
                Ok(resp) if resp.status().is_success() => {
                    let total = resp.content_length().unwrap_or(0);
                    let mut got: u64 = 0;
                    let tmp = target.with_extension("dl.tmp");
                    let mut f = match tokio::fs::File::create(&tmp).await {
                        Ok(f) => f,
                        Err(e) => return json!({ "ok": false, "error": e.to_string() }),
                    };
                    let mut st = resp.bytes_stream();
                    while let Some(chunk) = st.next().await {
                        let b = match chunk {
                            Ok(b) => b,
                            Err(e) => return json!({ "ok": false, "error": e.to_string() }),
                        };
                        if let Err(e) = f.write_all(&b).await {
                            return json!({ "ok": false, "error": e.to_string() });
                        }
                        got += b.len() as u64;
                        let pct = if total > 0 {
                            ((got * 100) / total).min(99)
                        } else {
                            50
                        };
                        let _ = self.events_tx.send(json!({
                            "channel": "qusa:music-app-dl-progress",
                            "payload": { "id": id, "progress": pct, "status": "downloading" }
                        }));
                    }
                    let _ = f.flush().await;
                    drop(f);
                    let _ = fs::rename(&tmp, &target);
                }
                _ => return json!({ "ok": false, "error": "Не удалось скачать трек" }),
            }
        }

        if !target.is_file() {
            return json!({ "ok": false, "error": "Файл не сохранился" });
        }

        self.local_map
            .write()
            .await
            .insert(id.clone(), target.clone());

        let mut saved_track = track.clone();
        if let Some(obj) = saved_track.as_object_mut() {
            obj.insert("localPath".into(), json!(target.to_string_lossy().to_string()));
            obj.insert("downloaded".into(), Value::Bool(true));
        }

        let lib = self.load_library();
        let mut dls: Vec<Value> = lib
            .get("downloadedTracks")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        dls.retain(|x| x.get("id").and_then(|v| v.as_str()) != Some(&id));
        dls.insert(0, saved_track.clone());
        self.save_library_patch(&json!({ "downloadedTracks": dls }));

        let _ = self.events_tx.send(json!({
            "channel": "qusa:music-app-dl-progress",
            "payload": { "id": id, "progress": 100, "status": "done" }
        }));

        json!({ "ok": true, "track": saved_track, "localPath": target.to_string_lossy().to_string() })
    }

    pub async fn delete_download(&self, id: &str) -> Value {
        if let Some(p) = self.find_local_or_cached_file(id) {
            if p.starts_with(Self::downloads_dir()) {
                let _ = fs::remove_file(&p);
            }
        }
        self.local_map.write().await.remove(id);
        let lib = self.load_library();
        let mut dls: Vec<Value> = lib
            .get("downloadedTracks")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        dls.retain(|x| x.get("id").and_then(|v| v.as_str()) != Some(id));
        self.save_library_patch(&json!({ "downloadedTracks": dls }));
        json!({ "ok": true })
    }

    pub async fn pick_local(&self) -> Value {
        let picked = tokio::task::spawn_blocking(|| {
            new_file_dialog("Выбери аудиофайлы")
                .add_filter(
                    "Аудио",
                    &["mp3", "flac", "wav", "ogg", "m4a", "aac", "opus", "webm"],
                )
                .pick_files()
        })
        .await
        .ok()
        .flatten();

        let files = match picked {
            Some(list) if !list.is_empty() => list,
            _ => return json!({ "ok": false, "canceled": true }),
        };

        let lib = self.load_library();
        let mut existing: Vec<Value> = lib
            .get("localTracks")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        let mut added = Vec::new();
        let mut map_w = self.local_map.write().await;

        for fp in files {
            let fp_str = fp.to_string_lossy().to_string();
            let base = fp
                .file_stem()
                .and_then(|s| s.to_str())
                .unwrap_or("Track")
                .to_string();
            let (artist, title) = if let Some((a, t)) = base.split_once(" - ") {
                (a.trim().to_string(), t.trim().to_string())
            } else {
                ("Локальный файл".to_string(), base)
            };
            let id = format!("loc-{}", &md5_hex(fp_str.as_bytes())[..12]);
            let tr = json!({
                "id": id,
                "title": title,
                "artist": artist,
                "duration": "--:--",
                "durationSec": 0,
                "coverUrl": "",
                "localPath": fp_str,
                "source": "local"
            });
            map_w.insert(id.clone(), fp);
            if !existing.iter().any(|x| x.get("id").and_then(|v| v.as_str()) == Some(&id)) {
                existing.insert(0, tr.clone());
            }
            added.push(tr);
        }
        drop(map_w);
        self.save_library_patch(&json!({ "localTracks": existing }));
        json!({ "ok": true, "tracks": added, "localTracks": existing })
    }

    pub async fn test_network(&self) -> Value {
        let zapret = check_zapret_running().await;
        let targets = [
            ("Yandex Music", "https://api.music.yandex.net/landing3/chart"),
            ("SoundCloud", "https://soundcloud.com"),
            ("Spotify", "https://open.spotify.com"),
            ("LRCLIB", "https://lrclib.net/api/search?q=test"),
        ];
        let mut checks = Vec::new();
        for (name, url) in targets {
            let t0 = Instant::now();
            let ok = self
                .client
                .get(url)
                .timeout(Duration::from_secs(5))
                .send()
                .await
                .map(|r| r.status().as_u16() < 400)
                .unwrap_or(false);
            checks.push(json!({
                "name": name,
                "ok": ok,
                "ms": t0.elapsed().as_millis() as u64
            }));
        }
        json!({ "ok": true, "zapretRunning": zapret, "checks": checks })
    }

    pub fn spotify_status(&self) -> Value {
        let l = self.load_library();
        let connected = l.get("spotifyConnected").and_then(|v| v.as_bool()).unwrap_or(false)
            || l.get("spotifySpDc").and_then(|v| v.as_str()).map(|s| s.trim().len() > 20).unwrap_or(false)
            || l.get("spotifyToken").and_then(|v| v.as_str()).map(|s| s.trim().len() > 20).unwrap_or(false);
        json!({
            "ok": true,
            "connected": connected,
            "userName": l.get("spotifyUserName").and_then(|v| v.as_str()).unwrap_or(""),
            "userAvatar": l.get("spotifyUserAvatar").and_then(|v| v.as_str()).unwrap_or("")
        })
    }

    pub async fn spotify_logout(&self) -> Value {
        *self.sp_token_cache.lock().await = None;
        self.save_library_patch(&json!({
            "spotifyConnected": false,
            "spotifySpDc": "",
            "spotifyToken": "",
            "spotifyUserName": "",
            "spotifyUserAvatar": ""
        }));
        json!({ "ok": true })
    }

    pub async fn spotify_login(&self) -> Value {
        // Check if user already pasted sp_dc in settings, otherwise guide & open Spotify web
        if let Some(tok) = self.get_spotify_access_token().await {
            if let Ok(r) = self
                .client
                .get("https://api.spotify.com/v1/me")
                .header("Authorization", format!("Bearer {tok}"))
                .send()
                .await
            {
                if r.status().is_success() {
                    if let Ok(me) = r.json::<Value>().await {
                        let uname = me.get("display_name").and_then(|v| v.as_str()).unwrap_or("Spotify User");
                        let av = me.pointer("/images/0/url").and_then(|v| v.as_str()).unwrap_or("");
                        self.save_library_patch(&json!({
                            "spotifyConnected": true,
                            "spotifyUserName": uname,
                            "spotifyUserAvatar": av
                        }));
                        return json!({ "ok": true, "connected": true, "userName": uname, "userAvatar": av });
                    }
                }
            }
        }
        #[cfg(windows)]
        {
            let _ = tokio::process::Command::new("explorer.exe")
                .arg("https://open.spotify.com")
                .spawn();
        }
        #[cfg(not(windows))]
        {
            let _ = tokio::process::Command::new("xdg-open")
                .arg("https://open.spotify.com")
                .spawn();
        }
        json!({
            "ok": false,
            "error": "Открыл open.spotify.com в браузере. Вставь cookie sp_dc в настройках Qusa Music для персонального доступа (анонимный поиск и импорт публичных плейлистов уже работают)."
        })
    }
}

fn prune_music_cache(cache_dir: &std::path::Path, max_bytes: u64, keep: &std::path::Path) {
    let mut files: Vec<(std::time::SystemTime, u64, PathBuf)> = Vec::new();
    let mut total: u64 = 0;
    if let Ok(entries) = fs::read_dir(cache_dir) {
        for e in entries.flatten() {
            let p = e.path();
            if p.is_file() {
                if let Ok(meta) = fs::metadata(&p) {
                    let len = meta.len();
                    let mt = meta.modified().unwrap_or(std::time::UNIX_EPOCH);
                    total += len;
                    files.push((mt, len, p));
                }
            }
        }
    }
    if total <= max_bytes {
        return;
    }
    files.sort_by(|a, b| a.0.cmp(&b.0)); // oldest first
    for (_, len, p) in files {
        if total <= max_bytes {
            break;
        }
        if p == keep {
            continue;
        }
        if fs::remove_file(&p).is_ok() {
            total = total.saturating_sub(len);
        }
    }
}

fn val_to_id(v: &Value) -> String {
    match v {
        Value::String(s) => s.clone(),
        Value::Number(n) => n.to_string(),
        _ => String::new(),
    }
}

fn encode_uri(s: &str) -> String {
    url::form_urlencoded::byte_serialize(s.as_bytes())
        .collect::<String>()
        .replace('+', "%20")
}

fn safe_track_filename(id: &str) -> String {
    id.chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '_' { c } else { '_' })
        .take(64)
        .collect()
}

async fn check_zapret_running() -> bool {
    #[cfg(windows)]
    {
        let mut cmd = tokio::process::Command::new("tasklist");
        cmd.args(["/FI", "IMAGENAME eq winws.exe", "/NH"]);
        cmd.creation_flags(0x08000000);
        if let Ok(out) = cmd.output().await {
            let txt = String::from_utf8_lossy(&out.stdout).to_ascii_lowercase();
            if txt.contains("winws.exe") {
                return true;
            }
        }
        false
    }
    #[cfg(not(windows))]
    {
        tokio::process::Command::new("pgrep")
            .args(["-f", "nfqws|tpws|zapret"])
            .status()
            .await
            .map(|s| s.success())
            .unwrap_or(false)
    }
}
