(() => {
  const HF = window.HF;
  const { mk, $, st, dom: D, STRIPE_COLORS, APPS } = HF;
  let curStageCfg = null;
  const renderSecurityCrash = (container, appName, appId, logs) => {
    container.innerHTML = '';
    const box = mk('div');
    Object.assign(box.style, {
      background: '#09090b', color: '#f8fafc', borderRadius: '16px', padding: '14px',
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '11px',
      border: '1px solid #ef4444', boxShadow: '0 0 24px rgba(239,68,68,0.28)', lineHeight: '1.45'
    });
    const hdr = mk('div', '', '⛔ HYPERFLUX KERNEL SECURITY GUARD [SIGKILL]');
    Object.assign(hdr.style, { color: '#ef4444', fontWeight: '900', fontSize: '12px', marginBottom: '8px', borderBottom: '1px solid rgba(239,68,68,0.35)', paddingBottom: '6px' });
    const meta = mk('div', '', `TARGET: ${appName} (${appId})\nISOLATION: Null-Origin Container + Strict CSP\nKERNEL_STATUS: INTEGRITY VERIFIED (0x00000000)`);
    Object.assign(meta.style, { color: '#94a3b8', whiteSpace: 'pre-wrap', marginBottom: '10px', fontSize: '10px' });
    const logOut = mk('pre', '', logs.join('\n'));
    Object.assign(logOut.style, {
      background: '#121216', padding: '10px', borderRadius: '10px', color: '#fca5a5',
      whiteSpace: 'pre-wrap', wordBreak: 'break-all', maxHeight: '260px', overflowY: 'auto', margin: '0'
    });
    box.append(hdr, meta, logOut);
    container.appendChild(box);
  };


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
  D.wall.append(stripes, orbsWrap, auroraWrap, swStage);

  HF.blurLayer = mk('div', 'app-blur-layer');
  D.phone.appendChild(HF.blurLayer);
  D.phone.classList.add('state-lock');

  const cam = D.stBar.querySelector('.camera-cutout');
  if (cam) {
    HF.islandEl = cam;
    cam.innerHTML = '<div class="di-left">⏱</div><div class="di-lens"></div><span class="di-timer" id="diTimer">00:00.0</span>';
    cam.onclick = (e) => {
      e.stopPropagation();
      const clkTile = D.phone.querySelector('.app-tile[data-appkey="clock"]');
      if (clkTile) HF.openApp('clock', clkTile, false);
    };
  }

  const oldRight = D.stBar.querySelector('.status-icons');
  if (oldRight) {
    oldRight.className = 'ios-status-right';
    oldRight.innerHTML = '<div class="ios-sig"><span></span><span></span><span></span><span></span></div>' +
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.4 16.4 10.6 16 12 16s2.6.4 3.5 1.1l1.4-1.4C15.6 14.6 13.9 14 12 14s-3.6.6-4.9 1.7zm-2.8-2.8l1.4 1.4C7.3 13 9.5 12 12 12s4.7 1 6.3 2.3l1.4-1.4C17.7 11.1 15 10 12 10s-5.7 1.1-7.7 2.9z"/></svg>' +
      '<div class="ios-bat"><div class="ios-bat-fill"></div><span class="ios-bat-num">86</span></div>';
  }
  const fpRing = mk('div', 'fp-fx-ring');
  if ($('fpUnlock')) {
    $('fpUnlock').appendChild(fpRing);
    ['s1', 's2', 's3', 's4'].forEach(c => $('fpUnlock').appendChild(mk('div', 'fp-fx-sub ' + c)));
  }
  const pinOv = mk('div', 'pin-overlay');
  D.phone.appendChild(pinOv);

  function hideAllSuperWalls() { D.wall.style.backgroundImage = 'none'; stripes.style.display = 'none'; orbsWrap.style.display = 'none'; auroraWrap.style.display = 'none'; swStage.style.display = 'none'; }
  function setStaticStripes(g) { st.wallMode = 'static'; curStageCfg = null; hideAllSuperWalls(); stripes.style.display = 'block'; stripes.classList.add('is-static'); if (g) stripes.style.background = g; }
  function setSuperStripes(g) { st.wallMode = 'stripes'; curStageCfg = null; hideAllSuperWalls(); stripes.style.display = 'block'; stripes.classList.remove('is-static'); if (g) stripes.style.background = g; }
  function setSuperEclipse(bg, c1, c2) { st.wallMode = 'eclipse'; curStageCfg = null; hideAllSuperWalls(); orbsWrap.style.display = 'block'; orbsWrap.style.background = bg; orb1.style.background = c1; orb2.style.background = c2; }
  function setSuperAurora(bg, w1, w2) { st.wallMode = 'aurora'; curStageCfg = null; hideAllSuperWalls(); auroraWrap.style.display = 'block'; auroraWrap.style.background = bg; aur1.style.background = w1; aur2.style.background = w2; }
  function setSuperStage(cfg) {
    st.wallMode = 'stage'; curStageCfg = cfg; hideAllSuperWalls();
    swStage.style.display = 'block'; swStage.className = 'sw-stage ' + cfg.mode; swStage.style.background = cfg.bg;
    swEls.forEach((el, i) => {
      el.className = 'sw-el e' + (i + 1) + (cfg.shapes && cfg.shapes[i] ? ' ' + cfg.shapes[i] : '');
      const col = cfg.colors[i % cfg.colors.length];
      el.style.background = (i < (cfg.count || cfg.colors.length) && col) ? col : 'transparent';
      el.style.color = col || '#fff'; el.style.display = (i < (cfg.count || cfg.colors.length) && col) ? 'block' : 'none';
    });
  }
  HF.applyVisualPrefs = () => {
    document.body.classList.toggle('budget-mode', !!st.budgetMode);
    document.body.classList.toggle('liquid-glass', !!st.liquidGlass && !st.budgetMode);
    document.documentElement.style.setProperty('--screen-rad', Math.max(0, st.frameRadius - st.bezelWidth) + 'px');
    D.clockBox.classList.toggle('has-glow', !!st.clockGlow);
    D.aodScr.classList.toggle('hide-wall', !st.aodWallpaper);
    D.phone.style.borderRadius = st.frameRadius + 'px';
    D.phone.style.borderWidth = st.bezelWidth + 'px';
    D.phone.style.borderColor = st.bezelColor;
    const tr = HF.t(), lDate = D.clockBox.querySelector('.lock-date');
    if (lDate) lDate.textContent = tr.dateStr;
    if ($('btnReboot')) $('btnReboot').textContent = tr.reboot;
    if ($('btnPowerOff')) $('btnPowerOff').textContent = tr.powerOff;
    if ($('btnPowerCancel')) $('btnPowerCancel').textContent = tr.cancel;
    const mTitle = D.tileMenu.querySelector('.tile-menu-title');
    if (mTitle) mTitle.textContent = st.lang === 'zh' ? '图标大小' : (st.lang === 'en' ? 'Tile size' : 'Размер плитки');
    const ccTiles = $('controlCenter').querySelectorAll('.cc-tile');
    const ccKeys = [tr.ccWifi, tr.ccBt, tr.ccAero, tr.ccFlash];
    ccTiles.forEach((tEl, idx) => {
      if (ccKeys[idx]) tEl.querySelector('span').textContent = ccKeys[idx];
      tEl.querySelector('small').textContent = tEl.classList.contains('active') ? tr.on : tr.off;
    });
    const ccNotifs = $('controlCenter').querySelectorAll('.cc-notif');
    if (ccNotifs) ccNotifs.textContent = tr.ccNotif1;
    if (ccNotifs) ccNotifs.textContent = tr.ccNotif2;
  };

  HF.saveState = () => {
    try {
      localStorage.setItem('hyperflux_save_v16p', JSON.stringify({
        ...st, sizes: Array.from(st.sizes.entries()), wallBg: stripes.style.background, wallImg: D.wall.style.backgroundImage,
        orbBg: orbsWrap.style.background, orb1Bg: orb1.style.background, orb2Bg: orb2.style.background,
        aurBg: auroraWrap.style.background, aur1Bg: aur1.style.background, aur2Bg: aur2.style.background,
        stageCfg: curStageCfg, lockH: $('lockH').style.color, lockM: $('lockM').style.color,
        lockAlign: D.clockBox.style.alignItems, lockWeight: $('lockTime').style.fontWeight, navBtns: $('navButtons').style.display === 'flex'
      }));
    } catch (e) {}
  };

  HF.loadState = () => {
    try {
      const d = JSON.parse(localStorage.getItem('hyperflux_save_v16p'));
      if (d) {
        Object.assign(st, d); st.sizes = new Map(d.sizes || []);
        document.documentElement.style.setProperty('--anim-speed', st.speed);
        document.body.classList.toggle('dark-theme', !!st.dark);
        document.documentElement.style.setProperty('--icon-radius', st.radius);
        if (d.wallMode === 'stage' && d.stageCfg) setSuperStage(d.stageCfg);
        else if (d.wallMode === 'eclipse') setSuperEclipse(d.orbBg, d.orb1Bg, d.orb2Bg);
        else if (d.wallMode === 'aurora') setSuperAurora(d.aurBg, d.aur1Bg, d.aur2Bg);
        else if (d.wallMode === 'image' && d.wallImg && d.wallImg !== 'none') { hideAllSuperWalls(); D.wall.style.backgroundImage = d.wallImg; }
        else if (d.wallMode === 'stripes') setSuperStripes(d.wallBg);
        else setStaticStripes(d.wallBg);
        if (d.lockH) $('lockH').style.color = d.lockH; if (d.lockM) $('lockM').style.color = d.lockM;
        if (d.lockAlign) { D.clockBox.style.alignItems = d.lockAlign; D.clockBox.style.textAlign = d.lockAlign === 'flex-start' ? 'left' : (d.lockAlign === 'flex-end' ? 'right' : 'center'); }
        if (d.lockWeight) $('lockTime').style.fontWeight = d.lockWeight;
        if (d.navBtns) { D.gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; }
      }
    } catch (e) {}
    D.clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); D.clockBox.classList.add(st.lockPos);
    D.clockBox.classList.toggle('vertical', st.lockVert); $('lockTime').style.fontSize = st.lockSize + 'px';
  };
  const updTime = () => {
    const d = new Date(), h = String(d.getHours()).padStart(2, '0'), m = String(d.getMinutes()).padStart(2, '0');
    $('statusClock').textContent = h + ':' + m; $('lockH').textContent = h; $('lockM').textContent = m;
    document.querySelectorAll('.w-hour').forEach(el => el.textContent = h); document.querySelectorAll('.w-min').forEach(el => el.textContent = m);
  };
  setInterval(updTime, 1000); updTime();

  const fmtSw = (ms) => {
    const m = String(Math.floor(ms / 60000)).padStart(2, '0'), s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0'), t = Math.floor((ms % 1000) / 100);
    return m + ':' + s + '.' + t;
  };

  const cc = $('controlCenter'); D.stBar.onclick = () => cc.classList.add('open');
  let sbY = 0; D.stBar.addEventListener('pointerdown', (e) => { sbY = e.clientY; });
  D.stBar.addEventListener('pointerup', (e) => { if (e.clientY - sbY > 12) cc.classList.add('open'); });
  $('ccCloseHandle').onclick = () => cc.classList.remove('open'); cc.onclick = (e) => { if (e.target === cc) cc.classList.remove('open'); };
  cc.querySelectorAll('.cc-tile').forEach(tile => tile.onclick = () => { tile.classList.toggle('active'); tile.querySelector('small').textContent = tile.classList.contains('active') ? HF.t().on : HF.t().off; });
  $('ccBright').oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;

  HF.setContrast = (inApp) => { const dark = inApp && !st.dark; D.stBar.style.color = dark ? '#18181b' : (st.dark ? '#ffffff' : '#18181b'); D.gestPill.style.background = dark ? '#18181b' : 'rgba(255,255,255,0.88)'; };

  function addCard(parent, title, buttons) {
    const card = mk('div', 'set-card'); card.appendChild(mk('span', 'set-label', title)); const row = mk('div', 'chip-row');
    buttons.forEach(b => {
      const btn = mk('button', 'chip' + (b.act ? ' active' : ''), b.text);
      if (b.full) btn.style.width = '100%'; if (b.danger) { btn.style.background = 'rgba(239,68,68,0.2)'; btn.style.color = '#ef4444'; btn.style.padding = '10px'; }
      btn.onclick = b.fn; row.appendChild(btn);
    });
    card.appendChild(row); parent.appendChild(card);
  }

  HF.fillBody = (k, body) => {
    const tr = HF.t();
    if (k === 'settings') {
      const root = mk('div', 'set-list'); root.id = 'sRoot';
      const acc = mk('div', 'hf-acc-card');
      const aL = mk('div'); aL.style.display = 'flex'; aL.style.alignItems = 'center'; aL.style.gap = '12px';
      const ava = mk('div', 'hf-acc-ava', 'HF');
      const aTxt = mk('div'); aTxt.append(mk('div', 'origin-tile-title', tr.hfAcc), mk('div', 'origin-tile-sub', tr.hfAccSub));
      aL.append(ava, aTxt); acc.append(aL, mk('span', '', '›'));
      acc.onclick = () => { const it = root.querySelector('[data-s="about"]'); if (it) it.click(); };
      root.appendChild(acc);
      [
        { s: 'about', ic: 'phone', t: tr.sAbout, sub: st.deviceName }, { s: 'disp', ic: 'weather', t: tr.sDisp },
        { s: 'wall', ic: 'gallery', t: tr.sWall }, { s: 'theme', ic: 'store', t: tr.sTheme },
        { s: 'pass', ic: 'wallet', t: tr.sPass }, { s: 'utils', ic: 'settings', t: tr.sUtils }, { s: 'lang', ic: 'browser', t: tr.sLang }
      ].forEach(x => {
        const it = mk('div', 'set-item'); it.dataset.s = x.s;
        const left = mk('div', 'set-item-left'), ic = mk('div', 'set-icon'); ic.innerHTML = APPS.get(x.ic).icon;
        const lblBox = mk('div'); lblBox.appendChild(mk('div', '', x.t));
        if (x.sub) { const sT = mk('div', '', x.sub); sT.style.fontSize = '11px'; sT.style.opacity = '0.6'; sT.id = 'aboutSubName'; lblBox.appendChild(sT); }
        left.append(ic, lblBox); it.append(left, mk('span', '', '›')); root.appendChild(it);
      });
      const sub = mk('div'); sub.id = 'sSub'; sub.style.display = 'none'; body.append(root, sub);
      return;
    }
    if (k === 'store') {
      const hero = mk('div', 'hf-store-hero');
      hero.innerHTML = '<div style="font-size:10px;font-weight:800;opacity:0.85;letter-spacing:1px">HYPERFLUX STORE 1.6</div>' +
        '<div style="font-size:18px;font-weight:900;margin:3px 0">App Market & Sandbox</div>' +
        '<div style="font-size:11px;opacity:0.85">Безопасные приложения и песочница iOS-типа</div>';

      const tabs = mk('div', 'hf-store-tabs');
      const bApps = mk('button', 'hf-store-tab active', tr.storeApps);
      const bAdd = mk('button', 'hf-store-tab', tr.storeAdd);
      const box = mk('div');
      tabs.append(bApps, bAdd);
      body.append(hero, tabs, box);

      const installToDesktop = (appKey) => {
        if (st.pages.some(pg => pg.some(x => x && x.key === appKey)) || st.dock.includes(appKey)) return;
        for (let p = 0; p < st.pages.length; p++) {
          const empty = st.pages[p].indexOf(null);
          if (empty > -1) { st.pages[p][empty] = { type: 'app', key: appKey }; HF.render(); return; }
        }
      };

      const uninstallFromDesktop = (appKey) => {
        st.pages.forEach(pg => {
          pg.forEach((it, idx) => {
            if (it && it !== 'BLOCKED') {
              if (it.type === 'app' && it.key === appKey) pg[idx] = null;
              else if (it.type === 'folder') it.apps = it.apps.filter(x => x !== appKey);
            }
          });
        });
        st.dock = st.dock.filter(x => x !== appKey);
        HF.render();
      };

      const renderCatalog = () => {
        box.innerHTML = '';
        const list = mk('div', 'set-list');
        [
          { key: 'google', name: 'Google', sub: 'Поиск и сервисы', tag: '#3b82f6' },
          { key: 'youtube', name: 'YouTube', sub: 'Видео и стримы', tag: '#ef4444' },
          { key: 'tiktok', name: 'TikTok', sub: 'Короткие видео', tag: '#06b6d4' },
          { key: 'telegram', name: 'Telegram', sub: 'Облачный мессенджер', tag: '#0ea5e9' }
        ].forEach(app => {
          const inst = st.pages.some(pg => pg.some(x => x && x.key === app.key)) || st.dock.includes(app.key);
          const item = mk('div', 'hf-store-card');
          const left = mk('div', 'set-item-left');
          const ic = mk('div', 'tile-box');
          ic.style.width = '44px'; ic.style.height = '44px';
          HF.renderAppIcon(ic, app.key, true);

          const info = mk('div');
          info.innerHTML = '<div style="font-weight:800;font-size:14px">' + app.name + '</div>' +
            '<div style="font-size:11px;opacity:0.65;margin-top:2px">' + app.sub + '</div>';
          left.append(ic, info);

          const btn = mk('button', 'hf-store-btn ' + (inst ? 'done' : 'get'), inst ? tr.storeInst : tr.storeGet);
          btn.onclick = () => { if (!inst) { installToDesktop(app.key); renderCatalog(); } };
          item.append(left, btn);
          list.appendChild(item);
        });
        box.appendChild(list);
      };

      const renderJsonUpload = () => {
        box.innerHTML = '';
        const card = mk('div', 'set-card');
        card.innerHTML = '<div style="font-weight:800;font-size:13px;margin-bottom:5px;color:#3b82f6">' + tr.storeJsonTtl + '</div>' +
          '<div style="font-size:11px;opacity:0.75;margin-bottom:10px;line-height:1.4">' + tr.storeJsonDesc + '</div>';
        const inp = mk('input'); inp.type = 'file'; inp.accept = '.json,.html,application/json,text/html'; inp.style.width = '100%';
        const status = mk('div'); Object.assign(status.style, { marginTop: '10px', fontSize: '12px', fontWeight: '700' });

        const pkgWrap = mk('div', 'set-list');
        pkgWrap.style.marginTop = '12px';

        const renderCustomList = () => {
          pkgWrap.innerHTML = '';
          const list = st.customApps || [];
          if (!list.length) return;
          const lbl = mk('div', 'set-label', st.lang === 'zh' ? '已导入的沙盒应用' : (st.lang === 'en' ? 'Imported Sandbox Packages' : 'Загруженные пакеты (JSON)'));
          pkgWrap.appendChild(lbl);

          list.forEach(app => {
            const onHome = st.pages.some(pg => pg.some(x => x && x.key === app.id)) || st.dock.includes(app.id);
            const item = mk('div', 'hf-store-card');
            const left = mk('div', 'set-item-left');
            const ic = mk('div', 'tile-box');
            ic.style.width = '40px'; ic.style.height = '40px';
            HF.renderAppIcon(ic, app.id, true);

            const info = mk('div');
            info.innerHTML = '<div style="font-weight:800;font-size:13px">' + app.name + '</div>' +
              '<div style="font-size:11px;opacity:0.65">' + (onHome ? 'Установлено' : 'В архиве песочницы') + '</div>';
            left.append(ic, info);

            const btn = mk('button', 'hf-store-btn ' + (onHome ? 'del' : 'get'), onHome ? 'Удалить' : 'Установить');
            btn.onclick = () => {
              if (onHome) uninstallFromDesktop(app.id);
              else installToDesktop(app.id);
              renderCustomList();
            };
            item.append(left, btn);
            pkgWrap.appendChild(item);
          });
        };

        inp.onchange = (e) => {
          const file = e.target.files.item(0);
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const raw = String(ev.target.result || '');
            const ts = () => new Date().toISOString().split('T').pop().replace('Z', '');
            const auditLogs = [
              `[${ts()}] [AUDIT] Package received: ${file.name} (${raw.length} bytes)`,
              `[${ts()}] [SANDBOX] Static AST/Signature scanner initialized...`
            ];
            const signatures = [
              { rx: /window\.(parent|top|opener)/gi, tag: 'ESCAPE_PARENT_CTX', desc: 'Attempt to traverse out of isolated frame to parent/top' },
              { rx: /\b(localStorage|sessionStorage|indexedDB|cookie)\b/gi, tag: 'PRIV_STORAGE_READ', desc: 'Unauthorized access to host persistent storage' },
              { rx: /\b(HF|sanitizePages|loadState|saveState|pinCode|budgetMode|liquidGlass)\b/g, tag: 'KERNEL_SYMBOL_PROBE', desc: 'Direct reference to HyperFluxOS kernel symbols' },
              { rx: /\b(eval|Function|setTimeout\s*\(\s*['"`]|setInterval\s*\(\s*['"`])\b/g, tag: 'DYNAMIC_CODE_EXEC', desc: 'Dynamic code generation blocked by CSP policy' },
              { rx: /\b(fetch|XMLHttpRequest|WebSocket|sendBeacon)\b/g, tag: 'EXFIL_NET_SOCKET', desc: 'Unauthorized external network socket blocked' },
              { rx: /(__proto__|prototype|constructor)/g, tag: 'PROTO_POLLUTION', desc: 'Prototype chain manipulation attempt' }
            ];
            const hits = [];
            signatures.forEach(s => {
              const m = raw.match(s.rx);
              if (m) hits.push(`[${ts()}] [DENY] [${s.tag}] Pattern "${m.join(', ')}" -> ${s.desc}`);
            });
            if (hits.length > 0) {
              auditLogs.push(...hits, `[${ts()}] [VERDICT] INSTALL_ABORTED: Malicious payload quarantined.`);
              renderSecurityCrash(box, file.name, 'UNTRUSTED_PKG', auditLogs);
              return;
            }
            try {
              const isHtml = file.name.toLowerCase().endsWith('.html');
              const data = isHtml ? { name: file.name.replace(/\.html$/i, ''), html: raw } : JSON.parse(raw);
              if (!data.name || (!data.html && !data.js && !Array.isArray(data.blocks))) throw new Error('Invalid manifest');
              const appId = 'sbx_' + Date.now();
              st.customApps = st.customApps || [];
              st.customApps.push({
                id: appId, name: String(data.name).slice(0, 18),
                color: typeof data.color === 'string' ? data.color : 'linear-gradient(135deg,#0ea5e9,#6366f1)',
                iconText: String(data.icon || data.name.slice(0, 2)).slice(0, 2).toUpperCase(),
                fullscreen: !!data.fullscreen, bg: data.bg || '#09090b',
                html: data.html || '', js: data.js || '', blocks: data.blocks || null
              });
              installToDesktop(appId);
              status.style.color = '#22c55e';
              status.textContent = tr.storeJsonOk;
              renderCustomList();
            } catch (err) {
              status.style.color = '#ef4444';
              status.textContent = tr.storeJsonErr;
            }
          };
          reader.readAsText(file);
        };
        card.append(inp, status);
        box.append(card, pkgWrap);
        renderCustomList();
      };

      bApps.onclick = () => { bApps.classList.add('active'); bAdd.classList.remove('active'); renderCatalog(); };
      bAdd.onclick = () => { bAdd.classList.add('active'); bApps.classList.remove('active'); renderJsonUpload(); };
      renderCatalog();
      return;
    }
    const customApp = (st.customApps || []).find(x => x.id === k);
    if (customApp) {
      if (customApp.fullscreen) {
        const winEl = body.closest('.win-instance');
        if (winEl) {
          winEl.style.background = customApp.bg || '#09090b';
          const hdrEl = winEl.querySelector('.win-header');
          if (hdrEl) hdrEl.style.display = 'none';
        }
        Object.assign(body.style, { padding: '44px 0 0 0', overflow: 'hidden', background: customApp.bg || '#09090b' });
      }
      const badge = mk('div', '', tr.sandboxBadge);
      Object.assign(badge.style, { fontSize: '10px', opacity: '0.55', padding: '4px 0', textAlign: 'center', fontWeight: '700', color: '#94a3b8' });
      body.appendChild(badge);
      if (customApp.blocks && !customApp.html && !customApp.js) {
        customApp.blocks.forEach(b => {
          if (b.type === 'button') {
            const btn = mk('button', 'chip active', b.text); Object.assign(btn.style, { width: '100%', padding: '12px', marginBottom: '8px', fontSize: '13px' });
            btn.onclick = () => { btn.textContent = b.reply; }; body.appendChild(btn);
          } else body.appendChild(mk('div', 'set-card', b.text));
        });
        return;
      }

      const frame = mk('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      Object.assign(frame.style, {
        width: '100%', height: 'calc(100% - 22px)', border: 'none',
        borderRadius: customApp.fullscreen ? '0px' : '16px', background: customApp.bg || '#09090b', display: 'block'
      });
      const getTs = () => new Date().toISOString().split('T')[0];
      const runtimeLogs = [`[${getTs()}] [KERNEL] Spawned Null-Origin PID ${Math.floor(1000 + Math.random() * 8999)}`];
      const onMsg = (ev) => {
        if (ev.source !== frame.contentWindow || !ev.data || ev.data.appId !== customApp.id) return;
        const ts = getTs();
        if (ev.data.type === 'VIOLATION') {
          runtimeLogs.push(`[${ts}] [TRAP] ${ev.data.detail}`);
          runtimeLogs.push(`[${ts}] [SIGKILL] Process terminated immediately by HyperFlux Sandbox Guard.`);
          window.removeEventListener('message', onMsg);
          body.style.padding = '16px';
          renderSecurityCrash(body, customApp.name, customApp.id, runtimeLogs);
        } else if (ev.data.type === 'LOG') {
          runtimeLogs.push(`[${ts}] [STDOUT] ${String(ev.data.detail).slice(0, 140)}`);
        }
      };
      window.addEventListener('message', onMsg);
      const secBootstrap = `<script>
        (() => {
          const id = ${JSON.stringify(customApp.id)};
          const send = (type, detail) => parent.postMessage({ appId: id, type, detail }, '*');
          const trap = (sym) => { send('VIOLATION', 'Illegal syscall/property access: ' + sym); throw new Error('EPERM: Operation not permitted (' + sym + ')'); };
          ['localStorage','sessionStorage','indexedDB','caches','openDatabase'].forEach(k => {
            try { Object.defineProperty(window, k, { get: () => trap('window.' + k) }); } catch(e) {}
          });
          try { Object.defineProperty(document, 'cookie', { get: () => trap('document.cookie'), set: () => trap('document.cookie') }); } catch(e) {}
          ['fetch','XMLHttpRequest','WebSocket','EventSource'].forEach(k => { window[k] = function() { trap(k); }; });
          window.onerror = (msg, src, line) => { send('VIOLATION', msg + ' (line ' + line + ')'); return true; };
          console.log = (...a) => send('LOG', a.join(' '));
        })();
      <\/script>`;
      const cspMeta = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:;">`;
      const baseStyle = `<style>*{box-sizing:border-box}html,body{width:100%;height:100%;margin:0;padding:${customApp.fullscreen ? '0' : '12px'};font-family:-apple-system,sans-serif;color:#fff;background:${customApp.bg || '#09090b'};user-select:none;overflow:hidden;}</style>`;
      frame.srcdoc = `<!DOCTYPE html><html><head>${cspMeta}${baseStyle}${secBootstrap}</head><body>${customApp.html || ''}<script>${customApp.js || ''}<\/script></body></html>`;
      body.appendChild(frame);
      return;
    }

    if (k === 'phone') {
      let num = ''; const disp = mk('div', 'calc-disp', tr.phonePh); disp.style.fontSize = '22px'; disp.style.textAlign = 'center';
      const pad = mk('div', 'calc-grid'); pad.style.gridTemplateColumns = 'repeat(3, 1fr)';
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '⌫'].forEach(d => {
        const b = mk('button', 'calc-btn', d); b.style.borderRadius = '99px';
        b.onclick = () => { num = d === '⌫' ? num.slice(0, -1) : num + d; disp.textContent = num || tr.phonePh; };
        pad.appendChild(b);
      });
      const call = mk('button', 'chip active', '📞 ' + tr.phoneCall); Object.assign(call.style, { width: '100%', padding: '14px', marginTop: '12px', background: '#22c55e', borderRadius: '99px', fontSize: '15px' });
      call.onclick = () => { if (num) disp.textContent = tr.phoneCalling + num + '...'; };
      body.append(disp, pad, call); return;
    }
    if (k === 'messages') {
      const list = mk('div', 'set-list');
      [['Alex', 'HyperFluxOS 1.6 Pro 🔥', '12:41'], ['Design', 'Dynamic Island & Liquid Glass', '11:15'], ['System', 'Anti-Jailbreak Guard Active', '09:00']].forEach(m => {
        const c = mk('div', 'set-item'); c.innerHTML = '<div><div style="font-weight:700">' + m + '</div><div style="font-size:12px;opacity:0.7;margin-top:2px">' + m + '</div></div><small style="opacity:0.5">' + m + '</small>';
        list.appendChild(c);
      });
      body.appendChild(list); return;
    }
    if (k === 'browser') {
      const bar = mk('input'); bar.placeholder = tr.browserPh;
      Object.assign(bar.style, { width: '100%', padding: '12px 14px', borderRadius: '14px', border: 'none', background: 'var(--card-win)', color: 'inherit', marginBottom: '12px', fontSize: '14px' });
      const grid = mk('div', 'origin-tiles');
      [['YouTube', 'Video'], ['Telegram', 'Chat'], ['GitHub', 'Code'], ['Weather', 'Forecast']].forEach(s => {
        const t = mk('div', 'origin-tile'); t.style.minHeight = '76px'; t.innerHTML = '<div class="origin-tile-title">' + s + '</div><div class="origin-tile-sub">' + s + '</div>';
        grid.appendChild(t);
      });
      body.append(bar, grid); return;
    }
    if (k === 'gallery') {
      const g = mk('div', 'wall-grid');
      ['linear-gradient(135deg,#f43f5e,#fb923c)', 'linear-gradient(135deg,#38bdf8,#6366f1)', 'linear-gradient(135deg,#10b981,#06b6d4)', 'linear-gradient(135deg,#a855f7,#ec4899)', 'linear-gradient(135deg,#facc15,#f97316)', 'linear-gradient(135deg,#1e293b,#3b82f6)'].forEach(bg => {
        const p = mk('div', 'wall-thumb'); p.style.aspectRatio = '1/1'; p.style.background = bg; g.appendChild(p);
      });
      body.appendChild(g); return;
    }
    if (k === 'wallet') {
      const card = mk('div', 'vis-stage'); Object.assign(card.style, { background: 'linear-gradient(135deg,#1e1b4b,#3b82f6,#06b6d4)', flexDirection: 'column', alignItems: 'flex-start', padding: '18px' });
      card.innerHTML = '<div style="font-size:11px;opacity:0.8">HYPERFLUX PAY • MIR</div><div style="font-size:28px;font-weight:900;margin:8px 0">48 920 ₽</div><div style="font-size:12px;opacity:0.8">•••• 4819</div>';
      body.appendChild(card); return;
    }
    if (k === 'files') {
      const bar = mk('div', 'set-card'); bar.innerHTML = '<div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:8px"><span>' + tr.walletMem + '</span><span>48.2 / 128 GB</span></div><div style="height:8px;border-radius:99px;background:rgba(128,128,128,0.2);overflow:hidden"><div style="width:38%;height:100%;background:#3b82f6"></div></div>';
      body.appendChild(bar); return;
    }
    if (k === 'calc') {
      let expr = '0'; const disp = mk('div', 'calc-disp', expr), grid = mk('div', 'calc-grid');
      ['C', '(', ')', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '⌫', '='].forEach(btnTxt => {
        const b = mk('button', 'calc-btn' + (['/', '*', '-', '+', '='].includes(btnTxt) ? ' op' : (btnTxt === 'C' ? ' ac' : '')), btnTxt);
        b.onclick = () => {
          if (btnTxt === 'C') expr = '0'; else if (btnTxt === '⌫') expr = expr.length > 1 ? expr.slice(0, -1) : '0';
          else if (btnTxt === '=') { try { expr = String(Function('"use strict";return (' + expr + ')')()); } catch (e) { expr = 'Error'; } }
          else expr = (expr === '0' || expr === 'Error') ? btnTxt : expr + btnTxt;
          disp.textContent = expr;
        };
        grid.appendChild(b);
      });
      body.append(disp, grid); return;
    }
    if (k === 'clock') {
      const watch = mk('div', 'sw-watch', fmtSw(HF.sw.ms)), row = mk('div', 'chip-row');
      const bStart = mk('button', 'chip active', HF.sw.running ? tr.clockPause : tr.clockStart), bReset = mk('button', 'chip', tr.clockReset);
      const syncUi = () => {
        watch.textContent = fmtSw(HF.sw.ms); const di = $('diTimer'); if (di) di.textContent = fmtSw(HF.sw.ms);
        if (HF.islandEl && !HF.activeWin) HF.islandEl.classList.toggle('island-active', HF.sw.running || HF.sw.ms > 0);
      };
      bStart.onclick = () => {
        if (HF.sw.running) { clearInterval(HF.sw.timer); HF.sw.running = false; bStart.textContent = tr.clockStart; }
        else { HF.sw.running = true; bStart.textContent = tr.clockPause; HF.sw.timer = setInterval(() => { HF.sw.ms += 100; syncUi(); }, 100); }
        syncUi();
      };
      bReset.onclick = () => { clearInterval(HF.sw.timer); HF.sw.running = false; HF.sw.ms = 0; bStart.textContent = tr.clockStart; if (HF.islandEl) HF.islandEl.classList.remove('island-active'); syncUi(); };
      row.append(bStart, bReset); body.append(watch, row); return;
    }
    if (k === 'music') {
      const disc = mk('div', 'vinyl-disc'), ttl = mk('div', '', 'HyperFlux Synthwave • 128 BPM'); ttl.style.textAlign = 'center'; ttl.style.fontWeight = '700';
      const btn = mk('button', 'chip active', tr.musicToggle); btn.style.width = '100%'; btn.style.marginTop = '14px'; btn.style.padding = '10px';
      btn.onclick = () => disc.classList.toggle('paused');
      body.append(disc, ttl, btn); return;
    }
    if (k === 'weather') {
      const card = mk('div', 'vis-stage'); card.style.background = 'linear-gradient(135deg,#0284c7,#38bdf8)';
      card.innerHTML = '<div class="vis-float" style="text-align:center"><div style="font-size:44px;font-weight:900">+24°</div><div style="font-size:12px;font-weight:700">' + tr.weatherCity + '</div></div>';
      body.appendChild(card); return;
    }
    if (k === 'compass') {
      let deg = 0; const dial = mk('div', 'compass-dial'), ndl = mk('div', 'compass-needle'); dial.appendChild(ndl);
      const btn = mk('button', 'chip active', tr.compassBtn); btn.style.width = '100%'; btn.style.padding = '10px';
      btn.onclick = () => { deg += 65; ndl.style.transform = 'rotate(' + deg + 'deg)'; };
      body.append(dial, btn); return;
    }
    if (k === 'camera') {
      const f = mk('div', 'cam-finder'); f.innerHTML = '<div class="vis-orb-spin"></div>';
      const sh = mk('button', 'cam-shutter'); sh.onclick = () => { f.style.opacity = '0.3'; setTimeout(() => f.style.opacity = '1', 120); };
      body.append(f, sh); return;
    }
    if (k === 'notes') {
      const ta = mk('textarea'); Object.assign(ta.style, { width: '100%', height: '260px', background: 'transparent', border: 'none', color: 'inherit', outline: 'none', fontSize: '15px' });
      ta.placeholder = tr.notePh; body.appendChild(ta); return;
    }
    const p = mk('p', '', HF.appName(k) + ' — ' + tr.appWorks); p.style.opacity = '0.7'; body.appendChild(p);
  };
  function openWallpaperPreview(title, applyFn, isStatic) {
    const tr = HF.t();
    const prev = { m: st.wallMode, sb: stripes.style.background, ob: orbsWrap.style.background, o1: orb1.style.background, o2: orb2.style.background, ab: auroraWrap.style.background, a1: aur1.style.background, a2: aur2.style.background, wi: D.wall.style.backgroundImage, sc: curStageCfg };
    applyFn();
    D.winLayer.style.opacity = '0'; D.winLayer.style.pointerEvents = 'none'; HF.blurLayer.style.display = 'none'; D.viewport.style.opacity = '0'; D.dock.style.opacity = '0';
    let pv = D.phone.querySelector('.wall-preview-overlay');
    if (!pv) { pv = mk('div', 'wall-preview-overlay'); D.phone.appendChild(pv); }
    pv.innerHTML = '';
    const topBar = mk('div', 'wp-top-bar'), badge = mk('div', '', title), closeBtn = mk('button', 'wp-close', '✕');
    Object.assign(badge.style, { background: 'rgba(24,24,27,0.7)', padding: '7px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: '700' });
    topBar.append(badge, closeBtn);
    const mock = mk('div', 'wp-mockup'), mClock = mk('div', 'wp-mock-clock', $('statusClock').textContent), mGrid = mk('div', 'wp-mock-grid');
    for (let i = 0; i < 8; i++) mGrid.appendChild(mk('div', 'wp-mock-icon'));
    mGrid.style.display = 'none'; mock.append(mClock, mGrid);
    const controls = mk('div', 'wp-controls'), modeRow = mk('div', 'chip-row');
    const setPv = (cls) => { D.phone.classList.remove('state-aod', 'state-lock', 'state-home'); D.phone.classList.add(cls); mClock.style.display = cls === 'state-home' ? 'none' : 'block'; mGrid.style.display = cls === 'state-home' ? 'grid' : 'none'; };
    const mkBtn = (lbl, cls, act) => {
      const b = mk('button', 'chip' + (act ? ' active' : ''), lbl);
      b.onclick = () => { modeRow.querySelectorAll('.chip').forEach(x => x.classList.remove('active')); b.classList.add('active'); setPv(cls); };
      return b;
    };
    if (!isStatic) modeRow.append(mkBtn(tr.pvAod, 'state-aod', false), mkBtn(tr.pvLock, 'state-lock', true), mkBtn(tr.pvHome, 'state-home', false));
    else modeRow.append(mkBtn(tr.pvLock, 'state-lock', true), mkBtn(tr.pvHome, 'state-home', false));
    const applyBtn = mk('button', 'chip active', tr.pvApply); applyBtn.style.width = '100%'; applyBtn.style.padding = '10px';
    const restore = () => { D.phone.classList.remove('state-aod', 'state-lock', 'state-home'); D.phone.classList.add('state-home'); pv.classList.remove('active'); D.winLayer.style.opacity = ''; D.winLayer.style.pointerEvents = ''; HF.blurLayer.style.display = ''; D.viewport.style.opacity = ''; D.dock.style.opacity = ''; };
    closeBtn.onclick = () => {
      if (prev.m === 'stage' && prev.sc) setSuperStage(prev.sc); else if (prev.m === 'eclipse') setSuperEclipse(prev.ob, prev.o1, prev.o2);
      else if (prev.m === 'aurora') setSuperAurora(prev.ab, prev.a1, prev.a2); else if (prev.m === 'image') { st.wallMode = 'image'; hideAllSuperWalls(); D.wall.style.backgroundImage = prev.wi; }
      else if (prev.m === 'stripes') setSuperStripes(prev.sb); else setStaticStripes(prev.sb);
      restore();
    };
    applyBtn.onclick = () => { HF.saveState(); restore(); };
    pv.onclick = (e) => { if (e.target !== pv) return; const bs = modeRow.querySelectorAll('.chip'); bs[(Array.from(bs).findIndex(b => b.classList.contains('active')) + 1) % bs.length].click(); };
    controls.append(modeRow, applyBtn); pv.append(topBar, mock, controls); setPv('state-lock'); pv.classList.add('active');
  }

  HF.initSettings = (win) => {
    const root = win.querySelector('#sRoot'), sub = win.querySelector('#sSub'), hdr = win.querySelector('.win-header');
    const showBack = (title, toFunc) => { hdr.innerHTML = ''; const b = mk('button', 'win-back', '‹'); b.onclick = toFunc; hdr.append(b, mk('span', '', title)); };
    const backToRoot = () => { sub.style.display = 'none'; root.style.display = 'flex'; hdr.innerHTML = ''; hdr.appendChild(mk('span', '', HF.appName('settings'))); };

    root.querySelectorAll('.set-item').forEach(it => it.onclick = () => {
      const sec = it.dataset.s, tr = HF.t();
      root.style.display = 'none'; sub.style.display = 'block'; sub.innerHTML = '';
      showBack(it.querySelector('.set-item-left div div').textContent, backToRoot);

      if (sec === 'about') {
        const hero = mk('div', 'vis-stage'); hero.style.background = 'linear-gradient(135deg,#1e1b4b,#311042)';
        hero.innerHTML = '<div class="vis-float" style="text-align:center"><div style="font-size:26px;font-weight:900;color:#fff;text-shadow:0 0 24px #a855f7">HyperFluxOS 1.6 Pro</div><div style="font-size:11px;opacity:0.8">Dynamic Island • Sandbox Guard</div></div>';
        sub.appendChild(hero);
        const nCard = mk('div', 'set-card'); nCard.appendChild(mk('span', 'set-label', tr.devName));
        const inp = mk('input'); inp.type = 'text'; inp.value = st.deviceName;
        Object.assign(inp.style, { width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit', fontWeight: '700' });
        inp.oninput = (e) => { st.deviceName = e.target.value || 'Phone'; const sEl = win.querySelector('#aboutSubName'); if (sEl) sEl.textContent = st.deviceName; HF.saveState(); };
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
        addCard(sub, tr.theme, [{ text: tr.light, act: !st.dark, fn: () => { st.dark = false; document.body.classList.remove('dark-theme'); HF.setContrast(true); HF.saveState(); it.click(); } }, { text: tr.dark, act: st.dark, fn: () => { st.dark = true; document.body.classList.add('dark-theme'); HF.setContrast(true); HF.saveState(); it.click(); } }]);
        const bCard = mk('div', 'set-card'); bCard.appendChild(mk('span', 'set-label', tr.bright));
        const rng = mk('input'); rng.type = 'range'; rng.min = 0; rng.max = 75; rng.value = 0; rng.oninput = (e) => $('brightnessOverlay').style.opacity = e.target.value / 100;
        bCard.appendChild(rng); sub.appendChild(bCard);
      } else if (sec === 'wall') {
        const tSt = mk('div'), tSu = mk('div'); tSu.style.display = 'none';
        const tabs = mk('div', 'set-card'), row = mk('div', 'chip-row');
        const b1 = mk('button', 'chip active', tr.tabWall), b2 = mk('button', 'chip', tr.tabSuper), b3 = mk('button', 'chip', tr.tabFiles);
        b1.onclick = () => { b1.classList.add('active'); b2.classList.remove('active'); tSt.style.display = 'block'; tSu.style.display = 'none'; };
        b2.onclick = () => { b2.classList.add('active'); b1.classList.remove('active'); tSt.style.display = 'none'; tSu.style.display = 'block'; };
        b3.onclick = () => $('wallpaperInput').click();
        row.append(b1, b2, b3); tabs.appendChild(row); sub.appendChild(tabs);

        const addG = (par, lbl, list, rTh, ap, isSt) => {
          const c = mk('div', 'set-card'); c.appendChild(mk('span', 'set-label', lbl)); const g = mk('div', 'wall-grid');
          list.forEach(p => { const card = mk('div', 'wall-card'), th = mk('div', 'wall-thumb'); rTh(th, p); card.append(th, mk('span', 'wall-card-name', p.name)); card.onclick = () => openWallpaperPreview(p.name, () => ap(p), isSt); g.appendChild(card); });
          c.appendChild(g); par.appendChild(c);
        };
        addG(tSt, tr.catColor, STRIPE_COLORS, (th, p) => { th.style.background = p.bg; }, (p) => setStaticStripes(p.full), true);
        addG(tSu, tr.catColor, STRIPE_COLORS, (th, p) => { th.style.background = p.bg; }, (p) => setSuperStripes(p.full), false);
        const geoBg = 'linear-gradient(160deg,#f8fafc 0%,#e0f2fe 55%,#bae6fd 100%)', geoShapes = ['geo-cube', 'geo-pyr', 'geo-sph', 'geo-pri', 'geo-tor', 'geo-oct', 'geo-cyl', 'geo-cone'];
        addG(tSu, tr.catGeo, [
          { name: 'Мультиколор', c: ['linear-gradient(135deg,#f43f5e,#fb7185)', 'linear-gradient(135deg,#0ea5e9,#38bdf8)', 'linear-gradient(135deg,#10b981,#34d399)', 'linear-gradient(135deg,#f59e0b,#fbbf24)'] },
          { name: 'Красные', c: ['linear-gradient(135deg,#dc2626,#ef4444)', 'linear-gradient(135deg,#e11d48,#f43f5e)', 'linear-gradient(135deg,#991b1b,#dc2626)', 'linear-gradient(135deg,#fb7185,#fda4af)'] },
          { name: 'Зелёные', c: ['linear-gradient(135deg,#059669,#10b981)', 'linear-gradient(135deg,#16a34a,#22c55e)', 'linear-gradient(135deg,#0d9488,#14b8a6)', 'linear-gradient(135deg,#34d399,#6ee7b7)'] },
          { name: 'Голубые', c: ['linear-gradient(135deg,#0284c7,#0ea5e9)', 'linear-gradient(135deg,#2563eb,#3b82f6)', 'linear-gradient(135deg,#0891b2,#06b6d4)', 'linear-gradient(135deg,#38bdf8,#7dd3fc)'] },
          { name: 'Розовые', c: ['linear-gradient(135deg,#db2777,#ec4899)', 'linear-gradient(135deg,#e11d48,#f43f5e)', 'linear-gradient(135deg,#c026d3,#d946ef)', 'linear-gradient(135deg,#f472b6,#f9a8d4)'] },
          { name: 'Жёлтые', c: ['linear-gradient(135deg,#d97706,#f59e0b)', 'linear-gradient(135deg,#eab308,#facc15)', 'linear-gradient(135deg,#ea580c,#f97316)', 'linear-gradient(135deg,#fde047,#fef08a)'] }
        ], (th, p) => { th.style.background = geoBg; const m = mk('div', 'mini-geo'); m.style.background = p.c[0]; m.style.borderRadius = '6px'; m.style.top = '28%'; m.style.left = '26%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-geo', bg: geoBg, shapes: geoShapes, colors: p.c, count: 8 }), false);

        addG(tSu, tr.catCrystal, [
          { name: 'Аметист (Dark)', bg: '#09090b', c: ['linear-gradient(135deg,rgba(168,85,247,0.6),rgba(56,189,248,0.25))', 'linear-gradient(135deg,rgba(236,72,153,0.5),rgba(99,102,241,0.2))'] },
          { name: 'Изумруд (Dark)', bg: '#04120e', c: ['linear-gradient(135deg,rgba(16,185,129,0.55),rgba(6,182,212,0.2))', 'linear-gradient(135deg,rgba(52,211,153,0.45),rgba(16,185,129,0.15))'] },
          { name: 'Рубин (Dark)', bg: '#180508', c: ['linear-gradient(135deg,rgba(244,63,94,0.6),rgba(251,146,60,0.25))', 'linear-gradient(135deg,rgba(225,29,72,0.5),rgba(244,63,94,0.2))'] },
          { name: 'Ледник (Light)', bg: '#e0f2fe', c: ['linear-gradient(135deg,rgba(14,165,233,0.45),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(56,189,248,0.35),rgba(255,255,255,0.7))'] },
          { name: 'Розовый кварц (Light)', bg: '#fff1f2', c: ['linear-gradient(135deg,rgba(244,63,94,0.32),rgba(255,255,255,0.85))', 'linear-gradient(135deg,rgba(192,132,252,0.28),rgba(255,255,255,0.75))'] },
          { name: 'Цитрин (Light)', bg: '#fefce8', c: ['linear-gradient(135deg,rgba(245,158,11,0.38),rgba(255,255,255,0.85))', 'linear-gradient(135deg,rgba(250,204,21,0.32),rgba(255,255,255,0.75))'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c[0]; m.style.width = '36px'; m.style.height = '44px'; m.style.top = '24%'; m.style.left = '22%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-crystal', bg: p.bg, colors: p.c, count: 2 }), false);

        addG(tSu, tr.catOrbit, [
          { name: 'Гелиос', bg: '#050816', c: ['radial-gradient(circle,#fde047,#f97316)', '#38bdf8', '#f43f5e', '#a855f7'] },
          { name: 'Крио-система', bg: '#041418', c: ['radial-gradient(circle,#67e8f9,#0284c7)', '#34d399', '#818cf8', '#f8fafc'] },
          { name: 'Красный карлик', bg: '#180508', c: ['radial-gradient(circle,#fb7185,#dc2626)', '#fbbf24', '#38bdf8', '#e2e8f0'] },
          { name: 'Дневное небо', bg: '#e0f2fe', c: ['radial-gradient(circle,#f59e0b,#ea580c)', '#0284c7', '#10b981', '#6366f1'] },
          { name: 'Пастель', bg: '#faf5ff', c: ['radial-gradient(circle,#c084fc,#9333ea)', '#38bdf8', '#f472b6', '#fbbf24'] },
          { name: 'Утро', bg: '#fffbeb', c: ['radial-gradient(circle,#fb923c,#ea580c)', '#14b8a6', '#3b82f6', '#ec4899'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c[0]; m.style.borderRadius = '50%'; m.style.top = '32%'; m.style.left = '28%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-orbit', bg: p.bg, colors: p.c, count: 4 }), false);

        addG(tSu, tr.catMono, [
          { name: 'Неон-грани', bg: '#09090b', c: ['linear-gradient(180deg,#06b6d4,#1d4ed8)', 'linear-gradient(180deg,#a855f7,#ec4899)', 'linear-gradient(180deg,#10b981,#047857)'] },
          { name: 'Золото', bg: '#141008', c: ['linear-gradient(180deg,#fde047,#d97706)', 'linear-gradient(180deg,#fb923c,#b45309)', 'linear-gradient(180deg,#facc15,#a16207)'] },
          { name: 'Обсидиан', bg: '#0f172a', c: ['linear-gradient(180deg,#f43f5e,#9f1239)', 'linear-gradient(180deg,#6366f1,#312e81)', 'linear-gradient(180deg,#38bdf8,#0369a1)'] },
          { name: 'Серебро', bg: '#f1f5f9', c: ['linear-gradient(180deg,#94a3b8,#cbd5e1)', 'linear-gradient(180deg,#38bdf8,#0284c7)', 'linear-gradient(180deg,#64748b,#94a3b8)'] },
          { name: 'Белый мрамор', bg: '#ffffff', c: ['linear-gradient(180deg,#e2e8f0,#94a3b8)', 'linear-gradient(180deg,#fda4af,#f43f5e)', 'linear-gradient(180deg,#fde047,#eab308)'] },
          { name: 'Лазурь', bg: '#f0f9ff', c: ['linear-gradient(180deg,#7dd3fc,#0284c7)', 'linear-gradient(180deg,#a5b4fc,#4f46e5)', 'linear-gradient(180deg,#6ee7b7,#059669)'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c[0]; m.style.width = '14px'; m.style.height = '54px'; m.style.top = '22%'; m.style.left = '38%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-mono', bg: p.bg, colors: p.c, count: 3 }), false);

        addG(tSu, tr.catPrism, [
          { name: 'Обсидиан', bg: '#09090b', c: ['linear-gradient(135deg,rgba(56,189,248,0.45),rgba(168,85,247,0.2))', 'linear-gradient(135deg,rgba(236,72,153,0.4),rgba(59,130,246,0.15))'] },
          { name: 'Сапфир', bg: '#0c192c', c: ['linear-gradient(135deg,rgba(14,165,233,0.55),rgba(37,99,235,0.2))', 'linear-gradient(135deg,rgba(99,102,241,0.45),rgba(56,189,248,0.15))'] },
          { name: 'Рубин', bg: '#1c0a10', c: ['linear-gradient(135deg,rgba(244,63,94,0.55),rgba(225,29,72,0.2))', 'linear-gradient(135deg,rgba(251,146,60,0.4),rgba(244,63,94,0.15))'] },
          { name: 'Жемчуг', bg: '#f1f5f9', c: ['linear-gradient(135deg,rgba(148,163,184,0.4),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(56,189,248,0.28),rgba(255,255,255,0.7))'] },
          { name: 'Ледяная мята', bg: '#ecfdf5', c: ['linear-gradient(135deg,rgba(16,185,129,0.35),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(6,182,212,0.3),rgba(255,255,255,0.7))'] },
          { name: 'Розовый кварц', bg: '#fff1f2', c: ['linear-gradient(135deg,rgba(244,63,94,0.32),rgba(255,255,255,0.8))', 'linear-gradient(135deg,rgba(192,132,252,0.28),rgba(255,255,255,0.7))'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c[0]; m.style.width = '38px'; m.style.height = '38px'; m.style.borderRadius = '8px'; m.style.top = '24%'; m.style.left = '20%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-prism', bg: p.bg, colors: p.c, count: 2 }), false);

        addG(tSu, tr.catNebula, [
          { name: 'Орион', bg: '#050816', c: ['#3b82f6', '#93c5fd', '#6366f1'] },
          { name: 'Сверхновая', bg: '#120804', c: ['#f97316', '#fde047', '#ef4444'] },
          { name: 'Изумруд', bg: '#04120e', c: ['#10b981', '#6ee7b7', '#06b6d4'] },
          { name: 'Маджента', bg: '#140512', c: ['#ec4899', '#f9a8d4', '#a855f7'] },
          { name: 'Ультрафиолет', bg: '#0b0518', c: ['#8b5cf6', '#c4b5fd', '#ec4899'] },
          { name: 'Тёмная материя', bg: '#09090b', c: ['#a1a1aa', '#ffffff', '#52525b'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.borderRadius = '50%'; m.style.width = '34px'; m.style.height = '34px'; m.style.top = '30%'; m.style.left = '24%'; m.style.border = '2px solid ' + p.c[0]; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-nebula', bg: p.bg, colors: p.c, count: 3 }), false);

        addG(tSu, tr.catWaves, [
          { name: 'Ночной индиго', bg: '#0f172a', c: ['linear-gradient(135deg,#3b82f6,#1d4ed8)', 'linear-gradient(135deg,#6366f1,#4338ca)'] },
          { name: 'Вулкан', bg: '#180909', c: ['linear-gradient(135deg,#ef4444,#b91c1c)', 'linear-gradient(135deg,#f97316,#c2410c)'] },
          { name: 'Неон океан', bg: '#041418', c: ['linear-gradient(135deg,#06b6d4,#0e7490)', 'linear-gradient(135deg,#10b981,#047857)'] },
          { name: 'Утренний шёлк', bg: '#fefce8', c: ['linear-gradient(135deg,#fde047,#facc15)', 'linear-gradient(135deg,#fdba74,#fb923c)'] },
          { name: 'Лаванда', bg: '#f5f3ff', c: ['linear-gradient(135deg,#c4b5fd,#a78bfa)', 'linear-gradient(135deg,#f0abfc,#e879f9)'] },
          { name: 'Мятный бриз', bg: '#ecfdf5', c: ['linear-gradient(135deg,#6ee7b7,#34d399)', 'linear-gradient(135deg,#7dd3fc,#38bdf8)'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.background = p.c[0]; m.style.width = '140%'; m.style.height = '42px'; m.style.borderRadius = '40%'; m.style.bottom = '14%'; m.style.left = '-20%'; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-waves', bg: p.bg, colors: p.c, count: 2 }), false);

        addG(tSu, tr.catRings, [
          { name: 'Пульсар', bg: '#09090b', c: ['#22d3ee', '#06b6d4', '#0284c7'] },
          { name: 'Золото', bg: '#141008', c: ['#facc15', '#f59e0b', '#d97706'] },
          { name: 'Изумруд', bg: '#06140e', c: ['#34d399', '#10b981', '#059669'] },
          { name: 'Зенит', bg: '#fffbeb', c: ['#f59e0b', '#fb923c', '#facc15'] },
          { name: 'Небеса', bg: '#f0f9ff', c: ['#0284c7', '#38bdf8', '#6366f1'] },
          { name: 'Персик', bg: '#fff1f2', c: ['#f43f5e', '#fb7185', '#fb923c'] }
        ], (th, p) => { th.style.background = p.bg; const m = mk('div', 'mini-geo'); m.style.borderRadius = '50%'; m.style.width = '36px'; m.style.height = '36px'; m.style.top = '28%'; m.style.left = '22%'; m.style.border = '2px solid ' + p.c; th.appendChild(m); }, (p) => setSuperStage({ mode: 'mode-rings', bg: p.bg, colors: p.c, count: 3 }), false);

        addG(tSu, tr.catEclipse, [
          { name: 'Огненное', bg: 'radial-gradient(circle,#1c1917,#09090b)', c1: 'radial-gradient(circle,#f97316,#dc2626 85%)', c2: 'radial-gradient(circle,#fbbf24,#ea580c 85%)' },
          { name: 'Неоновая корона', bg: 'radial-gradient(circle,#1e1b4b,#09090b)', c1: 'radial-gradient(circle,#06b6d4,#3b82f6 85%)', c2: 'radial-gradient(circle,#a855f7,#6366f1 85%)' },
          { name: 'Багровое', bg: 'radial-gradient(circle,#180508,#09090b)', c1: 'radial-gradient(circle,#e11d48,#881337 85%)', c2: 'radial-gradient(circle,#fb7185,#be123c 85%)' },
          { name: 'Дневная корона', bg: 'linear-gradient(160deg,#fffbeb,#fef3c7)', c1: 'radial-gradient(circle,#fb923c,#f97316 85%)', c2: 'radial-gradient(circle,#fde047,#f59e0b 85%)' },
          { name: 'Лазурное', bg: 'linear-gradient(160deg,#f0f9ff,#bae6fd)', c1: 'radial-gradient(circle,#38bdf8,#0284c7 85%)', c2: 'radial-gradient(circle,#818cf8,#4f46e5 85%)' },
          { name: 'Розовый рассвет', bg: 'linear-gradient(160deg,#fff1f2,#fecdd3)', c1: 'radial-gradient(circle,#fb7185,#e11d48 85%)', c2: 'radial-gradient(circle,#f472b6,#db2777 85%)' }
        ], (th, p) => { th.style.background = p.bg; const o = mk('div', 'mini-geo'); o.style.borderRadius = '50%'; o.style.background = p.c1; o.style.top = '25%'; o.style.left = '24%'; th.appendChild(o); }, (p) => setSuperEclipse(p.bg, p.c1, p.c2), false);

        addG(tSu, tr.catAurora, [
          { name: 'Изумрудная ночь', bg: 'linear-gradient(180deg,#020617,#0f172a)', w1: 'linear-gradient(90deg,transparent,#10b981,#06b6d4,transparent)', w2: 'linear-gradient(90deg,transparent,#34d399,#3b82f6,transparent)' },
          { name: 'Фиолетовый рассвет', bg: 'linear-gradient(180deg,#1e1b4b,#09090b)', w1: 'linear-gradient(90deg,transparent,#a855f7,#ec4899,transparent)', w2: 'linear-gradient(90deg,transparent,#6366f1,#f43f5e,transparent)' },
          { name: 'Солнечный шторм', bg: 'linear-gradient(180deg,#180909,#09090b)', w1: 'linear-gradient(90deg,transparent,#f97316,#facc15,transparent)', w2: 'linear-gradient(90deg,transparent,#ef4444,#fb923c,transparent)' },
          { name: 'Ледяной рассвет', bg: 'linear-gradient(180deg,#e0f2fe,#f8fafc)', w1: 'linear-gradient(90deg,transparent,#38bdf8,#818cf8,transparent)', w2: 'linear-gradient(90deg,transparent,#2dd4bf,#60a5fa,transparent)' },
          { name: 'Мятное утро', bg: 'linear-gradient(180deg,#ecfdf5,#f0fdfa)', w1: 'linear-gradient(90deg,transparent,#10b981,#2dd4bf,transparent)', w2: 'linear-gradient(90deg,transparent,#34d399,#38bdf8,transparent)' },
          { name: 'Сакура', bg: 'linear-gradient(180deg,#fff1f2,#fdf2f8)', w1: 'linear-gradient(90deg,transparent,#f43f5e,#ec4899,transparent)', w2: 'linear-gradient(90deg,transparent,#fb7185,#c084fc,transparent)' }
        ], (th, p) => { th.style.background = p.bg; const w = mk('div', 'mini-geo'); w.style.background = p.w1; w.style.width = '140%'; w.style.left = '-20%'; w.style.top = '40%'; th.appendChild(w); }, (p) => setSuperAurora(p.bg, p.w1, p.w2), false);
        sub.append(tSt, tSu);      } else if (sec === 'theme') {
        const renderThemeHub = () => {
          sub.innerHTML = ''; showBack(tr.sTheme, backToRoot);
          const grid = mk('div', 'origin-tiles');
          const mkTile = (title, subTxt, wide, fn) => {
            const tEl = mk('div', 'origin-tile' + (wide ? ' wide' : ''));
            const box = mk('div'); box.append(mk('div', 'origin-tile-title', title), mk('div', 'origin-tile-sub', subTxt));
            tEl.append(box, mk('span', '', '›')); tEl.onclick = fn; return tEl;
          };
          grid.append(
            mkTile(tr.subIcons, tr.subIconsSub, false, () => openSubTheme('icons')),
            mkTile(tr.subLock, tr.subLockSub, false, () => openSubTheme('lock')),
            mkTile(tr.subWidgets, tr.subWidgetsSub, false, () => openSubTheme('widgets')),
            mkTile(tr.subAnim, tr.subAnimSub, false, () => openSubTheme('anim')),
            mkTile(tr.subGlass, tr.subGlassSub, true, () => openSubTheme('glass'))
          );
          sub.appendChild(grid);


        };
        const openSubTheme = (mode) => {
          const titles = { icons: tr.subIcons, lock: tr.subLock, widgets: tr.subWidgets, anim: tr.subAnim, glass: tr.subGlass };
          sub.innerHTML = ''; showBack(titles[mode], renderThemeHub);
          if (mode === 'icons') {
            const vis = mk('div', 'vis-stage'); vis.style.background = 'linear-gradient(135deg,#1e293b,#0f172a)';
            const row = mk('div', 'vis-icons-row');
            ['phone', 'gallery', 'music', 'settings'].forEach(k => { const b = mk('div', 'vis-mini-box'); HF.renderAppIcon(b, k, true); b.style.transform = 'scale(' + st.iconScale + ')'; row.appendChild(b); });
            vis.appendChild(row); sub.appendChild(vis);
            addCard(sub, tr.icStyle, [
              { text: tr.icNew, act: st.iconPack === 'new', fn: () => { st.iconPack = 'new'; HF.render(); openSubTheme('icons'); } },
              { text: tr.icClassic, act: st.iconPack === 'classic', fn: () => { st.iconPack = 'classic'; HF.render(); openSubTheme('icons'); } },
              { text: tr.icDark, act: st.iconPack === 'dark', fn: () => { st.iconPack = 'dark'; HF.render(); openSubTheme('icons'); } },
              { text: tr.icTint, act: st.iconPack === 'tint', fn: () => { st.iconPack = 'tint'; HF.render(); openSubTheme('icons'); } }
            ]);
            const szC = mk('div', 'set-card'); szC.appendChild(mk('span', 'set-label', tr.icSize + ' (' + Math.round(st.iconScale * 100) + '%)'));
            const szR = mk('input'); szR.type = 'range'; szR.min = 80; szR.max = 115; szR.value = Math.round(st.iconScale * 100);
            szR.oninput = (e) => { st.iconScale = Number(e.target.value) / 100; HF.render(); }; szC.appendChild(szR); sub.appendChild(szC);
            addCard(sub, tr.icShape, [
              { text: tr.sq, act: st.radius === '10px', fn: () => { st.radius = '10px'; document.documentElement.style.setProperty('--icon-radius', '10px'); HF.saveState(); openSubTheme('icons'); } },
              { text: tr.rSq, act: st.radius === '16px', fn: () => { st.radius = '16px'; document.documentElement.style.setProperty('--icon-radius', '16px'); HF.saveState(); openSubTheme('icons'); } },
              { text: tr.rnd, act: st.radius === '28px', fn: () => { st.radius = '28px'; document.documentElement.style.setProperty('--icon-radius', '28px'); HF.saveState(); openSubTheme('icons'); } }
            ]);
          } else if (mode === 'lock') {
            addCard(sub, tr.aodOn, [{ text: tr.on, act: st.aodEnabled, fn: () => { st.aodEnabled = true; HF.saveState(); openSubTheme('lock'); } }, { text: tr.off, act: !st.aodEnabled, fn: () => { st.aodEnabled = false; HF.saveState(); openSubTheme('lock'); } }]);
            addCard(sub, tr.aodWall, [{ text: tr.on, act: st.aodWallpaper, fn: () => { st.aodWallpaper = true; HF.applyVisualPrefs(); HF.saveState(); openSubTheme('lock'); } }, { text: tr.off, act: !st.aodWallpaper, fn: () => { st.aodWallpaper = false; HF.applyVisualPrefs(); HF.saveState(); openSubTheme('lock'); } }]);
            addCard(sub, tr.lPos, [{ text: tr.top, act: st.lockPos === 'pos-top', fn: () => { st.lockPos = 'pos-top'; D.clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); D.clockBox.classList.add('pos-top'); HF.saveState(); openSubTheme('lock'); } }, { text: tr.mid, act: st.lockPos === 'pos-mid', fn: () => { st.lockPos = 'pos-mid'; D.clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); D.clockBox.classList.add('pos-mid'); HF.saveState(); openSubTheme('lock'); } }, { text: tr.bot, act: st.lockPos === 'pos-bot', fn: () => { st.lockPos = 'pos-bot'; D.clockBox.classList.remove('pos-top', 'pos-mid', 'pos-bot'); D.clockBox.classList.add('pos-bot'); HF.saveState(); openSubTheme('lock'); } }]);
            addCard(sub, tr.alignW, [{ text: tr.left, fn: () => { D.clockBox.style.alignItems = 'flex-start'; D.clockBox.style.textAlign = 'left'; HF.saveState(); } }, { text: tr.center, fn: () => { D.clockBox.style.alignItems = 'center'; D.clockBox.style.textAlign = 'center'; HF.saveState(); } }, { text: tr.right, fn: () => { D.clockBox.style.alignItems = 'flex-end'; D.clockBox.style.textAlign = 'right'; HF.saveState(); } }]);
            addCard(sub, tr.lView, [{ text: tr.hor, fn: () => { st.lockVert = false; D.clockBox.classList.remove('vertical'); HF.saveState(); } }, { text: tr.ver, fn: () => { st.lockVert = true; D.clockBox.classList.add('vertical'); HF.saveState(); } }]);
            addCard(sub, tr.cMode, [{ text: tr.cOne, act: !st.clockTwoColor, fn: () => { st.clockTwoColor = false; $('lockM').style.color = $('lockH').style.color; HF.render(); openSubTheme('lock'); } }, { text: tr.cTwo, act: st.clockTwoColor, fn: () => { st.clockTwoColor = true; HF.saveState(); openSubTheme('lock'); } }]);
            const cC = mk('div', 'set-card'), cR = mk('div', 'chip-row');
            const mkP = (lbl, cur, cb) => { const l = mk('label', 'color-picker-btn', lbl + ' '), i = mk('input'); i.type = 'color'; i.value = cur; i.oninput = (e) => { cb(e.target.value); HF.render(); }; l.appendChild(i); return l; };
            cR.appendChild(mkP(tr.cPickH, '#ffffff', (v) => { $('lockH').style.color = v; if (!st.clockTwoColor) $('lockM').style.color = v; }));
            if (st.clockTwoColor) cR.appendChild(mkP(tr.cPickM, '#ef4444', (v) => { $('lockM').style.color = v; }));
            cC.appendChild(cR); sub.appendChild(cC);
            addCard(sub, tr.cGlow, [{ text: tr.on, act: st.clockGlow, fn: () => { st.clockGlow = true; HF.render(); openSubTheme('lock'); } }, { text: tr.off, act: !st.clockGlow, fn: () => { st.clockGlow = false; HF.render(); openSubTheme('lock'); } }]);
          } else if (mode === 'widgets') {
            addCard(sub, tr.wClock, [{ text: tr.add, fn: () => { if (!st.pages.some(pg => pg.some(x => x && x.type === 'widget'))) { st.pages[0][0] = { type: 'widget', key: 'clock_w' }; HF.render(); } } }, { text: tr.del, fn: () => { st.pages.forEach(pg => pg.forEach((x, idx) => { if (x && x.type === 'widget') pg[idx] = null; })); HF.render(); } }, { text: st.widgetVert ? tr.toHor : tr.toVer, fn: () => { st.widgetVert = !st.widgetVert; HF.render(); openSubTheme('widgets'); } }]);
            addCard(sub, tr.wGlass, [{ text: tr.wTrans, act: !st.widgetGlass, fn: () => { st.widgetGlass = false; HF.render(); openSubTheme('widgets'); } }, { text: tr.wBlur, act: st.widgetGlass, fn: () => { st.widgetGlass = true; HF.render(); openSubTheme('widgets'); } }]);
          } else if (mode === 'anim') {
            addCard(sub, tr.budgetMode, [{ text: tr.off, act: !st.budgetMode, fn: () => { st.budgetMode = false; HF.applyVisualPrefs(); HF.saveState(); openSubTheme('anim'); } }, { text: tr.on, act: st.budgetMode, fn: () => { st.budgetMode = true; HF.applyVisualPrefs(); HF.saveState(); openSubTheme('anim'); } }]);
            addCard(sub, tr.enhAnim, [{ text: tr.on, act: st.enhAnim, fn: () => { st.enhAnim = true; HF.saveState(); openSubTheme('anim'); } }, { text: tr.off, act: !st.enhAnim, fn: () => { st.enhAnim = false; HF.saveState(); openSubTheme('anim'); } }]);
            addCard(sub, tr.enhTex, [{ text: tr.on, act: st.enhTex, fn: () => { st.enhTex = true; HF.blurLayer.classList.add('active'); HF.saveState(); openSubTheme('anim'); } }, { text: tr.off, act: !st.enhTex, fn: () => { st.enhTex = false; HF.blurLayer.classList.remove('active'); HF.saveState(); openSubTheme('anim'); } }]);
            addCard(sub, tr.animSpd, [
              { text: tr.fast, act: st.speed === 0.75, fn: () => { st.speed = 0.75; document.documentElement.style.setProperty('--anim-speed', 0.75); HF.saveState(); openSubTheme('anim'); } },
              { text: tr.std, act: st.speed === 1, fn: () => { st.speed = 1; document.documentElement.style.setProperty('--anim-speed', 1); HF.saveState(); openSubTheme('anim'); } },
              { text: tr.slow, act: st.speed === 1.45, fn: () => { st.speed = 1.45; document.documentElement.style.setProperty('--anim-speed', 1.45); HF.saveState(); openSubTheme('anim'); } }
            ]);
            addCard(sub, tr.nav, [{ text: tr.gest, act: D.gestZone.style.display !== 'none', fn: () => { D.gestZone.style.display = 'flex'; $('navButtons').style.display = 'none'; HF.saveState(); openSubTheme('anim'); } }, { text: tr.btns3, act: D.gestZone.style.display === 'none', fn: () => { D.gestZone.style.display = 'none'; $('navButtons').style.display = 'flex'; HF.saveState(); openSubTheme('anim'); } }]);
          } else {
            const vis = mk('div', 'vis-stage'); vis.style.background = 'linear-gradient(135deg,#ec4899,#3b82f6)';
            vis.innerHTML = '<div class="vis-float" style="padding:16px 26px;border-radius:20px;font-weight:800;background:rgba(255,255,255,0.22);backdrop-filter:blur(20px) saturate(1.8);border:1px solid rgba(255,255,255,0.5);box-shadow:inset 1.5px 1.5px 2px rgba(255,100,150,0.6),inset -1.5px -1.5px 2px rgba(56,189,248,0.7)">Liquid Glass iOS</div>';
            sub.appendChild(vis);
            addCard(sub, tr.subGlass, [{ text: tr.on, act: st.liquidGlass, fn: () => { st.liquidGlass = true; HF.applyVisualPrefs(); HF.saveState(); openSubTheme('glass'); } }, { text: tr.off, act: !st.liquidGlass, fn: () => { st.liquidGlass = false; HF.applyVisualPrefs(); HF.saveState(); openSubTheme('glass'); } }]);
          }
        };
        renderThemeHub();
      } else if (sec === 'pass') {
        addCard(sub, tr.fpAnim, [
          { text: tr.fpClean, act: st.fpFx === 'fx-clean', fn: () => { st.fpFx = 'fx-clean'; HF.saveState(); it.click(); } },
          { text: tr.fpCyber, act: st.fpFx === 'fx-cyber', fn: () => { st.fpFx = 'fx-cyber'; HF.saveState(); it.click(); } },
          { text: tr.fpSolar, act: st.fpFx === 'fx-solar', fn: () => { st.fpFx = 'fx-solar'; HF.saveState(); it.click(); } },
          { text: tr.fpQuant, act: st.fpFx === 'fx-quantum', fn: () => { st.fpFx = 'fx-quantum'; HF.saveState(); it.click(); } }
        ]);
        addCard(sub, tr.pinTitle, [
          { text: tr.pinOff, act: !st.pinCode, fn: () => { st.pinCode = ''; HF.saveState(); it.click(); } },
          { text: tr.pinSet, act: !!st.pinCode, fn: () => { st.pinCode = '1234'; HF.saveState(); it.click(); } }
        ]);
      } else if (sec === 'utils') {
        const rC = mk('div', 'set-card'); rC.appendChild(mk('span', 'set-label', tr.uRadius));
        const rR = mk('input'); rR.type = 'range'; rR.min = 0; rR.max = 46; rR.value = st.frameRadius;
        rR.oninput = (e) => { st.frameRadius = Number(e.target.value); HF.applyVisualPrefs(); HF.saveState(); };
        rC.appendChild(rR); sub.appendChild(rC);
        const bC = mk('div', 'set-card'); bC.appendChild(mk('span', 'set-label', tr.uBezel));
        const bR = mk('input'); bR.type = 'range'; bR.min = 2; bR.max = 16; bR.value = st.bezelWidth;
        bR.oninput = (e) => { st.bezelWidth = Number(e.target.value); HF.applyVisualPrefs(); HF.saveState(); };
        bC.appendChild(bR); sub.appendChild(bC);
        addCard(sub, tr.restore, [{ text: tr.resetBtn, danger: true, full: true, fn: () => { localStorage.removeItem('hyperflux_save_v16p'); location.reload(); } }]);
      } else if (sec === 'lang') {
        addCard(sub, tr.langTitle, [
          { text: 'Русский (RU)', act: st.lang === 'ru', fn: () => { st.lang = 'ru'; HF.render(); HF.closeWin(0); } },
          { text: 'English (EN)', act: st.lang === 'en', fn: () => { st.lang = 'en'; HF.render(); HF.closeWin(0); } },
          { text: '中文 (ZH)', act: st.lang === 'zh', fn: () => { st.lang = 'zh'; HF.render(); HF.closeWin(0); } }
        ]);
      }
    });
  };
  $('wallpaperInput').onchange = (e) => {
    const f = e.target.files.item(0);
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => {
      st.wallMode = 'image';
      curStageCfg = null;
      hideAllSuperWalls();
      D.wall.style.backgroundImage = 'url(' + ev.target.result + ')';
      HF.saveState();
    };
    r.readAsDataURL(f);
  };

  let sy = 0, sx = 0, drag = false, gestMoved = false, lastY = 0, lastT = 0, peakVelY = 0;
  D.gestZone.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    sy = e.clientY; sx = e.clientX; lastY = sy; lastT = performance.now(); peakVelY = 0; drag = true; gestMoved = false;
    D.gestZone.setPointerCapture(e.pointerId);
  });
  D.gestZone.addEventListener('pointermove', (e) => {
    if (!drag || !HF.activeWin) return;
    const now = performance.now(), dt = now - lastT;
    if (dt > 2) {
      const v = (lastY - e.clientY) / dt;
      if (v > peakVelY) peakVelY = v;
      lastY = e.clientY; lastT = now;
    }
    const dy = sy - e.clientY, dx = e.clientX - sx;
    if (dy > 4) {
      const el = HF.activeWin.el;
      if (!gestMoved) {
        gestMoved = true;
        el.style.transitionProperty = 'top, left, width, height, border-radius, opacity';
        el.style.transformOrigin = 'center center';
      }
      if (HF.activeWin.budgetGest) {
        el.style.transform = 'translate3d(0, ' + (-dy * 0.8) + 'px, 0)';
      } else {
        const progress = Math.min(dy / 420, 1), scale = Math.max(0.68, 1 - progress * 0.28);
        el.style.transform = 'translate3d(' + (dx * 0.45) + 'px, ' + (-dy * 0.58) + 'px, 0) scale(' + scale + ')';
        el.style.borderRadius = (20 + progress * 16) + 'px';
        if (st.enhTex) HF.blurLayer.style.opacity = String(Math.max(0, 1 - progress * 1.3));
      }
    }
  });
  const finishGesture = (e) => {
    if (!drag) return; drag = false; const dy = sy - e.clientY;
    if (HF.activeWin) {
      const el = HF.activeWin.el;
      el.style.transitionProperty = '';
      if (dy > 16 || peakVelY > 0.35 || !gestMoved) HF.closeWin(peakVelY);
      else {
        HF.blurLayer.style.opacity = '';
        Object.assign(el.style, { top: '0px', left: '0px', width: '100%', height: '100%', borderRadius: HF.getScreenRadius(), transform: 'none' });
      }
      peakVelY = 0;
    } else D.foldOv.classList.remove('active');
  };
  D.gestZone.addEventListener('pointerup', finishGesture);
  D.gestZone.addEventListener('pointercancel', () => { drag = false; });
  $('navBack').onclick = $('navHome').onclick = (e) => { e.stopPropagation(); if (HF.activeWin) HF.closeWin(0); else D.foldOv.classList.remove('active'); };
  $('navButtons').onclick = (e) => e.stopPropagation();
  D.gestZone.onclick = (e) => e.stopPropagation();
  D.foldOv.onclick = (e) => { if (e.target === D.foldOv && !HF.activeWin) D.foldOv.classList.remove('active'); };
  D.phone.classList.add('is-locked');

  function getClockToWidgetDelta(wEl) {
    const prevT = D.clockBox.style.transition;
    D.clockBox.style.transition = 'none'; D.clockBox.style.transform = 'none'; D.clockBox.classList.remove('unlocked', 'in-aod');
    D.clockBox.classList.toggle('vertical', st.widgetVert); D.clockBox.style.transformOrigin = 'center center';
    void D.clockBox.offsetWidth;
    const cRect = $('lockTime').getBoundingClientRect(), boxRect = D.clockBox.getBoundingClientRect();
    const boxCX = boxRect.left + boxRect.width / 2, boxCY = boxRect.top + boxRect.height / 2;
    const offX = (cRect.left + cRect.width / 2) - boxCX, offY = (cRect.top + cRect.height / 2) - boxCY;
    const pRect = D.phone.getBoundingClientRect(), slot = wEl.closest('.cell-slot');
    const idx = slot ? Number(slot.dataset.idx) : 0, col = idx % 4, row = Math.floor(idx / 4);
    const isMob = pRect.width < 340, padX = isMob ? 12 : 16, padY = isMob ? 6 : 8, cellW = isMob ? 64 : 73, cellH = isMob ? 62 : 74;
    const gapX = ((pRect.width - D.phone.clientLeft * 2 - padX * 2) - cellW * 4) / 3, gapY = isMob ? 4 : 6;
    const wWidth = st.widgetVert ? (cellW * 2 + gapX) : (cellW * 4 + gapX * 3), wHeight = st.widgetVert ? (cellH * 3 + gapY * 2) : (cellH * 2 + gapY);
    const wLeft = pRect.left + D.phone.clientLeft + padX + col * (cellW + gapX), wTop = pRect.top + D.phone.clientTop + 44 + padY + row * (cellH + gapY);
    const targetFont = st.widgetVert ? (isMob ? 68 : 84) : (isMob ? 52 : 64), scale = targetFont / st.lockSize;
    const dx = (wLeft + wWidth / 2) - (boxCX + offX * scale), dy = (wTop + wHeight / 2 - 10) - (boxCY + offY * scale);
    D.clockBox.style.transition = prevT;
    return { dx, dy, scale };
  }

  const completeUnlock = () => {
    const wEl = $('deskClockWidget'), wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
    D.phone.classList.remove('state-lock', 'state-aod'); D.phone.classList.add('state-home');
    if (wEl && wPage === st.curPage && !st.budgetMode) {
      wEl.style.transition = 'none'; wEl.style.opacity = '0';
      D.lockScr.classList.add('unlocked'); D.phone.classList.remove('is-locked'); void D.phone.offsetWidth;
      const { dx, dy, scale } = getClockToWidgetDelta(wEl);
      D.clockBox.style.opacity = '1'; D.clockBox.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')';
      setTimeout(() => {
        wEl.style.opacity = '1'; D.clockBox.style.transition = 'none'; D.clockBox.style.opacity = '0';
        D.clockBox.classList.add('unlocked'); D.clockBox.style.transform = ''; D.clockBox.classList.toggle('vertical', st.lockVert);
        void D.clockBox.offsetWidth; D.clockBox.style.transition = ''; wEl.style.transition = '';
      }, 500);
    } else {
      D.lockScr.classList.add('unlocked'); D.phone.classList.remove('is-locked'); D.clockBox.classList.add('unlocked');
    }
  };

  const lockPhoneWithMorph = () => {
    const wEl = $('deskClockWidget'), wPage = wEl ? Number(wEl.closest('.cell-slot')?.dataset.pidx) : -1;
    const wasHome = !D.phone.classList.contains('is-locked');
    D.lockScr.classList.remove('unlocked'); D.phone.classList.add('is-locked');
    if (wasHome && wEl && wPage === st.curPage && !st.budgetMode) {
      const { dx, dy, scale } = getClockToWidgetDelta(wEl);
      D.clockBox.style.transition = 'none'; D.clockBox.classList.remove('unlocked');
      D.clockBox.style.opacity = '1'; D.clockBox.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(' + scale + ')';
      void D.clockBox.offsetWidth;
      D.clockBox.style.transition = ''; D.clockBox.style.transform = '';
      if (st.aodEnabled) D.clockBox.classList.add('in-aod');
    } else {
      D.clockBox.style.opacity = ''; D.clockBox.style.transform = ''; D.clockBox.classList.remove('unlocked');
      if (st.aodEnabled) D.clockBox.classList.add('in-aod');
    }
  };

  $('fpUnlock').onclick = () => {
    const fpBtn = $('fpUnlock'); fpBtn.classList.remove('fx-cyber', 'fx-solar', 'fx-quantum', 'fx-clean'); void fpBtn.offsetWidth;
    if (st.fpFx && st.fpFx !== 'fx-clean') fpBtn.classList.add(st.fpFx);
    setTimeout(completeUnlock, st.fpFx !== 'fx-clean' ? 190 : 0);
  };
  let pT = null, pL = false, pDown = false;
  $('hwPowerBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); pDown = true; pL = false; pT = setTimeout(() => { if (pDown && st.pwr !== 'off') { pL = true; D.pwrMenu.classList.add('active'); } }, 650); });
  $('hwPowerBtn').addEventListener('pointerup', (e) => {
    if (!pDown) return; e.preventDefault(); pDown = false; clearTimeout(pT); if (pL) return;
    if (st.pwr === 'off') { st.pwr = 'on'; D.offScr.classList.remove('active'); D.phone.classList.add('is-locked', 'state-lock'); }
    else if (st.pwr === 'on') {
      lockPhoneWithMorph();
      if (st.aodEnabled) { st.pwr = 'aod'; D.aodScr.classList.add('active'); D.phone.classList.remove('state-home', 'state-lock'); D.phone.classList.add('state-aod'); }
      else { st.pwr = 'aod'; D.offScr.classList.add('active'); }
    } else { st.pwr = 'on'; D.offScr.classList.remove('active'); D.aodScr.classList.remove('active'); D.clockBox.classList.remove('in-aod'); D.phone.classList.remove('state-aod', 'state-home'); D.phone.classList.add('state-lock'); }
  });
  D.aodScr.onclick = () => { st.pwr = 'on'; D.aodScr.classList.remove('active'); D.clockBox.classList.remove('in-aod'); D.phone.classList.remove('state-aod', 'state-home'); D.phone.classList.add('state-lock'); };
  $('btnPowerCancel').onclick = () => D.pwrMenu.classList.remove('active');
  $('btnPowerOff').onclick = () => { D.pwrMenu.classList.remove('active'); st.pwr = 'off'; D.offScr.classList.add('active'); };
  $('btnReboot').onclick = () => { D.pwrMenu.classList.remove('active'); st.pwr = 'off'; D.offScr.classList.add('active'); setTimeout(() => { st.pwr = 'on'; D.offScr.classList.remove('active'); }, 900); };

  HF.loadState();
  HF.render();
})();
