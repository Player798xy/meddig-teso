(function () {
  'use strict';

  const READIN_MS = 5000;
  const ACTIVE_MS = 25000;
  const TARGET_KM = 1200;

  // Opcionális, statikus támogatói link (csak sima <a> hivatkozás, külső script/iframe nélkül)
  const DONATION_URL = '';
  const OPERATOR_INFO = {
    project: 'Meddig, tesó? — nyílt forráskódú, nem kereskedelmi hobbi projekt',
    maintainer: 'Player798xy',
    repoUrl: 'https://github.com/Player798xy/meddig-teso',
    contactEmail: 'playerxy798@gmail.com',
    hostProvider: 'Cloudflare, Inc. (EU Edge & EU D1) / GitHub Pages (GitHub, Inc.)'
  };

  const TIER_TAGLINES = {
    0: 'Áll a sor a belső sávban, most sajnos egy centit sem mozdult a mutató.',
    1: 'Lassan, de biztosan — minden lépés számít Záhony és Sopron között!',
    2: 'Két keréken, csengővel az alagútban — megvan a lendület!',
    3: 'Kattognak a sínek, a kalauz már lyukasztja a jegyedet.',
    4: 'Klasszikus távolsági járat, megbízható vidéki tempó!',
    5: 'Mindenki húzódjon le a külsőbe, jön a csomagfutár!',
    6: 'Csak kézipoggyásszal, de máris a felhők felett hasítasz!',
    7: 'VIP magánjet, elsőbbségi légtér-engedély! Záhonyból egyenesen a felhők fölött!'
  };

  const mainView = document.getElementById('main-view');
  const modePill = document.getElementById('mode-pill');
  const btnHome = document.getElementById('btn-home');
  const btnArchive = document.getElementById('btn-archive');
  const btnStats = document.getElementById('btn-stats');
  const btnCustomDict = document.getElementById('btn-custom-dict');
  const customDictCountEl = document.getElementById('custom-dict-count');
  const btnRules = document.getElementById('btn-rules');
  const btnLegal = document.getElementById('btn-legal');
  const btnWikiToggle = document.getElementById('btn-wiki-toggle');
  const btnMute = document.getElementById('btn-mute');
  const btnTheme = document.getElementById('btn-theme');
  const btnMobileMute = document.getElementById('btn-mobile-mute');
  const btnMobileSettings = document.getElementById('btn-mobile-settings');
  const mobileBottomNav = document.getElementById('mobile-bottom-nav');
  const mobileDictCountEl = document.getElementById('mobile-dict-count');
  const navBtnHome = document.getElementById('nav-btn-home');
  const navBtnArchive = document.getElementById('nav-btn-archive');
  const navBtnStats = document.getElementById('nav-btn-stats');
  const navBtnDict = document.getElementById('nav-btn-dict');
  const navBtnRules = document.getElementById('nav-btn-rules');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalDialog = modalBackdrop ? modalBackdrop.querySelector('.modal-dialog') : null;
  const modalSheetHandle = document.getElementById('modal-sheet-handle');
  const modalHeader = modalBackdrop ? modalBackdrop.querySelector('.modal-header') : null;
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const btnModalClose = document.getElementById('btn-modal-close');
  const toastEl = document.getElementById('toast');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  let manualTheme = false;
  let toastTimer = null;
  let roundTimerRafId = null;
  let countdownTimerId = null;
  let revealRafId = null;
  let odometerRafId = null;
  let odometerTotalRafId = null;
  let rarityRafId = null;
  let confettiRafId = null;
  let confettiCanvasEl = null;
  let milestoneSoundTimerId = null;
  let soundPingTimerId = null;
  let revealEnterHandler = null;
  let revealEnterEnableTimer = null;

  let currentView = 'home'; // 'home' | 'play' | 'reveal' | 'summary'
  let practiceDiff = 'normal'; // 'normal' | 'hard'
  let gameState = null;
  let roundState = null;
  let activeMap3D = null;
  let preferredCamMode = 'follow'; // 'follow' | 'overview' (used in Play & Reveal)

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg, durationMs) {
    const ms = durationMs || 2500;
    toastEl.textContent = String(msg);
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastTimer = null;
    }, ms);
  }

  function copyToClipboard(text) {
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(ta);
      return ok;
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        () => showToast('Eredmény vágólapra másolva!'),
        () => {
          if (fallbackCopy()) showToast('Eredmény vágólapra másolva!');
          else showToast('Nem sikerült a másolás — másold ki kézzel!');
        }
      );
    } else {
      if (fallbackCopy()) showToast('Eredmény vágólapra másolva!');
      else showToast('Nem sikerült a másolás!');
    }
  }

  function getHostPreferredTheme() {
    if (document.documentElement.classList.contains('dark')) return 'dark';
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function setCurrentView(view) {
    currentView = view;
    if (document.body) {
      document.body.dataset.view = view;
    }
    if (!modalBackdrop || !modalBackdrop.classList.contains('is-open')) {
      syncMobileNavActive(view === 'home' ? 'home' : '');
    }
  }

  function syncMobileNavActive(activeKey) {
    if (!mobileBottomNav) return;
    mobileBottomNav.querySelectorAll('.mobile-nav-btn[data-nav]').forEach((btn) => {
      const key = btn.getAttribute('data-nav');
      const active = Boolean(activeKey) && key === activeKey;
      btn.classList.toggle('is-active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function triggerSoundPing() {
    if (soundPingTimerId) {
      clearTimeout(soundPingTimerId);
      soundPingTimerId = null;
    }
    [btnMute, btnMobileMute].forEach((btn) => {
      if (!btn) return;
      btn.classList.remove('is-sound-ping');
      void btn.offsetWidth;
      btn.classList.add('is-sound-ping');
    });
    soundPingTimerId = setTimeout(() => {
      soundPingTimerId = null;
      [btnMute, btnMobileMute].forEach((btn) => {
        if (btn) btn.classList.remove('is-sound-ping');
      });
    }, 520);
  }

  function animateNumberValue(el, fromVal, toVal, durationMs, onRafId) {
    if (!el) return;
    const start = Math.round(Number(fromVal) || 0);
    const target = Math.round(Number(toVal) || 0);
    if (start === target || prefersReducedMotion()) {
      el.textContent = String(target);
      return;
    }
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / durationMs);
      const ease = 1 - Math.pow(1 - p, 3);
      const cur = Math.round(start + (target - start) * ease);
      el.textContent = String(cur);
      if (p < 1) {
        onRafId(requestAnimationFrame(tick));
      } else {
        el.textContent = String(target);
        onRafId(null);
      }
    }
    onRafId(requestAnimationFrame(tick));
  }

  function clearConfetti() {
    if (confettiRafId) {
      cancelAnimationFrame(confettiRafId);
      confettiRafId = null;
    }
    if (confettiCanvasEl && confettiCanvasEl.parentNode) {
      confettiCanvasEl.parentNode.removeChild(confettiCanvasEl);
    }
    confettiCanvasEl = null;
  }

  function launchConfetti(intensity) {
    clearConfetti();
    if (prefersReducedMotion()) return;
    const count = intensity === 'full' ? 85 : 40;
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth || 390;
    const h = window.innerHeight || 844;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const c2d = canvas.getContext && canvas.getContext('2d');
    if (!c2d) return;
    c2d.scale(dpr, dpr);
    document.body.appendChild(canvas);
    confettiCanvasEl = canvas;

    const isDarkTheme = document.documentElement.getAttribute('data-theme') === 'dark';
    const palette = isDarkTheme
      ? ['#ff6b6b', '#ffd43b', '#94d82d', '#38bdf8', '#f3eed9']
      : ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#ffffff'];
    const particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: -12 - Math.random() * 90,
        vx: (Math.random() - 0.5) * 4.4,
        vy: 2.2 + Math.random() * 4.2,
        w: 7 + Math.random() * 6,
        h: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        color: palette[i % palette.length],
        wobble: Math.random() * Math.PI * 2
      });
    }

    const durationMs = 2600;
    const t0 = performance.now();
    function frame(now) {
      const elapsed = now - t0;
      if (elapsed >= durationMs || !confettiCanvasEl) {
        clearConfetti();
        return;
      }
      const alpha = elapsed > durationMs - 650
        ? Math.max(0, (durationMs - elapsed) / 650)
        : 1;
      c2d.clearRect(0, 0, w, h);
      c2d.globalAlpha = alpha;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += 0.08;
        p.x += p.vx + Math.sin(p.wobble) * 0.65;
        p.y += p.vy;
        p.vy += 0.045;
        p.rot += p.vrot;
        c2d.save();
        c2d.translate(p.x, p.y);
        c2d.rotate(p.rot);
        c2d.fillStyle = p.color;
        c2d.strokeStyle = '#111111';
        c2d.lineWidth = 1.5;
        c2d.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        c2d.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
        c2d.restore();
      }
      confettiRafId = requestAnimationFrame(frame);
    }
    confettiRafId = requestAnimationFrame(frame);
  }

  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', next === 'dark' ? '#11131a' : '#faf6eb');
    }
    if (activeMap3D && typeof activeMap3D.refreshTheme === 'function') {
      activeMap3D.refreshTheme();
    }
    if (btnTheme) {
      const glyph = btnTheme.querySelector('.icon-glyph');
      if (glyph) glyph.innerHTML = MeddigIcons.icon(next === 'dark' ? 'sun' : 'moon');
      btnTheme.setAttribute(
        'aria-label',
        next === 'dark' ? 'Világos mód bekapcsolása' : 'Sötét mód bekapcsolása'
      );
      btnTheme.setAttribute('title', next === 'dark' ? 'Világos mód' : 'Sötét mód');
    }
  }

  function initTheme() {
    applyTheme('light');
  }

  function syncMuteButton() {
    const muted = MeddigAudio.isMuted();
    const label = muted ? 'Hang bekapcsolása' : 'Hang némítása';
    const iconHtml = MeddigIcons.icon(muted ? 'soundOff' : 'soundOn');
    if (btnMute) {
      btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
      const glyph = btnMute.querySelector('.icon-glyph');
      if (glyph) glyph.innerHTML = iconHtml;
      btnMute.setAttribute('aria-label', label);
      btnMute.setAttribute('title', label);
    }
    if (btnMobileMute) {
      btnMobileMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
      const mGlyph = btnMobileMute.querySelector('.icon-glyph');
      if (mGlyph) mGlyph.innerHTML = iconHtml;
      btnMobileMute.setAttribute('aria-label', label);
      btnMobileMute.setAttribute('title', label);
    }
  }

  function syncWikiButton() {
    if (!btnWikiToggle) return;
    const enabled = window.MeddigWiki && typeof MeddigWiki.isEnabled === 'function'
      ? MeddigWiki.isEnabled()
      : false;
    btnWikiToggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btnWikiToggle.classList.toggle('is-active', enabled);
    btnWikiToggle.setAttribute(
      'title',
      enabled ? 'Wikipédia API: BE (kattints a kikapcsoláshoz)' : 'Wikipédia API: KI (offline mód)'
    );
    btnWikiToggle.setAttribute(
      'aria-label',
      enabled ? 'Wikipédia API kikapcsolása' : 'Wikipédia API bekapcsolása'
    );
  }

  function updateCustomDictBadge() {
    const count = MeddigEngine.getTotalCustomWordCount();
    const text = count > 0 ? String(count) : '';
    if (customDictCountEl) {
      customDictCountEl.textContent = text;
      customDictCountEl.dataset.count = String(count);
    }
    if (mobileDictCountEl) {
      mobileDictCountEl.textContent = text;
      mobileDictCountEl.dataset.count = String(count);
    }
  }

  function clearActiveEffects() {
    if (roundTimerRafId) {
      cancelAnimationFrame(roundTimerRafId);
      roundTimerRafId = null;
    }
    if (countdownTimerId) {
      clearInterval(countdownTimerId);
      countdownTimerId = null;
    }
    if (revealRafId) {
      cancelAnimationFrame(revealRafId);
      revealRafId = null;
    }
    if (odometerRafId) {
      cancelAnimationFrame(odometerRafId);
      odometerRafId = null;
    }
    if (odometerTotalRafId) {
      cancelAnimationFrame(odometerTotalRafId);
      odometerTotalRafId = null;
    }
    if (rarityRafId) {
      cancelAnimationFrame(rarityRafId);
      rarityRafId = null;
    }
    if (milestoneSoundTimerId) {
      clearTimeout(milestoneSoundTimerId);
      milestoneSoundTimerId = null;
    }
    clearConfetti();
    if (revealEnterEnableTimer) {
      clearTimeout(revealEnterEnableTimer);
      revealEnterEnableTimer = null;
    }
    if (revealEnterHandler) {
      document.removeEventListener('keydown', revealEnterHandler);
      revealEnterHandler = null;
    }
    if (activeMap3D) {
      activeMap3D.destroy();
      activeMap3D = null;
    }
  }

  function setModePill(text) {
    if (modePill) modePill.textContent = text;
  }

  function bindMapInteractions(container) {
    if (!container) return;
    const stage = container.querySelector('.map-stage');
    if (!stage) return;
    const tooltip = stage.querySelector('.map-tooltip');
    if (!tooltip) return;

    let pinnedIdx = null;

    function showTooltipForStop(stopEl) {
      const name = stopEl.getAttribute('data-stop-name');
      const km = stopEl.getAttribute('data-stop-km');
      const quip = stopEl.getAttribute('data-stop-quip');
      if (!name) return;

      tooltip.innerHTML =
        '<strong>' + escapeHtml(name) + ' · ' + escapeHtml(km) + ' km</strong><br>' +
        '<span>' + escapeHtml(quip || '') + '</span>';

      tooltip.classList.add('is-visible');
    }

    function hideTooltip() {
      tooltip.classList.remove('is-visible');
    }

    const stopEls = stage.querySelectorAll('.map-stop[data-stop-idx]');
    stopEls.forEach((stopEl) => {
      stopEl.setAttribute('tabindex', '0');
      stopEl.setAttribute('role', 'button');
      const sName = stopEl.getAttribute('data-stop-name') || '';
      const sKm = stopEl.getAttribute('data-stop-km') || '0';
      stopEl.setAttribute('aria-label', sName + ', ' + sKm + ' km');

      stopEl.addEventListener('mouseenter', () => {
        showTooltipForStop(stopEl);
      });
      stopEl.addEventListener('focus', () => {
        showTooltipForStop(stopEl);
      });
      stopEl.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = stopEl.getAttribute('data-stop-idx');
        if (pinnedIdx === idx && tooltip.classList.contains('is-visible')) {
          pinnedIdx = null;
          hideTooltip();
        } else {
          pinnedIdx = idx;
          showTooltipForStop(stopEl);
        }
      });
      stopEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          showTooltipForStop(stopEl);
        }
      });
    });

    stage.addEventListener('mouseleave', () => {
      if (pinnedIdx === null) hideTooltip();
    });

    stage.addEventListener('click', (e) => {
      if (!e.target.closest('.map-stop[data-stop-idx]')) {
        pinnedIdx = null;
        hideTooltip();
      }
    });
  }

  function getLastPositiveVehicleTier(rounds) {
    if (!Array.isArray(rounds) || rounds.length === 0) {
      return 'logo';
    }
    for (let i = rounds.length - 1; i >= 0; i--) {
      if (rounds[i].tier > 0 && MeddigEngine.TIERS[rounds[i].tier]) {
        return rounds[i].tier;
      }
    }
    return 'logo';
  }

  function getSpeedIconName(speed) {
    if (!speed) return 'bolt';
    if (speed.mult >= 1.25) return 'bolt';
    if (speed.mult >= 1.1) return 'wind';
    if (speed.mult >= 0.95) return 'clock';
    return 'snail';
  }

  function getSpeedStateKey(speed) {
    if (!speed) return 'fast';
    if (speed.mult >= 1.25) return 'fast';
    if (speed.mult >= 1.1) return 'good';
    if (speed.mult >= 0.95) return 'normal';
    return 'slow';
  }

  function getSpeedSuffix(speed) {
    if (!speed) return 'Villám!';
    if (speed.mult >= 1.25) return 'Villám!';
    if (speed.mult >= 1.1) return 'Gyors';
    if (speed.mult >= 0.95) return 'Normál';
    return 'Lassú';
  }

  function getFirstSentence(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const re = /(.{20,}?[^\d\s][.!?])(?=\s+[A-ZÁÉÍÓÖŐÚÜŰ]|$)/;
    const m = clean.match(re);
    const sentence = m ? m[1].trim() : clean;
    if (sentence.length > 240) {
      return sentence.slice(0, 237).trimEnd() + '…';
    }
    return sentence;
  }

  function passesConstraint(word, constraint) {
    if (!constraint) return true;
    if (typeof MeddigEngine.checkConstraint !== 'function') return true;
    const res = MeddigEngine.checkConstraint(word, constraint);
    return Boolean(res && res.ok);
  }

  function buildHighwaySignRowsHtml(km) {
    const val = Math.max(0, Number(km) || 0);
    if (val >= TARGET_KM) {
      const extra = Math.round(val - TARGET_KM);
      return (
        '<div class="sign-row is-goal"><span>Sopron</span><strong>CÉL!</strong></div>' +
        (extra > 0 ? '<div class="sign-row"><span>Bónusz út</span><strong>+' + extra + ' km</strong></div>' : '')
      );
    }
    const upcoming = window.MeddigMap3D && typeof MeddigMap3D.getUpcomingStops === 'function'
      ? MeddigMap3D.getUpcomingStops(val, 3)
      : [];
    if (upcoming.length === 0) {
      return '<div class="sign-row is-goal"><span>Sopron</span><strong>CÉL!</strong></div>';
    }
    return upcoming.map((u) => (
      '<div class="sign-row"><span>' + escapeHtml(u.name) + '</span><strong>' + u.remainingKm + ' km</strong></div>'
    )).join('');
  }

  function renderMap3DShellHtml(options) {
    const opts = options || {};
    const km = Math.max(0, Number(opts.km) || 0);
    const camMode = opts.mode === 'overview' ? 'overview' : 'follow';
    const status = MeddigMap.getStopStatusForKm(km);
    const subText = opts.locSubText || (Math.round(km) + ' km Záhonytól');
    const hasOverlay = Boolean(opts.revealOverlayHtml);

    return (
      '<div class="map-3d-shell' + (hasOverlay ? ' has-reveal-overlay' : '') + '">' +
        '<div class="map-3d-canvas-host"></div>' +
        '<div class="map-hud-loc">' +
          '<strong class="hud-loc-name">' + escapeHtml(status.milestoneName) + '</strong>' +
          '<span class="hud-loc-sub">' + escapeHtml(subText) + '</span>' +
        '</div>' +
        '<div class="map-hud-sign" aria-label="Következő állomások">' +
          buildHighwaySignRowsHtml(km) +
        '</div>' +
        (opts.revealOverlayHtml || '') +
        '<div class="map-hud-cam-toggle" role="group" aria-label="Térkép nézet">' +
          '<button type="button" class="cam-toggle-btn' + (camMode === 'follow' ? ' is-active' : '') + '" data-cam="follow" aria-pressed="' + (camMode === 'follow' ? 'true' : 'false') + '">Kamera követi</button>' +
          '<button type="button" class="cam-toggle-btn' + (camMode === 'overview' ? ' is-active' : '') + '" data-cam="overview" aria-pressed="' + (camMode === 'overview' ? 'true' : 'false') + '">Teljes útvonal</button>' +
        '</div>' +
        '<div class="map-tooltip" role="status"></div>' +
      '</div>'
    );
  }

  function mountMap3DIn(container, options) {
    if (!container) return null;
    const shell = container.classList.contains('map-3d-shell')
      ? container
      : container.querySelector('.map-3d-shell');
    if (!shell) return null;

    const hostEl = shell.querySelector('.map-3d-canvas-host');
    const locNameEl = shell.querySelector('.hud-loc-name');
    const locSubEl = shell.querySelector('.hud-loc-sub');
    const signEl = shell.querySelector('.map-hud-sign');
    const tooltip = shell.querySelector('.map-tooltip');
    const camBtns = shell.querySelectorAll('.cam-toggle-btn[data-cam]');

    const opts = options || {};
    const km = Math.max(0, Number(opts.km) || 0);
    const camMode = opts.mode === 'overview' ? 'overview' : 'follow';
    const persistMode = Boolean(opts.persistMode);
    let pinnedIdx = null;

    function updateHudForKm(curKm) {
      const rKm = Math.round(Math.max(0, Number(curKm) || 0));
      const status = MeddigMap.getStopStatusForKm(rKm);
      if (locNameEl) locNameEl.textContent = status.milestoneName;
      if (locSubEl && !opts.fixedLocSub) {
        locSubEl.textContent = rKm + ' km Záhonytól';
      }
      if (signEl) {
        signEl.innerHTML = buildHighwaySignRowsHtml(rKm);
      }
    }

    function syncCamButtons(mode) {
      camBtns.forEach((btn) => {
        const active = btn.getAttribute('data-cam') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    if (activeMap3D) {
      activeMap3D.destroy();
      activeMap3D = null;
    }

    const ctrl = (window.MeddigMap3D && hostEl)
      ? MeddigMap3D.mount(hostEl, {
          km: km,
          vehicleTier: opts.vehicleTier != null ? opts.vehicleTier : 'logo',
          mode: camMode,
          interactive: opts.interactive !== false,
          onStopSelect(stop) {
            if (!tooltip) return;
            if (!stop) {
              pinnedIdx = null;
              tooltip.classList.remove('is-visible');
              return;
            }
            if (pinnedIdx === stop.idx && tooltip.classList.contains('is-visible')) {
              pinnedIdx = null;
              tooltip.classList.remove('is-visible');
              return;
            }
            pinnedIdx = stop.idx;
            tooltip.innerHTML =
              '<strong>' + escapeHtml(stop.name) + ' · ' + escapeHtml(stop.km) + ' km</strong><br>' +
              '<span>' + escapeHtml(stop.quip || '') + '</span>';
            tooltip.classList.add('is-visible');
          }
        })
      : null;

    activeMap3D = ctrl;

    camBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const nextMode = btn.getAttribute('data-cam') === 'overview' ? 'overview' : 'follow';
        if (persistMode) {
          preferredCamMode = nextMode;
        }
        syncCamButtons(nextMode);
        if (ctrl) ctrl.setMode(nextMode);
      });
    });

    shell.addEventListener('click', (e) => {
      if (tooltip && tooltip.classList.contains('is-visible') && !e.target.closest('.map-3d-canvas')) {
        pinnedIdx = null;
        tooltip.classList.remove('is-visible');
      }
    });

    return {
      ctrl,
      updateHudForKm
    };
  }

  function renderDonationLinkHtml(extraClass) {
    const url = typeof DONATION_URL === 'string' ? DONATION_URL.trim() : '';
    if (!url || !/^https:\/\//i.test(url)) return '';
    return (
      '<a class="' + escapeHtml(extraClass || 'legal-micro-link') + '" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
        MeddigIcons.icon('heart') + ' Kávé / Támogatás' +
      '</a>'
    );
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    clearActiveEffects();
    setCurrentView('home');
    gameState = null;
    roundState = null;

    const todayDay = MeddigEngine.getDayNumber();
    const todayPuzzle = MeddigEngine.getDailyPuzzle(todayDay);
    const todayResult = MeddigEngine.getDailyResult(todayDay);
    const stats = MeddigEngine.getStats();
    const todayKm = todayResult ? todayResult.totalKm : 0;
    const todayStatus = MeddigMap.getStopStatusForKm(todayKm);
    const homeVehicleTier = todayResult
      ? (todayKm >= 1200 ? 'trophy' : getLastPositiveVehicleTier(todayResult.rounds))
      : 'logo';
    const catCount = (window.MEDDIG_CATEGORIES || []).length || 168;

    const dateHtml = escapeHtml(todayPuzzle.dateLabel).replace(/^(\d{4}\.\s*)/, '<span class="hide-sm-year">$1</span>');
    if (modePill) {
      modePill.innerHTML = 'Nap #' + todayDay + ' · ' + dateHtml;
    }

    const tierChipsHtml = [1, 2, 3, 4, 5, 6, 7].map((t, idx) => {
      const info = MeddigEngine.TIERS[t];
      return (
        '<div class="tier-chip" data-tier="' + t + '" style="--stagger-idx:' + idx + '">' +
          '<span class="tier-chip-media" aria-hidden="true">' + MeddigIcons.vehicleImg(t, 'tier-chip-art') + '</span>' +
          '<span class="tier-chip-body">' +
            '<span class="tier-chip-name">' + escapeHtml(info.name) + '</span>' +
            '<span class="tier-chip-km">+' + info.km + ' km</span>' +
          '</span>' +
        '</div>'
      );
    }).join('');

    mainView.innerHTML =
      '<section class="view-home">' +
        '<div class="home-panel">' +
          '<div class="hero-card">' +
            '<p class="route-overline">' +
              '<span class="route-shield">' + MeddigIcons.icon('route') + ' Záhony → Sopron · 1200 km</span>' +
              (stats.currentStreak > 0
                ? '<span class="streak-pill">' + MeddigIcons.icon('flame') + ' ' + stats.currentStreak + ' nap</span>'
                : '') +
            '</p>' +
            '<div class="hero-brand-lockup">' +
              MeddigIcons.logoImg('hero-logo-img') +
              '<h1 class="hero-title">Meddig, tesó?</h1>' +
            '</div>' +
            '<p class="hero-sub">8 kategória, 30 mp/kör — minél ritkább a válaszod, annál gyorsabb járművel hasítasz át az országon!</p>' +
            '<div class="cta-row">' +
              '<button type="button" class="btn btn-primary btn-sheen" id="btn-start-daily">' +
                MeddigIcons.icon('play') + ' ' +
                (todayResult ? 'Mai eredmény' : 'Indulás Záhonyból') +
              '</button>' +
              '<button type="button" class="btn btn-secondary" id="btn-start-practice">' +
                MeddigIcons.icon('route') + ' Gyakorló menet' +
              '</button>' +
              '<button type="button" class="btn btn-ghost" id="btn-open-archive">' +
                MeddigIcons.icon('map') + ' Archívum' +
              '</button>' +
            '</div>' +
            '<div class="practice-diff-row" role="group" aria-label="Gyakorló menet nehézsége">' +
              '<span class="practice-diff-label">Gyakorló mód:</span>' +
              '<button type="button" class="diff-chip' + (practiceDiff === 'normal' ? ' is-active' : '') + '" data-diff="normal" aria-pressed="' + (practiceDiff === 'normal' ? 'true' : 'false') + '">Normál</button>' +
              '<button type="button" class="diff-chip' + (practiceDiff === 'hard' ? ' is-active' : '') + '" data-diff="hard" aria-pressed="' + (practiceDiff === 'hard' ? 'true' : 'false') + '">' + MeddigIcons.icon('flame') + ' Nehéz</button>' +
            '</div>' +
            '<div class="home-feature-pills" aria-label="Játékjellemzők">' +
              '<span class="feature-pill">' + MeddigIcons.icon('wiki') + ' ' + catCount + ' kategória</span>' +
              '<span class="feature-pill">' + MeddigIcons.icon('bolt') + ' 5+25 mp</span>' +
              '<span class="feature-pill">' + MeddigIcons.icon('compass') + ' Wikipédia + Wikidata</span>' +
            '</div>' +
          '</div>' +
          '<div class="tiers-strip" aria-label="Járműszintek">' +
            tierChipsHtml +
          '</div>' +
          '<div class="home-legal-bar">' +
            '<button type="button" class="legal-micro-btn" id="btn-home-legal">' +
              MeddigIcons.icon('shield') + ' Adatvédelem, Felelősségkizárás &amp; Impresszum' +
            '</button>' +
            '<span class="legal-micro-sep" aria-hidden="true">·</span>' +
            '<span class="legal-micro-note">0 süti · Wikipédia (CC BY-SA 4.0) · Wikidata (CC0)</span>' +
            renderDonationLinkHtml('legal-micro-link') +
          '</div>' +
        '</div>' +

        '<div class="home-map-panel">' +
          renderMap3DShellHtml({
            idPrefix: 'home',
            km: todayKm,
            mode: 'overview',
            locSubText: todayResult
              ? ('Mai út: ' + todayStatus.milestoneName + ' · ' + todayKm + ' km')
              : 'Mai járat · Koppints városra'
          }) +
        '</div>' +
      '</section>';

    mountMap3DIn(mainView.querySelector('.home-map-panel'), {
      km: todayKm,
      vehicleTier: homeVehicleTier,
      mode: 'overview',
      interactive: true,
      persistMode: false,
      fixedLocSub: true
    });

    mainView.querySelectorAll('.diff-chip[data-diff]').forEach((chip) => {
      chip.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        practiceDiff = chip.getAttribute('data-diff') === 'hard' ? 'hard' : 'normal';
        mainView.querySelectorAll('.diff-chip[data-diff]').forEach((btn) => {
          const active = btn.getAttribute('data-diff') === practiceDiff;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });

    document.getElementById('btn-start-daily').addEventListener('click', () => {
      MeddigAudio.unlock();
      const freshDay = MeddigEngine.getDayNumber();
      const freshPuzzle = MeddigEngine.getDailyPuzzle(freshDay);
      const freshResult = MeddigEngine.getDailyResult(freshDay);
      if (freshResult) {
        MeddigAudio.playUiClick();
        openSummaryFromSaved('daily', freshPuzzle, freshResult);
      } else {
        startGame('daily', freshPuzzle);
      }
    });

    document.getElementById('btn-start-practice').addEventListener('click', () => {
      MeddigAudio.unlock();
      startGame('practice', MeddigEngine.getPracticePuzzle(practiceDiff));
    });

    document.getElementById('btn-open-archive').addEventListener('click', () => {
      MeddigAudio.unlock();
      MeddigAudio.playUiClick();
      openArchiveModal();
    });

    const btnHomeLegal = document.getElementById('btn-home-legal');
    if (btnHomeLegal) {
      btnHomeLegal.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        openLegalModal();
      });
    }
  }

  // ==================== GAME FLOW ====================
  function startGame(mode, puzzle) {
    clearActiveEffects();
    MeddigAudio.unlock();
    MeddigAudio.playStart();
    gameState = {
      mode: mode, // 'daily' | 'archive' | 'practice'
      puzzle: puzzle,
      roundIndex: 0,
      totalKm: 0,
      rounds: [],
      zeroCount: 0,
      isSavedReplay: false
    };
    renderPlayRound();
  }

  function updatePlayModePill() {
    if (!gameState) return;
    if (gameState.mode === 'practice') {
      const diff = (gameState.puzzle && gameState.puzzle.difficulty) || practiceDiff;
      setModePill(diff === 'hard' ? 'Gyakorló · Nehéz' : 'Gyakorló menet');
    } else if (gameState.mode === 'archive') {
      setModePill('Archívum · #' + gameState.puzzle.dayNum);
    } else {
      setModePill('Napi járat · #' + gameState.puzzle.dayNum);
    }
  }

  function renderPlayRound() {
    clearActiveEffects();
    setCurrentView('play');
    updatePlayModePill();

    const idx = gameState.roundIndex;
    const cat = gameState.puzzle.categories[idx];
    const groupInfo = MeddigEngine.GROUPS[cat.group] || { label: cat.group, id: cat.group };
    const status = MeddigMap.getStopStatusForKm(gameState.totalKm);
    const pct = Math.min(100, (gameState.totalKm / TARGET_KM) * 100).toFixed(1);
    const pinTier = getLastPositiveVehicleTier(gameState.rounds);
    const isHard = Boolean(cat.hard && cat.constraint);

    mainView.innerHTML =
      '<section class="view-play">' +
        '<div class="play-compact-route-strip" id="play-compact-route-strip">' +
          '<div class="compact-route-main">' +
            '<div class="compact-route-info">' +
              '<span class="compact-route-place">' + MeddigIcons.icon('pin') + ' <strong>' + escapeHtml(status.milestoneName) + '</strong></span>' +
              '<span class="compact-route-km">' + gameState.totalKm + ' / 1200 km</span>' +
            '</div>' +
            '<div class="compact-route-bar"><div class="compact-route-fill" style="width: ' + pct + '%"></div></div>' +
          '</div>' +
          '<button type="button" class="compact-kbd-close-btn" id="btn-collapse-kbd" aria-label="Billentyűzet elrejtése és térkép megtekintése">' + MeddigIcons.icon('map') + ' Térkép</button>' +
        '</div>' +
        '<div class="play-map-stage">' +
          renderMap3DShellHtml({
            idPrefix: 'play',
            km: gameState.totalKm,
            mode: preferredCamMode,
            locSubText: gameState.totalKm + ' km · Köv.: ' + (status.next ? status.next.name : 'Sopron / Cél')
          }) +
          '<div class="journey-progress-track">' +
            '<div class="journey-progress-fill" style="width: ' + pct + '%"></div>' +
          '</div>' +
        '</div>' +

        '<div class="question-card" id="question-card">' +
          '<div class="question-top-row">' +
            '<div class="question-badges">' +
              '<span class="group-badge" data-group="' + escapeHtml(cat.group) + '">' +
                MeddigIcons.icon(cat.group) + ' ' + escapeHtml(groupInfo.label) +
              '</span>' +
              (cat.isWikiTopic ? '<span class="wiki-topic-badge">' + MeddigIcons.icon('wiki') + ' Wikipédia-téma</span>' : '') +
              (isHard ? '<span class="hard-badge">' + MeddigIcons.icon('flame') + ' Nehezített</span>' : '') +
            '</div>' +
            '<div class="question-counters">' +
              '<span class="round-counter">' + (idx + 1) + '/8 kör</span>' +
              '<span class="km-counter">' + gameState.totalKm + ' km</span>' +
            '</div>' +
          '</div>' +
          '<div class="question-prompt-wrap">' +
            '<h2 class="question-prompt">' + escapeHtml(cat.prompt) + '</h2>' +
            '<p class="question-hint">' + escapeHtml(cat.hint || '') + '</p>' +
          '</div>' +
          (isHard
            ? '<div class="constraint-banner">' + MeddigIcons.icon('warning') + ' <span>' + escapeHtml(cat.constraint.label) + '</span></div>'
            : '') +

          '<div class="timer-wrap">' +
            '<div class="timer-header">' +
              '<span class="timer-phase-label" id="timer-phase-label" data-phase="readin">Előidő <span class="hide-xs">(már írhatsz!)</span></span>' +
              '<span class="speed-pill" id="speed-pill" data-speed="fast">' + MeddigIcons.icon('bolt') + ' ×1,3 <span class="hide-xs">Villám!</span></span>' +
              '<span class="timer-seconds" id="timer-seconds">5 mp</span>' +
            '</div>' +
            '<div class="timer-track">' +
              '<div class="timer-fill is-readin" id="timer-fill" style="transform: scaleX(0)"></div>' +
            '</div>' +
          '</div>' +

          '<form class="answer-form" id="answer-form" autocomplete="off">' +
            '<div class="answer-main-row">' +
              '<div class="answer-input-wrap">' +
                '<input type="text" class="answer-input" id="answer-input" placeholder="Írd be a válaszod..." enterkeyhint="send" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' +
                '<button type="button" class="input-clear-btn" id="btn-clear-input" aria-label="Szöveg törlése" hidden>' + MeddigIcons.icon('close') + '</button>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-sheen" id="btn-submit">Mehet!</button>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost btn-pass-compact" id="btn-pass">Passz <span class="pass-km-note">(0 km)</span></button>' +
          '</form>' +

          '<div class="feedback-box" id="feedback-box" aria-live="polite"></div>' +
        '</div>' +
      '</section>';

    mountMap3DIn(mainView.querySelector('.play-map-stage'), {
      km: gameState.totalKm,
      vehicleTier: pinTier,
      mode: preferredCamMode,
      interactive: true,
      persistMode: true
    });

    const questionCardEl = document.getElementById('question-card');
    const answerForm = document.getElementById('answer-form');
    const answerInput = document.getElementById('answer-input');
    const btnClearInput = document.getElementById('btn-clear-input');
    const btnSubmit = document.getElementById('btn-submit');
    const btnPass = document.getElementById('btn-pass');
    const feedbackBox = document.getElementById('feedback-box');
    const phaseLabelEl = document.getElementById('timer-phase-label');
    const speedPillEl = document.getElementById('speed-pill');
    const timerSecEl = document.getElementById('timer-seconds');
    const timerFillEl = document.getElementById('timer-fill');

    function syncClearBtn() {
      if (btnClearInput) {
        btnClearInput.hidden = answerInput.value.length === 0;
      }
    }

    answerInput.addEventListener('input', syncClearBtn);
    if (btnClearInput) {
      btnClearInput.addEventListener('click', () => {
        answerInput.value = '';
        syncClearBtn();
        answerInput.focus();
      });
    }

    const btnCollapseKbd = document.getElementById('btn-collapse-kbd');
    if (btnCollapseKbd) {
      btnCollapseKbd.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        answerInput.blur();
      });
    }

    roundState = {
      cat: cat,
      startedAt: performance.now(),
      pausedAt: null,
      lookingUp: false,
      phase: 'readin',
      rejectedAttempts: [],
      currentSuggestion: null,
      lastUrgentSecond: null,
      lastRenderedSec: null,
      lastSpeedShort: '×1,3'
    };

    // On desktop focus immediately; on touch phones let the player view the 3D map & question first
    const isTouchMobile =
      window.innerWidth <= 600 ||
      Boolean(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
    if (!isTouchMobile) {
      try {
        answerInput.focus({ preventScroll: true });
      } catch (_) {
        answerInput.focus();
      }
    }

    function setSpeedPillVisual(iconName, shortText, speed) {
      if (roundState.lastSpeedShort !== shortText) {
        roundState.lastSpeedShort = shortText;
        const suffix = getSpeedSuffix(speed);
        speedPillEl.setAttribute('data-speed', getSpeedStateKey(speed));
        speedPillEl.innerHTML =
          MeddigIcons.icon(iconName) + ' ' + escapeHtml(shortText) +
          (suffix ? ' <span class="hide-xs">' + escapeHtml(suffix) + '</span>' : '');
        speedPillEl.classList.remove('is-pop');
        void speedPillEl.offsetWidth;
        speedPillEl.classList.add('is-pop');
      }
    }

    function updateTimerTick() {
      if (!roundState || roundState.phase === 'finished') return;
      if (roundState.pausedAt !== null) return;
      const elapsedMs = performance.now() - roundState.startedAt;

      if (elapsedMs < READIN_MS) {
        roundState.phase = 'readin';
        const remSec = Math.max(1, Math.ceil((READIN_MS - elapsedMs) / 1000));
        const ratioReadin = Math.max(0, Math.min(1, elapsedMs / READIN_MS));
        if (phaseLabelEl.dataset.phase !== 'readin') {
          phaseLabelEl.dataset.phase = 'readin';
          phaseLabelEl.innerHTML = 'Előidő <span class="hide-xs">(már írhatsz!)</span>';
        }
        if (roundState.lastRenderedSec !== 'r' + remSec) {
          roundState.lastRenderedSec = 'r' + remSec;
          timerSecEl.textContent = remSec + ' mp';
        }
        setSpeedPillVisual('bolt', '×1,3', { mult: 1.3 });
        speedPillEl.setAttribute('title', 'Villámgyors');
        timerFillEl.classList.add('is-readin');
        timerFillEl.classList.remove('is-urgent');
        timerSecEl.classList.remove('is-urgent');
        if (questionCardEl) questionCardEl.classList.remove('is-urgent');
        timerFillEl.style.transform = 'scaleX(' + ratioReadin.toFixed(4) + ')';
        return;
      }

      const activeElapsedMs = elapsedMs - READIN_MS;
      const activeElapsedSec = activeElapsedMs / 1000;
      const activeRemMs = ACTIVE_MS - activeElapsedMs;

      if (activeRemMs <= 0) {
        timerFillEl.style.transform = 'scaleX(0)';
        timerSecEl.textContent = '0 mp';
        finishRound(
          { ok: false, tier: 0, reason: 'timeout' },
          roundState.rejectedAttempts.length > 0
            ? roundState.rejectedAttempts[roundState.rejectedAttempts.length - 1]
            : '',
          25
        );
        return;
      }

      roundState.phase = 'active';
      const remSec = Math.max(1, Math.ceil(activeRemMs / 1000));
      const ratioRem = Math.max(0, Math.min(1, activeRemMs / ACTIVE_MS));
      const speed = MeddigEngine.getSpeedInfo(activeElapsedSec);

      if (phaseLabelEl.dataset.phase !== 'active') {
        phaseLabelEl.dataset.phase = 'active';
        phaseLabelEl.textContent = 'Aktív idő';
      }
      if (roundState.lastRenderedSec !== 'a' + remSec) {
        roundState.lastRenderedSec = 'a' + remSec;
        timerSecEl.textContent = remSec + ' mp';
      }
      setSpeedPillVisual(getSpeedIconName(speed), speed.short, speed);
      speedPillEl.setAttribute('title', speed.label);
      timerFillEl.classList.remove('is-readin');

      if (activeRemMs <= 5000) {
        timerFillEl.classList.add('is-urgent');
        timerSecEl.classList.add('is-urgent');
        if (questionCardEl) questionCardEl.classList.add('is-urgent');
        if (roundState.lastUrgentSecond !== remSec) {
          roundState.lastUrgentSecond = remSec;
          timerSecEl.classList.remove('is-tick');
          void timerSecEl.offsetWidth;
          timerSecEl.classList.add('is-tick');
          MeddigAudio.playTick(true);
        }
      } else {
        timerFillEl.classList.remove('is-urgent');
        timerSecEl.classList.remove('is-urgent');
        if (questionCardEl) questionCardEl.classList.remove('is-urgent');
      }

      timerFillEl.style.transform = 'scaleX(' + ratioRem.toFixed(4) + ')';
    }

    function runTimerFrame() {
      if (!roundState || roundState.phase === 'finished') {
        roundTimerRafId = null;
        return;
      }
      updateTimerTick();
      if (roundState && roundState.phase !== 'finished') {
        roundTimerRafId = requestAnimationFrame(runTimerFrame);
      } else {
        roundTimerRafId = null;
      }
    }

    updateTimerTick();
    roundTimerRafId = requestAnimationFrame(runTimerFrame);

    function triggerShake() {
      answerInput.classList.remove('is-shake');
      void answerInput.offsetWidth;
      answerInput.classList.add('is-shake');
    }

    function acceptAnswerResult(res, rawInput) {
      if (!roundState || roundState.phase === 'finished') return;
      const now = roundState.pausedAt !== null ? roundState.pausedAt : performance.now();
      const activeElapsedSec = Math.max(
        0,
        (now - roundState.startedAt - READIN_MS) / 1000
      );
      finishRound(res, rawInput, activeElapsedSec);
    }

    function recordRejectedAttempt(rawWord) {
      const trimmed = String(rawWord || '').trim();
      if (!trimmed || trimmed.length < 2 || !/[a-zA-Z\u00C0-\u024F]/.test(trimmed)) return;
      if (!passesConstraint(trimmed, cat.constraint)) return;
      const normRaw = MeddigEngine.normalizeText(trimmed, true);
      if (!normRaw) return;
      if (!roundState.rejectedAttempts.some((w) => MeddigEngine.normalizeText(w, true) === normRaw)) {
        roundState.rejectedAttempts.push(trimmed);
      }
    }

    function showConstraintFeedback(msg) {
      roundState.currentSuggestion = null;
      feedbackBox.innerHTML =
        '<p class="feedback-msg">' + MeddigIcons.icon('warning') + ' ' +
        escapeHtml(msg || 'A válasz nem felel meg a kategória feltételének!') + '</p>';
      feedbackBox.classList.add('is-visible');
    }

    function renderInvalidFeedback(res, rawInput) {
      let html = '';
      if (res.reason === 'empty') {
        html = '<p class="feedback-msg">Írj be egy választ előbb!</p>';
        roundState.currentSuggestion = null;
      } else if (res.reason === 'constraint_failed') {
        showConstraintFeedback(res.constraintMsg);
        return;
      } else {
        const trimmed = String(rawInput || '').trim();
        const constraintCheck = (cat.constraint && typeof MeddigEngine.checkConstraint === 'function')
          ? MeddigEngine.checkConstraint(trimmed, cat.constraint)
          : { ok: true };

        if (!constraintCheck.ok) {
          html += '<p class="feedback-msg">' + MeddigIcons.icon('warning') + ' ' + escapeHtml(constraintCheck.msg) + '</p>';
        } else if (res.wikiRejectMsg) {
          html += '<p class="feedback-msg">' + MeddigIcons.icon('warning') + ' ' + escapeHtml(res.wikiRejectMsg) + '</p>';
        } else {
          const msgText = res.suggestion
            ? 'Nem szerepel pontosan a szótárban — közel jársz!'
            : 'Ezt a választ nem ismerjük fel ebben a kategóriában.';
          html += '<p class="feedback-msg">' + escapeHtml(msgText) + '</p>';
        }

        if (res.suggestion) {
          roundState.currentSuggestion = res.suggestion;
          MeddigAudio.playSuggest();
          html +=
            '<button type="button" class="suggest-btn" id="btn-accept-suggest">' +
              'Erre gondoltál: ' + escapeHtml(res.suggestion) + '?<span class="kbd-hint"> (Tab)</span>' +
            '</button>';
        } else {
          roundState.currentSuggestion = null;
        }

        if (res.canAddCustom && constraintCheck.ok) {
          html +=
            '<button type="button" class="custom-add-btn" id="btn-add-custom-inline">' +
              '+ Felveszem a saját szótáramba' +
            '</button>';
        }
      }

      feedbackBox.innerHTML = html;
      feedbackBox.classList.add('is-visible');

      const btnSuggest = document.getElementById('btn-accept-suggest');
      if (btnSuggest) {
        btnSuggest.addEventListener('click', () => {
          if (!roundState || roundState.phase === 'finished' || roundState.lookingUp) return;
          const sug = res.suggestion;
          answerInput.value = sug;
          const customWords = MeddigEngine.getCustomWordsForCategory(cat.id);
          const check = MeddigEngine.evaluateAnswer(cat, sug, customWords);
          if (check.ok) {
            acceptAnswerResult(check, sug);
          } else {
            answerInput.focus();
          }
        });
      }

      const btnAddInline = document.getElementById('btn-add-custom-inline');
      if (btnAddInline) {
        btnAddInline.addEventListener('click', () => {
          if (!roundState || roundState.phase === 'finished' || roundState.lookingUp) return;
          const wordToAdd = String(rawInput || '').trim();
          if (cat.constraint && typeof MeddigEngine.checkConstraint === 'function') {
            const cCheck = MeddigEngine.checkConstraint(wordToAdd, cat.constraint);
            if (!cCheck.ok) {
              triggerShake();
              MeddigAudio.playInvalid();
              showConstraintFeedback(cCheck.msg);
              answerInput.focus();
              return;
            }
          }
          MeddigEngine.addCustomWord(cat.id, wordToAdd);
          updateCustomDictBadge();
          showToast('„' + wordToAdd + '” hozzáadva a saját szótáradhoz!');
          acceptAnswerResult(
            {
              ok: true,
              canonical: wordToAdd,
              tier: 3,
              matchType: 'custom',
              isCustom: true,
              note: 'Saját szótárból elfogadva'
            },
            wordToAdd
          );
        });
      }
    }

    answerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && roundState && !roundState.lookingUp && roundState.currentSuggestion) {
        e.preventDefault();
        answerInput.value = roundState.currentSuggestion;
        syncClearBtn();
        roundState.currentSuggestion = null;
        answerInput.focus();
        const len = answerInput.value.length;
        try {
          answerInput.setSelectionRange(len, len);
        } catch (_) {}
        feedbackBox.innerHTML = '<p class="feedback-msg">Javaslat beillesztve — nyomj Entert a beküldéshez!</p>';
      }
    });

    answerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      MeddigAudio.unlock();
      if (!roundState || roundState.phase === 'finished' || roundState.lookingUp) return;

      const activeRound = roundState;
      const raw = answerInput.value.trim();
      const customWords = MeddigEngine.getCustomWordsForCategory(cat.id);
      const res = MeddigEngine.evaluateAnswer(cat, raw, customWords);

      if (res.ok) {
        acceptAnswerResult(res, raw);
        return;
      }

      if (res.reason === 'constraint_failed') {
        triggerShake();
        MeddigAudio.playInvalid();
        showConstraintFeedback(res.constraintMsg);
        answerInput.focus();
        return;
      }

      if (
        res.reason === 'not_found' &&
        res.canAddCustom &&
        window.MeddigWiki &&
        typeof MeddigWiki.isEnabled === 'function' &&
        MeddigWiki.isEnabled() &&
        typeof MeddigWiki.lookupAnswer === 'function'
      ) {
        activeRound.pausedAt = performance.now();
        activeRound.lookingUp = true;
        activeRound.currentSuggestion = null;
        if (btnSubmit) btnSubmit.disabled = true;
        feedbackBox.innerHTML =
          '<div class="wiki-status">' + MeddigIcons.icon('spinner', 'is-spin') +
          ' Ellenőrzés (Wikipédia + Wikidata)...</div>';
        feedbackBox.classList.add('is-visible', 'is-loading');

        let wikiRes = null;
        try {
          wikiRes = await MeddigWiki.lookupAnswer(cat, raw);
        } catch (_) {
          wikiRes = { ok: false, reason: 'offline' };
        } finally {
          feedbackBox.classList.remove('is-loading');
          if (roundState && roundState === activeRound && roundState.phase !== 'finished') {
            if (activeRound.pausedAt !== null) {
              activeRound.startedAt += (performance.now() - activeRound.pausedAt);
              activeRound.pausedAt = null;
            }
            activeRound.lookingUp = false;
          }
          if (btnSubmit) btnSubmit.disabled = false;
        }

        if (!roundState || roundState !== activeRound || roundState.phase === 'finished') return;

        if (wikiRes && wikiRes.ok) {
          acceptAnswerResult(wikiRes, raw);
          return;
        }

        if (wikiRes && wikiRes.reason === 'constraint_failed') {
          triggerShake();
          MeddigAudio.playInvalid();
          showConstraintFeedback(wikiRes.constraintMsg);
          answerInput.focus();
          return;
        }

        if (wikiRes && wikiRes.reason === 'wrong_category' && wikiRes.rejectMsg) {
          if (!res.suggestion) {
            res.wikiRejectMsg = wikiRes.rejectMsg;
            res.foundTitle = wikiRes.foundTitle || null;
          }
        }
      }

      if (res.canAddCustom && raw) {
        recordRejectedAttempt(raw);
      }

      triggerShake();
      MeddigAudio.playInvalid();
      renderInvalidFeedback(res, raw);
      answerInput.focus();
    });

    btnPass.addEventListener('click', () => {
      MeddigAudio.unlock();
      if (!roundState || roundState.phase === 'finished') return;
      const raw = answerInput.value.trim();
      recordRejectedAttempt(raw);
      const lastRejected = roundState.rejectedAttempts.length > 0
        ? roundState.rejectedAttempts[roundState.rejectedAttempts.length - 1]
        : '';
      finishRound({ ok: false, tier: 0, reason: 'pass' }, lastRejected, 0);
    });
  }

  function finishRound(evalResult, rawUserInput, activeElapsedSec) {
    if (!roundState || roundState.phase === 'finished') return;
    roundState.phase = 'finished';
    roundState.lookingUp = false;
    roundState.pausedAt = null;
    if (roundTimerRafId) {
      cancelAnimationFrame(roundTimerRafId);
      roundTimerRafId = null;
    }
    if (document.activeElement && document.activeElement.id === 'answer-input' && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    const cat = roundState.cat;
    const prevKm = gameState.totalKm;

    function finalizeAndReveal(roundRecord) {
      gameState.rounds.push(roundRecord);
      renderRevealView(roundRecord);
    }

    if (evalResult && evalResult.ok) {
      const priorTier = evalResult.tier;
      const priorRarity = MeddigEngine.computeRarityPercent(cat.id, evalResult.canonical, priorTier);
      const speed = MeddigEngine.getSpeedInfo(activeElapsedSec);
      const canonicalKey =
        evalResult.canonicalKey ||
        (typeof MeddigEngine.getCanonicalKey === 'function'
          ? MeddigEngine.getCanonicalKey(cat.id, evalResult.canonical, evalResult.wikidataId || null)
          : 'norm:' + MeddigEngine.normalizeText(evalResult.canonical, true));

      const buildRecord = (finalTier, finalRarity, isCommunityRarity, communitySubmissions, communityHits) => {
        const baseKm = MeddigEngine.TIERS[finalTier].km;
        const earnedKm = Math.round(baseKm * speed.mult);
        gameState.totalKm += earnedKm;
        return {
          catId: cat.id,
          prompt: cat.prompt,
          hard: Boolean(cat.hard),
          constraint: cat.constraint || null,
          constraintLabel: (cat.constraint && cat.constraint.label) || null,
          answer: evalResult.canonical,
          canonicalKey: canonicalKey,
          userInput: rawUserInput || evalResult.canonical,
          tier: finalTier,
          km: earnedKm,
          baseKm: baseKm,
          mult: speed.mult,
          speedIcon: speed.icon,
          speedShort: speed.short,
          rarity: finalRarity,
          isCommunityRarity: Boolean(isCommunityRarity),
          communitySubmissions: communitySubmissions || 0,
          communityHits: communityHits || 0,
          isCustom: Boolean(evalResult.isCustom),
          isWiki: Boolean(evalResult.isWiki),
          isWikiTopic: Boolean(cat.isWikiTopic),
          wikiLang: evalResult.wikiLang || 'hu',
          wikiExtract: evalResult.wikiExtract || '',
          wikiViews: typeof evalResult.wikiViews === 'number' ? evalResult.wikiViews : null,
          wikiUrl: evalResult.wikiUrl || '',
          matchType: evalResult.matchType || 'exact',
          note: evalResult.note || null,
          reason: 'ok',
          prevKm: prevKm,
          newKm: gameState.totalKm,
          rejectedAttempts: roundState.rejectedAttempts.slice(),
          lastRejected: ''
        };
      };

      const isLiveDaily =
        gameState.mode === 'daily' &&
        gameState.puzzle &&
        gameState.puzzle.dayNum === MeddigEngine.getDayNumber();

      if (
        isLiveDaily &&
        !evalResult.isCustom &&
        window.MeddigWiki &&
        typeof MeddigWiki.submitCommunityRarity === 'function'
      ) {
        const activeGame = gameState;
        MeddigWiki.submitCommunityRarity({
          dayNum: gameState.puzzle.dayNum,
          categoryId: cat.id,
          canonicalKey: canonicalKey,
          displayLabel: evalResult.canonical,
          priorPct: priorRarity
        }, 600).then((comm) => {
          if (gameState !== activeGame) return;
          if (comm && comm.ok && typeof comm.effectivePct === 'number') {
            const cTier = (typeof comm.communityTier === 'number' && comm.communityTier >= 1 && comm.communityTier <= 7)
              ? comm.communityTier
              : priorTier;
            finalizeAndReveal(buildRecord(cTier, comm.effectivePct, true, comm.totalSubmissions || 1, comm.hits || 1));
          } else {
            finalizeAndReveal(buildRecord(priorTier, priorRarity, false, 0, 0));
          }
        }).catch(() => {
          if (gameState !== activeGame) return;
          finalizeAndReveal(buildRecord(priorTier, priorRarity, false, 0, 0));
        });
        return;
      }

      finalizeAndReveal(buildRecord(priorTier, priorRarity, false, 0, 0));
      return;
    } else {
      const alts = MeddigEngine.TIERS[0].alts;
      const jamName = alts[gameState.zeroCount % alts.length];
      gameState.zeroCount += 1;
      const rejectedList = roundState.rejectedAttempts.slice();
      const lastRejected = rawUserInput || (rejectedList.length > 0 ? rejectedList[rejectedList.length - 1] : '');

      const roundRecord = {
        catId: cat.id,
        prompt: cat.prompt,
        hard: Boolean(cat.hard),
        constraint: cat.constraint || null,
        constraintLabel: (cat.constraint && cat.constraint.label) || null,
        answer: null,
        userInput: lastRejected,
        tier: 0,
        km: 0,
        baseKm: 0,
        mult: 1,
        rarity: 0,
        isCommunityRarity: false,
        communitySubmissions: 0,
        communityHits: 0,
        isCustom: false,
        isWiki: false,
        isWikiTopic: Boolean(cat.isWikiTopic),
        wikiLang: 'hu',
        wikiExtract: '',
        wikiViews: null,
        wikiUrl: '',
        matchType: 'none',
        note: null,
        jamName: jamName,
        reason: (evalResult && evalResult.reason) || 'timeout',
        prevKm: prevKm,
        newKm: gameState.totalKm,
        rejectedAttempts: rejectedList,
        lastRejected: lastRejected
      };
      finalizeAndReveal(roundRecord);
      return;
    }
  }

  // ==================== REVEAL VIEW ====================
  function renderRevealView(round) {
    clearActiveEffects();
    setCurrentView('reveal');
    updatePlayModePill();

    MeddigAudio.playTravel(round.tier);

    const tierInfo = MeddigEngine.TIERS[round.tier] || MeddigEngine.TIERS[0];
    const vehicleName = round.tier === 0 ? (round.jamName || tierInfo.name) : tierInfo.name;

    const formulaHtml = round.tier === 0
      ? '0 km haladás'
      : '+' + round.baseKm + ' km × ' + MeddigEngine.formatHuDecimal(round.mult) + ' = +' + round.km + ' km';

    let overlayMainTitle = '';
    if (round.tier > 0) {
      overlayMainTitle = escapeHtml(round.answer) + ' · ' + escapeHtml(vehicleName);
    } else if (round.lastRejected) {
      overlayMainTitle = escapeHtml(round.lastRejected) + ' · ' + escapeHtml(vehicleName);
    } else if (round.reason === 'pass') {
      overlayMainTitle = 'Passz · ' + escapeHtml(vehicleName);
    } else {
      overlayMainTitle = 'Lejárt az idő · ' + escapeHtml(vehicleName);
    }

    let overlaySubHtml = '';
    if (round.tier > 0) {
      const speedText = MeddigEngine.formatHuDecimal(round.mult) + ' ' + getSpeedSuffix({ mult: round.mult });
      const rarityLabel = round.isCommunityRarity
        ? 'A játékosok ' + escapeHtml(MeddigEngine.formatHuDecimal(round.rarity)) + '%-a írta ezt ma' +
          (round.communitySubmissions > 0
            ? ' (' + (round.communityHits || 1) + '/' + round.communitySubmissions + ' szavazat)'
            : '')
        : '~' + escapeHtml(MeddigEngine.formatHuDecimal(round.rarity)) + '% játékos';
      overlaySubHtml =
        '<span>' + rarityLabel + '</span>' +
        '<span class="hud-dot">·</span>' +
        '<span class="hud-speed-tag">' + MeddigIcons.icon(getSpeedIconName({ mult: round.mult })) + ' ×' + escapeHtml(speedText) + '</span>';
      if (round.isCustom) {
        overlaySubHtml += ' <span class="custom-tag">Saját szótár</span>';
      } else if (round.isWiki) {
        const langBadge = round.wikiLang === 'en' ? 'Wikipédia (EN)' : 'Wikipédia';
        overlaySubHtml += ' <span class="wiki-badge">' + MeddigIcons.icon('wiki') + ' ' + langBadge + '</span>';
      }
    } else {
      overlaySubHtml = '<span>' + escapeHtml(round.reason === 'pass' ? 'Inkább a pihenőt választottad' : 'A piros lámpánál ragadtál') + '</span>';
    }

    const revealOverlayHtml =
      '<div class="map-hud-reveal-pill" data-tier="' + round.tier + '">' +
        '<div class="hud-reveal-media" aria-hidden="true">' +
          MeddigIcons.vehicleImg(round.tier, 'hud-reveal-art') +
        '</div>' +
        '<div class="hud-reveal-body">' +
          '<div class="hud-reveal-title">' + overlayMainTitle + '</div>' +
          '<div class="hud-reveal-sub">' + overlaySubHtml + '</div>' +
        '</div>' +
        '<div class="hud-reveal-km">+<span class="km-earned-num">0</span> km</div>' +
      '</div>';

    const rarityWidth = round.tier > 0
      ? Math.min(100, Math.max(4, round.rarity)).toFixed(1)
      : '0';

    const prevStatus = MeddigMap.getStopStatusForKm(round.prevKm);
    const newStatus = MeddigMap.getStopStatusForKm(round.newKm);
    const reachedNewStop = round.newKm > round.prevKm && newStatus.milestoneName !== prevStatus.milestoneName;
    if (reachedNewStop) {
      milestoneSoundTimerId = setTimeout(() => {
        milestoneSoundTimerId = null;
        MeddigAudio.playMilestone();
      }, 450);
    }

    let detailRightHtml = '';
    if (round.isWiki) {
      const snippet = getFirstSentence(round.wikiExtract);
      const safeWikiUrl =
        typeof round.wikiUrl === 'string' &&
        (round.wikiUrl.startsWith('https://hu.wikipedia.org/') || round.wikiUrl.startsWith('https://en.wikipedia.org/'))
          ? round.wikiUrl
          : '';
      const viewsNote = round.wikiViews
        ? '~' + Number(round.wikiViews).toLocaleString('hu-HU') + ' havi néző'
        : '';
      detailRightHtml =
        '<div class="reveal-wiki-inline">' +
          (snippet ? '<p class="reveal-snippet-line">' + escapeHtml(snippet) + '</p>' : '') +
          '<div class="reveal-wiki-meta">' +
            (viewsNote ? '<span class="wiki-views-tag">' + escapeHtml(viewsNote) + '</span>' : '') +
            (safeWikiUrl
              ? '<a class="wiki-link" href="' + escapeHtml(safeWikiUrl) + '" target="_blank" rel="noopener noreferrer">Wikipédia →</a>'
              : '') +
            '<span class="wiki-attribution">Forrás: Wikipédia (CC BY-SA 4.0) · Wikidata (CC0)</span>' +
          '</div>' +
        '</div>';
    } else {
      detailRightHtml =
        '<p class="reveal-quip-line"><strong>' +
          escapeHtml(reachedNewStop ? 'Új állomás: ' + newStatus.milestoneName + '!' : newStatus.milestoneName) +
        '</strong> — ' + escapeHtml(newStatus.milestoneQuip) + '</p>';
    }

    const isLastRound = gameState.roundIndex >= 7;
    const nextBtnLabel = isLastRound ? 'Eredmény megtekintése →' : 'Következő kategória →';
    const showMissedCustomBtn =
      round.tier === 0 &&
      Boolean(round.lastRejected) &&
      passesConstraint(round.lastRejected, round.constraint);

    const existingCustomForCat = showMissedCustomBtn
      ? MeddigEngine.getCustomWordsForCategory(round.catId)
      : [];
    const alreadyInCustom = showMissedCustomBtn && existingCustomForCat.some(
      (w) => MeddigEngine.normalizeText(w, true) === MeddigEngine.normalizeText(round.lastRejected, true)
    );

    mainView.innerHTML =
      '<section class="view-reveal">' +
        '<div class="reveal-map-stage">' +
          renderMap3DShellHtml({
            idPrefix: 'reveal',
            km: round.prevKm,
            mode: preferredCamMode,
            revealOverlayHtml: revealOverlayHtml
          }) +
        '</div>' +

        '<div class="reveal-dock" data-tier="' + round.tier + '">' +
          '<div class="reveal-dock-top">' +
            '<div class="reveal-round-info">' +
              '<span class="round-counter">' + (gameState.roundIndex + 1) + '/8 kör</span>' +
              '<h2 class="reveal-prompt-title">' + escapeHtml(round.prompt) + '</h2>' +
            '</div>' +
            '<span class="reveal-total-pill">Összesen: <span class="reveal-total-km">' + round.prevKm + '</span> / 1200 km</span>' +
          '</div>' +

          '<div class="reveal-dock-detail">' +
            '<div class="reveal-formula-col">' +
              '<div class="reveal-formula-text">' + escapeHtml(formulaHtml) + '</div>' +
              '<div class="rarity-bar">' +
                '<div class="rarity-bar-fill" style="width: 0%" data-target-width="' + rarityWidth + '%"></div>' +
              '</div>' +
            '</div>' +
            '<div class="reveal-note-col">' + detailRightHtml + '</div>' +
          '</div>' +

          '<div class="reveal-actions">' +
            '<button type="button" class="btn btn-primary btn-sheen" id="btn-next-round">' + nextBtnLabel + '</button>' +
            (showMissedCustomBtn
              ? '<button type="button" class="btn btn-secondary" id="btn-add-missed-custom"' +
                (alreadyInCustom ? ' disabled' : '') + '>' +
                (alreadyInCustom
                  ? MeddigIcons.icon('check') + ' Már a saját szótárban'
                  : '+ Szótárba: „' + escapeHtml(round.lastRejected) + '”') +
                '</button>'
              : '') +
          '</div>' +
        '</div>' +
      '</section>';

    const mapStageEl = mainView.querySelector('.reveal-map-stage');
    const mountedMap = mountMap3DIn(mapStageEl, {
      km: round.prevKm,
      vehicleTier: round.tier,
      mode: preferredCamMode,
      interactive: true,
      persistMode: true
    });
    if (mountedMap && mountedMap.ctrl) {
      mountedMap.ctrl.animateToKm(round.prevKm, round.newKm, {
        durationMs: 920,
        vehicleTier: round.tier,
        onProgress: mountedMap.updateHudForKm
      });
    }

    const earnedEl = mainView.querySelector('.km-earned-num');
    const totalEl = mainView.querySelector('.reveal-total-km');
    const rarityBarFill = mainView.querySelector('.rarity-bar-fill');
    if (round.tier > 0) {
      animateNumberValue(earnedEl, 0, round.km, 640, (id) => { odometerRafId = id; });
    }
    if (round.newKm > round.prevKm) {
      animateNumberValue(totalEl, round.prevKm, round.newKm, 780, (id) => { odometerTotalRafId = id; });
    }
    if (rarityBarFill) {
      if (prefersReducedMotion()) {
        rarityBarFill.style.width = rarityWidth + '%';
      } else {
        rarityRafId = requestAnimationFrame(() => {
          rarityRafId = requestAnimationFrame(() => {
            rarityRafId = null;
            rarityBarFill.style.width = rarityWidth + '%';
          });
        });
      }
    }

    function advanceFromReveal() {
      if (!gameState) return;
      MeddigAudio.unlock();
      MeddigAudio.playUiClick();
      if (gameState.roundIndex < 7) {
        gameState.roundIndex += 1;
        renderPlayRound();
      } else {
        completeGameToSummary();
      }
    }

    const btnNext = document.getElementById('btn-next-round');
    btnNext.addEventListener('click', advanceFromReveal);

    const btnMissedCustom = document.getElementById('btn-add-missed-custom');
    if (btnMissedCustom) {
      btnMissedCustom.addEventListener('click', () => {
        if (!round.lastRejected || !passesConstraint(round.lastRejected, round.constraint)) return;
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        MeddigEngine.addCustomWord(round.catId, round.lastRejected);
        updateCustomDictBadge();
        btnMissedCustom.disabled = true;
        btnMissedCustom.innerHTML = MeddigIcons.icon('check') + ' Felvéve a saját szótárba';
        showToast('„' + round.lastRejected + '” bekerült a saját szótáradba!');
      });
    }

    // Bind Enter key after slight delay so submit Enter doesn't skip reveal accidentally
    revealEnterEnableTimer = setTimeout(() => {
      revealEnterEnableTimer = null;
      revealEnterHandler = (e) => {
        if (currentView !== 'reveal') return;
        if (modalBackdrop.classList.contains('is-open')) return;
        if (e.key === 'Enter' && !e.repeat) {
          const activeEl = document.activeElement;
          if (activeEl && activeEl.id === 'btn-add-missed-custom') return;
          if (activeEl && activeEl.closest && activeEl.closest('.topbar')) return;
          e.preventDefault();
          advanceFromReveal();
        }
      };
      document.addEventListener('keydown', revealEnterHandler);
    }, 160);
  }

  // ==================== SUMMARY VIEW ====================
  function completeGameToSummary() {
    const totalKm = gameState.totalKm;
    const status = MeddigMap.getStopStatusForKm(totalKm);
    const puzzle = gameState.puzzle;

    if ((gameState.mode === 'daily' || gameState.mode === 'archive') && puzzle.dayNum) {
      const isLiveToday = puzzle.dayNum === MeddigEngine.getDayNumber();
      MeddigEngine.recordDailyResult(
        puzzle.dayNum,
        totalKm,
        gameState.rounds,
        status.milestoneName,
        isLiveToday
      );
    }

    MeddigAudio.playFinish(totalKm >= TARGET_KM);
    renderSummaryView(gameState.mode, puzzle, totalKm, gameState.rounds);
  }

  function openSummaryFromSaved(mode, puzzle, savedResult) {
    clearActiveEffects();
    const cats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];
    const rounds = (savedResult.rounds || []).map((r, idx) => ({
      ...r,
      isWiki: Boolean(r.isWiki),
      wikiViews: typeof r.wikiViews === 'number' ? r.wikiViews : null,
      wikiExtract: r.wikiExtract || '',
      wikiUrl: r.wikiUrl || '',
      constraint: r.constraint || (cats[idx] && cats[idx].constraint) || null,
      lastRejected: r.tier === 0 ? (r.userInput || '') : ''
    }));
    renderSummaryView(mode, puzzle, savedResult.totalKm, rounds);
  }

  function formatCountdownToMidnight() {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diffSec = Math.max(0, Math.floor((nextMidnight.getTime() - now.getTime()) / 1000));
    const h = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const s = String(diffSec % 60).padStart(2, '0');
    return 'Következő napi menet: ' + h + ':' + m + ':' + s;
  }

  function renderSummaryView(mode, puzzle, totalKm, rounds) {
    clearActiveEffects();
    setCurrentView('summary');

    const todayDay = MeddigEngine.getDayNumber();
    const isLiveToday = Boolean(puzzle.dayNum && puzzle.dayNum === todayDay);

    if (mode === 'practice' || !puzzle.dayNum) {
      const diff = (puzzle && puzzle.difficulty) || practiceDiff;
      setModePill(diff === 'hard' ? 'Gyakorló · Nehéz' : 'Gyakorló menet');
    } else if (isLiveToday) {
      setModePill('Napi járat · #' + puzzle.dayNum);
    } else {
      setModePill('Archívum · #' + puzzle.dayNum);
    }

    const status = MeddigMap.getStopStatusForKm(totalKm);
    const wonSopron = totalKm >= TARGET_KM;
    const destHeadlineHtml = wonSopron
      ? MeddigIcons.icon('flag') + ' Célba értél: ' + escapeHtml(status.milestoneName) + '!'
      : MeddigIcons.icon('pin') + ' Elért állomás: ' + escapeHtml(status.milestoneName);

    let quipText = status.milestoneQuip;
    if (totalKm < TARGET_KM) {
      quipText += ' (Sopronig még ' + (TARGET_KM - totalKm) + ' km hiányzott.)';
    }

    const customDict = MeddigEngine.getCustomDict();
    const puzzleCats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];

    const roundsHtml = rounds.map((r, idx) => {
      const roundConstraint = r.constraint || (puzzleCats[idx] && puzzleCats[idx].constraint) || null;
      const rejectedWord = r.tier === 0 ? (r.lastRejected || r.userInput || '') : '';
      let actionHtml = '';
      if (rejectedWord && passesConstraint(rejectedWord, roundConstraint)) {
        const catWords = Array.isArray(customDict[r.catId]) ? customDict[r.catId] : [];
        const normRej = MeddigEngine.normalizeText(rejectedWord, true);
        const already = catWords.some((w) => MeddigEngine.normalizeText(w, true) === normRej);
        if (already) {
          actionHtml = '<span class="custom-tag">Szótárban</span>';
        } else {
          actionHtml =
            '<button type="button" class="btn-mini-custom" data-round-idx="' + idx + '">' +
              '+ Szótárba: ' + escapeHtml(rejectedWord) +
            '</button>';
        }
      }

      const wikiLabel = r.wikiLang === 'en' ? 'Wikipédia (EN)' : 'Wikipédia';
      const wikiSummaryTag = r.isWiki
        ? '<span class="wiki-badge">' + MeddigIcons.icon('wiki') + ' ' + wikiLabel +
          escapeHtml(r.wikiViews ? ' · ~' + Number(r.wikiViews).toLocaleString('hu-HU') + ' havi néző' : '') +
          '</span>'
        : '';
      const wikiTopicSummaryTag = r.isWikiTopic
        ? '<span class="wiki-topic-badge">' + MeddigIcons.icon('wiki') + ' Wikipédia-téma</span>'
        : '';

      return (
        '<div class="round-row" data-tier="' + r.tier + '" style="--stagger-idx:' + idx + '">' +
          '<div class="round-row-main">' +
            '<span class="round-row-media" aria-hidden="true">' + MeddigIcons.vehicleImg(r.tier, 'round-row-art') + '</span>' +
            '<div class="round-row-body">' +
              '<div class="round-row-prompt">' + (idx + 1) + '. ' + escapeHtml(r.prompt) + (wikiTopicSummaryTag ? ' ' + wikiTopicSummaryTag : '') + '</div>' +
              '<div class="round-row-answer">' +
                (r.tier > 0
                  ? '<span>' + escapeHtml(r.answer || '') + '</span>' +
                    (r.isCustom ? '<span class="custom-tag">Saját szótár</span>' : '') +
                    wikiSummaryTag
                  : (rejectedWord
                    ? '<span>Tipp: ' + escapeHtml(rejectedWord) + '</span>' + actionHtml
                    : '<span class="round-row-empty">Nem született érvényes válasz</span>')) +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="round-row-km">+' + r.km + ' km</div>' +
        '</div>'
      );
    }).join('');

    const gemsHtml = (puzzle.gems || []).filter(Boolean).map((gem) => {
      const gTierNum = gem.tier || 7;
      return (
        '<li>' +
          '<div class="gem-prompt">' + escapeHtml(gem.prompt) + '</div>' +
          '<div class="gem-answer">' +
            MeddigIcons.vehicleImg(gTierNum, 'gem-vehicle-art') +
            '<strong>' + escapeHtml(gem.answer) + '</strong>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    const countdownText = isLiveToday
      ? formatCountdownToMidnight()
      : (puzzle.dayNum
        ? 'Archív napi menet (#' + puzzle.dayNum + ' · ' + escapeHtml(puzzle.dateLabel) + ')'
        : 'Gyakorló menet — nem módosítja a napi sorozatot');

    const summaryVehicleTier = wonSopron
      ? 'trophy'
      : getLastPositiveVehicleTier(rounds);

    mainView.innerHTML =
      '<section class="view-summary" data-summary-tab="map" data-side-tab="rounds">' +
        '<div class="summary-hero' + (wonSopron ? ' is-victory' : '') + '">' +
          '<div class="summary-hero-top">' +
            (wonSopron ? MeddigIcons.trophyImg('summary-trophy-art') : '') +
            '<div class="summary-hero-headings">' +
              '<div class="summary-title-row">' +
                '<h1 class="summary-destination">' + destHeadlineHtml + '</h1>' +
                '<div class="summary-badge"><span class="summary-km-num">' + totalKm + '</span> / 1200 km</div>' +
              '</div>' +
              '<p class="summary-quip">' + escapeHtml(quipText) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="summary-actions">' +
            '<button type="button" class="btn btn-primary btn-sheen" id="btn-share">' + MeddigIcons.icon('share') + ' Eredmény másolása</button>' +
            (puzzle.dayNum
              ? '<button type="button" class="btn btn-secondary" id="btn-community-votes">' + MeddigIcons.icon('sparkle') + ' Szavazatok</button>'
              : '') +
            '<button type="button" class="btn btn-secondary" id="btn-play-practice">' + MeddigIcons.icon('route') + ' Gyakorló menet</button>' +
            '<button type="button" class="btn btn-text" id="btn-summary-archive">' + MeddigIcons.icon('map') + ' Archívum</button>' +
            renderDonationLinkHtml('btn btn-ghost btn-donation-link') +
          '</div>' +
          '<p class="countdown-note" id="midnight-countdown">' + escapeHtml(countdownText) + '</p>' +
        '</div>' +

        '<div class="summary-mobile-tabs" role="tablist" aria-label="Összefoglaló nézetek">' +
          '<button type="button" class="summary-tab-btn is-active" data-summary-tab="map" role="tab" aria-selected="true">3D Térkép</button>' +
          '<button type="button" class="summary-tab-btn" data-summary-tab="rounds" role="tab" aria-selected="false">Fordulók (8)</button>' +
          '<button type="button" class="summary-tab-btn" data-summary-tab="gems" role="tab" aria-selected="false">Gyöngyszemek</button>' +
        '</div>' +

        '<div class="summary-map-wrap">' +
          renderMap3DShellHtml({
            idPrefix: 'summary',
            km: totalKm,
            mode: 'overview',
            locSubText: status.milestoneName + ' · ' + totalKm + ' km'
          }) +
        '</div>' +

        '<div class="summary-side-panel">' +
          '<div class="summary-desktop-tabs" role="tablist" aria-label="Részletek">' +
            '<button type="button" class="summary-tab-btn is-active" data-side-tab="rounds" role="tab" aria-selected="true">Fordulók (8)</button>' +
            '<button type="button" class="summary-tab-btn" data-side-tab="gems" role="tab" aria-selected="false">VIP magánjet gyöngyszemek</button>' +
          '</div>' +
          '<div class="summary-tab-body">' +
            '<div class="rounds-list" aria-label="Fordulók részletei">' +
              roundsHtml +
              (rounds.some(r => r.isWiki || r.isWikiTopic)
                ? '<p class="wiki-attribution summary-wiki-attr">Forrás: Wikipédia (CC BY-SA 4.0) · Wikidata (CC0)</p>'
                : '') +
            '</div>' +
            '<div class="gems-card">' +
              '<h3>' + MeddigIcons.icon('crown') + ' VIP magánjet gyöngyszemek</h3>' +
              '<ul class="gems-list">' + gemsHtml + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    const summaryRoot = mainView.querySelector('.view-summary');
    const mountedSummaryMap = mountMap3DIn(mainView.querySelector('.summary-map-wrap'), {
      km: totalKm,
      vehicleTier: summaryVehicleTier,
      mode: 'overview',
      interactive: true,
      persistMode: false,
      fixedLocSub: true
    });

    mainView.querySelectorAll('.summary-mobile-tabs .summary-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const tab = btn.getAttribute('data-summary-tab') || 'map';
        if (summaryRoot) summaryRoot.setAttribute('data-summary-tab', tab);
        mainView.querySelectorAll('.summary-mobile-tabs .summary-tab-btn').forEach((b) => {
          const active = b.getAttribute('data-summary-tab') === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        if (tab === 'map' && mountedSummaryMap && mountedSummaryMap.ctrl) {
          mountedSummaryMap.ctrl.resize();
        }
      });
    });

    mainView.querySelectorAll('.summary-desktop-tabs .summary-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const tab = btn.getAttribute('data-side-tab') || 'rounds';
        if (summaryRoot) summaryRoot.setAttribute('data-side-tab', tab);
        mainView.querySelectorAll('.summary-desktop-tabs .summary-tab-btn').forEach((b) => {
          const active = b.getAttribute('data-side-tab') === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      });
    });

    const summaryKmEl = mainView.querySelector('.summary-km-num');
    animateNumberValue(summaryKmEl, 0, totalKm, 720, (id) => { odometerRafId = id; });
    if (wonSopron) {
      launchConfetti('full');
    } else if (totalKm >= 900) {
      launchConfetti('subtle');
    }

    if (isLiveToday) {
      const countdownEl = document.getElementById('midnight-countdown');
      countdownTimerId = setInterval(() => {
        if (countdownEl) countdownEl.textContent = formatCountdownToMidnight();
      }, 1000);
    }

    document.getElementById('btn-share').addEventListener('click', () => {
      const modeLabel = puzzle.dayNum ? '#' + puzzle.dayNum : 'Gyakorló';
      const shareText = MeddigEngine.generateShareText(modeLabel, totalKm, status.milestoneName, rounds);
      copyToClipboard(shareText);
    });

    const btnCommunityVotes = document.getElementById('btn-community-votes');
    if (btnCommunityVotes && puzzle.dayNum) {
      btnCommunityVotes.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        openCommunityVotesModal(puzzle, rounds);
      });
    }

    document.getElementById('btn-play-practice').addEventListener('click', () => {
      startGame('practice', MeddigEngine.getPracticePuzzle(practiceDiff));
    });

    document.getElementById('btn-summary-archive').addEventListener('click', () => {
      openArchiveModal();
    });

    mainView.querySelectorAll('.btn-mini-custom').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-round-idx'));
        const r = rounds[idx];
        if (!r) return;
        const word = r.lastRejected || r.userInput;
        if (!word) return;
        const roundConstraint = r.constraint || (puzzleCats[idx] && puzzleCats[idx].constraint) || null;
        if (!passesConstraint(word, roundConstraint)) return;
        MeddigEngine.addCustomWord(r.catId, word);
        updateCustomDictBadge();
        const tag = document.createElement('span');
        tag.className = 'custom-tag';
        tag.textContent = 'Szótárban';
        btn.replaceWith(tag);
        showToast('„' + word + '” hozzáadva a saját szótáradhoz!');
      });
    });
  }

  // ==================== MODALS & MOBILE SHEET ====================
  function openModal(title, bodyHtml, navKey) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    if (modalDialog) {
      modalDialog.style.transform = '';
      modalDialog.style.transition = '';
    }
    if (document.body) {
      document.body.classList.add('modal-open');
    }
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    syncMobileNavActive(navKey || '');
    try {
      btnModalClose.focus({ preventScroll: true });
    } catch (_) {
      btnModalClose.focus();
    }
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    if (document.body) {
      document.body.classList.remove('modal-open');
    }
    if (modalDialog) {
      modalDialog.style.transform = '';
      modalDialog.style.transition = '';
    }
    syncMobileNavActive(currentView === 'home' ? 'home' : '');
  }

  function bindModalSwipeDismiss() {
    if (!modalDialog) return;
    const dragTargets = [modalSheetHandle, modalHeader].filter(Boolean);
    if (dragTargets.length === 0) return;

    let startY = null;
    let currentDy = 0;

    function onTouchStart(e) {
      if (window.innerWidth > 600) return;
      if (e.target && e.target.closest && e.target.closest('#btn-modal-close')) return;
      if (!e.touches || e.touches.length !== 1) return;
      startY = e.touches[0].clientY;
      currentDy = 0;
      modalDialog.style.transition = 'none';
    }

    function onTouchMove(e) {
      if (startY === null || !e.touches || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - startY;
      if (dy > 0) {
        currentDy = dy;
        modalDialog.style.transform = 'translateY(' + Math.round(dy) + 'px)';
        if (e.cancelable) e.preventDefault();
      } else {
        currentDy = 0;
        modalDialog.style.transform = 'translateY(0)';
      }
    }

    function onTouchEnd() {
      if (startY === null) return;
      startY = null;
      modalDialog.style.transition = 'transform 180ms ease';
      if (currentDy > 72) {
        closeModal();
      } else {
        modalDialog.style.transform = '';
      }
      currentDy = 0;
    }

    dragTargets.forEach((el) => {
      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchmove', onTouchMove, { passive: false });
      el.addEventListener('touchend', onTouchEnd, { passive: true });
      el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    });
  }

  function initMobileViewportSync() {
    const vv = window.visualViewport;
    let baselineHeight = Math.max(window.innerHeight || 0, vv ? vv.height : 0);
    let lastWidth = window.innerWidth || 0;
    let wasKeyboardOpen = false;
    let focusOutTimer = null;

    function isTextInputFocused() {
      const el = document.activeElement;
      if (!el) return false;
      const tag = (el.tagName || '').toUpperCase();
      return tag === 'INPUT' || tag === 'TEXTAREA';
    }

    function updateViewportState() {
      const curW = window.innerWidth || 0;
      const curWinH = window.innerHeight || 0;
      const curVvH = vv ? vv.height : curWinH;
      const focused = isTextInputFocused();

      if (Math.abs(curW - lastWidth) > 40) {
        lastWidth = curW;
        baselineHeight = Math.max(curWinH, curVvH);
      } else if (!focused) {
        const restingH = Math.max(curWinH, curVvH);
        if (restingH > baselineHeight) {
          baselineHeight = restingH;
        }
      }

      const isPhone = curW <= 600;
      const deltaWin = curWinH - curVvH;
      const deltaBase = baselineHeight - curVvH;
      const isOpen = Boolean(
        isPhone && (
          deltaWin > 110 ||
          (deltaBase > 110 && (focused || currentView === 'play')) ||
          (focused && curVvH <= 500)
        )
      );

      document.documentElement.classList.toggle('is-keyboard-open', isOpen);
      if (isOpen) {
        document.documentElement.style.setProperty('--vvh', Math.round(curVvH) + 'px');
        document.documentElement.style.setProperty('--vv-offset-top', Math.round((vv && vv.offsetTop) || 0) + 'px');
        if (currentView === 'play' && activeMap3D && typeof activeMap3D.setPaused === 'function') {
          activeMap3D.setPaused(true);
        }
      } else {
        document.documentElement.style.removeProperty('--vvh');
        document.documentElement.style.removeProperty('--vv-offset-top');
        if (wasKeyboardOpen && activeMap3D) {
          if (typeof activeMap3D.setPaused === 'function') {
            activeMap3D.setPaused(false);
          }
          setTimeout(() => {
            if (activeMap3D && typeof activeMap3D.resize === 'function') {
              activeMap3D.resize();
            }
          }, 220);
        }
      }
      wasKeyboardOpen = isOpen;
    }

    if (vv) {
      vv.addEventListener('resize', updateViewportState);
      vv.addEventListener('scroll', updateViewportState);
    }
    window.addEventListener('resize', updateViewportState);
    document.addEventListener('focusin', () => {
      if (focusOutTimer) {
        clearTimeout(focusOutTimer);
        focusOutTimer = null;
      }
      updateViewportState();
    });
    document.addEventListener('focusout', () => {
      if (focusOutTimer) clearTimeout(focusOutTimer);
      focusOutTimer = setTimeout(() => {
        focusOutTimer = null;
        updateViewportState();
      }, 60);
    });
    updateViewportState();
  }

  function openSettingsModal() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const isMuted = MeddigAudio.isMuted();
    const wikiEnabled = window.MeddigWiki && typeof MeddigWiki.isEnabled === 'function'
      ? MeddigWiki.isEnabled()
      : false;

    const html =
      '<div class="settings-list">' +
        '<div class="settings-row">' +
          '<div class="settings-row-text">' +
            '<strong>' + MeddigIcons.icon('moon') + ' Sötét mód</strong>' +
            '<span>Kíméli a szemed este és utazás közben</span>' +
          '</div>' +
          '<button type="button" class="toggle-switch" id="setting-theme-toggle" role="switch" aria-checked="' + (isDark ? 'true' : 'false') + '" aria-label="Sötét mód">' +
            '<span class="toggle-knob"></span>' +
          '</button>' +
        '</div>' +
        '<div class="settings-row">' +
          '<div class="settings-row-text">' +
            '<strong>' + MeddigIcons.icon('soundOn') + ' Hangeffektek</strong>' +
            '<span>Visszajelző hangok és figyelmeztető ketyegés</span>' +
          '</div>' +
          '<button type="button" class="toggle-switch" id="setting-sound-toggle" role="switch" aria-checked="' + (!isMuted ? 'true' : 'false') + '" aria-label="Hangeffektek">' +
            '<span class="toggle-knob"></span>' +
          '</button>' +
        '</div>' +
        '<button type="button" class="btn btn-secondary btn-settings-rules" id="setting-test-sound">' +
          MeddigIcons.icon('soundOn') + ' Hang tesztelése' +
        '</button>' +
        '<div class="settings-row">' +
          '<div class="settings-row-text">' +
            '<strong>' + MeddigIcons.icon('wiki') + ' Élő Wikipédia + Wikidata ellenőrzés</strong>' +
            '<span>Kikapcsolva: Csak helyi szótár (100% offline mód)</span>' +
          '</div>' +
          '<button type="button" class="toggle-switch" id="setting-wiki-toggle" role="switch" aria-checked="' + (wikiEnabled ? 'true' : 'false') + '" aria-label="Élő Wikipédia ellenőrzés">' +
            '<span class="toggle-knob"></span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn btn-secondary btn-settings-rules" id="setting-open-rules">Szabályok &amp; járműszintek megtekintése</button>' +
      '<button type="button" class="btn btn-ghost btn-settings-rules" id="setting-open-legal">' + MeddigIcons.icon('shield') + ' Adatvédelem, Licenc &amp; Impresszum</button>';

    openModal('Beállítások', html);

    const themeSwitch = document.getElementById('setting-theme-toggle');
    if (themeSwitch) {
      themeSwitch.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        manualTheme = true;
        MeddigEngine.SafeStorage.setItem(MeddigEngine.KEYS.THEME, next);
        applyTheme(next);
        themeSwitch.setAttribute('aria-checked', next === 'dark' ? 'true' : 'false');
      });
    }

    const soundSwitch = document.getElementById('setting-sound-toggle');
    if (soundSwitch) {
      soundSwitch.addEventListener('click', () => {
        const muted = MeddigAudio.toggleMute();
        syncMuteButton();
        soundSwitch.setAttribute('aria-checked', !muted ? 'true' : 'false');
        if (!muted) {
          MeddigAudio.unlock();
          MeddigAudio.playUnmute();
          triggerSoundPing();
        }
        showToast(muted ? 'Hangok elnémítva' : 'Hangok bekapcsolva');
      });
    }

    const soundTestBtn = document.getElementById('setting-test-sound');
    if (soundTestBtn) {
      soundTestBtn.addEventListener('click', () => {
        if (MeddigAudio.isMuted()) {
          MeddigAudio.setMuted(false);
          syncMuteButton();
          if (soundSwitch) soundSwitch.setAttribute('aria-checked', 'true');
        }
        MeddigAudio.unlock();
        const res = typeof MeddigAudio.playTest === 'function'
          ? MeddigAudio.playTest()
          : { ok: true, engine: 'webaudio' };
        triggerSoundPing();
        if (res && res.ok) {
          showToast('Teszthang lejátszva! (' + (res.engine === 'wav' ? 'WAV' : 'Web Audio') + ')');
        } else {
          showToast('A böngésző blokkolja a hangkimenetet — ellenőrizd a némítást!');
        }
      });
    }

    const wikiSwitch = document.getElementById('setting-wiki-toggle');
    if (wikiSwitch) {
      wikiSwitch.addEventListener('click', () => {
        if (!window.MeddigWiki || typeof MeddigWiki.toggleEnabled !== 'function') return;
        const enabled = MeddigWiki.toggleEnabled();
        syncWikiButton();
        wikiSwitch.setAttribute('aria-checked', enabled ? 'true' : 'false');
        showToast(enabled ? 'Wikipédia API bekapcsolva' : 'Wikipédia API kikapcsolva (offline mód)');
      });
    }

    const rulesBtn = document.getElementById('setting-open-rules');
    if (rulesBtn) {
      rulesBtn.addEventListener('click', openRulesModal);
    }

    const legalBtn = document.getElementById('setting-open-legal');
    if (legalBtn) {
      legalBtn.addEventListener('click', openLegalModal);
    }
  }

  function openLegalModal() {
    const html =
      '<div class="legal-modal-content">' +
        '<div class="legal-section">' +
          '<h3>Impresszum (hobbi / nem kereskedelmi projekt)</h3>' +
          '<ul class="rules-list">' +
            '<li><strong>Projekt:</strong> ' + escapeHtml(OPERATOR_INFO.project) + ' — reklámmentes, szabadidős és nyílt forráskódú webes játék.</li>' +
            '<li><strong>Üzemeltető / Fejlesztő:</strong> ' + escapeHtml(OPERATOR_INFO.maintainer) + '</li>' +
            '<li><strong>Forráskód &amp; kapcsolat:</strong> <a class="wiki-link" href="' + escapeHtml(OPERATOR_INFO.repoUrl) + '" target="_blank" rel="noopener noreferrer">GitHub repository →</a> · <a class="wiki-link" href="mailto:' + escapeHtml(OPERATOR_INFO.contactEmail) + '">' + escapeHtml(OPERATOR_INFO.contactEmail) + '</a></li>' +
            '<li><strong>Tárhelyszolgáltató:</strong> ' + escapeHtml(OPERATOR_INFO.hostProvider) + '</li>' +
            '<li><strong>Önkéntes támogatás:</strong> Az esetleges támogatói link kizárólag önkéntes hozzájárulás, nem minősül ellenérték fejében nyújtott szolgáltatásnak, és külső követőkódot nem tartalmaz.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-section">' +
          '<h3>Felelősségkizárás</h3>' +
          '<ul class="rules-list">' +
            '<li><strong>Saját felelősségre történő használat („jelenlegi állapotában” / AS IS):</strong> A játék ingyenes, nem kereskedelmi hobbi projekt, amely mindenféle kifejezett vagy hallgatólagos garancia, szavatosság vagy rendelkezésre állási ígéret nélkül érhető el. A fejlesztő a vonatkozó jogszabályok által megengedett legteljesebb mértékben kizár minden felelősséget a használatból, elérhetetlenségből, hibás működésből vagy helyi adatvesztésből (pl. <code>localStorage</code> törlődése) eredő bármilyen közvetlen vagy közvetett kárért.</li>' +
            '<li><strong>Tartalmi és adatbázis-hibák:</strong> A kérdések, kategóriák, szótárak, válaszértékelések, ritkasági becslések, valamint a Wikipédiáról és Wikidatáról automatikusan lekért adatok kizárólag szórakoztatási célt szolgálnak; pontosságukért, teljességükért, naprakészségükért vagy az esetleges elírásokért, hibás/téves találatokért, elfogadott vagy elutasított válaszokért a fejlesztő semmilyen felelősséget nem vállal.</li>' +
            '<li><strong>Harmadik felek, technikai naplók és analitika:</strong> A fejlesztő saját maga nem futtat sütiket és nem gyűjt személyes analitikai adatokat; az oldal kiszolgálásában vagy lekérdezéseiben részt vevő harmadik felek (pl. tárhelyszolgáltatók — Cloudflare / GitHub Pages —, tartalomszolgáltatók — Wikimedia / Wikipédia / Wikidata —, illetve a böngésző vagy internetszolgáltató) által automatikusan mentett technikai hálózati naplókért, statisztikákért, analitikai adatokért vagy azok adatkezelési gyakorlatáért a fejlesztő nem vállal felelősséget.</li>' +
            '<li><strong>Hibajelzés és eltávolítási kérés:</strong> Tartalmi, jogi vagy adatvédelmi észrevétel esetén írj a <a class="wiki-link" href="mailto:' + escapeHtml(OPERATOR_INFO.contactEmail) + '">' + escapeHtml(OPERATOR_INFO.contactEmail) + '</a> címre.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-section">' +
          '<h3>Adatkezelés &amp; ePrivacy (0 süti / 0 tracker)</h3>' +
          '<ul class="rules-list">' +
            '<li><strong>Nincs cookie és nincs követés:</strong> Az oldal semmilyen analitikai, reklám- vagy marketing sütit nem használ, így az ePrivacy 5. cikk (3) alapján nincs szükség cookie-bannerre.</li>' +
            '<li><strong>Helyi adattárolás:</strong> A játékállás, archívum, statisztika, saját szótár és beállítások kizárólag a saját eszközödön (<code>localStorage</code>) tárolódnak.</li>' +
            '<li><strong>Közösségi ritkaság (EU D1):</strong> Cloudflare-en a napi menet érvényes válaszai kizárólag anonim aggregált darabszámokat növelnek az EU-ban (<code>jurisdiction: eu</code>), IP-cím és személyes azonosító nélkül.</li>' +
            '<li><strong>Élő Wikipédia &amp; Wikidata:</strong> Cloudflare-en EU-s szerveroldali proxyn keresztül fut (a játékos IP-címe nem kerül át a Wikimediához). Közvetlen/statikus módban a Beállításokban bármikor bekapcsolható a <strong>„Csak helyi szótár (100% offline)”</strong> mód.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-section">' +
          '<h3>Licenc &amp; Attribúció</h3>' +
          '<ul class="rules-list">' +
            '<li><strong>Forráskód:</strong> MIT licenc.</li>' +
            '<li><strong>Enciklopédiai tartalmak:</strong> Forrás: <a class="wiki-link" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Wikipédia (CC BY-SA 4.0)</a> · <a class="wiki-link" href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Wikidata (CC0)</a>.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-actions-row">' +
          '<button type="button" class="btn btn-danger-outline" id="btn-erase-local-data" data-confirm="0">Minden helyi adatom törlése</button>' +
          renderDonationLinkHtml('btn btn-secondary') +
        '</div>' +
      '</div>';

    openModal('Adatvédelem, Felelősségkizárás & Impresszum', html);

    const btnErase = document.getElementById('btn-erase-local-data');
    if (btnErase) {
      btnErase.addEventListener('click', () => {
        if (btnErase.getAttribute('data-confirm') !== '1') {
          btnErase.setAttribute('data-confirm', '1');
          btnErase.textContent = 'Biztosan törlöd? Kattints még egyszer!';
          return;
        }
        if (typeof MeddigEngine.clearAllLocalData === 'function') {
          MeddigEngine.clearAllLocalData();
        }
        manualTheme = false;
        applyTheme('light');
        if (window.MeddigWiki && typeof MeddigWiki.clearCache === 'function') {
          MeddigWiki.clearCache();
        }
        syncMuteButton();
        syncWikiButton();
        updateCustomDictBadge();
        closeModal();
        renderHome();
        showToast('Minden helyi adat törölve az eszközről!');
      });
    }
  }

  function openCommunityVotesModal(puzzle, rounds) {
    if (!puzzle || !puzzle.dayNum) return;
    const dayNum = puzzle.dayNum;
    const cats = Array.isArray(puzzle.categories) ? puzzle.categories : [];
    const safeRounds = Array.isArray(rounds) ? rounds : [];

    openModal(
      'Közösségi szavazatok · #' + dayNum,
      '<div class="votes-modal-content" id="community-votes-body">' +
        '<p class="votes-status-note">Közösségi válaszok betöltése...</p>' +
      '</div>'
    );

    const renderFallback = () => {
      const container = document.getElementById('community-votes-body');
      if (!container) return;
      const cardsHtml = cats.map((cat, idx) => {
        const r = safeRounds[idx] || {};
        const myAns = r.tier > 0 && r.answer ? r.answer : null;
        const pct = myAns ? MeddigEngine.formatHuDecimal(r.rarity || 0) : null;
        return (
          '<div class="votes-cat-card">' +
            '<div class="votes-cat-head">' +
              '<strong>' + (idx + 1) + '. ' + escapeHtml(cat.prompt) + '</strong>' +
              '<span class="votes-cat-total">Helyi becslés</span>' +
            '</div>' +
            '<div class="votes-list">' +
              (myAns
                ? '<div class="votes-row is-mine">' +
                    '<div class="votes-row-top">' +
                      '<span>' + escapeHtml(myAns) + ' (te)</span>' +
                      '<span>~' + escapeHtml(pct) + '%</span>' +
                    '</div>' +
                    '<div class="votes-bar-track"><div class="votes-bar-fill" style="width:' + Math.max(4, Math.min(100, Number(r.rarity) || 5)) + '%"></div></div>' +
                  '</div>'
                : '<p class="votes-empty-note">Erre a körre nem adtál érvényes választ.</p>') +
            '</div>' +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<p class="votes-status-note">' +
          'Élő közösségi szavazatszámlálás (0 süti, 0 személyes adat) a Cloudflare Workers + EU D1 szerveren fut. ' +
          'Statikus módban (pl. GitHub Pages) a saját mai válaszaid és a becsült ritkaság látszik.' +
        '</p>' +
        cardsHtml;
    };

    if (!window.MeddigWiki || typeof MeddigWiki.fetchDailyRarityStats !== 'function') {
      renderFallback();
      return;
    }

    MeddigWiki.fetchDailyRarityStats(dayNum, 2500).then((data) => {
      const container = document.getElementById('community-votes-body');
      if (!container) return;
      if (!data || !data.ok) {
        renderFallback();
        return;
      }

      const totalsByCat = Object.create(null);
      (data.totals || []).forEach((row) => {
        if (row && row.category_id) {
          totalsByCat[row.category_id] = Number(row.total_submissions) || 0;
        }
      });

      const answersByCat = Object.create(null);
      (data.answers || []).forEach((row) => {
        if (!row || !row.category_id) return;
        if (!answersByCat[row.category_id]) answersByCat[row.category_id] = [];
        answersByCat[row.category_id].push(row);
      });

      const cardsHtml = cats.map((cat, idx) => {
        const r = safeRounds[idx] || {};
        const myKey = r.canonicalKey || (r.answer ? 'norm:' + MeddigEngine.normalizeText(r.answer, true) : '');
        const total = totalsByCat[cat.id] || 0;
        const rows = (answersByCat[cat.id] || []).slice(0, 6);

        const listHtml = rows.length > 0
          ? rows.map((row) => {
              const hits = Number(row.hits) || 0;
              const share = total > 0 ? Math.round((hits / total) * 1000) / 10 : 0;
              const isMine = Boolean(myKey && row.canonical_key === myKey);
              return (
                '<div class="votes-row' + (isMine ? ' is-mine' : '') + '">' +
                  '<div class="votes-row-top">' +
                    '<span>' + escapeHtml(row.display_label || row.canonical_key) + (isMine ? ' (te)' : '') + '</span>' +
                    '<span>' + hits + ' fő · ' + escapeHtml(MeddigEngine.formatHuDecimal(share)) + '%</span>' +
                  '</div>' +
                  '<div class="votes-bar-track"><div class="votes-bar-fill" style="width:' + Math.max(4, Math.min(100, share)) + '%"></div></div>' +
                '</div>'
              );
            }).join('')
          : '<p class="votes-empty-note">Még nem érkezett közösségi szavazat ehhez a kategóriához.</p>';

        return (
          '<div class="votes-cat-card">' +
            '<div class="votes-cat-head">' +
              '<strong>' + (idx + 1) + '. ' + escapeHtml(cat.prompt) + '</strong>' +
              '<span class="votes-cat-total">' + total + ' szavazat</span>' +
            '</div>' +
            '<div class="votes-list">' + listHtml + '</div>' +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<p class="votes-status-note">Anonim, sütimentes közösségi bontás az EU D1 adatbázisból (legnépszerűbb válaszok kategóriánként).</p>' +
        cardsHtml;
    }).catch(() => {
      renderFallback();
    });
  }

  function openArchiveModal() {
    const todayDay = MeddigEngine.getDayNumber();
    const history = MeddigEngine.getDailyHistory();

    if (todayDay <= 1) {
      openModal(
        'Archívum',
        '<p>Még nincs korábbi napi menet — holnap jelenik meg az első archív nap!</p>',
        'archive'
      );
      return;
    }

    const items = [];
    for (let d = todayDay - 1; d >= 1; d--) {
      const saved = history[String(d)] || null;
      const dateStr = MeddigEngine.formatHuDate(MeddigEngine.getDateFromDayNumber(d));
      items.push(
        '<button type="button" class="archive-item' + (saved ? ' is-done' : '') + '" data-day="' + d + '">' +
          '<div>#' + d + ' · ' + escapeHtml(dateStr) + '</div>' +
          '<div style="font-size:12.5px;color:var(--text-muted)">' +
            (saved
              ? '<strong style="color:var(--text)">' + saved.totalKm + ' km</strong> · ' + escapeHtml(saved.stopName)
              : 'Még nem játszottad →') +
          '</div>' +
        '</button>'
      );
    }

    openModal('Archívum', '<div class="archive-grid">' + items.join('') + '</div>', 'archive');

    modalBody.querySelectorAll('.archive-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = Number(btn.getAttribute('data-day'));
        const puzzle = MeddigEngine.getDailyPuzzle(d);
        const saved = MeddigEngine.getDailyResult(d);
        closeModal();
        if (saved) {
          openSummaryFromSaved('archive', puzzle, saved);
        } else {
          startGame('archive', puzzle);
        }
      });
    });
  }

  function openStatsModal() {
    const stats = MeddigEngine.getStats();
    const avgKm = stats.played > 0 ? Math.round(stats.totalKmSum / stats.played) : 0;

    let maxCount = 1;
    for (let t = 1; t <= 7; t++) {
      const c = stats.tierCounts[t] || 0;
      if (c > maxCount) maxCount = c;
    }

    const distRows = [7, 6, 5, 4, 3, 2, 1].map((t) => {
      const info = MeddigEngine.TIERS[t];
      const count = stats.tierCounts[t] || 0;
      const pct = count > 0 ? Math.max(4, Math.round((count / maxCount) * 100)) : 0;
      return (
        '<div class="tier-dist-row" data-tier="' + t + '">' +
          '<span class="tier-dist-label">' + MeddigIcons.vehicleImg(t, 'mini-vehicle-art') + ' ' + escapeHtml(info.name) + '</span>' +
          '<div class="rarity-bar">' +
            '<div class="rarity-bar-fill" style="width: ' + pct + '%"></div>' +
          '</div>' +
          '<strong>' + count + '</strong>' +
        '</div>'
      );
    }).join('');

    const html =
      '<div class="stats-kpi-grid">' +
        '<div class="kpi-card" data-bento="coral"><strong style="font-size:1.35rem">' + stats.played + '</strong><span>Lejátszott</span></div>' +
        '<div class="kpi-card" data-bento="yellow"><strong style="font-size:1.35rem">' + stats.currentStreak + '</strong><span>Sorozat</span></div>' +
        '<div class="kpi-card" data-bento="lime"><strong style="font-size:1.35rem">' + stats.bestStreak + '</strong><span>Legjobb sorozat</span></div>' +
        '<div class="kpi-card" data-bento="sky"><strong style="font-size:1.35rem">' + avgKm + ' km</strong><span>Átlag km</span></div>' +
        '<div class="kpi-card" data-bento="yellow"><strong style="font-size:1.35rem">' + stats.bestKm + ' km</strong><span>Rekord km</span></div>' +
        '<div class="kpi-card" data-bento="coral"><strong style="font-size:1.35rem">' + stats.sopronCount + '×</strong><span>Sopron elérve</span></div>' +
      '</div>' +
      '<h3 style="margin:0;font-size:1rem;font-weight:850;text-transform:uppercase">Járművek megoszlása</h3>' +
      '<div class="tier-dist-list">' + distRows + '</div>';

    openModal('Statisztika', html, 'stats');
  }

  function getCategoryPromptMap() {
    const map = Object.create(null);
    const list = window.MEDDIG_CATEGORIES || [];
    for (const c of list) {
      map[c.id] = c.prompt;
    }
    return map;
  }

  function renderCustomDictModalBody() {
    const dict = MeddigEngine.getCustomDict();
    const entries = Object.entries(dict).filter(([, arr]) => Array.isArray(arr) && arr.length > 0);
    if (entries.length === 0) {
      modalBody.innerHTML =
        '<p>Még nincs egyetlen saját szavad sem. Ha játék közben nem ismerünk fel egy érvényes válaszodat, a „+ Felveszem a saját szótáramba” gombbal bármikor felveheted (3. szint, Személyvonat értékkel).</p>';
      return;
    }

    const catMap = getCategoryPromptMap();
    const groupsHtml = entries.map(([catId, words]) => {
      const catTitle = catMap[catId] || catId;
      const pills = words.map((word) => (
        '<span class="custom-word-pill">' +
          '<span>' + escapeHtml(word) + '</span>' +
          '<button type="button" class="remove-word-btn" data-cat-id="' + escapeHtml(catId) + '" data-word="' + escapeHtml(word) + '" aria-label="Törlés">' + MeddigIcons.icon('close') + '</button>' +
        '</span>'
      )).join('');

      return (
        '<div class="custom-dict-group">' +
          '<strong style="font-size:14px">' + escapeHtml(catTitle) + '</strong>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px">' + pills + '</div>' +
        '</div>'
      );
    }).join('');

    modalBody.innerHTML =
      '<div class="custom-dict-list">' + groupsHtml + '</div>' +
      '<button type="button" class="btn btn-ghost" id="btn-clear-custom-dict">Teljes szótár törlése</button>';

    modalBody.querySelectorAll('.remove-word-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const catId = btn.getAttribute('data-cat-id');
        const word = btn.getAttribute('data-word');
        MeddigEngine.removeCustomWord(catId, word);
        updateCustomDictBadge();
        renderCustomDictModalBody();
        showToast('„' + word + '” törölve a saját szótárból');
      });
    });

    const btnClearAll = document.getElementById('btn-clear-custom-dict');
    if (btnClearAll) {
      btnClearAll.addEventListener('click', () => {
        MeddigEngine.clearCustomDict();
        updateCustomDictBadge();
        renderCustomDictModalBody();
        showToast('Saját szótár kiürítve');
      });
    }
  }

  function openCustomDictModal() {
    openModal('Saját szótáram', '', 'dict');
    renderCustomDictModalBody();
  }

  function openRulesModal() {
    const vehiclesHtml = [7, 6, 5, 4, 3, 2, 1, 0].map((t) => {
      const info = MeddigEngine.TIERS[t];
      const rangeStr = info.range
        ? MeddigEngine.formatHuDecimal(info.range[0]) + '–' + MeddigEngine.formatHuDecimal(info.range[1]) + '%'
        : '0 km';
      return (
        '<li class="rules-vehicle-item">' +
          MeddigIcons.vehicleImg(t, 'mini-vehicle-art') +
          '<span><strong>' + escapeHtml(info.name) + '</strong> — +' + info.km + ' km (' + escapeHtml(rangeStr) + ')</span>' +
        '</li>'
      );
    }).join('');

    const stopsHtml = MeddigMap.STOPS.map((s) => (
      '<li><strong>' + escapeHtml(s.name) + '</strong> · ' + s.km + ' km</li>'
    )).join('');

    const totalCatCount = (window.MEDDIG_CATEGORIES || []).length || 168;
    const html =
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Játékmenet</h3>' +
        '<ul class="rules-list">' +
          '<li><strong>' + totalCatCount + ' kategória, 8 forduló:</strong> 4 témakörből (Magyarország, Általános, Játékos, Kvíz) 2-2 kategória, garantált 20 napos ismétlődésmentes rotációval, napi <strong>' + MeddigIcons.icon('wiki') + ' Wikipédia-témákkal</strong> és <strong>' + MeddigIcons.icon('flame') + ' nehezített körökkel</strong> (kezdőbetű, minimum szóhossz vagy tiltólista).</li>' +
          '<li><strong>Időmérés:</strong> 5 mp olvasási előidő (már ekkor is küldhetsz választ!), majd 25 mp aktív idő.</li>' +
          '<li><strong>Elfogadás &amp; Élő Wikipédia + Wikidata:</strong> Ékezet-, elgépelés-, egybeírás- és toldaléktűrő; ha nincs a helyi szótárban, élőben ellenőrzi a magyar/angol Wikipédián és a Wikidatán — a ritkaság dönt a járműről!</li>' +
          '<li><strong>Saját szótár:</strong> A fel nem ismert, feltételeknek megfelelő választ egy kattintással felveheted (3. szintű Személyvonat érték).</li>' +
        '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Gyorsasági szorzók</h3>' +
        '<ul class="rules-list">' +
          '<li>' + MeddigIcons.icon('bolt') + ' Villámgyors (előidő vagy 0–5 mp) — <strong>×1,3</strong></li>' +
          '<li>' + MeddigIcons.icon('wind') + ' Gyors (5–12 mp) — <strong>×1,15</strong></li>' +
          '<li>' + MeddigIcons.icon('clock') + ' Normál (12–20 mp) — <strong>×1,0</strong></li>' +
          '<li>' + MeddigIcons.icon('snail') + ' Lassú (20–25 mp) — <strong>×0,9</strong></li>' +
        '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Járművek (ritkaság szerint)</h3>' +
        '<ul class="rules-list rules-vehicles-list">' + vehiclesHtml + '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">15 állomás Záhonytól Sopronig</h3>' +
        '<ul class="stops-list">' + stopsHtml + '</ul>' +
      '</div>';

    openModal('Szabályok & Útvonal', html, 'rules');
  }

  function preloadCachedDailyData() {
    if (
      window.MEDDIG_BUNDLED_DAILY &&
      typeof window.MEDDIG_BUNDLED_DAILY === 'object' &&
      typeof MeddigEngine.registerExternalDailyData === 'function'
    ) {
      MeddigEngine.registerExternalDailyData(window.MEDDIG_BUNDLED_DAILY);
      return true;
    }
    if (MeddigEngine.KEYS && MeddigEngine.KEYS.DAILY_CACHE && typeof MeddigEngine.registerExternalDailyData === 'function') {
      const cached = MeddigEngine.SafeStorage.getJSON(MeddigEngine.KEYS.DAILY_CACHE, null);
      if (cached && typeof cached === 'object' && Array.isArray(cached.dynamicTopics)) {
        MeddigEngine.registerExternalDailyData(cached);
        return true;
      }
    }
    return false;
  }

  function fetchExternalDailyData() {
    if (
      window.MEDDIG_BUNDLED_DAILY &&
      typeof window.MEDDIG_BUNDLED_DAILY === 'object'
    ) {
      return;
    }
    if (typeof fetch !== 'function') return;
    if (window.location && window.location.protocol === 'file:') return;
    let timer = null;
    try {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      if (controller) {
        timer = setTimeout(() => {
          try { controller.abort(); } catch (_) {}
        }, 3000);
      }
      fetch('./daily-questions.json', controller ? { signal: controller.signal } : undefined)
        .then((res) => (res && res.ok ? res.json() : null))
        .then((json) => {
          if (json && typeof json === 'object' && Array.isArray(json.dynamicTopics)) {
            if (MeddigEngine.KEYS && MeddigEngine.KEYS.DAILY_CACHE) {
              MeddigEngine.SafeStorage.setJSON(MeddigEngine.KEYS.DAILY_CACHE, json);
            }
            if (!gameState && typeof MeddigEngine.registerExternalDailyData === 'function') {
              MeddigEngine.registerExternalDailyData(json);
              if (currentView === 'home' && (!modalBackdrop || !modalBackdrop.classList.contains('is-open'))) {
                renderHome();
              }
            }
          }
        })
        .catch(() => {})
        .finally(() => {
          if (timer) clearTimeout(timer);
        });
    } catch (_) {
      if (timer) clearTimeout(timer);
    }
  }

  // ==================== INIT & GLOBAL EVENTS ====================
  function init() {
    initTheme();
    MeddigAudio.init();
    syncMuteButton();
    syncWikiButton();
    updateCustomDictBadge();

    btnHome.addEventListener('click', () => {
      renderHome();
    });

    btnArchive.addEventListener('click', openArchiveModal);
    btnStats.addEventListener('click', openStatsModal);
    btnCustomDict.addEventListener('click', openCustomDictModal);
    btnRules.addEventListener('click', openRulesModal);
    if (btnLegal) {
      btnLegal.addEventListener('click', openLegalModal);
    }

    if (btnWikiToggle) {
      btnWikiToggle.addEventListener('click', () => {
        if (!window.MeddigWiki || typeof MeddigWiki.toggleEnabled !== 'function') return;
        const enabled = MeddigWiki.toggleEnabled();
        syncWikiButton();
        showToast(enabled ? 'Wikipédia API bekapcsolva' : 'Wikipédia API kikapcsolva (offline mód)');
      });
    }

    btnMute.addEventListener('click', () => {
      const muted = MeddigAudio.toggleMute();
      syncMuteButton();
      if (!muted) {
        MeddigAudio.unlock();
        MeddigAudio.playUnmute();
        triggerSoundPing();
      }
      showToast(muted ? 'Hangok elnémítva' : 'Hangok bekapcsolva');
    });

    if (btnMobileMute) {
      btnMobileMute.addEventListener('click', () => {
        const muted = MeddigAudio.toggleMute();
        syncMuteButton();
        if (!muted) {
          MeddigAudio.unlock();
          MeddigAudio.playUnmute();
          triggerSoundPing();
        }
        showToast(muted ? 'Hangok elnémítva' : 'Hangok bekapcsolva');
      });
    }

    if (btnMobileSettings) {
      btnMobileSettings.addEventListener('click', openSettingsModal);
    }

    if (navBtnHome) {
      navBtnHome.addEventListener('click', () => {
        if (modalBackdrop.classList.contains('is-open')) closeModal();
        renderHome();
      });
    }
    if (navBtnArchive) {
      navBtnArchive.addEventListener('click', openArchiveModal);
    }
    if (navBtnStats) {
      navBtnStats.addEventListener('click', openStatsModal);
    }
    if (navBtnDict) {
      navBtnDict.addEventListener('click', openCustomDictModal);
    }
    if (navBtnRules) {
      navBtnRules.addEventListener('click', openRulesModal);
    }

    bindModalSwipeDismiss();
    initMobileViewportSync();

    btnTheme.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      manualTheme = true;
      MeddigEngine.SafeStorage.setItem(MeddigEngine.KEYS.THEME, next);
      applyTheme(next);
    });

    btnModalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeModal();
      }
    });

    preloadCachedDailyData();
    renderHome();
    fetchExternalDailyData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
