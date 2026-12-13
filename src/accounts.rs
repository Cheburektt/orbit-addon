use crate::config_pickers::{agy_home_dir, get_parent_hwnd};
use crate::md5::md5_hex;
use base64::Engine as _;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::fs;
use std::path::PathBuf;
use std::time::{SystemTime, UNIX_EPOCH};

const CRED_TARGET: &str = "gemini:antigravity";

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
struct AccountEntry {
    id: String,
    label: String,
    #[serde(default)]
    email: String,
    #[serde(default)]
    cred_user: String,
    #[serde(default)]
    cred_hash: String,
    #[serde(default)]
    saved_at: u64,
    /// DPAPI-encrypted raw credential bytes (base64)
    #[serde(default)]
    dpapi_blob_b64: String,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
struct AccountsVault {
    #[serde(default)]
    active_id: String,
    #[serde(default)]
    accounts: Vec<AccountEntry>,
}

fn vault_dir() -> PathBuf {
    agy_home_dir().join("qusa_accounts")
}

fn vault_path() -> PathBuf {
    vault_dir().join("accounts_rust.json")
}

fn app_storage_path() -> PathBuf {
    dirs::config_dir()
        .unwrap_or_else(|| PathBuf::from("."))
        .join("Antigravity")
        .join("app_storage.json")
}

fn read_app_login_email() -> String {
    fs::read_to_string(app_storage_path())
        .ok()
        .and_then(|s| serde_json::from_str::<Value>(&s).ok())
        .and_then(|v| {
            v.get("agy.onboarding.lastLoginUsername")
                .and_then(|x| x.as_str())
                .map(|s| s.trim().to_string())
        })
        .unwrap_or_default()
}

fn write_app_login_email(email: Option<&str>) {
    let p = app_storage_path();
    let mut obj = fs::read_to_string(&p)
        .ok()
        .and_then(|s| serde_json::from_str::<Value>(&s).ok())
        .and_then(|v| v.as_object().cloned())
        .unwrap_or_default();
    match email {
        Some(e) if !e.trim().is_empty() => {
            obj.insert(
                "agy.onboarding.lastLoginUsername".to_string(),
                Value::String(e.trim().to_string()),
            );
        }
        _ => {
            obj.remove("agy.onboarding.lastLoginUsername");
        }
    }
    if let Ok(txt) = serde_json::to_string_pretty(&Value::Object(obj)) {
        if let Some(parent) = p.parent() {
            let _ = fs::create_dir_all(parent);
        }
        let tmp = p.with_extension(format!("json.tmp.{}", std::process::id()));
        if fs::write(&tmp, &txt).is_ok() {
            if fs::rename(&tmp, &p).is_err() {
                let _ = fs::write(&p, &txt);
                let _ = fs::remove_file(&tmp);
            }
        } else {
            let _ = fs::write(&p, &txt);
        }
    }
}

fn load_vault() -> AccountsVault {
    fs::read_to_string(vault_path())
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

fn save_vault(v: &AccountsVault) -> Result<(), String> {
    fs::create_dir_all(vault_dir()).map_err(|e| e.to_string())?;
    let p = vault_path();
    let txt = serde_json::to_string_pretty(v).map_err(|e| e.to_string())?;
    let tmp = p.with_extension(format!("json.tmp.{}", std::process::id()));
    if fs::write(&tmp, &txt).is_ok() {
        if fs::rename(&tmp, &p).is_err() {
            fs::write(&p, &txt).map_err(|e| e.to_string())?;
            let _ = fs::remove_file(&tmp);
        }
        Ok(())
    } else {
        fs::write(&p, &txt).map_err(|e| e.to_string())
    }
}

fn extract_email_from_blob(raw_blob: &[u8]) -> String {
    let scan_text = |text: &str| -> Option<String> {
        for token in text.split(|c: char| !(c.is_ascii_alphanumeric() || matches!(c, '@' | '.' | '_' | '-' | '+'))) {
            if token.len() < 6 || token.len() > 120 {
                continue;
            }
            if let Some(at) = token.find('@') {
                let local = &token[..at];
                let domain = &token[at + 1..];
                if !local.is_empty()
                    && domain.contains('.')
                    && !domain.starts_with('.')
                    && !domain.ends_with('.')
                    && !domain.contains('@')
                {
                    let tld = domain.rsplit('.').next().unwrap_or("");
                    if tld.len() >= 2 && tld.chars().all(|ch| ch.is_ascii_alphabetic()) {
                        return Some(token.to_string());
                    }
                }
            }
        }
        None
    };

    let ascii_lossy = String::from_utf8_lossy(raw_blob);
    if let Some(e) = scan_text(&ascii_lossy) {
        return e;
    }
    if raw_blob.len() >= 12 && raw_blob.len() % 2 == 0 {
        let u16s: Vec<u16> = raw_blob
            .chunks_exact(2)
            .map(|c| u16::from_le_bytes([c[0], c[1]]))
            .collect();
        let utf16_lossy = String::from_utf16_lossy(&u16s);
        if let Some(e) = scan_text(&utf16_lossy) {
            return e;
        }
    }
    String::new()
}

// --- Native Windows Credential Manager (advapi32) + DPAPI (crypt32) ---
#[cfg(windows)]
mod win_cred {
    use std::ffi::c_void;
    use std::ptr;

    #[repr(C)]
    struct FileTime {
        dw_low: u32,
        dw_high: u32,
    }

    #[repr(C)]
    struct CredentialW {
        flags: u32,
        cred_type: u32,
        target_name: *mut u16,
        comment: *mut u16,
        last_written: FileTime,
        credential_blob_size: u32,
        credential_blob: *mut u8,
        persist: u32,
        attribute_count: u32,
        attributes: *mut c_void,
        target_alias: *mut u16,
        user_name: *mut u16,
    }

    #[repr(C)]
    struct DataBlob {
        cb_data: u32,
        pb_data: *mut u8,
    }

    #[link(name = "advapi32")]
    extern "system" {
        fn CredReadW(target: *const u16, cred_type: u32, flags: u32, out_cred: *mut *mut CredentialW) -> i32;
        fn CredWriteW(cred: *const CredentialW, flags: u32) -> i32;
        fn CredDeleteW(target: *const u16, cred_type: u32, flags: u32) -> i32;
        fn CredFree(buf: *mut c_void);
    }

    #[link(name = "crypt32")]
    extern "system" {
        fn CryptProtectData(
            p_data_in: *const DataBlob,
            sz_data_descr: *const u16,
            p_optional_entropy: *const DataBlob,
            pv_reserved: *mut c_void,
            p_prompt_struct: *const c_void,
            dw_flags: u32,
            p_data_out: *mut DataBlob,
        ) -> i32;
        fn CryptUnprotectData(
            p_data_in: *const DataBlob,
            ppsz_data_descr: *mut *mut u16,
            p_optional_entropy: *const DataBlob,
            pv_reserved: *mut c_void,
            p_prompt_struct: *const c_void,
            dw_flags: u32,
            p_data_out: *mut DataBlob,
        ) -> i32;
    }

    #[link(name = "kernel32")]
    extern "system" {
        fn LocalFree(hmem: *mut c_void) -> *mut c_void;
    }

    fn to_wide(s: &str) -> Vec<u16> {
        s.encode_utf16().chain(std::iter::once(0)).collect()
    }

    unsafe fn from_wide_ptr(p: *const u16) -> String {
        if p.is_null() {
            return String::new();
        }
        let mut len = 0usize;
        while *p.add(len) != 0 {
            len += 1;
        }
        String::from_utf16_lossy(std::slice::from_raw_parts(p, len))
    }

    pub fn read_cred(target: &str) -> Option<(String, Vec<u8>)> {
        let w = to_wide(target);
        let mut ptr_cred: *mut CredentialW = ptr::null_mut();
        unsafe {
            if CredReadW(w.as_ptr(), 1, 0, &mut ptr_cred) == 0 || ptr_cred.is_null() {
                return None;
            }
            let c = &*ptr_cred;
            let user = from_wide_ptr(c.user_name);
            let bytes = if c.credential_blob_size > 0 && !c.credential_blob.is_null() {
                std::slice::from_raw_parts(c.credential_blob, c.credential_blob_size as usize).to_vec()
            } else {
                Vec::new()
            };
            CredFree(ptr_cred as *mut c_void);
            Some((user, bytes))
        }
    }

    pub fn write_cred(target: &str, user: &str, mut blob: Vec<u8>) -> Result<(), String> {
        let mut w_target = to_wide(target);
        let u_str = if user.is_empty() { "antigravity" } else { user };
        let mut w_user = to_wide(u_str);
        let cred = CredentialW {
            flags: 0,
            cred_type: 1, // CRED_TYPE_GENERIC
            target_name: w_target.as_mut_ptr(),
            comment: ptr::null_mut(),
            last_written: FileTime { dw_low: 0, dw_high: 0 },
            credential_blob_size: blob.len() as u32,
            credential_blob: if blob.is_empty() { ptr::null_mut() } else { blob.as_mut_ptr() },
            persist: 2, // CRED_PERSIST_LOCAL_MACHINE
            attribute_count: 0,
            attributes: ptr::null_mut(),
            target_alias: ptr::null_mut(),
            user_name: w_user.as_mut_ptr(),
        };
        let ok = unsafe { CredWriteW(&cred, 0) };
        if ok != 0 {
            Ok(())
        } else {
            Err("CredWriteW failed".to_string())
        }
    }

    pub fn delete_cred(target: &str) {
        let w = to_wide(target);
        unsafe {
            let _ = CredDeleteW(w.as_ptr(), 1, 0);
        }
    }

    pub fn dpapi_protect(plain: &[u8]) -> Result<Vec<u8>, String> {
        let mut in_buf = plain.to_vec();
        let in_blob = DataBlob {
            cb_data: in_buf.len() as u32,
            pb_data: in_buf.as_mut_ptr(),
        };
        let mut out_blob = DataBlob { cb_data: 0, pb_data: ptr::null_mut() };
        unsafe {
            if CryptProtectData(&in_blob, ptr::null(), ptr::null(), ptr::null_mut(), ptr::null(), 0x1, &mut out_blob) == 0 {
                return Err("CryptProtectData failed".to_string());
            }
            let out = std::slice::from_raw_parts(out_blob.pb_data, out_blob.cb_data as usize).to_vec();
            LocalFree(out_blob.pb_data as *mut c_void);
            Ok(out)
        }
    }

    pub fn dpapi_unprotect(enc: &[u8]) -> Result<Vec<u8>, String> {
        let mut in_buf = enc.to_vec();
        let in_blob = DataBlob {
            cb_data: in_buf.len() as u32,
            pb_data: in_buf.as_mut_ptr(),
        };
        let mut out_blob = DataBlob { cb_data: 0, pb_data: ptr::null_mut() };
        unsafe {
            if CryptUnprotectData(&in_blob, ptr::null_mut(), ptr::null(), ptr::null_mut(), ptr::null(), 0x1, &mut out_blob) == 0 {
                return Err("CryptUnprotectData failed".to_string());
            }
            let out = std::slice::from_raw_parts(out_blob.pb_data, out_blob.cb_data as usize).to_vec();
            LocalFree(out_blob.pb_data as *mut c_void);
            Ok(out)
        }
    }
}

fn schedule_host_relaunch() {
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        #[link(name = "user32")]
        extern "system" {
            fn PostMessageW(hwnd: isize, msg: u32, wparam: usize, lparam: isize) -> i32;
        }
        let host_exe = std::env::var("ANTIGRAVITY_RUST_EXE").ok();
        let host_pid = std::env::var("ANTIGRAVITY_RUST_PID")
            .ok()
            .and_then(|s| s.trim().parse::<u32>().ok());
        let hwnd = get_parent_hwnd();
        if let Some(exe) = host_exe {
            let exe_ps = exe.replace('\'', "''");
            let wait_part = match host_pid {
                Some(pid) if pid > 0 => format!(
                    "try {{ Wait-Process -Id {pid} -Timeout 15 -ErrorAction SilentlyContinue }} catch {{}}; Start-Sleep -Milliseconds 400;"
                ),
                _ => "Start-Sleep -Seconds 2;".to_string(),
            };
            let ps = format!("{wait_part} Start-Process -FilePath '{exe_ps}'");
            let utf16_bytes: Vec<u8> = ps.encode_utf16().flat_map(|u| u.to_le_bytes()).collect();
            let encoded = base64::engine::general_purpose::STANDARD.encode(utf16_bytes);
            let _ = std::process::Command::new("powershell.exe")
                .args(["-NoProfile", "-WindowStyle", "Hidden", "-EncodedCommand", &encoded])
                .creation_flags(0x08000000)
                .spawn();
        }
        if hwnd != 0 {
            unsafe {
                let _ = PostMessageW(hwnd, 0x0010, 0, 0); // WM_CLOSE
            }
        }
    }
}

fn public_list(v: &AccountsVault, logged_in: bool) -> Value {
    let list: Vec<Value> = v
        .accounts
        .iter()
        .map(|a| {
            json!({
                "id": a.id,
                "label": a.label,
                "email": a.email,
                "active": a.id == v.active_id && logged_in,
                "savedAt": a.saved_at,
            })
        })
        .collect();
    json!({
        "ok": true,
        "loggedIn": logged_in,
        "activeId": if logged_in { Value::String(v.active_id.clone()) } else { Value::Null },
        "currentEmail": read_app_login_email(),
        "accounts": list,
    })
}

#[cfg(windows)]
fn sync_current_session_into_vault(
    v: &mut AccountsVault,
    explicit_label: Option<&str>,
) -> Result<bool, String> {
    let (cred_user, raw_blob) = match win_cred::read_cred(CRED_TARGET) {
        Some(pair) if !pair.1.is_empty() => pair,
        _ => return Ok(false),
    };

    let cred_hash = md5_hex(&raw_blob);
    let mut email = read_app_login_email();
    if email.is_empty() {
        email = extract_email_from_blob(&raw_blob);
    }
    let clean_label = explicit_label
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.to_string());

    // Find existing account by email, cred_hash, explicit label, or decrypted legacy blob match
    let mut matched_idx: Option<usize> = None;
    if !email.is_empty() {
        matched_idx = v
            .accounts
            .iter()
            .position(|a| !a.email.is_empty() && a.email.eq_ignore_ascii_case(&email));
    }
    if matched_idx.is_none() {
        matched_idx = v
            .accounts
            .iter()
            .position(|a| !a.cred_hash.is_empty() && a.cred_hash == cred_hash);
    }
    if matched_idx.is_none() {
        if let Some(ref lbl) = clean_label {
            matched_idx = v.accounts.iter().position(|a| a.label == *lbl);
        }
    }
    if matched_idx.is_none() {
        // Legacy vault entries saved before cred_hash existed: verify by unprotecting once
        for (idx, a) in v.accounts.iter().enumerate() {
            if a.cred_hash.is_empty() && !a.dpapi_blob_b64.is_empty() {
                if let Ok(enc) = base64::engine::general_purpose::STANDARD.decode(&a.dpapi_blob_b64) {
                    if let Ok(plain) = win_cred::dpapi_unprotect(&enc) {
                        if plain == raw_blob {
                            matched_idx = Some(idx);
                            break;
                        }
                    }
                }
            }
        }
    }

    let now = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0);

    let mut dirty = false;
    if let Some(idx) = matched_idx {
        let entry = &mut v.accounts[idx];
        if entry.cred_hash != cred_hash || entry.dpapi_blob_b64.is_empty() {
            let protected = win_cred::dpapi_protect(&raw_blob)?;
            entry.dpapi_blob_b64 = base64::engine::general_purpose::STANDARD.encode(protected);
            entry.cred_hash = cred_hash;
            entry.saved_at = now;
            dirty = true;
        }
        if !cred_user.is_empty() && entry.cred_user != cred_user {
            entry.cred_user = cred_user;
            dirty = true;
        }
        if !email.is_empty() && !entry.email.eq_ignore_ascii_case(&email) {
            entry.email = email.clone();
            if entry.label.is_empty() || entry.label.starts_with("Аккаунт ") {
                entry.label = email.clone();
            }
            dirty = true;
        }
        if let Some(lbl) = clean_label {
            if entry.label != lbl {
                entry.label = lbl;
                dirty = true;
            }
        }
        if v.active_id != entry.id {
            v.active_id = entry.id.clone();
            dirty = true;
        }
    } else {
        let protected = win_cred::dpapi_protect(&raw_blob)?;
        let b64 = base64::engine::general_purpose::STANDARD.encode(protected);
        let lbl = clean_label
            .or_else(|| if !email.is_empty() { Some(email.clone()) } else { None })
            .unwrap_or_else(|| format!("Аккаунт {}", v.accounts.len() + 1));
        let id = format!("acc-{now:x}");
        v.active_id = id.clone();
        v.accounts.push(AccountEntry {
            id,
            label: lbl,
            email,
            cred_user,
            cred_hash,
            saved_at: now,
            dpapi_blob_b64: b64,
        });
        dirty = true;
    }

    if dirty {
        save_vault(v)?;
    }
    Ok(true)
}

pub fn list_accounts() -> Value {
    let mut v = load_vault();
    #[cfg(windows)]
    let logged_in = match sync_current_session_into_vault(&mut v, None) {
        Ok(b) => b,
        Err(_) => win_cred::read_cred(CRED_TARGET).is_some(),
    };
    #[cfg(not(windows))]
    let logged_in = false;
    public_list(&v, logged_in)
}

pub fn save_current_account(label: Option<&str>) -> Value {
    #[cfg(not(windows))]
    {
        let _ = label;
        return json!({ "ok": false, "error": "Поддерживается только на Windows" });
    }
    #[cfg(windows)]
    {
        let mut v = load_vault();
        match sync_current_session_into_vault(&mut v, label) {
            Ok(true) => public_list(&v, true),
            Ok(false) => json!({ "ok": false, "error": "Не найдена активная сессия Antigravity в Windows Credential Manager" }),
            Err(e) => json!({ "ok": false, "error": e }),
        }
    }
}

pub fn switch_account(id: &str) -> Value {
    #[cfg(not(windows))]
    {
        let _ = id;
        return json!({ "ok": false, "error": "Поддерживается только на Windows" });
    }
    #[cfg(windows)]
    {
        let mut v = load_vault();
        // Auto-save currently active session before switching away so newly logged-in accounts are NEVER lost!
        let _ = sync_current_session_into_vault(&mut v, None);
        let target = match v.accounts.iter().find(|a| a.id == id).cloned() {
            Some(a) => a,
            None => return json!({ "ok": false, "error": "Аккаунт не найден в списке" }),
        };
        let enc = match base64::engine::general_purpose::STANDARD.decode(&target.dpapi_blob_b64) {
            Ok(b) if !b.is_empty() => b,
            _ => return json!({ "ok": false, "error": "У сохранённого аккаунта отсутствует зашифрованная сессия — пересохрани его" }),
        };
        let plain = match win_cred::dpapi_unprotect(&enc) {
            Ok(p) => p,
            Err(_) => return json!({ "ok": false, "error": "Не удалось расшифровать сохранённую сессию аккаунта" }),
        };
        if let Err(e) = win_cred::write_cred(CRED_TARGET, &target.cred_user, plain) {
            return json!({ "ok": false, "error": format!("Ошибка записи токена в Windows Credential Manager: {e}") });
        }
        write_app_login_email(if target.email.is_empty() { None } else { Some(&target.email) });
        v.active_id = target.id.clone();
        let _ = save_vault(&v);
        schedule_host_relaunch();
        json!({ "ok": true, "relaunching": true })
    }
}

pub fn add_account() -> Value {
    #[cfg(not(windows))]
    return json!({ "ok": false, "error": "Поддерживается только на Windows" });

    #[cfg(windows)]
    {
        // Auto-save current session before clearing credential for new Google login
        let _ = save_current_account(None);
        win_cred::delete_cred(CRED_TARGET);
        write_app_login_email(None);
        let mut v = load_vault();
        v.active_id.clear();
        let _ = save_vault(&v);
        schedule_host_relaunch();
        json!({ "ok": true, "relaunching": true })
    }
}

pub fn remove_account(id: &str) -> Value {
    let mut v = load_vault();
    v.accounts.retain(|a| a.id != id);
    if v.active_id == id {
        v.active_id.clear();
    }
    if let Err(e) = save_vault(&v) {
        return json!({ "ok": false, "error": e });
    }
    #[cfg(windows)]
    let logged_in = win_cred::read_cred(CRED_TARGET).is_some();
    #[cfg(not(windows))]
    let logged_in = false;
    public_list(&v, logged_in)
}
