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
    home_cache: Arc<Mutex<Option<(Value, Instant)>>>,
    events_tx: broadcast::Sender<Value>,
}

impl MusicEngine {
    pub fn new(events_tx: broadcast::Sender<Value>) -> Self {
        let client = reqwest::Client::builder()
            .timeout(Duration::from_secs(12))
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
            events_tx,
        };
        eng.seed_local_map();
        eng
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
                cur.insert(k.clone(), v.clone());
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

    async fn ym_get_json(&self, path: &str) -> Option<Value> {
        let url = format!("https://api.music.yandex.net{path}");
        let user_tok = self
            .load_library()
            .get("yandexToken")
            .and_then(|v| v.as_str())
            .map(|s| s.trim().to_string())
            .unwrap_or_default();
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
                if at.elapsed() < Duration::from_secs(3600) {
                    return Some(cid.clone());
                }
            }
        }
        let html = self
            .client
            .get("https://soundcloud.com")
            .send()
            .await
            .ok()?
            .text()
            .await
            .ok()?;
        let scripts: Vec<String> = SC_SCRIPT_RE
            .find_iter(&html)
            .map(|m| m.as_str().to_string())
            .collect();
        for sc_url in scripts.into_iter().rev().take(6) {
            if let Ok(resp) = self.client.get(&sc_url).send().await {
                if let Ok(js) = resp.text().await {
                    if let Some(caps) = SC_CID_RE.captures(&js) {
                        let cid = caps[1].to_string();
                        *self.sc_client_id.lock().await = Some((cid.clone(), Instant::now()));
                        return Some(cid);
                    }
                }
            }
        }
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

    pub async fn get_home_feed(&self) -> Value {
        {
            let g = self.home_cache.lock().await;
            if let Some((ref v, at)) = *g {
                if at.elapsed() < Duration::from_secs(180) {
                    return v.clone();
                }
            }
        }

        let mut chart_tracks = Vec::new();
        if let Some(d) = self.ym_get_json("/landing3/chart").await {
            if let Some(arr) = d
                .pointer("/result/chart/tracks")
                .and_then(|v| v.as_array())
            {
                for item in arr.iter().take(40) {
                    let tr = item.get("track").unwrap_or(item);
                    if let Some(m) = Self::map_ym_track(tr) {
                        chart_tracks.push(m);
                    }
                }
            }
        }

        // Personal recommendations from favorite/recent Yandex IDs
        let lib = self.load_library();
        let mut seed_ym_id: Option<String> = None;
        for key in ["tasteTrackSeeds", "favorites"] {
            if seed_ym_id.is_some() {
                break;
            }
            if let Some(arr) = lib.get(key).and_then(|v| v.as_array()) {
                for item in arr {
                    let yid = item
                        .get("ymId")
                        .and_then(|v| v.as_str())
                        .or_else(|| {
                            item.get("id")
                                .and_then(|v| v.as_str())
                                .and_then(|s| s.strip_prefix("ym-"))
                        });
                    if let Some(id) = yid {
                        if id.chars().all(|c| c.is_ascii_digit()) {
                            seed_ym_id = Some(id.to_string());
                            break;
                        }
                    }
                }
            }
        }

        let mut recommended = Vec::new();
        if let Some(yid) = seed_ym_id {
            if let Some(d) = self
                .ym_get_json(&format!("/rotor/station/track:{yid}/tracks"))
                .await
            {
                if let Some(seq) = d.pointer("/result/sequence").and_then(|v| v.as_array()) {
                    for s in seq.iter().take(25) {
                        if let Some(m) = Self::map_ym_track(s.get("track").unwrap_or(s)) {
                            recommended.push(m);
                        }
                    }
                }
            }
        }
        if recommended.is_empty() {
            recommended = chart_tracks.iter().take(18).cloned().collect();
        }

        let res = json!({
            "ok": true,
            "chartTracks": chart_tracks,
            "recommended": recommended,
            "waveTracks": recommended,
            "newReleases": [],
            "artists": []
        });

        *self.home_cache.lock().await = Some((res.clone(), Instant::now()));
        res
    }

    pub async fn search_catalog(&self, raw_q: &str) -> Value {
        let q = raw_q.trim();
        if q.is_empty() {
            return json!({ "ok": true, "tracks": [], "artists": [], "albums": [], "bestResult": null, "spotifyNotice": null });
        }

        let ym_path = format!("/search?text={}&type=all&page=0", encode_uri(q));
        let ym_fut = self.ym_get_json(&ym_path);
        let sc_fut = self.search_soundcloud(q);
        let sp_fut = self.search_spotify(q);

        let (ym_res, sc_tracks, (sp_tracks, sp_artists, sp_albums)) =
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
            .map(|a| json!({ "type": "artist", "item": a }))
            .or_else(|| tracks.first().map(|t| json!({ "type": "track", "item": t })));

        json!({
            "ok": true,
            "tracks": tracks,
            "artists": artists,
            "albums": albums,
            "bestResult": best,
            "sources": { "yandex": true, "soundcloud": true, "spotify": true },
            "spotifyNotice": Value::Null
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
        let v = match self.client.get(&url).send().await {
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
        let first = seeds
            .as_array()
            .and_then(|a| a.first())
            .cloned()
            .unwrap_or(Value::Null);
        if first.is_null() {
            return json!({ "ok": true, "tracks": [] });
        }
        self.get_track_wave(&first).await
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

    async fn resolve_yandex_direct(&self, ym_id: &str) -> Option<(String, String)> {
        let info = self
            .ym_get_json(&format!("/tracks/{ym_id}/download-info"))
            .await?;
        let arr = info.get("result")?.as_array()?;
        let best = arr
            .iter()
            .filter(|x| x.get("codec").and_then(|v| v.as_str()) == Some("mp3"))
            .max_by_key(|x| x.get("bitrateInKbps").and_then(|v| v.as_u64()).unwrap_or(0))
            .or_else(|| arr.first())?;
        let dl_url = best.get("downloadInfoUrl")?.as_str()?;
        let xml = self.client.get(dl_url).send().await.ok()?.text().await.ok()?;
        let host = YM_HOST_RE.captures(&xml)?.get(1)?.as_str();
        let path = YM_PATH_RE.captures(&xml)?.get(1)?.as_str();
        let ts = YM_TS_RE.captures(&xml)?.get(1)?.as_str();
        let s = YM_S_RE.captures(&xml)?.get(1)?.as_str();
        let sign_input = format!("XGRlBW9FXlekgbPrRHuSiA{}{}", path.trim_start_matches('/'), s);
        let sign = md5_hex(sign_input.as_bytes());
        let final_url = format!("https://{host}/get-mp3/{sign}/{ts}{path}");
        Some((final_url, "audio/mpeg".to_string()))
    }

    async fn resolve_soundcloud_direct(&self, track: &Value) -> Option<(String, String)> {
        let cid = self.get_sc_client_id().await?;
        let transcodings = track.get("scTranscodings").and_then(|v| v.as_array())?;
        let prog = transcodings
            .iter()
            .find(|t| t.pointer("/format/protocol").and_then(|v| v.as_str()) == Some("progressive"));
        let tc = prog?;
        let tc_url = tc.get("url")?.as_str()?;
        let sep = if tc_url.contains('?') { '&' } else { '?' };
        let req_url = format!("{tc_url}{sep}client_id={}", encode_uri(&cid));
        let v = self.client.get(&req_url).send().await.ok()?.json::<Value>().await.ok()?;
        let final_url = v.get("url")?.as_str()?.to_string();
        Some((final_url, "audio/mpeg".to_string()))
    }

    async fn resolve_by_query(&self, artist: &str, title: &str) -> Option<(String, String, String)> {
        let q = format!("{artist} {title}").trim().to_string();
        if q.is_empty() {
            return None;
        }
        // 1) Try Yandex Music
        if let Some(sr) = self
            .ym_get_json(&format!("/search?text={}&type=track&page=0", encode_uri(&q)))
            .await
        {
            if let Some(arr) = sr.pointer("/result/tracks/results").and_then(|v| v.as_array()) {
                for item in arr.iter().take(3) {
                    if let Some(yid) = item.get("id").map(val_to_id) {
                        if let Some((u, ct)) = self.resolve_yandex_direct(&yid).await {
                            return Some((u, ct, "yandex".to_string()));
                        }
                    }
                }
            }
        }
        // 2) Try SoundCloud progressive
        let sc_list = self.search_soundcloud(&q).await;
        for tr in sc_list.iter().take(3) {
            if let Some((u, ct)) = self.resolve_soundcloud_direct(tr).await {
                return Some((u, ct, "soundcloud".to_string()));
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
                                            return Some((au.to_string(), mt, "youtube".to_string()));
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        None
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
            for ext in ["mp3", "m4a", "ogg", "flac", "wav", "opus", "webm"] {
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

        if !force && self.find_local_or_cached_file(&id).is_some() {
            return json!({
                "ok": true,
                "streamUrl": self.make_stream_url(port, &id),
                "source": "cache",
                "previewOnly": false
            });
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
        let mut resolved: Option<(String, String, String)> = None;

        if let Some(yid) = track
            .get("ymId")
            .and_then(|v| v.as_str())
            .or_else(|| id.strip_prefix("ym-"))
        {
            if yid.chars().all(|c| c.is_ascii_digit()) && !yid.is_empty() {
                if let Some((u, ct)) = self.resolve_yandex_direct(yid).await {
                    resolved = Some((u, ct, "yandex".to_string()));
                }
            }
        }
        if resolved.is_none() && id.starts_with("sc-") {
            if let Some((u, ct)) = self.resolve_soundcloud_direct(track).await {
                resolved = Some((u, ct, "soundcloud".to_string()));
            }
        }
        if resolved.is_none() {
            resolved = self.resolve_by_query(artist, title).await;
        }

        match resolved {
            Some((url, content_type, source)) => {
                self.resolved_cache.write().await.insert(
                    id.clone(),
                    ResolvedAudio {
                        url,
                        content_type,
                        source: source.clone(),
                        cached_at: Instant::now(),
                    },
                );
                json!({
                    "ok": true,
                    "streamUrl": self.make_stream_url(port, &id),
                    "source": source,
                    "previewOnly": false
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
        let ext = if resolved.content_type.contains("mp4") || resolved.content_type.contains("aac") {
            "m4a"
        } else if resolved.content_type.contains("ogg") {
            "ogg"
        } else if resolved.content_type.contains("webm") {
            "webm"
        } else {
            "mp3"
        };
        let target = cache_dir.join(format!("{}.{ext}", safe_track_filename(id)));
        let tmp = target.with_extension("part");

        let resp = self
            .client
            .get(&resolved.url)
            .timeout(Duration::from_secs(45))
            .send()
            .await
            .ok()?;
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
