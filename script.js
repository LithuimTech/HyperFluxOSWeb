document.addEventListener('DOMContentLoaded', () => {
  const s = (d) => '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2">' + d + '</svg>';

  const LANG = {
    ru: {
      apps: {
        settings: 'Настройки', notes: 'Заметки', gallery: 'Фото', camera: 'Камера',
        weather: 'Погода', files: 'Файлы', maps: 'Карты', store: 'Маркет',
        games: 'Игры', video: 'Видео', wallet: 'Кошелёк', compass: 'Компас',
        phone: 'Телефон', messages: 'Сообщения', browser: 'Браузер',
        calc: 'Калькулятор', music: 'Музыка', clock: 'Часы'
      },
      folderTools: 'Инструменты', folderNew: 'Папка',
      dateStr: 'Воскресенье, 29 ноября',
      notePh: 'Заметка...', appWorks: 'Приложение работает.',
      sDisp: 'Экран и яркость', sWall: 'Обои', sStyle: 'Стиль и виджеты', sAnim: 'Анимации и навигация', sLang: 'Язык / Language', sAbout: 'О телефоне',
      theme: 'Тема', light: 'Светлая', dark: 'Тёмная', bright: 'Яркость',
      tabFiles: 'Выбрать из файлов', tabSuper: 'Суперобои',
      catGeo: 'Геометрия 3D', catPrism: 'Жидкое стекло', catNebula: 'Глубокая туманность',
      catWaves: 'Хроматические волны', catRings: 'Квантовые кольца',
      catColor: 'Цвет', catEclipse: 'Солнечное затмение', catAurora: 'Полярное сияние',
      g1: 'Мультиколор', g2: 'Красные', g3: 'Зелёные', g4: 'Голубые', g5: 'Розовые', g6: 'Жёлтые',
      p1: 'Обсидиан', p2: 'Сапфир', p3: 'Рубин', p4: 'Жемчуг', p5: 'Ледяная мята', p6: 'Розовый кварц',
      n1: 'Орион', n2: 'Сверхновая', n3: 'Изумруд', n4: 'Маджента', n5: 'Ультрафиолет', n6: 'Тёмная материя',
      wv1: 'Ночной индиго', wv2: 'Вулкан', wv3: 'Неон океан', wv4: 'Утренний шёлк', wv5: 'Лаванда', wv6: 'Мятный бриз',
      rg1: 'Пульсар', rg2: 'Золотой горизонт', rg3: 'Изумруд орбита', rg4: 'Солнечный зенит', rg5: 'Небесная сфера', rg6: 'Персик орбита',
      w1: 'Белый / Красный', w2: 'Фиолет / Зелёный', w3: 'Жёлтый / Фиолет',
      w1Inv: 'Красный / Белый', w2Inv: 'Зелёный / Фиолет', w3Inv: 'Фиолет / Жёлтый',
      e1: 'Огненное затмение', e2: 'Неоновая корона', e3: 'Лунный титан',
      e4: 'Дневная корона', e5: 'Утренний персик', e6: 'Небесный кварц',
      a1: 'Изумрудная ночь', a2: 'Фиолетовый рассвет', a3: 'Ледяной рассвет',
      pvAod: 'AOD', pvLock: 'Блокировка', pvHome: 'Рабочий стол', pvApply: 'Применить обои',
      fpAnim: 'Анимация отпечатка', fpClean: 'Чистый отклик', fpCyber: 'Кибер-волна', fpSolar: 'Солнечный импульс', fpQuant: 'Квантовый вихрь',
      unlockAnim: 'Анимация разблокировки', uSlide: 'Шторка', uCasc: 'Волна (Каскад)', uZoom: 'Глубина (Зум)',
      wClock: 'Виджет часов (4×2 / 2×3)', add: 'Добавить', del: 'Убрать',
      toHor: 'Горизонт. (4×2)', toVer: 'Вертик. (2×3)',
      lPos: 'Позиция часов блокировки', top: 'Вверху', mid: 'Середина', bot: 'Внизу',
      lView: 'Вид часов блокировки', hor: 'Горизонтальные', ver: 'Вертикальные',
      cSize: 'Размер часов', cColor: 'Цвет часов',
      cW: 'Белый', cWR: 'Белый + Красный', cPG: 'Фиолет + Зелёный', cYP: 'Жёлтый + Фиолет',
      alignW: 'Положение по ширине', left: 'Слева', center: 'Центр', right: 'Справа',
      fontW: 'Шрифт часов', thin: 'Тонкий', bold: 'Жирный',
      iconShape: 'Форма иконок', sq: 'Квадрат', rSq: 'Скруглённые', rnd: 'Круглые',
      animStyle: 'Стиль анимаций', dyn: 'Динамичный', lin: 'Линейный',
      enhAnim: 'Улучшенные анимации', enhTex: 'Улучшенные текстуры',
      animSpd: 'Скорость анимаций', fast: 'Быстро', std: 'Стандарт', slow: 'Медленно',
      nav: 'Навигация', gest: 'Жесты', btns3: '3 кнопки',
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
      folderTools: 'Tools', folderNew: 'Folder',
      dateStr: 'Sunday, Nov 29',
      notePh: 'Write a note...', appWorks: 'App is running.',
      sDisp: 'Display & Brightness', sWall: 'Wallpapers', sStyle: 'Style & Widgets', sAnim: 'Animations & Navigation', sLang: 'Language / Язык', sAbout: 'About Phone',
      theme: 'Theme', light: 'Light', dark: 'Dark', bright: 'Brightness',
      tabFiles: 'Choose from Files', tabSuper: 'Super Wallpapers',
      catGeo: 'Geometry 3D', catPrism: 'Liquid Prism', catNebula: 'Deep Nebula',
      catWaves: 'Chroma Waves', catRings: 'Quantum Rings',
      catColor: 'Color', catEclipse: 'Solar Eclipse', catAurora: 'Northern Aurora',
      g1: 'Multicolor', g2: 'Crimson', g3: 'Emerald', g4: 'Azure', g5: 'Flamingo', g6: 'Solar',
      p1: 'Obsidian', p2: 'Sapphire', p3: 'Ruby', p4: 'Pearl', p5: 'Ice Mint', p6: 'Rose Quartz',
      n1: 'Orion', n2: 'Supernova', n3: 'Emerald Mist', n4: 'Magenta', n5: 'Ultraviolet', n6: 'Dark Matter',
      wv1: 'Night Indigo', wv2: 'Volcanic', wv3: 'Neon Ocean', wv4: 'Morning Silk', wv5: 'Lavender', wv6: 'Mint Breeze',
      rg1: 'Pulsar', rg2: 'Gold Horizon', rg3: 'Emerald Orbit', rg4: 'Solar Zenith', rg5: 'Sky Sphere', rg6: 'Peach Orbit',
      w1: 'White / Red', w2: 'Purple / Green', w3: 'Yellow / Purple',
      w1Inv: 'Red / White', w2Inv: 'Green / Purple', w3Inv: 'Purple / Yellow',
      e1: 'Fiery Eclipse', e2: 'Neon Corona', e3: 'Lunar Titanium',
      e4: 'Daylight Corona', e5: 'Morning Peach', e6: 'Sky Quartz',
      a1: 'Emerald Night', a2: 'Violet Dawn', a3: 'Ice Horizon',
      pvAod: 'AOD', pvLock: 'Lock Screen', pvHome: 'Home Screen', pvApply: 'Apply Wallpaper',
      fpAnim: 'Fingerprint Effect', fpClean: 'Clean Touch', fpCyber: 'Cyber Wave', fpSolar: 'Solar Pulse', fpQuant: 'Quantum Vortex',
      unlockAnim: 'Unlock Animation', uSlide: 'Classic Slide', uCasc: 'Cascade Wave', uZoom: 'Depth Zoom',
      wClock: 'Clock Widget (4×2 / 2×3)', add: 'Add', del: 'Remove',
      toHor: 'Horiz. (4×2)', toVer: 'Vert. (2×3)',
      lPos: 'Lock Screen Clock Position', top: 'Top', mid: 'Center', bot: 'Bottom',
      lView: 'Lock Screen Clock Layout', hor: 'Horizontal', ver: 'Vertical',
      cSize: 'Clock Size', cColor: 'Clock Color',
      cW: 'White', cWR: 'White + Red', cPG: 'Purple + Green', cYP: 'Yellow + Purple',
      alignW: 'Horizontal Alignment', left: 'Left', center: 'Center', right: 'Right',
      fontW: 'Clock Font Weight', thin: 'Thin', bold: 'Bold',
      iconShape: 'Icon Shape', sq: 'Square', rSq: 'Squircle', rnd: 'Circle',
      animStyle: 'Animation Style', dyn: 'Dynamic', lin: 'Linear',
      enhAnim: 'Enhanced Animations', enhTex: 'Enhanced Textures',
      animSpd: 'Animation Speed', fast: 'Fast', std: 'Standard', slow: 'Slow',
      nav: 'Navigation', gest: 'Gestures', btns3: '3 Buttons',
      langTitle: 'System Language', author: 'Project Author',
      restore: 'System Reset', resetBtn: 'Reset Desktop & Settings',
      on: 'On', off: 'Off', reboot: 'Reboot', powerOff: 'Power Off', cancel: 'Cancel'
    }
  };
  const APPS = new Map([
    ['settings', { bg: 'linear-gradient(135deg,#64748b,#334155)', icon: s('<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>') }],
    ['notes', { bg: 'linear-gradient(135deg,#f59e0b,#d97706)', icon: s('<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>') }],
    ['gallery', { bg: 'linear-gradient(135deg,#38bdf8,#2563eb)', icon: s('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>') }],
    ['camera', { bg: 'linear-gradient(135deg,#334155,#0f172a)', icon: s('<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>') }],
    ['weather', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', icon: s('<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2"/>') }],
    ['files', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', icon: s('<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>') }],
    ['maps', { bg: 'linear-gradient(135deg,#14b8a6,#0f766e)', icon: s('<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>') }],
    ['store', { bg: '#ffffff', icon: s('<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>') }],
    ['games', { bg: 'linear-gradient(135deg,#7c3aed,#4c1d95)', icon: s('<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>') }],
    ['video', { bg: 'linear-gradient(135deg,#dc2626,#991b1b)', icon: s('<polygon points="5 3 19 12 5 21 5 3"/>') }],
    ['wallet', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', icon: s('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2"/>') }],
    ['compass', { bg: 'linear-gradient(135deg,#64748b,#475569)', icon: s('<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>') }],
    ['phone', { bg: 'linear-gradient(135deg,#22c55e,#15803d)', icon: s('<path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.11 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>') }],
    ['messages', { bg: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', icon: s('<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>') }],
    ['browser', { bg: '#ffffff', icon: s('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>') }],
    ['calc', { bg: 'linear-gradient(135deg,#64748b,#334155)', icon: s('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>') }],
    ['music', { bg: 'linear-gradient(135deg,#f43f5e,#dc2626)', icon: s('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>') }],
    ['clock', { bg: '#ffffff', icon: s('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>') }]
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
    pages: [
      page1,
      makePage([
        { type: 'app', key: 'games' }, { type: 'app', key: 'video' }, { type: 'app', key: 'wallet' }, { type: 'app', key: 'compass' }
      ])
    ],
    curPage: 0,
    dock: ['phone', 'messages', 'browser'],
    sizes: new Map(), speed: 1, dark: false, radius: '18%', pwr: 'on',
    lockPos: 'pos-top', lockVert: false, lockSize: 68, widgetVert: false,
    animShape: 'dynamic', lang: 'ru', wallMode: 'stripes',
    enhAnim: true, enhTex: true, fpFx: 'fx-cyber', unlockFx: 'cascade'
  };

  const t = () => LANG[st.lang] || LANG.ru;
  const appName = (k) => t().apps[k] || k;

  function renderAppIcon(el, key) {
    const a = APPS.get(key);
    el.style.background = a.bg;
    const img = mk('img', 'app-png-icon');
    const fileName = key === 'browser' ? 'broswer' : key;
    img.src = 'icons/' + fileName + '.png';
    img.onerror = () => { el.innerHTML = a.icon; };
    el.innerHTML = '';
    el.appendChild(img);
  }
  const $ = (id) => document.getElementById(id);
  const phone = $('phone'), viewport = $('desktopViewport'), track = $('desktopTrack'), dots = $('pageDots'), dock = $('dock'), wall = $('wallpaper'), winLayer = $('windowsLayer');
  const foldOv = $('folderOverlay'), foldGrid = $('folderGrid'), tileMenu = $('tileMenu'), lockScr = $('lockScreen'), aodScr = $('aodScreen'), clockBox = $('lockClockBox');
  const pwrMenu = $('powerMenu'), offScr = $('offScreen'), bootLogo = $('bootLogo'), gestZone = $('gestureZone'), gestPill = $('gesturePill'), stBar = $('statusBar');
  let activeWin = null, resizeKey = null, activeFolder = null, ptrDrag = null;

  const stripes = mk('div', 'wallpaper-stripes');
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

  let curStageCfg = null;

  function hideAllSuperWalls() {
    wall.style.backgroundImage = 'none';
    stripes.style.display = 'none';
    orbsWrap.style.display = 'none';
    auroraWrap.style.display = 'none';
    swStage.style.display = 'none';
  }

  function setSuperStripes(grad) {
    st.wallMode = 'stripes'; curStageCfg = null; hideAllSuperWalls();
    stripes.style.display = 'block';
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
    swStage.style.display = 'block';
    swStage.className = 'sw-stage ' + cfg.mode;
    swStage.style.background = cfg.bg;
    swEls.forEach((el, i) => {
      el.className = 'sw-el e' + (i + 1) + (cfg.shapes && cfg.shapes[i] ? ' ' + cfg.shapes[i] : '');
      const col = cfg.colors[i % cfg.colors.length];
      el.style.background = (i < (cfg.count || cfg.colors.length) && col) ? col : 'transparent';
      el.style.color = col || '#fff';
      el.style.display = (i < (cfg.count || cfg.colors.length) && col) ? 'block' : 'none';
    });
  }

  function applyLanguageUI() {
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
      localStorage.setItem('hyperflux_save_v10', JSON.stringify({
        pages: st.pages, dock: st.dock, sizes: Array.from(st.sizes.entries()),
        speed: st.speed, dark: st.dark, radius: st.radius,
        wallMode: st.wallMode, wallBg: stripes.style.background, wallImg: wall.style.backgroundImage,
        orbBg: orbsWrap.style.background, orb1Bg: orb1.style.background, orb2Bg: orb2.style.background,
        aurBg: auroraWrap.style.background, aur1Bg: aur1.style.background, aur2Bg: aur2.style.background,
        stageCfg: curStageCfg,
        lockH: $('lockH').style.color, lockM: $('lockM').style.color,
        lockAlign: clockBox.style.alignItems, lockWeight: $('lockTime').style.fontWeight,
        navBtns: $('navButtons').style.display === 'flex',
        lockPos: st.lockPos, lockVert: st.lockVert, lockSize: st.lockSize,
        widgetVert: st.widgetVert, animShape: st.animShape, lang: st.lang,
        enhAnim: st.enhAnim, enhTex: st.enhTex, fpFx: st.fpFx, unlockFx: st.unlockFx
      }));
    } catch (e) {}
  }

  function loadState() {
    try {
      const d = JSON.parse(localStorage.getItem('hyperflux_save_v10'));
      if (!d) return;
      if (d.pages) st.pages = d.pages;
      if (d.dock) st.dock = d.dock;
      if (d.sizes) st.sizes = new Map(d.sizes);
      if (d.speed) { st.speed = d.speed; document.documentElement.style.setProperty('--anim-speed', st.speed); }
      if (d.dark) { st.dark = true; document.body.classList.add('dark-theme'); }
      if (d.radius) { st.radius = d.radius; document.documentElement.style.setProperty('--icon-radius', st.radius); }
      if (d.wallMode === 'stage' && d.stageCfg) setSuperStage(d.stageCfg);
      else if (d.wallMode === 'eclipse') setSuperEclipse(d.orbBg, d.orb1Bg, d.orb2Bg);
      else if (d.wallMode === 'aurora') setSuperAurora(d.aurBg, d.aur1Bg, d.aur2Bg);
      else if (d.wallImg && d.wallImg !== 'none') {
        st.wallMode = 'image'; hideAllSuperWalls(); wall.style.backgroundImage = d.wallImg;
      } else if (d.wallBg) setSuperStripes(d.wallBg);
      if (d.lockH) $('lockH').style.color = d.lockH;
      if (d.lockM) $('lockM').style.color = d.lockM;
      if (d.lockAlign) { clockBox.style.alignItems = d.lockAlign; clockBox.style.textAlign = d.lockAlign === 'flex-start' ? 'left' : (d.lockAlign === 'flex-end' ? 'right' : 'center'); }
      if (d.lockWeight) $('lockTime').style.fontWeight = d.lockWeight;
      if (d.navBtns) { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; }
      if (d.lockPos) st.lockPos = d.lockPos;
      if (d.lockVert) st.lockVert = d.lockVert;
      if (d.lockSize) st.lockSize = d.lockSize;
      if (d.widgetVert) st.widgetVert = d.widgetVert;
      if (d.animShape) st.animShape = d.animShape;
      if (d.lang) st.lang = d.lang;
      if (typeof d.enhAnim === 'boolean') st.enhAnim = d.enhAnim;
      if (typeof d.enhTex === 'boolean') st.enhTex = d.enhTex;
      if (d.fpFx) st.fpFx = d.fpFx;
      if (d.unlockFx) st.unlockFx = d.unlockFx;
    } catch (e) {}
    clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot');
    clockBox.classList.add(st.lockPos);
    clockBox.classList.toggle('vertical', st.lockVert);
    $('lockTime').style.fontSize = st.lockSize + 'px';
  }

  const updTime = () => {
    const d = new Date(), h = String(d.getHours()).padStart(2, '0'), m = String(d.getMinutes()).padStart(2, '0');
    $('statusClock').textContent = h + ':' + m;
    $('lockH').textContent = h;
    $('lockM').textContent = m;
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
          if (st.widgetVert) { if (col > 2) col = 2; if (row > 4) row = 4; }
          else { col = 0; if (row > 5) row = 5; }
          const base = row * 4 + col;
          if (base !== i) { clean[base] = it; clean[i] = null; }
          getWidgetCells(base, st.widgetVert).forEach(n => {
            if (clean[n] && clean[n] !== 'BLOCKED') {
              const displaced = clean[n], free = clean.indexOf(null);
              if (free > -1) clean[free] = displaced;
            }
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
          if (clean[n] && clean[n] !== 'BLOCKED') {
            const displaced = clean[n], free = clean.indexOf(null);
            if (free > -1) clean[free] = displaced;
          }
          clean[n] = 'BLOCKED';
        });
      });
      for (let i = 0; i < 28; i++) pg[i] = clean[i];
      pg.length = 28;
    });
  }

  function render() {
    applyLanguageUI();
    sanitizePages();
    track.innerHTML = '';
    dots.innerHTML = '';

    st.pages.forEach((items, pIdx) => {
      const page = mk('div', 'desktop-page');
      items.forEach((item, idx) => {
        const slot = mk('div', 'cell-slot');
        slot.dataset.pidx = pIdx;
        slot.dataset.idx = idx;
        if (item && item !== 'BLOCKED') {
          let el;
          if (item.type === 'widget') {
            el = mk('div', 'app-tile ' + (st.widgetVert ? 'size-2x3' : 'size-4x2'));
            const box = mk('div', 'widget-clock-box');
            box.id = 'deskClockWidget';
            box.style.alignItems = 'center';
            box.style.textAlign = 'center';
            const tRow = mk('div', 'widget-clock-time');
            tRow.style.fontWeight = $('lockTime').style.fontWeight || '700';
            const wH = mk('span', 'w-hour', $('lockH').textContent);
            wH.style.color = $('lockH').style.color || '#18181b';
            const wC = mk('span', 'w-colon', ':');
            wC.style.color = $('lockH').style.color || '#18181b';
            const wM = mk('span', 'w-min', $('lockM').textContent);
            wM.style.color = $('lockM').style.color || '#ef4444';
            tRow.append(wH, wC, wM);
            const wDate = mk('div', 'widget-clock-date', t().dateStr);
            box.append(tRow, wDate);
            el.appendChild(box);
            setupTileInteraction(el, { type: 'widget', key: 'clock_w', pIdx, idx, isDesk: true });
          } else if (item.type === 'app') {
            const sz = st.sizes.get(item.key) || '1x1';
            el = mk('div', 'app-tile size-' + sz);
            const box = mk('div', 'tile-box');
            renderAppIcon(box, item.key);
            el.append(box, mk('span', 'tile-label', appName(item.key)));
            setupTileInteraction(el, { type: 'app', key: item.key, pIdx, idx, isDesk: true });
          } else {
            el = mk('div', 'app-tile');
            const fBox = mk('div', 'folder-box');
            item.apps.slice(0, 4).forEach(k => {
              const m = mk('div', 'mini-app');
              renderAppIcon(m, k);
              fBox.appendChild(m);
            });
            const fTitle = item.nameKey ? t()[item.nameKey] : (item.name || t().folderNew);
            el.append(fBox, mk('span', 'tile-label', fTitle));
            setupTileInteraction(el, { type: 'folder', folder: item, pIdx, idx, isDesk: true });
          }
          el.style.setProperty('--row-idx', Math.floor(idx / 4));
          slot.appendChild(el);
        }
        page.appendChild(slot);
      });
      track.appendChild(page);
      const dot = mk('div', 'page-dot' + (pIdx === st.curPage ? ' active' : ''));
      dot.onclick = () => goPage(pIdx);
      dots.appendChild(dot);
    });

    track.style.transform = 'translateX(-' + (st.curPage * 50) + '%)';
    dock.innerHTML = '';
    st.dock.forEach((k, idx) => {
      const el = mk('div', 'app-tile');
      el.dataset.dockidx = idx;
      const box = mk('div', 'tile-box');
      renderAppIcon(box, k);
      el.appendChild(box);
      setupTileInteraction(el, { type: 'app', key: k, idx, isDock: true });
      dock.appendChild(el);
    });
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
        ghost = el.cloneNode(true);
        ghost.classList.remove('drag-source'); ghost.classList.add('drag-ghost');
        ghost.style.width = rect.width + 'px'; ghost.style.height = rect.height + 'px';
        phone.appendChild(ghost);
      }
      if (isDragging && ghost) {
        const pr = phone.getBoundingClientRect(), relX = e.clientX - pr.left;
        ghost.style.left = relX + 'px'; ghost.style.top = (e.clientY - pr.top) + 'px';
        if (!info.inFolder) {
          if (relX > pr.width - 34 && st.curPage < st.pages.length - 1) {
            if (!edgeTimer) edgeTimer = setTimeout(() => { goPage(st.curPage + 1); edgeTimer = null; }, 450);
          } else if (relX < 34 && st.curPage > 0) {
            if (!edgeTimer) edgeTimer = setTimeout(() => { goPage(st.curPage - 1); edgeTimer = null; }, 450);
          } else { clearTimeout(edgeTimer); edgeTimer = null; }
        }
        ghost.style.display = 'none';
        const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-idx], #dock');
        ghost.style.display = '';
        const isSameSlot = under && under.dataset.idx !== undefined && Number(under.dataset.pidx) === info.pIdx && Number(under.dataset.idx) === info.idx;
        if (hoverTarget && hoverTarget !== under) hoverTarget.classList.remove('drop-hover');
        hoverTarget = (under && !isSameSlot) ? under : null;
        if (hoverTarget) hoverTarget.classList.add('drop-hover');
      }
    });

    const endDrag = (e) => {
      if (!isPressed) return;
      isPressed = false; el.style.transform = ''; clearTimeout(lpTimer); clearTimeout(edgeTimer); edgeTimer = null;
      if (isDragging) {
        el.classList.remove('drag-source');
        if (ghost) ghost.remove();
        if (hoverTarget) hoverTarget.classList.remove('drop-hover');
        const modalRect = $('folderModal').getBoundingClientRect();
        if (info.inFolder && (e.clientX < modalRect.left || e.clientX > modalRect.right || e.clientY < modalRect.top || e.clientY > modalRect.bottom)) {
          info.folder.apps.splice(info.idx, 1);
          const freeSlot = st.pages[st.curPage].indexOf(null);
          if (freeSlot > -1) st.pages[st.curPage][freeSlot] = { type: 'app', key: info.key };
          else st.pages[st.curPage].push({ type: 'app', key: info.key });
          if (info.folder.apps.length <= 1) {
            st.pages.forEach(pg => {
              const fi = pg.indexOf(info.folder);
              if (fi > -1) pg[fi] = info.folder.apps.length === 1 ? { type: 'app', key: info.folder.apps } : null;
            });
          }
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
          const tP = Number(hoverTarget.dataset.pidx);
          let tI = Number(hoverTarget.dataset.idx);
          const srcList = st.pages[info.pIdx], dstList = st.pages[tP], moving = srcList[info.idx];
          if (moving.type === 'widget') {
            let col = tI % 4, row = Math.floor(tI / 4);
            if (st.widgetVert) { if (col > 2) col = 2; if (row > 4) row = 4; } else { col = 0; if (row > 5) row = 5; }
            srcList[info.idx] = null; dstList[row * 4 + col] = moving; render();
          } else {
            const sz = (moving && moving.type === 'app') ? (st.sizes.get(moving.key) || '1x1') : '1x1';
            if (sz !== '1x1') {
              if ((sz === '2x1' || sz === '2x2') && (tI % 4 === 3)) tI -= 1;
              if ((sz === '1x2' || sz === '2x2') && Math.floor(tI / 4) === 6) tI -= 4;
              srcList[info.idx] = null;
              if (dstList[tI] && dstList[tI] !== 'BLOCKED') {
                const displaced = dstList[tI], free = dstList.indexOf(null);
                if (free > -1) dstList[free] = displaced;
              }
              dstList[tI] = moving; render();
            } else {
              const target = dstList[tI];
              if (target !== 'BLOCKED' && (!target || target.type !== 'widget')) {
                if (!target) { dstList[tI] = moving; srcList[info.idx] = null; }
                else if (moving.type === 'app' && target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
                  dstList[tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, moving.key] };
                  srcList[info.idx] = null;
                } else if (moving.type === 'app' && target.type === 'folder') {
                  target.apps.push(moving.key); srcList[info.idx] = null;
                } else if ((st.sizes.get(target.key) || '1x1') === '1x1') {
                  [srcList[info.idx], dstList[tI]] = [target, moving];
                }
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
    const fTitle = folder.nameKey ? t()[folder.nameKey] : (folder.name || t().folderNew);
    $('folderModal').querySelector('.folder-title').textContent = fTitle;
    foldGrid.innerHTML = '';
    folder.apps.forEach((k, idx) => {
      const el = mk('div', 'app-tile'), box = mk('div', 'tile-box');
      renderAppIcon(box, k);
      el.append(box, mk('span', 'tile-label', appName(k)));
      setupTileInteraction(el, { type: 'folderApp', key: k, folder, idx, inFolder: true });
      foldGrid.appendChild(el);
    });
    foldOv.classList.add('active');
  }

  tileMenu.querySelectorAll('button').forEach(b => b.onclick = (e) => {
    e.stopPropagation();
    const newSize = b.dataset.size;
    tileMenu.classList.remove('show');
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
    if (dx < -45) goPage(st.curPage + 1);
    else if (dx > 45) goPage(st.curPage - 1);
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
  if (phone.classList.contains('is-locked') || viewport.classList.contains('scaled-back')) return;
    const pr = phone.getBoundingClientRect();
    phone.querySelectorAll('.app-tile').forEach(tile => {
      const box = tile.querySelector('.tile-box, .folder-box');
      if (!box) return;
      const br = box.getBoundingClientRect();
      tile._homeRect = {
        top: (br.top - pr.top - phone.clientTop) + 'px',
        left: (br.left - pr.left - phone.clientLeft) + 'px',
        width: br.width + 'px',
        height: br.height + 'px'
      };
    });
  }

    function getExactRect(tile) {
    const box = tile.querySelector('.tile-box, .folder-box');
    const rad = st.animShape === 'linear' ? '18px' : getComputedStyle(box).borderRadius;
    if (tile._homeRect && !tile.closest('.folder-grid')) {
      return { ...tile._homeRect, borderRadius: rad };
    }
    const pr = phone.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const parent = tile.closest('.desktop-viewport, .dock');
    let cx = (br.left - pr.left - phone.clientLeft) + br.width / 2;
    let cy = (br.top - pr.top - phone.clientTop) + br.height / 2;
    let w = br.width, h = br.height;

    if (parent) {
      const s = new DOMMatrix(getComputedStyle(parent).transform).a || 1;
      if (Math.abs(s - 1) > 0.001) {
        const sr = parent.getBoundingClientRect();
        const px = (sr.left - pr.left - phone.clientLeft) + sr.width / 2;
        const py = (sr.top - pr.top - phone.clientTop) + sr.height / 2;
        w /= s; h /= s;
        cx = px + (cx - px) / s;
        cy = py + (cy - py) / s;
      }
    }
    const fresh = {
      top: (cy - h / 2) + 'px',
      left: (cx - w / 2) + 'px',
      width: w + 'px',
      height: h + 'px'
    };
    if (!tile.closest('.folder-grid') && !phone.classList.contains('is-locked') && !viewport.classList.contains('scaled-back')) {
      tile._homeRect = fresh;
    }
    return { ...fresh, borderRadius: rad };
  }


  function freezeCurrentFrame(el) {
    const br = el.getBoundingClientRect();
    const pr = phone.getBoundingClientRect();
    const cs = getComputedStyle(el);
    el.style.transition = 'none';
    el.style.top = (br.top - pr.top - phone.clientTop) + 'px';
    el.style.left = (br.left - pr.left - phone.clientLeft) + 'px';
    el.style.width = br.width + 'px';
    el.style.height = br.height + 'px';
    el.style.borderRadius = st.animShape === 'linear' ? '20px' : cs.borderRadius;
    el.style.transform = 'none';
    void el.offsetWidth;
  }

    function openApp(k, tile, inFolder) {
    if (!st.enhAnim) {
      winLayer.querySelectorAll('.win-instance').forEach(w => {
        if (w !== tile._winEl) w.remove();
      });
      document.querySelectorAll('.app-tile.hidden-tile').forEach(tEl => {
        if (tEl !== tile) {
          clearTimeout(tEl._closeTimer);
          tEl.classList.remove('hidden-tile');
          tEl._winEl = null;
        }
      });
      if (activeWin && activeWin.tile !== tile) activeWin = null;
    } else if (activeWin && activeWin.tile !== tile) {
      closeWin();
    }
    const rect = getExactRect(tile);
    tile.classList.add('hidden-tile');
    let win = tile._winEl;
    if (win) {
      clearTimeout(tile._closeTimer);
      const br = win.getBoundingClientRect();
      const pr = phone.getBoundingClientRect();
      const cs = getComputedStyle(win);
      win.style.transition = 'none';
      win.style.top = (br.top - pr.top - phone.clientTop) + 'px';
      win.style.left = (br.left - pr.left - phone.clientLeft) + 'px';
      win.style.width = br.width + 'px';
      win.style.height = br.height + 'px';
      win.style.borderRadius = st.animShape === 'linear' ? '20px' : cs.borderRadius;
      win.style.transform = 'none';
      win.style.zIndex = '32';
      win.style.opacity = '1';
      void win.offsetWidth;
    } else {
      win = mk('div', 'win-instance');
      Object.assign(win.style, { transition: 'none', top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: rect.borderRadius, zIndex: '32' });
      const cover = mk('div', 'win-morph-cover');
      renderAppIcon(cover, k);
      const hdr = mk('div', 'win-header'); hdr.appendChild(mk('span', '', appName(k)));
      const body = mk('div', 'win-body'); fillBody(k, body);
      win.append(cover, hdr, body);
      winLayer.appendChild(win);
      tile._winEl = win;
      void win.offsetWidth;
      if (k === 'settings') initSettings(win);
    }
    win.classList.remove('closing');
    Object.assign(win.style, { transition: '', top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: '20px', transform: 'none', opacity: '1' });
    win.querySelector('.win-morph-cover').style.opacity = '0';
    blurLayer.style.opacity = '';
    if (st.enhTex) blurLayer.classList.add('active');
    else blurLayer.classList.remove('active');
    if (!inFolder) { viewport.classList.add('scaled-back'); dock.classList.add('scaled-back'); wall.classList.add('scaled'); }
    setContrast(true);
    activeWin = { el: win, tile, rect, inFolder };
  }
  function closeWin() {
    if (!activeWin) return;
    const { el, tile, inFolder } = activeWin;
    activeWin = null;
    el.classList.add('closing');
    freezeCurrentFrame(el);
    blurLayer.style.opacity = '';
    blurLayer.classList.remove('active');
    if (!inFolder) { viewport.classList.remove('scaled-back'); dock.classList.remove('scaled-back'); wall.classList.remove('scaled'); }
    setContrast(false);
    const rect = getExactRect(tile);
    Object.assign(el.style, {
      zIndex: '28', transition: '', top: rect.top, left: rect.left, width: rect.width, height: rect.height,
      borderRadius: st.animShape === 'linear' ? '18px' : rect.borderRadius, transform: 'none'
    });
    el.querySelector('.win-morph-cover').style.opacity = '1';
    tile._closeTimer = setTimeout(() => {
      tile.classList.remove('hidden-tile');
      el.remove();
      if (tile._winEl === el) tile._winEl = null;
    }, 530 * st.speed);
  }

  const previewOv = mk('div', 'wall-preview-overlay');
  phone.appendChild(previewOv);

  function openWallpaperPreview(title, applyFn) {
    const tr = t();
    const prevMode = st.wallMode, prevStripesBg = stripes.style.background, prevOrbBg = orbsWrap.style.background;
    const prevOrb1 = orb1.style.background, prevOrb2 = orb2.style.background, prevAurBg = auroraWrap.style.background;
    const prevAur1 = aur1.style.background, prevAur2 = aur2.style.background, prevWallImg = wall.style.backgroundImage;
    const prevStage = curStageCfg;

    applyFn();
    winLayer.style.opacity = '0'; winLayer.style.pointerEvents = 'none';
    blurLayer.style.opacity = '0'; viewport.style.opacity = '0'; dock.style.opacity = '0';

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
    mGrid.style.display = 'none';
    mock.append(mClock, mGrid);

    const controls = mk('div', 'wp-controls');
    const modeRow = mk('div', 'chip-row');
    const setPreviewState = (stateCls) => {
      phone.classList.remove('state-aod', 'state-lock', 'state-home');
      phone.classList.add(stateCls);
      mClock.style.display = stateCls === 'state-home' ? 'none' : 'block';
      mGrid.style.display = stateCls === 'state-home' ? 'grid' : 'none';
    };
    const mkModeBtn = (label, stateCls, active) => {
      const b = mk('button', 'chip' + (active ? ' active' : ''), label);
      b.onclick = () => { modeRow.querySelectorAll('.chip').forEach(x => x.classList.remove('active')); b.classList.add('active'); setPreviewState(stateCls); };
      return b;
    };
    modeRow.append(mkModeBtn(tr.pvAod, 'state-aod', false), mkModeBtn(tr.pvLock, 'state-lock', true), mkModeBtn(tr.pvHome, 'state-home', false));

    const applyBtn = mk('button', 'chip active', tr.pvApply);
    Object.assign(applyBtn.style, { width: '100%', padding: '10px', fontSize: '13px' });

    const restoreState = () => {
      phone.classList.remove('state-aod', 'state-lock', 'state-home');
      phone.classList.add('state-home');
      previewOv.classList.remove('active');
      winLayer.style.opacity = ''; winLayer.style.pointerEvents = ''; blurLayer.style.opacity = ''; viewport.style.opacity = ''; dock.style.opacity = '';
    };

    closeBtn.onclick = () => {
      if (prevMode === 'stage' && prevStage) setSuperStage(prevStage);
      else if (prevMode === 'eclipse') setSuperEclipse(prevOrbBg, prevOrb1, prevOrb2);
      else if (prevMode === 'aurora') setSuperAurora(prevAurBg, prevAur1, prevAur2);
      else if (prevMode === 'image') { st.wallMode = 'image'; hideAllSuperWalls(); wall.style.backgroundImage = prevWallImg; }
      else setSuperStripes(prevStripesBg);
      restoreState();
    };
    applyBtn.onclick = () => { saveState(); restoreState(); };
    previewOv.onclick = (e) => {
      if (e.target !== previewOv) return;
      const btns = modeRow.querySelectorAll('.chip'), curIdx = Array.from(btns).findIndex(b => b.classList.contains('active'));
      btns[(curIdx + 1) % 3].click();
    };
    controls.append(modeRow, applyBtn);
    previewOv.append(topBar, mock, controls);
    setPreviewState('state-lock');
    previewOv.classList.add('active');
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
        { s: 'disp', bg: '#f59e0b', ic: 'gallery', t: tr.sDisp },
        { s: 'wall', bg: '#f43f5e', ic: 'gallery', t: tr.sWall },
        { s: 'style', bg: '#ec4899', ic: 'notes', t: tr.sStyle },
        { s: 'anim', bg: '#3b82f6', ic: 'clock', t: tr.sAnim },
        { s: 'lang', bg: '#8b5cf6', ic: 'browser', t: tr.sLang },
        { s: 'about', bg: '#10b981', ic: 'phone', t: tr.sAbout }
      ].forEach(x => {
        const it = mk('div', 'set-item'); it.dataset.s = x.s;
        const left = mk('div', 'set-item-left'), ic = mk('div', 'set-icon');
        ic.style.background = x.bg; ic.innerHTML = APPS.get(x.ic).icon;
        left.append(ic, mk('span', '', x.t));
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
    const p = mk('p', '', appName(k) + ' — ' + tr.appWorks);
    p.style.opacity = '0.65'; body.appendChild(p);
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
      hdr.append(back, mk('span', '', it.innerText.replace('›', '')));

      if (sec === 'disp') {
        addCard(sub, tr.theme, [
          { text: tr.light, act: !st.dark, fn: () => { st.dark = false; document.body.classList.remove('dark-theme'); setContrast(true); saveState(); } },
          { text: tr.dark, act: st.dark, fn: () => { st.dark = true; document.body.classList.add('dark-theme'); setContrast(true); saveState(); } }
        ]);
        const bCard = mk('div', 'set-card'); bCard.appendChild(mk('span', 'set-label', tr.bright));
        const rng = mk('input'); rng.type = 'range'; rng.min = 0; rng.max = 75; rng.value = 0;
        rng.oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
        bCard.appendChild(rng); sub.appendChild(bCard);
      } else if (sec === 'wall') {
        const swBox = mk('div');
        addCard(sub, tr.sWall, [{ text: tr.tabFiles, fn: () => $('wallpaperInput').click() }, { text: tr.tabSuper, act: true, fn: () => { swBox.style.display = 'block'; } }]);

        const addHr = () => { const h = mk('hr'); Object.assign(h.style, { border: 'none', borderTop: '1px solid rgba(128,128,128,0.28)', margin: '14px 4px' }); swBox.appendChild(h); };
        const geoBg = 'linear-gradient(160deg,#f8fafc 0%,#e0f2fe 55%,#bae6fd 100%)';
        const geoShapes = ['geo-cube', 'geo-pyr', 'geo-sph', 'geo-pri', 'geo-tor', 'geo-oct', 'geo-cyl', 'geo-cone'];

        // 1. Геометрия 3D (6 цветов на бело-голубом фоне)
        const secGeo = mk('div', 'set-card'); secGeo.appendChild(mk('span', 'set-label', tr.catGeo));
        const gridG = mk('div', 'wall-grid');
        [
          { text: tr.g1, c: ['linear-gradient(135deg,#f43f5e,#fb7185)', 'linear-gradient(135deg,#0ea5e9,#38bdf8)', 'linear-gradient(135deg,#10b981,#34d399)', 'linear-gradient(135deg,#f59e0b,#fbbf24)'] },
          { text: tr.g2, c: ['linear-gradient(135deg,#dc2626,#ef4444)', 'linear-gradient(135deg,#e11d48,#f43f5e)', 'linear-gradient(135deg,#991b1b,#dc2626)', 'linear-gradient(135deg,#fb7185,#fda4af)'] },
          { text: tr.g3, c: ['linear-gradient(135deg,#059669,#10b981)', 'linear-gradient(135deg,#16a34a,#22c55e)', 'linear-gradient(135deg,#0d9488,#14b8a6)', 'linear-gradient(135deg,#34d399,#6ee7b7)'] },
          { text: tr.g4, c: ['linear-gradient(135deg,#0284c7,#0ea5e9)', 'linear-gradient(135deg,#2563eb,#3b82f6)', 'linear-gradient(135deg,#0891b2,#06b6d4)', 'linear-gradient(135deg,#38bdf8,#7dd3fc)'] },
          { text: tr.g5, c: ['linear-gradient(135deg,#db2777,#ec4899)', 'linear-gradient(135deg,#e11d48,#f43f5e)', 'linear-gradient(135deg,#c026d3,#d946ef)', 'linear-gradient(135deg,#f472b6,#f9a8d4)'] },
          { text: tr.g6, c: ['linear-gradient(135deg,#d97706,#f59e0b)', 'linear-gradient(135deg,#eab308,#facc15)', 'linear-gradient(135deg,#ea580c,#f97316)', 'linear-gradient(135deg,#fde047,#fef08a)'] }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = geoBg;
          const m1 = mk('div', 'mini-geo'); m1.style.background = p.c; m1.style.borderRadius = '6px'; m1.style.top = '18%'; m1.style.left = '16%';
          const m2 = mk('div', 'mini-geo'); m2.style.background = p.c; m2.style.borderRadius = '50%'; m2.style.bottom = '18%'; m2.style.right = '16%';
          thumb.append(m1, m2); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperStage({ mode: 'mode-geo', bg: geoBg, shapes: geoShapes, colors: p.c, count: 8 }));
          gridG.appendChild(card);
        });
        secGeo.appendChild(gridG); swBox.appendChild(secGeo); addHr();

        // 2. Жидкое стекло (6 чётких вариантов: 3 тёмных + 3 светлых)
        const secPrism = mk('div', 'set-card'); secPrism.appendChild(mk('span', 'set-label', tr.catPrism));
        const gridP = mk('div', 'wall-grid');
        [
          { text: tr.p1, bg: '#09090b', c: ['linear-gradient(135deg,rgba(56,189,248,0.45),rgba(168,85,247,0.2))', 'linear-gradient(135deg,rgba(236,72,153,0.4),rgba(59,130,246,0.15))'] },
          { text: tr.p2, bg: '#0c192c', c: ['linear-gradient(135deg,rgba(14,165,233,0.55),rgba(37,99,235,0.2))', 'linear-gradient(135deg,rgba(99,102,241,0.45),rgba(56,189,248,0.15))'] },
          { text: tr.p3, bg: '#1c0a10', c: ['linear-gradient(135deg,rgba(244,63,94,0.55),rgba(225,29,72,0.2))', 'linear-gradient(135deg,rgba(251,146,60,0.4),rgba(244,63,94,0.15))'] },
          { text: tr.p4, bg: '#f1f5f9', c: ['linear-gradient(135deg,rgba(148,163,184,0.4),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(56,189,248,0.28),rgba(255,255,255,0.7))'] },
          { text: tr.p5, bg: '#ecfdf5', c: ['linear-gradient(135deg,rgba(16,185,129,0.35),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(255,255,255,0.7))'] },
          { text: tr.p6, bg: '#fff1f2', c: ['linear-gradient(135deg,rgba(244,63,94,0.32),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(192,132,252,0.28),rgba(255,255,255,0.7))'] }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          const m1 = mk('div', 'mini-geo'); m1.style.background = p.c; m1.style.width = '44px'; m1.style.height = '44px'; m1.style.borderRadius = '10px'; m1.style.transform = 'rotate(25deg)'; m1.style.top = '18%'; m1.style.left = '14%'; m1.style.border = '1px solid rgba(255,255,255,0.5)';
          thumb.appendChild(m1); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperStage({ mode: 'mode-prism', bg: p.bg, colors: p.c }));
          gridP.appendChild(card);
        });
        secPrism.appendChild(gridP); swBox.appendChild(secPrism); addHr();
        // 3. Глубокая туманность (6 тёмных чётких)
        const secNeb = mk('div', 'set-card'); secNeb.appendChild(mk('span', 'set-label', tr.catNebula));
        const gridN = mk('div', 'wall-grid');
        [
          { text: tr.n1, bg: '#050816', c: ['#3b82f6', '#93c5fd', '#6366f1'] },
          { text: tr.n2, bg: '#120804', c: ['#f97316', '#fde047', '#ef4444'] },
          { text: tr.n3, bg: '#04120e', c: ['#10b981', '#6ee7b7', '#06b6d4'] },
          { text: tr.n4, bg: '#140512', c: ['#ec4899', '#f9a8d4', '#a855f7'] },
          { text: tr.n5, bg: '#0b0518', c: ['#8b5cf6', '#c4b5fd', '#ec4899'] },
          { text: tr.n6, bg: '#09090b', c: ['#a1a1aa', '#ffffff', '#52525b'] }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          const m1 = mk('div', 'mini-geo'); m1.style.borderRadius = '50%'; m1.style.width = '36px'; m1.style.height = '36px'; m1.style.top = '28%'; m1.style.left = '24%'; m1.style.border = '2px solid ' + p.c; m1.style.boxShadow = '0 0 10px ' + p.c;
          thumb.appendChild(m1); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperStage({ mode: 'mode-nebula', bg: p.bg, colors: p.c }));
          gridN.appendChild(card);
        });
        secNeb.appendChild(gridN); swBox.appendChild(secNeb); addHr();

        // 4. Хроматические волны и 5. Квантовые кольца
        const secWav = mk('div', 'set-card'); secWav.appendChild(mk('span', 'set-label', tr.catWaves));
        const gridW = mk('div', 'wall-grid');
        [
          { text: tr.wv1, bg: '#0f172a', c: ['linear-gradient(135deg,#3b82f6,#1d4ed8)', 'linear-gradient(135deg,#6366f1,#4338ca)'] },
          { text: tr.wv2, bg: '#180909', c: ['linear-gradient(135deg,#ef4444,#b91c1c)', 'linear-gradient(135deg,#f97316,#c2410c)'] },
          { text: tr.wv3, bg: '#041418', c: ['linear-gradient(135deg,#06b6d4,#0e7490)', 'linear-gradient(135deg,#10b981,#047857)'] },
          { text: tr.wv4, bg: '#fefce8', c: ['linear-gradient(135deg,#fde047,#facc15)', 'linear-gradient(135deg,#fdba74,#fb923c)'] },
          { text: tr.wv5, bg: '#f5f3ff', c: ['linear-gradient(135deg,#c4b5fd,#a78bfa)', 'linear-gradient(135deg,#f0abfc,#e879f9)'] },
          { text: tr.wv6, bg: '#ecfdf5', c: ['linear-gradient(135deg,#6ee7b7,#34d399)', 'linear-gradient(135deg,#7dd3fc,#38bdf8)'] }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          const m1 = mk('div', 'mini-geo'); m1.style.background = p.c; m1.style.width = '140%'; m1.style.height = '45px'; m1.style.borderRadius = '40%'; m1.style.bottom = '15%'; m1.style.left = '-20%';
          thumb.appendChild(m1); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperStage({ mode: 'mode-waves', bg: p.bg, colors: p.c }));
          gridW.appendChild(card);
        });
        secWav.appendChild(gridW); swBox.appendChild(secWav); addHr();

        const secRng = mk('div', 'set-card'); secRng.appendChild(mk('span', 'set-label', tr.catRings));
        const gridR = mk('div', 'wall-grid');
        [
          { text: tr.rg1, bg: '#09090b', c: ['#22d3ee', '#06b6d4', '#0284c7'] },
          { text: tr.rg2, bg: '#141008', c: ['#facc15', '#f59e0b', '#d97706'] },
          { text: tr.rg3, bg: '#06140e', c: ['#34d399', '#10b981', '#059669'] },
          { text: tr.rg4, bg: '#fffbeb', c: ['#f59e0b', '#fb923c', '#facc15'] },
          { text: tr.rg5, bg: '#f0f9ff', c: ['#0284c7', '#38bdf8', '#6366f1'] },
          { text: tr.rg6, bg: '#fff1f2', c: ['#f43f5e', '#fb7185', '#fb923c'] }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          const m1 = mk('div', 'mini-geo'); m1.style.borderRadius = '50%'; m1.style.width = '38px'; m1.style.height = '38px'; m1.style.top = '28%'; m1.style.left = '22%'; m1.style.border = '2px solid ' + p.c;
          thumb.appendChild(m1); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperStage({ mode: 'mode-rings', bg: p.bg, colors: p.c }));
          gridR.appendChild(card);
        });
        secRng.appendChild(gridR); swBox.appendChild(secRng); addHr();
        // 6. Цвет, 7. Солнечное затмение, 8. Полярное сияние
        const secColor = mk('div', 'set-card'); secColor.appendChild(mk('span', 'set-label', tr.catColor));
        const gridC = mk('div', 'wall-grid');
        [
          { text: tr.w1, bg: 'linear-gradient(142deg,#f8fafc 44%,#ef4444 45%,#ef4444 50%,#f8fafc 51%,#f8fafc 54%,#dc2626 55%,#dc2626 58%,#e2e8f0 59%)', full: 'linear-gradient(180deg,#f8fafc 46%,#ef4444 46.2%,#ef4444 50%,#f8fafc 50.2%,#f8fafc 53%,#dc2626 53.2%,#dc2626 55.5%,#e2e8f0 55.7%)' },
          { text: tr.w1Inv, bg: 'linear-gradient(142deg,#dc2626 44%,#fff 45%,#fff 50%,#dc2626 51%,#dc2626 54%,#f8fafc 55%,#f8fafc 58%,#b91c1c 59%)', full: 'linear-gradient(180deg,#dc2626 46%,#fff 46.2%,#fff 50%,#dc2626 50.2%,#dc2626 53%,#f8fafc 53.2%,#f8fafc 55.5%,#b91c1c 55.7%)' },
          { text: tr.w2, bg: 'linear-gradient(142deg,#3b0764 44%,#22c55e 45%,#22c55e 50%,#3b0764 51%,#3b0764 54%,#16a34a 55%,#16a34a 58%,#2e1065 59%)', full: 'linear-gradient(180deg,#3b0764 46%,#22c55e 46.2%,#22c55e 50%,#3b0764 50.2%,#3b0764 53%,#16a34a 53.2%,#16a34a 55.5%,#2e1065 55.7%)' },
          { text: tr.w2Inv, bg: 'linear-gradient(142deg,#16a34a 44%,#a855f7 45%,#a855f7 50%,#16a34a 51%,#16a34a 54%,#9333ea 55%,#9333ea 58%,#15803d 59%)', full: 'linear-gradient(180deg,#16a34a 46%,#a855f7 46.2%,#a855f7 50%,#16a34a 50.2%,#16a34a 53%,#9333ea 53.2%,#9333ea 55.5%,#15803d 55.7%)' },
          { text: tr.w3, bg: 'linear-gradient(142deg,#facc15 44%,#7e22ce 45%,#7e22ce 50%,#facc15 51%,#facc15 54%,#6b21a8 55%,#6b21a8 58%,#eab308 59%)', full: 'linear-gradient(180deg,#facc15 46%,#7e22ce 46.2%,#7e22ce 50%,#facc15 50.2%,#facc15 53%,#6b21a8 53.2%,#6b21a8 55.5%,#eab308 55.7%)' },
          { text: tr.w3Inv, bg: 'linear-gradient(142deg,#6b21a8 44%,#facc15 45%,#facc15 50%,#6b21a8 51%,#6b21a8 54%,#fde047 55%,#fde047 58%,#581c87 59%)', full: 'linear-gradient(180deg,#6b21a8 46%,#facc15 46.2%,#facc15 50%,#6b21a8 50.2%,#6b21a8 53%,#fde047 53.2%,#fde047 55.5%,#581c87 55.7%)' }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperStripes(p.full));
          gridC.appendChild(card);
        });
        secColor.appendChild(gridC); swBox.appendChild(secColor); addHr();

        const secEclipse = mk('div', 'set-card'); secEclipse.appendChild(mk('span', 'set-label', tr.catEclipse));
        const gridE = mk('div', 'wall-grid');
        [
          { text: tr.e1, bg: 'radial-gradient(circle,#1c1917,#09090b)', c1: 'radial-gradient(circle,#f97316,#dc2626 85%)', c2: 'radial-gradient(circle,#fbbf24,#ea580c 85%)' },
          { text: tr.e2, bg: 'radial-gradient(circle,#1e1b4b,#09090b)', c1: 'radial-gradient(circle,#06b6d4,#3b82f6 85%)', c2: 'radial-gradient(circle,#a855f7,#6366f1 85%)' },
          { text: tr.e3, bg: 'radial-gradient(circle,#18181b,#000)', c1: 'radial-gradient(circle,#e2e8f0,#64748b 85%)', c2: 'radial-gradient(circle,#38bdf8,#0284c7 85%)' },
          { text: tr.e4, bg: 'linear-gradient(160deg,#fffbeb,#fef3c7)', c1: 'radial-gradient(circle,#fb923c,#f97316 85%)', c2: 'radial-gradient(circle,#fde047,#f59e0b 85%)' },
          { text: tr.e5, bg: 'linear-gradient(160deg,#fff1f2,#ffe4e6)', c1: 'radial-gradient(circle,#fb7185,#f43f5e 85%)', c2: 'radial-gradient(circle,#fdba74,#fb923c 85%)' },
          { text: tr.e6, bg: 'linear-gradient(160deg,#f0f9ff,#e0f2fe)', c1: 'radial-gradient(circle,#38bdf8,#0284c7 85%)', c2: 'radial-gradient(circle,#818cf8,#6366f1 85%)' }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          const o1 = mk('div', 'mini-geo'); o1.style.borderRadius = '50%'; o1.style.background = p.c1; o1.style.top = '15%'; o1.style.left = '12%';
          const o2 = mk('div', 'mini-geo'); o2.style.borderRadius = '50%'; o2.style.background = p.c2; o2.style.bottom = '15%'; o2.style.right = '12%';
          thumb.append(o1, o2); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperEclipse(p.bg, p.c1, p.c2));
          gridE.appendChild(card);
        });
        secEclipse.appendChild(gridE); swBox.appendChild(secEclipse); addHr();

        const secAurora = mk('div', 'set-card'); secAurora.appendChild(mk('span', 'set-label', tr.catAurora));
        const gridA = mk('div', 'wall-grid');
        [
          { text: tr.a1, bg: 'linear-gradient(180deg,#020617,#0f172a)', w1: 'linear-gradient(90deg,transparent,#10b981,#06b6d4,transparent)', w2: 'linear-gradient(90deg,transparent,#34d399,#3b82f6,transparent)' },
          { text: tr.a2, bg: 'linear-gradient(180deg,#1e1b4b,#09090b)', w1: 'linear-gradient(90deg,transparent,#a855f7,#ec4899,transparent)', w2: 'linear-gradient(90deg,transparent,#6366f1,#f43f5e,transparent)' },
          { text: tr.a3, bg: 'linear-gradient(180deg,#e0f2fe,#f8fafc)', w1: 'linear-gradient(90deg,transparent,#38bdf8,#818cf8,transparent)', w2: 'linear-gradient(90deg,transparent,#2dd4bf,#60a5fa,transparent)' }
        ].forEach(p => {
          const card = mk('div', 'wall-card'), thumb = mk('div', 'wall-thumb'); thumb.style.background = p.bg;
          const wv = mk('div', 'mini-geo'); wv.style.background = p.w1; wv.style.width = '140%'; wv.style.left = '-20%'; wv.style.top = '40%';
          thumb.appendChild(wv); card.append(thumb, mk('span', 'wall-card-name', p.text));
          card.onclick = () => openWallpaperPreview(p.text, () => setSuperAurora(p.bg, p.w1, p.w2));
          gridA.appendChild(card);
        });
        secAurora.appendChild(gridA); swBox.appendChild(secAurora);
        sub.appendChild(swBox);
      } else if (sec === 'style') {
        addCard(sub, tr.fpAnim, [
          { text: tr.fpClean, act: st.fpFx === 'fx-clean', fn: () => { st.fpFx = 'fx-clean'; saveState(); it.click(); } },
          { text: tr.fpCyber, act: st.fpFx === 'fx-cyber', fn: () => { st.fpFx = 'fx-cyber'; saveState(); it.click(); } },
          { text: tr.fpSolar, act: st.fpFx === 'fx-solar', fn: () => { st.fpFx = 'fx-solar'; saveState(); it.click(); } },
          { text: tr.fpQuant, act: st.fpFx === 'fx-quantum', fn: () => { st.fpFx = 'fx-quantum'; saveState(); it.click(); } }
        ]);
        addCard(sub, tr.wClock, [
          { text: tr.add, fn: () => { if (!st.pages.some(pg => pg.some(x => x && x.type === 'widget'))) { st.pages[0][0] = { type: 'widget', key: 'clock_w' }; render(); } } },
          { text: tr.del, fn: () => { st.pages.forEach(pg => pg.forEach((x, idx) => { if (x && x.type === 'widget') pg[idx] = null; })); render(); } },
          { text: st.widgetVert ? tr.toHor : tr.toVer, fn: () => { st.widgetVert = !st.widgetVert; render(); it.click(); } }
        ]);
        addCard(sub, tr.lPos, [
          { text: tr.top, fn: () => { st.lockPos = 'pos-top'; clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); clockBox.classList.add('pos-top'); saveState(); } },
          { text: tr.mid, fn: () => { st.lockPos = 'pos-mid'; clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); clockBox.classList.add('pos-mid'); saveState(); } },
          { text: tr.bot, fn: () => { st.lockPos = 'pos-bot'; clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); clockBox.classList.add('pos-bot'); saveState(); } }
        ]);
        addCard(sub, tr.lView, [
          { text: tr.hor, fn: () => { st.lockVert = false; clockBox.classList.remove('vertical'); saveState(); } },
          { text: tr.ver, fn: () => { st.lockVert = true; clockBox.classList.add('vertical'); saveState(); } }
        ]);
        const szCard = mk('div', 'set-card'); szCard.appendChild(mk('span', 'set-label', tr.cSize + ' (' + st.lockSize + 'px)'));
        const szRng = mk('input'); szRng.type = 'range'; szRng.min = 44; szRng.max = 96; szRng.value = st.lockSize;
        szRng.oninput = (e) => { st.lockSize = Number(e.target.value); $('lockTime').style.fontSize = st.lockSize + 'px'; szCard.querySelector('.set-label').textContent = tr.cSize + ' (' + st.lockSize + 'px)'; saveState(); };
        szCard.appendChild(szRng); sub.appendChild(szCard);
        addCard(sub, tr.cColor, [
          { text: tr.cW, fn: () => { $('lockH').style.color = '#ffffff'; $('lockM').style.color = '#ffffff'; render(); } },
          { text: tr.cWR, fn: () => { $('lockH').style.color = '#ffffff'; $('lockM').style.color = '#ef4444'; render(); } },
          { text: tr.cPG, fn: () => { $('lockH').style.color = '#a855f7'; $('lockM').style.color = '#22c55e'; render(); } },
          { text: tr.cYP, fn: () => { $('lockH').style.color = '#facc15'; $('lockM').style.color = '#a855f7'; render(); } }
        ]);
        addCard(sub, tr.alignW, [
          { text: tr.left, fn: () => { clockBox.style.alignItems = 'flex-start'; clockBox.style.textAlign = 'left'; saveState(); } },
          { text: tr.center, fn: () => { clockBox.style.alignItems = 'center'; clockBox.style.textAlign = 'center'; saveState(); } },
          { text: tr.right, fn: () => { clockBox.style.alignItems = 'flex-end'; clockBox.style.textAlign = 'right'; saveState(); } }
        ]);
        addCard(sub, tr.fontW, [
          { text: tr.thin, fn: () => { $('lockTime').style.fontWeight = '200'; render(); } },
          { text: tr.bold, fn: () => { $('lockTime').style.fontWeight = '700'; render(); } }
        ]);
        addCard(sub, tr.iconShape, [
          { text: tr.sq, fn: () => { st.radius = '18%'; document.documentElement.style.setProperty('--icon-radius', '18%'); saveState(); } },
          { text: tr.rSq, fn: () => { st.radius = '28%'; document.documentElement.style.setProperty('--icon-radius', '28%'); saveState(); } },
          { text: tr.rnd, fn: () => { st.radius = '50%'; document.documentElement.style.setProperty('--icon-radius', '50%'); saveState(); } }
        ]);
      } else if (sec === 'anim') {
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
          { text: tr.dyn, act: st.animShape === 'dynamic', fn: () => { st.animShape = 'dynamic'; saveState(); it.click(); } },
          { text: tr.lin, act: st.animShape === 'linear', fn: () => { st.animShape = 'linear'; saveState(); it.click(); } }
        ]);
addCard(sub, tr.animSpd, [
  { text: tr.fast, fn: () => { st.speed = 0.65; document.documentElement.style.setProperty('--anim-speed', 0.65); saveState(); } },
  { text: tr.std, fn: () => { st.speed = 1.0; document.documentElement.style.setProperty('--anim-speed', 1.0); saveState(); } },
  { text: tr.slow, fn: () => { st.speed = 2.0; document.documentElement.style.setProperty('--anim-speed', 2.0); saveState(); } }
]);

        addCard(sub, tr.nav, [
          { text: tr.gest, fn: () => { gestZone.style.display = 'flex'; $('navButtons').style.display = 'none'; saveState(); } },
          { text: tr.btns3, fn: () => { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; saveState(); } }
        ]);
      } else if (sec === 'lang') {
        addCard(sub, tr.langTitle, [
          { text: 'Русский (RU)', act: st.lang === 'ru', fn: () => { st.lang = 'ru'; render(); closeWin(); } },
          { text: 'English (EN)', act: st.lang === 'en', fn: () => { st.lang = 'en'; render(); closeWin(); } }
        ]);
      } else if (sec === 'about') {
        const hero = mk('div', 'set-card'); hero.style.textAlign = 'center'; hero.style.padding = '20px 14px';
        const title = mk('div', '', 'HyperFluxOS 1');
        Object.assign(title.style, { fontSize: '24px', fontWeight: '800', background: 'linear-gradient(135deg,#ef4444,#a855f7)', webkitBackgroundClip: 'text', webkitTextFillColor: 'transparent' });
        const ver = mk('div', '', 'Web Edition • v1.4'); ver.style.fontSize = '12px'; ver.style.opacity = '0.65'; ver.style.marginTop = '4px';
        hero.append(title, ver); sub.appendChild(hero);
        const links = mk('div', 'set-card'); links.style.display = 'flex'; links.style.flexDirection = 'column'; links.style.gap = '10px';
        links.appendChild(mk('span', 'set-label', tr.author));
        const mkLink = (txt, href, bg, col) => {
          const a = mk('a'); a.href = href; a.target = '_blank';
          Object.assign(a.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 14px', borderRadius: '12px', background: bg, color: col, textDecoration: 'none', fontWeight: '700' });
          a.append(mk('span', '', txt), mk('span', '', '↗')); return a;
        };
        links.append(mkLink('Telegram: @you_unterstand', 'https://t.me/you_unterstand', 'rgba(59,130,246,0.15)', '#3b82f6'), mkLink('TikTok: @lithuim_tech', 'https://www.tiktok.com/@lithuim_tech?_r=1&_t=ZS-9BlP1VTDtrR', 'rgba(239,68,68,0.15)', '#ef4444'));
        sub.appendChild(links);
        addCard(sub, tr.restore, [{ text: tr.resetBtn, danger: true, full: true, fn: () => { localStorage.removeItem('hyperflux_save_v10'); location.reload(); } }]);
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

  gestZone.addEventListener('pointermove', (e) => {
    if (!drag || !activeWin) return;
    const dy = sy - e.clientY, dx = e.clientX - sx;
    if (dy > 6) {
      if (!gestMoved) {
        gestMoved = true;
        const br = activeWin.el.getBoundingClientRect();
        const pr = phone.getBoundingClientRect();
        const cs = getComputedStyle(activeWin.el);
        activeWin.el.style.transition = 'none';
        activeWin.el.style.top = (br.top - pr.top - phone.clientTop) + 'px';
        activeWin.el.style.left = (br.left - pr.left - phone.clientLeft) + 'px';
        activeWin.el.style.width = br.width + 'px';
        activeWin.el.style.height = br.height + 'px';
        activeWin.el.style.borderRadius = st.animShape === 'linear' ? '20px' : cs.borderRadius;
        activeWin.el.style.transformOrigin = 'center center';
        void activeWin.el.offsetWidth;
      }
      const progress = Math.min(dy / 380, 1);
      const scale = 1 - progress * 0.34;
      activeWin.el.style.transform = 'translate3d(' + (dx * 0.45) + 'px, ' + (-dy * 0.52) + 'px, 0) scale(' + scale + ')';
      if (st.animShape !== 'linear') activeWin.el.style.borderRadius = (20 + progress * 16) + 'px';
      if (st.enhTex) blurLayer.style.opacity = String(Math.max(0, 1 - progress * 1.4));
    }
  });

  const finishGesture = (e) => {
    if (!drag) return;
    drag = false;
    const dy = sy - e.clientY;
    if (activeWin) {
      if (gestMoved) {
        const br = activeWin.el.getBoundingClientRect();
        const pr = phone.getBoundingClientRect();
        const rad = getComputedStyle(activeWin.el).borderRadius;
        activeWin.el.style.transition = 'none';
        activeWin.el.style.transform = 'none';
        activeWin.el.style.top = (br.top - pr.top - phone.clientTop) + 'px';
        activeWin.el.style.left = (br.left - pr.left - phone.clientLeft) + 'px';
        activeWin.el.style.width = br.width + 'px';
        activeWin.el.style.height = br.height + 'px';
        activeWin.el.style.borderRadius = rad;
        void activeWin.el.offsetWidth;
      }
      activeWin.el.style.transition = '';
      if (dy > 18 || !gestMoved) {
        closeWin();
      } else {
        blurLayer.style.opacity = '';
        Object.assign(activeWin.el.style, { top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: '20px', transform: 'none' });
      }
    } else {
      foldOv.classList.remove('active');
    }
  };


  gestZone.addEventListener('pointerup', finishGesture);
  gestZone.addEventListener('pointercancel', () => { drag = false; });

  let ignoreFolderClose = false;
  const lockFolderClose = () => {
    ignoreFolderClose = true;
    setTimeout(() => { ignoreFolderClose = false; }, 350);
  };

  $('navBack').onclick = $('navHome').onclick = (e) => {
    e.stopPropagation();
    if (activeWin) {
      closeWin();
    } else {
      foldOv.classList.remove('active');
    }
  };
  $('navButtons').onclick = (e) => e.stopPropagation();
  gestZone.onclick = (e) => e.stopPropagation();
  foldOv.onclick = (e) => {
    if (e.target === foldOv && !activeWin) foldOv.classList.remove('active');
  };
  phone.classList.add('is-locked');

    function getClockToWidgetDelta(wEl) {
    const prevT = clockBox.style.transition;
    clockBox.style.transition = 'none';
    clockBox.style.transform = 'none';
    clockBox.classList.remove('unlocked', 'in-aod');
    clockBox.classList.toggle('vertical', st.widgetVert);
    clockBox.style.transformOrigin = 'center center';
    void clockBox.offsetWidth;

    const timeEl = $('lockTime');
    const cRect = timeEl.getBoundingClientRect();
    const boxRect = clockBox.getBoundingClientRect();
    const boxCenterX = boxRect.left + boxRect.width / 2;
    const boxCenterY = boxRect.top + boxRect.height / 2;
    const offsetInBoxX = (cRect.left + cRect.width / 2) - boxCenterX;
    const offsetInBoxY = (cRect.top + cRect.height / 2) - boxCenterY;

    // Вычисляем финальную точку центра времени виджета без учёта анимации scale(1.1)
    const pRect = phone.getBoundingClientRect();
    const slot = wEl.closest('.cell-slot');
    const idx = slot ? Number(slot.dataset.idx) : 0;
    const col = idx % 4, row = Math.floor(idx / 4);
    const isMob = pRect.width < 340;
    const padX = isMob ? 12 : 16, padY = isMob ? 6 : 8;
    const cellW = isMob ? 64 : 73, cellH = isMob ? 62 : 74;
    const gapX = ((pRect.width - phone.clientLeft * 2 - padX * 2) - cellW * 4) / 3;
    const gapY = isMob ? 4 : 6;

    const wWidth = st.widgetVert ? (cellW * 2 + gapX) : (cellW * 4 + gapX * 3);
    const wHeight = st.widgetVert ? (cellH * 3 + gapY * 2) : (cellH * 2 + gapY);
    const wLeft = pRect.left + phone.clientLeft + padX + col * (cellW + gapX);
    const wTop = pRect.top + phone.clientTop + 44 + padY + row * (cellH + gapY);

    const trueWX = wLeft + wWidth / 2;
    const trueWY = wTop + wHeight / 2 - 10;

    const targetFont = st.widgetVert ? (isMob ? 68 : 84) : (isMob ? 52 : 64);
    const scale = targetFont / st.lockSize;

    const dx = trueWX - (boxCenterX + offsetInBoxX * scale);
    const dy = trueWY - (boxCenterY + offsetInBoxY * scale);

    clockBox.style.transition = prevT;
    return { dx, dy, scale };
  }
  $('fpUnlock').onclick = () => {
    const fpBtn = $('fpUnlock');
    fpBtn.classList.remove('fx-cyber', 'fx-solar', 'fx-quantum', 'fx-clean');
    void fpBtn.offsetWidth;
    if (st.fpFx && st.fpFx !== 'fx-clean') fpBtn.classList.add(st.fpFx);

    const doUnlock = () => {
      const wEl = $('deskClockWidget'), wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
      phone.classList.remove('state-lock', 'state-aod');
      phone.classList.add('state-home');

      viewport.classList.remove('unlock-cascade', 'unlock-zoom');
      void viewport.offsetWidth;
      if (st.unlockFx === 'cascade') viewport.classList.add('unlock-cascade');
      else if (st.unlockFx === 'zoom') viewport.classList.add('unlock-zoom');
      setTimeout(() => viewport.classList.remove('unlock-cascade', 'unlock-zoom'), 550);
   if (wEl && wPage === st.curPage) {
     wEl.style.transition = 'none'; wEl.style.opacity = '0';
     lockScr.classList.add('unlocked'); phone.classList.remove('is-locked');
     setTimeout(cacheHomeRects, 620 * st.speed);
     void phone.offsetWidth;
     const { dx, dy, scale } = getClockToWidgetDelta(wEl);
        clockBox.style.opacity = '1';
        clockBox.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')';
                const finishMorph = (e) => {
          if (e && e.target !== clockBox) return;
          clockBox.removeEventListener('transitionend', finishMorph);
          wEl.style.opacity = '1';
          requestAnimationFrame(() => {
            clockBox.style.transition = 'none';
            clockBox.style.opacity = '0';
            clockBox.classList.add('unlocked');
            clockBox.style.transform = '';
            clockBox.classList.toggle('vertical', st.lockVert);
            void clockBox.offsetWidth;
            clockBox.style.transition = '';
            wEl.style.transition = '';
          });
        };
        clockBox.addEventListener('transitionend', finishMorph);
        setTimeout(finishMorph, 560);
      } else {
        lockScr.classList.add('unlocked');
        phone.classList.remove('is-locked');
        clockBox.classList.add('unlocked');
        setTimeout(cacheHomeRects, 620 * st.speed);
      }
    };

    if (st.fpFx && st.fpFx !== 'fx-clean') setTimeout(doUnlock, 190);
    else doUnlock();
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
    if (!pDown) return;
    e.preventDefault(); pDown = false; clearTimeout(pT);
    if (pL) return;
    if (st.pwr === 'off') boot();
    else if (st.pwr === 'on') {
      const wasUnlocked = !phone.classList.contains('is-locked'), wEl = $('deskClockWidget'), wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
      st.pwr = 'aod'; aodScr.classList.add('active'); lockScr.classList.remove('unlocked');
      phone.classList.remove('state-home', 'state-lock'); phone.classList.add('state-aod');
      if (wasUnlocked && wEl && wPage === st.curPage && !activeWin) {
        const { dx, dy, scale } = getClockToWidgetDelta(wEl);
        clockBox.style.transition = 'none'; clockBox.classList.remove('unlocked', 'in-aod'); clockBox.classList.toggle('vertical', st.widgetVert);
        clockBox.style.opacity = '1'; clockBox.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')';
        void clockBox.offsetWidth;
        clockBox.style.transition = ''; clockBox.classList.toggle('vertical', st.lockVert); clockBox.classList.add('in-aod'); clockBox.style.transform = '';
      } else {
        clockBox.style.opacity = ''; clockBox.style.transform = ''; clockBox.classList.remove('unlocked'); clockBox.classList.add('in-aod');
      }
      phone.classList.add('is-locked');
    } else {
      st.pwr = 'on'; aodScr.classList.remove('active'); clockBox.classList.remove('in-aod');
      phone.classList.remove('state-aod', 'state-home'); phone.classList.add('state-lock');
    }
  });

  aodScr.onclick = () => {
    st.pwr = 'on'; aodScr.classList.remove('active'); clockBox.classList.remove('in-aod');
    phone.classList.remove('state-aod', 'state-home'); phone.classList.add('state-lock');
  };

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

