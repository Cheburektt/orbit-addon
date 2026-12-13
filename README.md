<div align="center">

# Orbit Addon

**Съёмный аддон на чистом Rust для [Antigravity Rust](https://github.com/Cheburektt/antigravity-rust) (`v2.40.0`) и официального Electron Antigravity (`2.39.0+`)**  
*Standalone removable pure-Rust sidecar addon for both Antigravity Rust and Official Electron Antigravity (zero Node.js dependencies, ~15 MB RAM)*

[![Version](https://img.shields.io/badge/Antigravity-v2.39.0%20%2F%20v2.40.0-8b5cf6?style=for-the-badge)](https://github.com/Cheburektt/orbit-addon/releases)
[![Rust](https://img.shields.io/badge/Rust-Pure%20Sidecar-orange?style=for-the-badge&logo=rust)](https://www.rust-lang.org/)
[![Platform](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-0078D6?style=for-the-badge&logo=windows)](https://github.com/Cheburektt/orbit-addon/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

[**🇷🇺 Русский**](#-русский) · [**🇬🇧 English**](#-english) · [**⬇️ Скачать / Download**](https://github.com/Cheburektt/orbit-addon/releases/latest)

<br />

<img src="docs/screenshot.jpg" alt="Orbit Addon Preview" width="100%" />

</div>

---

## 🇷🇺 Русский

**Orbit Addon** выпускается в **двух редакциях** — обе работают через один и тот же лёгкий Rust-сайдкар `orbit-addon.exe` (`~15 МБ` RAM), включают все `38` встроенных обоев/тем, **Orbit Music**, Dynamic Island и системный мини-плеер, и **не содержат** проприетарных файлов Google или встроенных ключей/токенов.

### 📦 Какую версию выбрать (в разделе Releases)

| Версия / Файл | Для какого клиента | Как ставится | Как удалить |
| :--- | :--- | :--- | :--- |
| [**`Orbit_Addon_Rust_Setup.exe`**](https://github.com/Cheburektt/orbit-addon/releases/latest) | [**Antigravity Rust**](https://github.com/Cheburektt/antigravity-rust) (`v2.40.0`) | Распаковывается в `%USERPROFILE%\.gemini\antigravity\rust-addons\orbit\` без изменения файлов клиента | Запустить тот же `.exe` → **«Удалить аддон»** |
| [**`Orbit_Addon_Electron_Setup.exe`**](https://github.com/Cheburektt/orbit-addon/releases/latest) | **Обычный официальный Electron Antigravity** (`2.39.0+`) | Чистый C# живой патчер: делает бэкап `resources\app.asar.bak`, подключает мост к `orbit-addon.exe` и обновляет preload-блок без проприетарного кода Google | Запустить тот же `.exe` → **«Удалить (откатить)»** — побайтово восстанавливает оригинальный `app.asar` |

---

### ✨ Возможности (одинаковые в обеих версиях)

| Модуль | Что умеет |
| :--- | :--- |
| **🎨 Стиль, 38 тем и `RU / EN`** | Жидкое стекло без двоения слоёв при наведении, `38` встроенных обоев/тем (градиенты, живые фоны, изображения) + свои JPG/PNG/GIF/MP4 и кастомные шрифты; быстрый переключатель **`RU \| EN`** справа от заголовка «Стиль» с мгновенным переключением без перезапуска. |
| **🧠 Умный интерфейс** | Мгновенное применение переименованных моделей и полоски рассуждений без задержки при открытии меню; разделение списка и лимитов по семействам (**Модели Gemini** / **Модели Claude и GPT**) с переводом интерфейса; честное уведомление о завершении работы агента; дашборд приветствия показывается строго на пустом чате (не всплывает при ресайзе или загрузке диалогов). |
| **🐾 Питомцы-компаньоны** | Интерактивные питомцы в окне (включая **Codex**, Claude и др.) с переключением и анимациями. |
| **🎵 Dynamic Island + Системный мини-плеер** | Островок сверху экрана: перетаскивание по всей ширине, растягивание за левый/правый край (текст не бежит, если хватает места), ПКМ-меню (**Слева / По центру / Справа / Мини-режим музыки / Вернуть**), плавное скрытие внутри плеера, синхронизированные тексты песен (LRCLIB), HD-обложки со строгим совпадением.<br>Потяни островок вниз — он превратится в **отдельное системное окно мини-плеера поверх всех окон Windows** (квадратная обложка по центру с заливкой доминирующим цветом трека по краям, размытие при наведении, 6 точек для перетаскивания, крестик, название в цвет трека + артист с аватаркой, все 5 кнопок управления, плавный свайп обложек и ресайз за любой край). |
| **🎧 Orbit Music + Spotify** | Встроенный плеер с поиском по трекам, артистам и альбомам: **Яндекс Музыка** (поддержка своего OAuth-токена для полных треков вместо 30-сек превью), **SoundCloud** (progressive + сборка HLS MP3/M4A), **Spotify** (импорт плейлистов до 500 треков + анонимный embed-fallback), локальные файлы.<br>Прямой **HTTP `Range 206` стриминг** с CDN (звук стартует сразу без ожидания скачивания всего файла) + фоновый LRU-кэш на 200 МБ; автоматический поиск оригинальной нецензурированной версии для снятых/зацензуренных треков Яндекса (SoundCloud → SkySound7 в РФ без VPN со строгим совпадением названия); персональный микс и волна треков по реальному вкусу и истории прослушиваний. |
| **👤 Мультиаккаунт** | Хранение профилей через нативный Windows Credential Manager (`advapi32.dll`, `gemini:antigravity`) + шифрование DPAPI (`crypt32.dll`), атомарное обновление `app_storage.json`, добавление и переключение аккаунтов с чистым перезапуском клиента. |
| **📊 Статистика и утилиты** | График активности, серии дней и пиковые часы в локальном часовом поясе ПК, переводчик, нативные файловые диалоги поверх окна (`--parent-hwnd`), вставка изображений через Win32 `SendInput` (работает на RU и EN раскладках). |

---

### 🏗️ Архитектура проекта

| Файл / Папка | Назначение |
| :--- | :--- |
| `src/main.rs` | Локальный HTTP/SSE-сервер сайдкара `orbit-addon.exe`, Bearer-авторизация, прямой `Range 206` стриминг `/audio/:id`, раздача тем/шрифтов, `--parent-hwnd` |
| `src/config_pickers.rs` | Конфиги, 38 тем/обоев, пикеры с привязкой к HWND, статистика активности, переводчик, Win32 `SendInput` |
| `src/media_smtc.rs` | Windows SMTC, синхронизированные тексты LRCLIB, HD-обложки (iTunes/Deezer со строгим матчингом названия и артиста) |
| `src/music.rs` | Движок Orbit Music: Яндекс Музыка (пользовательский OAuth), SoundCloud (progressive + HLS), Spotify, обход снятых/цензурированных треков (SkySound7), персональный микс/волна, LRU-кэш 200 МБ |
| `src/accounts.rs` | Мультиаккаунт через Windows Credential Manager + DPAPI |
| `bundle/` | `addon.json`, `bridge.js`, `qusaCustomUI.js`, `qusaMusicApp.js`, `qusaElectronBridge.js`, `qusaElectronPreload.js` |
| `installer_build/AddonSetup.cs` | Графический SFX-установщик/деинсталлятор для **Antigravity Rust** (`Orbit_Addon_Rust_Setup.exe`) |
| `installer_build/ElectronSetup.cs` | Графический живой `app.asar`-патчер и деинсталлятор для **Electron Antigravity** (`Orbit_Addon_Electron_Setup.exe`) |
| `scripts/build-installer.ps1` | Сборка `Orbit_Addon_Rust_Setup.exe` (со всеми обоями и иконкой) + `--self-test` |
| `scripts/build-electron-installer.ps1` | Сборка `Orbit_Addon_Electron_Setup.exe` + `--self-test` |

---

### 🔨 Сборка из исходников

**Требования:** Windows 10/11 (x64), [Rust (MSVC toolchain)](https://rustup.rs/), .NET Framework 4.x (`csc.exe`, встроен в Windows).

```powershell
# 1. Собрать сайдкар orbit-addon.exe и проверить его
cargo build --release
.\target\release\orbit-addon.exe --self-test

# 2. Собрать установщик для Antigravity Rust (со встроенными обоями)
powershell -ExecutionPolicy Bypass -File .\scripts\build-installer.ps1 `
  -SkipCargoBuild `
  -ThemesDir "$env:USERPROFILE\.gemini\antigravity\custom-themes" `
  -IconPath "C:\antigravity-rust\assets\icon.ico"

# 3. Собрать установщик для официального Electron Antigravity
powershell -ExecutionPolicy Bypass -File .\scripts\build-electron-installer.ps1 `
  -ThemesDir "$env:USERPROFILE\.gemini\antigravity\custom-themes" `
  -IconPath "C:\antigravity-rust\assets\icon.ico"
```

---

## 🇬🇧 English

**Orbit Addon** ships in **two editions**, both powered by the exact same pure-Rust sidecar (`orbit-addon.exe`, ~15 MB RAM, zero hardcoded API keys/tokens, zero proprietary Google binaries):

| Release Installer | Target Client | How It Works |
| :--- | :--- | :--- |
| [**`Orbit_Addon_Rust_Setup.exe`**](https://github.com/Cheburektt/orbit-addon/releases/latest) | [**Antigravity Rust**](https://github.com/Cheburektt/antigravity-rust) (`v2.40.0`) | Installs cleanly into `~/.gemini/antigravity/rust-addons/orbit` with 1-click uninstall. |
| [**`Orbit_Addon_Electron_Setup.exe`**](https://github.com/Cheburektt/orbit-addon/releases/latest) | **Official Electron Antigravity (`2.39.0+`)** | Pure C# live `app.asar` patcher (backs up `app.asar.bak`, wires the Rust sidecar & `agy-theme://`, byte-exact 1-click uninstall). |

### Key Highlights
- **38 built-in themes/wallpapers** + custom JPG/PNG/GIF/MP4 backgrounds, custom fonts, instant `RU | EN` UI toggle, and glitch-free glass menus.
- **Smart UI**: instant custom model renames & reasoning bar, split model families (**Gemini** vs **Claude & GPT**) with quota headers, interactive **Codex** & Claude companion pets, accurate agent-finished toasts.
- **Dynamic Island + System-Wide Always-on-Top Mini-Player**: draggable & resizable top island with right-click positioning, auto-hide inside Orbit Music, and pull-down into a standalone OS-level floating desktop Mini-Player window with dominant track color fill, hover blur, swipe transitions, and full playback controls.
- **Orbit Music + Spotify**: Yandex Music (user OAuth token for full-length audio), SoundCloud (progressive + HLS), Spotify playlist import (up to 500 tracks), live HTTP `Range 206` CDN streaming + 200 MB background LRU cache, taste-based personal mixes, and automatic uncensored fallback for removed/censored tracks.
- **Multi-Account Switcher**: native Windows Credential Manager + DPAPI encryption with clean app restart.

---

## 📄 License

Distributed under the [MIT License](LICENSE).  
*Not affiliated with or endorsed by Google.*
