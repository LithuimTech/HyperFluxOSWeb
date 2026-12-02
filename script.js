document.addEventListener('DOMContentLoaded', () => {
  const s = (d) => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">' + d + '</svg>';

  const LANG = {
    ru: {
      apps: {
        settings: 'Настройки', notes: 'Заметки', gallery: 'Фото', camera: 'Камера',
        weather: 'Погода', files: 'Файлы', maps: 'Карты', store: 'Маркет',
        games: 'Игры', video: 'Видео', wallet: 'Кошелёк', compass: 'Компас',
        phone: 'Телефон', messages: 'Сообщения', browser: 'Браузер',
        calc: 'Калькулятор', music: 'Музыка', clock: 'Часы'
      },
      folderTools: 'Инструменты', folderNew: 'Папка', dateStr: 'Воскресенье, 29 ноября',
      notePh: 'Заметка...', appWorks: 'Приложение работает.',
      sAbout: 'О телефоне', sDisp: 'Экран и яркость', sWall: 'Обои', sIcons: 'Иконки',
      sWidgets: 'Виджеты', sLock: 'AOD и блокировка', sPass: 'Пароль и отпечаток',
      sAnim: 'Анимации и навигация', sUtils: 'Утилиты', sLang: 'Язык / Language',
      devName: 'Название устройства', theme: 'Тема', light: 'Светлая', dark: 'Тёмная', bright: 'Яркость',
      tabWall: 'Обои', tabSuper: 'Суперобои', tabFiles: 'Выбрать из файлов',
      catGeo: 'Геометрия 3D', catPrism: 'Жидкое стекло', catNebula: 'Глубокая туманность',
      catWaves: 'Хроматические волны', catRings: 'Квантовые кольца',
      catOrbit: 'Солнечная система', catMono: 'Монолит 3D',
      catColor: 'Цвет', catEclipse: 'Солнечное затмение', catAurora: 'Полярное сияние',
      pvAod: 'AOD', pvLock: 'Блокировка', pvHome: 'Рабочий стол', pvApply: 'Применить обои',
      icStyle: 'Стиль иконок', icNew: 'HyperFlux New', icClassic: 'Classic', icDark: 'Dark', icTint: 'Свой перекрас',
      icColor: 'Цвет перекраса', icSize: 'Размер иконок', icShape: 'Форма иконок',
      sq: 'Квадрат', rSq: 'Скруглённые', rnd: 'Круглые',
      wClock: 'Виджет часов (4×2 / 2×3)', add: 'Добавить', del: 'Убрать',
      toHor: 'Горизонт. (4×2)', toVer: 'Вертик. (2×3)', wGlass: 'Фон виджета', wTrans: 'Прозрачный', wBlur: 'Стекло',
      aodOn: 'Режим AOD', lPos: 'Позиция часов', top: 'Вверху', mid: 'Середина', bot: 'Внизу',
      lView: 'Вид часов', hor: 'Горизонтальные', ver: 'Вертикальные', cSize: 'Размер часов',
      cMode: 'Режим цвета', cOne: '1 цвет', cTwo: '2 цвета', cPickH: 'Часы', cPickM: 'Минуты',
      cGlow: 'Свечение часов (Glow)', alignW: 'По ширине', left: 'Слева', center: 'Центр', right: 'Справа',
      fontW: 'Шрифт', thin: 'Тонкий', bold: 'Жирный',
      fpAnim: 'Анимация отпечатка', fpClean: 'Чистый', fpCyber: 'Кибер-волна', fpSolar: 'Солнце', fpQuant: 'Вихрь',
      pinTitle: 'Пароль (PIN 4 цифры)', pinOff: 'Выключен', pinSet: 'Включить (1234)', pinPrompt: 'Введите PIN (1234)',
      budgetMode: 'Режим бюджетки', unlockAnim: 'Анимация разблокировки', uSlide: 'Шторка', uCasc: 'Волна', uZoom: 'Зум',
      enhAnim: 'Улучшенные анимации', enhTex: 'Улучшенные материалы (28px)',
      animStyle: 'Стиль анимаций', dyn: 'Динамичный', lin: 'Линейный',
      animSpd: 'Скорость анимаций', fast: 'Быстро', std: 'Стандарт', slow: 'Медленно',
      nav: 'Навигация', gest: 'Жесты', btns3: '3 кнопки',
      uRadius: 'Скругление углов корпуса', uBezel: 'Толщина рамок', uBezelCol: 'Цвет рамок',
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
      notePh: 'Write a note...', appWorks: 'App is running.',
      sAbout: 'About Phone', sDisp: 'Display & Brightness', sWall: 'Wallpapers', sIcons: 'Icons',
      sWidgets: 'Widgets', sLock: 'AOD & Lock Screen', sPass: 'Password & Fingerprint',
      sAnim: 'Animations & Navigation', sUtils: 'Utilities', sLang: 'Language / Язык',
      devName: 'Device Name', theme: 'Theme', light: 'Light', dark: 'Dark', bright: 'Brightness',
      tabWall: 'Wallpapers', tabSuper: 'Super Wallpapers', tabFiles: 'Choose from Files',
      catGeo: 'Geometry 3D', catPrism: 'Liquid Prism', catNebula: 'Deep Nebula',
      catWaves: 'Chroma Waves', catRings: 'Quantum Rings',
      catOrbit: 'Solar System', catMono: 'Monolith 3D',
      catColor: 'Color', catEclipse: 'Solar Eclipse', catAurora: 'Northern Aurora',
      pvAod: 'AOD', pvLock: 'Lock Screen', pvHome: 'Home Screen', pvApply: 'Apply Wallpaper',
      icStyle: 'Icon Pack', icNew: 'HyperFlux New', icClassic: 'Classic', icDark: 'Dark', icTint: 'Custom Tint',
      icColor: 'Tint Color', icSize: 'Icon Size', icShape: 'Icon Shape',
      sq: 'Square', rSq: 'Squircle', rnd: 'Circle',
      wClock: 'Clock Widget (4×2 / 2×3)', add: 'Add', del: 'Remove',
      toHor: 'Horiz. (4×2)', toVer: 'Vert. (2×3)', wGlass: 'Widget Style', wTrans: 'Transparent', wBlur: 'Frosted Glass',
      aodOn: 'Always-On Display', lPos: 'Clock Position', top: 'Top', mid: 'Center', bot: 'Bottom',
      lView: 'Clock Layout', hor: 'Horizontal', ver: 'Vertical', cSize: 'Clock Size',
      cMode: 'Color Mode', cOne: '1 Color', cTwo: '2 Colors', cPickH: 'Hours', cPickM: 'Minutes',
      cGlow: 'Clock Glow Effect', alignW: 'Alignment', left: 'Left', center: 'Center', right: 'Right',
      fontW: 'Font Weight', thin: 'Thin', bold: 'Bold',
      fpAnim: 'Fingerprint Effect', fpClean: 'Clean', fpCyber: 'Cyber Wave', fpSolar: 'Solar', fpQuant: 'Vortex',
      pinTitle: 'Passcode (4-digit PIN)', pinOff: 'Off', pinSet: 'Enable (1234)', pinPrompt: 'Enter PIN (1234)',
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
  };

  const STRIPE_COLORS = [
    { name: 'Белый / Красный', bg: 'linear-gradient(142deg,#f8fafc 44%,#ef4444 45%,#ef4444 50%,#f8fafc 51%,#f8fafc 54%,#dc2626 55%,#dc2626 58%,#e2e8f0 59%)', full: 'linear-gradient(180deg,#f8fafc 46%,#ef4444 46.2%,#ef4444 50%,#f8fafc 50.2%,#f8fafc 53%,#dc2626 53.2%,#dc2626 55.5%,#e2e8f0 55.7%)' },
    { name: 'Красный / Белый', bg: 'linear-gradient(142deg,#dc2626 44%,#fff 45%,#fff 50%,#dc2626 51%,#dc2626 54%,#f8fafc 55%,#f8fafc 58%,#b91c1c 59%)', full: 'linear-gradient(180deg,#dc2626 46%,#fff 46.2%,#fff 50%,#dc2626 50.2%,#dc2626 53%,#f8fafc 53.2%,#f8fafc 55.5%,#b91c1c 55.7%)' },
    { name: 'Фиолет / Зелёный', bg: 'linear-gradient(142deg,#3b0764 44%,#22c55e 45%,#22c55e 50%,#3b0764 51%,#3b0764 54%,#16a34a 55%,#16a34a 58%,#2e1065 59%)', full: 'linear-gradient(180deg,#3b0764 46%,#22c55e 46.2%,#22c55e 50%,#3b0764 50.2%,#3b0764 53%,#16a34a 53.2%,#16a34a 55.5%,#2e1065 55.7%)' },
    { name: 'Зелёный / Фиолет', bg: 'linear-gradient(142deg,#16a34a 44%,#a855f7 45%,#a855f7 50%,#16a34a 51%,#16a34a 54%,#9333ea 55%,#9333ea 58%,#15803d 59%)', full: 'linear-gradient(180deg,#16a34a 46%,#a855f7 46.2%,#a855f7 50%,#16a34a 50.2%,#16a34a 53%,#9333ea 53.2%,#9333ea 55.5%,#15803d 55.7%)' },
    { name: 'Жёлтый / Фиолет', bg: 'linear-gradient(142deg,#facc15 44%,#7e22ce 45%,#7e22ce 50%,#facc15 51%,#facc15 54%,#6b21a8 55%,#6b21a8 58%,#eab308 59%)', full: 'linear-gradient(180deg,#facc15 46%,#7e22ce 46.2%,#7e22ce 50%,#facc15 50.2%,#facc15 53%,#6b21a8 53.2%,#6b21a8 55.5%,#eab308 55.7%)' },
    { name: 'Фиолет / Жёлтый', bg: 'linear-gradient(142deg,#6b21a8 44%,#facc15 45%,#facc15 50%,#6b21a8 51%,#6b21a8 54%,#fde047 55%,#fde047 58%,#581c87 59%)', full: 'linear-gradient(180deg,#6b21a8 46%,#facc15 46.2%,#facc15 50%,#6b21a8 50.2%,#6b21a8 53%,#fde047 53.2%,#fde047 55.5%,#581c87 55.7%)' },
    { name: 'Чёрный / Неон-циан', bg: 'linear-gradient(142deg,#09090b 44%,#06b6d4 45%,#06b6d4 50%,#09090b 51%,#09090b 54%,#22d3ee 55%,#22d3ee 58%,#18181b 59%)', full: 'linear-gradient(180deg,#09090b 46%,#06b6d4 46.2%,#06b6d4 50%,#09090b 50.2%,#09090b 53%,#22d3ee 53.2%,#22d3ee 55.5%,#18181b 55.7%)' },
    { name: 'Синий / Оранжевый', bg: 'linear-gradient(142deg,#1e3a8a 44%,#f97316 45%,#f97316 50%,#1e3a8a 51%,#1e3a8a 54%,#ea580c 55%,#ea580c 58%,#172554 59%)', full: 'linear-gradient(180deg,#1e3a8a 46%,#f97316 46.2%,#f97316 50%,#1e3a8a 50.2%,#1e3a8a 53%,#ea580c 53.2%,#ea580c 55.5%,#172554 55.7%)' },
    { name: 'Изумруд / Золото', bg: 'linear-gradient(142deg,#064e3b 44%,#fbbf24 45%,#fbbf24 50%,#064e3b 51%,#064e3b 54%,#f59e0b 55%,#f59e0b 58%,#022c22 59%)', full: 'linear-gradient(180deg,#064e3b 46%,#fbbf24 46.2%,#fbbf24 50%,#064e3b 50.2%,#064e3b 53%,#f59e0b 53.2%,#f59e0b 55.5%,#022c22 55.7%)' },
    { name: 'Графит / Алый', bg: 'linear-gradient(142deg,#18181b 44%,#f43f5e 45%,#f43f5e 50%,#18181b 51%,#18181b 54%,#e11d48 55%,#e11d48 58%,#09090b 59%)', full: 'linear-gradient(180deg,#18181b 46%,#f43f5e 46.2%,#f43f5e 50%,#18181b 50.2%,#18181b 53%,#e11d48 53.2%,#e11d48 55.5%,#09090b 55.7%)' },
    { name: 'Небо / Ультрамарин', bg: 'linear-gradient(142deg,#e0f2fe 44%,#2563eb 45%,#2563eb 50%,#e0f2fe 51%,#e0f2fe 54%,#1d4ed8 55%,#1d4ed8 58%,#bae6fd 59%)', full: 'linear-gradient(180deg,#e0f2fe 46%,#2563eb 46.2%,#2563eb 50%,#e0f2fe 50.2%,#e0f2fe 53%,#1d4ed8 53.2%,#1d4ed8 55.5%,#bae6fd 55.7%)' },
    { name: 'Розовый / Индиго', bg: 'linear-gradient(142deg,#fce7f3 44%,#6366f1 45%,#6366f1 50%,#fce7f3 51%,#fce7f3 54%,#4f46e5 55%,#4f46e5 58%,#fbcfe8 59%)', full: 'linear-gradient(180deg,#fce7f3 46%,#6366f1 46.2%,#6366f1 50%,#fce7f3 50.2%,#fce7f3 53%,#4f46e5 53.2%,#4f46e5 55.5%,#fbcfe8 55.7%)' }
  ];
  const APPS = new Map([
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

  const mk = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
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

  const st = {
    pages: [page1, makePage([{ type: 'app', key: 'games' }, { type: 'app', key: 'video' }, { type: 'app', key: 'wallet' }, { type: 'app', key: 'compass' }])],
    curPage: 0, dock: ['phone', 'messages', 'browser'], sizes: new Map(), speed: 1, dark: false, radius: '18%', pwr: 'on',
    lockPos: 'pos-top', lockVert: false, lockSize: 68, widgetVert: false, widgetGlass: false,
    animShape: 'dynamic', lang: 'ru', wallMode: 'static',
    enhAnim: true, enhTex: true, budgetMode: false, fpFx: 'fx-cyber', unlockFx: 'cascade',
    deviceName: 'Phone', iconPack: 'new', iconTint: '#3b82f6', iconScale: 1,
    clockGlow: false, clockTwoColor: true, aodEnabled: true, pinCode: '',
    frameRadius: 30, bezelWidth: 10, bezelColor: '#27272a'
  };

  const t = () => LANG[st.lang] || LANG.ru;
  const appName = (k) => t().apps[k] || k;

  function renderAppIcon(el, key, isCover) {
    const a = APPS.get(key);
    el.innerHTML = '';
    el.style.color = '#ffffff';
    if (st.iconPack === 'classic') {
      el.style.background = a.bg; el.innerHTML = a.icon;
    } else if (st.iconPack === 'dark') {
      el.style.background = '#121216'; el.style.color = a.darkCol; el.innerHTML = a.icon;
    } else if (st.iconPack === 'tint') {
      el.style.background = st.iconTint; el.innerHTML = a.icon;
    } else {
      el.style.background = a.bg;
      const img = mk('img', 'app-png-icon');
      img.src = 'icons/' + (key === 'browser' ? 'broswer' : key) + '.png';
      img.onerror = () => { el.innerHTML = a.icon; };
      el.appendChild(img);
    }
 if (!isCover && el.classList.contains('tile-box') && !el.closest('.size-2x1, .size-1x2, .size-2x2')) {
   const base = phone.getBoundingClientRect().width < 340 ? 46 : 56;
   const sz = Math.round(base * st.iconScale) + 'px';
   el.style.width = sz;
   el.style.height = sz;
 }
  }
  const $ = (id) => document.getElementById(id);
  const phone = $('phone'), viewport = $('desktopViewport'), track = $('desktopTrack'), dots = $('pageDots'), dock = $('dock'), wall = $('wallpaper'), winLayer = $('windowsLayer');
  const foldOv = $('folderOverlay'), foldGrid = $('folderGrid'), tileMenu = $('tileMenu'), lockScr = $('lockScreen'), aodScr = $('aodScreen'), clockBox = $('lockClockBox');
  const pwrMenu = $('powerMenu'), offScr = $('offScreen'), bootLogo = $('bootLogo'), gestZone = $('gestureZone'), gestPill = $('gesturePill'), stBar = $('statusBar');
  let activeWin = null, resizeKey = null, activeFolder = null, ptrDrag = null, curStageCfg = null;

  const stripes = mk('div', 'wallpaper-stripes is-static');
  const orbsWrap = mk('div', 'wallpaper-orbs');
  const orb1 = mk('div', 'wallpaper-orb orb-1'), orb2 = mk('div', 'wallpaper-orb orb-2');
  orbsWrap.append(orb1, orb2);
  const auroraWrap = mk('div', 'wallpaper-aurora');
  const aur1 = mk('div', 'aurora-wave aurora-w1'), aur2 = mk('div', 'aurora-wave aurora-w2');
  auroraWrap.append(aur1, aur2);
  const swStage = mk('div', 'sw-stage');
  const swEls = Array.from({ length: 8 }, (_, i) => mk('div', 'sw-el e' + (i + 1)));
  swEls.forEach(el => swStage.appendChild(el));
  wall.append(stripes, orbsWrap, auroraWrap, swStage);

  const blurLayer = mk('div', 'app-blur-layer');
  phone.appendChild(blurLayer);
  phone.classList.add('state-lock');

  const oldRight = stBar.querySelector('.status-icons');
  if (oldRight) {
    oldRight.className = 'ios-status-right';
    oldRight.innerHTML = '<div class="ios-sig"><span></span><span></span><span></span><span></span></div>' +
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.4 16.4 10.6 16 12 16s2.6.4 3.5 1.1l1.4-1.4C15.6 14.6 13.9 14 12 14s-3.6.6-4.9 1.7zm-2.8-2.8l1.4 1.4C7.3 13 9.5 12 12 12s4.7 1 6.3 2.3l1.4-1.4C17.7 11.1 15 10 12 10s-5.7 1.1-7.7 2.9z"/></svg>' +
      '<div class="ios-bat"><div class="ios-bat-fill"></div><span class="ios-bat-num">86</span></div>';
  }
  const fpRing = mk('div', 'fp-fx-ring');
  if ($('fpUnlock')) $('fpUnlock').appendChild(fpRing);

  const pinOv = mk('div', 'pin-overlay');
  phone.appendChild(pinOv);

  function hideAllSuperWalls() {
    wall.style.backgroundImage = 'none';
    stripes.style.display = 'none'; orbsWrap.style.display = 'none';
    auroraWrap.style.display = 'none'; swStage.style.display = 'none';
  }
  function setStaticStripes(grad) {
    st.wallMode = 'static'; curStageCfg = null; hideAllSuperWalls();
    stripes.style.display = 'block'; stripes.classList.add('is-static');
    if (grad) stripes.style.background = grad;
  }
  function setSuperStripes(grad) {
    st.wallMode = 'stripes'; curStageCfg = null; hideAllSuperWalls();
    stripes.style.display = 'block'; stripes.classList.remove('is-static');
    if (grad) stripes.style.background = grad;
  }
  function setSuperEclipse(bg, c1, c2) {
    st.wallMode = 'eclipse'; curStageCfg = null; hideAllSuperWalls();
    orbsWrap.style.display = 'block'; orbsWrap.style.background = bg;
    orb1.style.background = c1; orb2.style.background = c2;
  }
  function setSuperAurora(bg, w1, w2) {
    st.wallMode = 'aurora'; curStageCfg = null; hideAllSuperWalls();
    auroraWrap.style.display = 'block'; auroraWrap.style.background = bg;
    aur1.style.background = w1; aur2.style.background = w2;
  }
  function setSuperStage(cfg) {
    st.wallMode = 'stage'; curStageCfg = cfg; hideAllSuperWalls();
    swStage.style.display = 'block'; swStage.className = 'sw-stage ' + cfg.mode; swStage.style.background = cfg.bg;
    swEls.forEach((el, i) => {
      el.className = 'sw-el e' + (i + 1) + (cfg.shapes && cfg.shapes[i] ? ' ' + cfg.shapes[i] : '');
      const col = cfg.colors[i % cfg.colors.length];
      el.style.background = (i < (cfg.count || cfg.colors.length) && col) ? col : 'transparent';
      el.style.color = col || '#fff';
      el.style.display = (i < (cfg.count || cfg.colors.length) && col) ? 'block' : 'none';
    });
  }
  function applyVisualPrefs() {
    document.body.classList.toggle('budget-mode', !!st.budgetMode);
    document.body.classList.toggle('linear-anim', st.animShape === 'linear' && !st.budgetMode);
    document.documentElement.style.setProperty('--screen-rad', Math.max(0, st.frameRadius - st.bezelWidth) + 'px');
    clockBox.classList.toggle('has-glow', !!st.clockGlow);
    phone.style.borderRadius = st.frameRadius + 'px';
    phone.style.borderWidth = st.bezelWidth + 'px';
    phone.style.borderColor = st.bezelColor;
    const tr = t();
    const lDate = clockBox.querySelector('.lock-date');
    if (lDate) lDate.textContent = tr.dateStr;
    if ($('btnReboot')) $('btnReboot').textContent = tr.reboot;
    if ($('btnPowerOff')) $('btnPowerOff').textContent = tr.powerOff;
    if ($('btnPowerCancel')) $('btnPowerCancel').textContent = tr.cancel;
    const mTitle = tileMenu.querySelector('.tile-menu-title');
    if (mTitle) mTitle.textContent = st.lang === 'en' ? 'Tile size' : 'Размер плитки';
  }


  function saveState() {
    try {
      localStorage.setItem('hyperflux_save_v15', JSON.stringify({
        pages: st.pages, dock: st.dock, sizes: Array.from(st.sizes.entries()),
        speed: st.speed, dark: st.dark, radius: st.radius,
        wallMode: st.wallMode, wallBg: stripes.style.background, wallImg: wall.style.backgroundImage,
        orbBg: orbsWrap.style.background, orb1Bg: orb1.style.background, orb2Bg: orb2.style.background,
        aurBg: auroraWrap.style.background, aur1Bg: aur1.style.background, aur2Bg: aur2.style.background,
        stageCfg: curStageCfg, lockH: $('lockH').style.color, lockM: $('lockM').style.color,
        lockAlign: clockBox.style.alignItems, lockWeight: $('lockTime').style.fontWeight,
        navBtns: $('navButtons').style.display === 'flex',
        lockPos: st.lockPos, lockVert: st.lockVert, lockSize: st.lockSize,
        widgetVert: st.widgetVert, widgetGlass: st.widgetGlass, animShape: st.animShape, lang: st.lang,
        enhAnim: st.enhAnim, enhTex: st.enhTex, budgetMode: st.budgetMode, fpFx: st.fpFx, unlockFx: st.unlockFx,
        deviceName: st.deviceName, iconPack: st.iconPack, iconTint: st.iconTint, iconScale: st.iconScale,
        clockGlow: st.clockGlow, clockTwoColor: st.clockTwoColor, aodEnabled: st.aodEnabled, pinCode: st.pinCode,
        frameRadius: st.frameRadius, bezelWidth: st.bezelWidth, bezelColor: st.bezelColor
      }));
    } catch (e) {}
  }

  function loadState() {
    try {
      const d = JSON.parse(localStorage.getItem('hyperflux_save_v15'));
      if (d) {
        Object.assign(st, d);
        if (d.sizes) st.sizes = new Map(d.sizes);
        document.documentElement.style.setProperty('--anim-speed', st.speed);
        document.body.classList.toggle('dark-theme', !!st.dark);
        document.documentElement.style.setProperty('--icon-radius', st.radius);
        if (d.wallMode === 'stage' && d.stageCfg) setSuperStage(d.stageCfg);
        else if (d.wallMode === 'eclipse') setSuperEclipse(d.orbBg, d.orb1Bg, d.orb2Bg);
        else if (d.wallMode === 'aurora') setSuperAurora(d.aurBg, d.aur1Bg, d.aur2Bg);
        else if (d.wallMode === 'image' && d.wallImg && d.wallImg !== 'none') { hideAllSuperWalls(); wall.style.backgroundImage = d.wallImg; }
        else if (d.wallMode === 'stripes') setSuperStripes(d.wallBg);
        else setStaticStripes(d.wallBg);
        if (d.lockH) $('lockH').style.color = d.lockH;
        if (d.lockM) $('lockM').style.color = d.lockM;
        if (d.lockAlign) { clockBox.style.alignItems = d.lockAlign; clockBox.style.textAlign = d.lockAlign === 'flex-start' ? 'left' : (d.lockAlign === 'flex-end' ? 'right' : 'center'); }
        if (d.lockWeight) $('lockTime').style.fontWeight = d.lockWeight;
        if (d.navBtns) { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; }
      }
    } catch (e) {}
    clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot');
    clockBox.classList.add(st.lockPos);
    clockBox.classList.toggle('vertical', st.lockVert);
    $('lockTime').style.fontSize = st.lockSize + 'px';
  }
  const updTime = () => {
    const d = new Date(), h = String(d.getHours()).padStart(2, '0'), m = String(d.getMinutes()).padStart(2, '0');
    $('statusClock').textContent = h + ':' + m;
    $('lockH').textContent = h; $('lockM').textContent = m;
    document.querySelectorAll('.w-hour').forEach(el => el.textContent = h);
    document.querySelectorAll('.w-min').forEach(el => el.textContent = m);
  };
  setInterval(updTime, 1000); updTime();

  function getWidgetCells(baseIdx, isVert) {
    if (isVert) return [baseIdx + 1, baseIdx + 4, baseIdx + 5, baseIdx + 8, baseIdx + 9];
    return [baseIdx + 1, baseIdx + 2, baseIdx + 3, baseIdx + 4, baseIdx + 5, baseIdx + 6, baseIdx + 7];
  }

  function sanitizePages() {
    st.pages.forEach(pg => {
      const clean = Array(28).fill(null);
      pg.forEach((it, i) => { if (i < 28 && it && it !== 'BLOCKED') clean[i] = it; });
      clean.forEach((it, i) => {
        if (!it || it === 'BLOCKED') return;
        if (it.type === 'widget') {
          let col = i % 4, row = Math.floor(i / 4);
          if (st.widgetVert) { if (col > 2) col = 2; if (row > 4) row = 4; } else { col = 0; if (row > 5) row = 5; }
          const base = row * 4 + col;
          if (base !== i) { clean[base] = it; clean[i] = null; }
          getWidgetCells(base, st.widgetVert).forEach(n => {
            if (clean[n] && clean[n] !== 'BLOCKED') { const d = clean[n], f = clean.indexOf(null); if (f > -1) clean[f] = d; }
            clean[n] = 'BLOCKED';
          });
          return;
        }
        if (it.type !== 'app') return;
        let sz = st.sizes.get(it.key) || '1x1';
        const col = i % 4, row = Math.floor(i / 4);
        if ((sz === '2x1' || sz === '2x2') && col === 3) { sz = '1x1'; st.sizes.set(it.key, '1x1'); }
        if ((sz === '1x2' || sz === '2x2') && row === 6) { sz = '1x1'; st.sizes.set(it.key, '1x1'); }
        const need = [];
        if (sz === '2x1' || sz === '2x2') need.push(i + 1);
        if (sz === '1x2' || sz === '2x2') need.push(i + 4);
        if (sz === '2x2') need.push(i + 5);
        need.forEach(n => {
          if (clean[n] && clean[n] !== 'BLOCKED') { const d = clean[n], f = clean.indexOf(null); if (f > -1) clean[f] = d; }
          clean[n] = 'BLOCKED';
        });
      });
      for (let i = 0; i < 28; i++) pg[i] = clean[i];
      pg.length = 28;
    });
  }

  function render() {
    applyVisualPrefs();
    sanitizePages();
    track.innerHTML = ''; dots.innerHTML = '';
    st.pages.forEach((items, pIdx) => {
      const page = mk('div', 'desktop-page');
      items.forEach((item, idx) => {
        const slot = mk('div', 'cell-slot'); slot.dataset.pidx = pIdx; slot.dataset.idx = idx;
        if (item && item !== 'BLOCKED') {
          let el;
          if (item.type === 'widget') {
            el = mk('div', 'app-tile ' + (st.widgetVert ? 'size-2x3' : 'size-4x2'));
            const box = mk('div', 'widget-clock-box' + (st.widgetGlass ? ' glass-bg' : '') + (st.clockGlow ? ' has-glow' : ''));
            box.id = 'deskClockWidget';
            const tRow = mk('div', 'widget-clock-time'); tRow.style.fontWeight = $('lockTime').style.fontWeight || '700';
            const wH = mk('span', 'w-hour', $('lockH').textContent); wH.style.color = $('lockH').style.color || '#18181b';
            const wC = mk('span', 'w-colon', ':'); wC.style.color = $('lockH').style.color || '#18181b';
            const wM = mk('span', 'w-min', $('lockM').textContent); wM.style.color = $('lockM').style.color || '#ef4444';
            tRow.append(wH, wC, wM);
            box.append(tRow, mk('div', 'widget-clock-date', t().dateStr));
            el.appendChild(box);
            setupTileInteraction(el, { type: 'widget', key: 'clock_w', pIdx, idx, isDesk: true });
          } else if (item.type === 'app') {
            const sz = (st.sizes instanceof Map ? st.sizes.get(item.key) : null) || '1x1';
            el = mk('div', 'app-tile size-' + sz);
            el.dataset.appkey = item.key;
            const box = mk('div', 'tile-box');
            el.append(box, mk('span', 'tile-label', appName(item.key)));
            renderAppIcon(box, item.key, false);
            setupTileInteraction(el, { type: 'app', key: item.key, pIdx, idx, isDesk: true });
          } else {
            el = mk('div', 'app-tile');
            const fBox = mk('div', 'folder-box');
            item.apps.slice(0, 4).forEach(k => { const m = mk('div', 'mini-app'); renderAppIcon(m, k, true); fBox.appendChild(m); });
            el.append(fBox, mk('span', 'tile-label', item.nameKey ? t()[item.nameKey] : (item.name || t().folderNew)));
            setupTileInteraction(el, { type: 'folder', folder: item, pIdx, idx, isDesk: true });
          }
          el.style.setProperty('--row-idx', Math.floor(idx / 4));
          slot.appendChild(el);
        }
        page.appendChild(slot);
      });
      track.appendChild(page);
      const dot = mk('div', 'page-dot' + (pIdx === st.curPage ? ' active' : ''));
      dot.onclick = () => goPage(pIdx); dots.appendChild(dot);
    });
    track.style.transform = 'translateX(-' + (st.curPage * 50) + '%)';
    dock.innerHTML = '';
    st.dock.forEach((k, idx) => {
      const el = mk('div', 'app-tile'); el.dataset.dockidx = idx; el.dataset.appkey = k;
      const box = mk('div', 'tile-box'); renderAppIcon(box, k, false);
      el.appendChild(box); setupTileInteraction(el, { type: 'app', key: k, idx, isDock: true });
      dock.appendChild(el);
    });
    if (activeWin && activeWin.appKey) {
      const freshTile = phone.querySelector('.app-tile[data-appkey="' + activeWin.appKey + '"]');
      if (freshTile) {
        freshTile.classList.add('hidden-tile');
        freshTile._winEl = activeWin.el;
        activeWin.tile = freshTile;
      }
    }
    requestAnimationFrame(cacheHomeRects);
    saveState();
  }
  function setupTileInteraction(el, info) {
    let startX = 0, startY = 0, lpTimer = null, edgeTimer = null, isPressed = false, isDragging = false, lpTriggered = false, ghost = null, hoverTarget = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isPressed = true; lpTriggered = false; startX = e.clientX; startY = e.clientY; isDragging = false;
      el.setPointerCapture(e.pointerId);
      if (info.isDesk || info.isDock || info.inFolder) {
        lpTimer = setTimeout(() => {
          if (!isPressed || isDragging) return;
          lpTriggered = true;
          if (info.isDesk && info.type === 'app') {
            resizeKey = info.key;
            const r = el.getBoundingClientRect(), pr = phone.getBoundingClientRect();
            tileMenu.style.top = Math.min(r.bottom - pr.top + 6, pr.height - 90) + 'px';
            tileMenu.style.left = Math.min(Math.max(12, r.left - pr.left), pr.width - 190) + 'px';
            tileMenu.classList.add('show');
          }
          el.style.transform = 'scale(1.05)';
        }, 380);
      }
    });
    el.addEventListener('pointermove', (e) => {
      if (!isPressed) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!lpTriggered) { if (Math.hypot(dx, dy) > 12) clearTimeout(lpTimer); return; }
      if (!isDragging && Math.hypot(dx, dy) > 8) {
        tileMenu.classList.remove('show'); el.style.transform = ''; isDragging = true; ptrDrag = info;
        el.classList.add('drag-source');
        const rect = el.getBoundingClientRect();
        ghost = el.cloneNode(true); ghost.classList.remove('drag-source'); ghost.classList.add('drag-ghost');
        ghost.style.width = rect.width + 'px'; ghost.style.height = rect.height + 'px';
        phone.appendChild(ghost);
      }
      if (isDragging && ghost) {
        const pr = phone.getBoundingClientRect(), relX = e.clientX - pr.left;
        ghost.style.left = relX + 'px'; ghost.style.top = (e.clientY - pr.top) + 'px';
        if (!info.inFolder) {
          if (relX > pr.width - 34 && st.curPage < st.pages.length - 1) { if (!edgeTimer) edgeTimer = setTimeout(() => { goPage(st.curPage + 1); edgeTimer = null; }, 450); }
          else if (relX < 34 && st.curPage > 0) { if (!edgeTimer) edgeTimer = setTimeout(() => { goPage(st.curPage - 1); edgeTimer = null; }, 450); }
          else { clearTimeout(edgeTimer); edgeTimer = null; }
        }
        ghost.style.display = 'none';
        const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-idx], #dock');
        ghost.style.display = '';
        const isSame = under && under.dataset.idx !== undefined && Number(under.dataset.pidx) === info.pIdx && Number(under.dataset.idx) === info.idx;
        if (hoverTarget && hoverTarget !== under) hoverTarget.classList.remove('drop-hover');
        hoverTarget = (under && !isSame) ? under : null;
        if (hoverTarget) hoverTarget.classList.add('drop-hover');
      }
    });
    const endDrag = (e) => {
      if (!isPressed) return;
      isPressed = false; el.style.transform = ''; clearTimeout(lpTimer); clearTimeout(edgeTimer); edgeTimer = null;
      if (isDragging) {
        el.classList.remove('drag-source'); if (ghost) ghost.remove(); if (hoverTarget) hoverTarget.classList.remove('drop-hover');
        const mr = $('folderModal').getBoundingClientRect();
        if (info.inFolder && (e.clientX < mr.left || e.clientX > mr.right || e.clientY < mr.top || e.clientY > mr.bottom)) {
          info.folder.apps.splice(info.idx, 1);
          const f = st.pages[st.curPage].indexOf(null);
          if (f > -1) st.pages[st.curPage][f] = { type: 'app', key: info.key }; else st.pages[st.curPage].push({ type: 'app', key: info.key });
          if (info.folder.apps.length <= 1) st.pages.forEach(pg => { const fi = pg.indexOf(info.folder); if (fi > -1) pg[fi] = info.folder.apps.length === 1 ? { type: 'app', key: info.folder.apps } : null; });
          foldOv.classList.remove('active'); render();
        } else if (info.isDesk && info.type === 'app' && hoverTarget && hoverTarget.id === 'dock') {
          if (st.dock.length < 5) { st.dock.push(info.key); st.pages[info.pIdx][info.idx] = null; render(); }
        } else if (info.isDock && hoverTarget && hoverTarget.dataset.idx !== undefined) {
          const tP = Number(hoverTarget.dataset.pidx), tI = Number(hoverTarget.dataset.idx), target = st.pages[tP][tI];
          if (!target) { st.pages[tP][tI] = { type: 'app', key: info.key }; st.dock.splice(info.idx, 1); render(); }
          else if (target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
            st.pages[tP][tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, info.key] };
            st.dock.splice(info.idx, 1); render();
          }
        } else if (info.isDesk && hoverTarget && hoverTarget.dataset.idx !== undefined) {
          const tP = Number(hoverTarget.dataset.pidx); let tI = Number(hoverTarget.dataset.idx);
          const src = st.pages[info.pIdx], dst = st.pages[tP], moving = src[info.idx];
          if (moving.type === 'widget') {
            let col = tI % 4, row = Math.floor(tI / 4);
            if (st.widgetVert) { if (col > 2) col = 2; if (row > 4) row = 4; } else { col = 0; if (row > 5) row = 5; }
            src[info.idx] = null; dst[row * 4 + col] = moving; render();
          } else {
            const sz = (moving && moving.type === 'app') ? (st.sizes.get(moving.key) || '1x1') : '1x1';
            if (sz !== '1x1') {
              if ((sz === '2x1' || sz === '2x2') && (tI % 4 === 3)) tI -= 1;
              if ((sz === '1x2' || sz === '2x2') && Math.floor(tI / 4) === 6) tI -= 4;
              src[info.idx] = null;
              if (dst[tI] && dst[tI] !== 'BLOCKED') { const d = dst[tI], f = dst.indexOf(null); if (f > -1) dst[f] = d; }
              dst[tI] = moving; render();
            } else {
              const target = dst[tI];
              if (target !== 'BLOCKED' && (!target || target.type !== 'widget')) {
                if (!target) { dst[tI] = moving; src[info.idx] = null; }
                else if (moving.type === 'app' && target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
                  dst[tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, moving.key] }; src[info.idx] = null;
                } else if (moving.type === 'app' && target.type === 'folder') { target.apps.push(moving.key); src[info.idx] = null; }
                else if ((st.sizes.get(target.key) || '1x1') === '1x1') [src[info.idx], dst[tI]] = [target, moving];
                render();
              }
            }
          }
        }
        isDragging = false; ptrDrag = null; return;
      }
      if (Math.hypot(e.clientX - startX, e.clientY - startY) < 10) {
        if (lpTriggered || info.type === 'widget') return;
        if (tileMenu.classList.contains('show')) return tileMenu.classList.remove('show');
        if (info.type === 'folder') openFolderModal(info.folder);
        else openApp(info.key, el, !!info.inFolder);
      }
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', () => { isPressed = false; isDragging = false; el.style.transform = ''; clearTimeout(edgeTimer); if (ghost) ghost.remove(); });
  }
  function goPage(p) {
    st.curPage = Math.max(0, Math.min(st.pages.length - 1, p));
    track.style.transform = 'translateX(-' + (st.curPage * 50) + '%)';
    dots.querySelectorAll('.page-dot').forEach((d, i) => d.classList.toggle('active', i === st.curPage));
    setTimeout(cacheHomeRects, 430);
  }

  function openFolderModal(folder) {
    activeFolder = folder;
    $('folderModal').querySelector('.folder-title').textContent = folder.nameKey ? t()[folder.nameKey] : (folder.name || t().folderNew);
    foldGrid.innerHTML = '';
    folder.apps.forEach((k, idx) => {
      const el = mk('div', 'app-tile'), box = mk('div', 'tile-box');
      renderAppIcon(box, k, false);
      el.append(box, mk('span', 'tile-label', appName(k)));
      setupTileInteraction(el, { type: 'folderApp', key: k, folder, idx, inFolder: true });
      foldGrid.appendChild(el);
    });
    foldOv.classList.add('active');
  }

  tileMenu.querySelectorAll('button').forEach(b => b.onclick = (e) => {
    e.stopPropagation();
    const newSize = b.dataset.size; tileMenu.classList.remove('show');
    if (!resizeKey) return;
    st.pages.forEach(pg => {
      const idx = pg.findIndex(it => it && it !== 'BLOCKED' && it.type === 'app' && it.key === resizeKey);
      if (idx === -1) return;
      let targetIdx = idx;
      if ((newSize === '2x1' || newSize === '2x2') && (idx % 4 === 3)) targetIdx -= 1;
      if ((newSize === '1x2' || newSize === '2x2') && Math.floor(idx / 4) === 6) targetIdx -= 4;
      if (targetIdx !== idx) { const moving = pg[idx]; pg[idx] = (pg[targetIdx] === 'BLOCKED') ? null : pg[targetIdx]; pg[targetIdx] = moving; }
    });
    st.sizes.set(resizeKey, newSize); render();
  });

  let vpX = 0;
  viewport.addEventListener('pointerdown', (e) => { vpX = e.clientX; });
  viewport.addEventListener('pointerup', (e) => {
    if (ptrDrag || tileMenu.classList.contains('show')) return;
    const dx = e.clientX - vpX;
    if (dx < -45) goPage(st.curPage + 1); else if (dx > 45) goPage(st.curPage - 1);
  });

  const cc = $('controlCenter');
  stBar.onclick = () => cc.classList.add('open');
  let sbY = 0;
  stBar.addEventListener('pointerdown', (e) => { sbY = e.clientY; });
  stBar.addEventListener('pointerup', (e) => { if (e.clientY - sbY > 12) cc.classList.add('open'); });
  $('ccCloseHandle').onclick = () => cc.classList.remove('open');
  cc.onclick = (e) => { if (e.target === cc) cc.classList.remove('open'); };
  cc.querySelectorAll('.cc-tile').forEach(tile => tile.onclick = () => {
    tile.classList.toggle('active');
    tile.querySelector('small').textContent = tile.classList.contains('active') ? t().on : t().off;
  });
  $('ccBright').oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
  function cacheHomeRects() {
    // Кэш больше не нужен — координаты всегда вычисляются точно без погрешностей анимации
  }

  const getScreenRadius = () => st.budgetMode ? '0px' : Math.max(0, st.frameRadius - st.bezelWidth) + 'px';

  function cacheHomeRects() {}

  function getExactRect(tile) {
    const box = tile.querySelector('.tile-box, .folder-box');
    const linStart = Math.round(Math.max(0, st.frameRadius - st.bezelWidth) * 0.42) + 'px';
    const rad = st.budgetMode ? '0px' : (st.animShape === 'linear' ? linStart : getComputedStyle(box).borderRadius);
    const pr = phone.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const parent = tile.closest('.desktop-viewport, .dock');

    let cx = (br.left - pr.left - phone.clientLeft) + br.width / 2;
    let cy = (br.top - pr.top - phone.clientTop) + br.height / 2;
    let w = br.width, h = br.height;

    if (parent) {
      const s = new DOMMatrix(getComputedStyle(parent).transform).a || 1;
      if (Math.abs(s - 1) > 0.0005) {
        const sr = parent.getBoundingClientRect();
        const px = (sr.left - pr.left - phone.clientLeft) + sr.width / 2;
        const py = (sr.top - pr.top - phone.clientTop) + sr.height / 2;
        w /= s; h /= s;
        cx = px + (cx - px) / s;
        cy = py + (cy - py) / s;
      }
    }
    return {
      top: (cy - h / 2) + 'px',
      left: (cx - w / 2) + 'px',
      width: w + 'px',
      height: h + 'px',
      borderRadius: rad
    };
  }

  function freezeCurrentFrame(el) {
    const br = el.getBoundingClientRect(), pr = phone.getBoundingClientRect(), cs = getComputedStyle(el);
    el.style.transition = 'none';
    el.style.top = (br.top - pr.top - phone.clientTop) + 'px'; el.style.left = (br.left - pr.left - phone.clientLeft) + 'px';
    el.style.width = br.width + 'px'; el.style.height = br.height + 'px';
    el.style.borderRadius = st.budgetMode ? '0px' : cs.borderRadius;
    el.style.transform = 'none';
    void el.offsetWidth;
  }

  function openApp(k, tile, inFolder) {
    const isGestMode = gestZone.style.display !== 'none';
    if (st.budgetMode) {
      const busy = winLayer.querySelector('.win-instance');
      if (busy && busy !== tile._winEl) return;
    } else if (!st.enhAnim) {
      winLayer.querySelectorAll('.win-instance').forEach(w => { if (w !== tile._winEl) w.remove(); });
      document.querySelectorAll('.app-tile.hidden-tile').forEach(tEl => { if (tEl !== tile) { clearTimeout(tEl._closeTimer); tEl.classList.remove('hidden-tile'); tEl._winEl = null; } });
      if (activeWin && activeWin.tile !== tile) activeWin = null;
    } else if (activeWin && activeWin.tile !== tile) {
      closeWin();
    }

    const rect = getExactRect(tile);
    const budgetGest = st.budgetMode && isGestMode;
    if (!budgetGest) tile.classList.add('hidden-tile');
    let win = tile._winEl;
    if (win) {
      clearTimeout(tile._closeTimer);
      freezeCurrentFrame(win);
      win.style.zIndex = '32'; win.style.opacity = '1';
    } else {
      win = mk('div', 'win-instance');
      const startBox = budgetGest
        ? { top: '100%', left: '0px', width: '100%', height: '100%', borderRadius: '0px' }
        : { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: rect.borderRadius };
      Object.assign(win.style, { transition: 'none', ...startBox, zIndex: '32' });
      const cover = mk('div', 'win-morph-cover'); renderAppIcon(cover, k, true);
      const hdr = mk('div', 'win-header'); hdr.appendChild(mk('span', '', appName(k)));
      const body = mk('div', 'win-body'); fillBody(k, body);
      win.append(cover, hdr, body); winLayer.appendChild(win); tile._winEl = win;
      void win.offsetWidth;
      if (k === 'settings') initSettings(win);
    }
    win.classList.remove('closing');
    Object.assign(win.style, { transition: '', top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: getScreenRadius(), transform: 'none', opacity: '1' });
    win.querySelector('.win-morph-cover').style.opacity = '0';
    blurLayer.style.opacity = '';
    if (st.enhTex && !st.budgetMode) blurLayer.classList.add('active'); else blurLayer.classList.remove('active');
    if (!inFolder && !budgetGest) { viewport.classList.add('scaled-back'); dock.classList.add('scaled-back'); wall.classList.add('scaled'); }
    setContrast(true);
    activeWin = { el: win, tile, appKey: k, rect, inFolder, budgetGest };
  }

  function closeWin() {
    if (!activeWin) return;
    const { el, tile, inFolder, budgetGest } = activeWin;
    activeWin = null;
    const rect = getExactRect(tile);
    const realIconRad = st.budgetMode ? '0px' : getComputedStyle(tile.querySelector('.tile-box, .folder-box')).borderRadius;
    el.classList.add('closing');
    freezeCurrentFrame(el);
    blurLayer.style.opacity = ''; blurLayer.classList.remove('active');
    if (!inFolder) { viewport.classList.remove('scaled-back'); dock.classList.remove('scaled-back'); wall.classList.remove('scaled'); }
    setContrast(false);
    const endBox = budgetGest
      ? { top: '100%', left: '0px', width: '100%', height: '100%', borderRadius: '0px' }
      : { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: realIconRad };
    Object.assign(el.style, { zIndex: '28', transition: '', ...endBox, transform: 'none' });
    el.querySelector('.win-morph-cover').style.opacity = '1';
    tile._closeTimer = setTimeout(() => {
      tile.classList.remove('hidden-tile'); el.remove();
      if (tile._winEl === el) tile._winEl = null;
    }, (st.budgetMode ? 230 : 620) * st.speed);
  }

  const previewOv = mk('div', 'wall-preview-overlay');
  phone.appendChild(previewOv);

  function openWallpaperPreview(title, applyFn, isStaticWall) {
    const tr = t();
    const prevMode = st.wallMode, prevStripesBg = stripes.style.background, prevOrbBg = orbsWrap.style.background;
    const prevOrb1 = orb1.style.background, prevOrb2 = orb2.style.background, prevAurBg = auroraWrap.style.background;
    const prevAur1 = aur1.style.background, prevAur2 = aur2.style.background, prevWallImg = wall.style.backgroundImage, prevStage = curStageCfg;
    applyFn();
    winLayer.style.opacity = '0'; winLayer.style.pointerEvents = 'none';
    blurLayer.style.display = 'none'; viewport.style.opacity = '0'; dock.style.opacity = '0';
    previewOv.innerHTML = '';
    const topBar = mk('div', 'wp-top-bar');
    const badge = mk('div', '', title);
    Object.assign(badge.style, { background: 'rgba(24,24,27,0.7)', backdropFilter: 'blur(12px)', padding: '7px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: '700' });
    const closeBtn = mk('button', 'wp-close', '✕');
    topBar.append(badge, closeBtn);
    const mock = mk('div', 'wp-mockup');
    const mClock = mk('div', 'wp-mock-clock', $('statusClock').textContent);
    const mGrid = mk('div', 'wp-mock-grid');
    for (let i = 0; i < 8; i++) mGrid.appendChild(mk('div', 'wp-mock-icon'));
    mGrid.style.display = 'none'; mock.append(mClock, mGrid);
    const controls = mk('div', 'wp-controls');
    const modeRow = mk('div', 'chip-row');
    const setPreviewState = (cls) => {
      phone.classList.remove('state-aod', 'state-lock', 'state-home'); phone.classList.add(cls);
      mClock.style.display = cls === 'state-home' ? 'none' : 'block'; mGrid.style.display = cls === 'state-home' ? 'grid' : 'none';
    };
    const mkModeBtn = (lbl, cls, act) => {
      const b = mk('button', 'chip' + (act ? ' active' : ''), lbl);
      b.onclick = () => { modeRow.querySelectorAll('.chip').forEach(x => x.classList.remove('active')); b.classList.add('active'); setPreviewState(cls); };
      return b;
    };
    if (!isStaticWall) modeRow.append(mkModeBtn(tr.pvAod, 'state-aod', false), mkModeBtn(tr.pvLock, 'state-lock', true), mkModeBtn(tr.pvHome, 'state-home', false));
    else modeRow.append(mkModeBtn(tr.pvLock, 'state-lock', true), mkModeBtn(tr.pvHome, 'state-home', false));
    const applyBtn = mk('button', 'chip active', tr.pvApply);
    Object.assign(applyBtn.style, { width: '100%', padding: '10px', fontSize: '13px' });
    const restore = () => {
      phone.classList.remove('state-aod', 'state-lock', 'state-home'); phone.classList.add('state-home'); previewOv.classList.remove('active');
      winLayer.style.opacity = ''; winLayer.style.pointerEvents = ''; blurLayer.style.display = ''; viewport.style.opacity = ''; dock.style.opacity = '';
    };
    closeBtn.onclick = () => {
      if (prevMode === 'stage' && prevStage) setSuperStage(prevStage);
      else if (prevMode === 'eclipse') setSuperEclipse(prevOrbBg, prevOrb1, prevOrb2);
      else if (prevMode === 'aurora') setSuperAurora(prevAurBg, prevAur1, prevAur2);
      else if (prevMode === 'image') { st.wallMode = 'image'; hideAllSuperWalls(); wall.style.backgroundImage = prevWallImg; }
      else if (prevMode === 'stripes') setSuperStripes(prevStripesBg);
      else setStaticStripes(prevStripesBg);
      restore();
    };
    applyBtn.onclick = () => { saveState(); restore(); };
    previewOv.onclick = (e) => {
      if (e.target !== previewOv) return;
      const btns = modeRow.querySelectorAll('.chip');
      const curIdx = Array.from(btns).findIndex(b => b.classList.contains('active'));
      btns[(curIdx + 1) % btns.length].click();
    };
    controls.append(modeRow, applyBtn); previewOv.append(topBar, mock, controls);
    setPreviewState('state-lock'); previewOv.classList.add('active');
  }
  function setContrast(inApp) {
    const dark = inApp && !st.dark;
    stBar.style.color = dark ? '#18181b' : (st.dark ? '#ffffff' : '#18181b');
    gestPill.style.background = dark ? '#18181b' : 'rgba(255,255,255,0.88)';
  }

  function fillBody(k, body) {
    const tr = t();
    if (k === 'settings') {
      const root = mk('div', 'set-list'); root.id = 'sRoot';
      [
        { s: 'about', ic: 'phone', t: tr.sAbout, sub: st.deviceName },
        { s: 'disp', ic: 'weather', t: tr.sDisp },
        { s: 'wall', ic: 'gallery', t: tr.sWall },
        { s: 'icons', ic: 'store', t: tr.sIcons },
        { s: 'widgets', ic: 'clock', t: tr.sWidgets },
        { s: 'lock', ic: 'camera', t: tr.sLock },
        { s: 'pass', ic: 'wallet', t: tr.sPass },
        { s: 'anim', ic: 'compass', t: tr.sAnim },
        { s: 'utils', ic: 'settings', t: tr.sUtils },
        { s: 'lang', ic: 'browser', t: tr.sLang }
      ].forEach(x => {
        const it = mk('div', 'set-item'); it.dataset.s = x.s;
        const left = mk('div', 'set-item-left'), ic = mk('div', 'set-icon');
        ic.innerHTML = APPS.get(x.ic).icon;
        const lblBox = mk('div');
        lblBox.appendChild(mk('div', '', x.t));
        if (x.sub) { const subT = mk('div', '', x.sub); subT.style.fontSize = '11px'; subT.style.opacity = '0.6'; subT.id = 'aboutSubName'; lblBox.appendChild(subT); }
        left.append(ic, lblBox);
        it.append(left, mk('span', '', '›'));
        root.appendChild(it);
      });
      const sub = mk('div'); sub.id = 'sSub'; sub.style.display = 'none';
      body.append(root, sub);
      return;
    }
    if (k === 'notes') {
      const ta = mk('textarea');
      Object.assign(ta.style, { width: '100%', height: '260px', background: 'transparent', border: 'none', color: 'inherit', outline: 'none', fontSize: '15px' });
      ta.placeholder = tr.notePh; body.appendChild(ta); return;
    }
    const p = mk('p', '', appName(k) + ' — ' + tr.appWorks); p.style.opacity = '0.65'; body.appendChild(p);
  }

  function addCard(parent, title, buttons) {
    const card = mk('div', 'set-card'); card.appendChild(mk('span', 'set-label', title));
    const row = mk('div', 'chip-row');
    buttons.forEach(b => {
      const btn = mk('button', 'chip' + (b.act ? ' active' : ''), b.text);
      if (b.full) btn.style.width = '100%';
      if (b.danger) { btn.style.background = 'rgba(239,68,68,0.2)'; btn.style.color = '#ef4444'; btn.style.padding = '10px'; }
      btn.onclick = b.fn; row.appendChild(btn);
    });
    card.appendChild(row); parent.appendChild(card);
  }
  function initSettings(win) {
    const root = win.querySelector('#sRoot'), sub = win.querySelector('#sSub'), hdr = win.querySelector('.win-header');
    root.querySelectorAll('.set-item').forEach(it => it.onclick = () => {
      const sec = it.dataset.s, tr = t();
      root.style.display = 'none'; sub.style.display = 'block'; sub.innerHTML = ''; hdr.innerHTML = '';
      const back = mk('button', 'win-back', '‹');
      back.onclick = () => { sub.style.display = 'none'; root.style.display = 'flex'; hdr.innerHTML = ''; hdr.appendChild(mk('span', '', appName('settings'))); };
      hdr.append(back, mk('span', '', it.querySelector('.set-item-left div div').textContent));

      if (sec === 'about') {
        const hero = mk('div', 'set-card'); hero.style.textAlign = 'center'; hero.style.padding = '20px 14px';
        const title = mk('div', '', 'HyperFluxOS 1');
        Object.assign(title.style, { fontSize: '24px', fontWeight: '800', background: 'linear-gradient(135deg,#ef4444,#a855f7)', webkitBackgroundClip: 'text', webkitTextFillColor: 'transparent' });
        const ver = mk('div', '', 'Web Edition • v1.5'); ver.style.fontSize = '12px'; ver.style.opacity = '0.65'; ver.style.marginTop = '4px';
        hero.append(title, ver); sub.appendChild(hero);
        const nCard = mk('div', 'set-card'); nCard.appendChild(mk('span', 'set-label', tr.devName));
        const inp = mk('input'); inp.type = 'text'; inp.value = st.deviceName;
        Object.assign(inp.style, { width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit', fontWeight: '700', fontSize: '14px', outline: 'none' });
        inp.oninput = (e) => { st.deviceName = e.target.value || 'Phone'; const sEl = win.querySelector('#aboutSubName'); if (sEl) sEl.textContent = st.deviceName; saveState(); };
        nCard.appendChild(inp); sub.appendChild(nCard);
        const links = mk('div', 'set-card'); links.style.display = 'flex'; links.style.flexDirection = 'column'; links.style.gap = '10px';
        links.appendChild(mk('span', 'set-label', tr.author));
        const mkLink = (txt, href, bg, col) => {
          const a = mk('a'); a.href = href; a.target = '_blank';
          Object.assign(a.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 14px', borderRadius: '12px', background: bg, color: col, textDecoration: 'none', fontWeight: '700' });
          a.append(mk('span', '', txt), mk('span', '', '↗')); return a;
        };
        links.append(mkLink('Telegram: @you_unterstand', 'https://t.me/you_unterstand', 'rgba(59,130,246,0.15)', '#3b82f6'), mkLink('TikTok: @lithuim_tech', 'https://www.tiktok.com/@lithuim_tech?_r=1&_t=ZS-9BlP1VTDtrR', 'rgba(239,68,68,0.15)', '#ef4444'));
        sub.appendChild(links);
      } else if (sec === 'disp') {
        addCard(sub, tr.theme, [
          { text: tr.light, act: !st.dark, fn: () => { st.dark = false; document.body.classList.remove('dark-theme'); setContrast(true); saveState(); it.click(); } },
          { text: tr.dark, act: st.dark, fn: () => { st.dark = true; document.body.classList.add('dark-theme'); setContrast(true); saveState(); it.click(); } }
        ]);
        const bCard = mk('div', 'set-card'); bCard.appendChild(mk('span', 'set-label', tr.bright));
        const rng = mk('input'); rng.type = 'range'; rng.min = 0; rng.max = 75; rng.value = 0;
        rng.oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
        bCard.appendChild(rng); sub.appendChild(bCard);
      } else if (sec === 'wall') {
        const tabStatic = mk('div'), tabSuper = mk('div'); tabSuper.style.display = 'none';
        const tabsCard = mk('div', 'set-card'); const tRow = mk('div', 'chip-row');
        const bWall = mk('button', 'chip active', tr.tabWall), bSup = mk('button', 'chip', tr.tabSuper), bFile = mk('button', 'chip', tr.tabFiles);
        bWall.onclick = () => { bWall.classList.add('active'); bSup.classList.remove('active'); tabStatic.style.display = 'block'; tabSuper.style.display = 'none'; };
        bSup.onclick = () => { bSup.classList.add('active'); bWall.classList.remove('active'); tabStatic.style.display = 'none'; tabSuper.style.display = 'block'; };
        bFile.onclick = () => $('wallpaperInput').click();
        tRow.append(bWall, bSup, bFile); tabsCard.appendChild(tRow); sub.appendChild(tabsCard);

        // Вкладка 1: Обычные обои (12 вариаций Цвет без анимации)
        const stCard = mk('div', 'set-card'); stCard.appendChild(mk('span', 'set-label', tr.catColor + ' (Static)'));
        const stGrid = mk('div', 'wall-grid');
        STRIPE_COLORS.forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          card.append(thumb, mk('span', 'wall-card-name', p.name));
          card.onclick = () => openWallpaperPreview(p.name, () => setStaticStripes(p.full), true);
          stGrid.appendChild(card);
        });
        stCard.appendChild(stGrid); tabStatic.appendChild(stCard);
        // Вкладка 2: Суперобои (10 категорий)
        const addSuperGrid = (label, list, renderThumb, applyItem) => {
          const card = mk('div', 'set-card'); card.appendChild(mk('span', 'set-label', label));
          const grid = mk('div', 'wall-grid');
          list.forEach(p => {
            const c = mk('div', 'wall-card'), th = mk('div', 'wall-thumb');
            renderThumb(th, p); c.append(th, mk('span', 'wall-card-name', p.name));
            c.onclick = () => openWallpaperPreview(p.name, () => applyItem(p), false);
            grid.appendChild(c);
          });
          card.appendChild(grid); tabSuper.appendChild(card);
        };

        addSuperGrid(tr.catColor, STRIPE_COLORS, (th, p) => { th.style.background = p.bg; }, (p) => setSuperStripes(p.full));

        const geoBg = 'linear-gradient(160deg,#f8fafc 0%,#e0f2fe 55%,#bae6fd 100%)';
        const geoShapes = ['geo-cube', 'geo-pyr', 'geo-sph', 'geo-pri', 'geo-tor', 'geo-oct', 'geo-cyl', 'geo-cone'];
        addSuperGrid(tr.catGeo, [
          { name: 'Мультиколор', c: ['linear-gradient(135deg,#f43f5e,#fb7185)', 'linear-gradient(135deg,#0ea5e9,#38bdf8)', 'linear-gradient(135deg,#10b981,#34d399)', 'linear-gradient(135deg,#f59e0b,#fbbf24)'] },
          { name: 'Красные', c: ['linear-gradient(135deg,#dc2626,#ef4444)', 'linear-gradient(135deg,#e11d48,#f43f5e)', 'linear-gradient(135deg,#991b1b,#dc2626)', 'linear-gradient(135deg,#fb7185,#fda4af)'] },
          { name: 'Зелёные', c: ['linear-gradient(135deg,#059669,#10b981)', 'linear-gradient(135deg,#16a34a,#22c55e)', 'linear-gradient(135deg,#0d9488,#14b8a6)', 'linear-gradient(135deg,#34d399,#6ee7b7)'] },
          { name: 'Голубые', c: ['linear-gradient(135deg,#0284c7,#0ea5e9)', 'linear-gradient(135deg,#2563eb,#3b82f6)', 'linear-gradient(135deg,#0891b2,#06b6d4)', 'linear-gradient(135deg,#38bdf8,#7dd3fc)'] },
          { name: 'Розовые', c: ['linear-gradient(135deg,#db2777,#ec4899)', 'linear-gradient(135deg,#e11d48,#f43f5e)', 'linear-gradient(135deg,#c026d3,#d946ef)', 'linear-gradient(135deg,#f472b6,#f9a8d4)'] },
          { name: 'Жёлтые', c: ['linear-gradient(135deg,#d97706,#f59e0b)', 'linear-gradient(135deg,#eab308,#facc15)', 'linear-gradient(135deg,#ea580c,#f97316)', 'linear-gradient(135deg,#fde047,#fef08a)'] }
        ], (th, p) => {
          th.style.background = geoBg;
          const m1 = mk('div', 'mini-geo'); m1.style.background = p.c; m1.style.borderRadius = '6px'; m1.style.top = '18%'; m1.style.left = '16%';
          const m2 = mk('div', 'mini-geo'); m2.style.background = p.c; m2.style.borderRadius = '50%'; m2.style.bottom = '18%'; m2.style.right = '16%';
          th.append(m1, m2);
        }, (p) => setSuperStage({ mode: 'mode-geo', bg: geoBg, shapes: geoShapes, colors: p.c, count: 8 }));

        addSuperGrid(tr.catOrbit, [
          { name: 'Гелиос', bg: '#050816', c: ['radial-gradient(circle,#fde047,#f97316)', '#38bdf8', '#f43f5e', '#a855f7'] },
          { name: 'Крио-система', bg: '#041418', c: ['radial-gradient(circle,#67e8f9,#0284c7)', '#34d399', '#818cf8', '#f8fafc'] },
          { name: 'Красный карлик', bg: '#180508', c: ['radial-gradient(circle,#fb7185,#dc2626)', '#fbbf24', '#38bdf8', '#e2e8f0'] }
        ], (th, p) => {
          th.style.background = p.bg;
          const sun = mk('div', 'mini-geo'); sun.style.background = p.c; sun.style.borderRadius = '50%'; sun.style.top = '36%'; sun.style.left = '32%';
          th.appendChild(sun);
        }, (p) => setSuperStage({ mode: 'mode-orbit', bg: p.bg, colors: p.c, count: 4 }));

        addSuperGrid(tr.catMono, [
          { name: 'Неон-грани', bg: '#09090b', c: ['linear-gradient(180deg,#06b6d4,#1d4ed8)', 'linear-gradient(180deg,#a855f7,#ec4899)', 'linear-gradient(180deg,#10b981,#047857)'] },
          { name: 'Серебро', bg: '#f1f5f9', c: ['linear-gradient(180deg,#94a3b8,#cbd5e1)', 'linear-gradient(180deg,#38bdf8,#0284c7)', 'linear-gradient(180deg,#64748b,#94a3b8)'] },
          { name: 'Золото', bg: '#141008', c: ['linear-gradient(180deg,#fde047,#d97706)', 'linear-gradient(180deg,#fb923c,#b45309)', 'linear-gradient(180deg,#facc15,#a16207)'] }
        ], (th, p) => {
          th.style.background = p.bg;
          const m = mk('div', 'mini-geo'); m.style.background = p.c; m.style.width = '14px'; m.style.height = '58px'; m.style.borderRadius = '4px'; m.style.top = '22%'; m.style.left = '38%';
          th.appendChild(m);
        }, (p) => setSuperStage({ mode: 'mode-mono', bg: p.bg, colors: p.c, count: 3 }));
        addSuperGrid(tr.catPrism, [
          { name: 'Обсидиан', bg: '#09090b', c: ['linear-gradient(135deg,rgba(56,189,248,0.45),rgba(168,85,247,0.2))', 'linear-gradient(135deg,rgba(236,72,153,0.4),rgba(59,130,246,0.15))'] },
          { name: 'Сапфир', bg: '#0c192c', c: ['linear-gradient(135deg,rgba(14,165,233,0.55),rgba(37,99,235,0.2))', 'linear-gradient(135deg,rgba(99,102,241,0.45),rgba(56,189,248,0.15))'] },
          { name: 'Рубин', bg: '#1c0a10', c: ['linear-gradient(135deg,rgba(244,63,94,0.55),rgba(225,29,72,0.2))', 'linear-gradient(135deg,rgba(251,146,60,0.4),rgba(244,63,94,0.15))'] },
          { name: 'Жемчуг', bg: '#f1f5f9', c: ['linear-gradient(135deg,rgba(148,163,184,0.4),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(56,189,248,0.28),rgba(255,255,255,0.7))'] },
          { name: 'Ледяная мята', bg: '#ecfdf5', c: ['linear-gradient(135deg,rgba(16,185,129,0.35),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(255,255,255,0.7))'] },
          { name: 'Розовый кварц', bg: '#fff1f2', c: ['linear-gradient(135deg,rgba(244,63,94,0.32),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(192,132,252,0.28),rgba(255,255,255,0.7))'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c; m.style.width = '40px'; m.style.height = '40px'; m.style.borderRadius = '8px'; m.style.transform = 'rotate(25deg)'; m.style.top = '22%'; m.style.left = '18%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-prism', bg: p.bg, colors: p.c, count: 2 }));

        addSuperGrid(tr.catNebula, [
          { name: 'Орион', bg: '#050816', c: ['#3b82f6', '#93c5fd', '#6366f1'] },
          { name: 'Сверхновая', bg: '#120804', c: ['#f97316', '#fde047', '#ef4444'] },
          { name: 'Изумруд', bg: '#04120e', c: ['#10b981', '#6ee7b7', '#06b6d4'] },
          { name: 'Маджента', bg: '#140512', c: ['#ec4899', '#f9a8d4', '#a855f7'] },
          { name: 'Ультрафиолет', bg: '#0b0518', c: ['#8b5cf6', '#c4b5fd', '#ec4899'] },
          { name: 'Тёмная материя', bg: '#09090b', c: ['#a1a1aa', '#ffffff', '#52525b'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.borderRadius = '50%'; m.style.width = '34px'; m.style.height = '34px'; m.style.top = '30%'; m.style.left = '24%'; m.style.border = '2px solid ' + p.c; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-nebula', bg: p.bg, colors: p.c, count: 3 }));

        addSuperGrid(tr.catWaves, [
          { name: 'Ночной индиго', bg: '#0f172a', c: ['linear-gradient(135deg,#3b82f6,#1d4ed8)', 'linear-gradient(135deg,#6366f1,#4338ca)'] },
          { name: 'Вулкан', bg: '#180909', c: ['linear-gradient(135deg,#ef4444,#b91c1c)', 'linear-gradient(135deg,#f97316,#c2410c)'] },
          { name: 'Неон океан', bg: '#041418', c: ['linear-gradient(135deg,#06b6d4,#0e7490)', 'linear-gradient(135deg,#10b981,#047857)'] },
          { name: 'Утренний шёлк', bg: '#fefce8', c: ['linear-gradient(135deg,#fde047,#facc15)', 'linear-gradient(135deg,#fdba74,#fb923c)'] },
          { name: 'Лаванда', bg: '#f5f3ff', c: ['linear-gradient(135deg,#c4b5fd,#a78bfa)', 'linear-gradient(135deg,#f0abfc,#e879f9)'] },
          { name: 'Мятный бриз', bg: '#ecfdf5', c: ['linear-gradient(135deg,#6ee7b7,#34d399)', 'linear-gradient(135deg,#7dd3fc,#38bdf8)'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c; m.style.width = '140%'; m.style.height = '42px'; m.style.borderRadius = '40%'; m.style.bottom = '14%'; m.style.left = '-20%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-waves', bg: p.bg, colors: p.c, count: 2 }));

        addSuperGrid(tr.catRings, [
          { name: 'Пульсар', bg: '#09090b', c: ['#22d3ee', '#06b6d4', '#0284c7'] },
          { name: 'Золото', bg: '#141008', c: ['#facc15', '#f59e0b', '#d97706'] },
          { name: 'Изумруд', bg: '#06140e', c: ['#34d399', '#10b981', '#059669'] },
          { name: 'Зенит', bg: '#fffbeb', c: ['#f59e0b', '#fb923c', '#facc15'] },
          { name: 'Небеса', bg: '#f0f9ff', c: ['#0284c7', '#38bdf8', '#6366f1'] },
          { name: 'Персик', bg: '#fff1f2', c: ['#f43f5e', '#fb7185', '#fb923c'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.borderRadius = '50%'; m.style.width = '36px'; m.style.height = '36px'; m.style.top = '28%'; m.style.left = '22%'; m.style.border = '2px solid ' + p.c; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-rings', bg: p.bg, colors: p.c, count: 3 }));

        addSuperGrid(tr.catEclipse, [
          { name: 'Огненное', bg: 'radial-gradient(circle,#1c1917,#09090b)', c1: 'radial-gradient(circle,#f97316,#dc2626 85%)', c2: 'radial-gradient(circle,#fbbf24,#ea580c 85%)' },
          { name: 'Неоновая корона', bg: 'radial-gradient(circle,#1e1b4b,#09090b)', c1: 'radial-gradient(circle,#06b6d4,#3b82f6 85%)', c2: 'radial-gradient(circle,#a855f7,#6366f1 85%)' },
          { name: 'Дневная корона', bg: 'linear-gradient(160deg,#fffbeb,#fef3c7)', c1: 'radial-gradient(circle,#fb923c,#f97316 85%)', c2: 'radial-gradient(circle,#fde047,#f59e0b 85%)' }
        ], (th, p) => { th.style.background = p.bg; const o = mk('div', 'mini-geo'); o.style.borderRadius = '50%'; o.style.background = p.c1; o.style.top = '25%'; o.style.left = '24%'; th.appendChild(o); }, (p) => setSuperEclipse(p.bg, p.c1, p.c2));

        addSuperGrid(tr.catAurora, [
          { name: 'Изумрудная ночь', bg: 'linear-gradient(180deg,#020617,#0f172a)', w1: 'linear-gradient(90deg,transparent,#10b981,#06b6d4,transparent)', w2: 'linear-gradient(90deg,transparent,#34d399,#3b82f6,transparent)' },
          { name: 'Фиолетовый рассвет', bg: 'linear-gradient(180deg,#1e1b4b,#09090b)', w1: 'linear-gradient(90deg,transparent,#a855f7,#ec4899,transparent)', w2: 'linear-gradient(90deg,transparent,#6366f1,#f43f5e,transparent)' },
          { name: 'Ледяной рассвет', bg: 'linear-gradient(180deg,#e0f2fe,#f8fafc)', w1: 'linear-gradient(90deg,transparent,#38bdf8,#818cf8,transparent)', w2: 'linear-gradient(90deg,transparent,#2dd4bf,#60a5fa,transparent)' }
        ], (th, p) => { th.style.background = p.bg; const w = mk('div', 'mini-geo'); w.style.background = p.w1; w.style.width = '140%'; w.style.left = '-20%'; w.style.top = '40%'; th.appendChild(w); }, (p) => setSuperAurora(p.bg, p.w1, p.w2));

        sub.append(tabStatic, tabSuper);
      } else if (sec === 'icons') {
        const vis = mk('div', 'vis-stage'); vis.style.background = 'linear-gradient(135deg,#1e293b,#0f172a)';
        const row = mk('div', 'vis-icons-row');
        const refreshVis = () => {
          row.innerHTML = '';
          ['phone', 'gallery', 'music', 'settings'].forEach(k => {
            const item = mk('div', 'vis-mini-tile'), box = mk('div', 'vis-mini-box');
            renderAppIcon(box, k, true); box.style.transform = 'scale(' + st.iconScale + ')';
            item.append(box, mk('span', 'vis-mini-lbl', appName(k))); row.appendChild(item);
          });
        };
        refreshVis(); vis.appendChild(row); sub.appendChild(vis);

        addCard(sub, tr.icStyle, [
          { text: tr.icNew, act: st.iconPack === 'new', fn: () => { st.iconPack = 'new'; render(); it.click(); } },
          { text: tr.icClassic, act: st.iconPack === 'classic', fn: () => { st.iconPack = 'classic'; render(); it.click(); } },
          { text: tr.icDark, act: st.iconPack === 'dark', fn: () => { st.iconPack = 'dark'; render(); it.click(); } },
          { text: tr.icTint, act: st.iconPack === 'tint', fn: () => { st.iconPack = 'tint'; render(); it.click(); } }
        ]);
        if (st.iconPack === 'tint') {
          const pCard = mk('div', 'set-card'); pCard.appendChild(mk('span', 'set-label', tr.icColor));
          const pRow = mk('div', 'chip-row');
          ['#3b82f6', '#ef4444', '#10b981', '#a855f7', '#f59e0b', '#ec4899'].forEach(c => {
            const b = mk('button', 'chip', ''); b.style.background = c; b.style.height = '28px';
            b.onclick = () => { st.iconTint = c; refreshVis(); render(); }; pRow.appendChild(b);
          });
          const lbl = mk('label', 'color-picker-btn', '🎨 ');
          const inp = mk('input'); inp.type = 'color'; inp.value = st.iconTint;
          inp.oninput = (e) => { st.iconTint = e.target.value; refreshVis(); render(); };
          lbl.appendChild(inp); pRow.appendChild(lbl); pCard.appendChild(pRow); sub.appendChild(pCard);
        }
        const szC = mk('div', 'set-card'); szC.appendChild(mk('span', 'set-label', tr.icSize + ' (' + Math.round(st.iconScale * 100) + '%)'));
        const szR = mk('input'); szR.type = 'range'; szR.min = 80; szR.max = 115; szR.value = Math.round(st.iconScale * 100);
        szR.oninput = (e) => { st.iconScale = Number(e.target.value) / 100; szC.querySelector('.set-label').textContent = tr.icSize + ' (' + e.target.value + '%)'; refreshVis(); render(); };
        szC.appendChild(szR); sub.appendChild(szC);
        addCard(sub, tr.icShape, [
          { text: tr.sq, act: st.radius === '18%', fn: () => { st.radius = '18%'; document.documentElement.style.setProperty('--icon-radius', '18%'); refreshVis(); saveState(); it.click(); } },
          { text: tr.rSq, act: st.radius === '28%', fn: () => { st.radius = '28%'; document.documentElement.style.setProperty('--icon-radius', '28%'); refreshVis(); saveState(); it.click(); } },
          { text: tr.rnd, act: st.radius === '50%', fn: () => { st.radius = '50%'; document.documentElement.style.setProperty('--icon-radius', '50%'); refreshVis(); saveState(); it.click(); } }
        ]);
      } else if (sec === 'widgets') {
        const vis = mk('div', 'vis-stage'); vis.style.background = 'linear-gradient(135deg,#0f172a,#1e1b4b)';
        const wBox = mk('div', '', $('statusClock').textContent);
        Object.assign(wBox.style, { fontSize: '42px', fontWeight: '800', padding: '12px 28px', borderRadius: '20px', background: st.widgetGlass ? 'rgba(255,255,255,0.2)' : 'transparent', backdropFilter: st.widgetGlass ? 'blur(12px)' : 'none', color: '#fff' });
        vis.appendChild(wBox); sub.appendChild(vis);
        addCard(sub, tr.wClock, [
          { text: tr.add, fn: () => { if (!st.pages.some(pg => pg.some(x => x && x.type === 'widget'))) { st.pages = { type: 'widget', key: 'clock_w' }; render(); } } },
          { text: tr.del, fn: () => { st.pages.forEach(pg => pg.forEach((x, idx) => { if (x && x.type === 'widget') pg[idx] = null; })); render(); } },
          { text: st.widgetVert ? tr.toHor : tr.toVer, fn: () => { st.widgetVert = !st.widgetVert; render(); it.click(); } }
        ]);
        addCard(sub, tr.wGlass, [
          { text: tr.wTrans, act: !st.widgetGlass, fn: () => { st.widgetGlass = false; render(); it.click(); } },
          { text: tr.wBlur, act: st.widgetGlass, fn: () => { st.widgetGlass = true; render(); it.click(); } }
        ]);
      } else if (sec === 'lock') {
        const vis = mk('div', 'vis-stage'); vis.style.background = 'linear-gradient(160deg,#09090b,#1e293b)';
        const vClock = mk('div');
        Object.assign(vClock.style, { display: 'flex', flexDirection: st.lockVert ? 'column' : 'row', alignItems: 'center', fontSize: Math.round(st.lockSize * 0.65) + 'px', fontWeight: $('lockTime').style.fontWeight || '700', lineHeight: '0.9' });
        const vH = mk('span', '', $('lockH').textContent); vH.style.color = $('lockH').style.color || '#ffffff';
        const vC = mk('span', '', st.lockVert ? '' : ':'); vC.style.color = vH.style.color;
        const vM = mk('span', '', $('lockM').textContent); vM.style.color = $('lockM').style.color || '#ef4444';
        if (st.clockGlow) { vH.style.textShadow = '0 0 18px ' + vH.style.color; vM.style.textShadow = '0 0 18px ' + vM.style.color; }
        vClock.append(vH, vC, vM); vis.appendChild(vClock); sub.appendChild(vis);

        addCard(sub, tr.aodOn, [
          { text: tr.on, act: st.aodEnabled, fn: () => { st.aodEnabled = true; saveState(); it.click(); } },
          { text: tr.off, act: !st.aodEnabled, fn: () => { st.aodEnabled = false; saveState(); it.click(); } }
        ]);
        addCard(sub, tr.lPos, [
          { text: tr.top, act: st.lockPos === 'pos-top', fn: () => { st.lockPos = 'pos-top'; clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); clockBox.classList.add('pos-top'); saveState(); it.click(); } },
          { text: tr.mid, act: st.lockPos === 'pos-mid', fn: () => { st.lockPos = 'pos-mid'; clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); clockBox.classList.add('pos-mid'); saveState(); it.click(); } },
          { text: tr.bot, act: st.lockPos === 'pos-bot', fn: () => { st.lockPos = 'pos-bot'; clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); clockBox.classList.add('pos-bot'); saveState(); it.click(); } }
        ]);
        addCard(sub, tr.lView, [
          { text: tr.hor, act: !st.lockVert, fn: () => { st.lockVert = false; clockBox.classList.remove('vertical'); saveState(); it.click(); } },
          { text: tr.ver, act: st.lockVert, fn: () => { st.lockVert = true; clockBox.classList.add('vertical'); saveState(); it.click(); } }
        ]);
        addCard(sub, tr.cMode, [
          { text: tr.cOne, act: !st.clockTwoColor, fn: () => { st.clockTwoColor = false; $('lockM').style.color = $('lockH').style.color; render(); it.click(); } },
          { text: tr.cTwo, act: st.clockTwoColor, fn: () => { st.clockTwoColor = true; saveState(); it.click(); } }
        ]);
        const cCard = mk('div', 'set-card'); const cRow = mk('div', 'chip-row');
        const mkPick = (lblTxt, curCol, onChg) => {
          const l = mk('label', 'color-picker-btn', lblTxt + ' ');
          const inp = mk('input'); inp.type = 'color'; inp.value = curCol;
          inp.oninput = (e) => { onChg(e.target.value); vH.style.color = $('lockH').style.color; vM.style.color = $('lockM').style.color; if (st.clockGlow) { vH.style.textShadow = '0 0 18px ' + vH.style.color; vM.style.textShadow = '0 0 18px ' + vM.style.color; } render(); };
          l.appendChild(inp); return l;
        };
        cRow.appendChild(mkPick(tr.cPickH, '#ffffff', (val) => { $('lockH').style.color = val; if (!st.clockTwoColor) $('lockM').style.color = val; }));
        if (st.clockTwoColor) cRow.appendChild(mkPick(tr.cPickM, '#ef4444', (val) => { $('lockM').style.color = val; }));
        cCard.appendChild(cRow); sub.appendChild(cCard);

        addCard(sub, tr.cGlow, [
          { text: tr.on, act: st.clockGlow, fn: () => { st.clockGlow = true; render(); it.click(); } },
          { text: tr.off, act: !st.clockGlow, fn: () => { st.clockGlow = false; render(); it.click(); } }
        ]);
        const szCard = mk('div', 'set-card'); szCard.appendChild(mk('span', 'set-label', tr.cSize + ' (' + st.lockSize + 'px)'));
        const szRng = mk('input'); szRng.type = 'range'; szRng.min = 44; szRng.max = 96; szRng.value = st.lockSize;
        szRng.oninput = (e) => { st.lockSize = Number(e.target.value); $('lockTime').style.fontSize = st.lockSize + 'px'; szCard.querySelector('.set-label').textContent = tr.cSize + ' (' + st.lockSize + 'px)'; saveState(); };
        szCard.appendChild(szRng); sub.appendChild(szCard);
        addCard(sub, tr.alignW, [
          { text: tr.left, fn: () => { clockBox.style.alignItems = 'flex-start'; clockBox.style.textAlign = 'left'; saveState(); } },
          { text: tr.center, fn: () => { clockBox.style.alignItems = 'center'; clockBox.style.textAlign = 'center'; saveState(); } },
          { text: tr.right, fn: () => { clockBox.style.alignItems = 'flex-end'; clockBox.style.textAlign = 'right'; saveState(); } }
        ]);
        addCard(sub, tr.fontW, [
          { text: tr.thin, fn: () => { $('lockTime').style.fontWeight = '200'; render(); } },
          { text: tr.bold, fn: () => { $('lockTime').style.fontWeight = '700'; render(); } }
        ]);
      } else if (sec === 'pass') {
        const vis = mk('div', 'vis-stage'); vis.style.background = '#09090b';
        const fpDemo = mk('div', 'fp-zone ' + st.fpFx); fpDemo.style.borderColor = 'rgba(255,255,255,0.5)';
        fpDemo.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="1.8"><path d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/></svg>';
        const dRing = mk('div', 'fp-fx-ring'); fpDemo.appendChild(dRing);
        fpDemo.onclick = () => { fpDemo.className = 'fp-zone'; void fpDemo.offsetWidth; if (st.fpFx !== 'fx-clean') fpDemo.classList.add(st.fpFx); };
        vis.appendChild(fpDemo); sub.appendChild(vis);

        addCard(sub, tr.fpAnim, [
          { text: tr.fpClean, act: st.fpFx === 'fx-clean', fn: () => { st.fpFx = 'fx-clean'; saveState(); it.click(); } },
          { text: tr.fpCyber, act: st.fpFx === 'fx-cyber', fn: () => { st.fpFx = 'fx-cyber'; saveState(); it.click(); } },
          { text: tr.fpSolar, act: st.fpFx === 'fx-solar', fn: () => { st.fpFx = 'fx-solar'; saveState(); it.click(); } },
          { text: tr.fpQuant, act: st.fpFx === 'fx-quantum', fn: () => { st.fpFx = 'fx-quantum'; saveState(); it.click(); } }
        ]);
        addCard(sub, tr.pinTitle, [
          { text: tr.pinOff, act: !st.pinCode, fn: () => { st.pinCode = ''; saveState(); it.click(); } },
          { text: tr.pinSet, act: !!st.pinCode, fn: () => { st.pinCode = '1234'; saveState(); it.click(); } }
        ]);
      } else if (sec === 'anim') {
        const vis = mk('div', 'vis-stage'); vis.style.background = 'linear-gradient(135deg,#0f172a,#1e293b)';
        const vWin = mk('div', '', st.budgetMode ? '90° BUDGET' : (st.animShape === 'linear' ? 'LINEAR' : 'SPRING'));
        Object.assign(vWin.style, { width: '110px', height: '68px', background: '#3b82f6', borderRadius: st.budgetMode ? '0px' : (st.animShape === 'linear' ? '12px' : '22px'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '12px', color: '#fff', transition: '0.3s' });
        vis.appendChild(vWin); sub.appendChild(vis);

        addCard(sub, tr.budgetMode, [
          { text: tr.off, act: !st.budgetMode, fn: () => { st.budgetMode = false; applyVisualPrefs(); saveState(); it.click(); } },
          { text: tr.on, act: st.budgetMode, fn: () => { st.budgetMode = true; applyVisualPrefs(); saveState(); it.click(); } }
        ]);
        addCard(sub, tr.unlockAnim, [
          { text: tr.uSlide, act: st.unlockFx === 'slide', fn: () => { st.unlockFx = 'slide'; saveState(); it.click(); } },
          { text: tr.uCasc, act: st.unlockFx === 'cascade', fn: () => { st.unlockFx = 'cascade'; saveState(); it.click(); } },
          { text: tr.uZoom, act: st.unlockFx === 'zoom', fn: () => { st.unlockFx = 'zoom'; saveState(); it.click(); } }
        ]);
        addCard(sub, tr.enhAnim, [
          { text: tr.on, act: st.enhAnim, fn: () => { st.enhAnim = true; saveState(); it.click(); } },
          { text: tr.off, act: !st.enhAnim, fn: () => { st.enhAnim = false; saveState(); it.click(); } }
        ]);
        addCard(sub, tr.enhTex, [
          { text: tr.on, act: st.enhTex, fn: () => { st.enhTex = true; blurLayer.classList.add('active'); saveState(); it.click(); } },
          { text: tr.off, act: !st.enhTex, fn: () => { st.enhTex = false; blurLayer.classList.remove('active'); saveState(); it.click(); } }
        ]);
        addCard(sub, tr.animStyle, [
          { text: tr.dyn, act: st.animShape === 'dynamic', fn: () => { st.animShape = 'dynamic'; applyVisualPrefs(); saveState(); it.click(); } },
          { text: tr.lin, act: st.animShape === 'linear', fn: () => { st.animShape = 'linear'; applyVisualPrefs(); saveState(); it.click(); } }
        ]);
        addCard(sub, tr.animSpd, [
          { text: tr.fast, fn: () => { st.speed = 0.65; document.documentElement.style.setProperty('--anim-speed', 0.65); saveState(); } },
          { text: tr.std, fn: () => { st.speed = 1.0; document.documentElement.style.setProperty('--anim-speed', 1.0); saveState(); } },
          { text: tr.slow, fn: () => { st.speed = 2.0; document.documentElement.style.setProperty('--anim-speed', 2.0); saveState(); } }
        ]);
        addCard(sub, tr.nav, [
          { text: tr.gest, act: gestZone.style.display !== 'none', fn: () => { gestZone.style.display = 'flex'; $('navButtons').style.display = 'none'; saveState(); it.click(); } },
          { text: tr.btns3, act: gestZone.style.display === 'none', fn: () => { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; saveState(); it.click(); } }
        ]);
      } else if (sec === 'utils') {
        const vis = mk('div', 'vis-stage'); vis.style.background = '#09090b';
        const mockFrame = mk('div');
        const updMock = () => {
          Object.assign(mockFrame.style, { width: '64px', height: '112px', background: '#1e293b', borderRadius: Math.round(st.frameRadius * 0.5) + 'px', border: Math.max(2, Math.round(st.bezelWidth * 0.6)) + 'px solid ' + st.bezelColor, transition: '0.2s' });
        };
        updMock(); vis.appendChild(mockFrame); sub.appendChild(vis);

        const rCard = mk('div', 'set-card'); rCard.appendChild(mk('span', 'set-label', tr.uRadius + ' (' + st.frameRadius + 'px)'));
        const rRng = mk('input'); rRng.type = 'range'; rRng.min = 0; rRng.max = 46; rRng.value = st.frameRadius;
        rRng.oninput = (e) => { st.frameRadius = Number(e.target.value); rCard.querySelector('.set-label').textContent = tr.uRadius + ' (' + st.frameRadius + 'px)'; applyVisualPrefs(); updMock(); saveState(); };
        rCard.appendChild(rRng); sub.appendChild(rCard);

        const bCard = mk('div', 'set-card'); bCard.appendChild(mk('span', 'set-label', tr.uBezel + ' (' + st.bezelWidth + 'px)'));
        const bRng = mk('input'); bRng.type = 'range'; bRng.min = 2; bRng.max = 16; bRng.value = st.bezelWidth;
        bRng.oninput = (e) => { st.bezelWidth = Number(e.target.value); bCard.querySelector('.set-label').textContent = tr.uBezel + ' (' + st.bezelWidth + 'px)'; applyVisualPrefs(); updMock(); saveState(); };
        bCard.appendChild(bRng); sub.appendChild(bCard);

        const cCard = mk('div', 'set-card'); cCard.appendChild(mk('span', 'set-label', tr.uBezelCol));
        const cRow = mk('div', 'chip-row');
        ['#27272a', '#71717a', '#e4e4e7', '#d97706', '#1d4ed8'].forEach(col => {
          const b = mk('button', 'chip', ''); b.style.background = col; b.style.height = '26px';
          b.onclick = () => { st.bezelColor = col; applyVisualPrefs(); updMock(); saveState(); }; cRow.appendChild(b);
        });
        const lbl = mk('label', 'color-picker-btn', '🎨 ');
        const inp = mk('input'); inp.type = 'color'; inp.value = st.bezelColor;
        inp.oninput = (e) => { st.bezelColor = e.target.value; applyVisualPrefs(); updMock(); saveState(); };
        lbl.appendChild(inp); cRow.appendChild(lbl); cCard.appendChild(cRow); sub.appendChild(cCard);

        addCard(sub, tr.restore, [{ text: tr.resetBtn, danger: true, full: true, fn: () => { localStorage.removeItem('hyperflux_save_v15'); location.reload(); } }]);
      } else if (sec === 'lang') {
        addCard(sub, tr.langTitle, [
          { text: 'Русский (RU)', act: st.lang === 'ru', fn: () => { st.lang = 'ru'; render(); closeWin(); } },
          { text: 'English (EN)', act: st.lang === 'en', fn: () => { st.lang = 'en'; render(); closeWin(); } }
        ]);
      }
    });
  }
  $('wallpaperInput').onchange = (e) => {
    const f = e.target.files.item(0); if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => { st.wallMode = 'image'; curStageCfg = null; hideAllSuperWalls(); wall.style.backgroundImage = 'url(' + ev.target.result + ')'; saveState(); };
    r.readAsDataURL(f);
  };

  let sy = 0, sx = 0, drag = false, gestMoved = false;
  gestZone.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    sy = e.clientY; sx = e.clientX; drag = true; gestMoved = false;
    gestZone.setPointerCapture(e.pointerId);
  });

  let lastY = 0, lastT = 0, velY = 0;

   gestZone.addEventListener('pointermove', (e) => {
    if (!drag || !activeWin) return;
    const now = performance.now(), dt = now - lastT;
    if (dt > 0) velY = (lastY - e.clientY) / dt;
    lastY = e.clientY; lastT = now;

    const dy = sy - e.clientY, dx = e.clientX - sx;
    if (dy > 4) {
      if (!gestMoved) { gestMoved = true; freezeCurrentFrame(activeWin.el); activeWin.el.style.transformOrigin = 'center center'; }
      if (activeWin.budgetGest) {
        activeWin.el.style.transform = 'translate3d(0, ' + (-dy) + 'px, 0)';
      } else {
        const progress = Math.min(dy / 360, 1);
        const scale = Math.max(0.45, 1 - (dy / 420) * 0.42);
        // Полная свобода 1:1 по X и Y без потолка — можно закинуть хоть под самый верх экрана!
        activeWin.el.style.transform = 'translate3d(' + (dx * 0.85) + 'px, ' + (-dy) + 'px, 0) scale(' + scale + ')';
        if (st.animShape !== 'linear') activeWin.el.style.borderRadius = (20 + progress * 18) + 'px';
        if (st.enhTex) blurLayer.style.opacity = String(Math.max(0, 1 - progress * 1.25));
      }
    }
  });

  const finishGesture = (e) => {
    if (!drag) return;
    drag = false;
    const dy = sy - e.clientY;
    if (activeWin) {
      if (gestMoved) freezeCurrentFrame(activeWin.el);
      activeWin.el.style.transition = '';
      if (dy > 16 || velY > 0.4 || !gestMoved) {
        closeWin();
      } else {
        blurLayer.style.opacity = '';
        Object.assign(activeWin.el.style, { top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: getScreenRadius(), transform: 'none' });
      }
      velY = 0;
    } else foldOv.classList.remove('active');
  };

  gestZone.addEventListener('pointerup', finishGesture);
  gestZone.addEventListener('pointercancel', () => { drag = false; });

  $('navBack').onclick = $('navHome').onclick = (e) => {
    e.stopPropagation();
    if (activeWin) closeWin(); else foldOv.classList.remove('active');
  };
  $('navButtons').onclick = (e) => e.stopPropagation();
  gestZone.onclick = (e) => e.stopPropagation();
  foldOv.onclick = (e) => { if (e.target === foldOv && !activeWin) foldOv.classList.remove('active'); };
  phone.classList.add('is-locked');
  function getClockToWidgetDelta(wEl) {
    const prevT = clockBox.style.transition;
    clockBox.style.transition = 'none'; clockBox.style.transform = 'none'; clockBox.classList.remove('unlocked', 'in-aod');
    clockBox.classList.toggle('vertical', st.widgetVert); clockBox.style.transformOrigin = 'center center';
    void clockBox.offsetWidth;
    const cRect = $('lockTime').getBoundingClientRect(), boxRect = clockBox.getBoundingClientRect();
    const boxCX = boxRect.left + boxRect.width / 2, boxCY = boxRect.top + boxRect.height / 2;
    const offX = (cRect.left + cRect.width / 2) - boxCX, offY = (cRect.top + cRect.height / 2) - boxCY;
    const pRect = phone.getBoundingClientRect(), slot = wEl.closest('.cell-slot');
    const idx = slot ? Number(slot.dataset.idx) : 0, col = idx % 4, row = Math.floor(idx / 4);
    const isMob = pRect.width < 340, padX = isMob ? 12 : 16, padY = isMob ? 6 : 8, cellW = isMob ? 64 : 73, cellH = isMob ? 62 : 74;
    const gapX = ((pRect.width - phone.clientLeft * 2 - padX * 2) - cellW * 4) / 3, gapY = isMob ? 4 : 6;
    const wWidth = st.widgetVert ? (cellW * 2 + gapX) : (cellW * 4 + gapX * 3), wHeight = st.widgetVert ? (cellH * 3 + gapY * 2) : (cellH * 2 + gapY);
    const wLeft = pRect.left + phone.clientLeft + padX + col * (cellW + gapX), wTop = pRect.top + phone.clientTop + 44 + padY + row * (cellH + gapY);
    const targetFont = st.widgetVert ? (isMob ? 68 : 84) : (isMob ? 52 : 64), scale = targetFont / st.lockSize;
    const dx = (wLeft + wWidth / 2) - (boxCX + offX * scale), dy = (wTop + wHeight / 2 - 10) - (boxCY + offY * scale);
    clockBox.style.transition = prevT;
    return { dx, dy, scale };
  }

  function completeUnlock() {
    const wEl = $('deskClockWidget'), wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
    phone.classList.remove('state-lock', 'state-aod'); phone.classList.add('state-home');
    viewport.classList.remove('unlock-cascade', 'unlock-zoom'); void viewport.offsetWidth;
    if (!st.budgetMode) {
      if (st.unlockFx === 'cascade') viewport.classList.add('unlock-cascade');
      else if (st.unlockFx === 'zoom') viewport.classList.add('unlock-zoom');
    }
    setTimeout(() => viewport.classList.remove('unlock-cascade', 'unlock-zoom'), 550);
    if (wEl && wPage === st.curPage && !st.budgetMode) {
      wEl.style.transition = 'none'; wEl.style.opacity = '0';
      lockScr.classList.add('unlocked'); phone.classList.remove('is-locked');
      setTimeout(cacheHomeRects, 620 * st.speed); void phone.offsetWidth;
      const { dx, dy, scale } = getClockToWidgetDelta(wEl);
      clockBox.style.opacity = '1'; clockBox.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')';
      const finishMorph = (e) => {
        if (e && e.target !== clockBox) return;
        clockBox.removeEventListener('transitionend', finishMorph); wEl.style.opacity = '1';
        requestAnimationFrame(() => {
          clockBox.style.transition = 'none'; clockBox.style.opacity = '0'; clockBox.classList.add('unlocked');
          clockBox.style.transform = ''; clockBox.classList.toggle('vertical', st.lockVert);
          void clockBox.offsetWidth; clockBox.style.transition = ''; wEl.style.transition = '';
        });
      };
      clockBox.addEventListener('transitionend', finishMorph); setTimeout(finishMorph, 560);
    } else {
      lockScr.classList.add('unlocked'); phone.classList.remove('is-locked'); clockBox.classList.add('unlocked');
      setTimeout(cacheHomeRects, 620 * st.speed);
    }
  }

  function showPinPad() {
    let entered = '';
    pinOv.innerHTML = '';
    const lbl = mk('div', '', t().pinPrompt); lbl.style.fontWeight = '700'; lbl.style.fontSize = '15px';
    const dotsRow = mk('div', 'pin-dots');
    const pDots = Array.from({ length: 4 }, () => { const d = mk('div', 'pin-dot'); dotsRow.appendChild(d); return d; });
    const pad = mk('div', 'pin-pad');
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '✕', '0', '⌫'].forEach(k => {
      const b = mk('button', 'pin-key', k);
      b.onclick = () => {
        if (k === '✕') { pinOv.classList.remove('active'); return; }
        if (k === '⌫') entered = entered.slice(0, -1);
        else if (entered.length < 4) entered += k;
        pDots.forEach((d, i) => d.classList.toggle('filled', i < entered.length));
        if (entered.length === 4) {
          if (entered === st.pinCode) { pinOv.classList.remove('active'); completeUnlock(); }
          else { entered = ''; pDots.forEach(d => d.classList.remove('filled')); }
        }
      };
      pad.appendChild(b);
    });
    pinOv.append(lbl, dotsRow, pad); pinOv.classList.add('active');
  }

  $('fpUnlock').onclick = () => {
    const fpBtn = $('fpUnlock');
    fpBtn.classList.remove('fx-cyber', 'fx-solar', 'fx-quantum', 'fx-clean'); void fpBtn.offsetWidth;
    if (st.fpFx && st.fpFx !== 'fx-clean') fpBtn.classList.add(st.fpFx);
    const next = () => { if (st.pinCode) showPinPad(); else completeUnlock(); };
    if (st.fpFx && st.fpFx !== 'fx-clean') setTimeout(next, 190); else next();
  };

  let pT = null, pL = false, pDown = false;
  const pBtn = $('hwPowerBtn');
  pBtn.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); pDown = true; pL = false; pBtn.setPointerCapture(e.pointerId);
    pT = setTimeout(() => { if (!pDown) return; pL = true; if (st.pwr !== 'off') pwrMenu.classList.add('active'); }, 650);
  });
  pBtn.addEventListener('pointercancel', () => { pDown = false; clearTimeout(pT); });
  pBtn.addEventListener('pointerup', (e) => {
    if (!pDown) return; e.preventDefault(); pDown = false; clearTimeout(pT);
    if (pL) return;
    if (st.pwr === 'off') boot();
    else if (st.pwr === 'on') {
      lockScr.classList.remove('unlocked'); pinOv.classList.remove('active');
      if (st.aodEnabled) {
        st.pwr = 'aod'; aodScr.classList.add('active');
        phone.classList.remove('state-home', 'state-lock'); phone.classList.add('state-aod');
        clockBox.style.opacity = ''; clockBox.style.transform = ''; clockBox.classList.remove('unlocked'); clockBox.classList.add('in-aod');
      } else {
        st.pwr = 'aod'; offScr.classList.add('active');
        phone.classList.remove('state-home', 'state-lock'); phone.classList.add('state-aod');
      }
      phone.classList.add('is-locked');
    } else {
      st.pwr = 'on'; offScr.classList.remove('active'); aodScr.classList.remove('active'); clockBox.classList.remove('in-aod');
      phone.classList.remove('state-aod', 'state-home'); phone.classList.add('state-lock');
    }
  });
  aodScr.onclick = () => { st.pwr = 'on'; aodScr.classList.remove('active'); clockBox.classList.remove('in-aod'); phone.classList.remove('state-aod', 'state-home'); phone.classList.add('state-lock'); };
  const boot = () => {
    st.pwr = 'on'; bootLogo.style.opacity = '1';
    setTimeout(() => {
      bootLogo.style.opacity = '0'; offScr.classList.remove('active'); lockScr.classList.remove('unlocked');
      clockBox.style.opacity = ''; clockBox.style.transform = ''; clockBox.classList.remove('unlocked', 'in-aod');
      phone.classList.add('is-locked'); phone.classList.remove('state-aod', 'state-home'); phone.classList.add('state-lock');
    }, 1500);
  };
  $('btnPowerCancel').onclick = () => pwrMenu.classList.remove('active');
  $('btnPowerOff').onclick = () => { pwrMenu.classList.remove('active'); st.pwr = 'off'; offScr.classList.add('active'); };
  $('btnReboot').onclick = () => { pwrMenu.classList.remove('active'); st.pwr = 'off'; offScr.classList.add('active'); setTimeout(boot, 900); };
  window.addEventListener('resize', cacheHomeRects);

  loadState();
  render();
});
