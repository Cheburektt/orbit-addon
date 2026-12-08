<div align="center">

# Qusa Addon (Rust)

**Съёмный аддон на чистом Rust для [Antigravity Rust](https://github.com/Cheburektt/antigravity-rust) и обычного Electron Antigravity `2.39.0`**  
*Standalone removable pure-Rust sidecar addon for both Antigravity Rust and Official Electron Antigravity (0 Node.js runtime dependencies, ~15 MB RAM)*

[![Version](https://img.shields.io/badge/Antigravity-v2.39.0-8b5cf6?style=for-the-badge)](https://github.com/Cheburektt/qusa-addon-rust/releases)
[![Rust](https://img.shields.io/badge/Rust-Pure%20Sidecar-orange?style=for-the-badge&logo=rust)](https://www.rust-lang.org/)
[![Platform](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-0078D6?style=for-the-badge&logo=windows)](https://github.com/Cheburektt/qusa-addon-rust/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

[**🇷🇺 Русский**](#-русский) · [**🇬🇧 English**](#-english) · [**⬇️ Скачать / Download**](https://github.com/Cheburektt/qusa-addon-rust/releases/latest)

</div>

---

## 🇷🇺 Русский

**Qusa Addon (Rust)** доступен в **двух версиях** — обе используют один и тот же лёгкий Rust-сайдкар `qusa-addon.exe` (`~15 МБ` RAM), полный набор тем/плеера и не содержат проприетарных файлов Google или встроенных ключей/токенов:

### 📦 Какую версию выбрать (в разделе Releases)

| Версия / Файл | Для какого клиента | Как работает | Как удалить |
| :--- | :--- | :--- | :--- |
| [**`Qusa_Addon_Rust_Setup.exe`**](https://github.com/Cheburektt/qusa-addon-rust/releases/latest) | [**Antigravity Rust**](https://github.com/Cheburektt/antigravity-rust) | Ставится в `%USERPROFILE%\.gemini\antigravity\rust-addons\qusa\` без изменения файлов клиента | Запустить тот же `.exe` → **«Удалить аддон»** |
| [**`Qusa_Addon_Electron_Setup.exe`**](https://github.com/Cheburektt/qusa-addon-rust/releases/latest) | **Обычный официальный Electron Antigravity** (`2.39.0+`) | Живой C# патчер: делает бэкап `resources\app.asar.bak`, аккуратно подключает мост к `qusa-addon.exe` (0 байт проприетарного кода Google внутри установщика) | Запустить тот же `.exe` → **«Удалить (откатить)»** — побайтово восстанавливает оригинальный `app.asar` |

### ✨ Возможности (одинаковые в обеих версиях)

| Модуль | Что умеет |
| :--- | :--- |
| **🎨 Стиль и переключатель `RU / EN`** | Жидкое стекло, градиенты, 28 встроенных тем/обоев + свои JPG/PNG/GIF/MP4 и шрифты, быстрый переключатель **`RU \| EN`** прямо справа от заголовка в панели «Стиль» с мгновенным откатом DOM туда-обратно без перезагрузки. |
| **🎵 Dynamic Island + SMTC** | Текущий трек из Windows SMTC, синхронизированные тексты песен (LRCLIB), HD-обложки (iTunes/Deezer), управление воспроизведением. |
| **🎧 Qusa Music + Spotify** | Встроенный плеер: SoundCloud, Spotify (импорт плейлистов до 500 треков + анонимный fallback), Яндекс Музыка (поддерживает свой OAuth-токен в настройках, встроенных ключей нет), локальные файлы, HTTP `Range 206` стриминг, скачивание с SSE-прогрессом и LRU-кэш на 200 МБ. |
| **👤 Мультиаккаунт** | Нативный Windows Credential Manager (`advapi32.dll`, `gemini:antigravity`) + шифрование DPAPI (`crypt32.dll`), атомарное обновление `app_storage.json` и чистый перезапуск клиента через `Wait-Process`. |
| **📊 Статистика и утилиты** | Активность, стрики и пиковые часы в локальном часовом поясе ПК, переводчик, нативные файловые диалоги поверх окна (`--parent-hwnd`), вставка изображений через Win32 `SendInput` (работает на RU и EN раскладках). |

### 🏗️ Архитектура

| Файл / Папка | Назначение |
| :--- | :--- |
| `src/main.rs` | Локальный HTTP/SSE-сервер сайдкара, Bearer-авторизация, `--parent-hwnd` |
| `src/config_pickers.rs` | Конфиги, темы, пикеры с привязкой к HWND, статистика (локальный TZ), переводчик, Win32 `SendInput` |
| `src/media_smtc.rs` | Windows SMTC, LRCLIB-тексты, HD-обложки |
| `src/music.rs` | Движок Qusa Music + Spotify + пользовательский токен ЯМ + LRU-кэш 200 МБ |
| `src/accounts.rs` | Мультиаккаунт через Windows Credential Manager + DPAPI |
| `bundle/` | `addon.json`, `bridge.js`, `qusaCustomUI.js`, `qusaMusicApp.js`, `qusaElectronBridge.js`, `qusaElectronPreload.js` |
| `installer_build/AddonSetup.cs` | Графический установщик/деинсталлятор для **Antigravity Rust** |
| `installer_build/ElectronSetup.cs` | Графический живой `app.asar`-патчер и деинсталлятор для **Electron Antigravity** |
| `scripts/build-installer.ps1` | Сборка `Qusa_Addon_Rust_Setup.exe` + `--self-test` |
| `scripts/build-electron-installer.ps1` | Сборка `Qusa_Addon_Electron_Setup.exe` + `--self-test` |

### 🔨 Сборка из исходников

```powershell
# 1. Собрать сайдкар qusa-addon.exe
cargo build --release
.\target\release\qusa-addon.exe --self-test

# 2. Собрать установщик для Antigravity Rust
powershell -ExecutionPolicy Bypass -File .\scripts\build-installer.ps1

# 3. Собрать установщик для обычного Electron Antigravity
powershell -ExecutionPolicy Bypass -File .\scripts\build-electron-installer.ps1
```

---

## 🇬🇧 English

**Qusa Addon (Rust)** ships in **two editions**, both powered by the exact same pure-Rust sidecar (`qusa-addon.exe`, ~15 MB RAM, zero hardcoded API keys/tokens, zero proprietary Google files):

| Release Installer | Target Client | How It Works |
| :--- | :--- | :--- |
| [**`Qusa_Addon_Rust_Setup.exe`**](https://github.com/Cheburektt/qusa-addon-rust/releases/latest) | [**Antigravity Rust**](https://github.com/Cheburektt/antigravity-rust) | Installs cleanly into `~/.gemini/antigravity/rust-addons/qusa` with 1-click uninstall. |
| [**`Qusa_Addon_Electron_Setup.exe`**](https://github.com/Cheburektt/qusa-addon-rust/releases/latest) | **Official Electron Antigravity (`2.39.0+`)** | Pure C# live `app.asar` patcher (backs up `app.asar.bak`, wires the Rust sidecar & `agy-theme://`, byte-exact 1-click uninstall). |

## 📄 License

[MIT](LICENSE)
