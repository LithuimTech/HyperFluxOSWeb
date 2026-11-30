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
      catColor: 'Цвет', catEclipse: 'Солнечное затмение',
      w1: 'Белый / Красный', w2: 'Фиолет / Зелёный', w3: 'Жёлтый / Фиолет',
      w1Inv: 'Красный / Белый', w2Inv: 'Зелёный / Фиолет', w3Inv: 'Фиолет / Жёлтый',
      e1: 'Огненное затмение', e2: 'Неоновая корона', e3: 'Лунный титан',
      e4: 'Дневная корона', e5: 'Утренний персик', e6: 'Небесный кварц',
      pvAod: 'AOD', pvLock: 'Блокировка', pvHome: 'Рабочий стол', pvApply: 'Применить обои',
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
      catColor: 'Color', catEclipse: 'Solar Eclipse',
      w1: 'White / Red', w2: 'Purple / Green', w3: 'Yellow / Purple',
      w1Inv: 'Red / White', w2Inv: 'Green / Purple', w3Inv: 'Purple / Yellow',
      e1: 'Fiery Eclipse', e2: 'Neon Corona', e3: 'Lunar Titanium',
      e4: 'Daylight Corona', e5: 'Morning Peach', e6: 'Sky Quartz',
      pvAod: 'AOD', pvLock: 'Lock Screen', pvHome: 'Home Screen', pvApply: 'Apply Wallpaper',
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
    ['gallery', { bg: 'linear-gradient(135deg,#ec4899,#be185d)', icon: s('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>') }],
    ['camera', { bg: 'linear-gradient(135deg,#334155,#0f172a)', icon: s('<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>') }],
    ['weather', { bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', icon: s('<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2"/>') }],
    ['files', { bg: 'linear-gradient(135deg,#eab308,#ca8a04)', icon: s('<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>') }],
    ['maps', { bg: 'linear-gradient(135deg,#14b8a6,#0f766e)', icon: s('<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>') }],
    ['store', { bg: 'linear-gradient(135deg,#f43f5e,#be123c)', icon: s('<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>') }],
    ['games', { bg: 'linear-gradient(135deg,#7c3aed,#4c1d95)', icon: s('<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>') }],
    ['video', { bg: 'linear-gradient(135deg,#dc2626,#991b1b)', icon: s('<polygon points="5 3 19 12 5 21 5 3"/>') }],
    ['wallet', { bg: 'linear-gradient(135deg,#059669,#065f46)', icon: s('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2"/>') }],
    ['compass', { bg: 'linear-gradient(135deg,#ea580c,#9a3412)', icon: s('<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>') }],
    ['phone', { bg: 'linear-gradient(135deg,#22c55e,#15803d)', icon: s('<path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.11 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>') }],
    ['messages', { bg: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', icon: s('<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>') }],
    ['browser', { bg: 'linear-gradient(135deg,#06b6d4,#0e7490)', icon: s('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>') }],
    ['calc', { bg: 'linear-gradient(135deg,#10b981,#047857)', icon: s('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>') }],
    ['music', { bg: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', icon: s('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>') }],
    ['clock', { bg: 'linear-gradient(135deg,#ef4444,#b91c1c)', icon: s('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>') }]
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
    enhAnim: true, enhTex: true
  };

  const t = () => LANG[st.lang] || LANG.ru;
  const appName = (k) => t().apps[k] || k;

  const $ = (id) => document.getElementById(id);
const phone = $('phone'), viewport = $('desktopViewport'), track = $('desktopTrack'), dots = $('pageDots'), dock = $('dock'), wall = $('wallpaper'), winLayer = $('windowsLayer');
const foldOv = $('folderOverlay'), foldGrid = $('folderGrid'), tileMenu = $('tileMenu'), lockScr = $('lockScreen'), aodScr = $('aodScreen'), clockBox = $('lockClockBox');
const pwrMenu = $('powerMenu'), offScr = $('offScreen'), bootLogo = $('bootLogo'), gestZone = $('gestureZone'), gestPill = $('gesturePill'), stBar = $('statusBar');
let activeWin = null, resizeKey = null, activeFolder = null, ptrDrag = null;
const stripes = mk('div', 'wallpaper-stripes');
const orbsWrap = mk('div', 'wallpaper-orbs');
const orb1 = mk('div', 'wallpaper-orb orb-1');
const orb2 = mk('div', 'wallpaper-orb orb-2');
orbsWrap.append(orb1, orb2);
wall.append(stripes, orbsWrap);
const blurLayer = mk('div', 'app-blur-layer');
phone.appendChild(blurLayer);
phone.classList.add('state-lock');
function setSuperStripes(grad) {
st.wallMode = 'stripes';
wall.style.backgroundImage = 'none';
orbsWrap.style.display = 'none';
stripes.style.display = 'block';
if (grad) stripes.style.background = grad;
}
function setSuperEclipse(bg, c1, c2) {
st.wallMode = 'eclipse';
wall.style.backgroundImage = 'none';
stripes.style.display = 'none';
orbsWrap.style.display = 'block';
orbsWrap.style.background = bg;
orb1.style.background = c1;
orb2.style.background = c2;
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
localStorage.setItem('hyperflux_save_v8', JSON.stringify({
pages: st.pages, dock: st.dock, sizes: Array.from(st.sizes.entries()),
speed: st.speed, dark: st.dark, radius: st.radius,
wallMode: st.wallMode, wallBg: stripes.style.background, wallImg: wall.style.backgroundImage,
orbBg: orbsWrap.style.background, orb1Bg: orb1.style.background, orb2Bg: orb2.style.background,
lockH: $('lockH').style.color, lockM: $('lockM').style.color,
lockAlign: clockBox.style.alignItems, lockWeight: $('lockTime').style.fontWeight,
navBtns: $('navButtons').style.display === 'flex',
lockPos: st.lockPos, lockVert: st.lockVert, lockSize: st.lockSize,
widgetVert: st.widgetVert, animShape: st.animShape, lang: st.lang,
enhAnim: st.enhAnim, enhTex: st.enhTex
}));
} catch (e) {}
}
function loadState() {
try {
const d = JSON.parse(localStorage.getItem('hyperflux_save_v8'));
if (!d) return;
if (d.pages) st.pages = d.pages;
if (d.dock) st.dock = d.dock;
if (d.sizes) st.sizes = new Map(d.sizes);
if (d.speed) { st.speed = d.speed; document.documentElement.style.setProperty('--anim-speed', st.speed); }
if (d.dark) { st.dark = true; document.body.classList.add('dark-theme'); }
if (d.radius) { st.radius = d.radius; document.documentElement.style.setProperty('--icon-radius', st.radius); }
if (d.wallMode === 'eclipse') {
setSuperEclipse(d.orbBg, d.orb1Bg, d.orb2Bg);
} else if (d.wallImg && d.wallImg !== 'none') {
st.wallMode = 'image';
wall.style.backgroundImage = d.wallImg;
stripes.style.display = 'none';
orbsWrap.style.display = 'none';
} else if (d.wallBg) {
setSuperStripes(d.wallBg);
}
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
const displaced = clean[n];
const free = clean.indexOf(null);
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
const displaced = clean[n];
const free = clean.indexOf(null);
if (free > -1) clean[free] = displaced;
else if (st.pages) {
const free2 = st.pages.indexOf(null);
if (free2 > -1) st.pages[free2] = displaced;
}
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
box.style.alignItems = clockBox.style.alignItems || 'center';
box.style.textAlign = clockBox.style.textAlign || 'center';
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
const a = APPS.get(item.key);
const sz = st.sizes.get(item.key) || '1x1';
el = mk('div', 'app-tile size-' + sz);
const box = mk('div', 'tile-box');
box.style.background = a.bg;
box.innerHTML = a.icon;
const lbl = mk('span', 'tile-label', appName(item.key));
el.append(box, lbl);
setupTileInteraction(el, { type: 'app', key: item.key, pIdx, idx, isDesk: true });
} else {
el = mk('div', 'app-tile');
const fBox = mk('div', 'folder-box');
item.apps.slice(0, 4).forEach(k => {
const m = mk('div', 'mini-app');
m.style.background = APPS.get(k).bg;
m.innerHTML = APPS.get(k).icon;
fBox.appendChild(m);
});
const fTitle = item.nameKey ? t()[item.nameKey] : (item.name || t().folderNew);
const lbl = mk('span', 'tile-label', fTitle);
el.append(fBox, lbl);
setupTileInteraction(el, { type: 'folder', folder: item, pIdx, idx, isDesk: true });
}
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
const a = APPS.get(k);
const el = mk('div', 'app-tile');
el.dataset.dockidx = idx;
const box = mk('div', 'tile-box');
box.style.background = a.bg;
box.innerHTML = a.icon;
el.appendChild(box);
setupTileInteraction(el, { type: 'app', key: k, idx, isDock: true });
dock.appendChild(el);
});
saveState();
}
function setupTileInteraction(el, info) {
let startX = 0, startY = 0, lpTimer = null, edgeTimer = null, isPressed = false, isDragging = false, lpTriggered = false, ghost = null, hoverTarget = null;
el.addEventListener('pointerdown', (e) => {
if (e.pointerType === 'mouse' && e.button !== 0) return;
isPressed = true;
lpTriggered = false;
startX = e.clientX;
startY = e.clientY;
isDragging = false;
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
if (!lpTriggered) {
if (Math.hypot(dx, dy) > 12) clearTimeout(lpTimer);
return;
}
if (!isDragging && Math.hypot(dx, dy) > 8) {
tileMenu.classList.remove('show');
el.style.transform = '';
isDragging = true;
ptrDrag = info;
el.classList.add('drag-source');
const rect = el.getBoundingClientRect();
ghost = el.cloneNode(true);
ghost.classList.remove('drag-source');
ghost.classList.add('drag-ghost');
ghost.style.width = rect.width + 'px';
ghost.style.height = rect.height + 'px';
phone.appendChild(ghost);
}
if (isDragging && ghost) {
const pr = phone.getBoundingClientRect();
const relX = e.clientX - pr.left;
ghost.style.left = relX + 'px';
ghost.style.top = (e.clientY - pr.top) + 'px';
if (!info.inFolder) {
if (relX > pr.width - 34 && st.curPage < st.pages.length - 1) {
if (!edgeTimer) edgeTimer = setTimeout(() => { goPage(st.curPage + 1); edgeTimer = null; }, 450);
} else if (relX < 34 && st.curPage > 0) {
if (!edgeTimer) edgeTimer = setTimeout(() => { goPage(st.curPage - 1); edgeTimer = null; }, 450);
} else {
clearTimeout(edgeTimer); edgeTimer = null;
}
}
ghost.style.display = 'none';
const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-idx], #dock');
ghost.style.display = '';
const isSameSlot = under && under.dataset.idx !== undefined &&
Number(under.dataset.pidx) === info.pIdx && Number(under.dataset.idx) === info.idx;
if (hoverTarget && hoverTarget !== under) hoverTarget.classList.remove('drop-hover');
hoverTarget = (under && !isSameSlot) ? under : null;
if (hoverTarget) hoverTarget.classList.add('drop-hover');
}
});
const endDrag = (e) => {
if (!isPressed) return;
isPressed = false;
el.style.transform = '';
clearTimeout(lpTimer);
clearTimeout(edgeTimer); edgeTimer = null;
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
foldOv.classList.remove('active');
render();
} else if (info.isDesk && info.type === 'app' && hoverTarget && hoverTarget.id === 'dock') {
if (st.dock.length < 5) {
st.dock.push(info.key);
st.pages[info.pIdx][info.idx] = null;
render();
}
} else if (info.isDock && hoverTarget && hoverTarget.dataset.idx !== undefined) {
const tP = Number(hoverTarget.dataset.pidx), tI = Number(hoverTarget.dataset.idx);
const target = st.pages[tP][tI];
if (!target) {
st.pages[tP][tI] = { type: 'app', key: info.key };
st.dock.splice(info.idx, 1);
render();
} else if (target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
st.pages[tP][tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, info.key] };
st.dock.splice(info.idx, 1);
render();
}
} else if (info.isDesk && hoverTarget && hoverTarget.dataset.idx !== undefined) {
const tP = Number(hoverTarget.dataset.pidx);
let tI = Number(hoverTarget.dataset.idx);
const srcList = st.pages[info.pIdx], dstList = st.pages[tP];
const moving = srcList[info.idx];
if (moving.type === 'widget') {
let col = tI % 4, row = Math.floor(tI / 4);
if (st.widgetVert) { if (col > 2) col = 2; if (row > 4) row = 4; }
else { col = 0; if (row > 5) row = 5; }
srcList[info.idx] = null;
dstList[row * 4 + col] = moving;
render();
} else {
const sz = (moving && moving.type === 'app') ? (st.sizes.get(moving.key) || '1x1') : '1x1';
if (sz !== '1x1') {
if ((sz === '2x1' || sz === '2x2') && (tI % 4 === 3)) tI -= 1;
if ((sz === '1x2' || sz === '2x2') && Math.floor(tI / 4) === 6) tI -= 4;
srcList[info.idx] = null;
if (dstList[tI] && dstList[tI] !== 'BLOCKED') {
const displaced = dstList[tI];
const free = dstList.indexOf(null);
if (free > -1) dstList[free] = displaced;
}
dstList[tI] = moving;
render();
} else {
const target = dstList[tI];
if (target !== 'BLOCKED' && (!target || target.type !== 'widget')) {
if (!target) {
dstList[tI] = moving;
srcList[info.idx] = null;
} else if (moving.type === 'app' && target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
dstList[tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, moving.key] };
srcList[info.idx] = null;
} else if (moving.type === 'app' && target.type === 'folder') {
target.apps.push(moving.key);
srcList[info.idx] = null;
} else if ((st.sizes.get(target.key) || '1x1') === '1x1') {
[srcList[info.idx], dstList[tI]] = [target, moving];
}
render();
}
}
}
}
isDragging = false;
ptrDrag = null;
return;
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
}
function openFolderModal(folder) {
activeFolder = folder;
const fTitle = folder.nameKey ? t()[folder.nameKey] : (folder.name || t().folderNew);
$('folderModal').querySelector('.folder-title').textContent = fTitle;
foldGrid.innerHTML = '';
folder.apps.forEach((k, idx) => {
const a = APPS.get(k);
const el = mk('div', 'app-tile');
const box = mk('div', 'tile-box');
box.style.background = a.bg;
box.innerHTML = a.icon;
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
if (targetIdx !== idx) {
const moving = pg[idx];
pg[idx] = (pg[targetIdx] === 'BLOCKED') ? null : pg[targetIdx];
pg[targetIdx] = moving;
}
});
st.sizes.set(resizeKey, newSize);
render();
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
function getExactRect(tile) {
const box = tile.querySelector('.tile-box, .folder-box');
const br = box.getBoundingClientRect();
const pr = phone.getBoundingClientRect();
return {
top: (br.top - pr.top - phone.clientTop) + 'px',
left: (br.left - pr.left - phone.clientLeft) + 'px',
width: br.width + 'px',
height: br.height + 'px',
borderRadius: st.animShape === 'linear' ? '18px' : getComputedStyle(box).borderRadius
};
}
function freezeCurrentFrame(el) {
const cs = getComputedStyle(el);
const curTop = cs.top, curLeft = cs.left, curW = cs.width, curH = cs.height;
el.style.transition = 'none';
el.style.top = curTop;
el.style.left = curLeft;
el.style.width = curW;
el.style.height = curH;
el.style.borderRadius = st.animShape === 'linear' ? '20px' : cs.borderRadius;
el.style.transform = 'scale(1)';
void el.offsetWidth;
}
function openApp(k, tile, inFolder) {
// Если «Улучшенные анимации» (параллельные) выключены, а в фоне ещё закрывается окно — ждём завершения
if (!st.enhAnim && winLayer.querySelector('.win-instance.closing')) return;
// Если открыто другое окно, а параллельные анимации включены — плавно сворачиваем его параллельно
if (activeWin && activeWin.tile !== tile) {
if (st.enhAnim) closeWin(false);
else return;
}
const a = APPS.get(k), rect = getExactRect(tile);
tile.classList.remove('damping');
tile.classList.add('hidden-tile');
let win = tile._winEl;
if (win) {
clearTimeout(tile._closeTimer);
clearTimeout(tile._hopTimer);
clearTimeout(tile._arcTimer);
freezeCurrentFrame(win);
win.style.zIndex = '32';
win.style.opacity = '1';
} else {
win = mk('div', 'win-instance');
Object.assign(win.style, { transition: 'none', top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: rect.borderRadius, zIndex: '32' });
const cover = mk('div', 'win-morph-cover');
cover.style.background = a.bg;
cover.innerHTML = a.icon;
const hdr = mk('div', 'win-header');
hdr.appendChild(mk('span', '', appName(k)));
const body = mk('div', 'win-body');
fillBody(k, body);
win.append(cover, hdr, body);
winLayer.appendChild(win);
tile._winEl = win;
void win.offsetWidth;
if (k === 'settings') initSettings(win);
}
win.classList.remove('closing');
Object.assign(win.style, { transition: '', top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: '20px', transform: 'none', opacity: '1' });
win.querySelector('.win-morph-cover').style.opacity = '0';
// Блюр включается только если активны «Улучшенные текстуры»
blurLayer.style.opacity = '';
if (st.enhTex) blurLayer.classList.add('active');
else blurLayer.classList.remove('active');
if (!inFolder) {
viewport.classList.add('scaled-back');
dock.classList.add('scaled-back');
wall.classList.add('scaled');
}
setContrast(true);
activeWin = { el: win, tile, rect, inFolder };
}
  function closeWin() {
    if (!activeWin) return;
    const { el, tile, rect, inFolder } = activeWin;
    activeWin = null;
    el.classList.add('closing');
    freezeCurrentFrame(el);

    blurLayer.style.opacity = '';
    blurLayer.classList.remove('active');
    if (!inFolder) {
      viewport.classList.remove('scaled-back');
      dock.classList.remove('scaled-back');
      wall.classList.remove('scaled');
    }
    setContrast(false);

    Object.assign(el.style, {
      zIndex: '28',
      transition: '',
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      borderRadius: st.animShape === 'linear' ? '18px' : rect.borderRadius,
      transform: 'none'
    });
    el.querySelector('.win-morph-cover').style.opacity = '1';

    tile._closeTimer = setTimeout(() => {
      tile.classList.remove('hidden-tile');
      el.remove();
      if (tile._winEl === el) tile._winEl = null;
    }, 420 * st.speed);
  }

// Полноэкранный интерактивный предпросмотр суперобоев (прячем окна настроек, чтобы видеть сами обои!)
const previewOv = mk('div', 'wall-preview-overlay');
phone.appendChild(previewOv);
function openWallpaperPreview(title, applyFn) {
const tr = t();
const prevMode = st.wallMode;
const prevStripesBg = stripes.style.background;
const prevOrbBg = orbsWrap.style.background;
const prevOrb1 = orb1.style.background;
const prevOrb2 = orb2.style.background;
const prevWallImg = wall.style.backgroundImage;
applyFn();
// Временно скрываем окно настроек и блюр, чтобы обои были видны во всей красе!
winLayer.style.opacity = '0';
winLayer.style.pointerEvents = 'none';
blurLayer.style.opacity = '0';
viewport.style.opacity = '0';
dock.style.opacity = '0';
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
b.onclick = () => {
modeRow.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
b.classList.add('active');
setPreviewState(stateCls);
};
return b;
};
modeRow.append(
mkModeBtn(tr.pvAod, 'state-aod', false),
mkModeBtn(tr.pvLock, 'state-lock', true),
mkModeBtn(tr.pvHome, 'state-home', false)
);
const applyBtn = mk('button', 'chip active', tr.pvApply);
Object.assign(applyBtn.style, { width: '100%', padding: '10px', fontSize: '13px' });
const restoreState = () => {
phone.classList.remove('state-aod', 'state-lock', 'state-home');
phone.classList.add('state-home');
previewOv.classList.remove('active');
winLayer.style.opacity = '';
winLayer.style.pointerEvents = '';
blurLayer.style.opacity = '';
viewport.style.opacity = '';
dock.style.opacity = '';
};
closeBtn.onclick = () => {
if (prevMode === 'eclipse') setSuperEclipse(prevOrbBg, prevOrb1, prevOrb2);
else if (prevMode === 'image') {
st.wallMode = 'image'; wall.style.backgroundImage = prevWallImg;
stripes.style.display = 'none'; orbsWrap.style.display = 'none';
} else setSuperStripes(prevStripesBg);
restoreState();
};
applyBtn.onclick = () => {
saveState();
restoreState();
};
previewOv.onclick = (e) => {
if (e.target !== previewOv) return;
const btns = modeRow.querySelectorAll('.chip');
const curIdx = Array.from(btns).findIndex(b => b.classList.contains('active'));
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
const root = mk('div', 'set-list');
root.id = 'sRoot';
const items = [
{ s: 'disp', bg: '#f59e0b', ic: 'gallery', t: tr.sDisp },
{ s: 'wall', bg: '#f43f5e', ic: 'gallery', t: tr.sWall },
{ s: 'style', bg: '#ec4899', ic: 'notes', t: tr.sStyle },
{ s: 'anim', bg: '#3b82f6', ic: 'clock', t: tr.sAnim },
{ s: 'lang', bg: '#8b5cf6', ic: 'browser', t: tr.sLang },
{ s: 'about', bg: '#10b981', ic: 'phone', t: tr.sAbout }
];
items.forEach(x => {
const it = mk('div', 'set-item');
it.dataset.s = x.s;
const left = mk('div', 'set-item-left');
const ic = mk('div', 'set-icon');
ic.style.background = x.bg;
ic.innerHTML = APPS.get(x.ic).icon;
left.append(ic, mk('span', '', x.t));
it.append(left, mk('span', '', '›'));
root.appendChild(it);
});
const sub = mk('div');
sub.id = 'sSub';
sub.style.display = 'none';
body.append(root, sub);
return;
}
if (k === 'notes') {
const ta = mk('textarea');
Object.assign(ta.style, { width: '100%', height: '260px', background: 'transparent', border: 'none', color: 'inherit', outline: 'none', fontSize: '15px' });
ta.placeholder = tr.notePh;
body.appendChild(ta);
return;
}
const p = mk('p', '', appName(k) + ' — ' + tr.appWorks);
p.style.opacity = '0.65';
body.appendChild(p);
}
function addCard(parent, title, buttons) {
const card = mk('div', 'set-card');
card.appendChild(mk('span', 'set-label', title));
const row = mk('div', 'chip-row');
buttons.forEach(b => {
const btn = mk('button', 'chip' + (b.act ? ' active' : ''), b.text);
if (b.full) btn.style.width = '100%';
if (b.danger) { btn.style.background = 'rgba(239,68,68,0.2)'; btn.style.color = '#ef4444'; btn.style.padding = '10px'; }
btn.onclick = b.fn;
row.appendChild(btn);
});
card.appendChild(row);
parent.appendChild(card);
}
function initSettings(win) {
const root = win.querySelector('#sRoot'), sub = win.querySelector('#sSub'), hdr = win.querySelector('.win-header');
root.querySelectorAll('.set-item').forEach(it => it.onclick = () => {
const sec = it.dataset.s;
const tr = t();
root.style.display = 'none';
sub.style.display = 'block';
sub.innerHTML = '';
hdr.innerHTML = '';
const back = mk('button', 'win-back', '‹');
back.onclick = () => { sub.style.display = 'none'; root.style.display = 'flex'; hdr.innerHTML = ''; hdr.appendChild(mk('span', '', appName('settings'))); };
hdr.append(back, mk('span', '', it.innerText.replace('›', '')));
if (sec === 'disp') {
addCard(sub, tr.theme, [
{ text: tr.light, act: !st.dark, fn: () => { st.dark = false; document.body.classList.remove('dark-theme'); setContrast(true); saveState(); } },
{ text: tr.dark, act: st.dark, fn: () => { st.dark = true; document.body.classList.add('dark-theme'); setContrast(true); saveState(); } }
]);
const bCard = mk('div', 'set-card');
bCard.appendChild(mk('span', 'set-label', tr.bright));
const rng = mk('input');
rng.type = 'range'; rng.min = 0; rng.max = 75; rng.value = 0;
rng.oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
bCard.appendChild(rng);
sub.appendChild(bCard);
} else if (sec === 'wall') {
const swBox = mk('div');
addCard(sub, tr.sWall, [
{ text: tr.tabFiles, fn: () => $('wallpaperInput').click() },
{ text: tr.tabSuper, act: true, fn: () => { swBox.style.display = 'block'; } }
]);
const secColor = mk('div', 'set-card');
secColor.appendChild(mk('span', 'set-label', tr.catColor));
const gridC = mk('div', 'wall-grid');
const colorPresets = [
{ text: tr.w1, bg: 'linear-gradient(142deg, #f8fafc 0%, #f8fafc 44%, #ef4444 44.5%, #ef4444 50%, #f8fafc 50.5%, #f8fafc 54%, #dc2626 54.5%, #dc2626 58%, #e2e8f0 58.5%, #e2e8f0 100%)', full: 'linear-gradient(180deg, #f8fafc 0%, #f8fafc 46%, #ef4444 46.2%, #ef4444 50%, #f8fafc 50.2%, #f8fafc 53%, #dc2626 53.2%, #dc2626 55.5%, #e2e8f0 55.7%, #e2e8f0 100%)' },
{ text: tr.w1Inv, bg: 'linear-gradient(142deg, #dc2626 0%, #dc2626 44%, #ffffff 44.5%, #ffffff 50%, #dc2626 50.5%, #dc2626 54%, #f8fafc 54.5%, #f8fafc 58%, #b91c1c 58.5%, #b91c1c 100%)', full: 'linear-gradient(180deg, #dc2626 0%, #dc2626 46%, #ffffff 46.2%, #ffffff 50%, #dc2626 50.2%, #dc2626 53%, #f8fafc 53.2%, #f8fafc 55.5%, #b91c1c 55.7%, #b91c1c 100%)' },
{ text: tr.w2, bg: 'linear-gradient(142deg, #3b0764 0%, #3b0764 44%, #22c55e 44.5%, #22c55e 50%, #3b0764 50.5%, #3b0764 54%, #16a34a 54.5%, #16a34a 58%, #2e1065 58.5%, #2e1065 100%)', full: 'linear-gradient(180deg, #3b0764 0%, #3b0764 46%, #22c55e 46.2%, #22c55e 50%, #3b0764 50.2%, #3b0764 53%, #16a34a 53.2%, #16a34a 55.5%, #2e1065 55.7%, #2e1065 100%)' },
{ text: tr.w2Inv, bg: 'linear-gradient(142deg, #16a34a 0%, #16a34a 44%, #a855f7 44.5%, #a855f7 50%, #16a34a 50.5%, #16a34a 54%, #9333ea 54.5%, #9333ea 58%, #15803d 58.5%, #15803d 100%)', full: 'linear-gradient(180deg, #16a34a 0%, #16a34a 46%, #a855f7 46.2%, #a855f7 50%, #16a34a 50.2%, #16a34a 53%, #9333ea 53.2%, #9333ea 55.5%, #15803d 55.7%, #15803d 100%)' },
{ text: tr.w3, bg: 'linear-gradient(142deg, #facc15 0%, #facc15 44%, #7e22ce 44.5%, #7e22ce 50%, #facc15 50.5%, #facc15 54%, #6b21a8 54.5%, #6b21a8 58%, #eab308 58.5%, #eab308 100%)', full: 'linear-gradient(180deg, #facc15 0%, #facc15 46%, #7e22ce 46.2%, #7e22ce 50%, #facc15 50.2%, #facc15 53%, #6b21a8 53.2%, #6b21a8 55.5%, #eab308 55.7%, #eab308 100%)' },
{ text: tr.w3Inv, bg: 'linear-gradient(142deg, #6b21a8 0%, #6b21a8 44%, #facc15 44.5%, #facc15 50%, #6b21a8 50.5%, #6b21a8 54%, #fde047 54.5%, #fde047 58%, #581c87 58.5%, #581c87 100%)', full: 'linear-gradient(180deg, #6b21a8 0%, #6b21a8 46%, #facc15 46.2%, #facc15 50%, #6b21a8 50.2%, #6b21a8 53%, #fde047 53.2%, #fde047 55.5%, #581c87 55.7%, #581c87 100%)' }
];
colorPresets.forEach(p => {
const card = mk('div', 'wall-card');
const thumb = mk('div', 'wall-thumb');
thumb.style.background = p.bg;
card.append(thumb, mk('span', 'wall-card-name', p.text));
card.onclick = () => openWallpaperPreview(p.text, () => setSuperStripes(p.full));
gridC.appendChild(card);
});
secColor.appendChild(gridC);
const divider = mk('hr');
Object.assign(divider.style, { border: 'none', borderTop: '1px solid rgba(128,128,128,0.28)', margin: '14px 4px' });
const secEclipse = mk('div', 'set-card');
secEclipse.appendChild(mk('span', 'set-label', tr.catEclipse));
const gridE = mk('div', 'wall-grid');
const eclipsePresets = [
{ text: tr.e1, bg: 'radial-gradient(circle at center, #1c1917 0%, #09090b 100%)', c1: 'radial-gradient(circle, #f97316 0%, #dc2626 70%, transparent 100%)', c2: 'radial-gradient(circle, #fbbf24 0%, #ea580c 75%, transparent 100%)' },
{ text: tr.e2, bg: 'radial-gradient(circle at center, #1e1b4b 0%, #09090b 100%)', c1: 'radial-gradient(circle, #06b6d4 0%, #3b82f6 70%, transparent 100%)', c2: 'radial-gradient(circle, #a855f7 0%, #6366f1 75%, transparent 100%)' },
{ text: tr.e3, bg: 'radial-gradient(circle at center, #18181b 0%, #000000 100%)', c1: 'radial-gradient(circle, #e2e8f0 0%, #64748b 70%, transparent 100%)', c2: 'radial-gradient(circle, #38bdf8 0%, #0284c7 75%, transparent 100%)' },
{ text: tr.e4, bg: 'linear-gradient(160deg, #fffbeb 0%, #fef3c7 100%)', c1: 'radial-gradient(circle, #fb923c 0%, #f97316 70%, transparent 100%)', c2: 'radial-gradient(circle, #fde047 0%, #f59e0b 75%, transparent 100%)' },
{ text: tr.e5, bg: 'linear-gradient(160deg, #fff1f2 0%, #ffe4e6 100%)', c1: 'radial-gradient(circle, #fb7185 0%, #f43f5e 70%, transparent 100%)', c2: 'radial-gradient(circle, #fdba74 0%, #fb923c 75%, transparent 100%)' },
{ text: tr.e6, bg: 'linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 100%)', c1: 'radial-gradient(circle, #38bdf8 0%, #0284c7 70%, transparent 100%)', c2: 'radial-gradient(circle, #818cf8 0%, #6366f1 75%, transparent 100%)' }
];
eclipsePresets.forEach(p => {
const card = mk('div', 'wall-card');
const thumb = mk('div', 'wall-thumb');
thumb.style.background = p.bg;
const o1 = mk('div', 'mini-orb');
o1.style.background = p.c1; o1.style.top = '10%'; o1.style.left = '-12%';
const o2 = mk('div', 'mini-orb');
o2.style.background = p.c2; o2.style.bottom = '10%'; o2.style.right = '-12%';
thumb.append(o1, o2);
card.append(thumb, mk('span', 'wall-card-name', p.text));
card.onclick = () => openWallpaperPreview(p.text, () => setSuperEclipse(p.bg, p.c1, p.c2));
gridE.appendChild(card);
});
secEclipse.appendChild(gridE);
swBox.append(secColor, divider, secEclipse);
sub.appendChild(swBox);
} else if (sec === 'style') {
addCard(sub, tr.wClock, [
{ text: tr.add, fn: () => { if (!st.pages.some(pg => pg.some(x => x && x.type === 'widget'))) { st.pages = { type: 'widget', key: 'clock_w' }; render(); } } },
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
const szCard = mk('div', 'set-card');
szCard.appendChild(mk('span', 'set-label', tr.cSize + ' (' + st.lockSize + 'px)'));
const szRng = mk('input');
szRng.type = 'range'; szRng.min = 44; szRng.max = 96; szRng.value = st.lockSize;
szRng.oninput = (e) => {
st.lockSize = Number(e.target.value);
$('lockTime').style.fontSize = st.lockSize + 'px';
szCard.querySelector('.set-label').textContent = tr.cSize + ' (' + st.lockSize + 'px)';
saveState();
};
szCard.appendChild(szRng);
sub.appendChild(szCard);
        addCard(sub, tr.cColor, [
          { text: tr.cW, fn: () => { $('lockH').style.color = '#ffffff'; $('lockM').style.color = '#ffffff'; render(); } },
          { text: tr.cWR, fn: () => { $('lockH').style.color = '#ffffff'; $('lockM').style.color = '#ef4444'; render(); } },
          { text: tr.cPG, fn: () => { $('lockH').style.color = '#a855f7'; $('lockM').style.color = '#22c55e'; render(); } },
          { text: tr.cYP, fn: () => { $('lockH').style.color = '#facc15'; $('lockM').style.color = '#a855f7'; render(); } }
        ]);
addCard(sub, tr.alignW, [
{ text: tr.left, fn: () => { clockBox.style.alignItems = 'flex-start'; clockBox.style.textAlign = 'left'; render(); } },
{ text: tr.center, fn: () => { clockBox.style.alignItems = 'center'; clockBox.style.textAlign = 'center'; render(); } },
{ text: tr.right, fn: () => { clockBox.style.alignItems = 'flex-end'; clockBox.style.textAlign = 'right'; render(); } }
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
{ text: tr.fast, fn: () => { st.speed = 0.6; document.documentElement.style.setProperty('--anim-speed', 0.6); saveState(); } },
{ text: tr.std, fn: () => { st.speed = 1; document.documentElement.style.setProperty('--anim-speed', 1); saveState(); } },
{ text: tr.slow, fn: () => { st.speed = 2.2; document.documentElement.style.setProperty('--anim-speed', 2.2); saveState(); } }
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
const hero = mk('div', 'set-card');
hero.style.textAlign = 'center'; hero.style.padding = '20px 14px';
const title = mk('div', '', 'HyperFluxOS 1');
Object.assign(title.style, { fontSize: '24px', fontWeight: '800', background: 'linear-gradient(135deg,#ef4444,#a855f7)', webkitBackgroundClip: 'text', webkitTextFillColor: 'transparent' });
const ver = mk('div', '', 'Web Edition • v1.3');
ver.style.fontSize = '12px'; ver.style.opacity = '0.65'; ver.style.marginTop = '4px';
hero.append(title, ver);
sub.appendChild(hero);
const links = mk('div', 'set-card');
links.style.display = 'flex'; links.style.flexDirection = 'column'; links.style.gap = '10px';
links.appendChild(mk('span', 'set-label', tr.author));
const mkLink = (txt, href, bg, col) => {
const a = mk('a');
a.href = href; a.target = '_blank';
Object.assign(a.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 14px', borderRadius: '12px', background: bg, color: col, textDecoration: 'none', fontWeight: '700' });
a.append(mk('span', '', txt), mk('span', '', '↗'));
return a;
};
links.append(
mkLink('Telegram: @you_unterstand', 'https://t.me/you_unterstand', 'rgba(59,130,246,0.15)', '#3b82f6'),
mkLink('TikTok: @lithuim_tech', 'https://www.tiktok.com/@lithuim_tech?_r=1&_t=ZS-9BlP1VTDtrR', 'rgba(239,68,68,0.15)', '#ef4444')
);
sub.appendChild(links);
addCard(sub, tr.restore, [
{ text: tr.resetBtn, danger: true, full: true, fn: () => { localStorage.removeItem('hyperflux_save_v8'); location.reload(); } }
]);
}
});
}
$('wallpaperInput').onchange = (e) => {
const f = e.target.files.item(0); if (!f) return;
const r = new FileReader();
r.onload = (ev) => {
st.wallMode = 'image';
wall.style.backgroundImage = 'url(' + ev.target.result + ')';
stripes.style.display = 'none';
orbsWrap.style.display = 'none';
saveState();
};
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
if (dy > 8) {
if (!gestMoved) { gestMoved = true; freezeCurrentFrame(activeWin.el); }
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
activeWin.el.style.transition = 'none';
activeWin.el.style.transform = 'none';
activeWin.el.style.top = (br.top - pr.top - phone.clientTop) + 'px';
activeWin.el.style.left = (br.left - pr.left - phone.clientLeft) + 'px';
activeWin.el.style.width = br.width + 'px';
activeWin.el.style.height = br.height + 'px';
void activeWin.el.offsetWidth;
}
activeWin.el.style.transition = '';
if (dy > 18 || !gestMoved) {
closeWin(gestMoved);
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
$('navHome').onclick = $('navBack').onclick = () => { closeWin(false); foldOv.classList.remove('active'); };
foldOv.onclick = (e) => { if (e.target === foldOv) foldOv.classList.remove('active'); };
phone.classList.add('is-locked');
function getClockToWidgetDelta(wEl) {
const prevT = clockBox.style.transition;
clockBox.style.transition = 'none';
clockBox.style.transform = 'none';
clockBox.classList.remove('unlocked', 'in-aod');
clockBox.classList.toggle('vertical', st.widgetVert);
clockBox.style.transformOrigin = 'center center';
const timeEl = $('lockTime');
const cRect = timeEl.getBoundingClientRect();
const wTimeEl = wEl.querySelector('.widget-clock-time') || wEl;
const wRect = wTimeEl.getBoundingClientRect();
const scaleFactor = phone.classList.contains('is-locked') ? 1.1 : 1;
const pRect = phone.getBoundingClientRect();
const pCenterX = pRect.left + pRect.width / 2;
const pCenterY = pRect.top + pRect.height / 2;
const trueWX = pCenterX + ((wRect.left + wRect.width / 2) - pCenterX) / scaleFactor;
const trueWY = pCenterY + ((wRect.top + wRect.height / 2) - pCenterY) / scaleFactor;
const boxRect = clockBox.getBoundingClientRect();
const boxCenterX = boxRect.left + boxRect.width / 2;
const boxCenterY = boxRect.top + boxRect.height / 2;
const offsetInBoxX = (cRect.left + cRect.width / 2) - boxCenterX;
const offsetInBoxY = (cRect.top + cRect.height / 2) - boxCenterY;
const targetFont = st.widgetVert ? 84 : 64;
const scale = targetFont / st.lockSize;
const dx = trueWX - (boxCenterX + offsetInBoxX * scale);
const dy = trueWY - (boxCenterY + offsetInBoxY * scale);
void clockBox.offsetWidth;
clockBox.style.transition = prevT;
return { dx, dy, scale };
}
$('fpUnlock').onclick = () => {
const wEl = $('deskClockWidget');
const wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
phone.classList.remove('state-lock', 'state-aod');
phone.classList.add('state-home');
if (wEl && wPage === st.curPage) {
const { dx, dy, scale } = getClockToWidgetDelta(wEl);
wEl.style.transition = 'none';
wEl.style.opacity = '0';
lockScr.classList.add('unlocked');
phone.classList.remove('is-locked');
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
}
};
let pT = null, pL = false, pDown = false;
const pBtn = $('hwPowerBtn');
pBtn.addEventListener('pointerdown', (e) => {
if (e.pointerType === 'mouse' && e.button !== 0) return;
e.preventDefault();
pDown = true;
pL = false;
pBtn.setPointerCapture(e.pointerId);
pT = setTimeout(() => {
if (!pDown) return;
pL = true;
if (st.pwr !== 'off') pwrMenu.classList.add('active');
}, 650);
});
const cancelPowerHold = () => { pDown = false; clearTimeout(pT); };
pBtn.addEventListener('pointercancel', cancelPowerHold);
pBtn.addEventListener('pointerup', (e) => {
if (!pDown) return;
e.preventDefault();
pDown = false;
clearTimeout(pT);
if (pL) return;
if (st.pwr === 'off') {
boot();
} else if (st.pwr === 'on') {
const wasUnlocked = !phone.classList.contains('is-locked');
const wEl = $('deskClockWidget');
const wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
st.pwr = 'aod';
aodScr.classList.add('active');
lockScr.classList.remove('unlocked');
phone.classList.remove('state-home', 'state-lock');
phone.classList.add('state-aod');
if (wasUnlocked && wEl && wPage === st.curPage && !activeWin) {
const { dx, dy, scale } = getClockToWidgetDelta(wEl);
clockBox.style.transition = 'none';
clockBox.classList.remove('unlocked', 'in-aod');
clockBox.classList.toggle('vertical', st.widgetVert);
clockBox.style.opacity = '1';
clockBox.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')';
void clockBox.offsetWidth;
clockBox.style.transition = '';
clockBox.classList.toggle('vertical', st.lockVert);
clockBox.classList.add('in-aod');
clockBox.style.transform = '';
} else {
clockBox.style.opacity = '';
clockBox.style.transform = '';
clockBox.classList.remove('unlocked');
clockBox.classList.add('in-aod');
}
phone.classList.add('is-locked');
} else {
st.pwr = 'on';
aodScr.classList.remove('active');
clockBox.classList.remove('in-aod');
phone.classList.remove('state-aod', 'state-home');
phone.classList.add('state-lock');
}
});
aodScr.onclick = () => {
st.pwr = 'on';
aodScr.classList.remove('active');
clockBox.classList.remove('in-aod');
phone.classList.remove('state-aod', 'state-home');
phone.classList.add('state-lock');
};
const boot = () => {
st.pwr = 'on';
bootLogo.style.opacity = '1';
setTimeout(() => {
bootLogo.style.opacity = '0';
offScr.classList.remove('active');
lockScr.classList.remove('unlocked');
clockBox.style.opacity = '';
clockBox.style.transform = '';
clockBox.classList.remove('unlocked', 'in-aod');
phone.classList.add('is-locked');
phone.classList.remove('state-aod', 'state-home');
phone.classList.add('state-lock');
}, 1500);
};
  $('btnPowerCancel').onclick = () => pwrMenu.classList.remove('active');
  $('btnPowerOff').onclick = () => { pwrMenu.classList.remove('active'); st.pwr = 'off'; offScr.classList.add('active'); };
  $('btnReboot').onclick = () => { pwrMenu.classList.remove('active'); st.pwr = 'off'; offScr.classList.add('active'); setTimeout(boot, 900); };
loadState();
render();
});