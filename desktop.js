(() => {
  const HF = window.HF;
  const { mk, $, APPS, st, LANG } = HF;
  HF.t = () => LANG[st.lang] || LANG.ru;
  HF.appName = (k) => {
    const custom = (st.customApps || []).find(x => x.id === k);
    return custom ? custom.name : (HF.t().apps[k] || k);
  };

  HF.dom = {
    phone: $('phone'), viewport: $('desktopViewport'), track: $('desktopTrack'), dots: $('pageDots'),
    dock: $('dock'), wall: $('wallpaper'), winLayer: $('windowsLayer'), foldOv: $('folderOverlay'),
    foldGrid: $('folderGrid'), tileMenu: $('tileMenu'), lockScr: $('lockScreen'), aodScr: $('aodScreen'),
    clockBox: $('lockClockBox'), pwrMenu: $('powerMenu'), offScr: $('offScreen'), bootLogo: $('bootLogo'),
    gestZone: $('gestureZone'), gestPill: $('gesturePill'), stBar: $('statusBar')
  };
  const D = HF.dom;
  HF.activeWin = null;
  HF.recentApps = [];
  let resizeKey = null, ptrDrag = null;

  HF.renderAppIcon = (el, key, isCover) => {
    const custom = (st.customApps || []).find(x => x.id === key);
    if (custom) {
      el.innerHTML = ''; el.style.color = '#ffffff';
      el.style.background = custom.color || 'linear-gradient(135deg,#6366f1,#a855f7)';
      const badge = mk('span', '', custom.iconText || custom.name.slice(0, 2).toUpperCase());
      badge.style.fontWeight = '900'; badge.style.fontSize = '18px';
      el.appendChild(badge);
      return;
    }
    const a = APPS.get(key);
    el.innerHTML = ''; el.style.color = '#ffffff';
    if (st.iconPack === 'classic') { el.style.background = a.bg; el.innerHTML = a.icon; }
    else if (st.iconPack === 'dark') { el.style.background = '#121216'; el.style.color = a.darkCol; el.innerHTML = a.icon; }
    else if (st.iconPack === 'tint') { el.style.background = st.iconTint; el.innerHTML = a.icon; }
    else {
      el.style.background = a.bg;
      const img = mk('img', 'app-png-icon');
      img.src = 'icons/' + (key === 'browser' ? 'broswer' : key) + '.png';
      img.onerror = () => { el.innerHTML = a.icon; };
      el.appendChild(img);
    }
    el.style.width = ''; el.style.height = '';
    if (!isCover && el.classList.contains('tile-box') && !el.closest('.size-2x1, .size-1x2, .size-2x2')) {
      const base = D.phone.getBoundingClientRect().width < 340 ? 46 : 56;
      const sz = Math.round(base * st.iconScale) + 'px';
      el.style.width = sz; el.style.height = sz;
    }
  };
  function getWidgetCells(b, v) {
    return v ? [b + 1, b + 4, b + 5, b + 8, b + 9] : [b + 1, b + 2, b + 3, b + 4, b + 5, b + 6, b + 7];
  }
  HF.sanitizePages = () => {
    if (!(st.sizes instanceof Map)) st.sizes = new Map(Array.isArray(st.sizes) ? st.sizes : []);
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
  };

  HF.render = () => {
    if (HF.applyVisualPrefs) HF.applyVisualPrefs();
    HF.sanitizePages();
    D.track.innerHTML = ''; D.dots.innerHTML = '';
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
            box.append(tRow, mk('div', 'widget-clock-date', HF.t().dateStr));
            el.appendChild(box);
            setupTileInteraction(el, { type: 'widget', key: 'clock_w', pIdx, idx, isDesk: true });
          } else if (item.type === 'app') {
            const sz = st.sizes.get(item.key) || '1x1';
            el = mk('div', 'app-tile size-' + sz); el.dataset.appkey = item.key;
            const box = mk('div', 'tile-box');
            el.append(box, mk('span', 'tile-label', HF.appName(item.key)));
            HF.renderAppIcon(box, item.key, false);
            setupTileInteraction(el, { type: 'app', key: item.key, pIdx, idx, isDesk: true });
          } else {
            el = mk('div', 'app-tile');
            const fBox = mk('div', 'folder-box');
            item.apps.slice(0, 4).forEach(k => { const m = mk('div', 'mini-app'); HF.renderAppIcon(m, k, true); fBox.appendChild(m); });
            el.append(fBox, mk('span', 'tile-label', item.nameKey ? HF.t()[item.nameKey] : (item.name || HF.t().folderNew)));
            setupTileInteraction(el, { type: 'folder', folder: item, pIdx, idx, isDesk: true });
          }
          el.style.setProperty('--row-idx', Math.floor(idx / 4));
          slot.appendChild(el);
        }
        page.appendChild(slot);
      });
      D.track.appendChild(page);
      const dot = mk('div', 'page-dot' + (pIdx === st.curPage ? ' active' : ''));
      dot.onclick = () => HF.goPage(pIdx); D.dots.appendChild(dot);
    });
    D.track.style.transform = 'translateX(-' + (st.curPage * 50) + '%)';
    D.dock.innerHTML = '';
    st.dock.forEach((k, idx) => {
      const el = mk('div', 'app-tile'); el.dataset.dockidx = idx; el.dataset.appkey = k;
      const box = mk('div', 'tile-box');
      el.appendChild(box); HF.renderAppIcon(box, k, false);
      setupTileInteraction(el, { type: 'app', key: k, idx, isDock: true });
      D.dock.appendChild(el);
    });
    if (HF.activeWin && HF.activeWin.appKey) {
      const freshTile = D.phone.querySelector('.app-tile[data-appkey="' + HF.activeWin.appKey + '"]');
      if (freshTile) { freshTile.classList.add('hidden-tile'); freshTile._winEl = HF.activeWin.el; HF.activeWin.tile = freshTile; }
    }
    if (HF.saveState) HF.saveState();
  };

  HF.goPage = (p) => {
    st.curPage = Math.max(0, Math.min(st.pages.length - 1, p));
    D.track.style.transform = 'translateX(-' + (st.curPage * 50) + '%)';
    D.dots.querySelectorAll('.page-dot').forEach((d, i) => d.classList.toggle('active', i === st.curPage));
  };

  function openFolderModal(folder) {
    $('folderModal').querySelector('.folder-title').textContent = folder.nameKey ? HF.t()[folder.nameKey] : (folder.name || HF.t().folderNew);
    D.foldGrid.innerHTML = '';
    folder.apps.forEach((k, idx) => {
      const el = mk('div', 'app-tile'), box = mk('div', 'tile-box');
      el.append(box, mk('span', 'tile-label', HF.appName(k)));
      HF.renderAppIcon(box, k, false);
      setupTileInteraction(el, { type: 'folderApp', key: k, folder, idx, inFolder: true });
      D.foldGrid.appendChild(el);
    });
    D.foldOv.classList.add('active');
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
            const r = el.getBoundingClientRect(), pr = D.phone.getBoundingClientRect();
            D.tileMenu.style.top = Math.min(r.bottom - pr.top + 6, pr.height - 90) + 'px';
            D.tileMenu.style.left = Math.min(Math.max(12, r.left - pr.left), pr.width - 190) + 'px';
            D.tileMenu.classList.add('show');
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
        D.tileMenu.classList.remove('show'); el.style.transform = ''; isDragging = true; ptrDrag = info;
        el.classList.add('drag-source');
        const rect = el.getBoundingClientRect();
        ghost = el.cloneNode(true); ghost.classList.remove('drag-source'); ghost.classList.add('drag-ghost');
        ghost.style.width = rect.width + 'px'; ghost.style.height = rect.height + 'px';
        D.phone.appendChild(ghost);
      }
      if (isDragging && ghost) {
        const pr = D.phone.getBoundingClientRect(), relX = e.clientX - pr.left;
        ghost.style.left = relX + 'px'; ghost.style.top = (e.clientY - pr.top) + 'px';
        if (!info.inFolder) {
          if (relX > pr.width - 34 && st.curPage < st.pages.length - 1) { if (!edgeTimer) edgeTimer = setTimeout(() => { HF.goPage(st.curPage + 1); edgeTimer = null; }, 450); }
          else if (relX < 34 && st.curPage > 0) { if (!edgeTimer) edgeTimer = setTimeout(() => { HF.goPage(st.curPage - 1); edgeTimer = null; }, 450); }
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
          if (info.folder.apps.length <= 1) st.pages.forEach(pg => { const fi = pg.indexOf(info.folder); if (fi > -1) pg[fi] = info.folder.apps.length === 1 ? { type: 'app', key: info.folder.apps[0] } : null; });
          D.foldOv.classList.remove('active'); HF.render();
        } else if (info.isDesk && info.type === 'app' && hoverTarget && hoverTarget.id === 'dock') {
          if (st.dock.length < 5) { st.dock.push(info.key); st.pages[info.pIdx][info.idx] = null; HF.render(); }
        } else if (info.isDock && hoverTarget && hoverTarget.dataset.idx !== undefined) {
          const tP = Number(hoverTarget.dataset.pidx), tI = Number(hoverTarget.dataset.idx), target = st.pages[tP][tI];
          if (!target) { st.pages[tP][tI] = { type: 'app', key: info.key }; st.dock.splice(info.idx, 1); HF.render(); }
          else if (target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
            st.pages[tP][tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, info.key] };
            st.dock.splice(info.idx, 1); HF.render();
          }
        } else if (info.isDesk && hoverTarget && hoverTarget.dataset.idx !== undefined) {
          const tP = Number(hoverTarget.dataset.pidx); let tI = Number(hoverTarget.dataset.idx);
          const src = st.pages[info.pIdx], dst = st.pages[tP], moving = src[info.idx];
          if (moving.type === 'widget') {
            let col = tI % 4, row = Math.floor(tI / 4);
            if (st.widgetVert) { if (col > 2) col = 2; if (row > 4) row = 4; } else { col = 0; if (row > 5) row = 5; }
            src[info.idx] = null; dst[row * 4 + col] = moving; HF.render();
          } else {
            const sz = (moving && moving.type === 'app') ? (st.sizes.get(moving.key) || '1x1') : '1x1';
            if (sz !== '1x1') {
              if ((sz === '2x1' || sz === '2x2') && (tI % 4 === 3)) tI -= 1;
              if ((sz === '1x2' || sz === '2x2') && Math.floor(tI / 4) === 6) tI -= 4;
              src[info.idx] = null;
              if (dst[tI] && dst[tI] !== 'BLOCKED') { const d = dst[tI], f = dst.indexOf(null); if (f > -1) dst[f] = d; }
              dst[tI] = moving; HF.render();
            } else {
              const target = dst[tI];
              if (target !== 'BLOCKED' && (!target || target.type !== 'widget')) {
                if (!target) { dst[tI] = moving; src[info.idx] = null; }
                else if (moving.type === 'app' && target.type === 'app' && (st.sizes.get(target.key) || '1x1') === '1x1') {
                  dst[tI] = { type: 'folder', id: 'f' + Date.now(), nameKey: 'folderNew', apps: [target.key, moving.key] }; src[info.idx] = null;
                } else if (moving.type === 'app' && target.type === 'folder') { target.apps.push(moving.key); src[info.idx] = null; }
                else if ((st.sizes.get(target.key) || '1x1') === '1x1') [src[info.idx], dst[tI]] = [target, moving];
                HF.render();
              }
            }
          }
        }
        isDragging = false; ptrDrag = null; return;
      }
      if (Math.hypot(e.clientX - startX, e.clientY - startY) < 10) {
        if (lpTriggered || info.type === 'widget') return;
        if (D.tileMenu.classList.contains('show')) return D.tileMenu.classList.remove('show');
        if (info.type === 'folder') openFolderModal(info.folder);
        else HF.openApp(info.key, el, !!info.inFolder);
      }
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', () => { isPressed = false; isDragging = false; el.style.transform = ''; clearTimeout(edgeTimer); if (ghost) ghost.remove(); });
  }
  D.tileMenu.querySelectorAll('button').forEach(b => {
    b.onpointerdown = (e) => e.stopPropagation();
    b.onclick = (e) => {
      e.stopPropagation();
      const newSize = b.dataset.size; D.tileMenu.classList.remove('show');
      if (!resizeKey) return;
      st.pages.forEach(pg => {
        const idx = pg.findIndex(it => it && it !== 'BLOCKED' && it.type === 'app' && it.key === resizeKey);
        if (idx === -1) return;
        let tIdx = idx;
        if ((newSize === '2x1' || newSize === '2x2') && (idx % 4 === 3)) tIdx -= 1;
        if ((newSize === '1x2' || newSize === '2x2') && Math.floor(idx / 4) === 6) tIdx -= 4;
        if (tIdx !== idx) { const m = pg[idx]; pg[idx] = (pg[tIdx] === 'BLOCKED') ? null : pg[tIdx]; pg[tIdx] = m; }
      });
      st.sizes.set(resizeKey, newSize); HF.render();
    };
  });

  let vpX = 0, vpDrag = false;
  D.viewport.addEventListener('pointerdown', (e) => {
    if (ptrDrag || D.tileMenu.classList.contains('show')) return;
    vpX = e.clientX; vpDrag = true; D.track.style.transition = 'none';
  });
  D.viewport.addEventListener('pointermove', (e) => {
    if (!vpDrag || ptrDrag) return;
    const dx = e.clientX - vpX, basePct = -(st.curPage * 50), shiftPct = (dx / D.phone.clientWidth) * 50;
    const tilt = st.budgetMode ? 0 : Math.max(-14, Math.min(14, dx * 0.06));
    D.track.style.transform = `translateX(${basePct + shiftPct}%) rotateY(${tilt}deg)`;
  });
  const endVpSwipe = (e) => {
    if (!vpDrag) return; vpDrag = false; D.track.style.transition = '';
    const dx = e.clientX - vpX;
    if (dx < -45) HF.goPage(st.curPage + 1); else if (dx > 45) HF.goPage(st.curPage - 1); else HF.goPage(st.curPage);
  };
  D.viewport.addEventListener('pointerup', endVpSwipe);
  D.viewport.addEventListener('pointercancel', endVpSwipe);

  HF.getScreenRadius = () => st.budgetMode ? '0px' : Math.max(0, st.frameRadius - st.bezelWidth) + 'px';
  HF.getExactRect = (tile) => {
    const box = tile.querySelector('.tile-box, .folder-box'), rad = st.budgetMode ? '0px' : getComputedStyle(box).borderRadius;
    const pr = D.phone.getBoundingClientRect(), br = box.getBoundingClientRect(), parent = tile.closest('.desktop-viewport, .dock');
    let cx = (br.left - pr.left - D.phone.clientLeft) + br.width / 2, cy = (br.top - pr.top - D.phone.clientTop) + br.height / 2, w = br.width, h = br.height;
    if (parent) {
      const s = new DOMMatrix(getComputedStyle(parent).transform).a || 1;
      if (Math.abs(s - 1) > 0.0005) {
        const sr = parent.getBoundingClientRect(), px = (sr.left - pr.left - D.phone.clientLeft) + sr.width / 2, py = (sr.top - pr.top - D.phone.clientTop) + sr.height / 2;
        w /= s; h /= s; cx = px + (cx - px) / s; cy = py + (cy - py) / s;
      }
    }
    return { top: (cy - h / 2) + 'px', left: (cx - w / 2) + 'px', width: w + 'px', height: h + 'px', borderRadius: rad };
  };

  HF.freezeCurrentFrame = (el) => {
    const br = el.getBoundingClientRect(), pr = D.phone.getBoundingClientRect(), cs = getComputedStyle(el);
    el.style.setProperty('transition', 'none', 'important');
    Object.assign(el.style, { top: (br.top - pr.top - D.phone.clientTop) + 'px', left: (br.left - pr.left - D.phone.clientLeft) + 'px', width: br.width + 'px', height: br.height + 'px', borderRadius: st.budgetMode ? '0px' : cs.borderRadius, transform: 'none' });
    void el.offsetWidth; el.style.removeProperty('transition');
  };

  HF.openApp = (k, tile, inFolder) => {
    const isGestMode = D.gestZone.style.display !== 'none';
    if (st.budgetMode) {
      const busy = D.winLayer.querySelector('.win-instance');
      if (busy && busy !== tile._winEl) return;
    } else if (!st.enhAnim) {
      const cutWindow = (w) => {
        if (!w || w === tile._winEl || w.dataset.cut) return;
        w.dataset.cut = '1';
        setTimeout(() => {
          w.remove();
          document.querySelectorAll('.app-tile.hidden-tile').forEach(tEl => {
            if (tEl !== tile && tEl._winEl === w) {
              clearTimeout(tEl._closeTimer);
              tEl.classList.remove('hidden-tile');
              tEl._winEl = null;
            }
          });
        }, 40);
      };
      if (HF.activeWin && HF.activeWin.tile !== tile) { const oldWin = HF.activeWin.el; HF.closeWin(0); cutWindow(oldWin); }
      D.winLayer.querySelectorAll('.win-instance.closing').forEach(cutWindow);
    } else if (HF.activeWin && HF.activeWin.tile !== tile) {
      HF.closeWin(0);
    }
    const rect = HF.getExactRect(tile), budgetGest = st.budgetMode && isGestMode;
    const fromIsland = (k === 'clock' && HF.sw && HF.sw.running && HF.islandEl && HF.islandEl.classList.contains('island-active'));
    if (!budgetGest && !fromIsland) tile.classList.add('hidden-tile');
    let win = tile._winEl;
    if (win) { clearTimeout(tile._closeTimer); HF.freezeCurrentFrame(win); win.style.zIndex = '32'; win.style.opacity = '1'; }
    else {
      win = mk('div', 'win-instance');
      const startBox = fromIsland ? (() => { const ir = HF.islandEl.getBoundingClientRect(), pr = D.phone.getBoundingClientRect(); HF.islandEl.classList.remove('island-active'); return { top: (ir.top - pr.top - D.phone.clientTop) + 'px', left: (ir.left - pr.left - D.phone.clientLeft) + 'px', width: ir.width + 'px', height: ir.height + 'px', borderRadius: '99px' }; })() : (budgetGest ? { top: '100%', left: '0px', width: '100%', height: '100%', borderRadius: '0px' } : { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: rect.borderRadius });
      Object.assign(win.style, { transition: 'none', ...startBox, zIndex: '32' });
      const cover = mk('div', 'win-morph-cover'); HF.renderAppIcon(cover, k, true);
      const hdr = mk('div', 'win-header'); hdr.appendChild(mk('span', '', HF.appName(k)));
      const body = mk('div', 'win-body'); if (HF.fillBody) HF.fillBody(k, body);
      win.append(cover, hdr, body); D.winLayer.appendChild(win); tile._winEl = win; void win.offsetWidth;
      if (k === 'settings' && HF.initSettings) HF.initSettings(win);
    }
    win.classList.remove('closing');
    Object.assign(win.style, { transition: '', top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: HF.getScreenRadius(), transform: 'none', opacity: '1' });
    win.querySelector('.win-morph-cover').style.opacity = '0';
    if (HF.blurLayer) { HF.blurLayer.style.opacity = ''; if (st.enhTex && !st.budgetMode) HF.blurLayer.classList.add('active'); else HF.blurLayer.classList.remove('active'); }
    if (!inFolder && !budgetGest) { D.viewport.classList.add('scaled-back'); D.dock.classList.add('scaled-back'); D.wall.classList.add('scaled'); }
    if (HF.setContrast) HF.setContrast(true);
    HF.recentApps = (HF.recentApps || []).filter(x => x.key !== k); HF.recentApps.unshift({ key: k, tile });
    if (HF.recentApps.length > 8) HF.recentApps.pop();
    HF.activeWin = { el: win, tile, appKey: k, rect, inFolder, budgetGest };
  };

  HF.closeWin = (flickVel = 0) => {
    if (!HF.activeWin) return;
    const { el, tile, appKey, inFolder, budgetGest } = HF.activeWin; HF.activeWin = null;
    const toIsland = (appKey === 'clock' && HF.sw && HF.sw.running && HF.islandEl), rect = HF.getExactRect(tile);
    const boxEl = tile.querySelector('.tile-box, .folder-box');
    const rawRad = getComputedStyle(boxEl).borderRadius;
    const realIconRad = st.budgetMode ? '0px' : (rawRad.endsWith('%') ? Math.round(boxEl.offsetWidth * parseFloat(rawRad) / 100) + 'px' : rawRad);
    el.classList.add('closing'); HF.freezeCurrentFrame(el);
    el.classList.add('closing');
    el.querySelector('.win-morph-cover').style.opacity = '1';
    HF.freezeCurrentFrame(el);
    if (HF.blurLayer) { HF.blurLayer.style.opacity = ''; HF.blurLayer.classList.remove('active'); }
    if (!inFolder) { D.viewport.classList.remove('scaled-back'); D.dock.classList.remove('scaled-back'); D.wall.classList.remove('scaled'); }
    if (HF.setContrast) HF.setContrast(false);
    if (toIsland) {
      const ir = HF.islandEl.getBoundingClientRect(), pr = D.phone.getBoundingClientRect();
      tile.classList.remove('hidden-tile'); el.querySelector('.win-morph-cover').style.opacity = '0';
      Object.assign(el.style, { zIndex: '96', transition: 'all 0.44s cubic-bezier(0.32, 0.72, 0, 1)', top: (ir.top - pr.top - D.phone.clientTop) + 'px', left: (ir.left - pr.left - D.phone.clientLeft) + 'px', width: ir.width + 'px', height: ir.height + 'px', borderRadius: '99px', opacity: '0' });
      setTimeout(() => { HF.islandEl.classList.add('island-active'); if (HF.syncIsland) HF.syncIsland(); el.remove(); if (tile._winEl === el) tile._winEl = null; }, 360);
      return;
    }
    const endBox = budgetGest ? { top: '100%', left: '0px', width: '100%', height: '100%', borderRadius: '0px' } : { top: rect.top, left: rect.left, width: rect.width, height: rect.height, borderRadius: realIconRad };
    if (!budgetGest && flickVel > 3.20) {
      const curTop = parseFloat(el.style.top) || 0, endTop = parseFloat(rect.top);
      const throwUp = Math.min(42, Math.max(18, Math.round(flickVel * 22)));
      const dist = Math.max(160, Math.abs(endTop - curTop));
      const maxRatio = tile.closest('#dock') ? 0.028 : 0.08;
      const ratio = Math.min(maxRatio, throwUp / dist);
      const dur = (0.58 * st.speed).toFixed(3) + 's';
      const topEase = endTop > curTop
        ? 'cubic-bezier(0.24, ' + (-ratio).toFixed(4) + ', 0.34, 1)'
        : 'cubic-bezier(0.20, ' + (1 + ratio).toFixed(4) + ', 0.34, 1)';
      el.style.setProperty('transition',
        'top ' + dur + ' ' + topEase + ', ' +
        'left ' + dur + ' cubic-bezier(0.22, 1, 0.36, 1), ' +
        'width ' + dur + ' cubic-bezier(0.22, 1, 0.36, 1), ' +
        'height ' + dur + ' cubic-bezier(0.22, 1, 0.36, 1), ' +
        'border-radius ' + dur + ' cubic-bezier(0.22, 1, 0.36, 1), ' +
        'opacity 0.18s ease', 'important');
    } else {
      el.style.removeProperty('transition');
    }
    Object.assign(el.style, { zIndex: '28', ...endBox, transform: 'none' });
    tile._closeTimer = setTimeout(() => {
      tile.classList.remove('hidden-tile');
      el.remove();
      if (tile._winEl === el) tile._winEl = null;
      if (HF.syncIsland) HF.syncIsland();
    }, (st.budgetMode ? 230 : 590) * st.speed);
  };
})();


