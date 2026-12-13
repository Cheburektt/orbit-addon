"use strict";
(() => {
if (window.__qusaMusicAppLoaded) return;
window.__qusaMusicAppLoaded = true;

const EQ_FREQS = [60, 230, 910, 3600, 8000, 14000];
const EQ_LABELS = ['60 Гц', '230 Гц', '910 Гц', '3.6 кГц', '8 кГц', '14 кГц'];

const HOME_VIBES = [
  { id: 'MY_MIX', label: 'Мой микс' },
  { id: 'DRIVE', label: 'Драйв' },
  { id: 'CHILL', label: 'Спокойствие' },
  { id: 'FRESH', label: 'Новинки' },
  { id: 'HITS', label: 'Хиты' },
];

const SOURCE_LABELS = {
  yandex: 'Яндекс Музыка',
  spotify: 'Spotify',
  soundcloud: 'SoundCloud',
  youtube: 'YouTube',
  deezer: 'Deezer',
  downloaded: 'Скачано офлайн',
  local: 'Локальный файл',
};

// Exact player transport textures copied from Antigravity fullscreen player (#qusa-music-fullscreen)!
const FS_PREV_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="5.5" width="2.6" height="13" rx="1.3"/><path d="M19.2 6.4c.6-.35 1.3.08 1.3.78v9.64c0 .7-.7 1.13-1.3.78l-8.4-4.82a.9.9 0 0 1 0-1.56l8.4-4.82z"/></svg>`;
const FS_NEXT_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="17.4" y="5.5" width="2.6" height="13" rx="1.3"/><path d="M4.8 6.4c-.6-.35-1.3.08-1.3.78v9.64c0 .7.7 1.13 1.3.78l8.4-4.82a.9.9 0 0 0 0-1.56L4.8 6.4z"/></svg>`;
const FS_PLAY_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.6 5.2c-.82-.48-1.85.11-1.85 1.06v11.48c0 .95 1.03 1.54 1.85 1.06l9.95-5.74a1.22 1.22 0 0 0 0-2.12L7.6 5.2z"/></svg>`;
const FS_PAUSE_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.8" width="4.4" height="14.4" rx="2.2"/><rect x="13.6" y="4.8" width="4.4" height="14.4" rx="2.2"/></svg>`;

const IC = {
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z"/></svg>',
  playNav: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.6 5.2c-.82-.48-1.85.11-1.85 1.06v11.48c0 .95 1.03 1.54 1.85 1.06l9.95-5.74a1.22 1.22 0 0 0 0-2.12L7.6 5.2z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.1-4.1"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6 14.9 8.5l6.5.95-4.7 4.58 1.11 6.47L12 17.45 6.19 20.5 7.3 14.03 2.6 9.45l6.5-.95L12 2.6Z"/></svg>',
  lines3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
  exit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  play: FS_PLAY_SVG,
  pause: FS_PAUSE_SVG,
  prev: FS_PREV_SVG,
  next: FS_NEXT_SVG,
  shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><path d="M4 20 21 3"/><polyline points="21 16 21 21 16 21"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M3 11V9a3.5 3.5 0 0 1 3.5-3.5H21"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v2a3.5 3.5 0 0 1-3.5 3.5H3"/></svg>',
  repeatOne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M3 11V9a3.5 3.5 0 0 1 3.5-3.5H21"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v2a3.5 3.5 0 0 1-3.5 3.5H3"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="9.5" font-weight="800" font-family="system-ui,sans-serif">1</text></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 4.8a5.4 5.4 0 0 0-7.6 0L12 5.6l-.8-.8a5.4 5.4 0 0 0-7.6 7.6l.8.8L12 20.8l7.6-7.6.8-.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>',
  heartFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 4.8a5.4 5.4 0 0 0-7.6 0L12 5.6l-.8-.8a5.4 5.4 0 0 0-7.6 7.6l.8.8L12 20.8l7.6-7.6.8-.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  dotsV: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5.5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/></svg>',
  eq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 4v16M12 4v16M18 4v16"/><circle cx="6" cy="14" r="2" fill="currentColor"/><circle cx="12" cy="9" r="2" fill="currentColor"/><circle cx="18" cy="15" r="2" fill="currentColor"/></svg>',
  vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
  lyrics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14M12 6v13M9 19h6"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9.6l2 2.5h6.9A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-10Z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/></svg>',
  queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h10"/><path d="m17 13 4 2.5-4 2.5v-5Z" fill="currentColor" stroke="none"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  ban: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>',
  chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  spinner: '<svg class="qma-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="12" r="9" opacity="0.25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg>',
};

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmtSec(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m < 10 ? '0' : ''}${m}:${r < 10 ? '0' : ''}${r}`;
}

function getTimeMixTitle() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'Утренний микс';
  if (h >= 12 && h < 18) return 'Дневной микс';
  if (h >= 18 && h < 23) return 'Вечерний микс';
  return 'Ночной микс';
}

function explicitBadgeHtml(tr) {
  return tr && tr.explicit ? '<span class="qma-e-badge" title="Explicit">E</span>' : '';
}

function injectMusicStyles() {
  if (document.getElementById('qusa-music-app-styles')) return;
  const st = document.createElement('style');
  st.id = 'qusa-music-app-styles';
  st.textContent = `
    #qusa-sidebar-music-btn {
      width: calc(100% - 16px) !important;
      margin: 4px 8px !important;
      padding: 8px 12px !important;
      border-radius: 12px !important;
      border: 1px solid var(--qusa-glass-border, rgba(255,255,255,0.14)) !important;
      background: var(--qusa-glass-bg, rgba(16, 20, 30, 0.52)) !important;
      backdrop-filter: blur(var(--qusa-glass-blur, 14px)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur, 14px)) saturate(160%) !important;
      color: var(--qusa-text, #f4f4f5) !important;
      font-size: 13px !important;
      font-weight: 600 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 8px !important;
      cursor: pointer !important;
      transition: transform .16s ease, background .16s ease, border-color .16s ease !important;
      box-sizing: border-box !important;
    }
    #qusa-sidebar-music-btn:hover {
      border-color: var(--qusa-accent, rgba(255,255,255,0.3)) !important;
      background: var(--qusa-accent-soft, rgba(255,255,255,0.12)) !important;
      transform: translateY(-1px);
    }
    #qusa-sidebar-music-btn .qma-sb-left { display:flex; align-items:center; gap:9px; min-width:0; }
    #qusa-sidebar-music-btn .qma-sb-ico { width:17px; height:17px; display:inline-flex; align-items:center; justify-content:center; color: var(--qusa-icon-color, var(--qusa-accent, #f4f4f5)); }
    #qusa-sidebar-music-btn .qma-sb-ico svg { width:16px; height:16px; }
    #qusa-sidebar-music-btn .qma-sb-bars { display:none; align-items:flex-end; gap:2px; height:11px; }
    #qusa-sidebar-music-btn.playing .qma-sb-bars { display:inline-flex; }
    #qusa-sidebar-music-btn .qma-sb-bars i { width:2px; border-radius:2px; background:var(--qusa-accent, #fff); animation:qmaEq .68s ease-in-out infinite alternate; }
    #qusa-sidebar-music-btn .qma-sb-bars i:nth-child(2) { animation-delay:.18s; }
    #qusa-sidebar-music-btn .qma-sb-bars i:nth-child(3) { animation-delay:.34s; }
    @keyframes qmaEq { from { height:3px; } to { height:11px; } }

    /* Fullscreen Liquid Glass Music App */
    #qusa-music-app {
      position: fixed;
      inset: 0;
      z-index: 2147483560;
      display: flex;
      background: rgba(8, 10, 16, 0.56);
      backdrop-filter: blur(calc(var(--qusa-glass-blur, 16px) + 8px)) saturate(170%);
      -webkit-backdrop-filter: blur(calc(var(--qusa-glass-blur, 16px) + 8px)) saturate(170%);
      color: #f8fafc;
      font-family: var(--qusa-custom-font, 'Google Sans', 'Segoe UI', system-ui, sans-serif);
      opacity: 0;
      pointer-events: none;
      transform: scale(1.015);
      transition: opacity .22s ease, transform .25s cubic-bezier(0.22,1,0.36,1);
      overflow: hidden;
      user-select: none;
    }
    #qusa-music-app.open { opacity: 1; pointer-events: auto; transform: scale(1); }

    /* 1:1 Antigravity native transparent Windows 11 window controls — anchored inside #qusa-music-app so they NEVER rise up into the top Dynamic Island strip! */
    #qusa-music-app .qma-win-controls {
      position: absolute; top: 0; right: 0; height: 30px; z-index: 40;
      display: flex; align-items: stretch;
      background: transparent !important;
      -webkit-app-region: no-drag;
      user-select: none;
    }
    body[data-qusa-native-fs="1"] #qusa-music-app .qma-win-controls,
    body[data-qusa-music-fs="1"] #qusa-music-app .qma-win-controls {
      opacity: 0 !important;
      pointer-events: none !important;
      display: none !important;
    }
    #qusa-music-app .qma-wc-btn {
      width: 46px; height: 30px; border: none; outline: none; border-radius: 0;
      background: transparent; color: rgba(241, 245, 249, 0.88); cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      padding: 0; margin: 0;
      transition: background 0.12s ease, color 0.12s ease;
      -webkit-app-region: no-drag;
    }
    #qusa-music-app .qma-wc-btn:hover { background: rgba(255, 255, 255, 0.12); color: #ffffff; }
    #qusa-music-app .qma-wc-btn.close:hover { background: #e81123; color: #ffffff; }

    /* Left Glass Icon Rail (matches all 3 screenshots) */
    #qusa-music-app .qma-rail {
      width: 68px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center;
      justify-content: space-between; padding: 20px 0 18px;
      background: rgba(10, 12, 20, 0.42);
      border-right: 1px solid rgba(255,255,255,0.09);
      backdrop-filter: blur(22px);
      z-index: 5;
    }
    #qusa-music-app .qma-rail-grp { display: flex; flex-direction: column; align-items: center; gap: 12px; }
    #qusa-music-app .qma-rail-btn {
      position: relative; width: 44px; height: 44px; border-radius: 14px;
      border: 1.5px solid transparent; background: transparent;
      color: rgba(226, 232, 240, 0.62); cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      transition: all .18s ease;
    }
    #qusa-music-app .qma-rail-btn svg { width: 20px; height: 20px; }
    #qusa-music-app .qma-rail-btn:hover { color: #ffffff; background: rgba(255,255,255,0.08); }
    #qusa-music-app .qma-rail-btn.active {
      color: var(--qusa-accent, #f59e0b);
      background: var(--qusa-accent-soft, rgba(245, 158, 11, 0.16));
      border-color: var(--qusa-accent, #f59e0b);
      box-shadow: 0 0 18px var(--qusa-accent-soft, rgba(245, 158, 11, 0.28));
    }
    #qusa-music-app .qma-rail-btn.active::before {
      content: ''; position: absolute; left: -11px; top: 8px; bottom: 8px; width: 3.5px;
      border-radius: 0 4px 4px 0; background: var(--qusa-accent, #f59e0b);
    }

    #qusa-music-app .qma-rail-btn.hidden-tab {
      display: none !important;
    }

    /* Main Glass Viewport */
    #qusa-music-app .qma-main {
      flex: 1; min-width: 0; overflow-y: auto; padding: 24px 32px 92px;
      scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.16) transparent;
      box-sizing: border-box;
    }
    #qusa-music-app .qma-main.player-lock {
      overflow: hidden !important;
      padding: 20px 32px 18px !important;
      height: 100vh !important;
    }

    /* Custom Liquid Glass Sliders & Checkboxes everywhere in Music App */
    #qusa-music-app input[type="range"],
    #qusa-music-eq-pop input[type="range"] {
      -webkit-appearance: none !important;
      appearance: none !important;
      background: transparent !important;
      cursor: pointer;
    }
    #qusa-music-app input[type="range"]:not(.qma-eq-vsl)::-webkit-slider-runnable-track,
    #qusa-music-eq-pop input[type="range"]:not(.qma-eq-vsl)::-webkit-slider-runnable-track {
      height: 5px; border-radius: 999px;
      background: linear-gradient(90deg, var(--qusa-accent, #f59e0b) var(--qma-pct, 50%), rgba(255,255,255,0.18) var(--qma-pct, 50%));
    }
    #qusa-music-app input[type="range"]:not(.qma-eq-vsl)::-webkit-slider-thumb,
    #qusa-music-eq-pop input[type="range"]:not(.qma-eq-vsl)::-webkit-slider-thumb {
      -webkit-appearance: none !important;
      width: 14px; height: 14px; border-radius: 50%; margin-top: -4.5px;
      background: #ffffff; border: 2px solid var(--qusa-accent, #f59e0b);
      box-shadow: 0 2px 10px rgba(0,0,0,0.45), 0 0 10px var(--qusa-accent-soft, rgba(245,158,11,0.45));
      transition: transform .14s ease;
    }
    #qusa-music-app input[type="range"]:not(.qma-eq-vsl):hover::-webkit-slider-thumb,
    #qusa-music-eq-pop input[type="range"]:not(.qma-eq-vsl):hover::-webkit-slider-thumb {
      transform: scale(1.16);
    }
    #qusa-music-app input[type="checkbox"],
    #qusa-music-modal input[type="checkbox"],
    #qusa-music-eq-pop input[type="checkbox"] {
      -webkit-appearance: none !important;
      appearance: none !important;
      width: 18px; height: 18px; border-radius: 6px; flex-shrink: 0;
      border: 1.5px solid rgba(255,255,255,0.28);
      background: rgba(255,255,255,0.06);
      display: inline-grid; place-content: center; cursor: pointer;
      transition: background .16s ease, border-color .16s ease, transform .14s ease, box-shadow .16s ease;
      margin: 0;
    }
    #qusa-music-app input[type="checkbox"]:hover,
    #qusa-music-modal input[type="checkbox"]:hover,
    #qusa-music-eq-pop input[type="checkbox"]:hover {
      border-color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app input[type="checkbox"]:checked,
    #qusa-music-modal input[type="checkbox"]:checked,
    #qusa-music-eq-pop input[type="checkbox"]:checked {
      background: var(--qusa-accent, #f59e0b);
      border-color: var(--qusa-accent, #f59e0b);
      box-shadow: 0 0 12px var(--qusa-accent-soft, rgba(245,158,11,0.45));
    }
    #qusa-music-app input[type="checkbox"]::after,
    #qusa-music-modal input[type="checkbox"]::after,
    #qusa-music-eq-pop input[type="checkbox"]::after {
      content: '';
      width: 9px; height: 5px;
      border-left: 2.2px solid #090b10; border-bottom: 2.2px solid #090b10;
      transform: rotate(-45deg) scale(0);
      margin-top: -2px;
      transition: transform .16s cubic-bezier(0.22,1.3,0.36,1);
    }
    #qusa-music-app input[type="checkbox"]:checked::after,
    #qusa-music-modal input[type="checkbox"]:checked::after,
    #qusa-music-eq-pop input[type="checkbox"]:checked::after {
      transform: rotate(-45deg) scale(1);
    }

    /* Explicit [E] badge placed LEFT of artist */
    #qusa-music-app .qma-e-badge {
      display: inline-flex; align-items: center; justify-content: center;
      min-width: 15px; height: 15px; padding: 0 3px; border-radius: 4px;
      background: rgba(255,255,255,0.22); color: #ffffff;
      font-size: 9.5px; font-weight: 800; line-height: 1; flex-shrink: 0;
      margin-right: 5px; vertical-align: middle;
    }

    /* Hide ALL horizontal scrollbars everywhere in Music App + Fading Edges + Smooth Button/View Animations */
    #qusa-music-app ::-webkit-scrollbar:horizontal { display: none !important; height: 0 !important; }
    #qusa-music-app .qma-hstrip.qma-fade-r {
      mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 46px), transparent 100%);
      -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 46px), transparent 100%);
    }
    #qusa-music-app .qma-hstrip.qma-fade-l {
      mask-image: linear-gradient(90deg, transparent 0%, #000 46px, #000 100%);
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 46px, #000 100%);
    }
    #qusa-music-app .qma-hstrip.qma-fade-lr {
      mask-image: linear-gradient(90deg, transparent 0%, #000 46px, #000 calc(100% - 46px), transparent 100%);
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 46px, #000 calc(100% - 46px), transparent 100%);
    }
    #qusa-music-app .qma-vfade-b {
      mask-image: linear-gradient(180deg, #000 0%, #000 calc(100% - 42px), transparent 100%);
      -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 calc(100% - 42px), transparent 100%);
    }
    #qusa-music-app .qma-vfade-t {
      mask-image: linear-gradient(180deg, transparent 0%, #000 38px, #000 100%);
      -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 38px, #000 100%);
    }
    #qusa-music-app .qma-vfade-tb {
      mask-image: linear-gradient(180deg, transparent 0%, #000 38px, #000 calc(100% - 42px), transparent 100%);
      -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 38px, #000 calc(100% - 42px), transparent 100%);
    }
    @keyframes qmaViewEnter {
      from { opacity: 0; transform: translateY(8px) scale(0.992); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes qmaIconMorph {
      0% { opacity: 0.25; transform: scale(0.55) rotate(-22deg); }
      65% { opacity: 1; transform: scale(1.14) rotate(3deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }
    @keyframes qmaHeartPop {
      0% { transform: scale(0.65); }
      45% { transform: scale(1.3); }
      100% { transform: scale(1); }
    }
    @keyframes qmaNudgeL {
      0% { transform: translateX(0); }
      40% { transform: translateX(-4px) scale(0.94); }
      100% { transform: translateX(0); }
    }
    @keyframes qmaNudgeR {
      0% { transform: translateX(0); }
      40% { transform: translateX(4px) scale(0.94); }
      100% { transform: translateX(0); }
    }
    #qusa-music-app .qma-view-anim { animation: qmaViewEnter .26s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .qma-ico-morph { display: inline-flex; align-items: center; justify-content: center; animation: qmaIconMorph .26s cubic-bezier(0.22, 1.24, 0.36, 1) both; }
    .qma-heart-pop { display: inline-flex; align-items: center; justify-content: center; animation: qmaHeartPop .32s cubic-bezier(0.22, 1.35, 0.36, 1) both; }
    .qma-nudge-l { animation: qmaNudgeL .24s ease; }
    .qma-nudge-r { animation: qmaNudgeR .24s ease; }
    #qusa-music-app button:active { transform: scale(0.93); }

    /* Top Vibe Pills (Screenshot 1) */
    #qusa-music-app .qma-pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    #qusa-music-app .qma-pill {
      height: 34px; padding: 0 16px; border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.12);
      background: rgba(16, 20, 32, 0.48);
      backdrop-filter: blur(14px);
      color: #e2e8f0; font-size: 13px; font-weight: 700; cursor: pointer;
      transition: all .16s ease;
    }
    #qusa-music-app .qma-pill:hover { background: rgba(255,255,255,0.12); color: #fff; }
    #qusa-music-app .qma-pill.active {
      background: var(--qusa-accent, #f59e0b);
      border-color: var(--qusa-accent, #f59e0b);
      color: #090b10;
      box-shadow: 0 4px 18px var(--qusa-accent-soft, rgba(245,158,11,0.35));
    }

    /* Hero Mix Glass Card (Screenshot 1: "Дневной / Ночной микс" + [≡] + [▶ Играть]) */
    #qusa-music-app .qma-mix-hero {
      position: relative; min-height: 128px; border-radius: 20px; padding: 24px 26px; margin-bottom: 26px;
      background: linear-gradient(135deg, rgba(20, 24, 38, 0.56), rgba(10, 14, 24, 0.42));
      border: 1.5px solid var(--qusa-accent, rgba(255,255,255,0.22));
      backdrop-filter: blur(22px) saturate(165%);
      box-shadow: 0 16px 40px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.12);
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
    }
    #qusa-music-app .qma-mix-hero::before {
      content: ''; position: absolute; left: 0; top: 20px; bottom: 20px; width: 4px;
      border-radius: 0 4px 4px 0; background: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app .qma-mix-hero h1 {
      margin: 0 0 6px; font-size: clamp(24px, 3vw, 34px); font-weight: 900; letter-spacing: -0.5px; color: #fff;
    }
    #qusa-music-app .qma-mix-hero p { margin: 0; font-size: 13px; color: rgba(226,232,240,0.72); font-weight: 500; }
    #qusa-music-app .qma-mix-btns { display: flex; align-items: center; gap: 10px; }
    #qusa-music-app .qma-mix-list-btn {
      width: 44px; height: 44px; border-radius: 13px;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(14, 18, 28, 0.65); backdrop-filter: blur(14px);
      color: #ffffff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      transition: all .16s ease;
    }
    #qusa-music-app .qma-mix-list-btn:hover { background: rgba(255,255,255,0.16); transform: translateY(-1px); }
    #qusa-music-app .qma-mix-list-btn svg { width: 20px; height: 20px; }
    #qusa-music-app .qma-mix-play-btn {
      height: 44px; padding: 0 24px; border-radius: 13px; border: none;
      background: var(--qusa-accent, #f59e0b); color: #090b10;
      font-size: 14px; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 8px;
      box-shadow: 0 6px 22px var(--qusa-accent-soft, rgba(245,158,11,0.38));
      transition: transform .15s ease, filter .15s ease;
    }
    #qusa-music-app .qma-mix-play-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }
    #qusa-music-app .qma-mix-play-btn svg { width: 16px; height: 16px; }

    /* Home Horizontal Sections */
    #qusa-music-app .qma-sec-title {
      margin: 22px 0 12px; font-size: 18px; font-weight: 800; letter-spacing: -0.2px; color: #fff;
      display: flex; align-items: center; justify-content: space-between;
    }
    #qusa-music-app .qma-hstrip-wrap {
      position: relative;
    }
    #qusa-music-app .qma-hstrip {
      display: flex; gap: 14px; overflow-x: auto; padding: 4px 2px 6px;
      scrollbar-width: none; -ms-overflow-style: none;
      scroll-behavior: smooth;
    }
    #qusa-music-app .qma-hstrip::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
    #qusa-music-app .qma-harr {
      position: absolute; top: 50%; transform: translateY(-50%); z-index: 8;
      width: 38px; height: 38px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.20);
      background: rgba(12, 16, 26, 0.72);
      backdrop-filter: blur(18px) saturate(160%);
      -webkit-backdrop-filter: blur(18px) saturate(160%);
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      color: #ffffff; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none;
      transition: opacity .18s ease, transform .16s ease, background .15s ease, border-color .15s ease;
    }
    #qusa-music-app .qma-harr.left { left: 6px; }
    #qusa-music-app .qma-harr.right { right: 6px; }
    #qusa-music-app .qma-harr svg { width: 18px; height: 18px; }
    #qusa-music-app .qma-hstrip-wrap:hover .qma-harr.can-scroll { opacity: 1; pointer-events: auto; }
    #qusa-music-app .qma-harr:hover { background: rgba(255,255,255,0.20); border-color: var(--qusa-accent, #f59e0b); transform: translateY(-50%) scale(1.07); }
    #qusa-music-app .qma-card {
      width: 152px; flex-shrink: 0; border-radius: 16px; padding: 10px;
      background: rgba(16, 20, 32, 0.44); border: 1px solid rgba(255,255,255,0.10);
      backdrop-filter: blur(16px); cursor: pointer;
      transition: transform .17s ease, background .17s ease, border-color .17s ease;
    }
    #qusa-music-app .qma-card:hover { transform: translateY(-3px); background: rgba(255,255,255,0.10); border-color: rgba(255,255,255,0.22); }
    #qusa-music-app .qma-card img {
      width: 100%; aspect-ratio: 1/1; border-radius: 12px; object-fit: cover; background: rgba(255,255,255,0.06); display: block; margin-bottom: 8px;
    }
    #qusa-music-app .qma-card img.round { border-radius: 50%; }
    #qusa-music-app .qma-ct { font-size: 13px; font-weight: 700; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #qusa-music-app .qma-cs { font-size: 11.5px; color: rgba(203,213,225,0.72); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }

    /* Top 100 Smooth Animated Collapse/Expand */
    #qusa-music-app .qma-top100-extra {
      overflow: hidden;
      max-height: 0;
      opacity: 0;
      transition: max-height 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.34s ease;
    }
    #qusa-music-app .qma-top100-extra.expanded {
      max-height: 6200px;
      opacity: 1;
    }
    #qusa-music-app .qma-show-all-btn {
      width: 100%; margin-top: 10px; height: 42px; border-radius: 13px;
      border: 1px solid rgba(255,255,255,0.12);
      background: rgba(16, 20, 32, 0.50); backdrop-filter: blur(14px);
      color: #f8fafc; font-size: 13px; font-weight: 700; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 7px;
      transition: background .16s ease, border-color .16s ease;
    }
    #qusa-music-app .qma-show-all-btn:hover { background: rgba(255,255,255,0.11); border-color: var(--qusa-accent, #f59e0b); }
    #qusa-music-app .qma-show-all-btn svg { width: 16px; height: 16px; transition: transform .28s ease; }
    #qusa-music-app .qma-show-all-btn.open svg { transform: rotate(180deg); }

    /* Track Rows (Glass) */
    #qusa-music-app .qma-list { display: flex; flex-direction: column; gap: 5px; }
    #qusa-music-app .qma-row {
      display: grid; grid-template-columns: 28px 44px 1fr auto auto auto auto;
      align-items: center; gap: 12px; padding: 7px 12px; border-radius: 13px;
      background: rgba(14, 18, 28, 0.36); border: 1px solid rgba(255,255,255,0.06);
      backdrop-filter: blur(14px); cursor: pointer; transition: all .14s ease;
    }
    #qusa-music-app .qma-row:hover { background: rgba(255,255,255,0.09); border-color: rgba(255,255,255,0.14); }
    #qusa-music-app .qma-row.playing {
      background: var(--qusa-accent-soft, rgba(245,158,11,0.16));
      border-color: var(--qusa-accent, #f59e0b);
    }
    @keyframes qmaRowLand {
      0% { box-shadow: 0 0 0 0 var(--qusa-accent, #f59e0b); background: var(--qusa-accent-soft, rgba(245,158,11,0.28)); border-color: var(--qusa-accent, #f59e0b); }
      45% { box-shadow: 0 0 20px var(--qusa-accent-soft, rgba(245,158,11,0.42)); background: var(--qusa-accent-soft, rgba(245,158,11,0.20)); border-color: var(--qusa-accent, #f59e0b); }
      100% { box-shadow: 0 0 0 0 transparent; }
    }
    #qusa-music-app .qma-row.qma-row-landed {
      animation: qmaRowLand 0.72s cubic-bezier(0.22, 1.08, 0.36, 1) both;
      will-change: transform, opacity;
    }
    .qma-queue-fly {
      position: fixed; z-index: 2147483640; width: 38px; height: 38px; border-radius: 11px; overflow: hidden;
      pointer-events: none; border: 1.5px solid var(--qusa-accent, #f59e0b);
      background: rgba(16, 20, 32, 0.9); box-shadow: 0 10px 26px rgba(0,0,0,0.55), 0 0 16px var(--qusa-accent-soft, rgba(245,158,11,0.45));
      display: flex; align-items: center; justify-content: center; color: var(--qusa-accent, #f59e0b);
      will-change: transform, opacity;
    }
    .qma-queue-fly img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .qma-queue-fly svg { width: 18px; height: 18px; }
    @keyframes qmaDestPulse {
      0% { transform: scale(1); }
      42% { transform: scale(1.13); box-shadow: 0 0 22px var(--qusa-accent-soft, rgba(245,158,11,0.55)); }
      100% { transform: scale(1); }
    }
    .qma-dest-pulse { animation: qmaDestPulse 0.42s cubic-bezier(0.22, 1.25, 0.36, 1) both; }
    #qusa-music-app .qma-cov-44 {
      width: 44px; height: 44px; border-radius: 10px; overflow: hidden; background: rgba(255,255,255,0.08);
      display: flex; align-items: center; justify-content: center; color: #94a3b8; flex-shrink: 0;
    }
    #qusa-music-app .qma-cov-44 img { width: 100%; height: 100%; object-fit: cover; }
    #qusa-music-app .qma-cov-44 svg { width: 18px; height: 18px; }
    #qusa-music-app .qma-r-info { min-width: 0; }
    #qusa-music-app .qma-r-title { font-size: 13.5px; font-weight: 700; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #qusa-music-app .qma-r-artist-row { display: flex; align-items: center; min-width: 0; margin-top: 2px; }
    #qusa-music-app .qma-r-artist { font-size: 12px; color: rgba(203,213,225,0.75); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #qusa-music-app .qma-r-artist:hover { color: #fff; text-decoration: underline; }
    #qusa-music-app .qma-r-dur { font-size: 12px; color: rgba(203,213,225,0.72); font-variant-numeric: tabular-nums; }
    #qusa-music-app .qma-ib {
      width: 30px; height: 30px; border-radius: 9px; border: none; background: transparent;
      color: rgba(226,232,240,0.68); cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      transition: color .14s ease, background .14s ease;
    }
    #qusa-music-app .qma-ib:hover { background: rgba(255,255,255,0.11); color: #fff; }
    #qusa-music-app .qma-ib.liked { color: var(--qusa-accent, #f59e0b); }
    #qusa-music-app .qma-ib.on { color: #ffffff; }
    #qusa-music-app .qma-ib svg { width: 16px; height: 16px; }

    /* Floating Mini-Player Capsule Bottom-Right + Marquee */
    #qusa-music-capsule {
      position: absolute; right: 22px; bottom: 20px; z-index: 25;
      height: 54px; max-width: 300px; padding: 6px 14px 6px 7px; border-radius: 999px;
      background: rgba(12, 16, 26, 0.72);
      border: 1.5px solid var(--qusa-accent, #f59e0b);
      backdrop-filter: blur(22px) saturate(165%);
      box-shadow: 0 14px 36px rgba(0,0,0,0.52), 0 0 22px var(--qusa-accent-soft, rgba(245,158,11,0.22));
      display: none; align-items: center; gap: 11px; cursor: pointer;
      transition: transform .16s ease, box-shadow .16s ease;
    }
    #qusa-music-capsule.visible { display: flex; }
    #qusa-music-capsule:hover { transform: translateY(-2px) scale(1.015); }
    #qusa-music-capsule .qma-cap-art {
      width: 40px; height: 40px; border-radius: 50%; object-fit: cover; flex-shrink: 0;
      background: rgba(255,255,255,0.08);
      transition: transform .085s ease-out;
      will-change: transform;
    }
    #qusa-music-capsule .qma-cap-title {
      font-size: 13.5px; font-weight: 800; color: #fff; width: 150px; max-width: 150px;
      overflow: hidden; white-space: nowrap; position: relative;
    }
    #qusa-music-capsule canvas { width: 34px; height: 22px; flex-shrink: 0; }

    /* Shared Smooth Marquee (Player Title & Capsule Title) */
    .qma-mq-wrap { overflow: hidden; white-space: nowrap; position: relative; }
    .qma-mq-wrap.scrolling {
      mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
    }
    .qma-mq-track { display: inline-flex; align-items: center; white-space: nowrap; will-change: transform; }
    .qma-mq-wrap.scrolling .qma-mq-track { animation: qmaMarquee var(--qma-mq-dur, 10s) linear infinite; }
    .qma-mq-wrap.scrolling:hover .qma-mq-track { animation-play-state: paused; }
    .qma-mq-dup { padding-left: 36px; }
    @keyframes qmaMarquee {
      0%, 12% { transform: translate3d(0, 0, 0); }
      100% { transform: translate3d(-50%, 0, 0); }
    }

    /* Player Screen: Viewport-Locked, Big Cover + Full-Height Queue */
    #qusa-music-app .qma-player-grid {
      display: grid; grid-template-columns: minmax(380px, 440px) minmax(0, 1fr); gap: 36px;
      height: 100%; min-height: 0; align-items: stretch; padding-top: 4px;
      box-sizing: border-box;
    }
    @media (max-width: 920px) {
      #qusa-music-app .qma-player-grid { grid-template-columns: 1fr; height: auto; }
    }
    #qusa-music-app .qma-p-left {
      display: flex; flex-direction: column; justify-content: center; align-items: stretch;
      min-width: 0; height: 100%; padding-bottom: 10px; box-sizing: border-box;
    }
    #qusa-music-app .qma-cover-wrap {
      position: relative; width: min(390px, 44vh, 100%); aspect-ratio: 1 / 1; margin: 0 auto 22px; border-radius: 24px;
      overflow: hidden; border: 1.5px solid rgba(255,255,255,0.18);
      background: rgba(14, 18, 28, 0.55); box-shadow: 0 26px 60px rgba(0,0,0,0.54);
      cursor: pointer; flex-shrink: 0;
      transition: transform .085s ease-out, box-shadow .14s ease-out;
      will-change: transform;
    }
    #qusa-music-app .qma-cover-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .28s ease; }
    #qusa-music-app .qma-cover-fs-ov {
      position: absolute; inset: 0; z-index: 2;
      display: flex; align-items: center; justify-content: center;
      background: rgba(6, 9, 16, 0.52); backdrop-filter: blur(2px);
      color: #ffffff; opacity: 0; pointer-events: none;
      transition: opacity .2s ease;
    }
    #qusa-music-app .qma-cover-fs-ov .qma-fs-pill {
      width: 56px; height: 56px; border-radius: 50%;
      background: rgba(255,255,255,0.16); border: 1.5px solid rgba(255,255,255,0.34);
      backdrop-filter: blur(12px);
      display: inline-flex; align-items: center; justify-content: center;
      transform: scale(0.88); transition: transform .22s cubic-bezier(0.22,1,0.36,1);
    }
    #qusa-music-app .qma-cover-fs-ov svg { width: 26px; height: 26px; }
    #qusa-music-app .qma-cover-wrap:hover:not(:has(.qma-cover-act:hover)) .qma-cover-fs-ov { opacity: 1; }
    #qusa-music-app .qma-cover-wrap:hover:not(:has(.qma-cover-act:hover)) .qma-cover-fs-ov .qma-fs-pill { transform: scale(1); }
    #qusa-music-app .qma-cover-wrap:hover:not(:has(.qma-cover-act:hover)) img { transform: scale(1.03); }
    #qusa-music-app .qma-cover-viz {
      position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 96px; pointer-events: none; z-index: 3;
    }
    #qusa-music-app .qma-cover-act {
      position: absolute; bottom: 14px; z-index: 5; width: 40px; height: 40px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.22); background: rgba(12, 16, 26, 0.68);
      backdrop-filter: blur(12px); color: #fff; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; transition: transform .14s ease, background .14s ease;
    }
    #qusa-music-app .qma-cover-act:hover { transform: scale(1.09); background: rgba(20, 26, 40, 0.90); }
    #qusa-music-app .qma-cover-act svg { width: 18px; height: 18px; }
    #qusa-music-app .qma-cover-act.left { left: 14px; }
    #qusa-music-app .qma-cover-act.right { right: 14px; }
    #qusa-music-app .qma-cover-act.liked { color: var(--qusa-accent, #f59e0b); }

    #qusa-music-app .qma-p-title {
      font-size: 24px; font-weight: 900; color: #fff; margin: 0 0 7px; letter-spacing: -0.3px;
      cursor: pointer; width: 100%; transition: color .14s ease;
    }
    #qusa-music-app .qma-p-title:hover { color: var(--qusa-accent, #f59e0b); }
    #qusa-music-app .qma-p-artist-row {
      display: inline-flex; align-items: center; gap: 7px; margin-bottom: 18px; cursor: pointer;
      width: fit-content; max-width: 100%; padding: 4px 10px 4px 6px; border-radius: 10px;
      border: 1px solid transparent; transition: background .15s ease, border-color .15s ease;
    }
    #qusa-music-app .qma-p-artist-row:hover {
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,0.18);
    }
    @keyframes qmaPlMorph {
      0% { transform: scale(0.45) rotate(-35deg); opacity: 0; }
      70% { transform: scale(1.18) rotate(4deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    .qma-pl-morph { display: inline-flex; animation: qmaPlMorph .3s cubic-bezier(0.22,1.25,0.36,1) both; }
    #qusa-music-app .qma-cover-act.in-pl { color: var(--qusa-accent, #f59e0b); border-color: var(--qusa-accent, #f59e0b); }
    #qusa-music-app .qma-cover-act.dislike-btn:hover { color: #f87171; border-color: rgba(248,113,113,0.5); }

    /* Floating Glass Equalizer Dropdown Popover */
    #qusa-music-eq-pop {
      position: fixed; z-index: 2147483606; width: 390px; max-width: calc(100vw - 24px);
      max-height: calc(100vh - 24px); overflow-y: auto;
      padding: 14px 16px; border-radius: 18px;
      background: rgba(12, 16, 26, 0.88); border: 1px solid rgba(255,255,255,0.18);
      backdrop-filter: blur(26px) saturate(185%); -webkit-backdrop-filter: blur(26px) saturate(185%);
      box-shadow: 0 22px 56px rgba(0,0,0,0.65); display: none; flex-direction: column; gap: 10px;
      color: #f8fafc;
    }
    #qusa-music-eq-pop.open { display: flex; animation: qmaPopIn .18s cubic-bezier(0.22,1.15,0.36,1) both; }
    #qusa-music-eq-pop .qma-eq-box {
      display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; padding: 12px 8px;
      border-radius: 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
    }
    #qusa-music-eq-pop .qma-eq-col { display: flex; flex-direction: column; align-items: center; gap: 7px; }
    #qusa-music-eq-pop .qma-eq-vwrap { position: relative; width: 24px; height: 120px; display: flex; align-items: center; justify-content: center; }
    #qusa-music-eq-pop input.qma-eq-vsl {
      width: 112px; height: 22px; transform: rotate(-90deg);
    }
    #qusa-music-eq-pop input.qma-eq-vsl::-webkit-slider-runnable-track {
      height: 5px; border-radius: 999px;
      background: linear-gradient(90deg, var(--qusa-accent, #f59e0b) var(--qma-pct, 50%), rgba(255,255,255,0.18) var(--qma-pct, 50%));
    }
    #qusa-music-eq-pop input.qma-eq-vsl::-webkit-slider-thumb {
      -webkit-appearance: none !important;
      width: 14px; height: 14px; border-radius: 50%; margin-top: -4.5px;
      background: #ffffff; border: 2px solid var(--qusa-accent, #f59e0b);
      box-shadow: 0 2px 8px rgba(0,0,0,0.45);
    }
    #qusa-music-eq-pop .qma-eq-fx-card {
      display: flex; flex-direction: column; gap: 8px; padding: 11px 12px;
      border-radius: 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
    }
    #qusa-music-eq-pop .qma-eq-fx-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    #qusa-music-eq-pop .qma-eq-fx-title {
      font-size: 12px; font-weight: 800; color: #f8fafc; letter-spacing: 0.01em;
    }
    #qusa-music-eq-pop .qma-eq-fx-val {
      font-size: 11.5px; font-weight: 800; color: var(--qusa-accent, #f59e0b);
      font-variant-numeric: tabular-nums;
    }
    #qusa-music-eq-pop #qma-eq-reverb {
      width: 100%; height: 20px; margin: 0; cursor: pointer;
    }
    #qusa-music-eq-pop .qma-eq-pct-strip {
      display: flex; align-items: center; justify-content: space-between; gap: 4px;
      margin-top: -3px;
    }
    #qusa-music-eq-pop .qma-eq-pct-tick {
      border: none; background: transparent; padding: 2px 4px; border-radius: 6px;
      font-size: 10px; font-weight: 700; color: rgba(203,213,225,0.62); cursor: pointer;
      font-variant-numeric: tabular-nums; transition: color .14s ease, background .14s ease;
    }
    #qusa-music-eq-pop .qma-eq-pct-tick:hover { color: #fff; background: rgba(255,255,255,0.08); }
    #qusa-music-eq-pop .qma-eq-pct-tick.active { color: var(--qusa-accent, #f59e0b); }
    #qusa-music-eq-pop .qma-spatial-wrap {
      display: flex; flex-direction: column; gap: 6px; padding-top: 8px;
      border-top: 1px solid rgba(255,255,255,0.08);
    }
    #qusa-music-eq-pop .qma-spatial-seg {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
      padding: 3px; border-radius: 11px;
      background: rgba(0,0,0,0.24); border: 1px solid rgba(255,255,255,0.08);
    }
    #qusa-music-eq-pop .qma-spatial-btn {
      height: 30px; border-radius: 8px; border: 1px solid transparent;
      background: transparent; color: rgba(226,232,240,0.78);
      font-size: 12px; font-weight: 800; cursor: pointer;
      transition: background .16s ease, color .16s ease, border-color .16s ease, box-shadow .16s ease;
    }
    #qusa-music-eq-pop .qma-spatial-btn:hover { color: #fff; background: rgba(255,255,255,0.07); }
    #qusa-music-eq-pop .qma-spatial-btn.active {
      background: var(--qusa-accent, #f59e0b); color: #090b10;
      box-shadow: 0 4px 14px var(--qusa-accent-soft, rgba(245,158,11,0.35));
    }
    #qusa-music-eq-pop .qma-eq-add-btn {
      width: 27px; height: 27px; padding: 0; border-radius: 999px;
      display: inline-flex; align-items: center; justify-content: center;
      border: 1px dashed rgba(255,255,255,0.28); background: rgba(255,255,255,0.06);
      color: #f8fafc; font-size: 16px; font-weight: 800; line-height: 1; cursor: pointer;
      transition: background .15s ease, border-color .15s ease, color .15s ease, transform .15s ease;
    }
    #qusa-music-eq-pop .qma-eq-add-btn:hover,
    #qusa-music-eq-pop .qma-eq-add-btn.open {
      background: var(--qusa-accent-soft, rgba(245,158,11,0.22));
      border-color: var(--qusa-accent, #f59e0b);
      color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-eq-pop .qma-eq-add-row {
      display: flex; align-items: center; gap: 6px;
      padding: 6px 8px; border-radius: 12px;
      background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.14);
      animation: qmaPopIn .14s ease both;
    }
    #qusa-music-eq-pop .qma-eq-add-row input {
      flex: 1; min-width: 0; height: 28px; padding: 0 9px; border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.14); background: rgba(0,0,0,0.28);
      color: #f8fafc; font-size: 12px; font-weight: 600; outline: none;
    }
    #qusa-music-eq-pop .qma-eq-add-row input:focus {
      border-color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-eq-pop .qma-eq-add-ok {
      height: 28px; padding: 0 10px; border-radius: 8px; border: none;
      background: var(--qusa-accent, #f59e0b); color: #090b10;
      font-size: 11.5px; font-weight: 800; cursor: pointer;
    }
    #qusa-music-eq-pop .qma-pill-custom {
      display: inline-flex; align-items: center; gap: 5px;
    }
    #qusa-music-eq-pop .qma-pill-del {
      display: inline-flex; align-items: center; justify-content: center;
      width: 15px; height: 15px; border-radius: 50%; margin-right: -3px;
      font-size: 11px; line-height: 1; opacity: 0.65; cursor: pointer;
      transition: opacity .12s ease, background .12s ease;
    }
    #qusa-music-eq-pop .qma-pill-del:hover { opacity: 1; background: rgba(0,0,0,0.22); }

    /* Multi-select Playlist Modal Checklist */
    .qma-pl-chk-row {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 9px 12px; border-radius: 11px; cursor: pointer;
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
      transition: background .14s ease, border-color .14s ease;
    }
    .qma-pl-chk-row:hover { background: rgba(255,255,255,0.10); border-color: rgba(255,255,255,0.18); }
    .qma-pl-chk-left { display: flex; align-items: center; gap: 10px; min-width: 0; font-size: 13px; font-weight: 700; color: #f8fafc; }
    #qusa-music-app .qma-p-av-stack { display: inline-flex; align-items: center; flex-shrink: 0; }
    #qusa-music-app .qma-p-artist-av {
      width: 24px; height: 24px; border-radius: 50%; object-fit: cover;
      background: rgba(255,255,255,0.12); border: 1.5px solid rgba(10, 14, 22, 0.92);
      margin-left: -8px;
    }
    #qusa-music-app .qma-p-artist-av:first-child { margin-left: 0; }
    #qusa-music-app .qma-p-artist-name {
      font-size: 14.5px; font-weight: 700; color: rgba(226,232,240,0.88);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    #qusa-music-app .qma-times { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; font-weight: 700; color: rgba(226,232,240,0.75); margin-bottom: 6px; font-variant-numeric: tabular-nums; }
    #qusa-music-app .qma-buf-lbl { font-size: 11.5px; font-weight: 700; color: var(--qusa-accent, #f59e0b); opacity: 0; transition: opacity .18s ease; }
    #qusa-music-app .qma-buf-lbl.show { opacity: 1; }
    #qusa-music-app .qma-seek-bar {
      position: relative; height: 20px; display: flex; align-items: center; cursor: pointer; margin-bottom: 16px;
    }
    #qusa-music-app .qma-seek-bg { position: relative; width: 100%; height: 5px; border-radius: 99px; background: rgba(255,255,255,0.16); overflow: hidden; }
    #qusa-music-app .qma-seek-bg.loading::after {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(90deg, transparent, var(--qusa-accent, #f59e0b), transparent);
      animation: qmaSeekLoad 1.15s ease-in-out infinite;
    }
    @keyframes qmaSeekLoad { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
    #qusa-music-app .qma-seek-fill { height: 100%; width: 0%; background: var(--qusa-accent, #f59e0b); border-radius: 99px; position: relative; z-index: 1; }
    #qusa-music-app .qma-seek-dot {
      position: absolute; top: 50%; width: 13px; height: 13px; border-radius: 50%;
      background: #ffffff; transform: translate(-50%, -50%); box-shadow: 0 0 10px rgba(0,0,0,0.5); z-index: 2;
    }

    /* Transport Row: Clear ON/OFF Shuffle & Repeat + Loading Spinner in Play button */
    #qusa-music-app .qma-transport {
      display: flex; align-items: center; justify-content: space-between; padding: 6px 8px 20px;
    }
    #qusa-music-app .qma-tr-btn {
      position: relative; width: 42px; height: 42px; border-radius: 12px; border: none; background: transparent;
      color: #ffffff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      transition: transform .14s ease, color .16s ease, opacity .16s ease;
    }
    #qusa-music-app .qma-tr-btn:hover { transform: scale(1.1); }
    #qusa-music-app .qma-tr-btn svg { width: 24px; height: 24px; }
    #qusa-music-app .qma-tr-btn.off { color: #71717a !important; opacity: 0.55; }
    #qusa-music-app .qma-tr-btn.off:hover { opacity: 0.85; }
    #qusa-music-app .qma-tr-btn.on { color: #ffffff !important; opacity: 1; }
    #qusa-music-app .qma-tr-btn.on-dot::after {
      content: ''; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);
      width: 4px; height: 4px; border-radius: 50%; background: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app .qma-play-big {
      width: 62px; height: 62px; border-radius: 50%; border: none !important; outline: none !important;
      background: var(--qusa-accent, #f59e0b); color: #090b10; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
      box-shadow: 0 10px 28px var(--qusa-accent-soft, rgba(245,158,11,0.42));
      transition: transform .15s ease, filter .15s ease;
    }
    #qusa-music-app .qma-play-big:hover { transform: scale(1.06); filter: brightness(1.06); }
    #qusa-music-app .qma-play-big svg { width: 28px; height: 28px; }
    .qma-spin { animation: qmaSpin .82s linear infinite; }
    @keyframes qmaSpin { to { transform: rotate(360deg); } }

    /* Animated 4-stage Download Icon (arrow drop -> filling circle -> check / error X) */
    @keyframes qmaDlDrop {
      0%, 100% { transform: translateY(-2px); opacity: 0.85; }
      50% { transform: translateY(2.5px); opacity: 1; }
    }
    @keyframes qmaDlPop {
      0% { transform: scale(0.45); opacity: 0; }
      65% { transform: scale(1.18); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes qmaDlShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-3px); }
      75% { transform: translateX(3px); }
    }
    .qma-dl-starting svg { animation: qmaDlDrop .68s ease-in-out infinite; color: var(--qusa-accent, #f59e0b); }
    .qma-dl-ring { width: 18px; height: 18px; transform: rotate(-90deg); display: block; }
    .qma-dl-ring circle.bg { fill: none; stroke: rgba(255,255,255,0.22); stroke-width: 2.4; }
    .qma-dl-ring circle.fg { fill: none; stroke: var(--qusa-accent, #f59e0b); stroke-width: 2.5; stroke-linecap: round; transition: stroke-dashoffset .14s linear; }
    .qma-dl-check-pop { animation: qmaDlPop .34s cubic-bezier(0.22,1.2,0.36,1) both; color: var(--qusa-accent, #f59e0b); }
    .qma-dl-err-pop { animation: qmaDlShake .36s ease both; color: #f87171 !important; }

    /* Sub-controls Row */
    #qusa-music-app .qma-subctrls {
      display: flex; align-items: center; gap: 10px; padding: 9px 14px; border-radius: 15px;
      background: rgba(14, 18, 28, 0.44); border: 1px solid rgba(255,255,255,0.09); backdrop-filter: blur(14px);
    }
    #qusa-music-app .qma-vol-sl { flex: 1; min-width: 80px; accent-color: var(--qusa-accent, #f59e0b); cursor: pointer; height: 4px; }
    #qusa-music-app .qma-dl-sq {
      width: 34px; height: 34px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.06); color: #e2e8f0; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; transition: all .18s ease;
    }
    #qusa-music-app .qma-dl-sq.done {
      background: var(--qusa-accent-soft, rgba(245,158,11,0.22));
      border-color: var(--qusa-accent, #f59e0b);
      color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app .qma-dl-sq.err {
      background: rgba(239, 68, 68, 0.18);
      border-color: rgba(248, 113, 113, 0.55);
      color: #f87171;
    }
    #qusa-music-app .qma-dl-sq svg { width: 17px; height: 17px; }
    #qusa-music-app .qma-spd-pill {
      height: 32px; padding: 0 10px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.07); color: #fff; font-size: 12px; font-weight: 800; cursor: pointer;
      white-space: nowrap; transition: border-color .15s ease, background .15s ease;
    }
    #qusa-music-app .qma-spd-pill.active {
      border-color: var(--qusa-accent, #f59e0b);
      background: var(--qusa-accent-soft, rgba(245,158,11,0.22));
      color: #fff;
    }

    /* Right Queue / Lyrics / EQ Panel — Fills Full Vertical Height! */
    #qusa-music-app .qma-p-right {
      display: flex; flex-direction: column; gap: 12px; min-height: 0; height: 100%; padding-top: 8px; box-sizing: border-box;
    }
    #qusa-music-app .qma-pr-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; flex-shrink: 0; }
    #qusa-music-app .qma-queue-scroll {
      flex: 1; min-height: 0; overflow-y: auto; padding-right: 4px;
      scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.16) transparent;
    }
    #qusa-music-app .qma-count-chip {
      display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px;
      padding: 0 6px; border-radius: 999px; font-size: 11.5px; font-weight: 800;
      background: var(--qusa-accent-soft, rgba(245,158,11,0.22)); color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app .qma-lyrics-box {
      flex: 1; min-height: 0; overflow-y: auto; padding: 16px 18px; border-radius: 18px;
      background: rgba(14, 18, 28, 0.42); border: 1px solid rgba(255,255,255,0.09); backdrop-filter: blur(16px);
      display: flex; flex-direction: column; gap: 10px;
    }
    #qusa-music-app .qma-lyr { font-size: 17px; font-weight: 600; color: rgba(226,232,240,0.44); cursor: pointer; line-height: 1.42; transition: all .18s ease; }
    #qusa-music-app .qma-lyr.active { color: #fff; font-size: 20px; text-shadow: 0 0 18px var(--qusa-accent-soft, rgba(245,158,11,0.4)); }
    #qusa-music-app .qma-lyr-paren { font-size: 0.74em; font-weight: 500; opacity: 0.76; }

    #qusa-music-app .qma-eq-box {
      display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; padding: 16px 10px;
      border-radius: 16px; background: rgba(14, 18, 28, 0.46); border: 1px solid rgba(255,255,255,0.10); backdrop-filter: blur(16px);
    }
    #qusa-music-app .qma-eq-col { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    #qusa-music-app .qma-eq-col input { writing-mode: bt-lr; -webkit-appearance: slider-vertical; width: 22px; height: 140px; accent-color: var(--qusa-accent, #f59e0b); cursor: pointer; }

    /* Artists Dropdown Popover in Player */
    #qusa-music-artists-pop {
      position: fixed; z-index: 2147483605; min-width: 220px; max-width: 300px; padding: 6px; border-radius: 15px;
      background: rgba(14, 18, 28, 0.88); border: 1px solid rgba(255,255,255,0.18);
      backdrop-filter: blur(24px) saturate(180%); -webkit-backdrop-filter: blur(24px) saturate(180%);
      box-shadow: 0 20px 50px rgba(0,0,0,0.62); display: none; flex-direction: column; gap: 3px;
    }
    #qusa-music-artists-pop.open { display: flex; animation: qmaPopIn .16s cubic-bezier(0.22,1.15,0.36,1) both; }
    @keyframes qmaPopIn { from { opacity: 0; transform: translateY(-6px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
    #qusa-music-artists-pop .qma-ap-item {
      display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 10px;
      border-radius: 10px; border: none; background: transparent; color: #f8fafc;
      font-size: 13px; font-weight: 700; text-align: left; cursor: pointer;
      transition: background .14s ease;
    }
    #qusa-music-artists-pop .qma-ap-item:hover { background: var(--qusa-accent-soft, rgba(245,158,11,0.22)); }
    #qusa-music-artists-pop .qma-ap-av {
      width: 30px; height: 30px; border-radius: 50%; object-fit: cover; flex-shrink: 0;
      background: rgba(255,255,255,0.12); display: inline-flex; align-items: center; justify-content: center; overflow: hidden;
    }
    #qusa-music-artists-pop .qma-ap-av img { width: 100%; height: 100%; object-fit: cover; }

    /* Media Library Grid (Screenshot 3 exact layout!) */
    #qusa-music-app .qma-lib-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(156px, 1fr)); gap: 18px;
    }
    #qusa-music-app .qma-lib-tile { cursor: pointer; text-align: center; transition: transform .16s ease; }
    #qusa-music-app .qma-lib-tile:hover { transform: translateY(-3px); }
    #qusa-music-app .qma-lib-sq {
      width: 100%; aspect-ratio: 1/1; border-radius: 20px; overflow: hidden; margin-bottom: 9px;
      display: flex; align-items: center; justify-content: center;
      background: rgba(16, 20, 32, 0.50); border: 1px solid rgba(255,255,255,0.10);
      backdrop-filter: blur(16px); box-shadow: 0 12px 28px rgba(0,0,0,0.28);
    }
    #qusa-music-app .qma-lib-sq.accent-tint {
      background: linear-gradient(145deg, var(--qusa-accent-soft, rgba(245,158,11,0.28)), rgba(18, 16, 14, 0.62));
      border-color: var(--qusa-accent, rgba(245,158,11,0.35));
      color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app .qma-lib-sq.round { border-radius: 50%; }
    #qusa-music-app .qma-lib-sq img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #qusa-music-app .qma-lib-sq svg { width: 42px; height: 42px; }

    /* Search Full Row Width + Platform Picker Button & Glass Dropdown */
    #qusa-music-app .qma-search-bar-row { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
    #qusa-music-app .qma-search-wrap { position: relative; flex: 1; min-width: 0; max-width: none; margin-bottom: 0; }
    #qusa-music-app .qma-search-ico { position: absolute; left: 15px; top: 50%; transform: translateY(-50%); width: 17px; height: 17px; color: rgba(226,232,240,0.6); pointer-events: none; }
    #qusa-music-app .qma-search-inp {
      width: 100%; height: 44px; padding: 0 42px; border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.14); background: rgba(14, 18, 28, 0.52);
      backdrop-filter: blur(16px); color: #fff; font-size: 14px; outline: none; box-sizing: border-box;
      transition: border-color .16s ease, background .16s ease;
    }
    #qusa-music-app .qma-search-inp:focus { border-color: var(--qusa-accent, #f59e0b); background: rgba(14, 18, 28, 0.68); }
    #qusa-music-app .qma-src-btn {
      height: 44px; padding: 0 13px; border-radius: 14px; flex-shrink: 0;
      border: 1px solid rgba(255,255,255,0.14); background: rgba(14, 18, 28, 0.54);
      backdrop-filter: blur(16px); color: #f8fafc; font-size: 13px; font-weight: 700;
      display: inline-flex; align-items: center; gap: 8px; cursor: pointer;
      transition: border-color .16s ease, background .16s ease, transform .14s ease;
    }
    #qusa-music-app .qma-src-btn:hover, #qusa-music-app .qma-src-btn.open {
      background: rgba(255,255,255,0.11); border-color: var(--qusa-accent, #f59e0b);
    }
    #qusa-music-app .qma-src-btn:active { transform: scale(0.97); }
    #qusa-music-app .qma-src-stack { display: inline-flex; align-items: center; }
    #qusa-music-app .qma-src-ico {
      width: 20px; height: 20px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center;
      flex-shrink: 0; overflow: hidden;
    }
    #qusa-music-app .qma-src-stack .qma-src-ico + .qma-src-ico { margin-left: -6px; box-shadow: -2px 0 0 rgba(12,16,26,0.92); }
    #qusa-music-app .qma-src-ico svg, #qusa-music-app .qma-src-ico img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #qusa-music-app .qma-src-chev { width: 14px; height: 14px; opacity: .72; transition: transform .22s ease; }
    #qusa-music-app .qma-src-btn.open .qma-src-chev { transform: rotate(180deg); opacity: 1; }
    #qusa-music-app .qma-src-cnt {
      min-width: 19px; height: 19px; padding: 0 5px; border-radius: 999px;
      background: var(--qusa-accent-soft, rgba(245,158,11,0.24)); color: var(--qusa-accent, #f59e0b);
      font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center;
    }
    #qusa-music-app .qma-row-src-badge {
      display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px;
      border-radius: 4px; margin-right: 5px; flex-shrink: 0; vertical-align: middle; overflow: hidden;
    }
    #qusa-music-app .qma-row-src-badge svg, #qusa-music-app .qma-row-src-badge img { width: 100%; height: 100%; object-fit: cover; display: block; }

    #qusa-music-src-pop {
      position: fixed; z-index: 2147483615; width: 274px; padding: 10px; border-radius: 17px;
      background: rgba(14, 18, 28, 0.92); border: 1px solid rgba(255,255,255,0.18);
      backdrop-filter: blur(26px) saturate(185%); -webkit-backdrop-filter: blur(26px) saturate(185%);
      box-shadow: 0 22px 54px rgba(0,0,0,0.68); display: none; flex-direction: column; gap: 5px;
      color: #f8fafc; font-family: 'Google Sans', 'Inter', system-ui, sans-serif;
    }
    #qusa-music-src-pop.open { display: flex; animation: qmaPopIn .18s cubic-bezier(0.22,1.15,0.36,1) both; }
    #qusa-music-src-pop .qma-sp-head {
      display: flex; align-items: center; justify-content: space-between; padding: 2px 4px 6px;
      border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 2px;
    }
    #qusa-music-src-pop .qma-sp-all {
      border: none; background: transparent; color: var(--qusa-accent, #f59e0b);
      font-size: 11.5px; font-weight: 700; cursor: pointer; padding: 2px 6px; border-radius: 7px;
      transition: background .14s ease;
    }
    #qusa-music-src-pop .qma-sp-all:hover { background: var(--qusa-accent-soft, rgba(245,158,11,0.18)); }
    #qusa-music-src-pop .qma-sp-item {
      display: flex; align-items: center; gap: 11px; width: 100%; padding: 8px 10px;
      border-radius: 11px; border: 1px solid transparent; background: rgba(255,255,255,0.03);
      color: #f8fafc; cursor: pointer; text-align: left; box-sizing: border-box;
      transition: background .14s ease, border-color .14s ease, transform .12s ease;
    }
    #qusa-music-src-pop .qma-sp-item:hover { background: rgba(255,255,255,0.09); }
    #qusa-music-src-pop .qma-sp-item.checked {
      background: var(--qusa-accent-soft, rgba(245,158,11,0.16));
      border-color: rgba(255,255,255,0.16);
    }
    #qusa-music-src-pop .qma-sp-item:active { transform: scale(0.985); }
    #qusa-music-src-pop .qma-sp-ico { width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; }
    #qusa-music-src-pop .qma-sp-ico svg, #qusa-music-src-pop .qma-sp-ico img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #qusa-music-src-pop .qma-sp-txt { flex: 1; min-width: 0; }
    #qusa-music-src-pop .qma-sp-name { font-size: 13px; font-weight: 700; line-height: 1.2; }
    #qusa-music-src-pop .qma-sp-sub { font-size: 11px; color: rgba(203,213,225,0.68); margin-top: 2px; }
    #qusa-music-src-pop .qma-sp-chk {
      width: 20px; height: 20px; border-radius: 6px; flex-shrink: 0;
      border: 1.5px solid rgba(255,255,255,0.28); background: rgba(0,0,0,0.25);
      display: inline-flex; align-items: center; justify-content: center; color: #090b10;
      transition: background .15s ease, border-color .15s ease, transform .16s cubic-bezier(0.22,1.3,0.36,1);
    }
    #qusa-music-src-pop .qma-sp-item.checked .qma-sp-chk {
      background: var(--qusa-accent, #f59e0b); border-color: var(--qusa-accent, #f59e0b); transform: scale(1.04);
    }
    #qusa-music-src-pop .qma-sp-chk svg { width: 13px; height: 13px; opacity: 0; transform: scale(0.6); transition: opacity .14s ease, transform .16s ease; }
    #qusa-music-src-pop .qma-sp-item.checked .qma-sp-chk svg { opacity: 1; transform: scale(1); }
    #qusa-music-app .qma-search-clear {
      position: absolute; right: 8px; top: 50%; transform: translateY(-50%); width: 28px; height: 28px;
      border: none; border-radius: 8px; background: transparent; color: #94a3b8; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
    }
    #qusa-music-app .qma-search-clear:hover { color: #fff; background: rgba(255,255,255,0.1); }
    #qusa-music-app .qma-search-clear svg { width: 15px; height: 15px; }

    #qusa-music-app .qma-glass-box {
      border-radius: 18px; padding: 18px 20px; margin-bottom: 14px; max-width: 800px;
      background: rgba(14, 18, 28, 0.46); border: 1px solid rgba(255,255,255,0.10); backdrop-filter: blur(18px);
    }
    #qusa-music-app .qma-inp {
      height: 38px; padding: 0 12px; border-radius: 11px; border: 1px solid rgba(255,255,255,0.14);
      background: rgba(8, 11, 18, 0.56); color: #fff; font-size: 13px; outline: none; box-sizing: border-box;
    }
    #qusa-music-app .qma-btn {
      height: 36px; padding: 0 14px; border-radius: 11px; border: 1px solid rgba(255,255,255,0.14);
      background: rgba(255,255,255,0.07); color: #f8fafc; font-size: 12.5px; font-weight: 700;
      display: inline-flex; align-items: center; gap: 7px; cursor: pointer; transition: all .15s ease;
    }
    #qusa-music-app .qma-btn:hover { background: rgba(255,255,255,0.14); }
    #qusa-music-app .qma-btn.primary { background: var(--qusa-accent, #f59e0b); border-color: transparent; color: #090b10; }
    #qusa-music-app .qma-btn svg { width: 14px; height: 14px; }

    #qusa-music-ctx {
      position: fixed; z-index: 2147483610; min-width: 204px; padding: 6px; border-radius: 14px;
      background: rgba(14, 18, 28, 0.90); border: 1px solid rgba(255,255,255,0.16);
      backdrop-filter: blur(22px); box-shadow: 0 18px 46px rgba(0,0,0,0.62); display: none; flex-direction: column; gap: 2px;
    }
    #qusa-music-ctx.open { display: flex; }
    #qusa-music-ctx button {
      width: 100%; padding: 8px 10px; border-radius: 9px; border: none; background: transparent;
      color: #f1f5f9; font-size: 12.5px; font-weight: 600; text-align: left; cursor: pointer;
      display: flex; align-items: center; gap: 9px;
    }
    #qusa-music-ctx button svg { width: 14px; height: 14px; opacity: 0.8; }
    #qusa-music-ctx button:hover { background: var(--qusa-accent-soft, rgba(245,158,11,0.22)); color: #fff; }

    #qusa-music-modal {
      position: fixed; inset: 0; z-index: 2147483620; background: rgba(4, 7, 14, 0.58);
      backdrop-filter: blur(12px); display: none; align-items: center; justify-content: center;
    }
    #qusa-music-modal.open { display: flex; }
    #qusa-music-modal .qma-mbox {
      width: min(410px, 92vw); max-height: 80vh; overflow-y: auto; border-radius: 18px; padding: 20px;
      background: rgba(14, 18, 28, 0.92); border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(24px); color: #fff;
    }
    #qusa-music-toast {
      position: fixed; bottom: 86px; left: 50%; transform: translateX(-50%) translateY(8px);
      z-index: 2147483630; padding: 9px 16px; border-radius: 12px;
      background: rgba(14, 18, 28, 0.92); border: 1px solid var(--qusa-accent, #f59e0b);
      color: #fff; font-size: 12.5px; font-weight: 700; opacity: 0; pointer-events: none;
      backdrop-filter: blur(18px); transition: opacity .18s ease, transform .18s ease;
    }
    #qusa-music-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  `;
  document.head.appendChild(st);
}

function normKey(s) { return String(s || '').trim().toLowerCase().replace(/ё/g, 'е'); }
function splitArtists(field) {
  return String(field || '').split(/\s*(?:,|&|feat\.?|ft\.?|х|\sx\s)\s*/i).map((x) => x.trim()).filter((x) => x && !/^(исполнитель|артист|various artists|локальный файл)$/i.test(x));
}

function buildTrackTasteData(lib, pool) {
  const disliked = new Set(lib.notInterested || []);
  const seedIds = new Set((lib.tasteTrackSeeds || []).map((t) => t.id));
  const favIds = new Set((lib.favorites || []).map((t) => t.id));
  const artistScores = new Map(), artistNames = new Map(), trackMap = new Map();

  const reg = (t, w, plays = 0) => {
    if (!t?.id || disliked.has(t.id)) return;
    const prev = trackMap.get(t.id);
    if (!prev) trackMap.set(t.id, { track: t, score: w, plays, isSeed: seedIds.has(t.id), isFav: favIds.has(t.id) });
    else {
      prev.score += w; prev.plays = Math.max(prev.plays, plays);
      prev.isSeed = prev.isSeed || seedIds.has(t.id);
      if (!prev.track.coverUrl && t.coverUrl) prev.track = t;
    }
    for (const a of splitArtists(t.artist)) {
      const k = normKey(a);
      if (!k) continue;
      artistNames.set(k, a);
      artistScores.set(k, (artistScores.get(k) || 0) + w);
    }
  };

  for (const t of (lib.tasteTrackSeeds || [])) reg(t, 10, 0);
  for (const t of (lib.favorites || [])) reg(t, 5, 0);
  for (const h of Object.values(lib.listenHistory || {})) reg(h, 2 + Math.min(12, (Number(h.playCount) || 1) * 1.3), Number(h.playCount) || 1);
  for (const r of (lib.recentlyPlayed || [])) if (r?.track) reg(r.track, 1.8, 0);
  for (const pl of Object.values(lib.playlists || {})) for (const t of (Array.isArray(pl) ? pl : [])) reg(t, 2, 0);

  const tracks = [...trackMap.values()].sort((a, b) => (a.isSeed !== b.isSeed ? (a.isSeed ? -1 : 1) : b.score - a.score));
  const totalArt = [...artistScores.values()].reduce((a, b) => a + b, 0) || 1;
  const artists = [...artistScores.entries()].map(([key, sc]) => ({
    key, name: artistNames.get(key) || key, percent: Math.max(1, Math.round((sc / totalArt) * 100)),
    pref: lib.tasteArtistPrefs?.[key] || 'MEDIUM',
  })).sort((a, b) => b.percent - a.percent).slice(0, 30);

  return { tracks, artists };
}

function rankMixTracks(tracks, lib, vibe = 'MY_MIX') {
  const disliked = new Set(lib.notInterested || []);
  const favIds = new Set((lib.favorites || []).map((t) => t.id));
  const seedIds = new Set((lib.tasteTrackSeeds || []).map((t) => t.id));
  const weights = { MORE: 2.5, MEDIUM: 1.0, LESS: 0.35, NONE: 0.0 };

  // Compute positive artist affinity from favorites, seeds & listen history, and detect disliked-only artists
  const posArtistBoost = new Map();
  const addPosArt = (t, w) => {
    if (!t?.id || disliked.has(t.id)) return;
    for (const a of splitArtists(t.artist)) {
      const k = normKey(a);
      if (k) posArtistBoost.set(k, (posArtistBoost.get(k) || 0) + w);
    }
  };
  for (const t of (lib.tasteTrackSeeds || [])) addPosArt(t, 4);
  for (const t of (lib.favorites || [])) addPosArt(t, 3);
  for (const h of Object.values(lib.listenHistory || {})) addPosArt(h, 1 + Math.min(4, Number(h.playCount) || 1));

  const dislikedOnlyArtists = new Set();
  for (const t of Object.values(lib.notInterestedTracks || {})) {
    for (const a of splitArtists(t?.artist)) {
      const k = normKey(a);
      if (k && !posArtistBoost.has(k)) dislikedOnlyArtists.add(k);
    }
  }

  let pool = (tracks || []).filter((t) => {
    if (!t || disliked.has(t.id)) return false;
    const arts = splitArtists(t.artist).map(normKey).filter(Boolean);
    if (arts.length > 0 && arts.every((k) => dislikedOnlyArtists.has(k) || lib.tasteArtistPrefs?.[k] === 'NONE')) return false;
    return true;
  });
  if (vibe === 'DRIVE') {
    const f = pool.filter((t) => /phonk|remix|bass|club|drive|hard|drill|trap|rock|metal|dance/i.test(`${t.title} ${t.artist}`));
    if (f.length >= 3) pool = f;
  } else if (vibe === 'CHILL') {
    const f = pool.filter((t) => /chill|slow|sleep|night|dream|lofi|acoustic|piano|ноч|сон|тих/i.test(`${t.title} ${t.artist}`));
    if (f.length >= 3) pool = f;
  } else if (vibe === 'HITS') {
    pool = [...pool];
  }

  return pool
    .map((t, i) => {
      let mult = 1.0;
      if (seedIds.has(t.id)) mult *= 1.85;
      else if (favIds.has(t.id)) mult *= 1.3;
      for (const a of splitArtists(t.artist)) {
        const k = normKey(a);
        const p = lib.tasteArtistPrefs?.[k];
        if (p && weights[p] !== undefined) mult = weights[p] === 0 ? 0 : mult * weights[p];
        else if (posArtistBoost.has(k)) mult *= 1.18;
      }
      return { t, mult, score: mult * (100 - i * 0.5) };
    })
    .filter((x) => x.mult > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.t);
}

const M = {
  ready: false,
  open: false,
  tab: 'HOME', // HOME | PLAYER | SEARCH | TASTE | LIBRARY | SETTINGS
  playerRightTab: 'QUEUE', // QUEUE | LYRICS | EQ
  searchSub: 'ALL',
  libSub: 'ALL', // ALL | PLAYLISTS | ARTISTS | ALBUMS
  tasteSub: 'TRACKS', // TRACKS | SIMILAR | ARTISTS
  vibe: 'MY_MIX',
  top100Open: false,
  subView: null,
  subHistory: [],
  zapretRunning: false,
  builtInEqPresets: {
    'Плоский': [0, 0, 0, 0, 0, 0],
    'Басс+': [7, 5, 2, 0, -1, -1.5],
    'Вокал': [-2, 0, 3.5, 4, 2, 0.5],
    'Рок': [4.5, 2.5, -1, 2, 3.5, 4],
    'Спотифай': [3, 2, 0.5, 1.5, 2.5, 3],
    'Электро': [6, 4, -0.5, 2, 4, 5.5],
  },
  lib: {
    favorites: [], downloadedTracks: [], recentlyPlayed: [], playlists: {}, playlistMeta: {},
    savedAlbums: [], subscriptions: [], notInterested: [], notInterestedTracks: {},
    listenHistory: {}, tasteTrackSeeds: [], tasteArtistPrefs: {}, tasteMood: 'ALL',
    vizStyle: 'bars', vizIntensity: 1.0, vizOnCover: true,
    eqBands: [0, 0, 0, 0, 0, 0], eqPreset: 'Плоский', customEqPresets: {},
    reverb: 0, spatialMode: 'normal',
    volume: 0.85, speed: 1.0, preservesPitch: false, pitchModeV2: true, repeatMode: 'ALL', shuffle: false,
    bypassMode: 'NONE', proxyType: 'SOCKS5', proxyAddress: '', yandexToken: '', spotifyToken: '', spotifyConnected: false, spotifyUserName: '', spotifyUserAvatar: '', soundCloudToken: '',
    localTracks: [],
  },
  home: { loaded: false, loading: false, stale: false, personalized: false, tasteSeedNames: [], chartTracks: [], forYouTracks: [], discoveryTracks: [], driveTracks: [], chillTracks: [], newReleases: [], favArtistReleases: [], recommendedAlbums: [], recommendedArtists: [] },
  search: { query: '', loading: false, gen: 0, timer: null, tracks: [], artists: [], albums: [], bestResult: null, spotifyNotice: null },
  spotifyAuthBusy: false,
  tasteSimilar: { loading: false, tracks: [], seedSig: '' },
  networkTest: { loading: false, checks: [] },

  queue: [],
  originalQueue: [],
  queueIdx: -1,
  currentTrack: null,
  currentSource: '',
  playing: false,
  buffering: false,
  errorMsg: '',
  duration: 0,
  position: 0,
  muted: false,
  downloadingIds: new Set(),
  dlAnim: {}, // id -> { phase: 'starting'|'progress'|'done'|'error', progress: 0..1 }
  dlProgressBound: false,
  recordedGen: -1,
  lyrics: { key: '', loading: false, synced: [], plain: '' },
  resolveGen: 0,

  audio: null,
  audioCtx: null,
  sourceNode: null,
  eqNodes: [],
  fxNodes: null,
  fadeGain: null,
  fadeGen: 0,
  pauseFadeTimer: null,
  fadingOut: false,
  pendingFadeIn: false,
  analyser: null,
  fftData: null,
  vizRaf: 0,
};

let saveTimer = null;
function scheduleSave() {
  M.home.stale = true;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { try { window.qusaBridge?.musicAppSaveLib?.(M.lib); } catch {} }, 240);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('qusa-music-toast');
  if (!el) return;
  el.textContent = String(msg || '');
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function pushToTopIsland() {
  try { window.__qusaSyncIslandFromInternal && window.__qusaSyncIslandFromInternal(); } catch {}
}

function applyPitchFlag(a) {
  if (!a) return;
  const keep = Boolean(M.lib.preservesPitch);
  try { a.preservesPitch = keep; } catch {}
  try { a.webkitPreservesPitch = keep; } catch {}
  try { a.mozPreservesPitch = keep; } catch {}
}

function ensureAudio() {
  if (M.audio) return M.audio;
  const a = document.createElement('audio');
  a.style.display = 'none';
  a.setAttribute('data-qusa-skip', '1');
  try { (document.body || document.documentElement).appendChild(a); } catch {}
  a.crossOrigin = 'anonymous';
  a.preload = 'auto';
  a.volume = Math.max(0, Math.min(1, Number(M.lib.volume ?? 0.85)));
  const initSpd = Number(M.lib.speed || 1.0);
  a.defaultPlaybackRate = initSpd;
  a.playbackRate = initSpd;
  applyPitchFlag(a);

  a.addEventListener('playing', () => {
    M.playing = true; M.buffering = false; M.errorMsg = ''; M.fadingOut = false;
    const sp = Number(M.lib.speed || 1.0);
    if (Math.abs(a.playbackRate - sp) > 0.001) a.playbackRate = sp;
    applyPitchFlag(a);
    if (M.pendingFadeIn) {
      M.pendingFadeIn = false;
      fadeInAudio(0.36, true);
    } else if (M.fadeGain && M.fadeGain.gain.value < 0.99) {
      fadeInAudio(0.30, false);
    }
    if (M.currentTrack && M.recordedGen !== M.resolveGen) {
      M.recordedGen = M.resolveGen;
      recordListen(M.currentTrack);
    }
    syncSidebarBtn(); syncRail(); updateCapsule(); updatePlayerLive(); pushToTopIsland(); syncMediaSession(M.currentTrack);
  });
  a.addEventListener('canplay', () => {
    if (!a.paused) { M.buffering = false; updatePlayerLive(); }
  });
  a.addEventListener('pause', () => {
    M.playing = false;
    syncSidebarBtn(); updateCapsule(); updatePlayerLive(); pushToTopIsland(); syncMediaSession(M.currentTrack);
  });
  a.addEventListener('waiting', () => { M.buffering = true; updatePlayerLive(); });
  a.addEventListener('loadstart', () => { if (M.currentTrack && a.getAttribute('src')) { M.buffering = true; updatePlayerLive(); } });
  a.addEventListener('loadedmetadata', () => {
    const trDur = Number(M.currentTrack?.durationSec) || 0;
    if (Number.isFinite(a.duration) && a.duration > 0) {
      // Never let a progressive HLS stream shrink UI duration down to a 10s segment!
      M.duration = (trDur > 20 && a.duration < trDur * 0.82) ? trDur : a.duration;
    } else if (trDur > 0) {
      M.duration = trDur;
    }
    const sp = Number(M.lib.speed || 1.0);
    a.defaultPlaybackRate = sp;
    a.playbackRate = sp;
    applyPitchFlag(a);
    updatePlayerLive(); pushToTopIsland(); syncMediaSession(M.currentTrack);
  });
  a.addEventListener('timeupdate', () => {
    M.position = a.currentTime || 0;
    const trDur = Number(M.currentTrack?.durationSec) || 0;
    if (Number.isFinite(a.duration) && a.duration > 0) {
      if (!(trDur > 20 && a.duration < trDur * 0.82)) M.duration = a.duration;
      else if (M.duration < trDur) M.duration = trDur;
    }
    updatePlayerLive();
    updateLyricsActive();
  });
  a.addEventListener('ended', () => {
    if (M.lib.repeatMode === 'ONE') { a.currentTime = 0; a.play().catch(() => {}); }
    else playNext(true);
  });
  a.addEventListener('error', () => {
    if (!a.getAttribute('src')) return;
    M.buffering = false; M.playing = false; M.errorMsg = 'Ошибка воспроизведения потока';
    syncSidebarBtn(); updatePlayerLive(); pushToTopIsland();
  });
  M.audio = a;
  return a;
}

function createReverbImpulse(ctx, durSec = 2.6, decay = 2.35) {
  const sr = ctx.sampleRate || 48000;
  const len = Math.max(1, Math.floor(sr * durSec));
  const preDelay = Math.floor(sr * 0.016);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    let sumSq = 0;
    for (let i = 0; i < len; i++) {
      if (i < preDelay) { data[i] = 0; continue; }
      const t = (i - preDelay) / Math.max(1, len - preDelay);
      const env = Math.pow(1 - t, decay);
      const white = (Math.random() * 2 - 1);
      // Warm 1-pole damping so the tail gets smoother over time without harsh hiss
      const damp = 0.28 + 0.52 * (1 - t);
      lp = lp + damp * (white - lp);
      const sample = lp * env;
      data[i] = sample;
      sumSq += sample * sample;
    }
    const rms = Math.sqrt(sumSq / Math.max(1, len));
    const norm = rms > 1e-6 ? (0.28 / rms) : 1;
    for (let i = preDelay; i < len; i++) data[i] *= norm;
  }
  return buf;
}

function syncAudioFxNodes(immediate = false) {
  const fx = M.fxNodes;
  if (!fx || !M.audioCtx) return;
  const modeRaw = String(M.lib.spatialMode || 'normal').toLowerCase();
  const mode = (modeRaw === '8d' || modeRaw === '16d') ? modeRaw : 'normal';
  const userRev = Math.max(0, Math.min(100, Number(M.lib.reverb) || 0)) / 100;

  const direct = mode === 'normal' ? 1.0 : 0.0;
  const g8 = mode === '8d' ? 1.04 : 0.0;
  const g16 = mode === '16d' ? 1.12 : 0.0;
  const haas = mode === '16d' ? 0.24 : 0.0;

  const modeRevFloor = mode === '16d' ? 0.26 : (mode === '8d' ? 0.16 : 0.0);
  const effRev = Math.min(1.0, modeRevFloor + userRev * (1.0 - modeRevFloor * 0.45));
  const dry = 1.0 - 0.36 * effRev;
  const wet = effRev <= 0.001 ? 0.0 : (0.95 * Math.pow(effRev, 0.85));

  const now = M.audioCtx.currentTime;
  const setG = (param, val) => {
    try {
      if (immediate) {
        param.cancelScheduledValues(now);
        param.setValueAtTime(val, now);
      } else {
        param.setTargetAtTime(val, now, 0.035);
      }
    } catch {}
  };
  setG(fx.spatialDirectGain.gain, direct);
  setG(fx.panner8dGain.gain, g8);
  setG(fx.panner16dGain.gain, g16);
  setG(fx.haasWetGain.gain, haas);
  setG(fx.dryGain.gain, dry);
  setG(fx.reverbWetGain.gain, wet);
}

function ensureWebAudio() {
  const a = ensureAudio();
  if (M.audioCtx) {
    if (M.audioCtx.state === 'suspended') M.audioCtx.resume().catch(() => {});
    return;
  }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const src = ctx.createMediaElementSource(a);
    const filters = EQ_FREQS.map((freq, idx) => {
      const f = ctx.createBiquadFilter();
      f.type = idx === 0 ? 'lowshelf' : (idx === EQ_FREQS.length - 1 ? 'highshelf' : 'peaking');
      f.frequency.value = freq;
      f.Q.value = 1.1;
      f.gain.value = Number(M.lib.eqBands?.[idx] || 0);
      return f;
    });

    // Spatial stage: Normal | 8D (smooth circular StereoPanner LFO) | 16D (3D HRTF orbit + Haas stereo widener)
    const spatialBus = ctx.createGain();
    const spatialDirectGain = ctx.createGain();
    spatialDirectGain.gain.value = 1.0;

    const panner8d = typeof ctx.createStereoPanner === 'function' ? ctx.createStereoPanner() : ctx.createGain();
    const panner8dGain = ctx.createGain();
    panner8dGain.gain.value = 0.0;
    if (panner8d.pan) {
      const lfo8 = ctx.createOscillator();
      const lfo8Depth = ctx.createGain();
      lfo8.type = 'sine';
      lfo8.frequency.value = 0.12;
      lfo8Depth.gain.value = 0.82;
      lfo8.connect(lfo8Depth);
      lfo8Depth.connect(panner8d.pan);
      lfo8.start();
    }

    const panner16d = ctx.createPanner();
    panner16d.panningModel = 'HRTF';
    panner16d.distanceModel = 'inverse';
    panner16d.refDistance = 1.0;
    panner16d.maxDistance = 12.0;
    panner16d.rolloffFactor = 0.42;
    const panner16dGain = ctx.createGain();
    panner16dGain.gain.value = 0.0;
    try {
      const lfo16X = ctx.createOscillator();
      const lfo16XG = ctx.createGain();
      lfo16X.type = 'sine'; lfo16X.frequency.value = 0.14; lfo16XG.gain.value = 2.4;
      lfo16X.connect(lfo16XG); lfo16XG.connect(panner16d.positionX); lfo16X.start();

      const lfo16Z = ctx.createOscillator();
      const lfo16ZG = ctx.createGain();
      lfo16Z.type = 'sine'; lfo16Z.frequency.value = 0.10; lfo16ZG.gain.value = 2.0;
      lfo16Z.connect(lfo16ZG); lfo16ZG.connect(panner16d.positionZ); lfo16Z.start();

      const lfo16Y = ctx.createOscillator();
      const lfo16YG = ctx.createGain();
      lfo16Y.type = 'sine'; lfo16Y.frequency.value = 0.07; lfo16YG.gain.value = 0.95;
      lfo16Y.connect(lfo16YG); lfo16YG.connect(panner16d.positionY); lfo16Y.start();
    } catch {}

    // Subtle 15ms Haas stereo widener for 16D depth
    const haasSplit = ctx.createChannelSplitter(2);
    const haasDelayR = ctx.createDelay(0.05);
    haasDelayR.delayTime.value = 0.015;
    const haasMerge = ctx.createChannelMerger(2);
    const haasWetGain = ctx.createGain();
    haasWetGain.gain.value = 0.0;

    // Reverb stage (Dry + ConvolverNode hall impulse + warm lowpass filter)
    const dryGain = ctx.createGain();
    dryGain.gain.value = 1.0;
    const reverbNode = ctx.createConvolver();
    reverbNode.buffer = createReverbImpulse(ctx, 2.6, 2.35);
    const reverbTone = ctx.createBiquadFilter();
    reverbTone.type = 'lowpass';
    reverbTone.frequency.value = 5600;
    const reverbWetGain = ctx.createGain();
    reverbWetGain.gain.value = 0.0;

    const fadeG = ctx.createGain();
    fadeG.gain.value = 1.0;
    const an = ctx.createAnalyser();
    an.fftSize = 128;
    an.smoothingTimeConstant = 0.78;

    let prev = src;
    for (const f of filters) { prev.connect(f); prev = f; }

    // Connect spatial paths in parallel
    prev.connect(spatialDirectGain); spatialDirectGain.connect(spatialBus);
    prev.connect(panner8d); panner8d.connect(panner8dGain); panner8dGain.connect(spatialBus);
    prev.connect(panner16d); panner16d.connect(panner16dGain); panner16dGain.connect(spatialBus);
    prev.connect(haasSplit);
    haasSplit.connect(haasMerge, 0, 0);
    haasSplit.connect(haasDelayR, 1);
    haasDelayR.connect(haasMerge, 0, 1);
    haasMerge.connect(haasWetGain);
    haasWetGain.connect(spatialBus);

    // Connect dry + reverb wet into fadeGain -> analyser -> destination
    spatialBus.connect(dryGain); dryGain.connect(fadeG);
    spatialBus.connect(reverbNode); reverbNode.connect(reverbTone); reverbTone.connect(reverbWetGain); reverbWetGain.connect(fadeG);

    fadeG.connect(an);
    an.connect(ctx.destination);

    M.audioCtx = ctx; M.sourceNode = src; M.eqNodes = filters; M.fadeGain = fadeG; M.analyser = an;
    M.fxNodes = { spatialDirectGain, panner8d, panner8dGain, panner16d, panner16dGain, haasWetGain, dryGain, reverbNode, reverbTone, reverbWetGain };
    M.fftData = new Uint8Array(an.frequencyBinCount);
    syncAudioFxNodes(true);
  } catch {}
}

function cancelAudioFade() {
  M.fadeGen++;
  if (M.pauseFadeTimer) { clearTimeout(M.pauseFadeTimer); M.pauseFadeTimer = null; }
  M.fadingOut = false;
}

function primeFadeStart() {
  cancelAudioFade();
  M.pendingFadeIn = true;
  if (M.audioCtx && M.fadeGain) {
    const now = M.audioCtx.currentTime;
    try {
      M.fadeGain.gain.cancelScheduledValues(now);
      M.fadeGain.gain.setValueAtTime(0.0005, now);
    } catch {}
  }
}

function fadeInAudio(durSec = 0.34, fromZero = false) {
  cancelAudioFade();
  if (M.audioCtx && M.fadeGain) {
    if (M.audioCtx.state === 'suspended') M.audioCtx.resume().catch(() => {});
    const now = M.audioCtx.currentTime;
    const g = M.fadeGain.gain;
    try {
      const cur = fromZero ? 0.0005 : Math.max(0.0005, Math.min(1.0, Number(g.value) || 0.0005));
      g.cancelScheduledValues(now);
      g.setValueAtTime(cur, now);
      g.linearRampToValueAtTime(1.0, now + durSec);
    } catch {}
  }
}

function fadeOutAndPause(durSec = 0.28) {
  const a = ensureAudio();
  if (a.paused && !M.fadingOut) return;
  cancelAudioFade();
  const gen = M.fadeGen;
  M.fadingOut = true;
  M.pendingFadeIn = false;
  // Reflect pause state immediately in UI so button & cover respond without lag
  M.playing = false;
  syncSidebarBtn(); updateCapsule(); updatePlayerLive(); pushToTopIsland(); syncMediaSession(M.currentTrack);

  if (M.audioCtx && M.fadeGain) {
    const now = M.audioCtx.currentTime;
    const g = M.fadeGain.gain;
    try {
      const cur = Math.max(0.0005, Math.min(1.0, Number(g.value) || 1.0));
      g.cancelScheduledValues(now);
      g.setValueAtTime(cur, now);
      g.linearRampToValueAtTime(0.0001, now + durSec);
    } catch {}
    M.pauseFadeTimer = setTimeout(() => {
      M.pauseFadeTimer = null;
      if (gen !== M.fadeGen) return;
      M.fadingOut = false;
      try { a.pause(); } catch {}
    }, Math.round(durSec * 1000) + 18);
  } else {
    M.fadingOut = false;
    try { a.pause(); } catch {}
  }
}

function applyEq(bands, preset = 'Свой') {
  const clean = EQ_FREQS.map((_, i) => Math.max(-12, Math.min(12, Number(bands?.[i]) || 0)));
  M.lib.eqBands = clean; M.lib.eqPreset = preset;
  if (M.eqNodes.length === EQ_FREQS.length) for (let i = 0; i < EQ_FREQS.length; i++) M.eqNodes[i].gain.value = clean[i];
  scheduleSave();
}

function applyReverb(pct) {
  const v = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
  M.lib.reverb = v;
  if (M.audio && !M.audioCtx) ensureWebAudio();
  syncAudioFxNodes(false);
  scheduleSave();
}

function applySpatialMode(mode) {
  const m = (mode === '8d' || mode === '16d') ? mode : 'normal';
  M.lib.spatialMode = m;
  if (M.audio && !M.audioCtx) ensureWebAudio();
  syncAudioFxNodes(false);
  scheduleSave();
}

function applySpeed(spd) {
  const s = Number(spd) || 1.0;
  M.lib.speed = s;
  if (M.audio) {
    M.audio.defaultPlaybackRate = s;
    M.audio.playbackRate = s;
    applyPitchFlag(M.audio);
  }
  scheduleSave();
  updatePlayerLive();
  pushToTopIsland();
}

function recordListen(tr) {
  if (!tr?.id) return;
  const h = M.lib.listenHistory || (M.lib.listenHistory = {});
  const cur = h[tr.id];
  h[tr.id] = { ...tr, playCount: (cur ? Number(cur.playCount) || 0 : 0) + 1, lastPlayedMs: Date.now() };
  const rec = (M.lib.recentlyPlayed || []).filter((x) => !(x.type === 'track' && x.id === tr.id));
  rec.unshift({ type: 'track', id: tr.id, title: tr.title, subtitle: tr.artist, coverUrl: tr.coverUrl || '', duration: tr.duration || '', track: tr, playedAtMs: Date.now() });
  M.lib.recentlyPlayed = rec.slice(0, 30);
  scheduleSave();
}

function parseLrc(txt) {
  const out = [];
  for (const line of String(txt || '').split(/\r?\n/)) {
    const m = line.match(/^\s*\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]\s*(.*)$/);
    if (!m) continue;
    const t = parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (m[3] ? parseInt(m[3].padEnd(3, '0'), 10) / 1000 : 0);
    if (m[4].trim()) out.push({ time: t, text: m[4].trim() });
  }
  return out.sort((a, b) => a.time - b.time);
}

async function loadLyrics(tr) {
  if (!tr) return;
  const key = `${tr.artist || ''}|${tr.title || ''}`;
  if (M.lyrics.key === key && !M.lyrics.loading) return;
  M.lyrics = { key, loading: true, synced: [], plain: '' };
  if (M.open && M.tab === 'PLAYER' && M.playerRightTab === 'LYRICS') renderMain();
  try {
    const res = await window.qusaBridge?.getLyrics?.({ title: tr.title, artist: tr.artist, duration: tr.durationSec || M.duration || 0 });
    if (M.lyrics.key !== key) return;
    M.lyrics = res?.ok
      ? { key, loading: false, synced: res.syncedLyrics ? parseLrc(res.syncedLyrics) : [], plain: res.plainLyrics || '' }
      : { key, loading: false, synced: [], plain: '' };
  } catch { if (M.lyrics.key === key) M.lyrics = { key, loading: false, synced: [], plain: '' }; }
  if (M.open && M.tab === 'PLAYER' && M.playerRightTab === 'LYRICS') renderMain();
}

let mediaSessionBound = false;
function syncMediaSession(tr) {
  try {
    if (!('mediaSession' in navigator)) return;
    if (tr) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: String(tr.title || 'Без названия'),
        artist: String(tr.artist || 'Неизвестный исполнитель'),
        album: String(tr.album || 'Antigravity Music'),
        artwork: tr.coverUrl ? [
          { src: tr.coverUrl, sizes: '400x400', type: 'image/jpeg' },
          { src: tr.coverUrl, sizes: '200x200', type: 'image/jpeg' },
        ] : [],
      });
      navigator.mediaSession.playbackState = M.playing ? 'playing' : 'paused';
      if (typeof navigator.mediaSession.setPositionState === 'function') {
        const dur = Number(M.duration || tr.durationSec) || 0;
        const pos = Math.max(0, Math.min(dur || 0, Number(M.audio?.currentTime ?? M.position) || 0));
        const rate = Number(M.audio?.playbackRate ?? M.lib.speed) || 1.0;
        if (dur > 0 && Number.isFinite(dur)) {
          try { navigator.mediaSession.setPositionState({ duration: dur, playbackRate: rate, position: pos }); } catch {}
        }
      }
    } else {
      navigator.mediaSession.playbackState = 'none';
    }
    if (!mediaSessionBound) {
      mediaSessionBound = true;
      try { navigator.mediaSession.setActionHandler('play', () => togglePlay()); } catch {}
      try { navigator.mediaSession.setActionHandler('pause', () => togglePlay()); } catch {}
      try { navigator.mediaSession.setActionHandler('previoustrack', () => playPrev()); } catch {}
      try { navigator.mediaSession.setActionHandler('nexttrack', () => playNext(false)); } catch {}
      try { navigator.mediaSession.setActionHandler('seekto', (d) => { if (d && typeof d.seekTime === 'number') seekTo(d.seekTime); }); } catch {}
    }
  } catch {}
}

let nextAudioPrefetchTimer = null;
function prefetchUpcomingTracks() {
  try {
    if (!window.qusaBridge?.musicAppResolve) return;
    if (nextAudioPrefetchTimer) { clearTimeout(nextAudioPrefetchTimer); nextAudioPrefetchTimer = null; }
    // 1. Pre-resolve ONLY the single immediate next track URL (0 audio bytes, no burst spam!)
    const nextTr = M.queue[M.queueIdx + 1];
    const snapGen = M.resolveGen;
    if (nextTr && nextTr.id) {
      window.qusaBridge.musicAppResolve({ track: nextTr, forceRefresh: false, preResolveOnly: true }).catch(() => {});
      // 2. After current track has buffered (~5s), warm ONLY the immediate next track into RAM (backend skips if CDN is still busy!)
      nextAudioPrefetchTimer = setTimeout(() => {
        nextAudioPrefetchTimer = null;
        if (M.resolveGen !== snapGen || !M.playing) return;
        window.qusaBridge.musicAppResolve({ track: nextTr, forceRefresh: false, isPrefetch: true }).catch(() => {});
      }, 5000);
    }
  } catch {}
}

async function startAtIdx(idx, isRetry = false) {
  if (idx < 0 || idx >= M.queue.length) return;
  const tr = M.queue[idx];
  const targetId = tr?.id || '';
  M.queueIdx = idx; M.currentTrack = tr; M.buffering = true; M.playing = false; M.errorMsg = ''; M.position = 0; M.duration = Number(tr.durationSec) || 0;
  const gen = ++M.resolveGen;

  const a = ensureAudio();
  ensureWebAudio();
  cancelAudioFade();
  // Immediately unload previous track BEFORE resolving new URL so stale track can NEVER resume or fire events!
  try {
    a.pause();
    a.removeAttribute('src');
    a.load();
  } catch {}

  syncSidebarBtn(); syncRail(); updateCapsule(); updatePlayerLive(); pushToTopIsland(); syncMediaSession(tr);
  if (M.open && M.tab === 'PLAYER' && !M.subView) renderMain();
  else if (M.open) syncPlayingRows();

  try {
    const nextTrack = M.queue[idx + 1] || null;
    const res = await window.qusaBridge.musicAppResolve({ track: tr, nextTrack, forceRefresh: Boolean(isRetry) });
    if (gen !== M.resolveGen || M.currentTrack?.id !== targetId) return;
    if (!res?.ok || !res.streamUrl) {
      if (!isRetry && M.queue[idx]?.id === targetId) return startAtIdx(idx, true);
      M.buffering = false; M.errorMsg = res?.error || 'Не удалось загрузить трек';
      showToast(M.errorMsg); updatePlayerLive(); pushToTopIsland(); return;
    }
    M.currentSource = res.source || '';
    const bustUrl = res.streamUrl + (res.streamUrl.includes('?') ? '&' : '?') + 'g=' + gen;
    const sp = Number(M.lib.speed || 1.0);
    a.defaultPlaybackRate = sp;
    a.src = bustUrl;
    a.volume = M.muted ? 0 : Math.max(0, Math.min(1, Number(M.lib.volume ?? 0.85)));
    a.playbackRate = sp;
    applyPitchFlag(a);
    primeFadeStart();
    await a.play();
    a.playbackRate = sp;
    applyPitchFlag(a);
    if (gen !== M.resolveGen || M.currentTrack?.id !== targetId) return;
    M.buffering = false; M.errorMsg = '';
    pushToTopIsland();
    syncMediaSession(tr);
    updatePlayerLive();
    // Load lyrics ONLY after playback has started so lrclib never competes with initial audio buffering!
    setTimeout(() => { if (gen === M.resolveGen && M.currentTrack?.id === targetId) loadLyrics(tr); }, 600);
  } catch (err) {
    if (gen !== M.resolveGen || M.currentTrack?.id !== targetId) return;
    const msg = String(err?.message || err || '');
    if (err?.name === 'AbortError' || /interrupted by a call to pause|interrupted by a new load/i.test(msg)) {
      return;
    }
    if (!isRetry && M.queue[idx]?.id === targetId) return startAtIdx(idx, true);
    M.buffering = false; M.errorMsg = 'Не удалось воспроизвести трек';
    updatePlayerLive(); pushToTopIsland();
  }
}

function playQueue(tracks, idx = 0) {
  if (!Array.isArray(tracks) || !tracks.length) return;
  const st = tracks[Math.max(0, Math.min(tracks.length - 1, idx))];
  // Deduplicate tracks by id so every track appears at most once in the queue
  const seen = new Set();
  const unique = [];
  for (const t of tracks) {
    if (!t) continue;
    const k = t.id || `${t.artist}|${t.title}`;
    if (seen.has(k)) continue;
    seen.add(k);
    unique.push(t);
  }
  if (!unique.length) return;
  M.originalQueue = [...unique];
  const stKey = st ? (st.id || `${st.artist}|${st.title}`) : '';
  const stIdx = Math.max(0, unique.findIndex((t) => (t.id || `${t.artist}|${t.title}`) === stKey));
  const target = unique[stIdx];
  if (M.lib.shuffle && unique.length > 1) {
    const rest = unique.filter((_, i) => i !== stIdx);
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    M.queue = [target, ...rest];
    startAtIdx(0);
  } else {
    M.queue = [...unique];
    startAtIdx(stIdx);
  }
}

function togglePlay() {
  if (!M.currentTrack) {
    const pool = rankMixTracks(M.home.forYouTracks.length ? M.home.forYouTracks : M.home.chartTracks, M.lib, M.vibe);
    if (pool.length) playQueue(pool, 0);
    return;
  }
  const a = ensureAudio();
  ensureWebAudio();
  if (a.paused) {
    primeFadeStart();
    a.play().catch(() => {});
  } else if (M.fadingOut) {
    // User clicked Play while track was still fading out -> cancel pause and smoothly ramp back up!
    M.playing = true;
    fadeInAudio(0.30, false);
    syncSidebarBtn(); updateCapsule(); updatePlayerLive(); pushToTopIsland(); syncMediaSession(M.currentTrack);
  } else {
    fadeOutAndPause(0.28);
  }
}

let waveExtending = false;
async function playNext(auto = false) {
  if (!M.queue.length) return;
  let n = M.queueIdx + 1;
  if (n >= M.queue.length) {
    const rep = M.lib.repeatMode || 'ALL';
    if (rep === 'OFF') {
      // Endless wave chain: when repeat is OFF and queue ends (even 1 track!), load wave by the last track and keep chaining!
      const seed = M.currentTrack || M.queue[M.queue.length - 1];
      if (!seed || waveExtending) return;
      waveExtending = true;
      M.buffering = true;
      updatePlayerLive();
      showToast(`Волна по треку «${seed.title}»…`);
      try {
        const res = await window.qusaBridge?.musicAppWave?.(seed);
        const existingIds = new Set(M.queue.map((x) => x.id));
        const disliked = new Set(M.lib.notInterested || []);
        const fresh = (res?.tracks || []).filter((t) => t && t.id && !existingIds.has(t.id) && !disliked.has(t.id));
        if (fresh.length > 0) {
          const nextIdx = M.queue.length;
          M.queue = [...M.queue, ...fresh.slice(0, 12)];
          waveExtending = false;
          startAtIdx(nextIdx);
          return;
        }
      } catch {}
      waveExtending = false;
      M.buffering = false;
      M.playing = false;
      updatePlayerLive();
      pushToTopIsland();
      return;
    }
    if (rep === 'ALL' || !auto) n = 0;
    else { M.playing = false; updatePlayerLive(); pushToTopIsland(); return; }
  }
  startAtIdx(n);
}

function playPrev() {
  if (M.audio && M.audio.currentTime > 3.5) { M.audio.currentTime = 0; return; }
  if (!M.queue.length) return;
  startAtIdx(M.queueIdx <= 0 ? M.queue.length - 1 : M.queueIdx - 1);
}

function seekTo(sec) {
  if (!M.audio) return;
  const d = M.duration || M.audio.duration || 0;
  const c = d > 0 ? Math.max(0, Math.min(d, sec)) : Math.max(0, sec);
  try { M.audio.currentTime = c; M.position = c; } catch {}
  updatePlayerLive(); pushToTopIsland();
}

function isFav(id) { return (M.lib.favorites || []).some((t) => t.id === id); }
function isDl(id) { return (M.lib.downloadedTracks || []).some((t) => t.id === id); }
function isTasteSeed(id) { return (M.lib.tasteTrackSeeds || []).some((t) => t.id === id); }

function toggleFav(tr) {
  if (!tr?.id) return;
  const list = [...(M.lib.favorites || [])];
  const idx = list.findIndex((x) => x.id === tr.id);
  if (idx >= 0) { list.splice(idx, 1); showToast('Убрано из любимых'); }
  else { list.unshift(tr); showToast('Добавлено в любимые'); }
  M.lib.favorites = list; M.home.loaded = false; scheduleSave();
  if (M.open && M.tab !== 'SEARCH') renderMain();
}

function toggleTasteSeed(tr) {
  if (!tr?.id) return;
  const list = [...(M.lib.tasteTrackSeeds || [])];
  const idx = list.findIndex((x) => x.id === tr.id);
  if (idx >= 0) { list.splice(idx, 1); showToast('Убрано из ориентиров вкуса'); }
  else { list.unshift(tr); showToast('Добавлено во вкус — подберу похожие треки'); }
  M.lib.tasteTrackSeeds = list.slice(0, 24);
  M.home.loaded = false; M.tasteSimilar.seedSig = '';
  scheduleSave(); if (M.open) renderMain();
}

function renderDlIconHtml(trackId) {
  const st = M.dlAnim[trackId];
  if (st?.phase === 'starting') {
    return `<span class="qma-dl-starting">${IC.dl}</span>`;
  }
  if (st?.phase === 'progress') {
    const p = Math.max(0.03, Math.min(1, Number(st.progress) || 0.05));
    const C = 50.265;
    const off = (C * (1 - p)).toFixed(2);
    return `<svg class="qma-dl-ring" viewBox="0 0 20 20"><circle class="bg" cx="10" cy="10" r="8"/><circle class="fg" cx="10" cy="10" r="8" stroke-dasharray="${C}" stroke-dashoffset="${off}"/></svg>`;
  }
  if (st?.phase === 'error') {
    return `<span class="qma-dl-err-pop">${IC.x}</span>`;
  }
  if (st?.phase === 'done' || isDl(trackId)) {
    return `<span class="${st?.phase === 'done' ? 'qma-dl-check-pop' : ''}">${IC.check}</span>`;
  }
  return IC.dl;
}

function updateDlButtonsInPlace(trackId) {
  if (!trackId) return;
  const html = renderDlIconHtml(trackId);
  const st = M.dlAnim[trackId];
  const isDone = st?.phase === 'done' || isDl(trackId);
  const isErr = st?.phase === 'error';
  if (M.currentTrack?.id === trackId) {
    const pBtn = document.getElementById('qma-p-dl');
    if (pBtn) {
      pBtn.innerHTML = html;
      pBtn.classList.toggle('done', Boolean(isDone && !isErr));
      pBtn.classList.toggle('err', Boolean(isErr));
      pBtn.title = isErr ? 'Не удалось скачать' : (isDone ? 'Скачано офлайн' : 'Скачать трек');
    }
  }
  document.querySelectorAll(`#qusa-music-app .qma-row[data-tr-id="${CSS.escape(trackId)}"] [data-a="dl"]`).forEach((btn) => {
    btn.innerHTML = html;
    btn.classList.toggle('on', Boolean(isDone && !isErr));
    btn.style.color = isErr ? '#f87171' : '';
  });
}

async function downloadTrack(tr) {
  if (!tr?.id || M.downloadingIds.has(tr.id)) return;
  M.downloadingIds.add(tr.id);
  M.dlAnim[tr.id] = { phase: 'starting', progress: 0 };
  updateDlButtonsInPlace(tr.id);
  try {
    const res = await window.qusaBridge.musicAppDownload(tr);
    if (res?.ok) {
      const next = (M.lib.downloadedTracks || []).filter((x) => x.id !== tr.id);
      next.unshift({ ...tr, localPath: res.localPath, downloadedAtMs: Date.now() });
      M.lib.downloadedTracks = next;
      M.dlAnim[tr.id] = { phase: 'done', progress: 1 };
      updateDlButtonsInPlace(tr.id);
      showToast(`Скачано: ${tr.title}`);
    } else {
      M.dlAnim[tr.id] = { phase: 'error', progress: 0 };
      updateDlButtonsInPlace(tr.id);
      showToast(res?.error || 'Ошибка скачивания');
      setTimeout(() => { if (M.dlAnim[tr.id]?.phase === 'error') { delete M.dlAnim[tr.id]; updateDlButtonsInPlace(tr.id); } }, 2400);
    }
  } catch {
    M.dlAnim[tr.id] = { phase: 'error', progress: 0 };
    updateDlButtonsInPlace(tr.id);
    showToast('Ошибка скачивания');
    setTimeout(() => { if (M.dlAnim[tr.id]?.phase === 'error') { delete M.dlAnim[tr.id]; updateDlButtonsInPlace(tr.id); } }, 2400);
  } finally {
    M.downloadingIds.delete(tr.id);
  }
}

function markDisliked(tr) {
  if (!tr?.id) return;
  const s = new Set(M.lib.notInterested || []); s.add(tr.id);
  M.lib.notInterested = [...s];
  M.lib.notInterestedTracks = { ...(M.lib.notInterestedTracks || {}), [tr.id]: tr };
  M.lib.tasteTrackSeeds = (M.lib.tasteTrackSeeds || []).filter((x) => x.id !== tr.id);
  M.home.loaded = false;
  scheduleSave(); showToast('Скрыто из рекомендаций');
  if (M.currentTrack?.id === tr.id) playNext(false);
  if (M.open && M.tab !== 'SEARCH') renderMain();
}

function restoreDisliked(trackId) {
  if (!trackId) return;
  M.lib.notInterested = (M.lib.notInterested || []).filter((id) => id !== trackId);
  if (M.lib.notInterestedTracks && M.lib.notInterestedTracks[trackId]) {
    const copy = { ...M.lib.notInterestedTracks };
    delete copy[trackId];
    M.lib.notInterestedTracks = copy;
  }
  M.home.loaded = false;
  scheduleSave();
  showToast('Удалено из неинтересных');
  if (M.open) renderMain();
}

function flyTrackToQueue(tr, originRect = null) {
  try {
    const cap = document.getElementById('qusa-music-capsule');
    const railPlayer = document.querySelector('#qusa-music-app .qma-rail-btn[data-tab="PLAYER"]:not(.hidden-tab)');
    const dest = (cap && cap.classList.contains('visible')) ? cap : railPlayer;
    if (!dest) return;
    const dRect = dest.getBoundingClientRect();
    const startX = originRect ? (originRect.left + (originRect.width || 0) / 2) : (window.innerWidth * 0.5);
    const startY = originRect ? (originRect.top + (originRect.height || 0) / 2) : (window.innerHeight * 0.45);
    const endX = dRect.left + dRect.width / 2;
    const endY = dRect.top + dRect.height / 2;
    const fly = document.createElement('div');
    fly.className = 'qma-queue-fly';
    fly.setAttribute('data-qusa-skip', '1');
    fly.innerHTML = tr?.coverUrl ? `<img src="${esc(tr.coverUrl)}" />` : IC.note;
    fly.style.left = `${Math.round(startX - 19)}px`;
    fly.style.top = `${Math.round(startY - 19)}px`;
    fly.style.opacity = '0.98';
    fly.style.transform = 'translate3d(0, 0, 0) scale(1.06)';
    document.body.appendChild(fly);
    const dx = endX - startX;
    const dy = endY - startY;
    requestAnimationFrame(() => {
      fly.style.transition = 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.46s ease-in';
      fly.style.transform = `translate3d(${Math.round(dx)}px, ${Math.round(dy)}px, 0) scale(0.38)`;
      fly.style.opacity = '0.15';
    });
    setTimeout(() => {
      try { fly.remove(); } catch {}
      dest.classList.remove('qma-dest-pulse');
      void dest.offsetWidth;
      dest.classList.add('qma-dest-pulse');
      setTimeout(() => dest.classList.remove('qma-dest-pulse'), 440);
    }, 470);
  } catch {}
}

function updateQueuePanelSmooth(movedId, existed) {
  const scrollBox = document.querySelector('#qusa-music-app .qma-queue-scroll');
  if (!scrollBox) return false;
  const oldTops = new Map();
  scrollBox.querySelectorAll('.qma-row[data-tr-id]').forEach((el) => {
    oldTops.set(el.getAttribute('data-tr-id'), el.getBoundingClientRect().top);
  });
  const keepScrollTop = scrollBox.scrollTop;
  scrollBox.innerHTML = renderListHtml(M.queue);
  bindListEvents(scrollBox, M.queue, '', null, 0, true);
  scrollBox.scrollTop = keepScrollTop;
  const chip = document.querySelector('#qusa-music-app .qma-count-chip');
  if (chip) chip.textContent = String(M.queue.length);

  let movedEl = null;
  const animated = [];
  scrollBox.querySelectorAll('.qma-row[data-tr-id]').forEach((el) => {
    const id = el.getAttribute('data-tr-id');
    const isMoved = Boolean(movedId && id === movedId);
    if (isMoved) movedEl = el;
    const prevTop = oldTops.get(id);
    if (prevTop !== undefined) {
      const dy = prevTop - el.getBoundingClientRect().top;
      if (Math.abs(dy) > 1) {
        el.style.transition = 'none';
        el.style.transform = `translate3d(0, ${Math.round(dy)}px, 0)${isMoved ? ' scale(1.02)' : ''}`;
        el.style.zIndex = isMoved ? '4' : '';
        animated.push(el);
      }
    } else if (isMoved && !existed) {
      el.style.transition = 'none';
      el.style.opacity = '0';
      el.style.transform = 'translate3d(20px, 0, 0) scale(0.95)';
      animated.push(el);
    }
  });

  if (animated.length) {
    void scrollBox.offsetHeight;
    requestAnimationFrame(() => {
      for (const el of animated) {
        el.style.transition = 'transform 0.42s cubic-bezier(0.22, 1.08, 0.36, 1), opacity 0.32s ease';
        el.style.transform = 'translate3d(0, 0, 0) scale(1)';
        el.style.opacity = '1';
      }
      setTimeout(() => {
        for (const el of animated) {
          el.style.transition = '';
          el.style.transform = '';
          el.style.opacity = '';
          el.style.zIndex = '';
        }
      }, 450);
    });
  }

  if (movedEl) {
    movedEl.classList.add('qma-row-landed');
    setTimeout(() => movedEl?.classList.remove('qma-row-landed'), 760);
    try { movedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch {}
  }
  const host = document.getElementById('qma-main');
  if (host) enhanceVerticalFades(host);
  return true;
}

function syncShuffleBtnInPlace() {
  const b = document.getElementById('qma-p-shuf');
  if (!b) return;
  b.classList.toggle('on', Boolean(M.lib.shuffle));
  b.classList.toggle('on-dot', Boolean(M.lib.shuffle));
  b.classList.toggle('off', !M.lib.shuffle);
  b.innerHTML = `<span class="qma-ico-morph">${IC.shuffle}</span>`;
  b.title = `Перемешать: ${M.lib.shuffle ? 'Вкл' : 'Выкл'}`;
}

function applyShuffleToggle() {
  M.lib.shuffle = !M.lib.shuffle;
  const keyOf = (x) => (x ? (x.id || `${x.artist}|${x.title}`) : '');
  const cur = M.currentTrack || M.queue[M.queueIdx] || null;
  const curKey = keyOf(cur);

  if (M.queue.length > 1) {
    if (!Array.isArray(M.originalQueue) || !M.originalQueue.length) {
      M.originalQueue = [...M.queue];
    }
    if (M.lib.shuffle) {
      const rest = M.queue.filter((x) => x && keyOf(x) !== curKey);
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      M.queue = cur ? [cur, ...rest] : rest;
      M.queueIdx = 0;
    } else {
      const presentKeys = new Set(M.queue.map(keyOf));
      const restored = [];
      const added = new Set();
      for (const t of M.originalQueue) {
        const k = keyOf(t);
        if (k && presentKeys.has(k) && !added.has(k)) { added.add(k); restored.push(t); }
      }
      for (const t of M.queue) {
        const k = keyOf(t);
        if (k && !added.has(k)) { added.add(k); restored.push(t); }
      }
      if (restored.length) {
        M.queue = restored;
        const ni = curKey ? M.queue.findIndex((x) => keyOf(x) === curKey) : 0;
        M.queueIdx = ni >= 0 ? ni : 0;
      }
    }
  }

  scheduleSave();
  pushToTopIsland();
  syncShuffleBtnInPlace();
  prefetchUpcomingTracks();
  if (M.open && M.tab === 'PLAYER' && !M.subView && M.playerRightTab === 'QUEUE') {
    if (!updateQueuePanelSmooth(cur?.id || '', true)) renderMain();
  }
}

function addToQueue(tr, next = false, originRect = null) {
  if (!tr) return;
  const tid = tr.id || `${tr.artist}|${tr.title}`;
  const curId = M.currentTrack ? (M.currentTrack.id || `${M.currentTrack.artist}|${M.currentTrack.title}`) : '';
  if (curId && tid === curId) return;
  if (!M.queue.length) { playQueue([tr], 0); return; }

  const keyOf = (x) => (x ? (x.id || `${x.artist}|${x.title}`) : '');
  const existed = M.queue.some((x) => keyOf(x) === tid);
  M.queue = M.queue.filter((x) => x && keyOf(x) !== tid);
  if (curId) {
    const newCurIdx = M.queue.findIndex((x) => keyOf(x) === curId);
    if (newCurIdx >= 0) M.queueIdx = newCurIdx;
  } else {
    M.queueIdx = Math.max(0, Math.min(M.queue.length - 1, M.queueIdx));
  }

  if (next) {
    M.queue.splice(Math.min(M.queue.length, M.queueIdx + 1), 0, tr);
    showToast(existed ? `Перемещено следующим: ${tr.title}` : `Следующим: ${tr.title}`);
    prefetchUpcomingTracks();
  } else {
    M.queue.push(tr);
    showToast(existed ? `Перемещено в конец очереди: ${tr.title}` : `В конец очереди: ${tr.title}`);
  }
  if (M.open && M.tab === 'PLAYER' && !M.subView && M.playerRightTab === 'QUEUE') {
    if (!updateQueuePanelSmooth(tr.id, existed)) renderMain();
  } else if (M.open) {
    flyTrackToQueue(tr, originRect);
  }
}

function getPlaylistNames() {
  return Object.keys(M.lib.playlists || {});
}

function isTrackInAnyPlaylist(trackId) {
  if (!trackId) return false;
  return getPlaylistNames().some((n) => (M.lib.playlists[n] || []).some((x) => x.id === trackId));
}

function getSmartCoverActionState(tr) {
  const names = getPlaylistNames();
  if (!tr) return { mode: 'none', count: names.length, inPl: false };
  if (names.length === 0) return { mode: 'dislike', count: 0, inPl: false };
  if (names.length === 1) {
    const inSingle = (M.lib.playlists[names[0]] || []).some((x) => x.id === tr.id);
    return { mode: 'single', count: 1, playlistName: names[0], inPl: inSingle };
  }
  return { mode: 'multi', count: names.length, inPl: isTrackInAnyPlaylist(tr.id) };
}

function handleSmartPlaylistAction(tr, btnEl = null) {
  if (!tr?.id) return;
  const st = getSmartCoverActionState(tr);
  if (st.mode === 'dislike') {
    markDisliked(tr);
    pushToTopIsland();
    return;
  }
  if (st.mode === 'single') {
    const name = st.playlistName;
    const list = [...(M.lib.playlists[name] || [])];
    const idx = list.findIndex((x) => x.id === tr.id);
    if (idx >= 0) {
      list.splice(idx, 1);
      M.lib.playlists[name] = list;
      showToast(`Убрано из «${name}»`);
    } else {
      list.unshift(tr);
      M.lib.playlists[name] = list;
      showToast(`Добавлено в «${name}»`);
    }
    scheduleSave();
    const nowIn = idx < 0;
    if (btnEl) {
      btnEl.classList.toggle('in-pl', nowIn);
      btnEl.innerHTML = `<span class="qma-pl-morph">${nowIn ? IC.check : IC.plus}</span>`;
      btnEl.title = nowIn ? `В плейлисте «${name}»` : `Добавить в «${name}»`;
    }
    pushToTopIsland();
    return;
  }
  openPlaylistModal(tr);
}

// FIXED Dynamic Island Bridge (exact fields + real-time currentTime + internal controls!)
window.__qusaInternalMusic = {
  isActive: () => Boolean(M.currentTrack),
  isPlaying: () => Boolean(M.playing),
  getCurrentTime: () => (M.audio && Number.isFinite(M.audio.currentTime) ? M.audio.currentTime : (Number(M.position) || 0)),
  getPlaybackRate: () => (M.audio && Number.isFinite(M.audio.playbackRate) ? M.audio.playbackRate : (Number(M.lib.speed) || 1)),
  getFlags: () => {
    const tr = M.currentTrack;
    const smart = getSmartCoverActionState(tr);
    return {
      isInternal: Boolean(tr),
      trackId: tr?.id || '',
      liked: Boolean(tr && isFav(tr.id)),
      shuffle: Boolean(M.lib.shuffle),
      repeatMode: M.lib.repeatMode || 'ALL',
      smartMode: smart.mode, // 'dislike' | 'single' | 'multi' | 'none'
      inPlaylist: Boolean(smart.inPl),
      playlistName: smart.playlistName || '',
      playlistCount: smart.count,
    };
  },
  getState: () => {
    if (!M.currentTrack) return null;
    const smart = getSmartCoverActionState(M.currentTrack);
    return {
      hasMedia: true,
      isInternal: true,
      trackId: M.currentTrack.id || '',
      title: M.currentTrack.title || 'Без названия',
      artist: M.currentTrack.artist || '',
      owner: SOURCE_LABELS[M.currentSource] || 'Музыка',
      playing: Boolean(M.playing),
      position: (M.audio && Number.isFinite(M.audio.currentTime)) ? M.audio.currentTime : (Number(M.position) || 0),
      duration: Number(M.duration || M.currentTrack.durationSec) || 0,
      playbackRate: (M.audio && Number.isFinite(M.audio.playbackRate)) ? M.audio.playbackRate : (Number(M.lib.speed) || 1),
      thumb: M.currentTrack.coverUrl || '',
      artistAvatar: M.currentTrack.artistAvatar
        || (Array.isArray(M.currentTrack.artists) && M.currentTrack.artists[0] && M.currentTrack.artists[0].avatarUrl)
        || '',
      liked: isFav(M.currentTrack.id),
      shuffle: Boolean(M.lib.shuffle),
      repeatMode: M.lib.repeatMode || 'ALL',
      smartMode: smart.mode,
      inPlaylist: Boolean(smart.inPl),
      playlistName: smart.playlistName || '',
      updatedAtMs: Date.now(),
      polledAtMs: Date.now(),
    };
  },
  getSpectrum: () => {
    if (!M.analyser || !M.fftData || !M.playing) return null;
    M.analyser.getByteFrequencyData(M.fftData);
    return M.fftData;
  },
  control: (act) => {
    if (act === 'toggle') togglePlay();
    else if (act === 'next') playNext(false);
    else if (act === 'prev') playPrev();
    else if (act === 'like' && M.currentTrack) { toggleFav(M.currentTrack); pushToTopIsland(); }
    else if (act === 'shuffle') { applyShuffleToggle(); }
    else if (act === 'repeat') {
      const o = ['OFF', 'ALL', 'ONE'];
      M.lib.repeatMode = o[(o.indexOf(M.lib.repeatMode || 'ALL') + 1) % o.length];
      scheduleSave();
      if (M.open && M.tab === 'PLAYER' && !M.subView) renderMain();
      pushToTopIsland();
    } else if (act === 'smart-pl' && M.currentTrack) {
      handleSmartPlaylistAction(M.currentTrack, null);
      if (M.open && M.tab === 'PLAYER' && !M.subView) renderMain();
    }
    return window.__qusaInternalMusic.getState();
  },
  seek: (s) => { seekTo(s); return window.__qusaInternalMusic.getState(); },
  openApp: () => openMusicApp(),
  closeApp: () => closeMusicApp(),
};

// --- UI Helpers, SubViews, Context Menu & Modal ---
function syncSidebarBtn() {
  const b = document.getElementById('qusa-sidebar-music-btn');
  if (b) b.classList.toggle('playing', Boolean(M.playing));
  const appEl = document.getElementById('qusa-music-app');
  if (appEl) appEl.classList.toggle('is-playing', Boolean(M.playing));
}

function syncPlayingRows() {
  const curId = M.currentTrack?.id || '';
  document.querySelectorAll('#qusa-music-app [data-tr-id]').forEach((el) => {
    el.classList.toggle('playing', Boolean(curId && el.getAttribute('data-tr-id') === curId));
  });
}

function pushSub(sv) {
  if (M.subView) M.subHistory.push(M.subView);
  M.subView = sv;
  renderMain();
}

function popSub() {
  M.subView = M.subHistory.pop() || null;
  renderMain();
}

async function openArtist(idOrName) {
  if (!idOrName) return;
  pushSub({ type: 'ARTIST', title: String(idOrName), loading: true, tracks: [], albums: [], singles: [], collaborations: [], related: [] });
  try {
    const res = await window.qusaBridge.musicAppArtist(idOrName);
    if (M.subView?.type === 'ARTIST') {
      if (res?.ok) {
        M.subView = {
          type: 'ARTIST',
          title: res.artist?.name || idOrName,
          loading: false,
          artist: res.artist,
          tracks: res.tracks || [],
          albums: res.albums || [],
          singles: res.singles || [],
          collaborations: res.collaborations || [],
          related: res.related || [],
        };
      } else { M.subView.loading = false; showToast(res?.error || 'Артист не найден'); }
      renderMain();
    }
  } catch { if (M.subView) { M.subView.loading = false; renderMain(); } }
}

async function openAlbum(albId, title = 'Альбом') {
  if (!albId) return;
  pushSub({ type: 'ALBUM', title, loading: true, tracks: [] });
  try {
    const res = await window.qusaBridge.musicAppAlbum(albId);
    if (M.subView?.type === 'ALBUM') {
      if (res?.ok) M.subView = { type: 'ALBUM', title: res.album?.title || title, loading: false, album: res.album, tracks: res.tracks || [] };
      else { M.subView.loading = false; showToast(res?.error || 'Альбом не найден'); }
      renderMain();
    }
  } catch { if (M.subView) { M.subView.loading = false; renderMain(); } }
}

function openMixAsAlbum(title, tracks, subtitle = '', fixedIcon = '') {
  const cov = fixedIcon ? '' : ((tracks || []).find((t) => t?.coverUrl)?.coverUrl || '');
  pushSub({
    type: 'ALBUM',
    title,
    loading: false,
    isVirtual: true,
    fixedIcon: fixedIcon || '',
    album: { id: '', title, artist: subtitle || `${(tracks || []).length} треков`, year: '', coverUrl: cov },
    tracks: tracks || [],
  });
}

async function openTrackWave(seed) {
  if (!seed) return;
  pushSub({ type: 'WAVE', title: `Волна по треку · ${seed.title}`, seed, loading: true, tracks: [] });
  try {
    const res = await window.qusaBridge.musicAppWave(seed);
    if (M.subView?.type === 'WAVE') {
      const list = rankMixTracks([seed, ...(res?.tracks || [])], M.lib, 'MY_MIX');
      M.subView = { type: 'WAVE', title: `Волна по треку · ${seed.title}`, seed, loading: false, tracks: list };
      renderMain();
      if (list.length) playQueue(list, 0);
    }
  } catch { if (M.subView) { M.subView.loading = false; renderMain(); } }
}

function openPlaylist(name) {
  pushSub({ type: 'PLAYLIST', title: name, name, loading: false, tracks: M.lib.playlists?.[name] || [] });
}

function renderListHtml(tracks, startNum = 1, showSourceBadge = false) {
  if (!Array.isArray(tracks) || !tracks.length) return '<div style="padding:18px 4px;color:rgba(203,213,225,0.65);font-size:13px;">Список пуст</div>';
  return '<div class="qma-list">' + tracks.map((t, i) => {
    const cur = M.currentTrack?.id === t.id;
    const lk = isFav(t.id);
    const dl = isDl(t.id);
    const cov = t.coverUrl ? `<img src="${esc(t.coverUrl)}" loading="lazy" />` : IC.note;
    const srcMeta = showSourceBadge ? getSearchSourceMeta(t.source) : null;
    const srcBadge = srcMeta ? `<span class="qma-row-src-badge" title="${esc(srcMeta.name)}">${srcMeta.svg}</span>` : '';
    return `
      <div class="qma-row${cur ? ' playing' : ''}" data-idx="${i}" data-tr-id="${esc(t.id)}">
        <div style="font-size:12px;color:rgba(203,213,225,0.6);text-align:center;font-weight:700;">${startNum + i}</div>
        <div class="qma-cov-44">${cov}</div>
        <div class="qma-r-info">
          <div class="qma-r-title">${esc(t.title)}</div>
          <div class="qma-r-artist-row">
            ${srcBadge}${explicitBadgeHtml(t)}
            <span class="qma-r-artist" data-art="${esc(t.artistId || t.artist)}">${esc(t.artist)}</span>
          </div>
        </div>
        <div class="qma-r-dur">${esc(t.duration || '--:--')}</div>
        <button type="button" class="qma-ib${lk ? ' liked' : ''}" data-a="like" title="Любимые">${lk ? IC.heartFill : IC.heart}</button>
        <button type="button" class="qma-ib${dl ? ' on' : ''}" data-a="dl" title="${dl ? 'Скачано' : 'Скачать'}">${renderDlIconHtml(t.id)}</button>
        <button type="button" class="qma-ib" data-a="dots" title="Ещё">${IC.dotsV}</button>
      </div>
    `;
  }).join('') + '</div>';
}

const hoverPrewarmAt = new Map();
const preResolvedAt = new Map();
let hoverPrewarmTimer = null;
function scheduleHoverPrewarm(tr) {
  if (!tr?.id || !window.qusaBridge?.musicAppResolve) return;
  const last = hoverPrewarmAt.get(tr.id) || 0;
  if (Date.now() - last < 90000) return;
  if (hoverPrewarmTimer) clearTimeout(hoverPrewarmTimer);
  hoverPrewarmTimer = setTimeout(() => {
    hoverPrewarmTimer = null;
    hoverPrewarmAt.set(tr.id, Date.now());
    // Pre-resolve URL ONLY after hovering 320ms (never fires on quick mouse sweeps, 0 audio bytes)
    window.qusaBridge.musicAppResolve({ track: tr, forceRefresh: false, preResolveOnly: true }).catch(() => {});
  }, 320);
}

function bindListEvents(root, tracks, plName = '', queueOverride = null, offset = 0, directQueue = false) {
  if (!root) return;
  root.querySelectorAll('.qma-row').forEach((row) => {
    const idx = parseInt(row.getAttribute('data-idx'), 10);
    const tr = tracks[idx];
    if (!tr) return;
    row.addEventListener('mouseenter', () => scheduleHoverPrewarm(tr));
    row.addEventListener('mouseleave', () => { if (hoverPrewarmTimer) { clearTimeout(hoverPrewarmTimer); hoverPrewarmTimer = null; } });
    row.addEventListener('click', (e) => {
      const ab = e.target.closest('[data-a]');
      if (ab) {
        e.stopPropagation();
        const a = ab.getAttribute('data-a');
        if (a === 'like') toggleFav(tr);
        else if (a === 'dl') downloadTrack(tr);
        else if (a === 'dots') openCtx(tr, ab, plName);
        return;
      }
      const ar = e.target.closest('[data-art]');
      if (ar) { e.stopPropagation(); openArtist(ar.getAttribute('data-art') || tr.artist); return; }
      if (directQueue) {
        const targetIdx = offset + idx;
        if (targetIdx >= 0 && targetIdx < M.queue.length && M.queue[targetIdx]?.id === tr.id) {
          startAtIdx(targetIdx);
        } else {
          const foundIdx = M.queue.findIndex((x) => x.id === tr.id);
          if (foundIdx >= 0) startAtIdx(foundIdx);
          else playQueue(tracks, idx);
        }
        return;
      }
      playQueue(queueOverride || tracks, offset + idx);
    });
    row.addEventListener('contextmenu', (e) => {
      e.preventDefault(); e.stopPropagation();
      openCtx(tr, { getBoundingClientRect: () => ({ left: e.clientX, bottom: e.clientY }) }, plName);
    });
  });
}

let ctxTrack = null;
let ctxPl = '';
let ctxAnchorEl = null;
function openCtx(tr, anchor, plName = '') {
  const m = document.getElementById('qusa-music-ctx');
  if (!m) return;
  // Second click on the same 3-dots button closes the menu!
  if (m.classList.contains('open') && anchor && anchor instanceof Element && ctxAnchorEl === anchor) {
    closeCtx();
    return;
  }
  ctxTrack = tr; ctxPl = plName || ''; ctxAnchorEl = (anchor instanceof Element) ? anchor : null;
  const r = anchor.getBoundingClientRect();
  const dl = isDl(tr.id), seeded = isTasteSeed(tr.id);
  const isCur = Boolean(M.currentTrack && tr?.id && M.currentTrack.id === tr.id);
  m.innerHTML = `
    ${isCur ? '' : `
      <button type="button" data-c="next">${IC.next}<span>Следующим</span></button>
      <button type="button" data-c="queue">${IC.queue}<span>В очередь</span></button>
    `}
    <button type="button" data-c="wave">${IC.wave}<span>Волна по треку</span></button>
    <button type="button" data-c="seed">${IC.star}<span>${seeded ? 'Убрать из ориентиров вкуса' : 'Больше такого (во вкус)'}</span></button>
    <button type="button" data-c="pl">${IC.plus}<span>В плейлист…</span></button>
    <button type="button" data-c="art">${IC.search}<span>Перейти к артисту</span></button>
    <button type="button" data-c="dl">${dl ? IC.trash : IC.dl}<span>${dl ? 'Удалить офлайн-файл' : 'Скачать'}</span></button>
    ${ctxPl ? `<button type="button" data-c="rm-pl" style="color:#fca5a5;">${IC.x}<span>Убрать из «${esc(ctxPl)}»</span></button>` : ''}
    <button type="button" data-c="dislike" style="color:#fca5a5;">${IC.ban}<span>Не интересно</span></button>
  `;
  m.classList.add('open');
  m.style.left = `${Math.min(window.innerWidth - 224, Math.max(10, r.left - 110))}px`;
  m.style.top = `${Math.min(window.innerHeight - 310, Math.max(10, r.bottom + 6))}px`;
}

function closeCtx() {
  ctxAnchorEl = null;
  document.getElementById('qusa-music-ctx')?.classList.remove('open');
}

function openPlaylistModal(tr) {
  let modal = document.getElementById('qusa-music-modal');
  if (!modal) {
    mountShell();
    modal = document.getElementById('qusa-music-modal');
  }
  if (!modal) return;
  modal.style.zIndex = '2147483635';
  const box = modal.querySelector('.qma-mbox');
  const names = Object.keys(M.lib.playlists || {});
  const selected = new Set(
    tr ? names.filter((n) => (M.lib.playlists[n] || []).some((x) => x.id === tr.id)) : []
  );

  const renderModalInner = () => {
    const curNames = Object.keys(M.lib.playlists || {});
    box.innerHTML = `
      <div style="font-size:15.5px;font-weight:800;margin-bottom:12px;">${tr ? `Добавить в плейлисты` : 'Создать плейлист'}</div>
      ${tr ? `<div style="font-size:12px;color:rgba(203,213,225,0.72);margin:-6px 0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(tr.title)} — ${esc(tr.artist || '')}</div>` : ''}
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <input type="text" id="qma-pl-new" class="qma-inp" style="flex:1;" placeholder="Новый плейлист…" />
        <button type="button" class="qma-btn primary" id="qma-pl-add">Создать</button>
      </div>
      ${tr && curNames.length ? `
        <div style="display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;margin-bottom:14px;">
          ${curNames.map((n) => `
            <label class="qma-pl-chk-row">
              <span class="qma-pl-chk-left">
                <input type="checkbox" data-pl-chk="${esc(n)}" ${selected.has(n) ? 'checked' : ''} />
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(n)}</span>
              </span>
              <span style="font-size:12px;opacity:.65;flex-shrink:0;">${(M.lib.playlists[n] || []).length}</span>
            </label>
          `).join('')}
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" class="qma-btn" id="qma-pl-cancel">Отмена</button>
          <button type="button" class="qma-btn primary" id="qma-pl-done">Готово</button>
        </div>
      ` : ''}
    `;

    box.querySelector('#qma-pl-add')?.addEventListener('click', () => {
      const val = (box.querySelector('#qma-pl-new')?.value || '').trim();
      if (!val) return;
      if (!M.lib.playlists) M.lib.playlists = {};
      if (!M.lib.playlists[val]) M.lib.playlists[val] = [];
      if (tr) {
        selected.add(val);
        if (!M.lib.playlists[val].some((x) => x.id === tr.id)) M.lib.playlists[val].unshift(tr);
        scheduleSave();
        renderModalInner();
        showToast(`Создан плейлист «${val}»`);
      } else {
        scheduleSave();
        modal.classList.remove('open');
        showToast(`Создан плейлист «${val}»`);
        if (M.open && M.tab !== 'SEARCH') renderMain();
      }
    });

    box.querySelectorAll('[data-pl-chk]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const n = chk.getAttribute('data-pl-chk');
        if (chk.checked) selected.add(n); else selected.delete(n);
      });
    });

    box.querySelector('#qma-pl-cancel')?.addEventListener('click', () => modal.classList.remove('open'));
    box.querySelector('#qma-pl-done')?.addEventListener('click', () => {
      if (tr) {
        let addedCount = 0;
        for (const n of Object.keys(M.lib.playlists || {})) {
          const arr = [...(M.lib.playlists[n] || [])];
          const has = arr.some((x) => x.id === tr.id);
          if (selected.has(n) && !has) { arr.unshift(tr); M.lib.playlists[n] = arr; addedCount++; }
          else if (!selected.has(n) && has) { M.lib.playlists[n] = arr.filter((x) => x.id !== tr.id); }
        }
        scheduleSave();
        pushToTopIsland();
        showToast(addedCount > 0 ? `Сохранено в плейлисты (${selected.size})` : 'Плейлисты обновлены');
      }
      modal.classList.remove('open');
      if (M.open && M.tab !== 'SEARCH') renderMain();
    });
  };

  renderModalInner();
  modal.classList.add('open');
}

// --- SubViews (Artist / Album / Virtual Album Mix / Playlist / Wave) ---
function renderSubView(host, sv) {
  if (sv.loading) {
    host.innerHTML = `<button type="button" class="qma-btn" id="qma-back">${IC.back} Назад</button><div style="margin-top:24px;color:rgba(203,213,225,0.7);">Загрузка…</div>`;
    host.querySelector('#qma-back')?.addEventListener('click', popSub);
    return;
  }
  if (sv.type === 'ARTIST') {
    const ar = sv.artist || { id: sv.title, name: sv.title, avatarUrl: '' };
    const subbed = (M.lib.subscriptions || []).some((x) => x.id === ar.id || normKey(x.name) === normKey(ar.name));
    host.innerHTML = `
      <div style="margin-bottom:16px;"><button type="button" class="qma-btn" id="qma-back">${IC.back} Назад</button></div>
      <div class="qma-glass-box" style="max-width:none;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:18px;">
          ${ar.avatarUrl ? `<img src="${esc(ar.avatarUrl)}" style="width:94px;height:94px;border-radius:50%;object-fit:cover;" />` : ''}
          <div>
            <div style="font-size:12px;color:rgba(203,213,225,0.7);">Исполнитель</div>
            <h2 style="margin:2px 0 0;font-size:28px;font-weight:900;">${esc(ar.name)}</h2>
          </div>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="qma-mix-play-btn" id="qma-sv-play">${IC.play} Играть</button>
          <button type="button" class="qma-btn" id="qma-sv-sub">${subbed ? IC.check : IC.plus} ${subbed ? 'В подписках' : 'Подписаться'}</button>
        </div>
      </div>
      <div class="qma-sec-title">Популярные треки</div>
      ${renderListHtml(sv.tracks || [])}
      ${(sv.albums || []).length ? `
        <div class="qma-sec-title">Альбомы</div>
        <div class="qma-hstrip">${sv.albums.map((a) => `<div class="qma-card" data-alb="${esc(a.id)}" data-at="${esc(a.title)}"><img src="${esc(a.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(a.title)}</div><div class="qma-cs">${esc(a.year || '')}</div></div>`).join('')}</div>
      ` : ''}
      ${(sv.singles || []).length ? `
        <div class="qma-sec-title">Синглы и EP</div>
        <div class="qma-hstrip">${sv.singles.map((a) => `<div class="qma-card" data-alb="${esc(a.id)}" data-at="${esc(a.title)}"><img src="${esc(a.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(a.title)}</div><div class="qma-cs">${esc(a.year || '')}</div></div>`).join('')}</div>
      ` : ''}
      ${(sv.collaborations || []).length ? `
        <div class="qma-sec-title">Коллаборации</div>
        <div class="qma-hstrip">${sv.collaborations.map((a) => `<div class="qma-card" data-alb="${esc(a.id)}" data-at="${esc(a.title)}"><img src="${esc(a.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(a.title)}</div><div class="qma-cs">${esc(a.artist || a.year || '')}</div></div>`).join('')}</div>
      ` : ''}
      ${(sv.related || []).length ? `
        <div class="qma-sec-title">Похожие артисты</div>
        <div class="qma-hstrip">${sv.related.map((r) => `<div class="qma-card" data-ar="${esc(r.id || r.name)}"><img class="round" src="${esc(r.avatarUrl)}" loading="lazy" /><div class="qma-ct" style="text-align:center;">${esc(r.name)}</div></div>`).join('')}</div>
      ` : ''}
    `;
    host.querySelector('#qma-back')?.addEventListener('click', popSub);
    host.querySelector('#qma-sv-play')?.addEventListener('click', () => playQueue(sv.tracks || [], 0));
    host.querySelector('#qma-sv-sub')?.addEventListener('click', () => {
      const subs = [...(M.lib.subscriptions || [])];
      const idx = subs.findIndex((x) => x.id === ar.id || normKey(x.name) === normKey(ar.name));
      if (idx >= 0) { subs.splice(idx, 1); showToast(`Отписался от ${ar.name}`); }
      else { subs.unshift({ id: ar.id, name: ar.name, avatarUrl: ar.avatarUrl || '' }); showToast(`Подписка на ${ar.name}`); }
      M.lib.subscriptions = subs; M.home.loaded = false; scheduleSave(); renderMain();
    });
    bindListEvents(host, sv.tracks || []);
    host.querySelectorAll('[data-alb]').forEach((el) => el.addEventListener('click', () => openAlbum(el.getAttribute('data-alb'), el.getAttribute('data-at'))));
    host.querySelectorAll('[data-ar]').forEach((el) => el.addEventListener('click', () => openArtist(el.getAttribute('data-ar'))));
    return;
  }

  if (sv.type === 'ALBUM') {
    const al = sv.album || { id: '', title: sv.title, artist: '', year: '', coverUrl: '' };
    const saved = al.id && (M.lib.savedAlbums || []).some((x) => x.id === al.id);
    const fixedCoverHtml = sv.fixedIcon === 'favorites'
      ? `<div class="qma-lib-sq accent-tint" style="width:108px;height:108px;margin:0;border-radius:18px;flex-shrink:0;">${IC.heart}</div>`
      : (sv.fixedIcon === 'downloads'
        ? `<div class="qma-lib-sq accent-tint" style="width:108px;height:108px;margin:0;border-radius:18px;flex-shrink:0;">${IC.dl}</div>`
        : (al.coverUrl ? `<img src="${esc(al.coverUrl)}" style="width:108px;height:108px;border-radius:16px;object-fit:cover;flex-shrink:0;" />` : ''));
    host.innerHTML = `
      <div style="margin-bottom:16px;"><button type="button" class="qma-btn" id="qma-back">${IC.back} Назад</button></div>
      <div class="qma-glass-box" style="max-width:none;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:18px;">
          ${fixedCoverHtml}
          <div>
            <div style="font-size:12px;color:rgba(203,213,225,0.7);">${sv.isVirtual ? 'Подборка треков' : `Альбом ${al.year ? `· ${esc(al.year)}` : ''}`}</div>
            <h2 style="margin:3px 0 4px;font-size:26px;font-weight:900;">${esc(al.title)}</h2>
            <div style="font-size:13px;color:rgba(203,213,225,0.8);cursor:pointer;" id="qma-al-art">${esc(al.artist)}</div>
          </div>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="qma-mix-play-btn" id="qma-sv-play">${IC.play} Играть</button>
          ${!sv.isVirtual && al.id ? `<button type="button" class="qma-btn" id="qma-sv-save">${saved ? IC.check : IC.plus} ${saved ? 'В медиатеке' : 'Сохранить'}</button>` : ''}
        </div>
      </div>
      ${renderListHtml(sv.tracks || [])}
    `;
    host.querySelector('#qma-back')?.addEventListener('click', popSub);
    host.querySelector('#qma-sv-play')?.addEventListener('click', () => playQueue(sv.tracks || [], 0));
    host.querySelector('#qma-al-art')?.addEventListener('click', () => { if (!sv.isVirtual) openArtist(al.artistId || al.artist); });
    host.querySelector('#qma-sv-save')?.addEventListener('click', () => {
      const list = [...(M.lib.savedAlbums || [])];
      const idx = list.findIndex((x) => x.id === al.id);
      if (idx >= 0) list.splice(idx, 1); else list.unshift(al);
      M.lib.savedAlbums = list; scheduleSave(); renderMain();
    });
    bindListEvents(host, sv.tracks || []);
    return;
  }

  if (sv.type === 'PLAYLIST') {
    const trs = M.lib.playlists?.[sv.name] || [];
    host.innerHTML = `
      <div style="margin-bottom:16px;"><button type="button" class="qma-btn" id="qma-back">${IC.back} Назад</button></div>
      <div class="qma-glass-box" style="max-width:none;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
        <div>
          <div style="font-size:12px;color:rgba(203,213,225,0.7);">Плейлист · ${trs.length} треков</div>
          <h2 style="margin:3px 0 0;font-size:26px;font-weight:900;">${esc(sv.name)}</h2>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="qma-mix-play-btn" id="qma-sv-play">${IC.play} Играть</button>
          <button type="button" class="qma-btn" id="qma-sv-del" style="color:#fca5a5;">${IC.trash} Удалить</button>
        </div>
      </div>
      ${renderListHtml(trs)}
    `;
    host.querySelector('#qma-back')?.addEventListener('click', popSub);
    host.querySelector('#qma-sv-play')?.addEventListener('click', () => playQueue(trs, 0));
    host.querySelector('#qma-sv-del')?.addEventListener('click', () => { delete M.lib.playlists[sv.name]; scheduleSave(); popSub(); showToast('Плейлист удалён'); });
    bindListEvents(host, trs, sv.name);
    return;
  }

  if (sv.type === 'WAVE') {
    host.innerHTML = `
      <div style="margin-bottom:16px;"><button type="button" class="qma-btn" id="qma-back">${IC.back} Назад</button></div>
      <div class="qma-glass-box" style="max-width:none;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
        <div>
          <div style="font-size:12px;color:rgba(203,213,225,0.7);">Волна по треку</div>
          <h2 style="margin:3px 0 0;font-size:26px;font-weight:900;">${esc(sv.seed?.title || sv.title)}</h2>
          <div style="font-size:13px;color:rgba(203,213,225,0.75);">${esc(sv.seed?.artist || '')}</div>
        </div>
        <button type="button" class="qma-mix-play-btn" id="qma-sv-play">${IC.play} Играть</button>
      </div>
      ${renderListHtml(sv.tracks || [])}
    `;
    host.querySelector('#qma-back')?.addEventListener('click', popSub);
    host.querySelector('#qma-sv-play')?.addEventListener('click', () => playQueue(sv.tracks || [], 0));
    bindListEvents(host, sv.tracks || []);
  }
}

// --- 1. HOME SCREEN (Matches Screenshot 1 + Top-100 Yandex Music with Animated Expand!) ---
function renderHome(host) {
  if ((!M.home.loaded || M.home.stale) && !M.home.loading) {
    M.home.loading = true;
    M.home.stale = false;
    window.qusaBridge.musicAppHome().then((res) => {
      M.home.loading = false;
      if (res?.ok) {
        M.home.chartTracks = res.chartTracks || [];
        M.home.forYouTracks = res.forYouTracks || res.recommended || [];
        M.home.discoveryTracks = res.discoveryTracks || [];
        M.home.driveTracks = res.driveTracks || [];
        M.home.chillTracks = res.chillTracks || [];
        M.home.personalized = Boolean(res.personalized);
        M.home.tasteSeedNames = Array.isArray(res.tasteSeedNames) ? res.tasteSeedNames : [];
        M.home.newReleases = res.newReleases || [];
        M.home.favArtistReleases = res.favArtistReleases || [];
        M.home.recommendedAlbums = res.recommendedAlbums || [];
        M.home.recommendedArtists = res.recommendedArtists || [];
        if (M.home.chartTracks.length > 0 || M.home.forYouTracks.length > 0 || M.home.newReleases.length > 0) M.home.loaded = true;
      }
      if (M.open && M.tab === 'HOME' && !M.subView) renderMain();
    }).catch(() => { M.home.loading = false; });
  }

  const vibePool = M.vibe === 'DRIVE'
    ? (M.home.driveTracks?.length ? M.home.driveTracks : M.home.forYouTracks)
    : (M.vibe === 'CHILL'
      ? (M.home.chillTracks?.length ? M.home.chillTracks : M.home.forYouTracks)
      : (M.vibe === 'HITS'
        ? M.home.chartTracks
        : (M.vibe === 'NEW'
          ? (M.home.discoveryTracks?.length ? M.home.discoveryTracks : M.home.forYouTracks)
          : (M.home.forYouTracks.length ? M.home.forYouTracks : M.home.chartTracks))));
  const mixTracks = rankMixTracks(vibePool, M.lib, M.vibe);
  const recentTracks = (M.lib.recentlyPlayed || []).filter((x) => x?.track).map((x) => x.track);
  const top5 = M.home.chartTracks.slice(0, 5);
  const topRest = M.home.chartTracks.slice(5, 100);
  const mixTitle = getTimeMixTitle();
  const seedHint = (M.home.tasteSeedNames || []).slice(0, 3).join(', ');
  const mixSub = M.home.loading && !mixTracks.length
    ? 'Собираем персональный микс…'
    : (M.home.personalized && seedHint
      ? `По твоему вкусу (${seedHint}) · ${mixTracks.length} треков`
      : (M.home.personalized
        ? `Персональный поток · ${mixTracks.length} треков по твоему вкусу`
        : `Послушай или лайкни пару треков — микс подстроится под твой вкус · ${mixTracks.length} треков`));

  host.innerHTML = `
    <div class="qma-pills">
      ${HOME_VIBES.map((v) => `<button type="button" class="qma-pill${M.vibe === v.id ? ' active' : ''}" data-vibe="${v.id}">${v.label}</button>`).join('')}
    </div>

    <div class="qma-mix-hero">
      <div>
        <h1>${mixTitle}</h1>
        <p>${esc(mixSub)}</p>
      </div>
      <div class="qma-mix-btns">
        <button type="button" class="qma-mix-list-btn" id="qma-mix-refresh-btn" title="Обновить микс по вкусу">↻</button>
        <button type="button" class="qma-mix-list-btn" id="qma-mix-album-btn" title="Открыть список микса">${IC.lines3}</button>
        <button type="button" class="qma-mix-play-btn" id="qma-mix-play-btn">${IC.play} Играть</button>
      </div>
    </div>

    <div class="qma-sec-title">Новые релизы</div>
    ${M.home.loading && !M.home.newReleases.length
      ? '<div style="color:rgba(203,213,225,0.6);font-size:13px;padding:6px 0 12px;">Проверяем свежие релизы…</div>'
      : `<div class="qma-hstrip">${M.home.newReleases.map((a) => `<div class="qma-card" data-alb="${esc(a.id)}" data-at="${esc(a.title)}"><img src="${esc(a.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(a.title)}</div><div class="qma-cs">${esc(a.artist || a.year || '')}</div></div>`).join('')}</div>`}

    <div class="qma-sec-title">Новые релизы от любимых артистов</div>
    ${M.home.loading && !(M.home.favArtistReleases || []).length
      ? '<div style="color:rgba(203,213,225,0.6);font-size:13px;padding:6px 0 12px;">Проверяем релизы подписок за последний месяц…</div>'
      : ((M.home.favArtistReleases || []).length
        ? `<div class="qma-hstrip">${M.home.favArtistReleases.map((a) => `<div class="qma-card" data-alb="${esc(a.id)}" data-at="${esc(a.title)}"><img src="${esc(a.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(a.title)}</div><div class="qma-cs">${esc(a.artist || a.year || '')}</div></div>`).join('')}</div>`
        : `<div style="color:rgba(203,213,225,0.6);font-size:13px;padding:4px 0 12px;">${(M.lib.subscriptions || []).length ? 'У артистов из твоих подписок пока нет новых релизов за последний месяц.' : 'Подпишись на любимых артистов — здесь появятся их новые релизы за последний месяц.'}</div>`)}

    <div class="qma-sec-title">Рекомендуемые альбомы</div>
    ${M.home.loading && !M.home.recommendedAlbums.length
      ? '<div style="color:rgba(203,213,225,0.6);font-size:13px;padding:6px 0 12px;">Подбираем альбомы…</div>'
      : `<div class="qma-hstrip">${M.home.recommendedAlbums.map((a) => `<div class="qma-card" data-alb="${esc(a.id)}" data-at="${esc(a.title)}"><img src="${esc(a.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(a.title)}</div><div class="qma-cs">${esc(a.artist || '')}</div></div>`).join('')}</div>`}

    <div class="qma-sec-title">Рекомендуемые артисты</div>
    ${M.home.loading && !M.home.recommendedArtists.length
      ? '<div style="color:rgba(203,213,225,0.6);font-size:13px;padding:6px 0 12px;">Подбираем артистов…</div>'
      : `<div class="qma-hstrip">${M.home.recommendedArtists.map((ar) => `<div class="qma-card" data-ar="${esc(ar.id || ar.name)}"><img class="round" src="${esc(ar.avatarUrl)}" loading="lazy" /><div class="qma-ct" style="text-align:center;">${esc(ar.name)}</div></div>`).join('')}</div>`}

    <div class="qma-sec-title">
      <span>Недавно прослушано</span>
      ${recentTracks.length ? '<button type="button" class="qma-btn" id="qma-rec-clear" style="height:26px;padding:0 10px;font-size:11.5px;opacity:.75;">Очистить</button>' : ''}
    </div>
    ${recentTracks.length ? `
      <div class="qma-hstrip" id="qma-rec-strip">
        ${recentTracks.slice(0, 16).map((t, i) => `
          <div class="qma-card" data-rec-i="${i}">
            ${t.coverUrl ? `<img src="${esc(t.coverUrl)}" loading="lazy" />` : `<div style="aspect-ratio:1/1;border-radius:12px;background:rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;margin-bottom:8px;color:var(--qusa-accent,#f59e0b);">${IC.note}</div>`}
            <div class="qma-ct">${esc(t.title)}</div>
            <div class="qma-cs">${explicitBadgeHtml(t)}${esc(t.artist)}</div>
          </div>
        `).join('')}
      </div>
    ` : '<div style="color:rgba(203,213,225,0.6);font-size:13px;padding:4px 0 12px;">История пока пуста — включи любой трек ниже.</div>'}

    <div class="qma-sec-title">
      <span>Топ-100 Яндекс Музыки</span>
      <span style="font-size:12px;color:rgba(203,213,225,0.65);font-weight:600;">${M.home.chartTracks.length} треков</span>
    </div>
    <div id="qma-top5">${renderListHtml(top5, 1)}</div>
    ${topRest.length ? `
      <div class="qma-top100-extra${M.top100Open ? ' expanded' : ''}" id="qma-top100-extra">
        <div style="margin-top:5px;" id="qma-top-rest">${renderListHtml(topRest, 6)}</div>
      </div>
      <button type="button" class="qma-show-all-btn${M.top100Open ? ' open' : ''}" id="qma-top100-btn">
        <span>${M.top100Open ? 'Свернуть Топ-100' : `Показать все (${M.home.chartTracks.length})`}</span>
        ${IC.chevD}
      </button>
    ` : ''}
  `;

  host.querySelectorAll('[data-vibe]').forEach((b) => b.addEventListener('click', () => { M.vibe = b.getAttribute('data-vibe'); renderMain(); }));
  host.querySelector('#qma-mix-refresh-btn')?.addEventListener('click', () => { M.home.loaded = false; M.home.stale = true; renderMain(); showToast('Обновляю микс по твоему вкусу…'); });
  host.querySelector('#qma-mix-play-btn')?.addEventListener('click', () => { if (mixTracks.length) playQueue(mixTracks, 0); });
  host.querySelector('#qma-mix-album-btn')?.addEventListener('click', () => openMixAsAlbum(mixTitle, mixTracks, mixSub));
  host.querySelectorAll('[data-alb]').forEach((el) => el.addEventListener('click', () => openAlbum(el.getAttribute('data-alb'), el.getAttribute('data-at'))));
  host.querySelectorAll('[data-ar]').forEach((el) => el.addEventListener('click', () => openArtist(el.getAttribute('data-ar'))));
  host.querySelectorAll('[data-rec-i]').forEach((el) => el.addEventListener('click', () => playQueue(recentTracks, parseInt(el.getAttribute('data-rec-i'), 10))));
  host.querySelector('#qma-rec-clear')?.addEventListener('click', () => { M.lib.recentlyPlayed = []; scheduleSave(); renderMain(); showToast('История очищена'); });

  bindListEvents(host.querySelector('#qma-top5'), top5, '', M.home.chartTracks, 0);
  bindListEvents(host.querySelector('#qma-top-rest'), topRest, '', M.home.chartTracks, 5);
  host.querySelector('#qma-top100-btn')?.addEventListener('click', (e) => {
    M.top100Open = !M.top100Open;
    const extra = host.querySelector('#qma-top100-extra');
    const btn = e.currentTarget;
    extra?.classList.toggle('expanded', M.top100Open);
    btn.classList.toggle('open', M.top100Open);
    const sp = btn.querySelector('span');
    if (sp) sp.textContent = M.top100Open ? 'Свернуть Топ-100' : `Показать все (${M.home.chartTracks.length})`;
  });
}

function getTrackArtistsList(tr) {
  if (!tr) return [];
  if (Array.isArray(tr.artistsList) && tr.artistsList.length > 0) return tr.artistsList;
  const names = splitArtists(tr.artist || '');
  return names.map((name, i) => ({
    id: i === 0 ? (tr.artistId || '') : '',
    name,
    avatarUrl: i === 0 ? (tr.artistAvatar || tr.coverUrl || '') : '',
  }));
}

function closeArtistsPopover() {
  document.getElementById('qusa-music-artists-pop')?.classList.remove('open');
}

function openArtistsPopover(tr, anchorEl) {
  const pop = document.getElementById('qusa-music-artists-pop');
  if (!pop || !tr) return;
  const list = getTrackArtistsList(tr);
  if (!list.length) return;
  pop.innerHTML = list.map((ar, i) => `
    <button type="button" class="qma-ap-item" data-ap-idx="${i}">
      <span class="qma-ap-av">${ar.avatarUrl ? `<img src="${esc(ar.avatarUrl)}" />` : IC.note}</span>
      <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(ar.name)}</span>
    </button>
  `).join('');
  pop.querySelectorAll('[data-ap-idx]').forEach((b) => {
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const ar = list[parseInt(b.getAttribute('data-ap-idx'), 10)];
      closeArtistsPopover();
      if (ar) openArtist(ar.id || ar.name);
    });
  });
  const r = anchorEl.getBoundingClientRect();
  pop.classList.add('open');
  const pw = pop.offsetWidth || 230;
  const ph = pop.offsetHeight || 120;
  const lx = Math.max(12, Math.min(window.innerWidth - pw - 12, r.left));
  const ly = (r.bottom + ph + 12 > window.innerHeight) ? Math.max(12, r.top - ph - 6) : (r.bottom + 6);
  pop.style.left = `${Math.round(lx)}px`;
  pop.style.top = `${Math.round(ly)}px`;
}

function applyMarquee(el, text) {
  if (!el) return;
  const clean = String(text || '');
  if (el.getAttribute('data-mq-txt') === clean && el.querySelector('.qma-mq-track')) return;
  el.setAttribute('data-mq-txt', clean);
  el.classList.add('qma-mq-wrap');
  el.classList.remove('scrolling');
  el.innerHTML = `<span class="qma-mq-track"><span>${esc(clean)}</span></span>`;
  requestAnimationFrame(() => {
    if (!el.isConnected) return;
    const track = el.querySelector('.qma-mq-track');
    if (!track) return;
    const boxW = el.clientWidth || 0;
    const txtW = track.scrollWidth || 0;
    if (boxW > 20 && txtW > boxW + 4) {
      track.innerHTML = `<span>${esc(clean)}</span><span class="qma-mq-dup">${esc(clean)}</span>`;
      const dur = Math.max(7.5, Math.min(26, (txtW + 36) / 36));
      el.style.setProperty('--qma-mq-dur', `${dur.toFixed(1)}s`);
      el.classList.add('scrolling');
    }
  });
}

function syncRangePct(inp) {
  if (!inp) return;
  const min = Number(inp.min || 0), max = Number(inp.max || 100), val = Number(inp.value || 0);
  const pct = max > min ? Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)) : 0;
  inp.style.setProperty('--qma-pct', `${pct.toFixed(1)}%`);
}

function closeEqPopover() {
  document.getElementById('qusa-music-eq-pop')?.classList.remove('open');
  document.getElementById('qma-p-eq')?.classList.remove('on');
}

function openEqPopover(anchorEl) {
  const pop = document.getElementById('qusa-music-eq-pop');
  if (!pop || !anchorEl) return;
  if (pop.classList.contains('open')) { closeEqPopover(); return; }
  let addingCustom = false;
  const renderEqInner = () => {
    const customMap = M.lib.customEqPresets || {};
    const builtInKeys = Object.keys(M.builtInEqPresets || {});
    const customKeys = Object.keys(customMap);
    const revPct = Math.max(0, Math.min(100, Math.round(Number(M.lib.reverb) || 0)));
    const spMode = (M.lib.spatialMode === '8d' || M.lib.spatialMode === '16d') ? M.lib.spatialMode : 'normal';
    const pctTicks = [0, 25, 50, 75, 100];
    pop.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:13.5px;font-weight:800;">Эквалайзер</span>
        <button type="button" class="qma-ib" id="qma-eq-close" title="Закрыть">${IC.x}</button>
      </div>
      <div class="qma-pills" style="margin-bottom:2px;gap:6px;align-items:center;">
        <button type="button" class="qma-eq-add-btn${addingCustom ? ' open' : ''}" id="qma-eq-add" title="Добавить свой эквалайзер">+</button>
        ${builtInKeys.map((n) => `<button type="button" class="qma-pill${M.lib.eqPreset === n ? ' active' : ''}" data-ep="${esc(n)}" style="height:27px;padding:0 10px;font-size:11.5px;">${esc(n)}</button>`).join('')}
        ${customKeys.map((n) => `<button type="button" class="qma-pill qma-pill-custom${M.lib.eqPreset === n ? ' active' : ''}" data-ep="${esc(n)}" data-custom="1" style="height:27px;padding:0 10px;font-size:11.5px;"><span>${esc(n)}</span><span class="qma-pill-del" data-del-ep="${esc(n)}" title="Удалить пресет">×</span></button>`).join('')}
      </div>
      ${addingCustom ? `
        <div class="qma-eq-add-row">
          <input type="text" id="qma-eq-new-name" maxlength="28" placeholder="Название эквалайзера (Enter)" />
          <button type="button" class="qma-eq-add-ok" id="qma-eq-new-ok">ОК</button>
        </div>
      ` : ''}
      <div class="qma-eq-box">
        ${EQ_FREQS.map((_, i) => {
          const v = Number(M.lib.eqBands?.[i] || 0);
          return `<div class="qma-eq-col"><span style="font-size:10.5px;font-weight:700;color:var(--qusa-accent,#f59e0b);" id="qma-ev-${i}">${v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1)}</span><div class="qma-eq-vwrap"><input type="range" class="qma-eq-vsl" min="-12" max="12" step="0.5" value="${v}" data-ei="${i}" /></div><span style="font-size:10.5px;color:rgba(203,213,225,0.7);">${EQ_LABELS[i]}</span></div>`;
        }).join('')}
      </div>
      <div class="qma-eq-fx-card">
        <div class="qma-eq-fx-head">
          <span class="qma-eq-fx-title">Реверб</span>
          <span class="qma-eq-fx-val" id="qma-eq-rev-val">${revPct}%</span>
        </div>
        <input type="range" id="qma-eq-reverb" min="0" max="100" step="1" value="${revPct}" />
        <div class="qma-eq-pct-strip">
          ${pctTicks.map((t) => `<button type="button" class="qma-eq-pct-tick${revPct === t ? ' active' : ''}" data-rv="${t}">${t}%</button>`).join('')}
        </div>
        <div class="qma-spatial-wrap">
          <span class="qma-eq-fx-title" style="font-size:11.5px;color:rgba(203,213,225,0.78);">Режим звука</span>
          <div class="qma-spatial-seg" role="group" aria-label="Режим звука">
            <button type="button" class="qma-spatial-btn${spMode === 'normal' ? ' active' : ''}" data-spatial="normal">Обычный</button>
            <button type="button" class="qma-spatial-btn${spMode === '8d' ? ' active' : ''}" data-spatial="8d">8D</button>
            <button type="button" class="qma-spatial-btn${spMode === '16d' ? ' active' : ''}" data-spatial="16d">16D</button>
          </div>
        </div>
      </div>
      <label style="display:inline-flex;align-items:center;gap:8px;font-size:12px;color:rgba(226,232,240,0.85);cursor:pointer;">
        <input type="checkbox" id="qma-eq-pitch" ${M.lib.preservesPitch ? 'checked' : ''} /> Сохранять тональность (если выкл — Slowed / Speed Up)
      </label>
    `;
    pop.querySelector('#qma-eq-close')?.addEventListener('click', closeEqPopover);
    pop.querySelector('#qma-eq-add')?.addEventListener('click', () => {
      addingCustom = !addingCustom;
      renderEqInner();
      if (addingCustom) {
        const inp = pop.querySelector('#qma-eq-new-name');
        if (inp) { inp.focus(); inp.select(); }
      }
    });
    const saveNewPreset = () => {
      const inp = pop.querySelector('#qma-eq-new-name');
      const name = String(inp?.value || '').trim();
      if (!name) { inp?.focus(); return; }
      if (!M.lib.customEqPresets || typeof M.lib.customEqPresets !== 'object') M.lib.customEqPresets = {};
      M.lib.customEqPresets[name] = {
        bands: [...(M.lib.eqBands || [0, 0, 0, 0, 0, 0])],
        reverb: Math.max(0, Math.min(100, Math.round(Number(M.lib.reverb) || 0))),
        spatialMode: (M.lib.spatialMode === '8d' || M.lib.spatialMode === '16d') ? M.lib.spatialMode : 'normal',
      };
      M.lib.eqPreset = name;
      scheduleSave();
      addingCustom = false;
      renderEqInner();
      showToast(`Эквалайзер «${name}» сохранён`);
    };
    const newInp = pop.querySelector('#qma-eq-new-name');
    if (newInp) {
      newInp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); saveNewPreset(); }
        else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); addingCustom = false; renderEqInner(); }
      });
    }
    pop.querySelector('#qma-eq-new-ok')?.addEventListener('click', saveNewPreset);
    pop.querySelectorAll('[data-del-ep]').forEach((delBtn) => delBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const delName = delBtn.getAttribute('data-del-ep');
      if (delName && M.lib.customEqPresets && Object.prototype.hasOwnProperty.call(M.lib.customEqPresets, delName)) {
        delete M.lib.customEqPresets[delName];
        if (M.lib.eqPreset === delName) M.lib.eqPreset = 'Свой';
        scheduleSave();
        renderEqInner();
      }
    }));
    pop.querySelectorAll('[data-ep]').forEach((b) => b.addEventListener('click', () => {
      const name = b.getAttribute('data-ep');
      const isCustom = b.getAttribute('data-custom') === '1';
      const entry = isCustom ? (M.lib.customEqPresets || {})[name] : (M.builtInEqPresets || {})[name];
      if (!entry) return;
      if (Array.isArray(entry)) {
        applyEq(entry, name);
      } else if (entry && typeof entry === 'object') {
        applyEq(Array.isArray(entry.bands) ? entry.bands : [0, 0, 0, 0, 0, 0], name);
        if (typeof entry.reverb === 'number') applyReverb(entry.reverb);
        if (entry.spatialMode) applySpatialMode(entry.spatialMode);
      }
      renderEqInner();
    }));
    pop.querySelectorAll('[data-ei]').forEach((inp) => {
      syncRangePct(inp);
      inp.addEventListener('input', () => {
        syncRangePct(inp);
        const i = parseInt(inp.getAttribute('data-ei'), 10), v = parseFloat(inp.value) || 0;
        const next = [...(M.lib.eqBands || [0, 0, 0, 0, 0, 0])]; next[i] = v; applyEq(next, 'Свой');
        const l = pop.querySelector(`#qma-ev-${i}`); if (l) l.textContent = v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1);
      });
    });
    const revSl = pop.querySelector('#qma-eq-reverb');
    const revValEl = pop.querySelector('#qma-eq-rev-val');
    const updateRevTicks = (val) => {
      pop.querySelectorAll('[data-rv]').forEach((tb) => {
        tb.classList.toggle('active', parseInt(tb.getAttribute('data-rv'), 10) === val);
      });
    };
    if (revSl) {
      syncRangePct(revSl);
      revSl.addEventListener('input', () => {
        syncRangePct(revSl);
        const v = Math.max(0, Math.min(100, Math.round(Number(revSl.value) || 0)));
        if (revValEl) revValEl.textContent = `${v}%`;
        updateRevTicks(v);
        applyReverb(v);
      });
    }
    pop.querySelectorAll('[data-rv]').forEach((tb) => tb.addEventListener('click', () => {
      const v = Math.max(0, Math.min(100, parseInt(tb.getAttribute('data-rv'), 10) || 0));
      if (revSl) { revSl.value = String(v); syncRangePct(revSl); }
      if (revValEl) revValEl.textContent = `${v}%`;
      updateRevTicks(v);
      applyReverb(v);
    }));
    pop.querySelectorAll('[data-spatial]').forEach((sb) => sb.addEventListener('click', () => {
      const m = sb.getAttribute('data-spatial') || 'normal';
      applySpatialMode(m);
      pop.querySelectorAll('[data-spatial]').forEach((x) => x.classList.toggle('active', x.getAttribute('data-spatial') === m));
    }));
    pop.querySelector('#qma-eq-pitch')?.addEventListener('change', (e) => {
      M.lib.preservesPitch = Boolean(e.target.checked);
      applySpeed(M.lib.speed || 1);
    });
  };
  renderEqInner();
  pop.classList.add('open');
  anchorEl.classList.add('on');
  const r = anchorEl.getBoundingClientRect();
  const pw = pop.offsetWidth || 390, ph = pop.offsetHeight || 390;
  const lx = Math.max(12, Math.min(window.innerWidth - pw - 12, r.left - pw / 2 + r.width / 2));
  const ly = Math.max(12, (r.top - ph - 10 > 12) ? (r.top - ph - 10) : Math.min(window.innerHeight - ph - 12, r.bottom + 8));
  pop.style.left = `${Math.round(lx)}px`;
  pop.style.top = `${Math.round(ly)}px`;
}

// --- 2. PLAYER SCREEN (Big Cover + Hover Fullscreen + Smart Right Button + EQ Dropdown + Full-Height Queue) ---
function renderPlayer(host) {
  const tr = M.currentTrack;
  const lk = tr && isFav(tr.id);
  const dlSt = tr ? M.dlAnim[tr.id] : null;
  const dlDone = tr && (dlSt?.phase === 'done' || isDl(tr.id));
  const dlErr = tr && dlSt?.phase === 'error';
  const repMode = M.lib.repeatMode || 'ALL';
  const repIcon = repMode === 'ONE' ? IC.repeatOne : IC.repeat;
  const artistsList = getTrackArtistsList(tr);
  const avList = artistsList.slice(0, 3);
  const spd = Number(M.lib.speed || 1);
  const spdLabel = spd === 1 ? '1.0x' : `${spd.toFixed(2).replace(/0$/, '')}x`;
  const smart = getSmartCoverActionState(tr);
  const rightBtnIcon = smart.mode === 'dislike' ? IC.ban : (smart.inPl ? IC.check : IC.plus);
  const rightBtnClass = smart.mode === 'dislike' ? ' dislike-btn' : (smart.inPl ? ' in-pl' : '');
  const rightBtnTitle = smart.mode === 'dislike'
    ? 'Не интересно'
    : (smart.mode === 'single'
      ? (smart.inPl ? `В плейлисте «${smart.playlistName}»` : `Добавить в «${smart.playlistName}»`)
      : 'Выбрать плейлисты');
  if (M.playerRightTab === 'EQ') M.playerRightTab = 'QUEUE';

  host.innerHTML = `
    <div class="qma-player-grid">
      <div class="qma-p-left">
        <div class="qma-cover-wrap" id="qma-p-cover-wrap">
          ${tr?.coverUrl ? `<img src="${esc(tr.coverUrl)}" />` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.28);">${IC.note}</div>`}
          ${tr ? `<div class="qma-cover-fs-ov" title="Открыть полноэкранный режим"><span class="qma-fs-pill">${IC.expand}</span></div>` : ''}
          <canvas class="qma-cover-viz" id="qma-cover-viz" width="390" height="96"></canvas>
          ${tr ? `
            <button type="button" class="qma-cover-act left${lk ? ' liked' : ''}" id="qma-p-like" title="Любимые">${lk ? IC.heartFill : IC.heart}</button>
            <button type="button" class="qma-cover-act right${rightBtnClass}" id="qma-p-addpl" title="${esc(rightBtnTitle)}">${rightBtnIcon}</button>
          ` : ''}
        </div>

        <div class="qma-p-title" id="qma-p-title" title="${tr?.albumId ? 'Открыть альбом' : ''}"></div>
        <div class="qma-p-artist-row" id="qma-p-artist" title="${artistsList.length === 1 ? 'Открыть профиль артиста' : 'Выбрать исполнителя'}">
          ${explicitBadgeHtml(tr)}
          ${avList.length ? `<span class="qma-p-av-stack">${avList.map((a) => `<img class="qma-p-artist-av" src="${esc(a.avatarUrl || tr?.coverUrl || '')}" />`).join('')}</span>` : ''}
          <span class="qma-p-artist-name">${esc(tr ? tr.artist : 'Выбери трек на главной или в поиске')}</span>
        </div>

        <div class="qma-times">
          <span id="qma-p-cur">${fmtSec(M.position)}</span>
          <span class="qma-buf-lbl${M.buffering ? ' show' : ''}" id="qma-p-buf">Загрузка трека…</span>
          <span id="qma-p-dur">${fmtSec(M.duration || tr?.durationSec || 0)}</span>
        </div>
        <div class="qma-seek-bar" id="qma-p-seek">
          <div class="qma-seek-bg${M.buffering ? ' loading' : ''}" id="qma-p-sbg"><div class="qma-seek-fill" id="qma-p-sfill"></div></div>
          <div class="qma-seek-dot" id="qma-p-sdot" style="left:0%;"></div>
        </div>

        <div class="qma-transport">
          <button type="button" class="qma-tr-btn${M.lib.shuffle ? ' on on-dot' : ' off'}" id="qma-p-shuf" title="Перемешать: ${M.lib.shuffle ? 'Вкл' : 'Выкл'}">${IC.shuffle}</button>
          <button type="button" class="qma-tr-btn on" id="qma-p-prev" title="Предыдущий">${IC.prev}</button>
          <button type="button" class="qma-play-big" id="qma-p-play" title="Пауза / Играть">${M.buffering ? IC.spinner : (M.playing ? IC.pause : IC.play)}</button>
          <button type="button" class="qma-tr-btn on" id="qma-p-next" title="Следующий">${IC.next}</button>
          <button type="button" class="qma-tr-btn${repMode === 'OFF' ? ' off' : ' on'}" id="qma-p-rep" title="Повтор: ${repMode === 'OFF' ? 'Выкл' : (repMode === 'ONE' ? 'Один трек' : 'Альбом / Очередь')}">${repIcon}</button>
        </div>

        <div class="qma-subctrls">
          <button type="button" class="qma-ib" id="qma-p-mute" style="color:var(--qusa-accent,#f59e0b);" title="Звук">${M.muted ? IC.mute : IC.vol}</button>
          <input type="range" class="qma-vol-sl" id="qma-p-vol" min="0" max="1" step="0.01" value="${M.muted ? 0 : (M.lib.volume ?? 0.85)}" />
          <button type="button" class="qma-ib" id="qma-p-dots" title="Меню трека">${IC.dotsV}</button>
          <button type="button" class="qma-ib" id="qma-p-eq" title="Эквалайзер">${IC.eq}</button>
          <button type="button" class="qma-dl-sq${dlDone && !dlErr ? ' done' : ''}${dlErr ? ' err' : ''}" id="qma-p-dl" title="${dlErr ? 'Ошибка скачивания' : (dlDone ? 'Скачано офлайн' : 'Скачать трек')}">${tr ? renderDlIconHtml(tr.id) : IC.dl}</button>
          <button type="button" class="qma-spd-pill${spd !== 1 ? ' active' : ''}" id="qma-p-spd" title="Скорость (Slowed / Speed Up)">${spdLabel}</button>
          <button type="button" class="qma-ib${M.playerRightTab === 'LYRICS' ? ' on' : ''}" id="qma-p-lyr" title="Текст песни">${IC.lyrics}</button>
        </div>
        <div id="qma-p-err" style="margin-top:8px;min-height:16px;font-size:12px;color:#fca5a5;">${M.errorMsg ? esc(M.errorMsg) : ''}</div>
      </div>

      <div class="qma-p-right">
        <div class="qma-pr-head">
          <button type="button" class="qma-pill${M.playerRightTab === 'QUEUE' ? ' active' : ''}" data-prt="QUEUE" style="display:inline-flex;align-items:center;gap:7px;">
            <span>Очередь треков</span><span class="qma-count-chip" style="${M.playerRightTab === 'QUEUE' ? 'background:rgba(0,0,0,0.22);color:#090b10;' : ''}">${M.queue.length}</span>
          </button>
          <button type="button" class="qma-pill${M.playerRightTab === 'LYRICS' ? ' active' : ''}" data-prt="LYRICS">Текст</button>
        </div>

        ${M.playerRightTab === 'QUEUE' ? `<div class="qma-queue-scroll">${renderListHtml(M.queue)}</div>` : ''}

        ${M.playerRightTab === 'LYRICS' ? `
          <div class="qma-lyrics-box" id="qma-lyrics-box">
            ${!tr ? '<div style="color:rgba(203,213,225,0.65);font-size:13px;">Включи трек, чтобы увидеть текст.</div>' :
              (M.lyrics.loading ? '<div style="color:rgba(203,213,225,0.65);font-size:13px;">Загрузка текста…</div>' :
                (M.lyrics.synced.length ? M.lyrics.synced.map((l) => `<div class="qma-lyr" data-lt="${l.time}">${esc(l.text).replace(/(\([^()]*\)|\[[^\[\]]*\])/g, '<span class="qma-lyr-paren">$1</span>')}</div>`).join('') :
                  (M.lyrics.plain ? `<div style="white-space:pre-wrap;line-height:1.65;font-size:14.5px;color:#e2e8f0;">${esc(M.lyrics.plain).replace(/(\([^()]*\)|\[[^\[\]]*\])/g, '<span class="qma-lyr-paren">$1</span>')}</div>` :
                    '<div style="color:rgba(203,213,225,0.65);font-size:13px;">Текст для этого трека не найден.</div>')))}
          </div>
        ` : ''}
      </div>
    </div>
  `;

  applyMarquee(host.querySelector('#qma-p-title'), tr ? tr.title : 'Трек не выбран');
  const volSl = host.querySelector('#qma-p-vol');
  syncRangePct(volSl);

  host.querySelector('#qma-p-cover-wrap')?.addEventListener('click', (e) => {
    if (e.target.closest('.qma-cover-act')) return;
    if (!tr) return;
    pushToTopIsland();
    try { window.__qusaOpenMusicFullscreen && window.__qusaOpenMusicFullscreen(); } catch {}
  });
  host.querySelector('#qma-p-like')?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!tr) return;
    const b = e.currentTarget;
    toggleFav(tr);
    pushToTopIsland();
    const nowLk = isFav(tr.id);
    b.classList.toggle('liked', nowLk);
    b.innerHTML = `<span class="qma-heart-pop">${nowLk ? IC.heartFill : IC.heart}</span>`;
  });
  host.querySelector('#qma-p-addpl')?.addEventListener('click', (e) => { e.stopPropagation(); if (tr) handleSmartPlaylistAction(tr, e.currentTarget); });
  host.querySelector('#qma-p-title')?.addEventListener('click', () => {
    if (!tr) return;
    if (tr.albumId) openAlbum(tr.albumId, tr.album || tr.title);
    else showToast('Альбом для этого трека не найден');
  });
  host.querySelector('#qma-p-artist')?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!tr) return;
    if (artistsList.length <= 1) {
      const a0 = artistsList[0];
      openArtist(a0 ? (a0.id || a0.name) : (tr.artistId || tr.artist));
      return;
    }
    const pop = document.getElementById('qusa-music-artists-pop');
    if (pop?.classList.contains('open')) { closeArtistsPopover(); return; }
    openArtistsPopover(tr, e.currentTarget);
  });
  host.querySelector('#qma-p-seek')?.addEventListener('click', (e) => {
    const d = M.duration || tr?.durationSec || 0;
    if (d <= 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    seekTo(Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width))) * d);
  });
  host.querySelector('#qma-p-shuf')?.addEventListener('click', () => applyShuffleToggle());
  host.querySelector('#qma-p-prev')?.addEventListener('click', (e) => {
    const b = e.currentTarget;
    b.classList.remove('qma-nudge-l'); void b.offsetWidth; b.classList.add('qma-nudge-l');
    playPrev();
  });
  host.querySelector('#qma-p-play')?.addEventListener('click', togglePlay);
  host.querySelector('#qma-p-next')?.addEventListener('click', (e) => {
    const b = e.currentTarget;
    b.classList.remove('qma-nudge-r'); void b.offsetWidth; b.classList.add('qma-nudge-r');
    playNext(false);
  });
  host.querySelector('#qma-p-rep')?.addEventListener('click', (e) => {
    const o = ['OFF', 'ALL', 'ONE'];
    M.lib.repeatMode = o[(o.indexOf(M.lib.repeatMode || 'ALL') + 1) % o.length];
    scheduleSave(); pushToTopIsland();
    const b = e.currentTarget;
    const rm = M.lib.repeatMode;
    b.classList.toggle('off', rm === 'OFF');
    b.classList.toggle('on', rm !== 'OFF');
    b.innerHTML = `<span class="qma-ico-morph">${rm === 'ONE' ? IC.repeatOne : IC.repeat}</span>`;
    b.title = `Повтор: ${rm === 'OFF' ? 'Выкл' : (rm === 'ONE' ? 'Один трек' : 'Альбом / Очередь')}`;
  });
  host.querySelector('#qma-p-mute')?.addEventListener('click', () => {
    M.muted = !M.muted;
    if (M.audio) M.audio.volume = M.muted ? 0 : Number(M.lib.volume ?? 0.85);
    renderMain();
  });
  volSl?.addEventListener('input', (e) => {
    syncRangePct(e.target);
    const v = Math.max(0, Math.min(1, parseFloat(e.target.value) || 0));
    M.lib.volume = v; M.muted = v === 0;
    if (M.audio) M.audio.volume = v;
    scheduleSave();
  });
  host.querySelector('#qma-p-dots')?.addEventListener('click', (e) => { e.stopPropagation(); if (tr) openCtx(tr, e.currentTarget); });
  host.querySelector('#qma-p-eq')?.addEventListener('click', (e) => { e.stopPropagation(); openEqPopover(e.currentTarget); });
  host.querySelector('#qma-p-lyr')?.addEventListener('click', () => { M.playerRightTab = M.playerRightTab === 'LYRICS' ? 'QUEUE' : 'LYRICS'; renderMain(); });
  host.querySelector('#qma-p-dl')?.addEventListener('click', () => { if (tr) downloadTrack(tr); });
  host.querySelector('#qma-p-spd')?.addEventListener('click', () => {
    const o = [1.0, 1.15, 1.25, 1.4, 0.75, 0.85];
    const curIdx = o.indexOf(Number(M.lib.speed || 1));
    const nextSpd = o[(curIdx + 1) % o.length];
    applySpeed(nextSpd);
    const modeTag = nextSpd < 1 ? 'Slowed' : (nextSpd > 1 ? 'Speed Up' : 'Обычная');
    showToast(`Скорость: ${nextSpd}x (${modeTag})`);
    renderMain();
  });
  host.querySelectorAll('[data-prt]').forEach((b) => b.addEventListener('click', () => { M.playerRightTab = b.getAttribute('data-prt'); renderMain(); }));

  if (M.playerRightTab === 'QUEUE') bindListEvents(host, M.queue, '', null, 0, true);
  if (M.playerRightTab === 'LYRICS') host.querySelectorAll('.qma-lyr').forEach((el) => el.addEventListener('click', () => seekTo(parseFloat(el.getAttribute('data-lt')) || 0)));
  updatePlayerLive();
  updateLyricsActive();
}

// --- 3. INSTANT LIVE SEARCH (Multi-Platform Picker: Yandex / YouTube Music / SoundCloud / Deezer) ---
const SEARCH_SOURCES = [
  {
    id: 'yandex',
    name: 'Яндекс Музыка',
    short: 'Яндекс',
    sub: 'Полный каталог, 192/320 kbps',
    svg: '<img src="data:image/png;base64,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" alt="Яндекс Музыка" />',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    short: 'Spotify',
    sub: 'Мировой каталог, альбомы и треки',
    svg: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#1DB954"/><path fill="#0b1116" d="M17.34 10.74c-3.16-1.88-8.38-2.05-11.4-1.13a.88.88 0 0 1-.51-1.69c3.47-1.05 9.23-.85 12.86 1.31a.88.88 0 0 1-.95 1.51Zm-.1 2.91a.73.73 0 0 1-1 .24c-2.64-1.62-6.66-2.09-9.78-1.14a.73.73 0 1 1-.43-1.4c3.56-1.08 8-.56 11.02 1.3.34.21.45.66.24 1Zm-.86 2.8a.58.58 0 0 1-.8.2c-2.3-1.41-5.2-1.73-8.61-.95a.58.58 0 1 1-.26-1.14c3.74-.85 6.95-.49 9.52 1.09.27.17.36.53.15.8Z"/></svg>',
  },
  {
    id: 'youtube',
    name: 'YouTube Music',
    short: 'YT Music',
    sub: 'Клипы, лайвы и редкие треки',
    svg: '<img src="data:image/png;base64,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" alt="YouTube Music" />',
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    short: 'SoundCloud',
    sub: 'Ремиксы, демки и андеграунд',
    svg: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#FF5500"/><g transform="translate(2.4,2.4) scale(0.8)"><path fill="#FFFFFF" d="M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z"/></g></svg>',
  },
  {
    id: 'deezer',
    name: 'Deezer',
    short: 'Deezer',
    sub: 'Зарубежный каталог и альбомы',
    svg: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="6" fill="#121216"/><g transform="translate(3.2,3.2) scale(0.733)"><path fill="#A238FF" d="M.693 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807C.312 4.41 0 5.666 0 7.217s.312 2.808.693 2.808ZM21.038 1.56c-.364 0-.684.805-.91 2.096C19.765 1.446 19.184 0 18.526 0c-.78 0-1.464 2.036-1.784 5-.312-2.158-.788-3.536-1.325-3.536-.745 0-1.386 2.704-1.62 6.472-.442-1.932-1.083-3.145-1.793-3.145s-1.35 1.213-1.793 3.145c-.242-3.76-.874-6.463-1.628-6.463-.537 0-1.013 1.378-1.325 3.535C6.938 2.036 6.262 0 5.474 0c-.658 0-1.247 1.447-1.602 3.665-.217-1.291-.546-2.105-.91-2.105-.675 0-1.221 2.807-1.221 6.272 0 3.466.546 6.273 1.221 6.273.277 0 .537-.476.736-1.273.32 2.928.996 4.938 1.776 4.938.606 0 1.143-1.204 1.507-3.11.251 3.622.875 6.195 1.602 6.195.46 0 .875-1.023 1.187-2.677C10.142 21.6 11 24 12.004 24c1.005 0 1.863-2.4 2.235-5.822.312 1.654.727 2.677 1.186 2.677.728 0 1.352-2.573 1.603-6.195.364 1.906.9 3.11 1.507 3.11.78 0 1.455-2.01 1.775-4.938.208.797.46 1.273.737 1.273.675 0 1.22-2.807 1.22-6.273-.008-3.457-.553-6.272-1.23-6.272ZM23.307 10.024c.381 0 .693-1.256.693-2.807 0-1.55-.312-2.807-.693-2.807-.381 0-.693 1.256-.693 2.807s.312 2.808.693 2.808Z"/></g></svg>',
  },
];

function getSearchSourceMeta(id) {
  return SEARCH_SOURCES.find((s) => s.id === id) || null;
}

function getSelectedSearchSources() {
  const valid = new Set(SEARCH_SOURCES.map((s) => s.id));
  const raw = Array.isArray(M.lib.searchSources) ? M.lib.searchSources : ['yandex'];
  const clean = [...new Set(raw.filter((x) => valid.has(x)))];
  return clean.length ? clean : ['yandex'];
}

function renderSourcePickerBtnInner() {
  const sel = getSelectedSearchSources();
  const metas = sel.map((id) => getSearchSourceMeta(id)).filter(Boolean);
  const stackHtml = `<span class="qma-src-stack">${metas.map((m) => `<span class="qma-src-ico">${m.svg}</span>`).join('')}</span>`;
  const labelHtml = metas.length === 1
    ? `<span>${esc(metas[0].short)}</span>`
    : `<span class="qma-src-cnt">${metas.length}</span>`;
  const chevSvg = '<svg class="qma-src-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
  return `${stackHtml}${labelHtml}${chevSvg}`;
}

function closeSearchSourcePopover() {
  document.getElementById('qusa-music-src-pop')?.classList.remove('open');
  document.getElementById('qma-src-btn')?.classList.remove('open');
}

function openSearchSourcePopover(anchorEl) {
  const pop = document.getElementById('qusa-music-src-pop');
  if (!pop || !anchorEl) return;
  if (pop.classList.contains('open')) { closeSearchSourcePopover(); return; }

  const renderPopInner = () => {
    const sel = getSelectedSearchSources();
    const allSelected = sel.length === SEARCH_SOURCES.length;
    pop.innerHTML = `
      <div class="qma-sp-head">
        <span style="font-size:12.5px;font-weight:800;color:rgba(248,250,252,0.92);">Площадки поиска</span>
        <button type="button" class="qma-sp-all" id="qma-sp-all-btn">${allSelected ? 'Только Яндекс' : 'Выбрать все'}</button>
      </div>
      ${SEARCH_SOURCES.map((src) => {
        const on = sel.includes(src.id);
        return `
          <button type="button" class="qma-sp-item${on ? ' checked' : ''}" data-src-id="${src.id}">
            <span class="qma-sp-ico">${src.svg}</span>
            <span class="qma-sp-txt">
              <div class="qma-sp-name">${esc(src.name)}</div>
              <div class="qma-sp-sub">${esc(src.sub)}</div>
            </span>
            <span class="qma-sp-chk">${IC.check}</span>
          </button>
        `;
      }).join('')}
    `;
    const applyNextSources = (nextArr) => {
      M.lib.searchSources = nextArr;
      scheduleSave();
      const btn = document.getElementById('qma-src-btn');
      if (btn) btn.innerHTML = renderSourcePickerBtnInner();
      renderPopInner();
      if (M.search.query.trim()) triggerInstantSearch(M.search.query);
      else if (M.tab === 'SEARCH' && !M.subView) renderSearchResultsOnly();
    };
    pop.querySelector('#qma-sp-all-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      applyNextSources(allSelected ? ['yandex'] : SEARCH_SOURCES.map((s) => s.id));
    });
    pop.querySelectorAll('[data-src-id]').forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = item.getAttribute('data-src-id');
        const cur = getSelectedSearchSources();
        let next;
        if (cur.includes(id)) {
          if (cur.length <= 1) { showToast('Нужна хотя бы одна площадка'); return; }
          next = cur.filter((x) => x !== id);
        } else {
          next = SEARCH_SOURCES.map((s) => s.id).filter((x) => cur.includes(x) || x === id);
        }
        applyNextSources(next);
      });
    });
  };

  renderPopInner();
  pop.classList.add('open');
  anchorEl.classList.add('open');
  const r = anchorEl.getBoundingClientRect();
  const pw = pop.offsetWidth || 274;
  const ph = pop.offsetHeight || 260;
  const lx = Math.max(12, Math.min(window.innerWidth - pw - 12, r.right - pw));
  const ly = (r.bottom + ph + 12 > window.innerHeight) ? Math.max(12, r.top - ph - 8) : (r.bottom + 8);
  pop.style.left = `${Math.round(lx)}px`;
  pop.style.top = `${Math.round(ly)}px`;
}

function renderSearchResultsOnly() {
  const resHost = document.getElementById('qma-search-results');
  if (!resHost) return;
  const s = M.search;
  const isUrl = /^https?:\/\/(music\.yandex\.|open\.spotify\.com|soundcloud\.com)\//i.test(s.query.trim());
  if (isUrl) {
    resHost.innerHTML = `<div class="qma-glass-box" style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div><b>Импорт по ссылке</b><div style="font-size:12px;color:rgba(203,213,225,0.7);">Яндекс Музыка / Spotify / SoundCloud</div></div><button type="button" class="qma-btn primary" id="qma-imp-go">${IC.link} Импортировать</button></div>`;
    resHost.querySelector('#qma-imp-go')?.addEventListener('click', () => handleImportUrl(s.query.trim()));
    return;
  }
  if (!s.query.trim()) {
    const selNames = getSelectedSearchSources().map((id) => getSearchSourceMeta(id)?.name).filter(Boolean).join(', ');
    resHost.innerHTML = `<div style="color:rgba(203,213,225,0.65);font-size:13px;">Начни печатать — ищу на: <b style="color:#f8fafc;">${esc(selNames)}</b>. Также можно вставить ссылку на плейлист или трек.</div>`;
    return;
  }
  if (s.loading) { resHost.innerHTML = '<div style="color:rgba(203,213,225,0.7);font-size:13px;">Ищем…</div>'; return; }
  const spNoticeHtml = s.spotifyNotice ? `
    <div class="qma-glass-box" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;border-color:rgba(29,185,84,0.35);">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
        <span style="display:inline-flex;width:24px;height:24px;flex-shrink:0;">${getSearchSourceMeta('spotify')?.svg || ''}</span>
        <div style="min-width:0;">
          <div style="font-size:13px;font-weight:700;color:#f8fafc;">Spotify</div>
          <div style="font-size:12px;color:rgba(203,213,225,0.78);">${esc(s.spotifyNotice.message || 'Для поиска по Spotify войди в аккаунт или включи VPN/прокси')}</div>
        </div>
      </div>
      <button type="button" class="qma-btn primary" id="qma-sp-notice-login" style="background:#1DB954;color:#08120c;font-weight:800;border-color:rgba(29,185,84,0.6);">${M.spotifyAuthBusy ? 'Открываю…' : 'Войти в Spotify'}</button>
    </div>
  ` : '';
  const bindSpNoticeBtn = () => {
    resHost.querySelector('#qma-sp-notice-login')?.addEventListener('click', () => triggerSpotifyLogin(true));
  };
  if (!s.tracks.length && !s.artists.length && !s.albums.length) {
    resHost.innerHTML = `${spNoticeHtml}<div style="color:rgba(203,213,225,0.65);font-size:13px;">Ничего не найдено по запросу «${esc(s.query)}»</div>`;
    bindSpNoticeBtn();
    return;
  }

  const trList = M.searchSub === 'ALL' ? s.tracks.slice(0, 14) : s.tracks;
  const showBadges = getSelectedSearchSources().length > 1 || getSelectedSearchSources()[0] !== 'yandex';
  resHost.innerHTML = `
    ${spNoticeHtml}
    <div class="qma-pills">
      ${[['ALL', 'Все'], ['TRACKS', `Треки (${s.tracks.length})`], ['ARTISTS', `Артисты (${s.artists.length})`], ['ALBUMS', `Альбомы (${s.albums.length})`]].map(([id, lbl]) => `
        <button type="button" class="qma-pill${M.searchSub === id ? ' active' : ''}" data-ss="${id}">${lbl}</button>
      `).join('')}
    </div>
    ${M.searchSub === 'ALL' && s.bestResult ? `
      <div class="qma-glass-box" id="qma-best-hit" style="display:flex;align-items:center;justify-content:space-between;gap:14px;cursor:pointer;">
        <div style="display:flex;align-items:center;gap:14px;min-width:0;">
          ${s.bestResult.coverUrl ? `<img src="${esc(s.bestResult.coverUrl)}" style="width:62px;height:62px;border-radius:${s.bestResult.type === 'artist' ? '50%' : '12px'};object-fit:cover;" />` : ''}
          <div><div style="font-size:11.5px;color:rgba(203,213,225,0.65);">Лучший результат</div><div style="font-size:17px;font-weight:800;">${esc(s.bestResult.title)}</div><div style="font-size:12.5px;color:rgba(203,213,225,0.78);">${esc(s.bestResult.subtitle || '')}</div></div>
        </div>
        <button type="button" class="qma-btn primary">${IC.play} Открыть</button>
      </div>
    ` : ''}
    ${(M.searchSub === 'ALL' || M.searchSub === 'TRACKS') && trList.length ? `<div class="qma-sec-title">Треки</div>${renderListHtml(trList, 1, showBadges)}` : ''}
    ${(M.searchSub === 'ALL' || M.searchSub === 'ARTISTS') && s.artists.length ? `<div class="qma-sec-title">Артисты</div><div class="qma-hstrip">${s.artists.map((ar) => `<div class="qma-card" data-ar="${esc(ar.id || ar.name)}"><img class="round" src="${esc(ar.avatarUrl)}" loading="lazy" /><div class="qma-ct" style="text-align:center;">${esc(ar.name)}</div></div>`).join('')}</div>` : ''}
    ${(M.searchSub === 'ALL' || M.searchSub === 'ALBUMS') && s.albums.length ? `<div class="qma-sec-title">Альбомы</div><div class="qma-hstrip">${s.albums.map((al) => `<div class="qma-card" data-alb="${esc(al.id)}" data-at="${esc(al.title)}"><img src="${esc(al.coverUrl)}" loading="lazy" /><div class="qma-ct">${esc(al.title)}</div><div class="qma-cs">${esc(al.artist || al.year || '')}</div></div>`).join('')}</div>` : ''}
  `;

  bindSpNoticeBtn();
  resHost.querySelectorAll('[data-ss]').forEach((b) => b.addEventListener('click', () => { M.searchSub = b.getAttribute('data-ss'); renderSearchResultsOnly(); }));
  resHost.querySelector('#qma-best-hit')?.addEventListener('click', () => {
    const br = s.bestResult;
    if (!br) return;
    if (br.type === 'artist') openArtist(br.id || br.title);
    else if (br.type === 'album') openAlbum(br.id, br.title);
    else if (br.track) playQueue([br.track, ...s.tracks.filter((x) => x.id !== br.track.id)], 0);
  });
  bindListEvents(resHost, trList);
  resHost.querySelectorAll('[data-ar]').forEach((el) => el.addEventListener('click', () => openArtist(el.getAttribute('data-ar'))));
  resHost.querySelectorAll('[data-alb]').forEach((el) => el.addEventListener('click', () => openAlbum(el.getAttribute('data-alb'), el.getAttribute('data-at'))));
  enhanceHStrips(resHost);
}

function triggerInstantSearch(raw) {
  M.search.query = String(raw || '');
  if (M.search.timer) clearTimeout(M.search.timer);
  const trimmed = M.search.query.trim();
  if (!trimmed || /^https?:\/\/(music\.yandex\.|open\.spotify\.com|soundcloud\.com)\//i.test(trimmed)) {
    M.search.loading = false; renderSearchResultsOnly(); return;
  }
  const gen = ++M.search.gen;
  M.search.loading = true;
  renderSearchResultsOnly();
  const sources = getSelectedSearchSources();
  M.search.timer = setTimeout(async () => {
    try {
      const res = await window.qusaBridge.musicAppSearch({ query: trimmed, sources });
      if (gen !== M.search.gen) return;
      M.search.loading = false;
      if (res?.ok) {
        M.search.tracks = res.tracks || []; M.search.artists = res.artists || [];
        M.search.albums = res.albums || []; M.search.bestResult = res.bestResult || null;
        M.search.spotifyNotice = res.spotifyNotice || null;
      }
    } catch { if (gen === M.search.gen) M.search.loading = false; }
    if (M.open && M.tab === 'SEARCH' && !M.subView) renderSearchResultsOnly();
  }, 240);
}

function renderSearch(host) {
  host.innerHTML = `
    <div style="font-size:24px;font-weight:900;margin-bottom:14px;">Поиск</div>
    <div class="qma-search-bar-row">
      <div class="qma-search-wrap">
        <span class="qma-search-ico">${IC.search}</span>
        <input type="text" id="qma-live-search" class="qma-search-inp" placeholder="Трек, артист, альбом или ссылка…" value="${esc(M.search.query)}" autocomplete="off" />
        <button type="button" class="qma-search-clear" id="qma-search-clear" style="display:${M.search.query ? 'inline-flex' : 'none'};">${IC.x}</button>
      </div>
      <button type="button" class="qma-src-btn" id="qma-src-btn" title="Выбрать площадки для поиска">${renderSourcePickerBtnInner()}</button>
    </div>
    <div id="qma-search-results"></div>
  `;
  const inp = host.querySelector('#qma-live-search');
  const clr = host.querySelector('#qma-search-clear');
  const srcBtn = host.querySelector('#qma-src-btn');
  srcBtn?.addEventListener('click', (e) => { e.stopPropagation(); openSearchSourcePopover(e.currentTarget); });
  inp?.addEventListener('input', () => {
    if (clr) clr.style.display = inp.value ? 'inline-flex' : 'none';
    triggerInstantSearch(inp.value);
  });
  clr?.addEventListener('click', () => {
    if (inp) { inp.value = ''; inp.focus(); }
    clr.style.display = 'none';
    M.search.tracks = []; M.search.artists = []; M.search.albums = []; M.search.bestResult = null; M.search.spotifyNotice = null;
    triggerInstantSearch('');
  });
  renderSearchResultsOnly();
  setTimeout(() => { try { inp?.focus(); inp?.setSelectionRange(inp.value.length, inp.value.length); } catch {} }, 20);
}

async function triggerSpotifyLogin(retrySearch = false) {
  if (M.spotifyAuthBusy) return;
  M.spotifyAuthBusy = true;
  if (M.tab === 'SETTINGS') renderMain();
  else if (M.tab === 'SEARCH') renderSearchResultsOnly();
  try {
    const r = await window.qusaBridge.musicAppSpotifyLogin();
    if (r?.ok) {
      M.lib.spotifyConnected = true;
      M.lib.spotifyUserName = r.userName || 'Аккаунт Spotify';
      M.lib.spotifyUserAvatar = r.userAvatar || '';
      M.search.spotifyNotice = null;
      showToast(`Spotify подключён: ${M.lib.spotifyUserName}`);
      if (retrySearch && M.search.query.trim()) {
        triggerInstantSearch(M.search.query);
      }
    } else if (!r?.canceled) {
      showToast(r?.error || 'Не удалось войти в Spotify');
    }
  } catch {
    showToast('Ошибка входа в Spotify');
  } finally {
    M.spotifyAuthBusy = false;
    if (M.tab === 'SETTINGS') renderMain();
    else if (M.tab === 'SEARCH') renderSearchResultsOnly();
  }
}

async function handleImportUrl(url) {
  showToast('Импортирую…');
  try {
    const res = await window.qusaBridge.musicAppImportUrl(url);
    if (!res?.ok || !res.tracks?.length) { showToast(res?.error || 'Не удалось импортировать'); return; }
    if (res.kind === 'track') { playQueue(res.tracks, 0); return; }
    const name = res.name || 'Импорт';
    if (!M.lib.playlists) M.lib.playlists = {};
    M.lib.playlists[name] = res.tracks;
    scheduleSave(); showToast(`Импортировано: «${name}» (${res.tracks.length})`);
    openPlaylist(name);
  } catch { showToast('Ошибка импорта'); }
}

// --- 4. TRACK-BASED TASTE (NO genres — built purely from tracks & artists!) ---
function renderTaste(host) {
  const pool = M.home.forYouTracks.length ? M.home.forYouTracks : M.home.chartTracks;
  const data = buildTrackTasteData(M.lib, pool);
  const seeds = M.lib.tasteTrackSeeds || [];
  const sig = seeds.map((t) => t.id).join(',');

  if (M.tasteSub === 'SIMILAR' && sig !== M.tasteSimilar.seedSig && !M.tasteSimilar.loading) {
    const useSeeds = seeds.length ? seeds : data.tracks.slice(0, 3).map((x) => x.track);
    if (useSeeds.length) {
      M.tasteSimilar.loading = true; M.tasteSimilar.seedSig = sig;
      window.qusaBridge.musicAppSimilar(useSeeds).then((r) => {
        M.tasteSimilar.loading = false;
        M.tasteSimilar.tracks = rankMixTracks(r?.tracks || [], M.lib, 'MY_MIX');
        if (M.open && M.tab === 'TASTE' && M.tasteSub === 'SIMILAR') renderMain();
      }).catch(() => { M.tasteSimilar.loading = false; });
    }
  }

  const dislikedIds = Array.isArray(M.lib.notInterested) ? M.lib.notInterested : [];
  const dislikedMap = M.lib.notInterestedTracks || {};
  const dislikedItems = dislikedIds.map((id) => {
    const tr = dislikedMap[id];
    return tr ? { ...tr, id } : { id, title: `Трек #${id}`, artist: 'Скрыт из рекомендаций', coverUrl: '' };
  });

  host.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
      <div>
        <div style="font-size:24px;font-weight:900;">Мой вкус</div>
        <div style="font-size:12.5px;color:rgba(203,213,225,0.72);">Настраивается по реальным трекам — отмечай ориентиры, чтобы волна подбирала похожее</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="qma-mix-play-btn" id="qma-t-play" style="height:38px;">${IC.play} Играть вкус</button>
        <button type="button" class="qma-btn" id="qma-t-reset">Сбросить</button>
      </div>
    </div>

    <div class="qma-pills">
      <button type="button" class="qma-pill${M.tasteSub === 'TRACKS' ? ' active' : ''}" data-ts="TRACKS">Треки для вкуса (${data.tracks.length})</button>
      <button type="button" class="qma-pill${M.tasteSub === 'SIMILAR' ? ' active' : ''}" data-ts="SIMILAR">Похожие по твоим трекам</button>
      <button type="button" class="qma-pill${M.tasteSub === 'ARTISTS' ? ' active' : ''}" data-ts="ARTISTS">Артисты (${data.artists.length})</button>
      <button type="button" class="qma-pill${M.tasteSub === 'DISLIKED' ? ' active' : ''}" data-ts="DISLIKED">Неинтересные треки (${dislikedItems.length})</button>
    </div>

    ${M.tasteSub === 'TRACKS' ? data.tracks.slice(0, 35).map((item, i) => {
      const t = item.track;
      return `
        <div class="qma-row${item.isSeed ? ' playing' : ''}" style="grid-template-columns:44px 1fr auto auto auto;margin-bottom:5px;">
          <div class="qma-cov-44" data-play-ti="${i}">${t.coverUrl ? `<img src="${esc(t.coverUrl)}" loading="lazy" />` : IC.note}</div>
          <div class="qma-r-info" data-play-ti="${i}">
            <div class="qma-r-title">${esc(t.title)}</div>
            <div class="qma-r-artist-row">${explicitBadgeHtml(t)}<span class="qma-r-artist">${esc(t.artist)}${item.plays ? ` · ${item.plays} просл.` : ''}</span></div>
          </div>
          <button type="button" class="qma-btn${item.isSeed ? ' primary' : ''}" data-seed-ti="${i}" style="height:30px;padding:0 11px;font-size:12px;">${item.isSeed ? IC.check : IC.plus} ${item.isSeed ? 'Во вкусе' : 'Больше такого'}</button>
          <button type="button" class="qma-ib" data-wave-ti="${i}" title="Волна по треку">${IC.wave}</button>
          <button type="button" class="qma-ib" data-ban-ti="${i}" title="Скрыть">${IC.ban}</button>
        </div>
      `;
    }).join('') : ''}

    ${M.tasteSub === 'SIMILAR' ? (M.tasteSimilar.loading ? '<div style="color:rgba(203,213,225,0.7);">Подбираю похожие треки…</div>' : renderListHtml(M.tasteSimilar.tracks)) : ''}

    ${M.tasteSub === 'ARTISTS' ? (data.artists.length ? data.artists.map((ar) => `
      <div class="qma-row" style="grid-template-columns:42px 1fr auto;margin-bottom:5px;">
        <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;">${ar.percent}%</div>
        <div class="qma-r-info" data-ar="${esc(ar.name)}"><div class="qma-r-title">${esc(ar.name)}</div><div class="qma-cs">Частота в миксе</div></div>
        <div style="display:flex;gap:4px;">
          ${[['MORE', 'Чаще'], ['MEDIUM', 'Обычн.'], ['LESS', 'Реже'], ['NONE', 'Нет']].map(([f, lbl]) => `
            <button type="button" class="qma-pill${ar.pref === f ? ' active' : ''}" data-ap="${esc(ar.key)}" data-af="${f}" style="height:28px;padding:0 10px;font-size:11.5px;">${lbl}</button>
          `).join('')}
        </div>
      </div>
    `).join('') : '<div style="color:rgba(203,213,225,0.65);">Послушай несколько треков, чтобы появились артисты.</div>') : ''}

    ${M.tasteSub === 'DISLIKED' ? (dislikedItems.length ? dislikedItems.map((t) => `
      <div class="qma-row" style="grid-template-columns:44px 1fr auto;margin-bottom:5px;">
        <div class="qma-cov-44">${t.coverUrl ? `<img src="${esc(t.coverUrl)}" loading="lazy" />` : IC.note}</div>
        <div class="qma-r-info">
          <div class="qma-r-title">${esc(t.title)}</div>
          <div class="qma-r-artist-row">${explicitBadgeHtml(t)}<span class="qma-r-artist">${esc(t.artist || '')}</span></div>
        </div>
        <button type="button" class="qma-ib" data-rm-disliked="${esc(t.id)}" title="Удалить из неинтересных" style="color:#fca5a5;">${IC.trash}</button>
      </div>
    `).join('') : '<div style="color:rgba(203,213,225,0.65);">Неинтересных треков пока нет.</div>') : ''}
  `;

  host.querySelector('#qma-t-play')?.addEventListener('click', () => {
    const p = M.tasteSimilar.tracks.length ? M.tasteSimilar.tracks : rankMixTracks(pool, M.lib, 'MY_MIX');
    if (p.length) playQueue(p, 0);
  });
  host.querySelector('#qma-t-reset')?.addEventListener('click', () => {
    M.lib.tasteTrackSeeds = []; M.lib.tasteArtistPrefs = {}; M.tasteSimilar.seedSig = '';
    scheduleSave(); renderMain(); showToast('Вкус сброшен');
  });
  host.querySelectorAll('[data-ts]').forEach((b) => b.addEventListener('click', () => { M.tasteSub = b.getAttribute('data-ts'); renderMain(); }));
  const shown = data.tracks.slice(0, 35).map((x) => x.track);
  host.querySelectorAll('[data-play-ti]').forEach((el) => el.addEventListener('click', () => playQueue(shown, parseInt(el.getAttribute('data-play-ti'), 10))));
  host.querySelectorAll('[data-seed-ti]').forEach((b) => b.addEventListener('click', () => toggleTasteSeed(shown[parseInt(b.getAttribute('data-seed-ti'), 10)])));
  host.querySelectorAll('[data-wave-ti]').forEach((b) => b.addEventListener('click', () => openTrackWave(shown[parseInt(b.getAttribute('data-wave-ti'), 10)])));
  host.querySelectorAll('[data-ban-ti]').forEach((b) => b.addEventListener('click', () => markDisliked(shown[parseInt(b.getAttribute('data-ban-ti'), 10)])));
  host.querySelectorAll('[data-rm-disliked]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    restoreDisliked(b.getAttribute('data-rm-disliked'));
  }));
  if (M.tasteSub === 'SIMILAR') bindListEvents(host, M.tasteSimilar.tracks);
  host.querySelectorAll('[data-ap]').forEach((b) => b.addEventListener('click', () => {
    if (!M.lib.tasteArtistPrefs) M.lib.tasteArtistPrefs = {};
    M.lib.tasteArtistPrefs[b.getAttribute('data-ap')] = b.getAttribute('data-af');
    scheduleSave(); renderMain();
  }));
  host.querySelectorAll('[data-ar]').forEach((el) => el.addEventListener('click', () => openArtist(el.getAttribute('data-ar'))));
}

// --- 5. MEDIA LIBRARY (Matches Screenshot 3 exact grid layout!) ---
function renderLibrary(host) {
  const favs = M.lib.favorites || [];
  const dls = M.lib.downloadedTracks || [];
  const locs = M.lib.localTracks || [];
  const pls = Object.keys(M.lib.playlists || {});
  const albs = M.lib.savedAlbums || [];
  const subs = M.lib.subscriptions || [];

  const showPl = M.libSub === 'ALL' || M.libSub === 'PLAYLISTS';
  const showAl = M.libSub === 'ALL' || M.libSub === 'ALBUMS';
  const showAr = M.libSub === 'ALL' || M.libSub === 'ARTISTS';

  host.innerHTML = `
    <div class="qma-pills" style="margin-bottom:20px;">
      ${[['ALL', 'Все'], ['PLAYLISTS', 'Плейлисты'], ['ARTISTS', 'Артисты'], ['ALBUMS', 'Альбомы']].map(([id, lbl]) => `
        <button type="button" class="qma-pill${M.libSub === id ? ' active' : ''}" data-ls="${id}">${lbl}</button>
      `).join('')}
    </div>

    <div class="qma-lib-grid">
      ${showPl ? `
        <div class="qma-lib-tile" id="qma-tile-favs">
          <div class="qma-lib-sq accent-tint">${IC.heart}</div>
          <div class="qma-ct">Любимые</div>
          <div class="qma-cs">${favs.length} треков</div>
        </div>
        <div class="qma-lib-tile" id="qma-tile-dls">
          <div class="qma-lib-sq accent-tint">${IC.dl}</div>
          <div class="qma-ct">Скачанные</div>
          <div class="qma-cs">${dls.length} треков</div>
        </div>
        <div class="qma-lib-tile" id="qma-tile-create">
          <div class="qma-lib-sq" style="color:#fff;">${IC.plus}</div>
          <div class="qma-ct">Создать</div>
          <div class="qma-cs">Новый плейлист</div>
        </div>
        <div class="qma-lib-tile" id="qma-tile-local">
          <div class="qma-lib-sq" style="color:rgba(226,232,240,0.85);">${IC.folder}</div>
          <div class="qma-ct">С компьютера</div>
          <div class="qma-cs">${locs.length} файлов</div>
        </div>
        ${pls.map((n) => {
          const list = M.lib.playlists[n] || [];
          const cov = list[0]?.coverUrl || '';
          return `<div class="qma-lib-tile" data-pl="${esc(n)}"><div class="qma-lib-sq">${cov ? `<img src="${esc(cov)}" />` : IC.note}</div><div class="qma-ct">${esc(n)}</div><div class="qma-cs">${list.length} треков</div></div>`;
        }).join('')}
      ` : ''}

      ${showAl ? albs.map((a) => `
        <div class="qma-lib-tile" data-alb="${esc(a.id)}" data-at="${esc(a.title)}">
          <div class="qma-lib-sq">${a.coverUrl ? `<img src="${esc(a.coverUrl)}" loading="lazy" />` : IC.note}</div>
          <div class="qma-ct">${esc(a.title)}</div>
          <div class="qma-cs">${esc(a.artist || '')}</div>
        </div>
      `).join('') : ''}

      ${showAr ? subs.map((ar) => `
        <div class="qma-lib-tile" data-ar="${esc(ar.id || ar.name)}">
          <div class="qma-lib-sq round">${ar.avatarUrl ? `<img src="${esc(ar.avatarUrl)}" loading="lazy" />` : IC.note}</div>
          <div class="qma-ct">${esc(ar.name)}</div>
        </div>
      `).join('') : ''}
    </div>
  `;

  host.querySelectorAll('[data-ls]').forEach((b) => b.addEventListener('click', () => { M.libSub = b.getAttribute('data-ls'); renderMain(); }));
  host.querySelector('#qma-tile-favs')?.addEventListener('click', () => openMixAsAlbum('Любимые', favs, `${favs.length} треков`, 'favorites'));
  host.querySelector('#qma-tile-dls')?.addEventListener('click', () => openMixAsAlbum('Скачанные', dls, `${dls.length} треков офлайн`, 'downloads'));
  host.querySelector('#qma-tile-create')?.addEventListener('click', () => openPlaylistModal(null));
  host.querySelector('#qma-tile-local')?.addEventListener('click', async () => {
    if (locs.length) {
      openMixAsAlbum('Локальные файлы', locs, `${locs.length} файлов`);
    } else {
      const r = await window.qusaBridge.musicAppPickLocal();
      if (r?.ok) { M.lib.localTracks = r.localTracks || []; renderMain(); showToast(`Добавлено: ${(r.tracks || []).length}`); }
    }
  });
  host.querySelectorAll('[data-pl]').forEach((el) => el.addEventListener('click', () => openPlaylist(el.getAttribute('data-pl'))));
  host.querySelectorAll('[data-alb]').forEach((el) => el.addEventListener('click', () => openAlbum(el.getAttribute('data-alb'), el.getAttribute('data-at'))));
  host.querySelectorAll('[data-ar]').forEach((el) => el.addEventListener('click', () => openArtist(el.getAttribute('data-ar'))));
}

// --- 6. SETTINGS (Visualizer Config + Yandex Token + Network + Local Files) ---
function renderSettings(host) {
  const mode = String(M.lib.bypassMode || 'NONE').toUpperCase();
  const pType = String(M.lib.proxyType || 'SOCKS5').toUpperCase();
  const vStyle = M.lib.vizStyle || 'bars';
  const vInt = Number(M.lib.vizIntensity ?? 1.0);
  const audioQ = String(M.lib.audioQuality || '192');

  host.innerHTML = `
    <div style="font-size:24px;font-weight:900;margin-bottom:16px;">Настройки музыки</div>

    <div class="qma-glass-box">
      <div style="font-size:15px;font-weight:800;margin-bottom:6px;">Качество звука и скорость загрузки</div>
      <div style="font-size:12px;color:rgba(203,213,225,0.7);margin-bottom:10px;">192 kbps загружается почти вдвое быстрее (особенно с VPN), а следующие треки предзагружаются в память.</div>
      <div class="qma-pills" style="margin-bottom:0;">
        <button type="button" class="qma-pill${audioQ !== '320' ? ' active' : ''}" data-aq="192">Быстрая (192 kbps)</button>
        <button type="button" class="qma-pill${audioQ === '320' ? ' active' : ''}" data-aq="320">Максимальная (320 kbps)</button>
      </div>
    </div>

    <div class="qma-glass-box">
      <div style="font-size:15px;font-weight:800;margin-bottom:10px;">Аудиовизуализатор</div>
      <div style="font-size:12px;color:rgba(203,213,225,0.7);margin-bottom:8px;">Стиль визуализатора (на обложке плеера и в капсуле)</div>
      <div class="qma-pills" style="margin-bottom:14px;">
        ${[['bars', 'Полоски'], ['wave', 'Волна'], ['dots', 'Точки'], ['off', 'Выключен']].map(([id, lbl]) => `
          <button type="button" class="qma-pill${vStyle === id ? ' active' : ''}" data-vs="${id}">${lbl}</button>
        `).join('')}
      </div>
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:12.5px;color:rgba(226,232,240,0.85);">Чувствительность: <b id="qma-vi-val">${Math.round(vInt * 100)}%</b></span>
        <input type="range" id="qma-vi-range" min="0.4" max="2.0" step="0.1" value="${vInt}" style="width:180px;accent-color:var(--qusa-accent,#f59e0b);cursor:pointer;" />
      </div>
      <label style="display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:rgba(226,232,240,0.85);cursor:pointer;">
        <input type="checkbox" id="qma-voc" ${M.lib.vizOnCover !== false ? 'checked' : ''} /> Показывать аудиовизуализатор поверх обложки в плеере
      </label>
    </div>

    <div class="qma-glass-box">
      <div style="font-size:15px;font-weight:800;margin-bottom:6px;">Яндекс Музыка</div>
      <div style="font-size:12px;color:rgba(203,213,225,0.7);margin-bottom:10px;">Укажи свой OAuth-токен Яндекс Музыки (встроенный токен удалён; SoundCloud, Spotify и локальные файлы работают без него).</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <input type="password" id="qma-ym-tok" class="qma-inp" style="flex:1;min-width:220px;" placeholder="Твой OAuth-токен Яндекс Музыки…" value="${esc(M.lib.yandexToken || '')}" />
        <button type="button" class="qma-btn primary" id="qma-save-ym">Сохранить</button>
      </div>
    </div>

    <div class="qma-glass-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
        <div style="display:flex;align-items:center;gap:9px;">
          <span style="display:inline-flex;width:22px;height:22px;flex-shrink:0;">${getSearchSourceMeta('spotify')?.svg || ''}</span>
          <div style="font-size:15px;font-weight:800;">Spotify</div>
        </div>
        ${(M.lib.spotifyConnected || (M.lib.spotifyToken && M.lib.spotifyToken.length > 20)) ? `
          <div style="display:flex;align-items:center;gap:8px;">
            ${M.lib.spotifyUserAvatar ? `<img src="${esc(M.lib.spotifyUserAvatar)}" style="width:22px;height:22px;border-radius:50%;object-fit:cover;" />` : ''}
            <span style="font-size:12px;color:#4ade80;font-weight:700;">● ${esc(M.lib.spotifyUserName || 'Подключён')}</span>
            <button type="button" class="qma-btn" id="qma-sp-logout" style="padding:5px 10px;font-size:12px;color:#fca5a5;">Выйти</button>
          </div>
        ` : `
          <span style="font-size:12px;color:rgba(203,213,225,0.65);">Авто-режим (без входа)</span>
        `}
      </div>
      <div style="font-size:12px;color:rgba(203,213,225,0.7);margin-bottom:10px;">
        Поиск каталога, альбомов, артистов и импорт плейлистов Spotify (звук проигрывается через Яндекс / YouTube / SoundCloud). Из РФ требуется VPN или прокси ниже.
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
        <button type="button" class="qma-btn primary" id="qma-sp-login" style="background:#1DB954;color:#08120c;font-weight:800;border-color:rgba(29,185,84,0.6);">
          ${M.spotifyAuthBusy ? 'Окно входа открыто…' : ((M.lib.spotifyConnected || (M.lib.spotifyToken && M.lib.spotifyToken.length > 20)) ? 'Переподключить Spotify' : 'Войти в Spotify')}
        </button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <input type="password" id="qma-sp-tok" class="qma-inp" style="flex:1;min-width:220px;" placeholder="Cookie sp_dc (опционально, вручную)…" value="${esc(M.lib.spotifyToken || '')}" />
        <button type="button" class="qma-btn" id="qma-save-sp">Сохранить</button>
      </div>
    </div>

    <div class="qma-glass-box">
      <div style="font-size:15px;font-weight:800;margin-bottom:6px;">Сеть и обход для SoundCloud / Spotify / YouTube</div>
      <div style="font-size:12px;color:rgba(203,213,225,0.7);margin-bottom:10px;">
        Zapret (winws.exe): <b style="color:${M.zapretRunning ? '#4ade80' : '#94a3b8'};">${M.zapretRunning ? 'запущен' : 'не обнаружен'}</b>
      </div>
      <div class="qma-pills" style="margin-bottom:12px;">
        <button type="button" class="qma-pill${mode === 'NONE' ? ' active' : ''}" data-bm="NONE">Без обхода</button>
        <button type="button" class="qma-pill${mode === 'ZAPRET' ? ' active' : ''}" data-bm="ZAPRET">Через Zapret</button>
        <button type="button" class="qma-pill${mode === 'PROXY' ? ' active' : ''}" data-bm="PROXY">Свой прокси</button>
      </div>
      ${mode === 'PROXY' ? `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="qma-pill${pType === 'SOCKS5' ? ' active' : ''}" data-pt="SOCKS5">SOCKS5</button>
          <button type="button" class="qma-pill${pType === 'HTTP' ? ' active' : ''}" data-pt="HTTP">HTTP</button>
          <input type="text" id="qma-px-inp" class="qma-inp" style="flex:1;min-width:190px;" placeholder="user:pass@host:port" value="${esc(M.lib.proxyAddress || '')}" />
          <button type="button" class="qma-btn primary" id="qma-px-save">Сохранить</button>
        </div>
      ` : ''}
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <button type="button" class="qma-btn" id="qma-net-test">${M.networkTest.loading ? 'Проверяю…' : 'Проверить доступность'}</button>
        ${M.networkTest.checks.map((c) => `<span style="font-size:12px;color:${c.ok ? '#4ade80' : '#fca5a5'};">${esc(c.name)} · ${c.ok ? `${c.ms} мс` : 'нет ответа'}</span>`).join('')}
      </div>
    </div>

    <div class="qma-glass-box" style="display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" class="qma-btn" id="qma-pick-loc">${IC.folder} Добавить локальные файлы (MP3/FLAC/WAV)</button>
      <button type="button" class="qma-btn" id="qma-clr-hist" style="color:#fca5a5;">${IC.trash} Очистить историю прослушиваний</button>
    </div>
  `;

  host.querySelectorAll('[data-aq]').forEach((b) => b.addEventListener('click', () => {
    const q = b.getAttribute('data-aq') === '320' ? '320' : '192';
    M.lib.audioQuality = q;
    scheduleSave();
    showToast(q === '320' ? 'Качество: 320 kbps (максимальное)' : 'Качество: 192 kbps (быстрая загрузка)');
    renderMain();
  }));
  host.querySelectorAll('[data-vs]').forEach((b) => b.addEventListener('click', () => { M.lib.vizStyle = b.getAttribute('data-vs'); scheduleSave(); renderMain(); }));
  const viRange = host.querySelector('#qma-vi-range');
  syncRangePct(viRange);
  viRange?.addEventListener('input', (e) => {
    syncRangePct(e.target);
    M.lib.vizIntensity = parseFloat(e.target.value) || 1.0;
    const v = host.querySelector('#qma-vi-val'); if (v) v.textContent = `${Math.round(M.lib.vizIntensity * 100)}%`;
    scheduleSave();
  });
  host.querySelector('#qma-voc')?.addEventListener('change', (e) => { M.lib.vizOnCover = Boolean(e.target.checked); scheduleSave(); });
  host.querySelector('#qma-save-ym')?.addEventListener('click', () => {
    let rawTok = (host.querySelector('#qma-ym-tok')?.value || '').trim();
    const atIdx = rawTok.indexOf('access_token=');
    if (atIdx >= 0) rawTok = rawTok.slice(atIdx + 'access_token='.length);
    rawTok = rawTok.replace(/^(?:OAuth|Bearer)\s+/i, '').split(/[&#?\s]/)[0].trim();
    const inp = host.querySelector('#qma-ym-tok');
    if (inp) inp.value = rawTok;
    M.lib.yandexToken = rawTok;
    M.home.loaded = false;
    scheduleSave();
    showToast('Токен очищен и сохранён');
  });
  host.querySelector('#qma-sp-login')?.addEventListener('click', () => triggerSpotifyLogin(false));
  host.querySelector('#qma-sp-logout')?.addEventListener('click', async () => {
    try { await window.qusaBridge.musicAppSpotifyLogout(); } catch {}
    M.lib.spotifyToken = '';
    M.lib.spotifyConnected = false;
    M.lib.spotifyUserName = '';
    M.lib.spotifyUserAvatar = '';
    showToast('Аккаунт Spotify отключён');
    renderMain();
  });
  host.querySelector('#qma-save-sp')?.addEventListener('click', () => {
    const val = (host.querySelector('#qma-sp-tok')?.value || '').trim();
    M.lib.spotifyToken = val;
    if (val.length > 20) {
      M.lib.spotifyConnected = true;
      if (!M.lib.spotifyUserName) M.lib.spotifyUserName = 'Cookie sp_dc';
    } else {
      M.lib.spotifyConnected = false;
      M.lib.spotifyUserName = '';
      M.lib.spotifyUserAvatar = '';
    }
    scheduleSave();
    showToast(val ? 'Cookie sp_dc сохранён' : 'Cookie sp_dc очищен');
    renderMain();
  });
  host.querySelectorAll('[data-bm]').forEach((b) => b.addEventListener('click', () => { M.lib.bypassMode = b.getAttribute('data-bm'); scheduleSave(); renderMain(); }));
  host.querySelectorAll('[data-pt]').forEach((b) => b.addEventListener('click', () => { M.lib.proxyType = b.getAttribute('data-pt'); scheduleSave(); renderMain(); }));
  host.querySelector('#qma-px-save')?.addEventListener('click', () => { M.lib.proxyAddress = (host.querySelector('#qma-px-inp')?.value || '').trim(); scheduleSave(); showToast('Прокси сохранён'); });
  host.querySelector('#qma-net-test')?.addEventListener('click', async () => {
    M.networkTest.loading = true; renderMain();
    try {
      const r = await window.qusaBridge.musicAppTestNetwork();
      M.networkTest.loading = false;
      if (r?.ok) { M.zapretRunning = Boolean(r.zapretRunning); M.networkTest.checks = r.checks || []; }
    } catch { M.networkTest.loading = false; }
    renderMain();
  });
  host.querySelector('#qma-pick-loc')?.addEventListener('click', async () => {
    const r = await window.qusaBridge.musicAppPickLocal();
    if (r?.ok) { M.lib.localTracks = r.localTracks || []; showToast(`Добавлено: ${(r.tracks || []).length}`); }
  });
  host.querySelector('#qma-clr-hist')?.addEventListener('click', () => { M.lib.recentlyPlayed = []; M.lib.listenHistory = {}; scheduleSave(); showToast('История очищена'); });
}

// --- Master Nav, Live Updaters & Real FFT Visualizers (Capsule + Player Cover!) ---
function syncRail() {
  if (M.tab === 'PLAYER' && !M.currentTrack) M.tab = 'HOME';
  document.querySelectorAll('#qusa-music-app .qma-rail-btn[data-tab]').forEach((b) => {
    const t = b.getAttribute('data-tab');
    b.classList.toggle('hidden-tab', t === 'PLAYER' && !M.currentTrack);
    b.classList.toggle('active', t === M.tab);
  });
  updateCapsule();
}

function enhanceHStrips(host) {
  if (!host) return;
  const arrL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
  const arrR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
  host.querySelectorAll('.qma-hstrip').forEach((strip) => {
    if (strip.parentElement?.classList.contains('qma-hstrip-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'qma-hstrip-wrap';
    strip.parentNode.insertBefore(wrap, strip);
    wrap.appendChild(strip);

    const btnL = document.createElement('button');
    btnL.type = 'button'; btnL.className = 'qma-harr left'; btnL.title = 'Назад'; btnL.innerHTML = arrL;
    const btnR = document.createElement('button');
    btnR.type = 'button'; btnR.className = 'qma-harr right'; btnR.title = 'Вперёд'; btnR.innerHTML = arrR;
    wrap.appendChild(btnL);
    wrap.appendChild(btnR);

    const syncArrows = () => {
      const canL = strip.scrollLeft > 6;
      const canR = strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 6;
      btnL.classList.toggle('can-scroll', canL);
      btnR.classList.toggle('can-scroll', canR);
      strip.classList.toggle('qma-fade-lr', canL && canR);
      strip.classList.toggle('qma-fade-l', canL && !canR);
      strip.classList.toggle('qma-fade-r', !canL && canR);
    };
    btnL.addEventListener('click', (e) => {
      e.stopPropagation();
      strip.scrollBy({ left: -Math.max(260, Math.round(strip.clientWidth * 0.72)), behavior: 'smooth' });
    });
    btnR.addEventListener('click', (e) => {
      e.stopPropagation();
      strip.scrollBy({ left: Math.max(260, Math.round(strip.clientWidth * 0.72)), behavior: 'smooth' });
    });
    strip.addEventListener('scroll', syncArrows, { passive: true });
    requestAnimationFrame(syncArrows);
    setTimeout(syncArrows, 180);
  });
}

function enhanceVerticalFades(host) {
  if (!host) return;
  const targets = [
    ...(host.classList.contains('player-lock') ? [] : [host]),
    ...host.querySelectorAll('.qma-queue-scroll, .qma-lyrics-box'),
  ];
  targets.forEach((el) => {
    const syncV = () => {
      const canT = el.scrollTop > 8;
      const canB = el.scrollTop + el.clientHeight < el.scrollHeight - 8;
      el.classList.toggle('qma-vfade-tb', canT && canB);
      el.classList.toggle('qma-vfade-t', canT && !canB);
      el.classList.toggle('qma-vfade-b', !canT && canB);
    };
    if (!el.getAttribute('data-qma-vfade-bound')) {
      el.setAttribute('data-qma-vfade-bound', '1');
      el.addEventListener('scroll', syncV, { passive: true });
    }
    requestAnimationFrame(syncV);
    setTimeout(syncV, 180);
  });
}

let lastViewKey = '';
function renderMain() {
  const host = document.getElementById('qma-main');
  if (!host) return;
  closeEqPopover();
  closeSearchSourcePopover();
  const isPlayerLock = Boolean(M.tab === 'PLAYER' && !M.subView);
  host.classList.toggle('player-lock', isPlayerLock);
  if (isPlayerLock) {
    host.scrollTop = 0;
    host.classList.remove('qma-vfade-t', 'qma-vfade-b', 'qma-vfade-tb');
  }
  updateCapsule();
  const vKey = M.subView ? `SUB:${M.subView.type}:${M.subView.title}` : `TAB:${M.tab}`;
  const isNavChange = vKey !== lastViewKey;
  lastViewKey = vKey;

  if (M.subView) { renderSubView(host, M.subView); }
  else if (M.tab === 'HOME') renderHome(host);
  else if (M.tab === 'PLAYER') renderPlayer(host);
  else if (M.tab === 'SEARCH') renderSearch(host);
  else if (M.tab === 'TASTE') renderTaste(host);
  else if (M.tab === 'LIBRARY') renderLibrary(host);
  else if (M.tab === 'SETTINGS') renderSettings(host);

  if (isNavChange && host.firstElementChild) {
    host.firstElementChild.classList.add('qma-view-anim');
  }
  enhanceHStrips(host);
  enhanceVerticalFades(host);
}

function updateCapsule() {
  const cap = document.getElementById('qusa-music-capsule');
  if (!cap) return;
  const show = Boolean(M.open && M.currentTrack && (M.tab !== 'PLAYER' || M.subView));
  cap.classList.toggle('visible', show);
  if (!M.currentTrack) return;
  const img = cap.querySelector('.qma-cap-art');
  const ttl = cap.querySelector('.qma-cap-title');
  if (img && M.currentTrack.coverUrl && img.getAttribute('src') !== M.currentTrack.coverUrl) img.setAttribute('src', M.currentTrack.coverUrl);
  if (ttl) applyMarquee(ttl, M.currentTrack.title || '');
}

function updatePlayerLive() {
  if (!M.open || M.tab !== 'PLAYER' || M.subView) return;
  const tr = M.currentTrack;
  const cur = document.getElementById('qma-p-cur');
  const dur = document.getElementById('qma-p-dur');
  const fill = document.getElementById('qma-p-sfill');
  const dot = document.getElementById('qma-p-sdot');
  const pl = document.getElementById('qma-p-play');
  const sbg = document.getElementById('qma-p-sbg');
  const buf = document.getElementById('qma-p-buf');
  const errEl = document.getElementById('qma-p-err');
  const d = M.duration || tr?.durationSec || 0;
  const pct = d > 0 ? Math.max(0, Math.min(100, (M.position / d) * 100)) : 0;
  if (cur) cur.textContent = fmtSec(M.position);
  if (dur) dur.textContent = fmtSec(d);
  if (fill) fill.style.width = `${pct.toFixed(2)}%`;
  if (dot) dot.style.left = `${pct.toFixed(2)}%`;
  if (pl) {
    const mode = M.buffering ? 'buf' : (M.playing ? 'play' : 'pause');
    if (pl.getAttribute('data-m') !== mode) {
      const hadMode = Boolean(pl.getAttribute('data-m'));
      pl.setAttribute('data-m', mode);
      const ico = M.buffering ? IC.spinner : (M.playing ? IC.pause : IC.play);
      pl.innerHTML = hadMode ? `<span class="qma-ico-morph">${ico}</span>` : ico;
    }
  }
  if (sbg) sbg.classList.toggle('loading', Boolean(M.buffering));
  if (buf) buf.classList.toggle('show', Boolean(M.buffering));
  if (errEl) errEl.textContent = M.errorMsg || '';
}

function updateLyricsActive() {
  if (!M.open || M.tab !== 'PLAYER' || M.playerRightTab !== 'LYRICS' || !M.lyrics.synced.length) return;
  const box = document.getElementById('qma-lyrics-box');
  if (!box) return;
  const t = M.position || 0;
  let act = -1;
  for (let i = 0; i < M.lyrics.synced.length; i++) {
    if (t + 0.15 >= M.lyrics.synced[i].time) act = i;
    else break;
  }
  box.querySelectorAll('.qma-lyr').forEach((el, i) => {
    const on = i === act;
    if (on && !el.classList.contains('active')) { el.classList.add('active'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    else if (!on) el.classList.remove('active');
  });
}

function parseColorRgb(col) {
  const s = String(col || '').trim();
  const hex = s.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [245, 158, 11];
}

let cachedVizRgb = [245, 158, 11];
let cachedVizRgbAt = 0;
function startRealVizLoop() {
  if (M.vizRaf) cancelAnimationFrame(M.vizRaf);
  let lastDrawAt = 0;
  const draw = (now) => {
    if (!M.open) return;
    M.vizRaf = requestAnimationFrame(draw);
    if (document.hidden || now - lastDrawAt < 32) return;
    lastDrawAt = now;
    if (M.analyser && M.fftData && M.playing) M.analyser.getByteFrequencyData(M.fftData);
    if (now - cachedVizRgbAt > 2000) {
      cachedVizRgbAt = now;
      const accentRaw = getComputedStyle(document.documentElement).getPropertyValue('--qusa-accent').trim() || '#f59e0b';
      cachedVizRgb = parseColorRgb(accentRaw);
    }
    const [ar, ag, ab] = cachedVizRgb;
    const style = M.lib.vizStyle || 'bars';
    const mult = Number(M.lib.vizIntensity ?? 1.0);

    // 1. Floating bottom-right Capsule REAL FFT visualizer (no offsetParent reflow!)
    const showCap = Boolean(M.currentTrack && (M.tab !== 'PLAYER' || M.subView));
    const capCv = showCap ? document.getElementById('qma-cap-viz') : null;
    if (capCv) {
      const ctx = capCv.getContext('2d');
      const w = capCv.width, h = capCv.height;
      ctx.clearRect(0, 0, w, h);
      const n = 5, gap = 3, bw = (w - gap * (n - 1)) / n;
      const capGrad = ctx.createLinearGradient(0, h, 0, 0);
      capGrad.addColorStop(0, `rgba(${ar},${ag},${ab},1)`);
      capGrad.addColorStop(1, 'rgba(255,255,255,0.92)');
      ctx.fillStyle = capGrad;
      for (let i = 0; i < n; i++) {
        const raw = (M.playing && M.fftData && style !== 'off') ? Math.min(1, (M.fftData[2 + i * 4] / 255) * mult) : 0.16;
        const bh = Math.max(4, Math.round(raw * (h - 2)));
        const x = i * (bw + gap), y = (h - bh) / 2;
        ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 2); ctx.fill();
      }
    }

    // 2. Player Cover REAL FFT visualizer (no offsetParent reflow!)
    const covCv = (M.tab === 'PLAYER' && !M.subView) ? document.getElementById('qma-cover-viz') : null;
    if (covCv) {
      const ctx = covCv.getContext('2d');
      const w = covCv.width, h = covCv.height;
      ctx.clearRect(0, 0, w, h);
      if (M.playing && M.fftData && style !== 'off' && M.lib.vizOnCover !== false) {
        // Soft bottom accent glow backdrop
        const bgGrad = ctx.createLinearGradient(0, h, 0, 0);
        bgGrad.addColorStop(0, `rgba(${ar},${ag},${ab},0.34)`);
        bgGrad.addColorStop(0.65, `rgba(${ar},${ag},${ab},0.08)`);
        bgGrad.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const bins = 26;
        if (style === 'bars') {
          const padX = 62, usableW = w - padX * 2, gap = 3.5, bw = (usableW - gap * (bins - 1)) / bins;
          const barGrad = ctx.createLinearGradient(0, h, 0, 12);
          barGrad.addColorStop(0, `rgba(${ar},${ag},${ab},0.95)`);
          barGrad.addColorStop(0.55, `rgba(${Math.min(255, ar + 55)},${Math.min(255, ag + 55)},${Math.min(255, ab + 55)},0.82)`);
          barGrad.addColorStop(1, 'rgba(255,255,255,0.88)');
          ctx.fillStyle = barGrad;
          for (let i = 0; i < bins; i++) {
            const raw = Math.min(1, (M.fftData[1 + i * 2] / 255) * mult);
            const bh = Math.max(4, Math.round(raw * (h - 18)));
            ctx.beginPath(); ctx.roundRect(padX + i * (bw + gap), h - bh - 6, bw, bh, 3); ctx.fill();
          }
        } else if (style === 'wave') {
          const pts = [];
          for (let i = 0; i < bins; i++) {
            const raw = Math.min(1, (M.fftData[1 + i * 2] / 255) * mult);
            pts.push({ x: 58 + (i / (bins - 1)) * (w - 116), y: h - 10 - raw * (h - 24) });
          }
          // Filled vertical gradient under the wave curve
          const areaGrad = ctx.createLinearGradient(0, 14, 0, h);
          areaGrad.addColorStop(0, `rgba(${ar},${ag},${ab},0.65)`);
          areaGrad.addColorStop(1, `rgba(${ar},${ag},${ab},0.06)`);
          ctx.beginPath();
          ctx.moveTo(pts[0].x, h);
          for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[pts.length - 1].x, h);
          ctx.closePath();
          ctx.fillStyle = areaGrad;
          ctx.fill();

          ctx.strokeStyle = `rgba(${Math.min(255, ar + 60)},${Math.min(255, ag + 60)},${Math.min(255, ab + 60)},0.96)`;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i < pts.length; i++) {
            if (i === 0) ctx.moveTo(pts[i].x, pts[i].y); else ctx.lineTo(pts[i].x, pts[i].y);
          }
          ctx.stroke();
        } else if (style === 'dots') {
          for (let i = 0; i < bins; i++) {
            const raw = Math.min(1, (M.fftData[1 + i * 2] / 255) * mult);
            const x = 60 + (i / (bins - 1)) * (w - 120);
            const y = h - 12 - raw * (h - 28);
            const stemGrad = ctx.createLinearGradient(x, y, x, h);
            stemGrad.addColorStop(0, `rgba(${ar},${ag},${ab},0.72)`);
            stemGrad.addColorStop(1, `rgba(${ar},${ag},${ab},0.02)`);
            ctx.fillStyle = stemGrad;
            ctx.fillRect(x - 1.2, y, 2.4, h - y);
            ctx.fillStyle = 'rgba(255,255,255,0.94)';
            ctx.beginPath(); ctx.arc(x, y, 2.8 + raw * 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    }
  };
  M.vizRaf = requestAnimationFrame(draw);
}

function mountShell() {
  if (document.getElementById('qusa-music-app')) return;
  injectMusicStyles();
  const minSvg = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 5h8" stroke="currentColor" stroke-width="1.1"/></svg>';
  const maxSvg = '<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  const restoreSvg = '<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="3" width="5.5" height="5.5" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M3 3V1.5h5.5V7H7" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  const closeSvg = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg>';

  const app = document.createElement('div');
  app.id = 'qusa-music-app';
  app.setAttribute('data-qusa-skip', '1');
  app.innerHTML = `
    <div class="qma-win-controls">
      <button type="button" class="qma-wc-btn" id="qma-wc-min" title="Свернуть">${minSvg}</button>
      <button type="button" class="qma-wc-btn" id="qma-wc-max" title="Развернуть">${maxSvg}</button>
      <button type="button" class="qma-wc-btn close" id="qma-wc-close" title="Закрыть">${closeSvg}</button>
    </div>

    <nav class="qma-rail">
      <div class="qma-rail-grp">
        <button type="button" class="qma-rail-btn active" data-tab="HOME" title="Главная">${IC.home}</button>
        <button type="button" class="qma-rail-btn" data-tab="PLAYER" title="Плеер">${IC.playNav}</button>
        <button type="button" class="qma-rail-btn" data-tab="SEARCH" title="Поиск">${IC.search}</button>
        <button type="button" class="qma-rail-btn" data-tab="TASTE" title="Мой вкус">${IC.star}</button>
        <button type="button" class="qma-rail-btn" data-tab="LIBRARY" title="Медиатека">${IC.lines3}</button>
      </div>
      <div class="qma-rail-grp">
        <button type="button" class="qma-rail-btn" data-tab="SETTINGS" title="Настройки">${IC.settings}</button>
        <button type="button" class="qma-rail-btn" id="qma-exit-chat" title="Вернуться в чат">${IC.exit}</button>
      </div>
    </nav>

    <div class="qma-main" id="qma-main"></div>

    <div id="qusa-music-capsule" title="Открыть плеер">
      <img class="qma-cap-art" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%2318181f'/%3E%3C/svg%3E" />
      <div class="qma-cap-title"></div>
      <canvas id="qma-cap-viz" width="34" height="22"></canvas>
    </div>
  `;
  document.body.appendChild(app);

  const ctx = document.createElement('div');
  ctx.id = 'qusa-music-ctx'; ctx.setAttribute('data-qusa-skip', '1');
  document.body.appendChild(ctx);

  const artPop = document.createElement('div');
  artPop.id = 'qusa-music-artists-pop'; artPop.setAttribute('data-qusa-skip', '1');
  document.body.appendChild(artPop);

  const eqPop = document.createElement('div');
  eqPop.id = 'qusa-music-eq-pop'; eqPop.setAttribute('data-qusa-skip', '1');
  document.body.appendChild(eqPop);

  const srcPop = document.createElement('div');
  srcPop.id = 'qusa-music-src-pop'; srcPop.setAttribute('data-qusa-skip', '1');
  document.body.appendChild(srcPop);

  const modal = document.createElement('div');
  modal.id = 'qusa-music-modal'; modal.setAttribute('data-qusa-skip', '1');
  modal.innerHTML = '<div class="qma-mbox"></div>';
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  document.body.appendChild(modal);

  const toast = document.createElement('div');
  toast.id = 'qusa-music-toast'; toast.setAttribute('data-qusa-skip', '1');
  document.body.appendChild(toast);

  const syncWinMaxIcon = async () => {
    const b = app.querySelector('#qma-wc-max');
    if (!b) return;
    try {
      const isMax = await window.electronNative?.isMaximized?.();
      b.innerHTML = isMax ? restoreSvg : maxSvg;
      b.title = isMax ? 'Восстановить' : 'Развернуть';
    } catch {}
  };
  app.querySelector('#qma-wc-close')?.addEventListener('click', () => { try { window.electronNative?.close?.(); } catch {} });
  app.querySelector('#qma-exit-chat')?.addEventListener('click', closeMusicApp);
  app.querySelector('#qma-wc-min')?.addEventListener('click', () => { try { window.electronNative?.minimize?.(); } catch {} });
  app.querySelector('#qma-wc-max')?.addEventListener('click', async () => {
    try {
      if (await window.electronNative?.isMaximized?.()) await window.electronNative?.unmaximize?.();
      else await window.electronNative?.maximize?.();
      setTimeout(syncWinMaxIcon, 80);
    } catch {}
  });
  window.addEventListener('resize', syncWinMaxIcon);
  syncWinMaxIcon();

  app.querySelectorAll('.qma-rail-btn[data-tab]').forEach((b) => b.addEventListener('click', () => {
    closeArtistsPopover();
    M.tab = b.getAttribute('data-tab'); M.subView = null; M.subHistory = []; syncRail(); renderMain();
  }));
  app.querySelector('#qusa-music-capsule')?.addEventListener('click', () => {
    closeArtistsPopover();
    M.tab = 'PLAYER'; M.subView = null; M.subHistory = []; syncRail(); renderMain();
  });

  ctx.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]');
    if (!b || !ctxTrack) return;
    const act = b.getAttribute('data-c'), t = ctxTrack;
    const originRect = ctxAnchorEl ? ctxAnchorEl.getBoundingClientRect() : b.getBoundingClientRect();
    closeCtx();
    if (act === 'next') addToQueue(t, true, originRect);
    else if (act === 'queue') addToQueue(t, false, originRect);
    else if (act === 'wave') openTrackWave(t);
    else if (act === 'seed') toggleTasteSeed(t);
    else if (act === 'pl') openPlaylistModal(t);
    else if (act === 'art') openArtist(t.artistId || t.artist);
    else if (act === 'dl') {
      if (isDl(t.id)) {
        window.qusaBridge.musicAppDeleteDownload(t.id).then(() => {
          M.lib.downloadedTracks = (M.lib.downloadedTracks || []).filter((x) => x.id !== t.id);
          delete M.dlAnim[t.id];
          updateDlButtonsInPlace(t.id);
          showToast('Файл удалён'); if (M.open && M.tab !== 'SEARCH') renderMain();
        });
      } else downloadTrack(t);
    } else if (act === 'rm-pl' && ctxPl && M.lib.playlists?.[ctxPl]) {
      M.lib.playlists[ctxPl] = M.lib.playlists[ctxPl].filter((x) => x.id !== t.id);
      scheduleSave(); renderMain();
    } else if (act === 'dislike') markDisliked(t);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#qusa-music-ctx, #qma-p-dots, [data-a="dots"]')) closeCtx();
    if (!e.target.closest('#qusa-music-artists-pop, #qma-p-artist')) closeArtistsPopover();
    if (!e.target.closest('#qusa-music-eq-pop, #qma-p-eq')) closeEqPopover();
    if (!e.target.closest('#qusa-music-src-pop, #qma-src-btn')) closeSearchSourcePopover();
  });
  document.addEventListener('keydown', (e) => {
    if (!M.open) return;
    if (e.key === 'Escape') {
      if (document.getElementById('qusa-music-fullscreen')?.classList.contains('open')) return;
      if (document.getElementById('qusa-music-src-pop')?.classList.contains('open')) { closeSearchSourcePopover(); return; }
      if (document.getElementById('qusa-music-eq-pop')?.classList.contains('open')) { closeEqPopover(); return; }
      if (document.getElementById('qusa-music-artists-pop')?.classList.contains('open')) { closeArtistsPopover(); return; }
      if (document.getElementById('qusa-music-modal')?.classList.contains('open')) { document.getElementById('qusa-music-modal').classList.remove('open'); return; }
      if (M.subView) { popSub(); return; }
      closeMusicApp();
    } else if (e.key === ' ' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')) {
      e.preventDefault(); togglePlay();
    }
  });
}

async function initOnce() {
  if (M.ready) return;
  M.ready = true;
  if (!M.dlProgressBound && typeof window.qusaBridge?.onMusicAppDownloadProgress === 'function') {
    M.dlProgressBound = true;
    window.qusaBridge.onMusicAppDownloadProgress((ev) => {
      if (!ev || !ev.id) return;
      M.dlAnim[ev.id] = { phase: ev.phase, progress: Number(ev.progress) || 0 };
      updateDlButtonsInPlace(ev.id);
    });
  }
  try {
    const r = await window.qusaBridge?.musicAppInit?.();
    if (r?.ok) {
      M.lib = { ...M.lib, ...(r.library || {}) };
      if (!M.lib.pitchModeV2) {
        M.lib.preservesPitch = false;
        M.lib.pitchModeV2 = true;
        scheduleSave();
      }
      if (r.builtInEqPresets) M.builtInEqPresets = r.builtInEqPresets;
      M.zapretRunning = Boolean(r.zapretRunning);
      syncAudioFxNodes(true);
    }
  } catch {}
}

async function openMusicApp() {
  mountShell();
  await initOnce();
  M.open = true;
  document.body.setAttribute('data-qusa-music-app-open', '1');
  document.getElementById('qusa-music-app')?.classList.add('open');
  try { window.__qusaSyncIslandFromInternal && window.__qusaSyncIslandFromInternal(); } catch {}
  syncRail();
  renderMain();
  startRealVizLoop();
}

function closeMusicApp() {
  M.open = false;
  document.body.removeAttribute('data-qusa-music-app-open');
  document.getElementById('qusa-music-app')?.classList.remove('open');
  try { window.__qusaSyncIslandFromInternal && window.__qusaSyncIslandFromInternal(); } catch {}
  closeCtx();
  closeArtistsPopover();
  if (M.vizRaf) { cancelAnimationFrame(M.vizRaf); M.vizRaf = 0; }
}

// Sidebar button with NOTE icon above Account Manager (or above Pets when Multi-Accounting is OFF)!
function mountSidebarMusicButton() {
  injectMusicStyles();
  const anchor = document.getElementById('qusa-sidebar-accounts-btn') || document.getElementById('qusa-sidebar-pets-btn');
  if (!anchor || !anchor.parentElement) return;
  let btn = document.getElementById('qusa-sidebar-music-btn');
  if (btn && document.body.contains(btn)) {
    if (btn.nextElementSibling !== anchor) anchor.parentElement.insertBefore(btn, anchor);
    return;
  }
  btn = document.createElement('button');
  btn.id = 'qusa-sidebar-music-btn';
  btn.type = 'button';
  btn.title = 'Открыть музыку';
  btn.setAttribute('data-qusa-skip', '1');
  btn.innerHTML = `<span class="qma-sb-left"><span class="qma-sb-ico">${IC.note}</span><span>Музыка</span></span><span class="qma-sb-bars"><i></i><i></i><i></i></span>`;
  btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openMusicApp(); });
  anchor.parentElement.insertBefore(btn, anchor);
  syncSidebarBtn();
}

window.__qusaMountSidebarMusicButton = mountSidebarMusicButton;
window.__qusaOpenMusicApp = openMusicApp;

setInterval(mountSidebarMusicButton, 900);
setTimeout(mountSidebarMusicButton, 250);
})();
