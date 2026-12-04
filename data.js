window.HF = {
  s: (d) => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">' + d + '</svg>',
  mk: (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  },
  $: (id) => document.getElementById(id),
  LANG: {
    ru: {
      apps: {
        settings: 'Настройки', notes: 'Заметки', gallery: 'Фото', camera: 'Камера',
        weather: 'Погода', files: 'Файлы', maps: 'Карты', store: 'Маркет',
        games: 'Игры', video: 'Видео', wallet: 'Кошелёк', compass: 'Компас',
        phone: 'Телефон', messages: 'Сообщения', browser: 'Браузер',
        calc: 'Калькулятор', music: 'Музыка', clock: 'Часы'
      },
      folderTools: 'Инструменты', folderNew: 'Папка', dateStr: 'Воскресенье, 29 ноября',
      notePh: 'Новая заметка...', appWorks: 'Модуль активен.',
      hfAcc: 'HFOS Account', hfAccSub: 'Облачная синхронизация • Активен',
      sAbout: 'О телефоне', sDisp: 'Экран и яркость', sWall: 'Обои', sTheme: 'Оформление',
      sPass: 'Пароль и отпечаток', sUtils: 'Утилиты', sLang: 'Язык / Language',
      subIcons: 'Иконки и форма', subIconsSub: 'Пак, размер, перекрас',
      subLock: 'AOD и блокировка', subLockSub: 'Часы, палитра, Glow, AOD',
      subWidgets: 'Виджеты', subWidgetsSub: 'Часы 4×2 / 2×3 и стекло',
      subAnim: 'Анимации и жесты', subAnimSub: 'ColorOS физика, бюджетка',
      subGlass: 'iOS Liquid Glass', subGlassSub: 'Цветное преломление граней',
      devName: 'Название устройства', theme: 'Тема', light: 'Светлая', dark: 'Тёмная', bright: 'Яркость',
      tabWall: 'Обои', tabSuper: 'Суперобои', tabFiles: 'Из файлов',
      catGeo: 'Геометрия 3D', catPrism: 'Жидкое стекло', catNebula: 'Глубокая туманность',
      catWaves: 'Хроматические волны', catRings: 'Квантовые кольца',
      catOrbit: 'Солнечная система', catMono: 'Монолит 3D', catCrystal: 'Кристалл 3D',
      catColor: 'Цвет', catEclipse: 'Солнечное затмение', catAurora: 'Полярное сияние',
      pvAod: 'AOD', pvLock: 'Блокировка', pvHome: 'Рабочий стол', pvApply: 'Применить',
      icStyle: 'Стиль иконок', icNew: 'HyperFlux New', icClassic: 'Classic', icDark: 'Dark', icTint: 'Свой перекрас',
      icColor: 'Цвет перекраса', icSize: 'Размер иконок', icShape: 'Форма иконок',
      sq: 'Квадрат', rSq: 'Скруглённые', rnd: 'Круглые',
      wClock: 'Виджет часов', add: 'Добавить', del: 'Убрать',
      toHor: 'Горизонт. (4×2)', toVer: 'Вертик. (2×3)', wGlass: 'Фон виджета', wTrans: 'Прозрачный', wBlur: 'Стекло',
      aodOn: 'Режим AOD', aodWall: 'Обои на AOD', lPos: 'Позиция часов', top: 'Вверху', mid: 'Середина', bot: 'Внизу',
      lView: 'Вид часов', hor: 'Горизонтальные', ver: 'Вертикальные', cSize: 'Размер часов',
      cMode: 'Режим цвета', cOne: '1 цвет', cTwo: '2 цвета', cPickH: 'Часы', cPickM: 'Минуты',
      cGlow: 'Свечение (Glow)', alignW: 'По ширине', left: 'Слева', center: 'Центр', right: 'Справа',
      fontW: 'Шрифт', thin: 'Тонкий', bold: 'Жирный',
      fpAnim: 'Анимация отпечатка', fpClean: 'Чистый', fpCyber: 'Кибер-волна', fpSolar: 'Солнце', fpQuant: 'Вихрь (5 колец)',
      pinTitle: 'Пароль (PIN)', pinOff: 'Выключен', pinSet: 'Включить (1234)', pinPrompt: 'Введите PIN (1234)',
      budgetMode: 'Режим бюджетки', unlockAnim: 'Анимация разблокировки', uSlide: 'Шторка', uCasc: 'Волна', uZoom: 'Зум',
      enhAnim: 'Улучшенные анимации', enhTex: 'Улучшенные материалы (28px)',
      animStyle: 'Стиль анимаций', dyn: 'Динамичный', lin: 'Линейный',
      animSpd: 'Скорость анимаций', fast: 'Быстро', std: 'Стандарт', slow: 'Медленно',
      nav: 'Навигация', gest: 'Жесты', btns3: '3 кнопки',
      uRadius: 'Скругление корпуса', uBezel: 'Толщина рамок', uBezelCol: 'Цвет рамок',
      langTitle: 'Язык системы', author: 'Автор проекта',
      restore: 'Восстановление', resetBtn: 'Сбросить рабочий стол и настройки',
      on: 'Вкл.', off: 'Выкл.', reboot: 'Перезагрузка', powerOff: 'Выключение', cancel: 'Отмена'
    },
    en: {
      apps: {
        settings: 'Settings', notes: 'Notes', gallery: 'Photos', camera: 'Camera',
        weather: 'Weather', files: 'Files', maps: 'Maps', store: 'Store',
        games: 'Games', video: 'Video', wallet: 'Wallet', compass: 'Compass',
        phone: 'Phone', messages: 'Messages', browser: 'Browser',
        calc: 'Calculator', music: 'Music', clock: 'Clock'
      },
      folderTools: 'Tools', folderNew: 'Folder', dateStr: 'Sunday, Nov 29',
      notePh: 'New note...', appWorks: 'Module active.',
      hfAcc: 'HFOS Account', hfAccSub: 'Cloud Sync • Active',
      sAbout: 'About Phone', sDisp: 'Display & Brightness', sWall: 'Wallpapers', sTheme: 'Appearance',
      sPass: 'Password & Fingerprint', sUtils: 'Utilities', sLang: 'Language / Язык',
      subIcons: 'Icons & Shape', subIconsSub: 'Pack, size, custom tint',
      subLock: 'AOD & Lock Screen', subLockSub: 'Clock, palette, Glow, AOD',
      subWidgets: 'Widgets', subWidgetsSub: 'Clock 4×2 / 2×3 & glass',
      subAnim: 'Animations & Gestures', subAnimSub: 'ColorOS physics, budget',
      subGlass: 'iOS Liquid Glass', subGlassSub: 'Chromatic edge refraction',
      devName: 'Device Name', theme: 'Theme', light: 'Light', dark: 'Dark', bright: 'Brightness',
      tabWall: 'Wallpapers', tabSuper: 'Super Wallpapers', tabFiles: 'From Files',
      catGeo: 'Geometry 3D', catPrism: 'Liquid Prism', catNebula: 'Deep Nebula',
      catWaves: 'Chroma Waves', catRings: 'Quantum Rings',
      catOrbit: 'Solar System', catMono: 'Monolith 3D', catCrystal: 'Crystal 3D',
      catColor: 'Color', catEclipse: 'Solar Eclipse', catAurora: 'Northern Aurora',
      pvAod: 'AOD', pvLock: 'Lock Screen', pvHome: 'Home Screen', pvApply: 'Apply',
      icStyle: 'Icon Pack', icNew: 'HyperFlux New', icClassic: 'Classic', icDark: 'Dark', icTint: 'Custom Tint',
      icColor: 'Tint Color', icSize: 'Icon Size', icShape: 'Icon Shape',
      sq: 'Square', rSq: 'Squircle', rnd: 'Circle',
      wClock: 'Clock Widget', add: 'Add', del: 'Remove',
      toHor: 'Horiz. (4×2)', toVer: 'Vert. (2×3)', wGlass: 'Widget Style', wTrans: 'Transparent', wBlur: 'Frosted Glass',
      aodOn: 'Always-On Display', aodWall: 'AOD Wallpaper', lPos: 'Clock Position', top: 'Top', mid: 'Center', bot: 'Bottom',
      lView: 'Clock Layout', hor: 'Horizontal', ver: 'Vertical', cSize: 'Clock Size',
      cMode: 'Color Mode', cOne: '1 Color', cTwo: '2 Colors', cPickH: 'Hours', cPickM: 'Minutes',
      cGlow: 'Glow Effect', alignW: 'Alignment', left: 'Left', center: 'Center', right: 'Right',
      fontW: 'Font Weight', thin: 'Thin', bold: 'Bold',
      fpAnim: 'Fingerprint Effect', fpClean: 'Clean', fpCyber: 'Cyber Wave', fpSolar: 'Solar', fpQuant: 'Vortex (5 rings)',
      pinTitle: 'Passcode (PIN)', pinOff: 'Off', pinSet: 'Enable (1234)', pinPrompt: 'Enter PIN (1234)',
      budgetMode: 'Budget Device Mode', unlockAnim: 'Unlock Animation', uSlide: 'Slide', uCasc: 'Cascade', uZoom: 'Zoom',
      enhAnim: 'Enhanced Animations', enhTex: 'Enhanced Materials (28px)',
      animStyle: 'Animation Style', dyn: 'Dynamic', lin: 'Linear',
      animSpd: 'Animation Speed', fast: 'Fast', std: 'Standard', slow: 'Slow',
      nav: 'Navigation', gest: 'Gestures', btns3: '3 Buttons',
      uRadius: 'Corner Radius', uBezel: 'Bezel Width', uBezelCol: 'Bezel Color',
      langTitle: 'System Language', author: 'Project Author',
      restore: 'System Reset', resetBtn: 'Reset Desktop & Settings',
      on: 'On', off: 'Off', reboot: 'Reboot', powerOff: 'Power Off', cancel: 'Cancel'
    }
  },
  STRIPE_COLORS: [
    { name: 'Белый / Красный', bg: 'linear-gradient(142deg,#f8fafc 44%,#ef4444 45%,#ef4444 50%,#f8fafc 51%,#f8fafc 54%,#dc2626 55%,#dc2626 58%,#e2e8f0 59%)', full: 'linear-gradient(180deg,#f8fafc 46%,#ef4444 46.2%,#ef4444 50%,#f8fafc 50.2%,#f8fafc 53%,#dc2626 53.2%,#dc2626 55.5%,#e2e8f0 55.7%)' },
    { name: 'Красный / Белый', bg: 'linear-gradient(142deg,#dc2626 44%,#fff 45%,#fff 50%,#dc2626 51%,#dc2626 54%,#f8fafc 55%,#f8fafc 58%,#b91c1c 59%)', full: 'linear-gradient(180deg,#dc2626 46%,#fff 46.2%,#fff 50%,#dc2626 50.2%,#dc2626 53%,#f8fafc 53.2%,#f8fafc 55.5%,#b91c1c 55.7%)' },
    { name: 'Фиолет / Зелёный', bg: 'linear-gradient(142deg,#3b0764 44%,#22c55e 45%,#22c55e 50%,#3b0764 51%,#3b0764 54%,#16a34a 55%,#16a34a 58%,#2e1065 59%)', full: 'linear-gradient(180deg,#3b0764 46%,#22c55e 46.2%,#22c55e 50%,#3b0764 50.2%,#3b0764 53%,#16a34a 53.2%,#16a34a 55.5%,#2e1065 55.7%)' },
    { name: 'Зелёный / Фиолет', bg: 'linear-gradient(142deg,#16a34a 44%,#a855f7 45%,#a855f7 50%,#16a34a 51%,#16a34a 54%,#9333ea 55%,#9333ea 58%,#15803d 59%)', full: 'linear-gradient(180deg,#16a34a 46%,#a855f7 46.2%,#a855f7 50%,#16a34a 50.2%,#16a34a 53%,#9333ea 53.2%,#9333ea 55.5%,#15803d 55.7%)' },
    { name: 'Жёлтый / Фиолет', bg: 'linear-gradient(142deg,#facc15 44%,#7e22ce 45%,#7e22ce 50%,#facc15 51%,#facc15 54%,#6b21a8 55%,#6b21a8 58%,#eab308 59%)', full: 'linear-gradient(180deg,#facc15 46%,#7e22ce 46.2%,#7e22ce 50%,#facc15 50.2%,#facc15 53%,#6b21a8 53.2%,#6b21a8 55.5%,#eab308 55.7%)' },
    { name: 'Фиолет / Жёлтый', bg: 'linear-gradient(142deg,#6b21a8 44%,#facc15 45%,#facc15 50%,#6b21a8 51%,#6b21a8 54%,#fde047 55%,#fde047 58%,#581c87 59%)', full: 'linear-gradient(180deg,#6b21a8 46%,#facc15 46.2%,#facc15 50%,#6b21a8 50.2%,#6b21a8 53%,#fde047 53.2%,#fde047 55.5%,#581c87 55.7%)' },
    { name: 'Чёрный / Циан', bg: 'linear-gradient(142deg,#09090b 44%,#06b6d4 45%,#06b6d4 50%,#09090b 51%,#09090b 54%,#22d3ee 55%,#22d3ee 58%,#18181b 59%)', full: 'linear-gradient(180deg,#09090b 46%,#06b6d4 46.2%,#06b6d4 50%,#09090b 50.2%,#09090b 53%,#22d3ee 53.2%,#22d3ee 55.5%,#18181b 55.7%)' },
    { name: 'Синий / Оранж', bg: 'linear-gradient(142deg,#1e3a8a 44%,#f97316 45%,#f97316 50%,#1e3a8a 51%,#1e3a8a 54%,#ea580c 55%,#ea580c 58%,#172554 59%)', full: 'linear-gradient(180deg,#1e3a8a 46%,#f97316 46.2%,#f97316 50%,#1e3a8a 50.2%,#1e3a8a 53%,#ea580c 53.2%,#ea580c 55.5%,#172554 55.7%)' },
    { name: 'Изумруд / Золото', bg: 'linear-gradient(142deg,#064e3b 44%,#fbbf24 45%,#fbbf24 50%,#064e3b 51%,#064e3b 54%,#f59e0b 55%,#f59e0b 58%,#022c22 59%)', full: 'linear-gradient(180deg,#064e3b 46%,#fbbf24 46.2%,#fbbf24 50%,#064e3b 50.2%,#064e3b 53%,#f59e0b 53.2%,#f59e0b 55.5%,#022c22 55.7%)' },
    { name: 'Графит / Алый', bg: 'linear-gradient(142deg,#18181b 44%,#f43f5e 45%,#f43f5e 50%,#18181b 51%,#18181b 54%,#e11d48 55%,#e11d48 58%,#09090b 59%)', full: 'linear-gradient(180deg,#18181b 46%,#f43f5e 46.2%,#f43f5e 50%,#18181b 50.2%,#18181b 53%,#e11d48 53.2%,#e11d48 55.5%,#09090b 55.7%)' },
    { name: 'Небо / Синий', bg: 'linear-gradient(142deg,#e0f2fe 44%,#2563eb 45%,#2563eb 50%,#e0f2fe 51%,#e0f2fe 54%,#1d4ed8 55%,#1d4ed8 58%,#bae6fd 59%)', full: 'linear-gradient(180deg,#e0f2fe 46%,#2563eb 46.2%,#2563eb 50%,#e0f2fe 50.2%,#e0f2fe 53%,#1d4ed8 53.2%,#1d4ed8 55.5%,#bae6fd 55.7%)' },
    { name: 'Розовый / Индиго', bg: 'linear-gradient(142deg,#fce7f3 44%,#6366f1 45%,#6366f1 50%,#fce7f3 51%,#fce7f3 54%,#4f46e5 55%,#4f46e5 58%,#fbcfe8 59%)', full: 'linear-gradient(180deg,#fce7f3 46%,#6366f1 46.2%,#6366f1 50%,#fce7f3 50.2%,#fce7f3 53%,#4f46e5 53.2%,#4f46e5 55.5%,#fbcfe8 55.7%)' }
  ]
};
(() => {
  const { s } = window.HF;
  window.HF.APPS = new Map([
    ['settings', { bg: 'linear-gradient(135deg,#64748b,#334155)', darkCol: '#94a3b8', icon: s('<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>') }],
    ['notes', { bg: 'linear-gradient(135deg,#f59e0b,#d97706)', darkCol: '#fbbf24', icon: s('<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>') }],
    ['gallery', { bg: 'linear-gradient(135deg,#38bdf8,#2563eb)', darkCol: '#38bdf8', icon: s('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>') }],
    ['camera', { bg: 'linear-gradient(135deg,#334155,#0f172a)', darkCol: '#e2e8f0', icon: s('<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>') }],
    ['weather', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', darkCol: '#38bdf8', icon: s('<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2"/>') }],
    ['files', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', darkCol: '#60a5fa', icon: s('<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>') }],
    ['maps', { bg: 'linear-gradient(135deg,#14b8a6,#0f766e)', darkCol: '#2dd4bf', icon: s('<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>') }],
    ['store', { bg: '#ffffff', darkCol: '#fb7185', icon: s('<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>') }],
    ['games', { bg: 'linear-gradient(135deg,#7c3aed,#4c1d95)', darkCol: '#a78bfa', icon: s('<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>') }],
    ['video', { bg: 'linear-gradient(135deg,#dc2626,#991b1b)', darkCol: '#f87171', icon: s('<polygon points="5 3 19 12 5 21 5 3"/>') }],
    ['wallet', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', darkCol: '#34d399', icon: s('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2"/>') }],
    ['compass', { bg: 'linear-gradient(135deg,#64748b,#475569)', darkCol: '#fb923c', icon: s('<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>') }],
    ['phone', { bg: 'linear-gradient(135deg,#22c55e,#15803d)', darkCol: '#4ade80', icon: s('<path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.11 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>') }],
    ['messages', { bg: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', darkCol: '#60a5fa', icon: s('<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>') }],
    ['browser', { bg: '#ffffff', darkCol: '#22d3ee', icon: s('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>') }],
    ['calc', { bg: 'linear-gradient(135deg,#64748b,#334155)', darkCol: '#34d399', icon: s('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>') }],
    ['music', { bg: 'linear-gradient(135deg,#f43f5e,#dc2626)', darkCol: '#c084fc', icon: s('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>') }],
    ['clock', { bg: '#ffffff', darkCol: '#f87171', icon: s('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>') }]
  ]);

  const makePage = (list, startIdx = 0) => {
    const arr = Array(28).fill(null);
    list.forEach((it, i) => { if (startIdx + i < 28) arr[startIdx + i] = it; });
    return arr;
  };
  const page1 = makePage([
    { type: 'app', key: 'settings' }, { type: 'app', key: 'notes' }, { type: 'app', key: 'gallery' }, { type: 'app', key: 'camera' },
    { type: 'app', key: 'weather' }, { type: 'app', key: 'files' }, { type: 'app', key: 'maps' }, { type: 'app', key: 'store' },
    { type: 'folder', id: 'f1', nameKey: 'folderTools', apps: ['calc', 'music', 'clock'] }
  ], 8);
  page1[0] = { type: 'widget', key: 'clock_w' };

  window.HF.st = {
    pages: [page1, makePage([{ type: 'app', key: 'games' }, { type: 'app', key: 'video' }, { type: 'app', key: 'wallet' }, { type: 'app', key: 'compass' }])],
    curPage: 0, dock: ['phone', 'messages', 'browser'], sizes: new Map(), speed: 1, dark: false, radius: '10px', pwr: 'on',
    lockPos: 'pos-top', lockVert: false, lockSize: 68, widgetVert: false, widgetGlass: false,
    animShape: 'dynamic', lang: 'ru', wallMode: 'static', enhAnim: true, enhTex: true, budgetMode: false,
    fpFx: 'fx-cyber', unlockFx: 'cascade', deviceName: 'Phone', iconPack: 'new', iconTint: '#3b82f6', iconScale: 1,
    clockGlow: false, clockTwoColor: true, aodEnabled: true, aodWallpaper: true, liquidGlass: false,
    pinCode: '', frameRadius: 30, bezelWidth: 10, bezelColor: '#27272a'
  };
  window.HF.sw = { running: false, ms: 0, timer: null };
})();
