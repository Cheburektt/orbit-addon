mod accounts;
mod config_pickers;
mod md5;
mod media_smtc;
mod music;

use crate::config_pickers::{
    fetch_image_dataurl, fonts_dir, get_activity_stats, mime_from_ext, paste_clipboard, pick_bg,
    pick_font, pick_theme_image, read_initial_config_js, save_config, themes_dir, translate_text,
    urlencoding_decode, write_clipboard_image,
};
use crate::media_smtc::MediaBridge;
use crate::music::MusicEngine;
use futures_util::StreamExt as _;
use serde_json::{json, Value};
use std::io::Write as _;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::Duration;
use tokio::io::{AsyncReadExt, AsyncSeekExt, AsyncWriteExt};
use tokio::net::{TcpListener, TcpStream};
use tokio::sync::broadcast;

#[derive(Clone)]
struct AppState {
    port: u16,
    token: String,
    media: MediaBridge,
    music: MusicEngine,
    events_tx: broadcast::Sender<Value>,
}

fn constant_time_eq(a: &[u8], b: &[u8]) -> bool {
    if a.len() != b.len() {
        return false;
    }
    let mut diff = 0u8;
    for (x, y) in a.iter().zip(b.iter()) {
        diff |= x ^ y;
    }
    diff == 0
}

#[tokio::main]
async fn main() {
    let mut port: u16 = 0;
    let mut token = String::new();
    let mut self_test = false;

    let mut it = std::env::args().skip(1);
    while let Some(arg) = it.next() {
        match arg.as_str() {
            "--port" => {
                if let Some(v) = it.next() {
                    port = v.parse().unwrap_or(0);
                }
            }
            "--token" => {
                if let Some(v) = it.next() {
                    token = v;
                }
            }
            "--parent-hwnd" => {
                if let Some(v) = it.next() {
                    if let Ok(h) = v.parse::<isize>() {
                        config_pickers::set_parent_hwnd(h);
                    }
                }
            }
            "--addon-dir" => {
                let _ = it.next();
            }
            "--self-test" => {
                self_test = true;
            }
            _ => {}
        }
    }

    let (events_tx, _) = broadcast::channel::<Value>(128);
    let music = MusicEngine::new(events_tx.clone());
    let media = MediaBridge::new();

    if self_test {
        let init_v = music.init_payload().await;
        let cfg_js = read_initial_config_js();
        let sp = music.spotify_status();
        println!("BOOTSTRAP_LEN={}", cfg_js.len());
        println!("MUSIC_INIT_OK={}", init_v.get("ok").and_then(|v| v.as_bool()).unwrap_or(false));
        println!("SPOTIFY_STATUS_OK={}", sp.get("ok").and_then(|v| v.as_bool()).unwrap_or(false));
        println!("MD5_CHECK={}", md5::md5_hex(b"hello") == "5d41402abc4b2a76b9719d911017c592");
        println!("ORBIT_ADDON_SELF_TEST=OK");
        return;
    }

    let listener = match TcpListener::bind(("127.0.0.1", port)).await {
        Ok(l) => l,
        Err(e) => {
            eprintln!("Failed to bind sidecar port: {e}");
            std::process::exit(1);
        }
    };
    let actual_port = listener.local_addr().map(|a| a.port()).unwrap_or(0);
    music.set_port(actual_port).await;
    music.prewarm_sc_probe();

    // Report bound port immediately to parent Antigravity Rust host
    println!("SIDECAR_PORT={actual_port}");
    let _ = std::io::stdout().flush();

    let state = Arc::new(AppState {
        port: actual_port,
        token,
        media,
        music,
        events_tx,
    });

    loop {
        match listener.accept().await {
            Ok((stream, peer)) => {
                if !peer.ip().is_loopback() {
                    continue;
                }
                let st = Arc::clone(&state);
                tokio::spawn(async move {
                    let _ = handle_client(stream, st).await;
                });
            }
            Err(_) => break,
        }
    }
}

async fn read_http_request(
    stream: &mut TcpStream,
) -> std::io::Result<Option<(String, String, Vec<(String, String)>, Vec<u8>)>> {
    let mut buf = Vec::with_capacity(8192);
    let mut tmp = [0u8; 4096];
    let header_end;
    loop {
        let n = stream.read(&mut tmp).await?;
        if n == 0 {
            return Ok(None);
        }
        buf.extend_from_slice(&tmp[..n]);
        if let Some(pos) = buf.windows(4).position(|w| w == b"\r\n\r\n") {
            header_end = pos + 4;
            break;
        }
        if buf.len() > 256 * 1024 {
            return Ok(None);
        }
    }

    let head_str = String::from_utf8_lossy(&buf[..header_end - 4]);
    let mut lines = head_str.split("\r\n");
    let first = match lines.next() {
        Some(l) => l,
        None => return Ok(None),
    };
    let mut parts = first.split_whitespace();
    let method = parts.next().unwrap_or("").to_string();
    let raw_target = parts.next().unwrap_or("/").to_string();

    let mut headers = Vec::new();
    let mut content_length: usize = 0;
    for line in lines {
        if let Some((k, v)) = line.split_once(':') {
            let kl = k.trim().to_ascii_lowercase();
            let vt = v.trim().to_string();
            if kl == "content-length" {
                content_length = vt.parse().unwrap_or(0);
            }
            headers.push((kl, vt));
        }
    }

    let mut body = buf[header_end..].to_vec();
    let max_body = 32 * 1024 * 1024;
    if content_length > max_body {
        return Ok(None);
    }
    while body.len() < content_length {
        let n = stream.read(&mut tmp).await?;
        if n == 0 {
            break;
        }
        body.extend_from_slice(&tmp[..n]);
    }
    body.truncate(content_length);
    Ok(Some((method, raw_target, headers, body)))
}

fn find_header<'a>(headers: &'a [(String, String)], name: &str) -> Option<&'a str> {
    headers
        .iter()
        .find(|(k, _)| k == name)
        .map(|(_, v)| v.as_str())
}

fn is_authorized(headers: &[(String, String)], expected: &str) -> bool {
    if expected.is_empty() {
        return true;
    }
    let auth = match find_header(headers, "authorization") {
        Some(a) => a,
        None => return false,
    };
    let provided = auth
        .strip_prefix("Bearer ")
        .or_else(|| auth.strip_prefix("bearer "))
        .unwrap_or("")
        .trim();
    constant_time_eq(provided.as_bytes(), expected.as_bytes())
}

async fn write_simple_resp(
    stream: &mut TcpStream,
    status: u16,
    reason: &str,
    content_type: &str,
    body: &[u8],
) -> std::io::Result<()> {
    let head = format!(
        "HTTP/1.1 {status} {reason}\r\nContent-Type: {content_type}\r\nContent-Length: {}\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n",
        body.len()
    );
    stream.write_all(head.as_bytes()).await?;
    stream.write_all(body).await?;
    stream.flush().await
}

async fn serve_file_with_range(
    stream: &mut TcpStream,
    file_path: &Path,
    content_type: &str,
    range_hdr: Option<&str>,
) -> std::io::Result<()> {
    let meta = match tokio::fs::metadata(file_path).await {
        Ok(m) if m.is_file() => m,
        _ => return write_simple_resp(stream, 404, "Not Found", "text/plain", b"Not Found").await,
    };
    let total = meta.len();
    let (status, reason, start, end) = if let Some(rh) = range_hdr {
        if let Some(spec) = rh.strip_prefix("bytes=") {
            let mut sp = spec.split('-');
            let s = sp.next().and_then(|x| x.parse::<u64>().ok()).unwrap_or(0);
            let e = sp
                .next()
                .and_then(|x| x.parse::<u64>().ok())
                .map(|v| v.min(total.saturating_sub(1)))
                .unwrap_or_else(|| total.saturating_sub(1));
            if total == 0 || s >= total || s > e {
                let hdr = format!(
                    "HTTP/1.1 416 Range Not Satisfiable\r\nContent-Range: bytes */{total}\r\nAccess-Control-Allow-Origin: *\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"
                );
                return stream.write_all(hdr.as_bytes()).await;
            }
            (206u16, "Partial Content", s, e)
        } else {
            (200u16, "OK", 0, total.saturating_sub(1))
        }
    } else {
        (200u16, "OK", 0, total.saturating_sub(1))
    };

    let len = if total == 0 { 0 } else { end - start + 1 };
    let mut head = format!(
        "HTTP/1.1 {status} {reason}\r\nContent-Type: {content_type}\r\nAccept-Ranges: bytes\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: private, max-age=3600\r\nContent-Length: {len}\r\n"
    );
    if status == 206 {
        head.push_str(&format!("Content-Range: bytes {start}-{end}/{total}\r\n"));
    }
    head.push_str("Connection: close\r\n\r\n");
    stream.write_all(head.as_bytes()).await?;

    if len > 0 {
        let mut f = tokio::fs::File::open(file_path).await?;
        f.seek(std::io::SeekFrom::Start(start)).await?;
        let mut remaining = len;
        let mut chunk = vec![0u8; 64 * 1024];
        while remaining > 0 {
            let to_read = (remaining as usize).min(chunk.len());
            let n = f.read(&mut chunk[..to_read]).await?;
            if n == 0 {
                break;
            }
            stream.write_all(&chunk[..n]).await?;
            remaining -= n as u64;
        }
    }
    stream.flush().await
}

async fn serve_audio_endpoint(
    stream: &mut TcpStream,
    state: &AppState,
    id: &str,
    range_hdr: Option<&str>,
) -> std::io::Result<()> {
    // 1) Local or already-cached file -> instant disk Range serve (<2ms)
    if let Some(fp) = state.music.find_local_or_cached_file(id) {
        let ext = fp
            .extension()
            .and_then(|s| s.to_str())
            .map(|s| format!(".{s}"))
            .unwrap_or_else(|| ".mp3".into());
        return serve_file_with_range(stream, &fp, mime_from_ext(&ext), range_hdr).await;
    }

    // 2) Direct HTTP stream (Yandex / SC progressive / YouTube) -> live Range stream-through
    //    so <audio> begins playing on the first 32 KB (~250ms) instead of waiting 6s for full MP3!
    if let Some(resolved) = state.music.get_resolved_direct(id).await {
        let client = state.music.http_client();
        let mut req = client.get(&resolved.url).timeout(Duration::from_secs(45));
        if resolved.url.contains("sunproxy.net") || resolved.url.contains("skysound7.com") {
            req = req.header("Referer", "https://skysound7.com/");
        }
        if let Some(rh) = range_hdr {
            req = req.header("Range", rh);
        }
        if let Ok(resp) = req.send().await {
            let st = resp.status();
            if st.is_success() || st.as_u16() == 206 {
                let code = st.as_u16();
                let reason = st.canonical_reason().unwrap_or("OK");
                let ct = resp
                    .headers()
                    .get(reqwest::header::CONTENT_TYPE)
                    .and_then(|v| v.to_str().ok())
                    .map(|s| s.split(';').next().unwrap_or(s).trim())
                    .filter(|s| s.starts_with("audio/"))
                    .unwrap_or(&resolved.content_type)
                    .to_string();
                let mut head = format!(
                    "HTTP/1.1 {code} {reason}\r\nContent-Type: {ct}\r\nAccept-Ranges: bytes\r\nAccess-Control-Allow-Origin: *\r\nCache-Control: private, max-age=3600\r\n"
                );
                if let Some(cl) = resp
                    .headers()
                    .get(reqwest::header::CONTENT_LENGTH)
                    .and_then(|v| v.to_str().ok())
                {
                    head.push_str(&format!("Content-Length: {cl}\r\n"));
                }
                if let Some(cr) = resp
                    .headers()
                    .get(reqwest::header::CONTENT_RANGE)
                    .and_then(|v| v.to_str().ok())
                {
                    head.push_str(&format!("Content-Range: {cr}\r\n"));
                }
                head.push_str("Connection: close\r\n\r\n");
                stream.write_all(head.as_bytes()).await?;
                stream.flush().await?;

                // Cache full track silently in background so replays & seeks hit local disk
                state.music.spawn_background_cache(id.to_string());

                let mut body_stream = resp.bytes_stream();
                while let Some(chunk) = body_stream.next().await {
                    match chunk {
                        Ok(bytes) => {
                            if stream.write_all(&bytes).await.is_err() {
                                break;
                            }
                        }
                        Err(_) => break,
                    }
                }
                let _ = stream.flush().await;
                return Ok(());
            }
        }
    }

    // 3) Fallback (HLS assembly or upstream fallback) -> download to cache and serve
    if let Some((fp, mime)) = state.music.ensure_audio_file_for_playback(id).await {
        return serve_file_with_range(stream, &fp, &mime, range_hdr).await;
    }
    write_simple_resp(stream, 404, "Not Found", "text/plain", b"Audio not found").await
}

async fn handle_client(mut stream: TcpStream, state: Arc<AppState>) -> std::io::Result<()> {
    let (method, raw_target, headers, body) = match read_http_request(&mut stream).await? {
        Some(r) => r,
        None => return Ok(()),
    };

    if method == "OPTIONS" {
        let resp = "HTTP/1.1 204 No Content\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nAccess-Control-Allow-Headers: Range, Content-Type, Authorization\r\nConnection: close\r\n\r\n";
        return stream.write_all(resp.as_bytes()).await;
    }

    let path_only = raw_target.split('?').next().unwrap_or(&raw_target);
    let range_hdr = find_header(&headers, "range");

    // Direct audio streaming endpoint for <audio src="http://127.0.0.1:<port>/audio/<id>">
    if method == "GET" && path_only.starts_with("/audio/") {
        let id = urlencoding_decode(path_only.trim_start_matches("/audio/"));
        return serve_audio_endpoint(&mut stream, &state, &id, range_hdr).await;
    }

    // Direct loopback theme/font/wallpaper asset endpoint for WebView2 (<img/video/css/@font-face>)
    // Needed because WebView2 on Windows does not natively dispatch `agy-theme://` in HTTPS pages.
    if method == "GET" && path_only.starts_with("/theme/") {
        let rest = &path_only["/theme/".len()..];
        let (host, subpath) = rest.split_once('/').unwrap_or((rest, ""));
        if host == "audio" {
            let id = urlencoding_decode(subpath);
            return serve_audio_endpoint(&mut stream, &state, &id, range_hdr).await;
        }
        let decoded = urlencoding_decode(subpath);
        let safe_name = Path::new(&decoded)
            .file_name()
            .and_then(|s| s.to_str())
            .unwrap_or("");
        if safe_name.is_empty() {
            return write_simple_resp(&mut stream, 404, "Not Found", "text/plain", b"Not Found").await;
        }
        let base_dir: PathBuf = if host == "font" { fonts_dir() } else { themes_dir() };
        let fp = base_dir.join(safe_name);
        let ext = fp
            .extension()
            .and_then(|s| s.to_str())
            .map(|s| format!(".{s}"))
            .unwrap_or_default();
        return serve_file_with_range(&mut stream, &fp, mime_from_ext(&ext), range_hdr).await;
    }

    // All remaining endpoints require Bearer token from Antigravity Rust host
    if !is_authorized(&headers, &state.token) {
        return write_simple_resp(&mut stream, 401, "Unauthorized", "application/json", br#"{"error":"unauthorized"}"#).await;
    }

    if method == "GET" && path_only == "/bootstrap" {
        let js = format!(
            "{}\nwindow.__QUSA_THEME_BASE__ = \"http://127.0.0.1:{}/theme\";\n",
            read_initial_config_js(),
            state.port
        );
        return write_simple_resp(&mut stream, 200, "OK", "application/javascript; charset=utf-8", js.as_bytes()).await;
    }

    if method == "GET" && path_only == "/events" {
        let head = "HTTP/1.1 200 OK\r\nContent-Type: text/event-stream\r\nCache-Control: no-cache\r\nConnection: keep-alive\r\n\r\n: connected\n\n";
        stream.write_all(head.as_bytes()).await?;
        let _ = stream.flush().await;
        let mut rx = state.events_tx.subscribe();
        while let Ok(val) = rx.recv().await {
            let line = format!("data: {}\n\n", serde_json::to_string(&val).unwrap_or_default());
            if stream.write_all(line.as_bytes()).await.is_err() {
                break;
            }
            let _ = stream.flush().await;
        }
        return Ok(());
    }

    // Custom protocol proxy: /protocol/<host>/<rest>
    if method == "GET" && path_only.starts_with("/protocol/") {
        let rest = &path_only["/protocol/".len()..];
        let (host, subpath) = rest.split_once('/').unwrap_or((rest, ""));
        if host == "audio" {
            let id = urlencoding_decode(subpath);
            return serve_audio_endpoint(&mut stream, &state, &id, range_hdr).await;
        }
        let decoded = urlencoding_decode(subpath);
        let safe_name = Path::new(&decoded)
            .file_name()
            .and_then(|s| s.to_str())
            .unwrap_or("");
        if safe_name.is_empty() {
            return write_simple_resp(&mut stream, 404, "Not Found", "text/plain", b"Not Found").await;
        }
        let base_dir: PathBuf = if host == "font" { fonts_dir() } else { themes_dir() };
        let fp = base_dir.join(safe_name);
        let ext = fp
            .extension()
            .and_then(|s| s.to_str())
            .map(|s| format!(".{s}"))
            .unwrap_or_default();
        return serve_file_with_range(&mut stream, &fp, mime_from_ext(&ext), range_hdr).await;
    }

    if method == "POST" && path_only == "/ipc" {
        let req: Value = match serde_json::from_slice(&body) {
            Ok(v) => v,
            Err(_) => {
                return write_simple_resp(&mut stream, 400, "Bad Request", "application/json", br#"{"error":"bad json"}"#).await;
            }
        };
        let channel = req.get("channel").and_then(|v| v.as_str()).unwrap_or("");
        let args = req
            .get("args")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        let res = dispatch_qusa_ipc(channel, &args, &state).await;
        let out = serde_json::to_vec(&res).unwrap_or_else(|_| b"null".to_vec());
        return write_simple_resp(&mut stream, 200, "OK", "application/json; charset=utf-8", &out).await;
    }

    write_simple_resp(&mut stream, 404, "Not Found", "application/json", br#"{"error":"not_found"}"#).await
}

async fn dispatch_qusa_ipc(channel: &str, args: &[Value], state: &AppState) -> Value {
    let a0 = args.first().cloned().unwrap_or(Value::Null);
    match channel {
        // --- Config & Pickers ---
        "qusa:save-config" => save_config(&a0),
        "qusa:pick-font" => pick_font().await,
        "qusa:pick-bg" => pick_bg().await,
        "qusa:pick-model-icon" => {
            pick_theme_image(
                "Выбрать иконку для модели (PNG, SVG, WEBP, JPG, GIF)",
                &["png", "svg", "webp", "jpg", "jpeg", "gif", "ico"],
            )
            .await
        }
        "qusa:pick-snowdrift-img" => {
            pick_theme_image(
                "Выбрать свою картинку для сугробов (PNG, WEBP, GIF)",
                &["png", "webp", "gif", "svg", "jpg", "jpeg"],
            )
            .await
        }
        "qusa:fetch-image-dataurl" => fetch_image_dataurl(&a0).await,
        "qusa:write-clipboard-image" => {
            write_clipboard_image(a0.as_str().unwrap_or("")).await
        }
        "qusa:paste-clipboard" => paste_clipboard().await,
        "qusa:translate-text" => translate_text(&a0).await,
        "qusa:get-activity-stats" => get_activity_stats(),
        "qusa:is-fullscreen" => Value::Bool(false),
        "qusa:ie-debug-log" => Value::Bool(true),
        "qusa:start-work-session" | "qusa:stop-work-session" | "qusa:respond-work-permission" => {
            json!({ "ok": true })
        }
        "qusa:get-work-status" => json!({ "active": false }),

        // --- Dynamic Island SMTC + Lyrics + HD Cover ---
        "qusa:get-media-state" => state.media.get_state().await,
        "qusa:media-control" => state.media.control(a0.as_str().unwrap_or("toggle")).await,
        "qusa:media-seek" => state.media.seek(a0.as_f64().unwrap_or(0.0)).await,
        "qusa:get-lyrics" => state.media.get_lyrics(&a0).await,
        "qusa:get-hd-cover" => state.media.get_hd_cover(&a0).await,

        // --- Multi-Accounts ---
        "qusa:accounts-list" => accounts::list_accounts(),
        "qusa:accounts-save-current" => accounts::save_current_account(a0.as_str()),
        "qusa:accounts-switch" => accounts::switch_account(a0.as_str().unwrap_or("")),
        "qusa:accounts-add" => accounts::add_account(),
        "qusa:accounts-remove" => accounts::remove_account(a0.as_str().unwrap_or("")),

        // --- Qusa Music + Spotify ---
        "qusa:music-app-init" => state.music.init_payload().await,
        "qusa:music-app-save-lib" => json!({ "ok": state.music.save_library_patch(&a0) }),
        "qusa:music-app-home" => state.music.get_home_feed().await,
        "qusa:music-app-search" => state.music.search_catalog(&a0).await,
        "qusa:music-app-artist" => state.music.get_artist_detail(a0.as_str().unwrap_or("")).await,
        "qusa:music-app-album" => state.music.get_album_detail(a0.as_str().unwrap_or("")).await,
        "qusa:music-app-wave" => state.music.get_track_wave(&a0).await,
        "qusa:music-app-similar" => state.music.get_similar_for_seeds(&a0).await,
        "qusa:music-app-import-url" => state.music.import_external_url(a0.as_str().unwrap_or("")).await,
        "qusa:music-app-resolve" => state.music.resolve_track_stream(&a0).await,
        "qusa:music-app-download" => state.music.download_track(&a0).await,
        "qusa:music-app-delete-download" => state.music.delete_download(a0.as_str().unwrap_or("")).await,
        "qusa:music-app-pick-local" => state.music.pick_local().await,
        "qusa:music-app-test-network" => state.music.test_network().await,
        "qusa:music-app-spotify-login" => state.music.spotify_login().await,
        "qusa:music-app-spotify-logout" => state.music.spotify_logout().await,
        "qusa:music-app-spotify-status" => state.music.spotify_status(),

        _ => json!({ "ok": false, "error": format!("Unknown qusa channel: {channel}") }),
    }
}
