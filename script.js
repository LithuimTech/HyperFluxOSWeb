document.addEventListener('DOMContentLoaded', () => {
  const s = (d) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2">${d}</svg>`;
  const APPS = new Map([
    ['settings', { name: 'Настройки', bg: 'linear-gradient(135deg,#64748b,#334155)', icon: s('<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>') }],
    ['notes', { name: 'Заметки', bg: 'linear-gradient(135deg,#f59e0b,#d97706)', icon: s('<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>') }],
    ['gallery', { name: 'Фото', bg: 'linear-gradient(135deg,#ec4899,#be185d)', icon: s('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>') }],
    ['camera', { name: 'Камера', bg: 'linear-gradient(135deg,#334155,#0f172a)', icon: s('<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>') }],
    ['weather', { name: 'Погода', bg: 'linear-gradient(135deg,#38bdf8,#0284c7)', icon: s('<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2"/>') }],
    ['files', { name: 'Файлы', bg: 'linear-gradient(135deg,#eab308,#ca8a04)', icon: s('<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>') }],
    ['maps', { name: 'Карты', bg: 'linear-gradient(135deg,#14b8a6,#0f766e)', icon: s('<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>') }],
    ['store', { name: 'Маркет', bg: 'linear-gradient(135deg,#f43f5e,#be123c)', icon: s('<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>') }],
    ['games', { name: 'Игры', bg: 'linear-gradient(135deg,#7c3aed,#4c1d95)', icon: s('<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>') }],
    ['video', { name: 'Видео', bg: 'linear-gradient(135deg,#dc2626,#991b1b)', icon: s('<polygon points="5 3 19 12 5 21 5 3"/>') }],
    ['wallet', { name: 'Кошелёк', bg: 'linear-gradient(135deg,#059669,#065f46)', icon: s('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2"/>') }],
    ['compass', { name: 'Компас', bg: 'linear-gradient(135deg,#ea580c,#9a3412)', icon: s('<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>') }],
    ['phone', { name: 'Телефон', bg: 'linear-gradient(135deg,#22c55e,#15803d)', icon: s('<path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.11 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>') }],
    ['messages', { name: 'Сообщения', bg: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', icon: s('<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>') }],
    ['browser', { name: 'Браузер', bg: 'linear-gradient(135deg,#06b6d4,#0e7490)', icon: s('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>') }],
    ['calc', { name: 'Калькулятор', bg: 'linear-gradient(135deg,#10b981,#047857)', icon: s('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>') }],
    ['music', { name: 'Музыка', bg: 'linear-gradient(135deg,#8b5cf6,#6d28d9)', icon: s('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>') }],
    ['clock', { name: 'Часы', bg: 'linear-gradient(135deg,#ef4444,#b91c1c)', icon: s('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>') }]
  ]);

  const st = {
    pages: [
      [
        { type: 'app', key: 'settings' }, { type: 'app', key: 'notes' }, { type: 'app', key: 'gallery' }, { type: 'app', key: 'camera' },
        { type: 'app', key: 'weather' }, { type: 'app', key: 'files' }, { type: 'app', key: 'maps' }, { type: 'app', key: 'store' },
        { type: 'folder', id: 'f1', name: 'Инструменты', apps: ['calc', 'music', 'clock'] }
      ],
      [
        { type: 'app', key: 'games' }, { type: 'app', key: 'video' }, { type: 'app', key: 'wallet' }, { type: 'app', key: 'compass' }
      ]
    ],
    curPage: 0,
    dock: ['phone', 'messages', 'browser'],
    sizes: new Map(), speed: 1, dark: false, pwr: 'on'
  };

  const $ = (id) => document.getElementById(id);
  const phone = $('phone'), viewport = $('desktopViewport'), track = $('desktopTrack'), dots = $('pageDots'), dock = $('dock'), wall = $('wallpaper'), winLayer = $('windowsLayer');
  const foldOv = $('folderOverlay'), foldGrid = $('folderGrid'), tileMenu = $('tileMenu'), lockScr = $('lockScreen'), aodScr = $('aodScreen'), clockBox = $('lockClockBox');
  const pwrMenu = $('powerMenu'), offScr = $('offScreen'), bootLogo = $('bootLogo'), gestZone = $('gestureZone'), gestPill = $('gesturePill'), stBar = $('statusBar');
  let activeWin = null, lpTimer = null, resizeKey = null, activeFolder = null, dragData = null;
  function saveState() {
    const data = {
      pages: st.pages,
      dock: st.dock,
      sizes: Array.from(st.sizes.entries()),
      speed: st.speed,
      dark: st.dark,
      radius: st.radius || '18%',
      wallBg: wall.style.background,
      wallImg: wall.style.backgroundImage,
      lockHCol: $('lockH').style.color,
      lockMCol: $('lockM').style.color,
      lockAlign: clockBox.style.alignItems,
      lockWeight: $('lockTime').style.fontWeight,
      navType: gestZone.style.display
    };
    try { localStorage.setItem('hyperflux_save', JSON.stringify(data)); } catch (e) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem('hyperflux_save');
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.pages) st.pages = d.pages;
      if (d.dock) st.dock = d.dock;
      if (d.sizes) st.sizes = new Map(d.sizes);
      if (d.speed) { st.speed = d.speed; document.documentElement.style.setProperty('--anim-speed', st.speed); }
      if (d.dark) { st.dark = true; document.body.classList.add('dark-theme'); }
      if (d.radius) { st.radius = d.radius; document.documentElement.style.setProperty('--icon-radius', st.radius); }
      if (d.wallBg) wall.style.background = d.wallBg;
      if (d.wallImg) wall.style.backgroundImage = d.wallImg;
      if (d.lockHCol) $('lockH').style.color = d.lockHCol;
      if (d.lockMCol) $('lockM').style.color = d.lockMCol;
      if (d.lockAlign) clockBox.style.alignItems = d.lockAlign;
      if (d.lockWeight) $('lockTime').style.fontWeight = d.lockWeight;
      if (d.navType === 'none') { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; }
    } catch (e) {}
  }


const updTime = () => {
    const d = new Date(), h = String(d.getHours()).padStart(2, '0'), m = String(d.getMinutes()).padStart(2, '0');
    $('statusClock').textContent = `${h}:${m}`;
    $('lockH').textContent = h;
    $('lockM').textContent = m;
  };
  setInterval(updTime, 1000); updTime();

  function render() {
    track.innerHTML = '';
    dots.innerHTML = '';
    st.pages.forEach((items, pIdx) => {
      const page = document.createElement('div');
      page.className = 'desktop-page';
      items.forEach((item, idx) => {
        const el = document.createElement('div');
        el.draggable = true;
        if (item.type === 'app') {
          const a = APPS.get(item.key);
          el.className = `app-tile size-${st.sizes.get(item.key) || '1x1'}`;
          el.innerHTML = `<div class="tile-box" style="background:${a.bg}">${a.icon}</div><span class="tile-label">${a.name}</span>`;
          bindTile(el, item.key, true, false);
        } else {
          el.className = 'app-tile';
          el.id = `folder_${item.id}`;
          el.innerHTML = `<div class="folder-box">${item.apps.slice(0, 4).map(k => `<div class="mini-app" style="background:${APPS.get(k).bg}">${APPS.get(k).icon}</div>`).join('')}</div><span class="tile-label">${item.name}</span>`;
          el.onclick = () => openFolderModal(item);
        }
        bindDragDrop(el, pIdx, idx);
        page.appendChild(el);
      });
      track.appendChild(page);

      const dot = document.createElement('div');
      dot.className = `page-dot ${pIdx === st.curPage ? 'active' : ''}`;
      dot.onclick = () => goPage(pIdx);
      dots.appendChild(dot);
    });

    dock.innerHTML = '';
    st.dock.forEach(k => {
      const a = APPS.get(k), el = document.createElement('div');
      el.className = 'app-tile';
      el.innerHTML = `<div class="tile-box" style="background:${a.bg}">${a.icon}</div>`;
      bindTile(el, k, false, false);
      dock.appendChild(el);
    });
  }
  function goPage(p) {
    st.curPage = Math.max(0, Math.min(st.pages.length - 1, p));
    track.style.transform = `translateX(-${st.curPage * 50}%)`;
    dots.querySelectorAll('.page-dot').forEach((d, i) => d.classList.toggle('active', i === st.curPage));
  }

  function openFolderModal(folder) {
    activeFolder = folder;
    $('folderModal').querySelector('.folder-title').textContent = folder.name;
    foldGrid.innerHTML = '';
    folder.apps.forEach((k, idx) => {
      const a = APPS.get(k), el = document.createElement('div');
      el.className = 'app-tile';
      el.draggable = true;
      el.innerHTML = `<div class="tile-box" style="background:${a.bg}">${a.icon}</div><span class="tile-label">${a.name}</span>`;
      el.onclick = () => openApp(k, el, true);

      el.addEventListener('dragstart', () => {
        dragData = { fromFolder: folder, idx, key: k };
        el.classList.add('dragging');
      });
      el.addEventListener('dragend', () => {
        dragData = null;
        el.classList.remove('dragging');
      });
      foldGrid.appendChild(el);
    });
    foldOv.classList.add('active');
  }

  const fModal = $('folderModal');
  fModal.addEventListener('dragover', (e) => e.stopPropagation());
  foldOv.addEventListener('dragover', (e) => e.preventDefault());
  foldOv.addEventListener('drop', (e) => {
    e.preventDefault();
    if (!dragData || !dragData.fromFolder) return;
    const { fromFolder, idx, key } = dragData;

    fromFolder.apps.splice(idx, 1);
    st.pages[st.curPage].push({ type: 'app', key });

    if (fromFolder.apps.length <= 1) {
      st.pages.forEach(page => {
        const fIdx = page.indexOf(fromFolder);
        if (fIdx > -1) {
          if (fromFolder.apps.length === 1) {
            page[fIdx] = { type: 'app', key: fromFolder.apps[0] };
          } else {
            page.splice(fIdx, 1);
          }
        }
      });
    }

    foldOv.classList.remove('active');

    render();
  });

  function bindDragDrop(el, pIdx, idx) {
    el.addEventListener('dragstart', () => { clearTimeout(lpTimer); dragData = { pIdx, idx }; el.classList.add('dragging'); });
    el.addEventListener('dragend', () => { dragData = null; el.classList.remove('dragging'); document.querySelectorAll('.drop-hover').forEach(x => x.classList.remove('drop-hover')); });
    el.addEventListener('dragover', (e) => { e.preventDefault(); if (dragData && (dragData.pIdx !== pIdx || dragData.idx !== idx)) el.classList.add('drop-hover'); });
    el.addEventListener('dragleave', () => el.classList.remove('drop-hover'));
    el.addEventListener('drop', (e) => {
      e.preventDefault(); el.classList.remove('drop-hover');
      if (!dragData || (dragData.pIdx === pIdx && dragData.idx === idx)) return;
      const srcList = st.pages[dragData.pIdx], dstList = st.pages[pIdx];
      const moving = srcList[dragData.idx], target = dstList[idx];

      if (moving.type === 'app' && target.type === 'app') {
        dstList[idx] = { type: 'folder', id: 'f' + Date.now(), name: 'Папка', apps: [target.key, moving.key] };
        srcList.splice(dragData.idx, 1);
      } else if (moving.type === 'app' && target.type === 'folder') {
        target.apps.push(moving.key);
        srcList.splice(dragData.idx, 1);
      } else {
        [srcList[dragData.idx], dstList[idx]] = [target, moving];
      }
      render();
    });
  }

  let vpX = 0;
  viewport.addEventListener('pointerdown', (e) => { vpX = e.clientX; });
  viewport.addEventListener('pointerup', (e) => {
    if (dragData) return;
    const dx = e.clientX - vpX;
    if (dx < -45) goPage(st.curPage + 1);
    else if (dx > 45) goPage(st.curPage - 1);
  });

  const cc = $('controlCenter');
  stBar.onclick = () => cc.classList.add('open');
  let sbY = 0;
  stBar.addEventListener('pointerdown', (e) => { sbY = e.clientY; });
  stBar.addEventListener('pointerup', (e) => { if (e.clientY - sbY > 10) cc.classList.add('open'); });
  $('ccCloseHandle').onclick = () => cc.classList.remove('open');
  cc.onclick = (e) => { if (e.target === cc) cc.classList.remove('open'); };
  cc.querySelectorAll('.cc-tile').forEach(t => t.onclick = () => {
    t.classList.toggle('active');
    t.querySelector('small').textContent = t.classList.contains('active') ? 'Вкл.' : 'Выкл.';
  });
  $('ccBright').oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;

    function bindTile(el, k, canResize) {
    let moved = false;
    el.addEventListener('pointerdown', () => {
      moved = false; if (!canResize) return;
      lpTimer = setTimeout(() => {
        resizeKey = k;
        const r = el.getBoundingClientRect(), pr = phone.getBoundingClientRect();
        tileMenu.style.top = Math.min(r.bottom - pr.top + 6, 600) + 'px';
        tileMenu.style.left = Math.min(r.left - pr.left, 170) + 'px';
        tileMenu.classList.add('show');
      }, 480);
    });
    el.addEventListener('pointerup', () => clearTimeout(lpTimer));
    el.addEventListener('click', () => {
      if (tileMenu.classList.contains('show')) return tileMenu.classList.remove('show');
      if (!moved) openApp(k, el);
    });
  }

  tileMenu.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (resizeKey) { st.sizes.set(resizeKey, b.dataset.size); render(); }
    tileMenu.classList.remove('show');
  });

  function getExactRect(tile) {
    const box = tile.querySelector('.tile-box, .folder-box');
    const inFolder = tile.closest('.folder-modal');
    if (inFolder) {
      const br = box.getBoundingClientRect();
      const pr = phone.getBoundingClientRect();
      return {
        top: (br.top - pr.top) + 'px',
        left: (br.left - pr.left) + 'px',
        width: br.width + 'px',
        height: br.height + 'px',
        borderRadius: getComputedStyle(box).borderRadius
      };
    }
    const isDock = tile.parentElement === dock;
    const pageOffset = isDock ? 0 : st.curPage * viewport.offsetWidth;
    const left = (isDock ? dock.offsetLeft : viewport.offsetLeft) + tile.offsetLeft + box.offsetLeft - pageOffset;
    const top = (isDock ? dock.offsetTop : viewport.offsetTop) + tile.offsetTop + box.offsetTop;
    return {
      top: top + 'px',
      left: left + 'px',
      width: box.offsetWidth + 'px',
      height: box.offsetHeight + 'px',
      borderRadius: getComputedStyle(box).borderRadius
    };
  }

  function openApp(k, tile, inFolder) {
    const a = APPS.get(k);
    const rect = getExactRect(tile);
    tile.classList.add('hidden-tile');

    let win = tile._winEl;
    if (win) {
      clearTimeout(tile._closeTimer);
      const cur = win.getBoundingClientRect();
      const pr = phone.getBoundingClientRect();
      Object.assign(win.style, {
        transition: 'none',
        top: (cur.top - pr.top) + 'px',
        left: (cur.left - pr.left) + 'px',
        width: cur.width + 'px',
        height: cur.height + 'px',
        zIndex: '32'
      });
      void win.offsetWidth;
    } else {
      win = document.createElement('div');
      win.className = 'win-instance';
      Object.assign(win.style, {
        transition: 'none',
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        borderRadius: rect.borderRadius,
        zIndex: '32'
      });
      win.innerHTML = `<div class="win-morph-cover" style="background:${a.bg}">${a.icon}</div><div class="win-header"><span>${a.name}</span></div><div class="win-body">${getBody(k)}</div>`;
      winLayer.appendChild(win);
      tile._winEl = win;
      void win.offsetWidth;
      if (k === 'settings') initSettings(win);
    }

    win.classList.remove('closing');

    Object.assign(win.style, {
      transition: '',
      top: '0px',
      left: '0px',
      width: '100%',
      height: '100%',
      borderRadius: '20px'
    });
    win.querySelector('.win-morph-cover').style.opacity = '0';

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

    const cur = el.getBoundingClientRect();
    const pr = phone.getBoundingClientRect();
    Object.assign(el.style, {
      transition: 'none',
      top: (cur.top - pr.top) + 'px',
      left: (cur.left - pr.left) + 'px',
      width: cur.width + 'px',
      height: cur.height + 'px',
      transform: 'scale(1)'
    });
    void el.offsetWidth;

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
      borderRadius: rect.borderRadius
    });
    el.querySelector('.win-morph-cover').style.opacity = '1';

    tile._closeTimer = setTimeout(() => {
      tile.classList.remove('hidden-tile');
      el.remove();
      tile._winEl = null;
    }, 460 * st.speed);
  }

  function setContrast(inApp) {
    const dark = inApp && !st.dark;
    stBar.classList.toggle('dark-text', dark);
    gestPill.style.background = dark ? '#18181b' : 'rgba(255,255,255,0.85)';
  }

  function getBody(k) {
    if (k === 'settings') return `<div id="sRoot" class="set-list"><div class="set-item" data-s="disp"><div class="set-item-left"><div class="set-icon" style="background:#f59e0b">${APPS.get('gallery').icon}</div><span>Экран и яркость</span></div><span>›</span></div><div class="set-item" data-s="style"><div class="set-item-left"><div class="set-icon" style="background:#ec4899">${APPS.get('notes').icon}</div><span>Обои и стиль</span></div><span>›</span></div><div class="set-item" data-s="anim"><div class="set-item-left"><div class="set-icon" style="background:#3b82f6">${APPS.get('clock').icon}</div><span>Анимации и навигация</span></div><span>›</span></div><div class="set-item" data-s="about"><div class="set-item-left"><div class="set-icon" style="background:#10b981">${APPS.get('phone').icon}</div><span>О телефоне</span></div><span>›</span></div></div><div id="sSub" style="display:none"></div>`;
    if (k === 'notes') return '<textarea style="width:100%;height:300px;background:transparent;border:none;color:inherit;outline:none;font-size:15px" placeholder="Заметка..."></textarea>';
    return `<p style="opacity:.65">Приложение «${APPS.get(k).name}» работает.</p>`;
  }

  function initSettings(win) {
    const root = win.querySelector('#sRoot'), sub = win.querySelector('#sSub'), hdr = win.querySelector('.win-header');
    root.querySelectorAll('.set-item').forEach(it => it.onclick = () => {
      const t = it.dataset.s; root.style.display = 'none'; sub.style.display = 'block';
      hdr.innerHTML = `<button class="win-back" id="sbBack">‹</button><span>${it.innerText.replace('›', '')}</span>`;
      hdr.querySelector('#sbBack').onclick = () => { sub.style.display = 'none'; root.style.display = 'flex'; hdr.innerHTML = '<span>Настройки</span>'; };
      if (t === 'disp') {
        sub.innerHTML = `<div class="set-card"><span class="set-label">Тема</span><div class="chip-row"><button class="chip ${!st.dark ? 'active' : ''}" id="tL">Светлая</button><button class="chip ${st.dark ? 'active' : ''}" id="tD">Тёмная</button></div></div><div class="set-card"><span class="set-label">Яркость</span><input type="range" min="0" max="75" value="0" id="bRng"></div>`;
        sub.querySelector('#tL').onclick = () => { st.dark = false; document.body.classList.remove('dark-theme'); setContrast(true); };
        sub.querySelector('#tD').onclick = () => { st.dark = true; document.body.classList.add('dark-theme'); setContrast(true); };
        sub.querySelector('#bRng').oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
      } else if (t === 'style') {
        sub.innerHTML = `
          <div class="set-card"><span class="set-label">Свои обои</span><button class="chip active" style="width:100%" id="pWall">Загрузить фото</button></div>
          <div class="set-card"><span class="set-label">Игровые обои (Сток)</span>
            <div class="chip-row">
              <button class="chip" data-wall="linear-gradient(125deg, #f8fafc 0%, #f8fafc 46%, #ef4444 46.2%, #ef4444 50%, #f8fafc 50.2%, #f8fafc 53%, #dc2626 53.2%, #dc2626 55.5%, #e2e8f0 55.7%, #e2e8f0 100%)">Белый / Красный</button>
              <button class="chip" data-wall="linear-gradient(125deg, #3b0764 0%, #3b0764 46%, #22c55e 46.2%, #22c55e 50%, #3b0764 50.2%, #3b0764 53%, #16a34a 53.2%, #16a34a 55.5%, #2e1065 55.7%, #2e1065 100%)">Фиолет / Зелёный</button>
              <button class="chip" data-wall="linear-gradient(125deg, #facc15 0%, #facc15 46%, #7e22ce 46.2%, #7e22ce 50%, #facc15 50.2%, #facc15 53%, #6b21a8 53.2%, #6b21a8 55.5%, #eab308 55.7%, #eab308 100%)">Жёлтый / Фиолет</button>
            </div>
          </div>
          <div class="set-card"><span class="set-label">Цвет часов (Один или Два)</span>
            <div class="chip-row">
              <button class="chip" data-c="#ffffff,#ffffff">Белый</button>
              <button class="chip" data-c="#ffffff,#ef4444">Белый + Красный</button>
              <button class="chip" data-c="#a855f7,#22c55e">Фиолет + Зелёный</button>
              <button class="chip" data-c="#facc15,#a855f7">Жёлтый + Фиолет</button>
            </div>
          </div>
          <div class="set-card"><span class="set-label">Положение часов блокировки</span><div class="chip-row"><button class="chip" data-a="flex-start">Слева</button><button class="chip" data-a="center">Центр</button><button class="chip" data-a="flex-end">Справа</button></div></div>
          <div class="set-card"><span class="set-label">Шрифт часов</span><div class="chip-row"><button class="chip" data-w="200">Тонкий</button><button class="chip" data-w="700">Жирный</button></div></div>
          <div class="set-card"><span class="set-label">Форма иконок</span>
            <div class="chip-row">
              <button class="chip" data-rad="18%">Квадрат (Сток)</button>
              <button class="chip" data-rad="28%">Скруглённые</button>
              <button class="chip" data-rad="50%">Круглые</button>
            </div>
          </div>

        `;
        sub.querySelector('#pWall').onclick = () => $('wallpaperInput').click();
        sub.querySelectorAll('[data-wall]').forEach(b => b.onclick = () => {
          wall.style.backgroundImage = 'none';
          wall.style.background = b.dataset.wall;
        });
        sub.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
          const [c1, c2] = b.dataset.c.split(',');
          $('lockH').style.color = c1;
          $('lockM').style.color = c2;
        });
        sub.querySelectorAll('[data-a]').forEach(b => b.onclick = () => $('lockClockBox').style.alignItems = b.dataset.a);
        sub.querySelectorAll('[data-w]').forEach(b => b.onclick = () => $('lockTime').style.fontWeight = b.dataset.w);
        sub.querySelectorAll('[data-rad]').forEach(b => b.onclick = () => {
          st.radius = b.dataset.rad;
          document.documentElement.style.setProperty('--icon-radius', st.radius);
          saveState();
        });

      } else if (t === 'anim') {
        sub.innerHTML = `<div class="set-card"><span class="set-label">Скорость анимаций</span><div class="chip-row"><button class="chip" data-sp="0.6">Быстро</button><button class="chip" data-sp="1">Стандарт</button><button class="chip" data-sp="2.2">Медленно</button></div></div><div class="set-card"><span class="set-label">Навигация</span><div class="chip-row"><button class="chip" id="nG">Жесты</button><button class="chip" id="nB">3 кнопки</button></div></div>`;
        sub.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { st.speed = parseFloat(b.dataset.sp); document.documentElement.style.setProperty('--anim-speed', st.speed); });
        sub.querySelector('#nG').onclick = () => { gestZone.style.display = 'flex'; $('navButtons').style.display = 'none'; };
        sub.querySelector('#nB').onclick = () => { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; };
           } else if (t === 'about') {
        sub.innerHTML = `
          <div class="set-card" style="text-align:center; padding:22px 16px;">
            <div style="font-size:24px; font-weight:800; letter-spacing:1px; background:linear-gradient(135deg,#ef4444,#a855f7); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">HyperFluxOS 1</div>
            <div style="font-size:12px; opacity:0.6; margin-top:4px;">Web Edition • Parallel Interrupt Engine</div>
          </div>
          <div class="set-card" style="display:flex; flex-direction:column; gap:10px; font-size:13px;">
            <div style="display:flex; justify-content:space-between;"><span style="opacity:0.65;">Версия ОС</span><strong>1.0.0 Stable</strong></div>
            <div style="display:flex; justify-content:space-between;"><span style="opacity:0.65;">Процессор</span><strong>Snapdragon 8 Elite</strong></div>
            <div style="display:flex; justify-content:space-between;"><span style="opacity:0.65;">Память</span><strong>16 ГБ / 512 ГБ</strong></div>
          </div>
          <div class="set-card" style="display:flex; flex-direction:column; gap:8px; font-size:13px;">
            <span class="set-label" style="margin-bottom:2px;">Разработчик</span>
            <a href="https://www.tiktok.com/@lithuim_tech?_r=1&_t=ZS-9BlP1VTDtrR" target="_blank" style="color:#3b82f6; text-decoration:none; font-weight:600;">TikTok: @lithuim_tech ↗</a>
            <a href="https://t.me/you_unterstand" target="_blank" style="color:#3b82f6; text-decoration:none; font-weight:600;">Telegram: @you_unterstand ↗</a>
          </div>
        `;
      }
    });
  }

  $('wallpaperInput').onchange = (e) => {
    const f = e.target.files.item(0); if (!f) return;
    const r = new FileReader(); r.onload = (ev) => wall.style.backgroundImage = `url(${ev.target.result})`; r.readAsDataURL(f);
  };

  $('navHome').onclick = $('navBack').onclick = () => { closeWin(); foldOv.classList.remove('active'); };
  foldOv.onclick = (e) => { if (e.target === foldOv) foldOv.classList.remove('active'); };
  phone.classList.add('is-locked');

  $('fpUnlock').onclick = () => {
    lockScr.classList.add('unlocked');
    clockBox.classList.add('unlocked');
    phone.classList.remove('is-locked');
  };
  let sy = 0, drag = false;
  const onGestStart = (y) => {
    sy = y;
    drag = true;
    if (activeWin) activeWin.el.style.transition = 'none';
  };
  const onGestMove = (y) => {
    if (!drag || !activeWin) return;
    const dy = sy - y;
    if (dy > 0) {
      activeWin.el.style.transform = `translateY(${-dy * 0.45}px) scale(${Math.max(0.65, 1 - dy / 500)})`;
      activeWin.el.style.borderRadius = '30px';
    }
  };
  const onGestEnd = (y) => {
    if (!drag) return;
    drag = false;
    const dy = sy - y;
    if (activeWin) {
      activeWin.el.style.transition = '';
      if (dy > 20 || Math.abs(dy) < 6) closeWin();
      else activeWin.el.style.transform = 'scale(1)';
    } else {
      foldOv.classList.remove('active');
    }
  };

  // Для телефона (сенсорный экран)
  gestZone.addEventListener('touchstart', (e) => { e.preventDefault(); onGestStart(e.touches.clientY); }, { passive: false });
  gestZone.addEventListener('touchmove', (e) => { e.preventDefault(); onGestMove(e.touches.clientY); }, { passive: false });
  gestZone.addEventListener('touchend', (e) => { e.preventDefault(); onGestEnd(e.changedTouches.clientY); }, { passive: false });

  // Для ПК (строго при нажатой ЛКМ e.buttons === 1)
  gestZone.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    gestZone.setPointerCapture(e.pointerId);
    onGestStart(e.clientY);
  });
  gestZone.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !drag) return;
    if (e.buttons !== 1) return onGestEnd(e.clientY);
    onGestMove(e.clientY);
  });
  gestZone.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse') return;
    onGestEnd(e.clientY);
  });
  gestZone.addEventListener('pointercancel', () => { drag = false; });

  let pT = null, pL = false;
  $('hwPowerBtn').addEventListener('pointerdown', () => {
    pL = false;
    pT = setTimeout(() => {
      pL = true;
      if (st.pwr !== 'off') pwrMenu.classList.add('active');
    }, 550);
  });

  $('hwPowerBtn').addEventListener('pointerup', () => {
    clearTimeout(pT);
    if (pL) return;
    if (st.pwr === 'off') {
      boot();
    } else if (st.pwr === 'on') {
      st.pwr = 'aod';
      aodScr.classList.add('active');
      lockScr.classList.remove('unlocked');
      clockBox.classList.remove('unlocked');
      clockBox.classList.add('in-aod');
      phone.classList.add('is-locked');
    } else {
      st.pwr = 'on';
      aodScr.classList.remove('active');
      clockBox.classList.remove('in-aod');
    }
  });

  aodScr.onclick = () => {
    st.pwr = 'on';
    aodScr.classList.remove('active');
    clockBox.classList.remove('in-aod');
  };

  const boot = () => {
    st.pwr = 'on';
    bootLogo.style.opacity = '1';
    setTimeout(() => {
      bootLogo.style.opacity = '0';
      offScr.classList.remove('active');
      lockScr.classList.remove('unlocked');
      clockBox.classList.remove('unlocked', 'in-aod');
      phone.classList.add('is-locked');
    }, 1500);
  };

  $('btnPowerCancel').onclick = () => pwrMenu.classList.remove('active');
  $('btnPowerOff').onclick = () => {
    pwrMenu.classList.remove('active');
    st.pwr = 'off';
    offScr.classList.add('active');
  };
  $('btnReboot').onclick = () => {
    pwrMenu.classList.remove('active');
    st.pwr = 'off';
    offScr.classList.add('active');
    setTimeout(boot, 900);
  };


  loadState();
  render();
});
