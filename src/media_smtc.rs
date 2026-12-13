use base64::Engine as _;
use once_cell::sync::Lazy;
use regex::Regex;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::process::Stdio;
use std::sync::Arc;
use std::time::Duration;
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::{Child, ChildStdin, ChildStdout, Command};
use tokio::sync::Mutex;

static CLEAN_RE_1: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r"(?i)\s*[\(\[](?:official\s*(?:music\s*)?video|lyric\s*video|lyrics|audio|hd|4k|hq|visualizer|feat\.?[^\)\]]*|ft\.?[^\)\]]*|prod\.?[^\)\]]*|explicit|remaster(?:ed)?[^\)\]]*)[\)\]]").unwrap()
});
static CLEAN_RE_2: Lazy<Regex> = Lazy::new(|| {
    Regex::new(r"(?i)\s*[-–—]\s*(?:official|lyrics|audio|topic|vevo).*$").unwrap()
});

fn clean_track_str(s: &str) -> String {
    let s1 = CLEAN_RE_1.replace_all(s, "");
    let s2 = CLEAN_RE_2.replace_all(&s1, "");
    s2.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn encode_q(s: &str) -> String {
    url::form_urlencoded::byte_serialize(s.as_bytes())
        .collect::<String>()
        .replace('+', "%20")
}

/// Persistent lightweight PowerShell WinRT SMTC worker (zero spawn overhead per poll!)
struct SmtcWorker {
    _child: Child,
    stdin: ChildStdin,
    stdout: BufReader<ChildStdout>,
}

#[derive(Clone)]
pub struct MediaBridge {
    worker: Arc<Mutex<Option<SmtcWorker>>>,
    lyrics_cache: Arc<Mutex<HashMap<String, Value>>>,
    cover_cache: Arc<Mutex<HashMap<String, Value>>>,
}

impl MediaBridge {
    pub fn new() -> Self {
        Self {
            worker: Arc::new(Mutex::new(None)),
            lyrics_cache: Arc::new(Mutex::new(HashMap::new())),
            cover_cache: Arc::new(Mutex::new(HashMap::new())),
        }
    }

    pub fn empty_state() -> Value {
        json!({
            "hasMedia": false,
            "playing": false,
            "title": "",
            "artist": "",
            "owner": "",
            "thumb": "",
            "position": 0,
            "duration": 0
        })
    }

    async fn send_cmd(&self, cmd_line: &str) -> Value {
        #[cfg(not(windows))]
        {
            let _ = cmd_line;
            return Self::empty_state();
        }
        #[cfg(windows)]
        {
            let mut guard = self.worker.lock().await;
            if guard.is_none() {
                if let Ok(w) = spawn_smtc_worker() {
                    *guard = Some(w);
                } else {
                    return Self::empty_state();
                }
            }
            if let Some(w) = guard.as_mut() {
                let write_ok = w.stdin.write_all(format!("{cmd_line}\n").as_bytes()).await.is_ok()
                    && w.stdin.flush().await.is_ok();
                if write_ok {
                    let mut line = String::new();
                    match tokio::time::timeout(Duration::from_secs(3), w.stdout.read_line(&mut line)).await {
                        Ok(Ok(n)) if n > 0 => {
                            if let Ok(val) = serde_json::from_str::<Value>(line.trim()) {
                                return val;
                            }
                        }
                        _ => {
                            *guard = None;
                        }
                    }
                } else {
                    *guard = None;
                }
            }
            Self::empty_state()
        }
    }

    pub async fn get_state(&self) -> Value {
        self.send_cmd("STATE").await
    }

    pub async fn control(&self, action: &str) -> Value {
        let cmd = match action {
            "toggle" | "play" | "pause" => "TOGGLE",
            "next" => "NEXT",
            "prev" | "previous" => "PREV",
            _ => "STATE",
        };
        self.send_cmd(cmd).await
    }

    pub async fn seek(&self, seconds: f64) -> Value {
        if !seconds.is_finite() || seconds < 0.0 {
            return self.get_state().await;
        }
        self.send_cmd(&format!("SEEK {}", seconds)).await
    }

    pub async fn get_lyrics(&self, payload: &Value) -> Value {
        let raw_title = payload.get("title").and_then(|v| v.as_str()).unwrap_or("").trim();
        let raw_artist = payload.get("artist").and_then(|v| v.as_str()).unwrap_or("").trim();
        if raw_title.is_empty() {
            return json!({ "ok": false, "synced": false, "syncedLyrics": "", "plainLyrics": "" });
        }
        let title = clean_track_str(raw_title);
        let artist = clean_track_str(raw_artist);
        let key = format!("{}|{}", artist.to_lowercase(), title.to_lowercase());

        if let Some(cached) = self.lyrics_cache.lock().await.get(&key).cloned() {
            return cached;
        }

        let client = match reqwest::Client::builder()
            .timeout(Duration::from_secs(8))
            .user_agent("QusaMusicRust/2.39.0")
            .build()
        {
            Ok(c) => c,
            Err(_) => return json!({ "ok": false, "synced": false, "syncedLyrics": "", "plainLyrics": "" }),
        };

        let mut res = json!({ "ok": false, "synced": false, "syncedLyrics": "", "plainLyrics": "" });

        // 1) Exact LRCLIB match
        let exact_url = format!(
            "https://lrclib.net/api/get?track_name={}&artist_name={}",
            encode_q(&title),
            encode_q(&artist)
        );
        if let Ok(r) = client.get(&exact_url).send().await {
            if r.status().is_success() {
                if let Ok(v) = r.json::<Value>().await {
                    let synced = v.get("syncedLyrics").and_then(|x| x.as_str()).unwrap_or("").trim();
                    let plain = v.get("plainLyrics").and_then(|x| x.as_str()).unwrap_or("").trim();
                    if !synced.is_empty() || !plain.is_empty() {
                        res = json!({
                            "ok": true,
                            "synced": !synced.is_empty(),
                            "syncedLyrics": synced,
                            "plainLyrics": plain
                        });
                    }
                }
            }
        }

        // 2) Fallback search
        if res.get("ok") != Some(&Value::Bool(true)) {
            let q = if artist.is_empty() {
                title.clone()
            } else {
                format!("{artist} {title}")
            };
            let search_url = format!("https://lrclib.net/api/search?q={}", encode_q(&q));
            if let Ok(r) = client.get(&search_url).send().await {
                if r.status().is_success() {
                    if let Ok(Value::Array(arr)) = r.json::<Value>().await {
                        let best = arr
                            .iter()
                            .find(|x| !x.get("syncedLyrics").and_then(|s| s.as_str()).unwrap_or("").trim().is_empty())
                            .or_else(|| arr.first());
                        if let Some(v) = best {
                            let synced = v.get("syncedLyrics").and_then(|x| x.as_str()).unwrap_or("").trim();
                            let plain = v.get("plainLyrics").and_then(|x| x.as_str()).unwrap_or("").trim();
                            if !synced.is_empty() || !plain.is_empty() {
                                res = json!({
                                    "ok": true,
                                    "synced": !synced.is_empty(),
                                    "syncedLyrics": synced,
                                    "plainLyrics": plain
                                });
                            }
                        }
                    }
                }
            }
        }

        let mut cache = self.lyrics_cache.lock().await;
        if cache.len() > 200 {
            cache.clear();
        }
        cache.insert(key, res.clone());
        res
    }

    pub async fn get_hd_cover(&self, payload: &Value) -> Value {
        let raw_title = payload.get("title").and_then(|v| v.as_str()).unwrap_or("").trim();
        let raw_artist = payload.get("artist").and_then(|v| v.as_str()).unwrap_or("").trim();
        if raw_title.is_empty() {
            return json!({ "ok": false, "dataUrl": "" });
        }
        let title = clean_track_str(raw_title);
        let artist = clean_track_str(raw_artist);
        let key = format!("{}|{}", artist.to_lowercase(), title.to_lowercase());

        if let Some(cached) = self.cover_cache.lock().await.get(&key).cloned() {
            return cached;
        }

        let client = match reqwest::Client::builder()
            .timeout(Duration::from_secs(7))
            .user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")
            .build()
        {
            Ok(c) => c,
            Err(_) => return json!({ "ok": false, "dataUrl": "" }),
        };

        let q = if artist.is_empty() {
            title.clone()
        } else {
            format!("{artist} {title}")
        };
        let norm = |s: &str| -> String {
            s.to_lowercase()
                .replace('ё', "е")
                .chars()
                .map(|c| if c.is_alphanumeric() { c } else { ' ' })
                .collect::<String>()
                .split_whitespace()
                .collect::<Vec<_>>()
                .join(" ")
        };
        let want_t = norm(&title);
        let want_a = norm(artist.split(',').next().unwrap_or(&artist));
        let matches_track = |cand_t: &str, cand_a: &str| -> bool {
            let ct = norm(cand_t);
            let ca = norm(cand_a);
            if want_t.is_empty() || ct.is_empty() {
                return false;
            }
            let title_ok = ct == want_t || (want_t.chars().count() >= 4 && ct.contains(&want_t));
            if !title_ok {
                return false;
            }
            if !want_a.is_empty() && !ca.is_empty() {
                return ca == want_a || ca.contains(&want_a) || want_a.contains(&ca);
            }
            true
        };
        let mut cover_url: Option<String> = None;

        // Try iTunes Search API (fast 600x600 covers — STRICT title+artist match ONLY!)
        let itunes = format!(
            "https://itunes.apple.com/search?term={}&entity=song&limit=6",
            encode_q(&q)
        );
        if let Ok(r) = client.get(&itunes).send().await {
            if let Ok(v) = r.json::<Value>().await {
                if let Some(arr) = v.get("results").and_then(|x| x.as_array()) {
                    if let Some(item) = arr.iter().find(|x| {
                        let ct = x.get("trackName").and_then(|s| s.as_str()).unwrap_or("");
                        let ca = x.get("artistName").and_then(|s| s.as_str()).unwrap_or("");
                        matches_track(ct, ca)
                    }) {
                        if let Some(art) = item.get("artworkUrl100").and_then(|s| s.as_str()) {
                            cover_url = Some(art.replace("100x100bb", "600x600bb"));
                        }
                    }
                }
            }
        }

        // Fallback Deezer (STRICT title+artist match ONLY!)
        if cover_url.is_none() {
            let dz = format!("https://api.deezer.com/search?q={}&limit=6", encode_q(&q));
            if let Ok(r) = client.get(&dz).send().await {
                if let Ok(v) = r.json::<Value>().await {
                    if let Some(arr) = v.get("data").and_then(|x| x.as_array()) {
                        if let Some(item) = arr.iter().find(|x| {
                            let ct = x.get("title").and_then(|s| s.as_str()).unwrap_or("");
                            let ca = x.pointer("/artist/name").and_then(|s| s.as_str()).unwrap_or("");
                            matches_track(ct, ca)
                        }) {
                            if let Some(art) = item
                                .get("album")
                                .and_then(|a| a.get("cover_big").or_else(|| a.get("cover_medium")))
                                .and_then(|s| s.as_str())
                            {
                                cover_url = Some(art.to_string());
                            }
                        }
                    }
                }
            }
        }

        let mut result = json!({ "ok": false, "dataUrl": "" });
        if let Some(u) = cover_url {
            if let Ok(img_resp) = client.get(&u).send().await {
                if img_resp.status().is_success() {
                    if let Ok(bytes) = img_resp.bytes().await {
                        let b64 = base64::engine::general_purpose::STANDARD.encode(bytes);
                        result = json!({ "ok": true, "dataUrl": format!("data:image/jpeg;base64,{b64}") });
                    }
                }
            }
        }

        let mut cache = self.cover_cache.lock().await;
        if cache.len() > 150 {
            cache.clear();
        }
        cache.insert(key, result.clone());
        result
    }
}

#[cfg(windows)]
fn spawn_smtc_worker() -> std::io::Result<SmtcWorker> {
    let ps_script = r#"
$ErrorActionPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader,Windows.Storage.Streams,ContentType=WindowsRuntime] | Out-Null

function Await-WinRT($op, $resultType) {
  $asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1)
  $t = $asTask.MakeGenericMethod($resultType).Invoke($null, @($op))
  $t.Wait(1500) | Out-Null
  if ($t.IsCompleted -and -not $t.IsFaulted) { return $t.Result }
  return $null
}

$mgr = Await-WinRT ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager]::RequestAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager])
$lastThumbKey = ''
$lastThumbData = ''

function Get-SmtcJson {
  if ($null -eq $mgr) { return '{"hasMedia":false,"playing":false,"title":"","artist":"","owner":"","thumb":"","position":0,"duration":0}' }
  $sess = $mgr.GetCurrentSession()
  if ($null -eq $sess) {
    $all = $mgr.GetSessions()
    if ($all -and $all.Count -gt 0) { $sess = $all[0] }
  }
  if ($null -eq $sess) { return '{"hasMedia":false,"playing":false,"title":"","artist":"","owner":"","thumb":"","position":0,"duration":0}' }
  $pb = $sess.GetPlaybackInfo()
  $tl = $sess.GetTimelineProperties()
  $props = Await-WinRT ($sess.TryGetMediaPropertiesAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties])
  $title = if ($props) { [string]$props.Title } else { '' }
  $artist = if ($props) { [string]$props.Artist } else { '' }
  $owner = [string]$sess.SourceAppUserModelId
  $playing = ($pb -and $pb.PlaybackStatus -eq [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionPlaybackStatus]::Playing)
  $pos = if ($tl) { [math]::Round($tl.Position.TotalSeconds, 2) } else { 0 }
  $dur = if ($tl) { [math]::Round($tl.EndTime.TotalSeconds, 2) } else { 0 }
  $tKey = "$owner|$artist|$title"
  if ($tKey -ne $script:lastThumbKey) {
    $script:lastThumbKey = $tKey
    $script:lastThumbData = ''
    if ($props -and $props.Thumbnail) {
      try {
        $stream = Await-WinRT ($props.Thumbnail.OpenReadAsync()) ([Windows.Storage.Streams.IRandomAccessStreamWithContentType])
        if ($stream -and $stream.Size -gt 0 -and $stream.Size -lt 2000000) {
          $dr = New-Object Windows.Storage.Streams.DataReader($stream.GetInputStreamAt(0))
          $loadOp = $dr.LoadAsync([uint32]$stream.Size)
          $asTask2 = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1)
          $t2 = $asTask2.MakeGenericMethod([uint32]).Invoke($null, @($loadOp))
          $t2.Wait(1000) | Out-Null
          $bytes = New-Object byte[] ([int]$stream.Size)
          $dr.ReadBytes($bytes)
          $ct = if ($stream.ContentType) { $stream.ContentType } else { 'image/jpeg' }
          $script:lastThumbData = "data:$ct;base64," + [Convert]::ToBase64String($bytes)
        }
      } catch {}
    }
  }
  $obj = @{
    hasMedia = [bool]($title.Length -gt 0)
    playing = [bool]$playing
    title = $title
    artist = $artist
    owner = $owner
    thumb = $script:lastThumbData
    position = $pos
    duration = $dur
  }
  return ($obj | ConvertTo-Json -Compress)
}

while ($true) {
  $line = [Console]::In.ReadLine()
  if ($null -eq $line) { break }
  $cmd = $line.Trim()
  if ($mgr) {
    $s = $mgr.GetCurrentSession()
    if ($s) {
      if ($cmd -eq 'TOGGLE') { $s.TryTogglePlayPauseAsync() | Out-Null; Start-Sleep -Milliseconds 120 }
      elseif ($cmd -eq 'NEXT') { $s.TrySkipNextAsync() | Out-Null; Start-Sleep -Milliseconds 180 }
      elseif ($cmd -eq 'PREV') { $s.TrySkipPreviousAsync() | Out-Null; Start-Sleep -Milliseconds 180 }
      elseif ($cmd.StartsWith('SEEK ')) {
        $sec = [double]$cmd.Substring(5)
        $ticks = [int64]($sec * 10000000)
        $s.TryChangePlaybackPositionAsync($ticks) | Out-Null
        Start-Sleep -Milliseconds 100
      }
    }
  }
  [Console]::Out.WriteLine((Get-SmtcJson))
  [Console]::Out.Flush()
}
"#;

    let encoded = base64::engine::general_purpose::STANDARD
        .encode(ps_script.encode_utf16().flat_map(|u| u.to_le_bytes()).collect::<Vec<u8>>());

    let mut cmd = Command::new("powershell.exe");
    cmd.args(["-NoProfile", "-WindowStyle", "Hidden", "-EncodedCommand", &encoded])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .creation_flags(0x08000000);

    let mut child = cmd.spawn()?;
    let stdin = child.stdin.take().ok_or_else(|| std::io::Error::new(std::io::ErrorKind::Other, "no stdin"))?;
    let stdout = child.stdout.take().ok_or_else(|| std::io::Error::new(std::io::ErrorKind::Other, "no stdout"))?;
    Ok(SmtcWorker {
        _child: child,
        stdin,
        stdout: BufReader::new(stdout),
    })
}
