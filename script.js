document.addEventListener('DOMContentLoaded', () => {
  const s = (d) => `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2">${d}</svg>`;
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

  const makePage = (list) => {
    const arr = Array(28).fill(null);
    list.forEach((it, i) => arr[i] = it);
    return arr;
  };

  const st = {
    pages: [
      makePage([
        { type: 'app', key: 'settings' }, { type: 'app', key: 'notes' }, { type: 'app', key: 'gallery' }, { type: 'app', key: 'camera' },
        { type: 'app', key: 'weather' }, { type: 'app', key: 'files' }, { type: 'app', key: 'maps' }, { type: 'app', key: 'store' },
        { type: 'folder', id: 'f1', name: 'Инструменты', apps: ['calc', 'music', 'clock'] }
      ]),
      makePage([
        { type: 'app', key: 'games' }, { type: 'app', key: 'video' }, { type: 'app', key: 'wallet' }, { type: 'app', key: 'compass' }
      ])
    ],
    curPage: 0,
    dock: ['phone', 'messages', 'browser'],
    sizes: new Map(), speed: 1, dark: false, radius: '18%', pwr: 'on'
  };

  const $ = (id) => document.getElementById(id);
  const phone = $('phone'), viewport = $('desktopViewport'), track = $('desktopTrack'), dots = $('pageDots'), dock = $('dock'), wall = $('wallpaper'), winLayer = $('windowsLayer');
  const foldOv = $('folderOverlay'), foldGrid = $('folderGrid'), tileMenu = $('tileMenu'), lockScr = $('lockScreen'), aodScr = $('aodScreen'), clockBox = $('lockClockBox');
  const pwrMenu = $('powerMenu'), offScr = $('offScreen'), bootLogo = $('bootLogo'), gestZone = $('gestureZone'), gestPill = $('gesturePill'), stBar = $('statusBar');
  let activeWin = null, resizeKey = null, activeFolder = null, ptrDrag = null;

  function saveState() {
    try {
      localStorage.setItem('hyperflux_save', JSON.stringify({
        pages: st.pages, dock: st.dock, sizes: Array.from(st.sizes.entries()),
        speed: st.speed, dark: st.dark, radius: st.radius,
        wallBg: wall.style.background, wallImg: wall.style.backgroundImage,
        lockH: $('lockH').style.color, lockM: $('lockM').style.color,
        lockAlign: clockBox.style.alignItems, lockWeight: $('lockTime').style.fontWeight,
        navBtns: $('navButtons').style.display === 'flex'
      }));
    } catch (e) {}
  }

  function loadState() {
    try {
      const d = JSON.parse(localStorage.getItem('hyperflux_save'));
      if (!d) return;
      if (d.pages) st.pages = d.pages;
      if (d.dock) st.dock = d.dock;
      if (d.sizes) st.sizes = new Map(d.sizes);
      if (d.speed) { st.speed = d.speed; document.documentElement.style.setProperty('--anim-speed', st.speed); }
      if (d.dark) { st.dark = true; document.body.classList.add('dark-theme'); }
      if (d.radius) { st.radius = d.radius; document.documentElement.style.setProperty('--icon-radius', st.radius); }
      if (d.wallBg) wall.style.background = d.wallBg;
      if (d.wallImg) wall.style.backgroundImage = d.wallImg;
      if (d.lockH) $('lockH').style.color = d.lockH;
      if (d.lockM) $('lockM').style.color = d.lockM;
      if (d.lockAlign) clockBox.style.alignItems = d.lockAlign;
      if (d.lockWeight) $('lockTime').style.fontWeight = d.lockWeight;
      if (d.navBtns) { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; }
    } catch (e) {}
  }

  const updTime = () => {
    const d = new Date(), h = String(d.getHours()).padStart(2, '0'), m = String(d.getMinutes()).padStart(2, '0');
    $('statusClock').textContent = `${h}:${m}`;
    $('lockH').textContent = h;
    $('lockM').textContent = m;
  };
  setInterval(updTime, 1000); updTime();

    function sanitizePages() {
    st.pages.forEach(pg => {
      // Убираем старые маркеры и выравниваем длину строго до 20
      const clean = Array(28).fill(null);
      pg.forEach((it, i) => {
        if (i < 28 && it && it !== 'BLOCKED') clean[i] = it;
      });
      // Расставляем маркеры BLOCKED строго под текущие размеры крупных плиток
      clean.forEach((it, i) => {
        if (!it || it === 'BLOCKED' || it.type !== 'app') return;
        let sz = st.sizes.get(it.key) || '1x1';
        const col = i % 4, row = Math.floor(i / 4);
        // Если плитка стоит у самого правого или нижнего края — сбрасываем размер в 1x1, чтобы не вылезала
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
            else if (st.pages[1]) {
              const free2 = st.pages[1].indexOf(null);
              if (free2 > -1) st.pages[1][free2] = displaced;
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
    sanitizePages();
    track.innerHTML = '';
    dots.innerHTML = '';

    st.pages.forEach((items, pIdx) => {
      const page = document.createElement('div');
      page.className = 'desktop-page';

      items.forEach((item, idx) => {
        const slot = document.createElement('div');
        slot.className = 'cell-slot';
        slot.dataset.pidx = pIdx;
        slot.dataset.idx = idx;

        if (item && item !== 'BLOCKED') {
          const el = document.createElement('div');
          if (item.type === 'app') {
            const a = APPS.get(item.key);
            const sz = st.sizes.get(item.key) || '1x1';
            el.className = `app-tile size-${sz}`;
            el.innerHTML = `<div class="tile-box" style="background:${a.bg}">${a.icon}</div><span class="tile-label">${a.name}</span>`;
            setupTileInteraction(el, { type: 'app', key: item.key, pIdx, idx, isDesk: true });
          } else {
            el.className = 'app-tile';
            el.innerHTML = `<div class="folder-box">${item.apps.slice(0, 4).map(k => `<div class="mini-app" style="background:${APPS.get(k).bg}">${APPS.get(k).icon}</div>`).join('')}</div><span class="tile-label">${item.name}</span>`;
            setupTileInteraction(el, { type: 'folder', folder: item, pIdx, idx, isDesk: true });
          }
          slot.appendChild(el);
        }
        page.appendChild(slot);
      });
      track.appendChild(page);

      const dot = document.createElement('div');
      dot.className = `page-dot ${pIdx === st.curPage ? 'active' : ''}`;
      dot.onclick = () => goPage(pIdx);
      dots.appendChild(dot);
    });

    track.style.transform = `translateX(-${st.curPage * 50}%)`;

    dock.innerHTML = '';
    st.dock.forEach((k, idx) => {
      const a = APPS.get(k), el = document.createElement('div');
      el.className = 'app-tile';
      el.dataset.dockidx = idx;
      el.innerHTML = `<div class="tile-box" style="background:${a.bg}">${a.icon}</div>`;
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
          // Показываем меню размера только для обычных плиток на рабочем столе
          if (info.isDesk && info.type === 'app') {
            resizeKey = info.key;
            const r = el.getBoundingClientRect(), pr = phone.getBoundingClientRect();
            tileMenu.style.top = Math.min(r.bottom - pr.top + 6, pr.height - 90) + 'px';
            tileMenu.style.left = Math.min(Math.max(12, r.left - pr.left), pr.width - 190) + 'px';
            tileMenu.classList.add('show');
          }
          // Лёгкий визуальный отклик, что иконка готова к перетаскиванию
          el.style.transform = 'scale(1.08)';
        }, 380);
      }
    });

    el.addEventListener('pointermove', (e) => {
      if (!isPressed) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;

      // Если палец/мышь сдвинулись ДО срабатывания удержания — отменяем таймер (это просто клик или свайп страницы)
      if (!lpTriggered) {
        if (Math.hypot(dx, dy) > 12) clearTimeout(lpTimer);
        return;
      }

      // Начинаем перетаскивание ТОЛЬКО после того, как иконка была зажата!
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
      clearTimeout(lpTimer);
      clearTimeout(edgeTimer); edgeTimer = null;

      if (isDragging) {
        el.classList.remove('drag-source');
        if (ghost) ghost.remove();
        if (hoverTarget) hoverTarget.classList.remove('drop-hover');

        const modalRect = $('folderModal').getBoundingClientRect();

        // 1. Вытаскивание из папки на рабочий стол
        if (info.inFolder && (e.clientX < modalRect.left || e.clientX > modalRect.right || e.clientY < modalRect.top || e.clientY > modalRect.bottom)) {
          info.folder.apps.splice(info.idx, 1);
          const freeSlot = st.pages[st.curPage].indexOf(null);
          if (freeSlot > -1) st.pages[st.curPage][freeSlot] = { type: 'app', key: info.key };
          else st.pages[st.curPage].push({ type: 'app', key: info.key });
          if (info.folder.apps.length <= 1) {
            st.pages.forEach(pg => {
              const fi = pg.indexOf(info.folder);
              if (fi > -1) pg[fi] = info.folder.apps.length === 1 ? { type: 'app', key: info.folder.apps.item(0) } : null;
            });
          }
          foldOv.classList.remove('active');
          render();
        }
        // 2. Перенос с рабочего стола в Док-бар (максимум 5 иконок)
        else if (info.isDesk && info.type === 'app' && hoverTarget && hoverTarget.id === 'dock') {
          if (st.dock.length < 5) {
            st.dock.push(info.key);
            st.pages[info.pIdx][info.idx] = null;
            render();
          }
        }
        // 3. Перенос из Док-бара в пустую клетку рабочего стола
        else if (info.isDock && hoverTarget && hoverTarget.dataset.idx !== undefined) {
          const tP = Number(hoverTarget.dataset.pidx), tI = Number(hoverTarget.dataset.idx);
          const target = st.pages[tP][tI];
          if (!target) {
            st.pages[tP][tI] = { type: 'app', key: info.key };
            st.dock.splice(info.idx, 1);
            render();
          } else if (target.type === 'app') {
            st.pages[tP][tI] = { type: 'folder', id: 'f' + Date.now(), name: 'Папка', apps: [target.key, info.key] };
            st.dock.splice(info.idx, 1);
            render();
          }
        }
        // 4. Перенос внутри или между страницами рабочего стола
        else if (info.isDesk && hoverTarget && hoverTarget.dataset.idx !== undefined) {
          const tP = Number(hoverTarget.dataset.pidx);
          let tI = Number(hoverTarget.dataset.idx);
          const srcList = st.pages[info.pIdx], dstList = st.pages[tP];
          const moving = srcList[info.idx];
          const sz = (moving && moving.type === 'app') ? (st.sizes.get(moving.key) || '1x1') : '1x1';

          if (sz !== '1x1') {
            if ((sz === '2x1' || sz === '2x2') && (tI % 4 === 3)) tI -= 1;
            if ((sz === '1x2' || sz === '2x2') && Math.floor(tI / 4) === 4) tI -= 4;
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
            if (target !== 'BLOCKED') {
              if (!target) {
                dstList[tI] = moving;
                srcList[info.idx] = null;
              } else if (moving.type === 'app' && target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
                dstList[tI] = { type: 'folder', id: 'f' + Date.now(), name: 'Папка', apps: [target.key, moving.key] };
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
        isDragging = false;
        ptrDrag = null;
        return;
      }

      if (Math.hypot(e.clientX - startX, e.clientY - startY) < 10) {
        if (lpTriggered) return;
        if (tileMenu.classList.contains('show')) return tileMenu.classList.remove('show');
        if (info.type === 'folder') openFolderModal(info.folder);
        else openApp(info.key, el, !!info.inFolder);
      }
    };

    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', () => { isPressed = false; isDragging = false; clearTimeout(edgeTimer); if (ghost) ghost.remove(); });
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
      el.innerHTML = `<div class="tile-box" style="background:${a.bg}">${a.icon}</div><span class="tile-label">${a.name}</span>`;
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
      if ((newSize === '1x2' || newSize === '2x2') && Math.floor(idx / 4) === 4) targetIdx -= 4;
      if (targetIdx !== idx) {
        const moving = pg[idx];
        pg[idx] = (pg[targetIdx] === 'BLOCKED') ? null : pg[targetIdx];
        pg[targetIdx] = moving;
      }
    });

    st.sizes.set(resizeKey, newSize);
    render();
  });

  // Свайп страниц рабочего стола
  let vpX = 0;
  viewport.addEventListener('pointerdown', (e) => { vpX = e.clientX; });
  viewport.addEventListener('pointerup', (e) => {
    if (ptrDrag || tileMenu.classList.contains('show')) return;
    const dx = e.clientX - vpX;
    if (dx < -45) goPage(st.curPage + 1);
    else if (dx > 45) goPage(st.curPage - 1);
  });
  // Шторка
const cc = $('controlCenter');
stBar.onclick = () => cc.classList.add('open');
let sbY = 0;
stBar.addEventListener('pointerdown', (e) => { sbY = e.clientY; });
stBar.addEventListener('pointerup', (e) => { if (e.clientY - sbY > 12) cc.classList.add('open'); });
$('ccCloseHandle').onclick = () => cc.classList.remove('open');
cc.onclick = (e) => { if (e.target === cc) cc.classList.remove('open'); };
cc.querySelectorAll('.cc-tile').forEach(t => t.onclick = () => {
t.classList.toggle('active');
t.querySelector('small').textContent = t.classList.contains('active') ? 'Вкл.' : 'Выкл.';
});
$('ccBright').oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
// Точные координаты (работает на любой странице, в доке и в папке)

  function getExactRect(tile) {
    const box = tile.querySelector('.tile-box, .folder-box');
    const br = box.getBoundingClientRect();
    const pr = phone.getBoundingClientRect();
    // Учитываем толщину рамки корпуса (clientLeft / clientTop)
    const borderX = phone.clientLeft;
    const borderY = phone.clientTop;
    return {
      top: (br.top - pr.top - borderY) + 'px',
      left: (br.left - pr.left - borderX) + 'px',
      width: br.width + 'px',
      height: br.height + 'px',
      borderRadius: getComputedStyle(box).borderRadius
    };
  }

// Фиксация текущей кадр-позиции окна в полёте (без скачков на 60 Гц и 240 Гц!)
function freezeCurrentFrame(el) {
const cs = getComputedStyle(el);
const curTop = cs.top, curLeft = cs.left, curW = cs.width, curH = cs.height, curRad = cs.borderRadius;
el.style.transition = 'none';
el.style.top = curTop;
el.style.left = curLeft;
el.style.width = curW;
el.style.height = curH;
el.style.borderRadius = curRad;
el.style.transform = 'scale(1)';
void el.offsetWidth;
}
  function openApp(k, tile, inFolder) {
    const a = APPS.get(k), rect = getExactRect(tile);
    tile.classList.add('hidden-tile');
    let win = tile._winEl;
    if (win) {
      clearTimeout(tile._closeTimer);
      freezeCurrentFrame(win);
      win.style.zIndex = '32';
    } else {
      win = document.createElement('div');
      win.className = 'win-instance';
      Object.assign(win.style, { transition: 'none', top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: rect.borderRadius, zIndex: '32' });
      win.innerHTML = `<div class="win-morph-cover" style="background:${a.bg}">${a.icon}</div><div class="win-header"><span>${a.name}</span></div><div class="win-body">${getBody(k)}</div>`;
      winLayer.appendChild(win);
      tile._winEl = win;
      void win.offsetWidth;
      if (k === 'settings') initSettings(win);
    }
    win.classList.remove('closing');
    Object.assign(win.style, { transition: '', top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: '20px' });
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
    freezeCurrentFrame(el);
    if (!inFolder) {
      viewport.classList.remove('scaled-back');
      dock.classList.remove('scaled-back');
      wall.classList.remove('scaled');
    }
    setContrast(false);
    Object.assign(el.style, { zIndex: '28', transition: '', top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: rect.borderRadius });
    el.querySelector('.win-morph-cover').style.opacity = '1';
        tile._closeTimer = setTimeout(() => {
      tile.classList.remove('hidden-tile');
      el.remove();
      tile._winEl = null;
    }, 420 * st.speed);
  }

  function setContrast(inApp) {
    const dark = inApp && !st.dark;
    stBar.style.color = dark ? '#18181b' : (st.dark ? '#ffffff' : '#18181b');
    gestPill.style.background = dark ? '#18181b' : 'rgba(255,255,255,0.88)';
  }

  function getBody(k) {
    if (k === 'settings') return `<div id="sRoot" class="set-list"><div class="set-item" data-s="disp"><div class="set-item-left"><div class="set-icon" style="background:#f59e0b">${APPS.get('gallery').icon}</div><span>Экран и яркость</span></div><span>›</span></div><div class="set-item" data-s="style"><div class="set-item-left"><div class="set-icon" style="background:#ec4899">${APPS.get('notes').icon}</div><span>Обои и стиль</span></div><span>›</span></div><div class="set-item" data-s="anim"><div class="set-item-left"><div class="set-icon" style="background:#3b82f6">${APPS.get('clock').icon}</div><span>Анимации и навигация</span></div><span>›</span></div><div class="set-item" data-s="about"><div class="set-item-left"><div class="set-icon" style="background:#10b981">${APPS.get('phone').icon}</div><span>О телефоне</span></div><span>›</span></div></div><div id="sSub" style="display:none"></div>`;
    if (k === 'notes') return `<textarea style="width:100%;height:260px;background:transparent;border:none;color:inherit;outline:none;font-size:15px" placeholder="Заметка..."></textarea>`;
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
        sub.querySelector('#tL').onclick = () => { st.dark = false; document.body.classList.remove('dark-theme'); setContrast(true); saveState(); };
        sub.querySelector('#tD').onclick = () => { st.dark = true; document.body.classList.add('dark-theme'); setContrast(true); saveState(); };
        sub.querySelector('#bRng').oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
      } else if (t === 'style') {
        sub.innerHTML = `<div class="set-card"><span class="set-label">Свои обои</span><button class="chip active" style="width:100%" id="pWall">Загрузить фото</button></div><div class="set-card"><span class="set-label">Игровые обои (Сток)</span><div class="chip-row"><button class="chip" data-wall="linear-gradient(125deg, #f8fafc 0%, #f8fafc 46%, #ef4444 46.2%, #ef4444 50%, #f8fafc 50.2%, #f8fafc 53%, #dc2626 53.2%, #dc2626 55.5%, #e2e8f0 55.7%, #e2e8f0 100%)">Белый / Красный</button><button class="chip" data-wall="linear-gradient(125deg, #3b0764 0%, #3b0764 46%, #22c55e 46.2%, #22c55e 50%, #3b0764 50.2%, #3b0764 53%, #16a34a 53.2%, #16a34a 55.5%, #2e1065 55.7%, #2e1065 100%)">Фиолет / Зелёный</button><button class="chip" data-wall="linear-gradient(125deg, #facc15 0%, #facc15 46%, #7e22ce 46.2%, #7e22ce 50%, #facc15 50.2%, #facc15 53%, #6b21a8 53.2%, #6b21a8 55.5%, #eab308 55.7%, #eab308 100%)">Жёлтый / Фиолет</button></div></div><div class="set-card"><span class="set-label">Цвет часов (Один или Два)</span><div class="chip-row"><button class="chip" data-c="#ffffff,#ffffff">Белый</button><button class="chip" data-c="#ffffff,#ef4444">Белый + Красный</button><button class="chip" data-c="#a855f7,#22c55e">Фиолет + Зелёный</button><button class="chip" data-c="#facc15,#a855f7">Жёлтый + Фиолет</button></div></div><div class="set-card"><span class="set-label">Положение часов</span><div class="chip-row"><button class="chip" data-a="flex-start">Слева</button><button class="chip" data-a="center">Центр</button><button class="chip" data-a="flex-end">Справа</button></div></div><div class="set-card"><span class="set-label">Шрифт часов</span><div class="chip-row"><button class="chip" data-w="200">Тонкий</button><button class="chip" data-w="700">Жирный</button></div></div><div class="set-card"><span class="set-label">Форма иконок</span><div class="chip-row"><button class="chip" data-rad="18%">Квадрат</button><button class="chip" data-rad="28%">Скруглённые</button><button class="chip" data-rad="50%">Круглые</button></div></div>`;
        sub.querySelector('#pWall').onclick = () => $('wallpaperInput').click();
        sub.querySelectorAll('[data-wall]').forEach(b => b.onclick = () => { wall.style.backgroundImage = 'none'; wall.style.background = b.dataset.wall; saveState(); });
        sub.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const [c1, c2] = b.dataset.c.split(','); $('lockH').style.color = c1; $('lockM').style.color = c2; saveState(); });
        sub.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { clockBox.style.alignItems = b.dataset.a; saveState(); });
        sub.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { $('lockTime').style.fontWeight = b.dataset.w; saveState(); });
        sub.querySelectorAll('[data-rad]').forEach(b => b.onclick = () => { st.radius = b.dataset.rad; document.documentElement.style.setProperty('--icon-radius', st.radius); saveState(); });
      } else if (t === 'anim') {
        sub.innerHTML = `<div class="set-card"><span class="set-label">Скорость анимаций</span><div class="chip-row"><button class="chip" data-sp="0.6">Быстро</button><button class="chip" data-sp="1">Стандарт</button><button class="chip" data-sp="2.2">Медленно</button></div></div><div class="set-card"><span class="set-label">Навигация</span><div class="chip-row"><button class="chip" id="nG">Жесты</button><button class="chip" id="nB">3 кнопки</button></div></div>`;
        sub.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { st.speed = parseFloat(b.dataset.sp); document.documentElement.style.setProperty('--anim-speed', st.speed); saveState(); });
        sub.querySelector('#nG').onclick = () => { gestZone.style.display = 'flex'; $('navButtons').style.display = 'none'; saveState(); };
        sub.querySelector('#nB').onclick = () => { gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; saveState(); };
      } else if (t === 'about') {
        sub.innerHTML = `
          <div class="set-card" style="text-align:center; padding:20px 14px;">
            <div style="font-size:24px; font-weight:800; background:linear-gradient(135deg,#ef4444,#a855f7); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">HyperFluxOS 1</div>
            <div style="font-size:12px; opacity:0.65; margin-top:4px;">Web Edition • v1.0</div>
          </div>
          <div class="set-card" style="display:flex; flex-direction:column; gap:10px;">
            <span class="set-label">Автор проекта</span>
            <a href="https://t.me/you_unterstand" target="_blank" style="display:flex; justify-content:space-between; align-items:center; padding:11px 14px; border-radius:12px; background:rgba(59,130,246,0.15); color:#3b82f6; text-decoration:none; font-weight:700;"><span>Telegram: @you_unterstand</span><span>↗</span></a>
            <a href="https://www.tiktok.com/@lithuim_tech?_r=1&_t=ZS-9BlP1VTDtrR" target="_blank" style="display:flex; justify-content:space-between; align-items:center; padding:11px 14px; border-radius:12px; background:rgba(239,68,68,0.15); color:#ef4444; text-decoration:none; font-weight:700;"><span>TikTok: @lithuim_tech</span><span>↗</span></a>
          </div>
          <div class="set-card">
            <span class="set-label">Восстановление</span>
            <button class="chip" id="resetOsBtn" style="width:100%; background:rgba(239,68,68,0.2); color:#ef4444; padding:10px;">Сбросить рабочий стол и настройки</button>
          </div>
        `;
        sub.querySelector('#resetOsBtn').onclick = () => {
          localStorage.removeItem('hyperflux_save');
          location.reload();
        };
      }
    });
  }

  $('wallpaperInput').onchange = (e) => {
    const f = e.target.files.item(0); if (!f) return;
    const r = new FileReader(); r.onload = (ev) => { wall.style.backgroundImage = `url(${ev.target.result})`; saveState(); }; r.readAsDataURL(f);
  };

  let sy = 0, drag = false, gestMoved = false;
  gestZone.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    sy = e.clientY;
    drag = true;
    gestMoved = false;
    gestZone.setPointerCapture(e.pointerId);
  });

  gestZone.addEventListener('pointermove', (e) => {
    if (!drag || !activeWin) return;
    const dy = sy - e.clientY;
    if (dy > 6) {
      if (!gestMoved) {
        gestMoved = true;
        freezeCurrentFrame(activeWin.el);
      }
      activeWin.el.style.transform = `translateY(${-dy * 0.42}px) scale(${Math.max(0.68, 1 - dy / 520)})`;
      activeWin.el.style.borderRadius = '28px';
    }
  });

  const finishGesture = (e) => {
    if (!drag) return;
    drag = false;
    const dy = sy - e.clientY;
    if (activeWin) {
      activeWin.el.style.transition = '';
      if (dy > 16 || !gestMoved) closeWin();
      else activeWin.el.style.transform = 'scale(1)';
    } else {
      foldOv.classList.remove('active');
    }
  };
  gestZone.addEventListener('pointerup', finishGesture);
  gestZone.addEventListener('pointercancel', () => { drag = false; });

  $('navHome').onclick = $('navBack').onclick = () => { closeWin(); foldOv.classList.remove('active'); };
  foldOv.onclick = (e) => { if (e.target === foldOv) foldOv.classList.remove('active'); };

  phone.classList.add('is-locked');
  $('fpUnlock').onclick = () => {
    lockScr.classList.add('unlocked');
    clockBox.classList.add('unlocked');
    phone.classList.remove('is-locked');
  };

  let pT = null, pL = false;
  $('hwPowerBtn').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pL = false;
    pT = setTimeout(() => { pL = true; if (st.pwr !== 'off') pwrMenu.classList.add('active'); }, 550);
  });
  $('hwPowerBtn').addEventListener('pointerup', (e) => {
    e.preventDefault();
    clearTimeout(pT);
    if (pL) return;
    if (st.pwr === 'off') boot();
    else if (st.pwr === 'on') {
      st.pwr = 'aod'; aodScr.classList.add('active'); lockScr.classList.remove('unlocked');
      clockBox.classList.remove('unlocked'); clockBox.classList.add('in-aod'); phone.classList.add('is-locked');
    } else {
      st.pwr = 'on'; aodScr.classList.remove('active'); clockBox.classList.remove('in-aod');
    }
  });

  aodScr.onclick = () => { st.pwr = 'on'; aodScr.classList.remove('active'); clockBox.classList.remove('in-aod'); };
  const boot = () => {
    st.pwr = 'on'; bootLogo.style.opacity = '1';
    setTimeout(() => {
      bootLogo.style.opacity = '0'; offScr.classList.remove('active'); lockScr.classList.remove('unlocked');
      clockBox.classList.remove('unlocked', 'in-aod'); phone.classList.add('is-locked');
    }, 1500);
  };

  $('btnPowerCancel').onclick = () => pwrMenu.classList.remove('active');
  $('btnPowerOff').onclick = () => { pwrMenu.classList.remove('active'); st.pwr = 'off'; offScr.classList.add('active'); };
  $('btnReboot').onclick = () => { pwrMenu.classList.remove('active'); st.pwr = 'off'; offScr.classList.add('active'); setTimeout(boot, 900); };

  loadState();
  render();
});

