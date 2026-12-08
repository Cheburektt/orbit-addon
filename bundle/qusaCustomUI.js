"use strict";
(() => {
if (window.__qusaInjected) return;
window.__qusaInjected = true;
/**
 * Qusa Custom UI & Full Russian Localization Injector for Antigravity
 * Runs in main world via hubContents.executeJavaScript on did-finish-load.
 */

const THEMES = [
  {
    id: 'cyber-rain',
    name: 'Кибер-дождь',
    desc: 'Неон-циан, стекло, ночной дождь',
    accent: '#00f0ff',
    accentSoft: 'rgba(0, 240, 255, 0.16)',
    panelBg: 'rgba(10, 14, 24, 0.72)',
    sidebarBg: 'rgba(8, 11, 20, 0.78)',
    inputBg: 'rgba(14, 20, 34, 0.82)',
    border: 'rgba(0, 240, 255, 0.22)',
    bgUrl: 'agy-theme://local/cyber-rain.gif',
    fx: 'rain',
    fallbackGradient: 'radial-gradient(circle at 20% 20%, #0b253a 0%, #070913 60%, #04050a 100%)',
  },
  {
    id: 'dark-anime',
    name: 'Тёмное Аниме',
    desc: 'Аниме-дождь по стеклу, ночь',
    accent: '#ff3366',
    accentSoft: 'rgba(255, 51, 102, 0.16)',
    panelBg: 'rgba(16, 10, 18, 0.72)',
    sidebarBg: 'rgba(12, 8, 15, 0.80)',
    inputBg: 'rgba(22, 14, 26, 0.84)',
    border: 'rgba(255, 51, 102, 0.24)',
    bgUrl: 'agy-theme://local/dark-anime.gif',
    fx: 'embers',
    fallbackGradient: 'radial-gradient(circle at 75% 25%, #320b1f 0%, #0d0712 60%, #050308 100%)',
  },
  {
    id: 'neon-tokyo',
    name: 'Неон Киберпанк',
    desc: 'Pixel Jeff Mastermind, фиолет',
    accent: '#c084fc',
    accentSoft: 'rgba(192, 132, 252, 0.18)',
    panelBg: 'rgba(14, 10, 26, 0.70)',
    sidebarBg: 'rgba(10, 7, 20, 0.78)',
    inputBg: 'rgba(20, 14, 36, 0.82)',
    border: 'rgba(192, 132, 252, 0.25)',
    bgUrl: 'agy-theme://local/neon-tokyo.gif',
    fx: 'particles',
    fallbackGradient: 'radial-gradient(circle at 50% 10%, #2a1045 0%, #0c081a 60%, #05030b 100%)',
  },
  {
    id: 'abyssal-void',
    name: 'Красная Комната',
    desc: 'Kirokaze пиксель-арт, неон',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    panelBg: 'rgba(8, 16, 14, 0.74)',
    sidebarBg: 'rgba(6, 12, 10, 0.82)',
    inputBg: 'rgba(10, 22, 18, 0.84)',
    border: 'rgba(16, 185, 129, 0.24)',
    bgUrl: 'agy-theme://local/abyssal-void.gif',
    fx: 'matrix',
    fallbackGradient: 'radial-gradient(circle at 30% 80%, #062b1f 0%, #050b09 60%, #020504 100%)',
  },
  {
    id: 'hd-cyber-rain',
    name: 'HD Кибер-город',
    desc: 'Чёткий ночной мегаполис + дождь',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.16)',
    panelBg: 'rgba(10, 14, 24, 0.72)',
    sidebarBg: 'rgba(8, 11, 20, 0.80)',
    inputBg: 'rgba(14, 20, 34, 0.84)',
    border: 'rgba(56, 189, 248, 0.24)',
    bgUrl: 'agy-theme://local/cyber-rain.jpg',
    fx: 'rain',
    fallbackGradient: 'radial-gradient(circle at 20% 20%, #0b253a 0%, #070913 60%, #04050a 100%)',
  },
  {
    id: 'hd-dark-anime',
    name: 'HD Ночное Аниме',
    desc: 'Тёмный арт + живые искры',
    accent: '#fb7185',
    accentSoft: 'rgba(251, 113, 133, 0.16)',
    panelBg: 'rgba(16, 10, 18, 0.72)',
    sidebarBg: 'rgba(12, 8, 15, 0.80)',
    inputBg: 'rgba(22, 14, 26, 0.84)',
    border: 'rgba(251, 113, 133, 0.24)',
    bgUrl: 'agy-theme://local/dark-anime.jpg',
    fx: 'embers',
    fallbackGradient: 'radial-gradient(circle at 75% 25%, #320b1f 0%, #0d0712 60%, #050308 100%)',
  },
  {
    id: 'hd-neon-tokyo',
    name: 'HD Неон Токио',
    desc: 'Синтвейв-неон + частицы',
    accent: '#e879f9',
    accentSoft: 'rgba(232, 121, 249, 0.18)',
    panelBg: 'rgba(14, 10, 26, 0.70)',
    sidebarBg: 'rgba(10, 7, 20, 0.78)',
    inputBg: 'rgba(20, 14, 36, 0.82)',
    border: 'rgba(232, 121, 249, 0.25)',
    bgUrl: 'agy-theme://local/neon-tokyo.jpg',
    fx: 'particles',
    defaultScale: 1.12,
    defaultOffsetX: 6,
    defaultOffsetY: -4,
    fallbackGradient: 'radial-gradient(circle at 50% 10%, #2a1045 0%, #0c081a 60%, #05030b 100%)',
  },
  {
    id: 'winter-night',
    name: 'Зимняя Ночь',
    desc: 'Тёмный снег + живой снегопад',
    accent: '#7dd3fc',
    accentSoft: 'rgba(125, 211, 252, 0.18)',
    panelBg: 'rgba(10, 15, 28, 0.70)',
    sidebarBg: 'rgba(8, 12, 22, 0.78)',
    inputBg: 'rgba(14, 20, 36, 0.82)',
    border: 'rgba(125, 211, 252, 0.24)',
    bgUrl: 'agy-theme://local/winter-night.jpg',
    fx: 'snow',
    fallbackGradient: 'radial-gradient(circle at 30% 20%, #0f2544 0%, #070b16 60%, #03050a 100%)',
  },
  {
    id: 'winter-city',
    name: 'Зимний Город',
    desc: 'Ночные огни и снег',
    accent: '#93c5fd',
    accentSoft: 'rgba(147, 197, 253, 0.18)',
    panelBg: 'rgba(12, 16, 28, 0.70)',
    sidebarBg: 'rgba(9, 13, 24, 0.78)',
    inputBg: 'rgba(16, 22, 38, 0.82)',
    border: 'rgba(147, 197, 253, 0.24)',
    bgUrl: 'agy-theme://local/winter-city.jpg',
    fx: 'snow',
    fallbackGradient: 'radial-gradient(circle at 50% 20%, #152647 0%, #080c18 60%, #04060c 100%)',
  },
  {
    id: 'winter-forest',
    name: 'Северное Сияние',
    desc: 'Зимний лес, аврора и снег',
    accent: '#5eead4',
    accentSoft: 'rgba(94, 234, 212, 0.16)',
    panelBg: 'rgba(8, 18, 22, 0.70)',
    sidebarBg: 'rgba(6, 14, 18, 0.78)',
    inputBg: 'rgba(10, 24, 28, 0.82)',
    border: 'rgba(94, 234, 212, 0.24)',
    bgUrl: 'agy-theme://local/winter-forest.jpg',
    fx: 'snow',
    fallbackGradient: 'radial-gradient(circle at 40% 20%, #0a3136 0%, #061014 60%, #030709 100%)',
  },
  {
    id: 'winter-anime',
    name: 'Зимнее Аниме',
    desc: 'Уютная зима + падающий снег',
    accent: '#bae6fd',
    accentSoft: 'rgba(186, 230, 253, 0.18)',
    panelBg: 'rgba(14, 16, 28, 0.70)',
    sidebarBg: 'rgba(10, 12, 22, 0.78)',
    inputBg: 'rgba(18, 22, 38, 0.82)',
    border: 'rgba(186, 230, 253, 0.24)',
    bgUrl: 'agy-theme://local/winter-anime.jpg',
    fx: 'snow',
    fallbackGradient: 'radial-gradient(circle at 50% 20%, #1a2749 0%, #090c18 60%, #04060c 100%)',
  },
  {
    id: 'hd-abyssal-void',
    name: 'HD Матрица Бездны',
    desc: 'Глубокий тёмный арт + матрица',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.16)',
    panelBg: 'rgba(8, 16, 14, 0.74)',
    sidebarBg: 'rgba(6, 12, 10, 0.82)',
    inputBg: 'rgba(10, 22, 18, 0.84)',
    border: 'rgba(52, 211, 153, 0.24)',
    bgUrl: 'agy-theme://local/abyssal-void.jpg',
    fx: 'matrix',
    fallbackGradient: 'radial-gradient(circle at 30% 80%, #062b1f 0%, #050b09 60%, #020504 100%)',
  },
  {
    id: 'frutiger-aero',
    name: 'Frutiger Aero',
    desc: 'Глянец 2000-х + летающие пузыри',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.22)',
    panelBg: 'rgba(10, 32, 46, 0.56)',
    sidebarBg: 'rgba(8, 28, 42, 0.64)',
    inputBg: 'rgba(10, 36, 48, 0.66)',
    border: 'rgba(125, 211, 252, 0.34)',
    bgUrl: 'agy-theme://local/frutiger-aero.jpg',
    fx: 'bubbles',
    fallbackGradient: 'linear-gradient(180deg, #0ea5e9 0%, #38bdf8 48%, #22c55e 100%)',
  },
  {
    id: 'dreamcore-field',
    name: 'Dreamcore Луг',
    desc: 'Сюрреалистичный луг + сонные блики',
    accent: '#93c5fd',
    accentSoft: 'rgba(147, 197, 253, 0.22)',
    panelBg: 'rgba(14, 24, 38, 0.58)',
    sidebarBg: 'rgba(10, 20, 34, 0.66)',
    inputBg: 'rgba(16, 28, 42, 0.68)',
    border: 'rgba(186, 230, 253, 0.30)',
    bgUrl: 'agy-theme://local/dreamcore-field.jpg',
    fx: 'dream',
    fallbackGradient: 'linear-gradient(180deg, #3b82f6 0%, #93c5fd 52%, #4ade80 100%)',
  },
  {
    id: 'dreamcore-pool',
    name: 'Dreamcore Бассейн',
    desc: 'Poolrooms лиминальный зал + пузыри',
    accent: '#67e8f9',
    accentSoft: 'rgba(103, 232, 249, 0.20)',
    panelBg: 'rgba(10, 24, 30, 0.62)',
    sidebarBg: 'rgba(8, 20, 26, 0.70)',
    inputBg: 'rgba(12, 28, 34, 0.72)',
    border: 'rgba(165, 243, 252, 0.28)',
    bgUrl: 'agy-theme://local/dreamcore-pool.jpg',
    fx: 'bubbles',
    fallbackGradient: 'radial-gradient(circle at 50% 25%, #164e63 0%, #0b1e28 60%, #050f14 100%)',
  },
  {
    id: 'dreamcore-prism',
    name: 'Dreamcore Сфера',
    desc: 'Пастельный сон + сияние сфер',
    accent: '#c4b5fd',
    accentSoft: 'rgba(196, 181, 253, 0.22)',
    panelBg: 'rgba(20, 18, 42, 0.58)',
    sidebarBg: 'rgba(16, 14, 36, 0.66)',
    inputBg: 'rgba(24, 20, 48, 0.68)',
    border: 'rgba(221, 214, 254, 0.30)',
    bgUrl: 'agy-theme://local/dreamcore-prism.png',
    fx: 'dream',
    fallbackGradient: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 50%, #f5d0fe 100%)',
  },
  {
    id: 'weirdcore-portal',
    name: 'Weirdcore Портал',
    desc: 'Ночной портал + VHS-глитч и сферы',
    accent: '#4ade80',
    accentSoft: 'rgba(74, 222, 128, 0.18)',
    panelBg: 'rgba(8, 14, 12, 0.72)',
    sidebarBg: 'rgba(6, 11, 10, 0.78)',
    inputBg: 'rgba(10, 18, 15, 0.80)',
    border: 'rgba(74, 222, 128, 0.26)',
    bgUrl: 'agy-theme://local/weirdcore-portal.png',
    fx: 'weirdcore',
    fallbackGradient: 'radial-gradient(circle at 50% 60%, #0d2b1d 0%, #060b09 60%, #020403 100%)',
  },
  {
    id: 'weirdcore-doors',
    name: 'Weirdcore Двери',
    desc: 'Лиминальная ночь 64 + VHS-шум',
    accent: '#cbd5e1',
    accentSoft: 'rgba(203, 213, 225, 0.16)',
    panelBg: 'rgba(10, 13, 16, 0.72)',
    sidebarBg: 'rgba(7, 10, 12, 0.80)',
    inputBg: 'rgba(13, 16, 20, 0.82)',
    border: 'rgba(203, 213, 225, 0.24)',
    bgUrl: 'agy-theme://local/weirdcore-doors.jpg',
    fx: 'weirdcore',
    fallbackGradient: 'radial-gradient(circle at 50% 15%, #1e293b 0%, #090c10 60%, #030406 100%)',
  },
  {
    id: 'minimal-glass',
    name: 'Чистое Стекло',
    desc: 'Минимализм, мягкий градиент',
    accent: '#60a5fa',
    accentSoft: 'rgba(96, 165, 250, 0.15)',
    panelBg: 'rgba(15, 17, 23, 0.78)',
    sidebarBg: 'rgba(11, 13, 18, 0.84)',
    inputBg: 'rgba(20, 23, 31, 0.88)',
    border: 'rgba(255, 255, 255, 0.10)',
    bgUrl: '',
    fx: 'none',
    fallbackGradient: 'radial-gradient(circle at 15% 15%, #16213e 0%, #0b0d14 55%, #07080c 100%)',
  },
  // --- Рофло-обои ---
  {
    id: 'rofl-46229',
    category: 'rofl',
    name: 'Одна повесть',
    desc: 'Умопомрачительней другой',
    accent: '#e2e8f0',
    accentSoft: 'rgba(226, 232, 240, 0.18)',
    panelBg: 'rgba(12, 13, 16, 0.70)',
    sidebarBg: 'rgba(9, 10, 13, 0.78)',
    inputBg: 'rgba(16, 17, 22, 0.80)',
    border: 'rgba(226, 232, 240, 0.24)',
    bgUrl: 'agy-theme://local/rofl-46229.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #1e293b 0%, #090a0d 100%)',
  },
  {
    id: 'rofl-bazara',
    category: 'rofl',
    name: 'Да ты чё',
    desc: 'Базара нет',
    accent: '#60a5fa',
    accentSoft: 'rgba(96, 165, 250, 0.20)',
    panelBg: 'rgba(12, 16, 26, 0.68)',
    sidebarBg: 'rgba(9, 12, 22, 0.76)',
    inputBg: 'rgba(16, 22, 34, 0.78)',
    border: 'rgba(96, 165, 250, 0.26)',
    bgUrl: 'agy-theme://local/rofl-bazara.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #1d4ed8 0%, #0f172a 100%)',
  },
  {
    id: 'rofl-mama',
    category: 'rofl',
    name: 'Папка Мама',
    desc: 'Легендарная папка',
    accent: '#fde047',
    accentSoft: 'rgba(253, 224, 71, 0.20)',
    panelBg: 'rgba(16, 20, 28, 0.66)',
    sidebarBg: 'rgba(12, 16, 24, 0.74)',
    inputBg: 'rgba(20, 26, 36, 0.78)',
    border: 'rgba(253, 224, 71, 0.28)',
    bgUrl: 'agy-theme://local/rofl-mama.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #eab308 0%, #1e293b 100%)',
  },
  {
    id: 'rofl-cpp',
    category: 'rofl',
    name: 'Выбор пути',
    desc: 'C++ или …',
    accent: '#c084fc',
    accentSoft: 'rgba(192, 132, 252, 0.20)',
    panelBg: 'rgba(14, 14, 24, 0.68)',
    sidebarBg: 'rgba(10, 10, 18, 0.76)',
    inputBg: 'rgba(18, 18, 30, 0.78)',
    border: 'rgba(192, 132, 252, 0.26)',
    bgUrl: 'agy-theme://local/rofl-cpp.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #7e22ce 0%, #0f172a 100%)',
  },
  {
    id: 'rofl-fab',
    category: 'rofl',
    name: 'Вот таким фабом',
    desc: 'Тюлень показывает масштаб',
    accent: '#2dd4bf',
    accentSoft: 'rgba(45, 212, 191, 0.20)',
    panelBg: 'rgba(10, 20, 22, 0.66)',
    sidebarBg: 'rgba(8, 16, 18, 0.74)',
    inputBg: 'rgba(14, 26, 28, 0.78)',
    border: 'rgba(45, 212, 191, 0.26)',
    bgUrl: 'agy-theme://local/rofl-fab.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #0d9488 0%, #0f172a 100%)',
  },
  {
    id: 'rofl-pyaterochka',
    category: 'rofl',
    name: 'Баллы списать',
    desc: 'Карта Пятёрочки',
    accent: '#f87171',
    accentSoft: 'rgba(248, 113, 113, 0.20)',
    panelBg: 'rgba(18, 10, 14, 0.70)',
    sidebarBg: 'rgba(14, 8, 11, 0.78)',
    inputBg: 'rgba(24, 14, 18, 0.80)',
    border: 'rgba(248, 113, 113, 0.28)',
    bgUrl: 'agy-theme://local/rofl-pyaterochka.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #dc2626 0%, #111116 100%)',
  },
  {
    id: 'rofl-medved',
    category: 'rofl',
    name: 'Кто переключил?',
    desc: 'Разъярённый медведь',
    accent: '#fb923c',
    accentSoft: 'rgba(251, 146, 60, 0.20)',
    panelBg: 'rgba(18, 12, 8, 0.70)',
    sidebarBg: 'rgba(14, 9, 6, 0.78)',
    inputBg: 'rgba(24, 16, 10, 0.80)',
    border: 'rgba(251, 146, 60, 0.28)',
    bgUrl: 'agy-theme://local/rofl-medved.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #ea580c 0%, #120b07 100%)',
  },
  {
    id: 'rofl-supchik',
    category: 'rofl',
    name: '3 минуты и обед',
    desc: 'Горячий супчик с говядиной',
    accent: '#ef4444',
    accentSoft: 'rgba(239, 68, 68, 0.22)',
    panelBg: 'rgba(20, 8, 8, 0.70)',
    sidebarBg: 'rgba(15, 6, 6, 0.78)',
    inputBg: 'rgba(26, 10, 10, 0.80)',
    border: 'rgba(239, 68, 68, 0.30)',
    bgUrl: 'agy-theme://local/rofl-supchik.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #b91c1c 0%, #140505 100%)',
  },
  {
    id: 'rofl-dvizhuha',
    category: 'rofl',
    name: 'Движуха!',
    desc: 'Максимальный настрой',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.20)',
    panelBg: 'rgba(10, 16, 28, 0.68)',
    sidebarBg: 'rgba(8, 12, 22, 0.76)',
    inputBg: 'rgba(14, 22, 36, 0.78)',
    border: 'rgba(56, 189, 248, 0.26)',
    bgUrl: 'agy-theme://local/rofl-dvizhuha.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #0284c7 0%, #0f172a 100%)',
  },
  {
    id: 'rofl-hochu',
    category: 'rofl',
    name: 'Я хочу сейчас',
    desc: 'Классика жанра',
    accent: '#f472b6',
    accentSoft: 'rgba(244, 114, 182, 0.20)',
    panelBg: 'rgba(16, 14, 24, 0.66)',
    sidebarBg: 'rgba(12, 10, 18, 0.74)',
    inputBg: 'rgba(20, 18, 30, 0.78)',
    border: 'rgba(244, 114, 182, 0.28)',
    bgUrl: 'agy-theme://local/rofl-hochu.jpg',
    fx: 'none',
    fallbackGradient: 'linear-gradient(135deg, #db2777 0%, #171022 100%)',
  },
];

const DEFAULT_KNOWN_MODELS = [
  'Gemini 4 Neon',
  'Gemini 4 Argon',
  'Gemini 4 Hydrogen',
  'Orchestrator (Neon)',
  'Orchestrator (Argon)',
  'Gemini 3.8 Flash',
  'Claude Opus 5.5',
  'Claude Sonnet 5.5',
  'GPT-OSS 120B (Medium)',
  'Gemini 4 Carbon',
];

const MODEL_NAME_RE = /\b(Gemini|Claude|GPT|DeepSeek|Llama|Mistral|Qwen|O1|O3|O4|Argon|Carbon|Neon|Hydrogen|Thorium|Orchestrator|Krypton|Helium|Xenon|Boron|Sonnet|Opus|Haiku)\b|Оркестратор|Неон/i;
const NOT_MODEL_TEXT_RE = /^(New|Новое|Unavailable|Недоступно|Notice|Инфо|Beta|Бета|Preview|Low|Medium|High|Max|Auto|Низкий|Средний|Высокий|Авто|Recommended|Рекомендуется|Models|Модели|Model|Модель|Model Selection|Выбор модели|View Usage|Использование|Manage|Управлять|Settings|Настройки)$/i;

const PROMPT_MARKER_START = '\u2063\u2063[Системная инструкция модели]\n';
const PROMPT_MARKER_END = '\n[/Системная инструкция]\u2063\u2063\n\n';
const PROMPT_STRIP_RE = /\u2063?\u2063?\[Системная инструкция модели\][\s\S]*?\[\/Системная инструкция\]\u2063?\u2063?\s*/g;

const RU_DICT = {
  // Top-level & Navigation
  'Antigravity': 'Antigravity',
  'Open IDE': 'Открыть IDE',
  'Update': 'Обновить',
  'Update →': 'Обновить →',
  'Update Available': 'Доступно обновление',
  'Restart to Update': 'Перезапустить для обновления',
  'Restart & Update': 'Перезапустить и обновить',
  'Workspace': 'Проекты',
  'Workspaces': 'Проекты',
  'Add Workspace': 'Добавить проект',
  'Open Workspace': 'Открыть проект',
  'Close Workspace': 'Закрыть проект',
  'Switch Workspace': 'Сменить проект',
  'No active workspace': 'Нет активного проекта',
  'No workspace selected': 'Проект не выбран',
  'Project': 'Проект',
  'Projects': 'Проекты',
  'Add Project': 'Добавить проект',
  'Open Project': 'Открыть проект',
  'Open Folder': 'Открыть папку',
  'Open in Explorer': 'Открыть в Проводнике',
  'Open in Terminal': 'Открыть в терминале',
  'Open in IDE': 'Открыть в IDE',
  'View': 'Вид',
  'Window': 'Окно',
  'File': 'Файл',
  'Edit': 'Правка',
  'Help': 'Справка',
  'Home': 'Главная',
  'Inbox': 'Входящие',
  'Overview': 'Обзор',
  'Subagents': 'Субагенты',
  'Subagent': 'Субагент',
  'Agents': 'Агенты',
  'Agent': 'Агент',
  'Swarm': 'Рой агентов',
  'Timeline': 'Хронология',
  'Artifacts': 'Артефакты',
  'Artifact': 'Артефакт',
  'Changes': 'Изменения',
  'Review Changes': 'Проверить изменения',
  'Diff': 'Различия',
  'View Diff': 'Показать изменения',
  'Console': 'Консоль',
  'Logs': 'Логи',
  'Output': 'Вывод',
  'Problems': 'Проблемы',
  'Outline': 'Структура',
  'Tasks': 'Задачи',
  'Task': 'Задача',
  'Background Tasks': 'Фоновые задачи',
  'Running Tasks': 'Активные задачи',
  'No running tasks': 'Нет активных задач',
  'No active subagents': 'Нет активных субагентов',
  'No artifacts': 'Нет артефактов',
  'No changes': 'Нет изменений',
  'No files': 'Нет файлов',
  'No results': 'Ничего не найдено',
  'No results found': 'Ничего не найдено',

  // Sidebar & Conversations
  'New Conversation': 'Новый чат',
  '+ New Conversation': '+ Новый чат',
  'New Chat': 'Новый чат',
  '+ New Chat': '+ Новый чат',
  'Start Conversation': 'Начать чат',
  'Start a new conversation': 'Начать новый чат',
  'Automations': 'Автоматизации',
  'Automation': 'Автоматизация',
  'New Automation': 'Новая автоматизация',
  'Create Automation': 'Создать автоматизацию',
  'Scheduled': 'По расписанию',
  'Schedule': 'Расписание',
  'Customizations': 'Кастомизация',
  'Customization': 'Кастомизация',
  'Pinned': 'Закреплённые',
  'Pinned Conversations': 'Закреплённые чаты',
  'Recent': 'Недавние',
  'Recent Conversations': 'Недавние чаты',
  'All Conversations': 'Все чаты',
  'Conversations': 'Чаты',
  'Conversation': 'Чат',
  'No conversations yet': 'Чатов пока нет',
  'Today': 'Сегодня',
  'Yesterday': 'Вчера',
  'This Week': 'На этой неделе',
  'Last 7 Days': 'За последние 7 дней',
  'Previous 7 Days': 'Предыдущие 7 дней',
  'Last 30 Days': 'За последние 30 дней',
  'Previous 30 Days': 'Предыдущие 30 дней',
  'Older': 'Ранее',
  'Archive': 'Архив',
  'Archived': 'В архиве',
  'Unarchive': 'Разархивировать',
  'Show archived': 'Показать архив',
  'Hide archived': 'Скрыть архив',
  'Filter': 'Фильтр',
  'Sort': 'Сортировка',
  'Sort by': 'Сортировать по',
  'Newest': 'Сначала новые',
  'Oldest': 'Сначала старые',
  'Settings': 'Настройки',
  'Preferences': 'Параметры',
  'Plugins': 'Плагины',
  'Plugin': 'Плагин',
  'Plugins Manager': 'Менеджер плагинов',
  'Manage Plugins': 'Управление плагинами',
  'Install Plugin': 'Установить плагин',
  'Uninstall': 'Удалить',
  'Install': 'Установить',
  'Installed': 'Установлено',
  'Available': 'Доступно',
  'Browse': 'Обзор',
  'Featured': 'Рекомендуемые',
  'Recommended': 'Рекомендуется',
  'Marketplace': 'Маркетплейс',
  'Agent Marketplace': 'Магазин плагинов',
  'Skills': 'Навыки',
  'Skill': 'Навык',
  'New Skill': 'Новый навык',
  'Rules': 'Правила',
  'Rule': 'Правило',
  'New Rule': 'Новое правило',
  'Global Rules': 'Глобальные правила',
  'Workspace Rules': 'Правила проекта',
  'MCP Servers': 'MCP-серверы',
  'MCP Server': 'MCP-сервер',
  'Add MCP Server': 'Добавить MCP-сервер',
  'Workflows': 'Воркфлоу',
  'Workflow': 'Воркфлоу',
  'Hooks': 'Хуки',
  'Sidecars': 'Сайдкары',
  'Connected Accounts': 'Подключённые аккаунты',
  'Accounts': 'Аккаунты',
  'Account': 'Аккаунт',
  'Connect': 'Подключить',
  'Connected': 'Подключено',
  'Disconnect': 'Отключить',
  'Disconnected': 'Отключено',
  'Reconnect': 'Переподключить',

  // Composer, Input & Chat Actions
  'Ask anything, @ to mention, / for actions': 'Спроси что угодно, @ — упомянуть, / — команды',
  'Ask anything...': 'Спроси что угодно...',
  'Ask anything': 'Спроси что угодно',
  'Type a message...': 'Введите сообщение...',
  'Write a message...': 'Напишите сообщение...',
  'Follow up...': 'Уточнить...',
  'Add context': 'Добавить контекст',
  'Mention': 'Упомянуть',
  'Slash commands': 'Команды /',
  'Commands': 'Команды',
  'Attach': 'Прикрепить',
  'Attach file': 'Прикрепить файл',
  'Attach image': 'Прикрепить изображение',
  'Add files': 'Добавить файлы',
  'Drop files here': 'Перетащите файлы сюда',
  'Voice': 'Голос',
  'Voice input': 'Голосовой ввод',
  'Record': 'Запись',
  'Dictate': 'Диктовка',
  'Send': 'Отправить',
  'Send message': 'Отправить сообщение',
  'Queue message': 'В очередь',
  'Queued': 'В очереди',
  'Stop': 'Стоп',
  'Stop generating': 'Остановить генерацию',
  'Cancel': 'Отмена',
  'Planning': 'План',
  'Plan': 'План',
  'Fast': 'Быстро',
  'Turbo': 'Турбо',
  'Auto': 'Авто',
  'Default': 'По умолчанию',
  'Custom': 'Свой',
  'Chat': 'Чат',
  'Ask': 'Вопрос',
  'Code': 'Код',
  'Mode': 'Режим',
  'Thinking': 'Размышление',
  'Thinking...': 'Думаю...',
  'Thought for': 'Размышлял',
  'Effort': 'Усилие',
  'Thinking Effort': 'Глубина размышлений',
  'Reasoning Effort': 'Уровень размышлений',
  'Low': 'Низкий',
  'Medium': 'Средний',
  'High': 'Высокий',
  'Max': 'Макс.',
  'Minimal': 'Мин.',
  'None': 'Нет',
  'Off': 'Выкл',
  'On': 'Вкл',
  'Working': 'Работаю...',
  'Working...': 'Работаю...',
  'Generating': 'Генерация...',
  'Generating...': 'Генерация...',
  'Loading': 'Загрузка',
  'Loading...': 'Загрузка...',
  'Connecting...': 'Подключение...',
  'Waiting...': 'Ожидание...',
  'Waiting for input': 'Ожидание ответа',
  'Waiting for approval': 'Ожидание подтверждения',
  'Needs approval': 'Требуется подтверждение',
  'Ready': 'Готов',
  'Idle': 'Ожидание',
  'Active': 'Активно',
  'Running': 'Выполняется',
  'Paused': 'Пауза',
  'Completed': 'Завершено',
  'Complete': 'Завершено',
  'Finished': 'Готово',
  'Done': 'Готово',
  'Success': 'Успешно',
  'Failed': 'Ошибка',
  'Error': 'Ошибка',
  'Warning': 'Предупреждение',
  'Info': 'Инфо',
  'Cancelled': 'Отменено',
  'Stopped': 'Остановлено',
  'Timeout': 'Таймаут',
  'Offline': 'Не в сети',
  'Online': 'В сети',
  'Show more': 'Показать ещё',
  'Show less': 'Свернуть',
  'Show all': 'Показать все',
  'See more': 'Показать ещё',
  'See less': 'Свернуть',
  'See all': 'Показать все',
  'Other Chats': 'Другие чаты',
  'Updated': 'Обновлено',
  'now': 'сейчас',
  'Show details': 'Подробнее',
  'Hide details': 'Скрыть детали',
  'Show output': 'Показать вывод',
  'Hide output': 'Скрыть вывод',
  'Expand': 'Развернуть',
  'Expand all': 'Развернуть всё',
  'Collapse': 'Свернуть',
  'Collapse all': 'Свернуть всё',
  'Copy': 'Копировать',
  'Copy code': 'Копировать код',
  'Copy link': 'Копировать ссылку',
  'Copy path': 'Копировать путь',
  'Copied': 'Скопировано',
  'Copied!': 'Скопировано!',
  'Retry': 'Повторить',
  'Try again': 'Попробовать снова',
  'Regenerate': 'Перегенерировать',
  'Continue': 'Продолжить',
  'Proceed': 'Продолжить',
  'Resume': 'Возобновить',
  'Skip': 'Пропустить',
  'Dismiss': 'Скрыть',
  'Ignore': 'Игнорировать',
  'Submit': 'Отправить',
  'Confirm': 'Подтвердить',
  'Save': 'Сохранить',
  'Saved': 'Сохранено',
  'Save changes': 'Сохранить изменения',
  'Discard': 'Отменить',
  'Discard changes': 'Отменить изменения',
  'Delete': 'Удалить',
  'Remove': 'Убрать',
  'Rename': 'Переименовать',
  'Duplicate': 'Дублировать',
  'Pin': 'Закрепить',
  'Unpin': 'Открепить',
  'Close': 'Закрыть',
  'Close all': 'Закрыть все',
  'Open': 'Открыть',
  'Create': 'Создать',
  'Add': 'Добавить',
  'New': 'Новое',
  'Edit message': 'Изменить сообщение',
  'Fork': 'Ответвить',
  'Fork conversation': 'Ответвить чат',
  'Share': 'Поделиться',
  'Export': 'Экспорт',
  'Import': 'Импорт',
  'Upload': 'Загрузить',
  'Download': 'Скачать',
  'Refresh': 'Обновить',
  'Reload': 'Перезагрузить',
  'Restart': 'Перезапустить',
  'Clear': 'Очистить',
  'Clear all': 'Очистить всё',
  'Clear history': 'Очистить историю',
  'Back': 'Назад',
  'Forward': 'Вперёд',
  'Next': 'Далее',
  'Previous': 'Назад',
  'Search': 'Поиск',
  'Search...': 'Поиск...',
  'Search conversations...': 'Поиск по чатам...',
  'Search files...': 'Поиск файлов...',
  'Search settings': 'Поиск по настройкам',
  'Search settings...': 'Поиск по настройкам...',
  'History': 'История',
  'Files': 'Файлы',
  'Terminal': 'Терминал',
  'Browser': 'Браузер',
  'Preview': 'Предпросмотр',
  'Models': 'Модели',
  'Model': 'Модель',
  'Model Selection': 'Выбор модели',
  'Select model': 'Выберите модель',
  'Unavailable': 'Недоступно',
  'Beta': 'Бета',
  'New Tab': 'Новая вкладка',
  'New Window': 'Новое окно',
  'Close Tab': 'Закрыть вкладку',
  'Close Window': 'Закрыть окно',

  // Permissions & Approvals
  'Always allow': 'Всегда разрешать',
  'Allow always': 'Всегда разрешать',
  'Allow once': 'Разрешить один раз',
  'Allow for session': 'Разрешить на сессию',
  'Allow': 'Разрешить',
  'Approve': 'Одобрить',
  'Approve all': 'Одобрить всё',
  'Deny': 'Отклонить',
  'Reject': 'Отклонить',
  'Reject all': 'Отклонить всё',
  'Accept': 'Принять',
  'Accept all': 'Принять всё',
  'Keep': 'Оставить',
  'Keep all': 'Оставить всё',
  'Undo': 'Отменить',
  'Undo all': 'Отменить всё',
  'Redo': 'Повторить',
  'Revert': 'Откатить',
  'Apply': 'Применить',
  'Apply changes': 'Применить изменения',
  'Reset': 'Сбросить',
  'Reset all': 'Сбросить всё',
  'Reset to defaults': 'Сбросить по умолчанию',
  'Restore defaults': 'Восстановить по умолчанию',
  'Enable': 'Включить',
  'Disable': 'Выключить',
  'Enabled': 'Включено',
  'Disabled': 'Выключено',

  // Settings Panel & Sections
  'General': 'Основные',
  'Appearance': 'Внешний вид',
  'Theme': 'Тема',
  'Color Theme': 'Цветовая тема',
  'Dark': 'Тёмная',
  'Light': 'Светлая',
  'System': 'Системная',
  'Language': 'Язык',
  'Interface': 'Интерфейс',
  'Editor': 'Редактор',
  'Font': 'Шрифт',
  'Font Size': 'Размер шрифта',
  'Zoom': 'Масштаб',
  'Zoom In': 'Увеличить',
  'Zoom Out': 'Уменьшить',
  'Actual Size': 'Обычный размер',
  'Profile': 'Профиль',
  'Sign in': 'Войти',
  'Sign out': 'Выйти',
  'Log in': 'Войти',
  'Log out': 'Выйти',
  'Subscription': 'Подписка',
  'Billing': 'Оплата',
  'Usage': 'Использование',
  'View Usage': 'Использование',
  'Notice': 'Инфо',
  'Quota': 'Квота',
  'Limits': 'Лимиты',
  'Context': 'Контекст',
  'Context Window': 'Окно контекста',
  'Compact': 'Сжать контекст',
  'Compacting': 'Сжимаю контекст',
  'Compacting...': 'Сжимаю контекст…',
  'Compacting…': 'Сжимаю контекст…',
  'Compacting context': 'Сжимаю контекст',
  'Compacting context...': 'Сжимаю контекст…',
  'Compacting conversation': 'Сжимаю диалог',
  'Compacting conversation...': 'Сжимаю диалог…',
  'Compacted': 'Контекст сжат',
  'Context compacted': 'Контекст сжат',
  'Conversation compacted': 'Диалог сжат',
  'Security': 'Безопасность',
  'Privacy': 'Приватность',
  'Permissions': 'Разрешения',
  'Approvals': 'Подтверждения',
  'Approval Mode': 'Режим подтверждений',
  'Always ask': 'Всегда спрашивать',
  'Ask before running': 'Спрашивать перед запуском',
  'Auto-approve': 'Авто-подтверждение',
  'Auto-run': 'Авто-запуск',
  'Sandbox': 'Песочница',
  'Keyboard Shortcuts': 'Горячие клавиши',
  'Keybindings': 'Сочетания клавиш',
  'Shortcuts': 'Горячие клавиши',
  'Notifications': 'Уведомления',
  'Sound': 'Звук',
  'Sounds': 'Звуки',
  'Updates': 'Обновления',
  'Auto-update': 'Автообновление',
  'Check for Updates': 'Проверить обновления',
  'Up to date': 'Актуальная версия',
  'About': 'О программе',
  'Version': 'Версия',
  'Changelog': 'Список изменений',
  'Release Notes': 'Что нового',
  'Docs': 'Документация',
  'Documentation': 'Документация',
  'Feedback': 'Обратная связь',
  'Send Feedback': 'Отправить отзыв',
  'Report Bug': 'Сообщить об ошибке',
  'Support': 'Поддержка',
  'Manage': 'Управлять',
  'Configure': 'Настроить',
  'Advanced': 'Расширенные',
  'Experimental': 'Экспериментальные',
  'Features': 'Функции',
  'Developer': 'Для разработчиков',
  'Debug': 'Отладка',
  'Debug Console': 'Консоль отладки',
  'Telemetry': 'Телеметрия',
  'Clear Cache': 'Очистить кэш',
  'Network': 'Сеть',
  'Proxy': 'Прокси',
  'Remote': 'Удалённо',
  'Local': 'Локально',
  'Connect to WSL': 'Подключиться к WSL',
  'Reopen Locally': 'Открыть локально',
  'IDE Integration': 'Интеграция с IDE',
  'Install CLI': 'Установить CLI',
  'Always on Top': 'Поверх всех окон',
  'Toggle Sidebar': 'Переключить боковую панель',
  'Toggle Panel': 'Переключить панель',
  'Toggle Terminal': 'Переключить терминал',
  'Show Sidebar': 'Показать боковую панель',
  'Hide Sidebar': 'Скрыть боковую панель',
  'Show Overview': 'Показать обзор',
  'Hide Overview': 'Скрыть обзор',
  'Open Settings': 'Открыть настройки',
  'Quick Actions': 'Быстрые действия',
  'Recent Files': 'Недавние файлы',
  'Open Files': 'Открытые файлы',
  'Modified': 'Изменён',
  'Created': 'Создан',
  'Deleted': 'Удалён',
  'Renamed': 'Переименован',
  'Just now': 'Только что',
  'a moment ago': 'только что',
  'Unknown': 'Неизвестно',
  'Optional': 'Необязательно',
  'Required': 'Обязательно',
  'Copy Project Name': 'Скопировать название проекта',
  'Project Settings': 'Настройки проекта',
  'Show in File Explorer': 'Показать в Проводнике',
  'Show in Explorer': 'Показать в Проводнике',
  'Reveal in File Explorer': 'Показать в Проводнике',
  'Reveal in Finder': 'Показать в Проводнике',
  'Delete Project': 'Удалить проект',
  'Remove Project': 'Убрать проект',
  'Rename Project': 'Переименовать проект',
  'Copy Conversation ID': 'Скопировать ID чата',
  'Copy Trajectory ID': 'Скопировать ID траектории',
  'Open in New Window': 'Открыть в новом окне',
  'Pin Conversation': 'Закрепить чат',
  'Unpin Conversation': 'Открепить чат',
  'Archive Conversation': 'Архивировать чат',
  'Export Conversation': 'Экспортировать чат',
  'Share Conversation': 'Поделиться чатом',
  'Duplicate Conversation': 'Дублировать чат',
  'Mark as Read': 'Отметить как прочитанное',
  'Mark as Unread': 'Отметить как непрочитанное',
  'What should we build today?': 'Что создадим сегодня?',
  'What are we building today?': 'Что будем делать сегодня?',
  'What can I help you build today?': 'Чем помочь сегодня?',
  'How can I help you today?': 'Чем помочь сегодня?',
  'Ask anything to get started': 'Напиши что угодно, чтобы начать',
  'Yes': 'Да',
  'No': 'Нет',
  'OK': 'ОК',

  // Complete Settings, Tooltips, Popovers & UI hints
  'Account & Billing': 'Аккаунт и оплата',
  'Account Settings': 'Настройки аккаунта',
  'Active Conversation': 'Активный чат',
  'Add Rule': 'Добавить правило',
  'Add Skill': 'Добавить навык',
  'Add a rule': 'Добавить правило',
  'Add a skill': 'Добавить навык',
  'Add custom instruction': 'Добавить инструкцию',
  'Add to context': 'Добавить в контекст',
  'Agent Mode': 'Режим агента',
  'Agent Settings': 'Настройки агента',
  'Agentic Mode': 'Автономный режим',
  'All Files': 'Все файлы',
  'Allow all': 'Разрешить всё',
  'Allow Commands': 'Разрешить команды',
  'Allow File Edits': 'Разрешить правку файлов',
  'Allow Network': 'Разрешить сеть',
  'Allow Terminal Commands': 'Разрешить команды терминала',
  'Allowlist': 'Белый список',
  'App': 'Приложение',
  'App Settings': 'Настройки приложения',
  'Application': 'Приложение',
  'Apply Diff': 'Применить изменения',
  'Attach Context': 'Прикрепить контекст',
  'Attach Files': 'Прикрепить файлы',
  'Attach Image': 'Прикрепить изображение',
  'Auto-accept': 'Авто-принятие',
  'Auto-approve Safe Commands': 'Авто-подтверждение безопасных команд',
  'Auto-compact': 'Авто-сжатие контекста',
  'Auto-continue': 'Авто-продолжение',
  'Auto-execute': 'Авто-выполнение',
  'Auto-follow': 'Авто-прокрутка',
  'Auto-open': 'Авто-открытие',
  'Auto-play': 'Авто-воспроизведение',
  'Auto-refresh': 'Авто-обновление',
  'Auto-run commands': 'Авто-запуск команд',
  'Auto-save': 'Автосохранение',
  'Auto-scroll': 'Автопрокрутка',
  'Auto-start': 'Автозапуск',
  'Automatic': 'Автоматически',
  'Autonomous': 'Автономный',
  'Background': 'Фон',
  'Back to chat': 'Вернуться в чат',
  'Bad response': 'Плохой ответ',
  'Good response': 'Хороший ответ',
  'Beta Features': 'Бета-функции',
  'Browser Agent': 'Браузерный агент',
  'Browser Automation': 'Автоматизация браузера',
  'Browser Control': 'Управление браузером',
  'Browser Settings': 'Настройки браузера',
  'Built-in Browser': 'Встроенный браузер',
  'Cancel request': 'Отменить запрос',
  'Change': 'Изменить',
  'Change model': 'Сменить модель',
  'Chat History': 'История чатов',
  'Chat Settings': 'Настройки чата',
  'Check again': 'Проверить снова',
  'Check now': 'Проверить сейчас',
  'Checking for updates...': 'Проверка обновлений...',
  'Choose folder': 'Выберите папку',
  'Choose model': 'Выберите модель',
  'Clear chat': 'Очистить чат',
  'Clear logs': 'Очистить логи',
  'Clear notifications': 'Очистить уведомления',
  'Click to copy': 'Нажмите, чтобы скопировать',
  'Click to expand': 'Нажмите, чтобы развернуть',
  'Click to open': 'Нажмите, чтобы открыть',
  'Close Panel': 'Закрыть панель',
  'Close Preview': 'Закрыть предпросмотр',
  'Close Sidebar': 'Скрыть боковую панель',
  'Code Execution': 'Выполнение кода',
  'Code Style': 'Стиль кода',
  'Collapse Sidebar': 'Свернуть боковую панель',
  'Command': 'Команда',
  'Command Palette': 'Палитра команд',
  'Compact Context': 'Сжать контекст',
  'Compact conversation': 'Сжать диалог',
  'Compact History': 'Сжать историю',
  'Completion': 'Автодополнение',
  'Configuration': 'Конфигурация',
  'Confirm Action': 'Подтвердите действие',
  'Confirm Delete': 'Подтвердите удаление',
  'Confirmation': 'Подтверждение',
  'Connection': 'Подключение',
  'Context Limit': 'Лимит контекста',
  'Context Usage': 'Использование контекста',
  'Conversation History': 'История диалогов',
  'Conversation Settings': 'Настройки диалога',
  'Copy Message': 'Копировать сообщение',
  'Copy Response': 'Копировать ответ',
  'Copy Output': 'Копировать вывод',
  'Create New': 'Создать новый',
  'Create Rule': 'Создать правило',
  'Create Skill': 'Создать навык',
  'Current Workspace': 'Текущий проект',
  'Custom Instructions': 'Пользовательские инструкции',
  'Custom Models': 'Кастомные модели',
  'Custom Prompt': 'Свой промпт',
  'Custom Rules': 'Свои правила',
  'Customize': 'Настроить',
  'Daily Limit': 'Дневной лимит',
  'Danger Zone': 'Опасная зона',
  'Dark Mode': 'Тёмная тема',
  'Light Mode': 'Светлая тема',
  'Data & Privacy': 'Данные и приватность',
  'Data Controls': 'Управление данными',
  'Default Model': 'Модель по умолчанию',
  'Default Mode': 'Режим по умолчанию',
  'Delete Conversation': 'Удалить чат',
  'Delete Chat': 'Удалить чат',
  'Delete File': 'Удалить файл',
  'Denylist': 'Чёрный список',
  'Desktop Notifications': 'Уведомления на рабочем столе',
  'Details': 'Подробности',
  'Developer Mode': 'Режим разработчика',
  'Developer Tools': 'Инструменты разработчика',
  'Diagnostic Logs': 'Логи диагностики',
  'Diagnostics': 'Диагностика',
  'Diff View': 'Просмотр изменений',
  'Disable All': 'Отключить всё',
  'Display': 'Отображение',
  'Do not ask again': 'Больше не спрашивать',
  'Download Update': 'Скачать обновление',
  'Edit Prompt': 'Редактировать промпт',
  'Edit Rule': 'Редактировать правило',
  'Edit Skill': 'Редактировать навык',
  'Enable All': 'Включить всё',
  'Enable Notifications': 'Включить уведомления',
  'Enable Sounds': 'Включить звуки',
  'Environment': 'Окружение',
  'Environment Variables': 'Переменные окружения',
  'Execution': 'Выполнение',
  'Execution Policy': 'Политика выполнения',
  'Expand Sidebar': 'Развернуть боковую панель',
  'Export Chat': 'Экспорт чата',
  'Export Logs': 'Экспорт логов',
  'Extensions': 'Расширения',
  'Fast Mode': 'Быстрый режим',
  'File Access': 'Доступ к файлам',
  'File Changes': 'Изменения файлов',
  'File System': 'Файловая система',
  'Follow System': 'Как в системе',
  'Font Family': 'Шрифт',
  'Full Access': 'Полный доступ',
  'Full Screen': 'Полный экран',
  'Generate': 'Сгенерировать',
  'Get Help': 'Помощь',
  'Global': 'Глобально',
  'Global Settings': 'Глобальные настройки',
  'Go Back': 'Назад',
  'Go Forward': 'Вперёд',
  'Hardware Acceleration': 'Аппаратное ускорение',
  'Help & Support': 'Помощь и поддержка',
  'Hide': 'Скрыть',
  'Hide Panel': 'Скрыть панель',
  'Hide Terminal': 'Скрыть терминал',
  'High Effort': 'Высокое усилие',
  'Low Effort': 'Низкое усилие',
  'Medium Effort': 'Среднее усилие',
  'Hotkeys': 'Горячие клавиши',
  'Images': 'Изображения',
  'Import Settings': 'Импорт настроек',
  'Index': 'Индекс',
  'Indexing': 'Индексация',
  'Inline': 'Встроенный',
  'Input': 'Ввод',
  'Inspect': 'Проверить',
  'Instructions': 'Инструкции',
  'Integrations': 'Интеграции',
  'Keep Awake': 'Не давать засыпать',
  'Key': 'Ключ',
  'Keyboard': 'Клавиатура',
  'Launch at Login': 'Запускать при входе в систему',
  'Launch on Startup': 'Запускать при старте Windows',
  'Layout': 'Макет',
  'Learn more': 'Подробнее',
  'Leave feedback': 'Оставить отзыв',
  'License': 'Лицензия',
  'Line Numbers': 'Номера строк',
  'Line Wrap': 'Перенос строк',
  'Live': 'Live',
  'Live Voice': 'Голосовой Live',
  'Local Models': 'Локальные модели',
  'Log Level': 'Уровень логирования',
  'Manage Account': 'Управление аккаунтом',
  'Manage Models': 'Управление моделями',
  'Manage Rules': 'Управление правилами',
  'Manage Skills': 'Управление навыками',
  'Manage Workspaces': 'Управление проектами',
  'Markdown': 'Markdown',
  'Max Tokens': 'Макс. токенов',
  'Memory': 'Память',
  'Menu': 'Меню',
  'Message': 'Сообщение',
  'Messages': 'Сообщения',
  'Microphone': 'Микрофон',
  'Minimize': 'Свернуть',
  'More': 'Ещё',
  'More actions': 'Ещё действия',
  'More options': 'Дополнительные опции',
  'Mute': 'Без звука',
  'Name': 'Название',
  'Navigation': 'Навигация',
  'Network Settings': 'Настройки сети',
  'New Folder': 'Новая папка',
  'New Message': 'Новое сообщение',
  'New Session': 'Новая сессия',
  'New Task': 'Новая задача',
  'Next Match': 'Следующее совпадение',
  'No active tasks': 'Нет активных задач',
  'No data': 'Нет данных',
  'No items': 'Список пуст',
  'No messages': 'Нет сообщений',
  'No updates available': 'Обновлений нет',
  'Notification Sound': 'Звук уведомления',
  'Only ask when needed': 'Спрашивать только при необходимости',
  'Open Browser': 'Открыть браузер',
  'Open DevTools': 'Открыть DevTools',
  'Open File': 'Открыть файл',
  'Open Logs': 'Открыть логи',
  'Open Logs Folder': 'Открыть папку логов',
  'Open Menu': 'Открыть меню',
  'Open Terminal': 'Открыть терминал',
  'Options': 'Опции',
  'Other': 'Другое',
  'Output Format': 'Формат вывода',
  'Overview Panel': 'Панель обзора',
  'Paste': 'Вставить',
  'Path': 'Путь',
  'Performance': 'Производительность',
  'Permission Mode': 'Режим разрешений',
  'Personalization': 'Персонализация',
  'Plan Mode': 'Режим планирования',
  'Play Sound': 'Воспроизводить звук',
  'Plugin Settings': 'Настройки плагинов',
  'Policies': 'Политики',
  'Policy': 'Политика',
  'Port': 'Порт',
  'Preferences & Settings': 'Настройки и параметры',
  'Privacy Policy': 'Политика конфиденциальности',
  'Prompt': 'Промпт',
  'Prompts': 'Промпты',
  'Provider': 'Провайдер',
  'Providers': 'Провайдеры',
  'Proxy Settings': 'Настройки прокси',
  'Proxy URL': 'URL прокси',
  'Quick Open': 'Быстрое открытие',
  'Quick Switch': 'Быстрое переключение',
  'Quit': 'Выход',
  'Rate Limit': 'Лимит запросов',
  'Read-only': 'Только чтение',
  'Reasoning': 'Рассуждения',
  'Recent Projects': 'Недавние проекты',
  'Recent Workspaces': 'Недавние проекты',
  'Recording...': 'Идёт запись...',
  'Reload Window': 'Перезагрузить окно',
  'Remaining': 'Осталось',
  'Remove Workspace': 'Убрать проект',
  'Rename Conversation': 'Переименовать чат',
  'Reopen': 'Открыть снова',
  'Reset Settings': 'Сбросить настройки',
  'Resets in': 'Сброс через',
  'Response': 'Ответ',
  'Restart App': 'Перезапустить приложение',
  'Restart Required': 'Требуется перезапуск',
  'Restore': 'Восстановить',
  'Review': 'Проверка',
  'Review Policy': 'Политика проверки',
  'Run': 'Запустить',
  'Run Command': 'Выполнить команду',
  'Run in Terminal': 'Запустить в терминале',
  'Safe Mode': 'Безопасный режим',
  'Sandbox Mode': 'Режим песочницы',
  'Scale': 'Масштаб',
  'Scroll to bottom': 'Прокрутить вниз',
  'Search Chats': 'Поиск чатов',
  'Search History': 'Поиск по истории',
  'Search Marketplace': 'Поиск в магазине',
  'Search Plugins': 'Поиск плагинов',
  'Security & Privacy': 'Безопасность и приватность',
  'Select': 'Выбрать',
  'Select All': 'Выделить всё',
  'Select Folder': 'Выбрать папку',
  'Select Model': 'Выбрать модель',
  'Select Workspace': 'Выбрать проект',
  'Send on Enter': 'Отправка по Enter',
  'Session': 'Сессия',
  'Sessions': 'Сессии',
  'Set as default': 'Сделать по умолчанию',
  'Shell': 'Оболочка',
  'Shortcut': 'Горячая клавиша',
  'Show': 'Показать',
  'Show All': 'Показать всё',
  'Show Diff': 'Показать изменения',
  'Show Hidden Files': 'Показывать скрытые файлы',
  'Show Line Numbers': 'Показывать номера строк',
  'Show Panel': 'Показать панель',
  'Show Preview': 'Показать предпросмотр',
  'Show Terminal': 'Показать терминал',
  'Show Thinking': 'Показывать размышления',
  'Show Timestamps': 'Показывать время сообщений',
  'Sidebar': 'Боковая панель',
  'Sign In with Google': 'Войти через Google',
  'Slash Commands': 'Слэш-команды',
  'Sound Effects': 'Звуковые эффекты',
  'Source': 'Источник',
  'Spell Check': 'Проверка орфографии',
  'Start': 'Запустить',
  'Start Chat': 'Начать чат',
  'Start Voice': 'Начать голосовой ввод',
  'Status': 'Статус',
  'Stop Agent': 'Остановить агента',
  'Stop Voice': 'Остановить голос',
  'Storage': 'Хранилище',
  'Streaming': 'Потоковый вывод',
  'Suggest': 'Предложить',
  'Suggestions': 'Подсказки',
  'Switch Account': 'Сменить аккаунт',
  'Switch Model': 'Сменить модель',
  'Sync': 'Синхронизация',
  'System Prompt': 'Системный промпт',
  'System Tray': 'Системный трей',
  'Tab': 'Вкладка',
  'Tabs': 'Вкладки',
  'Terminal Access': 'Доступ к терминалу',
  'Terminal Commands': 'Команды терминала',
  'Terminal Settings': 'Настройки терминала',
  'Terms of Service': 'Условия использования',
  'Text Size': 'Размер текста',
  'Theme Mode': 'Режим темы',
  'Thinking Mode': 'Режим размышлений',
  'Time': 'Время',
  'Tips': 'Подсказки',
  'Toggle': 'Переключить',
  'Toggle Full Screen': 'Полноэкранный режим',
  'Toggle Theme': 'Переключить тему',
  'Token Usage': 'Расход токенов',
  'Tokens': 'Токены',
  'Tool': 'Инструмент',
  'Tool Approvals': 'Подтверждение инструментов',
  'Tool Calls': 'Вызовы инструментов',
  'Tools': 'Инструменты',
  'Tooltip': 'Подсказка',
  'Tray Icon': 'Значок в трее',
  'Troubleshooting': 'Устранение неполадок',
  'Trust': 'Доверять',
  'Trusted': 'Доверенный',
  'Turbo Mode': 'Турбо-режим',
  'Type': 'Тип',
  'UI Scale': 'Масштаб интерфейса',
  'Unmute': 'Включить звук',
  'Untitled Conversation': 'Новый диалог',
  'Untitled Chat': 'Новый чат',
  'Untitled': 'Без названия',
  'Update Now': 'Обновить сейчас',
  'Update Ready': 'Обновление готово',
  'Usage & Limits': 'Использование и лимиты',
  'Usage Limit': 'Лимит использования',
  'Use System Proxy': 'Использовать системный прокси',
  'User': 'Пользователь',
  'User Rules': 'Правила пользователя',
  'User Settings': 'Настройки пользователя',
  'Value': 'Значение',
  'Verbosity': 'Подробность вывода',
  'Verify': 'Проверить',
  'View All': 'Показать все',
  'View Details': 'Подробнее',
  'View File': 'Открыть файл',
  'View Logs': 'Показать логи',
  'View More': 'Показать ещё',
  'Voice Mode': 'Голосовой режим',
  'Voice Settings': 'Настройки голоса',
  'Volume': 'Громкость',
  'Weekly Limit': 'Недельный лимит',
  'Weekly limit': 'Недельный лимит',
  '5h limit': 'Лимит за 5ч',
  '5h Limit': 'Лимит за 5ч',
  'Gemini Models': 'Модели Gemini',
  'Claude and GPT models': 'Модели Claude и GPT',
  'Claude and GPT Models': 'Модели Claude и GPT',
  'Other Models': 'Другие модели',
  'All Models': 'Все модели',
  'left': 'осталось',
  'Left': 'Осталось',
  'Welcome': 'Добро пожаловать',
  'Welcome to Antigravity': 'Добро пожаловать в Antigravity',
  'Word Wrap': 'Перенос по словам',
  'Workspace Settings': 'Настройки проекта',
  'WSL': 'WSL',
  'Zoom Level': 'Уровень масштаба',

  // Antigravity 2.33.0 Settings & UI exact labels
  'Interface Layout': 'Компоновка интерфейса',
  'Knowledge Work': 'Работа с текстами и задачами',
  'Software Engineering': 'Разработка ПО',
  'Global Permissions': 'Глобальные разрешения',
  'Permission Preset': 'Профиль разрешений',
  'Tool Permissions': 'Разрешения инструментов',
  'Network Access Rules': 'Правила доступа к сети',
  'Queued Messages': 'Очередь сообщений',
  'Queue': 'В очередь',
  'Send Immediately': 'Отправлять сразу',
  'System default': 'По умолчанию в системе',
  'System Default': 'По умолчанию в системе',
  'Local Checkout': 'Локальная ветка',
  'This Computer': 'Этот компьютер',
  'Voice Mode': 'Голосовой режим',
  'Audio': 'Аудио',
  'Speaker': 'Динамик',
  'Output device': 'Устройство вывода',
  'Input device': 'Устройство ввода',
  'Auto-detect': 'Автоопределение',
  'Billing & Plan': 'План и оплата',
  'Plan & Billing': 'План и оплата',
  'Integrations & MCP': 'Интеграции и MCP',
  'Agent Behavior': 'Поведение агента',
  'Keybindings & Shortcuts': 'Горячие клавиши',
  'Browser & Preview': 'Браузер и предпросмотр',
  'Conversation Steps': 'Шаги диалога',
  'Verbose': 'Подробно',
  'Contrast': 'Контрастность',
  'Strong': 'Высокая',
  'Dark Theme': 'Тёмная тема',
  'Light Theme': 'Светлая тема',
  'Preset': 'Пресет',
  'Default Dark': 'Тёмная по умолчанию',
  'Default Light': 'Светлая по умолчанию',
  'Foreground': 'Цвет текста',
  'Accent': 'Акцент',
  'Code Preview': 'Предпросмотр кода',
  'Advanced Settings': 'Расширенные настройки',
  'Not in Project': 'Вне проекта',
  'Give Feedback': 'Оставить отзыв',
  // Standalone agent tool-step action verbs (when file name is in a separate <span>)
  'Edited': 'Изменено',
  'Editing': 'Правка',
  'Read': 'Прочитано',
  'Reading': 'Чтение',
  'Wrote': 'Записано',
  'Writing': 'Запись',
  'Created': 'Создано',
  'Creating': 'Создание',
  'Deleted': 'Удалено',
  'Deleting': 'Удаление',
  'Ran': 'Выполнено',
  'Running': 'Выполняется',
  'Searched': 'Поиск',
  'Searching': 'Поиск',
  'Viewed': 'Просмотрено',
  'Viewing': 'Просмотр',
  'Analyzed': 'Проанализировано',
  'Analyzing': 'Анализ',
  'Listed': 'Список',
  'Listing': 'Список',
  'Checked': 'Проверено',
  'Checking': 'Проверка',
  // Antigravity 2.33.0 Agent error banner & inline error step
  'Agent terminated due to error': 'Агент остановлен из-за ошибки',
  'Agent execution terminated due to error': 'Выполнение агента остановлено из-за ошибки',
  'Agent execution terminated due to error.': 'Выполнение агента остановлено из-за ошибки.',
  'You can prompt the model to try again or start a new conversation if the error persists.': 'Вы можете попросить модель попробовать снова или начать новый диалог, если ошибка повторится.',
  'Copy debug info': 'Скопировать отладку',
  'Copied debug info': 'Отладка скопирована',
  'troubleshooting guide': 'руководство по решению проблем',
  'See our': 'Смотрите наше',
  'for more help.': 'для подробной помощи.',
  'Error ID': 'ID ошибки',
  'Refreshing...': 'Обновление…',
  'Refreshing': 'Обновление',
  'Sends after agent finishes working': 'Отправится после завершения работы агента',
  'Send now': 'Отправить сейчас',
  'Clear queue': 'Очистить очередь',
  // Credits / Quota banner & Antigravity 2.34.0 Settings (General, App, Keybindings)
  'Insufficient AI Credits': 'Недостаточно AI-кредитов',
  'See Plans': 'Тарифы',
  'Purchase Credits': 'Купить кредиты',
  'Security preset': 'Профиль безопасности',
  'Network Permissions': 'Сетевые разрешения',
  'Terminal & Tooling Permissions': 'Разрешения терминала и инструментов',
  'Commands outside sandbox': 'Команды вне песочницы',
  'Configure allowed commands outside the sandbox.': 'Настройте разрешённые команды вне песочницы.',
  'Input Box': 'Поле ввода',
  'Choose which key sends a message in the chat composer.': 'Выберите клавишу для отправки сообщения в чате.',
  'Manage Antigravity app settings.': 'Управление параметрами приложения Antigravity.',
  'Prevent Sleep': 'Не давать ПК засыпать',
  'Prevent the computer from sleeping while the app is running.': 'Не переводить компьютер в спящий режим, пока приложение открыто.',
  'Keep In Menu Bar': 'Оставлять в трее',
  'Keep the app accessible from the menu bar and running in the background when all windows are closed.': 'Оставлять приложение доступным в трее и работающим в фоне при закрытии всех окон.',
  'Notification Settings': 'Настройки уведомлений',
  "To modify notification settings, open your operating system's system preferences.": 'Чтобы изменить настройки уведомлений, откройте системные параметры ОС.',
  'Open System Preferences': 'Открыть системные настройки',
  'App version': 'Версия приложения',
  'Keyboard shortcuts for quick navigation and control.': 'Горячие клавиши для быстрой навигации и управления.',
  'Search shortcuts': 'Поиск горячих клавиш',
  'Search shortcuts...': 'Поиск горячих клавиш…',
  'Open Conversation Picker': 'Открыть выбор диалога',
  'Open File Search': 'Открыть поиск файлов',
  'Open Command Palette': 'Открыть палитру команд',
  'Reopen Closed Tab': 'Открыть закрытую вкладку',
  'Select Previous Conversation': 'Предыдущий диалог',
  'Select Next Conversation': 'Следующий диалог',
  'Move Conversation Up': 'Переместить диалог выше',
  'Move Conversation Down': 'Переместить диалог ниже',
  // Models & Usage + Browser Settings (Antigravity 2.34.0)
  'Models & Usage': 'Модели и лимиты',
  'Manage your model quota and credits.': 'Управление квотами и кредитами моделей.',
  'Your Plan:': 'Ваш тариф:',
  'Your Plan': 'Ваш тариф',
  'You can upgrade to a Google AI Ultra plan to receive higher rate limits.': 'Вы можете перейти на тариф Google AI Ultra для более высоких лимитов.',
  'Upgrade': 'Улучшить',
  'Model Credits': 'Кредиты моделей',
  'Enable AI Credit Overages': 'Использовать AI-кредиты сверх квоты',
  "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": 'Когда включено, Antigravity будет тратить AI-кредиты для запросов, когда закончится основная квота. Сначала всегда расходуется базовая квота модели.',
  'Weekly Limit Remaining': 'Остаток недельного лимита',
  'Five Hour Limit Remaining': 'Остаток лимита за 5 часов',
  'Configure built-in browser, link opening, and browser subagent preferences.': 'Настройка встроенного браузера, открытия ссылок и браузерного субагента.',
  'Browser Subagent': 'Браузерный субагент',
  'Browser Javascript Execution Policy': 'Политика выполнения JavaScript в браузере',
  'Browser JavaScript Execution Policy': 'Политика выполнения JavaScript в браузере',
  'Controls whether the agent can run custom JavaScript to automate complex browser actions.': 'Определяет, может ли агент запускать собственный JavaScript для автоматизации сложных действий в браузере.',
  'Always Proceed': 'Всегда выполнять',
  'Ask Every Time': 'Спрашивать каждый раз',
  'Request Review': 'Запрашивать подтверждение',
  'Agent Decides': 'Решает агент',
  'Browser Actuation Rules': 'Правила управления браузером',
  'Configure allowed and denied URLs for the browser subagent (invoked with': 'Настройте разрешённые и запрещённые URL для браузерного субагента (вызывается через',
  '). Requires': '). Требуется',
  'Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires': 'Настройте разрешённые и запрещённые URL для браузерного субагента (вызывается через /browser). Требуется',
  'Configure allowed and denied URLs for the browser subagent (invoked with /browser). Requires Google Chrome.': 'Настройте разрешённые и запрещённые URL для браузерного субагента (вызывается через /browser). Требуется Google Chrome.',
  // Full Antigravity errors, Account Setup, Auth, Server & Question UI translations
  'There was an unexpected issue setting up your account.': 'Возникла непредвиденная проблема при настройке аккаунта.',
  'There was an unexpected issue setting up your account': 'Возникла непредвиденная проблема при настройке аккаунта',
  'Continue with different account': 'Войти с другим аккаунтом',
  'Continue with another account': 'Войти с другим аккаунтом',
  'Switch account': 'Сменить аккаунт',
  'Try Again': 'Попробовать снова',
  'An error occurred': 'Произошла ошибка',
  'An error occurred.': 'Произошла ошибка.',
  'An unexpected error occurred': 'Произошла непредвиденная ошибка',
  'An unexpected error occurred.': 'Произошла непредвиденная ошибка.',
  'Something went wrong': 'Что-то пошло не так',
  'Something went wrong.': 'Что-то пошло не так.',
  'Unable to connect': 'Не удалось подключиться',
  'Unable to connect to server': 'Не удалось подключиться к серверу',
  'Failed to connect to server': 'Не удалось подключиться к серверу',
  'Connection lost': 'Соединение потеряно',
  'Connection failed': 'Ошибка подключения',
  'Connection timed out': 'Превышено время ожидания соединения',
  'Disconnected from server': 'Отключено от сервера',
  'Reconnecting...': 'Переподключение…',
  'Network error': 'Ошибка сети',
  'Network Error': 'Ошибка сети',
  'Request failed': 'Ошибка запроса',
  'Request timed out': 'Превышено время ожидания запроса',
  'Request aborted': 'Запрос прерван',
  'Request cancelled': 'Запрос отменён',
  'Request canceled': 'Запрос отменён',
  'Service Unavailable': 'Сервис временно недоступен (503)',
  'Bad Gateway': 'Ошибка шлюза сервера (502 Bad Gateway)',
  'Gateway Timeout': 'Таймаут шлюза сервера (504 Gateway Timeout)',
  'Internal Server Error': 'Внутренняя ошибка сервера (500)',
  'Too Many Requests': 'Слишком много запросов (429)',
  'Unauthorized': 'Ошибка авторизации (401)',
  'Forbidden': 'Доступ запрещён (403)',
  'Model is currently overloaded': 'Модель сейчас перегружена',
  'Model temporarily unavailable': 'Модель временно недоступна',
  'High demand': 'Высокая нагрузка на сервер',
  'Rate limit exceeded': 'Превышен лимит запросов',
  'Rate limit reached': 'Достигнут лимит запросов',
  'Quota exceeded': 'Квота исчерпана',
  'Resource exhausted': 'Ресурс/квота исчерпаны',
  'Your account is not eligible': 'Ваш аккаунт не подходит для доступа',
  'Account suspended': 'Аккаунт приостановлен',
  'Region not supported': 'Регион не поддерживается',
  'Antigravity is not available in your region': 'Antigravity недоступен в вашем регионе',
  'Antigravity is not available in your region.': 'Antigravity недоступен в вашем регионе.',
  'Session expired': 'Сессия истекла',
  'Session expired. Please sign in again.': 'Сессия истекла. Войдите в аккаунт заново.',
  'Please sign in again': 'Пожалуйста, войдите в аккаунт снова',
  'Authentication failed': 'Ошибка аутентификации',
  'Failed to authenticate': 'Не удалось выполнить аутентификацию',
  'Unable to sign in': 'Не удалось войти в аккаунт',
  'Sign in failed': 'Ошибка входа в аккаунт',
  'Failed to load conversation': 'Не удалось загрузить диалог',
  'Failed to send message': 'Не удалось отправить сообщение',
  'Failed to start agent': 'Не удалось запустить агента',
  'Language server crashed': 'Языковой сервер аварийно завершился',
  'Language server disconnected': 'Языковой сервер отключился',
  'Agent execution failed': 'Ошибка выполнения агента',
  'Tool execution failed': 'Ошибка выполнения инструмента',
  'Command failed': 'Команда завершилась с ошибкой',
  'Permission denied': 'Отказано в доступе',
  'Context limit exceeded': 'Превышен лимит контекста',
  'Context window exceeded': 'Переполнено контекстное окно',
  'Invalid Media': 'Неподдерживаемый файл',
  'Unsupported Media': 'Неподдерживаемый формат файла',
  'Unsupported File': 'Неподдерживаемый файл',
  'Unsupported File Type': 'Неподдерживаемый тип файла',
  'File Too Large': 'Файл слишком большой',
  'Attachment Error': 'Ошибка вложения',
  'Upload Failed': 'Ошибка загрузки',
  'Upload Error': 'Ошибка загрузки',
  'Media Error': 'Ошибка медиафайла',
  'Zip file size exceeds 20MB limit': 'Размер ZIP-архива превышает лимит 20 МБ',
  'Other (write your answer)': 'Другое (напиши свой ответ)',
  'Coming soon': 'Скоро',
  'Coming Soon': 'Скоро',
};

const RU_DICT_LOWER = Object.create(null);
for (const [k, v] of Object.entries(RU_DICT)) {
  RU_DICT_LOWER[k.toLowerCase()] = v;
}

const STORAGE_KEY = 'qusa_custom_ui_v1';

const QUSA_PETS = [
  {
    id: 'pixel-claude',
    name: 'Клод (Clawd)',
    desc: 'Пиксельный маскот Claude Code',
    baseFacing: 'right',
    svg: `<svg class="qusa-pet-svg" viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="12" height="1" fill="#e89476"/>
      <rect x="2" y="3" width="12" height="6" fill="#d97757"/>
      <rect x="2" y="9" width="12" height="1" fill="#c26345"/>
      <rect x="0" y="5" width="2" height="1" fill="#e89476"/>
      <rect x="0" y="6" width="2" height="2" fill="#d97757"/>
      <rect x="14" y="5" width="2" height="1" fill="#e89476"/>
      <rect x="14" y="6" width="2" height="2" fill="#d97757"/>
      <rect class="qusa-pet-eye" x="4" y="4" width="2" height="2" fill="#141418"/>
      <rect class="qusa-pet-eye" x="10" y="4" width="2" height="2" fill="#141418"/>
      <rect x="3" y="7" width="1" height="1" fill="#ffb3a7" opacity="0.72"/>
      <rect x="12" y="7" width="1" height="1" fill="#ffb3a7" opacity="0.72"/>
      <rect x="3" y="10" width="1" height="3" fill="#c26345"/>
      <rect x="5" y="10" width="1" height="3" fill="#b4573a"/>
      <rect x="10" y="10" width="1" height="3" fill="#b4573a"/>
      <rect x="12" y="10" width="1" height="3" fill="#c26345"/>
    </svg>`,
  },
  {
    id: 'pixel-ghost',
    name: 'Белый Призрак',
    desc: 'Пиксельный маскот в стиле Claude',
    baseFacing: 'right',
    svg: `<svg class="qusa-pet-svg" viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="1" width="8" height="1" fill="#ffffff"/>
      <rect x="3" y="2" width="10" height="1" fill="#ffffff"/>
      <rect x="2" y="3" width="12" height="7" fill="#ffffff"/>
      <rect x="1" y="5" width="1" height="3" fill="#f1f5f9"/>
      <rect x="14" y="5" width="1" height="3" fill="#f1f5f9"/>
      <rect x="3" y="10" width="2" height="2" fill="#e2e8f0"/>
      <rect x="6" y="10" width="4" height="2" fill="#ffffff"/>
      <rect x="11" y="10" width="2" height="2" fill="#e2e8f0"/>
      <rect class="qusa-pet-eye" x="5" y="5" width="2" height="2" fill="#0f172a"/>
      <rect class="qusa-pet-eye" x="9" y="5" width="2" height="2" fill="#0f172a"/>
      <rect x="4" y="7" width="1" height="1" fill="#fda4af"/>
      <rect x="11" y="7" width="1" height="1" fill="#fda4af"/>
    </svg>`,
  },
  {
    id: 'pixel-cat',
    name: 'Белый Котик',
    desc: 'Пушистый пиксельный котёнок с ушками',
    baseFacing: 'right',
    svg: `<svg class="qusa-pet-svg" viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="1" width="2" height="2" fill="#ffffff"/>
      <rect x="11" y="1" width="2" height="2" fill="#ffffff"/>
      <rect x="4" y="2" width="1" height="1" fill="#fda4af"/>
      <rect x="11" y="2" width="1" height="1" fill="#fda4af"/>
      <rect x="2" y="3" width="12" height="7" fill="#ffffff"/>
      <rect x="3" y="10" width="10" height="2" fill="#f8fafc"/>
      <rect x="14" y="7" width="1" height="3" fill="#e2e8f0"/>
      <rect x="15" y="5" width="1" height="3" fill="#ffffff"/>
      <rect class="qusa-pet-eye" x="5" y="5" width="2" height="2" fill="#0f172a"/>
      <rect class="qusa-pet-eye" x="9" y="5" width="2" height="2" fill="#0f172a"/>
      <rect x="7" y="7" width="2" height="1" fill="#fda4af"/>
      <rect x="4" y="11" width="2" height="2" fill="#e2e8f0"/>
      <rect x="10" y="11" width="2" height="2" fill="#e2e8f0"/>
    </svg>`,
  },
  {
    id: 'pixel-fox',
    name: 'Снежный Песец',
    desc: 'Белый зимний лисёнок для снега',
    baseFacing: 'right',
    svg: `<svg class="qusa-pet-svg" viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="1" width="2" height="3" fill="#ffffff"/>
      <rect x="11" y="1" width="2" height="3" fill="#ffffff"/>
      <rect x="3" y="2" width="1" height="1" fill="#bae6fd"/>
      <rect x="11" y="2" width="1" height="1" fill="#bae6fd"/>
      <rect x="2" y="4" width="11" height="6" fill="#ffffff"/>
      <rect x="13" y="6" width="2" height="4" fill="#e0f2fe"/>
      <rect x="14" y="5" width="2" height="3" fill="#ffffff"/>
      <rect x="3" y="10" width="9" height="2" fill="#f1f5f9"/>
      <rect class="qusa-pet-eye" x="4" y="6" width="2" height="2" fill="#0f172a"/>
      <rect class="qusa-pet-eye" x="9" y="6" width="2" height="2" fill="#0f172a"/>
      <rect x="7" y="8" width="1" height="1" fill="#0f172a"/>
    </svg>`,
  },
  {
    id: 'pixel-bot',
    name: 'Мини-Дрон',
    desc: 'Белый пиксельный робот с антеннкой',
    svg: `<svg class="qusa-pet-svg" viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="7" y="0" width="2" height="1" fill="#38bdf8"/>
      <rect x="7" y="1" width="2" height="2" fill="#cbd5e1"/>
      <rect x="3" y="3" width="10" height="8" fill="#ffffff"/>
      <rect x="4" y="4" width="8" height="5" fill="#0f172a"/>
      <rect class="qusa-pet-eye" x="5" y="6" width="2" height="2" fill="#38bdf8"/>
      <rect class="qusa-pet-eye" x="9" y="6" width="2" height="2" fill="#38bdf8"/>
      <rect x="2" y="5" width="1" height="3" fill="#cbd5e1"/>
      <rect x="13" y="5" width="1" height="3" fill="#cbd5e1"/>
      <rect x="4" y="11" width="2" height="2" fill="#e2e8f0"/>
      <rect x="10" y="11" width="2" height="2" fill="#e2e8f0"/>
    </svg>`,
  },
  {
    id: 'none',
    name: 'Без питомца',
    desc: 'Скрыть питомца с плашки ввода',
    svg: `<svg class="qusa-pet-svg" viewBox="0 0 16 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="6" width="10" height="2" fill="rgba(255,255,255,0.35)"/>
    </svg>`,
  },
];

function getDefaultConfig() {
  return {
    themeId: 'cyber-rain',
    customUrl: '',
    customBgName: '',
    dimOpacity: 0.38,
    blurPx: 10,
    fxEnabled: false,
    fxOverride: 'auto', // 'auto' | 'none' | 'rain' | 'snow'
    panelAlpha: 0.68,
    msgAlpha: 0.45,
    bgScale: null,
    bgOffsetX: null,
    bgOffsetY: null,
    ruEnabled: true,
    epsteiniumMode: false,
    carbonVisual: true,
    carbonLevel: 'Средний',
    petId: 'pixel-ghost',
    petScale: 1.0,
    petRoam: true,
    glassColorMode: 'google', // 'google' | 'custom'
    glassCustomBg: '#101828',
    glassCustomAccent: '#60a5fa',
    agentTextColor: '',
    userTextColor: '',
    iconColor: '',
    translatorProvider: 'google', // 'google' | 'lingva' | 'mymemory' | 'deepl'
    deeplApiKey: '',
    thoughtTranslateEnabled: true,
    animatedTypingEnabled: true,
    hideAccountNames: false,
    islandLyricsEnabled: false,
    coverBeatPulse: true,
    lyricsMode: 'lines', // 'lines' | 'words'
    lyricsHidden: false,
    customFonts: [],
    activeCustomFontId: null,
    modelRenames: {},
    knownModels: [...DEFAULT_KNOWN_MODELS],
    customModels: [],
    activeCustomModelId: null,
    autoModelEnabled: false,
    autoLastChosenOrig: '',
    workspaceMode: 'code',
    workChats: [],
    menuStyle: 'glass', // 'glass' | 'gradient'
    menuGradColor1: '#1a2744',
    menuGradColor2: '#0b1120',
    snowdriftStyle: 'google', // 'google' | 'classic' | 'custom'
    snowdriftColor: '#e0f2fe',
    snowdriftImgUrl: '',
    composerFx: 'rainbow-cursor', // 'none' | 'rainbow-cursor' | 'neon-cursor' | 'glass-cursor' | 'rainbow-orbit' | 'breathing-aura' | 'typing-pulse'
    emptyCapsuleFx: 'ice', // 'none' | 'ice' | 'embers' | 'aurora' | 'cyber-rain' | 'starlight'
    modelIcons: {},
    claudeEffortBar: false,
    claudeEffortColor: '#3b82f6',
    claudeEffortMaxColor: '#a855f7',
    splitModels: false,
    pendingErrorRetry: null,
  };
}

function mergeConfig(parsed) {
  const defaults = getDefaultConfig();
  const merged = { ...defaults, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
  if (!merged.modelRenames || typeof merged.modelRenames !== 'object') merged.modelRenames = {};
  if (!merged.modelIcons || typeof merged.modelIcons !== 'object') merged.modelIcons = {};
  if (!Array.isArray(merged.customModels)) merged.customModels = [];
  if (!Array.isArray(merged.workChats)) merged.workChats = [];
  if (merged.workspaceMode !== 'work' && merged.workspaceMode !== 'code') merged.workspaceMode = 'code';
  if (merged.menuStyle !== 'glass' && merged.menuStyle !== 'gradient') merged.menuStyle = 'glass';
  if (!['google', 'classic', 'custom'].includes(merged.snowdriftStyle)) merged.snowdriftStyle = 'google';
  if (!['none', 'rainbow-cursor', 'neon-cursor', 'glass-cursor', 'rainbow-orbit', 'breathing-aura', 'typing-pulse'].includes(merged.composerFx)) merged.composerFx = 'rainbow-cursor';
  if (!['none', 'ice', 'embers', 'aurora', 'cyber-rain', 'starlight'].includes(merged.emptyCapsuleFx)) merged.emptyCapsuleFx = 'ice';
  const seen = new Set();
  const km = [];
  for (const m of [...(Array.isArray(merged.knownModels) ? merged.knownModels : []), ...DEFAULT_KNOWN_MODELS]) {
    const clean = String(m || '').trim();
    if (clean && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      km.push(clean);
    }
  }
  merged.knownModels = km;
  return merged;
}

function loadConfig() {
  // 1. Primary: disk-backed preset file injected synchronously at boot via main process (NO localStorage writes inside read!)
  try {
    if (window.__qusaInitialConfig && typeof window.__qusaInitialConfig === 'object') {
      return mergeConfig(window.__qusaInitialConfig);
    }
  } catch {}
  // 2. Fallback: localStorage
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return mergeConfig(JSON.parse(raw));
  } catch {}
  return getDefaultConfig();
}

function saveConfig(cfg) {
  try {
    // Keep window.__qusaInitialConfig updated so every loadConfig() sees the latest toggles immediately!
    window.__qusaInitialConfig = { ...cfg };
  } catch {}
  try {
    const bp = cfg && cfg.coverBeatPulse !== false;
    window.__qusaBeatPulseEnabled = bp;
    if (document.body) document.body.setAttribute('data-qusa-beat-pulse', bp ? '1' : '0');
    if (!bp && typeof window.__qusaResetBeatCovers === 'function') {
      window.__qusaResetBeatCovers();
    }
  } catch {}
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {}
  try {
    if (window.qusaBridge && typeof window.qusaBridge.saveConfig === 'function') {
      void window.qusaBridge.saveConfig(cfg);
    }
  } catch {}
}

function hexToRgbObj(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return { r: 16, g: 24, b: 40 };
}

function rgbToHex(r, g, b) {
  const h = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

function detectGoogleThemeColors() {
  // Sample Antigravity's native Google theme CSS variables (Dark Theme -> Фон / Accent)
  const cs = getComputedStyle(document.documentElement);
  const tryVar = (names) => {
    for (const n of names) {
      const v = (cs.getPropertyValue(n) || '').trim();
      if (v) return v;
    }
    return '';
  };
  let bgRgb = { r: 12, g: 14, b: 20 };
  let accRgb = { r: 96, g: 165, b: 250 };

  const rawBg = tryVar(['--background', '--bg-primary', '--surface-background', '--color-background']);
  const rawAcc = tryVar(['--accent', '--primary', '--color-accent', '--color-primary', '--ring']);

  const parseAnyColor = (val) => {
    if (!val) return null;
    if (val.startsWith('#')) return hexToRgbObj(val);
    const m = val.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
    if (m && !val.includes('%')) return { r: +m[1], g: +m[2], b: +m[3] };
    // Use temporary DOM probe for hsl(...) / oklch(...) / named colors
    try {
      const probe = document.createElement('span');
      probe.style.color = val;
      probe.style.display = 'none';
      document.body.appendChild(probe);
      const comp = getComputedStyle(probe).color;
      probe.remove();
      const pm = comp.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (pm) return { r: +pm[1], g: +pm[2], b: +pm[3] };
    } catch {}
    return null;
  };

  const pBg = parseAnyColor(rawBg);
  if (pBg) bgRgb = pBg;
  const pAcc = parseAnyColor(rawAcc);
  if (pAcc && !(pAcc.r === pAcc.g && pAcc.g === pAcc.b && pAcc.r < 40)) {
    accRgb = pAcc;
  } else {
    // Fallback: inspect native colored accent button/pill (e.g. Google accent swatch or primary button)
    const accentProbe = document.querySelector('[class*="bg-primary"], [class*="text-primary"]');
    if (accentProbe) {
      const acs = getComputedStyle(accentProbe);
      const c = parseAnyColor(acs.backgroundColor) || parseAnyColor(acs.color);
      if (c && (Math.abs(c.r - c.g) > 25 || Math.abs(c.g - c.b) > 25)) accRgb = c;
    }
  }
  return { bgRgb, accRgb, accHex: rgbToHex(accRgb.r, accRgb.g, accRgb.b) };
}

function getTheme(cfg) {
  const base = THEMES.find((t) => t.id === cfg.themeId) || THEMES[0];
  if (base.id !== 'minimal-glass') return base;

  const mode = (cfg && cfg.glassColorMode) || 'google';
  let bgRgb;
  let accRgb;
  let accHex;

  if (mode === 'custom') {
    bgRgb = hexToRgbObj(cfg.glassCustomBg || '#101828');
    accRgb = hexToRgbObj(cfg.glassCustomAccent || '#60a5fa');
    accHex = cfg.glassCustomAccent || '#60a5fa';
  } else {
    const g = detectGoogleThemeColors();
    bgRgb = g.bgRgb;
    accRgb = g.accRgb;
    accHex = g.accHex;
  }

  const darkBg = `rgb(${Math.max(4, Math.round(bgRgb.r * 0.45))}, ${Math.max(5, Math.round(bgRgb.g * 0.45))}, ${Math.max(8, Math.round(bgRgb.b * 0.45))})`;
  const midBg = `rgb(${Math.round(bgRgb.r * 0.85)}, ${Math.round(bgRgb.g * 0.85)}, ${Math.round(bgRgb.b * 0.85)})`;
  const glowTint = `rgba(${accRgb.r}, ${accRgb.g}, ${accRgb.b}, 0.28)`;

  return {
    ...base,
    accent: accHex,
    accentSoft: `rgba(${accRgb.r}, ${accRgb.g}, ${accRgb.b}, 0.18)`,
    panelBg: `rgba(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b}, 0.72)`,
    sidebarBg: `rgba(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b}, 0.78)`,
    inputBg: `rgba(${bgRgb.r}, ${bgRgb.g}, ${bgRgb.b}, 0.80)`,
    border: `rgba(${accRgb.r}, ${accRgb.g}, ${accRgb.b}, 0.26)`,
    fallbackGradient: `radial-gradient(circle at 18% 16%, ${glowTint} 0%, ${midBg} 46%, ${darkBg} 100%)`,
  };
}

function getActiveCustomModel(cfg) {
  if (!cfg || !cfg.activeCustomModelId || !Array.isArray(cfg.customModels)) return null;
  return cfg.customModels.find((m) => m && m.id === cfg.activeCustomModelId) || null;
}

function getDisplayModelName(origName, cfg) {
  if (!origName) return origName;
  const trimmed = origName.trim();
  const renames = (cfg && cfg.modelRenames) || {};
  if (renames[trimmed] && renames[trimmed].trim()) {
    return renames[trimmed].trim();
  }
  const lower = trimmed.toLowerCase();
  for (const [k, v] of Object.entries(renames)) {
    if (k.trim().toLowerCase() === lower && v && v.trim()) {
      return v.trim();
    }
  }
  if (cfg && cfg.epsteiniumMode && /Argon/i.test(trimmed)) {
    return trimmed.replace(/Argon/gi, 'Epsteinium');
  }
  return trimmed;
}

function injectStyles(cfg) {
  const theme = getTheme(cfg);
  let styleEl = document.getElementById('qusa-custom-styles');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'qusa-custom-styles';
    document.head.appendChild(styleEl);
  }

  const pAlpha = cfg.panelAlpha !== undefined ? cfg.panelAlpha : 0.68;
  const mAlpha = cfg.msgAlpha !== undefined ? cfg.msgAlpha : 0.45;
  const glassAlpha = Math.max(0.26, Math.min(0.72, pAlpha * 0.62));
  const glassBlur = Math.max(14, (cfg.blurPx || 10) + 8);
  const applyAlpha = (rgbaStr, alpha) => rgbaStr.replace(/[\d.]+\)$/, `${alpha.toFixed(2)})`);
  const bgScale = cfg.bgScale !== null && cfg.bgScale !== undefined ? cfg.bgScale : (theme.defaultScale || 1.0);
  const bgX = cfg.bgOffsetX !== null && cfg.bgOffsetX !== undefined ? cfg.bgOffsetX : (theme.defaultOffsetX || 0);
  const bgY = cfg.bgOffsetY !== null && cfg.bgOffsetY !== undefined ? cfg.bgOffsetY : (theme.defaultOffsetY || 0);
  const isGradMenu = cfg.menuStyle === 'gradient';
  const g1Rgb = hexToRgbObj(cfg.menuGradColor1 || '#1a2744');
  const g2Rgb = hexToRgbObj(cfg.menuGradColor2 || '#0b1120');
  const gradAlpha1 = Math.max(0.55, Math.min(0.96, glassAlpha + 0.24));
  const gradAlpha2 = Math.max(0.62, Math.min(0.98, glassAlpha + 0.30));
  const menuGradBg = `linear-gradient(145deg, rgba(${g1Rgb.r}, ${g1Rgb.g}, ${g1Rgb.b}, ${gradAlpha1.toFixed(2)}) 0%, rgba(${g2Rgb.r}, ${g2Rgb.g}, ${g2Rgb.b}, ${gradAlpha2.toFixed(2)}) 100%)`;
  const claudeEffCol = cfg.claudeEffortColor || '#3b82f6';
  const claudeEffMaxCol = cfg.claudeEffortMaxColor || '#a855f7';

  if (document.body) {
    document.body.setAttribute('data-qusa-menu-style', isGradMenu ? 'gradient' : 'glass');
    document.body.setAttribute('data-qusa-composer-fx', cfg.composerFx || 'none');
  }

  styleEl.textContent = `
    @property --qusa-orbit-angle {
      syntax: '<angle>';
      inherits: false;
      initial-value: 0deg;
    }
    @keyframes qusaOrbitSpin {
      from { --qusa-orbit-angle: 0deg; }
      to { --qusa-orbit-angle: 360deg; }
    }
    @keyframes qusaBreathAura {
      0%, 100% { box-shadow: 0 12px 34px rgba(0, 0, 0, 0.32), 0 0 14px color-mix(in srgb, var(--qusa-accent) 32%, transparent), inset 0 1px 0 rgba(255,255,255,0.16); }
      50% { box-shadow: 0 14px 40px rgba(0, 0, 0, 0.38), 0 0 28px color-mix(in srgb, var(--qusa-accent) 62%, transparent), 0 0 0 1.5px color-mix(in srgb, var(--qusa-accent) 55%, transparent), inset 0 1px 0 rgba(255,255,255,0.22); }
    }
    @keyframes qusaMaxStreakFlow {
      0% { transform: translateX(0); opacity: 0; }
      18% { opacity: 0.92; }
      82% { opacity: 0.85; }
      100% { transform: translateX(-115px); opacity: 0; }
    }
    :root {
      --qusa-accent: ${theme.accent};
      --qusa-accent-soft: ${theme.accentSoft};
      --qusa-claude-eff: ${claudeEffCol};
      --qusa-claude-eff-max: ${claudeEffMaxCol};
      --qusa-menu-grad: ${menuGradBg};
      /* ONE unified Liquid Glass material across sidebar, composer, modals, menus, popovers & bubbles */
      --qusa-glass-bg: ${applyAlpha(theme.panelBg, glassAlpha)};
      --qusa-glass-blur: ${glassBlur}px;
      --qusa-glass-border: rgba(255, 255, 255, 0.13);
      --qusa-glass-highlight: inset 0 1px 0 0 rgba(255, 255, 255, 0.14);
      --qusa-glass-shadow: 0 12px 34px rgba(0, 0, 0, 0.32), inset 0 1px 0 0 rgba(255, 255, 255, 0.14);
      --qusa-panel-bg: var(--qusa-glass-bg);
      --qusa-sidebar-bg: var(--qusa-glass-bg);
      --qusa-input-bg: var(--qusa-glass-bg);
      --qusa-msg-bg: ${applyAlpha(theme.panelBg, Math.max(0.24, Math.min(0.65, mAlpha)))};
      --qusa-settings-bg: ${applyAlpha(theme.panelBg, Math.max(0.44, Math.min(0.76, glassAlpha + 0.14)))};
      --qusa-settings-blur: ${glassBlur}px;
      --qusa-border: var(--qusa-glass-border);
      --qusa-blur: ${cfg.blurPx}px;
      --qusa-dim: ${cfg.dimOpacity};
      --qusa-bg-scale: ${bgScale};
      --qusa-bg-x: ${bgX}%;
      --qusa-bg-y: ${bgY}%;
    }

    /* Gradient Menu Style mode (when user selects "Градиент" instead of "Жидкое стекло") */
    body[data-qusa-menu-style="gradient"] [data-qusa-sidebar="1"],
    body[data-qusa-menu-style="gradient"] [data-qusa-composer-box="1"],
    body[data-qusa-menu-style="gradient"] [role="menu"],
    body[data-qusa-menu-style="gradient"] [role="listbox"],
    body[data-qusa-menu-style="gradient"] [role="dialog"],
    body[data-qusa-menu-style="gradient"] [data-qusa-settings-frame="1"],
    body[data-qusa-menu-style="gradient"] [data-qusa-popover-glass="1"],
    body[data-qusa-menu-style="gradient"] .qusa-submenu-glass-portal,
    body[data-qusa-menu-style="gradient"] #qusa-glass-ctx-menu,
    body[data-qusa-menu-style="gradient"] .qusa-glass-ctx-sub,
    body[data-qusa-menu-style="gradient"] .qusa-modal-card,
    body[data-qusa-menu-style="gradient"] #qusa-split-model-sub,
    body[data-qusa-menu-style="gradient"] #qusa-newchat-board,
    body[data-qusa-menu-style="gradient"] #qusa-error-retry-toast {
      background: var(--qusa-menu-grad) !important;
      background-image: var(--qusa-menu-grad) !important;
      border-color: rgba(255, 255, 255, 0.17) !important;
    }

    /* Chat Capsule Cursor-Proximity & Ambient FX */
    [data-qusa-composer-box="1"] {
      --qusa-cx: 50%;
      --qusa-cy: 50%;
      --qusa-cprox: 0;
      --qusa-cangle: 0deg;
    }
    body[data-qusa-composer-fx="rainbow-cursor"] [data-qusa-composer-box="1"]::before,
    body[data-qusa-composer-fx="neon-cursor"] [data-qusa-composer-box="1"]::before,
    body[data-qusa-composer-fx="glass-cursor"] [data-qusa-composer-box="1"]::before,
    body[data-qusa-composer-fx="rainbow-orbit"] [data-qusa-composer-box="1"]::before {
      content: "" !important;
      position: absolute !important;
      inset: -1.5px !important;
      border-radius: 17px !important;
      padding: 2px !important;
      pointer-events: none !important;
      z-index: 4 !important;
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0) !important;
      -webkit-mask-composite: xor !important;
      mask-composite: exclude !important;
      transition: opacity 0.22s ease !important;
    }
    body[data-qusa-composer-fx="rainbow-cursor"] [data-qusa-composer-box="1"]::before {
      background: radial-gradient(
        260px circle at var(--qusa-cx) var(--qusa-cy),
        #ff3b8d 0%,
        #f97316 18%,
        #facc15 34%,
        #34d399 50%,
        #38bdf8 66%,
        #a855f7 82%,
        rgba(255, 255, 255, 0.05) 100%
      ) !important;
      opacity: calc(0.10 + var(--qusa-cprox, 0) * 0.90) !important;
    }
    body[data-qusa-composer-fx="rainbow-cursor"] [data-qusa-composer-box="1"]::after {
      content: "" !important;
      position: absolute !important;
      inset: -6px !important;
      border-radius: 22px !important;
      pointer-events: none !important;
      z-index: -1 !important;
      background: radial-gradient(
        220px circle at var(--qusa-cx) var(--qusa-cy),
        rgba(255, 59, 141, 0.34) 0%,
        rgba(250, 204, 21, 0.24) 26%,
        rgba(56, 189, 248, 0.26) 54%,
        rgba(168, 85, 247, 0.22) 76%,
        transparent 100%
      ) !important;
      filter: blur(14px) !important;
      opacity: calc(var(--qusa-cprox, 0) * 0.88) !important;
      transition: opacity 0.2s ease !important;
    }
    body[data-qusa-composer-fx="neon-cursor"] [data-qusa-composer-box="1"]::before {
      background: radial-gradient(
        240px circle at var(--qusa-cx) var(--qusa-cy),
        #ffffff 0%,
        var(--qusa-accent) 34%,
        color-mix(in srgb, var(--qusa-accent) 45%, transparent) 66%,
        transparent 100%
      ) !important;
      opacity: calc(0.08 + var(--qusa-cprox, 0) * 0.92) !important;
    }
    body[data-qusa-composer-fx="neon-cursor"] [data-qusa-composer-box="1"]::after {
      content: "" !important;
      position: absolute !important;
      inset: -6px !important;
      border-radius: 22px !important;
      pointer-events: none !important;
      z-index: -1 !important;
      background: radial-gradient(
        200px circle at var(--qusa-cx) var(--qusa-cy),
        color-mix(in srgb, var(--qusa-accent) 48%, transparent) 0%,
        transparent 75%
      ) !important;
      filter: blur(14px) !important;
      opacity: calc(var(--qusa-cprox, 0) * 0.95) !important;
      transition: opacity 0.2s ease !important;
    }
    body[data-qusa-composer-fx="glass-cursor"] [data-qusa-composer-box="1"]::before {
      background: radial-gradient(
        220px circle at var(--qusa-cx) var(--qusa-cy),
        rgba(255, 255, 255, 0.92) 0%,
        rgba(186, 230, 253, 0.45) 38%,
        rgba(255, 255, 255, 0.06) 72%,
        transparent 100%
      ) !important;
      opacity: calc(0.12 + var(--qusa-cprox, 0) * 0.88) !important;
    }
    body[data-qusa-composer-fx="rainbow-orbit"] [data-qusa-composer-box="1"]::before {
      background: conic-gradient(
        from var(--qusa-orbit-angle),
        #ff3b8d, #f97316, #facc15, #34d399, #38bdf8, #a855f7, #ff3b8d
      ) !important;
      animation: qusaOrbitSpin 5.5s linear infinite !important;
      opacity: 0.78 !important;
    }
    body[data-qusa-composer-fx="breathing-aura"] [data-qusa-composer-box="1"] {
      animation: qusaBreathAura 3.6s ease-in-out infinite !important;
    }
    body[data-qusa-composer-fx="typing-pulse"] [data-qusa-composer-box="1"].qusa-typing-kick {
      box-shadow: 0 12px 34px rgba(0, 0, 0, 0.34), 0 0 24px color-mix(in srgb, var(--qusa-accent) 62%, transparent), 0 0 0 1.5px var(--qusa-accent) !important;
    }

    html, body, #root, #app, #root > div, #root > div > div {
      background-color: transparent !important;
      background: transparent !important;
    }

    #qusa-bg-layer {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none !important;
      overflow: hidden;
      background: ${theme.fallbackGradient};
    }

    #qusa-bg-layer * {
      pointer-events: none !important;
    }

    #qusa-bg-media {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 1;
      transition: opacity 0.35s ease;
      transform: scale(var(--qusa-bg-scale, 1.0)) translate3d(var(--qusa-bg-x, 0%), var(--qusa-bg-y, 0%), 0);
    }

    #qusa-fx-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    #qusa-bg-dim {
      position: absolute;
      inset: 0;
      background: rgba(5, 7, 12, var(--qusa-dim));
    }

    /* Seamless transparent Windows 11 window controls (replaces black titleBarOverlay box) */
    #qusa-win-controls {
      position: fixed;
      top: 0;
      right: 0;
      height: 30px;
      display: flex;
      align-items: stretch;
      z-index: 100005;
      background: transparent !important;
      -webkit-app-region: no-drag;
      user-select: none;
    }
    .qusa-wc-btn {
      width: 46px;
      height: 30px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      outline: none;
      color: rgba(241, 245, 249, 0.88);
      cursor: pointer;
      padding: 0;
      margin: 0;
      transition: background 0.12s ease, color 0.12s ease;
      -webkit-app-region: no-drag;
    }
    .qusa-wc-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }
    .qusa-wc-btn.close:hover {
      background: #e81123;
      color: #ffffff;
    }

    /* Unified Liquid Glass (жидкое стекло) ONLY for the main left sidebar (never inner <nav>/<aside> inside Settings/header!) */
    [data-qusa-sidebar="1"] {
      background-color: var(--qusa-glass-bg) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      border-radius: 18px !important;
      margin: 1px 4px 6px 6px !important;
      padding-top: 10px !important;
      padding-bottom: 4px !important;
      height: calc(100% - 7px) !important;
      box-sizing: border-box !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      overflow: hidden !important;
    }
    [data-qusa-sidebar="1"][data-qusa-sidebar-scroll="1"] {
      overflow-x: hidden !important;
      overflow-y: auto !important;
    }

    /* Bigger Dynamic Island Music Capsule at Top-Center + Real Audio Visualizer */
    #qusa-music-island {
      position: fixed;
      top: 3px;
      left: 50%;
      transform: translateX(-50%) translateY(-10px) scale(0.92);
      z-index: 100004;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      height: 31px;
      padding: 3px 12px 3px 4px;
      border-radius: 999px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(180%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(180%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.38), var(--qusa-glass-highlight);
      color: #f8fafc;
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      font-size: 12.5px;
      font-weight: 500;
      line-height: 1;
      cursor: pointer;
      user-select: none;
      opacity: 0;
      pointer-events: none;
      -webkit-app-region: no-drag;
      box-sizing: border-box;
      transition:
        opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
        left 0.38s cubic-bezier(0.22, 1, 0.36, 1),
        top 0.38s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
        padding 0.34s cubic-bezier(0.22, 1, 0.36, 1),
        gap 0.34s cubic-bezier(0.22, 1, 0.36, 1),
        border-color 0.2s ease,
        box-shadow 0.2s ease;
    }
    body[data-qusa-music-fs="1"] #qusa-music-island,
    body[data-qusa-music-fs="1"] #qusa-win-controls,
    body[data-qusa-native-fs="1"] #qusa-win-controls,
    body[data-qusa-native-fs="1"] .qusa-fs-win-controls {
      opacity: 0 !important;
      pointer-events: none !important;
      display: none !important;
    }
    #qusa-music-island.visible {
      opacity: 1;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0) scale(1);
    }
    #qusa-music-island.morphed-open {
      opacity: 0 !important;
      pointer-events: none !important;
      transform: translateX(-50%) translateY(6px) scale(1.14) !important;
      transition: opacity 0.14s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    #qusa-music-island.visible:hover {
      border-color: var(--qusa-accent);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.46), 0 0 18px var(--qusa-accent-soft), var(--qusa-glass-highlight);
    }
    #qusa-music-island.visible:active {
      transform: translateX(-50%) translateY(0) scale(0.97);
    }
    #qusa-music-island.compact {
      padding: 3px;
      gap: 0;
    }
    #qusa-music-island.compact.visible {
      transform: translateX(0) translateY(0) scale(1);
    }
    #qusa-music-island.compact.visible:active {
      transform: translateX(0) translateY(0) scale(0.96);
    }
    #qusa-music-island .qusa-mi-cover {
      position: relative;
      width: 24px;
      height: 24px;
      border-radius: 999px;
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.38);
      transition: border-radius 0.28s ease, transform 0.085s ease-out;
      will-change: transform;
    }
    #qusa-music-island:not(.compact) .qusa-mi-cover {
      border-radius: 8px;
    }
    #qusa-music-island .qusa-mi-cover img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    #qusa-music-island .qusa-mi-cover svg {
      width: 13px;
      height: 13px;
      color: var(--qusa-accent, #38bdf8);
    }
    #qusa-music-island .qusa-mi-title-wrap {
      position: relative;
      overflow: hidden;
      white-space: nowrap;
      width: 72px;
      max-width: 280px;
      padding: 3px 0;
      line-height: 1.32;
      opacity: 1;
      transition:
        width 0.42s cubic-bezier(0.22, 1.14, 0.36, 1),
        max-width 0.38s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.24s ease,
        margin 0.34s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #qusa-music-island.compact .qusa-mi-title-wrap {
      width: 0 !important;
      max-width: 0 !important;
      opacity: 0 !important;
      margin: 0 !important;
    }
    #qusa-music-island .qusa-mi-title-wrap.marquee {
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
      mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
    }
    #qusa-music-island .qusa-mi-title-wrap.lyric-scroll {
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
      mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
    }
    #qusa-music-island .qusa-mi-track {
      display: inline-flex;
      align-items: center;
      white-space: nowrap;
      will-change: transform, opacity;
      transition: opacity 0.28s ease, filter 0.26s ease;
    }
    #qusa-music-island .qusa-mi-title-wrap.lyric-scroll .qusa-mi-track {
      padding: 0 18px;
      transition: transform 0.14s linear, opacity 0.28s ease, filter 0.26s ease;
    }
    #qusa-music-island .qusa-mi-word {
      display: inline-block;
      margin-right: 0.28em;
      color: rgba(248, 250, 252, 0.42);
      transform: translateY(0);
      transition: color 0.2s ease, transform 0.3s cubic-bezier(0.22, 1.35, 0.36, 1), text-shadow 0.22s ease;
    }
    #qusa-music-island .qusa-mi-word:last-child {
      margin-right: 0;
    }
    #qusa-music-island .qusa-mi-word.lit {
      color: rgba(255, 255, 255, 0.94);
    }
    #qusa-music-island .qusa-mi-word.cur {
      color: #ffffff;
      transform: translateY(-1.5px);
      text-shadow: 0 0 10px rgba(255, 255, 255, 0.68);
    }
    #qusa-music-island .qusa-mi-cd-wrap {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 4px;
      font-weight: 800;
      letter-spacing: 0.04em;
    }
    #qusa-music-island .qusa-mi-cd-num {
      display: inline-block;
      color: rgba(255, 255, 255, 0.34);
      transform: scale(0.84);
      opacity: 0.4;
      transition: transform 0.32s cubic-bezier(0.22, 1.45, 0.36, 1), color 0.22s ease, opacity 0.22s ease, text-shadow 0.22s ease;
    }
    #qusa-music-island .qusa-mi-cd-num.lit {
      color: #ffffff;
      opacity: 1;
      transform: scale(1.18) translateY(-1px);
      text-shadow: 0 0 12px rgba(255, 255, 255, 0.78);
    }
    #qusa-music-island .qusa-mi-cd-num.done {
      color: rgba(255, 255, 255, 0.62);
      opacity: 0.65;
      transform: scale(0.94);
    }
    #qusa-music-island .qusa-mi-cd-dot {
      color: rgba(255, 255, 255, 0.28);
      font-size: 10px;
    }
    #qusa-music-island .qusa-mi-track.cd-fade {
      opacity: 0;
      filter: blur(3px);
    }
    #qusa-music-island .qusa-mi-title-wrap.marquee .qusa-mi-track {
      animation: qusaMiMarquee var(--qusa-mi-dur, 9s) linear infinite;
    }
    #qusa-music-island.paused .qusa-mi-title-wrap.marquee .qusa-mi-track {
      animation-play-state: paused;
    }
    #qusa-music-island .qusa-mi-text {
      display: inline-block;
      color: #f8fafc;
      letter-spacing: 0.1px;
    }
    #qusa-music-island .qusa-mi-title-wrap.marquee .qusa-mi-text {
      padding-right: 32px;
    }
    @keyframes qusaMiMarquee {
      0% { transform: translate3d(0, 0, 0); }
      100% { transform: translate3d(-50%, 0, 0); }
    }
    #qusa-music-island .qusa-mi-viz {
      display: inline-flex;
      align-items: flex-end;
      justify-content: center;
      gap: 2.5px;
      height: 17px;
      max-width: 38px;
      overflow: hidden;
      flex-shrink: 0;
      opacity: 1;
      transition:
        max-width 0.34s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.24s ease,
        margin 0.34s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #qusa-music-island.compact .qusa-mi-viz {
      max-width: 0 !important;
      opacity: 0 !important;
      margin: 0 !important;
    }
    #qusa-music-island .qusa-mi-bar {
      width: 2.5px;
      height: 3px;
      border-radius: 999px;
      background: linear-gradient(180deg, #ffffff 0%, var(--qusa-accent, #38bdf8) 100%);
      box-shadow: 0 0 6px var(--qusa-accent-soft);
      transform-origin: bottom center;
      will-change: height;
      transition: opacity 0.2s ease;
    }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(1) { animation: qusaVizA 0.72s ease-in-out infinite alternate; }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(2) { animation: qusaVizB 0.56s ease-in-out 0.11s infinite alternate; }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(3) { animation: qusaVizC 0.64s ease-in-out 0.05s infinite alternate; }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(4) { animation: qusaVizD 0.49s ease-in-out 0.18s infinite alternate; }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(5) { animation: qusaVizE 0.68s ease-in-out 0.09s infinite alternate; }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(6) { animation: qusaVizB 0.59s ease-in-out 0.14s infinite alternate; }
    #qusa-music-island.playing:not(.real-viz) .qusa-mi-bar:nth-child(7) { animation: qusaVizA 0.66s ease-in-out 0.04s infinite alternate; }
    #qusa-music-island.real-viz .qusa-mi-bar {
      animation: none !important;
    }
    #qusa-music-island.paused .qusa-mi-bar {
      animation: none !important;
      height: 3px !important;
      opacity: 0.42;
    }
    @keyframes qusaVizA { 0% { height: 3px; } 50% { height: 14px; } 100% { height: 5px; } }
    @keyframes qusaVizB { 0% { height: 5px; } 50% { height: 17px; } 100% { height: 4px; } }
    @keyframes qusaVizC { 0% { height: 4px; } 50% { height: 15px; } 100% { height: 6px; } }
    @keyframes qusaVizD { 0% { height: 6px; } 50% { height: 17px; } 100% { height: 3px; } }
    @keyframes qusaVizE { 0% { height: 3px; } 50% { height: 12px; } 100% { height: 5px; } }

    /* Seamless Morphing Dynamic Island Expanded Card (ZERO doubling — expands from exact island anchor!) */
    #qusa-music-popover {
      position: fixed;
      top: 3px;
      left: 50%;
      transform-origin: top center;
      transform: translateX(-50%) scaleX(0.68) scaleY(0.14);
      z-index: 100005;
      width: 296px;
      padding: 14px;
      border-radius: 44px;
      background: var(--qusa-settings-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(185%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(185%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.58), var(--qusa-glass-highlight);
      color: #f8fafc;
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      opacity: 0;
      pointer-events: none;
      user-select: none;
      -webkit-app-region: no-drag;
      box-sizing: border-box;
      transition:
        opacity 0.22s ease,
        transform 0.36s cubic-bezier(0.22, 1.12, 0.36, 1),
        border-radius 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #qusa-music-popover.open {
      opacity: 1;
      pointer-events: auto;
      border-radius: 24px;
      transform: translateX(-50%) scaleX(1) scaleY(1);
    }
    .qusa-mp-cover-card {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.48);
      cursor: pointer;
      transform: scale(0.76);
      transition: transform 0.38s cubic-bezier(0.22, 1.14, 0.36, 1);
    }
    #qusa-music-popover.open .qusa-mp-cover-card {
      transform: scale(1);
    }
    body[data-qusa-beat-pulse="1"] #qusa-music-popover.open.playing .qusa-mp-cover-card {
      transition: transform 0.085s ease-out;
      will-change: transform;
    }
    .qusa-mp-cover-card:hover:not(:has(.qusa-cover-float-btn:hover)) .qusa-mp-cover-overlay {
      opacity: 1;
    }
    .qusa-mp-cover-card:hover:not(:has(.qusa-cover-float-btn:hover)) img {
      transform: scale(1.04);
      filter: brightness(0.72);
    }
    .qusa-mp-cover-card:hover:not(:has(.qusa-cover-float-btn:hover)) .qusa-mp-expand-btn {
      transform: scale(1);
    }
    /* Expanding Audio Visualizer Bar Right Under Cover in Expanded Island */
    .qusa-mp-viz {
      margin-top: 10px;
      height: 22px;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 3px;
      padding: 0 4px;
      transform: scaleX(0.35);
      opacity: 0;
      transition: transform 0.4s cubic-bezier(0.22, 1.15, 0.36, 1) 0.06s, opacity 0.28s ease 0.06s;
    }
    #qusa-music-popover.open .qusa-mp-viz {
      transform: scaleX(1);
      opacity: 1;
    }
    .qusa-mp-viz-bar {
      flex: 1;
      height: 4px;
      border-radius: 99px;
      background: linear-gradient(180deg, rgba(255,255,255,0.92), var(--qusa-accent, #38bdf8));
      transition: height 0.075s linear;
    }
    /* Cover Heart & Smart Plus/Dislike Overlay Buttons (Expanded Island & Fullscreen, Internal Music Only!) */
    .qusa-cover-float-btn {
      position: absolute;
      bottom: 10px;
      z-index: 6;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(10, 14, 24, 0.66);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #ffffff;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0;
      transition: transform 0.16s ease, background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
    }
    .qusa-cover-float-btn.left { left: 10px; }
    .qusa-cover-float-btn.right { right: 10px; }
    .qusa-cover-float-btn svg { width: 16px; height: 16px; }
    .qusa-cover-float-btn:hover { transform: scale(1.1); background: rgba(18, 24, 38, 0.88); }
    .qusa-cover-float-btn.liked,
    .qusa-cover-float-btn.in-pl { color: var(--qusa-accent, #f59e0b); border-color: var(--qusa-accent, #f59e0b); }
    .qusa-cover-float-btn.dislike:hover { color: #f87171; border-color: rgba(248,113,113,0.55); }
    #qusa-music-popover.is-internal .qusa-cover-float-btn,
    #qusa-music-fullscreen.is-internal .qusa-cover-float-btn {
      display: inline-flex;
    }
    #qusa-music-fullscreen .qusa-fs-cover { position: relative; }
    #qusa-music-fullscreen .qusa-cover-float-btn { width: 42px; height: 42px; bottom: 14px; }
    #qusa-music-fullscreen .qusa-cover-float-btn.left { left: 14px; }
    #qusa-music-fullscreen .qusa-cover-float-btn.right { right: 14px; }
    #qusa-music-fullscreen .qusa-cover-float-btn svg { width: 19px; height: 19px; }
    .qusa-internal-ctrl { display: none !important; }
    #qusa-music-popover.is-internal .qusa-internal-ctrl,
    #qusa-music-fullscreen.is-internal .qusa-internal-ctrl { display: inline-flex !important; }
    .qusa-internal-ctrl.off { color: #71717a !important; opacity: 0.56 !important; }
    .qusa-internal-ctrl.on { color: #ffffff !important; opacity: 1 !important; }
    .qusa-internal-ctrl.shuf-on { position: relative; color: #ffffff !important; opacity: 1 !important; }
    .qusa-internal-ctrl.shuf-on::after {
      content: ''; position: absolute; bottom: 1px; left: 50%; transform: translateX(-50%);
      width: 4px; height: 4px; border-radius: 50%; background: var(--qusa-accent, #38bdf8);
    }
    .qusa-internal-ctrl svg { fill: none !important; stroke: currentColor; }
    .qusa-mp-cover-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), filter 0.28s ease;
    }
    .qusa-mp-cover-card svg.qusa-mp-note {
      width: 56px;
      height: 56px;
      color: var(--qusa-accent, #38bdf8);
      opacity: 0.78;
    }
    .qusa-mp-cover-overlay {
      position: absolute;
      inset: 0;
      background: rgba(5, 10, 20, 0.50);
      backdrop-filter: blur(3px);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.22s ease;
    }
    .qusa-mp-cover-card:hover:not(:has(.qusa-cover-float-btn:hover)) .qusa-mp-cover-overlay {
      opacity: 1;
    }
    .qusa-mp-cover-card:hover:not(:has(.qusa-cover-float-btn:hover)) img {
      transform: scale(1.04);
      filter: brightness(0.72);
    }
    .qusa-mp-expand-btn {
      width: 50px;
      height: 50px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.34);
      background: rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(14px);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
      transform: scale(0.84);
      transition: transform 0.24s cubic-bezier(0.22, 1.25, 0.36, 1), background 0.18s ease;
    }
    .qusa-mp-cover-card:hover .qusa-mp-expand-btn {
      transform: scale(1);
    }
    .qusa-mp-expand-btn:hover {
      background: rgba(255, 255, 255, 0.28);
      transform: scale(1.08) !important;
    }
    .qusa-mp-lyric-wrap {
      margin-top: 0;
      height: 0;
      opacity: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 0 4px;
      transition:
        height 0.42s cubic-bezier(0.22, 1.15, 0.36, 1),
        opacity 0.34s ease,
        margin-top 0.36s cubic-bezier(0.22, 1.1, 0.36, 1);
    }
    .qusa-mp-lyric-wrap.has-lyric {
      margin-top: 10px;
      opacity: 1;
    }
    .qusa-mp-lyric-line {
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.34;
      color: rgba(241, 245, 249, 0.92);
      white-space: normal;
      word-break: break-word;
      overflow-wrap: anywhere;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      max-width: 100%;
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: opacity 0.28s ease, transform 0.34s cubic-bezier(0.22, 1.22, 0.36, 1), filter 0.26s ease;
    }
    .qusa-mp-lyric-line.entering {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
      filter: blur(2px);
    }
    .qusa-mp-lyric-line.is-countdown {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: rgba(255, 255, 255, 0.34);
    }
    .qusa-mp-cd-num {
      display: inline-block;
      transform: scale(0.84);
      opacity: 0.36;
      transition: transform 0.34s cubic-bezier(0.22, 1.45, 0.36, 1), color 0.24s ease, opacity 0.24s ease, text-shadow 0.24s ease;
    }
    .qusa-mp-cd-num.lit {
      color: #ffffff;
      opacity: 1;
      transform: scale(1.2) translateY(-1.5px);
      text-shadow: 0 0 16px rgba(255, 255, 255, 0.72);
    }
    .qusa-mp-cd-num.done {
      color: rgba(255, 255, 255, 0.6);
      opacity: 0.62;
      transform: scale(0.95);
    }
    @keyframes qusaCoverFade {
      from { opacity: 0; transform: scale(1.015); }
      to { opacity: 1; transform: scale(1); }
    }
    .qusa-cover-hd-fade {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      animation: qusaCoverFade 0.44s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .qusa-mp-meta {
      margin-top: 10px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .qusa-mp-title {
      font-size: 15px;
      font-weight: 700;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      letter-spacing: -0.01em;
    }
    .qusa-mp-artist-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .qusa-mp-artist {
      font-size: 12.5px;
      color: rgba(203, 213, 225, 0.78);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-mp-source {
      font-size: 10.5px;
      color: var(--qusa-accent, #38bdf8);
      flex-shrink: 0;
      opacity: 0.9;
    }
    .qusa-mp-progress-wrap {
      margin-top: 10px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .qusa-mp-bar-hit {
      position: relative;
      height: 14px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }
    .qusa-mp-bar-track {
      width: 100%;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.16);
      overflow: hidden;
      transition: height 0.16s ease;
    }
    .qusa-mp-bar-hit:hover .qusa-mp-bar-track {
      height: 6px;
    }
    .qusa-mp-bar-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, rgba(255, 255, 255, 0.85), #ffffff);
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
      transition: width 0.12s linear;
    }
    .qusa-mp-times {
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      font-variant-numeric: tabular-nums;
      color: rgba(203, 213, 225, 0.62);
    }
    .qusa-mp-controls {
      margin-top: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .qusa-mp-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: none !important;
      background: transparent !important;
      box-shadow: none !important;
      color: rgba(248, 250, 252, 0.86);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: transform 0.16s cubic-bezier(0.22, 1.3, 0.36, 1), color 0.15s ease, filter 0.16s ease;
    }
    .qusa-mp-btn:hover {
      color: #ffffff;
      transform: scale(1.14);
      filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.35));
    }
    .qusa-mp-btn:active {
      transform: scale(0.90);
    }
    .qusa-mp-btn.primary {
      width: 44px;
      height: 44px;
      color: #ffffff;
    }
    .qusa-mp-btn.primary:hover {
      transform: scale(1.16);
      filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.45));
    }
    .qusa-mp-btn svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
    }
    .qusa-mp-btn.primary svg {
      width: 28px;
      height: 28px;
    }

    /* Apple-Music-Style Fullscreen Lyrics Player */
    #qusa-music-fullscreen {
      position: fixed;
      inset: 0;
      z-index: 2147483610;
      display: flex;
      flex-direction: column;
      background: #060913;
      color: #ffffff;
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      opacity: 0;
      pointer-events: none;
      transform: translateY(28px) scale(0.98);
      user-select: none;
      -webkit-app-region: no-drag;
      overflow: hidden;
      transition: opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1), transform 0.42s cubic-bezier(0.22, 1.08, 0.36, 1);
    }
    #qusa-music-fullscreen.open {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0) scale(1);
    }
    #qusa-music-fullscreen.fs-idle {
      cursor: none;
    }
    /* Pure GPU-composited Dreamy Fluid Cover-Color Waves (60 FPS, ZERO lag, ZERO pixelation!) */
    #qusa-fs-wave-bg {
      position: absolute;
      inset: -12%;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
      background: var(--qusa-fs-base, #080d1a);
      transition: background 1.2s ease, transform 0.24s ease-out;
    }
    .qusa-fs-blob {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      will-change: transform;
      mix-blend-mode: screen;
      transition: background 1.2s ease;
    }
    .qusa-fs-blob.b1 {
      width: 78vmax;
      height: 78vmax;
      left: -18vmax;
      top: -16vmax;
      background: radial-gradient(circle at center, var(--qusa-fs-c0, rgba(56, 189, 248, 0.72)) 0%, var(--qusa-fs-c0-mid, rgba(56, 189, 248, 0.28)) 42%, transparent 72%);
      animation: qusaWaveOrbit1 19s ease-in-out infinite alternate;
    }
    .qusa-fs-blob.b2 {
      width: 74vmax;
      height: 74vmax;
      right: -16vmax;
      top: -10vmax;
      background: radial-gradient(circle at center, var(--qusa-fs-c1, rgba(99, 102, 241, 0.68)) 0%, var(--qusa-fs-c1-mid, rgba(99, 102, 241, 0.26)) 44%, transparent 72%);
      animation: qusaWaveOrbit2 23s ease-in-out infinite alternate;
    }
    .qusa-fs-blob.b3 {
      width: 84vmax;
      height: 84vmax;
      left: 16vmax;
      bottom: -28vmax;
      background: radial-gradient(circle at center, var(--qusa-fs-c2, rgba(168, 85, 247, 0.62)) 0%, var(--qusa-fs-c2-mid, rgba(168, 85, 247, 0.24)) 45%, transparent 74%);
      animation: qusaWaveOrbit3 21s ease-in-out infinite alternate;
    }
    .qusa-fs-blob.b4 {
      width: 66vmax;
      height: 66vmax;
      left: -8vmax;
      bottom: -14vmax;
      background: radial-gradient(circle at center, var(--qusa-fs-c3, rgba(14, 165, 233, 0.56)) 0%, var(--qusa-fs-c3-mid, rgba(14, 165, 233, 0.20)) 46%, transparent 72%);
      animation: qusaWaveOrbit4 26s ease-in-out infinite alternate;
    }
    #qusa-music-fullscreen.paused .qusa-fs-blob {
      animation-play-state: paused;
    }
    @keyframes qusaWaveOrbit1 {
      0%   { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
      50%  { transform: translate3d(14vw, 9vh, 0) scale(1.14) rotate(22deg); }
      100% { transform: translate3d(6vw, 18vh, 0) scale(0.96) rotate(-14deg); }
    }
    @keyframes qusaWaveOrbit2 {
      0%   { transform: translate3d(0, 0, 0) scale(1.05) rotate(0deg); }
      50%  { transform: translate3d(-16vw, 14vh, 0) scale(0.94) rotate(-25deg); }
      100% { transform: translate3d(-8vw, 4vh, 0) scale(1.16) rotate(18deg); }
    }
    @keyframes qusaWaveOrbit3 {
      0%   { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
      50%  { transform: translate3d(-12vw, -14vh, 0) scale(1.15) rotate(20deg); }
      100% { transform: translate3d(10vw, -8vh, 0) scale(0.95) rotate(-18deg); }
    }
    @keyframes qusaWaveOrbit4 {
      0%   { transform: translate3d(0, 0, 0) scale(1.04) rotate(0deg); }
      50%  { transform: translate3d(18vw, -10vh, 0) scale(1.18) rotate(-16deg); }
      100% { transform: translate3d(8vw, -20vh, 0) scale(0.92) rotate(12deg); }
    }
    #qusa-music-fullscreen::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background: radial-gradient(circle at 30% 50%, rgba(0, 0, 0, 0.14), rgba(0, 0, 0, 0.48) 100%);
    }
    .qusa-fs-topbar {
      position: relative;
      z-index: 10;
      height: 46px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 6px 10px 0 14px;
      -webkit-app-region: drag;
      transition: opacity 0.42s ease, transform 0.42s ease;
    }
    #qusa-music-fullscreen.fs-idle .qusa-fs-topbar {
      opacity: 0;
      pointer-events: none;
      transform: translateY(-8px);
    }
    .qusa-fs-exit-btn {
      position: absolute;
      left: 50%;
      top: 7px;
      transform: translateX(-50%);
      -webkit-app-region: no-drag;
      border: none !important;
      background: transparent !important;
      box-shadow: none !important;
      color: rgba(255, 255, 255, 0.78);
      width: 48px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: color 0.18s ease, transform 0.22s cubic-bezier(0.22, 1.3, 0.36, 1);
    }
    .qusa-fs-exit-btn:hover {
      color: #ffffff;
      transform: translateX(-50%) translateY(2px) scale(1.14);
    }
    .qusa-fs-win-controls {
      -webkit-app-region: no-drag;
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }
    .qusa-fs-wc-btn {
      width: 38px;
      height: 30px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: rgba(255, 255, 255, 0.76);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .qusa-fs-wc-btn:hover {
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
    }
    .qusa-fs-wc-btn.close:hover {
      background: rgba(239, 68, 68, 0.85);
      color: #ffffff;
    }
    .qusa-fs-stage {
      position: relative;
      z-index: 5;
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(32px, 5vw, 84px);
      padding: 16px clamp(28px, 6vw, 96px) 38px;
      box-sizing: border-box;
      transition: gap 0.45s cubic-bezier(0.22, 1.2, 0.36, 1);
    }
    #qusa-music-fullscreen.lyrics-hidden .qusa-fs-stage {
      gap: 0;
    }
    .qusa-fs-left {
      width: min(360px, 38vw);
      max-width: 380px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      transition: transform 0.48s cubic-bezier(0.22, 1.2, 0.36, 1);
    }
    .qusa-fs-cover {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 24px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.56);
      display: flex;
      align-items: center;
      justify-content: center;
      transform: scale(1);
      transition: transform 0.52s cubic-bezier(0.22, 1.32, 0.36, 1), box-shadow 0.35s ease;
    }
    #qusa-music-fullscreen.paused .qusa-fs-cover {
      transform: scale(0.91);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.42);
    }
    body[data-qusa-beat-pulse="1"] #qusa-music-fullscreen.open:not(.paused) .qusa-fs-cover {
      transition: transform 0.085s ease-out, box-shadow 0.28s ease;
      will-change: transform;
    }
    .qusa-fs-cover img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .qusa-fs-cover svg {
      width: 72px;
      height: 72px;
      color: rgba(255, 255, 255, 0.72);
    }
    .qusa-fs-info {
      margin-top: 22px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .qusa-fs-title {
      font-size: 22px;
      font-weight: 700;
      line-height: 1.24;
      color: #ffffff;
      white-space: normal;
      word-break: break-word;
      overflow-wrap: anywhere;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.35);
    }
    .qusa-fs-artist {
      margin-top: 5px;
      font-size: 15.5px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.72);
      white-space: normal;
      word-break: break-word;
    }
    .qusa-fs-progress-wrap {
      margin-top: 18px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .qusa-fs-bar-hit {
      height: 16px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }
    .qusa-fs-bar-track {
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.20);
      overflow: hidden;
      transition: height 0.16s ease;
    }
    .qusa-fs-bar-hit:hover .qusa-fs-bar-track {
      height: 7px;
    }
    .qusa-fs-bar-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: #ffffff;
      box-shadow: 0 0 12px rgba(255, 255, 255, 0.55);
      transition: width 0.12s linear;
    }
    .qusa-fs-times {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      color: rgba(255, 255, 255, 0.62);
    }
    .qusa-fs-controls {
      margin-top: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 28px;
      transition: opacity 0.42s ease, transform 0.42s ease;
    }
    #qusa-music-fullscreen.fs-idle .qusa-fs-controls {
      opacity: 0;
      pointer-events: none;
      transform: translateY(8px);
    }
    #qusa-music-fullscreen .qusa-cover-float-btn {
      transition: opacity 0.42s ease, transform 0.24s ease, background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
    }
    #qusa-music-fullscreen.fs-idle .qusa-cover-float-btn {
      opacity: 0 !important;
      pointer-events: none !important;
      transform: translateY(6px) scale(0.92);
    }
    @keyframes qusaBtnMorph {
      0% { opacity: 0.25; transform: scale(0.58) rotate(-20deg); }
      68% { opacity: 1; transform: scale(1.14) rotate(3deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }
    .qusa-btn-morph {
      display: inline-flex; align-items: center; justify-content: center;
      animation: qusaBtnMorph 0.26s cubic-bezier(0.22, 1.25, 0.36, 1) both;
    }
    .qusa-fs-ctrl-btn {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      border: none !important;
      background: transparent !important;
      box-shadow: none !important;
      color: rgba(255, 255, 255, 0.86);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.18s cubic-bezier(0.22, 1.35, 0.36, 1), color 0.16s ease, filter 0.18s ease;
    }
    .qusa-fs-ctrl-btn:hover {
      color: #ffffff;
      transform: scale(1.16);
      filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.42));
    }
    .qusa-fs-ctrl-btn:active {
      transform: scale(0.90);
    }
    .qusa-fs-ctrl-btn.primary {
      width: 58px;
      height: 58px;
      color: #ffffff;
    }
    .qusa-fs-ctrl-btn.primary:hover {
      color: #ffffff;
      transform: scale(1.18);
      filter: drop-shadow(0 0 16px rgba(255, 255, 255, 0.55));
    }
    .qusa-fs-ctrl-btn svg {
      width: 30px;
      height: 30px;
      fill: currentColor;
    }
    .qusa-fs-ctrl-btn.primary svg {
      width: 38px;
      height: 38px;
    }
    .qusa-fs-right {
      flex: 1;
      min-width: 0;
      max-width: 660px;
      height: 76vh;
      position: relative;
      display: flex;
      flex-direction: column;
      opacity: 1;
      transition: opacity 0.38s ease, max-width 0.45s cubic-bezier(0.22, 1.2, 0.36, 1), flex-basis 0.45s cubic-bezier(0.22, 1.2, 0.36, 1);
    }
    #qusa-music-fullscreen.lyrics-hidden .qusa-fs-right {
      opacity: 0;
      max-width: 0;
      flex: 0 0 0;
      overflow: hidden;
      pointer-events: none;
    }
    .qusa-fs-lyrics-notice {
      font-size: 13px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.68);
      background: rgba(255, 255, 255, 0.10);
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 7px 14px;
      border-radius: 999px;
      align-self: flex-start;
      margin-bottom: 14px;
      backdrop-filter: blur(12px);
      display: none;
    }
    .qusa-fs-lyrics-notice.visible {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
    .qusa-fs-lyrics-scroll {
      position: relative;
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 26vh 16px 34vh 8px;
      scrollbar-width: none;
      -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 14%, #000 84%, transparent 100%);
      mask-image: linear-gradient(180deg, transparent 0%, #000 14%, #000 84%, transparent 100%);
    }
    .qusa-fs-lyrics-scroll::-webkit-scrollbar {
      display: none;
    }
    .qusa-fs-countdown {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 0 10px;
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      pointer-events: none;
      transform: translate3d(0, 12px, 0) scale(0.9);
      filter: blur(6px);
      font-size: 28px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: rgba(255, 255, 255, 0.32);
      transition:
        max-height 0.52s cubic-bezier(0.22, 1.12, 0.36, 1),
        padding 0.52s cubic-bezier(0.22, 1.12, 0.36, 1),
        opacity 0.44s ease,
        transform 0.52s cubic-bezier(0.22, 1.18, 0.36, 1),
        filter 0.42s ease;
    }
    .qusa-fs-countdown.visible {
      max-height: 64px;
      padding: 6px 10px 16px;
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
      filter: blur(0);
    }
    .qusa-fs-cd-num {
      display: inline-block;
      transition: transform 0.34s cubic-bezier(0.22, 1.45, 0.36, 1), color 0.22s ease, opacity 0.22s ease, text-shadow 0.22s ease;
      transform: scale(0.84);
      opacity: 0.35;
    }
    .qusa-fs-cd-num.lit {
      color: #ffffff;
      opacity: 1;
      transform: scale(1.22) translateY(-3px);
      text-shadow: 0 0 22px rgba(255, 255, 255, 0.72);
    }
    .qusa-fs-cd-num.done {
      color: rgba(255, 255, 255, 0.55);
      opacity: 0.55;
      transform: scale(0.94);
    }
    .qusa-fs-lyric-row {
      font-size: clamp(22px, 2.5vw, 34px);
      font-weight: 700;
      line-height: 1.32;
      letter-spacing: -0.015em;
      padding: 11px 8px;
      border-radius: 14px;
      color: rgba(255, 255, 255, 0.34);
      transform-origin: left center;
      transform: translate3d(0, var(--qusa-ly-y, 6px), 0) scale(0.95);
      filter: blur(0.6px);
      cursor: pointer;
      transition:
        color 0.36s ease,
        transform 0.58s cubic-bezier(0.22, 1.32, 0.36, 1) var(--qusa-ly-delay, 0ms),
        filter 0.32s ease,
        opacity 0.34s ease;
    }
    .qusa-fs-lyric-row:hover {
      color: rgba(255, 255, 255, 0.88);
      filter: blur(0px);
    }
    .qusa-fs-lyric-row.past {
      color: rgba(255, 255, 255, 0.22);
      transform: translate3d(0, var(--qusa-ly-y, -6px), 0) scale(0.94);
    }
    .qusa-fs-lyric-row.active {
      color: #ffffff;
      transform: translate3d(0, 0, 0) scale(1.03);
      filter: blur(0px);
      text-shadow: 0 4px 26px rgba(255, 255, 255, 0.28);
    }
    .qusa-fs-lyric-row.unsynced {
      color: rgba(255, 255, 255, 0.86);
      filter: blur(0px);
      transform: scale(1);
      cursor: default;
      font-size: clamp(19px, 2.1vw, 27px);
    }
    .qusa-fs-word {
      display: inline-block;
      margin-right: 0.26em;
      color: rgba(255, 255, 255, 0.34);
      transform: translate3d(0, 0, 0) scale(1);
      transition: color 0.16s ease, transform 0.36s cubic-bezier(0.22, 1.45, 0.36, 1), text-shadow 0.2s ease;
    }
    .qusa-fs-lyric-row.active .qusa-fs-word.lit {
      color: #ffffff;
      transform: translate3d(0, -2px, 0) scale(1.01);
      text-shadow: 0 2px 16px rgba(255, 255, 255, 0.38);
    }
    .qusa-fs-lyric-row.active .qusa-fs-word.current {
      color: #ffffff;
      transform: translate3d(0, -5px, 0) scale(1.06);
      text-shadow: 0 0 24px rgba(255, 255, 255, 0.72);
    }
    .qusa-lyric-paren,
    .qusa-fs-word.qusa-fs-word-paren {
      font-size: 0.72em;
      font-weight: 600;
      opacity: 0.78;
      vertical-align: baseline;
    }
    #qusa-fs-resync-btn {
      position: absolute;
      left: 50%;
      bottom: 18px;
      transform: translateX(-50%) translateY(14px) scale(0.92);
      z-index: 12;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.26);
      background: rgba(15, 23, 42, 0.62);
      backdrop-filter: blur(18px) saturate(170%);
      -webkit-backdrop-filter: blur(18px) saturate(170%);
      color: #ffffff;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.24s ease, transform 0.32s cubic-bezier(0.22, 1.3, 0.36, 1), background 0.16s ease;
    }
    #qusa-fs-resync-btn.visible {
      opacity: 1;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0) scale(1);
    }
    #qusa-fs-resync-btn:hover {
      background: rgba(255, 255, 255, 0.22);
    }
    #qusa-fs-ctx-menu,
    #qusa-glass-ctx-menu,
    .qusa-glass-ctx-sub {
      position: fixed;
      z-index: 2147483620;
      min-width: 196px;
      padding: 6px;
      border-radius: 15px;
      background: rgba(20, 26, 40, 0.42);
      backdrop-filter: blur(28px) saturate(195%);
      -webkit-backdrop-filter: blur(28px) saturate(195%);
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow: 0 20px 52px rgba(0, 0, 0, 0.50), inset 0 1px 0 rgba(255, 255, 255, 0.24);
      display: none;
      flex-direction: column;
      gap: 2px;
      color: #f8fafc;
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      font-size: 13px;
      user-select: none;
      -webkit-app-region: no-drag;
      animation: qusaGlassCtxIn 0.16s cubic-bezier(0.22, 1.18, 0.36, 1) both;
    }
    @keyframes qusaGlassCtxIn {
      from { opacity: 0; transform: scale(0.94) translateY(-4px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    #qusa-fs-ctx-menu.open,
    #qusa-glass-ctx-menu.open,
    .qusa-glass-ctx-sub.open {
      display: flex;
    }
    .qusa-fs-ctx-item,
    .qusa-glass-ctx-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: 100%;
      padding: 8px 12px;
      border-radius: 10px;
      border: none;
      background: transparent;
      color: rgba(248, 250, 252, 0.92);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      transition: background 0.14s ease, color 0.14s ease, transform 0.12s ease;
    }
    .qusa-fs-ctx-item:hover:not(:disabled),
    .qusa-glass-ctx-item:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
      color: #ffffff;
    }
    .qusa-glass-ctx-item:disabled {
      opacity: 0.38;
      cursor: default;
    }
    .qusa-glass-ctx-accel {
      font-size: 11px;
      color: rgba(226, 232, 240, 0.52);
      margin-left: 10px;
    }
    .qusa-fs-ctx-sep,
    .qusa-glass-ctx-sep {
      height: 1px;
      background: rgba(255, 255, 255, 0.14);
      margin: 4px 6px;
    }

    /* Fix ALL dark opaque sections, hover fills, pseudo-elements & gradient action masks inside sidebar */
    html body [data-qusa-sidebar="1"] *:not(#qusa-sidebar-style-btn):not(#qusa-sidebar-pets-btn):not(#qusa-sidebar-accounts-btn):not(#qusa-sidebar-music-btn):not(.qusa-acc-avatar):not(#qusa-mode-switcher):not(.qusa-mode-btn):not(.qusa-mode-thumb),
    html body [data-qusa-sidebar="1"] *::before,
    html body [data-qusa-sidebar="1"] *::after {
      background-image: none !important;
      --tw-gradient-from: transparent !important;
      --tw-gradient-via: transparent !important;
      --tw-gradient-to: transparent !important;
      --tw-gradient-stops: transparent !important;
    }
    html body [data-qusa-sidebar="1"] *::before,
    html body [data-qusa-sidebar="1"] *::after {
      background: transparent !important;
      background-color: transparent !important;
      box-shadow: none !important;
    }
    html body [data-qusa-sidebar="1"] div:not(#qusa-mode-switcher):not(.qusa-mode-thumb),
    html body [data-qusa-sidebar="1"] section,
    html body [data-qusa-sidebar="1"] header,
    html body [data-qusa-sidebar="1"] ul,
    html body [data-qusa-sidebar="1"] li,
    html body [data-qusa-sidebar="1"] span:not(.qusa-acc-avatar):not(.qusa-mode-thumb),
    html body [data-qusa-sidebar="1"] button:not(#qusa-sidebar-style-btn):not(#qusa-sidebar-pets-btn):not(#qusa-sidebar-accounts-btn):not(#qusa-sidebar-music-btn):not(.qusa-mode-btn),
    html body [data-qusa-sidebar="1"] a,
    html body [data-qusa-sidebar="1"] [class*="sticky"],
    html body [data-qusa-sidebar="1"] [data-qusa-sidebar-row="1"] {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
    }
    html body [data-qusa-sidebar="1"] div:hover,
    html body [data-qusa-sidebar="1"] li:hover,
    html body [data-qusa-sidebar="1"] span:hover {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
    }
    html body [data-qusa-sidebar="1"] [aria-selected="true"],
    html body [data-qusa-sidebar="1"] [aria-current="page"],
    html body [data-qusa-sidebar="1"] [data-active="true"],
    html body [data-qusa-sidebar="1"] [data-state="active"],
    html body [data-qusa-sidebar="1"] button:not(#qusa-sidebar-style-btn):not(#qusa-sidebar-pets-btn):hover,
    html body [data-qusa-sidebar="1"] a:hover,
    html body [data-qusa-sidebar="1"] [role="button"]:hover,
    html body [data-qusa-sidebar="1"] [role="treeitem"]:hover,
    html body [data-qusa-sidebar="1"] [role="listitem"]:hover {
      background-color: rgba(255, 255, 255, 0.08) !important;
      background-image: none !important;
      border-radius: 10px !important;
    }
    /* Keep hover action icon bar ([archive][pin][⋮]) crisp without opaque black fade box,
       and smoothly fade & shrink chat title text so it NEVER overlaps hover buttons! */
    html body [data-qusa-sidebar="1"] [role="button"]:hover > div,
    html body [data-qusa-sidebar="1"] [role="treeitem"]:hover > div,
    html body [data-qusa-sidebar="1"] [role="listitem"]:hover > div,
    html body [data-qusa-sidebar="1"] a:hover > div,
    html body [data-qusa-sidebar="1"] button:hover > div {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
    }
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"] [data-qusa-chat-title="1"] {
      display: block !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
      max-width: 100%;
      overflow: hidden !important;
      white-space: nowrap !important;
      text-overflow: clip !important;
      -webkit-mask-image: none !important;
      mask-image: none !important;
      transition: max-width 0.16s ease !important;
    }
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"] [data-qusa-chat-title="1"][data-qusa-title-overflow="1"] {
      -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 18px), transparent 100%) !important;
      mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 18px), transparent 100%) !important;
    }
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:hover [data-qusa-chat-title="1"],
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:focus-within [data-qusa-chat-title="1"] {
      max-width: var(--qusa-title-hover-max, calc(100% - 96px)) !important;
    }
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:hover [data-qusa-chat-title="1"][data-qusa-title-hover-overflow="1"],
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:focus-within [data-qusa-chat-title="1"][data-qusa-title-hover-overflow="1"] {
      -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 22px), transparent 100%) !important;
      mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 22px), transparent 100%) !important;
    }
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:hover [data-qusa-chat-title="1"]:not([data-qusa-title-hover-overflow="1"]),
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:focus-within [data-qusa-chat-title="1"]:not([data-qusa-title-hover-overflow="1"]) {
      -webkit-mask-image: none !important;
      mask-image: none !important;
    }
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:hover [data-qusa-chat-time="1"],
    html body [data-qusa-sidebar="1"] [data-qusa-chat-row="1"]:focus-within [data-qusa-chat-time="1"] {
      opacity: 0 !important;
      pointer-events: none !important;
    }
    [data-qusa-sidebar="1"] > div:first-child {
      padding-top: 2px !important;
    }

    /* Unified Liquid Glass for floating "Scroll to bottom" (↓) button above composer */
    [data-qusa-scroll-btn="1"] {
      background-color: var(--qusa-glass-bg) !important;
      background-image: none !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      color: #f8fafc !important;
      transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease !important;
    }
    [data-qusa-scroll-btn="1"]:hover {
      background-color: var(--qusa-accent-soft) !important;
      border-color: var(--qusa-accent) !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.42), 0 0 14px var(--qusa-accent-soft), var(--qusa-glass-highlight) !important;
      transform: translateY(-1px);
    }

    /* Glass style for warning/conflict, queued messages & agent error banners above composer */
    [data-qusa-banner-glass="1"] {
      background-color: var(--qusa-glass-bg) !important;
      background-image: none !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      border-radius: 14px !important;
      box-shadow: var(--qusa-glass-shadow) !important;
    }
    [data-qusa-banner-glass="1"] div,
    [data-qusa-banner-glass="1"] section,
    [data-qusa-banner-glass="1"] header {
      background-color: transparent !important;
      background-image: none !important;
    }
    [data-qusa-error-banner="1"] {
      background-color: var(--qusa-glass-bg) !important;
      background-image: none !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid rgba(248, 113, 113, 0.34) !important;
      border-radius: 16px !important;
      box-shadow: var(--qusa-glass-shadow) !important;
    }
    [data-qusa-error-banner="1"] > div,
    [data-qusa-error-banner="1"] div:not(:has(button)) {
      background-color: transparent !important;
      background-image: none !important;
    }

    /* Unified Liquid Glass for Antigravity Live voice/session panel above composer */
    [data-qusa-live-panel="1"] {
      background-color: var(--qusa-glass-bg) !important;
      background-image: none !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      border-radius: 16px !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      overflow: hidden !important;
    }
    [data-qusa-live-panel="1"] div:not([role="menu"]):not([role="listbox"]):not([data-qusa-live-keep-bg="1"]),
    [data-qusa-live-panel="1"] section,
    [data-qusa-live-panel="1"] header,
    [data-qusa-live-panel="1"] footer {
      background-color: transparent !important;
      background-image: none !important;
      border-color: rgba(255, 255, 255, 0.10) !important;
    }
    [data-qusa-live-panel="1"] button:not([data-qusa-live-end="1"]) {
      background-color: rgba(255, 255, 255, 0.08) !important;
      background-image: none !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      backdrop-filter: blur(10px) !important;
      -webkit-backdrop-filter: blur(10px) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
      transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.14s ease !important;
    }
    [data-qusa-live-panel="1"] button:not([data-qusa-live-end="1"]):hover {
      background-color: rgba(255, 255, 255, 0.17) !important;
      border-color: rgba(255, 255, 255, 0.26) !important;
    }
    [data-qusa-live-panel="1"] button[data-qusa-live-end="1"] {
      background: linear-gradient(135deg, rgba(239, 68, 68, 0.86), rgba(220, 38, 38, 0.94)) !important;
      border: 1px solid rgba(255, 175, 175, 0.36) !important;
      box-shadow: 0 4px 14px rgba(220, 38, 38, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
      backdrop-filter: blur(8px) !important;
      -webkit-backdrop-filter: blur(8px) !important;
    }
    [data-qusa-live-panel="1"] button[data-qusa-live-end="1"]:hover {
      background: linear-gradient(135deg, rgba(248, 113, 113, 0.95), rgba(220, 38, 38, 0.98)) !important;
    }

    /* Keep any <nav> / <aside> inside Settings dialogs or topbars completely untouched in geometry! */
    [role="dialog"] aside,
    [role="dialog"] nav,
    [data-qusa-settings-frame="1"] aside,
    [data-qusa-settings-frame="1"] nav,
    header nav,
    header aside {
      margin: 0 !important;
      height: auto !important;
      border-radius: 0 !important;
      border: none !important;
      box-shadow: none !important;
      overflow: visible !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      background-color: transparent !important;
    }

    /* Smooth rounded corners & zero harsh sharp borders inside the main left sidebar ONLY */
    [data-qusa-sidebar="1"] *:not(#qusa-mode-switcher):not(.qusa-mode-thumb):not(.qusa-mode-btn) {
      border-color: transparent !important;
      box-shadow: none !important;
      --tw-ring-color: transparent !important;
      --tw-ring-shadow: 0 0 #0000 !important;
    }
    [data-qusa-sidebar="1"] button:not(.qusa-mode-btn),
    [data-qusa-sidebar="1"] a,
    [data-qusa-sidebar="1"] [role="button"],
    [data-qusa-sidebar="1"] [role="treeitem"],
    [data-qusa-sidebar="1"] [role="listitem"] {
      border-radius: 10px !important;
    }
    [data-qusa-sidebar="1"] hr,
    [data-qusa-sidebar="1"] [role="separator"] {
      border-radius: 999px !important;
      margin-left: 10px !important;
      margin-right: 10px !important;
      background: rgba(255, 255, 255, 0.08) !important;
    }
    [data-qusa-sidebar="1"] #qusa-sidebar-style-btn,
    [data-qusa-sidebar="1"] #qusa-sidebar-pets-btn,
    [data-qusa-sidebar="1"] #qusa-sidebar-accounts-btn {
      border: 1px solid var(--qusa-glass-border) !important;
      border-radius: 10px !important;
      background: rgba(255, 255, 255, 0.05) !important;
      box-shadow: var(--qusa-glass-highlight) !important;
    }

    /* Smooth rounded divider / resize handle between sidebar and main chat */
    [data-qusa-divider="1"] {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }

    /* Unified top glass bar matching sidebar & composer */
    header, [class*="topbar"], [class*="TopBar"], [class*="titlebar"], [class*="TitleBar"], [class*="window-controls"], [class*="WindowControls"] {
      background-color: transparent !important;
      background-image: none !important;
      border-color: var(--qusa-glass-border) !important;
    }

    [data-qusa-topbar-fix="1"] {
      background-color: transparent !important;
      background-image: none !important;
      box-shadow: none !important;
    }

    main, [class*="chat"], [class*="Chat"], [class*="conversation"] {
      background-color: transparent !important;
    }

    /* Remove ALL dark fade gradient strips (Tailwind v3 & v4: vertical & horizontal, e.g. next to Open IDE & sidebar hover icons) */
    [class*="bg-gradient-to-t"],
    [class*="bg-gradient-to-b"],
    [class*="bg-gradient-to-l"],
    [class*="bg-gradient-to-r"],
    [class*="bg-linear-to-t"],
    [class*="bg-linear-to-b"],
    [class*="bg-linear-to-l"],
    [class*="bg-linear-to-r"],
    [class*="from-background"],
    [class*="via-background"],
    [class*="to-background"],
    [class*="from-sidebar"],
    [class*="via-sidebar"],
    [class*="to-sidebar"] {
      background-image: none !important;
      background-color: transparent !important;
    }

    /* Single outer Liquid Glass frame for the bottom composer — IDENTICAL glass material to sidebar & menus */
    [data-qusa-composer-box="1"], [class*="composer"], [class*="Composer"], [class*="inputBox"] {
      position: relative !important;
      overflow: visible !important;
      background-color: var(--qusa-glass-bg) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      border-radius: 16px !important;
    }

    [data-qusa-composer-outer="1"],
    [data-qusa-composer-box="1"] [class*="composer"],
    [data-qusa-composer-box="1"] [class*="Composer"],
    [data-qusa-composer-box="1"] [class*="inputBox"],
    textarea:not(.qusa-field textarea),
    [contenteditable="true"],
    [data-lexical-editor="true"] {
      background: transparent !important;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }

    /* In Work mode, hide code-repository branch / folder footer row ("flyvisuals2 | Локальная ветка") */
    body[data-qusa-mode="work"] [data-qusa-composer-branch-row="1"] {
      display: none !important;
    }

    /* Clean unified glass for code blocks */
    pre {
      background-color: var(--qusa-glass-bg) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(140%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(140%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-highlight) !important;
    }
    code:not(pre code) {
      background-color: rgba(15, 23, 42, 0.55) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      border-radius: 5px !important;
      padding: 1px 5px !important;
      backdrop-filter: none !important;
    }

    /* Unified Liquid Glass User Message bubbles — single clean rounded frame, tightly shrink-wrapped to text on right */
    [data-qusa-msg="1"] {
      background-color: var(--qusa-glass-bg) !important;
      background-image: none !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      border-radius: 14px !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      box-sizing: border-box !important;
      width: fit-content !important;
      max-width: 100% !important;
      margin-left: auto !important;
    }
    [data-qusa-msg="1"][data-qusa-msg-pad="1"] {
      padding: 8px 14px !important;
    }
    [data-qusa-msg="1"] > div,
    [data-qusa-msg="1"] div {
      background-color: transparent !important;
      background-image: none !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    [data-qusa-msg-shell="1"] {
      background-color: transparent !important;
      background-image: none !important;
      border-color: transparent !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }

    /* Unified Liquid Glass for Settings frames & dialogs */
    [role="dialog"],
    [data-qusa-settings-frame="1"],
    [class*="settings-modal"], [class*="SettingsModal"], [class*="settings-dialog"], [class*="SettingsDialog"] {
      background-color: var(--qusa-settings-bg) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.52), var(--qusa-glass-highlight) !important;
    }

    [role="dialog"] > div,
    [data-qusa-settings-frame="1"] > div {
      background-color: transparent !important;
    }

    [data-qusa-dialog-backdrop="1"] {
      background-color: rgba(4, 7, 14, 0.38) !important;
      backdrop-filter: blur(10px) !important;
      -webkit-backdrop-filter: blur(10px) !important;
    }

    /* Unified Liquid Glass for Settings segmented switches & toggles (no black pill!) */
    [role="dialog"] [role="tablist"],
    [role="dialog"] [role="radiogroup"],
    [data-qusa-settings-frame="1"] [role="tablist"],
    [data-qusa-settings-frame="1"] [role="radiogroup"],
    [data-qusa-settings-toggle-group="1"] {
      background-color: rgba(255, 255, 255, 0.055) !important;
      backdrop-filter: blur(12px) saturate(145%) !important;
      -webkit-backdrop-filter: blur(12px) saturate(145%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
    }
    [role="dialog"] [role="tab"][aria-selected="true"],
    [role="dialog"] [role="tab"][data-state="active"],
    [role="dialog"] [role="radio"][aria-checked="true"],
    [role="dialog"] [role="radio"][data-state="checked"],
    [data-qusa-settings-frame="1"] [role="tab"][aria-selected="true"],
    [data-qusa-settings-frame="1"] [role="tab"][data-state="active"],
    [data-qusa-settings-frame="1"] [role="radio"][aria-checked="true"],
    [data-qusa-settings-frame="1"] [role="radio"][data-state="checked"],
    [data-qusa-settings-toggle-group="1"] > button[aria-pressed="true"],
    [data-qusa-settings-toggle-group="1"] > button[data-state="on"],
    [data-qusa-settings-toggle-group="1"] > button[data-state="active"],
    [data-qusa-settings-toggle-group="1"] > button[data-qusa-seg-active="1"] {
      background-color: var(--qusa-accent-soft) !important;
      border-color: var(--qusa-accent) !important;
      color: #ffffff !important;
      box-shadow: 0 2px 10px var(--qusa-accent-soft), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
    }

    /* Unified Liquid Glass for ALL Dropdowns, Context Menus, Nested Submenus (View Usage & Effort!), Model Picker & Tooltips */
    [role="listbox"], [role="menu"], [role="tooltip"],
    [data-radix-menu-content],
    [data-radix-popper-content-wrapper] > div,
    [data-radix-popper-content-wrapper] > [role="menu"],
    [data-qusa-popover-glass="1"],
    [class*="popover"], [class*="Popover"], [class*="dropdown"], [class*="Dropdown"] {
      background: var(--qusa-glass-bg) !important;
      background-color: var(--qusa-glass-bg) !important;
      background-image: none !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      overflow: visible !important;
    }
    /* Floating side-flyout submenus (View Usage / Effort) rendered inside a parent [role="menu"]!
       NOTE: Chromium CANNOT compute nested backdrop-filter inside a parent that already has backdrop-filter!
       So we give nested flyouts a real fixed-portal glass underlay (#qusa-submenu-backdrop) synced to their rect! */
    [data-qusa-submenu-glass="1"] {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      z-index: 60 !important;
    }
    .qusa-submenu-glass-portal {
      position: fixed;
      pointer-events: none;
      background: var(--qusa-glass-bg) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      z-index: 48;
      box-sizing: border-box;
    }
    [role="listbox"]::before, [role="menu"]::before, [role="tooltip"]::before,
    [data-radix-menu-content]::before,
    [data-radix-popper-content-wrapper] > div::before,
    [data-qusa-popover-glass="1"]::before,
    [class*="popover"]::before, [class*="Popover"]::before, [class*="dropdown"]::before, [class*="Dropdown"]::before {
      content: none !important;
      display: none !important;
    }
    [data-qusa-popover-glass="1"] div:not([data-qusa-submenu-glass="1"]):not([role="menu"]):not([role="listbox"]):not([role="progressbar"]):not([style*="width:"]):not(.qusa-ceb-thumb):not(.qusa-ceb-track):not(.qusa-ceb-fill):not(.qusa-ceb-streak):not(#qusa-claude-effort-bar),
    [data-qusa-submenu-glass="1"] div:not([role="progressbar"]):not([style*="width:"]):not(.qusa-ceb-thumb):not(.qusa-ceb-track):not(.qusa-ceb-fill) {
      background-color: transparent !important;
      background-image: none !important;
    }

    /* Liquid Glass for Antigravity native toasts, alerts & media error banners (e.g. Invalid Media / file size limit) */
    [role="alert"]:not([data-qusa-skip]),
    [role="status"]:not([data-qusa-skip]),
    [data-sonner-toast],
    [data-radix-toast-root],
    [data-qusa-toast-glass="1"] {
      background: var(--qusa-glass-bg) !important;
      background-color: var(--qusa-glass-bg) !important;
      background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.015) 55%, rgba(255, 255, 255, 0.045) 100%) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(175%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(175%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow), inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
    }
    [data-qusa-toast-glass="1"] > div,
    [role="alert"]:not([data-qusa-skip]) > div,
    [data-sonner-toast] > div {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
    }

    /* Liquid Glass sliding pill "Code | Work" Mode Switcher directly under top icons (NO nested backdrop-filter -> zero Chromium seam!) */
    html body [data-qusa-sidebar="1"] #qusa-mode-switcher,
    #qusa-mode-switcher {
      position: relative !important;
      display: flex !important;
      align-items: center !important;
      gap: 2px !important;
      margin: 4px 8px 6px 8px !important;
      padding: 3px !important;
      border-radius: 999px !important;
      background: rgba(255, 255, 255, 0.065) !important;
      background-color: rgba(255, 255, 255, 0.065) !important;
      border: 1px solid var(--qusa-glass-border, rgba(255, 255, 255, 0.14)) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 4px 16px rgba(0, 0, 0, 0.18) !important;
      user-select: none !important;
      box-sizing: border-box !important;
      overflow: hidden !important;
      isolation: isolate !important;
      transform: translateZ(0) !important;
      flex-shrink: 0 !important;
    }
    html body [data-qusa-sidebar="1"] #qusa-mode-switcher .qusa-mode-thumb,
    #qusa-mode-switcher .qusa-mode-thumb {
      position: absolute !important;
      top: 3px !important;
      left: 3px !important;
      width: calc(50% - 3px) !important;
      height: calc(100% - 6px) !important;
      box-sizing: border-box !important;
      border-radius: 999px !important;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.08) 100%) !important;
      border: 1px solid rgba(255, 255, 255, 0.30) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 2px 10px rgba(0, 0, 0, 0.22) !important;
      pointer-events: none !important;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease, border-color 0.25s ease !important;
      z-index: 0 !important;
    }
    html body [data-qusa-sidebar="1"] #qusa-mode-switcher[data-active-mode="work"] .qusa-mode-thumb,
    #qusa-mode-switcher[data-active-mode="work"] .qusa-mode-thumb {
      transform: translateX(100%) !important;
      background: linear-gradient(180deg, rgba(125, 211, 252, 0.28) 0%, rgba(56, 189, 248, 0.12) 100%) !important;
      border-color: rgba(186, 230, 253, 0.42) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 2px 12px rgba(56, 189, 248, 0.22) !important;
    }
    html body [data-qusa-sidebar="1"] #qusa-mode-switcher .qusa-mode-btn,
    #qusa-mode-switcher .qusa-mode-btn {
      position: relative !important;
      z-index: 1 !important;
      flex: 1 1 0 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 6px !important;
      height: 26px !important;
      padding: 0 10px !important;
      border-radius: 999px !important;
      border: none !important;
      background: transparent !important;
      background-color: transparent !important;
      color: rgba(226, 232, 240, 0.68) !important;
      font-size: 12px !important;
      font-weight: 600 !important;
      letter-spacing: 0.01em !important;
      cursor: pointer !important;
      transition: color 0.2s ease !important;
    }
    html body [data-qusa-sidebar="1"] #qusa-mode-switcher .qusa-mode-btn:hover,
    #qusa-mode-switcher .qusa-mode-btn:hover {
      color: #ffffff !important;
      background: transparent !important;
      background-color: transparent !important;
    }
    html body [data-qusa-sidebar="1"] #qusa-mode-switcher .qusa-mode-btn.active,
    #qusa-mode-switcher .qusa-mode-btn.active {
      color: #ffffff !important;
      background: transparent !important;
      background-color: transparent !important;
    }
    [data-qusa-composer-box="1"] {
      transition: box-shadow 0.35s ease !important;
    }
    body[data-qusa-mode="work"] [data-qusa-composer-box="1"] {
      box-shadow: 0 14px 36px rgba(14, 116, 244, 0.18), 0 0 0 1px rgba(56, 189, 248, 0.30) !important;
    }
    #qusa-work-banner {
      display: none;
      position: absolute;
      bottom: calc(100% + 22px);
      left: 0;
      right: 0;
      z-index: 25;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin: 0;
      padding: 8px 13px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(12, 23, 46, 0.90), rgba(15, 34, 68, 0.84));
      backdrop-filter: blur(16px) saturate(160%);
      -webkit-backdrop-filter: blur(16px) saturate(160%);
      border: 1px solid rgba(56, 189, 248, 0.38);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.36);
      color: #e2f1ff;
      font-size: 12.2px;
    }
    body[data-qusa-mode="work"] #qusa-work-banner {
      display: flex;
    }
    [data-qusa-mode-hidden="1"] {
      display: none !important;
    }
    #qusa-work-empty-hint {
      margin: 6px 10px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(15, 23, 42, 0.36);
      border: 1px dashed rgba(56, 189, 248, 0.25);
      color: rgba(203, 213, 225, 0.72);
      font-size: 11.5px;
      line-height: 1.4;
      text-align: center;
      user-select: none;
    }
    #qusa-work-top-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 12px 4px 12px;
      margin-top: 4px;
      font-size: 11.5px;
      font-weight: 600;
      color: rgba(148, 163, 184, 0.92);
      letter-spacing: 0.02em;
      user-select: none;
    }
    /* In-App Liquid Glass Work Permission Modal (replaces native Python MessageBox!) */
    #qusa-work-perm-modal {
      position: fixed;
      inset: 0;
      z-index: 100040;
      display: none;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 50% 35%, rgba(14, 116, 244, 0.16), rgba(3, 7, 18, 0.72));
      backdrop-filter: blur(14px) saturate(145%);
      -webkit-backdrop-filter: blur(14px) saturate(145%);
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, sans-serif;
      color: #f1f5f9;
      animation: qusaModalFadeIn 0.2s ease;
    }
    #qusa-work-perm-modal.open {
      display: flex;
    }
    .qusa-wp-card {
      width: 440px;
      max-width: 92vw;
      padding: 22px 24px;
      border-radius: 22px;
      background: linear-gradient(155deg, rgba(14, 24, 44, 0.88), rgba(7, 13, 26, 0.92));
      backdrop-filter: blur(26px) saturate(175%);
      -webkit-backdrop-filter: blur(26px) saturate(175%);
      border: 1px solid rgba(56, 189, 248, 0.36);
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.72), 0 0 42px rgba(56, 189, 248, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.18);
      animation: qusaCardPop 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qusa-wp-head {
      display: flex;
      align-items: center;
      gap: 11px;
      margin-bottom: 12px;
    }
    .qusa-wp-ico {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.28), rgba(37, 99, 235, 0.34));
      border: 1px solid rgba(56, 189, 248, 0.50);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7dd3fc;
      flex-shrink: 0;
    }
    .qusa-wp-title {
      font-size: 16px;
      font-weight: 700;
      color: #ffffff;
    }
    .qusa-wp-sub {
      font-size: 12px;
      color: rgba(186, 230, 253, 0.78);
      margin-top: 2px;
    }
    .qusa-wp-task {
      padding: 10px 12px;
      border-radius: 11px;
      background: rgba(56, 189, 248, 0.08);
      border: 1px solid rgba(56, 189, 248, 0.24);
      font-size: 12.5px;
      color: #e0f2fe;
      line-height: 1.45;
      margin-bottom: 12px;
      word-break: break-word;
    }
    .qusa-wp-list {
      margin: 0 0 18px 0;
      padding-left: 18px;
      font-size: 12.2px;
      color: rgba(226, 232, 240, 0.86);
      line-height: 1.55;
    }
    .qusa-wp-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 9px;
    }
    .qusa-wp-btn {
      height: 36px;
      padding: 0 16px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .qusa-wp-btn.cancel {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #cbd5e1;
    }
    .qusa-wp-btn.cancel:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }
    .qusa-wp-btn.allow {
      background: linear-gradient(135deg, #0ea5e9, #2563eb);
      border: 1px solid rgba(125, 211, 252, 0.65);
      color: #ffffff;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.42);
    }
    .qusa-wp-btn.allow:hover {
      filter: brightness(1.08);
      transform: translateY(-1px);
    }
    /* Built-in "Авто" smart model row badge */
    .qusa-auto-badge {
      font-size: 10.5px;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.24), rgba(168, 85, 247, 0.24));
      border: 1px solid rgba(56, 189, 248, 0.45);
      color: #bae6fd;
      margin-left: 6px;
    }
    [data-qusa-override-active="1"] [data-qusa-orig-model] [data-qusa-native-check="1"] {
      opacity: 0 !important;
      visibility: hidden !important;
    }
    [data-qusa-override-active="1"] [data-qusa-orig-model] {
      font-weight: 400 !important;
    }
    [data-qusa-hidden-effort="1"] {
      display: none !important;
    }
    #qusa-work-banner .qusa-wb-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    #qusa-work-banner .qusa-wb-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #64748b;
      flex-shrink: 0;
      transition: all 0.25s ease;
    }
    #qusa-work-banner.active .qusa-wb-dot {
      background: #38bdf8;
      box-shadow: 0 0 10px #38bdf8;
    }
    #qusa-work-banner .qusa-wb-btn {
      padding: 4px 10px;
      border-radius: 7px;
      border: 1px solid rgba(56, 189, 248, 0.45);
      background: rgba(56, 189, 248, 0.16);
      color: #f0f9ff;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.18s ease;
    }
    #qusa-work-banner .qusa-wb-btn:hover {
      background: rgba(56, 189, 248, 0.28);
      border-color: rgba(125, 211, 252, 0.75);
    }

    /* Carbon visual unlock — 100% identical to native unlocked models */
    [data-qusa-carbon-wrap="1"],
    [data-qusa-carbon="1"] {
      opacity: 1 !important;
      filter: none !important;
      pointer-events: auto !important;
      cursor: pointer !important;
      user-select: none !important;
    }
    [data-qusa-carbon="1"]:hover {
      background: rgba(255, 255, 255, 0.08) !important;
    }
    [data-qusa-carbon="1"] * {
      opacity: 1 !important;
      filter: none !important;
      pointer-events: auto !important;
      cursor: pointer !important;
    }
    [data-qusa-carbon="1"] [data-qusa-carbon-title="1"] {
      color: var(--qusa-carbon-fg, #f1f5f9) !important;
      font-family: inherit !important;
    }
    [data-qusa-carbon="1"] [data-qusa-carbon-lvl="1"] {
      color: rgba(226, 232, 240, 0.56) !important;
      font-family: inherit !important;
      font-size: var(--qusa-carbon-sub-size, 0.92em) !important;
      font-weight: 400 !important;
      margin-left: 7px !important;
      margin-right: 4px !important;
      white-space: nowrap !important;
    }
    [data-qusa-carbon="1"] [data-qusa-carbon-new="1"] {
      color: var(--qusa-carbon-new-fg, rgba(226, 232, 240, 0.54)) !important;
      font-family: inherit !important;
      font-size: var(--qusa-carbon-sub-size, 0.92em) !important;
      font-weight: 400 !important;
      margin-left: 5px !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      white-space: nowrap !important;
    }
    #qusa-carbon-sub {
      position: fixed;
      z-index: 100030;
      min-width: 148px;
      padding: 5px;
      border-radius: 12px;
      background: var(--qusa-glass-bg);
      border: 1px solid var(--qusa-glass-border);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%);
      box-shadow: var(--qusa-glass-shadow);
      font-family: inherit;
      font-size: var(--qusa-carbon-font-size, 13px);
      display: none;
      opacity: 0;
      transform: translate3d(-6px, 2px, 0) scale(0.95);
      transform-origin: left center;
      transition: opacity 0.16s cubic-bezier(0.22, 1, 0.36, 1), transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #qusa-carbon-sub.open {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
    #qusa-carbon-sub .qusa-csub-hdr {
      padding: 4px 10px 4px 10px;
      font-size: 0.84em;
      font-weight: 500;
      color: rgba(203, 213, 225, 0.58);
      letter-spacing: 0.01em;
    }
    #qusa-carbon-sub .qusa-csub-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 6px 10px;
      border-radius: 7px;
      cursor: pointer;
      color: rgba(241, 245, 249, 0.86);
      font-family: inherit;
      font-size: 1em;
      font-weight: var(--qusa-carbon-font-weight, 500);
      transition: background 0.13s ease, color 0.13s ease, transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s ease;
    }
    #qusa-carbon-sub.open .qusa-csub-item {
      animation: qusaCsubItemIn 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    #qusa-carbon-sub.open .qusa-csub-item:nth-child(2) { animation-delay: 0ms; }
    #qusa-carbon-sub.open .qusa-csub-item:nth-child(3) { animation-delay: 28ms; }
    #qusa-carbon-sub.open .qusa-csub-item:nth-child(4) { animation-delay: 56ms; }
    @keyframes qusaCsubItemIn {
      0% { opacity: 0; transform: translate3d(-5px, 0, 0); }
      100% { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    #qusa-carbon-sub .qusa-csub-item:hover {
      background: rgba(255, 255, 255, 0.10);
      color: #ffffff;
    }
    #qusa-carbon-sub .qusa-csub-item.active {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.06);
    }

    /* Login Card in unified Liquid Glass */
    [data-qusa-login-card="1"] {
      background: var(--qusa-glass-bg) !important;
      background-color: var(--qusa-glass-bg) !important;
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(170%) !important;
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(170%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: var(--qusa-glass-shadow) !important;
      border-radius: 20px !important;
    }
    [data-qusa-login-card="1"] button[data-qusa-login-sec="1"] {
      background: rgba(255, 255, 255, 0.08) !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
      transition: background 0.16s ease, border-color 0.16s ease !important;
    }
    [data-qusa-login-card="1"] button[data-qusa-login-sec="1"]:hover {
      background: rgba(255, 255, 255, 0.15) !important;
      border-color: rgba(255, 255, 255, 0.24) !important;
    }

    /* Custom background file picker & weather effect segmented buttons */
    .qusa-bg-file-row {
      display: flex;
      gap: 6px;
      align-items: center;
      margin-top: 6px;
    }
    .qusa-bg-pick-btn {
      flex: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 7px 11px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #f1f5f9;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .qusa-bg-pick-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: var(--qusa-accent);
    }
    .qusa-bg-clear-btn {
      padding: 7px 10px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(239, 68, 68, 0.14);
      color: #fecaca;
      font-size: 12px;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .qusa-bg-clear-btn:hover {
      background: rgba(239, 68, 68, 0.28);
    }
    .qusa-bg-file-badge {
      font-size: 11px;
      color: rgba(186, 230, 253, 0.82);
      margin-top: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-fx-override-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 4px;
      margin-top: 5px;
    }
    .qusa-fx-ov-btn {
      padding: 6px 3px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(226, 232, 240, 0.80);
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      text-align: center;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }

    /* Top-left Liquid Glass toast when agent finishes work */
    #qusa-done-toast-stack {
      position: fixed;
      top: 44px;
      left: 14px;
      z-index: 100040;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
      max-width: min(380px, calc(100vw - 28px));
    }
    .qusa-done-toast {
      pointer-events: auto;
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px 11px 12px;
      border-radius: 14px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(175%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(175%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: var(--qusa-glass-shadow), 0 0 22px rgba(52, 211, 153, 0.16);
      color: #f8fafc;
      font-family: inherit;
      font-size: 12.5px;
      line-height: 1.35;
      cursor: pointer;
      overflow: hidden;
      opacity: 0;
      transform: translate3d(-22px, 0, 0) scale(0.95);
      transition: opacity 0.26s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qusa-done-toast.show {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
    .qusa-done-toast.leaving {
      opacity: 0;
      transform: translate3d(-16px, -4px, 0) scale(0.96);
    }
    .qusa-done-toast-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
      background: #34d399;
      box-shadow: 0 0 10px rgba(52, 211, 153, 0.9), 0 0 0 3px rgba(52, 211, 153, 0.20);
    }
    .qusa-done-toast-msg {
      flex: 1;
      min-width: 0;
      word-break: break-word;
    }
    .qusa-done-toast-msg b {
      color: #a7f3d0;
      font-weight: 600;
    }
    .qusa-done-toast-bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: linear-gradient(90deg, rgba(52, 211, 153, 0.85), rgba(56, 189, 248, 0.85));
      transform-origin: left center;
      animation: qusaToastTimer 5.4s linear forwards;
    }
    @keyframes qusaToastTimer {
      0% { transform: scaleX(1); }
      100% { transform: scaleX(0); }
    }
    .qusa-fx-ov-btn:hover {
      background: rgba(255, 255, 255, 0.11);
      color: #ffffff;
    }
    .qusa-fx-ov-btn.active {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }

    /* Custom chat text color pickers (Agent text + User text) */
    .qusa-tc-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 6px;
    }
    .qusa-tc-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .qusa-tc-swatch {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      cursor: pointer;
      padding: 0;
      transition: transform 0.14s ease, border-color 0.14s ease;
    }
    .qusa-tc-swatch:hover {
      transform: scale(1.16);
      border-color: #ffffff;
    }
    .qusa-tc-reset {
      padding: 3px 8px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.06);
      color: rgba(226, 232, 240, 0.85);
      font-size: 11px;
      cursor: pointer;
    }
    .qusa-tc-reset:hover {
      background: rgba(255, 255, 255, 0.14);
      color: #ffffff;
    }
    ${cfg.agentTextColor ? `
    [data-qusa-agent-text="1"],
    [data-qusa-agent-text="1"] *:not(pre):not(pre *):not(code):not(a):not(svg):not(svg *):not(button):not(button *),
    .prose,
    .prose *:not(pre):not(pre *):not(code):not(a):not(svg):not(svg *):not(button):not(button *),
    [class*="markdown" i],
    [class*="markdown" i] *:not(pre):not(pre *):not(code):not(a):not(svg):not(svg *):not(button):not(button *),
    main p:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *):not(button *),
    main li:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *):not(button *),
    main h1:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *),
    main h2:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *),
    main h3:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *),
    main h4:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *),
    main strong:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *):not(button *),
    main em:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *):not(button *),
    main blockquote:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *),
    main td:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *),
    main th:not([data-qusa-msg="1"] *):not([data-qusa-composer-box="1"] *):not([role="dialog"] *) {
      color: ${cfg.agentTextColor} !important;
    }
    ` : ''}
    ${cfg.userTextColor ? `
    [data-qusa-msg="1"],
    [data-qusa-msg="1"] p,
    [data-qusa-msg="1"] span,
    [data-qusa-msg="1"] div,
    [data-qusa-composer-box="1"] [contenteditable="true"],
    [data-qusa-composer-box="1"] [contenteditable="true"] p,
    [data-qusa-composer-box="1"] [contenteditable="true"] span,
    [data-qusa-composer-box="1"] textarea {
      color: ${cfg.userTextColor} !important;
    }
    ` : ''}
    ${cfg.iconColor ? `
    [data-qusa-sidebar="1"] svg:not([data-qusa-keep-color="1"]),
    [data-qusa-composer-box="1"] svg:not(#qusa-send-ctx-ring):not([data-qusa-keep-color="1"]),
    header svg:not([data-qusa-keep-color="1"]),
    main:not(#qma-main) button svg:not([data-qusa-keep-color="1"]),
    #qusa-win-controls svg,
    [data-qusa-settings-frame="1"] svg:not([data-qusa-keep-color="1"]),
    [role="menu"] svg:not([data-qusa-keep-color="1"]) {
      color: ${cfg.iconColor} !important;
    }
    [data-qusa-sidebar="1"] svg[fill]:not([fill="none"]):not([data-qusa-keep-color="1"]),
    [data-qusa-composer-box="1"] svg[fill]:not([fill="none"]):not(#qusa-send-ctx-ring):not([data-qusa-keep-color="1"]),
    header svg[fill]:not([fill="none"]):not([data-qusa-keep-color="1"]) {
      fill: ${cfg.iconColor} !important;
    }
    [data-qusa-sidebar="1"] svg:not([data-qusa-keep-color="1"]) path[stroke]:not([stroke="none"]),
    [data-qusa-sidebar="1"] svg:not([data-qusa-keep-color="1"]) circle[stroke]:not([stroke="none"]),
    [data-qusa-sidebar="1"] svg:not([data-qusa-keep-color="1"]) line[stroke]:not([stroke="none"]),
    [data-qusa-sidebar="1"] svg:not([data-qusa-keep-color="1"]) polyline[stroke]:not([stroke="none"]),
    [data-qusa-sidebar="1"] svg:not([data-qusa-keep-color="1"]) rect[stroke]:not([stroke="none"]),
    [data-qusa-composer-box="1"] svg:not(#qusa-send-ctx-ring) path[stroke]:not([stroke="none"]),
    [data-qusa-composer-box="1"] svg:not(#qusa-send-ctx-ring) circle[stroke]:not([stroke="none"]),
    [data-qusa-composer-box="1"] svg:not(#qusa-send-ctx-ring) line[stroke]:not([stroke="none"]),
    [data-qusa-composer-box="1"] svg:not(#qusa-send-ctx-ring) polyline[stroke]:not([stroke="none"]),
    [data-qusa-composer-box="1"] svg:not(#qusa-send-ctx-ring) rect[stroke]:not([stroke="none"]),
    header svg path[stroke]:not([stroke="none"]),
    header svg circle[stroke]:not([stroke="none"]),
    header svg line[stroke]:not([stroke="none"]),
    main:not(#qma-main) button svg path[stroke]:not([stroke="none"]),
    main:not(#qma-main) button svg circle[stroke]:not([stroke="none"]),
    main:not(#qma-main) button svg line[stroke]:not([stroke="none"]),
    main:not(#qma-main) button svg polyline[stroke]:not([stroke="none"]) {
      stroke: ${cfg.iconColor} !important;
    }
    ` : ''}

    /* Compact & more transparent Overview card */
    [data-qusa-overview="1"] {
      background-color: rgba(10, 13, 22, 0.42) !important;
      backdrop-filter: blur(12px) saturate(140%) !important;
      -webkit-backdrop-filter: blur(12px) saturate(140%) !important;
      border: 1px solid var(--qusa-glass-border) !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28), var(--qusa-glass-highlight) !important;
      transform: scale(0.88);
      transform-origin: top right;
    }

    /* Telemetry Status Bar under composer */
    #qusa-telemetry-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-top: 6px;
      padding: 3px 10px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11px;
      color: rgba(203, 213, 225, 0.78);
      user-select: none;
      pointer-events: none;
    }
    #qusa-telemetry-bar .qt-item {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }
    #qusa-telemetry-bar .qt-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(8px);
    }
    #qusa-telemetry-bar b {
      color: #f8fafc;
      font-weight: 600;
    }

    /* Subtle accent scrollbar */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-thumb {
      background: var(--qusa-border);
      border-radius: 999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: var(--qusa-accent);
    }

    /* Sidebar Style button placed right next to Settings */
    .qusa-settings-row-wrap {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
      width: 100% !important;
    }
    .qusa-settings-row-wrap > :first-child {
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }
    #qusa-sidebar-style-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      height: 30px;
      padding: 0 10px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.06);
      color: #e2e8f0;
      border: 1px solid var(--qusa-border);
      backdrop-filter: blur(12px);
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: all 0.16s ease;
    }
    #qusa-sidebar-style-btn:hover {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
      box-shadow: 0 0 12px var(--qusa-accent-soft);
    }
    #qusa-sidebar-style-btn svg {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
    }

    /* Account Switcher button right above "Питомцы" + Popover + Login-screen quick switcher */
    #qusa-sidebar-accounts-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 7px;
      width: 100%;
      height: 32px;
      padding: 0 10px;
      margin-bottom: 6px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.05);
      color: #f1f5f9;
      border: 1px solid var(--qusa-glass-border) !important;
      backdrop-filter: blur(12px);
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.16s ease;
      box-sizing: border-box;
      box-shadow: var(--qusa-glass-highlight) !important;
    }
    #qusa-sidebar-accounts-btn:hover {
      background: var(--qusa-accent-soft) !important;
      border-color: var(--qusa-accent) !important;
      color: #ffffff;
    }
    #qusa-sidebar-accounts-btn .qusa-acc-btn-left {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      flex: 1;
    }
    #qusa-sidebar-accounts-btn .qusa-acc-avatar {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--qusa-accent, #38bdf8), #6366f1);
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      text-transform: uppercase;
    }
    #qusa-sidebar-accounts-btn .qusa-acc-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12px;
    }
    #qusa-accounts-popover {
      position: fixed;
      z-index: 100018;
      width: 266px;
      padding: 10px;
      border-radius: 16px;
      background: var(--qusa-settings-bg);
      backdrop-filter: blur(22px) saturate(170%);
      -webkit-backdrop-filter: blur(22px) saturate(170%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: 0 20px 52px rgba(0, 0, 0, 0.58), var(--qusa-glass-highlight);
      color: #f1f5f9;
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      display: none;
      box-sizing: border-box;
    }
    #qusa-accounts-popover.open {
      display: block;
      animation: qusaCardPop 0.18s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qusa-acc-pop-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      padding: 0 4px;
      font-size: 12px;
      font-weight: 700;
      color: #e2e8f0;
    }
    .qusa-acc-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 220px;
      overflow-y: auto;
      margin-bottom: 8px;
    }
    .qusa-acc-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 9px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .qusa-acc-item:hover {
      background: rgba(255, 255, 255, 0.09);
      border-color: rgba(255, 255, 255, 0.14);
    }
    .qusa-acc-item.active {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
    }
    .qusa-acc-item-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .qusa-acc-item-email {
      font-size: 12px;
      font-weight: 600;
      color: #ffffff;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .qusa-acc-item-sub {
      font-size: 10.5px;
      color: rgba(203, 213, 225, 0.72);
    }
    .qusa-acc-del {
      border: none;
      background: transparent;
      color: rgba(248, 113, 113, 0.78);
      font-size: 14px;
      line-height: 1;
      padding: 2px 5px;
      border-radius: 6px;
      cursor: pointer;
      flex-shrink: 0;
    }
    .qusa-acc-del:hover {
      background: rgba(239, 68, 68, 0.18);
      color: #f87171;
    }
    .qusa-acc-add-btn {
      width: 100%;
      height: 31px;
      border-radius: 9px;
      border: 1px solid rgba(56, 189, 248, 0.42);
      background: rgba(56, 189, 248, 0.14);
      color: #e0f2fe;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.16s ease;
    }
    .qusa-acc-add-btn:hover {
      background: rgba(56, 189, 248, 0.28);
      border-color: rgba(125, 211, 252, 0.75);
      color: #ffffff;
    }
    #qusa-login-accounts-pill {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 100015;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 15px;
      border-radius: 999px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(18px) saturate(165%);
      -webkit-backdrop-filter: blur(18px) saturate(165%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      color: #f1f5f9;
      font-family: 'Google Sans', 'Product Sans', system-ui, sans-serif;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }
    #qusa-login-accounts-pill:hover {
      border-color: var(--qusa-accent);
      background: var(--qusa-accent-soft);
    }

    /* "Питомцы" button right above Settings in Google Sans font */
    #qusa-sidebar-pets-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      height: 32px;
      padding: 0 10px;
      margin-bottom: 6px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.05);
      color: #f1f5f9;
      border: 1px solid var(--qusa-glass-border);
      backdrop-filter: blur(12px);
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.1px;
      cursor: pointer;
      transition: all 0.16s ease;
      box-sizing: border-box;
    }
    #qusa-sidebar-pets-btn:hover {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
    }
    #qusa-sidebar-pets-btn .qusa-pet-btn-icon {
      width: 18px;
      height: 16px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    #qusa-sidebar-pets-btn .qusa-pet-btn-icon svg {
      width: 18px;
      height: 16px;
      image-rendering: pixelated;
    }

    /* Pets Modal */
    #qusa-pets-modal {
      position: fixed;
      inset: 0;
      z-index: 100002;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(4, 7, 14, 0.52);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      font-family: 'Google Sans', 'Product Sans', 'Roboto', system-ui, -apple-system, sans-serif;
      color: #f1f5f9;
    }
    #qusa-pets-modal.open {
      display: flex;
    }
    .qusa-pets-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 6px;
    }
    .qusa-pet-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 7px;
      padding: 14px 10px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid var(--qusa-glass-border);
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .qusa-pet-card:hover {
      background: rgba(255, 255, 255, 0.09);
      transform: translateY(-2px);
    }
    .qusa-pet-card.active {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      box-shadow: 0 0 18px var(--qusa-accent-soft);
    }
    .qusa-pet-preview {
      width: 52px;
      height: 46px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .qusa-pet-preview svg {
      width: 48px;
      height: 42px;
      image-rendering: pixelated;
      filter: drop-shadow(0 4px 10px rgba(255, 255, 255, 0.22));
    }
    .qusa-pet-card-name {
      font-size: 13px;
      font-weight: 600;
      color: #ffffff;
    }
    .qusa-pet-card-desc {
      font-size: 11px;
      color: #94a3b8;
      line-height: 1.3;
    }

    /* Snowdrift accumulating smoothly directly ON TOP EDGE of the composer card (with live crater canvas) */
    #qusa-snowdrift {
      position: absolute;
      height: 30px;
      pointer-events: none;
      z-index: 5;
      overflow: visible;
      opacity: 0;
      transform: scaleY(0.15);
      transform-origin: bottom center;
      transition: opacity 1.4s ease, transform 1.4s ease;
    }
    #qusa-snowdrift canvas {
      width: 100%;
      height: 100%;
      display: block;
      filter: drop-shadow(0 -2px 7px rgba(224, 242, 254, 0.52));
    }

    /* Rain droplets, 5s wet spots & translucent sliding trails on composer glass card */
    #qusa-rain-glass {
      position: fixed;
      pointer-events: none;
      z-index: 25;
      overflow: visible;
      display: none;
    }
    #qusa-rain-glass canvas {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* Interactive roaming & draggable pixel pets with REAL frame-by-frame pixel-art sprite animations */
    .qusa-pet-preview canvas.qusa-pet-preview-canvas {
      width: 78px;
      height: 54px;
      display: block;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.45));
    }
    #qusa-composer-pet {
      position: fixed;
      width: 78px;
      height: 54px;
      z-index: 100001;
      cursor: grab;
      user-select: none;
      touch-action: none;
      transform-origin: center bottom;
      --qusa-pet-scale: 1;
      transform: scale(var(--qusa-pet-scale));
      transition: opacity 0.25s ease;
    }
    #qusa-composer-pet.dragging {
      cursor: grabbing;
      z-index: 100009;
    }
    #qusa-composer-pet canvas.qusa-pet-canvas {
      width: 78px;
      height: 54px;
      display: block;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.45)) drop-shadow(0 0 8px rgba(255, 255, 255, 0.16));
      pointer-events: none;
    }
    #qusa-composer-pet:hover canvas.qusa-pet-canvas {
      filter: brightness(1.08) drop-shadow(0 3px 8px rgba(0, 0, 0, 0.48)) drop-shadow(0 0 10px rgba(255, 255, 255, 0.24));
    }
    #qusa-composer-pet.working canvas.qusa-pet-canvas {
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.5)) drop-shadow(0 0 10px rgba(56, 189, 248, 0.34));
    }
    @keyframes qusaPetFxFloat {
      0%   { transform: translate(-50%, -50%) translate3d(0, 0, 0) scale(0.35) rotate(0deg); opacity: 0; }
      16%  { opacity: 1; }
      100% { transform: translate(-50%, -50%) translate3d(var(--fx-dx, 0px), var(--fx-dy, -36px), 0) scale(var(--fx-sc, 1.15)) rotate(var(--fx-rot, 18deg)); opacity: 0; }
    }
    @keyframes qusaPetFxRing {
      0%   { transform: translate(-50%, -50%) scale(0.35); opacity: 0.85; }
      100% { transform: translate(-50%, -50%) scale(1.95); opacity: 0; }
    }
    .qusa-pet-fx-particle {
      position: fixed;
      pointer-events: none;
      z-index: 100035;
      font-weight: 800;
      line-height: 1;
      user-select: none;
      will-change: transform, opacity;
      animation: qusaPetFxFloat 0.78s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .qusa-pet-fx-ring {
      position: fixed;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 100034;
      border: 2px solid rgba(255, 255, 255, 0.72);
      box-shadow: 0 0 12px var(--qusa-accent, #38bdf8);
      animation: qusaPetFxRing 0.48s ease-out forwards;
    }

    /* Custom "Свой +" font option inside Settings -> Appearance -> Font picker */
    .qusa-font-add-opt,
    .qusa-font-saved-opt {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 7px;
      cursor: pointer;
      font-size: 13px;
      color: #f1f5f9;
      transition: background 0.14s ease, color 0.14s ease;
      user-select: none;
    }
    .qusa-font-add-opt {
      margin-top: 3px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      color: var(--qusa-accent, #38bdf8);
      font-weight: 600;
    }
    .qusa-font-add-opt:hover,
    .qusa-font-saved-opt:hover {
      background: rgba(255, 255, 255, 0.09);
      color: #ffffff;
    }
    .qusa-font-del {
      border: none;
      background: transparent;
      color: rgba(248, 113, 113, 0.8);
      cursor: pointer;
      font-size: 13px;
      padding: 0 4px;
      line-height: 1;
    }
    .qusa-font-del:hover {
      color: #f87171;
    }
    .qusa-font-inline-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 28px;
      padding: 0 10px;
      margin-left: 6px;
      border-radius: 8px;
      background: var(--qusa-accent-soft);
      border: 1px solid var(--qusa-accent);
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: all 0.15s ease;
    }
    .qusa-font-inline-btn:hover {
      background: var(--qusa-accent);
      color: #0b1120;
    }

    /* Limit usage annotation next to message timestamp ("13м назад · потратил ...") */
    .qusa-limit-spent {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-left: 7px;
      padding: 1px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.09);
      font-size: 11px;
      color: rgba(203, 213, 225, 0.82);
      white-space: nowrap;
      vertical-align: middle;
    }

    /* Premium Custom Liquid-Glass Style & Models Modal with Animated Effects */
    #qusa-theme-modal,
    #qusa-custom-model-modal {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: none;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 50% 30%, rgba(15, 23, 42, 0.42), rgba(3, 6, 14, 0.68));
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      font-family: 'Google Sans', 'Product Sans', system-ui, -apple-system, sans-serif;
      color: #f1f5f9;
      animation: qusaModalFadeIn 0.22s ease;
    }
    #qusa-custom-model-modal {
      z-index: 100001;
      background: rgba(3, 6, 12, 0.66);
    }
    #qusa-theme-modal.open,
    #qusa-custom-model-modal.open {
      display: flex;
    }
    @keyframes qusaModalFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes qusaCardPop {
      from { opacity: 0; transform: translateY(14px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes qusaShimmer {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .qusa-modal-card {
      position: relative;
      width: 610px;
      max-width: 93vw;
      max-height: 88vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(155deg, rgba(16, 22, 36, 0.78), rgba(8, 12, 22, 0.86));
      backdrop-filter: blur(28px) saturate(175%);
      -webkit-backdrop-filter: blur(28px) saturate(175%);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 24px;
      padding: 22px 24px;
      box-shadow: 0 32px 90px rgba(0, 0, 0, 0.72), 0 0 42px var(--qusa-accent-soft), inset 0 1px 0 rgba(255, 255, 255, 0.20);
      overflow: hidden;
      animation: qusaCardPop 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qusa-modal-card::before {
      content: '';
      position: absolute;
      inset: 0 0 auto 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--qusa-accent), #a78bfa, var(--qusa-accent), transparent);
      background-size: 200% 100%;
      animation: qusaShimmer 4.5s ease infinite;
      opacity: 0.85;
      pointer-events: none;
    }
    .qusa-modal-card.compact {
      width: 470px;
    }
    .qusa-modal-scroll {
      overflow-y: auto;
      padding-right: 6px;
      flex: 1 1 auto;
    }
    .qusa-modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      flex-shrink: 0;
    }
    .qusa-modal-title-group {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .qusa-modal-title {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 17px;
      font-weight: 700;
      letter-spacing: 0.1px;
      background: linear-gradient(120deg, #ffffff 30%, var(--qusa-accent));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .qusa-lang-switch {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(10px);
    }
    .qusa-lang-btn {
      padding: 3px 9px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: #94a3b8;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.4px;
      cursor: pointer;
      transition: all 0.18s ease;
      line-height: 1.3;
    }
    .qusa-lang-btn:hover {
      color: #e2e8f0;
    }
    .qusa-lang-btn.active {
      background: var(--qusa-accent, #60a5fa);
      color: #0b1120;
      box-shadow: 0 0 10px rgba(96, 165, 250, 0.35);
    }
    .qusa-tabs {
      display: flex;
      gap: 6px;
      padding: 4px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.10);
      margin-bottom: 16px;
      flex-shrink: 0;
    }
    .qusa-tab-btn {
      flex: 1;
      padding: 8px 14px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: #94a3b8;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qusa-tab-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.06);
    }
    .qusa-tab-btn.active {
      color: #ffffff;
      background: linear-gradient(135deg, var(--qusa-accent-soft), rgba(255, 255, 255, 0.10));
      border-color: var(--qusa-accent);
      box-shadow: 0 4px 18px var(--qusa-accent-soft), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    .qusa-tab-pane {
      display: none;
    }
    .qusa-tab-pane.active {
      display: block;
      animation: qusaModalFadeIn 0.2s ease;
    }
    .qusa-close-btn {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.14);
      color: #cbd5e1;
      border-radius: 10px;
      padding: 5px 12px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      transition: all 0.18s ease;
    }
    .qusa-close-btn:hover {
      border-color: var(--qusa-accent);
      background: var(--qusa-accent-soft);
      color: #fff;
      transform: translateY(-1px);
    }
    .qusa-theme-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 16px;
    }
    .qusa-theme-item {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 13px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.10);
      cursor: pointer;
      overflow: hidden;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    .qusa-theme-item::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.08) 50%, transparent 70%);
      transform: translateX(-100%);
      transition: transform 0.55s ease;
      pointer-events: none;
    }
    .qusa-theme-item:hover::after {
      transform: translateX(100%);
    }
    .qusa-theme-item:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.22);
      transform: translateY(-2px);
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32);
    }
    .qusa-theme-item.active {
      border-color: var(--qusa-accent);
      background: linear-gradient(135deg, var(--qusa-accent-soft), rgba(255, 255, 255, 0.06));
      box-shadow: 0 0 22px var(--qusa-accent-soft), inset 0 1px 0 rgba(255, 255, 255, 0.18);
    }
    .qusa-theme-swatch {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      flex-shrink: 0;
      border: 1px solid rgba(255, 255, 255, 0.20);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.38);
      position: relative;
      overflow: hidden;
    }
    .qusa-theme-swatch::after {
      content: '';
      position: absolute;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      right: 4px;
      bottom: 4px;
      background: var(--swatch-accent, #60a5fa);
      box-shadow: 0 0 8px var(--swatch-accent, #60a5fa);
    }
    .qusa-theme-meta {
      min-width: 0;
      flex: 1;
    }
    .qusa-theme-name {
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-theme-desc {
      font-size: 11px;
      color: #94a3b8;
      line-height: 1.3;
    }
    .qusa-rofl-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 14px;
    }
    .qusa-rofl-card {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: 14px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.11);
      cursor: pointer;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .qusa-rofl-card:hover {
      transform: translateY(-2px);
      border-color: rgba(255, 255, 255, 0.28);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42);
    }
    .qusa-rofl-card.active {
      border-color: var(--qusa-accent);
      box-shadow: 0 0 24px var(--qusa-accent-soft), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
    .qusa-rofl-thumb {
      width: 100%;
      height: 112px;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      position: relative;
    }
    .qusa-rofl-thumb::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(6,10,18,0.72) 100%);
      pointer-events: none;
    }
    .qusa-rofl-meta {
      padding: 8px 11px 10px;
      background: rgba(10, 14, 24, 0.62);
    }

    /* Clean Glass ("Чистое Стекло") Color Selector Panel */
    #qusa-glass-color-box {
      display: none;
      margin-bottom: 16px;
      padding: 13px 15px;
      border-radius: 15px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.06), rgba(15, 23, 42, 0.45));
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
      animation: qusaModalFadeIn 0.22s ease;
    }
    #qusa-glass-color-box.visible {
      display: block;
    }
    .qusa-gc-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      font-size: 12.5px;
      font-weight: 700;
      color: #f8fafc;
    }
    .qusa-gc-seg {
      display: flex;
      gap: 6px;
      padding: 3px;
      border-radius: 11px;
      background: rgba(0, 0, 0, 0.30);
      border: 1px solid rgba(255, 255, 255, 0.10);
      margin-bottom: 10px;
    }
    .qusa-gc-mode-btn {
      flex: 1;
      padding: 7px 10px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      color: #94a3b8;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }
    .qusa-gc-mode-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.06);
    }
    .qusa-gc-mode-btn.active {
      color: #ffffff;
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      box-shadow: 0 2px 12px var(--qusa-accent-soft);
    }
    #qusa-gc-custom-controls {
      display: none;
      flex-direction: column;
      gap: 10px;
      padding-top: 4px;
    }
    #qusa-gc-custom-controls.visible {
      display: flex;
    }
    .qusa-gc-pickers {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .qusa-gc-picker-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.28);
      border: 1px solid rgba(255, 255, 255, 0.10);
      font-size: 12px;
      color: #cbd5e1;
    }
    .qusa-gc-picker-item input[type="color"] {
      width: 28px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 6px;
      background: transparent;
      cursor: pointer;
    }
    .qusa-gc-swatches {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }
    .qusa-gc-dot {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.22);
      cursor: pointer;
      transition: transform 0.16s ease, border-color 0.16s ease;
    }
    .qusa-gc-dot:hover {
      transform: scale(1.18);
      border-color: #ffffff;
    }

    /* Custom Section Cards & Animated Glass Sliders / Switches */
    .qusa-panel-group {
      padding: 13px 15px;
      border-radius: 15px;
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.09);
      margin-bottom: 12px;
    }
    .qusa-field {
      margin-bottom: 12px;
    }
    .qusa-field:last-child {
      margin-bottom: 0;
    }
    .qusa-field label {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      font-weight: 500;
      color: #cbd5e1;
      margin-bottom: 6px;
    }
    .qusa-val-pill {
      padding: 1px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.10);
      font-size: 11px;
      font-weight: 700;
      color: #f8fafc;
    }
    .qusa-field input[type="text"],
    .qusa-field select,
    .qusa-field textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 9px 11px;
      border-radius: 11px;
      border: 1px solid rgba(255,255,255,0.14);
      background: rgba(6, 9, 18, 0.55) !important;
      color: #fff;
      font-size: 12.5px;
      font-family: inherit;
      outline: none;
      box-shadow: none !important;
      transition: border-color 0.18s ease, box-shadow 0.18s ease;
    }
    .qusa-field select option {
      background: #0d1220;
      color: #f1f5f9;
    }
    .qusa-field textarea {
      resize: vertical;
      min-height: 92px;
      line-height: 1.45;
    }
    .qusa-field input[type="text"]:focus,
    .qusa-field select:focus,
    .qusa-field textarea:focus {
      border-color: var(--qusa-accent);
      box-shadow: 0 0 0 3px var(--qusa-accent-soft) !important;
    }
    .qusa-field input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      outline: none;
      cursor: pointer;
    }
    .qusa-field input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--qusa-accent);
      box-shadow: 0 0 10px var(--qusa-accent);
      cursor: pointer;
      transition: transform 0.15s ease;
    }
    .qusa-field input[type="range"]::-webkit-slider-thumb:hover {
      transform: scale(1.2);
    }
    .qusa-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 4px;
      font-size: 13px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .qusa-row:last-child {
      border-bottom: none;
    }
    /* Custom Glass Toggle Switch */
    .qusa-row input[type="checkbox"] {
      -webkit-appearance: none;
      appearance: none;
      width: 38px;
      height: 22px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.16);
      position: relative;
      cursor: pointer;
      outline: none;
      flex-shrink: 0;
      transition: background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .qusa-row input[type="checkbox"]::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #e2e8f0;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), background 0.22s ease;
    }
    .qusa-row input[type="checkbox"]:checked {
      background: var(--qusa-accent);
      border-color: var(--qusa-accent);
      box-shadow: 0 0 14px var(--qusa-accent-soft);
    }
    .qusa-row input[type="checkbox"]:checked::after {
      transform: translateX(16px);
      background: #ffffff;
    }

    /* Models tab rows & actions */
    .qusa-section-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: #94a3b8;
      margin: 4px 0 8px;
    }
    .qusa-model-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 10px;
      margin-bottom: 6px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .qusa-model-orig {
      flex: 0 0 34%;
      font-size: 12px;
      color: #cbd5e1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .qusa-model-icon-preview {
      width: 22px;
      height: 22px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      overflow: hidden;
    }
    .qusa-model-icon-preview img {
      width: 16px;
      height: 16px;
      object-fit: contain;
      border-radius: 3px;
    }
    .qusa-model-icon-preview svg {
      width: 14px;
      height: 14px;
      opacity: 0.85;
    }
    .qusa-seg-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .qusa-seg-btn {
      flex: 1 1 auto;
      padding: 6px 10px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.045);
      color: #cbd5e1;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.16s ease;
      text-align: center;
    }
    .qusa-seg-btn:hover {
      background: rgba(255, 255, 255, 0.09);
      color: #ffffff;
    }
    .qusa-seg-btn.active {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
      font-weight: 600;
    }
    .qusa-fx-chip-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .qusa-color-pair-row {
      display: flex;
      gap: 10px;
      margin-top: 8px;
      flex-wrap: wrap;
    }
    .qusa-color-pair-item {
      flex: 1 1 130px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 9px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.10);
      font-size: 11.5px;
      color: #cbd5e1;
    }
    .qusa-color-pair-item input[type="color"] {
      width: 26px;
      height: 22px;
      border: none;
      background: transparent;
      cursor: pointer;
      padding: 0;
    }

    /* Guarantee native hidden model SVG stays hidden & custom model icon stays crisp */
    [data-qusa-orig-icon-hidden="1"] {
      display: none !important;
    }

    /* Empty Chat Capsule FX (Ice/Frost, Embers, Aurora, Rain Drops, Starlight) — visible ONLY when composer has no text, melts smoothly when typing! */
    #qusa-empty-capsule-fx-wrap {
      position: absolute !important;
      inset: 0 !important;
      border-radius: 16px !important;
      overflow: hidden !important;
      pointer-events: none !important;
      z-index: 2 !important;
      opacity: 0;
      transform: scale(1.015);
      transition: opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1), transform 0.48s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }
    [data-qusa-composer-box="1"][data-qusa-composer-empty="1"] #qusa-empty-capsule-fx-wrap.active {
      opacity: 1 !important;
      transform: scale(1) !important;
    }
    #qusa-empty-capsule-fx-wrap canvas {
      width: 100% !important;
      height: 100% !important;
      display: block !important;
      pointer-events: none !important;
    }
    [data-qusa-composer-box="1"][data-qusa-composer-empty="1"][data-qusa-empty-fx="ice"] {
      border-color: rgba(186, 230, 253, 0.48) !important;
      box-shadow: var(--qusa-glass-shadow), inset 0 0 22px rgba(186, 230, 253, 0.18), 0 0 18px rgba(125, 211, 252, 0.22) !important;
    }
    [data-qusa-composer-box="1"][data-qusa-composer-empty="1"][data-qusa-empty-fx="embers"] {
      border-color: rgba(251, 146, 60, 0.42) !important;
      box-shadow: var(--qusa-glass-shadow), inset 0 -14px 24px rgba(234, 88, 12, 0.16), 0 0 18px rgba(249, 115, 22, 0.18) !important;
    }
    [data-qusa-composer-box="1"][data-qusa-composer-empty="1"][data-qusa-empty-fx="aurora"] {
      border-color: rgba(52, 211, 153, 0.38) !important;
      box-shadow: var(--qusa-glass-shadow), inset 0 0 24px rgba(56, 189, 248, 0.14), 0 0 20px rgba(168, 85, 247, 0.18) !important;
    }

    /* Transparent Liquid Glass for Settings "Search settings" header & input (no solid black bar!) */
    [role="dialog"] div:has(> input[placeholder*="Search"]),
    [role="dialog"] div:has(> input[placeholder*="Поиск"]),
    [data-qusa-settings-frame="1"] div:has(> input[placeholder*="Search"]),
    [data-qusa-settings-frame="1"] div:has(> input[placeholder*="Поиск"]),
    [role="dialog"] div:has(> div > input[placeholder*="Search"]),
    [role="dialog"] div:has(> div > input[placeholder*="Поиск"]),
    [data-qusa-settings-frame="1"] div:has(> div > input[placeholder*="Search"]),
    [data-qusa-settings-frame="1"] div:has(> div > input[placeholder*="Поиск"]) {
      background: transparent !important;
      background-color: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    [role="dialog"] input[placeholder*="Search"],
    [role="dialog"] input[placeholder*="Поиск"],
    [data-qusa-settings-frame="1"] input[placeholder*="Search"],
    [data-qusa-settings-frame="1"] input[placeholder*="Поиск"] {
      background: rgba(255, 255, 255, 0.08) !important;
      background-color: rgba(255, 255, 255, 0.08) !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      border-radius: 10px !important;
      color: #f8fafc !important;
    }

    /* Spacing between model name and effort label in composer trigger button (never "Alisa GPTВысокий") */
    [data-qusa-effort-node="1"] {
      margin-left: 5px !important;
      display: inline-block;
    }

    /* Clear opaque black background on top-bar header icon buttons (e.g. panel toggle next to Open IDE) */
    [data-qusa-clear-bg="1"] {
      background: transparent !important;
      background-color: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    [data-qusa-clear-bg="1"]:hover {
      background: rgba(255, 255, 255, 0.09) !important;
      background-color: rgba(255, 255, 255, 0.09) !important;
    }
    [data-qusa-native-snow-hidden="1"] {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
    }

    /* Native Antigravity-style smooth pop-in animation for model picker & split submenus */
    @keyframes qusaMenuPopIn {
      from { opacity: 0; transform: translateY(4px) scale(0.975); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes qusaStarTwinkle {
      0%, 100% { opacity: 0.25; transform: scale(0.75); }
      50%      { opacity: 1; transform: scale(1.2); }
    }
    [data-radix-menu-content],
    [role="menu"],
    #qusa-split-model-sub,
    #qusa-split-effort-sub {
      animation: qusaMenuPopIn 0.16s cubic-bezier(0.22, 1, 0.36, 1) !important;
    }

    /* New Chat Top-Left Claude Code Activity Dashboard (Russian) */
    #qusa-newchat-board {
      position: relative;
      width: calc(100% - 48px);
      max-width: 720px;
      margin: 6px auto 12px 28px;
      padding: 0 4px 10px 0;
      box-sizing: border-box;
      font-family: inherit;
      color: #f8fafc;
      z-index: 6;
      flex: 0 1 auto !important;
      min-height: 0 !important;
      max-height: calc(100vh - 210px) !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      scrollbar-width: thin;
      animation: qusaBoardIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    [data-qusa-nc-composer-wrap="1"] {
      flex: 0 0 auto !important;
      flex-shrink: 0 !important;
      width: 100% !important;
      margin-top: auto !important;
    }
    [data-qusa-nc-host="1"] [data-qusa-composer-box="1"] {
      min-height: 88px !important;
      flex-shrink: 0 !important;
    }
    @keyframes qusaBoardIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .qusa-nc-greet-row {
      display: flex;
      align-items: center;
      margin: 0 0 14px 2px;
    }
    .qusa-nc-greet-title {
      font-size: 25px;
      font-weight: 600;
      letter-spacing: -0.02em;
      color: #f8fafc;
      line-height: 1.2;
    }
    .qusa-nc-recent-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-height: 225px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .qusa-nc-recent-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 11px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
    }
    .qusa-nc-recent-item:hover {
      background: rgba(255, 255, 255, 0.09);
      border-color: rgba(255, 255, 255, 0.18);
      transform: translateX(2px);
    }
    .qusa-nc-recent-title {
      font-size: 12.5px;
      font-weight: 500;
      color: #f1f5f9;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      min-width: 0;
    }
    .qusa-nc-recent-meta {
      font-size: 11px;
      color: #94a3b8;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .qusa-nc-recent-strip {
      margin-top: 12px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: var(--qusa-glass-shadow);
      border-radius: 14px;
      padding: 11px 14px;
    }
    body[data-qusa-menu-style="gradient"] .qusa-nc-recent-strip {
      background: var(--qusa-menu-grad) !important;
      background-image: var(--qusa-menu-grad) !important;
    }
    .qusa-nc-recent-strip-head {
      font-size: 11.5px;
      font-weight: 600;
      color: rgba(203, 213, 225, 0.85);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .qusa-nc-card {
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(165%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: var(--qusa-glass-shadow);
      border-radius: 16px;
      padding: 14px 16px 13px;
    }
    body[data-qusa-menu-style="gradient"] .qusa-nc-card {
      background: var(--qusa-menu-grad) !important;
      background-image: var(--qusa-menu-grad) !important;
    }
    .qusa-nc-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
    }
    .qusa-nc-tabs, .qusa-nc-periods {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .qusa-nc-tab-btn, .qusa-nc-period-btn {
      padding: 4px 10px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: rgba(203, 213, 225, 0.72);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .qusa-nc-tab-btn:hover, .qusa-nc-period-btn:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.06);
    }
    .qusa-nc-tab-btn.active, .qusa-nc-period-btn.active {
      background: rgba(255, 255, 255, 0.11);
      border-color: rgba(255, 255, 255, 0.16);
      color: #ffffff;
      font-weight: 600;
    }
    .qusa-nc-kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
      margin-bottom: 12px;
    }
    .qusa-nc-kpi {
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 9px 11px;
      min-width: 0;
    }
    .qusa-nc-kpi-lbl {
      font-size: 11px;
      color: rgba(148, 163, 184, 0.92);
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-nc-kpi-val {
      font-size: 15px;
      font-weight: 700;
      color: #f8fafc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-nc-heatmap-wrap {
      overflow-x: auto;
      padding: 2px 0 4px;
    }
    .qusa-nc-heatmap {
      display: grid;
      grid-template-rows: repeat(7, 13px);
      grid-auto-flow: column;
      grid-auto-columns: minmax(12px, 1fr);
      gap: 3px;
    }
    .qusa-nc-cell {
      width: 100%;
      height: 13px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.06);
      transition: transform 0.12s ease, filter 0.12s ease;
    }
    .qusa-nc-cell:hover {
      transform: scale(1.22);
      filter: brightness(1.2);
      z-index: 2;
    }
    .qusa-nc-cell.lv1 { background: rgba(56, 189, 248, 0.28); }
    .qusa-nc-cell.lv2 { background: rgba(56, 189, 248, 0.52); }
    .qusa-nc-cell.lv3 { background: rgba(59, 130, 246, 0.78); }
    .qusa-nc-cell.lv4 { background: #38bdf8; box-shadow: 0 0 8px rgba(56, 189, 248, 0.45); }
    .qusa-nc-footer {
      margin-top: 9px;
      font-size: 11.5px;
      color: rgba(148, 163, 184, 0.88);
    }
    .qusa-nc-models-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 225px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .qusa-nc-model-item {
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .qusa-nc-model-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-size: 12.5px;
      margin-bottom: 5px;
    }
    .qusa-nc-model-name {
      font-weight: 600;
      color: #f8fafc;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .qusa-nc-model-meta {
      font-size: 11.5px;
      color: #94a3b8;
    }
    .qusa-nc-model-bar-track {
      height: 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
    .qusa-nc-model-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--qusa-accent, #38bdf8), #818cf8);
    }

    /* Claude-style Reasoning Bar inside Model Menu (matches reference thick glossy pill slider!) */
    [data-qusa-claude-effort="1"] [data-qusa-orig-model]:not([data-qusa-orchestrator="1"]) svg[data-qusa-chevron="1"],
    [data-qusa-claude-effort="1"] .qusa-ncm-arrow,
    [data-qusa-claude-effort="1"] .qusa-split-model-chevron {
      display: none !important;
    }
    body[data-qusa-claude-effort-on="1"]:not([data-qusa-silent-selecting="1"]) [data-qusa-native-effort-sub="1"] {
      opacity: 0 !important;
      pointer-events: none !important;
      visibility: hidden !important;
    }
    [data-qusa-claude-effort="1"] {
      min-width: 288px !important;
    }
    #qusa-claude-effort-bar {
      margin: 6px 0;
      padding: 9px 10px 11px;
      width: 100%;
      box-sizing: border-box;
      border-top: 1px solid rgba(255, 255, 255, 0.09);
      border-bottom: 1px solid rgba(255, 255, 255, 0.09);
      background: transparent;
      user-select: none;
    }
    .qusa-ceb-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
      font-size: 12px;
    }
    .qusa-ceb-model {
      color: #e2e8f0;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 68%;
    }
    .qusa-ceb-level {
      color: var(--qusa-claude-eff, #3b82f6);
      font-weight: 700;
      font-size: 12px;
      transition: color 0.2s ease, text-shadow 0.2s ease;
    }
    #qusa-claude-effort-bar.is-max .qusa-ceb-level {
      color: var(--qusa-claude-eff-max, #a855f7);
      text-shadow: 0 0 12px color-mix(in srgb, var(--qusa-claude-eff-max, #a855f7) 75%, transparent);
    }
    .qusa-ceb-track-wrap {
      position: relative;
      height: 24px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }
    .qusa-ceb-track {
      position: relative;
      width: 100%;
      height: 22px;
      border-radius: 999px;
      background: rgba(15, 20, 32, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.11);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.48);
      overflow: hidden;
    }
    .qusa-ceb-fill {
      position: relative;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, color-mix(in srgb, var(--qusa-claude-eff, #3b82f6) 45%, #1e3a8a) 0%, var(--qusa-claude-eff, #3b82f6) 100%);
      box-shadow: 0 0 16px color-mix(in srgb, var(--qusa-claude-eff, #3b82f6) 60%, transparent);
      transition: width 0.24s cubic-bezier(0.22, 1, 0.36, 1), background 0.24s ease, box-shadow 0.24s ease;
      overflow: hidden;
    }
    #qusa-claude-effort-bar.is-max .qusa-ceb-fill {
      background: linear-gradient(90deg, color-mix(in srgb, var(--qusa-claude-eff-max, #a855f7) 58%, #4f46e5) 0%, var(--qusa-claude-eff-max, #a855f7) 68%, color-mix(in srgb, var(--qusa-claude-eff-max, #a855f7) 78%, #ffffff) 100%);
      box-shadow: 0 0 20px color-mix(in srgb, var(--qusa-claude-eff-max, #a855f7) 78%, transparent);
    }
    .qusa-ceb-particles {
      position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.24s ease;
    }
    #qusa-claude-effort-bar.is-max .qusa-ceb-particles {
      opacity: 1;
    }
    .qusa-ceb-streak {
      position: absolute;
      right: -18px;
      height: 2px;
      border-radius: 999px;
      background: linear-gradient(90deg, rgba(255,255,255,0.95), rgba(255,255,255,0.08));
      box-shadow: 0 0 7px rgba(255,255,255,0.95);
      animation: qusaMaxStreakFlow 1.25s linear infinite;
    }
    .qusa-ceb-star {
      position: absolute;
      color: #ffffff;
      font-size: 8px;
      line-height: 1;
      text-shadow: 0 0 6px #ffffff;
      animation: qusaStarTwinkle 1.4s ease-in-out infinite;
    }
    #qusa-claude-effort-bar .qusa-ceb-thumb,
    .qusa-ceb-thumb {
      position: absolute !important;
      top: 50% !important;
      width: 18px !important;
      height: 18px !important;
      border-radius: 50% !important;
      transform: translate(-100%, -50%) !important;
      margin-left: -2px !important;
      background: #ffffff !important;
      background-color: #ffffff !important;
      background-image: none !important;
      border: none !important;
      box-shadow: 0 0 12px rgba(255, 255, 255, 0.92), 0 2px 6px rgba(0, 0, 0, 0.35) !important;
      transition: left 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease !important;
      pointer-events: none !important;
      z-index: 5 !important;
    }
    #qusa-claude-effort-bar.is-max .qusa-ceb-thumb {
      background: #ffffff !important;
      background-color: #ffffff !important;
      box-shadow: 0 0 14px #ffffff, 0 0 18px var(--qusa-claude-eff-max, #a855f7) !important;
    }
    .qusa-ceb-ticks {
      display: flex;
      justify-content: space-between;
      margin-top: 5px;
      font-size: 10.5px;
      color: rgba(148, 163, 184, 0.82);
    }
    .qusa-ceb-tick {
      cursor: pointer;
      padding: 1px 4px;
      border-radius: 5px;
      transition: color 0.15s ease, background 0.15s ease;
    }
    .qusa-ceb-tick:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.08);
    }
    .qusa-ceb-tick.active {
      color: #ffffff;
      font-weight: 600;
    }

    /* Split Models Category Rows (Gemini / Claude) & Floating Submenu */
    [data-qusa-split-hidden="1"] {
      display: none !important;
    }
    .qusa-split-cat-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 10px;
      margin: 1px 0;
      border-radius: 8px;
      cursor: pointer;
      color: #e2e8f0;
      font-size: 13px;
      font-weight: 500;
      transition: background 0.14s ease, color 0.14s ease;
    }
    .qusa-split-cat-row:hover, .qusa-split-cat-row.open {
      background: rgba(255, 255, 255, 0.09);
      color: #ffffff;
    }
    .qusa-split-cat-left {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .qusa-split-cat-badge {
      font-size: 10.5px;
      color: rgba(148, 163, 184, 0.9);
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
    }
    #qusa-split-model-sub {
      position: fixed;
      z-index: 100024;
      min-width: 215px;
      max-width: 290px;
      padding: 6px;
      border-radius: 12px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(170%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(170%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: var(--qusa-glass-shadow);
      display: none;
      font-family: inherit;
    }
    .qusa-split-model-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 9px;
      border-radius: 8px;
      cursor: pointer;
      color: #e2e8f0;
      font-size: 12.5px;
      transition: background 0.13s ease, color 0.13s ease;
    }
    .qusa-split-model-item:hover {
      background: rgba(255, 255, 255, 0.10);
      color: #ffffff;
    }
    .qusa-split-model-item.active {
      background: var(--qusa-accent-soft);
      color: #ffffff;
      font-weight: 600;
    }
    .qusa-split-model-left {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }
    .qusa-custom-model-icon {
      width: 15px !important;
      height: 15px !important;
      object-fit: contain !important;
      border-radius: 3px !important;
      flex-shrink: 0 !important;
      display: inline-block !important;
      vertical-align: middle !important;
    }

    /* Relaunch Error Retry Notification Toast (Antigravity Glass/Gradient Style) */
    #qusa-error-retry-toast {
      position: fixed;
      right: 18px;
      bottom: 22px;
      width: 348px;
      max-width: calc(100vw - 32px);
      z-index: 100040;
      padding: 13px 14px;
      border-radius: 14px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(175%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(175%);
      border: 1px solid rgba(248, 113, 113, 0.36);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.16);
      color: #f8fafc;
      font-family: inherit;
      opacity: 0;
      transform: translateY(14px) scale(0.98);
      transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #qusa-error-retry-toast.show {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    .qusa-ert-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }
    .qusa-ert-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #f87171;
      box-shadow: 0 0 10px rgba(248, 113, 113, 0.85);
      flex-shrink: 0;
    }
    .qusa-ert-title {
      font-size: 13px;
      font-weight: 700;
      color: #ffffff;
      flex: 1;
    }
    .qusa-ert-close {
      background: transparent;
      border: none;
      color: rgba(148, 163, 184, 0.85);
      cursor: pointer;
      font-size: 14px;
      padding: 2px 5px;
      border-radius: 6px;
    }
    .qusa-ert-close:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
    }
    .qusa-ert-sub {
      font-size: 11.5px;
      color: #cbd5e1;
      margin-bottom: 6px;
      line-height: 1.38;
    }
    .qusa-ert-prompt {
      font-size: 11.5px;
      color: #94a3b8;
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 8px;
      padding: 6px 8px;
      margin-bottom: 10px;
      max-height: 52px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .qusa-ert-actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    .qusa-ert-btn {
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.14);
      transition: all 0.15s ease;
    }
    .qusa-ert-btn.secondary {
      background: rgba(255, 255, 255, 0.06);
      color: #cbd5e1;
    }
    .qusa-ert-btn.secondary:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }
    .qusa-ert-btn.primary {
      background: var(--qusa-accent, #3b82f6);
      border-color: transparent;
      color: #ffffff;
      box-shadow: 0 4px 14px var(--qusa-accent-soft);
    }
    .qusa-ert-btn.primary:hover {
      filter: brightness(1.1);
    }
    .qusa-model-input {
      flex: 1 1 auto;
      padding: 6px 9px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(6, 9, 18, 0.55);
      color: #ffffff;
      font-size: 12px;
      outline: none;
      min-width: 0;
    }
    .qusa-model-input:focus {
      border-color: var(--qusa-accent);
    }
    .qusa-custom-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      margin-bottom: 6px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--qusa-border);
    }
    .qusa-custom-info {
      min-width: 0;
      flex: 1;
    }
    .qusa-custom-name {
      font-size: 13px;
      font-weight: 600;
      color: #f8fafc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-custom-sub {
      font-size: 11px;
      color: #94a3b8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qusa-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.05);
      color: #cbd5e1;
      cursor: pointer;
      padding: 0;
      flex-shrink: 0;
      transition: all 0.14s ease;
    }
    .qusa-icon-btn:hover {
      border-color: var(--qusa-accent);
      color: #ffffff;
      background: var(--qusa-accent-soft);
    }
    .qusa-icon-btn.danger:hover {
      border-color: #f87171;
      color: #fecaca;
      background: rgba(248, 113, 113, 0.20);
    }
    .qusa-models-footer {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.10);
      flex-shrink: 0;
    }
    .qusa-btn {
      width: 100%;
      padding: 9px 14px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
      text-align: center;
    }
    .qusa-btn-secondary {
      background: rgba(255, 255, 255, 0.06);
      color: #e2e8f0;
      border: 1px solid rgba(255, 255, 255, 0.16);
    }
    .qusa-btn-secondary:hover {
      border-color: var(--qusa-accent);
      background: var(--qusa-accent-soft);
      color: #ffffff;
    }
    .qusa-btn-primary {
      background: var(--qusa-accent);
      color: #061018;
      border: 1px solid var(--qusa-accent);
      box-shadow: 0 4px 18px var(--qusa-accent-soft);
    }
    .qusa-btn-primary:hover {
      filter: brightness(1.1);
    }
    .qusa-modal-actions {
      display: flex;
      gap: 8px;
      margin-top: 12px;
    }

    /* Native-blended custom model rows inside Antigravity model picker (placed right inside models list, above View Usage) */
    .qusa-native-custom-model {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 7px;
      cursor: pointer;
      color: rgba(226, 232, 240, 0.84);
      font-size: 13px;
      font-weight: 400;
      line-height: 1.35;
      transition: background 0.12s ease, color 0.12s ease;
      user-select: none;
    }
    .qusa-native-custom-model:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
    }
    .qusa-native-custom-model.active {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      font-weight: 600;
    }
    .qusa-ncm-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .qusa-ncm-left {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex: 1;
    }
    .qusa-ncm-effort {
      font-size: 12px;
      color: rgba(203, 213, 225, 0.65);
      font-weight: 400;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .qusa-ncm-badge-new {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 1px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.09);
      color: rgba(241, 245, 249, 0.92);
      font-size: 11px;
      font-weight: 500;
      line-height: 1.35;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .qusa-ncm-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .qusa-ncm-check,
    .qusa-ncm-arrow {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      opacity: 0.78;
    }

    /* Live Model Status Badge next to Model Selector ("Работаю" / "Готов" / "Ошибка") */
    [data-qusa-model-row="1"] {
      display: inline-flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      gap: 6px !important;
      width: auto !important;
      max-width: none !important;
    }
    [data-qusa-model-row="1"] > button,
    [data-qusa-model-row="1"] > [role="button"] {
      display: inline-flex !important;
      width: auto !important;
      flex-shrink: 0 !important;
    }
    #qusa-model-status-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      align-self: center;
      gap: 6px;
      height: 24px;
      padding: 0 10px;
      margin-left: 2px;
      border-radius: 999px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.15px;
      white-space: nowrap;
      overflow: hidden;
      user-select: none;
      isolation: isolate;
      transform: translateZ(0);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
      transition: padding 0.24s ease, gap 0.24s ease, opacity 0.22s ease, margin 0.22s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      flex-shrink: 0;
    }
    #qusa-model-status-badge .qusa-ms-text {
      display: inline-block;
      max-width: 90px;
      opacity: 1;
      overflow: hidden;
      transition: max-width 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    /* Stage 2 (tight space): smoothly collapse into a sleek circular dot pill */
    #qusa-model-status-badge.compact {
      gap: 0px;
      padding: 0 7px;
      width: 22px;
      height: 22px;
    }
    #qusa-model-status-badge.compact .qusa-ms-text {
      max-width: 0px;
      opacity: 0;
    }
    /* Stage 3 (very tight space): smoothly vanish from model side and dock inside the context ring center */
    #qusa-model-status-badge.docked {
      gap: 0px;
      padding: 0;
      width: 0px;
      height: 22px;
      margin-left: 0px;
      border-width: 0px;
      opacity: 0;
      transform: scale(0.4);
      pointer-events: none;
    }
    #qusa-model-status-badge.docked .qusa-ms-text {
      max-width: 0px;
      opacity: 0;
    }
    #qusa-model-status-badge .qusa-ms-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    /* Docked status dot centered directly inside the context circle ONLY when space is very tight (.visible) */
    #qusa-ctx-status-dot {
      display: none;
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) scale(0);
      opacity: 0;
      pointer-events: none;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    #qusa-ctx-status-dot.visible {
      display: block;
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
    #qusa-ctx-status-dot.visible.ready {
      background: #34d399;
      box-shadow: 0 0 8px rgba(52, 211, 153, 0.9);
    }
    #qusa-ctx-status-dot.visible.working {
      background: #38bdf8;
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.95);
      animation: qusaPulseDockedDot 1.15s infinite ease-in-out;
    }
    #qusa-ctx-status-dot.visible.error {
      background: #f87171;
      box-shadow: 0 0 10px rgba(248, 113, 113, 0.95);
    }
    @keyframes qusaPulseDockedDot {
      0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      50% { transform: translate(-50%, -50%) scale(1.38); opacity: 0.55; }
    }
    #qusa-model-status-badge.ready {
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(52, 211, 153, 0.35);
      color: #6ee7b7;
    }
    #qusa-model-status-badge.ready .qusa-ms-dot {
      background: #34d399;
      box-shadow: 0 0 8px rgba(52, 211, 153, 0.85);
    }
    #qusa-model-status-badge.working {
      background: rgba(56, 189, 248, 0.16);
      border: 1px solid rgba(56, 189, 248, 0.42);
      color: #7dd3fc;
    }
    #qusa-model-status-badge.working .qusa-ms-dot {
      background: #38bdf8;
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.95);
      animation: qusaPulseDot 1.15s infinite ease-in-out;
    }
    #qusa-model-status-badge.error {
      background: rgba(239, 68, 68, 0.18);
      border: 1px solid rgba(248, 113, 113, 0.45);
      color: #fca5a5;
    }
    #qusa-model-status-badge.error .qusa-ms-dot {
      background: #f87171;
      box-shadow: 0 0 10px rgba(248, 113, 113, 0.9);
    }
    @keyframes qusaPulseDot {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.38); opacity: 0.55; }
    }

    /* Context Filling Ring next to Send Button + Hover Breakdown Popover */
    #qusa-send-ctx-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      margin: 0 7px;
      border-radius: 50%;
      cursor: pointer;
      user-select: none;
      flex-shrink: 0;
      align-self: center;
      background: rgba(15, 23, 42, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.08);
      transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
    }
    #qusa-send-ctx-wrap:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: var(--qusa-border);
      transform: scale(1.06);
    }
    #qusa-send-ctx-ring {
      width: 24px;
      height: 24px;
      transform: rotate(-90deg);
      overflow: visible;
    }
    #qusa-send-ctx-pct {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 8.5px;
      font-weight: 700;
      color: #e2e8f0;
      pointer-events: none;
    }
    #qusa-ctx-popover {
      position: fixed;
      z-index: 100020;
      width: 292px;
      padding: 13px 14px;
      border-radius: 14px;
      background: rgba(10, 14, 24, 0.90);
      backdrop-filter: blur(22px) saturate(150%);
      -webkit-backdrop-filter: blur(22px) saturate(150%);
      border: 1px solid var(--qusa-border);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.72), 0 0 24px var(--qusa-accent-soft);
      font-family: system-ui, -apple-system, sans-serif;
      color: #f1f5f9;
      pointer-events: none;
      opacity: 0;
      transform: translateY(6px) scale(0.97);
      transition: opacity 0.16s ease, transform 0.16s ease;
    }
    #qusa-ctx-popover.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    .qusa-cp-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 10px;
      padding-bottom: 7px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.10);
    }
    .qusa-cp-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--qusa-accent-soft);
      color: var(--qusa-accent);
      border: 1px solid var(--qusa-border);
    }
    .qusa-cp-row {
      margin-bottom: 9px;
    }
    .qusa-cp-row-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.5px;
      color: #cbd5e1;
      margin-bottom: 4px;
    }
    .qusa-cp-row-label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 500;
    }
    .qusa-cp-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .qusa-cp-row-val {
      font-size: 11px;
      font-weight: 600;
      color: #94a3b8;
    }
    .qusa-cp-track {
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.09);
      overflow: hidden;
    }
    .qusa-cp-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 0.25s ease;
    }
    .qusa-cp-footer {
      margin-top: 10px;
      padding-top: 9px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .qusa-cp-total-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 700;
      color: #f8fafc;
    }
    .qusa-cp-sub-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      color: #94a3b8;
    }

    /* Preliminary Solution Card injected right above errors (Unified Liquid Glass) */
    .qusa-error-solution-card {
      margin: 6px 0 8px 0;
      padding: 11px 14px;
      border-radius: 14px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(160%);
      border: 1px solid var(--qusa-glass-border);
      border-left: 3.5px solid var(--qusa-accent);
      box-shadow: var(--qusa-glass-shadow);
      font-family: 'Google Sans', 'Product Sans', system-ui, -apple-system, sans-serif;
      color: #f1f5f9;
    }
    .qusa-esc-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 5px;
    }
    .qusa-esc-title {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12.5px;
      font-weight: 700;
      color: #7dd3fc;
    }
    .qusa-esc-tag {
      font-size: 10.5px;
      font-weight: 600;
      padding: 1px 7px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.15);
      color: #bae6fd;
      border: 1px solid rgba(56, 189, 248, 0.3);
    }
    .qusa-esc-body {
      font-size: 12px;
      line-height: 1.48;
      color: #e2e8f0;
    }
    .qusa-esc-steps {
      margin: 5px 0 0 0;
      padding-left: 17px;
      font-size: 11.5px;
      line-height: 1.45;
      color: #cbd5e1;
    }
    .qusa-esc-steps li {
      margin-bottom: 2px;
    }

    /* Red error state for quota badge when server delta couldn't be determined */
    .qusa-limit-spent.error {
      color: #f87171 !important;
      background: rgba(239, 68, 68, 0.12) !important;
      border: 1px solid rgba(248, 113, 113, 0.34) !important;
    }

    /* Translator selector inside Style modal */
    .qusa-tr-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      margin-top: 6px;
    }
    .qusa-tr-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      padding: 8px 10px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid var(--qusa-glass-border);
      color: #e2e8f0;
      cursor: pointer;
      text-align: left;
      transition: all 0.16s ease;
    }
    .qusa-tr-btn:hover {
      background: rgba(255, 255, 255, 0.09);
      border-color: rgba(255, 255, 255, 0.22);
    }
    .qusa-tr-btn.active {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
      box-shadow: 0 0 14px var(--qusa-accent-soft);
    }
    .qusa-tr-btn b {
      font-size: 12px;
      font-weight: 600;
      color: inherit;
    }
    .qusa-tr-btn small {
      font-size: 10.5px;
      color: rgba(203, 213, 225, 0.72);
    }
    #qusa-deepl-key-wrap {
      display: none;
      margin-top: 9px;
    }
    #qusa-deepl-key-wrap.visible {
      display: block;
    }

    /* Thought Translate Pill Button next to "Думал ..." */
    .qusa-think-tr-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      height: 22px;
      min-width: 22px;
      padding: 0 8px;
      margin-left: 7px;
      border-radius: 999px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(10px) saturate(150%);
      -webkit-backdrop-filter: blur(10px) saturate(150%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: var(--qusa-glass-highlight);
      color: rgba(226, 232, 240, 0.88);
      font-family: 'Google Sans', 'Product Sans', system-ui, -apple-system, sans-serif;
      font-size: 11px;
      font-weight: 500;
      line-height: 1;
      vertical-align: middle;
      cursor: pointer;
      user-select: none;
      overflow: hidden;
      flex-shrink: 0;
      transition:
        width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        padding 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        gap 0.28s cubic-bezier(0.22, 1, 0.36, 1),
        background 0.24s ease,
        border-color 0.24s ease,
        color 0.24s ease,
        box-shadow 0.24s ease,
        transform 0.2s ease;
    }
    .qusa-think-tr-btn.inline-abs {
      position: absolute !important;
      margin-left: 0 !important;
      z-index: 4 !important;
    }
    .qusa-think-tr-btn:hover {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
      box-shadow: 0 0 12px var(--qusa-accent-soft);
    }
    .qusa-think-tr-btn:active {
      transform: scale(0.95);
    }
    .qusa-think-tr-btn .qusa-tr-ico {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 12px;
      height: 12px;
      flex-shrink: 0;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
    }
    .qusa-think-tr-btn .qusa-tr-ico svg {
      width: 12px;
      height: 12px;
    }
    .qusa-think-tr-btn .qusa-tr-lbl {
      white-space: nowrap;
      max-width: 120px;
      opacity: 1;
      overflow: hidden;
      transition: max-width 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
    }
    /* Loading pill state */
    .qusa-think-tr-btn.loading {
      background: rgba(56, 189, 248, 0.16);
      border-color: rgba(56, 189, 248, 0.45);
      color: #bae6fd;
      box-shadow: 0 0 14px rgba(56, 189, 248, 0.22);
      cursor: progress;
    }
    .qusa-think-tr-btn .qusa-tr-spin {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      border: 1.8px solid rgba(186, 230, 253, 0.28);
      border-top-color: #38bdf8;
      animation: qusaTrSpin 0.72s linear infinite;
      box-sizing: border-box;
    }
    @keyframes qusaTrSpin {
      to { transform: rotate(360deg); }
    }
    /* Translated done state */
    .qusa-think-tr-btn.done {
      background: rgba(16, 185, 129, 0.14);
      border-color: rgba(52, 211, 153, 0.42);
      color: #6ee7b7;
    }
    /* Smooth morph from loading pill into a crisp red cross (✕) on failure */
    .qusa-think-tr-btn.error {
      padding: 0 5px;
      gap: 0;
      background: rgba(239, 68, 68, 0.18);
      border-color: rgba(248, 113, 113, 0.55);
      color: #f87171;
      box-shadow: 0 0 12px rgba(239, 68, 68, 0.28);
      animation: qusaTrMorphCross 0.34s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qusa-think-tr-btn.error .qusa-tr-lbl {
      max-width: 0;
      opacity: 0;
    }
    @keyframes qusaTrMorphCross {
      0% { transform: scale(1.08); }
      45% { transform: scale(0.86) rotate(-10deg); }
      100% { transform: scale(1) rotate(0deg); }
    }

    /* Animated Typing: single GPU-friendly 60fps overlay canvas + zero-DOM-mutation CSS Highlight hiding until glyph lands! */
    ::highlight(qusa-anim-hide) {
      color: transparent !important;
      text-shadow: none !important;
    }
    #qusa-typing-canvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: 100025;
      pointer-events: none !important;
      user-select: none !important;
      display: none;
    }
    /* Image Lightbox Mode: blur pixel pet, hide window controls (_ □ ×) & show morphing pencil draw toolbar */
    body[data-qusa-lightbox-open="1"] #qusa-composer-pet {
      filter: blur(8px) brightness(0.55) !important;
      opacity: 0.45 !important;
      pointer-events: none !important;
      z-index: 4 !important;
      transition: filter 0.25s ease, opacity 0.25s ease !important;
    }
    body[data-qusa-lightbox-open="1"] #qusa-win-controls {
      display: none !important;
      pointer-events: none !important;
    }
    /* Ensure top-right action buttons (copy / download / close) inside image lightbox are NEVER blocked by Electron drag region! */
    body[data-qusa-lightbox-open="1"] button,
    body[data-qusa-lightbox-open="1"] [role="button"],
    body[data-qusa-lightbox-open="1"] a {
      -webkit-app-region: no-drag !important;
    }
    body[data-qusa-lightbox-open="1"] [style*="drag"],
    body[data-qusa-lightbox-open="1"] [class*="drag"],
    body[data-qusa-lightbox-open="1"] [class*="Drag"],
    body[data-qusa-lightbox-open="1"] [class*="titlebar"],
    body[data-qusa-lightbox-open="1"] [class*="TitleBar"],
    body[data-qusa-lightbox-open="1"] header {
      -webkit-app-region: no-drag !important;
    }
    #qusa-img-draw-canvas {
      position: fixed;
      z-index: 100020;
      pointer-events: none;
      border-radius: 6px;
      touch-action: none;
    }
    #qusa-img-draw-canvas.drawing {
      pointer-events: auto;
      cursor: crosshair;
    }
    #qusa-img-draw-canvas.erasing {
      pointer-events: auto;
      cursor: cell;
    }
    #qusa-img-edit-dock {
      position: fixed;
      z-index: 100025;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 6px;
      height: 38px;
      padding: 4px;
      border-radius: 999px;
      background: var(--qusa-glass-bg);
      backdrop-filter: blur(var(--qusa-glass-blur)) saturate(170%);
      -webkit-backdrop-filter: blur(var(--qusa-glass-blur)) saturate(170%);
      border: 1px solid var(--qusa-glass-border);
      box-shadow: 0 12px 34px rgba(0, 0, 0, 0.52), var(--qusa-glass-highlight);
      color: #f1f5f9;
      user-select: none;
      overflow: hidden;
      transition: width 0.32s cubic-bezier(0.22, 1, 0.36, 1), padding 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease;
    }
    #qusa-img-edit-dock.expanded {
      padding: 4px 10px 4px 6px;
      border-color: rgba(56, 189, 248, 0.45);
      overflow: visible;
    }
    #qusa-img-edit-dock .qusa-ie-btn {
      width: 30px;
      height: 30px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: transparent;
      color: rgba(241, 245, 249, 0.88);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: all 0.16s ease;
    }
    #qusa-img-edit-dock .qusa-ie-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }
    #qusa-img-edit-dock .qusa-ie-btn.active {
      background: var(--qusa-accent-soft);
      border-color: var(--qusa-accent);
      color: #ffffff;
      box-shadow: 0 0 10px var(--qusa-accent-soft);
    }
    #qusa-img-edit-dock .qusa-ie-tools {
      display: flex;
      align-items: center;
      gap: 5px;
      max-width: 0;
      opacity: 0;
      overflow: hidden;
      pointer-events: none;
      transition: max-width 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
    }
    #qusa-img-edit-dock.expanded .qusa-ie-tools {
      max-width: 620px;
      opacity: 1;
      pointer-events: auto;
      overflow: visible;
    }
    #qusa-img-edit-dock .qusa-ie-sep {
      width: 1px;
      height: 18px;
      background: rgba(255, 255, 255, 0.14);
      margin: 0 2px;
      flex-shrink: 0;
    }
    #qusa-img-edit-dock .qusa-ie-swatch {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      border: 2px solid rgba(255, 255, 255, 0.25);
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: transform 0.14s ease, border-color 0.14s ease;
    }
    #qusa-img-edit-dock .qusa-ie-swatch:hover {
      transform: scale(1.16);
    }
    #qusa-img-edit-dock .qusa-ie-swatch.active {
      border-color: #ffffff;
      transform: scale(1.18);
      box-shadow: 0 0 8px rgba(255, 255, 255, 0.55);
    }
    #qusa-img-edit-dock .qusa-ie-color-wrap {
      position: relative;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      overflow: hidden;
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      background: conic-gradient(#ef4444, #f59e0b, #22c55e, #38bdf8, #a855f7, #ef4444);
      cursor: pointer;
      flex-shrink: 0;
    }
    #qusa-img-edit-dock .qusa-ie-color-wrap input {
      position: absolute;
      inset: -4px;
      width: 28px;
      height: 28px;
      opacity: 0;
      cursor: pointer;
    }
    #qusa-img-edit-dock .qusa-ie-size {
      width: 54px;
      accent-color: var(--qusa-accent, #38bdf8);
      cursor: pointer;
    }

    /* Smooth GPU-only animated reveal for newly streamed AI text blocks in chat (no filter:blur!) */
    .qusa-stream-reveal {
      animation: qusaStreamReveal 0.22s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes qusaStreamReveal {
      0% {
        opacity: 0.12;
        transform: translate3d(0, 4px, 0);
      }
      100% {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }
    }
  `;
}

function mountTransparentWindowControls() {
  // Keep Google Antigravity 2.38.0's native clean window controls (_ [] X) — never render duplicate controls!
  const existing = document.getElementById('qusa-win-controls');
  if (existing) existing.remove();
  return;
}

function __qusaLegacyMountWinControlsUnused() {
  if (document.getElementById('qusa-win-controls')) return;
  if (!window.electronNative || !window.electronNative.close) return;

  const box = document.createElement('div');
  box.id = 'qusa-win-controls';
  box.setAttribute('data-qusa-skip', '1');

  const btnMin = document.createElement('button');
  btnMin.type = 'button';
  btnMin.className = 'qusa-wc-btn';
  btnMin.title = 'Свернуть';
  btnMin.innerHTML = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 5h8" stroke="currentColor" stroke-width="1.1"/></svg>';
  btnMin.addEventListener('click', () => {
    try { window.electronNative.minimize(); } catch {}
  });

  const btnMax = document.createElement('button');
  btnMax.type = 'button';
  btnMax.className = 'qusa-wc-btn';
  btnMax.title = 'Развернуть';
  const maxIcon = '<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  const restoreIcon = '<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="3" width="5.5" height="5.5" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M3 3V1.5h5.5V7H7" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  btnMax.innerHTML = maxIcon;
  const syncMaxIcon = async () => {
    try {
      const isMax = await window.electronNative.isMaximized();
      btnMax.innerHTML = isMax ? restoreIcon : maxIcon;
      btnMax.title = isMax ? 'Восстановить' : 'Развернуть';
    } catch {}
  };
  btnMax.addEventListener('click', async () => {
    try {
      const isMax = await window.electronNative.isMaximized();
      if (isMax) await window.electronNative.unmaximize();
      else await window.electronNative.maximize();
      setTimeout(syncMaxIcon, 80);
    } catch {}
  });
  window.addEventListener('resize', () => { syncMaxIcon(); });
  syncMaxIcon();

  const btnClose = document.createElement('button');
  btnClose.type = 'button';
  btnClose.className = 'qusa-wc-btn close';
  btnClose.title = 'Закрыть';
  btnClose.innerHTML = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg>';
  btnClose.addEventListener('click', () => {
    try { window.electronNative.close(); } catch {}
  });

  box.appendChild(btnMin);
  box.appendChild(btnMax);
  box.appendChild(btnClose);
  document.body.appendChild(box);
}

let qusaFxTimer = null;
let qusaFxMode = '';
const QUSA_SNOW_CRATERS = []; // { u: 0..1, radius: px, depth: px, bornAt: ms, duration: 5000 }

function renderSnowdriftCanvas(cfgOverride) {
  const drift = document.getElementById('qusa-snowdrift');
  if (!drift) return;
  const cfg = cfgOverride || loadConfig();
  const sStyle = (cfg && cfg.snowdriftStyle) || 'google';
  const customImgUrl = (sStyle === 'custom' && cfg && cfg.snowdriftImgUrl) ? String(cfg.snowdriftImgUrl).trim() : '';

  let imgEl = drift.querySelector('img.qusa-snowdrift-img');
  let cvs = drift.querySelector('canvas');

  if (customImgUrl) {
    if (cvs) cvs.style.display = 'none';
    if (!imgEl) {
      imgEl = document.createElement('img');
      imgEl.className = 'qusa-snowdrift-img';
      imgEl.style.cssText = 'width:100%;height:34px;object-fit:cover;object-position:bottom center;display:block;pointer-events:none;border-radius:12px 12px 0 0;filter:drop-shadow(0 -2px 6px rgba(0,0,0,0.22));';
      drift.appendChild(imgEl);
    }
    if (imgEl.src !== customImgUrl) imgEl.src = customImgUrl;
    imgEl.style.display = 'block';
    return;
  }

  if (imgEl) imgEl.style.display = 'none';
  if (!cvs) {
    cvs = document.createElement('canvas');
    cvs.width = 600;
    cvs.height = 30;
    drift.appendChild(cvs);
  }
  cvs.style.display = 'block';
  const ctx = cvs.getContext('2d');
  if (!ctx) return;

  const W = cvs.width || 600;
  const H = cvs.height || 30;
  const now = performance.now();

  // Remove expired craters (> 5 seconds)
  for (let i = QUSA_SNOW_CRATERS.length - 1; i >= 0; i--) {
    if (now - QUSA_SNOW_CRATERS[i].bornAt >= QUSA_SNOW_CRATERS[i].duration) {
      QUSA_SNOW_CRATERS.splice(i, 1);
    }
  }

  ctx.clearRect(0, 0, W, H);

  // Smooth natural snowdrift baseline height along X (0..W)
  const baseTopY = (x) => {
    const t = x / W;
    const edgeFade = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);
    const wave =
      14.5 +
      Math.sin(t * Math.PI * 3.1 + 0.4) * 3.0 +
      Math.sin(t * Math.PI * 6.5 - 0.7) * 1.4 +
      Math.cos(t * Math.PI * 2.0) * 1.2;
    const h = Math.max(2, wave * Math.pow(edgeFade, 0.35));
    return H - h;
  };

  const surfaceY = (x) => {
    let y = baseTopY(x);
    for (const c of QUSA_SNOW_CRATERS) {
      const age = now - c.bornAt;
      if (age < 0 || age >= c.duration) continue;
      const punch = age < 180 ? (age / 180) : 1;
      const heal = age > 3500 ? Math.max(0, 1 - (age - 3500) / (c.duration - 3500)) : 1;
      const strength = punch * heal;
      if (strength <= 0.005) continue;
      const cx = c.u * W;
      const dx = x - cx;
      const r = c.radius;
      if (Math.abs(dx) < r * 1.85) {
        const q = dx / r;
        const pit = Math.exp(-q * q * 1.65) * c.depth * strength;
        const rim = Math.exp(-Math.pow((Math.abs(q) - 1.15) * 2.2, 2)) * (c.depth * 0.22) * strength;
        y = Math.min(H - 1.5, y + pit - rim);
      }
    }
    return y;
  };

  const step = 3;
  const pts = [];
  for (let x = 0; x <= W; x += step) {
    pts.push([x, surfaceY(x)]);
  }
  if (pts[pts.length - 1][0] !== W) pts.push([W, surfaceY(W)]);

  let topCol = 'rgba(255, 255, 255, 0.98)';
  let midCol = 'rgba(224, 242, 254, 0.91)';
  let botCol = 'rgba(186, 230, 253, 0.22)';
  let rimCol = 'rgba(255, 255, 255, 0.88)';
  let craterRgb = '56, 110, 165';

  if (sStyle === 'google') {
    const g = detectGoogleThemeColors();
    const ar = Math.min(255, Math.round(g.accRgb.r * 0.32 + 255 * 0.68));
    const ag = Math.min(255, Math.round(g.accRgb.g * 0.32 + 255 * 0.68));
    const ab = Math.min(255, Math.round(g.accRgb.b * 0.32 + 255 * 0.68));
    const br = Math.min(255, Math.round(g.accRgb.r * 0.60 + 220 * 0.40));
    const bg = Math.min(255, Math.round(g.accRgb.g * 0.60 + 230 * 0.40));
    const bb = Math.min(255, Math.round(g.accRgb.b * 0.60 + 245 * 0.40));
    topCol = `rgba(${ar}, ${ag}, ${ab}, 0.97)`;
    midCol = `rgba(${br}, ${bg}, ${bb}, 0.88)`;
    botCol = `rgba(${g.accRgb.r}, ${g.accRgb.g}, ${g.accRgb.b}, 0.18)`;
    rimCol = `rgba(255, 255, 255, 0.92)`;
    craterRgb = `${Math.max(20, Math.round(g.accRgb.r * 0.42))}, ${Math.max(30, Math.round(g.accRgb.g * 0.48))}, ${Math.max(50, Math.round(g.accRgb.b * 0.62))}`;
  } else if (sStyle === 'custom') {
    const cr = hexToRgbObj((cfg && cfg.snowdriftColor) || '#e0f2fe');
    const lr = Math.min(255, Math.round(cr.r * 0.6 + 255 * 0.4));
    const lg = Math.min(255, Math.round(cr.g * 0.6 + 255 * 0.4));
    const lb = Math.min(255, Math.round(cr.b * 0.6 + 255 * 0.4));
    topCol = `rgba(${lr}, ${lg}, ${lb}, 0.98)`;
    midCol = `rgba(${cr.r}, ${cr.g}, ${cr.b}, 0.92)`;
    botCol = `rgba(${cr.r}, ${cr.g}, ${cr.b}, 0.22)`;
    rimCol = `rgba(${Math.min(255, lr + 20)}, ${Math.min(255, lg + 20)}, ${Math.min(255, lb + 20)}, 0.92)`;
    craterRgb = `${Math.max(12, Math.round(cr.r * 0.42))}, ${Math.max(12, Math.round(cr.g * 0.42))}, ${Math.max(12, Math.round(cr.b * 0.48))}`;
  }

  const grad = ctx.createLinearGradient(0, 4, 0, H);
  grad.addColorStop(0, topCol);
  grad.addColorStop(0.65, midCol);
  grad.addColorStop(1, botCol);

  ctx.beginPath();
  ctx.moveTo(0, H);
  for (const [x, y] of pts) ctx.lineTo(x, y);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === 0) ctx.moveTo(x, y + 0.6);
    else ctx.lineTo(x, y + 0.6);
  }
  ctx.strokeStyle = rimCol;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  for (const c of QUSA_SNOW_CRATERS) {
    const age = now - c.bornAt;
    if (age < 0 || age >= c.duration) continue;
    const heal = age > 3500 ? Math.max(0, 1 - (age - 3500) / (c.duration - 3500)) : 1;
    const punch = age < 160 ? (age / 160) : 1;
    const alpha = 0.42 * punch * heal;
    const cx = c.u * W;
    const cy = surfaceY(cx);
    ctx.save();
    ctx.fillStyle = `rgba(${craterRgb}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(cx, Math.min(H - 2, cy + 1.5), c.radius * 0.62, Math.max(1.4, c.depth * 0.26), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function getEffectiveFxMode(theme, cfg) {
  if (!cfg || !cfg.fxEnabled) return 'none';
  const ov = cfg.fxOverride || 'auto';
  if (ov === 'none') return 'none';
  if (ov === 'rain' || ov === 'snow' || ov === 'bubbles' || ov === 'dream' || ov === 'weirdcore') return ov;
  return (theme && theme.fx) || 'none';
}

const QUSA_RAIN_WET_SPOTS = []; // { u: 0..1, radius: px, bornAt: ms, duration: 5000 }
const QUSA_RAIN_DROPS = []; // { x, y, r, vx, vy, state: 'slide'|'hang'|'fall', hangUntil, bornAt, trail: [{x,y,bornAt,r}] }
const QUSA_RAIN_SPLASHES = []; // { x, y, vx, vy, r, life }
let qusaFxResizeHandler = null;

function renderRainGlassCanvas(boxRect) {
  const wrap = document.getElementById('qusa-rain-glass');
  if (!wrap || !boxRect || boxRect.width < 120 || boxRect.height < 36) return;
  const cvs = wrap.querySelector('canvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  if (!ctx) return;

  const padTop = 20;
  const padBottom = 110;
  const W = Math.max(120, Math.round(boxRect.width));
  const cardH = Math.max(40, Math.round(boxRect.height));
  const totalH = cardH + padTop + padBottom;

  wrap.style.left = `${Math.round(boxRect.left)}px`;
  wrap.style.top = `${Math.round(boxRect.top - padTop)}px`;
  wrap.style.width = `${W}px`;
  wrap.style.height = `${totalH}px`;
  wrap.style.display = 'block';

  if (Math.abs(cvs.width - W) > 2 || Math.abs(cvs.height - totalH) > 2) {
    cvs.width = W;
    cvs.height = totalH;
  }

  const now = performance.now();
  ctx.clearRect(0, 0, W, totalH);

  // 1. Prune expired 5-second wet spots on the composer card top surface
  for (let i = QUSA_RAIN_WET_SPOTS.length - 1; i >= 0; i--) {
    if (now - QUSA_RAIN_WET_SPOTS[i].bornAt >= QUSA_RAIN_WET_SPOTS[i].duration) {
      QUSA_RAIN_WET_SPOTS.splice(i, 1);
    }
  }

  // Draw 5-second wet spots (glistening wet rim + damp sheen soaking into the top edge of the glass card)
  for (const ws of QUSA_RAIN_WET_SPOTS) {
    const age = now - ws.bornAt;
    if (age < 0 || age >= ws.duration) continue;
    const spread = Math.min(1, age / 280);
    const dry = age > 3400 ? Math.max(0, 1 - (age - 3400) / (ws.duration - 3400)) : 1;
    const alpha = spread * dry;
    const cx = ws.u * W;
    const rx = ws.radius * (0.65 + 0.55 * spread);
    const ry = Math.max(4, rx * 0.34);

    // Subtle darkened damp refraction puddle on top edge of composer pill
    const wetGrad = ctx.createRadialGradient(cx, padTop + 3, 1, cx, padTop + 5, rx);
    wetGrad.addColorStop(0, `rgba(186, 230, 253, ${(0.34 * alpha).toFixed(3)})`);
    wetGrad.addColorStop(0.52, `rgba(125, 211, 252, ${(0.18 * alpha).toFixed(3)})`);
    wetGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
    ctx.fillStyle = wetGrad;
    ctx.beginPath();
    ctx.ellipse(cx, padTop + 4, rx, ry + 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wet glossy rim highlight right along the top border of the pill
    const rimGrad = ctx.createLinearGradient(cx - rx * 0.85, padTop, cx + rx * 0.85, padTop);
    rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    rimGrad.addColorStop(0.5, `rgba(224, 242, 254, ${(0.72 * alpha).toFixed(3)})`);
    rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(Math.max(10, cx - rx * 0.85), padTop + 1);
    ctx.lineTo(Math.min(W - 10, cx + rx * 0.85), padTop + 1);
    ctx.stroke();
  }

  // 2. Update & draw micro-splashes bouncing off top edge
  for (let i = QUSA_RAIN_SPLASHES.length - 1; i >= 0; i--) {
    const sp = QUSA_RAIN_SPLASHES[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.34;
    sp.life -= 0.085;
    if (sp.life <= 0) {
      QUSA_RAIN_SPLASHES.splice(i, 1);
      continue;
    }
    ctx.fillStyle = `rgba(210, 240, 255, ${(sp.life * 0.72).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sp.x, padTop + sp.y, sp.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Update & draw translucent droplets sliding down the glass card, leaving wet trails, clinging briefly, then falling off!
  for (let i = QUSA_RAIN_DROPS.length - 1; i >= 0; i--) {
    const d = QUSA_RAIN_DROPS[i];

    // Prune faded trail segments (each trail dot dries in ~3.6s)
    for (let t = d.trail.length - 1; t >= 0; t--) {
      if (now - d.trail[t].bornAt > 3600) {
        d.trail.splice(t, 1);
      }
    }

    if (d.state === 'slide') {
      // Stick-slip water bead movement down glass
      const slip = Math.sin(now * 0.008 + d.seed) > -0.35 ? 1.0 : 0.28;
      d.vy = Math.min(2.6, d.vy + 0.025 * slip);
      d.y += d.vy * slip;
      d.x += Math.sin(d.y * 0.09 + d.seed) * 0.24;
      d.x = Math.max(12, Math.min(W - 12, d.x));

      // Record semi-transparent wet trail point behind the sliding droplet
      const lastPt = d.trail[d.trail.length - 1];
      if (!lastPt || Math.hypot(d.x - lastPt.x, d.y - lastPt.y) >= 3.2) {
        d.trail.push({ x: d.x, y: d.y, bornAt: now, r: Math.max(0.9, d.r * 0.42) });
        if (d.trail.length > 48) d.trail.shift();
      }

      if (d.y >= cardH - 3) {
        d.y = cardH - 2;
        d.state = 'hang';
        d.hangUntil = now + 220 + Math.random() * 260;
        d.vy = 0.6;
      }
    } else if (d.state === 'hang') {
      // Swell slightly at the bottom glass lip before detaching
      d.r = Math.min(4.8, d.r + 0.015);
      if (now >= d.hangUntil) {
        d.state = 'fall';
        d.vy = 2.4 + Math.random() * 1.4;
      }
    } else if (d.state === 'fall') {
      d.vy += 0.62;
      d.y += d.vy;
    }

    // Draw semi-transparent wet streak/trail left on the glass card
    if (d.trail.length >= 2) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let t = 1; t < d.trail.length; t++) {
        const p0 = d.trail[t - 1];
        const p1 = d.trail[t];
        const fade = Math.max(0, 1 - (now - p1.bornAt) / 3600);
        if (fade <= 0.01) continue;
        // Soft glossy inner streak
        ctx.strokeStyle = `rgba(195, 234, 255, ${(0.24 * fade).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.0, p1.r * 1.35 * fade);
        ctx.beginPath();
        ctx.moveTo(p0.x, padTop + p0.y);
        ctx.lineTo(p1.x, padTop + p1.y);
        ctx.stroke();

        // Thin bright specular edge inside the wet trail
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.34 * fade).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.5, p1.r * 0.45 * fade);
        ctx.beginPath();
        ctx.moveTo(p0.x - 0.5, padTop + p0.y);
        ctx.lineTo(p1.x - 0.5, padTop + p1.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Draw the translucent 3D-like water droplet itself while visible inside canvas
    if (padTop + d.y <= totalH + 12) {
      const cy = padTop + d.y;
      const stretchY = d.state === 'fall' ? 1.65 : (d.state === 'hang' ? 1.32 : 1.18);
      const rx = d.r;
      const ry = d.r * stretchY;

      ctx.save();
      ctx.translate(d.x, cy);

      // Soft lower refraction shadow so droplet pops on translucent glass
      ctx.fillStyle = 'rgba(2, 10, 24, 0.24)';
      ctx.beginPath();
      ctx.ellipse(0.4, 1.0, rx * 1.02, ry * 1.02, 0, 0, Math.PI * 2);
      ctx.fill();

      // Translucent glassy water body
      const dropGrad = ctx.createRadialGradient(-rx * 0.28, -ry * 0.28, 0.2, 0, 0, Math.max(rx, ry));
      dropGrad.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
      dropGrad.addColorStop(0.45, 'rgba(186, 230, 253, 0.26)');
      dropGrad.addColorStop(0.85, 'rgba(125, 211, 252, 0.16)');
      dropGrad.addColorStop(1, 'rgba(255, 255, 255, 0.34)');
      ctx.fillStyle = dropGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crisp translucent rim
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.44)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // Upper-left bright specular reflection + lower bright caustic
      ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
      ctx.beginPath();
      ctx.arc(-rx * 0.32, -ry * 0.32, Math.max(0.7, rx * 0.28), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(186, 230, 253, 0.48)';
      ctx.beginPath();
      ctx.ellipse(0, ry * 0.42, rx * 0.48, Math.max(0.5, ry * 0.18), 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // Remove droplet once it has fallen off-canvas AND its wet trail has fully dried
    if (d.state === 'fall' && padTop + d.y > totalH + 16 && d.trail.length === 0) {
      QUSA_RAIN_DROPS.splice(i, 1);
    }
  }
}

function startCanvasFx(theme, cfg) {
  const canvas = document.getElementById('qusa-fx-canvas');
  if (!canvas) return;
  const mode = getEffectiveFxMode(theme, cfg);
  if (qusaFxMode === mode && qusaFxTimer) return;
  qusaFxMode = mode;
  if (qusaFxTimer) {
    clearInterval(qusaFxTimer);
    qusaFxTimer = null;
  }
  if (qusaFxResizeHandler) {
    window.removeEventListener('resize', qusaFxResizeHandler);
    qusaFxResizeHandler = null;
  }
  if (mode !== 'rain') {
    QUSA_RAIN_WET_SPOTS.length = 0;
    QUSA_RAIN_DROPS.length = 0;
    QUSA_RAIN_SPLASHES.length = 0;
    const rg = document.getElementById('qusa-rain-glass');
    if (rg) rg.style.display = 'none';
  }
  const ctx = canvas.getContext('2d');
  if (!ctx || mode === 'none') {
    ctx && ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  qusaFxResizeHandler = resize;
  window.addEventListener('resize', resize);

  const count = mode === 'matrix'
    ? 20
    : mode === 'rain'
      ? 42
      : mode === 'snow'
        ? 38
        : mode === 'bubbles'
          ? 28
          : mode === 'dream'
            ? 30
            : mode === 'weirdcore'
              ? 34
              : 24;
  const items = Array.from({ length: count }, (_, i) => {
    const isFastSnow = mode === 'snow' && i >= 22; // 16 fast impact snowflakes
    const isBigBubble = mode === 'bubbles' && i >= 19; // mix of small (4..11px) & large (16..34px) Frutiger Aero bubbles!
    const isDreamOrb = mode === 'dream' && i >= 18;
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: mode === 'rain'
        ? -1.35
        : mode === 'bubbles'
          ? (Math.random() - 0.5) * 0.45
          : (isFastSnow ? (Math.random() - 0.5) * 1.1 : (Math.random() - 0.5) * 0.6),
      vy: mode === 'rain'
        ? 14 + Math.random() * 8
        : mode === 'bubbles'
          ? -(isBigBubble ? (0.48 + Math.random() * 0.55) : (0.85 + Math.random() * 0.95))
          : mode === 'dream'
            ? -(isDreamOrb ? (0.18 + Math.random() * 0.25) : (0.35 + Math.random() * 0.45))
            : mode === 'weirdcore'
              ? (Math.random() - 0.5) * 0.7
              : mode === 'embers'
                ? -(1.4 + Math.random() * 2.0)
                : isFastSnow
                  ? 5.8 + Math.random() * 4.4
                  : 1.2 + Math.random() * 2.0,
      len: 10 + Math.random() * 16,
      r: mode === 'bubbles'
        ? (isBigBubble ? (16 + Math.random() * 19) : (4 + Math.random() * 7.5))
        : mode === 'dream'
          ? (isDreamOrb ? (14 + Math.random() * 24) : (1.5 + Math.random() * 2.4))
          : mode === 'weirdcore'
            ? (i >= 28 ? (10 + Math.random() * 14) : (1 + Math.random() * 2.0))
            : (isFastSnow ? (1.8 + Math.random() * 1.7) : (1 + Math.random() * 2.2)),
      alpha: isFastSnow ? (0.62 + Math.random() * 0.35) : (0.25 + Math.random() * 0.55),
      col: i * (canvas.width / count),
      phase: Math.random() * Math.PI * 2,
      hue: mode === 'dream' ? (185 + Math.random() * 135) : (180 + Math.random() * 45),
      fast: isFastSnow,
      big: isBigBubble || isDreamOrb || (mode === 'weirdcore' && i >= 28),
    };
  });
  let wcGlitchUntil = 0;
  let wcGlitchY = 0;
  let wcGlitchH = 12;
  const splashes = []; // mini snow puff particles on crater impact

  const tick = () => {
    if (document.hidden) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (mode === 'rain') {
      const compEl = document.querySelector('[data-qusa-composer-box="1"]');
      const compRect = (compEl && compEl.isConnected) ? compEl.getBoundingClientRect() : null;
      const validComp = compRect && compRect.width >= 120 && compRect.height >= 36;

      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 1.15;
      for (const p of items) {
        ctx.globalAlpha = p.alpha * 0.55;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 1.5, p.y + p.len);
        ctx.stroke();

        const prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;

        // Raindrop hits the top edge of the composer pill!
        if (
          validComp &&
          p.x >= compRect.left + 10 &&
          p.x <= compRect.right - 10 &&
          prevY <= compRect.top + 8 &&
          p.y + p.len >= compRect.top
        ) {
          const hitLocalX = p.x - compRect.left;
          const u = Math.max(0.03, Math.min(0.97, hitLocalX / compRect.width));
          // 1) 5-second glistening wet spot at the impact point
          if (QUSA_RAIN_WET_SPOTS.length < 34) {
            QUSA_RAIN_WET_SPOTS.push({
              u,
              radius: 11 + Math.random() * 12,
              bornAt: performance.now(),
              duration: 5000,
            });
          }
          // 2) Micro-splash droplets off top rim
          for (let s = 0; s < 3; s++) {
            if (QUSA_RAIN_SPLASHES.length < 40) {
              QUSA_RAIN_SPLASHES.push({
                x: hitLocalX,
                y: 1,
                vx: (Math.random() - 0.5) * 3.4,
                vy: -(1.6 + Math.random() * 2.4),
                r: 0.9 + Math.random() * 0.9,
                life: 1.0,
              });
            }
          }
          // 3) Spawn translucent rolling water droplet that slides down the glass card leaving a wet trail, then falls!
          if (QUSA_RAIN_DROPS.length < 18 && Math.random() < 0.42) {
            const dr = 2.1 + Math.random() * 1.8;
            QUSA_RAIN_DROPS.push({
              x: hitLocalX,
              y: 2 + Math.random() * 6,
              r: dr,
              vx: 0,
              vy: 0.35 + Math.random() * 0.45,
              state: 'slide',
              hangUntil: 0,
              bornAt: performance.now(),
              seed: Math.random() * 100,
              trail: [{ x: hitLocalX, y: 2, bornAt: performance.now(), r: dr * 0.42 }],
            });
          }
          p.y = -20 - Math.random() * 50;
          p.x = Math.random() * canvas.width;
          continue;
        }

        if (p.y > canvas.height) { p.y = -20; p.x = Math.random() * canvas.width; }
        if (p.x < 0) p.x = canvas.width;
      }
      ctx.globalAlpha = 1;
      const modalBlockingRain = Boolean(
        document.querySelector('[role="dialog"], #qusa-theme-modal.open, #qusa-custom-model-modal.open, #qusa-pets-modal.open') ||
        (document.body && document.body.getAttribute('data-qusa-lightbox-open') === '1')
      );
      if (validComp && !modalBlockingRain) {
        let rg = document.getElementById('qusa-rain-glass');
        if (!rg) {
          rg = document.createElement('div');
          rg.id = 'qusa-rain-glass';
          rg.setAttribute('data-qusa-skip', '1');
          rg.innerHTML = '<canvas></canvas>';
          document.body.appendChild(rg);
        }
        renderRainGlassCanvas(compRect);
      } else {
        const rg = document.getElementById('qusa-rain-glass');
        if (rg) rg.style.display = 'none';
      }
    } else if (mode === 'matrix') {
      ctx.fillStyle = theme.accent;
      ctx.font = '13px monospace';
      for (const p of items) {
        ctx.globalAlpha = p.alpha * 0.5;
        const ch = Math.random() > 0.5 ? '1' : '0';
        ctx.fillText(ch, p.col, p.y);
        p.y += p.vy * 3;
        if (p.y > canvas.height) p.y = -10;
      }
    } else if (mode === 'snow') {
      const driftEl = document.getElementById('qusa-snowdrift');
      const driftRect = (driftEl && driftEl.isConnected && parseFloat(driftEl.style.opacity || '0') > 0.1)
        ? driftEl.getBoundingClientRect()
        : null;

      for (const p of items) {
        ctx.fillStyle = p.fast ? '#ffffff' : '#e0f2fe';
        ctx.globalAlpha = p.fast ? p.alpha : p.alpha * 0.72;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2);
        ctx.fill();

        if (p.fast) {
          // Subtle motion streak for fast falling flakes
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.35)';
          ctx.lineWidth = Math.max(1, p.r * 0.65);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 1.5, p.y - p.vy * 1.6);
          ctx.stroke();
        }

        const prevY = p.y;
        p.x += p.vx + Math.sin(p.y * 0.015) * (p.fast ? 0.2 : 0.35);
        p.y += p.fast ? p.vy : p.vy * 0.85;

        // Check landing on the snowdrift!
        if (
          p.fast &&
          driftRect &&
          driftRect.width > 80 &&
          p.x >= driftRect.left + 10 &&
          p.x <= driftRect.right - 10 &&
          prevY <= driftRect.top + 18 &&
          p.y >= driftRect.top + 8
        ) {
          const u = Math.max(0.03, Math.min(0.97, (p.x - driftRect.left) / driftRect.width));
          if (QUSA_SNOW_CRATERS.length < 28) {
            QUSA_SNOW_CRATERS.push({
              u,
              radius: 7 + Math.random() * 6,
              depth: 7.5 + Math.random() * 5.5,
              bornAt: performance.now(),
              duration: 5000,
            });
          }
          // Spawn 3 tiny snow splash puffs
          for (let s = 0; s < 3; s++) {
            splashes.push({
              x: p.x,
              y: driftRect.top + 10,
              vx: (Math.random() - 0.5) * 3.4,
              vy: -(1.4 + Math.random() * 2.2),
              r: 1.0 + Math.random() * 1.1,
              life: 1.0,
            });
          }
          p.y = -12 - Math.random() * 60;
          p.x = driftRect.left + Math.random() * driftRect.width;
          continue;
        }

        if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.x < -10) p.x = canvas.width + 10;
      }

      // Update & draw snow impact puffs
      for (let i = splashes.length - 1; i >= 0; i--) {
        const sp = splashes[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.25;
        sp.life -= 0.09;
        if (sp.life <= 0) {
          splashes.splice(i, 1);
          continue;
        }
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = sp.life * 0.85;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (driftRect) {
        renderSnowdriftCanvas();
      }
    } else if (mode === 'bubbles') {
      // Frutiger Aero & Poolrooms: glossy translucent small & large floating iridescent bubbles!
      const tNow = performance.now() * 0.0014;
      for (const p of items) {
        const sway = Math.sin(tNow + p.phase) * (p.big ? 0.55 : 0.35);
        p.x += p.vx + sway;
        p.y += p.vy;
        if (p.y < -p.r - 12) {
          p.y = canvas.height + p.r + 12 + Math.random() * 40;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -p.r - 10) p.x = canvas.width + p.r;
        if (p.x > canvas.width + p.r + 10) p.x = -p.r;

        const r = p.r;
        const a = p.big ? 0.68 : 0.58;
        ctx.save();
        ctx.translate(p.x, p.y);

        // Glassy spherical fill with glossy edge brightening
        const bg = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
        bg.addColorStop(0, `rgba(255, 255, 255, ${(0.04 * a).toFixed(3)})`);
        bg.addColorStop(0.68, `rgba(186, 230, 253, ${(0.11 * a).toFixed(3)})`);
        bg.addColorStop(0.90, `rgba(125, 211, 252, ${(0.28 * a).toFixed(3)})`);
        bg.addColorStop(1, `rgba(255, 255, 255, ${(0.52 * a).toFixed(3)})`);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp translucent outer rim
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.54 * a).toFixed(3)})`;
        ctx.lineWidth = p.big ? 1.25 : 0.9;
        ctx.stroke();

        // Subtle Frutiger Aero iridescent cyan/mint arc on lower-right rim
        ctx.strokeStyle = `rgba(103, 232, 249, ${(0.45 * a).toFixed(3)})`;
        ctx.lineWidth = p.big ? 1.6 : 1.0;
        ctx.beginPath();
        ctx.arc(0, 0, r - 1.2, 0.2, 1.35);
        ctx.stroke();

        // Glossy upper-left specular reflection dot/oval
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.82 * a).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(-r * 0.34, -r * 0.34, Math.max(1.2, r * 0.22), Math.max(0.9, r * 0.13), -0.65, 0, Math.PI * 2);
        ctx.fill();

        // Tiny secondary sparkle dot
        if (p.big) {
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 * a).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(-r * 0.16, -r * 0.56, Math.max(1, r * 0.08), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    } else if (mode === 'dream') {
      // Dreamcore: soft floating pastel bokeh orbs + gently pulsing dreamy light dust
      const tNow = performance.now() * 0.0012;
      for (const p of items) {
        p.x += p.vx + Math.sin(tNow + p.phase) * 0.28;
        p.y += p.vy;
        if (p.y < -p.r - 16) { p.y = canvas.height + p.r + 16; p.x = Math.random() * canvas.width; }
        if (p.x < -p.r - 16) p.x = canvas.width + p.r;
        if (p.x > canvas.width + p.r + 16) p.x = -p.r;

        const pulse = 0.65 + 0.35 * Math.sin(tNow * 1.8 + p.phase);
        if (p.big) {
          const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
          g.addColorStop(0, `hsla(${Math.round(p.hue)}, 88%, 88%, ${(0.22 * pulse).toFixed(3)})`);
          g.addColorStop(0.55, `hsla(${Math.round(p.hue)}, 80%, 78%, ${(0.09 * pulse).toFixed(3)})`);
          g.addColorStop(1, `hsla(${Math.round(p.hue)}, 80%, 75%, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 252, 240, ${(p.alpha * 0.78 * pulse).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    } else if (mode === 'weirdcore') {
      // Weirdcore: eerie drifting static specks + slow liminal glow orbs + occasional subtle VHS scan-glitch bar
      const nowMs = performance.now();
      const tNow = nowMs * 0.0016;
      // Subtle horizontal CRT scanline wash
      ctx.fillStyle = 'rgba(255, 255, 255, 0.018)';
      for (let sy = (Math.floor(nowMs * 0.04) % 6); sy < canvas.height; sy += 6) {
        ctx.fillRect(0, sy, canvas.width, 1);
      }
      // Occasional brief VHS tracking glitch band
      if (nowMs > wcGlitchUntil && Math.random() < 0.018) {
        wcGlitchUntil = nowMs + 110 + Math.random() * 140;
        wcGlitchY = Math.random() * canvas.height;
        wcGlitchH = 4 + Math.random() * 18;
      }
      if (nowMs < wcGlitchUntil) {
        ctx.fillStyle = 'rgba(74, 222, 128, 0.07)';
        ctx.fillRect(0, wcGlitchY, canvas.width, wcGlitchH);
        ctx.fillStyle = 'rgba(244, 63, 94, 0.06)';
        ctx.fillRect(0, wcGlitchY + 2, canvas.width, Math.max(2, wcGlitchH * 0.45));
      }
      for (const p of items) {
        p.x += p.vx + Math.cos(tNow + p.phase) * 0.25;
        p.y += p.vy + Math.sin(tNow * 0.9 + p.phase) * 0.25;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        const flick = 0.5 + 0.5 * Math.sin(tNow * 2.4 + p.phase);
        if (p.big) {
          // Eerie dim green/pale watching glow orb
          const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r);
          g.addColorStop(0, `rgba(226, 252, 238, ${(0.24 * flick).toFixed(3)})`);
          g.addColorStop(0.45, `rgba(74, 222, 128, ${(0.10 * flick).toFixed(3)})`);
          g.addColorStop(1, 'rgba(74, 222, 128, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${(p.alpha * 0.42 * flick).toFixed(3)})`;
          ctx.fillRect(p.x, p.y, p.r + 0.6, p.r + 0.6);
        }
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = theme.accent;
      for (const p of items) {
        ctx.globalAlpha = p.alpha * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.y > canvas.height + 10) { p.y = -10; p.x = Math.random() * canvas.width; }
      }
    }
  };
  qusaFxTimer = setInterval(tick, 45);
}

function updateBackgroundLayer(cfg) {
  let layer = document.getElementById('qusa-bg-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'qusa-bg-layer';
    layer.innerHTML = '<div id="qusa-bg-media-host"></div><canvas id="qusa-fx-canvas"></canvas><div id="qusa-bg-dim"></div>';
    document.body.appendChild(layer);
  }
  window.__qusaSetBrowserOpen = (open) => {
    const l = document.getElementById('qusa-bg-layer');
    if (l) l.style.display = open ? 'none' : 'block';
  };
  startCanvasFx(getTheme(cfg), cfg);

  const theme = getTheme(cfg);
  const activeUrl = (cfg.customUrl || '').trim() || theme.bgUrl;
  const host = document.getElementById('qusa-bg-media-host');
  if (!host) return;

  const isVideo = /\.(mp4|webm)(\?|$)/i.test(activeUrl);
  const currentSrc = host.getAttribute('data-src') || '';
  if (currentSrc !== activeUrl) {
    host.setAttribute('data-src', activeUrl);
    if (!activeUrl) {
      host.innerHTML = '';
    } else if (isVideo) {
      host.innerHTML = `<video id="qusa-bg-media" src="${activeUrl}" autoplay loop muted playsinline></video>`;
    } else {
      host.innerHTML = `<img id="qusa-bg-media" src="${activeUrl}" alt="" />`;
      const img = document.getElementById('qusa-bg-media');
      if (img) {
        img.onerror = () => {
          img.style.display = 'none';
        };
      }
    }
  }
}

const SVG_PALETTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>';
const SVG_PENCIL = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>';
const SVG_TRASH = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';

function openStyleModal(tabName) {
  const modal = document.getElementById('qusa-theme-modal');
  if (!modal) return;
  modal.classList.add('open');
  if (tabName && window.__qusaSwitchTab) {
    window.__qusaSwitchTab(tabName);
  }
}

function getActivePet(cfg) {
  const id = (cfg && cfg.petId) || 'pixel-ghost';
  return QUSA_PETS.find((p) => p.id === id) || QUSA_PETS[0];
}

function openPetsModal(cfg) {
  let modal = document.getElementById('qusa-pets-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'qusa-pets-modal';
    modal.setAttribute('data-qusa-skip', '1');
    modal.innerHTML = `
      <div class="qusa-modal-card compact">
        <div class="qusa-modal-header">
          <div class="qusa-modal-title" style="font-family:'Google Sans','Product Sans',system-ui,sans-serif;">🐾 Питомцы</div>
          <button class="qusa-close-btn" id="qusa-pets-close">Закрыть</button>
        </div>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">
          Живая покадровая пиксельная анимация: кликни чтобы погладить, перетаскивай мышкой, при долгом отдыхе питомец засыпает, а при работе агента садится за пиксельный ноутбук.
        </div>
        <div class="qusa-panel-group" style="margin-bottom:10px;">
          <div class="qusa-field" style="margin-bottom:8px;">
            <label><span>Размер питомца</span><span class="qusa-val-pill" id="qusa-pet-scale-val"></span></label>
            <input type="range" id="qusa-pet-scale-range" min="0.6" max="2.2" step="0.1" />
          </div>
          <div class="qusa-row" style="padding:2px 0;">
            <span>Двигаться (гулять вразброс по экрану)</span>
            <input type="checkbox" id="qusa-pet-roam-toggle" />
          </div>
        </div>
        <div class="qusa-pets-grid" id="qusa-pets-grid"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.getElementById('qusa-pets-close').addEventListener('click', () => {
      modal.classList.remove('open');
    });
    const scaleRange = document.getElementById('qusa-pet-scale-range');
    const scaleVal = document.getElementById('qusa-pet-scale-val');
    const roamToggle = document.getElementById('qusa-pet-roam-toggle');
    if (scaleRange) {
      scaleRange.addEventListener('input', () => {
        cfg.petScale = parseFloat(scaleRange.value) || 1.0;
        if (scaleVal) scaleVal.textContent = `${Math.round(cfg.petScale * 100)}%`;
        saveConfig(cfg);
        const petEl = document.getElementById('qusa-composer-pet');
        if (petEl) petEl.style.setProperty('--qusa-pet-scale', String(cfg.petScale));
      });
    }
    if (roamToggle) {
      roamToggle.addEventListener('change', () => {
        cfg.petRoam = roamToggle.checked;
        saveConfig(cfg);
      });
    }
  }

  const scaleRange = document.getElementById('qusa-pet-scale-range');
  const scaleVal = document.getElementById('qusa-pet-scale-val');
  const roamToggle = document.getElementById('qusa-pet-roam-toggle');
  const curScale = typeof cfg.petScale === 'number' ? cfg.petScale : 1.0;
  if (scaleRange) scaleRange.value = String(curScale);
  if (scaleVal) scaleVal.textContent = `${Math.round(curScale * 100)}%`;
  if (roamToggle) roamToggle.checked = cfg.petRoam !== false;

  const renderPets = () => {
    const grid = document.getElementById('qusa-pets-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const activeId = (cfg && cfg.petId) || 'pixel-ghost';
    for (const pet of QUSA_PETS) {
      const card = document.createElement('div');
      card.className = 'qusa-pet-card' + (activeId === pet.id ? ' active' : '');
      const previewHtml = pet.id === 'none'
        ? pet.svg
        : `<canvas class="qusa-pet-preview-canvas" data-pet-preview-id="${pet.id}" width="${QUSA_PET_GRID_W}" height="${QUSA_PET_GRID_H}"></canvas>`;
      card.innerHTML = `
        <div class="qusa-pet-preview">${previewHtml}</div>
        <div class="qusa-pet-card-name">${pet.name}</div>
        <div class="qusa-pet-card-desc">${pet.desc}</div>
      `;
      card.addEventListener('click', () => {
        cfg.petId = pet.id;
        saveConfig(cfg);
        renderPets();
        updatePetButtonIcon(cfg);
        updateComposerWidgets(cfg);
      });
      grid.appendChild(card);
    }
  };
  renderPets();
  modal.classList.add('open');

  // Lightweight live animated pixel previews while modal is open (0% CPU when closed!)
  if (!window.__qusaPetsModalAnimRunning) {
    window.__qusaPetsModalAnimRunning = true;
    const tickPreviews = (now) => {
      const m = document.getElementById('qusa-pets-modal');
      if (!m || !m.classList.contains('open')) {
        window.__qusaPetsModalAnimRunning = false;
        return;
      }
      const mode = QUSA_PET_STATE.isWorking ? 'work' : 'idle';
      const stepMs = mode === 'work' ? 210 : 360;
      const frameIdx = Math.floor(now / stepMs);
      m.querySelectorAll('canvas[data-pet-preview-id]').forEach((cvs) => {
        const pid = cvs.getAttribute('data-pet-preview-id');
        if (pid) drawQusaPetFrame(cvs, pid, mode, frameIdx, false);
      });
      requestAnimationFrame(tickPreviews);
    };
    requestAnimationFrame(tickPreviews);
  }
}

function updatePetButtonIcon(cfg) {
  const iconEl = document.querySelector('#qusa-sidebar-pets-btn .qusa-pet-btn-icon');
  if (!iconEl) return;
  const pet = getActivePet(cfg);
  iconEl.innerHTML = pet.id === 'none' ? QUSA_PETS[0].svg : pet.svg;
}

let __qusaAccountsCache = { ok: false, activeId: null, accounts: [], loggedIn: false };
let __qusaAccountsLoadedOnce = false;

async function refreshAccountsCache() {
  if (!window.qusaBridge || typeof window.qusaBridge.listAccounts !== 'function') return __qusaAccountsCache;
  try {
    const res = await window.qusaBridge.listAccounts();
    if (res && res.ok) {
      __qusaAccountsCache = res;
      __qusaAccountsLoadedOnce = true;
      updateAccountsButtonUI();
    }
  } catch {}
  return __qusaAccountsCache;
}

function isHideAccountNamesEnabled() {
  try {
    const c = loadConfig();
    return Boolean(c && c.hideAccountNames);
  } catch {
    return false;
  }
}

function updateAccountsButtonUI() {
  const btn = document.getElementById('qusa-sidebar-accounts-btn');
  const list = Array.isArray(__qusaAccountsCache.accounts) ? __qusaAccountsCache.accounts : [];
  const activeIdx = list.findIndex((a) => a.id === __qusaAccountsCache.activeId);
  const active = activeIdx >= 0 ? list[activeIdx] : null;
  const hideAcc = isHideAccountNamesEnabled();
  const label = active
    ? (hideAcc ? `Аккаунт ${activeIdx + 1}` : (active.label || active.email || 'Аккаунт'))
    : (hideAcc ? 'Аккаунт' : 'Аккаунты');
  const letter = hideAcc
    ? (activeIdx >= 0 ? String(activeIdx + 1) : 'A')
    : (label.replace(/[^A-Za-zА-Яа-я0-9]/g, '')[0] || 'A').toUpperCase();
  if (btn) {
    const av = btn.querySelector('.qusa-acc-avatar');
    const nm = btn.querySelector('.qusa-acc-name');
    if (av) av.textContent = letter;
    if (nm) nm.textContent = label;
    btn.title = active
      ? (hideAcc ? `Текущий: Аккаунт ${activeIdx + 1}\nНажми для переключения` : `Текущий аккаунт: ${active.email}\nНажми для переключения`)
      : 'Переключатель аккаунтов';
  }
}

function closeAccountsPopover() {
  const pop = document.getElementById('qusa-accounts-popover');
  if (pop) pop.classList.remove('open');
}

async function openAccountsPopover(anchorEl) {
  let pop = document.getElementById('qusa-accounts-popover');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'qusa-accounts-popover';
    pop.setAttribute('data-qusa-skip', '1');
    document.body.appendChild(pop);
    document.addEventListener('click', (e) => {
      if (!pop.classList.contains('open')) return;
      if (e.target && e.target.closest && e.target.closest('#qusa-accounts-popover, #qusa-sidebar-accounts-btn, #qusa-login-accounts-pill')) return;
      pop.classList.remove('open');
    });
  }

  if (pop.classList.contains('open')) {
    pop.classList.remove('open');
    return;
  }

  await refreshAccountsCache();
  const data = __qusaAccountsCache;
  const list = Array.isArray(data.accounts) ? data.accounts : [];

  pop.innerHTML = `
    <div class="qusa-acc-pop-head">
      <span>Аккаунты Antigravity</span>
      <span style="font-size:10.5px;opacity:0.65;font-weight:500;">${list.length} сохр.</span>
    </div>
    <div class="qusa-acc-list" id="qusa-acc-list"></div>
    <button type="button" class="qusa-acc-add-btn" id="qusa-acc-add-btn">
      <span>+ Добавить аккаунт</span>
    </button>
    <div style="font-size:10.5px;color:rgba(203,213,225,0.58);margin-top:6px;line-height:1.35;text-align:center;">
      Чаты сохраняются общими. При смене аккаунта Antigravity быстро перезапустится.
    </div>
  `;

  const listEl = pop.querySelector('#qusa-acc-list');
  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.style.cssText = 'font-size:11.5px;color:rgba(203,213,225,0.68);padding:8px 6px;text-align:center;';
    empty.textContent = 'Нет сохранённых аккаунтов. Войди в аккаунт Google — он сохранится автоматически.';
    listEl.appendChild(empty);
  } else {
    const hideAcc = isHideAccountNamesEnabled();
    for (let accIdx = 0; accIdx < list.length; accIdx++) {
      const acc = list[accIdx];
      const isAct = data.activeId === acc.id && data.loggedIn;
      const item = document.createElement('div');
      item.className = 'qusa-acc-item' + (isAct ? ' active' : '');
      const displayName = hideAcc ? `Аккаунт ${accIdx + 1}` : (acc.label || acc.email);
      const displaySub = isAct
        ? '● Активен сейчас'
        : (hideAcc ? 'Нажми для переключения' : (acc.label ? acc.email : 'Нажми для переключения'));
      item.innerHTML = `
        <div class="qusa-acc-item-meta">
          <div class="qusa-acc-item-email">${displayName}</div>
          <div class="qusa-acc-item-sub">${displaySub}</div>
        </div>
        ${!isAct ? '<button type="button" class="qusa-acc-del" title="Удалить из списка">×</button>' : '<span style="color:var(--qusa-accent,#38bdf8);font-size:12px;font-weight:700;">✓</span>'}
      `;
      item.addEventListener('click', async (ev) => {
        if (ev.target && ev.target.closest && ev.target.closest('.qusa-acc-del')) return;
        if (isAct) {
          pop.classList.remove('open');
          return;
        }
        item.style.opacity = '0.6';
        const sub = item.querySelector('.qusa-acc-item-sub');
        if (sub) sub.textContent = 'Переключаю аккаунт…';
        try {
          const res = await window.qusaBridge.switchAccount(acc.id);
          if (!res || !res.ok) {
            if (sub) sub.textContent = (res && res.error) ? res.error : 'Ошибка переключения';
            item.style.opacity = '1';
          }
        } catch {
          item.style.opacity = '1';
        }
      });
      const delBtn = item.querySelector('.qusa-acc-del');
      if (delBtn) {
        delBtn.addEventListener('click', async (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          try {
            const res = await window.qusaBridge.removeAccount(acc.id);
            if (res && res.ok) {
              __qusaAccountsCache = res;
              updateAccountsButtonUI();
              pop.classList.remove('open');
              openAccountsPopover(anchorEl);
            }
          } catch {}
        });
      }
      listEl.appendChild(item);
    }
  }

  pop.querySelector('#qusa-acc-add-btn')?.addEventListener('click', async (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const b = ev.currentTarget;
    b.textContent = 'Открываю вход…';
    b.disabled = true;
    try {
      await window.qusaBridge.addAccount();
    } catch {
      b.disabled = false;
      b.textContent = '+ Добавить аккаунт';
    }
  });

  pop.classList.add('open');
  const r = anchorEl.getBoundingClientRect();
  const popW = 266;
  const popH = pop.offsetHeight || 220;
  let left = r.left;
  if (left + popW > window.innerWidth - 10) left = window.innerWidth - popW - 10;
  if (left < 10) left = 10;
  let top = r.top - popH - 8;
  if (top < 12) top = r.bottom + 8;
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function syncLoginScreenAccountsPill() {
  const isLoginScreen = !document.querySelector('[data-qusa-sidebar="1"]') &&
    Boolean(document.body && /(Welcome to Antigravity|Добро пожаловать в Antigravity|Continue with Google|Войти через Google)/i.test(document.body.innerText || ''));
  let pill = document.getElementById('qusa-login-accounts-pill');
  if (!isLoginScreen) {
    if (pill) pill.remove();
    return;
  }
  if (!__qusaAccountsLoadedOnce) {
    refreshAccountsCache().then(() => syncLoginScreenAccountsPill());
    return;
  }
  const list = Array.isArray(__qusaAccountsCache.accounts) ? __qusaAccountsCache.accounts : [];
  if (list.length === 0) {
    if (pill) pill.remove();
    return;
  }
  if (!pill) {
    pill = document.createElement('button');
    pill.id = 'qusa-login-accounts-pill';
    pill.type = 'button';
    pill.setAttribute('data-qusa-skip', '1');
    pill.innerHTML = `<span>👤</span><span>Сохранённые аккаунты (${list.length})</span>`;
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openAccountsPopover(pill);
    });
    document.body.appendChild(pill);
  } else {
    pill.innerHTML = `<span>👤</span><span>Сохранённые аккаунты (${list.length})</span>`;
  }
}

function mountStyleButtonNextToSettings(cfg) {
  const oldFab = document.getElementById('qusa-style-fab');
  if (oldFab) oldFab.remove();

  const existingStyle = document.getElementById('qusa-sidebar-style-btn');
  const existingPets = document.getElementById('qusa-sidebar-pets-btn');
  const existingAcc = document.getElementById('qusa-sidebar-accounts-btn');
  mountCodeWorkSwitcher(cfg);
  syncLoginScreenAccountsPill();
  if (existingStyle && document.body.contains(existingStyle) && existingPets && document.body.contains(existingPets) && existingAcc && document.body.contains(existingAcc)) return;

  const candidates = document.querySelectorAll('button, a, [role="button"]');
  let settingsBtn = null;
  for (const el of candidates) {
    if (el.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-win-controls')) continue;
    const text = (el.textContent || '').trim();
    const aria = (el.getAttribute('aria-label') || '').trim();
    const title = (el.getAttribute('title') || '').trim();
    const isSettings = /^(Settings|Настройки)$/i.test(text) || /^(Settings|Настройки)$/i.test(aria) || /^(Settings|Настройки)$/i.test(title);
    if (!isSettings) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.left < 380) {
      settingsBtn = el;
      if (rect.top > window.innerHeight * 0.45) break;
    }
  }
  if (!settingsBtn || !settingsBtn.parentElement) return;

  let settingsRowContainer = settingsBtn.parentElement;
  if (!existingStyle || !document.body.contains(existingStyle)) {
    const btn = document.createElement('button');
    btn.id = 'qusa-sidebar-style-btn';
    btn.type = 'button';
    btn.title = 'Стиль и Модели';
    btn.setAttribute('data-qusa-skip', '1');
    btn.innerHTML = `${SVG_PALETTE}<span>Стиль</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openStyleModal();
    });

    const parent = settingsBtn.parentElement;
    const parentStyle = getComputedStyle(parent);
    const isRowFlex = parentStyle.display.includes('flex') && (parentStyle.flexDirection === 'row' || parentStyle.flexDirection === 'row-reverse');

    if (isRowFlex) {
      parent.insertBefore(btn, settingsBtn.nextSibling);
      settingsRowContainer = parent;
    } else {
      let wrap = parent.classList.contains('qusa-settings-row-wrap') ? parent : null;
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'qusa-settings-row-wrap';
        wrap.setAttribute('data-qusa-skip', '1');
        parent.insertBefore(wrap, settingsBtn);
        wrap.appendChild(settingsBtn);
      }
      wrap.appendChild(btn);
      settingsRowContainer = wrap;
    }
  } else {
    settingsRowContainer = existingStyle.parentElement;
  }

  // Mount "Питомцы" button directly ABOVE the Settings row in Google Sans font
  let petsBtnEl = existingPets && document.body.contains(existingPets) ? existingPets : null;
  if (!petsBtnEl && settingsRowContainer && settingsRowContainer.parentElement) {
    petsBtnEl = document.createElement('button');
    petsBtnEl.id = 'qusa-sidebar-pets-btn';
    petsBtnEl.type = 'button';
    petsBtnEl.title = 'Выбрать пиксельного питомца';
    petsBtnEl.setAttribute('data-qusa-skip', '1');
    const curPet = getActivePet(cfg);
    const previewSvg = curPet.id === 'none' ? QUSA_PETS[0].svg : curPet.svg;
    petsBtnEl.innerHTML = `<span class="qusa-pet-btn-icon">${previewSvg}</span><span>Питомцы</span>`;
    petsBtnEl.addEventListener('click', (e) => {
      e.stopPropagation();
      openPetsModal(cfg);
    });
    settingsRowContainer.parentElement.insertBefore(petsBtnEl, settingsRowContainer);
  }

  // Mount Account Switcher button directly ABOVE "Питомцы"
  if ((!existingAcc || !document.body.contains(existingAcc)) && petsBtnEl && petsBtnEl.parentElement) {
    const accBtn = document.createElement('button');
    accBtn.id = 'qusa-sidebar-accounts-btn';
    accBtn.type = 'button';
    accBtn.title = 'Переключатель аккаунтов';
    accBtn.setAttribute('data-qusa-skip', '1');
    accBtn.innerHTML = `
      <span class="qusa-acc-btn-left">
        <span class="qusa-acc-avatar">A</span>
        <span class="qusa-acc-name">Аккаунты</span>
      </span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.7;flex-shrink:0"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
    `;
    accBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openAccountsPopover(accBtn);
    });
    petsBtnEl.parentElement.insertBefore(accBtn, petsBtnEl);
    refreshAccountsCache();
  }
  if (typeof window.__qusaMountSidebarMusicButton === 'function') {
    window.__qusaMountSidebarMusicButton();
  }
}

const QUSA_CODE_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const QUSA_WORK_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>';

let __qusaPendingWorkChatCaptureUntil = 0;

function findSidebarNewChatButton() {
  const candidates = document.querySelectorAll('button, a, [role="button"], [role="menuitem"], div');
  for (const el of candidates) {
    if (el.tagName === 'DIV' && el.children.length > 3) continue;
    if (el.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-win-controls, #qusa-mode-switcher')) continue;
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    const aria = (el.getAttribute('aria-label') || '').trim();
    const matchesTxt = txt.length > 0 && txt.length <= 36 && /^(\+?\s*)?(Новый чат|New Chat|New Conversation)(\s|$)/i.test(txt);
    const matchesAria = /^(Новый чат|New Chat|New Conversation)/i.test(aria);
    if (!matchesTxt && !matchesAria) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 30 && r.width < 380 && r.height > 16 && r.height < 56 && r.left < 360 && r.top < 260) {
      return el;
    }
  }
  return null;
}

function normalizeSidebarChatTitle(rawText) {
  if (!rawText) return '';
  let t = String(rawText).replace(/\s+/g, ' ').trim();
  // Strip trailing relative timestamp suffix (with or without space! e.g. "24d", "now", "сейчас", "4m", "2mo", "Только что", "Just now")
  t = t.replace(/(?:\s+|\b)(?:\d+\s*(?:s|m|h|d|w|mo|y|с|м|ч|д|нед|мес\.?|г\.?|сек\.?|мин\.?|ч\.?|дн\.?)|now|just\s+now|только\s+что|сейчас)$/i, '').trim();
  return t;
}

function getActiveTopbarChatTitle() {
  // Check top breadcrumb ("flyvisuals2 / Новый диалог" or conversation header)
  const topEls = document.querySelectorAll('header span, header div, [class*="topbar"] span, [class*="TopBar"] span, [class*="titlebar"] span');
  for (const el of topEls) {
    if (el.children.length > 0) continue;
    const r = el.getBoundingClientRect();
    if (r.left < 180 || r.top > 56 || r.width === 0 || r.height === 0) continue;
    const txt = (el.textContent || '').trim();
    if (!txt || txt === '/' || /^(flyvisuals2|Desktop|Antigravity|Проекты|Вид|Окно|Обзор|Overview|Проверка|Review)$/i.test(txt)) continue;
    if (txt.length >= 2 && txt.length <= 120) return txt;
  }
  return '';
}

function registerWorkChatTitle(cfg, rawTitle) {
  const clean = normalizeSidebarChatTitle(rawTitle);
  if (!clean || clean.length < 2) return;
  if (/^(\+?\s*Новый чат|\+?\s*New Chat|Новый диалог|New Conversation|Untitled|Без названия|Автоматизации|Automations|Кастомизация|Customizations|Проекты|Projects|Чаты|Chats|Задачи Work|Питомцы|Настройки|Settings|Стиль|Аккаунты|Desktop|flyvisuals2)$/i.test(clean)) {
    return;
  }
  if (!Array.isArray(cfg.workChats)) cfg.workChats = [];
  const lower = clean.toLowerCase();
  if (!cfg.workChats.some((x) => String(x || '').toLowerCase() === lower)) {
    cfg.workChats.push(clean);
    saveConfig(cfg);
  }
}

function isWorkChatTitle(cfg, rawTitle) {
  const clean = normalizeSidebarChatTitle(rawTitle);
  if (!clean || !Array.isArray(cfg.workChats) || cfg.workChats.length === 0) return false;
  // Never match generic placeholder titles like "Новый диалог" as Work chats!
  if (/^(Новый диалог|New Conversation|New Chat|Untitled|Без названия)$/i.test(clean)) return false;
  if (/АКТИВЕН АГЕНТНЫЙ РЕЖИМ|Trajectory ID:|в моем браузере|в моём браузере|в браузере хром/i.test(clean)) return true;
  const lower = clean.toLowerCase();
  return cfg.workChats.some((w) => {
    const wl = String(w || '').trim().toLowerCase();
    if (!wl || /^(новый диалог|new conversation|new chat)$/i.test(wl)) return false;
    if (wl === lower) return true;
    const prefix = lower.replace(/\.{2,}$|…$/g, '').trim();
    const wPrefix = wl.replace(/\.{2,}$|…$/g, '').trim();
    if (prefix.length >= 7 && (wl.startsWith(prefix) || lower.startsWith(wPrefix))) return true;
    return false;
  });
}

function syncSidebarChatsByMode(cfg) {
  const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
  if (!sidebar) return;

  const isWork = cfg.workspaceMode === 'work';

  // If a task was recently submitted or is running in Work mode, capture active / auto-renamed chat titles continuously!
  if (isWork && (window.__qusaWorkTaskSubmitted || Date.now() < __qusaPendingWorkChatCaptureUntil)) {
    const topTitle = getActiveTopbarChatTitle();
    if (topTitle && !/^(Новый диалог|New Conversation|New Chat)$/i.test(topTitle)) {
      if (!window.__qusaLastCodeChatTitle || topTitle.toLowerCase() !== String(window.__qusaLastCodeChatTitle).toLowerCase()) {
        registerWorkChatTitle(cfg, topTitle);
      }
    }
    // Detect ONLY visible Work chat rows (never hidden Code rows or non-chat buttons!)
    const visibleChatRows = [...sidebar.querySelectorAll('[data-qusa-chat-row="1"]:not([data-qusa-mode-hidden="1"])')];
    let activeRow = visibleChatRows.find((r) =>
      r !== window.__qusaLastCodeChatRow && (
        r.getAttribute('aria-selected') === 'true' ||
        r.getAttribute('aria-current') === 'page' ||
        r.getAttribute('data-active') === 'true' ||
        r.getAttribute('data-state') === 'active' ||
        Boolean(r.querySelector('[aria-selected="true"], [aria-current="page"], [data-active="true"]'))
      )
    );
    if (!activeRow) {
      activeRow = visibleChatRows.find((r) => {
        if (r === window.__qusaLastCodeChatRow) return false;
        const sp = r.querySelector('[data-qusa-chat-title="1"], span, div, p') || r;
        const fw = parseInt(getComputedStyle(sp).fontWeight, 10) || 400;
        return fw >= 550;
      });
    }
    if (activeRow) {
      activeRow.setAttribute('data-qusa-is-work-row', '1');
      const rt = normalizeSidebarChatTitle(activeRow.textContent || '');
      if (rt && !/^(Новый диалог|New Conversation|New Chat)$/i.test(rt)) {
        registerWorkChatTitle(cfg, rt);
      }
    }
  }

  // Match standalone timestamp leaf nodes ("24d", "now", "сейчас", "4m", "2mo", "19м", "23д", "2 мес", "Только что", "Just now")
  const exactTimeLeafRe = /^(?:\d+\s*(?:s|m|h|d|w|mo|y|с|м|ч|д|нед|мес\.?|г\.?|сек\.?|мин\.?|ч\.?|дн\.?)|now|just\s+now|только\s+что|сейчас)$/i;
  const seeAllRe = /^(?:See\s+all|Show\s+all|Показать\s+вс[её]|See\s+less|Show\s+less|Свернуть|Show\s+more|Показать\s+ещё)(?:\s*\(?\s*\d+\s*\)?)?$/i;
  const navSkipRe = /(?:Новый чат|New Chat|New Conversation|Автоматизац|Automation|Кастомизац|Customiz|Плагин|Plugin|Навык|Skill|Питомц|Настройк|Setting|Стил|Аккаунт|Музыка|Входящ|Inbox)/i;
  const sidebarW = sidebar.getBoundingClientRect().width || 260;

  let visibleWorkChatsCount = 0;
  let chatsHeaderBlock = null;

  // 1. Locate section headers ("Проекты" / "Projects" and "Чаты")
  let projectsHeaderBlock = null;
  const allLeafNodes = sidebar.querySelectorAll('span, div, p, h2, h3, button');
  for (const el of allLeafNodes) {
    if (el.id && el.id.startsWith('qusa-')) continue;
    if (el.closest('#qusa-mode-switcher, #qusa-sidebar-pets-btn, #qusa-sidebar-style-btn, #qusa-sidebar-accounts-btn, #qusa-work-top-header, .qusa-settings-row-wrap')) continue;
    if (el.children.length > 0) continue;

    const rawTxt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!rawTxt) continue;

    if (/^(Чаты|Chats|Conversations|Задачи Work)$/i.test(rawTxt)) {
      // Restore native "Чаты" label; in Work mode hide this bottom header because we place "Задачи Work" at the VERY TOP above all tasks!
      if (el.textContent !== 'Чаты') el.textContent = 'Чаты';
      let hdr = el;
      for (let d = 0; d < 5 && hdr.parentElement && hdr.parentElement !== sidebar; d++) {
        const p = hdr.parentElement;
        const pr = p.getBoundingClientRect();
        const pcs = getComputedStyle(p);
        const isRow = pcs.display.includes('flex') && !pcs.flexDirection.includes('column');
        if (isRow && pr.height <= 46) {
          hdr = p;
        } else {
          break;
        }
      }
      chatsHeaderBlock = hdr;
      if (isWork) hdr.setAttribute('data-qusa-mode-hidden', '1');
      else hdr.removeAttribute('data-qusa-mode-hidden');
      continue;
    }

    if (/^(Проекты|Projects|Workspaces)$/i.test(rawTxt)) {
      let hdr = el;
      for (let d = 0; d < 5 && hdr.parentElement && hdr.parentElement !== sidebar; d++) {
        const p = hdr.parentElement;
        const pr = p.getBoundingClientRect();
        const pcs = getComputedStyle(p);
        const isRow = pcs.display.includes('flex') && !pcs.flexDirection.includes('column');
        if (isRow && pr.height <= 46) {
          hdr = p;
        } else {
          break;
        }
      }
      projectsHeaderBlock = hdr;
      if (isWork) hdr.setAttribute('data-qusa-mode-hidden', '1');
      else hdr.removeAttribute('data-qusa-mode-hidden');
      continue;
    }

    // Hide Code-mode "See all (N)" / "Показать все (N)" expanders while in Work mode (handles BOTH leaf nodes and split <span> buttons!)
    if (seeAllRe.test(rawTxt)) {
      const targetBtn = el.closest('button, a, [role="button"]') || el;
      targetBtn.setAttribute('data-qusa-see-all', '1');
      if (isWork) targetBtn.setAttribute('data-qusa-mode-hidden', '1');
      else targetBtn.removeAttribute('data-qusa-mode-hidden');
    }
  }
  // Second pass for composite buttons like <button>See all <span>(7)</span></button> (where children.length > 0)
  sidebar.querySelectorAll('button, a, [role="button"], div').forEach((el) => {
    if (el.id && el.id.startsWith('qusa-')) return;
    if (el.closest('#qusa-mode-switcher, #qusa-sidebar-pets-btn, #qusa-sidebar-style-btn, #qusa-sidebar-accounts-btn, #qusa-work-top-header, .qusa-settings-row-wrap')) return;
    const rawTxt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!rawTxt || rawTxt.length > 32 || !seeAllRe.test(rawTxt)) return;
    // Skip outer multi-row wrappers; pick actual button or tight single-row container
    const r = el.getBoundingClientRect();
    if (el.getAttribute('data-qusa-mode-hidden') !== '1' && r.height > 44) return;
    const targetBtn = el.closest('button, a, [role="button"]') || el;
    targetBtn.setAttribute('data-qusa-see-all', '1');
  });
  sidebar.querySelectorAll('[data-qusa-see-all="1"]').forEach((btn) => {
    if (isWork) btn.setAttribute('data-qusa-mode-hidden', '1');
    else btn.removeAttribute('data-qusa-mode-hidden');
  });

  // 2. Find EVERY chat row reliably via its timestamp leaf node (works even with ZERO spaces between title and "24d"/"now"!)
  const chatRowSet = new Set();
  const timeLeaves = sidebar.querySelectorAll('span, div, time, p');
  for (const leaf of timeLeaves) {
    if (leaf.children.length > 0) continue;
    if (leaf.id && leaf.id.startsWith('qusa-')) continue;
    if (leaf.closest('#qusa-mode-switcher, #qusa-sidebar-pets-btn, #qusa-sidebar-style-btn, #qusa-sidebar-accounts-btn, .qusa-settings-row-wrap')) continue;

    const lt = (leaf.textContent || '').trim();
    if (!lt || lt.length > 16 || !exactTimeLeafRe.test(lt)) continue;

    // Climb up from the timestamp leaf to find the actual chat row element (width >= 55% of sidebar, height <= 58px)
    let row = leaf.parentElement;
    let bestRow = null;
    for (let d = 0; d < 6 && row && row !== sidebar; d++) {
      const rTxt = (row.textContent || '').replace(/\s+/g, ' ').trim();
      if (rTxt.length > 160) break;
      const isHiddenByUs = row.getAttribute('data-qusa-mode-hidden') === '1';
      const rr = row.getBoundingClientRect();
      // Stop if we climbed into a multi-row list container
      if (!isHiddenByUs && rr.height > 62) break;
      if (rTxt !== lt) {
        if (isHiddenByUs || (rr.width >= sidebarW * 0.5 && rr.height >= 18 && rr.height <= 58)) {
          bestRow = row;
        }
      }
      row = row.parentElement;
    }
    if (bestRow) {
      chatRowSet.add(bestRow);
    }
  }

  // Also capture any previously tagged rows + sibling rows inside the same chat list + any sidebar row whose title matches a known Work chat (even without timestamp leaf!)
  sidebar.querySelectorAll('[data-qusa-chat-row="1"]').forEach((r) => chatRowSet.add(r));
  sidebar.querySelectorAll('button, a, [role="button"], [role="listitem"]').forEach((el) => {
    if (el.id && el.id.startsWith('qusa-')) return;
    if (el.closest('#qusa-mode-switcher, #qusa-sidebar-pets-btn, #qusa-sidebar-style-btn, #qusa-sidebar-accounts-btn, #qusa-sidebar-music-btn, .qusa-settings-row-wrap')) return;
    const raw = normalizeSidebarChatTitle(el.textContent || '');
    if (raw && raw.length <= 160 && !navSkipRe.test(raw) && isWorkChatTitle(cfg, raw)) {
      const rr = el.getBoundingClientRect();
      if (el.getAttribute('data-qusa-mode-hidden') === '1' || (rr.height >= 18 && rr.height <= 62 && rr.width >= sidebarW * 0.45)) {
        chatRowSet.add(el);
      }
    }
  });
  const listParents = new Set();
  for (const r of chatRowSet) {
    if (r.parentElement && r.parentElement !== sidebar) listParents.add(r.parentElement);
  }
  for (const lp of listParents) {
    for (const ch of lp.children) {
      if (ch.id && ch.id.startsWith('qusa-')) continue;
      if (ch.getAttribute('data-qusa-see-all') === '1' || ch.getAttribute('data-qusa-folder-row') === '1') continue;
      const t = (ch.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 160 || seeAllRe.test(t) || (t.length <= 28 && navSkipRe.test(t)) || /^(Чаты|Chats|Задачи Work|Проекты|Projects|Workspaces)$/i.test(t)) continue;
      const cr = ch.getBoundingClientRect();
      if (ch.getAttribute('data-qusa-mode-hidden') === '1' || (cr.width >= sidebarW * 0.5 && cr.height >= 18 && cr.height <= 58)) {
        chatRowSet.add(ch);
      }
    }
  }

  // 3. Find workspace folder rows ("Desktop", "flyvisuals2") inside the sidebar
  const folderRows = new Set();
  sidebar.querySelectorAll('[data-qusa-folder-row="1"]').forEach((f) => folderRows.add(f));
  const folderCandidates = sidebar.querySelectorAll('button, a, [role="button"], [role="treeitem"], div');
  for (const el of folderCandidates) {
    if (el.id && el.id.startsWith('qusa-')) continue;
    if (el.closest('#qusa-mode-switcher, #qusa-sidebar-pets-btn, #qusa-sidebar-style-btn, #qusa-sidebar-accounts-btn, .qusa-settings-row-wrap')) continue;
    if (chatRowSet.has(el) || el.closest('[data-qusa-chat-row="1"]')) continue;
    if (chatsHeaderBlock && (el === chatsHeaderBlock || el.contains(chatsHeaderBlock))) continue;

    const r = el.getBoundingClientRect();
    if (el.getAttribute('data-qusa-mode-hidden') !== '1' && (r.height < 18 || r.height > 44 || r.width < sidebarW * 0.5)) continue;
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt || txt.length > 48 || navSkipRe.test(txt) || seeAllRe.test(txt)) continue;
    if (/^(Чаты|Chats|Задачи Work|Проекты|Projects|Workspaces)$/i.test(txt)) continue;
    if (el.querySelector('svg') && !el.querySelector('[data-qusa-chat-row="1"]')) {
      // Ensure it has no timestamp leaf inside
      const hasTime = [...el.querySelectorAll('span, div, time')].some((ch) => ch.children.length === 0 && exactTimeLeafRe.test((ch.textContent || '').trim()));
      if (!hasTime) {
        // Pick outermost single-row wrapper of same text
        let target = el;
        if (el.parentElement && el.parentElement !== sidebar && (el.parentElement.textContent || '').replace(/\s+/g, ' ').trim() === txt && el.parentElement.getBoundingClientRect().height <= 46) {
          target = el.parentElement;
        }
        // Only hide folder rows that sit strictly BELOW the "Проекты" header (NEVER top nav items like "Автоматизации" / "Кастомизация"!)
        const minFolderTop = projectsHeaderBlock ? Math.max(150, projectsHeaderBlock.getBoundingClientRect().bottom - 2) : 195;
        const tr = target.getBoundingClientRect();
        if (tr.top >= minFolderTop && !navSkipRe.test(txt)) {
          target.setAttribute('data-qusa-folder-row', '1');
          folderRows.add(target);
        }
      }
    }
  }

  for (const fRow of folderRows) {
    const fTxt = (fRow.textContent || '').replace(/\s+/g, ' ').trim();
    if (navSkipRe.test(fTxt)) {
      fRow.removeAttribute('data-qusa-folder-row');
      fRow.removeAttribute('data-qusa-mode-hidden');
      continue;
    }
    if (isWork) fRow.setAttribute('data-qusa-mode-hidden', '1');
    else fRow.removeAttribute('data-qusa-mode-hidden');
  }

  const updateRowTitleOverflow = (row, targetTitle) => {
    if (!row || !targetTitle) return;
    const rowRect = row.getBoundingClientRect();
    const titleRect = targetTitle.getBoundingClientRect();
    if (rowRect.width < 60 || titleRect.width < 10) return; // Never overwrite attributes while row is hidden!
    const titleLeftOffset = Math.max(0, Math.round(titleRect.left - rowRect.left));
    const hoverMaxPx = Math.max(56, Math.round(rowRect.width - titleLeftOffset - 98));
    targetTitle.style.setProperty('--qusa-title-hover-max', `${hoverMaxPx}px`);
    const scrollW = Math.ceil(targetTitle.scrollWidth || 0);
    const clientW = Math.ceil(targetTitle.clientWidth || 0);
    const isHovered = row.matches(':hover, :focus-within');
    if (!isHovered && clientW > 0) {
      targetTitle.setAttribute('data-qusa-title-overflow', scrollW > clientW + 1 ? '1' : '0');
    }
    targetTitle.setAttribute('data-qusa-title-hover-overflow', scrollW > hoverMaxPx + 1 ? '1' : '0');
  };

  // 1. Snapshot ALL currently visible chat rows via timestamp leaves + tag title & time nodes for fading edges!
  const rowMeta = [];
  for (const row of chatRowSet) {
    row.setAttribute('data-qusa-chat-row', '1');
    const titleParts = [];
    let timeText = '';
    let titleEl = null;
    let longestTitleLen = 0;
    let timeEl = null;
    const tw = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let tn = tw.nextNode();
    while (tn) {
      const v = (tn.nodeValue || '').trim();
      const parentEl = tn.parentElement;
      if (v && parentEl && !parentEl.closest('.sr-only, [aria-hidden="true"]')) {
        if (exactTimeLeafRe.test(v)) {
          timeText = v;
          if (!timeEl && parentEl !== row) {
            timeEl = parentEl;
          }
        } else {
          titleParts.push(v);
          if (parentEl !== row && v.length >= longestTitleLen) {
            longestTitleLen = v.length;
            titleEl = parentEl;
          }
        }
      }
      tn = tw.nextNode();
    }
    if (titleEl) {
      // Climb to the direct truncating wrapper inside row (never past row or enclosing hover buttons!)
      let targetTitle = titleEl;
      let curT = titleEl;
      for (let d = 0; d < 3 && curT && curT !== row; d++) {
        const csT = getComputedStyle(curT);
        if (csT.overflow === 'hidden' || csT.textOverflow === 'ellipsis' || /\btruncate\b/.test(String(curT.className || ''))) {
          if (!curT.querySelector('button, [role="button"]')) {
            targetTitle = curT;
          }
        }
        curT = curT.parentElement;
      }
      targetTitle.setAttribute('data-qusa-chat-title', '1');
      updateRowTitleOverflow(row, targetTitle);
      if (!row.getAttribute('data-qusa-hover-recalc')) {
        row.setAttribute('data-qusa-hover-recalc', '1');
        row.addEventListener('mouseenter', () => {
          const tt = row.querySelector('[data-qusa-chat-title="1"]');
          if (tt) updateRowTitleOverflow(row, tt);
        }, { passive: true });
      }
    }
    if (timeEl) {
      timeEl.setAttribute('data-qusa-chat-time', '1');
    }
    const cleanTitle = normalizeSidebarChatTitle(titleParts.join(' '));
    const isFreshNow = /^(now|just\s+now|только\s+что|сейчас|0m|1m|0м|1м|\d+s|\d+с)$/i.test(timeText);
    rowMeta.push({ row, cleanTitle, timeText, isFreshNow });
  }

  // If user is in Work mode and recently sent a task (or AI is renaming it!), capture freshly created / active Work chat rows & pin their DOM node!
  if (isWork && (window.__qusaWorkTaskSubmitted || Date.now() < __qusaPendingWorkChatCaptureUntil)) {
    for (const m of rowMeta) {
      const isPinnedWorkDom = m.row.getAttribute('data-qusa-is-work-row') === '1';
      if (m.cleanTitle && (m.isFreshNow || isPinnedWorkDom) && !/^(Новый диалог|New Conversation|New Chat)$/i.test(m.cleanTitle)) {
        m.row.setAttribute('data-qusa-is-work-row', '1');
        registerWorkChatTitle(cfg, m.cleanTitle);
      }
    }
  }

  for (const { row, cleanTitle } of rowMeta) {
    let belongsToWork = isWorkChatTitle(cfg, cleanTitle);
    // ONLY while actively in Work mode & capturing/renaming a Work task, keep a pinned Work DOM row if AI auto-renamed its title!
    if (
      isWork &&
      !belongsToWork &&
      row !== window.__qusaLastCodeChatRow &&
      row.getAttribute('data-qusa-is-work-row') === '1' &&
      (window.__qusaWorkTaskSubmitted || Date.now() < __qusaPendingWorkChatCaptureUntil) &&
      cleanTitle &&
      !/^(Новый диалог|New Conversation|New Chat)$/i.test(cleanTitle)
    ) {
      belongsToWork = true;
      registerWorkChatTitle(cfg, cleanTitle);
    }
    if (belongsToWork) {
      row.setAttribute('data-qusa-is-work-row', '1');
    } else if (!isWork) {
      // Clear stale pin in Code mode so React DOM reuse NEVER hijacks a Code chat!
      row.removeAttribute('data-qusa-is-work-row');
    }

    if (!row.getAttribute('data-qusa-chat-row-bound')) {
      row.setAttribute('data-qusa-chat-row-bound', '1');
      row.addEventListener('click', () => {
        if (cfg.workspaceMode === 'work') {
          window.__qusaWorkTaskSubmitted = true;
        } else {
          window.__qusaLastCodeChatTitle = cleanTitle;
          window.__qusaLastCodeChatRow = row;
        }
      });
    }

    if (isWork) {
      if (belongsToWork) {
        row.removeAttribute('data-qusa-mode-hidden');
        // Ensure no ancestor container accidentally keeps it hidden
        let anc = row.parentElement;
        while (anc && anc !== sidebar) {
          if (anc.getAttribute('data-qusa-mode-hidden') === '1') {
            anc.removeAttribute('data-qusa-mode-hidden');
          }
          anc = anc.parentElement;
        }
        visibleWorkChatsCount++;
      } else {
        row.setAttribute('data-qusa-mode-hidden', '1');
      }
    } else {
      if (belongsToWork) {
        row.setAttribute('data-qusa-mode-hidden', '1');
      } else {
        row.removeAttribute('data-qusa-mode-hidden');
      }
    }
  }

  // 4. In Work mode, mount a clean "Задачи Work" header at the VERY TOP of the list (ABOVE all Work chats!)
  let topWorkHdr = document.getElementById('qusa-work-top-header');
  if (isWork) {
    if (!topWorkHdr) {
      topWorkHdr = document.createElement('div');
      topWorkHdr.id = 'qusa-work-top-header';
      topWorkHdr.setAttribute('data-qusa-skip', '1');
      topWorkHdr.innerHTML = '<span>Задачи Work</span>';
    }
    const anchorHdr = projectsHeaderBlock || chatsHeaderBlock;
    if (anchorHdr && anchorHdr.parentElement) {
      if (topWorkHdr.nextElementSibling !== anchorHdr) {
        anchorHdr.parentElement.insertBefore(topWorkHdr, anchorHdr);
      }
    } else if (!sidebar.contains(topWorkHdr)) {
      sidebar.appendChild(topWorkHdr);
    }
  } else if (topWorkHdr) {
    topWorkHdr.remove();
  }

  // 5. Show empty hint cleanly right below our top "Задачи Work" header when no Work tasks exist yet
  let emptyHint = document.getElementById('qusa-work-empty-hint');
  if (isWork && visibleWorkChatsCount === 0) {
    if (!emptyHint) {
      emptyHint = document.createElement('div');
      emptyHint.id = 'qusa-work-empty-hint';
      emptyHint.setAttribute('data-qusa-skip', '1');
      emptyHint.textContent = 'Нет активных задач Work. Введи задачу внизу — она появится здесь отдельно от чатов Code.';
    }
    if (topWorkHdr && topWorkHdr.parentElement) {
      if (emptyHint.previousElementSibling !== topWorkHdr) {
        topWorkHdr.parentElement.insertBefore(emptyHint, topWorkHdr.nextSibling);
      }
    } else if (!sidebar.contains(emptyHint)) {
      sidebar.appendChild(emptyHint);
    }
  } else if (emptyHint) {
    emptyHint.remove();
  }
}

function findSidebarTopIconRow(sidebar) {
  if (!sidebar) return null;
  const sRect = sidebar.getBoundingClientRect();
  let best = null;
  let bestTop = Infinity;
  const els = sidebar.querySelectorAll('div, header, nav');
  for (const el of els) {
    if (el.id === 'qusa-mode-switcher' || el.closest('#qusa-mode-switcher')) continue;
    const r = el.getBoundingClientRect();
    if (r.height < 22 || r.height > 58 || r.width < 110) continue;
    if (r.top - sRect.top > 52) continue;
    const iconCount = el.querySelectorAll('svg').length;
    if (iconCount < 3 || iconCount > 8) continue;
    if (r.top < bestTop || (Math.abs(r.top - bestTop) < 4 && best && best.contains(el))) {
      bestTop = r.top;
      best = el;
    }
  }
  return best;
}

function positionCodeWorkSwitcher(switcher) {
  const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
  const isHorizFlex = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    return cs.display.includes('flex') && !cs.flexDirection.includes('column');
  };
  const newChatBtn = findSidebarNewChatButton();
  if (newChatBtn && newChatBtn.parentElement) {
    const scopeRoot = sidebar || newChatBtn.closest('aside, nav');
    let anchor = newChatBtn;
    while (anchor.parentElement && anchor.parentElement !== scopeRoot && anchor.parentElement !== document.body) {
      const p = anchor.parentElement;
      const gp = p.parentElement;
      const pr = p.getBoundingClientRect();
      const gpr = gp ? gp.getBoundingClientRect() : null;
      if (pr.width > 440) break;
      if (isHorizFlex(p) || (p.children.length === 1 && pr.height <= 64 && gpr && gpr.width <= 440)) {
        anchor = p;
      } else {
        break;
      }
    }
    let parent = anchor.parentElement;
    if (parent && isHorizFlex(parent) && parent.parentElement && parent.parentElement.getBoundingClientRect().width <= 440) {
      anchor = parent;
      parent = anchor.parentElement;
    }
    if (parent && parent !== document.body && parent.getBoundingClientRect().width <= 440 && !isHorizFlex(parent)) {
      if (anchor.previousElementSibling !== switcher) {
        parent.insertBefore(switcher, anchor);
      }
      // Unlock height/overflow on compact sidebar top nav wrappers (up to 3 levels inside sidebar) so "Автоматизации" & "Плагины" are NEVER clipped!
      let cur = parent;
      for (let k = 0; k < 3 && cur && cur !== sidebar && cur !== document.body; k++) {
        const cr = cur.getBoundingClientRect();
        const ccs = getComputedStyle(cur);
        if (cr.height > 0 && cr.height < 260 && ccs.overflowY !== 'auto' && ccs.overflowY !== 'scroll' && !cur.querySelector('[data-qusa-chat-row="1"]')) {
          cur.style.setProperty('height', 'auto', 'important');
          cur.style.setProperty('max-height', 'none', 'important');
          cur.style.setProperty('overflow', 'visible', 'important');
          cur.style.setProperty('flex-shrink', '0', 'important');
        }
        cur = cur.parentElement;
      }
      return true;
    }
  }
  // Fallback: insert right under the sidebar top icon bar
  if (sidebar) {
    const topRow = findSidebarTopIconRow(sidebar);
    if (topRow && topRow.parentElement) {
      let anchor = topRow;
      while (anchor.parentElement && anchor.parentElement !== sidebar && isHorizFlex(anchor.parentElement)) {
        anchor = anchor.parentElement;
      }
      const p = anchor.parentElement;
      if (p && p.getBoundingClientRect().width <= 440 && !isHorizFlex(p)) {
        if (anchor.nextElementSibling !== switcher) {
          p.insertBefore(switcher, anchor.nextSibling);
        }
        return true;
      }
    }
  }
  return false;
}

function mountCodeWorkSwitcher(cfg) {
  // Temporarily disabled per user request: keep Code mode active, remove switcher & restore any hidden sidebar items
  const existing = document.getElementById('qusa-mode-switcher');
  if (existing) existing.remove();
  if (cfg && cfg.workspaceMode !== 'code') {
    cfg.workspaceMode = 'code';
  }
  if (document.body) {
    document.body.setAttribute('data-qusa-mode', 'code');
    document.body.removeAttribute('data-qusa-work-centered');
  }
  document.querySelectorAll('[data-qusa-mode-hidden="1"]').forEach((el) => {
    el.removeAttribute('data-qusa-mode-hidden');
  });
  // Safety guard: keep top sidebar nav wrapper unlocked so native items (Automations/Plugins) are never clipped
  const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
  const newChatBtn = findSidebarNewChatButton();
  if (sidebar && newChatBtn && newChatBtn.parentElement) {
    let cur = newChatBtn.parentElement;
    for (let k = 0; k < 3 && cur && cur !== sidebar && cur !== document.body; k++) {
      const cr = cur.getBoundingClientRect();
      const ccs = getComputedStyle(cur);
      if (cr.height > 0 && cr.height < 260 && ccs.overflowY !== 'auto' && ccs.overflowY !== 'scroll' && !cur.querySelector('[data-qusa-chat-row="1"]')) {
        cur.style.setProperty('height', 'auto', 'important');
        cur.style.setProperty('max-height', 'none', 'important');
        cur.style.setProperty('overflow', 'visible', 'important');
        cur.style.setProperty('flex-shrink', '0', 'important');
      }
      cur = cur.parentElement;
    }
  }
  return;
}

function __qusaLegacyMountCodeWorkSwitcherUnused(cfg) {
  const curMode = cfg.workspaceMode === 'work' ? 'work' : 'code';
  if (document.body && document.body.getAttribute('data-qusa-mode') !== curMode) {
    document.body.setAttribute('data-qusa-mode', curMode);
  }

  const existing = document.getElementById('qusa-mode-switcher');
  if (existing && document.body.contains(existing)) {
    existing.setAttribute('data-active-mode', curMode);
    existing.querySelectorAll('.qusa-mode-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-mode') === curMode);
    });
    positionCodeWorkSwitcher(existing);
    return;
  }

  // Locate "+ Новый чат" / "New Chat" button in the top-left sidebar
  const newChatBtn = findSidebarNewChatButton();
  if (!newChatBtn || !newChatBtn.parentElement) return;

  // Reset task state when user clicks "+ Новый чат" in Work mode
  if (!newChatBtn.getAttribute('data-qusa-work-newchat-bound')) {
    newChatBtn.setAttribute('data-qusa-work-newchat-bound', '1');
    newChatBtn.addEventListener('click', () => {
      window.__qusaWorkTaskSubmitted = false;
      __qusaPendingWorkChatCaptureUntil = 0;
      document.body.removeAttribute('data-qusa-work-centered');
    });
  }

  const switcher = document.createElement('div');
  switcher.id = 'qusa-mode-switcher';
  switcher.setAttribute('data-qusa-skip', '1');
  switcher.setAttribute('data-active-mode', curMode);
  switcher.innerHTML = `
    <span class="qusa-mode-thumb" aria-hidden="true"></span>
    <button type="button" class="qusa-mode-btn ${curMode === 'code' ? 'active' : ''}" data-mode="code" title="Обычный режим разработки (Code)">
      ${QUSA_CODE_ICON_SVG}<span>Code</span>
    </button>
    <button type="button" class="qusa-mode-btn ${curMode === 'work' ? 'active' : ''}" data-mode="work" title="Режим управления компьютером и задачами (Work)">
      ${QUSA_WORK_ICON_SVG}<span>Work</span>
    </button>
  `;

  switcher.querySelectorAll('.qusa-mode-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const prevMode = cfg.workspaceMode === 'work' ? 'work' : 'code';
      const targetMode = btn.getAttribute('data-mode') === 'work' ? 'work' : 'code';
      cfg.workspaceMode = targetMode;
      saveConfig(cfg);
      document.body.setAttribute('data-qusa-mode', targetMode);
      switcher.setAttribute('data-active-mode', targetMode);
      switcher.querySelectorAll('.qusa-mode-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-mode') === targetMode);
      });

      if (targetMode === 'work') {
        // Remember currently active Code chat row + title BEFORE jumping to a fresh Work chat
        if (prevMode === 'code') {
          const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
          if (sidebar) {
            const codeRows = [...sidebar.querySelectorAll('[data-qusa-chat-row="1"]')].filter((r) => r.getAttribute('data-qusa-mode-hidden') !== '1');
            // Detect currently highlighted/active row (aria-selected, data-active, bright/bold text, or non-transparent active bg)
            let activeCodeRow = codeRows.find((r) =>
              r.getAttribute('aria-selected') === 'true' ||
              r.getAttribute('aria-current') === 'page' ||
              r.getAttribute('data-active') === 'true' ||
              r.getAttribute('data-state') === 'active' ||
              r.querySelector('[aria-selected="true"], [aria-current="page"], [data-active="true"]')
            );
            if (!activeCodeRow) {
              // Fallback: check which row has bold fontWeight (>= 550) on its title span (as seen in Antigravity sidebar!)
              activeCodeRow = codeRows.find((r) => {
                const sp = r.querySelector('span, div, p') || r;
                const fw = parseInt(getComputedStyle(sp).fontWeight, 10) || 400;
                return fw >= 550;
              });
            }
            if (activeCodeRow) {
              window.__qusaLastCodeChatRow = activeCodeRow;
              const tw = document.createTreeWalker(activeCodeRow, NodeFilter.SHOW_TEXT);
              const parts = [];
              let tn = tw.nextNode();
              const tRe = /^(?:\d+\s*(?:s|m|h|d|w|mo|y|с|м|ч|д|нед|мес\.?|г\.?|сек\.?|мин\.?|ч\.?|дн\.?)|now|just\s+now|только\s+что|сейчас)$/i;
              while (tn) {
                const v = (tn.nodeValue || '').trim();
                if (v && !tRe.test(v)) parts.push(v);
                tn = tw.nextNode();
              }
              const ct = normalizeSidebarChatTitle(parts.join(' '));
              if (ct) window.__qusaLastCodeChatTitle = ct;
            }
          }
          const curTop = getActiveTopbarChatTitle();
          if (curTop && !window.__qusaLastCodeChatTitle) window.__qusaLastCodeChatTitle = curTop;
        }
        window.__qusaWorkTaskSubmitted = false;
        __qusaPendingWorkChatCaptureUntil = 0;
        document.body.removeAttribute('data-qusa-work-centered');
        // Always navigate to a New Chat when entering Work mode!
        const ncBtn = findSidebarNewChatButton();
        if (ncBtn) {
          try { ncBtn.click(); } catch {}
        }
      } else {
        window.__qusaWorkTaskSubmitted = false;
        __qusaPendingWorkChatCaptureUntil = 0;
        document.body.removeAttribute('data-qusa-work-centered');
        syncSidebarChatsByMode(cfg);
        // When returning to Code mode, immediately return to the exact previous Code chat!
        const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
        if (sidebar && prevMode === 'work') {
          let targetRow = (window.__qusaLastCodeChatRow && document.body.contains(window.__qusaLastCodeChatRow) && window.__qusaLastCodeChatRow.getAttribute('data-qusa-mode-hidden') !== '1')
            ? window.__qusaLastCodeChatRow
            : null;
          if (!targetRow) {
            const wantTitle = (window.__qusaLastCodeChatTitle || '').toLowerCase();
            const codeRows = [...sidebar.querySelectorAll('[data-qusa-chat-row="1"]')].filter((r) => r.getAttribute('data-qusa-mode-hidden') !== '1');
            const tRe = /^(?:\d+\s*(?:s|m|h|d|w|mo|y|с|м|ч|д|нед|мес\.?|г\.?|сек\.?|мин\.?|ч\.?|дн\.?)|now|just\s+now|только\s+что|сейчас)$/i;
            for (const r of codeRows) {
              const tw = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
              const parts = [];
              let tn = tw.nextNode();
              while (tn) {
                const v = (tn.nodeValue || '').trim();
                if (v && !tRe.test(v)) parts.push(v);
                tn = tw.nextNode();
              }
              const clean = normalizeSidebarChatTitle(parts.join(' '));
              if (!clean || isWorkChatTitle(cfg, clean)) continue;
              if (!targetRow) targetRow = r;
              if (wantTitle && (clean.toLowerCase() === wantTitle || clean.toLowerCase().startsWith(wantTitle.slice(0, 12)) || wantTitle.startsWith(clean.toLowerCase().replace(/\.{2,}$|…$/g, '').trim()))) {
                targetRow = r;
                break;
              }
            }
          }
          if (targetRow) {
            const clickable = targetRow.querySelector('a, button, [role="button"]') || targetRow;
            try { clickable.click(); } catch {}
          }
        }
      }
      syncSidebarChatsByMode(cfg);
      updateComposerWidgets(cfg);
    });
  });

  // Place directly underneath the top sidebar icon row (logo / toggle / back / forward / search) with zero empty gap!
  positionCodeWorkSwitcher(switcher);
}

let __qusaWorkOverlayActive = false;
let __qusaLastWorkPollAt = 0;
let __qusaShownPermReqId = '';

function openInAppWorkPermissionModal(reqId, taskText) {
  let modal = document.getElementById('qusa-work-perm-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'qusa-work-perm-modal';
    modal.setAttribute('data-qusa-skip', '1');
    modal.innerHTML = `
      <div class="qusa-wp-card">
        <div class="qusa-wp-head">
          <div class="qusa-wp-ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          </div>
          <div>
            <div class="qusa-wp-title">Разрешить управление компьютером?</div>
            <div class="qusa-wp-sub">Агентный режим Antigravity Work</div>
          </div>
        </div>
        <div class="qusa-wp-task" id="qusa-wp-task-box" style="display:none;"></div>
        <ul class="qusa-wp-list">
          <li>По краям экрана включится мягкая синяя подсветка и отдельный синий курсор <b>Antigravity</b>.</li>
          <li>Агент сможет смотреть экран, кликать мышью, печатать текст и сохранять готовые файлы.</li>
          <li>Нажми клавишу <b>ESC</b> в любой момент для мгновенного выхода.</li>
        </ul>
        <div class="qusa-wp-actions">
          <button type="button" class="qusa-wp-btn cancel" id="qusa-wp-deny">Отмена</button>
          <button type="button" class="qusa-wp-btn allow" id="qusa-wp-allow">Разрешить доступ</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    const finish = async (approved) => {
      modal.classList.remove('open');
      const curId = modal.getAttribute('data-req-id') || '';
      if (window.qusaBridge && typeof window.qusaBridge.respondWorkPermission === 'function') {
        await window.qusaBridge.respondWorkPermission({ approved, reqId: curId });
      }
      await pollWorkOverlayStatus();
    };
    modal.querySelector('#qusa-wp-allow')?.addEventListener('click', () => finish(true));
    modal.querySelector('#qusa-wp-deny')?.addEventListener('click', () => finish(false));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) finish(false);
    });
  }
  modal.setAttribute('data-req-id', reqId || '');
  const taskBox = modal.querySelector('#qusa-wp-task-box');
  if (taskBox) {
    if (taskText && taskText.trim()) {
      taskBox.textContent = `Задача: ${taskText.trim().slice(0, 220)}`;
      taskBox.style.display = 'block';
    } else {
      taskBox.style.display = 'none';
    }
  }
  modal.classList.add('open');
}

async function pollWorkOverlayStatus() {
  if (!window.qusaBridge || typeof window.qusaBridge.getWorkStatus !== 'function') return;
  try {
    const res = await window.qusaBridge.getWorkStatus();
    if (res && res.ok) {
      __qusaWorkOverlayActive = Boolean(res.active);
      // Show beautiful in-app Liquid Glass permission dialog when agent calls desktop_start_session!
      if (res.permissionPending && res.permissionReqId && res.permissionReqId !== __qusaShownPermReqId) {
        __qusaShownPermReqId = res.permissionReqId;
        openInAppWorkPermissionModal(res.permissionReqId, res.permissionTask || '');
      } else if (!res.permissionPending) {
        const pm = document.getElementById('qusa-work-perm-modal');
        if (pm && pm.classList.contains('open') && pm.getAttribute('data-req-id')) {
          pm.classList.remove('open');
        }
      }
      const banner = document.getElementById('qusa-work-banner');
      if (banner) {
        banner.classList.toggle('active', __qusaWorkOverlayActive);
        const lbl = banner.querySelector('.qusa-wb-text');
        const btn = banner.querySelector('.qusa-wb-btn');
        if (lbl) {
          lbl.textContent = __qusaWorkOverlayActive
            ? 'Work активен • Синяя подсветка экрана • Esc для выхода'
            : 'Work Агент • Многошаговые задачи на ПК и готовые файлы (доступ по запросу)';
        }
        if (btn) {
          btn.textContent = __qusaWorkOverlayActive ? 'Остановить (Esc)' : '🖥 Управление ПК';
        }
      }
    }
  } catch {}
}

async function triggerWorkSessionFromUI(taskText) {
  openInAppWorkPermissionModal('manual_' + Date.now(), taskText || 'Ручное включение управления ПК');
}

const QUSA_WORK_GREETINGS = [
  'Какую задачу сегодня выполняем?',
  'Что автоматизируем сегодня?',
  'Какую задачу поручим агенту?',
  'С какой задачей на ПК разберёмся?',
];
let __qusaActiveWorkGreeting = QUSA_WORK_GREETINGS[0];
let __qusaWasWorkMode = false;
let __qusaPrevWorkingForOverlay = false;
let __qusaIdleStopOverlayTimer = null;

function syncWorkModeGreeting(cfg) {
  const isWork = cfg && cfg.workspaceMode === 'work';
  if (isWork && !__qusaWasWorkMode) {
    // First switch to Work always starts with "Какую задачу сегодня выполняем?", subsequent switches cycle smoothly
    const idx = typeof window.__qusaWorkGreetIdx === 'number' ? window.__qusaWorkGreetIdx : 0;
    __qusaActiveWorkGreeting = QUSA_WORK_GREETINGS[idx % QUSA_WORK_GREETINGS.length];
    window.__qusaWorkGreetIdx = idx + 1;
  }
  __qusaWasWorkMode = isWork;

  const greetingRe = /^(Доброе утро|Добрый день|Добрый вечер|Рад тебя видеть|С возвращением|Привет,\s*.+?(?:что|чем)|Что создадим сегодня|Что будем делать сегодня|Чем помочь сегодня|С чего начн|Good morning|Good afternoon|Good evening|Good to see you|Welcome back|Hey\s+.+?(?:build|help)|What should we build|What are we building|What can I help|How can I help)/i;

  const candidates = document.querySelectorAll('h1, h2, h3, [data-qusa-greeting-orig], main p, main div');
  for (const el of candidates) {
    if (el.closest('aside, nav, header, [data-qusa-sidebar="1"], [data-qusa-composer-box="1"], #qusa-theme-modal, #qusa-pets-modal, #qusa-work-perm-modal, .prose')) continue;
    const savedOrig = el.getAttribute('data-qusa-greeting-orig');
    if (savedOrig) {
      if (isWork) {
        if ((el.textContent || '').trim() !== __qusaActiveWorkGreeting) {
          el.textContent = __qusaActiveWorkGreeting;
        }
      } else {
        if ((el.textContent || '').trim() !== savedOrig) {
          el.textContent = savedOrig;
        }
      }
      continue;
    }

    if (el.children.length > 1) continue;
    const txt = (el.textContent || '').trim();
    if (!txt || txt.length < 6 || txt.length > 90) continue;
    if (!greetingRe.test(txt)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || r.left < 160) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize) || 14;
    if (fs < 17) continue;

    el.setAttribute('data-qusa-greeting-orig', txt);
    el.setAttribute('data-qusa-skip', '1');
    if (isWork) {
      el.textContent = __qusaActiveWorkGreeting;
    }
  }
}

function syncWorkModeLayout(cfg, composerCard, isWorking) {
  const isWork = cfg.workspaceMode === 'work';
  if (document.body.getAttribute('data-qusa-mode') !== (isWork ? 'work' : 'code')) {
    document.body.setAttribute('data-qusa-mode', isWork ? 'work' : 'code');
  }

  // Always remove the old "Управление ПК" hint banner above composer — keep Work UI clean!
  const oldBanner = document.getElementById('qusa-work-banner');
  if (oldBanner) oldBanner.remove();

  // Auto-stop desktop overlay if agent finished working and forgot to call desktop_stop_session
  if (__qusaPrevWorkingForOverlay && !isWorking && __qusaWorkOverlayActive) {
    if (!__qusaIdleStopOverlayTimer) {
      __qusaIdleStopOverlayTimer = setTimeout(async () => {
        __qusaIdleStopOverlayTimer = null;
        if (__qusaWorkOverlayActive && window.qusaBridge && typeof window.qusaBridge.stopWorkSession === 'function') {
          try {
            await window.qusaBridge.stopWorkSession();
            __qusaWorkOverlayActive = false;
          } catch {}
        }
      }, 2800);
    }
  } else if (isWorking && __qusaIdleStopOverlayTimer) {
    clearTimeout(__qusaIdleStopOverlayTimer);
    __qusaIdleStopOverlayTimer = null;
  }
  __qusaPrevWorkingForOverlay = Boolean(isWorking);

  syncWorkModeGreeting(cfg);

  if (!isWork) {
    document.body.removeAttribute('data-qusa-work-centered');
    if (Date.now() - __qusaLastWorkPollAt > 500) {
      __qusaLastWorkPollAt = Date.now();
      pollWorkOverlayStatus();
    }
    return;
  }

  if (Date.now() - __qusaLastWorkPollAt > 350) {
    __qusaLastWorkPollAt = Date.now();
    pollWorkOverlayStatus();
  }

  if (isWorking && window.__qusaWorkTaskSubmitted) {
    __qusaPendingWorkChatCaptureUntil = Math.max(__qusaPendingWorkChatCaptureUntil, Date.now() + 90000);
  }

  // Never lift/center composer box in Work mode — keep it calmly docked at the bottom
  document.body.removeAttribute('data-qusa-work-centered');

  if (!composerCard) return;

  // Bind composer submit (Enter or Send button click) ONLY to register this chat as a Work chat (no premature PC permission popup!)
  if (!composerCard.getAttribute('data-qusa-work-submit-bound')) {
    composerCard.setAttribute('data-qusa-work-submit-bound', '1');
    const onTaskSubmit = () => {
      if (loadConfig().workspaceMode !== 'work') return;
      const editor = composerCard.querySelector('[contenteditable="true"], textarea');
      const rawTxt = editor ? (editor.innerText || editor.value || '') : '';
      // Strip any already-prepended [Системная инструкция модели] prefix so Work chat title stays pure user text!
      const taskTxt = rawTxt.replace(PROMPT_STRIP_RE, '').trim();
      if (!taskTxt) return;
      window.__qusaWorkTaskSubmitted = true;
      __qusaPendingWorkChatCaptureUntil = Date.now() + 120000;
      registerWorkChatTitle(cfg, taskTxt.slice(0, 60));
      syncSidebarChatsByMode(cfg);
    };
    composerCard.addEventListener(
      'keydown',
      (e) => {
        if (isUserSubmitKeyEvent(e)) {
          // Ignore if @-mention or slash-command listbox is currently open
          if (document.querySelector('[role="listbox"], [role="menu"]')) return;
          onTaskSubmit();
        }
      },
      true
    );
    composerCard.addEventListener(
      'click',
      (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
        if (!btn || btn.closest('#qusa-work-banner, #qusa-model-status-badge')) return;
        const sendAnchor = findRightActionClusterAnchor(composerCard);
        if (sendAnchor && (sendAnchor === btn || sendAnchor.contains(btn))) {
          onTaskSubmit();
        }
      },
      true
    );
  }
}

let editingCustomModelId = null;

function openCustomModelModal(cfg, modelToEdit) {
  const modal = document.getElementById('qusa-custom-model-modal');
  if (!modal) return;
  editingCustomModelId = modelToEdit ? modelToEdit.id : null;

  const titleEl = document.getElementById('qusa-cm-modal-title');
  const nameInput = document.getElementById('qusa-cm-name');
  const baseSelect = document.getElementById('qusa-cm-base');
  const effortSelect = document.getElementById('qusa-cm-effort');
  const newBadgeCheck = document.getElementById('qusa-cm-new-badge');
  const promptInput = document.getElementById('qusa-cm-prompt');
  const submitBtn = document.getElementById('qusa-cm-submit');

  titleEl.textContent = modelToEdit ? '✏️ Редактировать модель' : '✨ Добавить свою модель';
  submitBtn.textContent = modelToEdit ? 'Сохранить' : 'Добавить';

  baseSelect.innerHTML = '';
  const realModels = Array.isArray(cfg.knownModels) && cfg.knownModels.length > 0 ? cfg.knownModels : DEFAULT_KNOWN_MODELS;
  for (const m of realModels) {
    const opt = document.createElement('option');
    opt.value = m;
    const renamed = getDisplayModelName(m, cfg);
    opt.textContent = renamed !== m ? `${renamed} (${m})` : m;
    baseSelect.appendChild(opt);
  }

  nameInput.value = modelToEdit ? (modelToEdit.name || '') : '';
  if (modelToEdit && modelToEdit.baseModel) {
    if (![...baseSelect.options].some((o) => o.value === modelToEdit.baseModel)) {
      const opt = document.createElement('option');
      opt.value = modelToEdit.baseModel;
      opt.textContent = modelToEdit.baseModel;
      baseSelect.appendChild(opt);
    }
    baseSelect.value = modelToEdit.baseModel;
  }
  if (effortSelect) {
    effortSelect.value = (modelToEdit && modelToEdit.effort !== undefined) ? modelToEdit.effort : 'Средний';
  }
  if (newBadgeCheck) {
    newBadgeCheck.checked = modelToEdit ? Boolean(modelToEdit.showNewBadge) : true;
  }
  promptInput.value = modelToEdit ? (modelToEdit.prompt || '') : '';

  modal.classList.add('open');
  setTimeout(() => nameInput.focus(), 30);
}

function createStyleUI(cfg) {
  mountStyleButtonNextToSettings(cfg);

  if (!document.getElementById('qusa-theme-modal')) {
    const modal = document.createElement('div');
    modal.id = 'qusa-theme-modal';
    modal.setAttribute('data-qusa-skip', '1');
    modal.innerHTML = `
      <div class="qusa-modal-card">
        <div class="qusa-modal-header">
          <div class="qusa-modal-title-group">
            <div class="qusa-modal-title" id="qusa-modal-title-text">🎨 Стиль Antigravity</div>
            <div class="qusa-lang-switch" id="qusa-lang-switch" role="group" aria-label="Language">
              <button type="button" class="qusa-lang-btn" data-lang="ru">RU</button>
              <button type="button" class="qusa-lang-btn" data-lang="en">EN</button>
            </div>
          </div>
          <button class="qusa-close-btn" id="qusa-modal-close">Закрыть</button>
        </div>
        <div class="qusa-tabs">
          <button type="button" class="qusa-tab-btn active" data-qusa-tab="appearance">Оформление</button>
          <button type="button" class="qusa-tab-btn" data-qusa-tab="rofl">😂 Рофло-обои</button>
          <button type="button" class="qusa-tab-btn" data-qusa-tab="models">Модели</button>
        </div>

        <div class="qusa-modal-scroll">
          <div class="qusa-tab-pane active" id="qusa-pane-appearance">
            <div class="qusa-section-label">Темы и пресеты</div>
            <div class="qusa-theme-grid" id="qusa-theme-grid"></div>

            <div id="qusa-glass-color-box">
              <div class="qusa-gc-header">
                <span>🎨 Цвет («Чистое Стекло»)</span>
                <span class="qusa-val-pill" id="qusa-gc-mode-badge">По теме Google</span>
              </div>
              <div class="qusa-gc-seg">
                <button type="button" class="qusa-gc-mode-btn" data-gc-mode="google">По теме Google</button>
                <button type="button" class="qusa-gc-mode-btn" data-gc-mode="custom">Свой</button>
              </div>
              <div id="qusa-gc-custom-controls">
                <div class="qusa-gc-pickers">
                  <div class="qusa-gc-picker-item">
                    <span>Цвет стекла / фона</span>
                    <input type="color" id="qusa-gc-bg-picker" />
                  </div>
                  <div class="qusa-gc-picker-item">
                    <span>Акцент / свечение</span>
                    <input type="color" id="qusa-gc-accent-picker" />
                  </div>
                </div>
                <div class="qusa-gc-swatches" id="qusa-gc-swatches"></div>
              </div>
            </div>

            <div class="qusa-panel-group">
              <div class="qusa-field">
                <label><span>Свой фон (файл с ПК или ссылка GIF / MP4 / JPG)</span></label>
                <input type="text" id="qusa-custom-url" placeholder="https://i.pinimg.com/originals/....gif" />
                <div class="qusa-bg-file-row">
                  <button type="button" class="qusa-bg-pick-btn" id="qusa-bg-pick-btn">📁 Добавить файл</button>
                  <button type="button" class="qusa-bg-clear-btn" id="qusa-bg-clear-btn" title="Убрать свой фон" style="display:none;">✕ Сбросить</button>
                </div>
                <div class="qusa-bg-file-badge" id="qusa-bg-file-badge" style="display:none;"></div>
              </div>
              <div class="qusa-field">
                <label><span>Стиль меню и панелей</span></label>
                <div class="qusa-seg-row" id="qusa-menu-style-seg">
                  <button type="button" class="qusa-seg-btn" data-menu-style="glass">💧 Жидкое стекло</button>
                  <button type="button" class="qusa-seg-btn" data-menu-style="gradient">🌈 Градиент</button>
                </div>
                <div id="qusa-menu-grad-controls" style="display:none;">
                  <div class="qusa-color-pair-row">
                    <div class="qusa-color-pair-item">
                      <span>Цвет градиента 1</span>
                      <input type="color" id="qusa-menu-grad1-picker" />
                    </div>
                    <div class="qusa-color-pair-item">
                      <span>Цвет градиента 2</span>
                      <input type="color" id="qusa-menu-grad2-picker" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Эффект капсулы чата</span></label>
                <div class="qusa-fx-chip-grid" id="qusa-composer-fx-grid">
                  <button type="button" class="qusa-seg-btn" data-comp-fx="rainbow-cursor">🌈 Радуга к курсору</button>
                  <button type="button" class="qusa-seg-btn" data-comp-fx="neon-cursor">🧲 Неоновый магнит</button>
                  <button type="button" class="qusa-seg-btn" data-comp-fx="glass-cursor">✨ Блик за курсором</button>
                  <button type="button" class="qusa-seg-btn" data-comp-fx="rainbow-orbit">🌀 Радужная орбита</button>
                  <button type="button" class="qusa-seg-btn" data-comp-fx="breathing-aura">💫 Дышащая аура</button>
                  <button type="button" class="qusa-seg-btn" data-comp-fx="typing-pulse">⌨️ Пульс при печати</button>
                  <button type="button" class="qusa-seg-btn" data-comp-fx="none">Без эффекта</button>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Эффект пустой капсулы (когда нет текста)</span></label>
                <div class="qusa-fx-chip-grid" id="qusa-empty-capsule-fx-grid">
                  <button type="button" class="qusa-seg-btn" data-empty-fx="ice">❄️ Лёд и иней</button>
                  <button type="button" class="qusa-seg-btn" data-empty-fx="embers">🔥 Тлеющие угли</button>
                  <button type="button" class="qusa-seg-btn" data-empty-fx="aurora">🌌 Северное сияние</button>
                  <button type="button" class="qusa-seg-btn" data-empty-fx="cyber-rain">💧 Капли на стекле</button>
                  <button type="button" class="qusa-seg-btn" data-empty-fx="starlight">✨ Звёздная пыль</button>
                  <button type="button" class="qusa-seg-btn" data-empty-fx="none">Без эффекта</button>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Сугробы на капсуле чата</span></label>
                <div class="qusa-seg-row" id="qusa-snowdrift-style-seg">
                  <button type="button" class="qusa-seg-btn" data-snow-style="google">Гугловские</button>
                  <button type="button" class="qusa-seg-btn" data-snow-style="classic">Классические</button>
                  <button type="button" class="qusa-seg-btn" data-snow-style="custom">Свои</button>
                </div>
                <div id="qusa-snowdrift-custom-controls" style="display:none;margin-top:8px;">
                  <div class="qusa-color-pair-row" style="margin-top:0;">
                    <div class="qusa-color-pair-item">
                      <span>Цвет сугробов</span>
                      <input type="color" id="qusa-snowdrift-color-picker" />
                    </div>
                    <button type="button" class="qusa-bg-pick-btn" id="qusa-snowdrift-img-pick" style="flex:1;">🖼️ Своя картинка</button>
                    <button type="button" class="qusa-bg-clear-btn" id="qusa-snowdrift-img-clear" style="display:none;">✕</button>
                  </div>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Погода поверх фона</span></label>
                <div class="qusa-fx-override-grid" id="qusa-fx-override-grid">
                  <button type="button" class="qusa-fx-ov-btn" data-fx-ov="auto">Авто</button>
                  <button type="button" class="qusa-fx-ov-btn" data-fx-ov="none">Нет</button>
                  <button type="button" class="qusa-fx-ov-btn" data-fx-ov="rain">🌧️ Дождь</button>
                  <button type="button" class="qusa-fx-ov-btn" data-fx-ov="snow">❄️ Снег</button>
                  <button type="button" class="qusa-fx-ov-btn" data-fx-ov="bubbles">🫧 Пузыри</button>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Цвет букв агента</span><span class="qusa-val-pill" id="qusa-agent-tc-val"></span></label>
                <div class="qusa-tc-row">
                  <div class="qusa-tc-controls" id="qusa-agent-tc-swatches"></div>
                  <div class="qusa-tc-controls">
                    <input type="color" id="qusa-agent-tc-picker" title="Выбрать любой цвет букв агента" />
                    <button type="button" class="qusa-tc-reset" id="qusa-agent-tc-reset">Авто</button>
                  </div>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Цвет моих букв (чат и ввод)</span><span class="qusa-val-pill" id="qusa-user-tc-val"></span></label>
                <div class="qusa-tc-row">
                  <div class="qusa-tc-controls" id="qusa-user-tc-swatches"></div>
                  <div class="qusa-tc-controls">
                    <input type="color" id="qusa-user-tc-picker" title="Выбрать любой цвет своих букв" />
                    <button type="button" class="qusa-tc-reset" id="qusa-user-tc-reset">Авто</button>
                  </div>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Цвет иконок интерфейса</span><span class="qusa-val-pill" id="qusa-icon-tc-val"></span></label>
                <div class="qusa-tc-row">
                  <div class="qusa-tc-controls" id="qusa-icon-tc-swatches"></div>
                  <div class="qusa-tc-controls">
                    <input type="color" id="qusa-icon-tc-picker" title="Выбрать любой цвет иконок" />
                    <button type="button" class="qusa-tc-reset" id="qusa-icon-tc-reset">Авто</button>
                  </div>
                </div>
              </div>
              <div class="qusa-field">
                <label><span>Затемнение фона</span><span class="qusa-val-pill" id="qusa-dim-val"></span></label>
                <input type="range" id="qusa-dim-range" min="0.10" max="0.92" step="0.02" />
              </div>
              <div class="qusa-field">
                <label><span>Прозрачность стекла (панели и инпут)</span><span class="qusa-val-pill" id="qusa-panel-val"></span></label>
                <input type="range" id="qusa-panel-range" min="0.10" max="0.95" step="0.02" />
              </div>
              <div class="qusa-field">
                <label><span>Прозрачность сообщений</span><span class="qusa-val-pill" id="qusa-msg-val"></span></label>
                <input type="range" id="qusa-msg-range" min="0.05" max="0.95" step="0.02" />
              </div>
              <div class="qusa-field">
                <label><span>Размытие стекла (Blur)</span><span class="qusa-val-pill" id="qusa-blur-val"></span></label>
                <input type="range" id="qusa-blur-range" min="0" max="24" step="1" />
              </div>
              <div class="qusa-field">
                <label><span>Масштаб фона</span><span class="qusa-val-pill" id="qusa-scale-val"></span></label>
                <input type="range" id="qusa-scale-range" min="1.00" max="1.45" step="0.02" />
              </div>
              <div class="qusa-field">
                <label><span>Сдвиг фона X / Y</span><span class="qusa-val-pill" id="qusa-offset-val"></span></label>
                <div style="display:flex;gap:8px;">
                  <input type="range" id="qusa-x-range" min="-15" max="15" step="1" />
                  <input type="range" id="qusa-y-range" min="-15" max="15" step="1" />
                </div>
              </div>
            </div>

            <div class="qusa-panel-group">
              <div class="qusa-row">
                <span>Живые частицы (снег / дождь / сугроб)</span>
                <input type="checkbox" id="qusa-fx-toggle" />
              </div>
              <div class="qusa-row">
                <span>Анимированная печать (буквы с анимацией)</span>
                <input type="checkbox" id="qusa-anim-typing-toggle" />
              </div>
              <div class="qusa-row">
                <span>Полный перевод интерфейса на русский</span>
                <input type="checkbox" id="qusa-ru-toggle" />
              </div>
              <div class="qusa-row">
                <span>Заменить Argon на Epsteinium</span>
                <input type="checkbox" id="qusa-epstein-toggle" />
              </div>
              <div class="qusa-row">
                <span>Визуально разблокировать Carbon</span>
                <input type="checkbox" id="qusa-carbon-toggle" />
              </div>
              <div class="qusa-row">
                <span>Скрывать аккаунт (Аккаунт 1, 2…)</span>
                <input type="checkbox" id="qusa-hide-acc-toggle" />
              </div>
              <div class="qusa-row">
                <span>Лирика в свёрнутом режиме (островок)</span>
                <input type="checkbox" id="qusa-island-lyrics-toggle" />
              </div>
              <div class="qusa-row">
                <span>Под бит (увеличение обложки везде)</span>
                <input type="checkbox" id="qusa-beat-pulse-toggle" />
              </div>
            </div>

            <div class="qusa-panel-group">
              <div class="qusa-row" style="margin-bottom:6px;padding:0;">
                <span class="qusa-section-label" style="margin:0;">🌐 Перевод размышлений («Думал»)</span>
                <input type="checkbox" id="qusa-think-tr-toggle" />
              </div>
              <div id="qusa-tr-settings-body">
                <div class="qusa-tr-grid" id="qusa-tr-grid">
                  <button type="button" class="qusa-tr-btn" data-tr-provider="google">
                    <b>Авто (Google + Яндекс)</b>
                    <small>Быстро, авто-резерв при 429</small>
                  </button>
                  <button type="button" class="qusa-tr-btn" data-tr-provider="yandex">
                    <b>Яндекс Переводчик</b>
                    <small>Без ключа и лимитов</small>
                  </button>
                  <button type="button" class="qusa-tr-btn" data-tr-provider="mymemory">
                    <b>MyMemory</b>
                    <small>Открытый API, без ключа</small>
                  </button>
                  <button type="button" class="qusa-tr-btn" data-tr-provider="deepl">
                    <b>DeepL</b>
                    <small>Точный, нужен API-ключ</small>
                  </button>
                </div>
                <div id="qusa-deepl-key-wrap" class="qusa-field">
                  <label><span>DeepL API-ключ (Free :fx или Pro)</span></label>
                  <input type="password" id="qusa-deepl-key-input" placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx:fx" />
                </div>
              </div>
            </div>
          </div>

          <div class="qusa-tab-pane" id="qusa-pane-rofl">
            <div class="qusa-section-label">😂 Рофло-обои</div>
            <div class="qusa-rofl-grid" id="qusa-rofl-grid"></div>
          </div>

          <div class="qusa-tab-pane" id="qusa-pane-models">
            <div class="qusa-panel-group" style="margin-bottom:12px;">
              <div class="qusa-row">
                <span>Полоска рассуждения как в Claude</span>
                <input type="checkbox" id="qusa-claude-effort-toggle" />
              </div>
              <div id="qusa-claude-effort-colors" style="display:none;margin:4px 0 8px;">
                <div class="qusa-color-pair-row" style="margin-top:0;">
                  <div class="qusa-color-pair-item">
                    <span>Цвет полоски</span>
                    <input type="color" id="qusa-claude-eff-color" />
                  </div>
                  <div class="qusa-color-pair-item">
                    <span>Цвет макс. уровня</span>
                    <input type="color" id="qusa-claude-eff-max-color" />
                  </div>
                </div>
              </div>
              <div class="qusa-row">
                <span>Распределить модели (Gemini / Claude)</span>
                <input type="checkbox" id="qusa-split-models-toggle" />
              </div>
            </div>
            <div class="qusa-section-label">Переименование и иконки моделей</div>
            <div id="qusa-models-rename-list"></div>

            <div class="qusa-section-label" style="margin-top:14px;">Кастомные модели</div>
            <div id="qusa-models-custom-list"></div>
          </div>
        </div>

        <div class="qusa-models-footer" id="qusa-models-footer" style="display:none;">
          <button type="button" class="qusa-btn qusa-btn-secondary" id="qusa-add-custom-model-btn">+ Добавить свою</button>
          <button type="button" class="qusa-btn qusa-btn-primary" id="qusa-apply-models-btn">Применить</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const cmModal = document.createElement('div');
    cmModal.id = 'qusa-custom-model-modal';
    cmModal.setAttribute('data-qusa-skip', '1');
    cmModal.innerHTML = `
      <div class="qusa-modal-card compact">
        <div class="qusa-modal-header">
          <div class="qusa-modal-title" id="qusa-cm-modal-title">✨ Добавить свою модель</div>
          <button class="qusa-close-btn" id="qusa-cm-close">Закрыть</button>
        </div>
        <div class="qusa-field">
          <label><span>Название модели</span></label>
          <input type="text" id="qusa-cm-name" placeholder="Например: Кодер Pro / Мой Помощник" />
        </div>
        <div class="qusa-field">
          <label><span>На какой реальной модели будет работать</span></label>
          <select id="qusa-cm-base"></select>
        </div>
        <div class="qusa-field">
          <label><span>Усилие (Effort)</span></label>
          <select id="qusa-cm-effort">
            <option value="">Без плашки усилия</option>
            <option value="Низкий">Низкий (Low)</option>
            <option value="Средний" selected>Средний (Medium)</option>
            <option value="Высокий">Высокий (High)</option>
            <option value="Макс.">Макс. (Max)</option>
          </select>
        </div>
        <div class="qusa-row" style="margin-bottom:10px;padding:4px 0;">
          <span>Поставить плашку «Новое» (New)</span>
          <input type="checkbox" id="qusa-cm-new-badge" checked />
        </div>
        <div class="qusa-field">
          <label><span>Промпт (инструкция модели)</span></label>
          <textarea id="qusa-cm-prompt" placeholder="Опиши стиль, роль и правила поведения этой модели..."></textarea>
        </div>
        <div class="qusa-modal-actions">
          <button type="button" class="qusa-btn qusa-btn-secondary" id="qusa-cm-cancel">Отмена</button>
          <button type="button" class="qusa-btn qusa-btn-primary" id="qusa-cm-submit">Добавить</button>
        </div>
      </div>
    `;
    document.body.appendChild(cmModal);

    const closeCm = () => {
      cmModal.classList.remove('open');
      editingCustomModelId = null;
    };
    cmModal.addEventListener('click', (e) => { if (e.target === cmModal) closeCm(); });
    document.getElementById('qusa-cm-close').addEventListener('click', closeCm);
    document.getElementById('qusa-cm-cancel').addEventListener('click', closeCm);

    const renderModelsTab = () => {
      const renameHost = document.getElementById('qusa-models-rename-list');
      const customHost = document.getElementById('qusa-models-custom-list');
      if (!renameHost || !customHost) return;

      renameHost.innerHTML = '';
      const models = Array.isArray(cfg.knownModels) && cfg.knownModels.length > 0 ? cfg.knownModels : DEFAULT_KNOWN_MODELS;
      const SVG_IMG_SWAP = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>';
      for (const orig of models) {
        const row = document.createElement('div');
        row.className = 'qusa-model-row';

        const iconPrev = document.createElement('div');
        iconPrev.className = 'qusa-model-icon-preview';
        const customIconUrl = cfg.modelIcons && cfg.modelIcons[orig];
        if (customIconUrl) {
          iconPrev.innerHTML = `<img src="${customIconUrl}" alt="" />`;
        } else {
          iconPrev.innerHTML = getDefaultModelFamilySvg(orig);
        }

        const lbl = document.createElement('div');
        lbl.className = 'qusa-model-orig';
        lbl.textContent = orig;
        lbl.title = orig;
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.className = 'qusa-model-input';
        inp.setAttribute('data-orig-model', orig);
        inp.placeholder = orig;
        inp.value = (cfg.modelRenames && cfg.modelRenames[orig]) || '';

        const pickIconBtn = document.createElement('button');
        pickIconBtn.type = 'button';
        pickIconBtn.className = 'qusa-icon-btn';
        pickIconBtn.title = 'Сменить иконку модели';
        pickIconBtn.innerHTML = SVG_IMG_SWAP;
        pickIconBtn.addEventListener('click', async () => {
          if (!window.qusaBridge || typeof window.qusaBridge.pickModelIcon !== 'function') return;
          pickIconBtn.disabled = true;
          try {
            const res = await window.qusaBridge.pickModelIcon();
            if (res && res.ok && res.url) {
              if (!cfg.modelIcons || typeof cfg.modelIcons !== 'object') cfg.modelIcons = {};
              cfg.modelIcons[orig] = res.url;
              saveConfig(cfg);
              renderModelsTab();
              applyModelVisuals(cfg);
            }
          } catch {
          } finally {
            pickIconBtn.disabled = false;
          }
        });

        const resetIconBtn = document.createElement('button');
        resetIconBtn.type = 'button';
        resetIconBtn.className = 'qusa-icon-btn danger';
        resetIconBtn.title = 'Вернуть стандартную иконку';
        resetIconBtn.innerHTML = SVG_TRASH;
        resetIconBtn.style.opacity = customIconUrl ? '1' : '0.32';
        resetIconBtn.disabled = !customIconUrl;
        resetIconBtn.addEventListener('click', () => {
          if (cfg.modelIcons && cfg.modelIcons[orig]) {
            delete cfg.modelIcons[orig];
            saveConfig(cfg);
            renderModelsTab();
            applyModelVisuals(cfg);
          }
        });

        row.appendChild(iconPrev);
        row.appendChild(lbl);
        row.appendChild(inp);
        row.appendChild(pickIconBtn);
        row.appendChild(resetIconBtn);
        renameHost.appendChild(row);
      }

      customHost.innerHTML = '';
      if (!cfg.customModels || cfg.customModels.length === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:12px;color:#94a3b8;padding:6px 4px;';
        empty.textContent = 'Пока нет кастомных моделей. Нажми «+ Добавить свою» ниже.';
        customHost.appendChild(empty);
      } else {
        for (const cm of cfg.customModels) {
          const row = document.createElement('div');
          row.className = 'qusa-custom-row';
          const info = document.createElement('div');
          info.className = 'qusa-custom-info';
          const nm = document.createElement('div');
          nm.className = 'qusa-custom-name';
          nm.textContent = cm.name;
          const sub = document.createElement('div');
          sub.className = 'qusa-custom-sub';
          const effTxt = cm.effort !== undefined ? (cm.effort ? ` · ${cm.effort}` : '') : ' · Средний';
          const newTxt = cm.showNewBadge ? ' · [Новое]' : '';
          sub.textContent = `База: ${getDisplayModelName(cm.baseModel, cfg)}${effTxt}${newTxt}${cm.prompt ? ' · промпт задан' : ''}`;
          info.appendChild(nm);
          info.appendChild(sub);

          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'qusa-icon-btn';
          editBtn.title = 'Редактировать';
          editBtn.innerHTML = SVG_PENCIL;
          editBtn.addEventListener('click', () => openCustomModelModal(cfg, cm));

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'qusa-icon-btn danger';
          delBtn.title = 'Удалить';
          delBtn.innerHTML = SVG_TRASH;
          delBtn.addEventListener('click', () => {
            cfg.customModels = cfg.customModels.filter((x) => x.id !== cm.id);
            if (cfg.activeCustomModelId === cm.id) cfg.activeCustomModelId = null;
            saveConfig(cfg);
            renderModelsTab();
            syncModelDropdowns(cfg);
            syncActiveCustomLabel(cfg);
          });

          row.appendChild(info);
          row.appendChild(editBtn);
          row.appendChild(delBtn);
          customHost.appendChild(row);
        }
      }
    };
    window.__qusaRenderModelsTab = renderModelsTab;

    document.getElementById('qusa-cm-submit').addEventListener('click', () => {
      const nameVal = (document.getElementById('qusa-cm-name').value || '').trim();
      const baseVal = document.getElementById('qusa-cm-base').value || DEFAULT_KNOWN_MODELS[0];
      const effortEl = document.getElementById('qusa-cm-effort');
      const effortVal = effortEl ? effortEl.value : 'Средний';
      const newBadgeEl = document.getElementById('qusa-cm-new-badge');
      const showNewBadge = newBadgeEl ? Boolean(newBadgeEl.checked) : false;
      const promptVal = (document.getElementById('qusa-cm-prompt').value || '').trim();
      if (!nameVal) {
        document.getElementById('qusa-cm-name').focus();
        return;
      }
      if (!Array.isArray(cfg.customModels)) cfg.customModels = [];
      if (editingCustomModelId) {
        const target = cfg.customModels.find((m) => m.id === editingCustomModelId);
        if (target) {
          target.name = nameVal;
          target.baseModel = baseVal;
          target.effort = effortVal;
          target.showNewBadge = showNewBadge;
          target.prompt = promptVal;
        }
      } else {
        cfg.customModels.push({
          id: 'cm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          name: nameVal,
          baseModel: baseVal,
          effort: effortVal,
          showNewBadge: showNewBadge,
          prompt: promptVal,
        });
      }
      saveConfig(cfg);
      closeCm();
      renderModelsTab();
      syncModelDropdowns(cfg);
      syncActiveCustomLabel(cfg);
    });

    document.getElementById('qusa-add-custom-model-btn').addEventListener('click', () => {
      openCustomModelModal(cfg, null);
    });

    const applyBtn = document.getElementById('qusa-apply-models-btn');
    applyBtn.addEventListener('click', () => {
      const inputs = document.querySelectorAll('#qusa-models-rename-list .qusa-model-input');
      const nextRenames = {};
      for (const inp of inputs) {
        const orig = inp.getAttribute('data-orig-model');
        const val = (inp.value || '').trim();
        if (orig && val && val !== orig) {
          nextRenames[orig] = val;
        }
      }
      cfg.modelRenames = nextRenames;
      saveConfig(cfg);
      applyModelVisuals(cfg);
      syncModelDropdowns(cfg);
      syncActiveCustomLabel(cfg);
      renderModelsTab();
      const prevTxt = applyBtn.textContent;
      applyBtn.textContent = 'Применено ✓';
      setTimeout(() => { applyBtn.textContent = prevTxt; }, 1100);
    });

    const switchTab = (tab) => {
      const btns = modal.querySelectorAll('.qusa-tab-btn');
      for (const b of btns) {
        b.classList.toggle('active', b.getAttribute('data-qusa-tab') === tab);
      }
      document.getElementById('qusa-pane-appearance').classList.toggle('active', tab === 'appearance');
      const roflPane = document.getElementById('qusa-pane-rofl');
      if (roflPane) roflPane.classList.toggle('active', tab === 'rofl');
      document.getElementById('qusa-pane-models').classList.toggle('active', tab === 'models');
      document.getElementById('qusa-models-footer').style.display = tab === 'models' ? 'flex' : 'none';
      if (tab === 'models') renderModelsTab();
      if (tab === 'rofl') renderGrid();
    };
    window.__qusaSwitchTab = switchTab;

    for (const b of modal.querySelectorAll('.qusa-tab-btn')) {
      b.addEventListener('click', () => switchTab(b.getAttribute('data-qusa-tab')));
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.getElementById('qusa-modal-close').addEventListener('click', () => {
      modal.classList.remove('open');
    });

    const urlInput = document.getElementById('qusa-custom-url');
    const dimRange = document.getElementById('qusa-dim-range');
    const panelRange = document.getElementById('qusa-panel-range');
    const msgRange = document.getElementById('qusa-msg-range');
    const blurRange = document.getElementById('qusa-blur-range');
    const scaleRange = document.getElementById('qusa-scale-range');
    const xRange = document.getElementById('qusa-x-range');
    const yRange = document.getElementById('qusa-y-range');
    const ruToggle = document.getElementById('qusa-ru-toggle');
    const langSwitch = document.getElementById('qusa-lang-switch');
    const applyLangSwitchUI = (isRu) => {
      if (ruToggle) ruToggle.checked = Boolean(isRu);
      if (langSwitch) {
        langSwitch.querySelectorAll('.qusa-lang-btn').forEach((b) => {
          const active = (b.getAttribute('data-lang') === 'ru') === Boolean(isRu);
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
      const titleEl = document.getElementById('qusa-modal-title-text');
      if (titleEl) titleEl.textContent = isRu ? '🎨 Стиль Antigravity' : '🎨 Antigravity Style';
      const closeEl = document.getElementById('qusa-modal-close');
      if (closeEl) closeEl.textContent = isRu ? 'Закрыть' : 'Close';
      const tabApp = modal.querySelector('.qusa-tab-btn[data-qusa-tab="appearance"]');
      if (tabApp) tabApp.textContent = isRu ? 'Оформление' : 'Appearance';
      const tabRofl = modal.querySelector('.qusa-tab-btn[data-qusa-tab="rofl"]');
      if (tabRofl) tabRofl.textContent = isRu ? '😂 Рофло-обои' : '😂 Meme Wallpapers';
      const tabMod = modal.querySelector('.qusa-tab-btn[data-qusa-tab="models"]');
      if (tabMod) tabMod.textContent = isRu ? 'Модели' : 'Models';
      const sideBtnSpan = document.querySelector('#qusa-theme-btn span');
      if (sideBtnSpan) sideBtnSpan.textContent = isRu ? 'Стиль' : 'Style';
    };
    const setUiLanguage = (isRu) => {
      cfg.ruEnabled = Boolean(isRu);
      saveConfig(cfg);
      applyLangSwitchUI(cfg.ruEnabled);
      if (cfg.ruEnabled) {
        translateTree(document.body, cfg);
      } else {
        restoreTreeToEnglish(document.body);
      }
    };
    const fxToggle = document.getElementById('qusa-fx-toggle');
    const epsteinToggle = document.getElementById('qusa-epstein-toggle');
    const carbonToggle = document.getElementById('qusa-carbon-toggle');

    const curTheme = getTheme(cfg);
    const curScale = cfg.bgScale ?? curTheme.defaultScale ?? 1.0;
    const curX = cfg.bgOffsetX ?? curTheme.defaultOffsetX ?? 0;
    const curY = cfg.bgOffsetY ?? curTheme.defaultOffsetY ?? 0;

    urlInput.value = cfg.customUrl || '';
    dimRange.value = String(cfg.dimOpacity);
    panelRange.value = String(cfg.panelAlpha ?? 0.68);
    msgRange.value = String(cfg.msgAlpha ?? 0.45);
    blurRange.value = String(cfg.blurPx);
    scaleRange.value = String(curScale);
    xRange.value = String(curX);
    yRange.value = String(curY);
    applyLangSwitchUI(Boolean(cfg.ruEnabled));
    fxToggle.checked = Boolean(cfg.fxEnabled);
    epsteinToggle.checked = Boolean(cfg.epsteiniumMode);
    carbonToggle.checked = Boolean(cfg.carbonVisual);
    document.getElementById('qusa-dim-val').textContent = `${Math.round(cfg.dimOpacity * 100)}%`;
    document.getElementById('qusa-panel-val').textContent = `${Math.round((cfg.panelAlpha ?? 0.68) * 100)}%`;
    document.getElementById('qusa-msg-val').textContent = `${Math.round((cfg.msgAlpha ?? 0.45) * 100)}%`;
    document.getElementById('qusa-blur-val').textContent = `${cfg.blurPx}px`;
    document.getElementById('qusa-scale-val').textContent = `${Math.round(curScale * 100)}%`;
    document.getElementById('qusa-offset-val').textContent = `${curX}% / ${curY}%`;

    const gcBox = document.getElementById('qusa-glass-color-box');
    const gcCustomControls = document.getElementById('qusa-gc-custom-controls');
    const gcModeBadge = document.getElementById('qusa-gc-mode-badge');
    const gcBgPicker = document.getElementById('qusa-gc-bg-picker');
    const gcAccentPicker = document.getElementById('qusa-gc-accent-picker');
    const gcSwatches = document.getElementById('qusa-gc-swatches');

    const GLASS_PRESET_SWATCHES = [
      { bg: '#0c1220', acc: '#60a5fa', label: 'Сапфир' },
      { bg: '#160d24', acc: '#c084fc', label: 'Аметист' },
      { bg: '#091a16', acc: '#34d399', label: 'Изумруд' },
      { bg: '#1c0f14', acc: '#f43f5e', label: 'Рубин' },
      { bg: '#1a140c', acc: '#fbbf24', label: 'Янтарь' },
      { bg: '#0d0e12', acc: '#e2e8f0', label: 'Графит' },
    ];

    const syncGlassColorUI = () => {
      const isCleanGlass = cfg.themeId === 'minimal-glass';
      if (gcBox) gcBox.classList.toggle('visible', isCleanGlass);
      const mode = cfg.glassColorMode || 'google';
      if (gcModeBadge) gcModeBadge.textContent = mode === 'custom' ? 'Свой цвет' : 'По теме Google';
      if (gcCustomControls) gcCustomControls.classList.toggle('visible', mode === 'custom');
      modal.querySelectorAll('.qusa-gc-mode-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-gc-mode') === mode);
      });
      if (gcBgPicker) gcBgPicker.value = cfg.glassCustomBg || '#101828';
      if (gcAccentPicker) gcAccentPicker.value = cfg.glassCustomAccent || '#60a5fa';
    };

    if (gcSwatches) {
      gcSwatches.innerHTML = '';
      for (const sw of GLASS_PRESET_SWATCHES) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'qusa-gc-dot';
        dot.title = sw.label;
        dot.style.background = `linear-gradient(135deg, ${sw.acc}, ${sw.bg})`;
        dot.addEventListener('click', () => {
          cfg.glassColorMode = 'custom';
          cfg.glassCustomBg = sw.bg;
          cfg.glassCustomAccent = sw.acc;
          saveConfig(cfg);
          syncGlassColorUI();
          injectStyles(cfg);
          updateBackgroundLayer(cfg);
          renderGrid();
        });
        gcSwatches.appendChild(dot);
      }
    }

    modal.querySelectorAll('.qusa-gc-mode-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.glassColorMode = b.getAttribute('data-gc-mode') || 'google';
        saveConfig(cfg);
        syncGlassColorUI();
        injectStyles(cfg);
        updateBackgroundLayer(cfg);
        renderGrid();
      });
    });

    if (gcBgPicker) {
      gcBgPicker.addEventListener('input', () => {
        cfg.glassColorMode = 'custom';
        cfg.glassCustomBg = gcBgPicker.value;
        saveConfig(cfg);
        injectStyles(cfg);
        updateBackgroundLayer(cfg);
      });
    }
    if (gcAccentPicker) {
      gcAccentPicker.addEventListener('input', () => {
        cfg.glassColorMode = 'custom';
        cfg.glassCustomAccent = gcAccentPicker.value;
        saveConfig(cfg);
        injectStyles(cfg);
        updateBackgroundLayer(cfg);
        renderGrid();
      });
    }

    const renderGrid = () => {
      const grid = document.getElementById('qusa-theme-grid');
      const roflGrid = document.getElementById('qusa-rofl-grid');
      const selectPresetTheme = (t) => {
        cfg.themeId = t.id;
        // Clear custom wallpaper & custom weather override when selecting a preset theme so the theme's native background + FX activate cleanly!
        if (cfg.customUrl) {
          cfg.customUrl = '';
          cfg.customBgName = '';
          if (urlInput) urlInput.value = '';
          if (typeof syncCustomBgUI === 'function') syncCustomBgUI();
        }
        cfg.fxOverride = 'auto';
        if (t.fx && t.fx !== 'none') {
          cfg.fxEnabled = true;
          if (fxToggle) fxToggle.checked = true;
        }
        if (typeof syncFxOverrideUI === 'function') syncFxOverrideUI();
        saveConfig(cfg);
        syncGlassColorUI();
        injectStyles(cfg);
        updateBackgroundLayer(cfg);
        updateComposerWidgets(cfg);
        renderGrid();
      };

      if (grid) {
        grid.innerHTML = '';
        for (const t of THEMES) {
          if (t.category === 'rofl') continue;
          const resolved = t.id === 'minimal-glass' ? getTheme({ ...cfg, themeId: 'minimal-glass' }) : t;
          const card = document.createElement('div');
          card.className = 'qusa-theme-item' + (cfg.themeId === t.id ? ' active' : '');
          card.innerHTML = `
            <div class="qusa-theme-swatch" style="background:${resolved.fallbackGradient};--swatch-accent:${resolved.accent}"></div>
            <div class="qusa-theme-meta">
              <div class="qusa-theme-name" style="color:${resolved.accent}">${t.name}</div>
              <div class="qusa-theme-desc">${t.desc}</div>
            </div>
          `;
          card.addEventListener('click', () => selectPresetTheme(t));
          grid.appendChild(card);
        }
      }

      if (roflGrid) {
        roflGrid.innerHTML = '';
        for (const t of THEMES) {
          if (t.category !== 'rofl') continue;
          const card = document.createElement('div');
          card.className = 'qusa-rofl-card' + (cfg.themeId === t.id ? ' active' : '');
          card.innerHTML = `
            <div class="qusa-rofl-thumb" style="background-image:url('${t.bgUrl}'), ${t.fallbackGradient}"></div>
            <div class="qusa-rofl-meta">
              <div class="qusa-theme-name" style="color:${t.accent}">${t.name}</div>
              <div class="qusa-theme-desc">${t.desc}</div>
            </div>
          `;
          card.addEventListener('click', () => selectPresetTheme(t));
          roflGrid.appendChild(card);
        }
      }
      syncGlassColorUI();
    };
    renderGrid();

    const bgPickBtn = document.getElementById('qusa-bg-pick-btn');
    const bgClearBtn = document.getElementById('qusa-bg-clear-btn');
    const bgFileBadge = document.getElementById('qusa-bg-file-badge');
    const syncCustomBgUI = () => {
      const hasCustom = Boolean(cfg.customUrl && cfg.customUrl.trim());
      if (bgClearBtn) bgClearBtn.style.display = hasCustom ? 'inline-flex' : 'none';
      if (bgFileBadge) {
        if (hasCustom && cfg.customUrl.startsWith('agy-theme://local/')) {
          bgFileBadge.textContent = `Выбран файл: ${cfg.customBgName || decodeURIComponent(cfg.customUrl.split('/').pop() || '')}`;
          bgFileBadge.style.display = 'block';
        } else {
          bgFileBadge.style.display = 'none';
        }
      }
    };
    const syncFxOverrideUI = () => {
      const curOv = cfg.fxOverride || 'auto';
      modal.querySelectorAll('.qusa-fx-ov-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-fx-ov') === curOv);
      });
    };
    syncCustomBgUI();
    syncFxOverrideUI();

    // --- Menu Style (Liquid Glass vs Gradient), Composer FX, Snowdrift Style, Claude Effort Bar & Split Models handlers ---
    const menuGradControls = document.getElementById('qusa-menu-grad-controls');
    const menuGrad1Picker = document.getElementById('qusa-menu-grad1-picker');
    const menuGrad2Picker = document.getElementById('qusa-menu-grad2-picker');
    const syncMenuStyleUI = () => {
      const ms = cfg.menuStyle === 'gradient' ? 'gradient' : 'glass';
      modal.querySelectorAll('#qusa-menu-style-seg .qusa-seg-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-menu-style') === ms);
      });
      if (menuGradControls) menuGradControls.style.display = ms === 'gradient' ? 'block' : 'none';
      if (menuGrad1Picker) menuGrad1Picker.value = cfg.menuGradColor1 || '#1a2744';
      if (menuGrad2Picker) menuGrad2Picker.value = cfg.menuGradColor2 || '#0b1120';
    };
    modal.querySelectorAll('#qusa-menu-style-seg .qusa-seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.menuStyle = b.getAttribute('data-menu-style') === 'gradient' ? 'gradient' : 'glass';
        saveConfig(cfg);
        syncMenuStyleUI();
        injectStyles(cfg);
      });
    });
    if (menuGrad1Picker) {
      menuGrad1Picker.addEventListener('input', () => {
        cfg.menuGradColor1 = menuGrad1Picker.value;
        saveConfig(cfg);
        injectStyles(cfg);
      });
    }
    if (menuGrad2Picker) {
      menuGrad2Picker.addEventListener('input', () => {
        cfg.menuGradColor2 = menuGrad2Picker.value;
        saveConfig(cfg);
        injectStyles(cfg);
      });
    }
    syncMenuStyleUI();

    const syncComposerFxUI = () => {
      const fx = cfg.composerFx || 'rainbow-cursor';
      modal.querySelectorAll('#qusa-composer-fx-grid .qusa-seg-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-comp-fx') === fx);
      });
    };
    modal.querySelectorAll('#qusa-composer-fx-grid .qusa-seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.composerFx = b.getAttribute('data-comp-fx') || 'none';
        saveConfig(cfg);
        syncComposerFxUI();

    const syncEmptyCapsuleFxUI = () => {
      const efx = cfg.emptyCapsuleFx || 'ice';
      modal.querySelectorAll('#qusa-empty-capsule-fx-grid .qusa-seg-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-empty-fx') === efx);
      });
    };
    modal.querySelectorAll('#qusa-empty-capsule-fx-grid .qusa-seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.emptyCapsuleFx = b.getAttribute('data-empty-fx') || 'none';
        saveConfig(cfg);
        syncEmptyCapsuleFxUI();
        updateEmptyCapsuleFx(findComposerCard(), cfg);
      });
    });
    syncEmptyCapsuleFxUI();
        injectStyles(cfg);
      });
    });
    syncComposerFxUI();

    const syncEmptyCapsuleFxUI = () => {
      const efx = cfg.emptyCapsuleFx || 'ice';
      modal.querySelectorAll('#qusa-empty-capsule-fx-grid .qusa-seg-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-empty-fx') === efx);
      });
    };
    modal.querySelectorAll('#qusa-empty-capsule-fx-grid .qusa-seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.emptyCapsuleFx = b.getAttribute('data-empty-fx') || 'none';
        saveConfig(cfg);
        syncEmptyCapsuleFxUI();
        updateEmptyCapsuleFx(findComposerCard(), cfg);
      });
    });
    syncEmptyCapsuleFxUI();

    const snowCustomControls = document.getElementById('qusa-snowdrift-custom-controls');
    const snowColorPicker = document.getElementById('qusa-snowdrift-color-picker');
    const snowImgPickBtn = document.getElementById('qusa-snowdrift-img-pick');
    const snowImgClearBtn = document.getElementById('qusa-snowdrift-img-clear');
    const syncSnowdriftUI = () => {
      const ss = cfg.snowdriftStyle || 'google';
      modal.querySelectorAll('#qusa-snowdrift-style-seg .qusa-seg-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-snow-style') === ss);
      });
      if (snowCustomControls) snowCustomControls.style.display = ss === 'custom' ? 'block' : 'none';
      if (snowColorPicker) snowColorPicker.value = cfg.snowdriftColor || '#e0f2fe';
      if (snowImgClearBtn) snowImgClearBtn.style.display = (cfg.snowdriftImgUrl && cfg.snowdriftImgUrl.trim()) ? 'inline-flex' : 'none';
    };
    modal.querySelectorAll('#qusa-snowdrift-style-seg .qusa-seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.snowdriftStyle = b.getAttribute('data-snow-style') || 'google';
        saveConfig(cfg);
        syncSnowdriftUI();
        renderSnowdriftCanvas(cfg);
        updateComposerWidgets(cfg);
      });
    });
    if (snowColorPicker) {
      snowColorPicker.addEventListener('input', () => {
        cfg.snowdriftStyle = 'custom';
        cfg.snowdriftColor = snowColorPicker.value;
        saveConfig(cfg);
        syncSnowdriftUI();
        renderSnowdriftCanvas(cfg);
      });
    }
    if (snowImgPickBtn) {
      snowImgPickBtn.addEventListener('click', async () => {
        if (!window.qusaBridge || typeof window.qusaBridge.pickSnowdriftImg !== 'function') return;
        snowImgPickBtn.disabled = true;
        try {
          const res = await window.qusaBridge.pickSnowdriftImg();
          if (res && res.ok && res.url) {
            cfg.snowdriftStyle = 'custom';
            cfg.snowdriftImgUrl = res.url;
            saveConfig(cfg);
            syncSnowdriftUI();
            updateComposerWidgets(cfg);
            renderSnowdriftCanvas(cfg);
          }
        } catch {
        } finally {
          snowImgPickBtn.disabled = false;
        }
      });
    }
    if (snowImgClearBtn) {
      snowImgClearBtn.addEventListener('click', () => {
        cfg.snowdriftImgUrl = '';
        saveConfig(cfg);
        syncSnowdriftUI();
        updateComposerWidgets(cfg);
        renderSnowdriftCanvas(cfg);
      });
    }
    syncSnowdriftUI();

    const claudeEffToggle = document.getElementById('qusa-claude-effort-toggle');
    const claudeEffColors = document.getElementById('qusa-claude-effort-colors');
    const claudeEffColorPicker = document.getElementById('qusa-claude-eff-color');
    const claudeEffMaxPicker = document.getElementById('qusa-claude-eff-max-color');
    const splitModelsToggle = document.getElementById('qusa-split-models-toggle');
    const syncModelBehaviorUI = () => {
      if (claudeEffToggle) claudeEffToggle.checked = Boolean(cfg.claudeEffortBar);
      if (claudeEffColors) claudeEffColors.style.display = cfg.claudeEffortBar ? 'block' : 'none';
      if (claudeEffColorPicker) claudeEffColorPicker.value = cfg.claudeEffortColor || '#3b82f6';
      if (claudeEffMaxPicker) claudeEffMaxPicker.value = cfg.claudeEffortMaxColor || '#a855f7';
      if (splitModelsToggle) splitModelsToggle.checked = Boolean(cfg.splitModels);
      if (document.body) {
        document.body.setAttribute('data-qusa-claude-effort-on', cfg.claudeEffortBar ? '1' : '0');
      }
    };
    if (claudeEffToggle) {
      claudeEffToggle.addEventListener('change', () => {
        cfg.claudeEffortBar = claudeEffToggle.checked;
        saveConfig(cfg);
        syncModelBehaviorUI();
        injectStyles(cfg);
        syncModelDropdowns(cfg);
      });
    }
    if (claudeEffColorPicker) {
      claudeEffColorPicker.addEventListener('input', () => {
        cfg.claudeEffortColor = claudeEffColorPicker.value;
        saveConfig(cfg);
        injectStyles(cfg);
      });
    }
    if (claudeEffMaxPicker) {
      claudeEffMaxPicker.addEventListener('input', () => {
        cfg.claudeEffortMaxColor = claudeEffMaxPicker.value;
        saveConfig(cfg);
        injectStyles(cfg);
      });
    }
    if (splitModelsToggle) {
      splitModelsToggle.addEventListener('change', () => {
        cfg.splitModels = splitModelsToggle.checked;
        saveConfig(cfg);
        syncModelDropdowns(cfg);
      });
    }
    syncModelBehaviorUI();

    urlInput.addEventListener('change', () => {
      cfg.customUrl = urlInput.value.trim();
      if (!cfg.customUrl.startsWith('agy-theme://local/')) cfg.customBgName = '';
      saveConfig(cfg);
      syncCustomBgUI();
      updateBackgroundLayer(cfg);
    });

    if (bgPickBtn) {
      bgPickBtn.addEventListener('click', async () => {
        if (!window.qusaBridge || typeof window.qusaBridge.pickBg !== 'function') return;
        const origLabel = bgPickBtn.textContent;
        bgPickBtn.textContent = '⏳ Выбор файла…';
        bgPickBtn.disabled = true;
        try {
          const res = await window.qusaBridge.pickBg();
          if (res && res.ok && res.url) {
            cfg.customUrl = res.url;
            cfg.customBgName = res.name || res.fileName || '';
            urlInput.value = res.url;
            saveConfig(cfg);
            syncCustomBgUI();
            updateBackgroundLayer(cfg);
            startCanvasFx(getTheme(cfg), cfg);
          }
        } catch {
        } finally {
          bgPickBtn.textContent = origLabel;
          bgPickBtn.disabled = false;
        }
      });
    }

    if (bgClearBtn) {
      bgClearBtn.addEventListener('click', () => {
        cfg.customUrl = '';
        cfg.customBgName = '';
        urlInput.value = '';
        saveConfig(cfg);
        syncCustomBgUI();
        updateBackgroundLayer(cfg);
      });
    }

    modal.querySelectorAll('.qusa-fx-ov-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const nextOv = b.getAttribute('data-fx-ov') || 'auto';
        cfg.fxOverride = nextOv;
        if (nextOv === 'rain' || nextOv === 'snow' || nextOv === 'bubbles') {
          cfg.fxEnabled = true;
          fxToggle.checked = true;
        } else if (nextOv === 'none') {
          cfg.fxEnabled = false;
          fxToggle.checked = false;
        }
        saveConfig(cfg);
        syncFxOverrideUI();
        startCanvasFx(getTheme(cfg), cfg);
        updateComposerWidgets(cfg);
      });
    });

    // Agent & User custom chat text color pickers
    const setupTextColorPicker = (cfgKey, pickerId, resetId, valId, swatchesId, presets) => {
      const picker = document.getElementById(pickerId);
      const resetBtn = document.getElementById(resetId);
      const valEl = document.getElementById(valId);
      const swHost = document.getElementById(swatchesId);
      const syncUi = () => {
        const cur = cfg[cfgKey] || '';
        if (picker) picker.value = cur || '#f8fafc';
        if (valEl) valEl.textContent = cur ? cur.toUpperCase() : 'Авто';
      };
      if (swHost) {
        swHost.innerHTML = '';
        for (const hex of presets) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'qusa-tc-swatch';
          btn.style.background = hex;
          btn.title = hex;
          btn.addEventListener('click', () => {
            cfg[cfgKey] = hex;
            saveConfig(cfg);
            syncUi();
            injectStyles(cfg);
            if (cfgKey === 'agentTextColor') tagAgentTextBlocks();
          });
          swHost.appendChild(btn);
        }
      }
      if (picker) {
        picker.addEventListener('input', () => {
          cfg[cfgKey] = picker.value;
          saveConfig(cfg);
          syncUi();
          injectStyles(cfg);
          if (cfgKey === 'agentTextColor') tagAgentTextBlocks();
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          cfg[cfgKey] = '';
          saveConfig(cfg);
          syncUi();
          injectStyles(cfg);
        });
      }
      syncUi();
    };
    setupTextColorPicker('agentTextColor', 'qusa-agent-tc-picker', 'qusa-agent-tc-reset', 'qusa-agent-tc-val', 'qusa-agent-tc-swatches', ['#ffffff', '#fef08a', '#67e8f9', '#6ee7b7', '#1e293b', '#020617']);
    setupTextColorPicker('userTextColor', 'qusa-user-tc-picker', 'qusa-user-tc-reset', 'qusa-user-tc-val', 'qusa-user-tc-swatches', ['#ffffff', '#7dd3fc', '#fde047', '#fbcfe8', '#a7f3d0', '#0f172a']);
    setupTextColorPicker('iconColor', 'qusa-icon-tc-picker', 'qusa-icon-tc-reset', 'qusa-icon-tc-val', 'qusa-icon-tc-swatches', ['#ffffff', '#7dd3fc', '#fde047', '#6ee7b7', '#f472b6', '#0f172a']);

    dimRange.addEventListener('input', () => {
      cfg.dimOpacity = parseFloat(dimRange.value);
      document.getElementById('qusa-dim-val').textContent = `${Math.round(cfg.dimOpacity * 100)}%`;
      saveConfig(cfg);
      injectStyles(cfg);
    });

    panelRange.addEventListener('input', () => {
      cfg.panelAlpha = parseFloat(panelRange.value);
      document.getElementById('qusa-panel-val').textContent = `${Math.round(cfg.panelAlpha * 100)}%`;
      saveConfig(cfg);
      injectStyles(cfg);
    });

    msgRange.addEventListener('input', () => {
      cfg.msgAlpha = parseFloat(msgRange.value);
      document.getElementById('qusa-msg-val').textContent = `${Math.round(cfg.msgAlpha * 100)}%`;
      saveConfig(cfg);
      injectStyles(cfg);
    });

    blurRange.addEventListener('input', () => {
      cfg.blurPx = parseInt(blurRange.value, 10);
      document.getElementById('qusa-blur-val').textContent = `${cfg.blurPx}px`;
      saveConfig(cfg);
      injectStyles(cfg);
    });

    scaleRange.addEventListener('input', () => {
      cfg.bgScale = parseFloat(scaleRange.value);
      document.getElementById('qusa-scale-val').textContent = `${Math.round(cfg.bgScale * 100)}%`;
      saveConfig(cfg);
      injectStyles(cfg);
    });

    const updateOffset = () => {
      cfg.bgOffsetX = parseInt(xRange.value, 10);
      cfg.bgOffsetY = parseInt(yRange.value, 10);
      document.getElementById('qusa-offset-val').textContent = `${cfg.bgOffsetX}% / ${cfg.bgOffsetY}%`;
      saveConfig(cfg);
      injectStyles(cfg);
    };
    xRange.addEventListener('input', updateOffset);
    yRange.addEventListener('input', updateOffset);

    ruToggle.addEventListener('change', () => {
      setUiLanguage(ruToggle.checked);
    });
    if (langSwitch) {
      langSwitch.querySelectorAll('.qusa-lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          setUiLanguage(btn.getAttribute('data-lang') === 'ru');
        });
      });
    }

    fxToggle.addEventListener('change', () => {
      cfg.fxEnabled = fxToggle.checked;
      if (cfg.fxEnabled && cfg.fxOverride === 'none') {
        cfg.fxOverride = 'auto';
      } else if (!cfg.fxEnabled && (cfg.fxOverride === 'rain' || cfg.fxOverride === 'snow' || cfg.fxOverride === 'bubbles')) {
        cfg.fxOverride = 'none';
      }
      saveConfig(cfg);
      syncFxOverrideUI();
      startCanvasFx(getTheme(cfg), cfg);
      updateComposerWidgets(cfg);
    });

    epsteinToggle.addEventListener('change', () => {
      cfg.epsteiniumMode = epsteinToggle.checked;
      saveConfig(cfg);
      applyModelVisuals(cfg);
    });

    carbonToggle.addEventListener('change', () => {
      cfg.carbonVisual = carbonToggle.checked;
      saveConfig(cfg);
      applyModelVisuals(cfg);
    });

    const animTypingToggle = document.getElementById('qusa-anim-typing-toggle');
    if (animTypingToggle) {
      animTypingToggle.checked = cfg.animatedTypingEnabled !== false;
      animTypingToggle.addEventListener('change', () => {
        cfg.animatedTypingEnabled = animTypingToggle.checked;
        saveConfig(cfg);
      });
    }

    const hideAccToggle = document.getElementById('qusa-hide-acc-toggle');
    if (hideAccToggle) {
      hideAccToggle.checked = Boolean(cfg.hideAccountNames);
      hideAccToggle.addEventListener('change', () => {
        cfg.hideAccountNames = hideAccToggle.checked;
        saveConfig(cfg);
        updateAccountsButtonUI();
        closeAccountsPopover();
      });
    }

    const islandLyricsToggle = document.getElementById('qusa-island-lyrics-toggle');
    if (islandLyricsToggle) {
      islandLyricsToggle.checked = Boolean(cfg.islandLyricsEnabled);
      islandLyricsToggle.addEventListener('change', () => {
        cfg.islandLyricsEnabled = islandLyricsToggle.checked;
        saveConfig(cfg);
        if (typeof window.__qusaRefreshMusicIslandText === 'function') {
          window.__qusaRefreshMusicIslandText();
        }
      });
    }

    const beatPulseToggle = document.getElementById('qusa-beat-pulse-toggle');
    if (beatPulseToggle) {
      beatPulseToggle.checked = cfg.coverBeatPulse !== false;
      beatPulseToggle.addEventListener('change', () => {
        cfg.coverBeatPulse = beatPulseToggle.checked;
        saveConfig(cfg);
      });
    }

    const thinkTrToggle = document.getElementById('qusa-think-tr-toggle');
    const trSettingsBody = document.getElementById('qusa-tr-settings-body');
    const deeplKeyWrap = document.getElementById('qusa-deepl-key-wrap');
    const deeplKeyInput = document.getElementById('qusa-deepl-key-input');
    const syncTranslatorUI = () => {
      const enabled = cfg.thoughtTranslateEnabled !== false;
      if (thinkTrToggle) thinkTrToggle.checked = enabled;
      if (trSettingsBody) {
        trSettingsBody.style.opacity = enabled ? '1' : '0.45';
        trSettingsBody.style.pointerEvents = enabled ? 'auto' : 'none';
      }
      const prov = cfg.translatorProvider || 'google';
      modal.querySelectorAll('.qusa-tr-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-tr-provider') === prov);
      });
      if (deeplKeyWrap) deeplKeyWrap.classList.toggle('visible', prov === 'deepl');
      if (deeplKeyInput && deeplKeyInput.value !== (cfg.deeplApiKey || '')) {
        deeplKeyInput.value = cfg.deeplApiKey || '';
      }
    };
    if (thinkTrToggle) {
      thinkTrToggle.addEventListener('change', () => {
        cfg.thoughtTranslateEnabled = thinkTrToggle.checked;
        saveConfig(cfg);
        syncTranslatorUI();
        syncThoughtTranslateButtons(cfg);
      });
    }
    modal.querySelectorAll('.qusa-tr-btn').forEach((b) => {
      b.addEventListener('click', () => {
        cfg.translatorProvider = b.getAttribute('data-tr-provider') || 'google';
        saveConfig(cfg);
        syncTranslatorUI();
      });
    });
    if (deeplKeyInput) {
      deeplKeyInput.addEventListener('input', () => {
        cfg.deeplApiKey = deeplKeyInput.value.trim();
        saveConfig(cfg);
      });
    }
    syncTranslatorUI();
  }
}

function shouldSkipTranslation(el) {
  if (!el) return true;
  if (el.closest && el.closest('pre, code, .prose, [contenteditable="true"], [data-lexical-editor], [data-qusa-skip], #qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-sidebar-style-btn, #qusa-sidebar-pets-btn, #qusa-win-controls, #qusa-model-status-badge, #qusa-send-ctx-wrap, #qusa-ctx-popover, #qusa-composer-pet, #qusa-snowdrift, #qusa-music-island, #qusa-music-popover, .qusa-error-solution-card, .qusa-native-custom-model, .qusa-limit-spent, .qusa-think-tr-btn, .qusa-font-add-opt, .qusa-font-saved-opt, .qusa-font-inline-btn')) {
    return true;
  }
  return false;
}

const SLASH_DESC_RULES = [
  [/Ask a quick question without interrupting/i, 'Быстрый вопрос без прерывания основного диалога'],
  [/Run until the specified goal is completely finished/i, 'Работать, пока цель не будет полностью достигнута'],
  [/long-running task|until the goal is fully achieved|extra thorough/i, 'Долгий автономный режим: не остановится, пока цель не достигнута'],
  [/compact.*context|summarize.*context|free up.*context/i, 'Сжать и суммировать контекст, чтобы освободить память'],
  [/recurring schedule|one-time timer|scheduled background/i, 'Запланировать повторяющуюся задачу или таймер'],
  [/Invoke a browser agent for web tasks/i, 'Запустить браузерного агента для веб-задач'],
  [/web browsing|searching the web|interacting with web/i, 'Работа с браузером, поиском и веб-приложениями'],
  [/Plan carefully before executing a task/i, 'Тщательно спланировать задачу перед выполнением'],
  [/step-by-step planning|careful step-by-step/i, 'Пошаговое планирование сложной задачи перед выполнением'],
  [/Interview me to align on a plan/i, 'Провести интервью для согласования плана'],
  [/interactive interview|resolve design decisions/i, 'Интерактивный разбор и согласование плана через вопросы'],
  [/Invoke a team of agents to autonomously/i, 'Запустить команду агентов для крупных проектов'],
  [/team of autonomous agents|working together/i, 'Команда автономных агентов для большого проекта'],
  [/persist this behavior|corrected the agent/i, 'Запомнить правило или решение для будущих задач'],
  [/deep thinking|strategic planning|rigorous verification/i, 'Глубокий анализ, стратегическое планирование и проверка'],
  [/manage and create plugins|install.*plugin/i, 'Управление, установка и создание плагинов'],
  [/automated or recurring scheduled task/i, 'Создать фоновую автоматизацию по расписанию'],
  [/discover ui plugin panels/i, 'Открыть панель UI-плагинов в боковом окне'],
  [/migrate.*workflows|legacy workflows/i, 'Миграция старых воркфлоу в современные навыки'],
  [/migrate.*settings|other coding agents/i, 'Импорт настроек из Claude Code, Cursor, Codex'],
  [/write and run a dynamic workflow/i, 'Запустить динамический Python-воркфлоу с агентами'],
  // Common Settings & UI sentence descriptions
  [/Choose how Antigravity looks|Choose your preferred theme/i, 'Выберите внешний вид и тему интерфейса'],
  [/Automatically check for.*updates/i, 'Автоматически проверять и скачивать обновления'],
  [/Show notifications when.*complete|Notify when/i, 'Показывать уведомления при завершении задач'],
  [/Play a sound when/i, 'Воспроизводить звук при завершении ответа'],
  [/Send usage data|anonymous telemetry|crash reports/i, 'Отправлять анонимную статистику и отчёты о сбоях'],
  [/Review and approve|Ask for confirmation before/i, 'Запрашивать подтверждение перед опасными действиями'],
  [/Automatically run safe commands|Allow agent to run/i, 'Разрешать агенту автоматически выполнять команды'],
  [/Sign in to sync|Sign in with your Google/i, 'Войдите в аккаунт для синхронизации и доступа к моделям'],
  [/Manage your connected accounts/i, 'Управление подключёнными аккаунтами плагинов'],
  [/Configure MCP servers/i, 'Настройка и подключение MCP-серверов'],
  [/No MCP servers configured/i, 'MCP-серверы пока не настроены'],
  [/No plugins installed/i, 'Установленных плагинов пока нет'],
  [/No skills configured|No skills found/i, 'Навыки пока не добавлены'],
  [/No rules configured|No rules found/i, 'Правила пока не добавлены'],
  [/No automations yet/i, 'Автоматизаций пока нет'],
  [/Start typing to search/i, 'Начните вводить текст для поиска'],
  [/Something went wrong/i, 'Что-то пошло не так'],
  [/Connection lost|Reconnecting/i, 'Соединение потеряно, переподключение...'],
  [/Press Enter to send/i, 'Нажмите Enter для отправки'],
  [/Shift\+Enter for new line/i, 'Shift+Enter — новая строка'],
  // Extended Settings descriptions & Tooltips
  [/Automatically run terminal commands|Execute commands automatically/i, 'Автоматически выполнять безопасные команды в терминале без запроса'],
  [/Ask before executing|Require confirmation before running/i, 'Запрашивать подтверждение перед запуском команд и изменением файлов'],
  [/Always review|Review every action before/i, 'Проверять и подтверждать каждое действие агента'],
  [/Run in a sandbox|Restrict file and network access/i, 'Запускать команды в изолированной песочнице с ограничением доступа'],
  [/Prevent your computer from sleeping|Keep system awake while/i, 'Не давать компьютеру засыпать, пока агент выполняет задачу'],
  [/Show icon in system tray|Minimize to tray/i, 'Показывать значок приложения в системном трее'],
  [/Start Antigravity automatically when you log in/i, 'Автоматически запускать Antigravity при входе в систему'],
  [/Enable hardware acceleration|GPU acceleration/i, 'Включить аппаратное ускорение графики (требуется перезапуск)'],
  [/Show thinking process|Display model reasoning/i, 'Показывать ход размышлений модели во время генерации ответа'],
  [/Automatically compact|Summarize older messages when context/i, 'Автоматически сжимать историю диалога при заполнении контекста'],
  [/Enable built-in browser|Use the integrated browser/i, 'Включить встроенный браузер для предпросмотра и работы веб-агента'],
  [/Allow the agent to control the browser/i, 'Разрешить агенту управлять встроенным браузером'],
  [/Configure HTTP\/HTTPS proxy|Route network traffic through/i, 'Настроить прокси-сервер для сетевых подключений'],
  [/Adjust the interface zoom|Change UI scaling/i, 'Настроить масштаб элементов интерфейса'],
  [/Select the default model for new conversations/i, 'Выберите модель по умолчанию для новых чатов'],
  [/Control how much reasoning|Adjust thinking effort/i, 'Настройте глубину размышлений модели перед ответом'],
  [/Choose whether pressing Enter sends|Press Enter to submit/i, 'Выберите поведение клавиши Enter при отправке сообщения'],
  [/Use Cmd\/Ctrl\+Enter to send/i, 'Отправлять сообщение по Ctrl+Enter'],
  [/Attach files, images, or folders|Mention files or context/i, 'Прикрепить файлы, изображения или добавить контекст (@)'],
  [/Switch between Planning, Fast, and Turbo|Change agent execution mode/i, 'Переключение режима работы агента (План / Быстро / Турбо)'],
  [/View model quota and usage limits/i, 'Посмотреть остаток квоты и лимиты использования моделей'],
  [/Start a voice conversation|Talk to Antigravity/i, 'Начать голосовой диалог (Live)'],
  [/Open current project in your IDE|Open in VS Code/i, 'Открыть текущий проект в редакторе кода (IDE)'],
  [/Toggle the right overview panel|Show or hide overview/i, 'Показать или скрыть правую панель обзора'],
  [/Toggle the left sidebar|Show or hide sidebar/i, 'Показать или скрыть левую боковую панель'],
  [/Go back to previous conversation/i, 'Вернуться к предыдущему чату'],
  [/Go forward to next conversation/i, 'Перейти к следующему чату'],
  [/Search across all conversations/i, 'Поиск по всем диалогам и проектам'],
  [/Copy message to clipboard/i, 'Скопировать сообщение в буфер обмена'],
  [/Regenerate this response/i, 'Сгенерировать ответ заново'],
  [/Thumbs up|Mark as helpful/i, 'Хороший ответ'],
  [/Thumbs down|Mark as unhelpful/i, 'Плохой ответ'],
  [/Restart Antigravity to apply the downloaded update/i, 'Перезапустить Antigravity, чтобы применить обновление'],
  [/Your quota resets in/i, 'Квота обновится через'],
  [/No usage data available/i, 'Нет данных об использовании'],
  [/Experimental features may change|Try upcoming features/i, 'Экспериментальные функции — могут работать нестабильно'],
  [/Clear cached data and temporary files/i, 'Очистить кэш и временные файлы приложения'],
  [/Reset all settings to their default values/i, 'Сбросить все настройки к заводским значениям'],
  [/Open the application logs directory/i, 'Открыть папку с файлами логов приложения'],
  [/Custom instructions are added to every conversation/i, 'Пользовательские инструкции добавляются в каждый новый чат'],
  [/Manage skills, rules, workflows, and plugins/i, 'Управление навыками, правилами, воркфлоу и плагинами'],
  [/Schedule recurring prompts and background tasks/i, 'Запланируйте регулярные задачи и фоновые автоматизации'],
  [/Add a local folder or repository/i, 'Добавить локальную папку или репозиторий как проект'],
  [/Connect to a remote server or WSL/i, 'Подключиться к удалённому серверу или WSL'],
  [/Sign out of your account/i, 'Выйти из текущего аккаунта'],
  [/Changes take effect after restart/i, 'Изменения вступят в силу после перезапуска'],
  // Antigravity 2.33.0 Settings descriptions
  [/Configure agent execution, queued message delivery, and permissions/i, 'Настройка выполнения агента, доставки сообщений из очереди и разрешений.'],
  [/Simplified interface for research, writing, and everyday tasks/i, 'Упрощённый интерфейс для исследований, текстов и повседневных задач.'],
  [/Full interface for coding, developer tools, and managing agents/i, 'Полный интерфейс для разработки, инструментов программиста и управления агентами.'],
  [/Configure global allowed and denied resource permissions/i, 'Настройте глобальные разрешённые и запрещённые права доступа к ресурсам.'],
  [/Controls the actions the agent can take/i, 'Определяет, какие действия агент может выполнять автоматически.'],
  [/Modify permissions for file, terminal, and MCP tools/i, 'Изменить разрешения для файлов, терминала и MCP-инструментов.'],
  [/Configure allowed and denied URLs for reading/i, 'Настройте разрешённые и запрещённые URL для чтения.'],
  [/Configure when follow-up messages are sent/i, 'Настройте, когда отправлять дополнительные сообщения во время работы агента.'],
  [/The voice used in Voice mode\.?\s*Powered by Gemini Live/i, 'Голос для голосового режима. Работает на базе Gemini Live.'],
  [/Input device for voice mode and dictation/i, 'Устройство ввода (микрофон) для голосового режима и диктовки.'],
  [/Output device for voice mode/i, 'Устройство вывода звука для голосового режима.'],
  [/Configure the agent's visual theme and display preferences/i, 'Настройте визуальную тему и параметры отображения агента.'],
  [/Choose how much detail is shown during a conversation/i, 'Выберите, насколько подробно отображать шаги во время диалога.'],
  [/This conversation is also open in another app\.?\s*Sending messages from both may cause conflicts\.?/i, 'Этот диалог также открыт в другом приложении. Отправка сообщений из обоих может вызвать конфликты.'],
  [/You can prompt the model to try again or start a new conversation if the error persists\.?/i, 'Вы можете попросить модель попробовать снова или начать новый диалог, если ошибка повторится.'],
  [/See our troubleshooting guide for more help\.?/i, 'Смотрите наше руководство по решению проблем для подробной помощи.'],
  [/Agent execution terminated due to error\.?/i, 'Выполнение агента остановлено из-за ошибки.'],
  [/Agent terminated due to error\.?/i, 'Агент остановлен из-за ошибки.'],
  [/User cancelled agent execution\.?/i, 'Выполнение агента отменено пользователем.'],
  [/User canceled agent execution\.?/i, 'Выполнение агента отменено пользователем.'],
  [/Welcome to Antigravity!?/i, 'Добро пожаловать в Antigravity!'],
  [/Continue with Google/i, 'Войти через Google'],
  [/Use Business Account/i, 'Корпоративный аккаунт'],
  [/Having trouble signing in\?/i, 'Проблемы со входом?'],
];

const PHRASE_PATTERNS = [
  [/^Error\s+ID:\s*(.+)$/i, (_, id) => `ID ошибки: ${id}`],
  [/^Ошибка\s+Agent execution terminated due to error\.?$/i, () => 'Ошибка: выполнение агента остановлено из-за ошибки.'],
  [/^Error\s+Agent execution terminated due to error\.?$/i, () => 'Ошибка: выполнение агента остановлено из-за ошибки.'],
  [/^Good to see you,\s*([^.!?\n]+)\.\s*What's next\??$/i, (_, name) => `Рад тебя видеть, ${name}. Что делаем дальше?`],
  [/^Good to see you,\s*([^.!?\n]+)[!.]?$/i, (_, name) => `Рад тебя видеть, ${name}!`],
  [/^Hey\s+([^,!?]+),\s*what should we build today\??$/i, (_, name) => `Привет, ${name}, что создадим сегодня?`],
  [/^Hey\s+([^,!?]+),\s*what are we building today\??$/i, (_, name) => `Привет, ${name}, что будем делать сегодня?`],
  [/^Hey\s+([^,!?]+),\s*how can I help(?:\s+you)?\s*today\??$/i, (_, name) => `Привет, ${name}, чем помочь сегодня?`],
  [/^Welcome back,\s*(.+?)!?$/i, (_, name) => `С возвращением, ${name}!`],
  [/^Good morning,\s*(.+?)!?$/i, (_, name) => `Доброе утро, ${name}!`],
  [/^Good afternoon,\s*(.+?)!?$/i, (_, name) => `Добрый день, ${name}!`],
  [/^Good evening,\s*(.+?)!?$/i, (_, name) => `Добрый вечер, ${name}!`],
  [/^(\d+)\s*([smhdw])\s+ago$/i, (_, n, u) => {
    const map = { s: 'с назад', m: 'м назад', h: 'ч назад', d: 'д назад', w: 'нед назад' };
    return `${n}${map[u.toLowerCase()] || u}`;
  }],
  [/^(\d+)\s*(second|seconds|sec)\s+ago$/i, (_, n) => `${n} сек. назад`],
  [/^(\d+)\s*(minute|minutes|min)\s+ago$/i, (_, n) => `${n} мин. назад`],
  [/^(\d+)\s*(hour|hours|hr)\s+ago$/i, (_, n) => `${n} ч. назад`],
  [/^(\d+)\s*(day|days)\s+ago$/i, (_, n) => `${n} дн. назад`],
  [/^now$/i, () => 'сейчас'],
  [/^just\s+now$/i, () => 'только что'],
  [/^(\d+)\s*s\s*$/, (_, n) => `${n}с`],
  [/^(\d+)\s*m\s*$/, (_, n) => `${n}м`],
  [/^(\d+)\s*h\s*$/, (_, n) => `${n}ч`],
  [/^(\d+)\s*d\s*$/, (_, n) => `${n}д`],
  [/^(\d+)\s*mo\s*$/, (_, n) => `${n} мес`],
  [/^(\d+)\s*w\s*$/, (_, n) => `${n} нед`],
  [/^(\d+)\s*y\s*$/, (_, n) => `${n}г`],
  [/^See\s+all\s*\((\d+)\)$/i, (_, n) => `Показать все (${n})`],
  [/^See\s+all\s*\($/i, () => 'Показать все ('],
  [/^See\s+all$/i, () => 'Показать все'],
  [/^See\s+less$/i, () => 'Свернуть'],
  [/^Show\s+all\s*\((\d+)\)$/i, (_, n) => `Показать все (${n})`],
  [/^Show\s+all\s*\($/i, () => 'Показать все ('],
  [/^Show\s+more\s*\((\d+)\)$/i, (_, n) => `Показать ещё (${n})`],
  [/^Show\s+more\s*\($/i, () => 'Показать ещё ('],
  [/^Show\s+more$/i, () => 'Показать ещё'],
  [/^Show\s+less$/i, () => 'Свернуть'],
  [/^Updated:?\s+(.+)$/i, (_, rest) => {
    const months = { Jan: 'янв.', Feb: 'февр.', Mar: 'мар.', Apr: 'апр.', May: 'мая', Jun: 'июн.', Jul: 'июл.', Aug: 'авг.', Sep: 'сент.', Oct: 'окт.', Nov: 'нояб.', Dec: 'дек.' };
    const r = rest.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => months[m] || m);
    return `Обновлено ${r}`;
  }],
  [/^Updated:?$/i, () => 'Обновлено'],
  [/^Learn more about\s+(.+)$/i, (_, rest) => `Подробнее о ${rest}`],
  [/^Learn more about$/i, () => 'Подробнее о'],
  [/^You need at least\s+(\d+)\s+AI Credits to send messages\.\s*To continue using\s+(.+?)\s+now,\s*purchase more AI Credits\.\s*Your plan's baseline quota will refresh on\s+(.+?)\.?$/i, (_, n, model, dt) => `Для отправки сообщений нужно минимум ${n} AI-кредитов. Чтобы продолжить использовать ${model} сейчас, докупи AI-кредиты. Базовая квота тарифа обновится ${dt}.`],
  [/^You need at least\s+(\d+)\s+AI Credits to send messages\.?$/i, (_, n) => `Для отправки сообщений нужно минимум ${n} AI-кредитов.`],
  [/^You need at least$/i, () => 'Нужно минимум'],
  [/^AI Credits to send messages\.\s*To continue using$/i, () => 'AI-кредитов для отправки сообщений. Чтобы продолжить использовать'],
  [/^AI Credits to send messages\.?$/i, () => 'AI-кредитов для отправки сообщений.'],
  [/^To continue using\s+(.+?)\s+now,\s*purchase more AI Credits\.?$/i, (_, model) => `Чтобы продолжить использовать ${model} сейчас, докупи AI-кредиты.`],
  [/^To continue using$/i, () => 'Чтобы продолжить использовать'],
  [/^now,\s*purchase more AI Credits\.\s*Your plan's baseline quota will refresh on\s+(.+?)\.?$/i, (_, dt) => `сейчас, докупи AI-кредиты. Базовая квота тарифа обновится ${dt}.`],
  [/^now,\s*purchase more AI Credits\.\s*Your plan's baseline quota will refresh on$/i, () => 'сейчас, докупи AI-кредиты. Базовая квота тарифа обновится'],
  [/^now,\s*purchase more AI Credits\.?$/i, () => 'сейчас, докупи AI-кредиты.'],
  [/^Your plan's baseline quota will refresh on\s+(.+?)\.?$/i, (_, dt) => `Базовая квота тарифа обновится ${dt}.`],
  [/^Your plan's baseline quota will refresh on$/i, () => 'Базовая квота тарифа обновится'],
  [/^Your Plan:\s*(.+)$/i, (_, plan) => `Ваш тариф: ${plan}`],
  [/^You can upgrade to a\s+(.+?)\s+plan to receive higher rate limits\.?$/i, (_, plan) => `Вы можете перейти на тариф ${plan} для более высоких лимитов.`],
  [/^When toggled on,\s*Antigravity will use your AI credits to fulfill model requests once you['’]re out of model quota\.\s*Antigravity will always use your model quota first before using AI credits\.?$/i, () => 'Когда включено, Antigravity будет тратить AI-кредиты для запросов, когда закончится основная квота. Сначала всегда расходуется базовая квота модели.'],
  [/^You have used (some|all|most|none|\d+%) of your (weekly|5-hour) limit,\s*it will fully refresh in\s+(.+?)\.?$/i, (_, amt, kind, rest) => {
    const aLow = amt.toLowerCase();
    const ruAmt = aLow === 'all' ? 'весь' : aLow === 'none' ? '0%' : aLow === 'most' ? 'большую часть' : aLow === 'some' ? 'часть' : amt;
    const ruKind = kind.toLowerCase() === 'weekly'
      ? (aLow === 'all' ? 'недельный лимит' : 'недельного лимита')
      : (aLow === 'all' ? '5-часовой лимит' : '5-часового лимита');
    const ruRest = rest
      .replace(/\bdays?\b/gi, 'дн.')
      .replace(/\bhours?\b/gi, 'ч.')
      .replace(/\bminutes?\b/gi, 'мин.')
      .replace(/\bseconds?\b/gi, 'сек.');
    return `Вы использовали ${ruAmt} ${ruKind}, полное обновление через ${ruRest}.`;
  }],
  [/^You have used (some|all|most|none|\d+%) of your (weekly|5-hour) limit,\s*it will fully refresh in$/i, (_, amt, kind) => {
    const aLow = amt.toLowerCase();
    const ruAmt = aLow === 'all' ? 'весь' : aLow === 'none' ? '0%' : aLow === 'most' ? 'большую часть' : aLow === 'some' ? 'часть' : amt;
    const ruKind = kind.toLowerCase() === 'weekly'
      ? (aLow === 'all' ? 'недельный лимит' : 'недельного лимита')
      : (aLow === 'all' ? '5-часовой лимит' : '5-часового лимита');
    return `Вы использовали ${ruAmt} ${ruKind}, полное обновление через`;
  }],
  [/^(.+?)\s+Weekly Limit$/i, (_, model) => `${model} — недельный лимит`],
  [/^(.+?)\s+(?:Five Hour|5-Hour|5h) Limit$/i, (_, model) => `${model} — лимит за 5ч`],
  [/^Thought for\s+(.+)$/i, (_, rest) => `Думал ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м')}`],
  [/^Compacting\s*(?:[·•\-—]|for)?\s*(.+)$/i, (_, rest) => `Сжимаю контекст · ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м')}`],
  [/^Compacted\s*(?:[·•\-—]|in)?\s*(.+)$/i, (_, rest) => `Контекст сжат · ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м')}`],
  [/^([·•]\s*)(\d+)s$/i, (_, dot, n) => `${dot}${n}с`],
  [/^([·•]\s*)(\d+)m(?:\s*(\d+)s)?$/i, (_, dot, m, s) => s ? `${dot}${m}м ${s}с` : `${dot}${m}м`],
  [/^Worked for\s+(.+)$/i, (_, rest) => `Работал ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/\bhours?\b/gi, 'ч.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м').replace(/(\d+)h\b/g, '$1ч')}`],
  [/^Working for\s+(.+)$/i, (_, rest) => `Работает ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м')}`],
  [/^Resets in\s+(.+)$/i, (_, rest) => `Сброс через ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/\bhours?\b/gi, 'ч.').replace(/\bdays?\b/gi, 'дн.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м').replace(/(\d+)h\b/g, '$1ч').replace(/(\d+)d\b/g, '$1д')}`],
  [/^(\d+)%[\s\u00a0]+used$/i, (_, n) => `Использовано ${n}%`],
  [/^(\d+)%[\s\u00a0]+(?:remaining|left)$/i, (_, n) => `Осталось ${n}%`],
  [/^Weekly limit,\s*resets in\s+(.+)$/i, (_, rest) => `Недельный лимит, сброс через ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/\bhours?\b/gi, 'ч.').replace(/\bdays?\b/gi, 'дн.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м').replace(/(\d+)h\b/g, '$1ч').replace(/(\d+)d\b/g, '$1д')}`],
  [/^5h limit,\s*resets in\s+(.+)$/i, (_, rest) => `Лимит за 5ч, сброс через ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/\bminutes?\b/gi, 'мин.').replace(/\bhours?\b/gi, 'ч.').replace(/\bdays?\b/gi, 'дн.').replace(/(\d+)s\b/g, '$1с').replace(/(\d+)m\b/g, '$1м').replace(/(\d+)h\b/g, '$1ч').replace(/(\d+)d\b/g, '$1д')}`],
  [/^Version\s+(.+)$/i, (_, v) => `Версия ${v}`],
  [/^Open\s+(.+)\s+in\s+(.+)$/i, (_, a, b) => `Открыть ${a} в ${b}`],
  [/^Toggle\s+(.+)$/i, (_, rest) => {
    const sub = RU_DICT[rest] || RU_DICT_LOWER[rest.toLowerCase()] || rest;
    return `Переключить: ${sub}`;
  }],
  [/^Show\s+(.+)$/i, (_, rest) => {
    const sub = RU_DICT[rest] || RU_DICT_LOWER[rest.toLowerCase()];
    return sub ? `Показать: ${sub}` : `Show ${rest}`;
  }],
  [/^Hide\s+(.+)$/i, (_, rest) => {
    const sub = RU_DICT[rest] || RU_DICT_LOWER[rest.toLowerCase()];
    return sub ? `Скрыть: ${sub}` : `Hide ${rest}`;
  }],
  [/^Thinking for\s+(.+)$/i, (_, rest) => `Думает ${rest.replace(/\bseconds?\b/gi, 'сек.').replace(/(\d+)s\b/g, '$1с')}`],
  [/^Edited\s+(\d+)\s+files?$/i, (_, n) => `Изменено файлов: ${n}`],
  [/^Read\s+(\d+)\s+files?$/i, (_, n) => `Прочитано файлов: ${n}`],
  [/^Created\s+(\d+)\s+files?$/i, (_, n) => `Создано файлов: ${n}`],
  [/^Deleted\s+(\d+)\s+files?$/i, (_, n) => `Удалено файлов: ${n}`],
  [/^Searched\s+(\d+)\s+files?$/i, (_, n) => `Проверено файлов: ${n}`],
  [/^(\d+)\s+files?\s+changed$/i, (_, n) => `Изменено файлов: ${n}`],
  [/^(\d+)\s+changes?$/i, (_, n) => `Изменений: ${n}`],
  [/^(\d+)\s+results?$/i, (_, n) => `Результатов: ${n}`],
  [/^(\d+)\s+selected$/i, (_, n) => `Выбрано: ${n}`],
  [/^(\d+)\s+lines?$/i, (_, n) => `Строк: ${n}`],
  [/^(\d+)\s+steps?$/i, (_, n) => `Шагов: ${n}`],
  [/^Step\s+(\d+)\s+of\s+(\d+)$/i, (_, a, b) => `Шаг ${a} из ${b}`],
  [/^Update\s+to\s+(.+)$/i, (_, v) => `Обновить до ${v}`],
  [/^Running\s+(.+)$/i, (_, rest) => `Выполняется: ${rest}`],
  [/^Ran\s+(.+)$/i, (_, rest) => `Выполнено: ${rest}`],
  [/^Reading\s+(.+)$/i, (_, rest) => `Чтение: ${rest}`],
  [/^Read\s+(.+)$/i, (_, rest) => `Прочитано: ${rest}`],
  [/^Editing\s+(.+)$/i, (_, rest) => `Правка: ${rest}`],
  [/^Edited\s+(.+)$/i, (_, rest) => `Изменено: ${rest}`],
  [/^Writing\s+(.+)$/i, (_, rest) => `Запись: ${rest}`],
  [/^Wrote\s+(.+)$/i, (_, rest) => `Записано: ${rest}`],
  [/^Created\s+(.+)$/i, (_, rest) => `Создано: ${rest}`],
  [/^Searching\s+(.+)$/i, (_, rest) => `Поиск: ${rest}`],
  [/^Searched\s+(.+)$/i, (_, rest) => `Найдено: ${rest}`],
  [/^Viewing\s+(.+)$/i, (_, rest) => `Просмотр: ${rest}`],
  [/^Viewed\s+(.+)$/i, (_, rest) => `Просмотрено: ${rest}`],
  [/^Analyzing\s+(.+)$/i, (_, rest) => `Анализ: ${rest}`],
  [/^Analyzed\s+(.+)$/i, (_, rest) => `Проанализировано: ${rest}`],
  [/^Listing\s+(.+)$/i, (_, rest) => `Список: ${rest}`],
  [/^Checking\s+(.+)$/i, (_, rest) => `Проверка: ${rest}`],
  [/^Installing\s+(.+)$/i, (_, rest) => `Установка: ${rest}`],
  [/^Updating\s+(.+)$/i, (_, rest) => `Обновление: ${rest}`],
  [/^Downloading\s+(.+)$/i, (_, rest) => `Загрузка: ${rest}`],
  [/^Waiting for\s+(.+)$/i, (_, rest) => `Ожидание: ${rest}`],
  [/^(\d+)\s+questions?$/i, (_, n) => `Вопросов: ${n}`],
  [/^(Post|Get|Put|Delete|Patch)\s+"([^"]+)":\s*(.+)$/i, (_, method, url, errPart) => {
    const cleanErr = errPart
      .replace(/\bBad Gateway\b/i, 'Ошибка шлюза (502 Bad Gateway)')
      .replace(/\bService Unavailable\b/i, 'Сервис временно недоступен (503)')
      .replace(/\bGateway Timeout\b/i, 'Таймаут шлюза (504)')
      .replace(/\bInternal Server Error\b/i, 'Внутренняя ошибка сервера (500)')
      .replace(/\bToo Many Requests\b/i, 'Слишком много запросов (429)')
      .replace(/\bUnauthorized\b/i, 'Ошибка авторизации (401)')
      .replace(/\bForbidden\b/i, 'Доступ запрещён (403)')
      .replace(/\bcontext deadline exceeded\b/i, 'превышено время ожидания ответа')
      .replace(/\bconnection refused\b/i, 'соединение отклонено')
      .replace(/\bconnection reset by peer\b/i, 'соединение разорвано сервером')
      .replace(/\bno such host\b/i, 'сервер не найден (DNS)')
      .replace(/\bTLS handshake timeout\b/i, 'таймаут TLS-соединения')
      .replace(/\bi\/o timeout\b/i, 'таймаут сети')
      .replace(/\bunexpected EOF\b/i, 'обрыв соединения (EOF)');
    const shortEndpoint = url.replace(/^https?:\/\//i, '');
    return `Сбой запроса ${method.toUpperCase()} к ${shortEndpoint}: ${cleanErr}`;
  }],
  [/^Zip\s+file\s+size\s+exceeds\s+(?:the\s+)?([\d.]+)\s*([KMGT]?B)\s+limit\.?$/i, (_, sz, u) => {
    const ruU = u.toUpperCase().replace('KB', 'КБ').replace('MB', 'МБ').replace('GB', 'ГБ').replace('TB', 'ТБ').replace(/^B$/, 'Б');
    return `Размер ZIP-архива превышает лимит ${sz} ${ruU}`;
  }],
  [/^(?:Image|Video|Audio|PDF|Media|Attachment|File)\s+(?:file\s+)?size\s+exceeds\s+(?:the\s+)?(?:maximum\s+)?([\d.]+)\s*([KMGT]?B)(?:\s+limit)?\.?$/i, (_, sz, u) => {
    const ruU = u.toUpperCase().replace('KB', 'КБ').replace('MB', 'МБ').replace('GB', 'ГБ').replace('TB', 'ТБ').replace(/^B$/, 'Б');
    return `Размер файла превышает лимит ${sz} ${ruU}`;
  }],
  [/^File\s+size\s+exceeds\s+(?:the\s+)?(?:maximum\s+)?(?:limit\s+of\s+)?([\d.]+)\s*([KMGT]?B)\.?$/i, (_, sz, u) => {
    const ruU = u.toUpperCase().replace('KB', 'КБ').replace('MB', 'МБ').replace('GB', 'ГБ').replace('TB', 'ТБ').replace(/^B$/, 'Б');
    return `Размер файла превышает лимит ${sz} ${ruU}`;
  }],
  [/^Unsupported\s+file\s+type[:\s]+(.+)$/i, (_, rest) => `Неподдерживаемый тип файла: ${rest}`],
  [/^Maximum\s+(\d+)\s+(?:files?|attachments?|images?)\s+(?:allowed|per message)\.?$/i, (_, n) => `Максимум файлов: ${n}`],
  [/^Failed to\s+(.+)$/i, (_, rest) => `Не удалось: ${rest}`],
  [/^Error:\s*(.+)$/i, (_, rest) => `Ошибка: ${rest}`],
  [/^Unable to\s+(.+)$/i, (_, rest) => `Не удалось: ${rest}`],
];

function translateTextValue(raw, cfg) {
  if (!raw) return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;
  // Never touch URLs, file paths, or unknown lowercase slugs (EXCEPT short relative timestamps like "now", "4h", "24d", "19m", "2mo"!)
  if (/^(https?:\/\/|file:\/\/|[A-Za-z]:\\|\/[\w.-]+)/.test(trimmed)) return raw;
  const isRelTimeSlug = /^(?:now|\d+\s*(?:s|m|h|d|w|mo|y))$/.test(trimmed);
  if (/^[a-z0-9_-]+$/.test(trimmed) && !RU_DICT_LOWER[trimmed] && !isRelTimeSlug) return raw;

  // Exact match FIRST (so "Gemini Models" / "Claude and GPT models" translate even though they contain model brand words!)
  if (RU_DICT[trimmed]) {
    return raw.replace(trimmed, RU_DICT[trimmed]);
  }
  const lowerHit = RU_DICT_LOWER[trimmed.toLowerCase()];
  if (lowerHit) {
    return raw.replace(trimmed, lowerHit);
  }
  // Skip standalone model names ONLY (short labels without sentence punctuation — NEVER block sentences or limit headings like "Gemini 4 Argon Weekly Limit"!)
  if (
    trimmed.length <= 56 &&
    !/[.!?,]/.test(trimmed) &&
    !/\b(Weekly Limit|Five Hour Limit|5-Hour Limit|5h Limit|Limit Remaining)\b/i.test(trimmed) &&
    MODEL_NAME_RE.test(trimmed)
  ) return raw;
  // Trailing colon or ellipsis match (e.g., "Theme:" -> "Тема:")
  const noPunct = trimmed.replace(/[:…]+$/, '').trim();
  if (noPunct && noPunct !== trimmed) {
    const pHit = RU_DICT[noPunct] || RU_DICT_LOWER[noPunct.toLowerCase()];
    if (pHit) {
      const suffix = trimmed.slice(noPunct.length);
      return raw.replace(trimmed, pHit + suffix);
    }
  }
  for (const [re, ru] of SLASH_DESC_RULES) {
    if (re.test(trimmed)) {
      return ru;
    }
  }
  for (const [re, fn] of PHRASE_PATTERNS) {
    const m = trimmed.match(re);
    if (m) {
      return raw.replace(trimmed, fn(...m));
    }
  }
  return raw;
}

function registerKnownModel(cfg, rawName, fromConfirmedModelMenu) {
  const clean = String(rawName || '').trim();
  if (!clean || clean.length < 3 || clean.length > 64) return false;
  if (NOT_MODEL_TEXT_RE.test(clean)) return false;
  if (!fromConfirmedModelMenu && !MODEL_NAME_RE.test(clean)) return false;
  if (!Array.isArray(cfg.knownModels)) cfg.knownModels = [...DEFAULT_KNOWN_MODELS];
  const exists = cfg.knownModels.some((m) => m.toLowerCase() === clean.toLowerCase());
  if (!exists) {
    cfg.knownModels.unshift(clean);
    saveConfig(cfg);
    return true;
  }
  return false;
}

function isMainModelPickerMenu(menu, realRows) {
  if (!menu) return false;
  // Require at least 4 distinct real model items so View Usage / Effort submenus never match
  if (!realRows || realRows.length < 4) return false;

  // Inspect ONLY direct menu items (ignore nested Effort or Usage submenus opened inside the same wrapper!)
  const directItems = [...menu.querySelectorAll('[role="menuitem"], [role="option"], [role="menuitemradio"]')].filter((el) => {
    const nestedMenu = el.closest('[role="menu"], [role="listbox"]');
    return !nestedMenu || nestedMenu === menu;
  });

  if (directItems.length > 0 && directItems.length <= 5) {
    let effortCount = 0;
    for (const r of directItems) {
      const rt = (r.textContent || '').trim();
      if (/^(Low|Medium|High|Max|Низкий|Средний|Высокий|Макс\.?)$/i.test(rt)) {
        effortCount++;
      }
    }
    if (effortCount >= 2) return false;
  }

  // Exclude View Usage / Quota cards (checking ONLY direct children, ignoring any nested submenu popper!)
  let directText = '';
  for (const ch of menu.children) {
    if (ch.matches && ch.matches('[role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]')) continue;
    if (ch.querySelector && ch.querySelector('[role="menu"], [role="listbox"]') && !ch.querySelector('[data-qusa-orig-model]')) continue;
    directText += ' ' + (ch.textContent || '');
  }
  if (/\b(\d+%\s*(?:left|remaining|used)|Resets in|Usage limit)\b|Сброс через|Осталось\s*\d+%|Недельный лимит|Лимит за 5ч/i.test(directText)) {
    return false;
  }
  return true;
}

function findModelMenuContainers() {
  const menus = [];
  const candidates = document.querySelectorAll('[role="menu"], [role="listbox"], [data-radix-popper-content-wrapper], [class*="popover"], [class*="Popover"], [class*="dropdown"], [class*="Dropdown"]');
  const matchesMainModelList = (inner) => {
    if (!inner) return false;
    if (inner.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-carbon-sub, #qusa-cm-effort-sub, #qusa-split-model-sub, #qusa-split-effort-sub')) return false;
    const rect = inner.getBoundingClientRect();
    if (rect.width < 150 || rect.height < 110) return false;
    if (inner.querySelectorAll('[data-qusa-orig-model]').length >= 4) return true;
    const txt = inner.textContent || '';
    const matches = txt.match(/\b(Gemini|Claude|GPT|DeepSeek|Argon|Carbon|Neon|Orchestrator|Sonnet|Opus|Flash)\b|Оркестратор|Неон/gi);
    return Boolean(matches && matches.length >= 4);
  };
  for (const el of candidates) {
    if (el.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-carbon-sub, #qusa-cm-effort-sub')) continue;
    // Check nested menus FIRST, AND if none of the nested menus is the main model list (e.g. a nested Effort submenu opened inside `el`!),
    // STILL check `el` itself so custom models NEVER disappear when hovering an Effort or Usage submenu!
    const nested = [...el.querySelectorAll('[role="menu"], [role="listbox"]')].filter(matchesMainModelList);
    if (nested.length > 0) {
      for (const n of nested) {
        if (!menus.includes(n)) menus.push(n);
      }
    } else if (matchesMainModelList(el)) {
      if (!menus.includes(el)) menus.push(el);
    }
  }
  // Deduplicate: if both an outer wrapper and an inner menu matched, keep the innermost one
  return menus.filter((m) => !menus.some((other) => other !== m && m.contains(other)));
}

function findRealModelRows(menu) {
  const candidates = menu.querySelectorAll('[role="menuitem"], [role="option"], [role="menuitemradio"], button, li, div');
  const rawMatches = [];
  for (const row of candidates) {
    if (row.classList.contains('qusa-native-custom-model') || row.closest('.qusa-native-custom-model')) continue;
    if (row.getAttribute('data-qusa-skip') === '1' || row.closest('.qusa-split-cat-row, #qusa-claude-effort-bar, #qusa-split-model-sub, #qusa-split-effort-sub')) continue;

    // Skip huge container divs (we only want single model rows ~22..54px tall; note display:none split-hidden rows have height 0 -> still allowed!)
    const rRect = row.getBoundingClientRect();
    if (rRect.height > 0 && (rRect.height < 18 || rRect.height > 54)) continue;

    const fullRowText = (row.textContent || '').trim();
    if (!fullRowText || fullRowText.length > 90) continue;
    // Never treat View Usage / Effort levels / headers as model rows
    if (/^(View Usage|Использование|Usage|Model|Модель|Low|Medium|High|Max|Низкий|Средний|Высокий|Макс\.?)$/i.test(fullRowText)) continue;
    if (/\b(View Usage|Использование)\b/i.test(fullRowText)) continue;

    let orig = row.getAttribute('data-qusa-orig-model');
    if (!orig) {
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      let n = walker.nextNode();
      while (n) {
        const t = (n.nodeValue || '').trim();
        if (t && t.length >= 3 && t.length <= 64 && !NOT_MODEL_TEXT_RE.test(t) && MODEL_NAME_RE.test(t)) {
          orig = t;
          break;
        }
        n = walker.nextNode();
      }
    }
    if (orig) {
      rawMatches.push({ row, orig });
    }
  }

  // Deduplicate nested elements: if both an outer row div and an inner span/div matched the same model row,
  // keep the outer row element whose parent holds multiple sibling rows!
  const out = [];
  for (const item of rawMatches) {
    // If an ancestor of item.row is also in rawMatches, skip the inner child
    const hasAncestorInList = rawMatches.some((other) => other !== item && other.row.contains(item.row));
    if (hasAncestorInList) continue;

    item.row.setAttribute('data-qusa-orig-model', item.orig);
    if (!item.row.querySelector('[data-qusa-model-title]')) {
      const walker = document.createTreeWalker(item.row, NodeFilter.SHOW_TEXT);
      let n = walker.nextNode();
      while (n) {
        const t = (n.nodeValue || '').trim();
        if (t && MODEL_NAME_RE.test(t) && n.parentElement) {
          n.parentElement.setAttribute('data-qusa-model-title', item.orig);
          break;
        }
        n = walker.nextNode();
      }
    }
    out.push(item);
  }
  return out;
}

function getQuotaAvailabilityForGroup(group) {
  try {
    const q = QUSA_QUOTA_STATE && QUSA_QUOTA_STATE.current && QUSA_QUOTA_STATE.current[group];
    if (!q) return true; // unknown -> assume available
    if (group === 'argon') {
      return q.week === null || q.week > 2;
    }
    const h5Ok = q.h5 === null || q.h5 > 2;
    const wkOk = q.week === null || q.week > 2;
    return h5Ok && wkOk;
  } catch {
    return true;
  }
}

function classifyAutoTaskTier(promptText, isWorkMode) {
  const txt = (promptText || '').trim();
  const low = txt.toLowerCase();
  const hasImages = Boolean(document.querySelector('[data-qusa-composer-box="1"] img'));
  const heavyRe = /\b(архитектур|рефактор|оптимиз|перепиш|сложн|баг|ошибк|краш|crash|debug|refactor|architecture|shader|шейдер|алгоритм|многопоточ|vulkan|opengl|gradle|компил|с нуля|создай систему|полноценн|аудит|взлома|механик)\b/i;
  const lightRe = /^(привет|хай|ку|да|нет|ок|спасибо|переведи|перевод|что такое|как будет|кратко|объясни простыми|сколько|посчитай)\b/i;

  if (txt.length >= 260 || heavyRe.test(low)) return 'heavy';
  if (isWorkMode || hasImages || txt.length >= 75 || /\b(сделай|добавь|исправь|почини|напиши|измени|убери|скрипт|код|кнопк|экран|капч|браузер)\b/i.test(low)) {
    return 'medium';
  }
  if (txt.length <= 55 || lightRe.test(low)) return 'light';
  return 'medium';
}

function chooseAutoModelTarget(cfg, promptText) {
  const isWork = cfg && cfg.workspaceMode === 'work';
  const tier = classifyAutoTaskTier(promptText, isWork);
  const known = Array.isArray(cfg.knownModels) && cfg.knownModels.length > 0 ? cfg.knownModels : DEFAULT_KNOWN_MODELS;

  const findByPatterns = (patterns) => {
    for (const pat of patterns) {
      const m = known.find((name) => pat.test(name));
      if (m) return m;
    }
    return null;
  };

  const claudeOk = getQuotaAvailabilityForGroup('claude');
  const geminiOk = getQuotaAvailabilityForGroup('gemini');
  const argonOk = getQuotaAvailabilityForGroup('argon');

  // Build ordered priority lists per task tier, skipping exhausted quota families automatically!
  let order = [];
  if (tier === 'heavy') {
    if (claudeOk) order.push(/Claude\s+Opus/i, /Claude\s+Sonnet/i);
    if (argonOk) order.push(/Gemini\s+4\s+Argon/i);
    if (geminiOk) order.push(/Gemini\s+4\s+Neon/i, /Gemini\s+3.*Pro/i, /Gemini/i);
    // Ultimate fallback if all reported low
    order.push(/Claude\s+Opus/i, /Gemini\s+4\s+Argon/i, /Gemini\s+4\s+Neon/i);
  } else if (tier === 'light') {
    if (geminiOk) order.push(/Gemini.*Flash/i, /Gemini\s+4\s+Hydrogen/i, /Gemini\s+4\s+Neon/i);
    if (claudeOk) order.push(/Claude\s+Sonnet/i);
    if (argonOk) order.push(/Gemini\s+4\s+Argon/i);
    order.push(/Flash/i, /Hydrogen/i, /Neon/i);
  } else {
    // Medium (standard coding & Work desktop automation)
    if (isWork) {
      if (geminiOk) order.push(/Gemini\s+4\s+Neon/i, /Gemini.*Flash/i);
      if (claudeOk) order.push(/Claude\s+Sonnet/i, /Claude\s+Opus/i);
      if (argonOk) order.push(/Gemini\s+4\s+Argon/i);
    } else {
      if (claudeOk) order.push(/Claude\s+Sonnet/i, /Claude\s+Opus/i);
      if (geminiOk) order.push(/Gemini\s+4\s+Neon/i, /Gemini.*Flash/i);
      if (argonOk) order.push(/Gemini\s+4\s+Argon/i);
    }
    order.push(/Gemini\s+4\s+Neon/i, /Claude\s+Sonnet/i, /Gemini/i);
  }

  const chosen = findByPatterns(order) || known[0] || 'Gemini 4 Neon';
  return { orig: chosen, tier };
}

function dispatchRealClick(el) {
  if (!el) return;
  try {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const opts = { bubbles: true, cancelable: true, view: window, clientX: cx, clientY: cy, button: 0 };
    el.dispatchEvent(new PointerEvent('pointerdown', { ...opts, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
    el.dispatchEvent(new MouseEvent('mousedown', opts));
    el.dispatchEvent(new PointerEvent('pointerup', { ...opts, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
    el.dispatchEvent(new MouseEvent('mouseup', opts));
    el.click();
  } catch {
    try { el.click(); } catch {}
  }
}

const QUSA_EFFORT_WORD_RE = /^(Minimal|Low|Medium|High|XHigh|Extra(?:\s*High)?|Max|Минимальный|Низкий|Средний|Высокий|Экстра(?:\s+высокий)?|Макс\.?)(\b|\s|$)/i;

function isSubmenuModelRow(row) {
  if (!row) return false;
  if (row.getAttribute('data-qusa-orchestrator') === '1') return false;
  if (row.getAttribute('aria-haspopup') === 'menu' || row.getAttribute('aria-haspopup') === 'listbox') return true;
  const txt = (row.textContent || '').trim();
  if (/\b(Minimal|Low|Medium|High|XHigh|Extra|Max)\b|(Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)/i.test(txt)) return true;
  if (row.querySelector('svg[data-qusa-chevron="1"]')) return true;
  // Detect rightmost chevron SVG directly even if syncModelDropdowns hasn't tagged it yet
  const rr = row.getBoundingClientRect();
  for (const sv of row.querySelectorAll('svg')) {
    const sr = sv.getBoundingClientRect();
    const html = (sv.innerHTML || '') + ' ' + (sv.getAttribute('class') || '');
    if (/chevron|m9\s*18|M9\s*18|M9\s*6/i.test(html)) return true;
    if (rr.width > 80 && sr.width > 0 && sr.right >= rr.right - 28 && !/circle|M20\s*6/i.test(html)) return true;
  }
  return false;
}

function findNativeEffortFlyoutCards() {
  // Detects ONLY actual Radix/nested Effort submenus (Low/Medium/High/Extra/Max) — NEVER the main model picker menu!
  const found = [];
  const mainMenus = findModelMenuContainers();
  let renameAliases = [];
  try {
    const c = loadConfig();
    if (c && c.modelRenames) {
      renameAliases = Object.values(c.modelRenames)
        .map((v) => String(v || '').trim().toLowerCase())
        .filter((v) => v.length >= 3);
    }
  } catch {}

  const all = document.querySelectorAll('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper] > div, [data-qusa-submenu-glass="1"], div');
  for (const el of all) {
    if (!el.isConnected) continue;
    if (el.id && el.id.startsWith('qusa-')) continue;
    if (el.getAttribute('data-qusa-main-model-wrapper') === '1' || el.getAttribute('data-qusa-claude-effort') === '1') continue;
    if (el.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-claude-effort-bar, #qusa-split-model-sub, #qusa-split-effort-sub, #qusa-cm-effort-sub, #qusa-newchat-board, #qusa-music-app')) continue;
    // NEVER match the main model menu or any ancestor containing it!
    if (mainMenus.some((mm) => mm === el || el.contains(mm))) continue;
    if (el.querySelector('[data-qusa-orig-model], #qusa-claude-effort-bar, .qusa-split-cat-row, .qusa-native-custom-model')) continue;

    const r = el.getBoundingClientRect();
    if (r.width < 70 || r.width > 420 || r.height < 42 || r.height > 480) continue;
    const txt = (el.innerText || el.textContent || '').trim();
    if (!txt || txt.length < 6 || txt.length > 900) continue;

    // Exclude any container mentioning model names, Orchestrator, View Usage, or renamed model aliases!
    if (/\b(Gemini|Claude|GPT|DeepSeek|Argon|Carbon|Neon|Hydrogen|Orchestrator|Sonnet|Opus|Flash|View Usage)\b|Оркестратор|Использование/i.test(txt)) continue;
    const txtLow = txt.toLowerCase();
    if (renameAliases.length > 0 && renameAliases.some((al) => txtLow.includes(al))) continue;

    const hits = new Set();
    if (/\bMinimal\b|Минимальн/i.test(txt)) hits.add('minimal');
    if (/\bLow\b|Низкий/i.test(txt)) hits.add('low');
    if (/\bMedium\b|Средний/i.test(txt)) hits.add('medium');
    if (/\bHigh\b|Высокий/i.test(txt)) hits.add('high');
    if (/\b(XHigh|Extra(?:\s*High)?)\b|Экстра/i.test(txt)) hits.add('extra');
    if (/\bMax\b|Макс\.?/i.test(txt)) hits.add('max');
    if (hits.size < 2) continue;
    const cs = getComputedStyle(el);
    const isCard = el.matches('[role="menu"], [data-radix-menu-content], [data-qusa-submenu-glass="1"], [data-radix-popper-content-wrapper] > div')
      || cs.position === 'fixed' || cs.position === 'absolute'
      || (parseFloat(cs.borderRadius) >= 6 && (parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none'));
    if (!isCard) continue;
    found.push(el);
  }
  // Keep innermost matching flyout cards so we never accidentally hide the whole main model menu!
  return found.filter((el) => !found.some((other) => other !== el && el.contains(other)));
}

function findNativeEffortOptionElements(flyoutCard) {
  const roots = flyoutCard ? [flyoutCard] : findNativeEffortFlyoutCards();
  const raw = [];
  for (const root of roots) {
    const nodes = root.querySelectorAll('[role="menuitem"], [role="menuitemradio"], [role="option"], button, li, div');
    for (const el of nodes) {
      if (!el.isConnected || el === root) continue;
      if (el.closest('#qusa-cm-effort-sub, .qusa-native-custom-model, #qusa-split-model-sub, #qusa-split-effort-sub, #qusa-claude-effort-bar')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 36 || r.height < 16 || r.height > 96) continue;
      const t = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 160) continue;
      if (!QUSA_EFFORT_WORD_RE.test(t)) continue;
      raw.push(el);
    }
  }
  // Deduplicate nested elements: keep the outermost clickable option row (button / role=menuitem / row div)
  return raw.filter((el) => !raw.some((other) => other !== el && other.contains(el)));
}

function getEffortCanonicalKey(rawText) {
  const p = String(rawText || '').trim().toLowerCase();
  if (/^minimal|минимал/.test(p)) return 'minimal';
  if (/^xhigh|^extra|экстра/.test(p)) return 'extra';
  if (/^max|макс/.test(p)) return 'max';
  if (/^high|высок/.test(p)) return 'high';
  if (/^medium|средн/.test(p)) return 'medium';
  if (/^low|низк/.test(p)) return 'low';
  if (/minimal|минимал/.test(p)) return 'minimal';
  if (/xhigh|extra|экстра/.test(p)) return 'extra';
  if (/max|макс/.test(p)) return 'max';
  if (/high|высок/.test(p)) return 'high';
  if (/medium|средн/.test(p)) return 'medium';
  if (/low|низк/.test(p)) return 'low';
  return '';
}

function findEffortMenuItem(preferredEffort, _excludeMenu) {
  // Note: Do NOT exclude children of mainMenu because Antigravity 2.38.0 renders the Effort flyout INSIDE mainMenu!
  const effortItems = findNativeEffortOptionElements(null);
  if (effortItems.length === 0) return null;
  const wantKey = getEffortCanonicalKey(preferredEffort) || 'medium';
  return effortItems.find((el) => getEffortCanonicalKey(el.innerText || el.textContent || '') === wantKey)
    || (wantKey === 'max' ? effortItems.find((el) => getEffortCanonicalKey(el.innerText || el.textContent || '') === 'extra') : null)
    || (wantKey === 'extra' ? effortItems.find((el) => getEffortCanonicalKey(el.innerText || el.textContent || '') === 'max') : null)
    || effortItems.find((el) => getEffortCanonicalKey(el.innerText || el.textContent || '') === 'high')
    || effortItems.find((el) => getEffortCanonicalKey(el.innerText || el.textContent || '') === 'medium')
    || effortItems[0];
}

function activateRealModelRow(row, mainMenu, preferredEffort, onDone) {
  if (!row) {
    if (onDone) onDone(false);
    return;
  }
  const hasSub = isSubmenuModelRow(row);
  if (!hasSub) {
    dispatchRealClick(row);
    setTimeout(() => {
      if (onDone) onDone(true);
    }, 90);
    return;
  }

  // Snapshot any already-open flyouts (e.g. from a different row) so we don't click a stale model's effort item!
  const prevFlyouts = new Set(findNativeEffortFlyoutCards());
  const rowAlreadyOpen = row.getAttribute('data-state') === 'open' || row.getAttribute('aria-expanded') === 'true';

  // Radix DropdownMenuSubTrigger / React 18+ opens its effort submenu on pointerover/pointerenter/pointermove + focus/ArrowRight
  try {
    const r = row.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const opts = { bubbles: true, cancelable: true, view: window, clientX: cx, clientY: cy };
    row.focus?.();
    row.dispatchEvent(new PointerEvent('pointerover', { ...opts, pointerId: 1, pointerType: 'mouse' }));
    row.dispatchEvent(new PointerEvent('pointerenter', { ...opts, pointerId: 1, pointerType: 'mouse' }));
    row.dispatchEvent(new PointerEvent('pointermove', { ...opts, pointerId: 1, pointerType: 'mouse' }));
    row.dispatchEvent(new MouseEvent('mouseover', opts));
    row.dispatchEvent(new MouseEvent('mouseenter', opts));
    row.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', code: 'ArrowRight', bubbles: true, cancelable: true }));
  } catch {}

  let tries = 0;
  const pollSub = () => {
    tries++;
    const curFlyouts = findNativeEffortFlyoutCards();
    for (const f of curFlyouts) {
      f.style.setProperty('opacity', '0', 'important');
    }
    const isNowOpen = row.getAttribute('data-state') === 'open' || row.getAttribute('aria-expanded') === 'true';
    const hasFreshFlyout = curFlyouts.some((f) => !prevFlyouts.has(f));
    const canAcceptFlyout = curFlyouts.length > 0 && (prevFlyouts.size === 0 || rowAlreadyOpen || isNowOpen || hasFreshFlyout || tries >= 4);

    if (canAcceptFlyout) {
      const effItem = findEffortMenuItem(preferredEffort, mainMenu);
      if (effItem) {
        try { effItem.focus?.(); } catch {}
        dispatchRealClick(effItem);
        try {
          effItem.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
        } catch {}
        setTimeout(() => {
          if (onDone) onDone(true);
        }, 95);
        return;
      }
    }
    if (tries === 3) {
      // Fallback: some builds open submenu on click
      dispatchRealClick(row);
    }
    if (tries < 10) {
      setTimeout(pollSub, 35);
    } else {
      // Maybe row already selected and closed menu
      const stillOpen = findModelMenuContainers().length > 0;
      if (onDone) onDone(!stillOpen);
    }
  };
  setTimeout(pollSub, 45);
}

function switchRealModelSilently(targetOrig, cfg, preferredEffort, forceEffort) {
  return new Promise((resolve) => {
    const composer = findComposerCard();
    const trigger = findModelTriggerButton(composer);
    if (!trigger) return resolve(false);

    const curOrig = (trigger.getAttribute('data-qusa-trigger-orig') || '').trim();
    if (!forceEffort && curOrig && curOrig.toLowerCase() === targetOrig.toLowerCase()) {
      cfg.autoLastChosenOrig = curOrig;
      saveConfig(cfg);
      syncActiveCustomLabel(cfg);
      return resolve(true);
    }

    // Temporarily hide popper menu with opacity:0 ONLY (NEVER visibility:hidden or pointer-events:none, which break Radix focus/select!)
    let hideSt = document.getElementById('qusa-auto-hide-menu-style');
    if (!hideSt) {
      hideSt = document.createElement('style');
      hideSt.id = 'qusa-auto-hide-menu-style';
      hideSt.textContent = '[data-radix-popper-content-wrapper], [role="menu"], [role="listbox"], .qusa-submenu-glass-portal { opacity: 0 !important; }';
      document.head.appendChild(hideSt);
    }

    const cleanup = (ok) => {
      try { hideSt.remove(); } catch {}
      if (document.body) document.body.removeAttribute('data-qusa-silent-selecting');
      isSelectingCustomBase = false;
      syncNativeEffortSubmenuSuppression(loadConfig());
      resolve(ok);
    };

    if (document.body) document.body.setAttribute('data-qusa-silent-selecting', '1');
    document.querySelectorAll('[data-qusa-native-effort-sub="1"]').forEach((el) => el.removeAttribute('data-qusa-native-effort-sub'));
    isSelectingCustomBase = true;
    try { dispatchRealClick(trigger); } catch { return cleanup(false); }

    let attempts = 0;
    const pollMenu = () => {
      attempts++;
      const menus = findModelMenuContainers();
      if (menus.length > 0) {
        const mainMenu = menus[0];
        const rows = findRealModelRows(mainMenu).filter((r) => r.row.getAttribute('data-qusa-orchestrator') !== '1');
        const targetLow = targetOrig.toLowerCase();
        const match = rows.find((r) => r.orig.toLowerCase() === targetLow)
          || rows.find((r) => r.orig.toLowerCase().includes(targetLow) || targetLow.includes(r.orig.toLowerCase()))
          || rows.find((r) => r.row.querySelector('[data-qusa-native-check="1"]'));
        if (match) {
          activateRowSilentlyWithoutFlash(match.row, mainMenu, preferredEffort || 'Medium', false, (ok) => {
            if (findModelMenuContainers().length > 0) {
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            }
            if (ok) {
              document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
                el.setAttribute('data-qusa-trigger-orig', match.orig);
              });
              cfg.autoLastChosenOrig = match.orig;
              saveConfig(cfg);
              window.__qusaForcedEffortAt = 0;
              syncActiveCustomLabel(cfg);
            }
            setTimeout(() => cleanup(ok), 45);
          }, true);
          return;
        }
      }
      if (attempts < 12) {
        setTimeout(pollMenu, 40);
      } else {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        cleanup(false);
      }
    };
    setTimeout(pollMenu, 45);
  });
}

function syncActiveCustomLabel(cfg) {
  if (cfg && cfg.autoModelEnabled) {
    cfg.autoModelEnabled = false;
    saveConfig(cfg);
  }
  const activeCm = getActiveCustomModel(cfg);
  const buttons = document.querySelectorAll('button, [role="button"]');
  for (const btn of buttons) {
    if (btn.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-win-controls, [role="menu"], [role="listbox"], .qusa-native-custom-model')) continue;
    const rect = btn.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;

    // Detect if Antigravity natively changed the model text inside the button (e.g. via Effort submenu or switching chats!)
    let orig = btn.getAttribute('data-qusa-trigger-orig');
    const txt = (btn.textContent || '').trim();
    if (orig && !activeCm) {
      const span = btn.querySelector('[data-qusa-trigger-span]') || btn;
      const walker = document.createTreeWalker(span, NodeFilter.SHOW_TEXT);
      const tn = walker.nextNode();
      const curVal = tn ? (tn.nodeValue || '').trim() : '';
      const expectedRenamed = getDisplayModelName(orig, cfg);
      if (curVal && curVal !== expectedRenamed && curVal !== orig && MODEL_NAME_RE.test(curVal)) {
        // React updated the underlying model to a new real model -> adopt it as the new orig!
        orig = curVal;
        btn.setAttribute('data-qusa-trigger-orig', orig);
        if (span && span !== btn) span.setAttribute('data-qusa-trigger-span', orig);
      }
    }
    if (!orig && txt.length <= 64 && !btn.closest('.prose')) {
      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
      let n = walker.nextNode();
      while (n) {
        const tv = (n.nodeValue || '').trim();
        if (tv && MODEL_NAME_RE.test(tv) && tv.length <= 64) {
          orig = tv;
          btn.setAttribute('data-qusa-trigger-orig', orig);
          if (n.parentElement) n.parentElement.setAttribute('data-qusa-trigger-span', orig);
          break;
        }
        // Reverse-lookup if button text was already renamed (e.g. "Alisa GPT") before orig attribute was attached!
        if (tv && cfg && cfg.modelRenames) {
          const tvLow = tv.toLowerCase();
          for (const [origKey, renamedVal] of Object.entries(cfg.modelRenames)) {
            if (renamedVal && renamedVal.trim().toLowerCase() === tvLow) {
              orig = origKey.trim();
              btn.setAttribute('data-qusa-trigger-orig', orig);
              if (n.parentElement) n.parentElement.setAttribute('data-qusa-trigger-span', orig);
              break;
            }
          }
          if (orig) break;
        }
        n = walker.nextNode();
      }
    }
    if (orig) {
      const span = btn.querySelector('[data-qusa-trigger-span]') || btn;
      const walker = document.createTreeWalker(span, NodeFilter.SHOW_TEXT);
      const tn = walker.nextNode();
      if (tn) {
        const desired = activeCm ? activeCm.name : getDisplayModelName(orig, cfg);
        if (activeCm) btn.title = `${activeCm.name} (база: ${activeCm.baseModel || orig})`;
        const curRaw = tn.nodeValue || '';
        const leadWs = (curRaw.match(/^\s*/) || [''])[0];
        const trailWs = (curRaw.match(/\s*$/) || [''])[0];
        if (curRaw.trim() !== desired) {
          tn.nodeValue = leadWs + desired + trailWs;
        }
      }
      // Show or hide the trailing effort label AND guarantee a visible space between model name & effort!
      const btnWalker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
      let bn = btnWalker.nextNode();
      while (bn) {
        if (bn !== tn) {
          const bRaw = bn.nodeValue || '';
          const bVal = bRaw.trim();
          const bParent = bn.parentElement;
          const isEffNode = /^(Minimal|Low|Medium|High|Extra(?:\s+High)?|Max|Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)$/i.test(bVal) || (bParent && bParent.getAttribute('data-qusa-effort-node') === '1');
          if (isEffNode && bParent) {
            if (bParent !== btn && bParent !== span) {
              bParent.setAttribute('data-qusa-effort-node', '1');
            }
            // Ensure space exists if model name text node didn't end with space and effort node doesn't start with space
            if (tn && !/\s$/.test(tn.nodeValue || '') && !/^\s/.test(bRaw)) {
              tn.nodeValue = (tn.nodeValue || '') + ' ';
            }
            if (activeCm) {
              const cmEffort = activeCm.effort !== undefined ? activeCm.effort : 'Средний';
              if (!cmEffort) {
                bParent.setAttribute('data-qusa-hidden-effort', '1');
              } else {
                bParent.removeAttribute('data-qusa-hidden-effort');
                if (bVal !== cmEffort) bn.nodeValue = bRaw.replace(bVal, cmEffort);
              }
            } else {
              bParent.removeAttribute('data-qusa-hidden-effort');
              // Immediately mirror the user's chosen Claude reasoning slider level on the trigger button while menu is open!
              const pendEff = window.__qusaPendingEffortCommit && window.__qusaPendingEffortCommit.effortRu;
              if (pendEff && bVal !== pendEff) {
                bn.nodeValue = bRaw.replace(bVal, pendEff);
              }
            }
            break;
          }
        }
        bn = btnWalker.nextNode();
      }
      // Apply custom model icon (or restore native icon) on composer trigger button
      applyIconToContainer(btn, orig, cfg);
    }
  }
}

let isSelectingCustomBase = false;

function syncModelDropdowns(cfg) {
  if (!window.__qusaCmSubDismissBound) {
    window.__qusaCmSubDismissBound = true;
    document.addEventListener('click', (e) => {
      const sub = document.getElementById('qusa-cm-effort-sub');
      if (sub && !sub.contains(e.target)) {
        sub.style.display = 'none';
      }
      // If user clicked a native Effort submenu option (Low / Medium / High / Max / Низкий / Средний / Высокий / Макс.),
      // update data-qusa-trigger-orig to the hovered real model and clear any custom/auto model override!
      const item = e.target && e.target.closest ? e.target.closest('[role="menuitem"], [role="menuitemradio"], [role="option"]') : null;
      if (item && !item.closest('#qusa-cm-effort-sub, .qusa-native-custom-model')) {
        const it = (item.textContent || '').trim();
        if (/^(Low|Medium|High|Max|Низкий|Средний|Высокий|Макс\.?)$/i.test(it)) {
          if (!isSelectingCustomBase && (cfg.activeCustomModelId || cfg.autoModelEnabled)) {
            cfg.activeCustomModelId = null;
            cfg.autoModelEnabled = false;
            saveConfig(cfg);
          }
          const pickedOrig = window.__qusaLastHoveredModelOrig;
          setTimeout(() => {
            if (pickedOrig && findModelMenuContainers().length === 0) {
              document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
                el.setAttribute('data-qusa-trigger-orig', pickedOrig);
              });
            }
            syncActiveCustomLabel(cfg);
          }, 110);
        }
      }
    }, true);
  }

  // Global window-capture hover blocker when Claude reasoning bar is active (runs BEFORE React #root & Floating-UI!)
  if (!window.__qusaWindowHoverBlockBound) {
    window.__qusaWindowHoverBlockBound = true;
    const blockNativeHover = (ev) => {
      if (isSelectingCustomBase || !ev.isTrusted) return;
      const curCfg = loadConfig();
      if (!curCfg || !curCfg.claudeEffortBar) return;
      const t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('#qusa-split-model-sub, #qusa-split-effort-sub, #qusa-claude-effort-bar, .qusa-split-cat-row')) return;
      const modelRow = t.closest('[data-qusa-orig-model]');
      if (!modelRow || modelRow.getAttribute('data-qusa-orchestrator') === '1' || modelRow.hasAttribute('data-qusa-trigger-orig')) return;
      if (!modelRow.closest('[role="menu"], [role="listbox"], [data-radix-menu-content], [data-radix-popper-content-wrapper]')) return;
      ev.stopImmediatePropagation();
    };
    window.addEventListener('pointerover', blockNativeHover, true);
    window.addEventListener('pointerenter', blockNativeHover, true);
    window.addEventListener('mouseover', blockNativeHover, true);
    window.addEventListener('mouseenter', blockNativeHover, true);
    window.addEventListener('pointermove', blockNativeHover, true);
  }

  // Clean up floating split-model submenu & update body attribute (suppress native effort flyouts AFTER tagging mainMenus!)
  if (document.body) {
    document.body.setAttribute('data-qusa-claude-effort-on', cfg.claudeEffortBar ? '1' : '0');
  }

  // Only remove custom rows that ever strayed into an Effort/Usage submenu — NEVER delete from the main model list!
  const mainMenus = findModelMenuContainers();
  if (mainMenus.length === 0) {
    const sub = document.getElementById('qusa-cm-effort-sub');
    if (sub) sub.style.display = 'none';
    const csub = document.getElementById('qusa-carbon-sub');
    if (csub) { csub.classList.remove('open'); csub.style.display = 'none'; }
    const ssub = document.getElementById('qusa-split-model-sub');
    if (ssub) ssub.style.display = 'none';
    const sesub = document.getElementById('qusa-split-effort-sub');
    if (sesub) sesub.style.display = 'none';
    syncNativeEffortSubmenuSuppression(cfg);
    // If user adjusted the Claude reasoning slider while menu was open and just closed the menu -> commit the real effort silently now!
    if (window.__qusaPendingEffortCommit && !isSelectingCustomBase && !window.__qusaCommittingPendingEffort) {
      const pend = window.__qusaPendingEffortCommit;
      window.__qusaPendingEffortCommit = null;
      if (pend.orig && pend.effortEn) {
        window.__qusaCommittingPendingEffort = true;
        setTimeout(() => {
          switchRealModelSilently(pend.orig, cfg, pend.effortEn, true).finally(() => {
            window.__qusaCommittingPendingEffort = false;
            syncActiveCustomLabel(cfg);
          });
        }, 110);
      }
    }
  }
  document.querySelectorAll('.qusa-native-custom-model').forEach((n) => {
    if (n.classList.contains('qusa-auto-model-row')) {
      n.remove();
      return;
    }
    const parentMenu = n.closest('[role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]');
    if (parentMenu && parentMenu.querySelectorAll('[data-qusa-orig-model]').length < 4 && !mainMenus.some((mm) => mm.contains(n))) {
      n.remove();
    }
  });

  const isStandaloneOverrideActive = Boolean(getActiveCustomModel(cfg));

  for (const menu of mainMenus) {
    const realRows = findRealModelRows(menu);
    if (!isMainModelPickerMenu(menu, realRows)) {
      continue;
    }
    if (isStandaloneOverrideActive) {
      menu.setAttribute('data-qusa-override-active', '1');
    } else {
      menu.removeAttribute('data-qusa-override-active');
    }
    const popperWrap = menu.closest('[data-radix-popper-content-wrapper]');
    if (popperWrap) popperWrap.setAttribute('data-qusa-main-model-wrapper', '1');

    let addedNew = false;
    for (const { row, orig } of realRows) {
      if (registerKnownModel(cfg, orig, true)) addedNew = true;
      const isOrch = /\b(orchestrator|main\s+agent|subagent|agent\s+mode)\b|оркестратор|основной\s+агент/i.test(orig + ' ' + (row.textContent || ''));
      if (isOrch) {
        row.setAttribute('data-qusa-orchestrator', '1');
      } else {
        row.removeAttribute('data-qusa-orchestrator');
      }

      // Tag native checkmark SVGs AND trailing chevron SVGs (so Claude effort mode hides ALL chevrons on LLM rows, NEVER on Orchestrator!)
      const rRect = row.getBoundingClientRect();
      row.querySelectorAll('svg').forEach((sv) => {
        const sr = sv.getBoundingClientRect();
        const html = (sv.innerHTML || '') + ' ' + (sv.getAttribute('class') || '');
        const isInfoCircle = /<circle|M12\s*16|12\.01|info/i.test(html);
        const isExplicitCheck = /lucide-check|M20\s*6|m5\s*12|M5\s*12|points="20\s*6/i.test(html);
        const isChevronRight = /chevron|m9\s*18|M9\s*18|M9\s*6|9\s+18\s+15\s+12|9\s+6\s+15\s+12|6\s+9\s+12/i.test(html);
        const isFarRight = rRect.width > 80 && sr.width > 0 && sr.right >= rRect.right - 36 && !isInfoCircle;
        if (isExplicitCheck) {
          sv.setAttribute('data-qusa-native-check', '1');
        } else if (!isOrch && (isChevronRight || (isFarRight && !isExplicitCheck && sr.right >= rRect.right - 26))) {
          sv.setAttribute('data-qusa-chevron', '1');
        } else if (isFarRight && !isChevronRight) {
          sv.setAttribute('data-qusa-native-check', '1');
        }
      });

      // Apply custom model icon (or restore original)
      applyIconToContainer(row, orig, cfg);

      const titleSpan = row.querySelector('[data-qusa-model-title]');
      if (titleSpan) {
        const desired = getDisplayModelName(orig, cfg);
        const walker = document.createTreeWalker(titleSpan, NodeFilter.SHOW_TEXT);
        const tn = walker.nextNode();
        if (tn && (tn.nodeValue || '').trim() !== desired) {
          tn.nodeValue = desired;
        }
      }

      if (!row.getAttribute('data-qusa-real-bound')) {
        row.setAttribute('data-qusa-real-bound', '1');
        // When Claude reasoning bar is ON, stop ALL hover/pointer events on LLM rows from opening native effort flyout (NEVER block Orchestrator!)
        const blockSubHover = (ev) => {
          if (row.getAttribute('data-qusa-orchestrator') === '1') return;
          const liveCfg = loadConfig();
          if (liveCfg && liveCfg.claudeEffortBar && !isSelectingCustomBase && ev.isTrusted) {
            ev.stopImmediatePropagation();
          }
        };
        row.addEventListener('pointerenter', blockSubHover, true);
        row.addEventListener('pointerover', blockSubHover, true);
        row.addEventListener('pointermove', blockSubHover, true);
        row.addEventListener('mouseenter', blockSubHover, true);
        row.addEventListener('mouseover', blockSubHover, true);
        row.addEventListener('mouseenter', () => {
          window.__qusaLastHoveredModelOrig = orig;
          const sub = document.getElementById('qusa-cm-effort-sub');
          if (sub) sub.style.display = 'none';
          const ssub = document.getElementById('qusa-split-model-sub');
          if (ssub) ssub.style.display = 'none';
          const sesub = document.getElementById('qusa-split-effort-sub');
          if (sesub) sesub.style.display = 'none';
          document.querySelectorAll('.qusa-split-cat-row.open').forEach((x) => x.classList.remove('open'));
          if (row.getAttribute('data-qusa-carbon') !== '1') {
            const csub = document.getElementById('qusa-carbon-sub');
            if (csub) { csub.classList.remove('open'); csub.style.display = 'none'; }
          }
        });
        row.addEventListener('click', (ev) => {
          if (isSelectingCustomBase) return;
          if (row.getAttribute('data-qusa-orchestrator') === '1') return;
          if (row.getAttribute('data-qusa-carbon') === '1') return;
          const liveCfg = loadConfig();
          window.__qusaPendingEffortCommit = null;
          if (liveCfg.activeCustomModelId || liveCfg.autoModelEnabled) {
            liveCfg.activeCustomModelId = null;
            liveCfg.autoModelEnabled = false;
            saveConfig(liveCfg);
          }

          if (liveCfg.claudeEffortBar && ev.isTrusted) {
            ev.preventDefault();
            ev.stopPropagation();
            ev.stopImmediatePropagation();
            const targetLevels = getEffortLevelsForModel(orig, row);
            const barLvlEl = document.querySelector('#qusa-claude-effort-bar .qusa-ceb-level');
            const barEntry = barLvlEl ? normalizeEffortEntry(barLvlEl.textContent || '') : null;
            let chosenEff = 'High';
            if (targetLevels.length > 0) {
              if (barEntry) {
                const exact = targetLevels.find((l) => l.key === barEntry.key);
                chosenEff = exact ? exact.en : targetLevels[targetLevels.length - 1].en;
              } else if (typeof window.__qusaForcedEffortIdx === 'number' && Date.now() - (window.__qusaForcedEffortAt || 0) < 12000) {
                chosenEff = (targetLevels[Math.min(targetLevels.length - 1, Math.max(0, window.__qusaForcedEffortIdx))] || targetLevels[0]).en;
              } else {
                const actInfo = getCurrentActiveModelAndEffort(realRows, liveCfg);
                chosenEff = (targetLevels[Math.min(targetLevels.length - 1, Math.max(0, actInfo.idx))] || targetLevels[0]).en;
              }
            }
            const finishNormalSelect = (ok) => {
              if (ok) {
                document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
                  el.setAttribute('data-qusa-trigger-orig', orig);
                });
                liveCfg.autoLastChosenOrig = orig;
                saveConfig(liveCfg);
              }
              syncActiveCustomLabel(liveCfg);
            };
            activateRowSilentlyWithoutFlash(row, menu, chosenEff, false, (ok) => {
              if (!ok) {
                switchRealModelSilently(orig, liveCfg, chosenEff, true).then(finishNormalSelect);
              } else {
                if (findModelMenuContainers().length > 0) {
                  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                }
                finishNormalSelect(true);
              }
            });
            return;
          }

          const rowTxt = (row.textContent || '');
          const rowEffMatch = rowTxt.match(/\b(Minimal|Low|Medium|High|XHigh|Extra(?:\s*High)?|Max)\b|(Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)/i);
          const rowPreferredEffort = rowEffMatch ? rowEffMatch[0] : 'High';
          setTimeout(() => {
            if (findModelMenuContainers().length === 0) {
              document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
                el.setAttribute('data-qusa-trigger-orig', orig);
              });
              syncActiveCustomLabel(liveCfg);
            } else if (isSubmenuModelRow(row)) {
              activateRowSilentlyWithoutFlash(row, menu, rowPreferredEffort, false, (ok) => {
                if (ok && findModelMenuContainers().length === 0) {
                  document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
                    el.setAttribute('data-qusa-trigger-orig', orig);
                  });
                }
                syncActiveCustomLabel(liveCfg);
              });
            }
          }, 115);
        }, true);
      }
    }
    if (addedNew && window.__qusaRenderModelsTab) {
      window.__qusaRenderModelsTab();
    }

    // Visual unlock for Carbon directly inside the live model picker menu (works for ANY DOM tag/role/wrapper!)
    if (cfg.carbonVisual) {
      unlockCarbonInModelMenu(menu, realRows, cfg);
    }

    // Apply Split Models (Gemini / Claude grouped submenus, Orchestrator untouched!) & Claude-style Reasoning Bar above Usage
    syncSplitModelsMenu(menu, realRows, cfg);
    syncClaudeEffortBar(menu, realRows, cfg);
    syncNativeEffortSubmenuSuppression(cfg);

    // Inject custom models AFTER the last real model row (BEFORE the divider & View Usage!)
    const lastRealRow = realRows.length > 0 ? realRows[realRows.length - 1].row : null;
    const listHost = (lastRealRow && lastRealRow.parentElement) || menu;
    const customList = Array.isArray(cfg.customModels) ? cfg.customModels : [];
    const sig = JSON.stringify({
      active: cfg.activeCustomModelId,
      list: customList.map((m) => [m.id, m.name, m.baseModel, m.effort, m.showNewBadge, m.prompt]),
      realCount: realRows.length,
    });

    const existingCustomNodes = menu.querySelectorAll('.qusa-native-custom-model');
    if (listHost.getAttribute('data-qusa-cm-sig') === sig && existingCustomNodes.length === customList.length) continue;
    listHost.setAttribute('data-qusa-cm-sig', sig);

    // Clear previously injected custom rows in this menu
    existingCustomNodes.forEach((n) => n.remove());
    if (customList.length === 0) continue;

    // Copy visual metrics from an unselected real model row so typography matches 1:1
    const sampleRow = (realRows.length >= 2 ? realRows[realRows.length - 1].row : lastRealRow);
    const sampleCs = sampleRow ? getComputedStyle(sampleRow) : null;
    const insertBeforeNode = lastRealRow ? lastRealRow.nextSibling : null;

    const selectCustomModel = (cm) => {
      cfg.autoModelEnabled = false;
      cfg.activeCustomModelId = cm.id;
      saveConfig(cfg);
      const sub = document.getElementById('qusa-cm-effort-sub');
      if (sub) sub.style.display = 'none';

      const targetLower = (cm.baseModel || '').trim().toLowerCase();
      const matchRow = realRows.find((r) => r.orig.toLowerCase() === targetLower)
        || realRows.find((r) => r.orig.toLowerCase().includes(targetLower) || targetLower.includes(r.orig.toLowerCase()));
      if (matchRow) {
        isSelectingCustomBase = true;
        activateRealModelRow(matchRow.row, menu, cm.effort || 'Medium', () => {
          if (findModelMenuContainers().length > 0) {
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          }
          document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
            el.setAttribute('data-qusa-trigger-orig', matchRow.orig);
          });
          setTimeout(() => {
            isSelectingCustomBase = false;
            syncActiveCustomLabel(cfg);
          }, 90);
        });
      } else {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        syncActiveCustomLabel(cfg);
      }
    };

    for (const cm of customList) {
      const opt = document.createElement('div');
      const isActive = cfg.activeCustomModelId === cm.id;
      opt.setAttribute('role', sampleRow ? (sampleRow.getAttribute('role') || 'menuitem') : 'menuitem');
      opt.setAttribute('tabindex', '0');
      opt.setAttribute('data-qusa-skip', '1');
      opt.className = 'qusa-native-custom-model' + (isActive ? ' active' : '');
      if (sampleCs) {
        if (sampleCs.padding && sampleCs.padding !== '0px') opt.style.padding = sampleCs.padding;
        if (sampleCs.fontSize) opt.style.fontSize = sampleCs.fontSize;
        if (sampleCs.fontFamily) opt.style.fontFamily = sampleCs.fontFamily;
        if (sampleCs.minHeight && sampleCs.minHeight !== '0px') opt.style.minHeight = sampleCs.minHeight;
        if (sampleCs.height && sampleCs.height !== 'auto' && parseFloat(sampleCs.height) >= 24 && parseFloat(sampleCs.height) <= 44) {
          opt.style.height = sampleCs.height;
        }
        if (sampleCs.borderRadius) opt.style.borderRadius = sampleCs.borderRadius;
        if (!isActive && sampleCs.fontWeight) opt.style.fontWeight = sampleCs.fontWeight;
      }

      const leftWrap = document.createElement('div');
      leftWrap.className = 'qusa-ncm-left';

      const nameEl = document.createElement('span');
      nameEl.className = 'qusa-ncm-name';
      nameEl.textContent = cm.name;
      leftWrap.appendChild(nameEl);

      const curEffort = cm.effort !== undefined ? cm.effort : 'Средний';
      let effortSpan = null;
      if (curEffort) {
        effortSpan = document.createElement('span');
        effortSpan.className = 'qusa-ncm-effort';
        effortSpan.textContent = curEffort;
        leftWrap.appendChild(effortSpan);
      }

      if (cm.showNewBadge) {
        const newBadge = document.createElement('span');
        newBadge.className = 'qusa-ncm-badge-new';
        newBadge.innerHTML = '<span>Новое</span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.75"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
        leftWrap.appendChild(newBadge);
      }

      opt.appendChild(leftWrap);

      const rightWrap = document.createElement('div');
      rightWrap.className = 'qusa-ncm-right';

      if (isActive) {
        const chk = document.createElement('span');
        chk.className = 'qusa-ncm-check';
        chk.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
        rightWrap.appendChild(chk);
      }

      if (curEffort) {
        const arr = document.createElement('span');
        arr.className = 'qusa-ncm-arrow';
        arr.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';
        rightWrap.appendChild(arr);

        const showEffortSub = () => {
          let sub = document.getElementById('qusa-cm-effort-sub');
          if (!sub) {
            sub = document.createElement('div');
            sub.id = 'qusa-cm-effort-sub';
            sub.setAttribute('data-qusa-skip', '1');
            sub.style.cssText = 'position:fixed;z-index:100025;min-width:138px;padding:5px;border-radius:10px;background:rgba(10,14,24,0.94);border:1px solid var(--qusa-border);backdrop-filter:blur(20px);box-shadow:0 14px 36px rgba(0,0,0,0.72);font-family:system-ui,-apple-system,sans-serif;font-size:12.5px;';
            document.body.appendChild(sub);
          }
          const r = opt.getBoundingClientRect();
          let leftPos = r.right + 6;
          if (leftPos + 145 > window.innerWidth) leftPos = Math.max(8, r.left - 148);
          sub.style.left = `${Math.round(leftPos)}px`;
          sub.style.top = `${Math.max(8, Math.round(r.top - 4))}px`;
          sub.style.display = 'block';
          sub.innerHTML = '';

          for (const lvl of ['Низкий', 'Средний', 'Высокий', 'Макс.']) {
            const item = document.createElement('div');
            const activeLvl = (cm.effort !== undefined ? cm.effort : 'Средний') === lvl;
            item.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:6px;cursor:pointer;color:${activeLvl ? '#ffffff' : 'rgba(226,232,240,0.80)'};font-weight:${activeLvl ? '600' : '400'};background:${activeLvl ? 'rgba(255,255,255,0.06)' : 'transparent'};`;
            item.innerHTML = `<span>${lvl}</span><span>${activeLvl ? '✓' : ''}</span>`;
            item.addEventListener('mouseenter', () => { item.style.background = 'rgba(255,255,255,0.10)'; });
            item.addEventListener('mouseleave', () => { item.style.background = activeLvl ? 'rgba(255,255,255,0.06)' : 'transparent'; });
            item.addEventListener('click', (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              cm.effort = lvl;
              if (effortSpan) effortSpan.textContent = lvl;
              saveConfig(cfg);
              selectCustomModel(cm);
            });
            sub.appendChild(item);
          }
        };

        opt.addEventListener('mouseenter', showEffortSub);
      } else {
        opt.addEventListener('mouseenter', () => {
          const sub = document.getElementById('qusa-cm-effort-sub');
          if (sub) sub.style.display = 'none';
        });
      }

      opt.appendChild(rightWrap);

      opt.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectCustomModel(cm);
      });

      if (insertBeforeNode && insertBeforeNode.parentElement === listHost) {
        listHost.insertBefore(opt, insertBeforeNode);
      } else {
        listHost.appendChild(opt);
      }
    }
  }
}

function unlockCarbonInModelMenu(menu, realRows, cfg) {
  if (!menu || !cfg || !cfg.carbonVisual) return;

  // Sample exact typography/color from an UNSELECTED unlocked sibling model row (e.g. Gemini 4 Argon / Claude Opus)
  // NEVER copy the bright bold selected row (with ✓) so Carbon does NOT glow as if selected!
  let sampleColor = 'rgba(226, 232, 240, 0.72)';
  let sampleFontFamily = '';
  let sampleFontSize = '';
  let sampleFontWeight = '400';
  let sampleLetterSpacing = '';
  let sampleNewColor = 'rgba(226, 232, 240, 0.54)';
  let listHost = null;
  let fallbackRowItem = null;
  let pickedUnselected = null;
  for (const item of (realRows || [])) {
    if (!item || !item.row) continue;
    if (!listHost && item.row.parentElement) listHost = item.row.parentElement;
    if (/\bCarbon\b/i.test(item.orig || '')) continue;
    if (item.row.disabled || item.row.getAttribute('aria-disabled') === 'true' || item.row.hasAttribute('data-disabled')) continue;
    const cs = getComputedStyle(item.row);
    if (parseFloat(cs.opacity || '1') < 0.55) continue;
    if (!fallbackRowItem) fallbackRowItem = item;
    const isCheckedRow = Boolean(
      item.row.querySelector('[data-qusa-native-check="1"]') ||
      item.row.getAttribute('aria-checked') === 'true' ||
      item.row.getAttribute('aria-selected') === 'true' ||
      item.row.getAttribute('data-state') === 'checked'
    );
    if (isCheckedRow) continue;
    const titleNode = item.row.querySelector('[data-qusa-model-title]') || item.row.querySelector('span') || item.row;
    const tcs = getComputedStyle(titleNode);
    const fw = parseInt(tcs.fontWeight || '400', 10) || 400;
    // Prefer a normal-weight unselected row over a bold active row
    if (fw >= 600 && !pickedUnselected) {
      fallbackRowItem = item;
      continue;
    }
    pickedUnselected = item;
    break;
  }
  const refItem = pickedUnselected || fallbackRowItem;
  if (refItem && refItem.row) {
    const titleNode = refItem.row.querySelector('[data-qusa-model-title]') || refItem.row.querySelector('span') || refItem.row;
    const tcs = getComputedStyle(titleNode);
    if (pickedUnselected && tcs.color) sampleColor = tcs.color;
    if (tcs.fontFamily) sampleFontFamily = tcs.fontFamily;
    if (tcs.fontSize) sampleFontSize = tcs.fontSize;
    if (pickedUnselected && tcs.fontWeight) sampleFontWeight = tcs.fontWeight;
    if (tcs.letterSpacing) sampleLetterSpacing = tcs.letterSpacing;
    refItem.row.querySelectorAll('span').forEach((sp) => {
      if (/^(Новое|New)$/i.test((sp.textContent || '').trim())) {
        const ncs = getComputedStyle(sp);
        if (ncs.color) sampleNewColor = ncs.color;
      }
    });
  }

  // Collect ALL custom renamed aliases of Carbon (e.g. "Gemini 4 Carbon" -> "ALISA X GIGACODE") so visual unlock ALWAYS works even after rename!
  const carbonAliases = new Set();
  const renames = (cfg && cfg.modelRenames) || {};
  for (const [k, v] of Object.entries(renames)) {
    if (/\bCarbon\b/i.test(k) && v && String(v).trim()) {
      carbonAliases.add(String(v).trim().toLowerCase());
    }
  }
  const matchesCarbonText = (txt) => {
    const clean = (txt || '').trim();
    if (!clean) return false;
    if (/\bCarbon\b/i.test(clean)) return true;
    const low = clean.toLowerCase();
    for (const al of carbonAliases) {
      if (low === al || low.includes(al)) return true;
    }
    return false;
  };
  const resolveMenuRowFromEl = (el) => {
    if (!el || el === menu) return null;
    if (listHost && listHost.contains(el)) {
      let cur = el;
      while (cur && cur.parentElement && cur.parentElement !== listHost) {
        cur = cur.parentElement;
      }
      if (cur && cur.parentElement === listHost) return cur;
    }
    return el.closest('[role="menuitem"], [role="option"], [role="menuitemradio"], button, li') || el.parentElement;
  };

  // Locate Carbon rows via ALL 3 signals: (1) realRows orig name, (2) data-qusa-orig-* attributes, (3) text nodes (Carbon OR its custom rename alias!)
  const carbonRows = [];
  const addedRowSet = new Set();
  const pushCarbonRow = (row, titleEl) => {
    if (!row || row === menu || addedRowSet.has(row)) return;
    if (row.closest('#qusa-carbon-sub, .qusa-native-custom-model')) return;
    let resolvedTitle = titleEl;
    if (!resolvedTitle || !row.contains(resolvedTitle)) {
      resolvedTitle = row.querySelector('[data-qusa-model-title], [data-qusa-orig-text]');
      if (!resolvedTitle) {
        const tw = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let firstTn = tw.nextNode();
        while (firstTn && !(firstTn.nodeValue || '').trim()) firstTn = tw.nextNode();
        resolvedTitle = (firstTn && firstTn.parentElement) || row;
      }
    }
    addedRowSet.add(row);
    carbonRows.push({ row, titleEl: resolvedTitle });
  };

  // Signal 1: realRows whose orig name contains Carbon
  for (const item of (realRows || [])) {
    if (item && item.row && /\bCarbon\b/i.test(item.orig || '')) {
      pushCarbonRow(item.row, null);
    }
  }
  // Signal 2: tagged elements whose original model/text attribute contains Carbon
  menu.querySelectorAll('[data-qusa-orig-model], [data-qusa-orig-text]').forEach((el) => {
    const o1 = el.getAttribute('data-qusa-orig-model') || '';
    const o2 = el.getAttribute('data-qusa-orig-text') || '';
    if (/\bCarbon\b/i.test(o1) || /\bCarbon\b/i.test(o2)) {
      const r = resolveMenuRowFromEl(el);
      pushCarbonRow(r, el === r ? null : el);
    }
  });
  // Signal 3: text nodes matching "Carbon" OR any renamed alias (e.g. "ALISA X GIGACODE")
  const walker = document.createTreeWalker(menu, NodeFilter.SHOW_TEXT);
  let tn = walker.nextNode();
  while (tn) {
    const val = (tn.nodeValue || '').trim();
    if (val && matchesCarbonText(val)) {
      const p = tn.parentElement;
      if (p && !p.closest('#qusa-carbon-sub, .qusa-native-custom-model')) {
        const r = resolveMenuRowFromEl(p);
        pushCarbonRow(r, p);
      }
    }
    tn = walker.nextNode();
  }

  const seenRows = new Set();
  for (const { row, titleEl } of carbonRows) {
    if (seenRows.has(row)) continue;
    seenRows.add(row);

    row.style.setProperty('--qusa-carbon-fg', sampleColor);
    row.setAttribute('data-qusa-carbon', '1');
    titleEl.setAttribute('data-qusa-carbon-title', '1');
    titleEl.style.setProperty('color', sampleColor, 'important');
    if (sampleFontSize) titleEl.style.setProperty('font-size', sampleFontSize, 'important');
    if (sampleFontWeight) titleEl.style.setProperty('font-weight', sampleFontWeight, 'important');

    // Lift disabled / opacity / pointer-events / cursor off BOTH row AND every ancestor up to menu AND every descendant!
    let curEl = row;
    for (let d = 0; d < 5 && curEl && curEl !== menu; d++) {
      curEl.setAttribute('data-qusa-carbon-wrap', '1');
      if (curEl.hasAttribute('disabled')) curEl.removeAttribute('disabled');
      if (curEl.getAttribute('aria-disabled') === 'true') curEl.setAttribute('aria-disabled', 'false');
      if (curEl.hasAttribute('data-disabled')) curEl.removeAttribute('data-disabled');
      curEl.style.setProperty('opacity', '1', 'important');
      curEl.style.setProperty('filter', 'none', 'important');
      curEl.style.setProperty('pointer-events', 'auto', 'important');
      curEl.style.setProperty('cursor', 'pointer', 'important');
      curEl = curEl.parentElement;
    }
    row.querySelectorAll('*').forEach((ch) => {
      if (ch.closest('[data-qusa-carbon-lvl="1"], [data-qusa-carbon-new="1"], [data-qusa-carbon-arr="1"]')) return;
      if (ch.hasAttribute('disabled')) ch.removeAttribute('disabled');
      if (ch.getAttribute('aria-disabled') === 'true') ch.setAttribute('aria-disabled', 'false');
      if (ch.hasAttribute('data-disabled')) ch.removeAttribute('data-disabled');
      ch.style.setProperty('opacity', '1', 'important');
      ch.style.setProperty('filter', 'none', 'important');
      ch.style.setProperty('pointer-events', 'auto', 'important');
      ch.style.setProperty('cursor', 'pointer', 'important');
    });

    // Hide ANY locked/unavailable/upgrade/ultra/coming-soon badges or subtitles inside the Carbon row
    const badBadgeRe = /^(Unavailable|Недоступно|Coming soon|Скоро|Upgrade|Улучшить|Ultra|Google AI Ultra|Pro|Locked|Заблокировано|Not available|Недоступна)$/i;
    const badSubRe = /(Google AI Ultra|Upgrade to|Перейдите на|Requires Ultra|Требуется Ultra|Unavailable|Недоступно|Coming soon)/i;
    row.querySelectorAll('span, div, p, small').forEach((sp) => {
      if (sp === titleEl || sp.contains(titleEl)) return;
      if (sp.getAttribute('data-qusa-carbon-lvl') === '1' || sp.getAttribute('data-qusa-carbon-new') === '1' || sp.getAttribute('data-qusa-carbon-arr') === '1') return;
      const bt = (sp.textContent || '').trim();
      if (!bt) return;
      if (badBadgeRe.test(bt) || (bt.length <= 64 && badSubRe.test(bt) && !/\bCarbon\b/i.test(bt))) {
        sp.style.setProperty('display', 'none', 'important');
      }
    });

    const CARBON_LEVELS = ['Низкий', 'Средний', 'Высокий'];
    const curCarbonLvl = CARBON_LEVELS.includes(cfg.carbonLevel) ? cfg.carbonLevel : 'Средний';
    if (cfg.carbonLevel !== curCarbonLvl) {
      cfg.carbonLevel = curCarbonLvl;
    }

    if (sampleFontSize) row.style.setProperty('--qusa-carbon-sub-size', sampleFontSize);
    if (sampleNewColor) row.style.setProperty('--qusa-carbon-new-fg', sampleNewColor);

    if (!row.querySelector('[data-qusa-carbon-lvl="1"]')) {
      const lvlSpan = document.createElement('span');
      lvlSpan.setAttribute('data-qusa-carbon-lvl', '1');
      lvlSpan.textContent = curCarbonLvl;
      if (titleEl && titleEl.parentElement) {
        titleEl.parentElement.insertBefore(lvlSpan, titleEl.nextSibling);
      } else {
        row.appendChild(lvlSpan);
      }

      // Add "Новое" badge matching native new models (Alisa GPT / GigaChat / Claude Opus 3)
      const newBadge = document.createElement('span');
      newBadge.setAttribute('data-qusa-carbon-new', '1');
      newBadge.innerHTML = '<span>Новое</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.65;flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
      if (lvlSpan.parentElement) {
        lvlSpan.parentElement.insertBefore(newBadge, lvlSpan.nextSibling);
      } else {
        row.appendChild(newBadge);
      }

      // Hide any existing lock/unavailable SVG icons and append a clean native right chevron ">" aligned on the right!
      const chevronPath = '<path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      row.querySelectorAll('svg').forEach((sv) => {
        if (!sv.closest('[data-qusa-carbon-title="1"], [data-qusa-carbon-new="1"], [data-qusa-carbon-arr="1"]')) {
          sv.style.setProperty('display', 'none', 'important');
        }
      });
      if (!row.querySelector('[data-qusa-carbon-arr="1"]')) {
        const arr = document.createElement('span');
        arr.setAttribute('data-qusa-carbon-arr', '1');
        arr.style.cssText = `margin-left:auto;padding-left:8px;display:inline-flex;align-items:center;flex-shrink:0;color:${sampleColor};opacity:0.48;`;
        arr.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none">${chevronPath}</svg>`;
        row.appendChild(arr);
      }

      const hideSubNow = () => {
        const sub = document.getElementById('qusa-carbon-sub');
        if (sub) {
          sub.classList.remove('open');
          sub.style.display = 'none';
        }
      };
      const cancelHide = () => {
        if (window.__qusaCarbonHideTimer) {
          clearTimeout(window.__qusaCarbonHideTimer);
          window.__qusaCarbonHideTimer = null;
        }
      };
      const scheduleHide = () => {
        cancelHide();
        window.__qusaCarbonHideTimer = setTimeout(() => {
          window.__qusaCarbonHideTimer = null;
          hideSubNow();
        }, 160);
      };

      const showSub = () => {
        cancelHide();
        let sub = document.getElementById('qusa-carbon-sub');
        if (!sub) {
          sub = document.createElement('div');
          sub.id = 'qusa-carbon-sub';
          sub.setAttribute('data-qusa-skip', '1');
          sub.addEventListener('mouseenter', cancelHide);
          sub.addEventListener('mouseleave', scheduleHide);
          document.body.appendChild(sub);
        }
        // Inherit exact custom font + typography from the live model menu!
        const liveTcs = getComputedStyle(titleEl);
        const fontFam = liveTcs.fontFamily || sampleFontFamily || 'inherit';
        const fontSz = liveTcs.fontSize || sampleFontSize || '13px';
        const fontWt = liveTcs.fontWeight || sampleFontWeight || '500';
        sub.style.fontFamily = fontFam;
        sub.style.setProperty('--qusa-carbon-font-size', fontSz);
        sub.style.setProperty('--qusa-carbon-font-weight', fontWt);
        if (sampleLetterSpacing) sub.style.letterSpacing = sampleLetterSpacing;

        const activeVal = CARBON_LEVELS.includes(cfg.carbonLevel) ? cfg.carbonLevel : 'Средний';
        sub.classList.remove('open');
        sub.innerHTML = '<div class="qusa-csub-hdr">Уровень размышления</div>';
        for (const lvl of CARBON_LEVELS) {
          const item = document.createElement('div');
          const active = activeVal === lvl;
          item.className = 'qusa-csub-item' + (active ? ' active' : '');
          const checkSvg = active
            ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
            : '';
          item.innerHTML = `<span>${lvl}</span><span style="display:inline-flex;align-items:center;">${checkSvg}</span>`;
          item.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            cfg.carbonLevel = lvl;
            saveConfig(cfg);
            lvlSpan.textContent = lvl;
            hideSubNow();
          });
          sub.appendChild(item);
        }

        // Measure actual submenu box and clamp strictly inside the viewport so it NEVER overflows off bottom/right!
        sub.style.visibility = 'hidden';
        sub.style.display = 'block';
        const subW = sub.offsetWidth || 164;
        const subH = sub.offsetHeight || 132;
        const r = row.getBoundingClientRect();
        let leftPos = r.right + 6;
        let openFromRight = false;
        if (leftPos + subW > window.innerWidth - 10) {
          leftPos = Math.max(10, r.left - subW - 6);
          openFromRight = true;
        }
        const topPos = Math.max(10, Math.min(window.innerHeight - subH - 12, Math.round(r.top - 6)));
        sub.style.left = `${Math.round(leftPos)}px`;
        sub.style.top = `${Math.round(topPos)}px`;
        sub.style.transformOrigin = openFromRight ? 'right center' : 'left center';
        sub.style.visibility = 'visible';

        // Trigger smooth entrance animation cleanly on next frame
        void sub.offsetWidth;
        requestAnimationFrame(() => {
          if (sub.style.display === 'block') sub.classList.add('open');
        });
      };

      row.addEventListener('mouseenter', showSub);
      row.addEventListener('mouseleave', scheduleHide);
      row.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        showSub();
      });
      if (!window.__qusaCarbonDocCloseBound) {
        window.__qusaCarbonDocCloseBound = true;
        document.addEventListener('click', (e) => {
          const sub = document.getElementById('qusa-carbon-sub');
          if (sub && !sub.contains(e.target) && !(e.target && e.target.closest && e.target.closest('[data-qusa-carbon="1"]'))) {
            sub.classList.remove('open');
            sub.style.display = 'none';
          }
        });
      }
    } else {
      // Keep effort label synced if config changed
      const existingLvl = row.querySelector('[data-qusa-carbon-lvl="1"]');
      if (existingLvl && existingLvl.textContent !== curCarbonLvl) {
        existingLvl.textContent = curCarbonLvl;
      }
    }
  }
}

function applyModelVisuals(cfg) {
  syncModelDropdowns(cfg);
  syncActiveCustomLabel(cfg);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.currentNode;
  while (node) {
    const parent = node.parentElement;
    if (parent && !shouldSkipTranslation(parent)) {
      const val = node.nodeValue || '';
      const trimmed = val.trim();

      if (trimmed && !parent.closest('[data-qusa-trigger-orig], [data-qusa-orig-model]') && MODEL_NAME_RE.test(trimmed) && trimmed.length <= 64) {
        let orig = parent.getAttribute('data-qusa-orig-text');
        if (!orig) {
          orig = trimmed;
          parent.setAttribute('data-qusa-orig-text', orig);
        }
        const desired = getDisplayModelName(orig, cfg);
        if (desired && desired !== trimmed) {
          node.nodeValue = val.replace(trimmed, desired);
        }
      } else if (parent.getAttribute('data-qusa-orig-text')) {
        const orig = parent.getAttribute('data-qusa-orig-text');
        const desired = getDisplayModelName(orig, cfg);
        if (desired && desired !== trimmed) {
          node.nodeValue = desired;
        }
      }

      if (cfg.epsteiniumMode && /Argon/i.test(node.nodeValue || '')) {
        node.nodeValue = (node.nodeValue || '').replace(/Argon/gi, 'Epsteinium');
      } else if (!cfg.epsteiniumMode && /Epsteinium/i.test(node.nodeValue || '')) {
        node.nodeValue = (node.nodeValue || '').replace(/Epsteinium/gi, 'Argon');
      }
    }
    node = walker.nextNode();
  }
}

function isNewEmptyChat() {
  const prose = document.querySelectorAll('.prose');
  if (prose.length > 0) return false;
  const userMsgs = document.querySelectorAll('[data-testid*="user-message"], [class*="user-message"], [class*="UserMessage"]');
  return userMsgs.length === 0;
}

function getComposerEditor() {
  return document.querySelector('[data-lexical-editor="true"][contenteditable="true"]')
    || document.querySelector('[contenteditable="true"]')
    || document.querySelector('textarea');
}

function prependPromptToEditor(editor, promptText) {
  if (!editor || !promptText) return false;
  const prefix = PROMPT_MARKER_START + promptText + PROMPT_MARKER_END;

  if (editor.tagName === 'TEXTAREA') {
    const cur = editor.value || '';
    if (!cur.trim() || cur.includes('[Системная инструкция модели]')) return false;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
    if (setter) setter.call(editor, prefix + cur);
    else editor.value = prefix + cur;
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  }

  const curText = (editor.innerText || editor.textContent || '');
  if (!curText.trim() || curText.includes('[Системная инструкция модели]')) return false;

  const collapseToStart = () => {
    editor.focus();
    const sel = window.getSelection();
    const range = document.createRange();
    // Place caret at offset 0 of the first text node if present so Lexical updates its real root paragraph cleanly
    const tw = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
    const firstText = tw.nextNode();
    if (firstText) {
      range.setStart(firstText, 0);
      range.collapse(true);
    } else {
      range.selectNodeContents(editor);
      range.collapse(true);
    }
    sel.removeAllRanges();
    sel.addRange(range);
  };

  // Method 1: Synthetic ClipboardEvent('paste') — Lexical's native PASTE_COMMAND updates internal EditorState reliably!
  try {
    collapseToStart();
    if (typeof DataTransfer === 'function' && typeof ClipboardEvent === 'function') {
      const dt = new DataTransfer();
      dt.setData('text/plain', prefix);
      const pasteEvt = new ClipboardEvent('paste', {
        clipboardData: dt,
        bubbles: true,
        cancelable: true,
      });
      editor.dispatchEvent(pasteEvt);
      // If Lexical called preventDefault() on paste, it accepted the PASTE_COMMAND (sync or microtask) — NEVER double-insert!
      if (pasteEvt.defaultPrevented || (editor.innerText || editor.textContent || '').includes('[Системная инструкция модели]')) {
        return true;
      }
    }
  } catch {}

  // Method 2: Fallback to execCommand('insertText')
  try {
    collapseToStart();
    document.execCommand('insertText', false, prefix);
    if ((editor.innerText || editor.textContent || '').includes('[Системная инструкция модели]')) {
      return true;
    }
  } catch {}

  return false;
}

const WORK_AGENT_SYSTEM_PROMPT = [
  'АКТИВЕН АГЕНТНЫЙ РЕЖИМ ANTIGRAVITY WORK (Автономное управление реальным ПК и экраном пользователя).',
  'АБСОЛЮТНЫЕ ПРАВИЛА РАБОТЫ В РЕЖИМЕ WORK (НАРУШЕНИЕ ЗАПРЕЩЕНО):',
  '1. ВСЁ ЧЕРЕЗ РЕАЛЬНЫЙ ЭКРАН (`desktop_work` MCP): КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО использовать `run_command` (`Start-Process`, `chrome.exe`, `EnumWindows`, `SendKeys`, PowerShell-скрипты запуска браузера/окон) и КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО использовать скрытый встроенный субагент `browser` для задач на компьютере пользователя (открыть Chrome, YouTube, канал, видео, музыку, сайт, программу, игру, кликнуть по окну)! `run_command` работает в скрытом фоновом терминале без доступа к рабочему столу, поэтому окна там НЕ открываются и пользователь ничего не видит!',
  '2. ЗАПРЕТ НА ВОЗДУХАНСТВО (СИМУЛЯЦИЮ): НИКОГДА не пиши «готово / открыл / включил», если ты НЕ выполнил действия реально через `call_mcp_tool(ServerName="desktop_work", ...)` и НЕ подтвердил итоговый результат на свежем скриншоте через `read_file`!',
  '3. ОБЯЗАТЕЛЬНЫЙ ПОРЯДОК ДЕЙСТВИЙ НА ЭКРАНЕ:',
  '   Шаг 1: Вызови `call_mcp_tool(ServerName="desktop_work", ToolName="desktop_start_session", Arguments={"task_description": "краткое описание"})` — получишь разрешение пользователя и `initial_screenshot`.',
  '   Шаг 2: Посмотри скриншот через `read_file` (и при необходимости `desktop_list_windows`).',
  '   Шаг 3: Выполняй задачу ВИДИМО на экране через `desktop_work`:',
  '     - Открыть сайт/YouTube/программу: `desktop_launch_app(target="https://www.youtube.com/results?search_query=...")` (или `desktop_focus_window(title_substring="Chrome")` + `desktop_press_key("ctrl+t")` + `desktop_type_text(..., press_enter=true)`).',
  '     - Переключить окно: `desktop_focus_window(title_substring="Chrome")` (или название нужного приложения).',
  '     - Нажать/кликнуть/прокрутить/напечатать: `desktop_click(x, y)`, `desktop_type_text(text, press_enter, click_x, click_y)`, `desktop_press_key(key)`, `desktop_scroll(delta_clicks, x, y)`, `desktop_drag(...)`.',
  '     - ТОЧНОСТЬ КООРДИНАТ: на каждом скриншоте нарисована координатная сетка в РЕАЛЬНЫХ ПИКСЕЛЯХ экрана (подписи X сверху и Y слева). ВСЕГДА считывай (x, y) строго по цифрам этой сетки (НЕ в масштабе 0..1000)!',
  '     - После КАЖДОГО важного действия вызывай `read_file` на полученный скриншот, чтобы видеть реальный экран и точно попадать по координатам!',
  '   Шаг 4: Когда по скриншоту 100% видно, что нужная страница/канал/видео/программа открыта и работает — вызови `desktop_stop_session` и кратко отчитайся.',
  '4. СТРОГО ЗАПРЕЩЕНО кликать по окну самого Antigravity (и по панели задач ради запуска браузера, если можно открыть напрямую)! Чтобы открыть Gmail/YouTube/сайт в браузере, СРАЗУ вызывай `desktop_launch_app(target="https://mail.google.com")` или `desktop_focus_window(title_substring="Chrome")` — окно браузера само выйдет на передний план поверх Antigravity.',
  '5. НЕ ищи конфиги MCP через `run_command` — сервер `desktop_work` уже подключён, сразу вызывай `call_mcp_tool(ServerName="desktop_work", ...)`. Если инструмент вернул `ОСТАНОВЛЕНО` (пользователь нажал Esc) — немедленно остановись.',
].join('\n');

const WORK_AGENT_FOLLOWUP_PROMPT = 'РЕЖИМ ANTIGRAVITY WORK АКТИВЕН: ВСЕ действия на ПК/экране пользователя (Chrome, YouTube, каналы, видео, сайты, программы, окна, клики) выполняй ИСКЛЮЧИТЕЛЬНО через реальный экран и MCP `desktop_work` (`call_mcp_tool(ServerName="desktop_work", ...)` -> `desktop_start_session` -> `desktop_launch_app`/`desktop_focus_window`/`desktop_click`/`desktop_type_text` -> `read_file` скриншота для подтверждения -> `desktop_stop_session`). КАТЕГОРИЧЕСКИ ЗАПРЕЩЕНО использовать `run_command` (`Start-Process`, `EnumWindows`, `SendKeys`), скрытый субагент `browser` или воздуханить без подтверждения на скриншоте!';

let __qusaSendShortcutMode = 'enter'; // 'enter' | 'modEnter'
let __qusaSendShortcutLoaded = false;

async function syncNativeSendShortcutSetting() {
  try {
    if (window.nativeStorage && typeof window.nativeStorage.getItems === 'function') {
      const items = await window.nativeStorage.getItems();
      const v = items && items.sendMessageShortcut;
      if (v) __qusaSendShortcutMode = String(v);
      __qusaSendShortcutLoaded = true;
    }
    if (window.nativeStorage && typeof window.nativeStorage.onChanged === 'function' && !window.__qusaShortcutSubBound) {
      window.__qusaShortcutSubBound = true;
      window.nativeStorage.onChanged((changes) => {
        if (changes && Object.prototype.hasOwnProperty.call(changes, 'sendMessageShortcut')) {
          __qusaSendShortcutMode = String(changes.sendMessageShortcut || 'enter');
          __qusaSendShortcutLoaded = true;
        }
      });
    }
  } catch {}
}

function isUserSubmitKeyEvent(e) {
  if (e.key !== 'Enter' || e.isComposing || e.altKey || e.shiftKey) return false;
  const isModEnterMode = /mod|ctrl|cmd|meta/i.test(__qusaSendShortcutMode || '');
  if (isModEnterMode) {
    return e.ctrlKey || e.metaKey;
  }
  // If nativeStorage hasn't resolved yet on cold start, allow Ctrl/Cmd+Enter too so modEnter users aren't missed
  if (!__qusaSendShortcutLoaded && (e.ctrlKey || e.metaKey)) return true;
  return !e.ctrlKey && !e.metaKey;
}

function findComposerSendButton(editor) {
  const composerCard =
    (editor && (editor.closest('[data-qusa-composer-box="1"]') || editor.closest('form'))) ||
    document.querySelector('[data-qusa-composer-box="1"]') ||
    (typeof findComposerCard === 'function' ? findComposerCard() : null);
  if (!composerCard) return null;
  const btns = [...composerCard.querySelectorAll('button, [role="button"]')].filter((b) => {
    if (b.disabled || b.getAttribute('aria-disabled') === 'true') return false;
    if (b.id && b.id.startsWith('qusa-')) return false;
    if (b.closest('#qusa-send-ctx-wrap, #qusa-model-status-badge, #qusa-work-banner')) return false;
    const r = b.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  const excludeRe = /stop|стоп|cancel|отмен|voice|live|mic|микрофон|голос|attach|прикреп|upload|image|фото|model|модел/i;
  for (const b of btns) {
    const aria = (b.getAttribute('aria-label') || '').trim();
    const title = (b.getAttribute('title') || '').trim();
    const txt = (b.textContent || '').trim();
    const type = (b.getAttribute('type') || '').toLowerCase();
    const combined = `${aria} ${title} ${txt}`;
    if (excludeRe.test(combined)) continue;
    if (type === 'submit' || /send|submit|отправ/i.test(combined)) {
      return b;
    }
  }
  // Fallback: rightmost compact icon-only action button in the composer (excluding square Stop icon)
  const cardRect = composerCard.getBoundingClientRect();
  let best = null;
  let bestX = -Infinity;
  for (const b of btns) {
    const aria = (b.getAttribute('aria-label') || '').trim();
    const title = (b.getAttribute('title') || '').trim();
    const txt = (b.textContent || '').trim();
    if (txt.length > 0 || excludeRe.test(`${aria} ${title}`)) continue;
    const svg = b.querySelector('svg');
    if (!svg) continue;
    if (svg.querySelector('rect[width][height]')) continue; // Skip square Stop button
    const r = b.getBoundingClientRect();
    if (r.width <= 54 && r.height <= 46 && r.right >= cardRect.left + cardRect.width * 0.6) {
      if (r.right > bestX) {
        bestX = r.right;
        best = b;
      }
    }
  }
  return best;
}

function installCustomPromptInterceptor(cfg) {
  if (window.__qusaPromptInterceptorInstalled) return;
  window.__qusaPromptInterceptorInstalled = true;
  syncNativeSendShortcutSetting();
  setTimeout(syncNativeSendShortcutSetting, 1200);

  let lastInjectedAt = 0;
  let isReplayingSubmit = false;
  let replayPending = false;

  const getActiveSystemPrompt = (isFirstTurn) => {
    const liveCfg = loadConfig();
    const isWork = liveCfg && liveCfg.workspaceMode === 'work';
    const cm = getActiveCustomModel(liveCfg);
    const customPrompt = (cm && cm.prompt && cm.prompt.trim()) ? cm.prompt.trim() : '';
    const parts = [];
    if (isWork) parts.push(isFirstTurn ? WORK_AGENT_SYSTEM_PROMPT : WORK_AGENT_FOLLOWUP_PROMPT);
    if (isFirstTurn && customPrompt) parts.push(customPrompt);
    return parts.join('\n\n');
  };

  // PRIMARY (100% INVISIBLE for JSON endpoints): Intercept outgoing fetch requests to Language Server
  if (!window.__qusaPromptFetchWrapped && typeof window.fetch === 'function') {
    window.__qusaPromptFetchWrapped = true;
    const prevFetch = window.fetch;
    window.fetch = function (input, init) {
      try {
        const url = typeof input === 'string' ? input : (input && input.url) || '';
        const isFirst = isNewEmptyChat();
        const promptText = getActiveSystemPrompt(isFirst);
        if (
          promptText &&
          init &&
          typeof init.body === 'string' &&
          init.body.length > 0 &&
          /SendUserCascadeMessage|StartCascade|SendMessage/i.test(url) &&
          !init.body.includes('[Системная инструкция модели]')
        ) {
          const parsed = JSON.parse(init.body);
          let injected = false;
          const prefix = PROMPT_MARKER_START + promptText + PROMPT_MARKER_END;
          const injectIntoItems = (node) => {
            if (!node || typeof node !== 'object' || injected) return;
            if (Array.isArray(node)) {
              for (const item of node) injectIntoItems(item);
              return;
            }
            if (typeof node.text === 'string' && node.text.trim().length > 0 && !node.text.includes('[Системная инструкция модели]')) {
              node.text = prefix + node.text;
              injected = true;
              return;
            }
            for (const [k, v] of Object.entries(node)) {
              if (k === 'items' || k === 'userItems' || k === 'message' || k === 'content' || k === 'prompt' || k === 'parts' || k === 'userMessage') {
                if (typeof v === 'string' && v.trim().length > 0 && !v.includes('[Системная инструкция модели]')) {
                  node[k] = prefix + v;
                  injected = true;
                  return;
                }
                injectIntoItems(v);
              }
            }
          };
          injectIntoItems(parsed);
          if (injected) {
            lastInjectedAt = Date.now();
            init = { ...init, body: JSON.stringify(parsed) };
          }
        }
      } catch {}
      return prevFetch.call(this, input, init);
    };
  }

  // UNIVERSAL TRANSPORT-AGNOSTIC INJECTOR (works for Connect/gRPC-Web binary protobuf, IPC, and JSON!):
  // Pauses the submit event -> pastes prompt into Lexical -> waits 45ms for Lexical EditorState commit -> replays submit!
  const pauseInjectAndReplay = (e, triggerType, clickedBtn) => {
    if (isReplayingSubmit) return;
    if (replayPending) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    const isFirst = isNewEmptyChat();
    const promptText = getActiveSystemPrompt(isFirst);
    if (!promptText) return;
    if (Date.now() - lastInjectedAt < 1200) return;
    const editor = getComposerEditor();
    if (!editor) return;
    const curText = editor.tagName === 'TEXTAREA' ? (editor.value || '') : (editor.innerText || editor.textContent || '');
    if (!curText.trim() || curText.includes('[Системная инструкция модели]')) return;

    // Pause native submit until Lexical commits our prepended system prompt into its internal EditorState
    e.preventDefault();
    e.stopImmediatePropagation();
    replayPending = true;

    // Register Work chat title directly while user text is still clean (never depends on replay target!)
    try {
      const liveCfg = loadConfig();
      if (liveCfg && liveCfg.workspaceMode === 'work') {
        const cleanTaskTxt = curText.replace(PROMPT_STRIP_RE, '').trim();
        if (cleanTaskTxt) {
          window.__qusaWorkTaskSubmitted = true;
          __qusaPendingWorkChatCaptureUntil = Date.now() + 120000;
          registerWorkChatTitle(liveCfg, cleanTaskTxt.slice(0, 60));
          syncSidebarChatsByMode(liveCfg);
        }
      }
    } catch {}

    const prevOpacity = editor.style.opacity;
    editor.style.opacity = '0';
    const injected = prependPromptToEditor(editor, promptText);
    if (injected) {
      lastInjectedAt = Date.now();
    }

    const replayKeyOpts = triggerType === 'key' ? {
      key: 'Enter',
      code: 'Enter',
      keyCode: 13,
      which: 13,
      ctrlKey: Boolean(e.ctrlKey),
      metaKey: Boolean(e.metaKey),
      shiftKey: false,
      altKey: false,
      bubbles: true,
      cancelable: true,
    } : null;

    setTimeout(() => {
      try {
        isReplayingSubmit = true;
        if (triggerType === 'click' && clickedBtn && document.body.contains(clickedBtn) && !clickedBtn.disabled) {
          clickedBtn.click();
        } else {
          const sendBtn = findComposerSendButton(editor);
          if (sendBtn && !sendBtn.disabled) {
            sendBtn.click();
          } else if (replayKeyOpts) {
            editor.focus();
            editor.dispatchEvent(new KeyboardEvent('keydown', replayKeyOpts));
          }
        }
      } catch {
      } finally {
        isReplayingSubmit = false;
        replayPending = false;
      }
      setTimeout(() => {
        editor.style.opacity = prevOpacity || '';
        hideCustomPromptsInChat();
      }, 140);
      setTimeout(() => {
        editor.style.opacity = prevOpacity || '';
        hideCustomPromptsInChat();
      }, 450);
    }, 45);
  };

  window.addEventListener('keydown', (e) => {
    if (isReplayingSubmit) return;
    if (isUserSubmitKeyEvent(e)) {
      const editor = getComposerEditor();
      if (editor && (document.activeElement === editor || editor.contains(document.activeElement))) {
        if (document.querySelector('[role="listbox"], [role="menu"]')) return;
        pauseInjectAndReplay(e, 'key', null);
      }
    }
  }, true);

  window.addEventListener('click', (e) => {
    if (isReplayingSubmit) return;
    const btn = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
    if (!btn || btn.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-win-controls, #qusa-work-banner, #qusa-send-ctx-wrap')) return;
    const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
    const title = (btn.getAttribute('title') || '').toLowerCase();
    const txt = (btn.textContent || '').trim().toLowerCase();
    const excludeRe = /stop|стоп|cancel|отмен|voice|live|mic|микрофон|голос/;
    if (excludeRe.test(`${aria} ${title} ${txt}`)) return;
    const editor = getComposerEditor();
    const matchedSendBtn = findComposerSendButton(editor);
    const isSendBtn =
      (matchedSendBtn && (matchedSendBtn === btn || matchedSendBtn.contains(btn))) ||
      aria.includes('send') || aria.includes('submit') || aria.includes('отправ') ||
      title.includes('send') || title.includes('submit') || title.includes('отправ') ||
      txt === 'send' || txt === 'отправить';
    if (isSendBtn) {
      pauseInjectAndReplay(e, 'click', btn);
    }
  }, true);
}

function hideCustomPromptsInChat() {
  // 1. Strip marker blocks that span a single text node
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const val = node.nodeValue || '';
    if (val.includes('[Системная инструкция модели]') && val.includes('[/Системная инструкция]')) {
      const parent = node.parentElement;
      if (parent && !parent.closest('[contenteditable="true"], textarea, #qusa-custom-model-modal')) {
        const cleaned = val.replace(PROMPT_STRIP_RE, '');
        if (cleaned !== val) {
          node.nodeValue = cleaned;
        }
      }
    }
    node = walker.nextNode();
  }

  // 2. Also strip multi-line/multi-paragraph marker blocks inside user message bubbles (even BEFORE [data-qusa-msg="1"] is tagged!)
  const bubbleSet = new Set(document.querySelectorAll('[data-qusa-msg="1"], [data-testid*="user-message"], [class*="user-message"], [class*="UserMessage"]'));
  const w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n2 = w2.nextNode();
  while (n2) {
    if ((n2.nodeValue || '').includes('[Системная инструкция модели]')) {
      let anc = n2.parentElement;
      if (anc && !anc.closest('[contenteditable="true"], textarea, #qusa-custom-model-modal')) {
        while (anc && anc !== document.body && !(anc.textContent || '').includes('[/Системная инструкция]')) {
          anc = anc.parentElement;
        }
        if (anc && anc !== document.body) bubbleSet.add(anc);
      }
    }
    n2 = w2.nextNode();
  }
  for (const bubble of bubbleSet) {
    if (bubble.closest('[contenteditable="true"], textarea, #qusa-custom-model-modal')) continue;
    const fullTxt = bubble.textContent || '';
    if (!fullTxt.includes('[Системная инструкция модели]')) continue;
    let insideMarker = false;
    const tw = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
    let tn = tw.nextNode();
    while (tn) {
      let v = tn.nodeValue || '';
      if (!insideMarker) {
        const sIdx = v.indexOf('[Системная инструкция модели]');
        if (sIdx !== -1) {
          const eIdx = v.indexOf('[/Системная инструкция]', sIdx);
          if (eIdx !== -1) {
            tn.nodeValue = (v.slice(0, sIdx) + v.slice(eIdx + '[/Системная инструкция]'.length)).replace(/^\s+/, '');
          } else {
            tn.nodeValue = v.slice(0, sIdx);
            insideMarker = true;
          }
        }
      } else {
        const eIdx = v.indexOf('[/Системная инструкция]');
        if (eIdx !== -1) {
          tn.nodeValue = v.slice(eIdx + '[/Системная инструкция]'.length).replace(/^\s+/, '');
          insideMarker = false;
        } else {
          tn.nodeValue = '';
        }
      }
      tn = tw.nextNode();
    }
    // Hide any now-empty wrapper <p>/<div>/<br> left behind by the stripped lines
    bubble.querySelectorAll('p, div, span').forEach((ch) => {
      if ((ch.textContent || '').trim() === '' && !ch.querySelector('img, svg')) {
        ch.style.display = 'none';
      }
    });
  }
}

const QUSA_ORIG_TEXT = new WeakMap();

function translateAttr(node, attr, cfg) {
  const origKey = `data-qusa-orig-${attr}`;
  const val = node.getAttribute(attr);
  if (!val) return;
  const next = translateTextValue(val, cfg);
  if (next !== val) {
    if (!node.hasAttribute(origKey)) {
      node.setAttribute(origKey, val);
    }
    node.setAttribute(attr, next);
  }
}

function translateTree(root, cfg) {
  if (!root || shouldSkipTranslation(root.nodeType === 1 ? root : root.parentElement)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let node = walker.currentNode;
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (parent && !shouldSkipTranslation(parent)) {
        const next = translateTextValue(node.nodeValue, cfg);
        if (next !== node.nodeValue) {
          if (!QUSA_ORIG_TEXT.has(node)) {
            QUSA_ORIG_TEXT.set(node, node.nodeValue);
          }
          node.nodeValue = next;
        }
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (!shouldSkipTranslation(node)) {
        translateAttr(node, 'placeholder', cfg);
        translateAttr(node, 'aria-label', cfg);
        translateAttr(node, 'title', cfg);
        translateAttr(node, 'data-tooltip', cfg);
        translateAttr(node, 'data-tip', cfg);
      }
    }
    node = walker.nextNode();
  }
}

function restoreTreeToEnglish(root) {
  if (!root) return;
  const attrs = ['placeholder', 'aria-label', 'title', 'data-tooltip', 'data-tip'];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let node = walker.currentNode;
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (QUSA_ORIG_TEXT.has(node)) {
        const orig = QUSA_ORIG_TEXT.get(node);
        if (typeof orig === 'string' && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (const attr of attrs) {
        const origKey = `data-qusa-orig-${attr}`;
        if (node.hasAttribute(origKey)) {
          node.setAttribute(attr, node.getAttribute(origKey));
        }
      }
    }
    node = walker.nextNode();
  }
}

function parseRgb(bg) {
  if (!bg) return null;
  const m = bg.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/);
  if (!m) return null;
  return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] !== undefined ? Number(m[4]) : 1 };
}

function makeLayoutTranslucent() {
  const els = document.querySelectorAll('div, main, section, aside, header, nav');
  for (const el of els) {
    if (el.id && el.id.startsWith('qusa-')) continue;
    if (el.closest('[data-qusa-skip], #qusa-music-app, #qusa-music-capsule, #qusa-music-ctx, #qusa-music-modal, #qusa-music-toast, #qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-win-controls, #qusa-bg-layer, #qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, pre, code, [role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [data-qusa-popover-glass="1"], [data-testid*="drag"], .qusa-native-custom-model')) continue;
    if (el.matches('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [data-qusa-popover-glass="1"], [data-testid*="drag"]')) continue;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    const cs = getComputedStyle(el);

    // Floating popovers / menus / Usage cards rendered as fixed/absolute overlays (including nested submenus)
    const zVal = parseInt(cs.zIndex, 10) || 0;
    const radVal = parseFloat(cs.borderRadius) || 0;
    const bgParsed = parseRgb(cs.backgroundColor);

    // Toast / alert / media error banners (e.g. "Invalid Media / Zip file size exceeds 20MB limit") -> Liquid Glass!
    if (
      radVal >= 8 &&
      rect.width >= 180 && rect.width <= window.innerWidth * 0.94 &&
      rect.height >= 40 && rect.height <= 210 &&
      !el.matches('[role="dialog"]') &&
      !el.closest('[data-qusa-composer-box="1"], [data-qusa-toast-glass="1"]') &&
      (
        el.matches('[role="alert"], [role="status"], [data-sonner-toast], [data-radix-toast-root]') ||
        (
          bgParsed && bgParsed.a >= 0.72 && bgParsed.r <= 52 && bgParsed.g <= 52 && bgParsed.b <= 58 &&
          el.querySelector('button') &&
          el.innerText &&
          /(Invalid Media|Неподдерживаемый|exceeds\s+[\d.]+\s*[KMGT]?B|превышает лимит|File Too Large|Файл слишком большой|Attachment Error|Ошибка вложения|Upload Failed|Ошибка загрузки)/i.test(el.innerText)
        )
      )
    ) {
      el.setAttribute('data-qusa-toast-glass', '1');
      continue;
    }

    if (
      (cs.position === 'fixed' || cs.position === 'absolute') &&
      radVal >= 6 &&
      rect.width >= 130 && rect.width <= window.innerWidth * 0.65 &&
      rect.height >= 40 && rect.height <= window.innerHeight * 0.85 &&
      !el.matches('[role="dialog"]') &&
      !el.closest('[data-qusa-composer-box="1"]') &&
      (zVal >= 5 || (el.innerText && /\b(Использование|View Usage|Модели Gemini|Gemini Models|Недельный лимит|Лимит за 5ч|Сброс через)\b/i.test(el.innerText)))
    ) {
      el.setAttribute('data-qusa-popover-glass', '1');
      continue;
    }

    // Clear opaque dark rectangular backgrounds on top-bar header buttons / panel toggles (e.g. [|] next to Open IDE)
    if (rect.top < 95 && rect.height >= 18 && rect.height <= 48 && rect.width >= 18 && rect.width <= 120) {
      if (bgParsed && bgParsed.a >= 0.65 && bgParsed.r <= 46 && bgParsed.g <= 46 && bgParsed.b <= 52) {
        el.setAttribute('data-qusa-clear-bg', '1');
      }
      el.querySelectorAll('button, [role="button"]').forEach((hb) => {
        if (hb.closest('#qusa-mode-switcher, [data-qusa-skip]')) return;
        const hcs = getComputedStyle(hb);
        const hbg = parseRgb(hcs.backgroundColor);
        if (hbg && hbg.a >= 0.65 && hbg.r <= 46 && hbg.g <= 46 && hbg.b <= 52) {
          hb.setAttribute('data-qusa-clear-bg', '1');
        }
      });
    }

    if (el.matches('[role="dialog"]')) {
      el.setAttribute('data-qusa-settings-frame', '1');
      if (el.parentElement && el.parentElement !== document.body) {
        const pr = el.parentElement.getBoundingClientRect();
        if (pr.width >= window.innerWidth * 0.95 && pr.height >= window.innerHeight * 0.95) {
          el.parentElement.setAttribute('data-qusa-dialog-backdrop', '1');
        }
      }
      continue;
    }

    if (
      rect.width >= 420 && rect.width <= window.innerWidth * 0.92 &&
      rect.height >= 340 && rect.height <= window.innerHeight * 0.92 &&
      rect.left > 20 && rect.top > 20 &&
      parseFloat(cs.borderRadius) >= 10 &&
      (cs.position === 'fixed' || cs.position === 'absolute')
    ) {
      const txt = el.innerText || '';
      if (/(Settings|Настройки|Appearance|Account|General|Основные|Аккаунт|Внешний вид)/i.test(txt)) {
        el.setAttribute('data-qusa-settings-frame', '1');
        continue;
      }
    }

    // Tag segmented toggle groups inside Settings (e.g. "В очередь | Отправлять сразу", "Enter | Ctrl+Enter")
    if (
      el.closest('[role="dialog"], [data-qusa-settings-frame="1"]') &&
      rect.height >= 24 && rect.height <= 48 &&
      rect.width >= 90 && rect.width <= 380 &&
      parseFloat(cs.borderRadius) >= 10
    ) {
      const directBtns = [...el.children].filter((ch) => ch.tagName === 'BUTTON' || ch.getAttribute('role') === 'radio' || ch.getAttribute('role') === 'tab');
      if (directBtns.length >= 2 && directBtns.length <= 5) {
        el.setAttribute('data-qusa-settings-toggle-group', '1');
        for (const b of directBtns) {
          const bcs = getComputedStyle(b);
          const bc = parseRgb(bcs.backgroundColor);
          const isAct = (b.getAttribute('aria-pressed') === 'true')
            || (b.getAttribute('aria-selected') === 'true')
            || (b.getAttribute('aria-checked') === 'true')
            || (b.getAttribute('data-state') === 'active')
            || (b.getAttribute('data-state') === 'on')
            || (bc && bc.a > 0.25 && (bc.r > 22 || bc.g > 22 || bc.b > 28));
          if (isAct) b.setAttribute('data-qusa-seg-active', '1');
          else b.removeAttribute('data-qusa-seg-active');
        }
        continue;
      }
    }

    if (rect.width >= 180 && rect.width <= 380 && rect.right > window.innerWidth - 60 && rect.top < 140 && el.innerText && (el.innerText.includes('Overview') || el.innerText.includes('Обзор')) && (el.innerText.includes('Subagents') || el.innerText.includes('Субагенты'))) {
      el.setAttribute('data-qusa-overview', '1');
      continue;
    }

    if (rect.top < 78 && rect.height <= 78) {
      if (cs.backgroundImage && cs.backgroundImage.includes('gradient')) {
        if (!el.matches('button') && !el.closest('button')) {
          el.setAttribute('data-qusa-topbar-fix', '1');
          continue;
        }
      }
      const c = parseRgb(cs.backgroundColor);
      if (c && c.a > 0.65 && c.r < 45 && c.g < 45 && c.b < 55) {
        const radius = parseFloat(cs.borderRadius) || 0;
        const isPillBtn = el.matches('button, a, [role="button"]') && radius >= 12;
        if (!isPillBtn) {
          el.setAttribute('data-qusa-topbar-fix', '1');
          continue;
        }
      }
    }

    if (rect.width >= 16 && rect.height >= 16 && (rect.height <= 140 || rect.width <= 120) && cs.backgroundImage && cs.backgroundImage.includes('gradient') && el.innerText.trim() === '') {
      el.style.setProperty('background-image', 'none', 'important');
      el.style.setProperty('background-color', 'transparent', 'important');
      continue;
    }

    // Style warning/conflict, Queued Messages ("Очередь сообщений") & Insufficient AI Credits banners above composer with Liquid Glass
    const isBannerText = (s) => {
      if (!s) return false;
      if (/(This conversation is also open in another app|Этот диалог также открыт в другом приложении|may cause conflicts|может вызвать конфликты|Очередь сообщений|Queued Messages|Sends after agent finishes working|Отправится после завершения работы агента)/i.test(s)) return true;
      // For Insufficient AI Credits, require BOTH header AND action button text so inner header/button rows never hide the outer card!
      return /(Insufficient AI Credits|Недостаточно AI-кредитов)/i.test(s) && /(Purchase Credits|Купить кредиты|See Plans|Тарифы)/i.test(s);
    };
    if (
      rect.left >= 12 &&
      rect.width >= 240 &&
      rect.height >= 24 && rect.height <= 340 &&
      el.innerText &&
      isBannerText(el.innerText) &&
      !el.querySelector('[data-qusa-banner-glass="1"]') &&
      !el.querySelector('[data-qusa-composer-box="1"], textarea, [contenteditable="true"]') &&
      !el.closest('[data-qusa-sidebar="1"], [role="dialog"], [data-qusa-settings-frame="1"]')
    ) {
      const hasInnerBanner = [...el.querySelectorAll('div')].some((ch) => {
        const cr = ch.getBoundingClientRect();
        return cr.width >= 240 && cr.height >= 24 && isBannerText(ch.innerText || '');
      });
      if (!hasInnerBanner) {
        el.setAttribute('data-qusa-banner-glass', '1');
        continue;
      }
    }

    // Style Antigravity Live voice/session panel ("Antigravity" + "Connecting..." + "End") with unified Liquid Glass
    const isLivePanelEl = (node) => {
      if (!node || !node.innerText) return false;
      const txt = node.innerText;
      if (!/\bAntigravity\b/i.test(txt)) return false;
      const btns = node.querySelectorAll('button');
      if (btns.length < 2 || btns.length > 14) return false;
      let hasEndBtn = false;
      for (const b of btns) {
        const bt = (b.innerText || b.textContent || '').trim();
        const aria = (b.getAttribute('aria-label') || '').trim();
        if (/^(End|Завершить|Stop|Остановить|Disconnect|Отключить)$/i.test(bt) || /\b(end live|stop live|disconnect)\b/i.test(aria)) {
          hasEndBtn = true;
          break;
        }
      }
      if (!hasEndBtn) return false;
      return /(Connecting|Подключение|Listening|Слушаю|Speaking|Говорит|Live|Muted|Микрофон)/i.test(txt) || btns.length >= 3;
    };
    if (
      rect.left >= 12 &&
      rect.width >= 260 && rect.width <= window.innerWidth * 0.95 &&
      rect.height >= 36 && rect.height <= window.innerHeight * 0.72 &&
      isLivePanelEl(el) &&
      !el.querySelector('[data-qusa-live-panel="1"]') &&
      !el.querySelector('[data-qusa-composer-box="1"], textarea, [contenteditable="true"]') &&
      !el.closest('[data-qusa-live-panel="1"], [data-qusa-sidebar="1"], [role="dialog"], [data-qusa-settings-frame="1"], [data-qusa-composer-box="1"]')
    ) {
      const hasInnerLive = [...el.querySelectorAll('div, section')].some((ch) => {
        const cr = ch.getBoundingClientRect();
        return cr.width >= 260 && cr.height >= 36 && isLivePanelEl(ch);
      });
      if (!hasInnerLive) {
        el.setAttribute('data-qusa-live-panel', '1');
        for (const b of el.querySelectorAll('button')) {
          const bt = (b.innerText || b.textContent || '').trim();
          const aria = (b.getAttribute('aria-label') || '').trim();
          if (/^(End|Завершить|Stop|Остановить|Disconnect|Отключить)$/i.test(bt) || /\b(end live|stop live|disconnect)\b/i.test(aria)) {
            b.setAttribute('data-qusa-live-end', '1');
          }
        }
        continue;
      }
    }

    // Tag the actual left sidebar container (ONLY the main app sidebar, NEVER inside dialogs/Settings!)
    if (
      rect.left <= 10 &&
      rect.width >= 180 && rect.width <= 380 &&
      rect.height >= window.innerHeight * 0.65 &&
      !el.closest('[data-qusa-sidebar="1"], [role="dialog"], [data-qusa-settings-frame="1"]') &&
      el.innerText &&
      /(Новый чат|New Chat|New Conversation|Настройки|Settings|Проекты|Projects)/i.test(el.innerText)
    ) {
      // Only tag the deepest full-height sidebar wrapper that actually holds the sidebar content
      const childFull = [...el.children].some((ch) => {
        const cr = ch.getBoundingClientRect();
        return cr.width >= 180 && cr.width <= 380 && cr.height >= window.innerHeight * 0.65;
      });
      if (!childFull) {
        el.setAttribute('data-qusa-sidebar', '1');
        // Preserve vertical scrolling when the sidebar element itself scrolls (so "See all (7)" expanded chats are NEVER clipped!)
        if (cs.overflowY === 'auto' || cs.overflowY === 'scroll' || el.scrollHeight > el.clientHeight + 8) {
          el.setAttribute('data-qusa-sidebar-scroll', '1');
        }
        // Install live hover scrubber once to nuke any inline fade gradients created on hover (e.g. behind [archive][pin][⋮])
        if (!el.getAttribute('data-qusa-hover-scrub')) {
          el.setAttribute('data-qusa-hover-scrub', '1');
          el.addEventListener('mouseover', (ev) => {
            let cur = ev.target;
            for (let d = 0; d < 5 && cur && cur !== el; d++) {
              if (cur.querySelectorAll) {
                cur.querySelectorAll('div, span').forEach((n) => {
                  if (n.id && n.id.startsWith('qusa-')) return;
                  const ncs = getComputedStyle(n);
                  const hasGrad = ncs.backgroundImage && ncs.backgroundImage !== 'none';
                  const nc = parseRgb(ncs.backgroundColor);
                  const isDarkBg = nc && nc.a > 0.22 && nc.r < 55 && nc.g < 55 && nc.b < 65;
                  if (hasGrad || isDarkBg) {
                    n.style.setProperty('background', 'transparent', 'important');
                    n.style.setProperty('background-image', 'none', 'important');
                    n.style.setProperty('box-shadow', 'none', 'important');
                  }
                });
              }
              cur = cur.parentElement;
            }
          }, { passive: true });
        }
        // Strip opaque dark sticky backgrounds & action hover gradient strips inside sidebar
        el.querySelectorAll('div, section, header, span, button').forEach((child) => {
          if (child.id && child.id.startsWith('qusa-')) return;
          const ccs = getComputedStyle(child);
          if (ccs.backgroundImage && ccs.backgroundImage !== 'none') {
            child.style.setProperty('background-image', 'none', 'important');
          }
          const cc = parseRgb(ccs.backgroundColor);
          if (cc && cc.a > 0.30 && cc.r < 45 && cc.g < 45 && cc.b < 52) {
            const cr = child.getBoundingClientRect();
            if (cr.height > 12 && cr.height <= 72) {
              child.setAttribute('data-qusa-sidebar-row', '1');
            }
          }
        });
        continue;
      }
    }

    // Hide sharp vertical resize divider line between sidebar and chat
    if (rect.width <= 12 && rect.height >= 200) {
      el.setAttribute('data-qusa-divider', '1');
      continue;
    }

    // Preserve outer Liquid Glass composer frame; strip inner double borders/boxes inside composer
    if (el.getAttribute('data-qusa-composer-box') === '1') {
      continue;
    }
    if (el.getAttribute('data-qusa-composer-outer') === '1' || el.getAttribute('data-qusa-composer-branch-row') === '1') {
      continue;
    }
    if (el.closest('[data-qusa-composer-box="1"]')) {
      if (!el.matches('button, a, [role="button"]') && !el.closest('button, a, [role="button"]')) {
        const ic = parseRgb(cs.backgroundColor);
        if (ic && ic.a > 0.15 && ic.r < 60 && ic.g < 60 && ic.b < 75) {
          el.style.setProperty('background-color', 'transparent', 'important');
          el.style.setProperty('border-color', 'transparent', 'important');
          el.style.setProperty('box-shadow', 'none', 'important');
        }
      }
      continue;
    }

    const AGENT_TURN_MARKER_RE = /^(Работаю|Working|Думал|Thought\s+for|Thinking|Сжимаю\s+контекст|Compacting|Контекст\s+сжат|Compacted|Работал|Worked\s+for|Изменено:|Edited\s|Прочитано:|Read\s|Выполнено:|Ran\s)\b/i;

    const isAgentOrTurnContainer = (node, nTxt) => {
      if (!node) return true;
      if (node.querySelector('.prose, .qusa-think-tr-btn, [data-qusa-agent-text="1"], textarea, [contenteditable="true"], [data-lexical-editor="true"], [data-qusa-composer-box="1"]')) {
        return true;
      }
      const innerNodes = node.querySelectorAll('div, span, p, button');
      for (const ch of innerNodes) {
        if (ch.children.length > 2) continue;
        const ct = (ch.textContent || '').trim();
        if (ct && ct.length <= 72 && ct !== nTxt && AGENT_TURN_MARKER_RE.test(ct)) {
          return true;
        }
      }
      return false;
    };

    const measureRealMsgBox = (node) => {
      let minL = Infinity, minT = Infinity, maxR = -Infinity, maxB = -Infinity;
      let visibleTextLen = 0;
      let hasThumbImg = false;
      const imgs = node.querySelectorAll('img');
      for (const im of imgs) {
        const ir = im.getBoundingClientRect();
        if (ir.width >= 28 && ir.height >= 28) {
          hasThumbImg = true;
          break;
        }
      }
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      let tn = walker.nextNode();
      while (tn) {
        const val = (tn.nodeValue || '').trim();
        if (val.length > 0) {
          const p = tn.parentElement;
          if (p && !p.closest('svg, style, script, .sr-only')) {
            const pCs = getComputedStyle(p);
            const pBtn = p.closest('button, [role="button"]');
            const hiddenByParent = pCs.display === 'none' || pCs.visibility === 'hidden' || parseFloat(pCs.opacity || '1') < 0.08;
            let hiddenToolbarBtn = false;
            if (pBtn && node.contains(pBtn)) {
              const bCs = getComputedStyle(pBtn);
              if (parseFloat(bCs.opacity || '1') < 0.25) hiddenToolbarBtn = true;
            }
            if (!hiddenByParent && !hiddenToolbarBtn) {
              try {
                const rng = document.createRange();
                rng.selectNodeContents(tn);
                const rr = rng.getBoundingClientRect();
                if (rr.width > 0.5 && rr.height > 0.5) {
                  if (rr.left < minL) minL = rr.left;
                  if (rr.top < minT) minT = rr.top;
                  if (rr.right > maxR) maxR = rr.right;
                  if (rr.bottom > maxB) maxB = rr.bottom;
                  visibleTextLen += val.length;
                }
              } catch {}
            }
          }
        }
        tn = walker.nextNode();
      }
      return { hasText: visibleTextLen > 0 && minL < Infinity, visibleTextLen, hasThumbImg, minL, minT, maxR, maxB };
    };

    const hasTightBubbleGeometry = (node, nRect) => {
      if (!node || !nRect || nRect.width < 16 || nRect.height < 14) return false;
      const box = measureRealMsgBox(node);
      if (!box.hasText || box.hasThumbImg) return false;
      const topGap = box.minT - nRect.top;
      const bottomGap = nRect.bottom - box.maxB;
      const leftGap = box.minL - nRect.left;
      const rightGap = nRect.right - box.maxR;
      const isMultiLine = (box.maxB - box.minT) > 30;
      const maxRightGap = isMultiLine ? Math.max(30, nRect.width * 0.30) : 28;
      // Reject bloated wrappers (e.g. 40px top/bottom padding or 50px left space for hidden hover buttons!)
      if (topGap > 24 || bottomGap > 24 || leftGap > 28 || rightGap > maxRightGap) return false;
      // Also reject if node wraps an outside hover action button (icon-only or opacity<0.25 sitting outside text bounds)
      const btns = node.querySelectorAll('button, [role="button"]');
      for (const b of btns) {
        const br = b.getBoundingClientRect();
        if (br.width < 4 || br.height < 4) continue;
        const bCs = getComputedStyle(b);
        const bTxt = (b.textContent || '').trim();
        const isOutsideText = br.right <= box.minL + 2 || br.left >= box.maxR - 2 || br.bottom <= box.minT + 2 || br.top >= box.maxB - 2;
        if (isOutsideText && (!bTxt || parseFloat(bCs.opacity || '1') < 0.25)) return false;
      }
      return true;
    };

    const stripDarkOuterMsgShells = (target) => {
      if (!target) return;
      const tRect = target.getBoundingClientRect();
      if (tRect.width < 16 || tRect.height < 14) return;
      let p = target.parentElement;
      for (let depth = 0; depth < 4 && p && p !== document.body && p !== document.documentElement; depth++, p = p.parentElement) {
        if (p.matches('main, aside, nav, header, footer, form, [data-qusa-sidebar="1"], [data-qusa-composer-box="1"], [data-qusa-settings-frame="1"], [role="dialog"]')) break;
        const pr = p.getBoundingClientRect();
        // Only strip dark opaque wrappers that tightly frame THIS user bubble (never turn containers or image-attachment rows!)
        if (pr.width > tRect.width + 64 || pr.height > tRect.height + 56) break;
        if (p.querySelector('img, .prose, pre, code')) break;
        const pcs = getComputedStyle(p);
        const pbg = parseRgb(pcs.backgroundColor);
        const pRad = parseFloat(pcs.borderRadius) || 0;
        const hasOpaqueDarkBg = pbg && pbg.a > 0.08 && pbg.r < 95 && pbg.g < 95 && pbg.b < 115;
        const hasDarkBorder = pcs.borderStyle && pcs.borderStyle !== 'none' && parseFloat(pcs.borderWidth || '0') > 0 && pRad >= 4;
        if (hasOpaqueDarkBg || hasDarkBorder) {
          p.setAttribute('data-qusa-msg-shell', '1');
        }
      }
    };

    const applyTightUserMsgTag = (target) => {
      if (!target) return;
      if (target.closest('[data-qusa-skip], #qusa-music-app, #qusa-music-capsule, #qusa-music-ctx, #qusa-music-modal')) return;
      if (target.getAttribute('data-qusa-msg') === '1') {
        stripDarkOuterMsgShells(target);
        return;
      }
      if (target.parentElement && target.parentElement.closest('[data-qusa-msg="1"]')) return;
      target.setAttribute('data-qusa-msg', '1');
      const tCs = getComputedStyle(target);
      const padL = parseFloat(tCs.paddingLeft) || 0;
      const padT = parseFloat(tCs.paddingTop) || 0;
      if (padL < 7 || padT < 4) {
        target.setAttribute('data-qusa-msg-pad', '1');
      } else {
        target.removeAttribute('data-qusa-msg-pad');
      }
      stripDarkOuterMsgShells(target);
    };

    const findTightestUserTextBubble = (root, rootBox) => {
      if (!root || !rootBox || !rootBox.hasText) return null;
      const minLen = Math.max(1, Math.floor(rootBox.visibleTextLen * 0.80));
      const styledCandidates = [];
      const plainCandidates = [];
      for (const ch of root.querySelectorAll('div, p')) {
        if (ch.closest('button, [role="button"], pre, code, .prose')) continue;
        if (ch.getAttribute('data-qusa-msg') === '1') return ch;
        const chRect = ch.getBoundingClientRect();
        if (chRect.width < 16 || chRect.height < 14) continue;
        const chBox = measureRealMsgBox(ch);
        if (!chBox.hasText || chBox.hasThumbImg || chBox.visibleTextLen < minLen) continue;
        if (hasTightBubbleGeometry(ch, chRect)) {
          const chCs = getComputedStyle(ch);
          const chRad = parseFloat(chCs.borderRadius) || 0;
          const chBg = parseRgb(chCs.backgroundColor);
          const isNativeBubble = chRad >= 6 && chBg && chBg.a >= 0.03;
          const item = { el: ch, area: chRect.width * chRect.height };
          if (isNativeBubble) styledCandidates.push(item);
          else plainCandidates.push(item);
        }
      }
      if (styledCandidates.length > 0) {
        styledCandidates.sort((a, b) => a.area - b.area);
        return styledCandidates[0].el;
      }
      if (plainCandidates.length > 0) {
        plainCandidates.sort((a, b) => a.area - b.area);
        return plainCandidates[0].el;
      }
      return null;
    };

    if (el.getAttribute('data-qusa-msg') === '1') {
      const existingTxt = (el.textContent || '').trim();
      if (isAgentOrTurnContainer(el, existingTxt) || !hasTightBubbleGeometry(el, rect)) {
        el.removeAttribute('data-qusa-msg');
        el.removeAttribute('data-qusa-msg-pad');
      } else {
        stripDarkOuterMsgShells(el);
        continue;
      }
    }

    const c = parseRgb(cs.backgroundColor);
    const radius = parseFloat(cs.borderRadius) || 0;

    // Detect Login Card ("Войти через Google" / "Continue with Google" + "Корпоративный аккаунт" / "Business Account") -> unified Liquid Glass!
    const cardTxt = (el.textContent || '').trim();
    if (
      rect.width >= 240 && rect.width <= 680 &&
      rect.height >= 90 && rect.height <= 420 &&
      radius >= 8 &&
      c && c.a > 0.35 && c.r < 60 && c.g < 60 && c.b < 72 &&
      /(Sign In with Google|Continue with Google|Войти через Google)/i.test(cardTxt) &&
      /(Enterprise|Business Account|Корпоративный аккаунт)/i.test(cardTxt) &&
      !el.querySelector('[data-qusa-login-card="1"]')
    ) {
      const hasInnerLoginCard = [...el.querySelectorAll('div')].some((ch) => {
        const cr = ch.getBoundingClientRect();
        if (cr.width < 220 || cr.height < 90) return false;
        const ct = (ch.textContent || '').trim();
        if (!/(Sign In with Google|Continue with Google|Войти через Google)/i.test(ct)) return false;
        const cbg = parseRgb(getComputedStyle(ch).backgroundColor);
        return cbg && cbg.a > 0.35 && cbg.r < 60;
      });
      if (!hasInnerLoginCard) {
        el.setAttribute('data-qusa-login-card', '1');
        el.querySelectorAll('button').forEach((b) => {
          const bt = (b.textContent || '').trim();
          if (/(Enterprise|Business Account|Корпоративный аккаунт)/i.test(bt)) {
            b.setAttribute('data-qusa-login-sec', '1');
          }
        });
        continue;
      }
    }

    // Detect interactive ask_question / confirmation banner cards above composer ("Пропустить" / "Продолжить") -> Liquid Glass!
    if (
      rect.width >= 280 && rect.width <= window.innerWidth * 0.92 &&
      rect.height >= 80 && rect.height <= 480 &&
      radius >= 8 &&
      c && c.a > 0.45 && c.r < 55 && c.g < 55 && c.b < 68 &&
      /(Пропустить|Skip)/i.test(cardTxt) &&
      /(Продолжить|Continue|Submit)/i.test(cardTxt) &&
      !el.closest('[data-qusa-banner-glass="1"], [role="dialog"], [data-qusa-settings-frame="1"], .prose, #qusa-theme-modal, #qusa-custom-model-modal')
    ) {
      el.setAttribute('data-qusa-banner-glass', '1');
      continue;
    }

    // Detect ALL user text message bubbles cleanly — ALWAYS descend to the tightest inner text bubble (zero bloated padding, zero stretched image wrappers, zero turn containers!)
    const msgTxt = (el.textContent || '').trim();
    const hasOnlyImages = msgTxt.length === 0 && Boolean(el.querySelector('img'));
    const isExplicitUserMsg = el.matches('[data-testid*="user-message"], [class*="user-message"], [class*="UserMessage"]');
    const isRightAlignedBubble = rect.left > 140 && rect.right > window.innerWidth * 0.45 && radius >= 6 && c && c.a >= 0.06;
    const isDarkRoundedBubble = rect.left > 140 && radius >= 6 && c && c.a > 0.14 && c.r < 95 && c.g < 95 && c.b < 115;
    const isComposerBranchFooter = /\b(Локальная ветка|Local branch|Worktree)\b/i.test(msgTxt) && rect.height <= 260;
    if (
      !hasOnlyImages &&
      !isComposerBranchFooter &&
      msgTxt.length > 0 &&
      (isExplicitUserMsg || isRightAlignedBubble || isDarkRoundedBubble) &&
      rect.width >= 20 && rect.width <= window.innerWidth * 0.85 &&
      rect.height >= 16 && rect.height <= window.innerHeight * 0.88 &&
      !el.matches('button, a, [role="button"], input, textarea') &&
      !el.closest('button, a, [role="button"], aside, nav, header, form, .prose, [data-qusa-composer-box="1"], [data-qusa-composer-outer="1"], [data-qusa-composer-branch-row="1"], [data-qusa-banner-glass="1"], [data-qusa-live-panel="1"], [data-qusa-error-banner="1"], [class*="composer"], [class*="Composer"], [class*="inputBox"], [role="dialog"], [data-qusa-settings-frame="1"], [data-qusa-overview="1"], [data-qusa-popover-glass="1"], [role="menu"], [role="listbox"], .qusa-error-solution-card') &&
      !el.querySelector('[data-qusa-msg="1"]') &&
      !isAgentOrTurnContainer(el, msgTxt)
    ) {
      const rootBox = measureRealMsgBox(el);
      if (rootBox.hasText) {
        if (hasTightBubbleGeometry(el, rect)) {
          // Only descend if an inner styled native bubble exists (avoid tagging a zero-padding inner text div inside an already-tight native bubble!)
          const innerStyled = [...el.querySelectorAll('div')].find((ch) => {
            const chCs = getComputedStyle(ch);
            const chRad = parseFloat(chCs.borderRadius) || 0;
            const chBg = parseRgb(chCs.backgroundColor);
            if (!(chRad >= 6 && chBg && chBg.a >= 0.03)) return false;
            const chRect = ch.getBoundingClientRect();
            const chBox = measureRealMsgBox(ch);
            return chBox.hasText && chBox.visibleTextLen >= Math.floor(rootBox.visibleTextLen * 0.80) && hasTightBubbleGeometry(ch, chRect);
          });
          applyTightUserMsgTag(innerStyled || el);
          continue;
        }
        const innerTight = findTightestUserTextBubble(el, rootBox);
        if (innerTight) {
          applyTightUserMsgTag(innerTight);
          continue;
        }
      }
    }

    if (rect.width < 200 || rect.height < 180) continue;
    if (!c) continue;
    if (c.a > 0.75 && c.r < 45 && c.g < 45 && c.b < 55) {
      if (el.closest('[data-qusa-settings-frame="1"]')) {
        el.style.setProperty('background-color', 'transparent', 'important');
      } else if (el.tagName === 'ASIDE' || rect.width < 340) {
        el.style.setProperty('background-color', 'var(--qusa-sidebar-bg)', 'important');
        el.style.setProperty('border-color', 'var(--qusa-glass-border)', 'important');
      } else {
        el.style.setProperty('background-color', 'transparent', 'important');
        el.style.setProperty('border-color', 'var(--qusa-glass-border)', 'important');
      }
    }
  }
  tagScrollToBottomButtons();
  tagAgentTextBlocks();
}

function tagAgentTextBlocks() {
  // Tag ALL visible agent response text blocks in the chat viewport (even when Antigravity doesn't use .prose or <main>!)
  const blocks = document.querySelectorAll('p, li, h1, h2, h3, h4, blockquote, td, th, .prose');
  for (const el of blocks) {
    if (el.getAttribute('data-qusa-agent-text') === '1') continue;
    if (el.closest('[data-qusa-skip], #qusa-music-app, #qusa-music-capsule, #qusa-music-ctx, #qusa-music-modal, #qusa-music-toast, [data-qusa-sidebar="1"], [data-qusa-composer-box="1"], [data-qusa-msg="1"], [data-qusa-settings-frame="1"], [data-qusa-login-card="1"], [data-qusa-banner-glass="1"], [data-qusa-live-panel="1"], [data-qusa-error-banner="1"], .qusa-error-solution-card, #qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, #qusa-done-toast-stack, [role="dialog"], [role="menu"], [role="listbox"], aside, nav, header, pre, code, button, [contenteditable="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 10 || r.left < 140) continue;
    if ((el.textContent || '').trim().length === 0) continue;
    el.setAttribute('data-qusa-agent-text', '1');
  }
}

function tagScrollToBottomButtons() {
  const composer = document.querySelector('[data-qusa-composer-box="1"]');
  const cRect = composer ? composer.getBoundingClientRect() : null;
  const btns = document.querySelectorAll('button, [role="button"]');
  for (const btn of btns) {
    if (btn.id && btn.id.startsWith('qusa-')) continue;
    if (btn.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-win-controls, #qusa-music-island, #qusa-music-popover, [data-qusa-sidebar="1"], [data-qusa-composer-box="1"], [role="dialog"], [role="menu"], header')) continue;
    const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
    const title = (btn.getAttribute('title') || '').toLowerCase();
    const isScrollLabel = /scroll\s*to\s*bottom|прокрутить\s*вниз|jump\s*to\s*bottom|bottom/i.test(aria + ' ' + title);
    const r = btn.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    let isFloatingDownArrow = false;
    if (
      cRect &&
      r.width >= 24 && r.width <= 52 &&
      r.height >= 24 && r.height <= 52 &&
      Math.abs(r.width - r.height) <= 10 &&
      r.left >= cRect.left && r.right <= cRect.right &&
      r.bottom <= cRect.top + 8 && r.top >= cRect.top - 96 &&
      (btn.textContent || '').trim() === '' &&
      btn.querySelector('svg')
    ) {
      const cs = getComputedStyle(btn);
      const rad = parseFloat(cs.borderRadius) || 0;
      if (rad >= 12) isFloatingDownArrow = true;
    }
    if (isScrollLabel || isFloatingDownArrow) {
      btn.setAttribute('data-qusa-scroll-btn', '1');
    }
  }
}

const ERROR_SOLUTION_RULES = [
  {
    re: /(loadCodeAssist|setting up your account|настройке аккаунта|Bad Gateway|Ошибка шлюза|502\b)/i,
    tag: 'Сбой сервера Google / Аккаунт (502)',
    summary: 'Шлюз Google Cloud Code Assist вернул 502 Bad Gateway или не смог инициализировать сессию аккаунта.',
    steps: [
      'Проверь и перезапусти VPN / прокси (ошибка 502 на googleapis.com чаще всего вызвана перегруженным узлом VPN или блокировкой маршрута).',
      'Подожди 15–30 секунд и попробуй снова — иногда шлюз Google кратковременно перезагружается.',
      'Если не проходит после смены VPN — нажми «Войти с другим аккаунтом» или перевойди в Google-аккаунт.',
    ],
  },
  {
    re: /(not available in your region|region not supported|недоступен в вашем регионе|not eligible|account suspended|не подходит для доступа)/i,
    tag: 'Ограничение региона / Аккаунта',
    summary: 'Доступ к сервису Antigravity ограничен для текущего IP-адреса или типа Google-аккаунта.',
    steps: [
      'Включи VPN с локацией США или Европы и полностью перезапусти Antigravity.',
      'Убедись, что вход выполнен в личный Google-аккаунт, а не в ограниченный корпоративный/учебный профиль.',
    ],
  },
  {
    re: /(Insufficient AI Credits|Недостаточно AI-кредитов|need at least \d+ AI Credits|нужно минимум \d+ AI-кредитов)/i,
    tag: 'Закончились AI-кредиты / Квота',
    summary: 'Базовая квота выбранной модели временно исчерпана, а дополнительных AI-кредитов недостаточно.',
    steps: [
      'Открой Настройки → Модели и лимиты, чтобы посмотреть, у какой линейки моделей (Gemini / Claude / GPT) ещё осталось 100% квоты.',
      'Переключись на другую доступную модель в селекторе снизу или дождись указанного времени обновления квоты.',
    ],
  },
  {
    re: /\b(429|rate[ -]?limit|quota|too many requests|resource[ _-]?exhausted|лимит|квот[аыу])\b/i,
    tag: 'Лимит / Квота (429)',
    summary: 'Исчерпан лимит запросов или квота выбранной модели за минуту/день.',
    steps: [
      'Переключи модель в списке рядом со статусом (например, на Gemini 4 Argon / Hydrogen / Flash или Claude Sonnet).',
      'Подожди 20–60 секунд перед повторной отправкой сообщения.',
      'Если контекст сильно забит (>70%), сожми его командой /compact или начни новый чат.',
    ],
  },
  {
    re: /(overloaded|high demand|перегружена|высокая нагрузка|503|Service Unavailable|500|Internal Server Error|Внутренняя ошибка сервера)/i,
    tag: 'Перегрузка сервера модели (500/503)',
    summary: 'Сервер Google / модели временно перегружен или вернул внутреннюю ошибку.',
    steps: [
      'Нажми «Повторить» (Retry) через 5–10 секунд — обычно сервер сразу отвечает.',
      'Если ошибка повторяется подряд — переключи модель на соседнюю (например, с Neon на Argon/Claude).',
    ],
  },
  {
    re: /(Language server|Языковой сервер|disconnected from server|отключено от сервера|connection lost|соединение потеряно)/i,
    tag: 'Разрыв с локальным сервером',
    summary: 'Фоновый языковой сервер Antigravity перезапустился или потерял связь с окном.',
    steps: [
      'Нажми «Перезагрузить» (или Ctrl+Shift+P → Reload Window), либо полностью перезапусти Antigravity.',
      'Проверь, что антивирус/фаервол не блокирует локальные порты 127.0.0.1.',
    ],
  },
  {
    re: /\b(ETIMEDOUT|ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|fetch failed|network error|socket hang up|504|gateway timeout|context deadline exceeded|TLS handshake|i\/o timeout|no such host|ошибка сети|соединени[ея]|таймаут)\b/i,
    tag: 'Сеть / Соединение',
    summary: 'Сбой сетевого подключения или обрыв соединения до сервера модели.',
    steps: [
      'Проверь интернет-соединение, VPN или настройки прокси (если включён обход/туннель — перезапусти его).',
      'Нажми «Повторить» (Retry) или отправь короткое сообщение «продолжи».',
      'При ошибке 504 смени узел VPN на более стабильный.',
    ],
  },
  {
    re: /\b(context[ _-]?(length|limit|window)|maximum context|token limit|prompt is too long|too many tokens|превышен.*контекст|переполнено контекстное окно)\b/i,
    tag: 'Переполнение контекста',
    summary: 'Диалог и открытые файлы превысили максимальный размер контекстного окна модели.',
    steps: [
      'Введи команду /compact в чат, чтобы сжать историю без потери смысла.',
      'Убери лишние тяжёлые файлы, логи или большие вложения из текущего запроса.',
      'Либо создай новый чат и перенеси туда только актуальную задачу.',
    ],
  },
  {
    re: /\b(EPERM|EACCES|permission denied|operation not permitted|access is denied|отказано в доступе|sandbox|blocked)\b/i,
    tag: 'Права доступа / Песочница',
    summary: 'Команда или запись файла заблокирована песочницей либо файл занят другим процессом.',
    steps: [
      'Если запускается сборка/установка пакетов — разреши выполнение вне песочницы (Approve / Разрешить).',
      'Если файл заблокирован (EPERM на Windows) — закрой программу/игру, которая держит файл, и повтори.',
    ],
  },
  {
    re: /\b(ENOENT|no such file or directory|file not found|path does not exist|не найден файл|путь не существует)\b/i,
    tag: 'Файл не найден (ENOENT)',
    summary: 'Указанный файл, папка или команда CLI отсутствует по заданному пути.',
    steps: [
      'Проверь правильность пути и рабочей папки проекта.',
      'Если не найден бинарник (node, python, git, gradle) — убедись, что он добавлен в системный PATH.',
    ],
  },
  {
    re: /\b(401|403|unauthorized|unauthenticated|forbidden|invalid[ _-]?api[ _-]?key|token expired|session expired|сессия истекла|sign in required|authentication failed|авторизаци[яи]|аутентификац)\b/i,
    tag: 'Авторизация (401/403)',
    summary: 'Сессия аккаунта или токен доступа к сервису/плагину истёк.',
    steps: [
      'Открой Настройки → Аккаунт и перевойди в профиль Google.',
      'Если ошибка от MCP/плагина — переподключи аккаунт плагина в разделе Плагины.',
    ],
  },
  {
    re: /\b(mcp|tool execution failed|ошибка выполнения инструмента|unknown tool)\b/i,
    tag: 'Ошибка инструмента / MCP',
    summary: 'Внешний MCP-сервер или инструмент вернул ошибку при выполнении шага.',
    steps: [
      'Перезапусти Antigravity или проверь статус MCP-сервера в разделе Плагины / Кастомизация.',
      'Напиши агенту «повтори шаг» — иногда MCP-процесс просыпается со второго вызова.',
    ],
  },
  {
    re: /\b(SyntaxError|TypeError|ReferenceError|compilation failed|build failed|compileJava|exit code [1-9]|ошибка сборки)\b/i,
    tag: 'Ошибка кода / сборки',
    summary: 'Во время компиляции или выполнения скрипта возникла синтаксическая или типовая ошибка.',
    steps: [
      'Напиши агенту «исправь ошибку выше и пересобери» — он автоматически прочитает стек-трейс.',
      'Проверь скобки, импорты и несовпадение типов в указанной строке файла.',
    ],
  },
  {
    re: /(Agent\s+(?:execution\s+)?terminated\s+due\s+to\s+error|Агент\s+остановлен\s+из-за\s+ошибки|Выполнение\s+агента\s+остановлено\s+из-за\s+ошибки|Copy\s+debug\s+info|Скопировать\s+отладку)/i,
    tag: 'Сбой выполнения агента',
    summary: 'Агент аварийно прервал шаг (кратковременный сбой сервера модели, разрыв потока или конфликт диалога).',
    steps: [
      'Нажми красную кнопку «Повторить» или напиши «продолжи» — в большинстве случаев сбой разовый.',
      'Если ошибка повторяется подряд — переключи модель в списке снизу (на соседнюю Gemini или Claude).',
      'Если этот чат открыт ещё в одном окне/IDE, закрой дубликат, чтобы не было конфликтов состояния.',
    ],
  },
];

function classifyErrorForSolution(text) {
  const clean = (text || '').trim();
  for (const rule of ERROR_SOLUTION_RULES) {
    if (rule.re.test(clean)) return rule;
  }
  return {
    tag: 'Диагностика сбоя',
    summary: 'Выполнение шага прервалось ошибкой или неожиданным ответом.',
    steps: [
      'Нажми «Повторить» (Retry) или напиши в чат «продолжи и исправь ошибку».',
      'Если модель зависла на одном шаге — переключи модель в селекторе снизу.',
    ],
  };
}

const STRONG_ERROR_TEXT_RE = /\b(Error:|Exception:|Traceback|Status:\s*(4\d\d|5\d\d)|rate[ -]?limit|quota exceeded|resource[ _-]?exhausted|ETIMEDOUT|ECONNREFUSED|ECONNRESET|EPERM|EACCES|ENOENT|SyntaxError|TypeError|BUILD FAILED|Compilation failed|Something went wrong|Request failed|Failed to |Bad Gateway|Service Unavailable|Gateway Timeout|Internal Server Error|unexpected issue setting up|loadCodeAssist|Insufficient AI Credits|Agent (?:execution )?terminated due to error)\b|(?:^|\s)(Ошибка:|Ошибка шлюза|Что-то пошло не так|Не удалось|Сбой подключения|Сбой запроса|Возникла непредвиденная проблема|Недостаточно AI-кредитов|Агент остановлен из-за ошибки|Выполнение агента остановлено из-за ошибки)/i;
const AGENT_ERROR_BANNER_RE = /(Agent\s+(?:execution\s+)?terminated\s+due\s+to\s+error|Агент\s+остановлен\s+из-за\s+ошибки|Выполнение\s+агента\s+остановлено\s+из-за\s+ошибки)/i;
const FULLSCREEN_ERR_RE = /(There was an unexpected issue setting up your account|Возникла непредвиденная проблема при настройке аккаунта|loadCodeAssist|Bad Gateway|Ошибка шлюза|Antigravity is not available in your region|Antigravity недоступен в вашем регионе|Session expired|Сессия истекла)/i;

function scanAndInjectErrorSolutions() {
  // Clean up orphaned solution cards if the user closed the error banner (×) or retried
  document.querySelectorAll('.qusa-error-solution-card').forEach((card) => {
    const next = card.nextElementSibling;
    const prev = card.previousElementSibling;
    const anchor = card.getAttribute('data-qusa-err-pos') === 'after' ? prev : next;
    if (!anchor || anchor.getAttribute('data-qusa-err-handled') !== '1' || anchor.getBoundingClientRect().height === 0) {
      card.remove();
    }
  });

  let activeErrorCount = 0;
  const candidates = document.querySelectorAll(
    '[role="alert"], [class*="error"], [class*="Error"], [class*="danger"], [class*="destructive"], [data-testid*="error"]'
  );

  const inspectList = new Set(candidates);
  // Also detect Antigravity floating agent-terminated banners, full-screen setup/gateway errors, and red-tinted chat error cards
  const allDivs = document.querySelectorAll('div, section, main');
  for (const el of allDivs) {
    if (el.id && el.id.startsWith('qusa-')) continue;
    if (el.closest('[data-qusa-skip], #qusa-music-app, #qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-win-controls, #qusa-ctx-popover, #qusa-music-island, #qusa-music-popover, .qusa-error-solution-card, [data-qusa-sidebar="1"], aside, nav, header, [data-qusa-composer-box="1"], [role="dialog"], .prose, pre, code')) continue;
    const txt = (el.textContent || '').trim();
    if (txt.length < 18 || txt.length > 900) continue;

    // 1. Direct match for Antigravity "Agent terminated due to error" banner
    if (
      AGENT_ERROR_BANNER_RE.test(txt) &&
      /(Copy debug info|Скопировать отладку|Retry|Повторить|troubleshooting guide|руководство по решению)/i.test(txt)
    ) {
      const hasMoreSpecificChild = [...el.querySelectorAll('div')].some((ch) => {
        const ct = ch.textContent || '';
        return AGENT_ERROR_BANNER_RE.test(ct) && /(Copy debug info|Скопировать отладку|Retry|Повторить)/i.test(ct);
      });
      if (!hasMoreSpecificChild) {
        const r = el.getBoundingClientRect();
        if (r.width >= 240 && r.height >= 48 && r.height <= 360) {
          el.setAttribute('data-qusa-error-banner', '1');
          inspectList.add(el);
          continue;
        }
      }
    }

    // 2. Full-screen centered account/gateway error screen (e.g. "There was an unexpected issue setting up your account." + Bad Gateway)
    if (FULLSCREEN_ERR_RE.test(txt) && txt.length <= 650) {
      const hasMoreSpecificChild = [...el.querySelectorAll('div, p, h1, h2, h3')].some((ch) => {
        const ct = (ch.textContent || '').trim();
        return ct.length >= 20 && FULLSCREEN_ERR_RE.test(ct);
      });
      if (!hasMoreSpecificChild) {
        const r = el.getBoundingClientRect();
        if (r.width >= 180 && r.height >= 16 && r.height <= 420) {
          el.setAttribute('data-qusa-error-banner', '1');
          el.setAttribute('data-qusa-err-fullscreen', '1');
          inspectList.add(el);
          continue;
        }
      }
    }

    // 3. Red-tinted chat error blocks (never inside markdown prose or code diffs!)
    if (el.children.length <= 4) {
      const cs = getComputedStyle(el);
      const bCol = parseRgb(cs.borderColor) || parseRgb(cs.backgroundColor);
      if (bCol && bCol.r > 155 && bCol.r > bCol.g * 1.6 && bCol.r > bCol.b * 1.4) {
        inspectList.add(el);
      }
    }
  }

  // Locate the bottom-most visible user message so old historical errors above newer turns don't lock "● Ошибка" forever!
  let lastUserMsgBottom = -1;
  document.querySelectorAll('[data-qusa-msg="1"]').forEach((m) => {
    const mr = m.getBoundingClientRect();
    if (mr.height > 10 && mr.bottom > lastUserMsgBottom) lastUserMsgBottom = mr.bottom;
  });

  for (const el of inspectList) {
    if (!el || !el.parentElement) continue;
    if (el.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-win-controls, #qusa-ctx-popover, .qusa-error-solution-card, aside, nav, [contenteditable="true"], textarea, .prose, pre, code')) continue;
    if (el.querySelector('.qusa-error-solution-card')) continue;

    const rect = el.getBoundingClientRect();
    if (rect.width < 120 || rect.height < 16 || rect.height > 750) continue;

    // Avoid nesting inside another already-marked error container (checked AFTER visibility check!)
    if (el.parentElement.closest('[data-qusa-err-handled="1"]')) continue;

    const rawText = (el.innerText || el.textContent || '').trim();
    if (!rawText || rawText.length < 10 || rawText.length > 2600) continue;

    // Ensure it truly looks like an error message, not a random UI label
    const classStr = String(el.className || '');
    const isExplicitAlert = el.getAttribute('role') === 'alert'
      || el.getAttribute('data-qusa-error-banner') === '1'
      || /\b(alert|error-banner|error-message|callout-error)\b/i.test(classStr);
    if (!isExplicitAlert && !STRONG_ERROR_TEXT_RE.test(rawText)) continue;

    // Only count as currently active error (for "● Ошибка" pill & pet) if visible in viewport AND not superseded by a newer user turn!
    const isInViewport = rect.bottom > 80 && rect.top < window.innerHeight;
    const isCurrentBanner = el.getAttribute('data-qusa-error-banner') === '1' || el.getAttribute('role') === 'alert';
    const isAfterLastUserTurn = lastUserMsgBottom < 0 || rect.bottom >= lastUserMsgBottom - 12;
    if (isInViewport && (isCurrentBanner || isAfterLastUserTurn)) {
      activeErrorCount++;
    }
    if (el.getAttribute('data-qusa-err-handled') === '1') continue;
    el.setAttribute('data-qusa-err-handled', '1');

    const isFullscreenErr = el.getAttribute('data-qusa-err-fullscreen') === '1';
    const adj = isFullscreenErr ? el.nextElementSibling : el.previousElementSibling;
    if (adj && adj.classList.contains('qusa-error-solution-card')) continue;
    // Globally allow at most ONE fullscreen solution card at a time (prevents duplicate cards or wedging between headline and subtitle!)
    if (isFullscreenErr && document.querySelector('.qusa-error-solution-card[data-qusa-err-pos="after"]')) continue;

    // Prefer inserting AFTER the lowest error line (e.g. Bad Gateway subtitle) if sibling right below is also part of the error text
    let insertAnchor = el;
    if (isFullscreenErr && el.nextElementSibling && FULLSCREEN_ERR_RE.test((el.nextElementSibling.textContent || '').trim())) {
      insertAnchor = el.nextElementSibling;
      insertAnchor.setAttribute('data-qusa-err-handled', '1');
    }

    // Include sibling context text on fullscreen screens (e.g. headline + technical Bad Gateway subtitle)
    const contextText = isFullscreenErr ? ((el.parentElement.innerText || rawText).slice(0, 800)) : rawText;
    const info = classifyErrorForSolution(contextText);
    const card = document.createElement('div');
    card.className = 'qusa-error-solution-card';
    card.setAttribute('data-qusa-skip', '1');
    if (isFullscreenErr) {
      card.setAttribute('data-qusa-err-pos', 'after');
      card.style.cssText = 'max-width:520px;width:calc(100% - 32px);margin:14px auto 8px auto;text-align:left;';
    }
    card.innerHTML = `
      <div class="qusa-esc-header">
        <span class="qusa-esc-title">💡 Предварительное решение</span>
        <span class="qusa-esc-tag">${info.tag}</span>
      </div>
      <div class="qusa-esc-body">${info.summary}</div>
      <ul class="qusa-esc-steps">
        ${info.steps.map((s) => `<li>${s}</li>`).join('')}
      </ul>
    `;

    try {
      if (isFullscreenErr) {
        insertAnchor.parentElement.insertBefore(card, insertAnchor.nextSibling);
      } else {
        el.parentElement.insertBefore(card, el);
      }
    } catch {}
  }

  return activeErrorCount > 0;
}

function findComposerCard() {
  const editor = getComposerEditor();
  if (!editor) return null;
  const card = editor.closest('form')
    || editor.closest('[class*="composer"], [class*="Composer"], [class*="inputBox"]')
    || editor.parentElement?.parentElement?.parentElement
    || editor.parentElement?.parentElement;
  if (card) {
    card.setAttribute('data-qusa-composer-box', '1');
    card.removeAttribute('data-qusa-msg');

    // Clean up any outer composer wrapper + bottom repository/branch bar ("flyvisuals2 | Локальная ветка")
    // so it NEVER creates a second empty glass box below the composer!
    let cur = card.parentElement;
    for (let d = 0; d < 3 && cur && cur !== document.body; d++) {
      if (cur.querySelector('.prose')) break;
      const cr = cur.getBoundingClientRect();
      if (cr.height > 420) break;
      cur.setAttribute('data-qusa-composer-outer', '1');
      cur.removeAttribute('data-qusa-msg');
      for (const ch of cur.children) {
        if (ch === card || ch.contains(card) || (ch.id && ch.id.startsWith('qusa-'))) continue;
        const txt = (ch.textContent || '').trim();
        if (/\b(Локальная ветка|Local branch|Worktree)\b/i.test(txt) || ch.getBoundingClientRect().height <= 64) {
          ch.setAttribute('data-qusa-composer-branch-row', '1');
          ch.removeAttribute('data-qusa-msg');
        }
      }
      cur = cur.parentElement;
    }
  }
  return card;
}

function findModelTriggerButton(composerCard) {
  // Strictly search ONLY inside the bottom composer card — NEVER search document (prevents attaching "● Готов/Работаю" to tool-step buttons in chat that mention a model name like "Carbon"!)
  if (!composerCard || !document.body.contains(composerCard)) return null;
  const tagged = composerCard.querySelector('[data-qusa-trigger-orig]');
  if (tagged) {
    const r = tagged.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return tagged;
  }
  const btns = composerCard.querySelectorAll('button, [role="button"]');
  const toolStepPrefixRe = /^(Выполняется|Выполнено|Running|Ran|Чтение|Прочитано|Правка|Изменено|Поиск|Найдено|Проверка|Просмотр|Анализ|Список|Установка|Загрузка)\b/i;
  for (const btn of btns) {
    if (btn.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-win-controls, [role="menu"], [role="listbox"], .prose')) continue;
    const r = btn.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const txt = (btn.textContent || '').trim();
    if (!txt || txt.length > 64 || toolStepPrefixRe.test(txt)) continue;
    if (MODEL_NAME_RE.test(txt)) {
      return btn;
    }
  }
  return null;
}

function findRightActionClusterAnchor(composerCard) {
  if (!composerCard) return null;
  const btns = [...composerCard.querySelectorAll('button, [role="button"]')].filter((b) => {
    if (b.id && b.id.startsWith('qusa-')) return false;
    if (b.closest('#qusa-send-ctx-wrap, #qusa-model-status-badge')) return false;
    const r = b.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  if (btns.length === 0) return null;

  let targetBtn = null;
  for (const b of btns) {
    const aria = (b.getAttribute('aria-label') || '').toLowerCase();
    const title = (b.getAttribute('title') || '').toLowerCase();
    const type = (b.getAttribute('type') || '').toLowerCase();
    const txt = (b.textContent || '').trim().toLowerCase();
    if (
      type === 'submit' ||
      aria.includes('send') || aria.includes('отправ') ||
      aria.includes('stop') || aria.includes('стоп') ||
      aria.includes('voice') || aria.includes('live') || aria.includes('голос') ||
      title.includes('send') || title.includes('отправ') ||
      title.includes('stop') || title.includes('стоп') ||
      title.includes('voice') || title.includes('live') ||
      txt === 'send' || txt === 'отправить' || txt === 'stop' || txt === 'стоп' || txt === 'live'
    ) {
      targetBtn = b;
      break;
    }
  }

  if (!targetBtn) {
    const cardRect = composerCard.getBoundingClientRect();
    let bestX = -Infinity;
    for (const b of btns) {
      const r = b.getBoundingClientRect();
      if (r.width <= 96 && r.height <= 48 && r.right >= cardRect.left + cardRect.width * 0.55) {
        if (r.right > bestX) {
          bestX = r.right;
          targetBtn = b;
        }
      }
    }
    targetBtn = targetBtn || btns[btns.length - 1];
  }

  if (!targetBtn || !targetBtn.parentElement) return null;

  // Walk up if targetBtn is inside a styled pill/group container (e.g. Live / Voice + Send unified pill)
  // so we never inject the context circle *inside* the Live button or its pill wrapper!
  let anchor = targetBtn;
  let parent = anchor.parentElement;
  while (parent && parent !== composerCard) {
    const cs = getComputedStyle(parent);
    const pr = parent.getBoundingClientRect();
    const bg = parseRgb(cs.backgroundColor);
    const hasBg = bg && bg.a > 0.05;
    const hasBorder = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none';
    const isCompactGroup = pr.width < 180 && pr.height <= 48;
    const isButtonLike = parent.tagName === 'BUTTON' || parent.getAttribute('role') === 'button';

    if (isButtonLike || (isCompactGroup && (hasBg || hasBorder))) {
      anchor = parent;
      parent = anchor.parentElement;
    } else {
      break;
    }
  }

  return anchor;
}

function computeContextBreakdown(cfg) {
  const MAX_TOKENS = 200000;
  const activeCm = getActiveCustomModel(cfg);
  const customPromptChars = (activeCm && activeCm.prompt) ? activeCm.prompt.length : 0;
  const sysTok = 2400 + Math.round(customPromptChars / 3.5);

  let codeChars = 0;
  const codeEls = document.querySelectorAll('main pre, [class*="chat"] pre, .prose pre');
  for (const pre of codeEls) {
    codeChars += (pre.textContent || '').length;
  }
  const toolBlocks = document.querySelectorAll('[class*="tool"], [class*="Tool"], [class*="step"], [class*="Step"], [class*="terminal"], [class*="command"]');
  let toolExtraChars = 0;
  for (const tb of toolBlocks) {
    if (!tb.closest('.prose') && !tb.closest('#qusa-theme-modal')) {
      toolExtraChars += Math.min(1800, (tb.textContent || '').length);
    }
  }
  const toolsTok = Math.round((codeChars + toolExtraChars) / 3.4);

  let proseChars = 0;
  const proseEls = document.querySelectorAll('.prose');
  for (const p of proseEls) {
    proseChars += (p.textContent || '').length;
  }
  const netAssistantChars = Math.max(0, proseChars - codeChars);

  let userChars = 0;
  const userEls = document.querySelectorAll('[data-testid*="user"], [class*="user-message"], [class*="UserMessage"], [data-qusa-msg="1"]');
  for (const u of userEls) {
    if (!u.querySelector('.prose')) {
      userChars += (u.textContent || '').length;
    }
  }
  const editor = getComposerEditor();
  const draftChars = editor ? ((editor.value || editor.innerText || editor.textContent || '').length) : 0;

  let userTok = Math.round((userChars + draftChars) / 3.5);
  let assistantTok = Math.round(netAssistantChars / 3.5);

  if (userTok === 0 && assistantTok > 0) {
    userTok = Math.max(40, Math.round(assistantTok * 0.18));
    assistantTok = Math.max(0, assistantTok - userTok);
  }

  const totalTok = sysTok + userTok + assistantTok + toolsTok;
  const totalPct = Math.min(100, Math.max(1, Math.round((totalTok / MAX_TOKENS) * 100)));

  const fmtTok = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`);
  const denom = Math.max(1, totalTok);

  const categories = [
    {
      name: 'Системный промпт и правила',
      tok: sysTok,
      tokStr: fmtTok(sysTok),
      sharePct: Math.round((sysTok / denom) * 100),
      barPct: Math.min(100, Math.max(4, Math.round((sysTok / denom) * 100))),
      color: '#a78bfa',
    },
    {
      name: 'Сообщения пользователя',
      tok: userTok,
      tokStr: fmtTok(userTok),
      sharePct: Math.round((userTok / denom) * 100),
      barPct: userTok > 0 ? Math.min(100, Math.max(4, Math.round((userTok / denom) * 100))) : 0,
      color: '#38bdf8',
    },
    {
      name: 'Ответы модели',
      tok: assistantTok,
      tokStr: fmtTok(assistantTok),
      sharePct: Math.round((assistantTok / denom) * 100),
      barPct: assistantTok > 0 ? Math.min(100, Math.max(4, Math.round((assistantTok / denom) * 100))) : 0,
      color: '#34d399',
    },
    {
      name: 'Инструменты, код и логи',
      tok: toolsTok,
      tokStr: fmtTok(toolsTok),
      sharePct: Math.round((toolsTok / denom) * 100),
      barPct: toolsTok > 0 ? Math.min(100, Math.max(4, Math.round((toolsTok / denom) * 100))) : 0,
      color: '#fbbf24',
    },
  ];

  return {
    totalTok,
    maxTok: MAX_TOKENS,
    totalStr: `~${fmtTok(totalTok)} / 200k токенов (${totalPct}%)`,
    freeStr: `Свободно: ~${fmtTok(Math.max(0, MAX_TOKENS - totalTok))} ток.`,
    turns: proseEls.length,
    totalPct,
    categories,
  };
}

let qusaSnowLevel = 0;
let qusaLastSnowTick = 0;

// --- REAL FRAME-BY-FRAME PIXEL-ART SPRITE ENGINE FOR ALL 5 PETS (26x18 crisp grid) ---
const QUSA_PET_GRID_W = 26;
const QUSA_PET_GRID_H = 18;

const QUSA_PET_PALETTE = {
  s: 'rgba(0,0,0,0.34)',
  g: 'rgba(56,189,248,0.22)',
  h: 'rgba(56,189,248,0.42)',
  k: '#141418',
  e: '#0f172a',
  p: '#fda4af',
  P: '#ff7eb3',
  r: '#ef4444',
  R: '#fca5a5',
  z: '#e0f2fe',
  Z: '#7dd3fc',
  y: '#facc15',
  v: '#4ade80',
  m: '#f472b6',
  w: '#ffffff',
  d: '#f1f5f9',
  q: '#e2e8f0',
  b: '#cbd5e1',
  n: '#94a3b8',
  u: '#64748b',
  x: '#334155',
  c: '#38bdf8',
  i: '#bae6fd',
  I: '#e0f2fe',
  t: '#0284c7',
  o: '#d97757',
  a: '#e89476',
  f: '#c26345',
  F: '#a84f34',
  j: '#ffb3a7',
};

const __qusaPetSpriteCache = Object.create(null);

function qusaCompilePixelGrid(grid) {
  // Run-length encode horizontal spans per color so drawing a frame takes < 0.05ms!
  const spans = [];
  for (let y = 0; y < QUSA_PET_GRID_H; y++) {
    const row = grid[y];
    let x = 0;
    while (x < QUSA_PET_GRID_W) {
      const ch = row[x];
      if (ch === '.' || !QUSA_PET_PALETTE[ch]) { x++; continue; }
      let len = 1;
      while (x + len < QUSA_PET_GRID_W && row[x + len] === ch) len++;
      spans.push([x, y, len, QUSA_PET_PALETTE[ch]]);
      x += len;
    }
  }
  return spans;
}

function getQusaPetSpriteSheet(petId) {
  const key = petId || 'pixel-ghost';
  if (__qusaPetSpriteCache[key]) return __qusaPetSpriteCache[key];

  const makeGrid = () => Array.from({ length: QUSA_PET_GRID_H }, () => new Array(QUSA_PET_GRID_W).fill('.'));
  const px = (g, x, y, ch) => { if (y >= 0 && y < QUSA_PET_GRID_H && x >= 0 && x < QUSA_PET_GRID_W) g[y][x] = ch; };
  const pxIfEmpty = (g, x, y, ch) => { if (y >= 0 && y < QUSA_PET_GRID_H && x >= 0 && x < QUSA_PET_GRID_W && g[y][x] === '.') g[y][x] = ch; };
  const rect = (g, x, y, w, h, ch) => {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) px(g, xx, yy, ch);
  };
  const stamp = (g, ox, oy, rows) => {
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) if (row[c] !== '.') px(g, ox + c, oy + r, row[c]);
    }
  };

  // Camera BEHIND the laptop facing the seated pet! Laptop back shell sits center-front (x=6..19, y=10..16)
  // with subtle screen backlight halo + glowing pixel logo + periodic floating pixel sparkles/code effects!
  const drawFrontLaptopBack = (g, frame, logoColor = 'c') => {
    const glowPulse = frame === 2 || frame === 6 || frame === 10;
    // Soft cyan screen backlight halo ONLY on empty pixels around laptop edges (never cuts across pet's chin!)
    for (let xx = 6; xx <= 19; xx++) pxIfEmpty(g, xx, 9, glowPulse ? 'h' : 'g');
    pxIfEmpty(g, 5, 10, glowPulse ? 'h' : 'g'); pxIfEmpty(g, 20, 10, glowPulse ? 'h' : 'g');
    if (glowPulse) {
      pxIfEmpty(g, 5, 11, 'g'); pxIfEmpty(g, 20, 11, 'g');
      pxIfEmpty(g, 6, 8, 'g'); pxIfEmpty(g, 19, 8, 'g');
    }

    // Floor shadow under laptop
    rect(g, 5, 17, 16, 1, 's');

    // Sleek silver aluminum laptop back lid
    rect(g, 7, 10, 12, 1, 'q'); // bright top bezel rim catching screen light
    rect(g, 6, 11, 14, 4, 'b'); // aluminum lid body
    rect(g, 6, 11, 1, 4, 'q');  // left highlight bevel
    rect(g, 19, 11, 1, 4, 'n'); // right shadow bevel
    rect(g, 6, 14, 14, 1, 'n'); // lower shade
    // Base hinge & desk lip
    rect(g, 5, 15, 16, 1, 'u');
    rect(g, 6, 16, 14, 1, 'x');
    rect(g, 11, 15, 4, 1, 'n');

    // Cute glowing pixel logo centered on the back of the laptop lid
    const lc = glowPulse ? 'w' : logoColor;
    px(g, 12, 12, lc); px(g, 13, 12, lc);
    px(g, 12, 13, glowPulse ? logoColor : 'q'); px(g, 13, 13, glowPulse ? logoColor : 'q');

    // Periodic cozy floating pixel effects (sparkles, stars, tiny code sparks)
    if (frame === 3) {
      px(g, 21, 8, 'c');
    } else if (frame === 4) {
      px(g, 21, 6, 'i'); px(g, 20, 7, 'c'); px(g, 21, 7, 'w'); px(g, 22, 7, 'c'); px(g, 21, 8, 'i');
      px(g, 4, 9, 'v');
    } else if (frame === 5) {
      px(g, 21, 5, 'c');
      px(g, 4, 7, 'v'); pxIfEmpty(g, 3, 8, 'g');
    } else if (frame === 7) {
      px(g, 4, 7, 'y');
      px(g, 21, 9, 'm');
    } else if (frame === 8) {
      px(g, 4, 4, 'y'); px(g, 3, 5, 'y'); px(g, 4, 5, 'w'); px(g, 5, 5, 'y'); px(g, 4, 6, 'y');
      px(g, 21, 7, 'm'); px(g, 22, 6, 'i');
    } else if (frame === 9) {
      px(g, 4, 3, 'y');
      px(g, 22, 4, 'c'); px(g, 21, 5, 'm');
    } else if (frame === 10) {
      px(g, 22, 3, 'i');
      pxIfEmpty(g, 5, 4, 'g');
    }
  };

  const drawSleepZzz = (g, ox, oy, frame) => {
    if (frame === 0) {
      stamp(g, ox, oy + 2, ['zzz', '.z.', 'zzz']);
    } else if (frame === 1) {
      stamp(g, ox, oy + 1, ['zzz', '.z.', 'zzz']);
      stamp(g, ox + 4, oy - 1, ['ZZZ', '.Z.', 'ZZZ']);
    } else if (frame === 2) {
      stamp(g, ox + 1, oy, ['zzz', '.z.', 'zzz']);
      stamp(g, ox + 4, oy - 3, ['ZZZZ', '..Z.', '.Z..', 'ZZZZ']);
    } else {
      stamp(g, ox + 2, oy - 1, ['ZZZ', '.Z.', 'ZZZ']);
      stamp(g, ox + 5, oy - 3, ['zz', '.z', 'zz']);
    }
  };

  const drawErrorBang = (g, cx, topY, frame) => {
    const dy = frame % 2 === 0 ? 0 : 1;
    rect(g, cx, topY + dy, 2, 3, 'r');
    px(g, cx, topY + dy, 'R');
    rect(g, cx, topY + 4 + dy, 2, 1, 'r');
  };

  let raw = null;

  if (key === 'pixel-claude') {
    const mkStand = ({ dy = 0, blink = false, lookDx = 0, armL = 0, armR = 0, legPattern = 0, happy = false, surprised = false, wideSquish = false, shadow = true }) => {
      const g = makeGrid();
      const ox = 6, oy = 3 + dy;
      if (shadow) rect(g, ox + 1, 17, 12, 1, 's');
      if (wideSquish) {
        rect(g, ox, oy + 2, 14, 1, 'a');
        rect(g, ox, oy + 3, 14, 5, 'o');
        rect(g, ox, oy + 8, 14, 1, 'f');
        rect(g, ox - 2, oy + 4, 2, 1, 'a'); rect(g, ox - 2, oy + 5, 2, 2, 'o');
        rect(g, ox + 14, oy + 4, 2, 1, 'a'); rect(g, ox + 14, oy + 5, 2, 2, 'o');
        px(g, ox + 2, oy + 5, 'k'); px(g, ox + 3, oy + 4, 'k'); px(g, ox + 4, oy + 5, 'k');
        px(g, ox + 9, oy + 5, 'k'); px(g, ox + 10, oy + 4, 'k'); px(g, ox + 11, oy + 5, 'k');
        rect(g, ox + 1, oy + 6, 2, 1, 'P'); rect(g, ox + 11, oy + 6, 2, 1, 'P');
        rect(g, ox + 2, oy + 9, 1, 2, 'f'); rect(g, ox + 4, oy + 9, 1, 2, 'F');
        rect(g, ox + 9, oy + 9, 1, 2, 'F'); rect(g, ox + 11, oy + 9, 1, 2, 'f');
        return g;
      }
      rect(g, ox + 1, oy, 12, 1, 'a');
      rect(g, ox + 1, oy + 1, 12, 6, 'o');
      rect(g, ox + 1, oy + 7, 12, 1, 'f');
      rect(g, ox - 1, oy + 3 + armL, 2, 1, 'a'); rect(g, ox - 1, oy + 4 + armL, 2, 2, 'o');
      rect(g, ox + 13, oy + 3 + armR, 2, 1, 'a'); rect(g, ox + 13, oy + 4 + armR, 2, 2, 'o');
      if (blink) {
        rect(g, ox + 3 + lookDx, oy + 3, 2, 1, 'k'); rect(g, ox + 9 + lookDx, oy + 3, 2, 1, 'k');
      } else if (happy) {
        px(g, ox + 3, oy + 3, 'k'); px(g, ox + 4, oy + 2, 'k'); px(g, ox + 5, oy + 3, 'k');
        px(g, ox + 8, oy + 3, 'k'); px(g, ox + 9, oy + 2, 'k'); px(g, ox + 10, oy + 3, 'k');
      } else if (surprised) {
        rect(g, ox + 3, oy + 2, 2, 3, 'k'); px(g, ox + 3, oy + 2, 'w');
        rect(g, ox + 9, oy + 2, 2, 3, 'k'); px(g, ox + 9, oy + 2, 'w');
        rect(g, ox + 6, oy + 5, 2, 1, 'F');
      } else {
        rect(g, ox + 3 + lookDx, oy + 2, 2, 2, 'k'); rect(g, ox + 9 + lookDx, oy + 2, 2, 2, 'k');
      }
      px(g, ox + 2, oy + 5, 'j'); px(g, ox + 11, oy + 5, 'j');
      const legY = oy + 8;
      if (legPattern === 0 || legPattern === 2) {
        rect(g, ox + 2, legY, 1, 3, 'f'); rect(g, ox + 4, legY, 1, 3, 'F');
        rect(g, ox + 9, legY, 1, 3, 'F'); rect(g, ox + 11, legY, 1, 3, 'f');
      } else if (legPattern === 1) {
        rect(g, ox + 1, legY, 1, 3, 'f'); rect(g, ox + 4, legY, 1, 2, 'F');
        rect(g, ox + 9, legY, 1, 3, 'F'); rect(g, ox + 12, legY, 1, 2, 'f');
      } else if (legPattern === 3) {
        rect(g, ox + 2, legY, 1, 2, 'f'); rect(g, ox + 5, legY, 1, 3, 'F');
        rect(g, ox + 8, legY, 1, 2, 'F'); rect(g, ox + 11, legY, 1, 3, 'f');
      } else if (legPattern === 4) {
        rect(g, ox + 1, legY, 1, 3, 'f'); rect(g, ox + 4, legY, 1, 2, 'F');
        rect(g, ox + 9, legY, 1, 3, 'F'); rect(g, ox + 12, legY, 1, 2, 'f');
      } else {
        rect(g, ox + 2, legY, 1, 2, 'f'); rect(g, ox + 4, legY, 1, 3, 'F');
        rect(g, ox + 9, legY, 1, 2, 'F'); rect(g, ox + 11, legY, 1, 3, 'f');
      }
      return g;
    };
    const mkWork = (f) => {
      const g = makeGrid();
      const bob = (f === 2 || f === 3 || f === 4 || f === 8 || f === 9) ? 1 : 0;
      const blink = f === 5;
      const lookDx = (f >= 6 && f <= 9) ? 1 : (f >= 2 && f <= 4 ? -1 : 0);
      const by = 2 + bob;
      rect(g, 7, by, 12, 1, 'a');
      rect(g, 7, by + 1, 12, 7, 'o');
      rect(g, 5, by + 4, 2, 1, 'a'); rect(g, 5, by + 5, 2, 2, 'o');
      rect(g, 19, by + 4, 2, 1, 'a'); rect(g, 19, by + 5, 2, 2, 'o');
      if (blink) {
        rect(g, 9 + lookDx, by + 4, 2, 1, 'k');
        rect(g, 15 + lookDx, by + 4, 2, 1, 'k');
      } else {
        rect(g, 9 + lookDx, by + 3, 2, 2, 'k'); px(g, 9 + lookDx, by + 4, 'c');
        rect(g, 15 + lookDx, by + 3, 2, 2, 'k'); px(g, 15 + lookDx, by + 4, 'c');
      }
      px(g, 8, by + 6, 'j'); px(g, 17, by + 6, 'j');
      drawFrontLaptopBack(g, f, 'o');
      return g;
    };
    const mkSleep = (frame) => {
      const g = makeGrid();
      rect(g, 6, 17, 13, 1, 's');
      const br = frame === 1 || frame === 2 ? 0 : 1;
      const by = 9 + br;
      rect(g, 6, by, 13, 1, 'a'); rect(g, 6, by + 1, 13, 5 - br, 'o'); rect(g, 6, 15, 13, 1, 'f');
      rect(g, 5, 13, 1, 3, 'o'); rect(g, 19, 13, 1, 3, 'o');
      rect(g, 7, 16, 2, 1, 'F'); rect(g, 15, 16, 2, 1, 'F');
      rect(g, 8, by + 3, 2, 1, 'k'); rect(g, 14, by + 3, 2, 1, 'k');
      px(g, 7, by + 4, 'j'); px(g, 16, by + 4, 'j');
      drawSleepZzz(g, 17, 4, frame);
      return g;
    };
    raw = {
      idle: [mkStand({ dy: 0 }), mkStand({ dy: 1 }), mkStand({ dy: 0, blink: true }), mkStand({ dy: 0, lookDx: 1, armR: -1 }), mkStand({ dy: 1, lookDx: 1 }), mkStand({ dy: 0 })],
      walk: [mkStand({ dy: 0, legPattern: 1, armL: -1, armR: 1 }), mkStand({ dy: -1, legPattern: 2 }), mkStand({ dy: 0, legPattern: 3, armL: 1, armR: -1 }), mkStand({ dy: -1, legPattern: 2 })],
      work: Array.from({ length: 12 }, (_, i) => mkWork(i)),
      sleep: [0, 1, 2, 3].map(mkSleep),
      pet: [mkStand({ dy: 2, wideSquish: true }), mkStand({ dy: 2, wideSquish: true }), mkStand({ dy: 0, happy: true, armL: -1, armR: -1 }), mkStand({ dy: 1, wideSquish: true })],
      drag: [mkStand({ dy: -1, surprised: true, armL: -2, armR: -1, legPattern: 4, shadow: false }), mkStand({ dy: 0, surprised: true, armL: -1, armR: -2, legPattern: 5, shadow: false }), mkStand({ dy: -1, surprised: true, armL: -2, armR: -2, legPattern: 4, shadow: false }), mkStand({ dy: 0, surprised: true, armL: -1, armR: -1, legPattern: 5, shadow: false })],
      error: [0, 1, 2, 3].map((f) => { const g = mkStand({ dy: f % 2 === 0 ? 0 : -1, surprised: true, armL: -2, armR: -2 }); drawErrorBang(g, 22, 0, f); return g; }),
    };
  } else if (key === 'pixel-cat') {
    const mkBase = ({ dy = 0, blink = false, lookDx = 0, tailMode = 0, pawMode = 0, earTwitch = false, happy = false, surprised = false, crouch = false, shadow = true }) => {
      const g = makeGrid();
      const ox = 7, oy = 3 + dy;
      if (shadow) rect(g, ox, 17, 12, 1, 's');
      if (crouch) {
        rect(g, ox + 1, oy + 2, 2, 2, 'w'); px(g, ox + 2, oy + 3, 'p');
        rect(g, ox + 9, oy + 2, 2, 2, 'w'); px(g, ox + 9, oy + 3, 'p');
        rect(g, ox, oy + 4, 12, 6, 'w'); rect(g, ox + 1, oy + 10, 10, 2, 'd');
        px(g, ox + 3, oy + 6, 'e'); px(g, ox + 4, oy + 5, 'e'); px(g, ox + 5, oy + 6, 'e');
        px(g, ox + 8, oy + 6, 'e'); px(g, ox + 9, oy + 5, 'e'); px(g, ox + 10, oy + 6, 'e');
        rect(g, ox + 6, oy + 7, 2, 1, 'p'); px(g, ox + 2, oy + 7, 'P'); px(g, ox + 11, oy + 7, 'P');
        const tx = tailMode % 2 === 0 ? ox - 2 : ox - 3;
        rect(g, ox - 1, oy + 8, 1, 2, 'q'); rect(g, tx, oy + 5, 1, 3, 'w'); px(g, tx + (tailMode % 2 === 0 ? -1 : 1), oy + 4, 'w');
        return g;
      }
      rect(g, ox + 2, oy + (earTwitch ? 1 : 0), 2, 2, 'w'); px(g, ox + 3, oy + 1, 'p');
      rect(g, ox + 9, oy, 2, 2, 'w'); px(g, ox + 9, oy + 1, 'p');
      rect(g, ox + 1, oy + 2, 11, 7, 'w'); rect(g, ox + 2, oy + 9, 9, 2, 'd'); rect(g, ox + 1, oy + 5, 1, 4, 'd');
      if (tailMode === 0) { rect(g, ox, oy + 7, 1, 3, 'q'); rect(g, ox - 1, oy + 5, 1, 3, 'w'); px(g, ox - 2, oy + 4, 'w'); }
      else if (tailMode === 1) { rect(g, ox, oy + 7, 1, 3, 'q'); rect(g, ox - 1, oy + 6, 1, 2, 'w'); rect(g, ox - 2, oy + 4, 1, 2, 'w'); }
      else if (tailMode === 2) { rect(g, ox, oy + 8, 1, 2, 'q'); rect(g, ox - 2, oy + 7, 2, 2, 'w'); px(g, ox - 3, oy + 6, 'w'); }
      else { rect(g, ox, oy + 9, 1, 4, 'q'); px(g, ox - 1, oy + 12, 'w'); }
      if (blink) { rect(g, ox + 4 + lookDx, oy + 5, 2, 1, 'e'); rect(g, ox + 8 + lookDx, oy + 5, 2, 1, 'e'); }
      else if (happy) {
        px(g, ox + 3, oy + 5, 'e'); px(g, ox + 4, oy + 4, 'e'); px(g, ox + 5, oy + 5, 'e');
        px(g, ox + 8, oy + 5, 'e'); px(g, ox + 9, oy + 4, 'e'); px(g, ox + 10, oy + 5, 'e');
      } else if (surprised) {
        rect(g, ox + 4, oy + 4, 2, 3, 'e'); px(g, ox + 4, oy + 4, 'w');
        rect(g, ox + 8, oy + 4, 2, 3, 'e'); px(g, ox + 8, oy + 4, 'w');
      } else { rect(g, ox + 4 + lookDx, oy + 4, 2, 2, 'e'); rect(g, ox + 8 + lookDx, oy + 4, 2, 2, 'e'); }
      rect(g, ox + 6, oy + 6, 2, 1, 'p');
      const py = oy + 11;
      if (pawMode === 0) { rect(g, ox + 2, py, 2, 2, 'q'); rect(g, ox + 8, py, 2, 2, 'q'); }
      else if (pawMode === 1) { rect(g, ox + 1, py, 2, 2, 'q'); rect(g, ox + 9, py - 1, 2, 2, 'w'); }
      else if (pawMode === 2) { rect(g, ox + 3, py - 1, 2, 2, 'q'); rect(g, ox + 8, py, 2, 2, 'q'); }
      else if (pawMode === 3) { rect(g, ox + 1, py, 2, 3, 'q'); rect(g, ox + 9, py - 1, 2, 2, 'w'); }
      else { rect(g, ox + 3, py - 1, 2, 2, 'q'); rect(g, ox + 8, py, 2, 3, 'w'); }
      return g;
    };
    const mkWork = (f) => {
      const g = makeGrid();
      const bob = (f === 2 || f === 3 || f === 4 || f === 8 || f === 9) ? 1 : 0;
      const blink = f === 5;
      const earTwitch = f === 7 || f === 8;
      const lookDx = (f >= 6 && f <= 9) ? 1 : (f >= 2 && f <= 4 ? -1 : 0);
      const by = 1 + bob;
      rect(g, 8, by + (earTwitch ? 1 : 0), 2, 2, 'w'); px(g, 9, by + 1, 'p');
      rect(g, 16, by, 2, 2, 'w'); px(g, 16, by + 1, 'p');
      rect(g, 7, by + 2, 12, 7, 'w');
      rect(g, 8, by + 8, 10, 1, 'I');
      const tailY = (f % 4 < 2) ? 11 : 12;
      rect(g, 4, tailY, 2, 3, 'q'); px(g, 3, tailY - 1, 'w'); px(g, 4, tailY - 1, 'w');
      if (blink) {
        rect(g, 10 + lookDx, by + 5, 2, 1, 'e');
        rect(g, 14 + lookDx, by + 5, 2, 1, 'e');
      } else {
        rect(g, 10 + lookDx, by + 4, 2, 2, 'e'); px(g, 10 + lookDx, by + 5, 'c');
        rect(g, 14 + lookDx, by + 4, 2, 2, 'e'); px(g, 14 + lookDx, by + 5, 'c');
      }
      rect(g, 12, by + 6, 2, 1, 'p');
      drawFrontLaptopBack(g, f, 'p');
      px(g, 7, 10, 'w'); px(g, 8, 10, 'w');
      px(g, 17, 10, 'w'); px(g, 18, 10, 'w');
      return g;
    };
    const mkSleep = (frame) => {
      const g = makeGrid();
      rect(g, 5, 17, 15, 1, 's');
      const br = frame === 1 || frame === 2 ? 0 : 1;
      const by = 10 + br;
      rect(g, 13, by - 1, 2, 2, 'w'); px(g, 14, by, 'p');
      rect(g, 17, by - 1, 2, 2, 'w'); px(g, 17, by, 'p');
      rect(g, 6, by + 1, 13, 5 - br, 'w'); rect(g, 5, by + 2, 2, 3, 'd'); rect(g, 6, 15, 13, 1, 'd');
      rect(g, 7, 15, 5, 1, 'q'); rect(g, 5, 13, 2, 2, 'q');
      rect(g, 13, by + 3, 2, 1, 'e'); rect(g, 16, by + 3, 2, 1, 'e'); px(g, 15, by + 4, 'p');
      drawSleepZzz(g, 18, 4, frame);
      return g;
    };
    raw = {
      idle: [mkBase({ tailMode: 0 }), mkBase({ tailMode: 1, earTwitch: true }), mkBase({ tailMode: 1, blink: true }), mkBase({ tailMode: 2, lookDx: 1 }), mkBase({ tailMode: 1, lookDx: 1 }), mkBase({ tailMode: 0 })],
      walk: [mkBase({ pawMode: 1, tailMode: 0 }), mkBase({ dy: -1, pawMode: 0, tailMode: 1 }), mkBase({ pawMode: 2, tailMode: 2 }), mkBase({ dy: -1, pawMode: 0, tailMode: 1 })],
      work: Array.from({ length: 12 }, (_, i) => mkWork(i)),
      sleep: [0, 1, 2, 3].map(mkSleep),
      pet: [mkBase({ dy: 1, crouch: true, tailMode: 0 }), mkBase({ dy: 1, crouch: true, tailMode: 1 }), mkBase({ happy: true, tailMode: 0 }), mkBase({ dy: 1, crouch: true, tailMode: 1 })],
      drag: [mkBase({ dy: -1, surprised: true, pawMode: 3, tailMode: 3, shadow: false }), mkBase({ dy: 0, surprised: true, pawMode: 4, tailMode: 3, shadow: false }), mkBase({ dy: -1, surprised: true, pawMode: 3, tailMode: 3, shadow: false }), mkBase({ dy: 0, surprised: true, pawMode: 4, tailMode: 3, shadow: false })],
      error: [0, 1, 2, 3].map((f) => { const g = mkBase({ dy: f % 2 === 0 ? 0 : -1, surprised: true, earTwitch: f % 2 === 1 }); drawErrorBang(g, 21, 0, f); return g; }),
    };
  } else if (key === 'pixel-fox') {
    const mkBase = ({ dy = 0, blink = false, lookDx = 0, tailMode = 0, pawMode = 0, earTwitch = false, happy = false, surprised = false, crouch = false, shadow = true }) => {
      const g = makeGrid();
      const ox = 8, oy = 2 + dy;
      if (shadow) rect(g, ox - 2, 17, 14, 1, 's');
      if (crouch) {
        rect(g, ox + 1, oy + 2, 2, 3, 'w'); px(g, ox + 2, oy + 3, 'i');
        rect(g, ox + 9, oy + 2, 2, 3, 'w'); px(g, ox + 9, oy + 3, 'i');
        rect(g, ox, oy + 5, 11, 6, 'w'); rect(g, ox + 1, oy + 11, 9, 2, 'd');
        const tdy = tailMode % 2 === 0 ? 0 : -1;
        rect(g, ox - 3, oy + 6 + tdy, 3, 4, 'I'); rect(g, ox - 4, oy + 5 + tdy, 3, 3, 'w'); px(g, ox - 4, oy + 5 + tdy, 'i');
        px(g, ox + 3, oy + 7, 'e'); px(g, ox + 4, oy + 6, 'e'); px(g, ox + 5, oy + 7, 'e');
        px(g, ox + 7, oy + 7, 'e'); px(g, ox + 8, oy + 6, 'e'); px(g, ox + 9, oy + 7, 'e');
        px(g, ox + 6, oy + 9, 'e'); px(g, ox + 2, oy + 8, 'P'); px(g, ox + 10, oy + 8, 'P');
        return g;
      }
      rect(g, ox + 1, oy + (earTwitch ? 1 : 0), 2, 3, 'w'); px(g, ox + 2, oy + 1 + (earTwitch ? 1 : 0), 'i');
      rect(g, ox + 9, oy, 2, 3, 'w'); px(g, ox + 9, oy + 1, 'i');
      rect(g, ox + 1, oy + 3, 10, 6, 'w'); rect(g, ox + 2, oy + 9, 9, 3, 'd'); px(g, ox + 11, oy + 7, 'w');
      if (tailMode === 0) { rect(g, ox - 2, oy + 7, 3, 4, 'I'); rect(g, ox - 3, oy + 6, 3, 3, 'w'); px(g, ox - 3, oy + 6, 'i'); }
      else if (tailMode === 1) { rect(g, ox - 2, oy + 6, 3, 4, 'I'); rect(g, ox - 3, oy + 5, 3, 3, 'w'); px(g, ox - 3, oy + 5, 'i'); }
      else if (tailMode === 2) { rect(g, ox - 2, oy + 8, 3, 3, 'I'); rect(g, ox - 4, oy + 7, 3, 3, 'w'); px(g, ox - 4, oy + 7, 'i'); }
      else { rect(g, ox - 2, oy + 9, 3, 4, 'I'); rect(g, ox - 2, oy + 11, 2, 3, 'w'); }
      if (blink) { rect(g, ox + 3 + lookDx, oy + 6, 2, 1, 'e'); rect(g, ox + 8 + lookDx, oy + 6, 2, 1, 'e'); }
      else if (happy) {
        px(g, ox + 3, oy + 6, 'e'); px(g, ox + 4, oy + 5, 'e'); px(g, ox + 5, oy + 6, 'e');
        px(g, ox + 7, oy + 6, 'e'); px(g, ox + 8, oy + 5, 'e'); px(g, ox + 9, oy + 6, 'e');
      } else if (surprised) {
        rect(g, ox + 3, oy + 5, 2, 3, 'e'); px(g, ox + 3, oy + 5, 'w');
        rect(g, ox + 8, oy + 5, 2, 3, 'e'); px(g, ox + 8, oy + 5, 'w');
      } else { rect(g, ox + 3 + lookDx, oy + 5, 2, 2, 'e'); rect(g, ox + 8 + lookDx, oy + 5, 2, 2, 'e'); }
      px(g, ox + 11, oy + 7, 'e');
      const py = oy + 12;
      if (pawMode === 0) { rect(g, ox + 2, py, 2, 2, 'i'); rect(g, ox + 8, py, 2, 2, 'i'); }
      else if (pawMode === 1) { rect(g, ox + 1, py, 2, 2, 'i'); rect(g, ox + 9, py - 1, 2, 2, 'w'); }
      else if (pawMode === 2) { rect(g, ox + 3, py - 1, 2, 2, 'i'); rect(g, ox + 8, py, 2, 2, 'i'); }
      else if (pawMode === 3) { rect(g, ox + 1, py, 2, 3, 'i'); rect(g, ox + 9, py - 1, 2, 2, 'w'); }
      else { rect(g, ox + 3, py - 1, 2, 2, 'i'); rect(g, ox + 8, py, 2, 3, 'w'); }
      return g;
    };
    const mkWork = (f) => {
      const g = makeGrid();
      const bob = (f === 2 || f === 3 || f === 4 || f === 8 || f === 9) ? 1 : 0;
      const blink = f === 5;
      const earTwitch = f === 3 || f === 9;
      const lookDx = (f >= 6 && f <= 9) ? 1 : (f >= 2 && f <= 4 ? -1 : 0);
      const by = 1 + bob;
      rect(g, 8, by + (earTwitch ? 1 : 0), 2, 3, 'w'); px(g, 9, by + 1 + (earTwitch ? 1 : 0), 'i');
      rect(g, 16, by, 2, 3, 'w'); px(g, 16, by + 1, 'i');
      rect(g, 7, by + 3, 12, 6, 'w');
      rect(g, 8, by + 8, 10, 1, 'I');
      const ty = (f % 4 < 2) ? 10 : 11;
      rect(g, 3, ty + 1, 3, 4, 'I'); rect(g, 2, ty, 3, 3, 'w'); px(g, 2, ty, 'i');
      if (blink) {
        rect(g, 10 + lookDx, by + 6, 2, 1, 'e');
        rect(g, 14 + lookDx, by + 6, 2, 1, 'e');
      } else {
        rect(g, 10 + lookDx, by + 5, 2, 2, 'e'); px(g, 10 + lookDx, by + 6, 'c');
        rect(g, 14 + lookDx, by + 5, 2, 2, 'e'); px(g, 14 + lookDx, by + 6, 'c');
      }
      rect(g, 12, by + 7, 2, 1, 'e');
      drawFrontLaptopBack(g, f, 'i');
      px(g, 7, 10, 'w'); px(g, 8, 10, 'i');
      px(g, 17, 10, 'i'); px(g, 18, 10, 'w');
      return g;
    };
    const mkSleep = (frame) => {
      const g = makeGrid();
      rect(g, 5, 17, 15, 1, 's');
      const br = frame === 1 || frame === 2 ? 0 : 1;
      const by = 10 + br;
      rect(g, 13, by - 2, 2, 3, 'w'); px(g, 14, by - 1, 'i');
      rect(g, 17, by - 2, 2, 3, 'w'); px(g, 17, by - 1, 'i');
      rect(g, 6, by + 1, 13, 5 - br, 'w');
      rect(g, 5, 13, 6, 3, 'I'); rect(g, 6, 14, 4, 2, 'w'); px(g, 5, 13, 'i');
      rect(g, 13, by + 3, 2, 1, 'e'); rect(g, 16, by + 3, 2, 1, 'e'); px(g, 18, by + 4, 'e');
      drawSleepZzz(g, 18, 4, frame);
      return g;
    };
    raw = {
      idle: [mkBase({ tailMode: 0 }), mkBase({ tailMode: 1, earTwitch: true }), mkBase({ tailMode: 1, blink: true }), mkBase({ tailMode: 2, lookDx: 1 }), mkBase({ tailMode: 1, lookDx: 1 }), mkBase({ tailMode: 0 })],
      walk: [mkBase({ pawMode: 1, tailMode: 1 }), mkBase({ dy: -1, pawMode: 0, tailMode: 0 }), mkBase({ pawMode: 2, tailMode: 2 }), mkBase({ dy: -1, pawMode: 0, tailMode: 0 })],
      work: Array.from({ length: 12 }, (_, i) => mkWork(i)),
      sleep: [0, 1, 2, 3].map(mkSleep),
      pet: [mkBase({ dy: 1, crouch: true, tailMode: 0 }), mkBase({ dy: 1, crouch: true, tailMode: 1 }), mkBase({ happy: true, tailMode: 1 }), mkBase({ dy: 1, crouch: true, tailMode: 0 })],
      drag: [mkBase({ dy: -1, surprised: true, pawMode: 3, tailMode: 3, shadow: false }), mkBase({ dy: 0, surprised: true, pawMode: 4, tailMode: 3, shadow: false }), mkBase({ dy: -1, surprised: true, pawMode: 3, tailMode: 3, shadow: false }), mkBase({ dy: 0, surprised: true, pawMode: 4, tailMode: 3, shadow: false })],
      error: [0, 1, 2, 3].map((f) => { const g = mkBase({ dy: f % 2 === 0 ? 0 : -1, surprised: true, tailMode: 1, earTwitch: f % 2 === 1 }); drawErrorBang(g, 21, 0, f); return g; }),
    };
  } else if (key === 'pixel-bot') {
    const mkBase = ({ dy = 0, antCol = 'c', eyeMode = 'normal', lookDx = 0, legMode = 0, booster = 0, crouch = false, shadow = true }) => {
      const g = makeGrid();
      const ox = 7, oy = 2 + dy + (crouch ? 2 : 0);
      if (shadow) rect(g, ox + 1, 17, 10, 1, 's');
      rect(g, ox + 5, oy, 2, 1, antCol); rect(g, ox + 5, oy + 1, 2, 2, 'b');
      rect(g, ox + 1, oy + 3, 10, crouch ? 7 : 8, 'w');
      rect(g, ox + 1, oy + 3, 10, 1, 'd'); rect(g, ox + 1, oy + (crouch ? 9 : 10), 10, 1, 'q');
      rect(g, ox, oy + 5, 1, 3, 'b'); rect(g, ox + 11, oy + 5, 1, 3, 'b');
      rect(g, ox + 2, oy + 4, 8, 5, 'e');
      if (eyeMode === 'blink') {
        rect(g, ox + 3 + lookDx, oy + 6, 2, 1, 'c'); rect(g, ox + 7 + lookDx, oy + 6, 2, 1, 'c');
      } else if (eyeMode === 'happy') {
        px(g, ox + 2, oy + 6, 'P'); px(g, ox + 3, oy + 5, 'P'); px(g, ox + 4, oy + 6, 'P');
        px(g, ox + 7, oy + 6, 'P'); px(g, ox + 8, oy + 5, 'P'); px(g, ox + 9, oy + 6, 'P');
        rect(g, ox + 5, oy + 7, 2, 1, 'c');
      } else if (eyeMode === 'surprised') {
        rect(g, ox + 3, oy + 5, 2, 3, 'c'); px(g, ox + 3, oy + 5, 'w');
        rect(g, ox + 7, oy + 5, 2, 3, 'c'); px(g, ox + 7, oy + 5, 'w');
      } else if (eyeMode === 'error') {
        px(g, ox + 3, oy + 5, 'r'); px(g, ox + 5, oy + 5, 'r'); px(g, ox + 4, oy + 6, 'r'); px(g, ox + 3, oy + 7, 'r'); px(g, ox + 5, oy + 7, 'r');
        px(g, ox + 7, oy + 5, 'r'); px(g, ox + 9, oy + 5, 'r'); px(g, ox + 8, oy + 6, 'r'); px(g, ox + 7, oy + 7, 'r'); px(g, ox + 9, oy + 7, 'r');
      } else {
        rect(g, ox + 3 + lookDx, oy + 6, 2, 2, 'c'); rect(g, ox + 7 + lookDx, oy + 6, 2, 2, 'c');
      }
      const ly = oy + (crouch ? 10 : 11);
      if (legMode === 0) { rect(g, ox + 2, ly, 2, 2, 'q'); rect(g, ox + 8, ly, 2, 2, 'q'); }
      else if (legMode === 1) { rect(g, ox + 1, ly, 2, 2, 'q'); rect(g, ox + 8, ly - 1, 2, 2, 'b'); }
      else if (legMode === 2) { rect(g, ox + 3, ly - 1, 2, 2, 'b'); rect(g, ox + 8, ly, 2, 2, 'q'); }
      else if (legMode === 3) { rect(g, ox + 2, ly, 2, 3, 'b'); rect(g, ox + 8, ly, 2, 2, 'b'); }
      else { rect(g, ox + 2, ly, 2, 2, 'b'); rect(g, ox + 8, ly, 2, 3, 'b'); }
      if (booster > 0) {
        rect(g, ox + 5, ly + 1, 2, 1, booster === 2 ? 'y' : 'c');
        if (booster === 2) px(g, ox + 5 + (dy === 0 ? 0 : 1), ly + 2, 'c');
      }
      return g;
    };
    const mkWork = (f) => {
      const g = makeGrid();
      const bob = (f === 2 || f === 3 || f === 4 || f === 8 || f === 9) ? 1 : 0;
      const blink = f === 5;
      const lookDx = (f >= 6 && f <= 9) ? 1 : (f >= 2 && f <= 4 ? -1 : 0);
      const by = bob;
      const antC = (f % 4 === 0) ? 'v' : (f % 4 === 2 ? 'y' : 'c');
      rect(g, 12, by, 2, 1, antC); rect(g, 12, by + 1, 2, 2, 'b');
      rect(g, 8, by + 3, 10, 7, 'w');
      rect(g, 7, by + 5, 1, 3, 'b'); rect(g, 18, by + 5, 1, 3, 'b');
      rect(g, 9, by + 4, 8, 5, 'e');
      if (blink) {
        rect(g, 10 + lookDx, by + 6, 2, 1, 'c');
        rect(g, 14 + lookDx, by + 6, 2, 1, 'c');
      } else {
        rect(g, 10 + lookDx, by + 5, 2, 2, 'c');
        rect(g, 14 + lookDx, by + 5, 2, 2, 'c');
        if (f === 2 || f === 6 || f === 10) {
          px(g, 10 + lookDx, by + 5, 'w');
          px(g, 14 + lookDx, by + 5, 'w');
        }
      }
      drawFrontLaptopBack(g, f, 'c');
      return g;
    };
    const mkSleep = (frame) => {
      const g = makeGrid();
      rect(g, 7, 17, 12, 1, 's');
      const by = 8;
      rect(g, 12, by - 2, 2, 1, frame % 2 === 0 ? 't' : 'u'); rect(g, 12, by - 1, 2, 1, 'b');
      rect(g, 8, by, 10, 7, 'w'); rect(g, 7, by + 2, 1, 3, 'b'); rect(g, 18, by + 2, 1, 3, 'b');
      rect(g, 8, 15, 10, 1, 'q'); rect(g, 9, 16, 2, 1, 'n'); rect(g, 15, 16, 2, 1, 'n');
      rect(g, 9, by + 1, 8, 5, 'e'); rect(g, 10, by + 3, 2, 1, 't'); rect(g, 14, by + 3, 2, 1, 't');
      drawSleepZzz(g, 18, 3, frame);
      return g;
    };
    raw = {
      idle: [mkBase({ antCol: 'c' }), mkBase({ dy: -1, antCol: 'i', booster: 1 }), mkBase({ antCol: 'c', eyeMode: 'blink' }), mkBase({ dy: -1, antCol: 'v', lookDx: 1, booster: 1 }), mkBase({ antCol: 'c', lookDx: 1 }), mkBase({ antCol: 'i' })],
      walk: [mkBase({ antCol: 'c', legMode: 1, booster: 1 }), mkBase({ dy: -1, antCol: 'v', legMode: 0, booster: 2 }), mkBase({ antCol: 'c', legMode: 2, booster: 1 }), mkBase({ dy: -1, antCol: 'i', legMode: 0, booster: 2 })],
      work: Array.from({ length: 12 }, (_, i) => mkWork(i)),
      sleep: [0, 1, 2, 3].map(mkSleep),
      pet: [mkBase({ crouch: true, antCol: 'P', eyeMode: 'happy' }), mkBase({ crouch: true, antCol: 'y', eyeMode: 'happy' }), mkBase({ dy: -1, antCol: 'P', eyeMode: 'happy', booster: 2 }), mkBase({ crouch: true, antCol: 'P', eyeMode: 'happy' })],
      drag: [mkBase({ dy: -1, antCol: 'y', eyeMode: 'surprised', legMode: 3, booster: 2, shadow: false }), mkBase({ dy: 0, antCol: 'c', eyeMode: 'surprised', legMode: 4, booster: 1, shadow: false }), mkBase({ dy: -1, antCol: 'y', eyeMode: 'surprised', legMode: 3, booster: 2, shadow: false }), mkBase({ dy: 0, antCol: 'c', eyeMode: 'surprised', legMode: 4, booster: 1, shadow: false })],
      error: [0, 1, 2, 3].map((f) => { const g = mkBase({ dy: f % 2 === 0 ? 0 : -1, antCol: f % 2 === 0 ? 'r' : 'y', eyeMode: 'error' }); drawErrorBang(g, 21, 0, f); return g; }),
    };
  } else {
    // Default: pixel-ghost (Белый Призрак)
    const mkBase = ({ dy = 0, wave = 0, blink = false, lookDx = 0, happy = false, surprised = false, squish = false, shadow = true, lean = 0 }) => {
      const g = makeGrid();
      const ox = 6 + lean, oy = 3 + dy;
      if (shadow) rect(g, ox + 2, 17, 10, 1, 's');
      if (squish) {
        rect(g, ox + 2, oy + 2, 10, 1, 'w'); rect(g, ox + 1, oy + 3, 12, 1, 'w');
        rect(g, ox, oy + 4, 14, 6, 'w'); rect(g, ox + 1, oy + 10, 12, 1, 'q');
        px(g, ox + 3, oy + 6, 'e'); px(g, ox + 4, oy + 5, 'e'); px(g, ox + 5, oy + 6, 'e');
        px(g, ox + 8, oy + 6, 'e'); px(g, ox + 9, oy + 5, 'e'); px(g, ox + 10, oy + 6, 'e');
        rect(g, ox + 2, oy + 7, 2, 1, 'P'); rect(g, ox + 10, oy + 7, 2, 1, 'P');
        return g;
      }
      rect(g, ox + 3, oy, 8, 1, 'w'); rect(g, ox + 2, oy + 1, 10, 1, 'w'); rect(g, ox + 1, oy + 2, 12, 7, 'w');
      rect(g, ox + 1, oy + 3, 1, 6, 'd'); rect(g, ox, oy + 4, 1, 3, 'd'); rect(g, ox + 13, oy + 4, 1, 3, 'w');
      const hy = oy + 9;
      if (wave === 0) {
        rect(g, ox + 1, hy, 3, 2, 'q'); rect(g, ox + 5, hy, 4, 2, 'w'); rect(g, ox + 10, hy, 3, 2, 'q');
        px(g, ox + 2, hy + 2, 'q'); px(g, ox + 7, hy + 2, 'w'); px(g, ox + 11, hy + 2, 'q');
      } else if (wave === 1) {
        rect(g, ox + 2, hy, 3, 2, 'q'); rect(g, ox + 6, hy, 4, 2, 'w'); rect(g, ox + 11, hy, 2, 2, 'q');
        px(g, ox + 3, hy + 2, 'q'); px(g, ox + 8, hy + 2, 'w');
      } else if (wave === 2) {
        rect(g, ox + 1, hy, 2, 2, 'q'); rect(g, ox + 4, hy, 4, 2, 'w'); rect(g, ox + 9, hy, 4, 2, 'q');
        px(g, ox + 1, hy + 2, 'q'); px(g, ox + 5, hy + 2, 'w'); px(g, ox + 10, hy + 2, 'q');
      } else {
        rect(g, ox + 2, hy, 10, 2, 'd'); rect(g, ox + 4, hy + 2, 6, 2, 'q'); rect(g, ox + 6, hy + 4, 2, 2, 'q');
      }
      if (blink) { rect(g, ox + 4 + lookDx, oy + 5, 2, 1, 'e'); rect(g, ox + 8 + lookDx, oy + 5, 2, 1, 'e'); }
      else if (happy) {
        px(g, ox + 3, oy + 5, 'e'); px(g, ox + 4, oy + 4, 'e'); px(g, ox + 5, oy + 5, 'e');
        px(g, ox + 8, oy + 5, 'e'); px(g, ox + 9, oy + 4, 'e'); px(g, ox + 10, oy + 5, 'e');
      } else if (surprised) {
        rect(g, ox + 4, oy + 4, 2, 3, 'e'); px(g, ox + 4, oy + 4, 'w');
        rect(g, ox + 8, oy + 4, 2, 3, 'e'); px(g, ox + 8, oy + 4, 'w');
        rect(g, ox + 6, oy + 7, 2, 2, 'e');
      } else { rect(g, ox + 4 + lookDx, oy + 4, 2, 2, 'e'); rect(g, ox + 8 + lookDx, oy + 4, 2, 2, 'e'); }
      px(g, ox + 3, oy + 6, happy ? 'P' : 'p'); px(g, ox + 10, oy + 6, happy ? 'P' : 'p');
      return g;
    };
    const mkWork = (f) => {
      const g = makeGrid();
      const bob = (f === 2 || f === 3 || f === 4 || f === 8 || f === 9) ? 1 : 0;
      const blink = f === 5;
      const lookDx = (f >= 6 && f <= 9) ? 1 : (f >= 2 && f <= 4 ? -1 : 0);
      const by = 2 + bob;
      rect(g, 9, by, 8, 1, 'w'); rect(g, 8, by + 1, 10, 1, 'w');
      rect(g, 7, by + 2, 12, 7, 'w'); rect(g, 7, by + 3, 1, 5, 'd');
      rect(g, 8, by + 7, 10, 1, 'I');
      rect(g, 5, by + 6, 2, 2, 'd'); rect(g, 19, by + 6, 2, 2, 'w');
      if (blink) {
        rect(g, 10 + lookDx, by + 5, 2, 1, 'e');
        rect(g, 14 + lookDx, by + 5, 2, 1, 'e');
      } else {
        rect(g, 10 + lookDx, by + 4, 2, 2, 'e'); px(g, 10 + lookDx, by + 5, 'c');
        rect(g, 14 + lookDx, by + 4, 2, 2, 'e'); px(g, 14 + lookDx, by + 5, 'c');
      }
      px(g, 8, by + 6, 'p'); px(g, 17, by + 6, 'p');
      drawFrontLaptopBack(g, f, 'c');
      return g;
    };
    const mkSleep = (frame) => {
      const g = makeGrid();
      rect(g, 5, 17, 15, 1, 's');
      const puff = frame === 1 || frame === 2 ? 0 : 1;
      const by = 10 + puff;
      rect(g, 8, by, 9, 1, 'w'); rect(g, 6, by + 1, 13, 1, 'w'); rect(g, 5, by + 2, 15, 4 - puff, 'w');
      rect(g, 4, 15, 17, 1, 'd'); rect(g, 6, 16, 13, 1, 'q');
      rect(g, 9, by + 3, 2, 1, 'e'); rect(g, 14, by + 3, 2, 1, 'e'); px(g, 8, by + 4, 'p'); px(g, 16, by + 4, 'p');
      drawSleepZzz(g, 17, 5, frame);
      return g;
    };
    raw = {
      idle: [mkBase({ wave: 0 }), mkBase({ dy: -1, wave: 1 }), mkBase({ wave: 2, blink: true }), mkBase({ dy: -1, wave: 1, lookDx: 1 }), mkBase({ wave: 0, lookDx: 1 }), mkBase({ wave: 2 })],
      walk: [mkBase({ wave: 0, lean: 1 }), mkBase({ dy: -1, wave: 1, lean: 1 }), mkBase({ wave: 2, lean: 1 }), mkBase({ dy: -1, wave: 1, lean: 1 })],
      work: Array.from({ length: 12 }, (_, i) => mkWork(i)),
      sleep: [0, 1, 2, 3].map(mkSleep),
      pet: [mkBase({ dy: 2, squish: true }), mkBase({ dy: 2, squish: true }), mkBase({ dy: -1, wave: 1, happy: true }), mkBase({ dy: 1, squish: true })],
      drag: [mkBase({ dy: -2, wave: 3, surprised: true, shadow: false }), mkBase({ dy: -1, wave: 3, surprised: true, shadow: false, lean: 1 }), mkBase({ dy: -2, wave: 3, surprised: true, shadow: false }), mkBase({ dy: -1, wave: 3, surprised: true, shadow: false, lean: -1 })],
      error: [0, 1, 2, 3].map((f) => { const g = mkBase({ dy: f % 2 === 0 ? 0 : -1, wave: f % 3, surprised: true }); drawErrorBang(g, 21, 0, f); return g; }),
    };
  }

  const compiled = {};
  for (const [st, frames] of Object.entries(raw)) {
    compiled[st] = frames.map(qusaCompilePixelGrid);
  }
  __qusaPetSpriteCache[key] = compiled;
  return compiled;
}

function drawQusaPetFrame(canvas, petId, stateName, frameIdx, flipX) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const sheet = getQusaPetSpriteSheet(petId);
  const frames = sheet[stateName] || sheet.idle;
  if (!frames || !frames.length) return;
  const spans = frames[Math.abs(frameIdx) % frames.length];
  ctx.clearRect(0, 0, QUSA_PET_GRID_W, QUSA_PET_GRID_H);
  ctx.imageSmoothingEnabled = false;
  ctx.save();
  if (flipX) {
    ctx.translate(QUSA_PET_GRID_W, 0);
    ctx.scale(-1, 1);
  }
  for (let i = 0; i < spans.length; i++) {
    const s = spans[i];
    ctx.fillStyle = s[3];
    ctx.fillRect(s[0], s[1], s[2], 1);
  }
  ctx.restore();
}

const QUSA_PET_FRAME_MS = {
  idle: 380,
  walk: 135,
  work: 210,
  sleep: 520,
  pet: 135,
  drag: 120,
  error: 220,
};

const QUSA_PET_STATE = {
  inited: false,
  x: 0,
  y: 0,
  tx: 0,
  ty: 0,
  speed: 58,
  wobblePhase: 0,
  mode: 'idle', // 'idle' | 'walking'
  facingLeft: false,
  baseFacing: 'right',
  waitUntil: 0,
  idleSince: 0,
  isWorking: false,
  hasError: false,
  dragging: false,
  dragMoved: false,
  pettingHold: false,
  pettedUntil: 0,
  dragStartX: 0,
  dragStartY: 0,
  dragOffX: 0,
  dragOffY: 0,
  lastTick: 0,
  lastFrameKey: '',
  rafRunning: false,
  cfgRef: null,
};

function startPetEngine(cfg) {
  QUSA_PET_STATE.cfgRef = cfg;
  if (QUSA_PET_STATE.rafRunning) return;
  QUSA_PET_STATE.rafRunning = true;

  const pickNextTarget = () => {
    const winW = window.innerWidth || 1280;
    const winH = window.innerHeight || 720;
    const minX = 16;
    const maxX = Math.max(120, winW - 92);
    const minY = 42;
    const maxY = Math.max(120, winH - 68);

    const style = Math.random();
    let nx = QUSA_PET_STATE.x;
    let ny = QUSA_PET_STATE.y;
    if (style < 0.36) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 70 + Math.random() * 190;
      nx = QUSA_PET_STATE.x + Math.cos(angle) * dist;
      ny = QUSA_PET_STATE.y + Math.sin(angle) * dist;
    } else if (style < 0.66) {
      const dir = (QUSA_PET_STATE.x > winW * 0.65) ? -1 : ((QUSA_PET_STATE.x < winW * 0.35) ? 1 : (Math.random() < 0.5 ? -1 : 1));
      nx = QUSA_PET_STATE.x + dir * (140 + Math.random() * 340);
      ny = QUSA_PET_STATE.y + (Math.random() - 0.5) * 260;
    } else {
      nx = minX + Math.random() * (maxX - minX);
      ny = minY + Math.random() * (maxY - minY);
    }

    QUSA_PET_STATE.tx = Math.max(minX, Math.min(maxX, nx));
    QUSA_PET_STATE.ty = Math.max(minY, Math.min(maxY, ny));
    QUSA_PET_STATE.speed = 42 + Math.random() * 52;
    QUSA_PET_STATE.wobblePhase = Math.random() * Math.PI * 2;
    QUSA_PET_STATE.mode = 'walking';
    QUSA_PET_STATE.idleSince = 0;
  };

  const step = (now) => {
    const petEl = document.getElementById('qusa-composer-pet');
    if (!petEl) {
      QUSA_PET_STATE.rafRunning = false;
      return;
    }
    const dt = QUSA_PET_STATE.lastTick ? Math.min(0.05, (now - QUSA_PET_STATE.lastTick) / 1000) : 0.016;
    QUSA_PET_STATE.lastTick = now;

    const winW = window.innerWidth || 1280;
    const winH = window.innerHeight || 720;
    const moveEnabled = QUSA_PET_STATE.cfgRef ? QUSA_PET_STATE.cfgRef.petRoam !== false : true;
    const workingNow = Boolean(QUSA_PET_STATE.isWorking);

    if (!QUSA_PET_STATE.dragging) {
      if (workingNow) {
        QUSA_PET_STATE.mode = 'idle';
        QUSA_PET_STATE.facingLeft = false;
        QUSA_PET_STATE.idleSince = 0;
      } else if (QUSA_PET_STATE.hasError) {
        QUSA_PET_STATE.mode = 'idle';
        QUSA_PET_STATE.waitUntil = now + 1200;
        QUSA_PET_STATE.idleSince = 0;
      } else if (now < QUSA_PET_STATE.pettedUntil) {
        QUSA_PET_STATE.mode = 'idle';
        QUSA_PET_STATE.idleSince = 0;
      } else if (!moveEnabled) {
        QUSA_PET_STATE.mode = 'idle';
        if (!QUSA_PET_STATE.idleSince) QUSA_PET_STATE.idleSince = now;
      } else if (QUSA_PET_STATE.mode === 'walking') {
        const dx = QUSA_PET_STATE.tx - QUSA_PET_STATE.x;
        const dy = QUSA_PET_STATE.ty - QUSA_PET_STATE.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 5) {
          QUSA_PET_STATE.x = QUSA_PET_STATE.tx;
          QUSA_PET_STATE.y = QUSA_PET_STATE.ty;
          QUSA_PET_STATE.mode = 'idle';
          QUSA_PET_STATE.idleSince = now;
          // Occasionally take a cozy nap (18s rest -> falls asleep after 8.5s!), otherwise short 2..5s pause
          const napRoll = Math.random() < 0.32;
          QUSA_PET_STATE.waitUntil = now + (napRoll ? (15000 + Math.random() * 8000) : (2200 + Math.random() * 4000));
        } else {
          const stepDist = Math.min(dist, QUSA_PET_STATE.speed * dt);
          const curve = Math.sin(now * 0.004 + QUSA_PET_STATE.wobblePhase) * 8 * dt;
          const ux = dx / dist;
          const uy = dy / dist;
          QUSA_PET_STATE.x += ux * stepDist - uy * curve;
          QUSA_PET_STATE.y += uy * stepDist + ux * curve;
          if (Math.abs(dx) > 2) QUSA_PET_STATE.facingLeft = dx < 0;
        }
      } else {
        if (!QUSA_PET_STATE.idleSince) QUSA_PET_STATE.idleSince = now;
        if (now >= QUSA_PET_STATE.waitUntil) {
          pickNextTarget();
        }
      }
    }

    QUSA_PET_STATE.x = Math.max(4, Math.min(winW - 82, QUSA_PET_STATE.x));
    QUSA_PET_STATE.y = Math.max(32, Math.min(winH - 58, QUSA_PET_STATE.y));

    petEl.style.left = `${Math.round(QUSA_PET_STATE.x)}px`;
    petEl.style.top = `${Math.round(QUSA_PET_STATE.y)}px`;

    // Determine active pixel-art animation state
    let animState = 'idle';
    let cls = 'idle';
    if (QUSA_PET_STATE.dragging && QUSA_PET_STATE.dragMoved) {
      animState = 'drag';
      cls = 'dragging';
    } else if (QUSA_PET_STATE.pettingHold || now < QUSA_PET_STATE.pettedUntil) {
      animState = 'pet';
      cls = 'petted';
    } else if (workingNow) {
      animState = 'work';
      cls = 'working';
    } else if (QUSA_PET_STATE.hasError) {
      animState = 'error';
      cls = 'error';
    } else if (QUSA_PET_STATE.mode === 'walking') {
      animState = 'walk';
      cls = 'walking';
    } else if (QUSA_PET_STATE.idleSince && (now - QUSA_PET_STATE.idleSince) > 8500) {
      animState = 'sleep';
      cls = 'sleeping';
    }

    if (petEl.className !== cls) {
      petEl.className = cls;
    }

    // Never flip asymmetric scenes with laptop / Zzz / error ! text
    const allowFlip = animState === 'walk' || animState === 'idle' || animState === 'drag' || animState === 'pet';
    const flipX = allowFlip && QUSA_PET_STATE.facingLeft;
    const stepMs = QUSA_PET_FRAME_MS[animState] || 300;
    const frameIdx = Math.floor(now / stepMs);
    const petId = petEl.getAttribute('data-pet-id') || 'pixel-ghost';
    const frameKey = `${petId}|${animState}|${frameIdx % 12}|${flipX ? 1 : 0}`;
    if (frameKey !== QUSA_PET_STATE.lastFrameKey) {
      QUSA_PET_STATE.lastFrameKey = frameKey;
      const cvs = petEl.querySelector('canvas.qusa-pet-canvas');
      if (cvs) drawQusaPetFrame(cvs, petId, animState, frameIdx, flipX);
    }

    requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

function updateComposerPetAndSnow(composerCard, cfg, isWorking, hasError) {
  let drift = document.getElementById('qusa-snowdrift');
  const boxRect = composerCard ? composerCard.getBoundingClientRect() : null;
  if (!composerCard || !boxRect || boxRect.width < 120 || boxRect.height < 36) {
    // Login screen or no composer visible -> reset pet working/error state & remove snowdrift/rain cleanly!
    QUSA_PET_STATE.isWorking = false;
    QUSA_PET_STATE.hasError = false;
    if (drift) drift.remove();
    const rg = document.getElementById('qusa-rain-glass');
    if (rg) rg.style.display = 'none';
    return;
  }

  // 1. Snowdrift switching:
  //    - 'google': keep Antigravity 2.38.0's native Google snowdrift visible and hide our #qusa-snowdrift (ZERO overlap!)
  //    - 'classic' / 'custom': hide Google's native composer snowdrift and show ONLY our #qusa-snowdrift!
  const theme = getTheme(cfg);
  const effFx = getEffectiveFxMode(theme, cfg);
  const sStyle = (cfg && cfg.snowdriftStyle) || 'google';
  const useGoogleDrift = sStyle === 'google';

  // Detect & toggle ONLY Google Antigravity's decorative SVG/Canvas snow cap sitting along the top edge of the composer (NEVER touch divs or input editors!)
  const snowScanRoot = composerCard.parentElement || composerCard;
  const nativeSnowNodes = snowScanRoot.querySelectorAll('svg, canvas');
  for (const sn of nativeSnowNodes) {
    if (sn.id === 'qusa-snowdrift' || sn.closest('#qusa-snowdrift, [data-qusa-skip], #qusa-composer-pet, button, [contenteditable="true"], [data-lexical-editor], textarea, input')) continue;
    const sr = sn.getBoundingClientRect();
    const cs = getComputedStyle(sn);
    const wasHidden = sn.getAttribute('data-qusa-native-snow-hidden') === '1';
    const isDecorativeOverlay = cs.pointerEvents === 'none' || cs.position === 'absolute' || (sn.parentElement && getComputedStyle(sn.parentElement).pointerEvents === 'none');
    const isNativeCap = wasHidden || (
      isDecorativeOverlay &&
      sr.width >= boxRect.width * 0.45 &&
      sr.height >= 4 && sr.height <= 46 &&
      Math.abs(sr.top - boxRect.top) <= 36
    );
    if (!isNativeCap) continue;
    if (useGoogleDrift) {
      sn.removeAttribute('data-qusa-native-snow-hidden');
    } else {
      sn.setAttribute('data-qusa-native-snow-hidden', '1');
    }
  }

  const hasCustomDriftImg = sStyle === 'custom' && Boolean(cfg && cfg.snowdriftImgUrl && cfg.snowdriftImgUrl.trim());
  const isSnowActive = !useGoogleDrift && (effFx === 'snow' || hasCustomDriftImg || sStyle === 'custom');
  if (effFx !== 'rain') {
    const rg = document.getElementById('qusa-rain-glass');
    if (rg) rg.style.display = 'none';
  }
  if (isSnowActive) {
    if (!drift) {
      drift = document.createElement('div');
      drift.id = 'qusa-snowdrift';
      drift.setAttribute('data-qusa-skip', '1');
      drift.innerHTML = `<canvas width="600" height="30"></canvas>`;
    }
    if (drift.parentElement !== composerCard) {
      composerCard.appendChild(drift);
    }
    drift.style.display = '';
    drift.style.position = 'absolute';
    drift.style.left = '8px';
    drift.style.right = '8px';
    drift.style.width = 'auto';
    drift.style.top = hasCustomDriftImg ? '-30px' : '-26px';

    const cvs = drift.querySelector('canvas');
    const targetW = Math.max(200, Math.round(boxRect.width - 16));
    if (cvs && Math.abs(cvs.width - targetW) > 12) {
      cvs.width = targetW;
      cvs.height = 30;
    }

    const now = Date.now();
    if (!qusaLastSnowTick) qusaLastSnowTick = now;
    const dtSec = Math.min(5, Math.max(0, (now - qusaLastSnowTick) / 1000));
    qusaLastSnowTick = now;
    qusaSnowLevel = hasCustomDriftImg ? 1 : Math.min(1, qusaSnowLevel + dtSec / 35);
    drift.style.opacity = hasCustomDriftImg ? '0.98' : String(Math.min(0.97, 0.34 + qusaSnowLevel * 0.63));
    drift.style.transform = hasCustomDriftImg ? 'scaleY(1)' : `scaleY(${(0.32 + qusaSnowLevel * 0.68).toFixed(3)})`;
    renderSnowdriftCanvas(cfg);
  } else {
    qusaLastSnowTick = 0;
    qusaSnowLevel = 0;
    QUSA_SNOW_CRATERS.length = 0;
    if (drift) {
      drift.style.display = 'none';
      drift.style.opacity = '0';
    }
  }

  // 2. Interactive draggable & roaming white pixel pet (sits at pixel laptop while working!)
  const pet = getActivePet(cfg);
  let petEl = document.getElementById('qusa-composer-pet');
  if (!pet || pet.id === 'none') {
    if (petEl) petEl.remove();
    return;
  }
  if (!petEl) {
    petEl = document.createElement('div');
    petEl.id = 'qusa-composer-pet';
    petEl.setAttribute('data-qusa-skip', '1');
    petEl.title = `${pet.name} (нажми чтобы погладить · перетащи мышкой · ПКМ — выбор питомца)`;

    const triggerPettingFx = (clickX, clickY) => {
      const pr = petEl.getBoundingClientRect();
      const cx = Number.isFinite(clickX) ? clickX : (pr.left + pr.width / 2);
      const cy = Number.isFinite(clickY) ? clickY : (pr.top + pr.height * 0.45);
      const isClaude = petEl.getAttribute('data-pet-id') === 'pixel-claude';

      // Trigger real pixel crouch + happy ^ ^ eyes frame animation (wakes up if sleeping!)
      const nowPerf = performance.now();
      QUSA_PET_STATE.pettedUntil = nowPerf + 620;
      QUSA_PET_STATE.mode = 'idle';
      QUSA_PET_STATE.idleSince = 0;
      QUSA_PET_STATE.waitUntil = Math.max(QUSA_PET_STATE.waitUntil || 0, nowPerf + 2200);
      QUSA_PET_STATE.lastFrameKey = '';

      // Soft expanding glow ring
      const ring = document.createElement('div');
      ring.className = 'qusa-pet-fx-ring';
      ring.setAttribute('data-qusa-skip', '1');
      ring.style.left = `${Math.round(pr.left + pr.width / 2)}px`;
      ring.style.top = `${Math.round(pr.top + pr.height * 0.55)}px`;
      if (isClaude) {
        ring.style.borderColor = 'rgba(232, 148, 118, 0.88)';
        ring.style.boxShadow = '0 0 14px rgba(217, 119, 87, 0.85)';
      }
      document.body.appendChild(ring);
      setTimeout(() => ring.remove(), 500);

      // Burst of floating hearts, sparkles & pixel stars
      const symbols = isClaude
        ? ['♥', '✦', '✳', '✨', '♥', '★', '✦', '♥', '·']
        : ['♥', '✦', '✨', '♥', '★', '✦', '♥', '✧', '·'];
      const palette = isClaude
        ? ['#ff7eb3', '#f4a261', '#ffd166', '#e89476', '#ffffff', '#ff9ebb']
        : ['#ff7eb3', '#7dd3fc', '#fde047', '#f9a8d4', '#ffffff', '#a78bfa'];

      const count = 9;
      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'qusa-pet-fx-particle';
        p.setAttribute('data-qusa-skip', '1');
        const sym = symbols[i % symbols.length];
        const col = palette[(i + Math.floor(Math.random() * palette.length)) % palette.length];
        const angle = (-Math.PI * 0.92) + (Math.PI * 0.84) * (i / Math.max(1, count - 1)) + (Math.random() - 0.5) * 0.25;
        const dist = 26 + Math.random() * 28;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 10;
        const rot = (Math.random() - 0.5) * 52;
        const sc = 0.85 + Math.random() * 0.55;
        const size = sym === '·' ? 16 : (10 + Math.floor(Math.random() * 5));
        p.textContent = sym;
        p.style.left = `${Math.round(cx + (Math.random() - 0.5) * 12)}px`;
        p.style.top = `${Math.round(cy + (Math.random() - 0.5) * 6)}px`;
        p.style.fontSize = `${size}px`;
        p.style.color = col;
        p.style.textShadow = `0 0 8px ${col}`;
        p.style.setProperty('--fx-dx', `${dx.toFixed(1)}px`);
        p.style.setProperty('--fx-dy', `${dy.toFixed(1)}px`);
        p.style.setProperty('--fx-rot', `${rot.toFixed(1)}deg`);
        p.style.setProperty('--fx-sc', sc.toFixed(2));
        p.style.animationDelay = `${(Math.random() * 0.08).toFixed(3)}s`;
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 900);
      }
    };

    petEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openPetsModal(loadConfig());
    });

    petEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      QUSA_PET_STATE.dragging = true;
      QUSA_PET_STATE.dragMoved = false;
      QUSA_PET_STATE.pettingHold = true;
      QUSA_PET_STATE.idleSince = 0;
      QUSA_PET_STATE.dragStartX = e.clientX;
      QUSA_PET_STATE.dragStartY = e.clientY;
      QUSA_PET_STATE.dragOffX = e.clientX - QUSA_PET_STATE.x;
      QUSA_PET_STATE.dragOffY = e.clientY - QUSA_PET_STATE.y;
      QUSA_PET_STATE.lastFrameKey = '';
      try { petEl.setPointerCapture(e.pointerId); } catch {}
    });
    petEl.addEventListener('pointermove', (e) => {
      if (!QUSA_PET_STATE.dragging) return;
      const dist = Math.hypot(e.clientX - QUSA_PET_STATE.dragStartX, e.clientY - QUSA_PET_STATE.dragStartY);
      if (dist > 5) {
        QUSA_PET_STATE.dragMoved = true;
        QUSA_PET_STATE.pettingHold = false;
      }
      if (!QUSA_PET_STATE.dragMoved) return;
      const nx = e.clientX - QUSA_PET_STATE.dragOffX;
      const ny = e.clientY - QUSA_PET_STATE.dragOffY;
      if (Math.abs(nx - QUSA_PET_STATE.x) > 1) QUSA_PET_STATE.facingLeft = nx < QUSA_PET_STATE.x;
      QUSA_PET_STATE.x = nx;
      QUSA_PET_STATE.y = ny;
    });
    const finishDrag = (e) => {
      if (!QUSA_PET_STATE.dragging) return;
      QUSA_PET_STATE.dragging = false;
      QUSA_PET_STATE.pettingHold = false;
      QUSA_PET_STATE.lastFrameKey = '';
      try { petEl.releasePointerCapture(e.pointerId); } catch {}
      if (!QUSA_PET_STATE.dragMoved) {
        triggerPettingFx(e.clientX, e.clientY);
      } else {
        QUSA_PET_STATE.mode = 'idle';
        QUSA_PET_STATE.idleSince = performance.now();
        QUSA_PET_STATE.waitUntil = performance.now() + 3000;
      }
    };
    petEl.addEventListener('pointerup', finishDrag);
    petEl.addEventListener('pointercancel', finishDrag);
  }

  if (petEl.getAttribute('data-pet-id') !== pet.id || !petEl.querySelector('canvas.qusa-pet-canvas')) {
    petEl.setAttribute('data-pet-id', pet.id);
    petEl.title = `${pet.name} (нажми чтобы погладить · перетащи мышкой · ПКМ — выбор питомца)`;
    petEl.innerHTML = `<canvas class="qusa-pet-canvas" width="${QUSA_PET_GRID_W}" height="${QUSA_PET_GRID_H}"></canvas>`;
    QUSA_PET_STATE.lastFrameKey = '';
    const cvs = petEl.querySelector('canvas.qusa-pet-canvas');
    if (cvs) drawQusaPetFrame(cvs, pet.id, 'idle', 0, false);
  }
  QUSA_PET_STATE.baseFacing = 'right';
  if (petEl.parentElement !== document.body) {
    document.body.appendChild(petEl);
  }

  const petScale = Math.max(0.6, Math.min(2.2, Number(cfg.petScale) || 1.0));
  petEl.style.setProperty('--qusa-pet-scale', String(petScale));

  if (!QUSA_PET_STATE.inited) {
    QUSA_PET_STATE.inited = true;
    QUSA_PET_STATE.x = Math.round(boxRect.right - 96);
    QUSA_PET_STATE.y = Math.round(boxRect.top - 50);
    QUSA_PET_STATE.waitUntil = performance.now() + 2600;
  }
  QUSA_PET_STATE.isWorking = Boolean(isWorking);
  QUSA_PET_STATE.hasError = Boolean(hasError);
  startPetEngine(cfg);
}

// --- Custom User Fonts ("Свой +") inside Settings -> Appearance -> Font picker ---
function applyCustomFont(cfg) {
  let st = document.getElementById('qusa-custom-font-style');
  const fonts = Array.isArray(cfg.customFonts) ? cfg.customFonts : [];
  const active = fonts.find((f) => f && f.id === cfg.activeCustomFontId);
  if (!active || !active.url) {
    if (st) st.remove();
    return;
  }
  if (!st) {
    st = document.createElement('style');
    st.id = 'qusa-custom-font-style';
    document.head.appendChild(st);
  }
  const safeUrl = String(active.url).replace(/'/g, "\\'");
  st.textContent = `
    @font-face {
      font-family: 'QusaCustomFont';
      src: url('${safeUrl}');
      font-display: swap;
    }
    html, body, body *:not(code):not(pre):not(pre *):not([class*="mono"]):not([class*="Mono"]) {
      font-family: 'QusaCustomFont', 'Google Sans', 'Roboto', system-ui, -apple-system, sans-serif !important;
    }
  `;
}

function triggerAddCustomFont(cfg) {
  if (!window.qusaBridge || typeof window.qusaBridge.pickFont !== 'function') return;
  window.qusaBridge.pickFont().then((res) => {
    if (!res || !res.ok || !res.url) return;
    if (!Array.isArray(cfg.customFonts)) cfg.customFonts = [];
    const entry = {
      id: 'cf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: res.name || 'Свой шрифт',
      url: res.url,
    };
    cfg.customFonts.push(entry);
    cfg.activeCustomFontId = entry.id;
    saveConfig(cfg);
    applyCustomFont(cfg);
    syncSettingsFontPicker(cfg);
  }).catch(() => {});
}

function syncSettingsFontPicker(cfg) {
  const fonts = Array.isArray(cfg.customFonts) ? cfg.customFonts : [];
  const activeFont = fonts.find((f) => f && f.id === cfg.activeCustomFontId) || null;

  // 1. In Settings -> Appearance, find the "Шрифт" / "Font" row and show active custom font + "Свой +" button + Style warning banner
  const settingsDialog = document.querySelector('[role="dialog"], [data-qusa-settings-frame="1"]');
  if (settingsDialog) {
    const rows = settingsDialog.querySelectorAll('div');
    for (const row of rows) {
      if (row.children.length < 2 || row.children.length > 4) continue;
      const firstTxt = (row.firstElementChild && row.firstElementChild.textContent || '').trim();
      if (!/^(Шрифт|Font)$/i.test(firstTxt)) continue;
      const triggerBtn = row.querySelector('button, [role="combobox"], select');
      if (!triggerBtn) continue;

      if (row.parentElement && !settingsDialog.querySelector('#qusa-appearance-style-warn')) {
        const warn = document.createElement('div');
        warn.id = 'qusa-appearance-style-warn';
        warn.setAttribute('data-qusa-skip', '1');
        warn.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;margin:0 0 12px;border-radius:12px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.42);color:#fef3c7;font-size:12.5px;font-weight:600;backdrop-filter:blur(12px);';
        warn.innerHTML = '<span>⚠️ Менять цвет шрифта в кнопке «Стиль»</span><button type="button" style="height:26px;padding:0 10px;border-radius:8px;border:1px solid rgba(245,158,11,0.5);background:rgba(245,158,11,0.22);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;flex-shrink:0;">Открыть Стиль</button>';
        warn.querySelector('button')?.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          document.getElementById('qusa-sidebar-style-btn')?.click();
        });
        row.parentElement.insertBefore(warn, row.parentElement.firstChild);
      }

      if (activeFont) {
        const sp = triggerBtn.querySelector('span') || triggerBtn;
        if (!triggerBtn.getAttribute('data-qusa-orig-font-lbl')) {
          triggerBtn.setAttribute('data-qusa-orig-font-lbl', (sp.textContent || '').trim());
        }
        if ((sp.textContent || '').trim() !== activeFont.name) {
          sp.textContent = activeFont.name;
        }
      } else if (triggerBtn.getAttribute('data-qusa-orig-font-lbl')) {
        const sp = triggerBtn.querySelector('span') || triggerBtn;
        sp.textContent = triggerBtn.getAttribute('data-qusa-orig-font-lbl');
        triggerBtn.removeAttribute('data-qusa-orig-font-lbl');
      }

      // Also mount a clean inline "Свой +" button right next to the Font select for 1-click access
      if (!row.querySelector('.qusa-font-inline-btn')) {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'qusa-font-inline-btn';
        addBtn.setAttribute('data-qusa-skip', '1');
        addBtn.textContent = 'Свой +';
        addBtn.title = 'Открыть папку и добавить свой файл шрифта (.ttf, .otf, .woff, .woff2)';
        addBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          triggerAddCustomFont(cfg);
        });
        if (triggerBtn.parentElement) {
          triggerBtn.parentElement.style.display = 'inline-flex';
          triggerBtn.parentElement.style.alignItems = 'center';
          triggerBtn.parentElement.appendChild(addBtn);
        }
      }
      break;
    }

    // 1b. Lock native "Цвет текста" / "Text color" row inside Settings -> Appearance -> Dark Theme so text colors are changed via "Стиль"
    for (const row of settingsDialog.querySelectorAll('div')) {
      if (row.children.length < 2 || row.children.length > 4) continue;
      const firstTxt = (row.firstElementChild && row.firstElementChild.textContent || '').trim();
      if (!/^(Цвет текста|Text color|Foreground)$/i.test(firstTxt)) continue;
      if (row.getAttribute('data-qusa-locked-textcol') === '1') continue;
      row.setAttribute('data-qusa-locked-textcol', '1');
      const rightCtrl = row.lastElementChild;
      if (rightCtrl && rightCtrl !== row.firstElementChild) {
        rightCtrl.style.opacity = '0.32';
        rightCtrl.style.pointerEvents = 'none';
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.setAttribute('data-qusa-skip', '1');
        pill.textContent = 'Менять в «Стиль»';
        pill.style.cssText = 'margin-left:8px;height:28px;padding:0 10px;border-radius:8px;border:1px solid rgba(245,158,11,0.48);background:rgba(245,158,11,0.18);color:#fef3c7;font-size:11.5px;font-weight:700;cursor:pointer;flex-shrink:0;';
        pill.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          document.getElementById('qusa-sidebar-style-btn')?.click();
        });
        row.appendChild(pill);
      }
    }
  }

  // 2. When the Font dropdown menu is open, inject saved custom fonts + "Свой +" option inside the dropdown itself!
  const menus = document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper] > div');
  for (const menu of menus) {
    if (menu.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal')) continue;
    const txt = (menu.textContent || '').trim();
    // Never inject font options into @-mention popovers, slash-command menus, or model pickers!
    const isMentionOrCommandMenu = /(Обзор|Правила|Плагины|Google Drive|Canva|Chrome DevTools|Context Monitor|Mentions|Browse|Plugins|Rules|Conversations|Чаты)/i.test(txt);
    const allOpts = menu.querySelectorAll('[role="option"], [role="menuitem"]');
    const hasExactFontItem = Array.from(allOpts).some((o) =>
      /^(Google Sans|Inter|Roboto|SF Pro|Segoe UI|Geist|JetBrains Mono|Fira Code|Default|По умолчанию)$/i.test((o.textContent || '').trim())
    );
    if (isMentionOrCommandMenu || !hasExactFontItem || allOpts.length > 18 || txt.length > 320 || MODEL_NAME_RE.test(txt)) {
      menu.querySelectorAll('.qusa-font-saved-opt, .qusa-font-add-opt').forEach((x) => x.remove());
      continue;
    }

    // Bind native font options to clear activeCustomFontId when clicked
    menu.querySelectorAll('[role="option"], [role="menuitem"], button, div').forEach((opt) => {
      if (opt.classList.contains('qusa-font-add-opt') || opt.classList.contains('qusa-font-saved-opt')) return;
      if (opt.getAttribute('data-qusa-font-native-bound') === '1') return;
      const ot = (opt.textContent || '').trim();
      if (ot.length > 0 && ot.length < 36 && /^(Google Sans|Inter|Roboto|System|SF Pro|Segoe UI|Geist|Default|По умолчанию|Sans|Serif|Mono)/i.test(ot)) {
        opt.setAttribute('data-qusa-font-native-bound', '1');
        opt.addEventListener('click', () => {
          if (cfg.activeCustomFontId) {
            cfg.activeCustomFontId = null;
            saveConfig(cfg);
            applyCustomFont(cfg);
          }
        });
      }
    });

    // Render saved custom fonts + "Свой +" button inside the font dropdown
    menu.querySelectorAll('.qusa-font-saved-opt, .qusa-font-add-opt').forEach((x) => x.remove());
    const host = menu.querySelector('[role="group"]') || menu;

    for (const cf of fonts) {
      const item = document.createElement('div');
      item.className = 'qusa-font-saved-opt';
      item.setAttribute('data-qusa-skip', '1');
      const isAct = cfg.activeCustomFontId === cf.id;
      item.innerHTML = `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${isAct ? '✓ ' : ''}${cf.name}</span><button type="button" class="qusa-font-del" title="Удалить шрифт">×</button>`;
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        cfg.activeCustomFontId = cf.id;
        saveConfig(cfg);
        applyCustomFont(cfg);
        syncSettingsFontPicker(cfg);
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      });
      item.querySelector('.qusa-font-del')?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        cfg.customFonts = cfg.customFonts.filter((x) => x.id !== cf.id);
        if (cfg.activeCustomFontId === cf.id) cfg.activeCustomFontId = null;
        saveConfig(cfg);
        applyCustomFont(cfg);
        syncSettingsFontPicker(cfg);
      });
      host.appendChild(item);
    }

    const addOpt = document.createElement('div');
    addOpt.className = 'qusa-font-add-opt';
    addOpt.setAttribute('data-qusa-skip', '1');
    addOpt.innerHTML = `<span>Свой +</span><span style="font-size:11px;opacity:0.75;">.ttf / .otf</span>`;
    addOpt.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      triggerAddCustomFont(cfg);
    });
    host.appendChild(addOpt);
  }
}

// --- Real Server Quota Delta Tracker (Variant A: intercepts real fetch quota responses, zero fake 0.2% estimates) ---
const QUSA_QUOTA_STATE = {
  // Latest real remaining % from Antigravity server, keyed by group ('gemini', 'claude', 'argon')
  current: { gemini: { h5: null, week: null }, claude: { h5: null, week: null }, argon: { h5: null, week: null } },
  beforeTurn: null,
  wasWorking: false,
  lastFinishedAt: 0,
  // Recorded real deltas keyed by turnKey (persisted in localStorage so they survive rerenders)
  records: {},
};
const QUSA_QUOTA_RECORDS_KEY = 'qusa_real_quota_deltas_v1';
try {
  const savedRecs = window.localStorage.getItem(QUSA_QUOTA_RECORDS_KEY);
  if (savedRecs) QUSA_QUOTA_STATE.records = JSON.parse(savedRecs) || {};
} catch {}

function saveQuotaRecords() {
  try {
    const keys = Object.keys(QUSA_QUOTA_STATE.records);
    if (keys.length > 200) {
      for (const k of keys.slice(0, keys.length - 150)) delete QUSA_QUOTA_STATE.records[k];
    }
    window.localStorage.setItem(QUSA_QUOTA_RECORDS_KEY, JSON.stringify(QUSA_QUOTA_STATE.records));
  } catch {}
}

function classifyQuotaGroup(label) {
  const s = String(label || '').toLowerCase();
  if (/argon|epsteinium/.test(s)) return 'argon';
  if (/claude|opus|sonnet|gpt|oss/.test(s)) return 'claude';
  if (/gemini|neon|hydrogen|flash|carbon|orchestrator/.test(s)) return 'gemini';
  return 'gemini';
}

function ingestQuotaJsonPayload(obj) {
  if (!obj || typeof obj !== 'object') return;
  const visited = new Set();
  const walk = (node, contextLabel) => {
    if (!node || typeof node !== 'object' || visited.has(node)) return;
    visited.add(node);
    if (Array.isArray(node)) {
      for (const item of node) walk(item, contextLabel);
      return;
    }
    const label = node.label || node.displayName || node.name || node.model || node.modelId || node.groupName || contextLabel || '';
    const frac = (typeof node.remainingFraction === 'number') ? node.remainingFraction
      : (typeof node.remaining_fraction === 'number') ? node.remaining_fraction
      : (typeof node.remainingPercentage === 'number') ? (node.remainingPercentage / 100)
      : (typeof node.remainingPercent === 'number') ? (node.remainingPercent / 100)
      : null;

    if (frac !== null && frac >= 0 && frac <= 1.0001) {
      const pct = Math.max(0, Math.min(100, frac * 100));
      const grp = classifyQuotaGroup(label);
      const resetStr = String(node.resetTime || node.reset_time || node.window || node.period || node.type || JSON.stringify(node).slice(0, 120)).toLowerCase();
      let isWeekly = /week|7d|168h/.test(resetStr);
      if (!isWeekly && node.resetTime) {
        const dtMs = Date.parse(node.resetTime) - Date.now();
        if (dtMs > 12 * 3600 * 1000) isWeekly = true;
      }
      if (grp === 'argon') {
        QUSA_QUOTA_STATE.current.argon.week = pct;
      } else if (isWeekly) {
        QUSA_QUOTA_STATE.current[grp].week = pct;
      } else {
        QUSA_QUOTA_STATE.current[grp].h5 = pct;
      }
    }

    for (const [k, v] of Object.entries(node)) {
      if (v && typeof v === 'object') {
        const nextLbl = /quota|limit|model|config|usage|cascade/i.test(k) ? label : (label || k);
        walk(v, nextLbl);
      }
    }
  };
  try { walk(obj, ''); } catch {}
}

function scrapeVisibleUsageMenuQuota() {
  // Also harvest real percentages whenever the user opens the Usage / Использование submenu
  const popovers = document.querySelectorAll('[data-qusa-popover-glass="1"], [role="menu"], [data-radix-popper-content-wrapper]');
  for (const pop of popovers) {
    const txt = pop.innerText || '';
    if (!/(Недельный лимит|Weekly limit|Лимит за 5ч|5h limit)/i.test(txt)) continue;
    let curGroup = 'gemini';
    const lines = txt.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (/Gemini Models|Модели Gemini/i.test(l)) { curGroup = 'gemini'; continue; }
      if (/Claude and GPT|Модели Claude/i.test(l)) { curGroup = 'claude'; continue; }
      if (/Gemini 4 Argon|Epsteinium/i.test(l)) { curGroup = 'argon'; }
      const pm = l.match(/(\d+(?:\.\d+)?)%\s*(?:left|remaining|осталось)|Осталось\s*(\d+(?:\.\d+)?)%/i);
      if (pm) {
        const val = parseFloat(pm[1] || pm[2]);
        const prev = (lines[i - 1] || '') + ' ' + l;
        if (curGroup === 'argon') {
          QUSA_QUOTA_STATE.current.argon.week = val;
        } else if (/5h|5ч/i.test(prev)) {
          QUSA_QUOTA_STATE.current[curGroup].h5 = val;
        } else if (/Weekly|Недельный/i.test(prev)) {
          QUSA_QUOTA_STATE.current[curGroup].week = val;
        }
      }
    }
  }
}

function markActiveGroupExhaustedIfRateLimited(cfg) {
  try {
    const composer = findComposerCard();
    const activeOrig = getActiveModelNameForLimits(composer, cfg);
    if (!activeOrig) return;
    const grp = classifyQuotaGroup(activeOrig);
    if (grp === 'argon') {
      QUSA_QUOTA_STATE.current.argon.week = 0;
    } else if (QUSA_QUOTA_STATE.current[grp]) {
      QUSA_QUOTA_STATE.current[grp].h5 = 0;
    }
  } catch {}
}

function scanErrorBannersForQuotaExhaustion(cfg) {
  try {
    const banners = document.querySelectorAll('[data-qusa-error-banner="1"], [role="alert"]');
    for (const b of banners) {
      const txt = (b.textContent || '');
      if (/(quota|rate\s*limit|limit\s*reached|429|RESOURCE_EXHAUSTED|лимит\s*исчерпан|достигнут\s*лимит|превышен\s*лимит)/i.test(txt)) {
        if (!b.getAttribute('data-qusa-quota-marked')) {
          b.setAttribute('data-qusa-quota-marked', '1');
          markActiveGroupExhaustedIfRateLimited(cfg);
        }
      }
    }
  } catch {}
}

function installQuotaFetchInterceptor(cfg) {
  if (window.__qusaQuotaFetchInstalled || typeof window.fetch !== 'function') return;
  window.__qusaQuotaFetchInstalled = true;
  const origFetch = window.fetch;
  window.fetch = function (...args) {
    const p = origFetch.apply(this, args);
    try {
      const url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
      if (!url || /127\.0\.0\.1|localhost|GetUserStatus|Quota|Usage|ModelConfig|UserStatus|Cascade/i.test(url)) {
        p.then((res) => {
          try {
            if (res && res.status === 429) {
              markActiveGroupExhaustedIfRateLimited(cfg);
              return;
            }
            const ct = res && res.headers && res.headers.get('content-type') || '';
            if (res && ct.includes('json')) {
              res.clone().json().then((data) => {
                if (res.ok) {
                  ingestQuotaJsonPayload(data);
                } else {
                  const s = JSON.stringify(data || '');
                  if (/RESOURCE_EXHAUSTED|quota|rate.?limit|429/i.test(s)) {
                    markActiveGroupExhaustedIfRateLimited(cfg);
                  }
                }
              }).catch(() => {});
            }
          } catch {}
        }).catch(() => {});
      }
    } catch {}
    return p;
  };
}

function getActiveModelNameForLimits(composerCard, cfg) {
  const activeCm = getActiveCustomModel(cfg);
  if (activeCm && activeCm.baseModel) return activeCm.baseModel;
  const trigger = findModelTriggerButton(composerCard);
  if (trigger) {
    return (trigger.getAttribute('data-qusa-trigger-orig') || trigger.textContent || '').trim();
  }
  return '';
}

function getTurnTimestampNodes() {
  const timeRe = /^(\d+\s*(?:с|м|ч|д|нед|сек\.?|мин\.?|ч\.?|дн\.?)\s+назад|Только что|\d+[smhdw]\s+ago|Just now)$/i;
  const out = [];
  const candidates = document.querySelectorAll('span, div, time');
  for (const el of candidates) {
    if (el.children.length > 0) continue;
    if (el.closest('aside, nav, header, form, [data-qusa-composer-box="1"], #qusa-theme-modal, #qusa-pets-modal, [role="menu"], [role="listbox"], .qusa-limit-spent')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.left < 180 || rect.top < 60 || rect.width === 0 || rect.height === 0) continue;
    const txt = (el.textContent || '').trim();
    if (!txt || txt.length > 26 || !timeRe.test(txt)) continue;
    out.push(el);
  }
  return out;
}

function getTurnStableKey(tsEl, idx) {
  const chatId = (window.location.pathname + window.location.search + window.location.hash).slice(0, 80);
  let snippet = '';
  let cur = tsEl.parentElement;
  for (let d = 0; d < 6 && cur; d++) {
    const p = cur.querySelector('.prose');
    if (p && p.textContent) {
      snippet = p.textContent.trim().slice(0, 48);
      break;
    }
    cur = cur.parentElement;
  }
  return `${chatId}::${idx}::${snippet}`;
}

function formatRealQuotaText(rec) {
  if (!rec) return { text: '', isError: false };
  const fmt = (v) => (v < 1 ? v.toFixed(1) : v.toFixed(1).replace(/\.0$/, ''));
  if (rec.isArgon) {
    if (rec.dWeek !== null && rec.dWeek >= 0.05) {
      return { text: `потратил ${fmt(rec.dWeek)}% недельных лимитов`, isError: false };
    }
    return { text: 'не удалось узнать сколько потратилось лимитов', isError: true };
  }
  const hasH5 = rec.dH5 !== null && rec.dH5 >= 0.05;
  const hasWeek = rec.dWeek !== null && rec.dWeek >= 0.05;
  if (hasH5 && hasWeek) {
    return { text: `потратил ${fmt(rec.dH5)}% 5-часовых и ${fmt(rec.dWeek)}% недельных лимитов`, isError: false };
  }
  if (hasH5) {
    return { text: `потратил ${fmt(rec.dH5)}% 5-часовых лимитов`, isError: false };
  }
  if (hasWeek) {
    return { text: `потратил ${fmt(rec.dWeek)}% недельных лимитов`, isError: false };
  }
  return { text: 'не удалось узнать сколько потратилось лимитов', isError: true };
}

function injectMessageLimitUsage() {
  // Temporarily hidden per user request; remove any existing quota-spent badges cleanly
  document.querySelectorAll('.qusa-limit-spent').forEach((el) => el.remove());
}

// --- Thought Translation Button ("Перевести") next to "Думал ..." ---
const QUSA_THOUGHT_TR_CACHE = new Map(); // blockKey -> { map: Map<orig, translated>, showing: boolean }
const QUSA_TR_GLOBE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;
const QUSA_TR_CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
const QUSA_TR_CROSS_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;

const QUSA_TOOL_STEP_RE = /^(Edited|Editing|Read|Reading|Wrote|Writing|Created|Creating|Deleted|Deleting|Ran|Running|Searched|Searching|Viewed|Viewing|Analyzed|Analyzing|Listed|Listing|Checked|Checking|Изменено|Правка|Прочитано|Чтение|Записано|Запись|Создано|Удалено|Выполнено|Выполняется|Поиск|Просмотрено|Проанализировано|Проверено|Думал|Thought\s+for|Работал|Worked\s+for)\b/i;

function isToolStepElement(el) {
  if (!el) return true;
  if (el.classList && el.classList.contains('qusa-think-tr-btn')) return true;
  if (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') return true;
  const txt = (el.textContent || '').trim();
  if (!txt) return true;
  // Compact single-line tool steps like "Edited qusaCustomUI_new.js" are NOT thought text
  if (QUSA_TOOL_STEP_RE.test(txt) && txt.length < 180) return true;
  // Only reject if it contains multiple actual tool-step trigger buttons (NEVER reject big thoughts just for having Copy/file-link buttons!)
  const innerBtns = el.querySelectorAll ? el.querySelectorAll('button, [role="button"]') : [];
  let toolStepBtnCount = 0;
  for (const b of innerBtns) {
    if (b.closest && b.closest('pre, code')) continue;
    const bt = (b.textContent || '').trim();
    if (bt && QUSA_TOOL_STEP_RE.test(bt)) {
      toolStepBtnCount++;
      if (toolStepBtnCount >= 2) return true;
    }
  }
  return false;
}

function getChevronExpandedHint(trigger) {
  if (!trigger) return null;
  if (trigger.getAttribute('aria-expanded') === 'true') return true;
  if (trigger.getAttribute('aria-expanded') === 'false') return false;
  if (trigger.getAttribute('data-state') === 'open') return true;
  if (trigger.getAttribute('data-state') === 'closed') return false;
  const pState = trigger.parentElement && trigger.parentElement.getAttribute('data-state');
  if (pState === 'open') return true;
  if (pState === 'closed') return false;
  return null;
}

function findThoughtContentContainer(trigger) {
  if (!trigger) return null;
  const ctrlId = trigger.getAttribute('aria-controls');
  if (ctrlId) {
    const byId = document.getElementById(ctrlId);
    if (byId && !isToolStepElement(byId)) return byId;
  }
  // Strict search ONLY inside trigger's direct accordion container (never jump into sibling tool steps like "Edited ...")
  const scanSiblings = (anchor) => {
    let sib = anchor ? anchor.nextElementSibling : null;
    while (sib) {
      if (sib.classList && sib.classList.contains('qusa-think-tr-btn')) {
        sib = sib.nextElementSibling;
        continue;
      }
      if (sib.tagName === 'SCRIPT' || sib.tagName === 'STYLE') {
        sib = sib.nextElementSibling;
        continue;
      }
      if (isToolStepElement(sib)) {
        // Reached the next tool step -> stop immediately!
        return null;
      }
      const r = sib.getBoundingClientRect();
      const txt = (sib.textContent || '').trim();
      if (r.height > 12 && txt.length > 0 && !sib.querySelector('[data-qusa-composer-box="1"]')) {
        return sib;
      }
      sib = sib.nextElementSibling;
    }
    return null;
  };

  const direct = scanSiblings(trigger);
  if (direct) return direct;

  // Only inspect parent's next sibling if parent is a dedicated header wrapper containing ONLY this trigger (+ our btn)
  const parent = trigger.parentElement;
  if (parent) {
    const nonQusaChildren = [...parent.children].filter((c) => !c.classList.contains('qusa-think-tr-btn'));
    if (nonQusaChildren.length === 1 && nonQusaChildren[0] === trigger) {
      const viaParent = scanSiblings(parent);
      if (viaParent) return viaParent;
    }
  }
  return null;
}

function isThoughtExpanded(trigger) {
  if (!trigger) return false;
  const hint = getChevronExpandedHint(trigger);
  const content = findThoughtContentContainer(trigger);
  if (content) {
    const r = content.getBoundingClientRect();
    const cs = getComputedStyle(content);
    const vis = r.height > 12 && cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05;
    if (vis) return true;
  }
  return hint === true;
}

function collectThoughtTextNodes(container) {
  if (!container) return [];
  const out = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const p = node.parentElement;
    if (p && !p.closest('code, pre, svg, style, script, button, .qusa-think-tr-btn')) {
      const val = node.nodeValue || '';
      if (val.trim().length > 0 && /[A-Za-zА-Яа-яЁё]/.test(val)) {
        out.push(node);
      }
    }
    node = walker.nextNode();
  }
  return out;
}

function applyThoughtTranslationMap(container, map, showTranslated) {
  const nodes = collectThoughtTextNodes(container);
  for (const tn of nodes) {
    const cur = tn.nodeValue || '';
    if (showTranslated) {
      if (map.has(cur)) {
        tn.nodeValue = map.get(cur);
      } else {
        const trimmed = cur.trim();
        if (map.has(trimmed)) {
          tn.nodeValue = cur.replace(trimmed, map.get(trimmed));
        }
      }
    } else {
      for (const [orig, tr] of map.entries()) {
        if (cur === tr) {
          tn.nodeValue = orig;
          break;
        }
        if (cur.trim() === tr.trim() && tr.trim().length > 0) {
          tn.nodeValue = cur.replace(cur.trim(), orig.trim());
          break;
        }
      }
    }
  }
}

function measureTriggerContentBox(trigger) {
  const trRect = trigger.getBoundingClientRect();
  let maxRight = trRect.left;
  let minTop = trRect.bottom;
  let maxBottom = trRect.top;
  let found = false;

  const walker = document.createTreeWalker(trigger, NodeFilter.SHOW_TEXT);
  let tn = walker.nextNode();
  while (tn) {
    if ((tn.nodeValue || '').trim().length > 0) {
      try {
        const range = document.createRange();
        range.selectNodeContents(tn);
        const r = range.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          if (r.right > maxRight) maxRight = r.right;
          if (r.top < minTop) minTop = r.top;
          if (r.bottom > maxBottom) maxBottom = r.bottom;
          found = true;
        }
      } catch {}
    }
    tn = walker.nextNode();
  }
  trigger.querySelectorAll('svg').forEach((svg) => {
    const r = svg.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.right <= trRect.left + 260) {
      if (r.right > maxRight) maxRight = r.right;
      if (r.top < minTop) minTop = r.top;
      if (r.bottom > maxBottom) maxBottom = r.bottom;
      found = true;
    }
  });

  if (!found) {
    return { right: trRect.left + Math.min(trRect.width, 140), top: trRect.top, height: trRect.height };
  }
  return { right: maxRight, top: minTop, height: Math.max(16, maxBottom - minTop) };
}

function positionThoughtBtn(trigger, btn) {
  const parent = trigger.parentElement;
  if (!parent || !btn) return;
  const pCs = getComputedStyle(parent);
  if (pCs.position === 'static') {
    parent.style.position = 'relative';
  }
  const pRect = parent.getBoundingClientRect();
  const box = measureTriggerContentBox(trigger);
  btn.classList.add('inline-abs');
  const rawLeft = Math.round(box.right - pRect.left + 8);
  const maxSafeLeft = Math.max(44, Math.round(pRect.width - 108));
  const left = Math.min(maxSafeLeft, Math.max(44, rawLeft));
  const top = Math.round(box.top - pRect.top + (box.height - 22) / 2);
  btn.style.left = `${left}px`;
  btn.style.top = `${Math.max(-2, top)}px`;
}

function containsOtherThoughtTriggers(el, selfTrigger) {
  const thinkRe = /^(Думал|Thought\s+for|Thinking|Размышлял|Размышления|Thoughts)(\s|$|\.|…)/i;
  const btns = el.querySelectorAll ? el.querySelectorAll('button, [role="button"]') : [];
  for (const b of btns) {
    if (b === selfTrigger || b.classList.contains('qusa-think-tr-btn')) continue;
    const t = (b.textContent || '').trim();
    if (thinkRe.test(t)) return true;
  }
  return false;
}

function findNewlyAppearedThoughtContainer(trigger, snap) {
  const direct = findThoughtContentContainer(trigger);
  if (direct && !containsOtherThoughtTriggers(direct, trigger) && (direct.textContent || '').length < 150000) {
    return direct;
  }
  const beforeSet = snap && snap.nodes ? snap.nodes : new Set();
  const beforeHeights = snap && snap.heights ? snap.heights : new Map();
  const scopes = [trigger.parentElement, trigger.parentElement?.parentElement].filter(Boolean);

  // Pass 1: Look strictly for NEWLY MOUNTED DOM elements that did not exist before trigger.click()
  const newCandidates = [];
  for (const scope of scopes) {
    for (const el of scope.querySelectorAll('div, section, article, p')) {
      if (beforeSet.has(el)) continue;
      if (el === trigger || el.contains(trigger) || el.closest('.qusa-think-tr-btn')) continue;
      if (isToolStepElement(el) || containsOtherThoughtTriggers(el, trigger)) continue;
      const r = el.getBoundingClientRect();
      const txtLen = (el.textContent || '').trim().length;
      if (r.height > 14 && txtLen > 10 && txtLen < 150000) {
        newCandidates.push(el);
      }
    }
  }
  // Pick the outermost among NEWLY MOUNTED nodes (so we capture all paragraphs of this thought, never ancestors from beforeSet!)
  for (const cand of newCandidates) {
    if (!newCandidates.some((other) => other !== cand && other.contains(cand))) {
      return cand;
    }
  }

  // Pass 2: Fallback for CSS-collapsed containers that existed with height <= 6px and expanded to > 18px
  const expandedCandidates = [];
  for (const scope of scopes) {
    for (const el of scope.querySelectorAll('div, section, article')) {
      if (el === trigger || el.contains(trigger) || el.closest('.qusa-think-tr-btn')) continue;
      if (isToolStepElement(el) || containsOtherThoughtTriggers(el, trigger)) continue;
      const prevH = beforeHeights.get(el);
      if (prevH === undefined || prevH > 6) continue;
      const r = el.getBoundingClientRect();
      const txtLen = (el.textContent || '').trim().length;
      if (r.height > 18 && txtLen > 10 && txtLen < 150000) {
        expandedCandidates.push(el);
      }
    }
  }
  if (expandedCandidates.length > 0) {
    // Pick the deepest (most specific) expanded container
    expandedCandidates.sort((a, b) => (a.textContent || '').length - (b.textContent || '').length);
    return expandedCandidates[expandedCandidates.length - 1];
  }
  return null;
}

function syncThoughtTranslateButtons(cfg) {
  if (cfg && cfg.thoughtTranslateEnabled === false) {
    document.querySelectorAll('.qusa-think-tr-btn').forEach((b) => b.remove());
    return;
  }

  const thinkRe = /^(Думал|Thought\s+for|Thinking|Размышлял|Размышления|Thoughts)(\s|$|\.|…)/i;
  const candidates = document.querySelectorAll('button, [role="button"]');
  let idx = 0;

  for (const trigger of candidates) {
    if (trigger.id && trigger.id.startsWith('qusa-')) continue;
    if (trigger.classList.contains('qusa-think-tr-btn')) continue;
    if (trigger.closest('[data-qusa-sidebar="1"], header, nav, form, [data-qusa-composer-box="1"], #qusa-theme-modal, #qusa-pets-modal, #qusa-custom-model-modal, #qusa-music-island, #qusa-music-popover, [role="menu"], [role="listbox"], [role="dialog"]')) continue;
    const rect = trigger.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0 || rect.left < 160 || rect.height > 48) continue;
    const txt = (trigger.textContent || '').trim();
    if (!txt || txt.length > 64 || !thinkRe.test(txt)) continue;

    idx++;
    let blockKey = trigger.getAttribute('data-qusa-think-key');
    if (!blockKey) {
      blockKey = `think_${idx}_${txt.slice(0, 24)}_${Math.round(rect.top)}`;
      trigger.setAttribute('data-qusa-think-key', blockKey);
    }

    // Re-apply cached translation if user reopened an already-translated thought block
    const cached = QUSA_THOUGHT_TR_CACHE.get(blockKey);
    if (cached && cached.showing && isThoughtExpanded(trigger)) {
      const cont = findThoughtContentContainer(trigger);
      if (cont) applyThoughtTranslationMap(cont, cached.map, true);
    }

    const parent = trigger.parentElement;
    if (!parent) continue;

    let existingBtn = parent.querySelector(`.qusa-think-tr-btn[data-for-key="${CSS.escape(blockKey)}"]`);
    if (existingBtn) {
      positionThoughtBtn(trigger, existingBtn);
      continue;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qusa-think-tr-btn inline-abs' + (cached && cached.showing ? ' done' : '');
    btn.setAttribute('data-qusa-skip', '1');
    btn.setAttribute('data-for-key', blockKey);
    btn.title = 'Перевести размышления';
    btn.innerHTML = `<span class="qusa-tr-ico">${cached && cached.showing ? QUSA_TR_CHECK_SVG : QUSA_TR_GLOBE_SVG}</span><span class="qusa-tr-lbl">${cached && cached.showing ? 'Переведено' : 'Перевести'}</span>`;

    const setBtnState = (state, label, tooltip) => {
      btn.classList.remove('loading', 'done', 'error');
      const ico = btn.querySelector('.qusa-tr-ico');
      const lbl = btn.querySelector('.qusa-tr-lbl');
      if (state === 'loading') {
        btn.classList.add('loading');
        if (ico) ico.innerHTML = '<span class="qusa-tr-spin"></span>';
        if (lbl) lbl.textContent = label || 'Перевожу…';
      } else if (state === 'done') {
        btn.classList.add('done');
        if (ico) ico.innerHTML = QUSA_TR_CHECK_SVG;
        if (lbl) lbl.textContent = label || 'Переведено';
      } else if (state === 'error') {
        btn.classList.add('error');
        if (ico) ico.innerHTML = QUSA_TR_CROSS_SVG;
        if (lbl) lbl.textContent = '';
      } else {
        if (ico) ico.innerHTML = QUSA_TR_GLOBE_SVG;
        if (lbl) lbl.textContent = label || 'Перевести';
      }
      if (tooltip) btn.title = tooltip;
    };

    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (btn.classList.contains('loading')) return;

      const waitFrame = (ms = 75) => new Promise((r) => setTimeout(r, ms));
      const takeSnapshot = () => {
        const nodes = new Set();
        const heights = new Map();
        const scopes = [trigger.parentElement, trigger.parentElement?.parentElement].filter(Boolean);
        for (const sc of scopes) {
          for (const el of sc.querySelectorAll('div, section, article, p')) {
            nodes.add(el);
            heights.set(el, el.getBoundingClientRect().height);
          }
        }
        return { nodes, heights };
      };

      // Instant toggle if already cached
      const existingCache = QUSA_THOUGHT_TR_CACHE.get(blockKey);
      if (existingCache) {
        existingCache.showing = !existingCache.showing;
        let cont = findThoughtContentContainer(trigger);
        if (existingCache.showing && !isThoughtExpanded(trigger)) {
          const snap = takeSnapshot();
          trigger.click();
          await waitFrame(120);
          cont = findNewlyAppearedThoughtContainer(trigger, snap);
        }
        if (cont) applyThoughtTranslationMap(cont, existingCache.map, existingCache.showing);
        setBtnState(
          existingCache.showing ? 'done' : 'idle',
          existingCache.showing ? 'Переведено' : 'Перевести',
          existingCache.showing ? 'Нажми, чтобы вернуть оригинал' : 'Показать перевод'
        );
        return;
      }

      if (!window.qusaBridge || typeof window.qusaBridge.translateText !== 'function') {
        setBtnState('error', '', 'Мост перевода недоступен');
        setTimeout(() => setBtnState('idle', 'Перевести', 'Перевести размышления'), 3200);
        return;
      }

      // 1. Capture ONLY real thought text nodes (poll up to 700ms so large Markdown thoughts finish rendering!)
      const wasOpen = isThoughtExpanded(trigger);
      let rawTexts = [];

      if (wasOpen) {
        const cont = findThoughtContentContainer(trigger);
        if (cont && !containsOtherThoughtTriggers(cont, trigger)) {
          rawTexts = collectThoughtTextNodes(cont).map((n) => n.nodeValue || '');
        }
        trigger.click();
        await waitFrame(70);
      } else {
        const snap = takeSnapshot();
        trigger.click();
        let cont = null;
        for (let tries = 0; tries < 10; tries++) {
          await waitFrame(70);
          cont = findNewlyAppearedThoughtContainer(trigger, snap);
          if (cont && collectThoughtTextNodes(cont).length > 0) break;
        }
        if (cont) {
          rawTexts = collectThoughtTextNodes(cont).map((n) => n.nodeValue || '');
        }
        trigger.click();
        await waitFrame(70);
      }

      const uniqueList = [];
      const seen = new Set();
      let totalChars = 0;
      for (const t of rawTexts) {
        if (!t || !t.trim() || seen.has(t)) continue;
        seen.add(t);
        uniqueList.push(t);
        totalChars += t.length;
        if (totalChars > 120000) break;
      }

      if (uniqueList.length === 0) {
        setBtnState('error', '', 'Не удалось прочитать текст размышлений');
        setTimeout(() => setBtnState('idle', 'Перевести', 'Перевести размышления'), 3200);
        return;
      }

      // 2. Transform button smoothly into loading pill and translate in reliable POST chunks (with retry!)
      const batches = [];
      let curBatch = [];
      let curChars = 0;
      const BATCH_LIMIT = (cfg.translatorProvider === 'mymemory') ? 380 : ((cfg.translatorProvider === 'lingva') ? 1400 : 3200);
      const MAX_ITEMS = (cfg.translatorProvider === 'mymemory') ? 8 : 42;
      for (const s of uniqueList) {
        if (curBatch.length > 0 && (curChars + s.length > BATCH_LIMIT || curBatch.length >= MAX_ITEMS)) {
          batches.push(curBatch);
          curBatch = [];
          curChars = 0;
        }
        curBatch.push(s);
        curChars += s.length;
      }
      if (curBatch.length > 0) batches.push(curBatch);

      setBtnState('loading', batches.length > 1 ? `Перевожу 1/${batches.length}` : 'Перевожу…', 'Идёт перевод размышлений…');

      const translateWithTimeout = (payload, ms = 15000) => Promise.race([
        window.qusaBridge.translateText(payload),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Таймаут перевода (15с)')), ms)),
      ]);

      const map = new Map();
      let failedErr = '';
      let consecutiveFails = 0;
      let failedBatches = 0;
      try {
        for (let b = 0; b < batches.length; b++) {
          if (batches.length > 1) {
            setBtnState('loading', `Перевожу ${b + 1}/${batches.length}`, 'Идёт перевод размышлений…');
          }
          let batchOk = false;
          let lastBatchErr = '';
          try {
            const res = await translateWithTimeout({
              provider: cfg.translatorProvider || 'google',
              apiKey: cfg.deeplApiKey || '',
              targetLang: 'ru',
              chunks: batches[b],
            }, 15000);
            if (res && res.ok && Array.isArray(res.chunks) && res.chunks.length === batches[b].length) {
              for (let j = 0; j < batches[b].length; j++) {
                const orig = batches[b][j];
                const tr = String(res.chunks[j] ?? orig);
                map.set(orig, tr);
                if (orig.trim() && tr.trim()) map.set(orig.trim(), tr.trim());
              }
              batchOk = true;
            } else {
              lastBatchErr = (res && res.error) ? res.error : 'Ошибка переводчика';
            }
          } catch (err) {
            lastBatchErr = String(err && err.message ? err.message : err);
          }
          if (batchOk) {
            consecutiveFails = 0;
          } else {
            failedErr = lastBatchErr;
            failedBatches++;
            consecutiveFails++;
            if (map.size === 0 || consecutiveFails >= 2) break;
          }
        }

        if (map.size === 0) {
          setBtnState('error', '', `Не удалось перевести: ${failedErr || 'неизвестная ошибка'}`);
          setTimeout(() => {
            if (btn.classList.contains('error')) {
              setBtnState('idle', 'Перевести', 'Попробовать перевести снова');
            }
          }, 3600);
          return;
        }

        // 3. Cache & open thoughts with translated text (retry across animation frames so React/CSS transitions finish)
        QUSA_THOUGHT_TR_CACHE.set(blockKey, { map, showing: true });
        const snapOpen = takeSnapshot();
        if (!isThoughtExpanded(trigger)) {
          trigger.click();
        }
        const applyNow = () => {
          const c = findNewlyAppearedThoughtContainer(trigger, snapOpen) || findThoughtContentContainer(trigger);
          if (c) applyThoughtTranslationMap(c, map, true);
        };
        await waitFrame(110);
        applyNow();
        setTimeout(applyNow, 220);
        setTimeout(applyNow, 450);
        setTimeout(applyNow, 800);

        if (failedBatches > 0) {
          setBtnState('done', 'Часть переведена', `Часть фрагментов не перевелась (${failedErr || 'лимит'}); нажми для оригинала`);
        } else {
          setBtnState('done', 'Переведено', 'Нажми, чтобы вернуть оригинал');
        }
      } catch (outerErr) {
        setBtnState('error', '', `Ошибка перевода: ${String(outerErr && outerErr.message ? outerErr.message : outerErr)}`);
        setTimeout(() => {
          if (btn.classList.contains('error') || btn.classList.contains('loading')) {
            setBtnState('idle', 'Перевести', 'Попробовать перевести снова');
          }
        }, 3600);
      } finally {
        if (btn.classList.contains('loading')) {
          setBtnState('idle', 'Перевести', 'Перевести размышления');
        }
      }
    });

    parent.insertBefore(btn, trigger.nextSibling);
    positionThoughtBtn(trigger, btn);
  }
}

// --- Animated Typing & Deletion Overlay (works with Lexical preventDefault(), contenteditable & textarea!) ---
function installAnimatedTyping(cfg) {
  if (window.__qusaAnimTypingInstalled) return;
  window.__qusaAnimTypingInstalled = true;
  window.__qusaBootedAt = Date.now();

  const isValidRect = (r) => r && Number.isFinite(r.left) && Number.isFinite(r.top) && (r.left > 2 || r.top > 2);

  // Single ultra-fast GPU 2D canvas renderer + CSS Custom Highlight API (hides the real letter in Lexical until the animated glyph lands!)
  let cvs = null;
  let ctx = null;
  let rafId = 0;
  let canvasW = 0;
  let canvasH = 0;
  let cachedAccent = '#38bdf8';
  let cachedAccentAt = 0;
  const glyphs = []; // { kind: 'ins'|'del', text, x, y, w, h, font, color, accent, range, bornAt, dur }
  const sparks = []; // { kind: 'ring'|'dust', x, y, vx, vy, r, color, bornAt, dur }

  // Zero-DOM-mutation CSS Highlight set to hide each freshly typed character until its animation finishes landing
  let animHighlight = null;
  const hasHighlightApi = typeof Highlight === 'function' && typeof CSS !== 'undefined' && CSS.highlights;
  if (hasHighlightApi) {
    try {
      animHighlight = CSS.highlights.get('qusa-anim-hide') || new Highlight();
      CSS.highlights.set('qusa-anim-hide', animHighlight);
    } catch {
      animHighlight = null;
    }
  }
  const releaseRange = (range) => {
    if (animHighlight && range) {
      try { animHighlight.delete(range); } catch {}
    }
  };
  const clearAllHiddenRanges = () => {
    if (animHighlight) {
      try { animHighlight.clear(); } catch {}
    }
  };

  // Cached font + text color per editor so we NEVER spam getComputedStyle on every keystroke
  const styleCache = new WeakMap();
  const getCachedEditorStyle = (el) => {
    const now = performance.now();
    if (el) {
      const hit = styleCache.get(el);
      if (hit && now - hit.ts < 1500) return hit;
      try {
        const cs = getComputedStyle(el);
        const info = {
          font: `${cs.fontWeight || '400'} ${cs.fontSize || '14px'} ${cs.fontFamily || 'system-ui, sans-serif'}`,
          color: cs.color || '#f8fafc',
          ts: now,
        };
        styleCache.set(el, info);
        return info;
      } catch {}
    }
    return { font: '400 14px system-ui, sans-serif', color: '#f8fafc', ts: now };
  };

  const getAccent = () => {
    const now = performance.now();
    if (now - cachedAccentAt > 1200) {
      cachedAccentAt = now;
      try {
        const v = getComputedStyle(document.documentElement).getPropertyValue('--qusa-accent').trim();
        if (v) cachedAccent = v;
      } catch {}
    }
    return cachedAccent;
  };

  const ensureCanvas = () => {
    if (!cvs || !cvs.isConnected) {
      cvs = document.getElementById('qusa-typing-canvas');
      if (!cvs) {
        cvs = document.createElement('canvas');
        cvs.id = 'qusa-typing-canvas';
        cvs.setAttribute('data-qusa-skip', '1');
        document.body.appendChild(cvs);
      }
      ctx = cvs.getContext('2d');
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvasW !== w || canvasH !== h) {
      canvasW = w;
      canvasH = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.round(w * dpr);
      cvs.height = Math.round(h * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (cvs.style.display !== 'block') cvs.style.display = 'block';
    return ctx;
  };

  const renderFrame = (now) => {
    rafId = 0;
    if (!ctx || (glyphs.length === 0 && sparks.length === 0)) {
      if (ctx) ctx.clearRect(0, 0, canvasW, canvasH);
      if (cvs && cvs.style.display !== 'none') cvs.style.display = 'none';
      clearAllHiddenRanges();
      return;
    }

    ctx.clearRect(0, 0, canvasW, canvasH);

    // 1. Draw sparks (ring pulse on insert + tiny rose dust on delete)
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      const t = (now - s.bornAt) / s.dur;
      if (t >= 1) {
        sparks.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 3);
      if (s.kind === 'ring') {
        const rad = 2.5 + ease * 13;
        ctx.globalAlpha = (1 - t) * 0.36;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, rad, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const px = s.x + s.vx * ease;
        const py = s.y + s.vy * ease + 5 * t * t;
        const rad = Math.max(0.6, s.r * (1 - t * 0.85));
        ctx.globalAlpha = (1 - t) * 0.9;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Draw floating typed / deleted glyphs (pure canvas transform + opacity, ZERO blur!)
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    for (let i = glyphs.length - 1; i >= 0; i--) {
      const g = glyphs[i];
      const t = (now - g.bornAt) / g.dur;
      if (t >= 1) {
        // Release hidden real character in the exact frame the animated glyph lands at scale=1, dy=0!
        releaseRange(g.range);
        glyphs.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 3);
      ctx.save();
      ctx.font = g.font;
      if (g.kind === 'ins') {
        // If real character is hidden via CSS.highlights, fly smoothly IN and LAND at full opacity=1, scale=1, dy=0!
        const hasMask = Boolean(g.range && animHighlight);
        const dy = -8.5 * (1 - ease);
        const sc = 1.36 - 0.36 * ease;
        const alpha = hasMask
          ? Math.min(1, 0.25 + ease * 0.75)
          : (t < 0.45 ? (1 - t * 0.25) : Math.max(0, (1 - t) / 0.55 * 0.88));
        ctx.translate(g.x + g.w * 0.5, g.y + g.h * 0.52 + dy);
        ctx.scale(sc, sc);
        // Subtle fading accent glow as the letter lands
        if (t < 0.78) {
          ctx.globalAlpha = (1 - t / 0.78) * 0.38;
          ctx.fillStyle = g.accent;
          ctx.fillText(g.text, 0, 1);
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = hasMask ? g.color : '#ffffff';
        ctx.fillText(g.text, 0, 0);
      } else {
        const dx = -8 * ease;
        const dy = -4 * Math.sin(t * Math.PI) + 13 * t * t;
        const sc = 1.08 - 0.72 * ease;
        const rot = -0.38 * ease;
        ctx.translate(g.x + g.w * 0.5 + dx, g.y + g.h * 0.52 + dy);
        ctx.rotate(rot);
        ctx.scale(sc, sc);
        ctx.globalAlpha = Math.max(0, 1 - t);
        ctx.fillStyle = '#ffe4e6';
        ctx.fillText(g.text, 0, 0);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    if (glyphs.length > 0 || sparks.length > 0) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      if (cvs && cvs.style.display !== 'none') cvs.style.display = 'none';
      clearAllHiddenRanges();
    }
  };

  const kickLoop = () => {
    ensureCanvas();
    if (!rafId) rafId = requestAnimationFrame(renderFrame);
  };

  const spawnSpark = (x, y) => {
    if (!Number.isFinite(x) || !Number.isFinite(y) || (x <= 2 && y <= 2)) return;
    if (sparks.length >= 36) sparks.shift();
    sparks.push({ kind: 'ring', x, y, vx: 0, vy: 0, r: 3.5, color: getAccent(), bornAt: performance.now(), dur: 240 });
    kickLoop();
  };

  const spawnGlyph = (ch, rect, sourceEl, charRange) => {
    if (!ch || !isValidRect(rect)) return;
    if (glyphs.length >= 20) {
      const dropped = glyphs.shift();
      if (dropped) releaseRange(dropped.range);
    }
    let maskRange = null;
    if (animHighlight && charRange) {
      try {
        animHighlight.add(charRange);
        maskRange = charRange;
        // Guaranteed safety cleanup so no character can EVER stay hidden if a frame is skipped
        setTimeout(() => releaseRange(maskRange), 280);
      } catch {
        maskRange = null;
      }
    }
    const now = performance.now();
    const st = getCachedEditorStyle(sourceEl);
    glyphs.push({
      kind: 'ins',
      text: ch,
      x: rect.left,
      y: rect.top,
      w: Math.max(7, rect.width || 8),
      h: Math.max(14, rect.height || 18),
      font: st.font,
      color: st.color,
      accent: getAccent(),
      range: maskRange,
      bornAt: now,
      dur: 210,
    });
    spawnSpark(rect.left + Math.max(4, rect.width * 0.5), rect.top + Math.max(8, rect.height * 0.52));
  };

  const spawnDeleteBurst = (text, rect, sourceEl) => {
    if (!isValidRect(rect)) return;
    const now = performance.now();
    const clean = String(text || '').slice(0, 18);
    if (clean.trim()) {
      if (glyphs.length >= 20) {
        const dropped = glyphs.shift();
        if (dropped) releaseRange(dropped.range);
      }
      const st = getCachedEditorStyle(sourceEl);
      glyphs.push({
        kind: 'del',
        text: clean,
        x: rect.left,
        y: rect.top,
        w: Math.max(8, Math.min(rect.width || 10, 80)),
        h: Math.max(14, rect.height || 18),
        font: st.font,
        color: '#ffe4e6',
        accent: '#f43f5e',
        range: null,
        bornAt: now,
        dur: 260,
      });
    }
    const cx = rect.left + Math.max(4, Math.min(rect.width * 0.5, 18));
    const cy = rect.top + Math.max(8, rect.height * 0.5);
    const offsets = [[-11, -7], [-6, 12], [9, 9], [10, -5]];
    for (const [dx, dy] of offsets) {
      if (sparks.length >= 36) sparks.shift();
      sparks.push({
        kind: 'dust',
        x: cx,
        y: cy,
        vx: dx + (Math.random() - 0.5) * 5,
        vy: dy + (Math.random() - 0.5) * 5,
        r: 2.2,
        color: '#fda4af',
        bornAt: now,
        dur: 300,
      });
    }
    kickLoop();
  };

  // Single persistent hidden mirror for native <textarea> / <input> (NEVER creates/destroys DOM nodes per keystroke!)
  let taMirror = null;
  let taMarker = null;
  const getTextareaCaretRect = (ta, posOverride) => {
    try {
      if (!taMirror || !taMirror.isConnected) {
        taMirror = document.createElement('div');
        taMirror.setAttribute('data-qusa-skip', '1');
        taMirror.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;white-space:pre-wrap;word-wrap:break-word;overflow:hidden;top:-9999px;left:-9999px;';
        taMarker = document.createElement('span');
        taMarker.textContent = '\u200b';
        document.body.appendChild(taMirror);
      }
      const pos = typeof posOverride === 'number' ? Math.max(0, posOverride) : (ta.selectionStart || 0);
      const cs = getComputedStyle(ta);
      const taRect = ta.getBoundingClientRect();
      taMirror.style.boxSizing = cs.boxSizing;
      taMirror.style.width = `${taRect.width}px`;
      taMirror.style.font = cs.font;
      taMirror.style.letterSpacing = cs.letterSpacing;
      taMirror.style.padding = cs.padding;
      taMirror.style.border = cs.border;
      taMirror.style.lineHeight = cs.lineHeight;
      taMirror.style.left = `${taRect.left}px`;
      taMirror.style.top = `${taRect.top}px`;
      taMirror.textContent = (ta.value || '').slice(0, pos);
      taMirror.appendChild(taMarker);
      const mr = taMarker.getBoundingClientRect();
      return {
        left: mr.left - (ta.scrollLeft || 0),
        top: mr.top - (ta.scrollTop || 0),
        width: Math.max(8, parseFloat(cs.fontSize) * 0.55 || 8),
        height: Math.max(16, mr.height || parseFloat(cs.lineHeight) || 18),
      };
    } catch {
      return null;
    }
  };

  // Resolve nearest real TEXT_NODE even when Lexical places selection on an Element node (<p>/<span>)
  const findDeepTextNode = (node, fromEnd) => {
    if (!node) return null;
    if (node.nodeType === Node.TEXT_NODE && (node.nodeValue || '').length > 0) return node;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let last = null;
    let cur = walker.nextNode();
    while (cur) {
      if ((cur.nodeValue || '').length > 0) {
        if (!fromEnd) return cur;
        last = cur;
      }
      cur = walker.nextNode();
    }
    return last;
  };

  const getEditorFallbackRect = (editor) => {
    const r = editor.getBoundingClientRect();
    return { left: r.left + 12, top: r.top + 10, width: 9, height: 18 };
  };

  const getCaretAndCharInfo = (editor, lookBefore) => {
    if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
      const start = editor.selectionStart || 0;
      const end = editor.selectionEnd || 0;
      if (end > start) {
        return { text: (editor.value || '').slice(start, end), rect: getTextareaCaretRect(editor, start) };
      }
      if (lookBefore && start > 0) {
        return { text: (editor.value || '').slice(start - 1, start), rect: getTextareaCaretRect(editor, start - 1) };
      }
      if (!lookBefore && start < (editor.value || '').length) {
        return { text: (editor.value || '').slice(start, start + 1), rect: getTextareaCaretRect(editor, start) };
      }
      return { text: '', rect: getTextareaCaretRect(editor, start) };
    }

    const sel = window.getSelection && window.getSelection();
    if (!sel || sel.rangeCount === 0) return { text: '', rect: getEditorFallbackRect(editor) };
    const range = sel.getRangeAt(0);
    if (!editor.contains(range.startContainer)) return { text: '', rect: getEditorFallbackRect(editor) };

    try {
      if (!range.collapsed) {
        const txt = range.toString();
        const r = range.getBoundingClientRect();
        if (isValidRect(r)) return { text: txt, rect: r };
      }

      let tNode = range.startContainer;
      let tOff = range.startOffset;

      if (tNode.nodeType === Node.ELEMENT_NODE) {
        const ch = tNode.childNodes;
        if (lookBefore) {
          for (let i = Math.min(tOff - 1, ch.length - 1); i >= 0; i--) {
            const found = findDeepTextNode(ch[i], true);
            if (found) { tNode = found; tOff = found.nodeValue.length; break; }
          }
        } else {
          for (let i = tOff; i < ch.length; i++) {
            const found = findDeepTextNode(ch[i], false);
            if (found) { tNode = found; tOff = 0; break; }
          }
        }
      }

      if (tNode && tNode.nodeType === Node.TEXT_NODE) {
        const val = tNode.nodeValue || '';
        const cr = document.createRange();
        if (lookBefore && tOff > 0) {
          cr.setStart(tNode, tOff - 1);
          cr.setEnd(tNode, tOff);
          const rect = cr.getBoundingClientRect();
          // Use immutable StaticRange so typing spaces/more letters in the same text node NEVER expands the transparent highlight!
          const sr = typeof StaticRange === 'function'
            ? new StaticRange({ startContainer: tNode, startOffset: tOff - 1, endContainer: tNode, endOffset: tOff })
            : cr;
          if (isValidRect(rect)) return { text: val.slice(tOff - 1, tOff), rect, range: sr };
        } else if (!lookBefore && tOff < val.length) {
          cr.setStart(tNode, tOff);
          cr.setEnd(tNode, tOff + 1);
          const rect = cr.getBoundingClientRect();
          const sr = typeof StaticRange === 'function'
            ? new StaticRange({ startContainer: tNode, startOffset: tOff, endContainer: tNode, endOffset: tOff + 1 })
            : cr;
          if (isValidRect(rect)) return { text: val.slice(tOff, tOff + 1), rect, range: sr };
        }
      }

      const rects = range.getClientRects();
      if (rects && rects.length > 0 && isValidRect(rects[rects.length - 1])) {
        return { text: '', rect: rects[rects.length - 1] };
      }
      const br = range.getBoundingClientRect();
      if (isValidRect(br)) return { text: '', rect: br };
    } catch {}
    return { text: '', rect: getEditorFallbackRect(editor) };
  };

  let lastInsertAnimAt = 0;
  let lastDeleteAnimAt = 0;

  const findTargetEditor = (target) => {
    if (!target || !target.closest) return null;
    if (target.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal')) return null;
    return target.closest('[data-lexical-editor="true"], [contenteditable="true"], textarea');
  };

  const triggerInsertAnim = (editor, ch, isPostCommit) => {
    // Space / whitespace must NEVER lift the previous letter or mask any character!
    if (typeof ch === 'string' && ch.length > 0 && ch.trim() === '') {
      clearAllHiddenRanges();
      return;
    }
    const now = performance.now();
    if (now - lastInsertAnimAt < 26) return;
    lastInsertAnimAt = now;

    const commitAnim = (allowRafFallback) => {
      const postInfo = getCaretAndCharInfo(editor, true);
      if (postInfo && isValidRect(postInfo.rect)) {
        const expected = (ch && ch.trim()) ? ch.trim() : '';
        const found = (postInfo.text && postInfo.text.trim()) ? postInfo.text.trim() : '';
        // If Lexical hasn't flushed DOM text yet in microtask, retry once in rAF
        if (allowRafFallback && expected && found !== expected) {
          requestAnimationFrame(() => commitAnim(false));
          return;
        }
        // Only mask the character if DOM actually matches the newly typed character (prevents masking/re-lifting a neighbor!)
        const glyph = expected || found;
        const safeRange = (expected && found === expected) ? (postInfo.range || null) : null;
        if (glyph) spawnGlyph(glyph, postInfo.rect, editor, safeRange);
        else spawnSpark(postInfo.rect.left + 4, postInfo.rect.top + Math.max(8, postInfo.rect.height * 0.52));
      } else if (allowRafFallback) {
        requestAnimationFrame(() => commitAnim(false));
      }
    };

    // Mask BEFORE first browser paint so the static letter NEVER flashes before the animation!
    if (isPostCommit) {
      commitAnim(true);
    } else if (typeof queueMicrotask === 'function') {
      queueMicrotask(() => commitAnim(true));
    } else {
      Promise.resolve().then(() => commitAnim(true));
    }
  };

  window.addEventListener('blur', clearAllHiddenRanges);

  const triggerDeleteAnim = (editor, isForward) => {
    const now = performance.now();
    if (now - lastDeleteAnimAt < 38) return;
    lastDeleteAnimAt = now;
    const info = getCaretAndCharInfo(editor, !isForward);
    if (info && isValidRect(info.rect)) {
      spawnDeleteBurst(info.text, info.rect, editor);
    }
  };

  // Primary hook: input fires synchronously AFTER Lexical commits DOM text and BEFORE first paint (zero 1-frame flash!)
  document.addEventListener('input', (e) => {
    window.__qusaLastKeystrokeAt = Date.now();
    if (cfg && cfg.animatedTypingEnabled === false) return;
    const editor = findTargetEditor(e.target);
    if (!editor) return;
    const inputType = e.inputType || '';
    const data = typeof e.data === 'string' ? e.data : '';
    if ((inputType === 'insertText' || inputType === 'insertCompositionText') && data.length > 0 && data.length <= 3) {
      triggerInsertAnim(editor, data, true);
    }
  }, true);

  // Hook 2: beforeinput (handles Backspace/Delete BEFORE char is removed + catches Lexical insertText if input is suppressed)
  document.addEventListener('beforeinput', (e) => {
    if (cfg && cfg.animatedTypingEnabled === false) return;
    const editor = findTargetEditor(e.target);
    if (!editor) return;
    const inputType = e.inputType || '';
    if (inputType.startsWith('delete')) {
      triggerDeleteAnim(editor, inputType.includes('Forward'));
    } else if ((inputType === 'insertText' || inputType === 'insertCompositionText') && typeof e.data === 'string' && e.data.length > 0 && e.data.length <= 3) {
      triggerInsertAnim(editor, e.data, false);
    }
  }, true);

  // Fallback hook 3: keydown (guaranteed fallback when beforeinput/input are synthetic or skipped)
  document.addEventListener('keydown', (e) => {
    if (!e.ctrlKey && !e.metaKey && !e.altKey) window.__qusaLastKeystrokeAt = Date.now();
    if (cfg && cfg.animatedTypingEnabled === false) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const editor = findTargetEditor(e.target);
    if (!editor) return;
    if (e.key === 'Backspace') {
      triggerDeleteAnim(editor, false);
    } else if (e.key === 'Delete') {
      triggerDeleteAnim(editor, true);
    } else if (e.key && e.key.length === 1) {
      triggerInsertAnim(editor, e.key, false);
    }
  }, true);
}

// --- Lightbox Screenshot Detector + Morphing Vector Pencil Drawing Editor ---
const QUSA_IE_STATE = {
  open: false,
  expanded: false,
  tool: 'pen', // 'pen' | 'eraser'
  color: '#ef4444',
  size: 4,
  drawing: false,
  imgEl: null,
  lastX: 0,
  lastY: 0,
  history: [],
};

const QUSA_IE_ICONS = {
  pencil: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
  eraser: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>',
  undo: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
  clear: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
};

function findActiveLightboxImage() {
  const winW = window.innerWidth || 1280;
  const winH = window.innerHeight || 720;

  // 1. Detect the native lightbox zoom bar ("- 100% +") OR full-viewport backdrop overlay!
  let hasZoomPill = false;
  for (const el of document.querySelectorAll('div, span')) {
    if (el.children.length > 5) continue;
    const t = (el.textContent || '').trim();
    if (/^\d{2,3}%$/.test(t)) {
      const r = el.getBoundingClientRect();
      if (r.top > winH * 0.72 && r.left > winW * 0.3 && r.right < winW * 0.7 && r.width > 16 && r.width < 120) {
        hasZoomPill = true;
        break;
      }
    }
  }

  const imgs = document.querySelectorAll('img');
  let bestImg = null;
  let bestArea = 0;

  for (const img of imgs) {
    if (img.id === 'qusa-bg-media') continue;
    if (img.closest('[data-qusa-skip], #qusa-music-app, #qusa-bg-layer, #qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, #qusa-fs-ctx-menu, #qusa-theme-modal, #qusa-pets-modal, #qusa-work-perm-modal, #qusa-accounts-popover, [data-qusa-sidebar="1"]')) continue;
    const r = img.getBoundingClientRect();
    if (r.width < 120 || r.height < 80) continue;

    // Skip any image inside a hidden / opacity:0 / display:none container (never trigger pencil/blur/hide-controls on hidden overlays!)
    let hiddenAncestor = false;
    let visCur = img;
    while (visCur && visCur !== document.body) {
      const vcs = getComputedStyle(visCur);
      if (vcs.display === 'none' || vcs.visibility === 'hidden' || parseFloat(vcs.opacity) < 0.05) {
        hiddenAncestor = true;
        break;
      }
      visCur = visCur.parentElement;
    }
    if (hiddenAncestor) continue;

    // Check if image sits in a fixed/absolute full-screen overlay OR inside [role="dialog"] without Settings text OR centered while zoom pill is open
    let inLightbox = false;
    let cur = img.parentElement;
    while (cur && cur !== document.body) {
      const cs = getComputedStyle(cur);
      const isRoleDlg = cur.getAttribute('role') === 'dialog' || cur.getAttribute('aria-modal') === 'true';
      if (cs.position === 'fixed' || cs.position === 'absolute' || isRoleDlg) {
        const cr = cur.getBoundingClientRect();
        const z = parseInt(cs.zIndex, 10) || 0;
        const coversScreen = cr.width >= winW * 0.78 && cr.height >= winH * 0.78;
        if ((coversScreen && (cs.position === 'fixed' || z >= 10 || isRoleDlg)) || (hasZoomPill && (cs.position === 'fixed' || isRoleDlg))) {
          // Exclude Settings modal / chat composer
          const hasSettings = /(Основные|Внешний вид|General|Appearance|Настройки)/i.test((cur.innerText || '').slice(0, 260));
          if (!hasSettings && !cur.querySelector('textarea, [contenteditable="true"]')) {
            inLightbox = true;
            break;
          }
        }
      }
      cur = cur.parentElement;
    }

    if (!inLightbox && hasZoomPill) {
      // Fallback: if zoom pill ("100%") is visible at bottom-center, pick the large centered image on screen!
      const cx = (r.left + r.right) / 2;
      if (Math.abs(cx - winW / 2) < winW * 0.25 && r.width >= 160 && r.height >= 100 && !img.closest('.prose')) {
        inLightbox = true;
      }
    }

    if (!inLightbox) continue;
    const area = r.width * r.height;
    if (area > bestArea) {
      bestArea = area;
      bestImg = img;
    }
  }
  return bestImg;
}

async function buildCompositeLightboxCanvas(imgEl, drawCanvas) {
  const origSrc = imgEl.getAttribute('src') || imgEl.src || '';
  const r = imgEl.getBoundingClientRect();
  let w = imgEl.naturalWidth || Math.round(r.width) || drawCanvas.width;
  let h = imgEl.naturalHeight || Math.round(r.height) || drawCanvas.height;

  // Helper: load a dataURL or blob into an untainted Image
  const loadUntaintedImg = (url) => new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = url;
  });

  let baseSource = null;

  // 1) Test on a tiny throwaway probe canvas first so we NEVER taint the final output canvas!
  try {
    if (imgEl.complete && imgEl.naturalWidth > 0) {
      const probe = document.createElement('canvas');
      probe.width = 2;
      probe.height = 2;
      const pctx = probe.getContext('2d');
      pctx.drawImage(imgEl, 0, 0, 2, 2);
      probe.toDataURL('image/png'); // Throws SecurityError if imgEl is cross-origin/tainted
      baseSource = imgEl;
    }
  } catch {
    baseSource = null;
  }

  // 2) For blob:/data: URLs, fetch in renderer -> createImageBitmap (untainted, full native resolution!)
  if (!baseSource && origSrc && /^(blob:|data:)/i.test(origSrc)) {
    try {
      const resp = await fetch(origSrc);
      const b = await resp.blob();
      baseSource = await createImageBitmap(b);
    } catch {
      baseSource = null;
    }
  }

  // 3) For file://, custom Electron schemes, or CORS-blocked URLs: fetch via main-process IPC (0 CORS limits + capturePage fallback!)
  if (!baseSource && window.qusaBridge && typeof window.qusaBridge.fetchImageDataUrl === 'function') {
    const prevCanvasVis = drawCanvas.style.visibility;
    try {
      // Hide drawCanvas momentarily in case main process falls back to capturePage(rect), so strokes aren't double-drawn
      drawCanvas.style.visibility = 'hidden';
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const ipcRes = await window.qusaBridge.fetchImageDataUrl({
        src: origSrc,
        rect: { x: r.left, y: r.top, width: r.width, height: r.height },
      });
      drawCanvas.style.visibility = prevCanvasVis;
      if (ipcRes && ipcRes.ok && ipcRes.dataUrl) {
        const cleanIm = await loadUntaintedImg(ipcRes.dataUrl);
        if (cleanIm) {
          baseSource = cleanIm;
          if (cleanIm.naturalWidth > 0 && cleanIm.naturalHeight > 0) {
            w = cleanIm.naturalWidth;
            h = cleanIm.naturalHeight;
          }
        }
      }
    } catch {
      drawCanvas.style.visibility = prevCanvasVis;
    }
  }

  if (!baseSource) return null;

  // Build a guaranteed FRESH untainted composite canvas: full base screenshot + user's drawn strokes on top!
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const octx = out.getContext('2d');
  octx.drawImage(baseSource, 0, 0, w, h);
  if (typeof ImageBitmap !== 'undefined' && baseSource instanceof ImageBitmap) {
    try { baseSource.close(); } catch {}
  }
  octx.drawImage(drawCanvas, 0, 0, w, h);

  const dataUrl = out.toDataURL('image/png');
  const blob = await new Promise((res) => out.toBlob((b) => res(b), 'image/png'));
  return { out, dataUrl, blob, origSrc };
}

async function exportEditedLightboxCanvas(imgEl, drawCanvas, mode) {
  try {
    const built = await buildCompositeLightboxCanvas(imgEl, drawCanvas);
    if (!built) return false;
    if (mode === 'download') {
      const a = document.createElement('a');
      a.href = built.dataUrl;
      a.download = `edited_screenshot_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    }
    if (window.qusaBridge && typeof window.qusaBridge.writeClipboardImage === 'function') {
      const r = await window.qusaBridge.writeClipboardImage(built.dataUrl);
      if (r && r.ok) return true;
    }
    if (built.blob && navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': built.blob })]);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function showQusaToast(msg, isWarn) {
  let el = document.getElementById('qusa-toast-pill');
  if (!el) {
    el = document.createElement('div');
    el.id = 'qusa-toast-pill';
    el.setAttribute('data-qusa-skip', '1');
    el.style.cssText = 'position:fixed;bottom:26px;left:50%;transform:translateX(-50%) translateY(8px);z-index:100090;padding:8px 16px;border-radius:999px;background:rgba(15,23,42,0.88);backdrop-filter:blur(18px) saturate(160%);border:1px solid rgba(255,255,255,0.18);color:#f8fafc;font-size:12.5px;font-weight:600;box-shadow:0 12px 32px rgba(0,0,0,0.5);opacity:0;pointer-events:none;transition:opacity 0.2s ease, transform 0.2s ease;white-space:nowrap;';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.borderColor = isWarn ? 'rgba(251,191,36,0.5)' : 'rgba(74,222,128,0.5)';
  el.style.color = isWarn ? '#fde68a' : '#dcfce7';
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
  });
  clearTimeout(window.__qusaToastTimer);
  window.__qusaToastTimer = setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-50%) translateY(8px)';
  }, 2400);
}

if (!window.__qusaThumbClickTrackerBound) {
  window.__qusaThumbClickTrackerBound = true;
  document.addEventListener('click', (e) => {
    if (document.body.getAttribute('data-qusa-lightbox-open') === '1') return;
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#qusa-img-edit-dock, #qusa-theme-modal, #qusa-pets-modal, [data-qusa-sidebar="1"]')) return;
    const im = t.tagName === 'IMG' ? t : (t.closest('button, a, div')?.querySelector('img'));
    if (im && im.id !== 'qusa-bg-media' && !im.closest('#qusa-composer-pet, #qusa-bg-layer')) {
      const r = im.getBoundingClientRect();
      if (r.width >= 24 && r.height >= 24) {
        window.__qusaLastClickedThumbImg = im;
        window.__qusaLastClickedThumbAt = Date.now();
      }
    }
  }, true);
}

function getComposerAttachmentScope() {
  const card = findComposerCard();
  if (!card) return null;
  let scope = card;
  let cur = card.parentElement;
  for (let d = 0; d < 3 && cur && cur !== document.body; d++) {
    if (cur.getAttribute('data-qusa-composer-outer') === '1') {
      scope = cur;
    }
    cur = cur.parentElement;
  }
  return scope;
}

function findLightboxCloseButton(imgEl) {
  const dlg = (imgEl && imgEl.closest && imgEl.closest('[role="dialog"], [aria-modal="true"]')) || document;
  const btns = [...dlg.querySelectorAll('button, [role="button"]')].filter((b) => {
    if (b.closest('#qusa-img-edit-dock, #qusa-win-controls')) return false;
    const r = b.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < 110 && r.right > window.innerWidth - 220;
  });
  const byLabel = btns.find((b) => {
    const s = ((b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('title') || '') + ' ' + (b.textContent || '')).toLowerCase();
    return /close|закр|dismiss|×|✕/.test(s);
  });
  if (byLabel) return byLabel;
  // Fallback: rightmost icon button in top-right toolbar of lightbox
  btns.sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
  return btns[0] || null;
}

async function closeActiveLightbox(imgEl) {
  const closeBtn = findLightboxCloseButton(imgEl);
  if (closeBtn) {
    dispatchRealClick(closeBtn);
  }
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true }));
  for (let i = 0; i < 16; i++) {
    await new Promise((res) => setTimeout(res, 25));
    if (!findActiveLightboxImage()) return true;
  }
  return !findActiveLightboxImage();
}

function syncImageLightboxEditor() {
  const img = findActiveLightboxImage();
  const isOpen = Boolean(img);

  if (isOpen) {
    document.body.setAttribute('data-qusa-lightbox-open', '1');
  } else {
    document.body.removeAttribute('data-qusa-lightbox-open');
    QUSA_IE_STATE.open = false;
    QUSA_IE_STATE.expanded = false;
    QUSA_IE_STATE.imgEl = null;
    QUSA_IE_STATE.history = [];
    document.getElementById('qusa-img-edit-dock')?.remove();
    document.getElementById('qusa-img-draw-canvas')?.remove();
    return;
  }

  const r = img.getBoundingClientRect();
  let cvs = document.getElementById('qusa-img-draw-canvas');
  let dock = document.getElementById('qusa-img-edit-dock');

  if (QUSA_IE_STATE.imgEl !== img) {
    QUSA_IE_STATE.imgEl = img;
    QUSA_IE_STATE.expanded = false;
    QUSA_IE_STATE.dirty = false;
    QUSA_IE_STATE.history = [];
    if (cvs) cvs.remove();
    cvs = null;
  }

  // If this image already had edits baked onto it, keep the baked dataUrl even if React re-rendered its src!
  if (QUSA_IE_STATE.bakedBySrc) {
    const curS = img.getAttribute('src') || img.src || '';
    if (curS && QUSA_IE_STATE.bakedBySrc[curS]) {
      img.src = QUSA_IE_STATE.bakedBySrc[curS];
    }
  }

  if (!cvs) {
    cvs = document.createElement('canvas');
    cvs.id = 'qusa-img-draw-canvas';
    cvs.setAttribute('data-qusa-skip', '1');
    cvs.width = Math.max(10, Math.round(r.width));
    cvs.height = Math.max(10, Math.round(r.height));
    document.body.appendChild(cvs);

    const getPos = (ev) => {
      const cr = cvs.getBoundingClientRect();
      const sx = cvs.width / Math.max(1, cr.width);
      const sy = cvs.height / Math.max(1, cr.height);
      return { x: (ev.clientX - cr.left) * sx, y: (ev.clientY - cr.top) * sy };
    };

    cvs.addEventListener('pointerdown', (ev) => {
      if (!QUSA_IE_STATE.expanded || ev.button !== 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      const ctx = cvs.getContext('2d');
      if (ctx) {
        try {
          QUSA_IE_STATE.history.push(ctx.getImageData(0, 0, cvs.width, cvs.height));
          if (QUSA_IE_STATE.history.length > 25) QUSA_IE_STATE.history.shift();
        } catch {}
      }
      const p = getPos(ev);
      QUSA_IE_STATE.drawing = true;
      QUSA_IE_STATE.lastX = p.x;
      QUSA_IE_STATE.lastY = p.y;
      try { cvs.setPointerCapture(ev.pointerId); } catch {}
    });

    cvs.addEventListener('pointermove', (ev) => {
      if (!QUSA_IE_STATE.drawing) return;
      ev.preventDefault();
      ev.stopPropagation();
      const ctx = cvs.getContext('2d');
      if (!ctx) return;
      const p = getPos(ev);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (QUSA_IE_STATE.tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = QUSA_IE_STATE.size * 4.2;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = QUSA_IE_STATE.color;
        ctx.lineWidth = QUSA_IE_STATE.size;
      }
      ctx.beginPath();
      ctx.moveTo(QUSA_IE_STATE.lastX, QUSA_IE_STATE.lastY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
      QUSA_IE_STATE.lastX = p.x;
      QUSA_IE_STATE.lastY = p.y;
    });

    const stopDraw = (ev) => {
      if (!QUSA_IE_STATE.drawing) return;
      QUSA_IE_STATE.drawing = false;
      QUSA_IE_STATE.dirty = true;
      const applyBtn = document.getElementById('qusa-ie-apply');
      if (applyBtn) applyBtn.style.display = 'inline-flex';
      try { cvs.releasePointerCapture(ev.pointerId); } catch {}
    };
    cvs.addEventListener('pointerup', stopDraw);
    cvs.addEventListener('pointercancel', stopDraw);
    cvs.addEventListener('click', (ev) => {
      if (QUSA_IE_STATE.expanded) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    });
  }

  // Keep canvas aligned over the image (and sync internal pixel buffer if image finished animating before drawing!)
  const rw = Math.max(10, Math.round(r.width));
  const rh = Math.max(10, Math.round(r.height));
  if (!QUSA_IE_STATE.dirty && !QUSA_IE_STATE.drawing && (Math.abs(cvs.width - rw) > 6 || Math.abs(cvs.height - rh) > 6)) {
    cvs.width = rw;
    cvs.height = rh;
  }
  cvs.style.left = `${Math.round(r.left)}px`;
  cvs.style.top = `${Math.round(r.top)}px`;
  cvs.style.width = `${rw}px`;
  cvs.style.height = `${rh}px`;
  cvs.classList.toggle('drawing', QUSA_IE_STATE.expanded && QUSA_IE_STATE.tool === 'pen');
  cvs.classList.toggle('erasing', QUSA_IE_STATE.expanded && QUSA_IE_STATE.tool === 'eraser');

  if (!dock) {
    dock = document.createElement('div');
    dock.id = 'qusa-img-edit-dock';
    dock.setAttribute('data-qusa-skip', '1');
    const presets = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#ffffff'];
    dock.innerHTML = `
      <button type="button" class="qusa-ie-btn" id="qusa-ie-pen" title="Редактировать скриншот (Карандаш)">${QUSA_IE_ICONS.pencil}</button>
      <div class="qusa-ie-tools">
        <button type="button" class="qusa-ie-btn" id="qusa-ie-eraser" title="Ластик">${QUSA_IE_ICONS.eraser}</button>
        <span class="qusa-ie-sep"></span>
        ${presets.map((c) => `<button type="button" class="qusa-ie-swatch ${c === QUSA_IE_STATE.color ? 'active' : ''}" data-color="${c}" style="background:${c}" title="Цвет"></button>`).join('')}
        <label class="qusa-ie-color-wrap" title="Свой цвет">
          <input type="color" id="qusa-ie-custom-color" value="${QUSA_IE_STATE.color}" />
        </label>
        <span class="qusa-ie-sep"></span>
        <input type="range" class="qusa-ie-size" id="qusa-ie-size" min="2" max="16" value="${QUSA_IE_STATE.size}" title="Толщина" />
        <span class="qusa-ie-sep"></span>
        <button type="button" class="qusa-ie-btn" id="qusa-ie-undo" title="Отменить штрих">${QUSA_IE_ICONS.undo}</button>
        <button type="button" class="qusa-ie-btn" id="qusa-ie-clear" title="Очистить всё">${QUSA_IE_ICONS.clear}</button>
        <button type="button" class="qusa-ie-btn" id="qusa-ie-copy" title="Скопировать с пометками">${QUSA_IE_ICONS.copy}</button>
        <button type="button" class="qusa-ie-btn" id="qusa-ie-dl" title="Скачать с пометками">${QUSA_IE_ICONS.download}</button>
        <button type="button" class="qusa-ie-btn" id="qusa-ie-apply" title="Применить правки прямо на скриншот" style="display:none;background:rgba(34,197,94,0.24);border-color:rgba(74,222,128,0.65);color:#86efac;">${QUSA_IE_ICONS.check}</button>
      </div>
    `;
    dock.addEventListener('click', (e) => e.stopPropagation());

    const syncDockState = () => {
      dock.classList.toggle('expanded', QUSA_IE_STATE.expanded);
      dock.querySelector('#qusa-ie-pen')?.classList.toggle('active', QUSA_IE_STATE.expanded && QUSA_IE_STATE.tool === 'pen');
      dock.querySelector('#qusa-ie-eraser')?.classList.toggle('active', QUSA_IE_STATE.expanded && QUSA_IE_STATE.tool === 'eraser');
      dock.querySelectorAll('.qusa-ie-swatch').forEach((sw) => {
        sw.classList.toggle('active', sw.getAttribute('data-color') === QUSA_IE_STATE.color && QUSA_IE_STATE.tool === 'pen');
      });
      const c = document.getElementById('qusa-img-draw-canvas');
      if (c) {
        c.classList.toggle('drawing', QUSA_IE_STATE.expanded && QUSA_IE_STATE.tool === 'pen');
        c.classList.toggle('erasing', QUSA_IE_STATE.expanded && QUSA_IE_STATE.tool === 'eraser');
      }
    };

    dock.querySelector('#qusa-ie-pen')?.addEventListener('click', () => {
      if (!QUSA_IE_STATE.expanded) {
        QUSA_IE_STATE.expanded = true;
        QUSA_IE_STATE.tool = 'pen';
      } else if (QUSA_IE_STATE.tool === 'pen') {
        QUSA_IE_STATE.expanded = false;
      } else {
        QUSA_IE_STATE.tool = 'pen';
      }
      syncDockState();
    });
    dock.querySelector('#qusa-ie-eraser')?.addEventListener('click', () => {
      QUSA_IE_STATE.expanded = true;
      QUSA_IE_STATE.tool = 'eraser';
      syncDockState();
    });
    dock.querySelectorAll('.qusa-ie-swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        QUSA_IE_STATE.color = sw.getAttribute('data-color') || '#ef4444';
        QUSA_IE_STATE.tool = 'pen';
        const picker = dock.querySelector('#qusa-ie-custom-color');
        if (picker) picker.value = QUSA_IE_STATE.color;
        syncDockState();
      });
    });
    dock.querySelector('#qusa-ie-custom-color')?.addEventListener('input', (e) => {
      QUSA_IE_STATE.color = e.target.value || '#ef4444';
      QUSA_IE_STATE.tool = 'pen';
      syncDockState();
    });
    dock.querySelector('#qusa-ie-size')?.addEventListener('input', (e) => {
      QUSA_IE_STATE.size = parseInt(e.target.value, 10) || 4;
    });
    dock.querySelector('#qusa-ie-undo')?.addEventListener('click', () => {
      const c = document.getElementById('qusa-img-draw-canvas');
      const ctx = c && c.getContext('2d');
      if (ctx && QUSA_IE_STATE.history.length > 0) {
        ctx.putImageData(QUSA_IE_STATE.history.pop(), 0, 0);
      }
    });
    dock.querySelector('#qusa-ie-clear')?.addEventListener('click', () => {
      const c = document.getElementById('qusa-img-draw-canvas');
      const ctx = c && c.getContext('2d');
      if (ctx) {
        try { QUSA_IE_STATE.history.push(ctx.getImageData(0, 0, c.width, c.height)); } catch {}
        ctx.clearRect(0, 0, c.width, c.height);
      }
    });
    dock.querySelector('#qusa-ie-copy')?.addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      const c = document.getElementById('qusa-img-draw-canvas');
      if (c && QUSA_IE_STATE.imgEl) {
        const ok = await exportEditedLightboxCanvas(QUSA_IE_STATE.imgEl, c, 'copy');
        if (ok) {
          btn.innerHTML = QUSA_IE_ICONS.check;
          setTimeout(() => { btn.innerHTML = QUSA_IE_ICONS.copy; }, 1400);
        }
      }
    });
    dock.querySelector('#qusa-ie-dl')?.addEventListener('click', async () => {
      const c = document.getElementById('qusa-img-draw-canvas');
      if (c && QUSA_IE_STATE.imgEl) {
        await exportEditedLightboxCanvas(QUSA_IE_STATE.imgEl, c, 'download');
      }
    });
    dock.querySelector('#qusa-ie-apply')?.addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      const c = document.getElementById('qusa-img-draw-canvas');
      const imgEl = QUSA_IE_STATE.imgEl;
      if (!c || !imgEl) return;
      const dbg = { step: 'start', cvsW: c.width, cvsH: c.height };
      const flushDbg = () => {
        try {
          if (window.qusaBridge && typeof window.qusaBridge.ieDebugLog === 'function') {
            window.qusaBridge.ieDebugLog(dbg);
          }
        } catch {}
      };
      try {
        // Count non-transparent pixels drawn on canvas `c` to verify strokes exist
        try {
          const dData = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
          let px = 0;
          for (let i = 3; i < dData.length; i += 16) if (dData[i] > 10) px++;
          dbg.drawnSamples = px;
        } catch {}

        const origSrc0 = imgEl.getAttribute('src') || imgEl.src || '';
        dbg.origSrcScheme = origSrc0.slice(0, 32);
        dbg.natW = imgEl.naturalWidth;
        dbg.natH = imgEl.naturalHeight;

        const built = await buildCompositeLightboxCanvas(imgEl, c);
        if (!built || !built.dataUrl) {
          dbg.step = 'build_failed';
          flushDbg();
          showQusaToast('⚠ Не удалось собрать скриншот', true);
          return;
        }
        const { dataUrl: mergedUrl, blob: mergedBlob, origSrc } = built;
        dbg.mergedLen = mergedUrl.length;
        dbg.blobSize = mergedBlob ? mergedBlob.size : 0;

        // Remember baked mapping so React re-renders never revert the preview/chat <img>
        if (!QUSA_IE_STATE.bakedBySrc) QUSA_IE_STATE.bakedBySrc = {};
        if (origSrc && !origSrc.startsWith('data:image/png;base64,' + mergedUrl.slice(22, 42))) {
          QUSA_IE_STATE.bakedBySrc[origSrc] = mergedUrl;
        }

        // 1. Write full merged PNG (base screenshot + drawn arrows/strokes!) to Electron clipboard
        if (window.qusaBridge && typeof window.qusaBridge.writeClipboardImage === 'function') {
          try {
            const cw = await window.qusaBridge.writeClipboardImage(mergedUrl);
            dbg.clipWritten = Boolean(cw && cw.ok);
          } catch {}
        } else if (mergedBlob && navigator.clipboard && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': mergedBlob })]);
            dbg.clipWritten = true;
          } catch {}
        }

        // 2. Find whether this screenshot is an unsent attachment in the composer (checking outer wrapper too!)
        const composerScope = getComposerAttachmentScope();
        let composerThumb = null;
        if (
          composerScope &&
          window.__qusaLastClickedThumbImg &&
          document.body.contains(window.__qusaLastClickedThumbImg) &&
          composerScope.contains(window.__qusaLastClickedThumbImg)
        ) {
          composerThumb = window.__qusaLastClickedThumbImg;
        }
        imgEl.src = mergedUrl;
        document.querySelectorAll('img').forEach((im) => {
          if (im === imgEl) return;
          const s = im.getAttribute('src') || im.src || '';
          if (origSrc && s === origSrc) {
            im.src = mergedUrl;
            if (!composerThumb && composerScope && composerScope.contains(im)) {
              composerThumb = im;
            }
          }
        });
        if (!composerThumb && composerScope) {
          const compImgs = [...composerScope.querySelectorAll('img')].filter((im) => !im.closest('#qusa-composer-pet'));
          if (compImgs.length === 1) {
            composerThumb = compImgs[0];
            composerThumb.src = mergedUrl;
          }
        }
        dbg.composerThumbFound = Boolean(composerThumb);

        // 3. Clear drawing overlay canvas since strokes are now baked directly into the image
        const dctx = c.getContext('2d');
        if (dctx) dctx.clearRect(0, 0, c.width, c.height);
        QUSA_IE_STATE.history = [];
        QUSA_IE_STATE.dirty = false;
        QUSA_IE_STATE.expanded = false;
        btn.style.display = 'none';
        syncDockState();

        // 4. If this screenshot is an unsent attachment inside the composer, close lightbox FOR REAL,
        //    remove the old attachment, and attach the new merged PNG File!
        if (composerThumb && composerScope && mergedBlob) {
          dbg.lightboxClosed = await closeActiveLightbox(imgEl);
          await new Promise((res) => setTimeout(res, 80));

          // Reveal hover-only × remove button strictly within the thumbnail's own small card (<= 260x160px!)
          let host = composerThumb.parentElement;
          for (let d = 0; d < 3 && host && host !== composerScope; d++) {
            const hr = host.getBoundingClientRect();
            if (hr.width > 280 || hr.height > 180) break;
            try {
              host.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }));
              host.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
              host.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
            } catch {}
            host = host.parentElement;
          }
          await new Promise((res) => setTimeout(res, 50));

          let removeBtn = null;
          host = composerThumb.parentElement;
          for (let depth = 0; depth < 3 && host && host !== composerScope; depth++) {
            const hr = host.getBoundingClientRect();
            if (hr.width > 280 || hr.height > 180) break;
            const btns = [...host.querySelectorAll('button, [role="button"]')];
            removeBtn = btns.find((b) => {
              if (b === composerThumb || b.contains(composerThumb)) return false;
              const al = (b.getAttribute('aria-label') || b.getAttribute('title') || '').toLowerCase();
              const t = (b.textContent || '').trim();
              if (/remove|delete|close|clear|удал|убр|закр|×|✕/.test(al + ' ' + t)) return true;
              const br = b.getBoundingClientRect();
              return Boolean(b.querySelector('svg')) && br.width > 0 && br.width <= 30 && br.height <= 30;
            });
            if (removeBtn) break;
            host = host.parentElement;
          }
          dbg.removeBtnFound = Boolean(removeBtn);

          if (removeBtn) {
            dispatchRealClick(removeBtn);
            for (let i = 0; i < 14; i++) {
              await new Promise((res) => setTimeout(res, 25));
              if (!document.body.contains(composerThumb)) break;
            }
            dbg.removedOld = !document.body.contains(composerThumb);

            const countAttachments = () => [...composerScope.querySelectorAll('img')].filter((im) => !im.closest('#qusa-composer-pet')).length;
            const beforeCount = countAttachments();
            dbg.beforeCount = beforeCount;
            const editedFile = new File([mergedBlob], `edited_screenshot_${Date.now()}.png`, { type: 'image/png' });
            const editor = getComposerEditor();

            // Method A: Synthetic ClipboardEvent('paste') carrying the merged PNG File (works directly with React/Lexical onPaste!)
            if (editor) {
              editor.focus();
              dispatchRealClick(editor);
              await new Promise((res) => setTimeout(res, 35));
              try {
                const dt = new DataTransfer();
                dt.items.add(editedFile);
                const pasteEv = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
                editor.dispatchEvent(pasteEv);
              } catch {}
              await new Promise((res) => setTimeout(res, 180));
              if (countAttachments() > beforeCount) dbg.method = 'ClipboardEvent';
            }

            // Method B: Native Electron webContents.paste()
            if (countAttachments() <= beforeCount && editor && window.qusaBridge && typeof window.qusaBridge.pasteClipboard === 'function') {
              editor.focus();
              await window.qusaBridge.pasteClipboard();
              await new Promise((res) => setTimeout(res, 220));
              if (countAttachments() > beforeCount) dbg.method = 'webContents.paste';
            }

            // Method C: Hidden <input type="file"> inside composer
            if (countAttachments() <= beforeCount) {
              const fileInput = composerScope.querySelector('input[type="file"]') || document.querySelector('input[type="file"][accept*="image"]');
              if (fileInput) {
                try {
                  const dt = new DataTransfer();
                  dt.items.add(editedFile);
                  const filesSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'files')?.set;
                  if (filesSetter) filesSetter.call(fileInput, dt.files);
                  else fileInput.files = dt.files;
                  fileInput.dispatchEvent(new Event('input', { bubbles: true }));
                  fileInput.dispatchEvent(new Event('change', { bubbles: true }));
                } catch {}
                await new Promise((res) => setTimeout(res, 220));
                if (countAttachments() > beforeCount) dbg.method = 'fileInput';
              }
            }

            // Method D: DragEvent('drop') on composer
            if (countAttachments() <= beforeCount && editor) {
              try {
                const dt = new DataTransfer();
                dt.items.add(editedFile);
                const target = findComposerCard() || editor;
                target.dispatchEvent(new DragEvent('dragenter', { dataTransfer: dt, bubbles: true, cancelable: true }));
                target.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true }));
                target.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
              } catch {}
              await new Promise((res) => setTimeout(res, 200));
              if (countAttachments() > beforeCount) dbg.method = 'drop';
            }

            dbg.afterCount = countAttachments();
            dbg.step = 'done_composer';
            flushDbg();
            if (dbg.afterCount > beforeCount) {
              showQusaToast('✓ Правки применены к скриншоту', false);
            } else {
              showQusaToast('✓ Скопировано с правками — нажми Ctrl+V', true);
            }
          } else {
            dbg.step = 'no_remove_btn';
            flushDbg();
            showQusaToast('✓ Скопировано с правками — нажми Ctrl+V', true);
          }
        } else {
          dbg.step = 'done_non_composer';
          flushDbg();
          showQusaToast('✓ Правки применены и скопированы', false);
        }
      } catch (err) {
        dbg.step = 'error';
        dbg.err = String(err && err.message ? err.message : err);
        flushDbg();
        showQusaToast('⚠ Ошибка применения правок', true);
      }
    });

    document.body.appendChild(dock);
  }

  // Position pencil dock cleanly right under the screenshot (above the bottom zoom bar "- 100% +")
  const desiredTop = Math.min(window.innerHeight - 102, Math.max(58, Math.round(r.bottom + 14)));
  dock.style.top = `${desiredTop}px`;
}

function syncSubmenuGlassPortals() {
  // Chromium cannot compute backdrop-filter on a child nested inside a parent that already has backdrop-filter!
  // We place lightweight fixed glass portals on document.body aligned 1:1 behind every open nested submenu (View Usage, Effort, etc.).
  const submenus = [];
  const mainMenus = [...document.querySelectorAll('[role="menu"], [role="listbox"], [data-radix-popper-content-wrapper] > div')];
  for (const m of mainMenus) {
    if (m.getAttribute('data-qusa-skip') === '1' || m.closest('#qusa-split-model-sub, #qusa-split-effort-sub')) continue;
    const parentGlass = m.parentElement && m.parentElement.closest('[data-qusa-popover-glass="1"]');
    if (parentGlass) {
      m.setAttribute('data-qusa-submenu-glass', '1');
    } else {
      m.setAttribute('data-qusa-popover-glass', '1');
    }
  }

  // Also detect View Usage ("Использование") & Effort ("Низкий / Средний / Высокий") flyout cards inside any open menu
  if (mainMenus.length > 0) {
    for (const d of document.querySelectorAll('div')) {
      if (d.closest('#qusa-theme-modal, #qusa-custom-model-modal, #qusa-pets-modal, #qusa-ctx-popover, #qusa-music-island, #qusa-music-popover, #qusa-accounts-popover')) continue;
      const txt = (d.innerText || '').trim();
      if (!txt || txt.length < 4 || txt.length > 2200) continue;

      const isUsageCard = /(Модели Gemini|Gemini Models|Модели Claude|Claude and GPT|Недельный лимит|Weekly limit|Лимит за 5ч|5h limit|Сброс через|Resets in)/i.test(txt);
      const isEffortCard = txt.length <= 180 && /(Низкий|Low)/i.test(txt) && /(Средний|Medium)/i.test(txt) && /(Высокий|High)/i.test(txt) && !MODEL_NAME_RE.test(txt);
      if (!isUsageCard && !isEffortCard) continue;

      const r = d.getBoundingClientRect();
      if (r.width < 85 || r.width > 560 || r.height < 48 || r.height > 660) continue;

      const cs = getComputedStyle(d);
      const rad = parseFloat(cs.borderRadius) || 0;
      const hasBorder = (parseFloat(cs.borderTopWidth) || 0) > 0;
      const isOverlay = cs.position === 'fixed' || cs.position === 'absolute';
      if (rad >= 6 && (hasBorder || isOverlay)) {
        const alreadyNested = d.parentElement && d.parentElement.closest('[data-qusa-submenu-glass="1"]');
        if (!alreadyNested) {
          d.setAttribute('data-qusa-submenu-glass', '1');
        }
      }
    }
  }

  document.querySelectorAll('[data-qusa-submenu-glass="1"]').forEach((el) => {
    if (el.getAttribute('data-qusa-native-effort-sub') === '1' || el.closest('[data-qusa-native-effort-sub="1"]')) return;
    const r = el.getBoundingClientRect();
    if (r.width >= 60 && r.height >= 40) {
      submenus.push({ el, rect: r });
    }
  });

  // Remove stale portals
  const existingPortals = [...document.querySelectorAll('.qusa-submenu-glass-portal')];
  while (existingPortals.length > submenus.length) {
    existingPortals.pop().remove();
  }

  for (let i = 0; i < submenus.length; i++) {
    const { el, rect } = submenus[i];
    let portal = existingPortals[i];
    if (!portal) {
      portal = document.createElement('div');
      portal.className = 'qusa-submenu-glass-portal';
      portal.setAttribute('data-qusa-skip', '1');
      document.body.appendChild(portal);
    }
    const cs = getComputedStyle(el);
    const rad = cs.borderRadius && cs.borderRadius !== '0px' ? cs.borderRadius : '12px';
    // Match z-index just below the submenu/popper wrapper so text stays crisp on top of the frosted glass!
    let hostZ = 49;
    let cur = el;
    while (cur && cur !== document.body) {
      const z = parseInt(getComputedStyle(cur).zIndex, 10);
      if (!Number.isNaN(z) && z > 0) {
        hostZ = Math.max(10, z - 1);
        break;
      }
      cur = cur.parentElement;
    }
    portal.style.left = `${Math.round(rect.left)}px`;
    portal.style.top = `${Math.round(rect.top)}px`;
    portal.style.width = `${Math.round(rect.width)}px`;
    portal.style.height = `${Math.round(rect.height)}px`;
    portal.style.borderRadius = rad;
    portal.style.zIndex = String(hostZ);
  }
}

function getActiveChatDisplayTitle() {
  const cleanTitle = (s) => String(s || '')
    .replace(/Edits?\s+the\s+conversation\s+title.*$/i, '')
    .replace(/Edit\s+conversation\s+title.*$/i, '')
    .replace(/Rename\s+conversation.*$/i, '')
    .replace(/Переименовать.*$/i, '')
    .replace(/\b(Открыть IDE|Open IDE|Открыть|Open)\b.*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  const extractVisibleBreadcrumbText = (container) => {
    const parts = [];
    const tw = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    let tn = tw.nextNode();
    while (tn) {
      const p = tn.parentElement;
      if (p && !p.closest('[class*="sr-only"], [role="tooltip"], [aria-hidden="true"], #qusa-music-island')) {
        const cs = getComputedStyle(p);
        if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0.05) {
          const v = (tn.nodeValue || '').trim();
          if (v && !/^Edits?\s+the\s+conversation\s+title$/i.test(v)) {
            parts.push(v);
          }
        }
      }
      tn = tw.nextNode();
    }
    return parts.join(' ');
  };

  // 1. Check top header breadcrumb (e.g. "flyvisuals2 / Новый диалог" -> "Новый диалог")
  try {
    const headerEls = document.querySelectorAll('header, [class*="header"], [class*="Header"], [class*="breadcrumb"], [class*="Breadcrumb"], [class*="titlebar"]');
    for (const h of headerEls) {
      if (h.closest('#qusa-music-island, #qusa-theme-modal, #qusa-pets-modal, [data-qusa-sidebar="1"]')) continue;
      const r = h.getBoundingClientRect();
      if (r.top < -5 || r.top > 90 || r.height < 14 || r.height > 80 || r.left < 120) continue;
      const raw = extractVisibleBreadcrumbText(h);
      if (!raw || raw.length > 160) continue;
      if (raw.includes('/')) {
        const segs = raw.split('/').map((s) => cleanTitle(s)).filter(Boolean);
        const last = segs[segs.length - 1] || '';
        if (last && last.length >= 2 && last.length <= 72) return last;
      }
    }
    // 2. Fallback: scan top-left chat area elements (top 20..76px, left > 170px)
    const topNodes = document.querySelectorAll('div, span, h1, h2, p');
    for (const el of topNodes) {
      if (el.children.length > 3 || el.closest('#qusa-music-island, [data-qusa-sidebar="1"], button')) continue;
      const r = el.getBoundingClientRect();
      if (r.top < 20 || r.top > 76 || r.left < 170 || r.left > 540 || r.height < 12 || r.height > 40) continue;
      const raw = extractVisibleBreadcrumbText(el);
      if (raw.includes('/') && raw.length <= 120) {
        const last = cleanTitle(raw.split('/').pop());
        if (last && last.length >= 2 && last.length <= 72) return last;
      }
    }
    // 3. Fallback: highlighted/active chat row in the sidebar
    const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
    if (sidebar) {
      const rows = sidebar.querySelectorAll('[data-qusa-chat-row="1"]');
      for (const row of rows) {
        const ariaCur = row.getAttribute('aria-current') || row.getAttribute('aria-selected') || row.getAttribute('data-active') || '';
        const cs = getComputedStyle(row);
        const bg = parseRgb(cs.backgroundColor);
        if (ariaCur === 'true' || ariaCur === 'page' || (bg && bg.a >= 0.08)) {
          const clean = cleanTitle((row.textContent || '').replace(/\b(\d+\s*[smhdw]|now|сейчас|\d+\s*(мин|ч|д|сек)\.?)\b$/i, ''));
          if (clean && clean.length >= 2 && clean.length <= 72) return clean;
        }
      }
    }
  } catch {}
  return 'Чат';
}

function showAgentDoneToast(chatTitle) {
  let stack = document.getElementById('qusa-done-toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'qusa-done-toast-stack';
    stack.setAttribute('data-qusa-skip', '1');
    document.body.appendChild(stack);
  }
  // Keep at most 3 simultaneous toasts
  while (stack.children.length >= 3) {
    stack.firstElementChild.remove();
  }
  const safeName = String(chatTitle || 'Чат').trim().slice(0, 64)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const toast = document.createElement('div');
  toast.className = 'qusa-done-toast';
  toast.setAttribute('data-qusa-skip', '1');
  toast.title = 'Нажми, чтобы скрыть';
  toast.innerHTML = `
    <span class="qusa-done-toast-dot"></span>
    <div class="qusa-done-toast-msg">Агент <b>«${safeName}»</b> закончил работу!</div>
    <div class="qusa-done-toast-bar"></div>
  `;
  const dismiss = () => {
    if (toast.__qusaDismissed) return;
    toast.__qusaDismissed = true;
    toast.classList.remove('show');
    toast.classList.add('leaving');
    setTimeout(() => toast.remove(), 280);
  };
  toast.addEventListener('click', dismiss);
  stack.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(dismiss, 5500);
}

function trackAgentDoneToast(hasHardStopBtn, hasError, composerCard) {
  // Strictly track real wall-clock duration of the composer Stop button (NEVER stray chat spinners or 70ms DOM flickers!)
  const now = Date.now();
  const hasComposer = Boolean(composerCard && composerCard.isConnected && composerCard.getBoundingClientRect().height > 30);
  if (!hasComposer) {
    window.__qusaToastWasWorking = false;
    window.__qusaToastIdleSince = 0;
    return;
  }

  const curTitle = getActiveChatDisplayTitle();

  if (hasHardStopBtn) {
    window.__qusaToastIdleSince = 0;
    if (!window.__qusaToastWasWorking) {
      window.__qusaToastWasWorking = true;
      window.__qusaToastWorkingSince = now;
      window.__qusaToastWorkingTitle = curTitle;
    } else if (curTitle && curTitle !== 'Чат') {
      window.__qusaToastWorkingTitle = curTitle;
    }
  } else if (window.__qusaToastWasWorking) {
    // If user switched to another chat, abort without false firing
    if (
      curTitle && curTitle !== 'Чат' &&
      window.__qusaToastWorkingTitle && window.__qusaToastWorkingTitle !== 'Чат' &&
      curTitle !== window.__qusaToastWorkingTitle
    ) {
      window.__qusaToastWasWorking = false;
      window.__qusaToastIdleSince = 0;
      return;
    }
    // Wait for 1.8s of REAL wall-clock idle time before declaring work finished (eliminates mid-turn tool-call false triggers!)
    if (!window.__qusaToastIdleSince) {
      window.__qusaToastIdleSince = now;
      return;
    }
    if (now - window.__qusaToastIdleSince < 1800) return;

    const workedMs = window.__qusaToastIdleSince - (window.__qusaToastWorkingSince || 0);
    const finalTitle = (curTitle && curTitle !== 'Чат') ? curTitle : (window.__qusaToastWorkingTitle || 'Чат');
    window.__qusaToastWasWorking = false;
    window.__qusaToastWorkingSince = 0;
    window.__qusaToastIdleSince = 0;
    window.__qusaToastWorkingTitle = '';

    // Fire ONLY after >= 2.5s of genuine Stop-button agent work without error
    if (workedMs >= 2500 && !hasError && now - (window.__qusaLastDoneToastAt || 0) > 6000) {
      window.__qusaLastDoneToastAt = now;
      showAgentDoneToast(finalTitle);
      clearPendingErrorRetry();
    }
  }
}

function updateComposerWidgets(cfg) {
  if (document.hidden) return;
  syncImageLightboxEditor();
  syncSubmenuGlassPortals();
  syncActiveCustomLabel(cfg);
  syncNewChatActivityBoard(cfg);
  updateEmptyCapsuleFx(findComposerCard(), cfg);

  // Remove old bottom telemetry bar if it exists so UI stays clean
  const oldBar = document.getElementById('qusa-telemetry-bar');
  if (oldBar) oldBar.remove();

  const hasError = scanAndInjectErrorSolutions();
  if (hasError) {
    rememberChatErrorForRelaunch(cfg);
  }
  const composerCard = findComposerCard();
  let isWorking = false;
  if (composerCard) {
    isWorking = [...composerCard.querySelectorAll(
      '[aria-label*="Stop" i], [aria-label*="Стоп" i], [aria-label*="Cancel" i], [aria-label*="Отмен" i], [aria-label*="Interrupt" i], [aria-label*="Abort" i], button[title*="Stop" i], button[title*="Стоп" i], button[title*="Cancel" i], [data-testid*="stop" i], [data-testid*="cancel" i]'
    )].some((el) => {
      if (el.closest('[data-qusa-skip], #qusa-music-app, #qusa-theme-modal, #qusa-pets-modal, #qusa-work-perm-modal, #qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, #qusa-glass-ctx-menu, [role="dialog"]')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  }

  // Fallback 1: Antigravity's square Stop icon button (<rect> inside <svg>) inside composerCard (even without "Stop" aria-label!)
  if (!isWorking && composerCard) {
    const btns = composerCard.querySelectorAll('button, [role="button"]');
    for (const b of btns) {
      if (b.id && b.id.startsWith('qusa-')) continue;
      if (b.closest('[data-qusa-model-row="1"], #qusa-send-ctx-wrap')) continue;
      const br = b.getBoundingClientRect();
      if (br.width < 22 || br.width > 48 || br.height < 22 || br.height > 48) continue;
      const svg = b.querySelector('svg');
      if (!svg) continue;
      const rects = svg.querySelectorAll('rect');
      const paths = svg.querySelectorAll('path');
      // Stop square icon: single rounded square <rect> (roughly 1:1 aspect) with no arrow/send paths
      if (rects.length === 1 && paths.length === 0) {
        const rw = parseFloat(rects[0].getAttribute('width') || '0');
        const rh = parseFloat(rects[0].getAttribute('height') || '0');
        if (rw >= 6 && rh >= 6 && Math.abs(rw - rh) <= 3) {
          isWorking = true;
          break;
        }
      }
      if (b.querySelector('.animate-spin')) {
        isWorking = true;
        break;
      }
    }
  }

  // Track whether the genuine Stop button inside composerCard is active (used for zero-false-positive Done toast!)
  const hasHardStopBtn = isWorking;

  // Fallback 2: Live spinning indicator or "Thinking / Working for / Работает / Думает / Думаю / Работаю" active status inside main chat pane
  if (!isWorking) {
    const spinners = document.querySelectorAll('.animate-spin, [class*="spinner" i]');
    for (const sp of spinners) {
      if (sp.closest('[data-qusa-skip], #qusa-music-app, #qusa-theme-modal, #qusa-pets-modal, #qusa-work-perm-modal, #qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, [data-qusa-sidebar="1"], [role="dialog"], .qusa-think-tr-btn, aside, nav, header')) continue;
      const r = sp.getBoundingClientRect();
      if (r.width >= 8 && r.width <= 40 && r.height >= 8 && r.height <= 40 && r.left > 140) {
        const spCs = getComputedStyle(sp);
        if (spCs.visibility !== 'hidden' && parseFloat(spCs.opacity || '1') > 0.1 && spCs.animationName && spCs.animationName !== 'none') {
          isWorking = true;
          break;
        }
      }
    }
  }
  if (!isWorking) {
    const statusNodes = document.querySelectorAll('span, div, p');
    for (const el of statusNodes) {
      if (el.children.length > 0) continue;
      if (el.closest('[data-qusa-skip], #qusa-music-app, #qusa-theme-modal, #qusa-pets-modal, #qusa-work-perm-modal, #qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, #qusa-model-status-badge, [data-qusa-sidebar="1"], [role="dialog"], .prose, aside, nav, header, pre, code')) continue;
      const t = (el.textContent || '').trim();
      if (t.length < 5 || t.length > 44) continue;
      if (/^(Thinking\.\.\.|Thinking…|Working\.\.\.|Working…|Думает\.\.\.|Думает…|Думаю\.\.\.|Думаю…|Работаю\.\.\.|Работаю…|Working for \d|Работает \d|Generating\.\.\.|Генерация\.\.\.)/i.test(t)) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.top > 40 && r.bottom < window.innerHeight - 40) {
          isWorking = true;
          break;
        }
      }
    }
  }
  mountCodeWorkSwitcher(cfg);
  syncWorkModeLayout(cfg, composerCard, isWorking);
  syncSidebarChatsByMode(cfg);
  updateComposerPetAndSnow(composerCard, cfg, isWorking, hasError);
  injectMessageLimitUsage(composerCard, cfg, isWorking);
  syncThoughtTranslateButtons(cfg);
  syncSettingsFontPicker(cfg);
  tagScrollToBottomButtons();

  const stateClass = isWorking ? 'working' : (hasError ? 'error' : 'ready');
  const stateLabel = isWorking ? 'Работаю' : (hasError ? 'Ошибка' : 'Готов');
  trackAgentDoneToast(hasHardStopBtn, hasError, composerCard);
  if (cfg.agentTextColor) tagAgentTextBlocks();

  // 1. Live Status Badge next to Model Selector ("Работаю" / "Готов" / "Ошибка")
  const modelBtn = findModelTriggerButton(composerCard);
  let badge = document.getElementById('qusa-model-status-badge');
  if (modelBtn && modelBtn.parentElement && composerCard && composerCard.contains(modelBtn)) {
    const modelParent = modelBtn.parentElement;
    modelParent.setAttribute('data-qusa-model-row', '1');
    if (modelParent.parentElement && modelParent.parentElement !== composerCard) {
      const ppCs = getComputedStyle(modelParent.parentElement);
      if (ppCs.display.includes('flex') && ppCs.flexDirection.includes('column')) {
        modelParent.parentElement.setAttribute('data-qusa-model-row', '1');
      }
    }
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'qusa-model-status-badge';
      badge.setAttribute('data-qusa-skip', '1');
      badge.innerHTML = '<span class="qusa-ms-dot"></span><span class="qusa-ms-text">Готов</span>';
    }
    if (badge.previousElementSibling !== modelBtn) {
      modelParent.insertBefore(badge, modelBtn.nextSibling);
    }
    badge.title = `Статус: ${stateLabel}`;
    const txtEl = badge.querySelector('.qusa-ms-text');
    if (txtEl && txtEl.textContent !== stateLabel) {
      txtEl.textContent = stateLabel;
    }
  } else if (badge && badge.parentElement) {
    // Composer is hidden (e.g. ask_question overlay or login screen) — remove orphaned status badge immediately!
    badge.remove();
  }

  // 2. Native 2.38.0 has its own Context Circle next to Send -> remove our legacy custom context ring & popover!
  const legacyCtxWrap = document.getElementById('qusa-send-ctx-wrap');
  if (legacyCtxWrap) legacyCtxWrap.remove();
  const legacyCtxPop = document.getElementById('qusa-ctx-popover');
  if (legacyCtxPop) legacyCtxPop.remove();

  // 3. Responsive 2-stage status collapse: Full pill ("● Готов") -> Compact circle ("●") when space is tight
  if (badge) {
    let layoutMode = 'full';
    if (composerCard && modelBtn) {
      const cRect = composerCard.getBoundingClientRect();
      const mRect = modelBtn.getBoundingClientRect();
      let rightEdgeX = cRect.right - 140;
      const allBtns = composerCard.querySelectorAll('button, [role="button"]');
      for (const b of allBtns) {
        if (b === modelBtn || b.closest('[data-qusa-model-row="1"]')) continue;
        const br = b.getBoundingClientRect();
        if (br.width > 0 && br.height > 0 && Math.abs(br.top - mRect.top) < 28 && br.left > mRect.right - 4) {
          if (br.left < rightEdgeX) rightEdgeX = br.left;
        }
      }
      const freeGap = rightEdgeX - mRect.right;
      if (freeGap < 112 || cRect.width < 560) {
        layoutMode = 'compact';
      }
    }

    const desiredClass = stateClass + (layoutMode === 'compact' ? ' compact' : '');
    if (badge.className !== desiredClass) {
      badge.className = desiredClass;
    }
  }
}

function renderContextPopover(popover, cfg, precomputedStats) {
  const stats = precomputedStats || computeContextBreakdown(cfg);
  popover.innerHTML = `
    <div class="qusa-cp-title">
      <span>Заполненность контекста</span>
      <span class="qusa-cp-badge">${stats.totalPct}%</span>
    </div>
    ${stats.categories.map((c) => `
      <div class="qusa-cp-row">
        <div class="qusa-cp-row-head">
          <span class="qusa-cp-row-label">
            <span class="qusa-cp-dot" style="background:${c.color};box-shadow:0 0 6px ${c.color}"></span>
            <span>${c.name}</span>
          </span>
          <span class="qusa-cp-row-val">~${c.tokStr} (${c.sharePct}%)</span>
        </div>
        <div class="qusa-cp-track">
          <div class="qusa-cp-fill" style="width:${c.barPct}%;background:${c.color}"></div>
        </div>
      </div>
    `).join('')}
    <div class="qusa-cp-footer">
      <div class="qusa-cp-total-row">
        <span>Всего контекста:</span>
        <span>${stats.totalStr}</span>
      </div>
      <div class="qusa-cp-sub-row">
        <span>${stats.freeStr}</span>
        <span>Ответов в чате: ${stats.turns}</span>
      </div>
    </div>
  `;
}

function installTelemetryBar(cfg) {
  if (window.__qusaTelemetryTimer) return;
  const run = () => updateComposerWidgets(cfg);
  run();
  window.addEventListener('resize', () => {
    if (window.__qusaResizeRaf) cancelAnimationFrame(window.__qusaResizeRaf);
    window.__qusaResizeRaf = requestAnimationFrame(run);
  });
  window.__qusaTelemetryTimer = setInterval(run, 1200);
}

function installMusicIsland() {
  if (window.__qusaMusicIslandInstalled) return;
  window.__qusaMusicIslandInstalled = true;

  const NOTE_SVG = `<svg class="qusa-mp-note" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
  // Soft rounded-corner Apple-Music / SF-Symbols style playback icon shapes (NO box borders!)
  const PREV_SVG = `<svg viewBox="0 0 24 24"><rect x="4" y="5.5" width="2.6" height="13" rx="1.3"/><path d="M19.2 6.4c.6-.35 1.3.08 1.3.78v9.64c0 .7-.7 1.13-1.3.78l-8.4-4.82a.9.9 0 0 1 0-1.56l8.4-4.82z"/></svg>`;
  const NEXT_SVG = `<svg viewBox="0 0 24 24"><rect x="17.4" y="5.5" width="2.6" height="13" rx="1.3"/><path d="M4.8 6.4c-.6-.35-1.3.08-1.3.78v9.64c0 .7.7 1.13 1.3.78l8.4-4.82a.9.9 0 0 0 0-1.56L4.8 6.4z"/></svg>`;
  const PLAY_SVG = `<svg viewBox="0 0 24 24"><path d="M7.6 5.2c-.82-.48-1.85.11-1.85 1.06v11.48c0 .95 1.03 1.54 1.85 1.06l9.95-5.74a1.22 1.22 0 0 0 0-2.12L7.6 5.2z"/></svg>`;
  const PAUSE_SVG = `<svg viewBox="0 0 24 24"><rect x="6" y="4.8" width="4.4" height="14.4" rx="2.2"/><rect x="13.6" y="4.8" width="4.4" height="14.4" rx="2.2"/></svg>`;
  const SHUF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`;
  const REP_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M3 11V9a3.5 3.5 0 0 1 3.5-3.5H21"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v2a3.5 3.5 0 0 1-3.5 3.5H3"/></svg>`;
  const REP1_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M3 11V9a3.5 3.5 0 0 1 3.5-3.5H21"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v2a3.5 3.5 0 0 1-3.5 3.5H3"/><text x="12" y="15.2" text-anchor="middle" fill="currentColor" stroke="none" font-size="9.5" font-weight="800" font-family="system-ui,sans-serif">1</text></svg>`;
  const HEART_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 4.8a5.4 5.4 0 0 0-7.6 0L12 5.6l-.8-.8a5.4 5.4 0 0 0-7.6 7.6l.8.8L12 20.8l7.6-7.6.8-.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>`;
  const HEART_FILL_SVG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 4.8a5.4 5.4 0 0 0-7.6 0L12 5.6l-.8-.8a5.4 5.4 0 0 0-7.6 7.6l.8.8L12 20.8l7.6-7.6.8-.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>`;
  const PLUS_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
  const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  const BAN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>`;
  const EXPAND_SVG = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
  const CHEVRON_DOWN_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  const MIN_SVG = `<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 5h8" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const MAX_SVG = `<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const RESTORE_SVG = `<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="3" width="5.5" height="5.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M3 3V1.5h5.5V7H7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
  const CLOSE_SVG = `<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>`;

  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  };

  // --- 1. Bigger Dynamic Island Capsule (7 real audio bars) ---
  let island = document.getElementById('qusa-music-island');
  if (!island) {
    island = document.createElement('div');
    island.id = 'qusa-music-island';
    island.setAttribute('data-qusa-skip', '1');
    island.innerHTML = `
      <div class="qusa-mi-cover" id="qusa-mi-cover">${NOTE_SVG}</div>
      <div class="qusa-mi-title-wrap" id="qusa-mi-title-wrap">
        <div class="qusa-mi-track" id="qusa-mi-track">
          <span class="qusa-mi-text main" id="qusa-mi-text-main"></span>
        </div>
      </div>
      <div class="qusa-mi-viz" id="qusa-mi-viz" aria-hidden="true">
        <span class="qusa-mi-bar"></span>
        <span class="qusa-mi-bar"></span>
        <span class="qusa-mi-bar"></span>
        <span class="qusa-mi-bar"></span>
        <span class="qusa-mi-bar"></span>
        <span class="qusa-mi-bar"></span>
        <span class="qusa-mi-bar"></span>
      </div>
    `;
    document.body.appendChild(island);
  }

  // --- 2. Morphing Dynamic Island Vertical Card Popover (cover + expanding viz + lyrics + internal controls) ---
  let popover = document.getElementById('qusa-music-popover');
  if (!popover) {
    popover = document.createElement('div');
    popover.id = 'qusa-music-popover';
    popover.setAttribute('data-qusa-skip', '1');
    popover.innerHTML = `
      <div class="qusa-mp-cover-card" id="qusa-mp-cover-card">
        <div id="qusa-mp-cover" style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${NOTE_SVG}</div>
        <div class="qusa-mp-cover-overlay">
          <button type="button" class="qusa-mp-expand-btn" id="qusa-mp-expand" title="Открыть полноэкранный плеер">${EXPAND_SVG}</button>
        </div>
        <button type="button" class="qusa-cover-float-btn left" id="qusa-mp-like" title="Любимые">${HEART_SVG}</button>
        <button type="button" class="qusa-cover-float-btn right" id="qusa-mp-smart" title="В плейлист">${PLUS_SVG}</button>
      </div>
      <div class="qusa-mp-viz" id="qusa-mp-viz" aria-hidden="true">${'<span class="qusa-mp-viz-bar"></span>'.repeat(16)}</div>
      <div class="qusa-mp-lyric-wrap" id="qusa-mp-lyric-wrap">
        <div class="qusa-mp-lyric-line" id="qusa-mp-lyric-line"></div>
      </div>
      <div class="qusa-mp-meta">
        <div class="qusa-mp-title" id="qusa-mp-title">Нет трека</div>
        <div class="qusa-mp-artist-row">
          <div class="qusa-mp-artist" id="qusa-mp-artist"></div>
          <div class="qusa-mp-source" id="qusa-mp-source"></div>
        </div>
      </div>
      <div class="qusa-mp-progress-wrap">
        <div class="qusa-mp-bar-hit" id="qusa-mp-bar-hit">
          <div class="qusa-mp-bar-track"><div class="qusa-mp-bar-fill" id="qusa-mp-bar-fill"></div></div>
        </div>
        <div class="qusa-mp-times">
          <span id="qusa-mp-cur">0:00</span>
          <span id="qusa-mp-dur">0:00</span>
        </div>
      </div>
      <div class="qusa-mp-controls">
        <button type="button" class="qusa-mp-btn qusa-internal-ctrl off" id="qusa-mp-shuf" title="Перемешать">${SHUF_SVG}</button>
        <button type="button" class="qusa-mp-btn" id="qusa-mp-prev" title="Предыдущий трек">${PREV_SVG}</button>
        <button type="button" class="qusa-mp-btn primary" id="qusa-mp-toggle" title="Воспроизвести / Пауза">${PLAY_SVG}</button>
        <button type="button" class="qusa-mp-btn" id="qusa-mp-next" title="Следующий трек">${NEXT_SVG}</button>
        <button type="button" class="qusa-mp-btn qusa-internal-ctrl on" id="qusa-mp-rep" title="Повтор">${REP_SVG}</button>
      </div>
    `;
    document.body.appendChild(popover);
  }

  // --- 3. Apple-Music-Style Fullscreen Lyrics Player ---
  let fs = document.getElementById('qusa-music-fullscreen');
  if (!fs) {
    fs = document.createElement('div');
    fs.id = 'qusa-music-fullscreen';
    fs.setAttribute('data-qusa-skip', '1');
    fs.innerHTML = `
      <div id="qusa-fs-wave-bg">
        <div class="qusa-fs-blob b1"></div>
        <div class="qusa-fs-blob b2"></div>
        <div class="qusa-fs-blob b3"></div>
        <div class="qusa-fs-blob b4"></div>
      </div>
      <div class="qusa-fs-topbar">
        <button type="button" class="qusa-fs-exit-btn" id="qusa-fs-exit" title="Выйти из полноэкранного режима">${CHEVRON_DOWN_SVG}</button>
        <div class="qusa-fs-win-controls">
          <button type="button" class="qusa-fs-wc-btn" id="qusa-fs-wc-min" title="Свернуть">${MIN_SVG}</button>
          <button type="button" class="qusa-fs-wc-btn" id="qusa-fs-wc-max" title="Развернуть">${MAX_SVG}</button>
          <button type="button" class="qusa-fs-wc-btn close" id="qusa-fs-wc-close" title="Закрыть">${CLOSE_SVG}</button>
        </div>
      </div>
      <div class="qusa-fs-stage">
        <div class="qusa-fs-left">
          <div class="qusa-fs-cover">
            <div id="qusa-fs-cover" style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${NOTE_SVG}</div>
            <button type="button" class="qusa-cover-float-btn left" id="qusa-fs-like" title="Любимые">${HEART_SVG}</button>
            <button type="button" class="qusa-cover-float-btn right" id="qusa-fs-smart" title="В плейлист">${PLUS_SVG}</button>
          </div>
          <div class="qusa-fs-info">
            <div class="qusa-fs-title" id="qusa-fs-title">Нет трека</div>
            <div class="qusa-fs-artist" id="qusa-fs-artist"></div>
          </div>
          <div class="qusa-fs-progress-wrap">
            <div class="qusa-fs-bar-hit" id="qusa-fs-bar-hit">
              <div class="qusa-fs-bar-track"><div class="qusa-fs-bar-fill" id="qusa-fs-bar-fill"></div></div>
            </div>
            <div class="qusa-fs-times">
              <span id="qusa-fs-cur">0:00</span>
              <span id="qusa-fs-dur">0:00</span>
            </div>
          </div>
          <div class="qusa-fs-controls">
            <button type="button" class="qusa-fs-ctrl-btn qusa-internal-ctrl off" id="qusa-fs-shuf" title="Перемешать">${SHUF_SVG}</button>
            <button type="button" class="qusa-fs-ctrl-btn" id="qusa-fs-prev" title="Предыдущий трек">${PREV_SVG}</button>
            <button type="button" class="qusa-fs-ctrl-btn primary" id="qusa-fs-toggle" title="Воспроизвести / Пауза">${PLAY_SVG}</button>
            <button type="button" class="qusa-fs-ctrl-btn" id="qusa-fs-next" title="Следующий трек">${NEXT_SVG}</button>
            <button type="button" class="qusa-fs-ctrl-btn qusa-internal-ctrl on" id="qusa-fs-rep" title="Повтор">${REP_SVG}</button>
          </div>
        </div>
        <div class="qusa-fs-right" id="qusa-fs-right">
          <div class="qusa-fs-lyrics-notice" id="qusa-fs-lyrics-notice"></div>
          <div class="qusa-fs-lyrics-scroll" id="qusa-fs-lyrics-scroll"></div>
          <button type="button" id="qusa-fs-resync-btn">↻ Синхронизация</button>
        </div>
      </div>
    `;
    document.body.appendChild(fs);
  }

  let ctxMenu = document.getElementById('qusa-fs-ctx-menu');
  if (!ctxMenu) {
    ctxMenu = document.createElement('div');
    ctxMenu.id = 'qusa-fs-ctx-menu';
    ctxMenu.setAttribute('data-qusa-skip', '1');
    document.body.appendChild(ctxMenu);
  }

  // --- Shared Player, Lyrics, Palette & Real Audio State ---
  let currentState = { hasMedia: false, playing: false, title: '', artist: '', owner: '', thumb: '', position: 0, duration: 0, updatedAtMs: 0, polledAtMs: 0 };
  let lastRenderedIslandText = null;
  let lastRenderedThumb = null;
  let lastTrackKey = '';
  let hdCoverForTrackKey = '';
  let hdCoverDataUrl = '';
  let popoverOpen = false;
  let fullscreenOpen = false;
  let controlLockUntil = 0;

  // Smooth monotonic playback clock so SMTC polling jitter NEVER makes lyrics jump back and forth!
  let smoothPosSec = 0;
  let smoothClockLastMs = performance.now();
  let userManualScroll = false;
  let ignoreScrollEventsUntil = 0;

  // Sync native OS fullscreen (F11) to hide _ □ × window buttons in both normal and music fullscreen modes!
  const syncNativeFullscreenState = async () => {
    let isFs = false;
    try {
      if (window.qusaBridge && typeof window.qusaBridge.isFullScreen === 'function') {
        isFs = Boolean(await window.qusaBridge.isFullScreen());
      } else {
        isFs = window.innerWidth >= window.screen.width - 2 && window.innerHeight >= window.screen.height - 2;
      }
    } catch {
      isFs = window.innerWidth >= window.screen.width - 2 && window.innerHeight >= window.screen.height - 2;
    }
    if (isFs) document.body.setAttribute('data-qusa-native-fs', '1');
    else document.body.removeAttribute('data-qusa-native-fs');
  };
  setTimeout(syncNativeFullscreenState, 400);
  window.addEventListener('resize', () => { syncNativeFullscreenState(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'F11') setTimeout(syncNativeFullscreenState, 120);
  });

  let islandMode = 'title'; // 'title' | 'cd' | 'lyric'
  let islandLyricIdx = -1;
  let islandLyricTrackKey = '';
  let islandScrollOverflow = 0;
  let islandBoxWidth = 164;
  let islandWordEls = [];

  const setIslandWrapWidth = (titleWrap, px) => {
    const clamped = Math.round(Math.max(40, Math.min(276, Number(px) || 72)));
    if (titleWrap.style.width !== `${clamped}px`) {
      titleWrap.style.width = `${clamped}px`;
    }
    islandBoxWidth = clamped;
  };

  const setIslandDisplayText = (text, maxStaticChars) => {
    const clean = String(text || '').trim();
    if (fullscreenOpen || island.classList.contains('compact')) return;
    const key = `title|${clean}|${maxStaticChars}`;
    if (key === lastRenderedIslandText) return;
    const titleWrap = document.getElementById('qusa-mi-title-wrap');
    const track = document.getElementById('qusa-mi-track');
    if (!titleWrap || !track) return;
    lastRenderedIslandText = key;
    islandMode = 'title';
    islandLyricIdx = -1;
    islandScrollOverflow = 0;
    islandWordEls = [];
    titleWrap.classList.remove('lyric-scroll', 'marquee');
    track.style.transform = '';
    track.classList.remove('cd-fade');
    track.innerHTML = '';
    const mainSpan = document.createElement('span');
    mainSpan.className = 'qusa-mi-text main';
    mainSpan.textContent = clean;
    track.appendChild(mainSpan);
    // Measure unscaled layout pixel width and decide marquee by REAL pixel width (never double-scroll short narrow strings!)
    const naturalW = Math.ceil(Math.max(mainSpan.offsetWidth || 0, track.scrollWidth || 0));
    if (naturalW <= 0) {
      lastRenderedIslandText = null;
      return;
    }
    const useMarquee = naturalW > 168 || (clean.length > maxStaticChars && naturalW > 112);
    if (useMarquee) {
      titleWrap.classList.add('marquee');
      const dupSpan = document.createElement('span');
      dupSpan.className = 'qusa-mi-text dup';
      dupSpan.textContent = clean;
      track.appendChild(dupSpan);
      const durSec = Math.max(6.5, Math.min(24, clean.length * 0.30));
      titleWrap.style.setProperty('--qusa-mi-dur', `${durSec.toFixed(1)}s`);
      setIslandWrapWidth(titleWrap, Math.max(118, Math.min(182, naturalW + 14)));
    } else {
      setIslandWrapWidth(titleWrap, Math.max(42, Math.min(272, naturalW + 12)));
    }
  };

  const renderIslandCountdown = (step) => {
    const titleWrap = document.getElementById('qusa-mi-title-wrap');
    const track = document.getElementById('qusa-mi-track');
    if (!titleWrap || !track) return;
    if (islandMode !== 'cd') {
      islandMode = 'cd';
      islandLyricIdx = -1;
      islandScrollOverflow = 0;
      islandWordEls = [];
      lastRenderedIslandText = 'cd';
      titleWrap.classList.remove('marquee', 'lyric-scroll');
      track.style.transform = '';
      track.classList.add('cd-fade');
      track.innerHTML = '<span class="qusa-mi-cd-wrap"><span class="qusa-mi-cd-num" data-cd="3">3</span><span class="qusa-mi-cd-dot">·</span><span class="qusa-mi-cd-num" data-cd="2">2</span><span class="qusa-mi-cd-dot">·</span><span class="qusa-mi-cd-num" data-cd="1">1</span></span>';
      setIslandWrapWidth(titleWrap, 72);
      requestAnimationFrame(() => {
        track.classList.remove('cd-fade');
      });
    }
    track.querySelectorAll('.qusa-mi-cd-num').forEach((sp) => {
      const n = parseInt(sp.getAttribute('data-cd'), 10);
      sp.classList.toggle('lit', n === step);
      sp.classList.toggle('done', n > step);
    });
  };

  const renderIslandSyncedLyric = (ln, idx, curSec) => {
    if (fullscreenOpen || island.classList.contains('compact')) return;
    const titleWrap = document.getElementById('qusa-mi-title-wrap');
    const track = document.getElementById('qusa-mi-track');
    if (!titleWrap || !track || !ln) return;

    // Rebuild word spans & smoothly resize Dynamic Island capsule when active lyric line changes
    if (islandMode !== 'lyric' || islandLyricIdx !== idx || islandLyricTrackKey !== lyricsState.trackKey) {
      islandMode = 'lyric';
      islandLyricIdx = idx;
      islandLyricTrackKey = lyricsState.trackKey;
      lastRenderedIslandText = `lyric|${lyricsState.trackKey}|${idx}`;
      titleWrap.classList.remove('marquee', 'lyric-scroll');
      track.style.transition = 'none';
      track.style.transform = 'translate3d(0px, 0, 0)';
      track.classList.add('cd-fade');
      track.innerHTML = '';

      const words = (ln.words && ln.words.length > 0)
        ? ln.words
        : String(ln.text || '').trim().split(/\s+/).filter(Boolean).map((w) => ({ text: w, time: null }));

      islandWordEls = [];
      for (let wi = 0; wi < words.length; wi++) {
        const sp = document.createElement('span');
        sp.className = 'qusa-mi-word';
        sp.textContent = words[wi].text;
        track.appendChild(sp);
        islandWordEls.push(sp);
      }

      const rawW = Math.ceil(track.scrollWidth || 0);
      if (rawW <= 0) {
        islandLyricIdx = -1;
        return;
      }
      const needsScroll = rawW > 240;
      titleWrap.classList.toggle('lyric-scroll', needsScroll);
      if (needsScroll) {
        const paddedFullW = Math.ceil(track.scrollWidth || (rawW + 36));
        const targetBoxW = Math.max(182, Math.min(246, rawW));
        setIslandWrapWidth(titleWrap, targetBoxW);
        islandScrollOverflow = Math.max(0, paddedFullW - targetBoxW);
      } else {
        setIslandWrapWidth(titleWrap, Math.max(46, Math.min(272, rawW + 12)));
        islandScrollOverflow = 0;
      }

      requestAnimationFrame(() => {
        track.style.transition = '';
        track.classList.remove('cd-fade');
      });
    }

    // Live word-by-word highlight + real playback-synced horizontal glide across the active lyric line!
    const words = (ln.words && ln.words.length > 0)
      ? ln.words
      : String(ln.text || '').trim().split(/\s+/).filter(Boolean).map((w) => ({ text: w, time: null }));
    const lineStart = Number(ln.time) || 0;
    const lineEnd = Math.max(lineStart + 0.65, Number(ln.endTime) || (lineStart + 3.5));
    const lineSpan = lineEnd - lineStart;
    const progress = Math.max(0, Math.min(1, (curSec - lineStart) / lineSpan));
    const hasWordTimes = words.some((w) => typeof w.time === 'number');
    let curWordIdx = 0;
    if (hasWordTimes) {
      for (let wi = 0; wi < words.length; wi++) {
        if (curSec >= (words[wi].time || lineStart)) curWordIdx = wi;
      }
    } else if (words.length > 0) {
      curWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));
    }
    for (let wi = 0; wi < islandWordEls.length; wi++) {
      islandWordEls[wi].classList.toggle('lit', wi <= curWordIdx);
      islandWordEls[wi].classList.toggle('cur', wi === curWordIdx);
    }

    if (islandScrollOverflow > 0) {
      const linearT = Math.max(0, Math.min(1, (progress - 0.08) / 0.84));
      const timeShift = linearT * islandScrollOverflow;
      const curEl = islandWordEls[curWordIdx];
      let targetShift = timeShift;
      if (curEl) {
        const wordCenter = curEl.offsetLeft + curEl.offsetWidth * 0.5;
        const wordShift = Math.max(0, Math.min(islandScrollOverflow, wordCenter - islandBoxWidth * 0.48));
        targetShift = timeShift * 0.62 + wordShift * 0.38;
      }
      track.style.transform = `translate3d(-${targetShift.toFixed(1)}px, 0, 0)`;
    } else {
      track.style.transform = 'translate3d(0px, 0, 0)';
    }
  };

  let miniLyricTimer = null;
  let miniLyricMode = 'none'; // 'none' | 'cd' | 'line' | 'dots'
  const syncMiniLyricWrapHeight = () => {
    const miniWrap = document.getElementById('qusa-mp-lyric-wrap');
    const miniLine = document.getElementById('qusa-mp-lyric-line');
    if (!miniWrap || !miniLine) return;
    if (!miniWrap.classList.contains('has-lyric')) {
      miniWrap.style.height = '0px';
      return;
    }
    const measured = Math.ceil(miniLine.scrollHeight || 0);
    const targetH = Math.min(64, Math.max(22, measured + 4));
    miniWrap.style.height = `${targetH}px`;
  };

  window.__qusaRefreshMusicIslandText = () => {
    lastRenderedIslandText = null;
    islandMode = 'title';
    islandLyricIdx = -1;
    if (!currentState.hasMedia) return;
    const cfgNow = loadConfig();
    if (!cfgNow.islandLyricsEnabled || !lyricsState.synced) {
      setIslandDisplayText(currentState.title || currentState.artist, 10);
    }
  };

  let lyricsState = {
    trackKey: '',
    loading: false,
    synced: false,
    lines: [], // { time: sec | null, endTime: sec | null, text: string, words: [{ text, time }] }
    notice: '',
    activeIdx: -1,
    lastMiniLine: '',
  };

  let coverPalette = [
    [30, 64, 175],
    [14, 165, 233],
    [88, 28, 135],
    [15, 23, 42],
  ];

  // --- Real WASAPI Loopback Audio Visualizer Engine (auto-gesture retry + zero-gain sink + live signal watchdog) ---
  const audioViz = {
    starting: false,
    active: false,
    needsGesture: false,
    lastTryAt: 0,
    lastSignalAt: 0,
    stream: null,
    ctx: null,
    src: null,
    analyser: null,
    zeroGain: null,
    freqData: null,
    barsSmooth: [0, 0, 0, 0, 0, 0, 0],
    energy: { bass: 0, mid: 0, high: 0, overall: 0 },
  };
  window.__qusaAudioEnergy = audioViz.energy;

  const ensureRealAudioVisualizer = async (fromGesture = false) => {
    if (audioViz.active) {
      if (audioViz.ctx && audioViz.ctx.state === 'suspended') {
        audioViz.ctx.resume().catch(() => {});
      }
      return;
    }
    if (audioViz.starting) return;
    if (!fromGesture && audioViz.needsGesture) return;
    const now = Date.now();
    if (!fromGesture && now - audioViz.lastTryAt < 4000) return;
    if (!navigator.mediaDevices) return;

    audioViz.starting = true;
    audioViz.lastTryAt = now;
    try {
      let stream = null;
      // 1. Try Electron desktop loopback via getUserMedia first (works WITHOUT user gesture!)
      if (typeof navigator.mediaDevices.getUserMedia === 'function') {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { mandatory: { chromeMediaSource: 'desktop' } },
            video: { mandatory: { chromeMediaSource: 'desktop', maxWidth: 16, maxHeight: 16, maxFrameRate: 1 } },
          });
        } catch {}
      }
      // 2. Fallback to getDisplayMedia (uses our main-process setDisplayMediaRequestHandler with audio: 'loopback')
      if (!stream && typeof navigator.mediaDevices.getDisplayMedia === 'function') {
        try {
          stream = await navigator.mediaDevices.getDisplayMedia({
            audio: true,
            video: { width: { ideal: 16, max: 32 }, height: { ideal: 16, max: 32 }, frameRate: { ideal: 1, max: 2 } },
          });
        } catch {}
      }
      if (!stream) {
        audioViz.needsGesture = true;
        audioViz.starting = false;
        return;
      }
      const audioTracks = stream.getAudioTracks();
      if (!audioTracks || audioTracks.length === 0) {
        try { stream.getTracks().forEach((t) => t.stop()); } catch {}
        audioViz.needsGesture = true;
        audioViz.starting = false;
        return;
      }
      // Keep the tiny 16x16@1fps video track disabled (not stopped) so Chromium never tears down WASAPI loopback!
      try { stream.getVideoTracks().forEach((t) => { t.enabled = false; }); } catch {}

      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC();
      if (ac.state === 'suspended') {
        ac.resume().catch(() => {});
      }
      const src = ac.createMediaStreamSource(new MediaStream(audioTracks));
      const analyser = ac.createAnalyser();
      analyser.fftSize = 256;
      analyser.minDecibels = -74;
      analyser.maxDecibels = -16;
      analyser.smoothingTimeConstant = 0.78;
      // Connect through a silent 0-gain sink to ac.destination so Chromium ALWAYS pumps audio samples through AnalyserNode!
      const zeroGain = ac.createGain();
      zeroGain.gain.value = 0;
      src.connect(analyser);
      analyser.connect(zeroGain);
      zeroGain.connect(ac.destination);

      audioViz.stream = stream;
      audioViz.ctx = ac;
      audioViz.src = src;
      audioViz.analyser = analyser;
      audioViz.zeroGain = zeroGain;
      audioViz.freqData = new Uint8Array(analyser.frequencyBinCount);
      audioViz.active = true;
      audioViz.needsGesture = false;
      audioViz.lastSignalAt = performance.now();

      audioTracks[0].addEventListener('ended', () => {
        audioViz.active = false;
        audioViz.needsGesture = false;
        island.classList.remove('real-viz');
      });
    } catch {
      audioViz.needsGesture = true;
      island.classList.remove('real-viz');
    } finally {
      audioViz.starting = false;
    }
  };

  // Unlock AudioContext or retry WASAPI loopback automatically on user interaction
  const onVizUserGesture = () => {
    if (audioViz.active && audioViz.ctx && audioViz.ctx.state === 'suspended') {
      audioViz.ctx.resume().catch(() => {});
    } else if (!audioViz.active && currentState.hasMedia && currentState.playing) {
      ensureRealAudioVisualizer(true);
    }
  };
  document.addEventListener('pointerdown', onVizUserGesture, { passive: true });
  document.addEventListener('keydown', onVizUserGesture, { passive: true });

  // --- Extract 4 Vibrant Colors from Album Cover & push directly to GPU Wave CSS Vars ---
  const applyWavePaletteCss = (pal) => {
    const bg = document.getElementById('qusa-fs-wave-bg');
    if (!bg || !pal || pal.length < 4) return;
    const [c0, c1, c2, c3] = pal;
    bg.style.setProperty('--qusa-fs-base', `rgb(${Math.round(c3[0] * 0.26)}, ${Math.round(c3[1] * 0.26)}, ${Math.round(c3[2] * 0.32)})`);
    bg.style.setProperty('--qusa-fs-c0', `rgba(${c0[0]}, ${c0[1]}, ${c0[2]}, 0.78)`);
    bg.style.setProperty('--qusa-fs-c0-mid', `rgba(${c0[0]}, ${c0[1]}, ${c0[2]}, 0.30)`);
    bg.style.setProperty('--qusa-fs-c1', `rgba(${c1[0]}, ${c1[1]}, ${c1[2]}, 0.72)`);
    bg.style.setProperty('--qusa-fs-c1-mid', `rgba(${c1[0]}, ${c1[1]}, ${c1[2]}, 0.26)`);
    bg.style.setProperty('--qusa-fs-c2', `rgba(${c2[0]}, ${c2[1]}, ${c2[2]}, 0.68)`);
    bg.style.setProperty('--qusa-fs-c2-mid', `rgba(${c2[0]}, ${c2[1]}, ${c2[2]}, 0.24)`);
    bg.style.setProperty('--qusa-fs-c3', `rgba(${c3[0]}, ${c3[1]}, ${c3[2]}, 0.60)`);
    bg.style.setProperty('--qusa-fs-c3-mid', `rgba(${c3[0]}, ${c3[1]}, ${c3[2]}, 0.20)`);
  };

  const extractCoverPalette = (dataUrl) => {
    if (!dataUrl) {
      coverPalette = [[30, 64, 175], [14, 165, 233], [88, 28, 135], [15, 23, 42]];
      applyWavePaletteCss(coverPalette);
      return;
    }
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = 24;
        c.height = 24;
        const ctx = c.getContext('2d');
        ctx.drawImage(im, 0, 0, 24, 24);
        const d = ctx.getImageData(0, 0, 24, 24).data;
        const buckets = [];
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const max = Math.max(r, g, b), min = Math.min(r, g, b);
          const lum = (r * 0.299 + g * 0.587 + b * 0.114);
          if (lum < 18 || lum > 245) continue;
          const sat = max === 0 ? 0 : (max - min) / max;
          const score = sat * 2.2 + (1 - Math.abs(lum - 125) / 130);
          buckets.push({ r, g, b, score });
        }
        buckets.sort((a, b) => b.score - a.score);
        const picked = [];
        for (const p of buckets) {
          if (picked.length >= 4) break;
          const tooClose = picked.some((q) => Math.hypot(p.r - q[0], p.g - q[1], p.b - q[2]) < 52);
          if (!tooClose) picked.push([p.r, p.g, p.b]);
        }
        while (picked.length < 4) {
          const base = picked[0] || [45, 95, 210];
          const shift = picked.length * 28;
          picked.push([
            Math.max(18, Math.min(235, base[0] + (picked.length % 2 ? shift : -shift))),
            Math.max(18, Math.min(235, base[1] + shift * 0.5)),
            Math.max(24, Math.min(240, base[2] + (picked.length % 2 ? -shift * 0.4 : shift))),
          ]);
        }
        coverPalette = picked;
        applyWavePaletteCss(coverPalette);
      } catch {}
    };
    im.src = dataUrl;
  };

  // --- Parse Synced LRC (and Enhanced LRC word tags) / Plain Lyrics ---
  const parseLyricsPayload = (res) => {
    if (!res || !res.ok) {
      return { synced: false, lines: [], notice: 'Текст песни не найден' };
    }
    if (res.instrumental && !res.syncedLyrics && !res.plainLyrics) {
      return { synced: false, lines: [], notice: 'Инструментальный трек' };
    }
    if (res.synced && res.syncedLyrics) {
      const rawLines = res.syncedLyrics.split(/\r?\n/);
      const parsed = [];
      for (const raw of rawLines) {
        const tagMatches = [...raw.matchAll(/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g)];
        if (tagMatches.length === 0) continue;
        const body = raw.replace(/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g, '').trim();
        if (!body) continue;
        for (const m of tagMatches) {
          const mm = parseInt(m[1], 10) || 0;
          const ss = parseInt(m[2], 10) || 0;
          const fracStr = (m[3] || '0').padEnd(3, '0').slice(0, 3);
          const time = mm * 60 + ss + parseInt(fracStr, 10) / 1000;

          // Support Enhanced LRC word timestamps: <mm:ss.xx> word
          const wordMatches = [...body.matchAll(/<(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?>\s*([^<]+)/g)];
          let words = [];
          let cleanText = body;
          if (wordMatches.length > 0) {
            words = wordMatches.map((wm) => {
              const wt = (parseInt(wm[1], 10) || 0) * 60 + (parseInt(wm[2], 10) || 0) + parseInt((wm[3] || '0').padEnd(3, '0').slice(0, 3), 10) / 1000;
              return { time: wt, text: wm[4].trim() };
            }).filter((w) => w.text);
            cleanText = words.map((w) => w.text).join(' ');
          } else {
            cleanText = body.replace(/<\d{1,2}:\d{2}(?:\.\d{1,3})?>/g, '').trim();
            words = cleanText.split(/\s+/).filter(Boolean).map((w) => ({ time: null, text: w }));
          }
          parsed.push({ time, endTime: null, text: cleanText, words });
        }
      }
      parsed.sort((a, b) => a.time - b.time);
      for (let i = 0; i < parsed.length; i++) {
        parsed[i].endTime = i + 1 < parsed.length ? parsed[i + 1].time : (parsed[i].time + 5);
      }
      if (parsed.length > 0) {
        return { synced: true, lines: parsed, notice: '' };
      }
    }
    if (res.plainLyrics) {
      const plain = res.plainLyrics.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (plain.length > 0) {
        return {
          synced: false,
          lines: plain.map((text) => ({ time: null, endTime: null, text, words: [] })),
          notice: 'Синхронизация текста недоступна',
        };
      }
    }
    return { synced: false, lines: [], notice: 'Текст песни не найден' };
  };

  const getCurrentPlaybackTime = () => {
    if (window.__qusaInternalMusic && typeof window.__qusaInternalMusic.getCurrentTime === 'function' && window.__qusaInternalMusic.isActive()) {
      const live = Number(window.__qusaInternalMusic.getCurrentTime());
      if (Number.isFinite(live) && live >= 0) {
        smoothPosSec = live;
        return live;
      }
    }
    const dur = Number(currentState.duration) || 0;
    return dur > 0 ? Math.max(0, Math.min(dur, smoothPosSec)) : Math.max(0, smoothPosSec);
  };

  const syncSmoothClockFromServer = (state, forceSnap) => {
    const base = Number(state.position) || 0;
    const dur = Number(state.duration) || 0;
    let serverEst = base;
    if (state.playing) {
      const ref = state.updatedAtMs > 0 ? state.updatedAtMs : (state.polledAtMs || Date.now());
      const delta = Math.max(0, (Date.now() - ref) / 1000);
      serverEst = base + Math.min(delta, dur > 0 ? dur : 600);
    }
    if (dur > 0) serverEst = Math.min(dur, serverEst);
    const diff = serverEst - smoothPosSec;
    if (forceSnap || !state.playing || Math.abs(diff) > 1.85) {
      smoothPosSec = serverEst;
    } else if (diff > 0.15) {
      // Gently catch up forward without ever jerking backward across a lyric line!
      smoothPosSec += diff * 0.28;
    } else if (diff < -0.95) {
      smoothPosSec += diff * 0.14;
    }
  };

  const getLyricsCfg = () => {
    const c = loadConfig();
    return {
      mode: c.lyricsMode === 'words' ? 'words' : 'lines',
      hidden: Boolean(c.lyricsHidden),
      islandLyrics: Boolean(c.islandLyricsEnabled),
    };
  };

  const saveLyricsCfg = (patch) => {
    const c = loadConfig();
    Object.assign(c, patch);
    saveConfig(c);
  };

  const setManualScrollMode = (isManual) => {
    userManualScroll = Boolean(isManual) && lyricsState.synced;
    const btn = document.getElementById('qusa-fs-resync-btn');
    if (btn) btn.classList.toggle('visible', userManualScroll);
  };

  const renderFullscreenLyricsDOM = () => {
    const scrollEl = document.getElementById('qusa-fs-lyrics-scroll');
    const noticeEl = document.getElementById('qusa-fs-lyrics-notice');
    if (!scrollEl || !noticeEl) return;

    const { mode, hidden } = getLyricsCfg();
    fs.classList.toggle('lyrics-hidden', hidden);
    setManualScrollMode(false);

    if (lyricsState.loading) {
      noticeEl.textContent = 'Ищу текст песни…';
      noticeEl.classList.add('visible');
      scrollEl.innerHTML = '';
      return;
    }

    if (lyricsState.notice) {
      noticeEl.textContent = lyricsState.notice;
      noticeEl.classList.add('visible');
    } else {
      noticeEl.textContent = '';
      noticeEl.classList.remove('visible');
    }

    scrollEl.innerHTML = '';
    lyricsState.activeIdx = -1;

    // Pre-vocal "3 2 1" countdown element right above the first lyric line!
    if (lyricsState.synced && lyricsState.lines.length > 0) {
      const cd = document.createElement('div');
      cd.id = 'qusa-fs-countdown';
      cd.className = 'qusa-fs-countdown';
      cd.innerHTML = '<span class="qusa-fs-cd-num" data-cd="3">3</span><span class="qusa-fs-cd-num" data-cd="2">2</span><span class="qusa-fs-cd-num" data-cd="1">1</span>';
      scrollEl.appendChild(cd);
    }

    const formatLyricParensHtml = (raw) => {
      const escaped = String(raw || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return escaped.replace(/(\([^()]*\)|\[[^\[\]]*\])/g, '<span class="qusa-lyric-paren">$1</span>');
    };

    for (let i = 0; i < lyricsState.lines.length; i++) {
      const ln = lyricsState.lines[i];
      const row = document.createElement('div');
      row.className = 'qusa-fs-lyric-row' + (lyricsState.synced ? '' : ' unsynced');
      row.setAttribute('data-idx', String(i));
      if (lyricsState.synced && mode === 'words' && ln.words && ln.words.length > 0) {
        let pDepth = 0;
        let bDepth = 0;
        row.innerHTML = ln.words.map((w, wi) => {
          const wt = String(w.text || '');
          const opens = (wt.match(/\(/g) || []).length;
          const closes = (wt.match(/\)/g) || []).length;
          const bOpens = (wt.match(/\[/g) || []).length;
          const bCloses = (wt.match(/\]/g) || []).length;
          const startsInside = pDepth > 0 || bDepth > 0;
          const fullyParen = startsInside || ((wt.startsWith('(') || wt.startsWith('[')) && (opens > closes || bOpens > bCloses || wt.endsWith(')') || wt.endsWith(']')));
          pDepth = Math.max(0, pDepth + opens - closes);
          bDepth = Math.max(0, bDepth + bOpens - bCloses);
          const innerHtml = fullyParen
            ? wt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            : formatLyricParensHtml(wt);
          return `<span class="qusa-fs-word${fullyParen ? ' qusa-fs-word-paren' : ''}" data-widx="${wi}">${innerHtml}</span>`;
        }).join('');
      } else {
        row.innerHTML = formatLyricParensHtml(ln.text);
      }
      if (lyricsState.synced && typeof ln.time === 'number') {
        row.addEventListener('click', (ev) => {
          ev.stopPropagation();
          setManualScrollMode(false);
          seekToSeconds(ln.time);
        });
      }
      scrollEl.appendChild(row);
    }
  };

  const loadLyricsForTrack = async (title, artist, duration, trackKey) => {
    lyricsState = { trackKey, loading: true, synced: false, lines: [], notice: '', activeIdx: -1, lastMiniLine: '' };
    islandLyricIdx = -1;
    islandMode = 'title';
    miniLyricMode = 'none';
    clearTimeout(miniLyricTimer);
    const miniWrap = document.getElementById('qusa-mp-lyric-wrap');
    if (miniWrap) {
      miniWrap.classList.remove('has-lyric');
      miniWrap.style.height = '0px';
    }
    renderFullscreenLyricsDOM();
    if (!window.qusaBridge || typeof window.qusaBridge.getLyrics !== 'function') {
      lyricsState.loading = false;
      lyricsState.notice = 'Текст песни недоступен';
      renderFullscreenLyricsDOM();
      return;
    }
    try {
      const res = await window.qusaBridge.getLyrics({ title, artist, duration });
      if (lyricsState.trackKey !== trackKey) return;
      const parsed = parseLyricsPayload(res);
      lyricsState.loading = false;
      lyricsState.synced = parsed.synced;
      lyricsState.lines = parsed.lines;
      lyricsState.notice = parsed.notice;
      renderFullscreenLyricsDOM();
    } catch {
      if (lyricsState.trackKey !== trackKey) return;
      lyricsState.loading = false;
      lyricsState.notice = 'Текст песни не найден';
      renderFullscreenLyricsDOM();
    }
  };

  // Smooth spring scroll helper for fullscreen lyrics (never fights user wheel/touch scroll!)
  let springScrollRaf = null;
  let manualScrollLockedUntil = 0;
  const springScrollTo = (container, rawTargetTop) => {
    if (userManualScroll || performance.now() < manualScrollLockedUntil) return;
    if (springScrollRaf) cancelAnimationFrame(springScrollRaf);
    const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
    const targetTop = Math.max(0, Math.min(maxTop, rawTargetTop));
    let vel = 0;
    const stiffness = 0.088;
    const damping = 0.72;
    const step = () => {
      if (userManualScroll || performance.now() < manualScrollLockedUntil) {
        springScrollRaf = null;
        return;
      }
      ignoreScrollEventsUntil = performance.now() + 90;
      const cur = container.scrollTop;
      const diff = targetTop - cur;
      vel = (vel + diff * stiffness) * damping;
      container.scrollTop = cur + vel;
      if (Math.abs(diff) > 0.7 || Math.abs(vel) > 0.4) {
        springScrollRaf = requestAnimationFrame(step);
      } else {
        container.scrollTop = targetTop;
        springScrollRaf = null;
      }
    };
    springScrollRaf = requestAnimationFrame(step);
  };

  // Manual lyric scroll detection on the ENTIRE right lyrics panel (wheel/touch/pointerdown never blocked!)
  const lyricsRightEl = fs.querySelector('.qusa-fs-right');
  const lyricsScrollEl = document.getElementById('qusa-fs-lyrics-scroll');
  if (lyricsRightEl && lyricsScrollEl) {
    const onUserScrollIntent = (e) => {
      if (!fullscreenOpen) return;
      manualScrollLockedUntil = performance.now() + 900;
      if (springScrollRaf) {
        cancelAnimationFrame(springScrollRaf);
        springScrollRaf = null;
      }
      if (lyricsState.synced) setManualScrollMode(true);
      // If wheel happened over padding/notice inside .qusa-fs-right outside the scroll box, forward delta cleanly!
      if (e && e.type === 'wheel' && e.target && !lyricsScrollEl.contains(e.target) && typeof e.deltaY === 'number') {
        lyricsScrollEl.scrollTop += e.deltaY;
      }
    };
    lyricsRightEl.addEventListener('wheel', onUserScrollIntent, { passive: true });
    lyricsRightEl.addEventListener('touchstart', onUserScrollIntent, { passive: true });
    lyricsRightEl.addEventListener('touchmove', onUserScrollIntent, { passive: true });
    lyricsScrollEl.addEventListener('pointerdown', onUserScrollIntent, { passive: true });
  }
  document.getElementById('qusa-fs-resync-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setManualScrollMode(false);
    const sc = document.getElementById('qusa-fs-lyrics-scroll');
    if (sc && lyricsState.activeIdx >= 0) {
      const activeRowEl = sc.querySelector(`.qusa-fs-lyric-row[data-idx="${lyricsState.activeIdx}"]`);
      if (activeRowEl) {
        const targetTop = Math.max(0, activeRowEl.offsetTop - sc.clientHeight * 0.36 + activeRowEl.offsetHeight / 2);
        springScrollTo(sc, targetTop);
      }
    } else if (sc) {
      springScrollTo(sc, 0);
    }
  });

  // Subtle audio-reactive scale pulse on the GPU-composited wave container (zero canvas redraw overhead!)
  let lastWavePulseAt = 0;
  const renderFluidWaveFrame = (now) => {
    if (!fullscreenOpen || now - lastWavePulseAt < 50) return;
    lastWavePulseAt = now;
    const bg = document.getElementById('qusa-fs-wave-bg');
    if (!bg) return;
    const scale = 1 + (audioViz.energy.bass || 0) * 0.045;
    bg.style.transform = `scale(${scale.toFixed(4)})`;
  };

  // --- Lightweight Animation Loop (Real Audio Bars @ 30fps + Expanded Island 16-Bar Viz + GPU-Only Beat Cover Pulse + Smooth Clock + Zero-Lag Lyrics) ---
  try {
    const initBp = loadConfig().coverBeatPulse !== false;
    window.__qusaBeatPulseEnabled = initBp;
    document.body.setAttribute('data-qusa-beat-pulse', initBp ? '1' : '0');
  } catch {}
  const cachedBarEls = [...island.querySelectorAll('.qusa-mi-bar')];
  const cachedMpBarEls = [...popover.querySelectorAll('.qusa-mp-viz-bar')];
  const miCoverEl = island.querySelector('.qusa-mi-cover');
  const mpCoverCardEl = popover.querySelector('.qusa-mp-cover-card');
  const fsCoverEl = fs.querySelector('.qusa-fs-cover');
  const resetBeatCovers = () => {
    if (miCoverEl && miCoverEl.style.transform) miCoverEl.style.transform = '';
    if (mpCoverCardEl && mpCoverCardEl.style.transform) mpCoverCardEl.style.transform = '';
    if (fsCoverEl && fsCoverEl.style.transform) fsCoverEl.style.transform = '';
    const qmaCov = document.getElementById('qma-p-cover-wrap');
    if (qmaCov && qmaCov.style.transform) qmaCov.style.transform = '';
    const qmaCap = document.querySelector('#qusa-music-capsule .qma-cap-art');
    if (qmaCap && qmaCap.style.transform) qmaCap.style.transform = '';
  };
  window.__qusaResetBeatCovers = resetBeatCovers;
  let lastVizPaintAt = 0;
  let lastProgressPaintAt = 0;
  let lastPlayingForPop = null;
  let beatScaleSmooth = 0;
  let beatWasNonOne = false;
  const masterTick = (now) => {
    requestAnimationFrame(masterTick);
    const dtSec = Math.min(0.15, Math.max(0, (now - smoothClockLastMs) / 1000));
    smoothClockLastMs = now;

    if (document.hidden || !currentState.hasMedia) {
      if (beatWasNonOne) {
        beatScaleSmooth = 0;
        beatWasNonOne = false;
        resetBeatCovers();
      }
      return;
    }
    const isPlayingNow = Boolean(currentState.playing);
    if (isPlayingNow !== lastPlayingForPop) {
      lastPlayingForPop = isPlayingNow;
      popover.classList.toggle('playing', isPlayingNow);
      if (!isPlayingNow && beatWasNonOne) {
        beatScaleSmooth = 0;
        beatWasNonOne = false;
        resetBeatCovers();
      }
    }

    // Advance monotonic playback clock smoothly when playing (respects Slowed/Speed Up rate!)
    if (currentState.playing) {
      const rate = Number(currentState.playbackRate) || 1.0;
      smoothPosSec += dtSec * rate;
      const dur = Number(currentState.duration) || 0;
      if (dur > 0 && smoothPosSec > dur) smoothPosSec = dur;
    }

    // 1. Real Audio Visualizer FFT -> 7 Island Bars + Audio Energy (30 FPS, supports both internal Music App FFT & WASAPI loopback!)
    const internalSpec = (currentState.playing && window.__qusaInternalMusic && typeof window.__qusaInternalMusic.getSpectrum === 'function' && window.__qusaInternalMusic.isActive())
      ? window.__qusaInternalMusic.getSpectrum()
      : null;
    if ((internalSpec || (audioViz.active && audioViz.analyser && audioViz.freqData) || beatWasNonOne) && now - lastVizPaintAt >= 32) {
      lastVizPaintAt = now;
      if (currentState.playing) {
        let data = internalSpec;
        if (!data) {
          if (audioViz.ctx && audioViz.ctx.state === 'suspended') {
            audioViz.ctx.resume().catch(() => {});
          }
          audioViz.analyser.getByteFrequencyData(audioViz.freqData);
          data = audioViz.freqData;
        }
        let maxBin = 0;
        for (let k = 1; k < 72 && k < data.length; k++) {
          if (data[k] > maxBin) maxBin = data[k];
        }
        if (maxBin > 0) {
          audioViz.lastSignalAt = now;
          if (!island.classList.contains('real-viz')) island.classList.add('real-viz');
        } else if (now - audioViz.lastSignalAt > 3000) {
          // If system audio loopback is muted/stalled for >3s while playing, fall back to smooth CSS visualizer so bars stay alive!
          if (island.classList.contains('real-viz')) {
            island.classList.remove('real-viz');
            for (let b = 0; b < 7; b++) {
              if (cachedBarEls[b]) cachedBarEls[b].style.height = '';
            }
          }
        }
        if (island.classList.contains('real-viz')) {
          const bands = [[1, 3], [3, 6], [6, 11], [11, 18], [18, 28], [28, 44], [44, 72]];
          let bassSum = 0, midSum = 0, highSum = 0;
          for (let b = 0; b < 7; b++) {
            const [s, e] = bands[b];
            let sum = 0;
            for (let k = s; k < e && k < data.length; k++) sum += data[k];
            const avg = sum / Math.max(1, e - s) / 255;
            // Noise-floor gate + convex dynamic curve: quiet passages stay low & gentle, drops/beats pop strongly!
            const gated = Math.max(0, (avg - 0.16) / 0.84);
            const dynamic = Math.min(1, Math.pow(gated, 1.75));
            audioViz.barsSmooth[b] = audioViz.barsSmooth[b] * 0.62 + dynamic * 0.38;
            const px = 3 + audioViz.barsSmooth[b] * 14;
            if (!fullscreenOpen && cachedBarEls[b]) cachedBarEls[b].style.height = `${px.toFixed(1)}px`;
            if (b <= 1) bassSum += audioViz.barsSmooth[b];
            else if (b <= 4) midSum += audioViz.barsSmooth[b];
            else highSum += audioViz.barsSmooth[b];
          }
          audioViz.energy.bass = bassSum / 2;
          audioViz.energy.mid = midSum / 3;
          audioViz.energy.high = highSum / 2;
          audioViz.energy.overall = (bassSum + midSum + highSum) / 7;

          // Expanded Island 16-bar live FFT visualizer right under the cover!
          if (popoverOpen && cachedMpBarEls.length === 16) {
            for (let m = 0; m < 16; m++) {
              const binIdx = 1 + m * 2;
              const raw = Math.min(1, (data[Math.min(data.length - 1, binIdx)] || 0) / 255);
              const hPx = 3 + Math.pow(raw, 1.35) * 19;
              cachedMpBarEls[m].style.height = `${hPx.toFixed(1)}px`;
            }
          }
        }
      } else {
        if (popoverOpen && cachedMpBarEls.length === 16) {
          for (let m = 0; m < 16; m++) cachedMpBarEls[m].style.height = '3px';
        }
        audioViz.energy.bass *= 0.88;
        audioViz.energy.mid *= 0.88;
        audioViz.energy.high *= 0.88;
        audioViz.energy.overall *= 0.88;
      }

      // GPU-only beat-reactive album cover pulse (direct scale3d on ONLY visible covers — ZERO document-wide style recalc!)
      const beatEnabled = window.__qusaBeatPulseEnabled !== false;
      if (beatEnabled && currentState.playing) {
        const bass = Math.max(0, Math.min(1, audioViz.energy.bass || 0));
        const kick = Math.pow(bass, 1.15);
        beatScaleSmooth = beatScaleSmooth * 0.42 + kick * 0.58;
        const sMain = (1 + beatScaleSmooth * 0.068).toFixed(4);
        const sSmall = (1 + beatScaleSmooth * 0.105).toFixed(4);
        const tfMain = `scale3d(${sMain},${sMain},1)`;
        const tfSmall = `scale3d(${sSmall},${sSmall},1)`;
        if (fullscreenOpen) {
          if (fsCoverEl) fsCoverEl.style.transform = tfMain;
          if (miCoverEl && miCoverEl.style.transform) miCoverEl.style.transform = '';
          if (mpCoverCardEl && mpCoverCardEl.style.transform) mpCoverCardEl.style.transform = '';
        } else if (popoverOpen) {
          if (mpCoverCardEl) mpCoverCardEl.style.transform = tfMain;
          if (miCoverEl && miCoverEl.style.transform) miCoverEl.style.transform = '';
          if (fsCoverEl && fsCoverEl.style.transform) fsCoverEl.style.transform = '';
        } else {
          if (miCoverEl) miCoverEl.style.transform = tfSmall;
          if (mpCoverCardEl && mpCoverCardEl.style.transform) mpCoverCardEl.style.transform = '';
          if (fsCoverEl && fsCoverEl.style.transform) fsCoverEl.style.transform = '';
        }
        const musicAppEl = document.getElementById('qusa-music-app');
        if (musicAppEl && musicAppEl.classList.contains('open')) {
          const qmaCov = document.getElementById('qma-p-cover-wrap');
          if (qmaCov) qmaCov.style.transform = tfMain;
          const qmaCap = document.getElementById('qusa-music-capsule');
          if (qmaCap && qmaCap.classList.contains('visible')) {
            const qmaCapArt = qmaCap.querySelector('.qma-cap-art');
            if (qmaCapArt) qmaCapArt.style.transform = tfSmall;
          }
        }
        beatWasNonOne = true;
      } else if (beatWasNonOne) {
        beatScaleSmooth = 0;
        beatWasNonOne = false;
        resetBeatCovers();
      }
    }

    // 2. Fluid Cover-Color Wave Canvas when Fullscreen is open
    if (fullscreenOpen) {
      renderFluidWaveFrame(now);
    }

    // 3. Progress Bar + Synced Lyrics + "3 2 1" Countdown + Island Lyrics (~14fps, reads config ONLY inside throttle!)
    if (now - lastProgressPaintAt > 70) {
      lastProgressPaintAt = now;
      const { mode, islandLyrics } = getLyricsCfg();
      const needLyricsTick = popoverOpen || fullscreenOpen || (islandLyrics && lyricsState.synced);
      if (needLyricsTick) {
        const curSec = getCurrentPlaybackTime();
      const durSec = Number(currentState.duration) || 0;
      const pct = durSec > 0 ? Math.max(0, Math.min(100, (curSec / durSec) * 100)) : 0;

      if (popoverOpen) {
        const mpFill = document.getElementById('qusa-mp-bar-fill');
        const mpCur = document.getElementById('qusa-mp-cur');
        const mpDur = document.getElementById('qusa-mp-dur');
        if (mpFill) mpFill.style.width = `${pct.toFixed(2)}%`;
        if (mpCur) mpCur.textContent = fmtTime(curSec);
        if (mpDur) mpDur.textContent = durSec > 0 ? fmtTime(durSec) : '--:--';
      }
      if (fullscreenOpen) {
        const fsFill = document.getElementById('qusa-fs-bar-fill');
        const fsCur = document.getElementById('qusa-fs-cur');
        const fsDur = document.getElementById('qusa-fs-dur');
        if (fsFill) fsFill.style.width = `${pct.toFixed(2)}%`;
        if (fsCur) fsCur.textContent = fmtTime(curSec);
        if (fsDur) fsDur.textContent = durSec > 0 ? fmtTime(durSec) : '--:--';
      }

      // Synced lyrics + "3 2 1" pre-vocal countdown (+0.22s visual lead so lyrics hit right on vocal attack!)
      if (lyricsState.synced && lyricsState.lines.length > 0) {
        const lyricSec = curSec + 0.22;
        const firstTime = lyricsState.lines[0].time;
        let idx = -1;
        for (let i = 0; i < lyricsState.lines.length; i++) {
          if (lyricSec >= lyricsState.lines[i].time) idx = i;
          else break;
        }

        // Determine "3 2 1" pre-vocal countdown (smoothly fades in 3.5s before first line, smoothly fades out as line 1 begins!)
        let countdownStep = 0; // 3, 2, 1, or 0 (none)
        if (idx === -1 && firstTime >= 1.5) {
          const rem = firstTime - curSec;
          if (rem > 0 && rem <= 3.5) {
            countdownStep = rem > 2.25 ? 3 : (rem > 1.15 ? 2 : 1);
          }
        }

        // Update Collapsed Island Lyrics: real word-by-word highlight + playback-synced horizontal glide + smooth capsule expansion!
        if (islandLyrics) {
          if (countdownStep > 0) {
            renderIslandCountdown(countdownStep);
          } else if (idx >= 0) {
            renderIslandSyncedLyric(lyricsState.lines[idx], idx, curSec);
          } else {
            setIslandDisplayText(currentState.title || currentState.artist, 10);
          }
        }

        // Update Mini Card Player lyric line (wraps onto 1-3 lines, smoothly expands/contracts popover height + smooth 3 2 1 fade!)
        if (popoverOpen) {
          const miniWrap = document.getElementById('qusa-mp-lyric-wrap');
          const miniLine = document.getElementById('qusa-mp-lyric-line');
          if (miniWrap && miniLine) {
            if (countdownStep > 0) {
              miniWrap.classList.add('has-lyric');
              if (miniLyricMode !== 'cd') {
                miniLyricMode = 'cd';
                lyricsState.lastMiniLine = '__cd__';
                clearTimeout(miniLyricTimer);
                miniLine.classList.add('entering');
                miniLyricTimer = setTimeout(() => {
                  miniLine.classList.add('is-countdown');
                  miniLine.innerHTML = '<span class="qusa-mp-cd-num" data-cd="3">3</span><span class="qusa-mp-cd-num" data-cd="2">2</span><span class="qusa-mp-cd-num" data-cd="1">1</span>';
                  miniLine.querySelectorAll('.qusa-mp-cd-num').forEach((sp) => {
                    const n = parseInt(sp.getAttribute('data-cd'), 10);
                    sp.classList.toggle('lit', n === countdownStep);
                    sp.classList.toggle('done', n > countdownStep);
                  });
                  syncMiniLyricWrapHeight();
                  requestAnimationFrame(() => miniLine.classList.remove('entering'));
                }, 95);
              } else {
                miniLine.querySelectorAll('.qusa-mp-cd-num').forEach((sp) => {
                  const n = parseInt(sp.getAttribute('data-cd'), 10);
                  sp.classList.toggle('lit', n === countdownStep);
                  sp.classList.toggle('done', n > countdownStep);
                });
              }
            } else if (idx >= 0) {
              const lineText = lyricsState.lines[idx].text;
              miniWrap.classList.add('has-lyric');
              if (miniLyricMode !== 'line' || lineText !== lyricsState.lastMiniLine) {
                miniLyricMode = 'line';
                lyricsState.lastMiniLine = lineText;
                clearTimeout(miniLyricTimer);
                miniLine.classList.add('entering');
                miniLyricTimer = setTimeout(() => {
                  miniLine.classList.remove('is-countdown');
                  miniLine.innerHTML = String(lineText || '')
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/(\([^()]*\)|\[[^\[\]]*\])/g, '<span class="qusa-lyric-paren">$1</span>');
                  syncMiniLyricWrapHeight();
                  requestAnimationFrame(() => miniLine.classList.remove('entering'));
                }, 95);
              }
            } else {
              if (miniLyricMode !== 'none') {
                miniLyricMode = 'none';
                lyricsState.lastMiniLine = '';
                clearTimeout(miniLyricTimer);
                miniLine.classList.add('entering');
                miniWrap.classList.remove('has-lyric');
                miniWrap.style.height = '0px';
              }
            }
          }
        }

        // Update Fullscreen Lyrics rows, "3 2 1" countdown above line 1, cascade spring motion & word-by-word lift!
        if (fullscreenOpen) {
          const scrollEl = document.getElementById('qusa-fs-lyrics-scroll');
          const cdEl = document.getElementById('qusa-fs-countdown');
          if (cdEl) {
            cdEl.classList.toggle('visible', countdownStep > 0);
            if (countdownStep > 0) {
              cdEl.querySelectorAll('.qusa-fs-cd-num').forEach((sp) => {
                const n = parseInt(sp.getAttribute('data-cd'), 10);
                sp.classList.toggle('lit', n === countdownStep);
                sp.classList.toggle('done', n > countdownStep);
              });
            }
          }
          if (scrollEl) {
            if (idx !== lyricsState.activeIdx) {
              lyricsState.activeIdx = idx;
              const rows = scrollEl.querySelectorAll('.qusa-fs-lyric-row');
              let activeRowEl = null;
              rows.forEach((rEl, rIdx) => {
                const dist = idx >= 0 ? Math.abs(rIdx - idx) : rIdx;
                // Staggered Apple-Music-style cascade delay & subtle directional drift for ALL neighboring rows!
                const delayMs = Math.min(260, dist * 34);
                const driftY = idx < 0 ? 4 : (rIdx < idx ? -Math.min(12, dist * 3) : (rIdx > idx ? Math.min(12, dist * 3) : 0));
                rEl.style.setProperty('--qusa-ly-delay', `${delayMs}ms`);
                rEl.style.setProperty('--qusa-ly-y', `${driftY}px`);
                rEl.classList.toggle('active', rIdx === idx);
                rEl.classList.toggle('past', idx >= 0 && rIdx < idx);
                if (rIdx === idx) activeRowEl = rEl;
              });
              if (!userManualScroll && activeRowEl) {
                const targetTop = Math.max(0, activeRowEl.offsetTop - scrollEl.clientHeight * 0.36 + activeRowEl.offsetHeight / 2);
                springScrollTo(scrollEl, targetTop);
              }
            }

            if (mode === 'words' && idx >= 0) {
              const ln = lyricsState.lines[idx];
              const rowEl = scrollEl.querySelector(`.qusa-fs-lyric-row[data-idx="${idx}"]`);
              if (rowEl && ln && ln.words && ln.words.length > 0) {
                const wordEls = rowEl.querySelectorAll('.qusa-fs-word');
                const lineStart = ln.time;
                const lineEnd = Math.max(lineStart + 0.6, ln.endTime || (lineStart + 3.5));
                const lineSpan = lineEnd - lineStart;
                const progress = Math.max(0, Math.min(1, (curSec - lineStart) / lineSpan));
                const hasWordTimes = ln.words.some((w) => typeof w.time === 'number');
                let curWordIdx = -1;
                if (hasWordTimes) {
                  for (let wi = 0; wi < ln.words.length; wi++) {
                    if (curSec >= (ln.words[wi].time || lineStart)) curWordIdx = wi;
                  }
                } else {
                  curWordIdx = Math.min(ln.words.length - 1, Math.floor(progress * ln.words.length));
                }
                wordEls.forEach((we, wi) => {
                  we.classList.toggle('lit', wi <= curWordIdx);
                  we.classList.toggle('current', wi === curWordIdx);
                });
              }
            }
          }
        }
      }
      }
    }
  };
  requestAnimationFrame(masterTick);

  // --- Fullscreen Open / Close + Inactivity Auto-Hide + Right-Click Context Menu ---
  let idleTimer = null;
  const resetFsIdle = () => {
    if (!fullscreenOpen) return;
    fs.classList.remove('fs-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (fullscreenOpen && !ctxMenu.classList.contains('open')) {
        fs.classList.add('fs-idle');
      }
    }, 2800);
  };

  const closeCtxMenu = () => {
    ctxMenu.classList.remove('open');
  };

  const setPopoverOpen = (next) => {
    popoverOpen = Boolean(next) && Boolean(currentState.hasMedia) && !fullscreenOpen;
    popover.classList.toggle('open', popoverOpen);
    island.classList.toggle('morphed-open', popoverOpen);
    if (popoverOpen) {
      requestAnimationFrame(() => syncMiniLyricWrapHeight());
    }
  };

  const syncFsMaxIcon = async () => {
    const maxBtn = document.getElementById('qusa-fs-wc-max');
    if (!maxBtn || !window.electronNative || !window.electronNative.isMaximized) return;
    try {
      const isMax = await window.electronNative.isMaximized();
      maxBtn.innerHTML = isMax ? RESTORE_SVG : MAX_SVG;
      maxBtn.title = isMax ? 'Восстановить' : 'Развернуть';
    } catch {}
  };

  const setFullscreenOpen = (next) => {
    const wasOpen = fullscreenOpen;
    fullscreenOpen = Boolean(next) && Boolean(currentState.hasMedia);
    fs.classList.toggle('open', fullscreenOpen);
    if (fullscreenOpen) {
      document.body.setAttribute('data-qusa-music-fs', '1');
      setPopoverOpen(false);
      syncFsMaxIcon();
      renderFullscreenLyricsDOM();
      resetFsIdle();
    } else {
      document.body.removeAttribute('data-qusa-music-fs');
      fs.classList.remove('fs-idle');
      clearTimeout(idleTimer);
      closeCtxMenu();
      if (wasOpen && typeof window.__qusaRefreshMusicIslandText === 'function') {
        requestAnimationFrame(() => window.__qusaRefreshMusicIslandText());
      }
    }
  };

  fs.addEventListener('mousemove', resetFsIdle);
  fs.addEventListener('mousedown', resetFsIdle);
  fs.addEventListener('wheel', resetFsIdle, { passive: true });
  fs.addEventListener('contextmenu', (e) => {
    if (!fullscreenOpen) return;
    e.preventDefault();
    e.stopPropagation();
    resetFsIdle();
    const { mode, hidden } = getLyricsCfg();
    ctxMenu.innerHTML = `
      <button type="button" class="qusa-fs-ctx-item" data-act="mode-lines">
        <span>Режим: По строчкам</span>
        <span>${mode === 'lines' ? '✓' : ''}</span>
      </button>
      <button type="button" class="qusa-fs-ctx-item" data-act="mode-words">
        <span>Режим: По словам</span>
        <span>${mode === 'words' ? '✓' : ''}</span>
      </button>
      <div class="qusa-fs-ctx-sep"></div>
      <button type="button" class="qusa-fs-ctx-item" data-act="toggle-lyrics">
        <span>${hidden ? 'Показать текст песни' : 'Скрыть текст песни'}</span>
        <span>${hidden ? '👁' : ''}</span>
      </button>
    `;
    ctxMenu.querySelectorAll('.qusa-fs-ctx-item').forEach((b) => {
      b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const act = b.getAttribute('data-act');
        if (act === 'mode-lines') saveLyricsCfg({ lyricsMode: 'lines', lyricsHidden: false });
        else if (act === 'mode-words') saveLyricsCfg({ lyricsMode: 'words', lyricsHidden: false });
        else if (act === 'toggle-lyrics') saveLyricsCfg({ lyricsHidden: !getLyricsCfg().hidden });
        closeCtxMenu();
        renderFullscreenLyricsDOM();
      });
    });
    ctxMenu.classList.add('open');
    const mw = ctxMenu.offsetWidth || 215;
    const mh = ctxMenu.offsetHeight || 120;
    const lx = Math.min(window.innerWidth - mw - 10, Math.max(10, e.clientX));
    const ly = Math.min(window.innerHeight - mh - 10, Math.max(10, e.clientY));
    ctxMenu.style.left = `${Math.round(lx)}px`;
    ctxMenu.style.top = `${Math.round(ly)}px`;
  });

  // --- Layout & Positioning for Bigger Island ---
  const updateMusicIslandLayout = () => {
    if (!island) return;
    const winW = window.innerWidth || 1280;
    const centerX = winW / 2;
    let leftBarrier = 0;
    let rightBarrier = winW;

    const wc = document.getElementById('qusa-win-controls');
    if (wc) {
      const r = wc.getBoundingClientRect();
      if (r.width > 0 && r.left > centerX) rightBarrier = Math.min(rightBarrier, r.left);
    }

    const topItems = document.querySelectorAll('header button, header a, [role="menubar"] > *, [role="menuitem"], [class*="titlebar"] button, [class*="TitleBar"] button, [class*="menubar"] button, [class*="MenuBar"] button, [class*="menubar"] [role="button"]');
    for (const el of topItems) {
      if (el.closest('#qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen')) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0 || r.top > 38 || r.bottom < 2) continue;
      if (r.right <= centerX + 10) {
        if (r.right > leftBarrier) leftBarrier = r.right;
      } else if (r.left >= centerX - 10) {
        if (r.left < rightBarrier) rightBarrier = r.left;
      }
    }
    if (leftBarrier < 40) {
      document.querySelectorAll('div, span, button').forEach((el) => {
        if (el.children.length > 0 || el.closest('#qusa-music-island, #qusa-music-popover, #qusa-music-fullscreen, [data-qusa-sidebar="1"]')) return;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0 || r.top > 30 || r.bottom > 38 || r.right > centerX) return;
        const t = (el.textContent || '').trim();
        if (/^(Antigravity|Проекты|Вид|Окно|Workspaces?|Projects?|View|Window|File|Edit|Help)$/i.test(t)) {
          if (r.right > leftBarrier) leftBarrier = r.right;
        }
      });
    }

    const halfNeeded = 136;
    const tight = winW < 800 || (leftBarrier > centerX - halfNeeded) || (rightBarrier < centerX + halfNeeded);
    const wasCompact = island.classList.contains('compact');
    island.classList.toggle('compact', tight);
    if (wasCompact && !tight && typeof window.__qusaRefreshMusicIslandText === 'function') {
      requestAnimationFrame(() => window.__qusaRefreshMusicIslandText());
    }

    const popW = 296;
    if (tight) {
      const baseLeft = leftBarrier > 30 ? Math.round(leftBarrier + 10) : 210;
      const compactLeft = Math.max(10, Math.min(Math.round(rightBarrier - 38), baseLeft));
      island.style.left = `${compactLeft}px`;
      island.style.top = '3px';
      popover.style.top = '3px';
      const clampedPopLeft = Math.max(popW / 2 + 10, Math.min(winW - popW / 2 - 10, compactLeft + 15));
      popover.style.left = `${Math.round(clampedPopLeft)}px`;
    } else {
      island.style.left = '50%';
      island.style.top = '3px';
      popover.style.top = '3px';
      const clampedLeft = Math.max(popW / 2 + 10, Math.min(winW - popW / 2 - 10, centerX));
      popover.style.left = `${Math.round(clampedLeft)}px`;
    }
  };

  // --- Render Live State ---
  const renderState = (state) => {
    const wasPlaying = Boolean(currentState.playing);
    currentState = state && typeof state === 'object'
      ? {
          hasMedia: Boolean(state.hasMedia && (state.title || state.artist)),
          isInternal: Boolean(state.isInternal),
          playing: Boolean(state.playing),
          title: String(state.title || '').trim(),
          artist: String(state.artist || '').trim(),
          owner: String(state.owner || '').trim(),
          thumb: String(state.thumb || ''),
          position: Number(state.position) || 0,
          duration: Number(state.duration) || 0,
          playbackRate: Number(state.playbackRate) || 1.0,
          liked: Boolean(state.liked),
          shuffle: Boolean(state.shuffle),
          repeatMode: String(state.repeatMode || 'ALL'),
          smartMode: String(state.smartMode || 'dislike'),
          inPlaylist: Boolean(state.inPlaylist),
          playlistName: String(state.playlistName || ''),
          updatedAtMs: Number(state.updatedAtMs) || 0,
          polledAtMs: Number(state.polledAtMs) || Date.now(),
        }
      : { hasMedia: false, isInternal: false, playing: false, title: '', artist: '', owner: '', thumb: '', position: 0, duration: 0, playbackRate: 1.0, liked: false, shuffle: false, repeatMode: 'ALL', smartMode: 'dislike', inPlaylist: false, playlistName: '', updatedAtMs: 0, polledAtMs: Date.now() };

    if (!currentState.hasMedia) {
      island.classList.remove('visible', 'playing', 'paused', 'real-viz');
      setPopoverOpen(false);
      setFullscreenOpen(false);
      // Release loopback capture stream & AudioContext cleanly when media stops
      if (audioViz.active || audioViz.stream || audioViz.ctx) {
        try { if (audioViz.stream) audioViz.stream.getTracks().forEach((t) => t.stop()); } catch {}
        try { if (audioViz.ctx && audioViz.ctx.state !== 'closed') audioViz.ctx.close(); } catch {}
        audioViz.stream = null;
        audioViz.ctx = null;
        audioViz.src = null;
        audioViz.analyser = null;
        audioViz.zeroGain = null;
        audioViz.active = false;
      }
      return;
    }

    if (currentState.playing && !wasPlaying) {
      audioViz.lastSignalAt = performance.now();
    }
    if (currentState.playing && !audioViz.active) {
      ensureRealAudioVisualizer(false);
    }

    island.classList.add('visible');
    island.classList.toggle('playing', currentState.playing);
    island.classList.toggle('paused', !currentState.playing);
    fs.classList.toggle('paused', !currentState.playing);

    const displayTitle = currentState.title || currentState.artist;
    island.title = currentState.artist ? `${displayTitle} — ${currentState.artist}` : displayTitle;

    const applyCoverImages = (srcUrl, isHdUpgrade) => {
      if (srcUrl === lastRenderedThumb) return;
      lastRenderedThumb = srcUrl;
      extractCoverPalette(srcUrl);
      const smallCover = document.getElementById('qusa-mi-cover');
      const cardCover = document.getElementById('qusa-mp-cover');
      const fsCover = document.getElementById('qusa-fs-cover');
      const setCoverImg = (el) => {
        if (!el) return;
        if (srcUrl) {
          if (isHdUpgrade && el.querySelector('img')) {
            const img = document.createElement('img');
            img.src = srcUrl;
            img.alt = '';
            img.className = 'qusa-cover-hd-fade';
            el.appendChild(img);
            setTimeout(() => {
              const imgs = el.querySelectorAll('img');
              for (let i = 0; i < imgs.length - 1; i++) imgs[i].remove();
              img.classList.remove('qusa-cover-hd-fade');
            }, 460);
          } else {
            el.innerHTML = '';
            const img = document.createElement('img');
            img.src = srcUrl;
            img.alt = '';
            el.appendChild(img);
          }
        } else {
          el.innerHTML = NOTE_SVG;
        }
      };
      setCoverImg(smallCover);
      setCoverImg(cardCover);
      setCoverImg(fsCover);
    };

    // Fetch lyrics & snap smooth playback clock when track changes + strict 1000x1000 HD cover upgrade (Deezer/iTunes strict match ONLY!)
    const trackKey = `${currentState.artist}|${currentState.title}`;
    const isNewTrack = trackKey !== lastTrackKey;
    syncSmoothClockFromServer(currentState, isNewTrack);
    if (isNewTrack) {
      lastTrackKey = trackKey;
      hdCoverForTrackKey = '';
      hdCoverDataUrl = '';
      loadLyricsForTrack(currentState.title, currentState.artist, currentState.duration, trackKey);
      if (window.qusaBridge && typeof window.qusaBridge.getHdCover === 'function' && currentState.title) {
        window.qusaBridge.getHdCover({ title: currentState.title, artist: currentState.artist }).then((res) => {
          if (lastTrackKey === trackKey && res && res.ok && res.dataUrl) {
            hdCoverForTrackKey = trackKey;
            hdCoverDataUrl = res.dataUrl;
            applyCoverImages(res.dataUrl, true);
          }
        }).catch(() => {});
      }
    }

    const activeCoverSrc = (hdCoverForTrackKey === trackKey && hdCoverDataUrl) ? hdCoverDataUrl : currentState.thumb;
    applyCoverImages(activeCoverSrc, false);

    // Update island title & marquee (> 10 chars always scrolls smoothly unless Island Lyrics mode is driving text!)
    const { islandLyrics } = getLyricsCfg();
    if (!islandLyrics || !lyricsState.synced) {
      setIslandDisplayText(displayTitle, 10);
    }

    // Sync Card Popover + Fullscreen metadata & Play/Pause buttons
    const setMorphIcon = (el, key, svg) => {
      if (!el) return;
      const prev = el.getAttribute('data-qico');
      if (prev === key) return;
      el.setAttribute('data-qico', key);
      el.innerHTML = prev ? `<span class="qusa-btn-morph">${svg}</span>` : svg;
    };

    const mpTitle = document.getElementById('qusa-mp-title');
    const mpArtist = document.getElementById('qusa-mp-artist');
    const mpSource = document.getElementById('qusa-mp-source');
    const mpToggle = document.getElementById('qusa-mp-toggle');
    if (mpTitle) mpTitle.textContent = displayTitle;
    if (mpArtist) mpArtist.textContent = currentState.artist || 'Неизвестный исполнитель';
    if (mpSource) mpSource.textContent = currentState.owner || (currentState.playing ? 'Играет' : 'Пауза');
    setMorphIcon(mpToggle, currentState.playing ? 'pause' : 'play', currentState.playing ? PAUSE_SVG : PLAY_SVG);

    const fsTitle = document.getElementById('qusa-fs-title');
    const fsArtist = document.getElementById('qusa-fs-artist');
    const fsToggle = document.getElementById('qusa-fs-toggle');
    if (fsTitle) fsTitle.textContent = displayTitle;
    if (fsArtist) fsArtist.textContent = currentState.artist || 'Неизвестный исполнитель';
    setMorphIcon(fsToggle, currentState.playing ? 'pause' : 'play', currentState.playing ? PAUSE_SVG : PLAY_SVG);

    // Sync internal Antigravity Music controls (Shuffle, Repeat, Cover Heart & Smart Plus/Dislike) in Expanded Island & Fullscreen!
    const isInt = Boolean(currentState.isInternal);
    popover.classList.toggle('is-internal', isInt);
    fs.classList.toggle('is-internal', isInt);
    if (isInt) {
      const repM = currentState.repeatMode || 'ALL';
      const repSvg = repM === 'ONE' ? REP1_SVG : REP_SVG;
      const smartKey = `${currentState.smartMode}|${currentState.inPlaylist ? 1 : 0}`;
      const smartIcon = currentState.smartMode === 'dislike' ? BAN_SVG : (currentState.inPlaylist ? CHECK_SVG : PLUS_SVG);
      const smartTitle = currentState.smartMode === 'dislike'
        ? 'Не интересно'
        : (currentState.smartMode === 'single'
          ? (currentState.inPlaylist ? `В плейлисте «${currentState.playlistName}»` : `Добавить в «${currentState.playlistName}»`)
          : 'Выбрать плейлисты');
      for (const pref of ['mp', 'fs']) {
        const lkBtn = document.getElementById(`qusa-${pref}-like`);
        if (lkBtn) {
          lkBtn.classList.toggle('liked', currentState.liked);
          setMorphIcon(lkBtn, currentState.liked ? 'liked' : 'unliked', currentState.liked ? HEART_FILL_SVG : HEART_SVG);
        }
        const smBtn = document.getElementById(`qusa-${pref}-smart`);
        if (smBtn) {
          smBtn.classList.toggle('in-pl', currentState.smartMode !== 'dislike' && currentState.inPlaylist);
          smBtn.classList.toggle('dislike', currentState.smartMode === 'dislike');
          setMorphIcon(smBtn, smartKey, smartIcon);
          smBtn.title = smartTitle;
        }
        const shBtn = document.getElementById(`qusa-${pref}-shuf`);
        if (shBtn) {
          shBtn.classList.toggle('shuf-on', currentState.shuffle);
          shBtn.classList.toggle('off', !currentState.shuffle);
          setMorphIcon(shBtn, currentState.shuffle ? 'on' : 'off', SHUF_SVG);
          shBtn.title = `Перемешать: ${currentState.shuffle ? 'Вкл' : 'Выкл'}`;
        }
        const rpBtn = document.getElementById(`qusa-${pref}-rep`);
        if (rpBtn) {
          setMorphIcon(rpBtn, repM, repSvg);
          rpBtn.classList.toggle('off', repM === 'OFF');
          rpBtn.classList.toggle('on', repM !== 'OFF');
          rpBtn.title = `Повтор: ${repM === 'OFF' ? 'Выкл' : (repM === 'ONE' ? 'Один трек' : 'Альбом / Очередь')}`;
        }
      }
    }

    updateMusicIslandLayout();
  };

  // --- Controls & Seek Handlers ---
  const sendControl = async (action) => {
    if (window.__qusaInternalMusic && window.__qusaInternalMusic.isActive()) {
      const nextSt = window.__qusaInternalMusic.control(action);
      if (nextSt) renderState(nextSt);
      return;
    }
    if (!window.qusaBridge || typeof window.qusaBridge.mediaControl !== 'function') return;
    controlLockUntil = Date.now() + 900;
    if (action === 'toggle') {
      renderState({ ...currentState, playing: !currentState.playing, position: getCurrentPlaybackTime(), updatedAtMs: Date.now(), polledAtMs: Date.now() });
    }
    try {
      const nextState = await window.qusaBridge.mediaControl(action);
      if (nextState) renderState(nextState);
    } catch {}
  };

  const seekToSeconds = async (sec) => {
    const dur = Number(currentState.duration) || 0;
    const clamped = dur > 0 ? Math.max(0, Math.min(dur, sec)) : Math.max(0, sec);
    currentState.position = clamped;
    currentState.updatedAtMs = Date.now();
    currentState.polledAtMs = Date.now();
    smoothPosSec = clamped;
    if (window.__qusaInternalMusic && window.__qusaInternalMusic.isActive()) {
      const nextSt = window.__qusaInternalMusic.seek(clamped);
      if (nextSt) renderState(nextSt);
      return;
    }
    if (!window.qusaBridge || typeof window.qusaBridge.mediaSeek !== 'function') return;
    controlLockUntil = Date.now() + 900;
    try {
      const nextState = await window.qusaBridge.mediaSeek(clamped);
      if (nextState) renderState(nextState);
    } catch {}
  };

  const bindProgressBarSeek = (hitEl) => {
    if (!hitEl) return;
    hitEl.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const dur = Number(currentState.duration) || 0;
      if (dur <= 0) return;
      const r = hitEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
      seekToSeconds(ratio * dur);
    });
  };
  bindProgressBarSeek(document.getElementById('qusa-mp-bar-hit'));
  bindProgressBarSeek(document.getElementById('qusa-fs-bar-hit'));

  island.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    ensureRealAudioVisualizer(true);
    setPopoverOpen(!popoverOpen);
  });
  popover.addEventListener('click', (e) => e.stopPropagation());

  document.getElementById('qusa-mp-cover-card')?.addEventListener('click', (e) => {
    if (e.target.closest('.qusa-cover-float-btn')) return;
    e.preventDefault();
    e.stopPropagation();
    ensureRealAudioVisualizer(true);
    setFullscreenOpen(true);
  });
  document.getElementById('qusa-mp-expand')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    ensureRealAudioVisualizer(true);
    setFullscreenOpen(true);
  });
  document.getElementById('qusa-fs-exit')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFullscreenOpen(false);
  });

  // Fullscreen Window Controls (_ □ ×)
  document.getElementById('qusa-fs-wc-min')?.addEventListener('click', () => {
    try { window.electronNative && window.electronNative.minimize(); } catch {}
  });
  document.getElementById('qusa-fs-wc-max')?.addEventListener('click', async () => {
    try {
      if (!window.electronNative) return;
      const isMax = await window.electronNative.isMaximized();
      if (isMax) await window.electronNative.unmaximize();
      else await window.electronNative.maximize();
      setTimeout(syncFsMaxIcon, 80);
    } catch {}
  });
  document.getElementById('qusa-fs-wc-close')?.addEventListener('click', () => {
    try { window.electronNative && window.electronNative.close(); } catch {}
  });

  // Playback buttons (both Card & Fullscreen)
  const bindCtrl = (id, act) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      sendControl(act);
    });
  };
  bindCtrl('qusa-mp-prev', 'prev');
  bindCtrl('qusa-mp-toggle', 'toggle');
  bindCtrl('qusa-mp-next', 'next');
  bindCtrl('qusa-mp-shuf', 'shuffle');
  bindCtrl('qusa-mp-rep', 'repeat');
  bindCtrl('qusa-mp-like', 'like');
  bindCtrl('qusa-mp-smart', 'smart-pl');
  bindCtrl('qusa-fs-prev', 'prev');
  bindCtrl('qusa-fs-toggle', 'toggle');
  bindCtrl('qusa-fs-next', 'next');
  bindCtrl('qusa-fs-shuf', 'shuffle');
  bindCtrl('qusa-fs-rep', 'repeat');
  bindCtrl('qusa-fs-like', 'like');
  bindCtrl('qusa-fs-smart', 'smart-pl');

  document.addEventListener('click', (e) => {
    if (ctxMenu.classList.contains('open') && (!e.target || !e.target.closest || !e.target.closest('#qusa-fs-ctx-menu'))) {
      closeCtxMenu();
    }
    if (!popoverOpen) return;
    if (e.target && e.target.closest && e.target.closest('#qusa-music-island, #qusa-music-popover')) return;
    setPopoverOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (ctxMenu.classList.contains('open')) { closeCtxMenu(); return; }
      if (fullscreenOpen) { setFullscreenOpen(false); return; }
      if (popoverOpen) setPopoverOpen(false);
    } else if (fullscreenOpen) {
      resetFsIdle();
    }
  });

  window.addEventListener('resize', () => {
    if (window.__qusaMusicResizeRaf) cancelAnimationFrame(window.__qusaMusicResizeRaf);
    window.__qusaMusicResizeRaf = requestAnimationFrame(() => {
      updateMusicIslandLayout();
      if (fullscreenOpen) syncFsMaxIcon();
    });
  });

  const poll = async () => {
    if (document.hidden) return;
    if (window.__qusaInternalMusic && window.__qusaInternalMusic.isActive()) {
      const internalSt = window.__qusaInternalMusic.getState();
      if (internalSt) {
        renderState(internalSt);
        return;
      }
    }
    if (Date.now() < controlLockUntil) return;
    if (!window.qusaBridge || typeof window.qusaBridge.getMediaState !== 'function') return;
    try {
      const st = await window.qusaBridge.getMediaState();
      if (Date.now() >= controlLockUntil) {
        renderState(st);
      }
    } catch {}
  };

  window.__qusaSyncIslandFromInternal = () => {
    try {
      if (window.__qusaInternalMusic && window.__qusaInternalMusic.isActive()) {
        const st = window.__qusaInternalMusic.getState();
        if (st) renderState(st);
      }
    } catch {}
  };

  window.__qusaOpenMusicFullscreen = () => {
    try {
      if (window.__qusaInternalMusic && window.__qusaInternalMusic.isActive()) {
        const st = window.__qusaInternalMusic.getState();
        if (st) renderState(st);
      }
      if (currentState.hasMedia) {
        ensureRealAudioVisualizer(true);
        setFullscreenOpen(true);
      }
    } catch {}
  };

  setTimeout(poll, 700);
  window.__qusaMusicPollTimer = setInterval(poll, 900);
}

// --- 2.38.0 Qusa Extensions: Cursor Capsule FX, New Chat Activity Board, Model Icons, Claude Reasoning Bar, Split Models & Error Retry ---

const QUSA_BOOT_SESSION_ID = 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);

function getDefaultModelFamilySvg(origName) {
  const low = String(origName || '').toLowerCase();
  if (low.includes('claude')) {
    return '<svg viewBox="0 0 24 24" fill="currentColor" style="color:#d97757"><path d="M12 2l1.6 6.2 5.4-3.4-3.4 5.4L22 12l-6.4 1.8 3.4 5.4-5.4-3.4L12 22l-1.6-6.2-5.4 3.4 3.4-5.4L2 12l6.4-1.8-3.4-5.4 5.4 3.4L12 2z"/></svg>';
  }
  if (low.includes('gemini')) {
    return '<svg viewBox="0 0 24 24" fill="currentColor" style="color:#60a5fa"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/></svg>';
  }
  if (low.includes('orchestrator') || low.includes('оркестратор')) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:#a78bfa"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5V12m0 0l-5.5 4.2M12 12l5.5 4.2"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:#94a3b8"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/></svg>';
}

function getModelFamily(origName) {
  const low = String(origName || '').toLowerCase();
  if (low.includes('orchestrator') || low.includes('оркестратор')) return 'other';
  if (low.includes('gemini')) return 'gemini';
  if (low.includes('claude')) return 'claude';
  return 'other';
}

function getShortSplitModelName(origName, cfg) {
  const trimmed = String(origName || '').trim();
  const renames = (cfg && cfg.modelRenames) || {};
  if (renames[trimmed] && renames[trimmed].trim()) return renames[trimmed].trim();
  const low = trimmed.toLowerCase();
  for (const [k, v] of Object.entries(renames)) {
    if (k.trim().toLowerCase() === low && v && v.trim()) return v.trim();
  }
  let base = getDisplayModelName(trimmed, cfg);
  // "Gemini 4 Neon" -> "Neon 4", "Gemini 3.5 Pro" -> "Pro 3.5", "Claude Opus 5.5 (Thinking)" -> "Opus 5.5"
  const gemMatch = base.match(/^Gemini\s+([\d.]+)\s+(.+?)(?:\s*\([^)]*\))?$/i);
  if (gemMatch) {
    return `${gemMatch[2].trim()} ${gemMatch[1].trim()}`;
  }
  const claudeMatch = base.match(/^Claude\s+(.+?)(?:\s*\(Thinking\))?$/i);
  if (claudeMatch) {
    return claudeMatch[1].replace(/\s*\(Thinking\)\s*/i, '').trim();
  }
  return base.replace(/^(Gemini|Claude)\s+/i, '').trim() || base;
}

function stripEffortFromModelName(name) {
  return String(name || '')
    .trim()
    .replace(/\s*\((?:Minimal|Low|Medium|High|XHigh|Extra(?:\s+High)?|Max|Thinking|Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)\)\s*$/gi, '')
    .replace(/\s+(?:Minimal|Low|Medium|High|XHigh|Extra(?:\s+High)?|Max|Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)\s*$/gi, '')
    .trim();
}

function getCustomModelIcon(origName, cfg) {
  if (!origName || !cfg || !cfg.modelIcons || typeof cfg.modelIcons !== 'object') return '';
  const trimmed = String(origName).trim();
  if (cfg.modelIcons[trimmed]) return cfg.modelIcons[trimmed];

  // Reverse-lookup if origName is actually a user-renamed label (e.g. "Alisa GPT" -> "Gemini 4 Neon")
  const trimmedLow = trimmed.toLowerCase();
  const stripped = stripEffortFromModelName(trimmed);
  const strippedLow = stripped.toLowerCase();
  if (cfg.modelRenames && typeof cfg.modelRenames === 'object') {
    for (const [k, v] of Object.entries(cfg.modelRenames)) {
      if (v && (v.trim().toLowerCase() === trimmedLow || v.trim().toLowerCase() === strippedLow)) {
        if (cfg.modelIcons[k]) return cfg.modelIcons[k];
        const kStrippedLow = stripEffortFromModelName(k).toLowerCase();
        for (const [ik, iv] of Object.entries(cfg.modelIcons)) {
          if (iv && stripEffortFromModelName(ik).toLowerCase() === kStrippedLow) return iv;
        }
      }
    }
  }

  for (const [k, v] of Object.entries(cfg.modelIcons)) {
    if (!v) continue;
    const kl = k.trim().toLowerCase();
    const ksl = stripEffortFromModelName(k).toLowerCase();
    if (kl === trimmedLow || kl === strippedLow || ksl === strippedLow) return v;
  }
  // Prefix fallback (e.g. "Gemini 4 Neon (High)" -> "Gemini 4 Neon")
  for (const [k, v] of Object.entries(cfg.modelIcons)) {
    if (!v) continue;
    const ksl = stripEffortFromModelName(k).toLowerCase();
    if (ksl.length >= 6 && (strippedLow.startsWith(ksl) || ksl.startsWith(strippedLow))) return v;
  }
  return '';
}

// --- Empty Chat Capsule FX (Ice/Frost, Embers, Aurora, Glass Drops, Starlight — visible when editor has no text!) ---
let __qusaEmptyFxRaf = 0;
let __qusaEmptyFxLastDraw = 0;
let __qusaEmptyFxParticles = [];
let __qusaEmptyFxMode = '';

function isComposerEditorEmpty() {
  const ed = getComposerEditor();
  if (!ed) return false;
  const raw = ed.tagName === 'TEXTAREA' ? (ed.value || '') : (ed.innerText || ed.textContent || '');
  return raw.replace(/[\u200B-\u200D\uFEFF]/g, '').trim().length === 0;
}

function initEmptyFxSeeds(mode, W, H) {
  __qusaEmptyFxMode = mode;
  __qusaEmptyFxParticles = [];
  if (mode === 'ice') {
    // Branching frost crystals seeded along top/bottom edges & 4 corners
    const branches = 26;
    for (let i = 0; i < branches; i++) {
      const side = i < 8 ? 'left' : (i < 16 ? 'right' : (i < 21 ? 'top' : 'bottom'));
      let x = 0, y = 0, ang = 0;
      if (side === 'left') { x = 0; y = (i / 7) * H; ang = (Math.random() - 0.5) * 0.7; }
      else if (side === 'right') { x = W; y = ((i - 8) / 7) * H; ang = Math.PI + (Math.random() - 0.5) * 0.7; }
      else if (side === 'top') { x = W * (0.08 + Math.random() * 0.84); y = 0; ang = Math.PI * 0.5 + (Math.random() - 0.5) * 0.8; }
      else { x = W * (0.08 + Math.random() * 0.84); y = H; ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 0.8; }
      __qusaEmptyFxParticles.push({
        kind: 'crystal',
        x, y, ang,
        len: 14 + Math.random() * 28,
        twigs: 2 + Math.floor(Math.random() * 3),
        phase: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 24; i++) {
      __qusaEmptyFxParticles.push({
        kind: 'glint',
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.9 + Math.random() * 1.4,
      });
    }
  } else if (mode === 'embers') {
    for (let i = 0; i < 28; i++) {
      __qusaEmptyFxParticles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.28 + Math.random() * 0.55),
        r: 1.1 + Math.random() * 2.0,
        hue: 16 + Math.random() * 28,
        phase: Math.random() * Math.PI * 2,
      });
    }
  } else if (mode === 'cyber-rain') {
    for (let i = 0; i < 34; i++) {
      __qusaEmptyFxParticles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.4 + Math.random() * 3.4,
        vy: 0.04 + Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
      });
    }
  } else if (mode === 'starlight') {
    for (let i = 0; i < 36; i++) {
      __qusaEmptyFxParticles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 1.0 + Math.random() * 2.2,
      });
    }
  }
}

function drawEmptyCapsuleFxFrame(cvs, mode, tSec) {
  const ctx = cvs.getContext('2d');
  if (!ctx) return;
  const W = cvs.width;
  const H = cvs.height;
  ctx.clearRect(0, 0, W, H);

  if (mode === 'ice') {
    // Frosty icy vignette creeping from corners & border
    const cornerGlow = (cx, cy, rad) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, 'rgba(224, 242, 254, 0.30)');
      g.addColorStop(0.45, 'rgba(186, 230, 253, 0.14)');
      g.addColorStop(1, 'rgba(125, 211, 252, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };
    const rCorner = Math.min(W * 0.36, 170);
    cornerGlow(0, 0, rCorner);
    cornerGlow(W, 0, rCorner);
    cornerGlow(0, H, rCorner * 0.85);
    cornerGlow(W, H, rCorner * 0.85);

    // Subtle top/bottom frosted rim sheen
    const topFrost = ctx.createLinearGradient(0, 0, 0, 26);
    topFrost.addColorStop(0, 'rgba(240, 249, 255, 0.24)');
    topFrost.addColorStop(1, 'rgba(240, 249, 255, 0)');
    ctx.fillStyle = topFrost;
    ctx.fillRect(0, 0, W, 26);

    // Delicate crystalline frost fronds
    ctx.lineCap = 'round';
    for (const p of __qusaEmptyFxParticles) {
      if (p.kind === 'crystal') {
        const pulse = 0.72 + 0.28 * Math.sin(tSec * 1.3 + p.phase);
        const ex = p.x + Math.cos(p.ang) * p.len;
        const ey = p.y + Math.sin(p.ang) * p.len;
        ctx.strokeStyle = `rgba(224, 242, 254, ${(0.42 * pulse).toFixed(3)})`;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(ex, ey);
        for (let k = 1; k <= p.twigs; k++) {
          const frac = k / (p.twigs + 1);
          const bx = p.x + (ex - p.x) * frac;
          const by = p.y + (ey - p.y) * frac;
          const tLen = p.len * 0.36 * (1 - frac * 0.4);
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(p.ang + 0.62) * tLen, by + Math.sin(p.ang + 0.62) * tLen);
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(p.ang - 0.62) * tLen, by + Math.sin(p.ang - 0.62) * tLen);
        }
        ctx.stroke();
      } else {
        const a = Math.max(0, Math.sin(tSec * p.speed + p.phase));
        if (a > 0.2) {
          ctx.fillStyle = `rgba(255, 255, 255, ${(a * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    // Slow diagonal ice sheen sweep
    const sweepX = ((tSec * 52) % (W + 240)) - 120;
    const sg = ctx.createLinearGradient(sweepX - 70, 0, sweepX + 70, H);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, 'rgba(224,242,254,0.11)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, H);
  } else if (mode === 'embers') {
    const botGlow = ctx.createLinearGradient(0, H - 34, 0, H);
    botGlow.addColorStop(0, 'rgba(234, 88, 12, 0)');
    botGlow.addColorStop(1, 'rgba(249, 115, 22, 0.22)');
    ctx.fillStyle = botGlow;
    ctx.fillRect(0, H - 34, W, 34);
    for (const p of __qusaEmptyFxParticles) {
      p.x += p.vx + Math.sin(tSec * 1.6 + p.phase) * 0.18;
      p.y += p.vy;
      if (p.y < -4) { p.y = H + 3; p.x = Math.random() * W; }
      const alpha = Math.max(0, Math.min(0.85, (p.y / H) * 0.85));
      ctx.fillStyle = `hsla(${p.hue}, 95%, 64%, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (mode === 'aurora') {
    for (let band = 0; band < 3; band++) {
      const yBase = H * (0.28 + band * 0.24);
      const colors = ['rgba(52, 211, 153, 0.16)', 'rgba(56, 189, 248, 0.16)', 'rgba(168, 85, 247, 0.15)'];
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 24) {
        const y = yBase + Math.sin(x * 0.012 + tSec * (0.7 + band * 0.22) + band * 2.1) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = colors[band];
      ctx.fill();
    }
  } else if (mode === 'cyber-rain') {
    for (const p of __qusaEmptyFxParticles) {
      p.y += p.vy;
      if (p.y > H + 6) { p.y = -4; p.x = Math.random() * W; }
      ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(0.6, p.r * 0.24), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (mode === 'starlight') {
    for (const p of __qusaEmptyFxParticles) {
      const a = 0.15 + 0.72 * (0.5 + 0.5 * Math.sin(tSec * p.speed + p.phase));
      ctx.fillStyle = `rgba(224, 242, 254, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function updateEmptyCapsuleFx(composerCard, cfg) {
  if (!composerCard) return;
  const mode = (cfg && cfg.emptyCapsuleFx) || 'ice';
  const empty = isComposerEditorEmpty();
  composerCard.setAttribute('data-qusa-composer-empty', empty ? '1' : '0');
  composerCard.setAttribute('data-qusa-empty-fx', mode);

  if (!window.__qusaEmptyFxInputBound) {
    window.__qusaEmptyFxInputBound = true;
    const onType = () => {
      const c = findComposerCard();
      if (c) updateEmptyCapsuleFx(c, loadConfig());
    };
    document.addEventListener('input', onType, true);
    document.addEventListener('keyup', onType, true);
    document.addEventListener('paste', () => setTimeout(onType, 20), true);
    document.addEventListener('cut', () => setTimeout(onType, 20), true);
  }

  let wrap = composerCard.querySelector('#qusa-empty-capsule-fx-wrap');
  if (mode === 'none') {
    if (wrap) wrap.classList.remove('active');
    return;
  }
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'qusa-empty-capsule-fx-wrap';
    wrap.setAttribute('data-qusa-skip', '1');
    wrap.innerHTML = '<canvas></canvas>';
    composerCard.insertBefore(wrap, composerCard.firstChild);
  }
  wrap.classList.toggle('active', empty);
  const cvs = wrap.querySelector('canvas');
  if (!cvs) return;
  const br = composerCard.getBoundingClientRect();
  const tw = Math.max(220, Math.round(br.width));
  const th = Math.max(64, Math.round(br.height));
  if (Math.abs(cvs.width - tw) > 10 || Math.abs(cvs.height - th) > 10 || __qusaEmptyFxMode !== mode) {
    cvs.width = tw;
    cvs.height = th;
    initEmptyFxSeeds(mode, tw, th);
  }

  if (empty && !__qusaEmptyFxRaf) {
    const tick = (nowMs) => {
      __qusaEmptyFxRaf = 0;
      if (document.hidden) return;
      const curComp = findComposerCard();
      const curCfg = loadConfig();
      const curMode = (curCfg && curCfg.emptyCapsuleFx) || 'ice';
      if (!curComp || curMode === 'none' || !isComposerEditorEmpty()) {
        if (curComp) curComp.setAttribute('data-qusa-composer-empty', '0');
        return;
      }
      const cWrap = curComp.querySelector('#qusa-empty-capsule-fx-wrap');
      const cCvs = cWrap && cWrap.querySelector('canvas');
      if (!cCvs) return;
      if (nowMs - __qusaEmptyFxLastDraw >= 33) {
        __qusaEmptyFxLastDraw = nowMs;
        drawEmptyCapsuleFxFrame(cCvs, curMode, nowMs / 1000);
      }
      __qusaEmptyFxRaf = requestAnimationFrame(tick);
    };
    __qusaEmptyFxRaf = requestAnimationFrame(tick);
  }
}

function applyIconToContainer(containerEl, origName, cfg) {
  if (!containerEl || !origName) return;
  const iconUrl = getCustomModelIcon(origName, cfg);
  const existingImg = containerEl.querySelector('img[data-qusa-custom-icon="1"]');

  if (!iconUrl) {
    if (existingImg) existingImg.remove();
    containerEl.querySelectorAll('[data-qusa-orig-icon-hidden="1"]').forEach((el) => {
      el.removeAttribute('data-qusa-orig-icon-hidden');
      el.style.removeProperty('display');
    });
    return;
  }

  // Always scan and hide ALL leading native model SVGs (even newly reconciled React SVGs after re-render!)
  const cRect = containerEl.getBoundingClientRect();
  let anchorNative = null;
  containerEl.querySelectorAll('svg, img:not([data-qusa-custom-icon="1"])').forEach((el) => {
    if (el.getAttribute('data-qusa-native-check') === '1' || el.getAttribute('data-qusa-chevron') === '1') return;
    const html = (el.innerHTML || '') + ' ' + (el.getAttribute('class') || '');
    if (/chevron|lucide-check|M20\s*6|m9\s*18|M9\s*18|M9\s*6|9\s+18\s+15\s+12|6\s+9\s+12|info/i.test(html)) return;
    const isAlreadyHidden = el.getAttribute('data-qusa-orig-icon-hidden') === '1';
    const r = el.getBoundingClientRect();
    const isLeading = isAlreadyHidden || (
      r.width >= 8 && r.width <= 28 && r.height >= 8 && r.height <= 28 &&
      (cRect.width === 0 || r.left < cRect.left + cRect.width * 0.55)
    );
    if (isLeading) {
      el.setAttribute('data-qusa-orig-icon-hidden', '1');
      el.style.setProperty('display', 'none', 'important');
      if (!anchorNative) anchorNative = el;
    }
  });

  let img = existingImg;
  if (!img || !containerEl.contains(img)) {
    img = document.createElement('img');
    img.className = 'qusa-custom-model-icon';
    img.setAttribute('data-qusa-custom-icon', '1');
    img.setAttribute('data-qusa-skip', '1');
    img.alt = '';
    if (anchorNative && anchorNative.parentElement) {
      anchorNative.parentElement.insertBefore(img, anchorNative);
    } else {
      containerEl.insertBefore(img, containerEl.firstChild);
    }
  }
  img.style.setProperty('display', 'inline-block', 'important');
  if (img.src !== iconUrl) img.src = iconUrl;
}

function installComposerCursorFx() {
  if (window.__qusaComposerCursorFxBound) return;
  window.__qusaComposerCursorFxBound = true;

  let rafId = 0;
  let lastPx = -9999;
  let lastPy = -9999;
  const updateProx = () => {
    rafId = 0;
    const comp = document.querySelector('[data-qusa-composer-box="1"]');
    if (!comp) return;
    const r = comp.getBoundingClientRect();
    if (r.width < 80 || r.height < 24) return;
    const clampedX = Math.max(r.left, Math.min(r.right, lastPx));
    const clampedY = Math.max(r.top, Math.min(r.bottom, lastPy));
    const dx = lastPx - clampedX;
    const dy = lastPy - clampedY;
    const dist = Math.hypot(dx, dy);
    const maxDist = 260;
    const prox = Math.max(0, Math.min(1, 1 - dist / maxDist));
    const lx = lastPx - r.left;
    const ly = lastPy - r.top;
    comp.style.setProperty('--qusa-cx', `${Math.round(lx)}px`);
    comp.style.setProperty('--qusa-cy', `${Math.round(ly)}px`);
    comp.style.setProperty('--qusa-cprox', prox.toFixed(3));
  };

  window.addEventListener('pointermove', (e) => {
    lastPx = e.clientX;
    lastPy = e.clientY;
    if (!rafId) rafId = requestAnimationFrame(updateProx);
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    const comp = document.querySelector('[data-qusa-composer-box="1"]');
    if (comp) comp.style.setProperty('--qusa-cprox', '0');
  });

  let kickTimer = null;
  document.addEventListener('keydown', (e) => {
    if (!e.target || !e.target.closest) return;
    const comp = e.target.closest('[data-qusa-composer-box="1"]');
    if (!comp) return;
    comp.classList.add('qusa-typing-kick');
    if (kickTimer) clearTimeout(kickTimer);
    kickTimer = setTimeout(() => comp.classList.remove('qusa-typing-kick'), 360);
  }, true);
}

// --- New Chat Top-Left Claude Code Activity Dashboard (Russian) ---
let __qusaActivityStatsCache = null;
let __qusaActivityStatsFetchedAt = 0;
let __qusaActivityFetchInFlight = false;
let __qusaBoardTab = 'overview'; // 'overview' | 'models'
let __qusaBoardPeriod = 'all'; // 'all' | '30d' | '7d'

function formatCompactTokensRu(n) {
  const num = Number(n) || 0;
  if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}

function getFunTokenBookComparisonRu(tokens) {
  const t = Number(tokens) || 0;
  if (t <= 0) return 'Начните новый диалог — статистика активности появится здесь автоматически.';
  const books = [
    { name: '«Маленьком принце»', tok: 25000 },
    { name: '«Гарри Поттере и философском камне»', tok: 120000 },
    { name: '«Мастере и Маргарите»', tok: 185000 },
    { name: '«Властелине колец»', tok: 650000 },
    { name: '«Войне и мире»', tok: 750000 },
    { name: 'цикле «Ведьмак»', tok: 1650000 },
  ];
  let chosen = books[3]; // Default: Lord of the Rings (matching screenshot!)
  if (t < 150000) chosen = books[0];
  else if (t < 450000) chosen = books[2];
  else if (t < 6000000) chosen = books[3];
  else chosen = books[4];
  const mult = Math.max(0.1, t / chosen.tok);
  const multStr = mult >= 10 ? String(Math.round(mult)) : (mult >= 1.5 ? String(Math.round(mult)) : mult.toFixed(1));
  return `Вы использовали ~${multStr}× больше токенов, чем в ${chosen.name}.`;
}

function detectGreetingUserName() {
  try {
    const accBtn = document.getElementById('qusa-sidebar-accounts-btn');
    if (accBtn) {
      const txt = (accBtn.textContent || '').trim();
      if (txt && !/^Аккаунт\s*\d*$/i.test(txt) && !/Пользователь/i.test(txt)) {
        const first = txt.split(/[\s@]+/)[0];
        if (first && first.length >= 2 && first.length <= 20) return first;
      }
    }
  } catch {}
  return '';
}

function formatRelativeRuTime(ts) {
  const diffSec = Math.max(0, Math.floor((Date.now() - (Number(ts) || 0)) / 1000));
  if (diffSec < 60) return 'только что';
  const min = Math.floor(diffSec / 60);
  if (min < 60) return `${min} мин назад`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} ч назад`;
  const d = Math.floor(hr / 24);
  if (d < 30) return `${d} дн назад`;
  const mo = Math.floor(d / 30);
  return `${mo} мес назад`;
}

function openChatByTitleFromSidebar(titleQuery) {
  const q = String(titleQuery || '').trim().toLowerCase();
  if (!q) return false;
  const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
  if (!sidebar) return false;
  const needle = q.slice(0, 24);
  const rows = sidebar.querySelectorAll('a, button, [role="button"], [data-qusa-chat-row="1"], div');
  for (const row of rows) {
    if (row.closest('#qusa-mode-switcher, #qusa-sidebar-style-btn, #qusa-sidebar-pets-btn, #qusa-sidebar-accounts-btn, #qusa-sidebar-music-btn')) continue;
    const r = row.getBoundingClientRect();
    if (r.height < 16 || r.height > 48 || r.width < 80) continue;
    const txt = (row.textContent || '').trim().toLowerCase();
    if (txt && txt.includes(needle)) {
      dispatchRealClick(row);
      return true;
    }
  }
  return false;
}

function renderNewChatActivityBoard(board, cfg) {
  if (!board) return;
  const isWork = cfg && cfg.workspaceMode === 'work';
  const userName = detectGreetingUserName();
  const greetText = isWork
    ? (__qusaActiveWorkGreeting || 'Какую задачу сегодня выполняем?')
    : (userName ? `Что дальше, ${userName}?` : 'Что дальше?');

  const data = (__qusaActivityStatsCache && __qusaActivityStatsCache.ranges)
    ? (__qusaActivityStatsCache.ranges[__qusaBoardPeriod] || __qusaActivityStatsCache.ranges.all)
    : null;
  const recentList = (__qusaActivityStatsCache && Array.isArray(__qusaActivityStatsCache.recentSessions))
    ? __qusaActivityStatsCache.recentSessions
    : [];

  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const sessionsStr = data ? data.sessions.toLocaleString('ru-RU') : '…';
  const messagesStr = data ? data.messages.toLocaleString('ru-RU') : '…';
  const tokensStr = data ? formatCompactTokensRu(data.totalTokens) : '…';
  const activeDaysStr = data ? String(data.activeDays) : '…';
  const curStreakStr = data ? `${data.currentStreak}д` : '…';
  const longStreakStr = data ? `${data.longestStreak}д` : '…';
  const peakHourStr = data && data.peakHour !== null ? `${String(data.peakHour).padStart(2, '0')}:00` : '—';
  const favModelRaw = data && data.favoriteModel && data.favoriteModel !== '—'
    ? getShortSplitModelName(data.favoriteModel, cfg)
    : '—';

  let bodyHtml = '';
  if (__qusaBoardTab === 'overview') {
    const daily = (data && data.dailyCounts) || {};
    const vals = Object.values(daily).filter((v) => v > 0);
    const maxDay = vals.length > 0 ? Math.max(...vals) : 1;
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const endDayOfWeek = (today.getDay() + 6) % 7;
    const totalCols = 26;
    const totalCells = totalCols * 7;
    const startDate = new Date(today.getTime() - ((totalCells - 1 - (6 - endDayOfWeek)) * 86400000));
    const cells = [];
    for (let i = 0; i < totalCells; i++) {
      const d = new Date(startDate.getTime() + i * 86400000);
      if (d.getTime() > today.getTime() + 43200000) {
        cells.push('<div class="qusa-nc-cell" style="opacity:0.18"></div>');
        continue;
      }
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const cnt = daily[key] || 0;
      let lv = '';
      if (cnt > 0) {
        const ratio = cnt / Math.max(4, maxDay);
        lv = ratio >= 0.72 ? ' lv4' : (ratio >= 0.45 ? ' lv3' : (ratio >= 0.2 ? ' lv2' : ' lv1'));
      }
      const dateStr = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
      cells.push(`<div class="qusa-nc-cell${lv}" title="${dateStr} · ${cnt} сообщ."></div>`);
    }

    bodyHtml = `
      <div class="qusa-nc-kpi-grid">
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Сессии</div><div class="qusa-nc-kpi-val">${esc(sessionsStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Сообщения</div><div class="qusa-nc-kpi-val">${esc(messagesStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Всего токенов</div><div class="qusa-nc-kpi-val">${esc(tokensStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Активных дней</div><div class="qusa-nc-kpi-val">${esc(activeDaysStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Текущая серия</div><div class="qusa-nc-kpi-val">${esc(curStreakStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Лучшая серия</div><div class="qusa-nc-kpi-val">${esc(longStreakStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Пиковый час</div><div class="qusa-nc-kpi-val">${esc(peakHourStr)}</div></div>
        <div class="qusa-nc-kpi"><div class="qusa-nc-kpi-lbl">Любимая модель</div><div class="qusa-nc-kpi-val" title="${esc(data ? data.favoriteModel : '')}">${esc(favModelRaw)}</div></div>
      </div>
      <div class="qusa-nc-heatmap-wrap">
        <div class="qusa-nc-heatmap">${cells.join('')}</div>
      </div>
      <div class="qusa-nc-footer">${esc(getFunTokenBookComparisonRu(data ? data.totalTokens : 0))}</div>
    `;
  } else if (__qusaBoardTab === 'models') {
    const models = (data && Array.isArray(data.models)) ? data.models : [];
    const maxTok = models.length > 0 ? Math.max(...models.map((m) => m.tokens || 1), 1) : 1;
    if (models.length === 0) {
      bodyHtml = `<div style="font-size:12.5px;color:#94a3b8;padding:18px 6px;">Нет данных по моделям за выбранный период.</div>`;
    } else {
      bodyHtml = `<div class="qusa-nc-models-list">${models.map((m) => {
        const pct = Math.max(4, Math.round(((m.tokens || 0) / maxTok) * 100));
        const customIcon = getCustomModelIcon(m.name, cfg);
        const iconHtml = customIcon
          ? `<img class="qusa-custom-model-icon" src="${customIcon}" alt="" />`
          : `<span style="display:inline-flex;width:15px;height:15px;">${getDefaultModelFamilySvg(m.name)}</span>`;
        const disp = getDisplayModelName(m.name, cfg);
        return `
          <div class="qusa-nc-model-item">
            <div class="qusa-nc-model-head">
              <span class="qusa-nc-model-name">${iconHtml}<span>${esc(disp)}</span></span>
              <span class="qusa-nc-model-meta">${m.messages.toLocaleString('ru-RU')} ответов · ${formatCompactTokensRu(m.tokens)} токенов</span>
            </div>
            <div class="qusa-nc-model-bar-track">
              <div class="qusa-nc-model-bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('')}</div>`;
    }
  } else {
    if (recentList.length === 0) {
      bodyHtml = `<div style="font-size:12.5px;color:#94a3b8;padding:18px 6px;">Нет недавних диалогов.</div>`;
    } else {
      bodyHtml = `<div class="qusa-nc-recent-list">${recentList.map((s) => `
        <div class="qusa-nc-recent-item" data-recent-title="${esc(s.title)}">
          <span class="qusa-nc-recent-title" title="${esc(s.title)}">${esc(s.title)}</span>
          <span class="qusa-nc-recent-meta">${esc(getShortSplitModelName(s.model, cfg))} · ${s.messages} сообщ. · ${esc(formatRelativeRuTime(s.lastTs))}</span>
        </div>
      `).join('')}</div>`;
    }
  }

  const topRecentStrip = (__qusaBoardTab === 'overview' && recentList.length > 0) ? `
    <div class="qusa-nc-recent-strip">
      <div class="qusa-nc-recent-strip-head">
        <span>Недавняя активность</span>
        <span style="font-weight:400;opacity:0.7;">${recentList.length} диалогов</span>
      </div>
      <div class="qusa-nc-recent-list" style="max-height:132px;">
        ${recentList.slice(0, 4).map((s) => `
          <div class="qusa-nc-recent-item" data-recent-title="${esc(s.title)}">
            <span class="qusa-nc-recent-title" title="${esc(s.title)}">${esc(s.title)}</span>
            <span class="qusa-nc-recent-meta">${esc(getShortSplitModelName(s.model, cfg))} · ${esc(formatRelativeRuTime(s.lastTs))}</span>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  board.innerHTML = `
    <div class="qusa-nc-greet-row">
      <div class="qusa-nc-greet-title">${esc(greetText)}</div>
    </div>
    <div class="qusa-nc-card">
      <div class="qusa-nc-topbar">
        <div class="qusa-nc-tabs">
          <button type="button" class="qusa-nc-tab-btn ${__qusaBoardTab === 'overview' ? 'active' : ''}" data-nc-tab="overview">Обзор</button>
          <button type="button" class="qusa-nc-tab-btn ${__qusaBoardTab === 'models' ? 'active' : ''}" data-nc-tab="models">Модели</button>
          <button type="button" class="qusa-nc-tab-btn ${__qusaBoardTab === 'recent' ? 'active' : ''}" data-nc-tab="recent">Недавние</button>
        </div>
        <div class="qusa-nc-periods">
          <button type="button" class="qusa-nc-period-btn ${__qusaBoardPeriod === 'all' ? 'active' : ''}" data-nc-period="all">Всё</button>
          <button type="button" class="qusa-nc-period-btn ${__qusaBoardPeriod === '30d' ? 'active' : ''}" data-nc-period="30d">30д</button>
          <button type="button" class="qusa-nc-period-btn ${__qusaBoardPeriod === '7d' ? 'active' : ''}" data-nc-period="7d">7д</button>
        </div>
      </div>
      ${bodyHtml}
    </div>
    ${topRecentStrip}
  `;

  board.querySelectorAll('.qusa-nc-tab-btn').forEach((b) => {
    b.addEventListener('click', () => {
      __qusaBoardTab = b.getAttribute('data-nc-tab') || 'overview';
      renderNewChatActivityBoard(board, cfg);
    });
  });
  board.querySelectorAll('.qusa-nc-period-btn').forEach((b) => {
    b.addEventListener('click', () => {
      __qusaBoardPeriod = b.getAttribute('data-nc-period') || 'all';
      renderNewChatActivityBoard(board, cfg);
    });
  });
  board.querySelectorAll('.qusa-nc-recent-item').forEach((it) => {
    it.addEventListener('click', () => {
      openChatByTitleFromSidebar(it.getAttribute('data-recent-title') || '');
    });
  });
}

function bindSidebarChatNavTracker() {
  if (window.__qusaSidebarNavTrackerBound) return;
  window.__qusaSidebarNavTrackerBound = true;
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    const sidebar = t.closest('[data-qusa-sidebar="1"], aside, nav');
    if (!sidebar) return;
    const btn = t.closest('button, a, [role="button"], [data-qusa-chat-row="1"]');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (/^(\+?\s*Новый чат|\+?\s*New Chat|\+?\s*New Conversation)$/i.test(txt)) {
      window.__qusaSidebarChatClickAt = 0;
      window.__qusaNewChatClickAt = Date.now();
    } else if (!btn.closest('#qusa-mode-switcher, #qusa-sidebar-style-btn, #qusa-sidebar-pets-btn, #qusa-sidebar-accounts-btn, #qusa-sidebar-music-btn')) {
      window.__qusaSidebarChatClickAt = Date.now();
    }
  }, true);
}

function hasActiveChatBreadcrumbInHeader() {
  // Existing chat shows "workspace / Chat Title" in the top bar; a genuine empty new chat has NO "/" breadcrumb!
  const headerEls = document.querySelectorAll('header, [class*="topbar"], [class*="TopBar"], [class*="titlebar"], main > div:first-child');
  for (const h of headerEls) {
    const r = h.getBoundingClientRect();
    if (r.top > 72 || r.height === 0 || r.height > 68) continue;
    const txt = (h.textContent || '').replace(/\s+/g, ' ').trim();
    if (/\s\/\s/.test(txt) && !/Antigravity\s+Проекты/i.test(txt)) {
      return true;
    }
  }
  const activeTopTitle = getActiveTopbarChatTitle();
  return Boolean(activeTopTitle && activeTopTitle.length >= 2);
}

function syncNewChatActivityBoard(cfg) {
  bindSidebarChatNavTracker();
  const composerCard = findComposerCard();
  const hasVisibleComposer = Boolean(composerCard && composerCard.getBoundingClientRect().width > 180 && composerCard.getBoundingClientRect().height > 36);
  const hasBlockingView = Boolean(document.querySelector('[role="dialog"], [data-qusa-settings-frame="1"], [data-qusa-err-fullscreen="1"], #qusa-music-fullscreen.open'));
  const hasChatMessages = document.querySelectorAll('.prose, [data-qusa-msg="1"], [data-testid*="user-message"]').length > 0;
  const hasLoadingSpinner = Boolean(document.querySelector('main [class*="animate-spin"], main [class*="spinner"], main [role="progressbar"]'));
  const hasBreadcrumb = hasActiveChatBreadcrumbInHeader();
  const recentlyClickedExistingChat = (Date.now() - (window.__qusaSidebarChatClickAt || 0)) < 3500;

  const shouldShow = hasVisibleComposer
    && !hasBlockingView
    && !hasChatMessages
    && !hasLoadingSpinner
    && !hasBreadcrumb
    && !recentlyClickedExistingChat
    && isNewEmptyChat();

  const existing = document.getElementById('qusa-newchat-board');
  if (!shouldShow) {
    if (existing) existing.remove();
    document.querySelectorAll('[data-qusa-nc-orig-hero="1"]').forEach((el) => {
      el.removeAttribute('data-qusa-nc-orig-hero');
      el.style.removeProperty('display');
    });
    document.querySelectorAll('[data-qusa-nc-host="1"]').forEach((el) => {
      el.removeAttribute('data-qusa-nc-host');
      el.style.removeProperty('justify-content');
      el.style.removeProperty('align-items');
      el.style.removeProperty('padding-top');
    });
    document.querySelectorAll('[data-qusa-nc-composer-wrap="1"]').forEach((el) => {
      el.removeAttribute('data-qusa-nc-composer-wrap');
    });
    return;
  }

  // Hide native centered empty-chat greeting hero so our top-left board takes over cleanly
  const greetingRe = /^(Доброе утро|Добрый день|Добрый вечер|Рад тебя видеть|С возвращением|Привет|Что создадим|Что будем делать|Чем помочь|С чего начн|Какую задачу|Good morning|Good afternoon|Good evening|Welcome back|What's up|What should we|What can I help|How can I help)/i;
  document.querySelectorAll('h1, h2, h3, [data-qusa-greeting-orig]').forEach((el) => {
    if (el.closest('#qusa-newchat-board, aside, nav, header, [data-qusa-sidebar="1"], [data-qusa-composer-box="1"], [role="dialog"]')) return;
    const txt = (el.textContent || '').trim();
    if (el.getAttribute('data-qusa-greeting-orig') || (txt.length >= 5 && txt.length <= 90 && greetingRe.test(txt))) {
      el.setAttribute('data-qusa-nc-orig-hero', '1');
      el.style.setProperty('display', 'none', 'important');
    }
  });

  // Find the full-height main empty-chat wrapper above composerCard (avoid picking a short inner box that clips the board!)
  let host = composerCard.parentElement;
  const minHostH = Math.min(480, Math.round(window.innerHeight * 0.55));
  while (host && host.parentElement && host.parentElement !== document.body) {
    const hr = host.getBoundingClientRect();
    if (hr.height >= minHostH && hr.width >= 420) break;
    host = host.parentElement;
  }
  if (!host) return;

  // Align new-chat content top-left cleanly while locking composer wrapper to full non-shrinking height at bottom!
  host.setAttribute('data-qusa-nc-host', '1');
  let compChild = composerCard;
  while (compChild && compChild.parentElement && compChild.parentElement !== host) {
    compChild = compChild.parentElement;
  }
  if (compChild && compChild.parentElement === host) {
    compChild.setAttribute('data-qusa-nc-composer-wrap', '1');
  }
  // Hide ALL native Google empty-chat greeting / logo watermark siblings inside host (except our board and composer!)
  for (const ch of [...host.children]) {
    if (ch.id === 'qusa-newchat-board' || ch === compChild || ch.contains(composerCard)) continue;
    if (ch.getAttribute('data-qusa-skip') === '1') continue;
    ch.setAttribute('data-qusa-nc-orig-hero', '1');
    ch.style.setProperty('display', 'none', 'important');
  }
  const hcs = getComputedStyle(host);
  if (hcs.display.includes('flex') && hcs.flexDirection.includes('column')) {
    host.style.setProperty('justify-content', 'flex-start', 'important');
    host.style.setProperty('align-items', 'flex-start', 'important');
    host.style.setProperty('padding-top', '18px', 'important');
  }

  let board = existing;
  if (!board) {
    board = document.createElement('div');
    board.id = 'qusa-newchat-board';
    board.setAttribute('data-qusa-skip', '1');
    host.insertBefore(board, host.firstChild);
    renderNewChatActivityBoard(board, cfg);
  } else if (board.parentElement !== host) {
    host.insertBefore(board, host.firstChild);
  }

  // Fetch real activity stats (cached 45s)
  const now = Date.now();
  if (!__qusaActivityFetchInFlight && (!__qusaActivityStatsCache || now - __qusaActivityStatsFetchedAt > 45000)) {
    if (window.qusaBridge && typeof window.qusaBridge.getActivityStats === 'function') {
      __qusaActivityFetchInFlight = true;
      window.qusaBridge.getActivityStats().then((res) => {
        __qusaActivityFetchInFlight = false;
        if (res && res.ok) {
          __qusaActivityStatsCache = res;
          __qusaActivityStatsFetchedAt = Date.now();
          const b = document.getElementById('qusa-newchat-board');
          if (b) renderNewChatActivityBoard(b, loadConfig());
        }
      }).catch(() => { __qusaActivityFetchInFlight = false; });
    }
  }
}

// --- Claude-Style Reasoning Bar + Native Effort Submenu Suppression ---
function syncNativeEffortSubmenuSuppression(cfg) {
  const suppress = Boolean(cfg && cfg.claudeEffortBar) && !isSelectingCustomBase;
  const flyouts = suppress ? findNativeEffortFlyoutCards() : [];
  const nextTargets = new Set();
  for (const card of flyouts) {
    const wrap = card.closest('[data-radix-popper-content-wrapper]:not([data-qusa-main-model-wrapper="1"])') || card;
    if (wrap.getAttribute('data-qusa-main-model-wrapper') === '1' || wrap.querySelector('#qusa-claude-effort-bar, [data-qusa-orig-model]')) continue;
    nextTargets.add(wrap);
  }
  document.querySelectorAll('[data-qusa-native-effort-sub="1"]').forEach((el) => {
    if (!nextTargets.has(el)) el.removeAttribute('data-qusa-native-effort-sub');
  });
  for (const el of nextTargets) {
    el.setAttribute('data-qusa-native-effort-sub', '1');
  }
}

function getCurrentActiveModelAndEffort(realRows, cfg) {
  let activeOrig = '';
  let activeEffort = 'Средний';
  const composer = findComposerCard();
  const trigger = findModelTriggerButton(composer);
  if (trigger) {
    activeOrig = (trigger.getAttribute('data-qusa-trigger-orig') || '').trim();
    const txt = (trigger.textContent || '').trim();
    const m = txt.match(/\b(Minimal|Low|Medium|High|XHigh|Extra(?:\s*High)?|Max)\b|(Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)/i);
    if (m) activeEffort = m[0];
  }
  if (!activeOrig && realRows && realRows.length > 0) {
    const checked = realRows.find((r) => r.row.querySelector('[data-qusa-native-check="1"]')) || realRows[0];
    if (checked) activeOrig = checked.orig;
  }
  const lowEff = String(activeEffort || '').toLowerCase();
  let idx = 1;
  if (/minimal|минимал|low|низк/.test(lowEff)) idx = 0;
  else if (/xhigh|extra|экстра|max|макс/.test(lowEff)) idx = 3;
  else if (/high|высок/.test(lowEff)) idx = 2;
  return { activeOrig, idx };
}

function findUsageRowInMenu(menu) {
  if (!menu) return null;
  const candidates = menu.querySelectorAll('button, [role="menuitem"], [role="option"], a, div');
  for (const el of candidates) {
    if (el.id === 'qusa-claude-effort-bar' || el.closest('#qusa-claude-effort-bar')) continue;
    if (el.children.length > 4) continue;
    const txt = (el.textContent || '').trim();
    if (/^(View Usage|Usage|Использование|Лимиты)$/i.test(txt)) {
      return el;
    }
  }
  return null;
}

function activateRowSilentlyWithoutFlash(row, menu, effortEn, keepMenuOpen, onDone, keepSelectingFlag) {
  let hideSubSt = document.getElementById('qusa-eff-silent-st');
  if (!hideSubSt) {
    hideSubSt = document.createElement('style');
    hideSubSt.id = 'qusa-eff-silent-st';
    // Use opacity: 0 ONLY (never visibility: hidden or pointer-events: none, which break Chromium focus/selection on Radix menuitems!)
    hideSubSt.textContent = '[data-radix-popper-content-wrapper]:not([data-qusa-main-model-wrapper="1"]), [data-qusa-submenu-glass="1"], [data-qusa-native-effort-sub="1"], .qusa-submenu-glass-portal { opacity: 0 !important; }';
    document.head.appendChild(hideSubSt);
  }
  if (document.body) document.body.setAttribute('data-qusa-silent-selecting', '1');
  document.querySelectorAll('[data-qusa-native-effort-sub="1"]').forEach((el) => el.removeAttribute('data-qusa-native-effort-sub'));

  const wasSplitHidden = row && row.getAttribute('data-qusa-split-hidden') === '1';
  const prevCss = row ? row.getAttribute('style') : null;
  if (wasSplitHidden && row) {
    row.removeAttribute('data-qusa-split-hidden');
    row.style.cssText = 'position:absolute !important;left:0 !important;top:0 !important;width:220px !important;height:30px !important;opacity:0 !important;pointer-events:auto !important;z-index:-1 !important;';
  }
  isSelectingCustomBase = true;
  activateRealModelRow(row, menu, effortEn, (ok) => {
    if (wasSplitHidden && row) {
      if (prevCss === null) row.removeAttribute('style');
      else row.setAttribute('style', prevCss);
      row.setAttribute('data-qusa-split-hidden', '1');
    }
    if (!keepSelectingFlag) {
      isSelectingCustomBase = false;
      if (document.body) document.body.removeAttribute('data-qusa-silent-selecting');
    }
    setTimeout(() => {
      try { hideSubSt.remove(); } catch {}
      if (!keepSelectingFlag) syncNativeEffortSubmenuSuppression(loadConfig());
    }, 120);
    if (keepMenuOpen && findModelMenuContainers().length === 0) {
      setTimeout(() => {
        const comp = findComposerCard();
        const trig = findModelTriggerButton(comp);
        if (trig && findModelMenuContainers().length === 0) {
          dispatchRealClick(trig);
        }
      }, 45);
    }
    if (onDone) onDone(ok);
  });
}

function normalizeEffortEntry(rawText) {
  const t = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!t) return null;
  const firstWord = (t.match(/^(Minimal|Low|Medium|High|XHigh|Extra(?:\s*High)?|Max|Минимальный|Низкий|Средний|Высокий|Экстра(?:\s*высокий)?|Макс\.?)/i) || [''])[0].trim();
  if (!firstWord) return null;
  const key = getEffortCanonicalKey(firstWord);
  if (key === 'minimal') return { key: 'minimal', label: firstWord, en: 'Minimal' };
  if (key === 'low') return { key: 'low', label: firstWord, en: 'Low' };
  if (key === 'medium') return { key: 'medium', label: firstWord, en: 'Medium' };
  if (key === 'high') return { key: 'high', label: firstWord, en: 'High' };
  if (key === 'extra') return { key: 'extra', label: firstWord, en: 'Extra' };
  if (key === 'max') return { key: 'max', label: firstWord, en: 'Max' };
  return null;
}

function getCachedModelLevelsMap() {
  if (!window.__qusaModelLevelsCache) {
    try {
      const saved = window.localStorage.getItem('qusa_model_levels_v2');
      window.__qusaModelLevelsCache = saved ? JSON.parse(saved) : {};
    } catch {
      window.__qusaModelLevelsCache = {};
    }
  }
  return window.__qusaModelLevelsCache;
}

function getEffortLevelsForModel(origName, activeRow) {
  const key = String(origName || '').trim().toLowerCase();
  const cache = getCachedModelLevelsMap();
  if (key && Array.isArray(cache[key]) && cache[key].length >= 2) {
    return cache[key];
  }
  if (activeRow && !isSubmenuModelRow(activeRow)) {
    return [];
  }
  if (/claude|opus|sonnet|haiku/i.test(key)) {
    return [
      { key: 'low', label: 'Низкий', en: 'Low' },
      { key: 'medium', label: 'Средний', en: 'Medium' },
      { key: 'high', label: 'Высокий', en: 'High' },
    ];
  }
  return [
    { key: 'low', label: 'Низкий', en: 'Low' },
    { key: 'medium', label: 'Средний', en: 'Medium' },
    { key: 'high', label: 'Высокий', en: 'High' },
    { key: 'extra', label: 'Extra', en: 'Extra' },
  ];
}

function probeModelEffortLevelsOnce(activeRow, origName, menu, cfg) {
  const key = String(origName || '').trim().toLowerCase();
  if (!key || !activeRow || !isSubmenuModelRow(activeRow)) return;
  const cache = getCachedModelLevelsMap();
  if (Array.isArray(cache[key]) && cache[key].length >= 2) return;
  if (!window.__qusaModelLevelsProbed) window.__qusaModelLevelsProbed = new Set();
  if (window.__qusaModelLevelsProbed.has(key) || isSelectingCustomBase) return;
  window.__qusaModelLevelsProbed.add(key);

  let hideSubSt = document.getElementById('qusa-probe-silent-st');
  if (!hideSubSt) {
    hideSubSt = document.createElement('style');
    hideSubSt.id = 'qusa-probe-silent-st';
    hideSubSt.textContent = '[data-radix-popper-content-wrapper]:not([data-qusa-main-model-wrapper="1"]), [data-qusa-submenu-glass="1"], .qusa-submenu-glass-portal { opacity: 0 !important; }';
    document.head.appendChild(hideSubSt);
  }
  const wasSplitHidden = activeRow.getAttribute('data-qusa-split-hidden') === '1';
  const prevCss = activeRow.getAttribute('style');
  if (wasSplitHidden) {
    activeRow.removeAttribute('data-qusa-split-hidden');
    activeRow.style.cssText = 'position:absolute !important;left:0 !important;top:0 !important;width:220px !important;height:30px !important;opacity:0 !important;pointer-events:auto !important;z-index:-1 !important;';
  }
  if (document.body) document.body.setAttribute('data-qusa-silent-selecting', '1');
  document.querySelectorAll('[data-qusa-native-effort-sub="1"]').forEach((el) => el.removeAttribute('data-qusa-native-effort-sub'));
  isSelectingCustomBase = true;
  try {
    const r = activeRow.getBoundingClientRect();
    const opts = { bubbles: true, cancelable: true, view: window, clientX: r.left + 20, clientY: r.top + 10 };
    activeRow.dispatchEvent(new PointerEvent('pointerenter', { ...opts, pointerId: 1, pointerType: 'mouse' }));
    activeRow.dispatchEvent(new PointerEvent('pointerover', { ...opts, pointerId: 1, pointerType: 'mouse' }));
    activeRow.dispatchEvent(new MouseEvent('mouseenter', opts));
    activeRow.dispatchEvent(new MouseEvent('mouseover', opts));
    activeRow.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', code: 'ArrowRight', bubbles: true, cancelable: true }));
  } catch {}

  setTimeout(() => {
    try {
      const items = findNativeEffortOptionElements(null);
      const parsed = [];
      for (const it of items) {
        const entry = normalizeEffortEntry(it.innerText || it.textContent || '');
        if (entry && !parsed.some((p) => p.key === entry.key)) parsed.push(entry);
      }
      if (parsed.length >= 2) {
        cache[key] = parsed;
        try { window.localStorage.setItem('qusa_model_levels_v2', JSON.stringify(cache)); } catch {}
      }
      // Close secondary flyout cleanly by hovering out
      activeRow.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true, pointerId: 1, pointerType: 'mouse' }));
      activeRow.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
      activeRow.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', code: 'ArrowLeft', bubbles: true, cancelable: true }));
    } catch {}
    if (wasSplitHidden) {
      if (prevCss === null) activeRow.removeAttribute('style');
      else activeRow.setAttribute('style', prevCss);
      activeRow.setAttribute('data-qusa-split-hidden', '1');
    }
    isSelectingCustomBase = false;
    if (document.body) document.body.removeAttribute('data-qusa-silent-selecting');
    setTimeout(() => {
      try { hideSubSt.remove(); } catch {}
      const menusNow = findModelMenuContainers();
      if (menusNow.length > 0) {
        syncNativeEffortSubmenuSuppression(cfg);
        syncClaudeEffortBar(menusNow[0], findRealModelRows(menusNow[0]), cfg);
      }
    }, 45);
  }, 95);
}

function syncClaudeEffortBar(menu, realRows, cfg) {
  if (!menu) return;
  const existing = menu.querySelector('#qusa-claude-effort-bar');
  if (!cfg || !cfg.claudeEffortBar) {
    menu.removeAttribute('data-qusa-claude-effort');
    if (existing) existing.remove();
    return;
  }

  menu.setAttribute('data-qusa-claude-effort', '1');

  const nonOrchRows = realRows.filter((r) => r.row.getAttribute('data-qusa-orchestrator') !== '1');
  const activeInfo = getCurrentActiveModelAndEffort(nonOrchRows, cfg);
  const activeOrig = activeInfo.activeOrig || '';
  const activeRowObj = nonOrchRows.find((r) => r.orig.toLowerCase() === activeOrig.toLowerCase())
    || nonOrchRows.find((r) => r.row.querySelector('[data-qusa-native-check="1"]'))
    || nonOrchRows[0];

  // Probe real effort levels from Antigravity's native submenu once per model
  if (activeRowObj) {
    probeModelEffortLevelsOnce(activeRowObj.row, activeRowObj.orig, menu, cfg);
  }

  const rawLevels = getEffortLevelsForModel(activeOrig || (activeRowObj && activeRowObj.orig) || '', activeRowObj && activeRowObj.row);
  if (rawLevels.length < 2) {
    if (existing) existing.remove();
    return;
  }
  const LEVELS = rawLevels.map((lvl, i) => ({
    ...lvl,
    pct: rawLevels.length === 2
      ? (i === 0 ? 38 : 100)
      : (rawLevels.length === 3
        ? [28, 64, 100][i]
        : Math.round(24 + (i / (rawLevels.length - 1)) * 76)),
  }));
  const maxIdx = LEVELS.length - 1;

  // Map detected active effort text to index in THIS model's LEVELS array
  const comp = findComposerCard();
  const trig = findModelTriggerButton(comp);
  const trigTxt = trig ? (trig.textContent || '') : '';
  const detEntry = normalizeEffortEntry((trigTxt.match(/\b(Minimal|Low|Medium|High|XHigh|Extra(?:\s*High)?|Max)\b|(Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)/i) || [''])[0]);
  let detectedIdx = detEntry ? LEVELS.findIndex((l) => l.key === detEntry.key) : -1;
  if (detectedIdx < 0) detectedIdx = Math.min(maxIdx, Math.max(0, Math.floor(LEVELS.length / 2)));

  const hasPending = window.__qusaPendingEffortCommit && typeof window.__qusaPendingEffortCommit.idx === 'number';
  const curIdx = window.__qusaDraggingEffortBar && typeof window.__qusaDragEffortIdx === 'number'
    ? Math.min(maxIdx, Math.max(0, window.__qusaDragEffortIdx))
    : (hasPending
      ? Math.min(maxIdx, Math.max(0, window.__qusaPendingEffortCommit.idx))
      : ((typeof window.__qusaForcedEffortIdx === 'number' && Date.now() - (window.__qusaForcedEffortAt || 0) < 12000)
        ? Math.min(maxIdx, Math.max(0, window.__qusaForcedEffortIdx))
        : detectedIdx));
  const barTitle = 'Уровень рассуждения';
  const levelsSig = LEVELS.map((l) => l.en).join(',');

  let bar = existing;
  if (bar && bar.getAttribute('data-levels-sig') !== levelsSig) {
    bar.remove();
    bar = null;
  }

  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'qusa-claude-effort-bar';
    bar.setAttribute('data-qusa-skip', '1');
    bar.setAttribute('data-levels-sig', levelsSig);
    const streaks = [
      { top: '4px', width: '28px', delay: '0s', dur: '1.15s' },
      { top: '10px', width: '20px', delay: '0.28s', dur: '0.95s' },
      { top: '15px', width: '32px', delay: '0.52s', dur: '1.3s' },
      { top: '7px', width: '16px', delay: '0.75s', dur: '1.05s' },
      { top: '13px', width: '24px', delay: '0.98s', dur: '1.2s' },
      { top: '18px', width: '18px', delay: '1.18s', dur: '0.9s' },
    ].map((s) => `<span class="qusa-ceb-streak" style="top:${s.top};width:${s.width};animation-delay:${s.delay};animation-duration:${s.dur};"></span>`).join('');
    const stars = [
      { left: '14%', top: '4px', delay: '0s' },
      { left: '32%', top: '12px', delay: '0.4s' },
      { left: '52%', top: '5px', delay: '0.8s' },
      { left: '68%', top: '13px', delay: '0.2s' },
      { left: '82%', top: '6px', delay: '0.6s' },
    ].map((st) => `<span class="qusa-ceb-star" style="left:${st.left};top:${st.top};animation-delay:${st.delay};">✦</span>`).join('');

    bar.innerHTML = `
      <div class="qusa-ceb-head">
        <span class="qusa-ceb-model">${barTitle}</span>
        <span class="qusa-ceb-level"></span>
      </div>
      <div class="qusa-ceb-track-wrap">
        <div class="qusa-ceb-track">
          <div class="qusa-ceb-fill">
            <div class="qusa-ceb-particles">${streaks}${stars}</div>
          </div>
        </div>
        <div class="qusa-ceb-thumb"></div>
      </div>
    `;

    // Prevent clicks/mouseups on the bar itself from bubbling out to Radix or underlying sidebar buttons
    const stopBarEvt = (ev) => {
      ev.stopPropagation();
    };
    bar.addEventListener('click', stopBarEvt);
    bar.addEventListener('mousedown', stopBarEvt);
    bar.addEventListener('mouseup', stopBarEvt);

    const applyIdx = (nextIdx) => {
      const clamped = Math.max(0, Math.min(maxIdx, nextIdx));
      const lvl = LEVELS[clamped];
      window.__qusaForcedEffortIdx = clamped;
      window.__qusaForcedEffortAt = Date.now();
      updateBarVisuals(bar, barTitle, clamped);

      const liveMenu = bar.closest('[role="menu"], [role="listbox"], [data-radix-menu-content]') || menu;
      const liveRows = findRealModelRows(liveMenu).filter((r) => r.row.getAttribute('data-qusa-orchestrator') !== '1');
      const liveInfo = getCurrentActiveModelAndEffort(liveRows, cfg);
      const targetRow = liveRows.find((r) => r.orig.toLowerCase() === (liveInfo.activeOrig || '').toLowerCase())
        || liveRows.find((r) => r.row.querySelector('[data-qusa-native-check="1"]'))
        || liveRows[0];

      // Update visible effort label on composer trigger button (preserving clean space!) — keep menu 100% OPEN!
      const compEl = findComposerCard();
      const trigEl = findModelTriggerButton(compEl);
      if (trigEl) {
        const effEl = trigEl.querySelector('[data-qusa-effort-node="1"]');
        if (effEl) {
          effEl.textContent = lvl.label;
        } else {
          const tw = document.createTreeWalker(trigEl, NodeFilter.SHOW_TEXT);
          let tn = tw.nextNode();
          while (tn) {
            const v = (tn.nodeValue || '').trim();
            if (/^(Minimal|Low|Medium|High|XHigh|Extra(?:\s*High)?|Max|Минимальный|Низкий|Средний|Высокий|Экстра|Макс\.?)$/i.test(v)) {
              tn.nodeValue = (tn.nodeValue || '').replace(v, lvl.label);
              break;
            }
            tn = tw.nextNode();
          }
        }
        syncActiveCustomLabel(cfg);
      }

      window.__qusaPendingEffortCommit = {
        orig: (targetRow && targetRow.orig) || liveInfo.activeOrig || '',
        effortEn: lvl.en,
        effortRu: lvl.label,
        idx: clamped,
      };
    };

    const trackWrap = bar.querySelector('.qusa-ceb-track-wrap');
    const calcIdxFromClientX = (clientX) => {
      const tr = trackWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - tr.left) / Math.max(1, tr.width)));
      return Math.min(maxIdx, Math.max(0, Math.round(ratio * maxIdx)));
    };
    trackWrap.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const ptrId = e.pointerId;
      try { trackWrap.setPointerCapture(ptrId); } catch {}
      window.__qusaDraggingEffortBar = true;
      window.__qusaDragEffortIdx = calcIdxFromClientX(e.clientX);
      window.__qusaForcedEffortIdx = window.__qusaDragEffortIdx;
      window.__qusaForcedEffortAt = Date.now();
      updateBarVisuals(bar, barTitle, window.__qusaDragEffortIdx);
      const onMove = (me) => {
        if (!window.__qusaDraggingEffortBar) return;
        me.preventDefault();
        me.stopPropagation();
        const ni = calcIdxFromClientX(me.clientX);
        if (ni !== window.__qusaDragEffortIdx) {
          window.__qusaDragEffortIdx = ni;
          window.__qusaForcedEffortIdx = ni;
          window.__qusaForcedEffortAt = Date.now();
          updateBarVisuals(bar, barTitle, ni);
        }
      };
      const onUp = (ue) => {
        if (!window.__qusaDraggingEffortBar) return;
        if (ue) {
          ue.preventDefault();
          ue.stopPropagation();
          ue.stopImmediatePropagation();
        }
        try { trackWrap.releasePointerCapture(ptrId); } catch {}
        window.__qusaDraggingEffortBar = false;
        window.removeEventListener('pointermove', onMove, true);
        window.removeEventListener('pointerup', onUp, true);
        window.removeEventListener('pointercancel', onUp, true);
        // Swallow any stray click/mouseup generated when pointer was released outside the menu (e.g. over "+ Новый чат"!)
        const swallowClick = (ce) => {
          ce.preventDefault();
          ce.stopPropagation();
          ce.stopImmediatePropagation();
        };
        window.addEventListener('click', swallowClick, true);
        window.addEventListener('mouseup', swallowClick, true);
        setTimeout(() => {
          window.removeEventListener('click', swallowClick, true);
          window.removeEventListener('mouseup', swallowClick, true);
        }, 260);
        applyIdx(window.__qusaDragEffortIdx);
      };
      window.addEventListener('pointermove', onMove, true);
      window.addEventListener('pointerup', onUp, true);
      window.addEventListener('pointercancel', onUp, true);
    });

    const usageRow = findUsageRowInMenu(menu);
    if (usageRow && usageRow.parentElement) {
      let anchor = usageRow;
      while (anchor.parentElement && anchor.parentElement !== menu && anchor.parentElement.children.length === 1) {
        anchor = anchor.parentElement;
      }
      anchor.parentElement.insertBefore(bar, anchor);
    } else {
      menu.appendChild(bar);
    }
  }

  function updateBarVisuals(el, mName, idxVal) {
    const safeIdx = Math.max(0, Math.min(maxIdx, idxVal));
    const lvl = LEVELS[safeIdx];
    el.classList.toggle('is-max', safeIdx === maxIdx);
    const mEl = el.querySelector('.qusa-ceb-model');
    const lEl = el.querySelector('.qusa-ceb-level');
    const fillEl = el.querySelector('.qusa-ceb-fill');
    const thumbEl = el.querySelector('.qusa-ceb-thumb');
    if (mEl && mEl.textContent !== mName) mEl.textContent = mName;
    if (lEl && lEl.textContent !== lvl.label) lEl.textContent = lvl.label;
    if (fillEl) fillEl.style.width = `${lvl.pct}%`;
    if (thumbEl) thumbEl.style.left = `${lvl.pct}%`;
    el.querySelectorAll('.qusa-ceb-tick').forEach((t) => {
      const ti = parseInt(t.getAttribute('data-idx') || '0', 10);
      t.classList.toggle('active', ti === safeIdx);
    });
  }

  if (!window.__qusaDraggingEffortBar) {
    updateBarVisuals(bar, barTitle, curIdx);
  }
}

// --- Split Models ("Распределить модели": Gemini & Claude windows, Orchestrator untouched!) ---
let __qusaSplitHideTimer = null;
function syncSplitModelsMenu(menu, realRows, cfg) {
  if (!menu) return;
  if (isSelectingCustomBase) return;
  const sub = document.getElementById('qusa-split-model-sub');
  const effSub = document.getElementById('qusa-split-effort-sub');

  if (!cfg || !cfg.splitModels) {
    menu.querySelectorAll('[data-qusa-split-hidden="1"]').forEach((r) => r.removeAttribute('data-qusa-split-hidden'));
    menu.querySelectorAll('.qusa-split-cat-row').forEach((c) => c.remove());
    menu.removeAttribute('data-qusa-split-sig');
    if (sub) sub.style.display = 'none';
    if (effSub) effSub.style.display = 'none';
    return;
  }

  const geminiRows = [];
  const claudeRows = [];
  for (const r of realRows) {
    const fam = getModelFamily(r.orig);
    if (fam === 'gemini') geminiRows.push(r);
    else if (fam === 'claude') claudeRows.push(r);
    // 'other' (Orchestrator, etc.) stays 100% untouched!
  }
  if (geminiRows.length === 0 && claudeRows.length === 0) return;

  for (const r of [...geminiRows, ...claudeRows]) {
    r.row.setAttribute('data-qusa-split-hidden', '1');
  }

  const activeInfo = getCurrentActiveModelAndEffort(realRows, cfg);
  const sig = JSON.stringify({
    g: geminiRows.map((r) => r.orig),
    c: claudeRows.map((r) => r.orig),
    a: activeInfo.activeOrig,
    ce: Boolean(cfg.claudeEffortBar),
  });
  if (menu.getAttribute('data-qusa-split-sig') === sig && menu.querySelector('.qusa-split-cat-row')) {
    return;
  }
  menu.setAttribute('data-qusa-split-sig', sig);
  menu.querySelectorAll('.qusa-split-cat-row').forEach((c) => c.remove());

  const firstHidden = (geminiRows[0] || claudeRows[0]).row;
  const listHost = firstHidden.parentElement || menu;

  const popperHost = menu.closest('[data-radix-popper-content-wrapper]') || document.body;

  const ensureSubMenu = () => {
    let s = document.getElementById('qusa-split-model-sub');
    if (!s) {
      s = document.createElement('div');
      s.id = 'qusa-split-model-sub';
      s.setAttribute('data-qusa-skip', '1');
      // Prevent pointerdown/mousedown from bubbling out of Radix DismissableLayer!
      const stopDown = (ev) => { ev.stopPropagation(); };
      s.addEventListener('pointerdown', stopDown);
      s.addEventListener('mousedown', stopDown);
      s.addEventListener('mouseenter', () => { if (__qusaSplitHideTimer) { clearTimeout(__qusaSplitHideTimer); __qusaSplitHideTimer = null; } });
      s.addEventListener('mouseleave', () => {
        __qusaSplitHideTimer = setTimeout(() => {
          const es = document.getElementById('qusa-split-effort-sub');
          if (es && es.matches(':hover')) return;
          s.style.display = 'none';
          if (es) es.style.display = 'none';
          document.querySelectorAll('.qusa-split-cat-row.open').forEach((x) => x.classList.remove('open'));
        }, 160);
      });
    }
    // Mount inside popperHost so Radix DismissableLayer treats clicks inside #qusa-split-model-sub as INSIDE the menu (never unmounts menu before click!)
    if (s.parentElement !== popperHost) {
      popperHost.appendChild(s);
    }
    return s;
  };

  const ensureEffortSub = () => {
    let es = document.getElementById('qusa-split-effort-sub');
    if (!es) {
      es = document.createElement('div');
      es.id = 'qusa-split-effort-sub';
      es.setAttribute('data-qusa-skip', '1');
      es.style.cssText = 'position:fixed;z-index:100026;min-width:136px;padding:5px;border-radius:11px;background:var(--qusa-glass-bg);backdrop-filter:blur(var(--qusa-glass-blur)) saturate(170%);border:1px solid var(--qusa-glass-border);box-shadow:var(--qusa-glass-shadow);display:none;font-family:inherit;font-size:12.5px;';
      const stopDown = (ev) => { ev.stopPropagation(); };
      es.addEventListener('pointerdown', stopDown);
      es.addEventListener('mousedown', stopDown);
      es.addEventListener('mouseenter', () => { if (__qusaSplitHideTimer) { clearTimeout(__qusaSplitHideTimer); __qusaSplitHideTimer = null; } });
      es.addEventListener('mouseleave', () => {
        __qusaSplitHideTimer = setTimeout(() => {
          const sm = document.getElementById('qusa-split-model-sub');
          if (sm && sm.matches(':hover')) return;
          es.style.display = 'none';
          if (sm) sm.style.display = 'none';
          document.querySelectorAll('.qusa-split-cat-row.open').forEach((x) => x.classList.remove('open'));
        }, 160);
      });
    }
    if (es.parentElement !== popperHost) {
      popperHost.appendChild(es);
    }
    return es;
  };

  const openCategorySub = (catRow, rowsList) => {
    if (__qusaSplitHideTimer) { clearTimeout(__qusaSplitHideTimer); __qusaSplitHideTimer = null; }
    document.querySelectorAll('.qusa-split-cat-row.open').forEach((x) => x.classList.remove('open'));
    catRow.classList.add('open');

    const subEl = ensureSubMenu();
    const effSubEl = document.getElementById('qusa-split-effort-sub');
    if (effSubEl) effSubEl.style.display = 'none';

    subEl.innerHTML = '';
    const liveActive = getCurrentActiveModelAndEffort(realRows, cfg);
    const activeLevels = getEffortLevelsForModel(liveActive.activeOrig || (realRows[0] && realRows[0].orig), null);
    const fallbackEffEn = (activeLevels[liveActive.idx] && activeLevels[liveActive.idx].en) || 'High';

    for (const itemObj of rowsList) {
      const it = document.createElement('div');
      const isAct = liveActive.activeOrig && liveActive.activeOrig.toLowerCase() === itemObj.orig.toLowerCase();
      it.className = 'qusa-split-model-item' + (isAct ? ' active' : '');
      const shortName = getShortSplitModelName(itemObj.orig, cfg);
      const customIcon = getCustomModelIcon(itemObj.orig, cfg);
      const iconHtml = customIcon
        ? `<img class="qusa-custom-model-icon" src="${customIcon}" alt="" />`
        : `<span style="display:inline-flex;width:15px;height:15px;flex-shrink:0;">${getDefaultModelFamilySvg(itemObj.orig)}</span>`;
      const showChev = !cfg.claudeEffortBar && !isAct && isSubmenuModelRow(itemObj.row);
      const allowEffortHover = !cfg.claudeEffortBar && isSubmenuModelRow(itemObj.row);
      // On active model: show ONLY checkmark ✓ (NEVER checkmark + arrow together!). When Claude bar is ON: NEVER show arrow or effort submenu!
      const rightIndicator = isAct
        ? '<span style="color:var(--qusa-accent,#60a5fa);font-weight:700;">✓</span>'
        : (showChev ? '<span class="qusa-split-model-chevron" style="opacity:0.65;font-size:14px;">›</span>' : '');
      it.innerHTML = `
        <span class="qusa-split-model-left">${iconHtml}<span>${shortName.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>
        <span style="display:inline-flex;align-items:center;gap:5px;flex-shrink:0;">${rightIndicator}</span>
      `;

      const commitModel = (effortName) => {
        window.__qusaPendingEffortCommit = null;
        subEl.style.display = 'none';
        const es = document.getElementById('qusa-split-effort-sub');
        if (es) es.style.display = 'none';
        if (cfg.activeCustomModelId || cfg.autoModelEnabled) {
          cfg.activeCustomModelId = null;
          cfg.autoModelEnabled = false;
          saveConfig(cfg);
        }
        const targetLevels = getEffortLevelsForModel(itemObj.orig, itemObj.row);
        const forcedEn = (typeof window.__qusaForcedEffortIdx === 'number' && Date.now() - (window.__qusaForcedEffortAt || 0) < 12000 && targetLevels.length > 0)
          ? (targetLevels[Math.min(targetLevels.length - 1, Math.max(0, window.__qusaForcedEffortIdx))] || {}).en
          : '';
        const chosenEff = effortName || forcedEn || fallbackEffEn || 'High';

        const finishUiUpdate = (ok) => {
          if (ok) {
            document.querySelectorAll('[data-qusa-trigger-orig]').forEach((el) => {
              el.setAttribute('data-qusa-trigger-orig', itemObj.orig);
            });
            cfg.autoLastChosenOrig = itemObj.orig;
            saveConfig(cfg);
          }
          syncActiveCustomLabel(cfg);
        };

        if (itemObj.row && itemObj.row.isConnected && menu && menu.isConnected) {
          activateRowSilentlyWithoutFlash(itemObj.row, menu, chosenEff, false, (ok) => {
            if (!ok) {
              // Fallback: silently reopen & click by model name if row didn't commit
              switchRealModelSilently(itemObj.orig, cfg, chosenEff, true).then(finishUiUpdate);
            } else {
              if (findModelMenuContainers().length > 0) {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
              }
              finishUiUpdate(true);
            }
          });
        } else {
          switchRealModelSilently(itemObj.orig, cfg, chosenEff, true).then(finishUiUpdate);
        }
      };

      it.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      it.addEventListener('mousedown', (e) => {
        e.stopPropagation();
      });
      it.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        commitModel('');
      });

      if (allowEffortHover) {
        it.addEventListener('mouseenter', () => {
          if (__qusaSplitHideTimer) { clearTimeout(__qusaSplitHideTimer); __qusaSplitHideTimer = null; }
          const es = ensureEffortSub();
          es.innerHTML = '';
          const effLevels = getEffortLevelsForModel(itemObj.orig, itemObj.row);
          for (const lv of effLevels) {
            const eb = document.createElement('div');
            eb.className = 'qusa-split-model-item';
            eb.textContent = lv.label;
            eb.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); });
            eb.addEventListener('mousedown', (ev) => { ev.stopPropagation(); });
            eb.addEventListener('click', (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              ev.stopImmediatePropagation();
              commitModel(lv.en);
            });
            es.appendChild(eb);
          }
          const ir = it.getBoundingClientRect();
          let ex = ir.right - 2;
          if (ex + 144 > window.innerWidth) ex = Math.max(8, ir.left - 140);
          es.style.left = `${Math.round(ex)}px`;
          es.style.top = `${Math.max(8, Math.round(ir.top - 4))}px`;
          es.style.display = 'block';
        });
      } else {
        it.addEventListener('mouseenter', () => {
          const es = document.getElementById('qusa-split-effort-sub');
          if (es) es.style.display = 'none';
        });
      }

      subEl.appendChild(it);
    }

    subEl.style.display = 'block';
    const cr = catRow.getBoundingClientRect();
    const sw = subEl.offsetWidth || 225;
    const sh = subEl.offsetHeight || 150;
    let sx = cr.right - 2;
    if (sx + sw > window.innerWidth - 10) sx = Math.max(10, cr.left - sw + 2);
    let sy = cr.top - 4;
    if (sy + sh > window.innerHeight - 10) sy = Math.max(10, window.innerHeight - sh - 10);
    subEl.style.left = `${Math.round(sx)}px`;
    subEl.style.top = `${Math.round(sy)}px`;
  };

  const groups = [
    { key: 'gemini', label: 'Gemini', rows: geminiRows, svg: getDefaultModelFamilySvg('Gemini') },
    { key: 'claude', label: 'Claude', rows: claudeRows, svg: getDefaultModelFamilySvg('Claude') },
  ];

  for (const g of groups) {
    if (g.rows.length === 0) continue;
    const cat = document.createElement('div');
    cat.className = 'qusa-split-cat-row';
    cat.setAttribute('data-qusa-skip', '1');
    cat.setAttribute('data-qusa-split-cat', g.key);
    const hasAct = g.rows.some((r) => activeInfo.activeOrig && r.orig.toLowerCase() === activeInfo.activeOrig.toLowerCase());
    cat.innerHTML = `
      <span class="qusa-split-cat-left">
        <span style="display:inline-flex;width:16px;height:16px;flex-shrink:0;">${g.svg}</span>
        <span>${g.label}</span>
        ${hasAct ? '<span style="color:var(--qusa-accent,#60a5fa);font-size:11px;font-weight:700;">●</span>' : ''}
      </span>
      <span style="display:inline-flex;align-items:center;gap:6px;">
        <span class="qusa-split-cat-badge">${g.rows.length}</span>
        <span style="opacity:0.7;font-size:15px;line-height:1;">›</span>
      </span>
    `;
    cat.addEventListener('mouseenter', () => openCategorySub(cat, g.rows));
    cat.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCategorySub(cat, g.rows);
    });
    cat.addEventListener('mouseleave', () => {
      __qusaSplitHideTimer = setTimeout(() => {
        const sm = document.getElementById('qusa-split-model-sub');
        const es = document.getElementById('qusa-split-effort-sub');
        if ((sm && sm.matches(':hover')) || (es && es.matches(':hover'))) return;
        if (sm) sm.style.display = 'none';
        if (es) es.style.display = 'none';
        cat.classList.remove('open');
      }, 170);
    });
    listHost.insertBefore(cat, firstHidden);
  }
}

// --- Error Memory, Relaunch Retry Toast & Direct Prompt Resubmit Helper ---
function cleanUserPromptText(raw) {
  return String(raw || '')
    .replace(/\[Системная инструкция модели\][\s\S]*?\[\/Системная инструкция модели\]\s*/g, '')
    .trim();
}

function getLastUserMessageTextFromDom() {
  const msgs = [...document.querySelectorAll('[data-qusa-msg="1"]')];
  let best = '';
  let bestBottom = -Infinity;
  for (const m of msgs) {
    const r = m.getBoundingClientRect();
    if (r.height > 8 && r.bottom >= bestBottom) {
      const txt = cleanUserPromptText(m.innerText || m.textContent || '');
      if (txt) {
        bestBottom = r.bottom;
        best = txt;
      }
    }
  }
  if (best) return best;
  return cleanUserPromptText(window.__qusaLastSubmittedPrompt?.text || '');
}

function installUserPromptTracker() {
  if (window.__qusaPromptTrackerBound) return;
  window.__qusaPromptTrackerBound = true;
  const captureNow = () => {
    const ed = getComposerEditor();
    if (!ed) return;
    const raw = ed.tagName === 'TEXTAREA' ? ed.value : (ed.innerText || ed.textContent || '');
    const clean = cleanUserPromptText(raw);
    if (clean) {
      window.__qusaLastSubmittedPrompt = {
        text: clean,
        chatTitle: getActiveChatDisplayTitle(),
        at: Date.now(),
      };
    }
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey) captureNow();
  }, true);
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
    if (btn && btn.closest('[data-qusa-composer-box="1"]')) captureNow();
  }, true);
}

function submitPromptToComposer(promptText) {
  const clean = cleanUserPromptText(promptText);
  if (!clean) return false;
  const editor = getComposerEditor();
  if (!editor) return false;

  try {
    editor.focus();
    if (editor.tagName === 'TEXTAREA') {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
      if (setter) setter.call(editor, clean);
      else editor.value = clean;
      editor.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(editor);
      sel.removeAllRanges();
      sel.addRange(range);
      let inserted = false;
      try {
        if (typeof DataTransfer === 'function' && typeof ClipboardEvent === 'function') {
          const dt = new DataTransfer();
          dt.setData('text/plain', clean);
          const pasteEvt = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
          editor.dispatchEvent(pasteEvt);
          if (pasteEvt.defaultPrevented || (editor.innerText || '').includes(clean.slice(0, 16))) {
            inserted = true;
          }
        }
      } catch {}
      if (!inserted) {
        try { document.execCommand('insertText', false, clean); } catch {}
      }
    }

    setTimeout(() => {
      const sendBtn = findComposerSendButton(editor);
      if (sendBtn && !sendBtn.disabled) {
        dispatchRealClick(sendBtn);
      } else {
        editor.focus();
        editor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
      }
    }, 140);
    return true;
  } catch {
    return false;
  }
}

function rememberChatErrorForRelaunch(cfg) {
  if (!cfg) return;
  const now = Date.now();
  if (now - (window.__qusaLastErrRememberAt || 0) < 3500) return;
  const prompt = getLastUserMessageTextFromDom();
  if (!prompt) return;
  const chatTitle = getActiveChatDisplayTitle();
  const prev = cfg.pendingErrorRetry;
  if (prev && prev.sessionId === QUSA_BOOT_SESSION_ID && prev.prompt === prompt && prev.chatTitle === chatTitle) {
    return;
  }
  window.__qusaLastErrRememberAt = now;
  cfg.pendingErrorRetry = {
    chatTitle,
    prompt: prompt.slice(0, 4000),
    at: now,
    sessionId: QUSA_BOOT_SESSION_ID,
  };
  saveConfig(cfg);
}

function clearPendingErrorRetry() {
  const cfg = loadConfig();
  if (cfg && cfg.pendingErrorRetry) {
    cfg.pendingErrorRetry = null;
    saveConfig(cfg);
  }
}

function maybeShowRelaunchErrorRetryToast(cfg) {
  if (window.__qusaRelaunchErrToastChecked) return;
  window.__qusaRelaunchErrToastChecked = true;
  const info = cfg && cfg.pendingErrorRetry;
  if (!info || !info.prompt || info.sessionId === QUSA_BOOT_SESSION_ID) return;
  if (Date.now() - (info.at || 0) > 72 * 3600 * 1000) {
    clearPendingErrorRetry();
    return;
  }

  const old = document.getElementById('qusa-error-retry-toast');
  if (old) old.remove();

  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const toast = document.createElement('div');
  toast.id = 'qusa-error-retry-toast';
  toast.setAttribute('data-qusa-skip', '1');
  toast.innerHTML = `
    <div class="qusa-ert-head">
      <span class="qusa-ert-dot"></span>
      <div class="qusa-ert-title">В прошлом сеансе произошла ошибка</div>
      <button type="button" class="qusa-ert-close" title="Закрыть">✕</button>
    </div>
    <div class="qusa-ert-sub">Чат <b>«${esc(info.chatTitle || 'Чат')}»</b> завершился с ошибкой. Отправить последний запрос ещё раз?</div>
    <div class="qusa-ert-prompt" title="${esc(info.prompt)}">${esc(info.prompt.slice(0, 140))}</div>
    <div class="qusa-ert-actions">
      <button type="button" class="qusa-ert-btn secondary" id="qusa-ert-dismiss">Не сейчас</button>
      <button type="button" class="qusa-ert-btn primary" id="qusa-ert-retry">↻ Повторить запрос</button>
    </div>
  `;

  const dismiss = () => {
    clearPendingErrorRetry();
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 260);
  };

  toast.querySelector('.qusa-ert-close').addEventListener('click', dismiss);
  toast.querySelector('#qusa-ert-dismiss').addEventListener('click', dismiss);
  toast.querySelector('#qusa-ert-retry').addEventListener('click', () => {
    const savedPrompt = info.prompt;
    const targetTitle = (info.chatTitle || '').trim();
    dismiss();

    // Try navigating to the exact chat row in sidebar if it's not currently open
    const curTitle = getActiveChatDisplayTitle();
    let switched = false;
    if (targetTitle && targetTitle !== 'Чат' && curTitle !== targetTitle) {
      const sidebar = document.querySelector('[data-qusa-sidebar="1"]');
      if (sidebar) {
        const rows = sidebar.querySelectorAll('a, button, [role="button"], [data-qusa-chat-row="1"]');
        for (const row of rows) {
          const rt = (row.textContent || '').trim();
          if (rt && rt.toLowerCase().includes(targetTitle.toLowerCase().slice(0, 22))) {
            dispatchRealClick(row);
            switched = true;
            break;
          }
        }
      }
    }
    setTimeout(() => {
      submitPromptToComposer(savedPrompt);
    }, switched ? 550 : 120);
  });

  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
}

function extractRetryPromptForTarget(targetEl, clickY) {
  if (!targetEl || !targetEl.closest) return '';
  if (targetEl.closest('[data-qusa-sidebar="1"], aside, nav, header, [data-qusa-composer-box="1"], #qusa-theme-modal, #qusa-newchat-board, [role="dialog"]')) {
    return '';
  }
  const directMsg = targetEl.closest('[data-qusa-msg="1"]');
  if (directMsg) {
    return cleanUserPromptText(directMsg.innerText || directMsg.textContent || '');
  }
  // If user right-clicked on an agent reply / error block inside chat thread, grab the nearest preceding user message!
  if (targetEl.closest('main, .prose, [data-qusa-error-banner="1"], .qusa-error-solution-card')) {
    const msgs = [...document.querySelectorAll('[data-qusa-msg="1"]')];
    let nearest = '';
    let bestTop = -Infinity;
    for (const m of msgs) {
      const r = m.getBoundingClientRect();
      if (r.height > 8 && r.top <= clickY + 24 && r.top >= bestTop) {
        const t = cleanUserPromptText(m.innerText || m.textContent || '');
        if (t) {
          bestTop = r.top;
          nearest = t;
        }
      }
    }
    return nearest || getLastUserMessageTextFromDom();
  }
  return '';
}

// --- Unified Translucent Liquid Glass Russian Context Menu (replaces native English Cut/Copy/Paste/Select All & app menus) ---
function installGlassContextMenu() {
  if (window.__qusaGlassCtxInstalled) return;
  window.__qusaGlassCtxInstalled = true;

  const CTX_TRANSLATIONS = {
    'cut': 'Вырезать',
    'copy': 'Копировать',
    'paste': 'Вставить',
    'paste and match style': 'Вставить без форматирования',
    'select all': 'Выделить всё',
    'undo': 'Отменить',
    'redo': 'Повторить',
    'delete': 'Удалить',
    'rename': 'Переименовать',
    'duplicate': 'Дублировать',
    'pin': 'Закрепить',
    'unpin': 'Открепить',
    'archive': 'Архивировать',
    'unarchive': 'Разархивировать',
    'copy link': 'Копировать ссылку',
    'copy link address': 'Копировать ссылку',
    'copy image': 'Копировать изображение',
    'copy image address': 'Копировать адрес изображения',
    'copy path': 'Копировать путь',
    'copy relative path': 'Копировать относительный путь',
    'reveal in file explorer': 'Показать в проводнике',
    'open in terminal': 'Открыть в терминале',
    'open in new tab': 'Открыть в новой вкладке',
    'open in browser': 'Открыть в браузере',
    'open external': 'Открыть снаружи',
    'reload': 'Перезагрузить',
    'inspect': 'Проверить элемент',
    'inspect element': 'Проверить элемент',
    'back': 'Назад',
    'forward': 'Вперёд',
    'save image as...': 'Сохранить изображение как…',
    'look up': 'Найти определение',
    'search with google': 'Искать в Google',
    'add to dictionary': 'Добавить в словарь',
    'emoji & symbols': 'Эмодзи и символы',
  };

  const translateCtxLabel = (raw) => {
    const clean = String(raw || '').replace(/&/g, '').trim();
    if (!clean) return '';
    const low = clean.toLowerCase();
    if (CTX_TRANSLATIONS[low]) return CTX_TRANSLATIONS[low];
    try {
      const cfg = loadConfig();
      if (typeof translateTextValue === 'function') {
        const tr = translateTextValue(clean, cfg);
        if (tr && tr !== clean) return tr;
      }
    } catch {}
    return clean;
  };

  let lastX = 240;
  let lastY = 240;
  let lastCtxTarget = null;
  document.addEventListener('contextmenu', (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    lastCtxTarget = e.target;
  }, true);
  // Track ALL mouse buttons (including left-click on "⋮" buttons!) so window:show-context-menu opens right at the cursor
  document.addEventListener('pointerdown', (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
  }, true);

  let menuEl = document.getElementById('qusa-glass-ctx-menu');
  if (!menuEl) {
    menuEl = document.createElement('div');
    menuEl.id = 'qusa-glass-ctx-menu';
    menuEl.setAttribute('data-qusa-skip', '1');
    document.body.appendChild(menuEl);
  }

  let subMenus = [];
  let activeSubOwners = [];
  let activeResolver = null;

  const closeMenu = (result = null) => {
    menuEl.classList.remove('open');
    menuEl.innerHTML = '';
    subMenus.forEach((s) => s.remove());
    subMenus = [];
    activeSubOwners = [];
    if (activeResolver) {
      const fn = activeResolver;
      activeResolver = null;
      fn(result);
    }
  };
  window.__qusaCloseGlassContextMenu = () => closeMenu(null);

  const renderItemsInto = (container, items, onPick, depth = 0) => {
    container.innerHTML = '';
    for (const item of items) {
      if (!item || item.visible === false) continue;
      if (item.type === 'separator') {
        const sep = document.createElement('div');
        sep.className = 'qusa-glass-ctx-sep';
        container.appendChild(sep);
        continue;
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qusa-glass-ctx-item';
      if (item.disabled || item.enabled === false) btn.disabled = true;

      const labelSpan = document.createElement('span');
      labelSpan.textContent = translateCtxLabel(item.label || item.role || item.id || '');
      btn.appendChild(labelSpan);

      const subList = Array.isArray(item.submenu) ? item.submenu.filter((x) => x && x.visible !== false) : [];
      const hasSub = (item.type === 'submenu' || subList.length > 0) && subList.length > 0;
      btn.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      });
      if (hasSub) {
        const arrow = document.createElement('span');
        arrow.className = 'qusa-glass-ctx-accel';
        arrow.textContent = '›';
        btn.appendChild(arrow);
        btn.addEventListener('mouseenter', () => {
          if (btn.disabled) return;
          if (activeSubOwners[depth] === btn) return;
          while (subMenus.length > depth) {
            const popped = subMenus.pop();
            activeSubOwners.pop();
            if (popped) popped.remove();
          }
          const sub = document.createElement('div');
          sub.className = 'qusa-glass-ctx-sub open';
          sub.setAttribute('data-qusa-skip', '1');
          renderItemsInto(sub, subList, onPick, depth + 1);
          document.body.appendChild(sub);
          subMenus.push(sub);
          activeSubOwners.push(btn);
          const br = btn.getBoundingClientRect();
          const sw = sub.offsetWidth || 196;
          const sh = sub.offsetHeight || 120;
          // Zero-gap overlap (-2px) so moving cursor horizontally into submenu NEVER drops hover!
          let sx = br.right - 2;
          if (sx + sw > window.innerWidth - 10) sx = Math.max(10, br.left - sw + 2);
          let sy = br.top - 4;
          if (sy + sh > window.innerHeight - 10) sy = Math.max(10, window.innerHeight - sh - 10);
          sub.style.left = `${Math.round(sx)}px`;
          sub.style.top = `${Math.round(sy)}px`;
        });
      } else {
        const rightHint = item.checked ? '✓' : (item.accelerator ? String(item.accelerator).replace(/CommandOrControl/gi, 'Ctrl') : '');
        if (rightHint) {
          const acc = document.createElement('span');
          acc.className = 'qusa-glass-ctx-accel';
          acc.textContent = rightHint;
          btn.appendChild(acc);
        }
        btn.addEventListener('mouseenter', () => {
          while (subMenus.length > depth) {
            const popped = subMenus.pop();
            activeSubOwners.pop();
            if (popped) popped.remove();
          }
        });
        btn.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          onPick(item);
        });
      }
      container.appendChild(btn);
    }
  };

  const openGlassMenu = (items, x, y, onPick) => {
    closeMenu(null);
    return new Promise((resolve) => {
      activeResolver = resolve;
      renderItemsInto(menuEl, items, (picked) => {
        const fn = activeResolver;
        activeResolver = null;
        menuEl.classList.remove('open');
        menuEl.innerHTML = '';
        subMenus.forEach((s) => s.remove());
        subMenus = [];
        try {
          if (onPick) onPick(picked);
        } catch {}
        if (fn) fn(picked ? (picked.id ?? null) : null);
      }, 0);
      menuEl.classList.add('open');
      const mw = menuEl.offsetWidth || 200;
      const mh = menuEl.offsetHeight || 150;
      const px = Math.min(window.innerWidth - mw - 10, Math.max(10, x));
      const py = Math.min(window.innerHeight - mh - 10, Math.max(10, y));
      menuEl.style.left = `${Math.round(px)}px`;
      menuEl.style.top = `${Math.round(py)}px`;
    });
  };

  window.__qusaShowGlassContextMenu = (items) => {
    if (!Array.isArray(items) || items.length === 0) return Promise.resolve(null);
    const retryPrompt = extractRetryPromptForTarget(lastCtxTarget, lastY);
    const alreadyHasRetry = items.some((it) => it && /retry|повторить/i.test(String(it.label || it.id || '')));
    const finalItems = (retryPrompt && !alreadyHasRetry)
      ? [{ id: '__qusa_retry_prompt__', label: '↻ Повторить', disabled: false }, { type: 'separator' }, ...items]
      : items;
    return openGlassMenu(finalItems, lastX, lastY, (picked) => {
      if (picked && picked.id === '__qusa_retry_prompt__') {
        submitPromptToComposer(retryPrompt);
      }
    });
  };

  document.addEventListener('mousedown', (e) => {
    if (!menuEl.classList.contains('open')) return;
    if (e.target && e.target.closest && e.target.closest('#qusa-glass-ctx-menu, .qusa-glass-ctx-sub')) return;
    closeMenu(null);
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuEl.classList.contains('open')) {
      closeMenu(null);
    }
  }, true);
  window.addEventListener('blur', () => closeMenu(null));
  window.addEventListener('resize', () => closeMenu(null));

  // Intercept native Chromium Cut/Copy/Paste/Select All right-click menu -> show our Liquid Glass Russian menu instead!
  document.addEventListener('contextmenu', (e) => {
    if (e.defaultPrevented) return;
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#qusa-music-fullscreen, #qusa-glass-ctx-menu, .qusa-glass-ctx-sub')) return;

    const editable = t.closest('input, textarea, [contenteditable="true"], [data-lexical-editor], [role="textbox"]');
    const linkEl = t.closest('a[href]');
    const sel = window.getSelection ? window.getSelection() : null;
    const selText = sel ? String(sel.toString() || '') : '';
    const isInput = editable && (editable.tagName === 'INPUT' || editable.tagName === 'TEXTAREA');
    const hasInputSel = isInput && typeof editable.selectionStart === 'number' && editable.selectionEnd > editable.selectionStart;
    const hasSelection = selText.length > 0 || hasInputSel;

    e.preventDefault();
    const targetEl = editable || t;

    const retryPromptText = !editable ? extractRetryPromptForTarget(t, e.clientY) : '';
    const menuItems = editable
      ? [
          { id: 'cut', label: 'Вырезать', accelerator: 'Ctrl+X', disabled: !hasSelection },
          { id: 'copy', label: 'Копировать', accelerator: 'Ctrl+C', disabled: !hasSelection },
          { id: 'paste', label: 'Вставить', accelerator: 'Ctrl+V', disabled: false },
          { type: 'separator' },
          { id: 'selectAll', label: 'Выделить всё', accelerator: 'Ctrl+A', disabled: false },
        ]
      : [
          ...(retryPromptText ? [{ id: 'qusaRetryPrompt', label: '↻ Повторить', disabled: false }, { type: 'separator' }] : []),
          ...(linkEl ? [{ id: 'copyLink', label: 'Копировать ссылку', disabled: false }] : []),
          { id: 'copy', label: 'Копировать', accelerator: 'Ctrl+C', disabled: !hasSelection },
          { id: 'selectAll', label: 'Выделить всё', accelerator: 'Ctrl+A', disabled: false },
        ];

    openGlassMenu(menuItems, e.clientX, e.clientY, (picked) => {
      if (!picked || !picked.id) return;
      if (picked.id === 'qusaRetryPrompt' && retryPromptText) {
        submitPromptToComposer(retryPromptText);
        return;
      }
      try {
        if (editable && typeof editable.focus === 'function') editable.focus();
      } catch {}
      if (picked.id === 'copyLink' && linkEl && linkEl.href) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(linkEl.href).catch(() => {});
        }
      } else if (picked.id === 'cut') {
        try { document.execCommand('cut'); } catch {}
      } else if (picked.id === 'copy') {
        let copied = false;
        try { copied = document.execCommand('copy'); } catch {}
        if (!copied && hasSelection && navigator.clipboard && navigator.clipboard.writeText) {
          const txt = hasInputSel ? editable.value.slice(editable.selectionStart, editable.selectionEnd) : selText;
          navigator.clipboard.writeText(txt).catch(() => {});
        }
      } else if (picked.id === 'paste') {
        if (window.qusaBridge && typeof window.qusaBridge.pasteClipboard === 'function') {
          window.qusaBridge.pasteClipboard().then((res) => {
            if (!res || !res.ok) {
              try { document.execCommand('paste'); } catch {}
            }
          }).catch(() => {
            try { document.execCommand('paste'); } catch {}
          });
        } else {
          try { document.execCommand('paste'); } catch {}
        }
      } else if (picked.id === 'selectAll') {
        if (isInput) {
          try { editable.select(); } catch {}
        } else if (editable) {
          try { document.execCommand('selectAll'); } catch {}
        } else {
          // Scope selection strictly to the clicked message/code block — NEVER select the entire Antigravity UI!
          try {
            const scope = targetEl.closest('.prose, [data-qusa-msg="1"], pre, code') || targetEl;
            const range = document.createRange();
            range.selectNodeContents(scope);
            const s = window.getSelection();
            if (s) { s.removeAllRanges(); s.addRange(range); }
          } catch {}
        }
      }
    });
  }, false);
}

function initQusaCustomUI() {
  const cfg = loadConfig();
  const boot = () => {
    if (!document.head || !document.body) return;
    injectStyles(cfg);
    applyCustomFont(cfg);
    updateBackgroundLayer(cfg);
    mountTransparentWindowControls();
    installGlassContextMenu();
    installComposerCursorFx();
    installUserPromptTracker();
    installMusicIsland();
    installAnimatedTyping(cfg);
    createStyleUI(cfg);
    installQuotaFetchInterceptor(cfg);
    installCustomPromptInterceptor(cfg);
    installTelemetryBar(cfg);
    makeLayoutTranslucent();
    hideCustomPromptsInChat();

    setTimeout(() => {
      mountTransparentWindowControls();
      mountStyleButtonNextToSettings(cfg);
      makeLayoutTranslucent();
      if (cfg.ruEnabled) translateTree(document.body, cfg);
      applyModelVisuals(cfg);
      updateComposerWidgets(cfg);
      hideCustomPromptsInChat();
    }, 600);
    setTimeout(() => {
      mountTransparentWindowControls();
      mountStyleButtonNextToSettings(cfg);
      makeLayoutTranslucent();
      if (cfg.ruEnabled) translateTree(document.body, cfg);
      applyModelVisuals(cfg);
      updateComposerWidgets(cfg);
      hideCustomPromptsInChat();
      maybeShowRelaunchErrorRetryToast(cfg);
    }, 1800);

    if (cfg.ruEnabled) {
      translateTree(document.body, cfg);
    }
    applyModelVisuals(cfg);
    updateComposerWidgets(cfg);

    let layoutTimer = null;
    let menuTimer = null;
    const observer = new MutationObserver((mutations) => {
      // Fast-path: ignore mutations inside our own [data-qusa-skip="1"] overlays AND inside active typing editors (prevents growing typing lag!)
      let hasAppMutation = false;
      for (const m of mutations) {
        const tgt = m.target;
        const elTgt = tgt && tgt.nodeType === Node.ELEMENT_NODE ? tgt : (tgt ? tgt.parentElement : null);
        if (elTgt && elTgt.closest && elTgt.closest('[data-qusa-skip="1"], [data-lexical-editor="true"], [contenteditable="true"], textarea, input')) continue;
        if (m.type === 'characterData') {
          if (Date.now() - (window.__qusaLastKeystrokeAt || 0) < 900) continue;
        }
        if (m.type === 'childList') {
          let onlyQusa = true;
          for (const n of m.addedNodes) {
            if (!(n.nodeType === Node.ELEMENT_NODE && (n.getAttribute('data-qusa-skip') === '1' || (n.id && n.id.startsWith('qusa-'))))) {
              onlyQusa = false; break;
            }
          }
          if (onlyQusa) {
            for (const n of m.removedNodes) {
              if (!(n.nodeType === Node.ELEMENT_NODE && (n.getAttribute('data-qusa-skip') === '1' || (n.id && n.id.startsWith('qusa-'))))) {
                onlyQusa = false; break;
              }
            }
          }
          if (onlyQusa) continue;
        }
        hasAppMutation = true;
        break;
      }
      if (!hasAppMutation) return;

      if (!menuTimer) {
        menuTimer = setTimeout(() => {
          menuTimer = null;
          if (Date.now() - (window.__qusaLastKeystrokeAt || 0) < 550) return;
          if (!document.getElementById('qusa-win-controls')) mountTransparentWindowControls();
          if (!document.getElementById('qusa-sidebar-style-btn') || !document.getElementById('qusa-sidebar-pets-btn') || !document.getElementById('qusa-sidebar-accounts-btn')) {
            mountStyleButtonNextToSettings(cfg);
          } else {
            syncLoginScreenAccountsPill();
          }
          if (document.querySelector('[role="menu"], [role="listbox"], [data-radix-popper-content-wrapper], [class*="popover"], [class*="Popover"], [class*="dropdown"], [class*="Dropdown"]')) {
            syncModelDropdowns(cfg);
            syncSettingsFontPicker(cfg);
            syncSubmenuGlassPortals();
            scrapeVisibleUsageMenuQuota();
          } else {
            document.querySelectorAll('.qusa-submenu-glass-portal').forEach((p) => p.remove());
            const csub = document.getElementById('qusa-carbon-sub');
            if (csub) csub.style.display = 'none';
          }
          scanErrorBannersForQuotaExhaustion(cfg);
          if (cfg.autoModelEnabled || cfg.activeCustomModelId || Object.keys(cfg.modelRenames || {}).length > 0) {
            syncActiveCustomLabel(cfg);
          }
          updateComposerWidgets(cfg);
          if ((cfg.customModels && cfg.customModels.length > 0) || cfg.workspaceMode === 'work' || (cfg.workChats && cfg.workChats.length > 0)) {
            hideCustomPromptsInChat();
          }
        }, 120);
      }

      if (!layoutTimer) {
        layoutTimer = setTimeout(() => {
          layoutTimer = null;
          if (Date.now() - (window.__qusaLastKeystrokeAt || 0) < 900) return;
          makeLayoutTranslucent();
          if (document.querySelector('[role="menu"], [role="listbox"]')) {
            applyModelVisuals(cfg);
          }
        }, 1800);
      }

      // Smooth stream reveal for newly appended AI text blocks in chat when Animated Typing is enabled
      if (cfg.animatedTypingEnabled !== false && Date.now() - (window.__qusaBootedAt || 0) > 2800) {
        for (const m of mutations) {
          if (m.type === 'childList') {
            for (const added of m.addedNodes) {
              if (added.nodeType === Node.ELEMENT_NODE && added.closest && added.closest('.prose')) {
                if (added.matches('p, li, h1, h2, h3, h4, blockquote, pre') && !added.classList.contains('qusa-stream-reveal')) {
                  added.classList.add('qusa-stream-reveal');
                }
              }
            }
          }
        }
      }

      if (!cfg.ruEnabled) return;
      for (const m of mutations) {
        if (m.type === 'attributes' && m.target && m.target.nodeType === Node.ELEMENT_NODE && !shouldSkipTranslation(m.target)) {
          const attrName = m.attributeName;
          if (attrName) {
            const val = m.target.getAttribute(attrName);
            if (val) {
              const next = translateTextValue(val, cfg);
              if (next !== val) m.target.setAttribute(attrName, next);
            }
          }
        } else if (m.type === 'characterData' && m.target.parentElement && !shouldSkipTranslation(m.target.parentElement)) {
          const next = translateTextValue(m.target.nodeValue, cfg);
          if (next !== m.target.nodeValue) m.target.nodeValue = next;
        } else if (m.type === 'childList') {
          for (const added of m.addedNodes) {
            if (added.nodeType === Node.ELEMENT_NODE || added.nodeType === Node.TEXT_NODE) {
              translateTree(added, cfg);
            }
          }
        }
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['title', 'aria-label', 'data-tooltip', 'data-tip'],
    });
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}

initQusaCustomUI();
})();
