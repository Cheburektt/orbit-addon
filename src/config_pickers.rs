use base64::Engine as _;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicIsize, Ordering};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

static PARENT_HWND: AtomicIsize = AtomicIsize::new(0);

pub fn set_parent_hwnd(hwnd: isize) {
    PARENT_HWND.store(hwnd, Ordering::SeqCst);
}

pub fn get_parent_hwnd() -> isize {
    PARENT_HWND.load(Ordering::SeqCst)
}

#[cfg(windows)]
struct ParentHwndHandle(isize);

#[cfg(windows)]
impl raw_window_handle::HasWindowHandle for ParentHwndHandle {
    fn window_handle(&self) -> Result<raw_window_handle::WindowHandle<'_>, raw_window_handle::HandleError> {
        let nz = std::num::NonZeroIsize::new(self.0).ok_or(raw_window_handle::HandleError::Unavailable)?;
        let h = raw_window_handle::Win32WindowHandle::new(nz);
        Ok(unsafe { raw_window_handle::WindowHandle::borrow_raw(raw_window_handle::RawWindowHandle::Win32(h)) })
    }
}

#[cfg(windows)]
impl raw_window_handle::HasDisplayHandle for ParentHwndHandle {
    fn display_handle(&self) -> Result<raw_window_handle::DisplayHandle<'_>, raw_window_handle::HandleError> {
        let d = raw_window_handle::WindowsDisplayHandle::new();
        Ok(unsafe { raw_window_handle::DisplayHandle::borrow_raw(raw_window_handle::RawDisplayHandle::Windows(d)) })
    }
}

pub fn new_file_dialog(title: &str) -> rfd::FileDialog {
    let dlg = rfd::FileDialog::new().set_title(title);
    #[cfg(windows)]
    {
        let hwnd = get_parent_hwnd();
        if hwnd != 0 {
            return dlg.set_parent(&ParentHwndHandle(hwnd));
        }
    }
    dlg
}

pub fn agy_home_dir() -> PathBuf {
    dirs::home_dir()
        .unwrap_or_else(|| PathBuf::from("."))
        .join(".gemini")
        .join("antigravity")
}

pub fn themes_dir() -> PathBuf {
    agy_home_dir().join("custom-themes")
}

pub fn fonts_dir() -> PathBuf {
    agy_home_dir().join("custom-fonts")
}

pub fn config_path() -> PathBuf {
    agy_home_dir().join("qusa_config.json")
}

pub fn read_initial_config_js() -> String {
    let p = config_path();
    let cfg_json = match fs::read_to_string(&p) {
        Ok(txt) => match serde_json::from_str::<Value>(&txt) {
            Ok(v) => serde_json::to_string(&v).unwrap_or_else(|_| "null".to_string()),
            Err(_) => "null".to_string(),
        },
        Err(_) => "null".to_string(),
    };
    format!("window.__qusaInitialConfig = {cfg_json};")
}

pub fn save_config(cfg: &Value) -> Value {
    let dir = agy_home_dir();
    if fs::create_dir_all(&dir).is_err() {
        return Value::Bool(false);
    }
    let text = serde_json::to_string_pretty(cfg).unwrap_or_else(|_| "{}".to_string());
    Value::Bool(fs::write(config_path(), text).is_ok())
}

pub fn mime_from_ext(ext: &str) -> &'static str {
    match ext.to_ascii_lowercase().as_str() {
        ".gif" => "image/gif",
        ".webp" => "image/webp",
        ".png" => "image/png",
        ".jpg" | ".jpeg" => "image/jpeg",
        ".svg" => "image/svg+xml",
        ".ico" => "image/x-icon",
        ".mp4" => "video/mp4",
        ".webm" => "video/webm",
        ".ttf" => "font/ttf",
        ".otf" => "font/otf",
        ".woff" => "font/woff",
        ".woff2" => "font/woff2",
        ".mp3" => "audio/mpeg",
        ".ogg" => "audio/ogg",
        ".opus" => "audio/opus",
        ".wav" => "audio/wav",
        ".flac" => "audio/flac",
        ".m4a" => "audio/mp4",
        ".aac" => "audio/aac",
        _ => "application/octet-stream",
    }
}

fn sanitize_slug(raw: &str) -> String {
    let mut s: String = raw
        .chars()
        .map(|c| {
            if c.is_alphanumeric() || c == '_' || c == '-' {
                c
            } else {
                '_'
            }
        })
        .take(56)
        .collect();
    if s.is_empty() {
        s = "asset".to_string();
    }
    let ts = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis())
        .unwrap_or(0);
    format!("{s}_{ts:x}")
}

fn encode_uri_component(s: &str) -> String {
    url::form_urlencoded::byte_serialize(s.as_bytes())
        .collect::<String>()
        .replace('+', "%20")
}

pub async fn pick_font() -> Value {
    let picked = tokio::task::spawn_blocking(|| {
        new_file_dialog("Выбрать свой шрифт (.ttf, .otf, .woff, .woff2)")
            .add_filter("Файлы шрифтов", &["ttf", "otf", "woff", "woff2"])
            .pick_file()
    })
    .await
    .ok()
    .flatten();

    let src = match picked {
        Some(p) => p,
        None => return json!({ "ok": false, "canceled": true }),
    };

    let ext = src
        .extension()
        .and_then(|s| s.to_str())
        .map(|s| format!(".{}", s.to_ascii_lowercase()))
        .unwrap_or_default();
    if !matches!(ext.as_str(), ".ttf" | ".otf" | ".woff" | ".woff2") {
        return json!({ "ok": false, "error": "Неподдерживаемый формат шрифта" });
    }

    let raw_base = src
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("Custom Font");
    let display_name = raw_base.replace(['_', '-'], " ").trim().to_string();
    let safe_file = format!("{}{}", sanitize_slug(raw_base), ext);

    let dir = fonts_dir();
    if let Err(e) = fs::create_dir_all(&dir) {
        return json!({ "ok": false, "error": e.to_string() });
    }
    if let Err(e) = fs::copy(&src, dir.join(&safe_file)) {
        return json!({ "ok": false, "error": e.to_string() });
    }

    json!({
        "ok": true,
        "name": if display_name.is_empty() { "Custom Font" } else { &display_name },
        "fileName": safe_file,
        "url": format!("agy-theme://font/{}", encode_uri_component(&safe_file)),
    })
}

pub async fn pick_bg() -> Value {
    let picked = tokio::task::spawn_blocking(|| {
        new_file_dialog("Выбрать свой фон (картинка, GIF или видео)")
            .add_filter(
                "Фон (Изображения / GIF / Видео)",
                &["png", "jpg", "jpeg", "webp", "gif", "mp4", "webm"],
            )
            .pick_file()
    })
    .await
    .ok()
    .flatten();

    let src = match picked {
        Some(p) => p,
        None => return json!({ "ok": false, "canceled": true }),
    };

    let ext = src
        .extension()
        .and_then(|s| s.to_str())
        .map(|s| format!(".{}", s.to_ascii_lowercase()))
        .unwrap_or_default();
    if !matches!(
        ext.as_str(),
        ".png" | ".jpg" | ".jpeg" | ".webp" | ".gif" | ".mp4" | ".webm"
    ) {
        return json!({ "ok": false, "error": "Неподдерживаемый формат файла фона" });
    }

    let raw_base = src
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("Custom Background");
    let display_name = raw_base.replace(['_', '-'], " ").trim().to_string();
    let safe_file = format!("{}{}", sanitize_slug(raw_base), ext);
    let is_video = matches!(ext.as_str(), ".mp4" | ".webm");

    let dir = themes_dir();
    if let Err(e) = fs::create_dir_all(&dir) {
        return json!({ "ok": false, "error": e.to_string() });
    }
    if let Err(e) = fs::copy(&src, dir.join(&safe_file)) {
        return json!({ "ok": false, "error": e.to_string() });
    }

    json!({
        "ok": true,
        "name": if display_name.is_empty() { "Custom Background" } else { &display_name },
        "fileName": safe_file,
        "isVideo": is_video,
        "url": format!("agy-theme://local/{}", encode_uri_component(&safe_file)),
    })
}

pub async fn pick_theme_image(title: &str, exts: &[&str]) -> Value {
    let title_owned = title.to_string();
    let exts_owned: Vec<String> = exts.iter().map(|s| s.to_string()).collect();
    let picked = tokio::task::spawn_blocking(move || {
        let refs: Vec<&str> = exts_owned.iter().map(|s| s.as_str()).collect();
        new_file_dialog(&title_owned)
            .add_filter("Изображения", &refs)
            .pick_file()
    })
    .await
    .ok()
    .flatten();

    let src = match picked {
        Some(p) => p,
        None => return json!({ "ok": false, "canceled": true }),
    };

    let ext = src
        .extension()
        .and_then(|s| s.to_str())
        .map(|s| format!(".{}", s.to_ascii_lowercase()))
        .unwrap_or_default();
    let raw_base = src.file_stem().and_then(|s| s.to_str()).unwrap_or("img");
    let safe_file = format!("{}{}", sanitize_slug(raw_base), ext);

    let dir = themes_dir();
    if let Err(e) = fs::create_dir_all(&dir) {
        return json!({ "ok": false, "error": e.to_string() });
    }
    if let Err(e) = fs::copy(&src, dir.join(&safe_file)) {
        return json!({ "ok": false, "error": e.to_string() });
    }

    json!({
        "ok": true,
        "fileName": safe_file,
        "url": format!("agy-theme://local/{}", encode_uri_component(&safe_file)),
    })
}

pub async fn fetch_image_dataurl(payload: &Value) -> Value {
    let src = payload
        .get("src")
        .or_else(|| payload.get("url"))
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_string();
    if src.is_empty() {
        return json!({ "ok": false });
    }
    if src.starts_with("data:") {
        return json!({ "ok": true, "dataUrl": src });
    }
    if src.starts_with("agy-theme://") {
        if let Ok(u) = url::Url::parse(&src) {
            let fname = Path::new(u.path())
                .file_name()
                .and_then(|s| s.to_str())
                .unwrap_or("");
            let decoded = urlencoding_decode(fname);
            let dir = if u.host_str() == Some("font") {
                fonts_dir()
            } else {
                themes_dir()
            };
            let fp = dir.join(&decoded);
            if let Ok(bytes) = fs::read(&fp) {
                let ext = fp
                    .extension()
                    .and_then(|s| s.to_str())
                    .map(|s| format!(".{s}"))
                    .unwrap_or_default();
                let mime = mime_from_ext(&ext);
                let b64 = base64::engine::general_purpose::STANDARD.encode(bytes);
                return json!({ "ok": true, "dataUrl": format!("data:{mime};base64,{b64}") });
            }
        }
        return json!({ "ok": false });
    }
    if src.starts_with("http://") || src.starts_with("https://") {
        let client = match reqwest::Client::builder()
            .timeout(Duration::from_secs(10))
            .user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
            .build()
        {
            Ok(c) => c,
            Err(_) => return json!({ "ok": false }),
        };
        if let Ok(resp) = client.get(&src).send().await {
            if resp.status().is_success() {
                let ct = resp
                    .headers()
                    .get("content-type")
                    .and_then(|v| v.to_str().ok())
                    .unwrap_or("image/png")
                    .split(';')
                    .next()
                    .unwrap_or("image/png")
                    .to_string();
                if let Ok(bytes) = resp.bytes().await {
                    if bytes.len() <= 15 * 1024 * 1024 {
                        let b64 = base64::engine::general_purpose::STANDARD.encode(bytes);
                        return json!({ "ok": true, "dataUrl": format!("data:{ct};base64,{b64}") });
                    }
                }
            }
        }
    }
    json!({ "ok": false })
}

pub async fn write_clipboard_image(data_url: &str) -> Value {
    let b64 = match data_url.split_once("base64,") {
        Some((_, rest)) => rest.trim(),
        None => return json!({ "ok": false }),
    };
    let bytes = match base64::engine::general_purpose::STANDARD.decode(b64) {
        Ok(b) => b,
        Err(_) => return json!({ "ok": false }),
    };
    let ts = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    let tmp = std::env::temp_dir().join(format!("qusa_clip_{}_{}.png", std::process::id(), ts));
    if fs::write(&tmp, bytes).is_err() {
        return json!({ "ok": false });
    }

    #[cfg(windows)]
    {
        let script = format!(
            "Add-Type -AssemblyName System.Windows.Forms,System.Drawing; \
             $img=[System.Drawing.Image]::FromFile('{}'); \
             [System.Windows.Forms.Clipboard]::SetImage($img); \
             $img.Dispose()",
            tmp.to_string_lossy().replace('\'', "''")
        );
        let utf16_bytes: Vec<u8> = script.encode_utf16().flat_map(|u| u.to_le_bytes()).collect();
        let encoded = base64::engine::general_purpose::STANDARD.encode(utf16_bytes);
        let mut cmd = tokio::process::Command::new("powershell.exe");
        cmd.args(["-NoProfile", "-STA", "-WindowStyle", "Hidden", "-EncodedCommand", &encoded]);
        cmd.creation_flags(0x08000000);
        let ok = cmd.status().await.map(|s| s.success()).unwrap_or(false);
        let _ = fs::remove_file(&tmp);
        return json!({ "ok": ok });
    }
    #[cfg(not(windows))]
    {
        let _ = fs::remove_file(&tmp);
        json!({ "ok": false })
    }
}

pub async fn paste_clipboard() -> Value {
    #[cfg(windows)]
    {
        // Native Win32 SendInput with virtual key codes (VK_CONTROL + VK_V) works regardless
        // of active keyboard layout (RU/EN), unlike SendKeys('^v').
        #[repr(C)]
        #[derive(Copy, Clone)]
        struct KeybdInput {
            w_vk: u16,
            w_scan: u16,
            dw_flags: u32,
            time: u32,
            dw_extra_info: usize,
        }
        #[repr(C)]
        #[derive(Copy, Clone)]
        struct InputUnion {
            input_type: u32,
            ki: KeybdInput,
            _pad: [u8; 8],
        }
        #[cfg(target_arch = "x86_64")]
        const _: () = assert!(std::mem::size_of::<InputUnion>() == 40);

        #[link(name = "user32")]
        extern "system" {
            fn SendInput(c_inputs: u32, p_inputs: *const InputUnion, cb_size: i32) -> u32;
        }

        const INPUT_KEYBOARD: u32 = 1;
        const KEYEVENTF_KEYUP: u32 = 0x0002;
        const VK_CONTROL: u16 = 0x11;
        const VK_V: u16 = 0x56;

        let make_key = |vk: u16, flags: u32| InputUnion {
            input_type: INPUT_KEYBOARD,
            ki: KeybdInput {
                w_vk: vk,
                w_scan: 0,
                dw_flags: flags,
                time: 0,
                dw_extra_info: 0,
            },
            _pad: [0u8; 8],
        };

        let inputs = [
            make_key(VK_CONTROL, 0),
            make_key(VK_V, 0),
            make_key(VK_V, KEYEVENTF_KEYUP),
            make_key(VK_CONTROL, KEYEVENTF_KEYUP),
        ];
        let sent = unsafe {
            SendInput(
                inputs.len() as u32,
                inputs.as_ptr(),
                std::mem::size_of::<InputUnion>() as i32,
            )
        };
        return json!({ "ok": sent == inputs.len() as u32 });
    }
    #[cfg(not(windows))]
    json!({ "ok": false })
}

pub async fn translate_text(payload: &Value) -> Value {
    let target = payload
        .get("to")
        .or_else(|| payload.get("targetLang"))
        .and_then(|v| v.as_str())
        .unwrap_or("ru");
    let source = payload
        .get("from")
        .or_else(|| payload.get("sourceLang"))
        .and_then(|v| v.as_str())
        .unwrap_or("auto");

    let chunks: Vec<String> = if let Some(arr) = payload.get("chunks").and_then(|v| v.as_array()) {
        arr.iter()
            .map(|v| v.as_str().unwrap_or("").to_string())
            .collect()
    } else if let Some(txt) = payload.get("text").and_then(|v| v.as_str()) {
        vec![txt.to_string()]
    } else {
        return json!({ "ok": false, "error": "Нет текста для перевода" });
    };

    if chunks.is_empty() {
        return json!({ "ok": false, "error": "Нет текста для перевода" });
    }

    let client = match reqwest::Client::builder()
        .timeout(Duration::from_secs(12))
        .user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
        .build()
    {
        Ok(c) => c,
        Err(e) => return json!({ "ok": false, "error": e.to_string() }),
    };

    let mut out = Vec::with_capacity(chunks.len());
    for raw in chunks {
        if raw.trim().is_empty() {
            out.push(raw);
            continue;
        }
        let url = format!(
            "https://translate.googleapis.com/translate_a/single?client=gtx&sl={}&tl={}&dt=t&q={}",
            encode_uri_component(source),
            encode_uri_component(target),
            encode_uri_component(&raw)
        );
        match client.get(&url).send().await {
            Ok(resp) if resp.status().is_success() => {
                if let Ok(val) = resp.json::<Value>().await {
                    let mut translated = String::new();
                    if let Some(segs) = val.get(0).and_then(|v| v.as_array()) {
                        for seg in segs {
                            if let Some(part) = seg.get(0).and_then(|v| v.as_str()) {
                                translated.push_str(part);
                            }
                        }
                    }
                    if translated.is_empty() {
                        out.push(raw);
                    } else {
                        out.push(translated);
                    }
                } else {
                    out.push(raw);
                }
            }
            _ => out.push(raw),
        }
    }

    json!({
        "ok": true,
        "chunks": out,
        "text": out.join("\n"),
    })
}

#[cfg(windows)]
fn local_tz_offset_secs() -> i64 {
    #[repr(C)]
    struct SystemTimeWin {
        w_year: u16,
        w_month: u16,
        w_day_of_week: u16,
        w_day: u16,
        w_hour: u16,
        w_minute: u16,
        w_second: u16,
        w_milliseconds: u16,
    }
    #[repr(C)]
    struct TimeZoneInformation {
        bias: i32,
        standard_name: [u16; 32],
        standard_date: SystemTimeWin,
        standard_bias: i32,
        daylight_name: [u16; 32],
        daylight_date: SystemTimeWin,
        daylight_bias: i32,
    }
    #[link(name = "kernel32")]
    extern "system" {
        fn GetTimeZoneInformation(lp_tzi: *mut TimeZoneInformation) -> u32;
    }
    let mut tzi: TimeZoneInformation = unsafe { std::mem::zeroed() };
    let mode = unsafe { GetTimeZoneInformation(&mut tzi) };
    // UTC = local + bias  =>  local = UTC - bias
    let total_bias_min = match mode {
        2 => tzi.bias + tzi.daylight_bias,
        1 => tzi.bias + tzi.standard_bias,
        _ => tzi.bias,
    };
    -(total_bias_min as i64) * 60
}

#[cfg(not(windows))]
fn local_tz_offset_secs() -> i64 {
    0
}

fn unix_secs_to_ymd_h(secs: u64) -> (i32, u32, u32, u32) {
    // Shift UTC seconds by local timezone offset before breaking into civil date + hour
    let local_secs = (secs as i64).saturating_add(local_tz_offset_secs()).max(0) as u64;
    let days = (local_secs / 86400) as i64;
    let hour = ((local_secs % 86400) / 3600) as u32;
    let z = days + 719468;
    let era = if z >= 0 { z } else { z - 146096 } / 146097;
    let doe = (z - era * 146097) as u64;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = (yoe as i64 + era * 400) as i32;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = (doy - (153 * mp + 2) / 5 + 1) as u32;
    let m = (if mp < 10 { mp + 3 } else { mp - 9 }) as u32;
    let year = if m <= 2 { y + 1 } else { y };
    (year, m, d, hour)
}

fn day_key_from_ms(ms: u64) -> (String, i64, u32) {
    let secs = ms / 1000;
    let local_secs = (secs as i64).saturating_add(local_tz_offset_secs()).max(0) as u64;
    let (y, m, d, h) = unix_secs_to_ymd_h(secs);
    (format!("{y:04}-{m:02}-{d:02}"), (local_secs / 86400) as i64, h)
}

pub fn get_activity_stats() -> Value {
    const DAY_MS: u64 = 86_400_000;
    let now_ms = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0);
    let brain_dir = agy_home_dir().join("brain");

    struct SessionRec {
        id: String,
        title: String,
        last_ts: u64,
        messages: u64,
        tokens: u64,
        model: String,
    }

    let mut sessions_list: Vec<SessionRec> = Vec::new();

    if let Ok(entries) = fs::read_dir(&brain_dir) {
        let mut dirs_vec: Vec<(u64, PathBuf)> = Vec::new();
        for e in entries.flatten() {
            let p = e.path();
            if p.is_dir() {
                let mtime = fs::metadata(&p)
                    .and_then(|m| m.modified())
                    .ok()
                    .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
                    .map(|d| d.as_millis() as u64)
                    .unwrap_or(0);
                dirs_vec.push((mtime, p));
            }
        }
        dirs_vec.sort_by(|a, b| b.0.cmp(&a.0));

        for (mtime, p) in dirs_vec.into_iter().take(120) {
            let id = p
                .file_name()
                .and_then(|s| s.to_str())
                .unwrap_or("")
                .to_string();
            if id.is_empty() {
                continue;
            }
            let log_p = p.join(".system_generated").join("logs").join("transcript.jsonl");
            let meta_mtime = fs::metadata(&log_p)
                .and_then(|m| m.modified())
                .ok()
                .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
                .map(|d| d.as_millis() as u64)
                .unwrap_or(mtime);

            let mut msg_count = 0u64;
            let mut est_tokens = 0u64;
            let mut detected_model = "Antigravity".to_string();
            let mut title = String::new();

            if let Ok(txt) = fs::read_to_string(&log_p) {
                for line in txt.lines() {
                    msg_count += 1;
                    est_tokens += (line.len() as u64) / 4;
                    if title.is_empty() && line.contains("\"role\":\"user\"") {
                        if let Ok(v) = serde_json::from_str::<Value>(line) {
                            if let Some(c) = v.get("content").and_then(|x| x.as_str()) {
                                let clean: String = c.split_whitespace().collect::<Vec<_>>().join(" ");
                                if !clean.is_empty() {
                                    title = clean.chars().take(52).collect();
                                }
                            }
                        }
                    }
                }
                let low = txt.to_ascii_lowercase();
                for (needle, label) in [
                    ("gemini-4-neon", "Gemini 4 Neon"),
                    ("gemini-4-hydrogen", "Gemini 4 Hydrogen"),
                    ("gemini-4-carbon", "Gemini 4 Carbon"),
                    ("gemini-3.5-pro", "Gemini 3.5 Pro"),
                    ("claude-opus-5", "Claude Opus 5.5"),
                    ("claude-opus-4-6", "Claude Opus 4.6"),
                    ("claude-sonnet-4-6", "Claude Sonnet 4.6"),
                ] {
                    if low.contains(needle) {
                        detected_model = label.to_string();
                        break;
                    }
                }
            }

            if msg_count > 0 && meta_mtime > 0 {
                let short_id: String = id.chars().take(8).collect();
                sessions_list.push(SessionRec {
                    id,
                    title: if title.is_empty() {
                        format!("Диалог {short_id}")
                    } else {
                        title
                    },
                    last_ts: meta_mtime,
                    messages: msg_count,
                    tokens: est_tokens,
                    model: detected_model,
                });
            }
        }
    }

    sessions_list.sort_by(|a, b| b.last_ts.cmp(&a.last_ts));

    let recent_sessions: Vec<Value> = sessions_list
        .iter()
        .take(12)
        .map(|s| {
            json!({
                "id": s.id,
                "title": s.title,
                "lastTs": s.last_ts,
                "messages": s.messages,
                "tokens": s.tokens,
                "model": s.model,
            })
        })
        .collect();

    let compute_range = |days_limit: u64| -> Value {
        let cutoff = if days_limit > 0 {
            now_ms.saturating_sub(days_limit * DAY_MS)
        } else {
            0
        };
        let mut sess_count = 0usize;
        let mut total_messages = 0u64;
        let mut total_tokens = 0u64;
        let mut daily_counts: HashMap<String, u64> = HashMap::new();
        let mut day_nums: Vec<i64> = Vec::new();
        let mut hour_counts = [0u64; 24];
        let mut model_map: HashMap<String, (u64, u64)> = HashMap::new();

        for s in &sessions_list {
            if cutoff > 0 && s.last_ts < cutoff {
                continue;
            }
            sess_count += 1;
            total_messages += s.messages;
            total_tokens += s.tokens;
            let (dk, dnum, hr) = day_key_from_ms(s.last_ts);
            *daily_counts.entry(dk).or_insert(0) += s.messages.max(1);
            day_nums.push(dnum);
            if (hr as usize) < 24 {
                hour_counts[hr as usize] += s.messages.max(1);
            }
            let e = model_map.entry(s.model.clone()).or_insert((0, 0));
            e.0 += s.messages;
            e.1 += s.tokens;
        }

        day_nums.sort_unstable();
        day_nums.dedup();
        let active_days = day_nums.len();

        let mut longest_streak = 0u64;
        let mut run = 0u64;
        let mut prev: Option<i64> = None;
        for d in &day_nums {
            if prev == Some(*d - 1) {
                run += 1;
            } else {
                run = 1;
            }
            if run > longest_streak {
                longest_streak = run;
            }
            prev = Some(*d);
        }

        let (_, today_num, _) = day_key_from_ms(now_ms);
        let day_set: std::collections::HashSet<i64> = day_nums.iter().copied().collect();
        let mut current_streak = 0u64;
        let mut cursor = if day_set.contains(&today_num) {
            Some(today_num)
        } else if day_set.contains(&(today_num - 1)) {
            Some(today_num - 1)
        } else {
            None
        };
        while let Some(c) = cursor {
            if day_set.contains(&c) {
                current_streak += 1;
                cursor = Some(c - 1);
            } else {
                break;
            }
        }

        let mut peak_hour: Option<u32> = None;
        let mut max_h = 0u64;
        for (h, &cnt) in hour_counts.iter().enumerate() {
            if cnt > max_h {
                max_h = cnt;
                peak_hour = Some(h as u32);
            }
        }

        let mut models_vec: Vec<(String, u64, u64)> = model_map
            .into_iter()
            .map(|(n, (m, t))| (n, m, t))
            .collect();
        models_vec.sort_by(|a, b| b.2.cmp(&a.2).then_with(|| b.1.cmp(&a.1)));

        let favorite_model = models_vec
            .first()
            .map(|x| x.0.clone())
            .unwrap_or_else(|| "—".to_string());
        let models_json: Vec<Value> = models_vec
            .into_iter()
            .map(|(name, messages, tokens)| json!({ "name": name, "messages": messages, "tokens": tokens }))
            .collect();

        json!({
            "sessions": sess_count,
            "messages": total_messages,
            "totalTokens": total_tokens,
            "activeDays": active_days,
            "currentStreak": current_streak,
            "longestStreak": longest_streak,
            "peakHour": peak_hour.unwrap_or(12),
            "favoriteModel": favorite_model,
            "dailyCounts": daily_counts,
            "models": models_json,
        })
    };

    json!({
        "ok": true,
        "generatedAt": now_ms,
        "recentSessions": recent_sessions,
        "ranges": {
            "all": compute_range(0),
            "30d": compute_range(30),
            "7d": compute_range(7),
        }
    })
}

pub fn urlencoding_decode(input: &str) -> String {
    let mut bytes = Vec::with_capacity(input.len());
    let raw = input.as_bytes();
    let mut i = 0;
    while i < raw.len() {
        if raw[i] == b'%' && i + 2 < raw.len() {
            if let Ok(hex_str) = std::str::from_utf8(&raw[i + 1..i + 3]) {
                if let Ok(v) = u8::from_str_radix(hex_str, 16) {
                    bytes.push(v);
                    i += 3;
                    continue;
                }
            }
        }
        bytes.push(raw[i]);
        i += 1;
    }
    String::from_utf8_lossy(&bytes).to_string()
}
