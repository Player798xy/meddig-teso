(function () {
  'use strict';

  const INTRO_DURATION_MS = 5000;
  const READIN_MS = 3000;
  const ACTIVE_MS = 25000;
  const TARGET_KM = 1200;

  // Opcionális, statikus támogatói link (csak sima <a> hivatkozás, külső script/iframe nélkül)
  const DONATION_URL = '';
  // Nyilvános Cloudflare Turnstile Site Key (a titkos kulcs kizárólag Worker secretként létezik!)
  const TURNSTILE_SITE_KEY = (
    typeof window !== 'undefined' &&
    typeof window.MEDDIG_TURNSTILE_SITE_KEY === 'string' &&
    window.MEDDIG_TURNSTILE_SITE_KEY.trim()
  )
    ? window.MEDDIG_TURNSTILE_SITE_KEY.trim()
    : '0x4AAAAAAG5bWMHpeW2g8rqA';
  const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  const TURNSTILE_ACTION = 'daily_submit';
  const TURNSTILE_TOKEN_TTL_MS = 290000;
  const MIN_RAREST_SUBMISSIONS = 5;
  const OPERATOR_INFO = {
    project: 'Meddig, tesó? nyílt forráskódú, nem kereskedelmi hobbi projekt',
    maintainer: 'Player798xy',
    repoUrl: 'https://github.com/Player798xy/meddig-teso',
    contactEmail: 'playerxy798@gmail.com',
    hostProvider: 'Cloudflare, Inc. (EU Edge & EU D1)'
  };
  const APP_VERSION_FALLBACK = 'v2.5.2';
  function getAppVersionInfo() {
    const metaVer = document.querySelector('meta[name="meddig-version"]');
    const metaTime = document.querySelector('meta[name="meddig-build-time"]');
    const rawLabel = (metaVer && metaVer.getAttribute('content') ? metaVer.getAttribute('content').trim() : '') || APP_VERSION_FALLBACK;
    const buildTime = metaTime && metaTime.getAttribute('content') ? metaTime.getAttribute('content').trim() : '';
    const m = rawLabel.match(/^(v[0-9]+\.[0-9]+\.[0-9]+)(?:\s*\(([^)]+)\))?$/);
    const shortLabel = m ? m[1] : rawLabel;
    const commit = m && m[2] ? m[2] : '';
    return { label: rawLabel, shortLabel, commit, buildTime };
  }
  const APP_VERSION_INFO = getAppVersionInfo();
  try { window.MEDDIG_VERSION = APP_VERSION_INFO; } catch (_) {}

  function formatVersionTitle() {
    return 'Verzió: ' + APP_VERSION_INFO.label + (APP_VERSION_INFO.buildTime ? ' · Frissítve: ' + APP_VERSION_INFO.buildTime : '');
  }

  function syncVersionBadge() {
    const title = formatVersionTitle();
    const el = document.getElementById('brand-version');
    if (el) {
      el.innerHTML =
        '<span class="brand-version-num">' + escapeHtml(APP_VERSION_INFO.shortLabel) + '</span>' +
        (APP_VERSION_INFO.commit
          ? '<span class="brand-version-commit">· ' + escapeHtml(APP_VERSION_INFO.commit) + '</span>'
          : '');
      el.setAttribute('title', title);
    }
    if (btnHome) {
      btnHome.setAttribute('title', title);
    }
  }

  const TIER_TAGLINES = {
    0: 'Áll a sor a belső sávban, most sajnos egy centit sem mozdult a mutató.',
    1: 'Lassan, de biztosan: minden lépés számít Záhony és Sopron között!',
    2: 'Két keréken, csengővel az alagútban. Megvan a lendület!',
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
  const btnSettings = document.getElementById('btn-settings');
  const btnMobileStats = document.getElementById('btn-mobile-stats');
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
  let introRafId = null;
  let introKeyHandler = null;
  let introKeyEnableTimerId = null;
  let playMapPauseTimerId = null;
  let playLeaveTimerId = null;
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
  let homeEnterHandler = null;
  let homeEnterEnableTimerId = null;
  let revealMapAnimTimerId = null;
  let revealLeaveTimerId = null;
  let slotCleanupTimerId = null;

  let currentView = 'home'; // 'home' | 'play' | 'reveal' | 'summary'
  let practiceDiff = 'normal'; // 'normal' | 'hard'
  let gameState = null;
  let roundState = null;
  let activeMap3D = null;
  let liveRunMap = null;
  let preferredCamMode = 'follow'; // 'follow' | 'overview' (used in Play & Reveal)
  let todayOfficialLoadPromise = null;
  let todayOfficialLoadDay = null;
  let turnstileScriptPromise = null;
  let activeTurnstileWidgetId = null;
  let turnstileHostEl = null;
  const finalCheckAttempted = new Set();
  let yesterdayFinalNotice = null;
  let practiceDataPromise = null;
  let externalDailyFetched = false;

  function ensureTurnstileHost() {
    if (turnstileHostEl && turnstileHostEl.parentNode) return turnstileHostEl;
    const existing = document.getElementById('turnstile-prewarm-host');
    if (existing) {
      turnstileHostEl = existing;
      return existing;
    }
    const el = document.createElement('div');
    el.id = 'turnstile-prewarm-host';
    el.className = 'turnstile-prewarm-host';
    el.setAttribute('aria-label', 'Bot-ellenőrzés');
    document.body.appendChild(el);
    turnstileHostEl = el;
    return el;
  }

  function removeTurnstileWidget() {
    if (activeTurnstileWidgetId !== null) {
      try {
        if (window.turnstile && typeof window.turnstile.remove === 'function') {
          window.turnstile.remove(activeTurnstileWidgetId);
        }
      } catch (_) {}
      activeTurnstileWidgetId = null;
    }
    if (gameState && gameState.turnstile) {
      gameState.turnstile.widgetId = null;
    }
    if (turnstileHostEl) {
      turnstileHostEl.classList.remove('is-active');
    }
  }

  function isLiveOfficialDailyGame(gs) {
    return Boolean(
      gs &&
      gs.mode === 'daily' &&
      gs.puzzle &&
      gs.puzzle.isOfficial === true &&
      gs.puzzle.dayNum === MeddigEngine.getDayNumber()
    );
  }

  function canUseTurnstile() {
    return Boolean(
      TURNSTILE_SITE_KEY &&
      window.MEDDIG_SINGLE_BUNDLE !== true &&
      window.location &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    );
  }

  function startTurnstilePrewarm(gs) {
    if (!gs || !canUseTurnstile() || !isLiveOfficialDailyGame(gs)) return;
    if (gs.wasAlreadySaved) return;
    if (gs.turnstile && gs.turnstile.widgetId !== null) return;

    const tsState = gs.turnstile || {
      token: null,
      obtainedAt: 0,
      widgetId: null,
      errored: false,
      waiters: []
    };
    gs.turnstile = tsState;

    const notifyWaiters = (token) => {
      const list = tsState.waiters.splice(0, tsState.waiters.length);
      for (const fn of list) {
        try { fn(token); } catch (_) {}
      }
    };

    loadTurnstileScript().then((loaded) => {
      if (gameState !== gs || !loaded || !window.turnstile || typeof window.turnstile.render !== 'function') {
        tsState.errored = true;
        notifyWaiters(null);
        return;
      }
      if (tsState.widgetId !== null) return;
      const host = ensureTurnstileHost();
      const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      try {
        const wid = window.turnstile.render(host, {
          sitekey: TURNSTILE_SITE_KEY,
          action: TURNSTILE_ACTION,
          appearance: 'interaction-only',
          theme,
          callback: (token) => {
            if (gameState !== gs) return;
            tsState.token = token;
            tsState.obtainedAt = Date.now();
            tsState.errored = false;
            host.classList.remove('is-active');
            notifyWaiters(token);
          },
          'expired-callback': () => {
            if (gameState !== gs) return;
            tsState.token = null;
            tsState.obtainedAt = 0;
            try {
              if (window.turnstile && typeof window.turnstile.reset === 'function' && tsState.widgetId !== null) {
                window.turnstile.reset(tsState.widgetId);
              }
            } catch (_) {}
          },
          'error-callback': (errCode) => {
            try { console.warn('[MeddigTeso] Turnstile error:', errCode); } catch (_) {}
            if (gameState !== gs) return;
            tsState.token = null;
            tsState.obtainedAt = 0;
            tsState.errored = true;
            notifyWaiters(null);
          },
          'before-interactive-callback': () => {
            if (gameState === gs) host.classList.add('is-active');
          },
          'after-interactive-callback': () => {
            if (gameState === gs) host.classList.remove('is-active');
          }
        });
        tsState.widgetId = wid;
        activeTurnstileWidgetId = wid;
      } catch (_) {
        tsState.errored = true;
        notifyWaiters(null);
      }
    }).catch(() => {
      tsState.errored = true;
      notifyWaiters(null);
    });
  }

  function acquireFreshTurnstileToken(gs, timeoutMs) {
    if (!gs || !canUseTurnstile()) return Promise.resolve(null);
    const tsState = gs.turnstile;
    if (
      tsState &&
      tsState.token &&
      tsState.obtainedAt > 0 &&
      (Date.now() - tsState.obtainedAt) < TURNSTILE_TOKEN_TTL_MS
    ) {
      return Promise.resolve(tsState.token);
    }

    startTurnstilePrewarm(gs);
    const activeTs = gs.turnstile;
    if (!activeTs) return Promise.resolve(null);

    if (activeTs.token && (Date.now() - activeTs.obtainedAt) >= TURNSTILE_TOKEN_TTL_MS) {
      activeTs.token = null;
      activeTs.obtainedAt = 0;
      activeTs.errored = false;
      try {
        if (window.turnstile && typeof window.turnstile.reset === 'function' && activeTs.widgetId !== null) {
          window.turnstile.reset(activeTs.widgetId);
        } else {
          removeTurnstileWidget();
          startTurnstilePrewarm(gs);
        }
      } catch (_) {
        removeTurnstileWidget();
        startTurnstilePrewarm(gs);
      }
    } else if (activeTs.widgetId !== null && !activeTs.token && activeTs.errored) {
      activeTs.errored = false;
      try {
        if (window.turnstile && typeof window.turnstile.reset === 'function') {
          window.turnstile.reset(activeTs.widgetId);
        } else {
          removeTurnstileWidget();
          startTurnstilePrewarm(gs);
        }
      } catch (_) {
        removeTurnstileWidget();
        startTurnstilePrewarm(gs);
      }
    }

    return new Promise((resolve) => {
      let done = false;
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        resolve(null);
      }, timeoutMs || 12000);

      activeTs.waiters.push((token) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(token || null);
      });
    });
  }

  async function reconcileFinalizedDay(dayNum) {
    const d = Math.floor(Number(dayNum));
    if (!Number.isInteger(d) || d < 1) return null;
    if (finalCheckAttempted.has(d)) return null;
    if (!window.MeddigWiki || typeof MeddigWiki.fetchDailyRarityFinal !== 'function') return null;
    if (typeof MeddigEngine.applyFinalizedDailyResult !== 'function') return null;

    const saved = MeddigEngine.getDailyResult(d);
    if (!saved || saved.isFinalized === true || saved.isOfficial !== true) return null;

    finalCheckAttempted.add(d);
    const finalPayload = await MeddigWiki.fetchDailyRarityFinal(d, 2000);
    if (!finalPayload || !finalPayload.ok) return null;

    const applied = MeddigEngine.applyFinalizedDailyResult(
      d,
      finalPayload,
      (km) => MeddigMap.getStopStatusForKm(km).milestoneName
    );
    return { ...applied, finalPayload };
  }

  function checkYesterdayFinalizedOnStartup() {
    const todayDay = MeddigEngine.getDayNumber();
    const yesterday = todayDay - 1;
    if (yesterday < 1) return;
    const saved = MeddigEngine.getDailyResult(yesterday);
    if (!saved) return;

    if (saved.isFinalized === true && typeof saved.provisionalKm === 'number') {
      yesterdayFinalNotice = {
        dayNum: yesterday,
        finalKm: typeof saved.finalKm === 'number' ? saved.finalKm : saved.totalKm,
        provisionalKm: saved.provisionalKm
      };
      return;
    }

    if (saved.isOfficial === true) {
      reconcileFinalizedDay(yesterday).then((res) => {
        if (res && res.updated) {
          yesterdayFinalNotice = {
            dayNum: yesterday,
            finalKm: res.finalKm,
            provisionalKm: res.provisionalKm
          };
          if (currentView === 'home' && (!modalBackdrop || !modalBackdrop.classList.contains('is-open'))) {
            renderHome();
          }
        }
      }).catch(() => {});
    }
  }

  function loadTurnstileScript() {
    if (
      !TURNSTILE_SITE_KEY ||
      window.MEDDIG_SINGLE_BUNDLE === true ||
      !window.location ||
      (window.location.protocol !== 'http:' && window.location.protocol !== 'https:')
    ) {
      return Promise.resolve(false);
    }
    if (window.turnstile && typeof window.turnstile.render === 'function') {
      return Promise.resolve(true);
    }
    if (turnstileScriptPromise) return turnstileScriptPromise;
    turnstileScriptPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(Boolean(window.turnstile && typeof window.turnstile.render === 'function'));
      script.onerror = () => {
        turnstileScriptPromise = null;
        resolve(false);
      };
      document.head.appendChild(script);
    });
    return turnstileScriptPromise;
  }

  function formatAiProviderLabel(provider, cached) {
    const p = typeof provider === 'string' ? provider.trim() : '';
    let label = 'AI';
    if (p === 'gemini') label = 'AI: Gemini';
    else if (p === 'cf_mistral') label = 'AI: Workers AI · Mistral';
    else if (p === 'cf_granite') label = 'AI: Workers AI · Granite';
    else if (p === 'cf_eurollm') label = 'AI: Workers AI · EuroLLM';
    else if (p === 'cache') return 'AI · cache';
    if (cached && p && p !== 'cache') {
      label += ' · cache';
    }
    return label;
  }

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
          else showToast('Nem sikerült a másolás, másold ki kézzel!');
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
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', next === 'dark' ? '#050a16' : '#f5f1e6');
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
    let saved = null;
    try {
      saved = MeddigEngine.SafeStorage.getItem(MeddigEngine.KEYS.THEME);
    } catch (_) {
      saved = null;
    }
    manualTheme = saved === 'light' || saved === 'dark';
    applyTheme(saved === 'light' ? 'light' : 'dark');
  }

  function syncMuteButton() {
    const muted = MeddigAudio.isMuted();
    const label = muted ? 'Hang: KI (bekapcsolás)' : 'Hang: BE (némítás)';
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

  function isTouchMobileViewport() {
    return (
      window.innerWidth <= 767 ||
      Boolean(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches)
    );
  }

  function clearActiveEffects(options) {
    const keepMap = Boolean(options && options.keepMap);
    if (roundTimerRafId) {
      cancelAnimationFrame(roundTimerRafId);
      roundTimerRafId = null;
    }
    if (introRafId) {
      cancelAnimationFrame(introRafId);
      introRafId = null;
    }
    if (introKeyEnableTimerId) {
      clearTimeout(introKeyEnableTimerId);
      introKeyEnableTimerId = null;
    }
    if (introKeyHandler) {
      document.removeEventListener('keydown', introKeyHandler);
      introKeyHandler = null;
    }
    if (playMapPauseTimerId) {
      clearTimeout(playMapPauseTimerId);
      playMapPauseTimerId = null;
    }
    if (playLeaveTimerId) {
      clearTimeout(playLeaveTimerId);
      playLeaveTimerId = null;
    }
    if (slotCleanupTimerId) {
      clearTimeout(slotCleanupTimerId);
      slotCleanupTimerId = null;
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
    if (revealMapAnimTimerId) {
      clearTimeout(revealMapAnimTimerId);
      revealMapAnimTimerId = null;
    }
    if (revealLeaveTimerId) {
      clearTimeout(revealLeaveTimerId);
      revealLeaveTimerId = null;
    }
    if (revealEnterHandler) {
      document.removeEventListener('keydown', revealEnterHandler);
      revealEnterHandler = null;
    }
    if (homeEnterEnableTimerId) {
      clearTimeout(homeEnterEnableTimerId);
      homeEnterEnableTimerId = null;
    }
    if (homeEnterHandler) {
      document.removeEventListener('keydown', homeEnterHandler, true);
      homeEnterHandler = null;
    }
    if (!keepMap && activeMap3D) {
      activeMap3D.destroy();
      activeMap3D = null;
      liveRunMap = null;
    }
    if (!keepMap) {
      liveRunMap = null;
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

  function passesConstraint() {
    return true;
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
      ? MeddigMap3D.getUpcomingStops(val, 2)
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
    const subText = opts.locSubText || (Math.round(km) + ' km');
    const hasOverlay = Boolean(opts.revealOverlayHtml);
    const isStatic = Boolean(opts.isStatic);
    const isAmbient = Boolean(opts.ambient);

    if (isAmbient) {
      return (
        '<div class="map-3d-shell is-ambient is-static">' +
          '<div class="map-3d-canvas-host"></div>' +
        '</div>'
      );
    }

    return (
      '<div class="map-3d-shell' + (hasOverlay ? ' has-reveal-overlay' : '') + (isStatic ? ' is-static' : '') + '">' +
        '<div class="map-3d-canvas-host"></div>' +
        '<div class="map-hud-loc">' +
          '<strong class="hud-loc-name">' + escapeHtml(status.milestoneName) + '</strong>' +
          '<span class="hud-loc-sub">' + escapeHtml(subText) + '</span>' +
        '</div>' +
        '<div class="map-hud-sign" aria-label="Következő állomások">' +
          buildHighwaySignRowsHtml(km) +
        '</div>' +
        (opts.revealOverlayHtml || '') +
        (isStatic ? '' : (
          '<div class="map-hud-cam-toggle" role="group" aria-label="Térkép nézet">' +
            '<button type="button" class="cam-toggle-btn' + (camMode === 'follow' ? ' is-active' : '') + '" data-cam="follow" aria-pressed="' + (camMode === 'follow' ? 'true' : 'false') + '">Követés</button>' +
            '<button type="button" class="cam-toggle-btn' + (camMode === 'overview' ? ' is-active' : '') + '" data-cam="overview" aria-pressed="' + (camMode === 'overview' ? 'true' : 'false') + '">Teljes</button>' +
          '</div>' +
          '<div class="map-tooltip" role="status"></div>'
        )) +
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
        locSubEl.textContent = rKm + ' km';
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
          cooperativeTouch: Boolean(opts.cooperativeTouch),
          ambient: Boolean(opts.ambient),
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
    removeTurnstileWidget();
    setCurrentView('home');
    gameState = null;
    roundState = null;

    const todayDay = MeddigEngine.getDayNumber();
    const todayDateLabel = MeddigEngine.formatHuDate(MeddigEngine.getDateFromDayNumber(todayDay));
    const todayResult = MeddigEngine.getDailyResult(todayDay);
    const stats = MeddigEngine.getStats();
    const todayKm = todayResult ? todayResult.totalKm : 0;
    const homeVehicleTier = todayResult
      ? (todayKm >= 1200 ? 'trophy' : getLastPositiveVehicleTier(todayResult.rounds))
      : 'logo';

    const dateHtml = escapeHtml(todayDateLabel).replace(/^(\d{4}\.\s*)/, '<span class="hide-sm-year">$1</span>');
    if (modePill) {
      modePill.innerHTML = todayDay + '. nap · ' + dateHtml;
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
        '<div class="home-map-bg" aria-hidden="true">' +
          renderMap3DShellHtml({
            idPrefix: 'home',
            km: todayKm,
            mode: 'overview',
            ambient: true,
            isStatic: true
          }) +
          '<div class="home-map-scrim"></div>' +
        '</div>' +

        '<div class="home-foreground">' +
          '<div class="home-hero-center">' +
            '<div class="home-day-line">' +
              '<span class="home-day-num">' + todayDay + '. nap</span>' +
              '<span class="home-day-sep" aria-hidden="true">·</span>' +
              '<span class="home-day-date">' + dateHtml + '</span>' +
              (stats.currentStreak > 0
                ? '<span class="streak-pill">' + MeddigIcons.icon('flame') + ' ' + stats.currentStreak + ' nap</span>'
                : '') +
            '</div>' +
            '<h1 class="hero-title">Meddig, tesó?</h1>' +
            '<p class="hero-route-sub">Záhony → Sopron · 1200 km</p>' +
            (yesterdayFinalNotice
              ? '<button type="button" class="yesterday-final-banner" id="btn-open-yesterday-final">' +
                  MeddigIcons.icon('flag') +
                  ' <span>Tegnapi végeredményed: <strong>' + yesterdayFinalNotice.finalKm + ' km</strong> (ideiglenesen ' + yesterdayFinalNotice.provisionalKm + ' km volt)</span>' +
                '</button>'
              : '') +
          '</div>' +

          '<div class="home-cta-group">' +
            '<button type="button" class="btn btn-primary btn-home-lg btn-sheen" id="btn-start-daily">' +
              MeddigIcons.icon('play') + ' ' +
              (todayResult ? 'Mai eredmény' : 'Indulás') +
            '</button>' +
            '<button type="button" class="btn btn-secondary btn-home-lg" id="btn-start-practice">' +
              MeddigIcons.icon('route') + ' Gyakorló' +
            '</button>' +
            '<button type="button" class="btn btn-ghost btn-home-lg" id="btn-open-archive">' +
              MeddigIcons.icon('map') + ' Archívum' +
            '</button>' +
          '</div>' +

          '<div class="home-rule-strip">' +
            '<p class="home-rule-text">Ritka jó válasz = több km.</p>' +
            '<button type="button" class="btn btn-ghost home-rules-more-btn" id="btn-home-rules">Szabályok</button>' +
          '</div>' +

          '<div class="home-tiers-wrap" id="home-tiers-wrap">' +
            '<button type="button" class="btn btn-ghost tiers-dropdown-toggle" id="btn-toggle-tiers" aria-expanded="false" aria-controls="home-tiers-panel">' +
              '<span class="tiers-dropdown-label">Járműszintek <span class="tiers-dropdown-range">(+12–220 km)</span></span>' +
              '<span class="tiers-dropdown-chevron" aria-hidden="true">' + MeddigIcons.icon('chevronDown') + '</span>' +
            '</button>' +
            '<div class="tiers-dropdown-panel" id="home-tiers-panel">' +
              '<div class="tiers-dropdown-inner">' +
                '<div class="tiers-strip" aria-label="Járműszintek">' +
                  tierChipsHtml +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    mountMap3DIn(mainView.querySelector('.home-map-bg'), {
      km: todayKm,
      vehicleTier: homeVehicleTier,
      mode: 'overview',
      interactive: false,
      ambient: true,
      persistMode: false,
      fixedLocSub: true
    });

    document.getElementById('btn-start-daily').addEventListener('click', async () => {
      MeddigAudio.unlock();
      const btnDaily = document.getElementById('btn-start-daily');
      const freshDay = MeddigEngine.getDayNumber();
      if (btnDaily) btnDaily.disabled = true;
      let freshPuzzle = null;
      try {
        freshPuzzle = await loadDailyPuzzleSafe(freshDay);
      } finally {
        if (btnDaily) btnDaily.disabled = false;
      }
      const freshResult = MeddigEngine.getDailyResult(freshDay);
      if (freshResult) {
        MeddigAudio.playUiClick();
        openSummaryFromSaved('daily', freshPuzzle, freshResult);
      } else {
        startGame('daily', freshPuzzle);
      }
    });

    document.getElementById('btn-start-practice').addEventListener('click', async () => {
      MeddigAudio.unlock();
      const btnPractice = document.getElementById('btn-start-practice');
      if (btnPractice) btnPractice.disabled = true;
      try {
        await ensurePracticeDataLoaded();
        fetchExternalDailyData();
      } finally {
        if (btnPractice) btnPractice.disabled = false;
      }
      startGame('practice', MeddigEngine.getPracticePuzzle(practiceDiff));
    });

    document.getElementById('btn-open-archive').addEventListener('click', () => {
      MeddigAudio.unlock();
      MeddigAudio.playUiClick();
      openArchiveModal();
    });

    const btnHomeRules = document.getElementById('btn-home-rules');
    if (btnHomeRules) {
      btnHomeRules.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        openRulesModal();
      });
    }

    const btnToggleTiers = document.getElementById('btn-toggle-tiers');
    const homeTiersWrap = document.getElementById('home-tiers-wrap');
    if (btnToggleTiers && homeTiersWrap) {
      btnToggleTiers.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const isOpen = homeTiersWrap.classList.toggle('is-open');
        btnToggleTiers.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    const btnHomeLegal = document.getElementById('btn-home-legal');
    if (btnHomeLegal) {
      btnHomeLegal.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        openLegalModal();
      });
    }

    const btnYestFinal = document.getElementById('btn-open-yesterday-final');
    if (btnYestFinal && yesterdayFinalNotice) {
      const yDay = yesterdayFinalNotice.dayNum;
      btnYestFinal.addEventListener('click', async () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const saved = MeddigEngine.getDailyResult(yDay);
        if (!saved) return;
        const puzzle = await loadDailyPuzzleSafe(yDay);
        openSummaryFromSaved('archive', puzzle, saved);
      });
    }

    homeEnterEnableTimerId = setTimeout(() => {
      homeEnterEnableTimerId = null;
      if (currentView !== 'home') return;
      homeEnterHandler = (e) => {
        if (currentView !== 'home') return;
        if (modalBackdrop && modalBackdrop.classList.contains('is-open')) return;
        if (e.key !== 'Enter' || e.repeat || e.isComposing) return;
        if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        const btnDaily = document.getElementById('btn-start-daily');
        if (!btnDaily || btnDaily.disabled) return;
        const activeEl = document.activeElement;
        if (
          activeEl &&
          activeEl !== document.body &&
          activeEl !== document.documentElement &&
          activeEl !== btnDaily &&
          activeEl.id !== 'btn-home' &&
          !(modalBackdrop && modalBackdrop.contains(activeEl)) &&
          activeEl.closest &&
          activeEl.closest('button, a, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])')
        ) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        btnDaily.click();
      };
      document.addEventListener('keydown', homeEnterHandler, true);
    }, 160);
  }

  // ==================== GAME FLOW ====================
  function startGame(mode, puzzle) {
    clearActiveEffects();
    removeTurnstileWidget();
    preferredCamMode = 'follow';
    MeddigAudio.unlock();
    MeddigAudio.playStart();
    const wasAlreadySaved = Boolean(
      (mode === 'daily' || mode === 'archive') &&
      puzzle &&
      puzzle.dayNum &&
      MeddigEngine.getDailyResult(puzzle.dayNum)
    );
    gameState = {
      mode: mode, // 'daily' | 'archive' | 'practice'
      puzzle: puzzle,
      roundIndex: 0,
      totalKm: 0,
      rounds: [],
      zeroCount: 0,
      isSavedReplay: false,
      wasAlreadySaved,
      recordedInSession: false,
      raritySnapshot: null,
      raritySnapshotPromise: null,
      communityStatus: 'none',
      communityReason: null,
      turnstile: null,
      batchSubmit: null
    };
    const isLiveOfficialDaily =
      mode === 'daily' &&
      puzzle &&
      puzzle.isOfficial === true &&
      puzzle.dayNum === MeddigEngine.getDayNumber();
    if (
      mode === 'practice' &&
      puzzle &&
      Array.isArray(puzzle.categories) &&
      typeof MeddigEngine.loadPracticeLexiconForCategories === 'function'
    ) {
      // Non-blocking preload of lazy CDN Wikipedia lexicon shards for instant 0 ms practice validation
      MeddigEngine.loadPracticeLexiconForCategories(
        puzzle.categories.map(c => c && c.id).filter(Boolean)
      ).catch(() => {});
    }
    if (
      isLiveOfficialDaily &&
      typeof MeddigEngine.loadStaticPriors === 'function' &&
      typeof MeddigEngine.buildStaticPriorsSnapshot === 'function'
    ) {
      // 0 Worker-request startup: load static CDN priors (live daily counts return from submit-batch)
      const activeGame = gameState;
      activeGame.communityStatus = 'priors';
      activeGame.raritySnapshot = MeddigEngine.buildStaticPriorsSnapshot(puzzle);
      activeGame.raritySnapshotPromise = MeddigEngine.loadStaticPriors()
        .then(() => {
          if (gameState === activeGame) {
            const snap = MeddigEngine.buildStaticPriorsSnapshot(puzzle);
            if (snap && snap.ok && activeGame.communityStatus !== 'live') {
              activeGame.raritySnapshot = snap;
            }
            return snap;
          }
          return null;
        })
        .catch(() => null);
    }
    renderPreGameIntro();
  }

  function updatePlayModePill() {
    if (!gameState) return;
    const isUnofficial =
      (gameState.mode === 'daily' || gameState.mode === 'archive') &&
      gameState.puzzle &&
      gameState.puzzle.isOfficial === false;
    const suffix = isUnofficial ? ' · Nem hivatalos' : '';
    if (gameState.mode === 'practice') {
      setModePill('Gyakorló');
    } else if (gameState.mode === 'archive') {
      setModePill('Archív · ' + gameState.puzzle.dayNum + '. nap' + suffix);
    } else {
      setModePill(gameState.puzzle.dayNum + '. nap' + suffix);
    }
  }

  function renderPreGameIntro() {
    clearActiveEffects();
    if (!gameState) return;
    setCurrentView('intro');
    updatePlayModePill();

    const CIRCUMFERENCE = 2 * Math.PI * 44;
    const dashTotal = CIRCUMFERENCE.toFixed(2);

    mainView.innerHTML =
      '<section class="view-intro" id="view-intro" aria-live="polite">' +
        '<div class="intro-card">' +
          '<div class="intro-countdown-wrap" aria-label="Visszaszámlálás">' +
            '<svg class="intro-ring" viewBox="0 0 100 100" aria-hidden="true">' +
              '<circle class="intro-ring-track" cx="50" cy="50" r="44"></circle>' +
              '<circle class="intro-ring-progress" id="intro-ring-progress" cx="50" cy="50" r="44" stroke-dasharray="' + dashTotal + '" stroke-dashoffset="0"></circle>' +
            '</svg>' +
            '<span class="intro-countdown-num" id="intro-countdown-num">5</span>' +
          '</div>' +
          '<h2 class="intro-title">Ritka jó válasz = több km!</h2>' +
          '<p class="intro-sub">Kerüld a legkézenfekvőbb tippeket.</p>' +
          '<button type="button" class="btn btn-secondary intro-skip-btn" id="btn-intro-skip">' +
            MeddigIcons.icon('play') + ' Indulás' +
          '</button>' +
        '</div>' +
      '</section>';

    const ringEl = document.getElementById('intro-ring-progress');
    const numEl = document.getElementById('intro-countdown-num');
    const skipBtn = document.getElementById('btn-intro-skip');

    let finished = false;
    let startedAt = performance.now();
    let pausedAt = null;
    let lastSec = 5;

    function proceedToFirstRound(skipped) {
      if (finished || !gameState || currentView !== 'intro') return;
      finished = true;
      if (skipped) {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
      }
      clearActiveEffects();
      renderPlayRound();
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        proceedToFirstRound(true);
      });
    }

    introKeyEnableTimerId = setTimeout(() => {
      introKeyEnableTimerId = null;
      if (finished || currentView !== 'intro') return;
      introKeyHandler = (e) => {
        if (currentView !== 'intro' || finished) return;
        if (modalBackdrop && modalBackdrop.classList.contains('is-open')) return;
        if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') {
          e.preventDefault();
          proceedToFirstRound(true);
        }
      };
      document.addEventListener('keydown', introKeyHandler);
    }, 180);

    function tickIntro() {
      if (finished || !gameState || currentView !== 'intro') {
        introRafId = null;
        return;
      }
      if (modalBackdrop && modalBackdrop.classList.contains('is-open')) {
        if (pausedAt === null) pausedAt = performance.now();
        introRafId = requestAnimationFrame(tickIntro);
        return;
      }
      if (pausedAt !== null) {
        startedAt += (performance.now() - pausedAt);
        pausedAt = null;
      }

      const elapsed = Math.max(0, performance.now() - startedAt);
      const remaining = INTRO_DURATION_MS - elapsed;
      if (remaining <= 0) {
        if (ringEl) ringEl.style.strokeDashoffset = dashTotal;
        proceedToFirstRound(false);
        return;
      }

      const fracElapsed = Math.min(1, elapsed / INTRO_DURATION_MS);
      if (ringEl) {
        ringEl.style.strokeDashoffset = (CIRCUMFERENCE * fracElapsed).toFixed(2);
      }

      const sec = Math.max(1, Math.ceil(remaining / 1000));
      if (sec !== lastSec) {
        lastSec = sec;
        if (numEl) {
          numEl.textContent = String(sec);
          numEl.classList.remove('is-pop');
          void numEl.offsetWidth;
          numEl.classList.add('is-pop');
        }
        MeddigAudio.playTick(false);
      }

      introRafId = requestAnimationFrame(tickIntro);
    }

    introRafId = requestAnimationFrame(tickIntro);
  }

  function ensureRunStage(initialKm, vehicleTier) {
    if (
      liveRunMap &&
      liveRunMap.stageEl &&
      liveRunMap.stageEl.isConnected &&
      activeMap3D === liveRunMap.ctrl
    ) {
      return liveRunMap;
    }

    const kmVal = Math.max(0, Number(initialKm) || 0);
    mainView.innerHTML =
      '<section class="run-stage view-play" id="run-stage">' +
        '<div class="play-map-stage reveal-map-stage run-map-stage" id="run-map-stage">' +
          renderMap3DShellHtml({
            idPrefix: 'run',
            km: kmVal,
            mode: preferredCamMode,
            locSubText: Math.round(kmVal) + ' km'
          }) +
          '<div class="journey-progress-track">' +
            '<div class="journey-progress-fill" id="run-progress-fill" style="width: 0%"></div>' +
          '</div>' +
        '</div>' +
        '<div class="run-reveal-slot" id="run-reveal-slot"></div>' +
        '<div class="run-play-slot" id="run-play-slot"></div>' +
      '</section>';

    const stageEl = document.getElementById('run-stage');
    const mapStageEl = document.getElementById('run-map-stage');
    const shellEl = mapStageEl ? mapStageEl.querySelector('.map-3d-shell') : null;
    const revealSlotEl = document.getElementById('run-reveal-slot');
    const playSlotEl = document.getElementById('run-play-slot');
    const progressFillEl = document.getElementById('run-progress-fill');

    const mounted = mountMap3DIn(mapStageEl, {
      km: kmVal,
      vehicleTier: vehicleTier,
      mode: preferredCamMode,
      interactive: true,
      cooperativeTouch: isTouchMobileViewport(),
      persistMode: true
    });

    liveRunMap = {
      stageEl,
      mapStageEl,
      shellEl,
      revealSlotEl,
      playSlotEl,
      progressFillEl,
      ctrl: mounted ? mounted.ctrl : null,
      updateHudForKm: mounted ? mounted.updateHudForKm : function () {}
    };
    return liveRunMap;
  }

  function setRunMapRevealOverlay(revealOverlayHtml) {
    if (!liveRunMap || !liveRunMap.shellEl) return;
    const shell = liveRunMap.shellEl;
    shell.querySelectorAll('.map-hud-reveal-pill').forEach((el) => el.remove());
    if (revealOverlayHtml) {
      shell.insertAdjacentHTML('beforeend', revealOverlayHtml);
      shell.classList.add('has-reveal-overlay');
    } else {
      shell.classList.remove('has-reveal-overlay');
    }
  }

  function renderPlayRound() {
    clearActiveEffects({ keepMap: true });
    if (!gameState) return;

    const idx = gameState.roundIndex;
    if (idx >= 5 && isLiveOfficialDailyGame(gameState) && !gameState.wasAlreadySaved) {
      startTurnstilePrewarm(gameState);
    }
    const cat = gameState.puzzle.categories[idx];
    const groupInfo = MeddigEngine.GROUPS[cat.group] || { label: cat.group, id: cat.group };
    const status = MeddigMap.getStopStatusForKm(gameState.totalKm);
    const pct = Math.min(100, (gameState.totalKm / TARGET_KM) * 100).toFixed(1);
    const pinTier = getLastPositiveVehicleTier(gameState.rounds);

    const runStage = ensureRunStage(gameState.totalKm, pinTier);
    const wasRevealVisible = Boolean(
      window.innerWidth <= 767 &&
      !prefersReducedMotion() &&
      runStage.revealSlotEl &&
      runStage.revealSlotEl.firstElementChild
    );

    runStage.stageEl.className = 'run-stage view-play';
    setCurrentView('play');
    updatePlayModePill();

    if (runStage.progressFillEl) {
      runStage.progressFillEl.style.width = pct + '%';
    }
    setRunMapRevealOverlay('');
    if (runStage.ctrl) {
      if (typeof runStage.ctrl.setPaused === 'function') runStage.ctrl.setPaused(false);
      runStage.ctrl.setVehicleTier(pinTier);
      runStage.ctrl.setKm(gameState.totalKm);
    }
    runStage.updateHudForKm(gameState.totalKm);

    runStage.playSlotEl.classList.remove('is-leaving');
    runStage.playSlotEl.innerHTML =
      '<div class="play-sheet-wrap" id="play-sheet-wrap">' +
        '<div class="play-mobile-strip" aria-label="Haladás">' +
          '<div class="compact-route-main">' +
            '<div class="compact-route-info">' +
              '<span class="compact-route-place">' + MeddigIcons.icon('pin') + ' <strong>' + (idx + 1) + '/8 · ' + escapeHtml(status.milestoneName) + '</strong></span>' +
              '<span class="compact-route-km">' + gameState.totalKm + ' / 1200 km</span>' +
            '</div>' +
            '<div class="compact-route-bar"><div class="compact-route-fill" style="width: ' + pct + '%"></div></div>' +
          '</div>' +
        '</div>' +
        '<div class="play-compact-route-strip" id="play-compact-route-strip">' +
          '<div class="compact-route-main">' +
            '<div class="compact-route-info">' +
              '<span class="compact-route-place">' + MeddigIcons.icon('pin') + ' <strong>' + escapeHtml(status.milestoneName) + '</strong></span>' +
              '<span class="compact-route-km">' + gameState.totalKm + ' / 1200 km</span>' +
            '</div>' +
            '<div class="compact-route-bar"><div class="compact-route-fill" style="width: ' + pct + '%"></div></div>' +
          '</div>' +
          '<button type="button" class="compact-kbd-close-btn" id="btn-collapse-kbd" aria-label="Billentyűzet elrejtése">Kész</button>' +
        '</div>' +

        '<div class="question-card" id="question-card">' +
          '<div class="question-top-row">' +
            '<div class="question-badges">' +
              '<span class="group-badge" data-group="' + escapeHtml(cat.group) + '">' +
                MeddigIcons.icon(cat.group) + ' ' + escapeHtml(groupInfo.label) +
              '</span>' +
              (cat.isWikiTopic ? '<span class="wiki-topic-badge">' + MeddigIcons.icon('wiki') + ' Wikipédia-téma</span>' : '') +
              (cat.hint
                ? '<button type="button" class="hint-toggle-btn" id="btn-toggle-hint" aria-expanded="false" aria-controls="question-hint" aria-label="Segítség megjelenítése" title="Segítség">?</button>'
                : '') +
            '</div>' +
            '<div class="question-counters">' +
              '<span class="round-counter">' + (idx + 1) + '/8</span>' +
              '<span class="km-counter">' + gameState.totalKm + ' km</span>' +
            '</div>' +
          '</div>' +
          ((gameState.mode === 'daily' || gameState.mode === 'archive') && gameState.puzzle && gameState.puzzle.isOfficial === false
            ? '<div class="unofficial-notice" role="status">' + MeddigIcons.icon('warning') + ' <span>Helyi tartalék napi rejtvény (nem hivatalos): a közösségi statisztika nem rögzül.</span></div>'
            : '') +
          '<div class="question-prompt-wrap">' +
            '<h2 class="question-prompt">' + escapeHtml(cat.prompt) + '</h2>' +
            (cat.hint ? '<p class="question-hint" id="question-hint" hidden>' + escapeHtml(cat.hint) + '</p>' : '') +
          '</div>' +

          '<div class="timer-wrap">' +
            '<div class="timer-header">' +
              '<span class="timer-phase-label" id="timer-phase-label" data-phase="readin">Felkészülés</span>' +
              '<span class="speed-pill" id="speed-pill" data-speed="fast">' + MeddigIcons.icon('bolt') + ' ×1,3</span>' +
              '<span class="timer-seconds" id="timer-seconds">3 mp</span>' +
            '</div>' +
            '<div class="timer-track">' +
              '<div class="timer-fill is-readin" id="timer-fill" style="transform: scaleX(0)"></div>' +
            '</div>' +
          '</div>' +

          '<form class="answer-form is-readin-locked" id="answer-form" autocomplete="off">' +
            '<div class="answer-main-row">' +
              '<div class="answer-input-wrap">' +
                '<input type="text" class="answer-input" id="answer-input" placeholder="Készülj... (3 mp)" disabled enterkeyhint="send" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' +
                '<button type="button" class="input-clear-btn" id="btn-clear-input" aria-label="Szöveg törlése" hidden>' + MeddigIcons.icon('close') + '</button>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-sheen" id="btn-submit" disabled>Mehet!</button>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost btn-pass-compact" id="btn-pass" disabled>Passz</button>' +
          '</form>' +

          '<div class="feedback-box" id="feedback-box" aria-live="polite"></div>' +
        '</div>' +
      '</div>';

    if (wasRevealVisible) {
      slotCleanupTimerId = setTimeout(() => {
        slotCleanupTimerId = null;
        if (liveRunMap && currentView === 'play') {
          liveRunMap.revealSlotEl.innerHTML = '';
        }
      }, 310);
    } else if (runStage.revealSlotEl) {
      runStage.revealSlotEl.innerHTML = '';
    }

    if (runStage.ctrl && typeof runStage.ctrl.resize === 'function') {
      runStage.ctrl.resize();
    }
    if (runStage.ctrl && window.innerWidth <= 767 && typeof runStage.ctrl.setPaused === 'function') {
      playMapPauseTimerId = setTimeout(() => {
        playMapPauseTimerId = null;
        if (currentView === 'play' && liveRunMap && liveRunMap.ctrl && typeof liveRunMap.ctrl.setPaused === 'function') {
          liveRunMap.ctrl.setPaused(true);
        }
      }, 340);
    }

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

    const btnToggleHint = document.getElementById('btn-toggle-hint');
    const questionHintEl = document.getElementById('question-hint');
    if (btnToggleHint && questionHintEl) {
      btnToggleHint.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const willShow = questionHintEl.hidden;
        questionHintEl.hidden = !willShow;
        btnToggleHint.setAttribute('aria-expanded', willShow ? 'true' : 'false');
        btnToggleHint.classList.toggle('is-active', willShow);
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

    // Input stays locked during the 3s read-in; focus on desktop only when active time begins
    const isTouchMobile =
      window.innerWidth <= 600 ||
      Boolean(window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);

    function setSpeedPillVisual(iconName, shortText, speed) {
      if (roundState.lastSpeedShort !== shortText) {
        roundState.lastSpeedShort = shortText;
        speedPillEl.setAttribute('data-speed', getSpeedStateKey(speed));
        speedPillEl.innerHTML = MeddigIcons.icon(iconName) + ' ' + escapeHtml(shortText);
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
        if (!answerInput.disabled) answerInput.disabled = true;
        if (btnSubmit && !btnSubmit.disabled) btnSubmit.disabled = true;
        if (btnPass && !btnPass.disabled) btnPass.disabled = true;
        if (answerForm) answerForm.classList.add('is-readin-locked');
        const remSec = Math.max(1, Math.ceil((READIN_MS - elapsedMs) / 1000));
        const ratioReadin = Math.max(0, Math.min(1, elapsedMs / READIN_MS));
        if (phaseLabelEl.dataset.phase !== 'readin') {
          phaseLabelEl.dataset.phase = 'readin';
          phaseLabelEl.textContent = 'Felkészülés';
        }
        if (roundState.lastRenderedSec !== 'r' + remSec) {
          roundState.lastRenderedSec = 'r' + remSec;
          timerSecEl.textContent = remSec + ' mp';
          answerInput.placeholder = 'Készülj... (' + remSec + ' mp)';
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

      const wasReadin = roundState.phase !== 'active';
      roundState.phase = 'active';
      if (wasReadin) {
        answerInput.disabled = false;
        answerInput.placeholder = 'Válasz...';
        if (!roundState.lookingUp && btnSubmit) btnSubmit.disabled = false;
        if (btnPass) btnPass.disabled = false;
        if (answerForm) answerForm.classList.remove('is-readin-locked');
        if (!isTouchMobile) {
          try {
            answerInput.focus({ preventScroll: true });
          } catch (_) {
            answerInput.focus();
          }
        }
      }
      const remSec = Math.max(1, Math.ceil(activeRemMs / 1000));
      const ratioRem = Math.max(0, Math.min(1, activeRemMs / ACTIVE_MS));
      const speed = MeddigEngine.getSpeedInfo(activeElapsedSec);

      if (phaseLabelEl.dataset.phase !== 'active') {
        phaseLabelEl.dataset.phase = 'active';
        phaseLabelEl.textContent = '';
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
      const normRaw = MeddigEngine.normalizeText(trimmed, true);
      if (!normRaw) return;
      if (!roundState.rejectedAttempts.some((w) => MeddigEngine.normalizeText(w, true) === normRaw)) {
        roundState.rejectedAttempts.push(trimmed);
      }
    }

    function renderInvalidFeedback(res, rawInput) {
      let html = '';
      if (res.reason === 'empty') {
        html = '<p class="feedback-msg">Írj be egy választ előbb!</p>';
        roundState.currentSuggestion = null;
      } else {
        if (res.wikiRejectMsg) {
          const rejectAiTag = res.aiProvider
            ? ' <span class="ai-badge ai-badge--inline"' +
              (res.aiModel ? ' title="' + escapeHtml(res.aiModel) + '"' : '') + '>' +
              MeddigIcons.icon('sparkle') + ' ' + escapeHtml(formatAiProviderLabel(res.aiProvider, res.aiCached)) +
              '</span>'
            : '';
          html += '<p class="feedback-msg">' + MeddigIcons.icon('warning') + ' ' + escapeHtml(res.wikiRejectMsg) + rejectAiTag + '</p>';
        } else {
          const msgText = res.suggestion
            ? 'Nem szerepel pontosan a szótárban, de közel jársz!'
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

        if (res.canAddCustom) {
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
        feedbackBox.innerHTML = '<p class="feedback-msg">Javaslat beillesztve, nyomj Entert a beküldéshez!</p>';
      }
    });

    answerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      MeddigAudio.unlock();
      if (!roundState || roundState.phase !== 'active' || roundState.lookingUp) return;

      const activeRound = roundState;
      const raw = answerInput.value.trim();
      const customWords = MeddigEngine.getCustomWordsForCategory(cat.id);
      const res = MeddigEngine.evaluateAnswer(cat, raw, customWords);

      if (res.ok) {
        acceptAnswerResult(res, raw);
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
        const isLiveDaily = isLiveOfficialDailyGame(gameState);
        const lookupOpts = {
          mode: isLiveDaily ? 'daily' : 'practice',
          dayNum: isLiveDaily ? gameState.puzzle.dayNum : null
        };
        const loadingText = (cat.closedSet && isLiveDaily)
          ? 'Ellenőrzés...'
          : (isLiveDaily ? 'Ellenőrzés (Wikipédia + AI)...' : 'Ellenőrzés (Wikipédia + Wikidata)...');

        activeRound.pausedAt = performance.now();
        activeRound.lookingUp = true;
        activeRound.currentSuggestion = null;
        if (btnSubmit) btnSubmit.disabled = true;
        feedbackBox.innerHTML =
          '<div class="wiki-status">' + MeddigIcons.icon('spinner', 'is-spin') +
          ' ' + loadingText + '</div>';
        feedbackBox.classList.add('is-visible', 'is-loading');

        let wikiRes = null;
        try {
          wikiRes = await MeddigWiki.lookupAnswer(cat, raw, lookupOpts);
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

        if (wikiRes && (wikiRes.reason === 'wrong_category' || wikiRes.reason === 'ai_rejected') && wikiRes.rejectMsg) {
          if (!res.suggestion) {
            res.wikiRejectMsg = wikiRes.rejectMsg;
            res.foundTitle = wikiRes.foundTitle || null;
            if (wikiRes.reason === 'ai_rejected') {
              res.aiProvider = wikiRes.aiProvider || null;
              res.aiModel = wikiRes.aiModel || '';
              res.aiCached = Boolean(wikiRes.aiCached);
            }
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
      if (!roundState || roundState.phase !== 'active' || roundState.lookingUp) return;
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
    if (introRafId) {
      cancelAnimationFrame(introRafId);
      introRafId = null;
    }
    if (introKeyEnableTimerId) {
      clearTimeout(introKeyEnableTimerId);
      introKeyEnableTimerId = null;
    }
    if (introKeyHandler) {
      document.removeEventListener('keydown', introKeyHandler);
      introKeyHandler = null;
    }
    if (playMapPauseTimerId) {
      clearTimeout(playMapPauseTimerId);
      playMapPauseTimerId = null;
    }
    if (playLeaveTimerId) {
      clearTimeout(playLeaveTimerId);
      playLeaveTimerId = null;
    }
    if (document.activeElement && document.activeElement.id === 'answer-input' && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }

    const cat = roundState.cat;
    const prevKm = gameState.totalKm;

    function finalizeAndReveal(roundRecord) {
      gameState.rounds.push(roundRecord);
      // Persist & fire prewarmed Turnstile batch immediately when Round 8 ends
      // so data is not lost if the player closes the tab during the final reveal.
      if (gameState.roundIndex === 7 && isLiveOfficialDailyGame(gameState) && !gameState.wasAlreadySaved) {
        const puzzle = gameState.puzzle;
        const totalKm = gameState.totalKm;
        const status = MeddigMap.getStopStatusForKm(totalKm);
        if (!gameState.recordedInSession) {
          MeddigEngine.recordDailyResult(
            puzzle.dayNum,
            totalKm,
            gameState.rounds,
            status.milestoneName,
            true,
            { isOfficial: true, communitySubmitted: false }
          );
          gameState.recordedInSession = true;
        }
        if (canUseTurnstile() && buildBatchAnswersPayload(puzzle, gameState.rounds).length > 0) {
          triggerDailyBatchSubmission(puzzle, gameState.rounds.slice(), gameState);
        }
      }
      if (window.innerWidth <= 767 && !prefersReducedMotion()) {
        if (activeMap3D && typeof activeMap3D.setPaused === 'function') {
          activeMap3D.setPaused(false);
        }
      }
      renderRevealView(roundRecord);
    }

    if (evalResult && evalResult.ok) {
      const priorTier = evalResult.tier;
      const speed = MeddigEngine.getSpeedInfo(activeElapsedSec);
      const canonicalKey =
        evalResult.canonicalKey ||
        (typeof MeddigEngine.getCanonicalKey === 'function'
          ? MeddigEngine.getCanonicalKey(cat.id, evalResult.canonical, evalResult.wikidataId || null)
          : 'norm:' + MeddigEngine.normalizeText(evalResult.canonical, true));

      const isLiveDaily =
        gameState.mode === 'daily' &&
        gameState.puzzle &&
        gameState.puzzle.isOfficial === true &&
        gameState.puzzle.dayNum === MeddigEngine.getDayNumber();

      const catKnownKeys = (cat && cat.canonicalKeys && typeof cat.canonicalKeys === 'object')
        ? cat.canonicalKeys
        : null;
      const isKnownCanonicalKey = Boolean(
        catKnownKeys && Object.prototype.hasOwnProperty.call(catKnownKeys, canonicalKey)
      );

      const buildRecord = (eff, isCommunityRarity, communitySubmissions, communityHits) => {
        const finalTier = eff.tier;
        const baseKm = MeddigEngine.TIERS[finalTier].km;
        const earnedKm = Math.round(baseKm * speed.mult);
        gameState.totalKm += earnedKm;
        return {
          catId: cat.id,
          prompt: cat.prompt,
          hard: false,
          constraint: null,
          constraintLabel: null,
          answer: evalResult.canonical,
          canonicalKey: canonicalKey,
          userInput: rawUserInput || evalResult.canonical,
          tier: finalTier,
          priorTier: priorTier,
          km: earnedKm,
          baseKm: baseKm,
          mult: speed.mult,
          speedIcon: speed.icon,
          speedShort: speed.short,
          rarity: eff.pct,
          isEstimated: Boolean(eff.isEstimated),
          priorSource: eff.priorSource || 'tier',
          isKnownKey: isKnownCanonicalKey,
          isProvisional: Boolean(isLiveDaily),
          isCommunityRarity: Boolean(isCommunityRarity),
          communitySubmissions: communitySubmissions || 0,
          communityHits: communityHits || 0,
          isCustom: Boolean(evalResult.isCustom),
          isWiki: Boolean(evalResult.isWiki),
          isWikiTopic: Boolean(cat.isWikiTopic),
          isAi: Boolean(evalResult.isAi),
          aiProvider: evalResult.aiProvider || null,
          aiModel: evalResult.aiModel || null,
          aiCached: Boolean(evalResult.aiCached),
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

      const rawSnapCategories = (
        isLiveDaily &&
        !evalResult.isCustom &&
        gameState.raritySnapshot &&
        gameState.raritySnapshot.categories
      )
        ? gameState.raritySnapshot.categories
        : null;
      const rawCatSnap = rawSnapCategories && Object.prototype.hasOwnProperty.call(rawSnapCategories, cat.id)
        ? rawSnapCategories[cat.id]
        : null;
      const catSnap = (
        rawCatSnap &&
        (isKnownCanonicalKey || (rawCatSnap.counts && Object.prototype.hasOwnProperty.call(rawCatSnap.counts, canonicalKey)))
      )
        ? rawCatSnap
        : null;

      if (catSnap && typeof catSnap === 'object') {
        const prevHits = Number((catSnap.counts && catSnap.counts[canonicalKey]) || 0);
        const prevTotal = Number(catSnap.total || 0);
        const hits = prevHits + 1;
        const totalSubmissions = prevTotal + 1;
        const histHits = Number((catSnap.historyCounts && catSnap.historyCounts[canonicalKey]) || 0);
        const histTotal = Number(catSnap.historyTotal || 0);
        const eff = typeof MeddigEngine.computeEffectiveRarity === 'function'
          ? MeddigEngine.computeEffectiveRarity({
              todayHits: hits,
              todayTotal: totalSubmissions,
              tier: priorTier,
              historyHits: histHits,
              historyTotal: histTotal
            })
          : {
              pct: MeddigEngine.computeBayesianRarity(hits, totalSubmissions, MeddigEngine.computeRarityPercent(cat.id, evalResult.canonical, priorTier)),
              tier: priorTier,
              priorSource: 'tier',
              isEstimated: totalSubmissions < 20
            };
        finalizeAndReveal(buildRecord(eff, true, totalSubmissions, hits));
        return;
      }

      const fallbackEff = typeof MeddigEngine.computeEffectiveRarity === 'function'
        ? MeddigEngine.computeEffectiveRarity({
            todayHits: 0,
            todayTotal: 0,
            tier: priorTier
          })
        : {
            pct: MeddigEngine.computeRarityPercent(cat.id, evalResult.canonical, priorTier),
            tier: priorTier,
            priorSource: 'tier',
            isEstimated: true
          };
      finalizeAndReveal(buildRecord(fallbackEff, false, 0, 0));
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
        hard: false,
        constraint: null,
        constraintLabel: null,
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
        isAi: false,
        aiProvider: null,
        aiModel: null,
        aiCached: false,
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

  function buildVerifiedLabelLookupFromPuzzleCat(cat) {
    const map = Object.create(null);
    if (!cat || !cat.tiers || !cat.canonicalKeys) return map;
    for (let t = 1; t <= 7; t++) {
      const raw = cat.tiers[String(t)] !== undefined ? cat.tiers[String(t)] : cat.tiers[t];
      if (typeof raw !== 'string' || !raw) continue;
      const parts = raw.split('|');
      for (const item of parts) {
        const clean = item.trim();
        if (!clean) continue;
        const key = MeddigEngine.getCanonicalKey(cat.id, clean, null);
        if (!Object.prototype.hasOwnProperty.call(cat.canonicalKeys, key)) continue;
        if (!map[key]) {
          map[key] = MeddigEngine.stripParens(clean) || clean;
        }
      }
    }
    return map;
  }

  function buildCommunityFallbackBannerHtml(gs) {
    if (!gs || !isLiveOfficialDailyGame(gs) || gs.communityStatus !== 'unavailable') {
      return '';
    }
    const isQuota = gs.communityReason === 'quota';
    const text = isQuota
      ? 'Nagy forgalom miatt a közösségi statisztika most szünetel, ezért becsült ritkasággal játszol. Az eredményed helyben el van mentve.'
      : 'A közösségi statisztika átmenetileg nem elérhető, ezért becsült ritkasággal számolunk. A játék zavartalanul folytatható.';
    return (
      '<p class="community-fallback-notice' + (isQuota ? ' is-quota' : '') + '" role="status">' +
        MeddigIcons.icon('warning') + ' <span>' + escapeHtml(text) + '</span>' +
      '</p>'
    );
  }

  function buildRevealDistributionHtml(round, puzzle, snapshot) {
    if (!round || !snapshot || !snapshot.categories) return '';
    const catSnap = Object.prototype.hasOwnProperty.call(snapshot.categories, round.catId)
      ? snapshot.categories[round.catId]
      : null;
    if (!catSnap || typeof catSnap !== 'object') return '';

    const puzzleCats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];
    const catObj = puzzleCats.find(c => c && c.id === round.catId) || null;
    const allowedKeys = (catObj && catObj.canonicalKeys && typeof catObj.canonicalKeys === 'object')
      ? catObj.canonicalKeys
      : null;
    const fallbackLabels = buildVerifiedLabelLookupFromPuzzleCat(catObj);
    const snapLabels = (catSnap.labels && typeof catSnap.labels === 'object') ? catSnap.labels : {};

    const mergedCounts = Object.create(null);
    let total = 0;
    const baseCounts = (catSnap.counts && typeof catSnap.counts === 'object') ? catSnap.counts : {};
    for (const [key, rawHits] of Object.entries(baseCounts)) {
      const hits = Math.max(0, Math.floor(Number(rawHits) || 0));
      if (hits <= 0) continue;
      const hasServerLabel = Boolean(snapLabels[key]);
      if (allowedKeys && !Object.prototype.hasOwnProperty.call(allowedKeys, key) && !hasServerLabel) continue;
      if (!hasServerLabel && !fallbackLabels[key]) continue;
      mergedCounts[key] = hits;
      total += hits;
    }

    const mineIncluded = Boolean(
      round.tier > 0 &&
      !round.isCustom &&
      round.isCommunityRarity &&
      round.canonicalKey &&
      (!allowedKeys || Object.prototype.hasOwnProperty.call(allowedKeys, round.canonicalKey) || snapLabels[round.canonicalKey])
    );
    if (mineIncluded) {
      mergedCounts[round.canonicalKey] = (mergedCounts[round.canonicalKey] || 0) + 1;
      total += 1;
    }

    if (total <= 1) return '';

    const rows = Object.keys(mergedCounts).map((key) => ({
      key,
      label: snapLabels[key] || fallbackLabels[key] || key,
      hits: mergedCounts[key],
      pct: Math.round((mergedCounts[key] / total) * 1000) / 10
    }));
    rows.sort((a, b) => b.hits - a.hits || a.label.localeCompare(b.label, 'hu'));

    const top5 = rows.slice(0, 5);
    const myKey = mineIncluded ? round.canonicalKey : null;
    const myHits = myKey ? (mergedCounts[myKey] || 0) : 0;
    const myInTop5 = Boolean(myKey && top5.some(r => r.key === myKey));

    let peerText = '';
    if (myHits > 1) {
      peerText = 'Te és még ' + (myHits - 1) + ' fő';
    } else if (myHits === 1) {
      peerText = 'Egyedül te!';
    }

    const rowsHtml = top5.map((r) => {
      const isMine = Boolean(myKey && r.key === myKey);
      const barW = Math.max(4, Math.min(100, r.pct)).toFixed(1);
      return (
        '<div class="reveal-dist-row' + (isMine ? ' is-mine' : '') + '">' +
          '<div class="reveal-dist-row-top">' +
            '<span class="reveal-dist-label">' + escapeHtml(r.label) + (isMine ? ' (te)' : '') + '</span>' +
            '<span class="reveal-dist-val">' + escapeHtml(MeddigEngine.formatHuDecimal(r.pct)) + '%</span>' +
          '</div>' +
          '<div class="reveal-dist-bar"><div class="reveal-dist-fill" style="width:' + barW + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    const myExtraHtml = (myKey && !myInTop5)
      ? '<div class="reveal-dist-mine-extra">' +
          escapeHtml(snapLabels[myKey] || fallbackLabels[myKey] || round.answer || '') +
          ' (te): ' + escapeHtml(MeddigEngine.formatHuDecimal(Math.round((myHits / total) * 1000) / 10)) + '%</div>'
      : '';

    return (
      '<details class="reveal-dist-details">' +
        '<summary class="reveal-dist-summary">' +
          '<span>Top válaszok ma (' + total + ' fő)</span>' +
          (peerText ? '<span class="reveal-dist-peer">' + escapeHtml(peerText) + '</span>' : '') +
        '</summary>' +
        '<div class="reveal-dist-list">' + rowsHtml + '</div>' +
        myExtraHtml +
      '</details>'
    );
  }

  function getRarestAnswerForCategory(cat, catData) {
    if (!catData || typeof catData !== 'object') return null;
    const total = Number(catData.total) || 0;
    if (total < MIN_RAREST_SUBMISSIONS) return null;
    const counts = (catData.counts && typeof catData.counts === 'object') ? catData.counts : {};
    const labels = (catData.labels && typeof catData.labels === 'object') ? catData.labels : {};
    const allowedKeys = (cat && cat.canonicalKeys && typeof cat.canonicalKeys === 'object') ? cat.canonicalKeys : null;
    const fallbackLabels = buildVerifiedLabelLookupFromPuzzleCat(cat);

    let best = null;
    for (const [key, rawHits] of Object.entries(counts)) {
      const hits = Math.max(0, Math.floor(Number(rawHits) || 0));
      if (hits <= 0) continue;
      const hasServerLabel = Boolean(labels[key]);
      if (allowedKeys && !Object.prototype.hasOwnProperty.call(allowedKeys, key) && !hasServerLabel) continue;
      const label = labels[key] || fallbackLabels[key];
      if (!label) continue;
      const tier = allowedKeys ? (Number(allowedKeys[key]) || 4) : 4;
      if (
        !best ||
        hits < best.hits ||
        (hits === best.hits && tier > best.tier)
      ) {
        best = {
          key,
          label,
          hits,
          tier,
          pct: Math.round((hits / total) * 1000) / 10
        };
      }
    }
    return best;
  }

  // ==================== REVEAL VIEW ====================
  function renderRevealView(round) {
    clearActiveEffects({ keepMap: true });
    if (!gameState) return;
    const runStage = ensureRunStage(round.prevKm, round.tier);
    if (runStage.ctrl && typeof runStage.ctrl.setPaused === 'function') {
      runStage.ctrl.setPaused(false);
    }
    setCurrentView('reveal');
    updatePlayModePill();

    MeddigAudio.playTravel(round.tier);
    if (round.tier === 7) {
      launchCelebration('vip');
    }

    const tierInfo = MeddigEngine.TIERS[round.tier] || MeddigEngine.TIERS[0];
    const vehicleName = round.tier === 0 ? (round.jamName || tierInfo.name) : tierInfo.name;

    let heroTitleHtml = '';
    if (round.tier > 0) {
      heroTitleHtml = '<span>' + escapeHtml(round.answer) + '</span> <span class="reveal-vehicle-label">' + escapeHtml(vehicleName) + '</span>';
      if (round.isCustom) {
        heroTitleHtml += ' <span class="custom-tag">Saját</span>';
      } else if (round.isWiki) {
        heroTitleHtml += ' <span class="wiki-badge" title="' + escapeHtml(round.wikiLang === 'en' ? 'Wikipédia (EN)' : 'Wikipédia') + '">' + MeddigIcons.icon('wiki') + ' Wiki</span>';
      } else if (round.isAi) {
        heroTitleHtml += ' <span class="ai-badge" title="' + escapeHtml(formatAiProviderLabel(round.aiProvider, round.aiCached) + (round.aiModel ? ' · ' + round.aiModel : '')) + '">' + MeddigIcons.icon('sparkle') + ' AI</span>';
      }
    } else if (round.lastRejected) {
      heroTitleHtml = '<span class="reveal-answer-rejected">' + escapeHtml(round.lastRejected) + '</span> <span class="reveal-vehicle-label">' + escapeHtml(vehicleName) + '</span>';
    } else if (round.reason === 'pass') {
      heroTitleHtml = 'Passz · ' + escapeHtml(vehicleName);
    } else {
      heroTitleHtml = 'Lejárt · ' + escapeHtml(vehicleName);
    }

    const prevStatus = MeddigMap.getStopStatusForKm(round.prevKm);
    const newStatus = MeddigMap.getStopStatusForKm(round.newKm);
    const reachedNewStop = round.newKm > round.prevKm && newStatus.milestoneName !== prevStatus.milestoneName;
    if (reachedNewStop) {
      milestoneSoundTimerId = setTimeout(() => {
        milestoneSoundTimerId = null;
        MeddigAudio.playMilestone();
      }, 450);
    }

    const safeWikiUrl =
      round.isWiki &&
      typeof round.wikiUrl === 'string' &&
      (round.wikiUrl.startsWith('https://hu.wikipedia.org/') || round.wikiUrl.startsWith('https://en.wikipedia.org/'))
        ? round.wikiUrl
        : '';

    let heroSubHtml = '';
    if (round.tier > 0) {
      const pctStr = escapeHtml(MeddigEngine.formatHuDecimal(round.rarity));
      let rarityLabel = '';
      if (round.isCommunityRarity) {
        rarityLabel = round.isEstimated
          ? ('~' + pctStr + '% (becsült)')
          : (pctStr + '% (ideiglenes)');
      } else {
        rarityLabel = '~' + pctStr + '% (becsült)';
      }
      heroSubHtml =
        '<span>' + rarityLabel + '</span>' +
        '<span class="hud-dot">·</span>' +
        '<span>' + round.baseKm + ' × ' + escapeHtml(MeddigEngine.formatHuDecimal(round.mult)) + '</span>' +
        (reachedNewStop
          ? '<span class="hud-dot">·</span><strong class="reveal-new-stop">' + escapeHtml(newStatus.milestoneName) + '!</strong>'
          : '') +
        (safeWikiUrl
          ? '<span class="hud-dot">·</span><a class="wiki-link-inline" href="' + escapeHtml(safeWikiUrl) + '" target="_blank" rel="noopener noreferrer">Wiki →</a>'
          : '');
    } else {
      heroSubHtml = '<span>0 km</span>';
    }

    const isLastRound = gameState.roundIndex >= 7;
    const nextBtnLabel = isLastRound ? 'Összegzés →' : 'Következő →';
    const showMissedCustomBtn =
      round.tier === 0 &&
      Boolean(round.lastRejected);

    const existingCustomForCat = showMissedCustomBtn
      ? MeddigEngine.getCustomWordsForCategory(round.catId)
      : [];
    const alreadyInCustom = showMissedCustomBtn && existingCustomForCat.some(
      (w) => MeddigEngine.normalizeText(w, true) === MeddigEngine.normalizeText(round.lastRejected, true)
    );

    const hasPlaySheetAbove = Boolean(
      window.innerWidth <= 767 &&
      !prefersReducedMotion() &&
      runStage.playSlotEl &&
      runStage.playSlotEl.firstElementChild
    );

    runStage.stageEl.className = 'run-stage view-reveal' + (hasPlaySheetAbove ? ' is-sheet-animating' : '');
    setRunMapRevealOverlay('');
    runStage.updateHudForKm(round.prevKm);

    runStage.revealSlotEl.innerHTML =
      '<div class="reveal-dock" data-tier="' + round.tier + '">' +
        '<div class="reveal-dock-top">' +
          '<div class="reveal-round-info">' +
            '<span class="round-counter">' + (gameState.roundIndex + 1) + '/8</span>' +
            '<h2 class="reveal-prompt-title">' + escapeHtml(round.prompt) + '</h2>' +
          '</div>' +
          '<span class="reveal-total-pill"><span class="reveal-total-km">' + round.prevKm + '</span> / 1200 km</span>' +
        '</div>' +

        '<div class="reveal-hero-row" data-tier="' + round.tier + '">' +
          '<div class="hud-reveal-media" aria-hidden="true">' +
            MeddigIcons.vehicleImg(round.tier, 'hud-reveal-art') +
          '</div>' +
          '<div class="hud-reveal-body">' +
            '<div class="hud-reveal-title">' + heroTitleHtml + '</div>' +
            '<div class="hud-reveal-sub">' + heroSubHtml + '</div>' +
          '</div>' +
          '<div class="hud-reveal-km">+<span class="km-earned-num">0</span> km</div>' +
        '</div>' +
        buildRevealDistributionHtml(round, gameState.puzzle, gameState.raritySnapshot) +
        buildCommunityFallbackBannerHtml(gameState) +

        '<div class="reveal-actions">' +
          '<button type="button" class="btn btn-primary btn-sheen" id="btn-next-round">' + nextBtnLabel + '</button>' +
          (showMissedCustomBtn
            ? '<button type="button" class="btn btn-secondary" id="btn-add-missed-custom"' +
              (alreadyInCustom ? ' disabled' : '') + '>' +
              (alreadyInCustom
                ? MeddigIcons.icon('check') + ' Szótárban'
                : '+ Szótárba: „' + escapeHtml(round.lastRejected) + '”') +
              '</button>'
            : '') +
        '</div>' +
      '</div>';

    if (runStage.ctrl && typeof runStage.ctrl.resize === 'function') {
      runStage.ctrl.resize();
    }

    if (hasPlaySheetAbove) {
      runStage.playSlotEl.classList.add('is-leaving');
      slotCleanupTimerId = setTimeout(() => {
        slotCleanupTimerId = null;
        if (liveRunMap) {
          liveRunMap.playSlotEl.innerHTML = '';
          liveRunMap.playSlotEl.classList.remove('is-leaving');
          liveRunMap.stageEl.classList.remove('is-sheet-animating');
        }
      }, 260);
    } else if (runStage.playSlotEl) {
      runStage.playSlotEl.innerHTML = '';
      runStage.playSlotEl.classList.remove('is-leaving');
      runStage.stageEl.classList.remove('is-sheet-animating');
    }

    if (runStage.ctrl) {
      const startMapTravel = () => {
        revealMapAnimTimerId = null;
        if (currentView !== 'reveal' || !liveRunMap || activeMap3D !== runStage.ctrl) return;
        runStage.ctrl.animateToKm(round.prevKm, round.newKm, {
          durationMs: 920,
          vehicleTier: round.tier,
          onProgress: runStage.updateHudForKm
        });
      };
      if (hasPlaySheetAbove) {
        revealMapAnimTimerId = setTimeout(startMapTravel, 110);
      } else {
        startMapTravel();
      }
    }

    const earnedEl = mainView.querySelector('.km-earned-num');
    const totalEl = mainView.querySelector('.reveal-total-km');
    if (round.tier > 0) {
      animateNumberValue(earnedEl, 0, round.km, 640, (id) => { odometerRafId = id; });
    }
    if (round.newKm > round.prevKm) {
      animateNumberValue(totalEl, round.prevKm, round.newKm, 780, (id) => { odometerTotalRafId = id; });
    }

    let leavingReveal = false;
    function advanceFromReveal() {
      if (!gameState || leavingReveal) return;
      leavingReveal = true;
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
        if (!round.lastRejected) return;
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
  function buildBatchAnswersPayload(puzzle, rounds) {
    const catsById = Object.create(null);
    const cats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];
    for (const c of cats) {
      if (c && c.id) catsById[c.id] = c;
    }
    const seen = new Set();
    const out = [];
    for (const r of (Array.isArray(rounds) ? rounds : [])) {
      if (!r || r.tier <= 0 || r.isCustom || !r.catId || !r.canonicalKey) continue;
      if (seen.has(r.catId)) continue;
      seen.add(r.catId);
      const cat = catsById[r.catId];
      const isKnown = Boolean(
        cat &&
        cat.canonicalKeys &&
        Object.prototype.hasOwnProperty.call(cat.canonicalKeys, r.canonicalKey)
      );
      if (isKnown) {
        out.push({ categoryId: r.catId, canonicalKey: r.canonicalKey });
      } else {
        out.push({
          categoryId: r.catId,
          canonicalKey: r.canonicalKey,
          pendingLabel: String(r.answer || '').trim().slice(0, 80)
        });
      }
    }
    return out;
  }

  function syncBatchSubmitStatusDom(gs) {
    const statusEl = document.getElementById('batch-submit-status');
    if (!statusEl || !gs || !gs.batchSubmit) return;
    const bs = gs.batchSubmit;
    statusEl.hidden = false;
    if (bs.state === 'ok') {
      statusEl.className = 'batch-submit-status is-ok';
      statusEl.textContent = bs.message || 'Közösségi statisztika mentve.';
    } else if (bs.state === 'retry') {
      statusEl.className = 'batch-submit-status is-error';
      statusEl.innerHTML =
        '<span>' + escapeHtml(bs.message || 'A közösségi beküldés nem sikerült.') + '</span>' +
        ' <button type="button" class="btn-batch-retry" id="btn-batch-retry">Újrapróbálás</button>';
      const btnRetry = document.getElementById('btn-batch-retry');
      if (btnRetry && typeof bs.retry === 'function') {
        btnRetry.addEventListener('click', () => {
          btnRetry.disabled = true;
          bs.retry();
        });
      }
    } else if (bs.state === 'error') {
      statusEl.className = 'batch-submit-status is-error';
      statusEl.textContent = bs.message || 'A közösségi statisztika most nem rögzült (helyi eredményed elmentve).';
    } else {
      statusEl.className = 'batch-submit-status';
      statusEl.textContent = bs.message || 'Közösségi statisztika küldése...';
    }
  }

  function triggerDailyBatchSubmission(puzzle, rounds, gsRef) {
    const answers = buildBatchAnswersPayload(puzzle, rounds);
    if (answers.length === 0) return;
    if (!window.MeddigWiki || typeof MeddigWiki.submitDailyRarityBatch !== 'function') return;

    const targetGs = gsRef || gameState;
    if (targetGs && targetGs.batchSubmit && targetGs.batchSubmit.started) return;

    const bs = {
      started: true,
      attempts: 0,
      maxAttempts: 2,
      state: 'pending',
      message: 'Közösségi statisztika ellenőrzése...',
      retry: null,
      donePromise: null,
      resolveDone: null
    };
    if (targetGs) targetGs.batchSubmit = bs;

    const resetDonePromise = () => {
      bs.donePromise = new Promise((resolve) => {
        bs.resolveDone = resolve;
      });
    };
    const settleDone = (state) => {
      if (typeof bs.resolveDone === 'function') {
        const fn = bs.resolveDone;
        bs.resolveDone = null;
        fn(state);
      }
    };

    const updateState = (state, message) => {
      bs.state = state;
      bs.message = message;
      if (state === 'ok' || state === 'retry' || state === 'error') {
        settleDone(state);
      }
      if (currentView === 'summary' && (!targetGs || gameState === targetGs)) {
        syncBatchSubmitStatusDom(bs === (targetGs && targetGs.batchSubmit) ? targetGs : { batchSubmit: bs });
      }
    };

    const resetOrRemoveTurnstile = () => {
      if (targetGs && targetGs.turnstile) {
        targetGs.turnstile.token = null;
        targetGs.turnstile.obtainedAt = 0;
        let resetOk = false;
        try {
          if (window.turnstile && typeof window.turnstile.reset === 'function' && targetGs.turnstile.widgetId !== null) {
            window.turnstile.reset(targetGs.turnstile.widgetId);
            resetOk = true;
          }
        } catch (_) {}
        if (!resetOk) {
          removeTurnstileWidget();
        }
      } else {
        removeTurnstileWidget();
      }
    };

    const runAttempt = async () => {
      if (bs.attempts >= bs.maxAttempts) return;
      bs.attempts += 1;
      resetDonePromise();
      updateState('pending', 'Közösségi statisztika ellenőrzése...');

      const token = await acquireFreshTurnstileToken(targetGs, 15000);
      if (!token) {
        if (bs.attempts < bs.maxAttempts) {
          resetOrRemoveTurnstile();
          bs.retry = runAttempt;
          updateState('retry', 'A bot-ellenőrzés nem fejeződött be.');
        } else {
          removeTurnstileWidget();
          updateState('error', 'A közösségi statisztika most nem rögzült (helyi eredményed elmentve).');
        }
        return;
      }

      try {
        const res = await MeddigWiki.submitDailyRarityBatch({
          dayNum: puzzle.dayNum,
          turnstileToken: token,
          answers
        }, 5000);
        if (res && res.ok) {
          removeTurnstileWidget();
          if (typeof MeddigEngine.markDailyCommunitySubmitted === 'function') {
            MeddigEngine.markDailyCommunitySubmitted(puzzle.dayNum);
          }
          const liveSnap = (res.data && res.data.snapshot) || res.snapshot || null;
          if (liveSnap && liveSnap.ok && liveSnap.categories && targetGs) {
            targetGs.raritySnapshot = liveSnap;
            targetGs.communityStatus = 'live';
            targetGs.communityReason = null;
          }
          updateState('ok', 'Közösségi statisztika mentve.');
          if (
            liveSnap &&
            liveSnap.ok &&
            currentView === 'summary' &&
            targetGs &&
            gameState === targetGs
          ) {
            renderSummaryView(targetGs.mode, puzzle, targetGs.totalKm, targetGs.rounds, {
              snapshot: targetGs.raritySnapshot
            });
            syncBatchSubmitStatusDom(targetGs);
          }
        } else {
          try { console.warn('[MeddigTeso] submit-batch rejected:', res && res.status, res && res.error); } catch (_) {}
          const isTurnstileRetryable = Boolean(res && res.status === 403 && res.error === 'turnstile_failed');
          if (res && (res.retryable || isTurnstileRetryable) && bs.attempts < bs.maxAttempts) {
            resetOrRemoveTurnstile();
            const isOverloaded = res.status === 429 || res.status === 503;
            bs.retry = runAttempt;
            updateState(
              'retry',
              isTurnstileRetryable
                ? 'A bot-ellenőrzés sikertelen volt, megpróbálhatod újra.'
                : (isOverloaded
                  ? 'A közösségi szerver jelenleg túlterhelt, megpróbálhatod újra.'
                  : 'Átmeneti hiba a közösségi beküldéskor.')
            );
          } else {
            removeTurnstileWidget();
            const isOverloaded = Boolean(res && (res.status === 429 || res.status === 503));
            updateState(
              'error',
              isOverloaded
                ? 'A közösségi szerver jelenleg túlterhelt, a helyi eredményed biztonságban el van mentve.'
                : 'A közösségi statisztika most nem rögzült (helyi eredményed elmentve).'
            );
          }
        }
      } catch (_) {
        if (bs.attempts < bs.maxAttempts) {
          bs.retry = runAttempt;
          updateState('retry', 'Hálózati hiba a közösségi beküldéskor.');
        } else {
          removeTurnstileWidget();
          updateState('error', 'A közösségi statisztika most nem rögzült (helyi eredményed elmentve).');
        }
      }
    };

    bs.retry = runAttempt;
    runAttempt();
  }

  function completeGameToSummary() {
    const totalKm = gameState.totalKm;
    const status = MeddigMap.getStopStatusForKm(totalKm);
    const puzzle = gameState.puzzle;
    const roundsCopy = gameState.rounds.slice();
    const isLiveToday = Boolean(puzzle.dayNum && puzzle.dayNum === MeddigEngine.getDayNumber());
    const alreadySaved = Boolean(gameState.recordedInSession || (puzzle.dayNum && MeddigEngine.getDailyResult(puzzle.dayNum)));

    if ((gameState.mode === 'daily' || gameState.mode === 'archive') && puzzle.dayNum && !gameState.recordedInSession) {
      MeddigEngine.recordDailyResult(
        puzzle.dayNum,
        totalKm,
        gameState.rounds,
        status.milestoneName,
        isLiveToday,
        {
          isOfficial: puzzle.isOfficial === true,
          ...(isLiveToday && puzzle.isOfficial === true ? { communitySubmitted: false } : {})
        }
      );
      gameState.recordedInSession = true;
    }

    const shouldSubmitBatch = Boolean(
      !alreadySaved &&
      !(gameState.batchSubmit && gameState.batchSubmit.started) &&
      gameState.mode === 'daily' &&
      isLiveToday &&
      puzzle.isOfficial === true &&
      canUseTurnstile() &&
      buildBatchAnswersPayload(puzzle, roundsCopy).length > 0
    );

    MeddigAudio.playFinish(totalKm >= TARGET_KM);
    renderSummaryView(gameState.mode, puzzle, totalKm, gameState.rounds, {
      snapshot: gameState.raritySnapshot
    });

    if (shouldSubmitBatch) {
      triggerDailyBatchSubmission(puzzle, roundsCopy, gameState);
    } else if (gameState.batchSubmit) {
      syncBatchSubmitStatusDom(gameState);
    }
  }

  function openSummaryFromSaved(mode, puzzle, savedResult) {
    clearActiveEffects();
    const cats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];
    const rounds = (savedResult.rounds || []).map((r, idx) => ({
      ...r,
      isWiki: Boolean(r.isWiki),
      isAi: Boolean(r.isAi),
      aiProvider: r.aiProvider || null,
      aiModel: r.aiModel || null,
      aiCached: Boolean(r.aiCached),
      wikiViews: typeof r.wikiViews === 'number' ? r.wikiViews : null,
      wikiExtract: r.wikiExtract || '',
      wikiUrl: r.wikiUrl || '',
      constraint: null,
      lastRejected: r.tier === 0 ? (r.userInput || '') : ''
    }));
    renderSummaryView(mode, puzzle, savedResult.totalKm, rounds, { savedMeta: savedResult });

    const canRecoverCommunitySubmit = Boolean(
      puzzle &&
      puzzle.dayNum &&
      savedResult &&
      savedResult.isOfficial === true &&
      savedResult.communitySubmitted === false &&
      puzzle.dayNum === MeddigEngine.getDayNumber() &&
      canUseTurnstile() &&
      buildBatchAnswersPayload(puzzle, rounds).length > 0
    );
    if (canRecoverCommunitySubmit) {
      gameState = {
        mode,
        puzzle,
        totalKm: savedResult.totalKm,
        rounds,
        wasAlreadySaved: false,
        recordedInSession: true,
        raritySnapshot: null,
        communityStatus: 'none',
        communityReason: null,
        turnstile: null,
        batchSubmit: null
      };
      triggerDailyBatchSubmission(puzzle, rounds, gameState);
    } else {
      removeTurnstileWidget();
    }

    if (
      puzzle &&
      puzzle.dayNum &&
      savedResult &&
      savedResult.isOfficial === true &&
      savedResult.isFinalized !== true &&
      puzzle.dayNum < MeddigEngine.getDayNumber()
    ) {
      reconcileFinalizedDay(puzzle.dayNum).then((res) => {
        if (res && res.updated && currentView === 'summary') {
          const refreshed = res.record;
          const rRounds = (refreshed.rounds || []).map((r, idx) => ({
            ...r,
            isWiki: Boolean(r.isWiki),
            isAi: Boolean(r.isAi),
            aiProvider: r.aiProvider || null,
            aiModel: r.aiModel || null,
            aiCached: Boolean(r.aiCached),
            wikiViews: typeof r.wikiViews === 'number' ? r.wikiViews : null,
            wikiExtract: r.wikiExtract || '',
            wikiUrl: r.wikiUrl || '',
            constraint: null,
            lastRejected: r.tier === 0 ? (r.userInput || '') : ''
          }));
          renderSummaryView(mode, puzzle, refreshed.totalKm, rRounds, {
            savedMeta: refreshed,
            snapshot: res.finalPayload
          });
        }
      }).catch(() => {});
    }
  }

  function formatCountdownToMidnight() {
    const diffSec = Math.max(0, Math.floor(MeddigEngine.getMsUntilNextBudapestMidnight(new Date()) / 1000));
    const h = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const s = String(diffSec % 60).padStart(2, '0');
    return 'Új napi: ' + h + ':' + m + ':' + s;
  }

  function renderSummaryView(mode, puzzle, totalKm, rounds, options) {
    clearActiveEffects();
    setCurrentView('summary');

    const opts = options && typeof options === 'object' ? options : {};
    const savedMeta = opts.savedMeta || (puzzle && puzzle.dayNum ? MeddigEngine.getDailyResult(puzzle.dayNum) : null);
    const snapshot = opts.snapshot || (gameState && gameState.raritySnapshot) || null;
    const snapCats = (snapshot && snapshot.categories) ? snapshot.categories : null;

    const todayDay = MeddigEngine.getDayNumber();
    const isLiveToday = Boolean(puzzle.dayNum && puzzle.dayNum === todayDay);

    const isUnofficialSummary = Boolean(puzzle && puzzle.dayNum && puzzle.isOfficial === false);
    const unofficialPillSuffix = isUnofficialSummary ? ' · Nem hivatalos' : '';
    if (mode === 'practice' || !puzzle.dayNum) {
      setModePill('Gyakorló');
    } else if (isLiveToday) {
      setModePill(puzzle.dayNum + '. nap' + unofficialPillSuffix);
    } else {
      setModePill('Archív · ' + puzzle.dayNum + '. nap' + unofficialPillSuffix);
    }

    const status = MeddigMap.getStopStatusForKm(totalKm);
    const wonSopron = totalKm >= TARGET_KM;
    const destHeadlineHtml = wonSopron
      ? MeddigIcons.icon('flag') + ' Sopron!'
      : MeddigIcons.icon('pin') + ' ' + escapeHtml(status.milestoneName);

    const customDict = MeddigEngine.getCustomDict();
    const puzzleCats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];

    const roundsHtml = rounds.map((r, idx) => {
      const rejectedWord = r.tier === 0 ? (r.lastRejected || r.userInput || '') : '';
      let actionHtml = '';
      if (rejectedWord) {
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

      const wikiTitleStr = (r.wikiLang === 'en' ? 'Wikipédia (EN)' : 'Wikipédia') +
        (r.wikiViews ? ' · ~' + Number(r.wikiViews).toLocaleString('hu-HU') + ' havi néző' : '');
      const wikiSummaryTag = r.isWiki
        ? '<span class="wiki-badge" title="' + escapeHtml(wikiTitleStr) + '">' + MeddigIcons.icon('wiki') + ' Wiki</span>'
        : '';
      const aiSummaryTag = (!r.isWiki && r.isAi)
        ? '<span class="ai-badge" title="' + escapeHtml(formatAiProviderLabel(r.aiProvider, r.aiCached) + (r.aiModel ? ' · ' + r.aiModel : '')) + '">' +
          MeddigIcons.icon('sparkle') + ' AI' +
          '</span>'
        : '';
      const catDataForRarest = snapCats && Object.prototype.hasOwnProperty.call(snapCats, r.catId)
        ? snapCats[r.catId]
        : null;
      const rarestItem = getRarestAnswerForCategory(puzzleCats[idx], catDataForRarest);
      const rarestHtml = rarestItem
        ? '<div class="round-rarest-line">Nap legritkábbja: <strong>' + escapeHtml(rarestItem.label) + '</strong> (' + escapeHtml(MeddigEngine.formatHuDecimal(rarestItem.pct)) + '%)</div>'
        : '';

      return (
        '<div class="round-row" data-tier="' + r.tier + '" style="--stagger-idx:' + idx + '">' +
          '<div class="round-row-main">' +
            '<span class="round-row-media" aria-hidden="true">' + MeddigIcons.vehicleImg(r.tier, 'round-row-art') + '</span>' +
            '<div class="round-row-body">' +
              '<div class="round-row-prompt">' + (idx + 1) + '. ' + escapeHtml(r.prompt) + '</div>' +
              '<div class="round-row-answer">' +
                (r.tier > 0
                  ? '<span>' + escapeHtml(r.answer || '') + '</span>' +
                    (r.isCustom ? '<span class="custom-tag">Saját</span>' : '') +
                    wikiSummaryTag +
                    aiSummaryTag
                  : (rejectedWord
                    ? '<span>' + escapeHtml(rejectedWord) + '</span>' + actionHtml
                    : '<span class="round-row-empty">—</span>')) +
              '</div>' +
              rarestHtml +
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
        ? 'Archív · ' + puzzle.dayNum + '. nap (' + escapeHtml(puzzle.dateLabel) + ')'
        : '');

    const summaryVehicleTier = wonSopron
      ? 'trophy'
      : getLastPositiveVehicleTier(rounds);

    mainView.innerHTML =
      '<section class="view-summary" data-side-tab="rounds">' +
        '<div class="summary-hero' + (wonSopron ? ' is-victory' : '') + '">' +
          '<div class="summary-hero-top">' +
            (wonSopron ? MeddigIcons.trophyImg('summary-trophy-art') : '') +
            '<div class="summary-hero-headings">' +
              '<div class="summary-title-row">' +
                '<h1 class="summary-destination">' + destHeadlineHtml + '</h1>' +
                '<div class="summary-badge"><span class="summary-km-num">' + totalKm + '</span> / 1200 km</div>' +
                (!wonSopron
                  ? '<span class="summary-rem-tag">-' + (TARGET_KM - totalKm) + ' km Sopronig</span>'
                  : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="summary-actions">' +
            '<button type="button" class="btn btn-primary btn-sheen" id="btn-share">' + MeddigIcons.icon('share') + ' Megosztás</button>' +
            '<button type="button" class="btn btn-secondary" id="btn-share-card">' + MeddigIcons.icon('map') + ' Haladás képen</button>' +
            (puzzle.dayNum && puzzle.isOfficial !== false
              ? '<button type="button" class="btn btn-secondary" id="btn-community-votes">' + MeddigIcons.icon('sparkle') + ' Szavazatok</button>'
              : '') +
            '<button type="button" class="btn btn-secondary" id="btn-play-practice">' + MeddigIcons.icon('route') + ' Gyakorló</button>' +
            '<button type="button" class="btn btn-text" id="btn-summary-archive">' + MeddigIcons.icon('map') + ' Archívum</button>' +
            renderDonationLinkHtml('btn btn-ghost btn-donation-link') +
          '</div>' +
          (countdownText
            ? '<p class="countdown-note" id="midnight-countdown">' + escapeHtml(countdownText) + '</p>'
            : '') +
          (savedMeta && savedMeta.isFinalized && typeof savedMeta.provisionalKm === 'number'
            ? '<p class="summary-final-note">Végleges: <strong>' + (typeof savedMeta.finalKm === 'number' ? savedMeta.finalKm : totalKm) + ' km</strong> (ideiglenesen ' + savedMeta.provisionalKm + ' km volt)</p>'
            : (isLiveToday && puzzle.isOfficial === true
              ? '<p class="summary-provisional-note">Éjfél után véglegesedik (ideiglenes pontszám).</p>'
              : '')) +
          '<div id="turnstile-batch-mount" class="turnstile-batch-mount"></div>' +
          '<p id="batch-submit-status" class="batch-submit-status" role="status" aria-live="polite" hidden></p>' +
          (isLiveToday && puzzle.isOfficial === true && gameState && gameState.communityStatus === 'unavailable'
            ? buildCommunityFallbackBannerHtml(gameState)
            : '') +
          (isUnofficialSummary
            ? '<p class="unofficial-notice" role="status">' + MeddigIcons.icon('warning') + ' <span>Nem hivatalos, helyben számolt napi rejtvény: közösségi ritkasági adat nem került beküldésre.</span></p>'
            : '') +
        '</div>' +

        '<div class="summary-map-wrap">' +
          renderMap3DShellHtml({
            idPrefix: 'summary',
            km: totalKm,
            mode: 'overview',
            isStatic: false,
            locSubText: totalKm + ' / 1200 km'
          }) +
        '</div>' +

        '<div class="summary-side-panel">' +
          '<div class="summary-tabs" role="tablist" aria-label="Részletek">' +
            '<button type="button" class="summary-tab-btn is-active" data-side-tab="rounds" role="tab" aria-selected="true">8 kör</button>' +
            '<button type="button" class="summary-tab-btn" data-side-tab="gems" role="tab" aria-selected="false">Ritka tippek</button>' +
          '</div>' +
          '<div class="summary-tab-body">' +
            '<div class="rounds-list" aria-label="Fordulók részletei">' +
              roundsHtml +
              (rounds.some(r => r.isWiki || r.isWikiTopic)
                ? '<p class="wiki-attribution summary-wiki-attr">Forrás: Wikipédia (CC BY-SA 4.0) · Wikidata (CC0)</p>'
                : '') +
            '</div>' +
            '<div class="gems-card">' +
              '<h3>' + MeddigIcons.icon('crown') + ' Ritka +220 km-es tippek</h3>' +
              '<ul class="gems-list">' + gemsHtml + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    const summaryRoot = mainView.querySelector('.view-summary');
    mountMap3DIn(mainView.querySelector('.summary-map-wrap'), {
      km: totalKm,
      vehicleTier: summaryVehicleTier,
      mode: 'overview',
      interactive: true,
      cooperativeTouch: true,
      persistMode: false,
      fixedLocSub: true
    });

    mainView.querySelectorAll('.summary-tabs .summary-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const tab = btn.getAttribute('data-side-tab') || 'rounds';
        if (summaryRoot) summaryRoot.setAttribute('data-side-tab', tab);
        mainView.querySelectorAll('.summary-tabs .summary-tab-btn').forEach((b) => {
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

    const btnShareCard = document.getElementById('btn-share-card');
    if (btnShareCard) {
      btnShareCard.addEventListener('click', async () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        const modeLabel = puzzle.dayNum ? (puzzle.dayNum + '. nap') : 'Gyakorló';
        const mapCanvasEl = mainView.querySelector('.summary-map-wrap canvas');
        btnShareCard.disabled = true;
        try {
          await shareProgressCard(modeLabel, totalKm, status.milestoneName, rounds, mapCanvasEl);
        } finally {
          btnShareCard.disabled = false;
        }
      });
    }

    const btnCommunityVotes = document.getElementById('btn-community-votes');
    if (btnCommunityVotes && puzzle.dayNum) {
      btnCommunityVotes.addEventListener('click', () => {
        MeddigAudio.unlock();
        MeddigAudio.playUiClick();
        openCommunityVotesModal(puzzle, rounds);
      });
    }

    document.getElementById('btn-play-practice').addEventListener('click', async () => {
      const btnPractice = document.getElementById('btn-play-practice');
      if (btnPractice) btnPractice.disabled = true;
      try {
        await ensurePracticeDataLoaded();
        fetchExternalDailyData();
      } finally {
        if (btnPractice) btnPractice.disabled = false;
      }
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
        if (currentView === 'play' && activeMap3D && typeof activeMap3D.setPaused === 'function') {
          const hidePlayMap = curW <= 767;
          activeMap3D.setPaused(hidePlayMap);
          if (!hidePlayMap && typeof activeMap3D.resize === 'function') {
            setTimeout(() => {
              if (activeMap3D && typeof activeMap3D.resize === 'function') {
                activeMap3D.resize();
              }
            }, 120);
          }
        } else if (wasKeyboardOpen && activeMap3D) {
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

    const dictWordCount = MeddigEngine.getTotalCustomWordCount();
    const dictBtnLabel = dictWordCount > 0 ? ('Saját szótáram (' + dictWordCount + ')') : 'Saját szótáram';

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
        '<button type="button" class="btn btn-ghost btn-settings-rules" id="setting-test-sound">' +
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
      '<button type="button" class="btn btn-ghost btn-settings-rules" id="setting-open-stats">Statisztika</button>' +
      (deferredInstallPrompt
        ? '<button type="button" class="btn btn-primary btn-settings-rules" id="setting-install-pwa">Alkalmazás telepítése</button>'
        : (isIosNonStandalone()
          ? '<div class="settings-pwa-hint">Telepítés iPhone/iPad-re: Megosztás gomb -> Főképernyőhöz adás</div>'
          : '')) +
      '<button type="button" class="btn btn-ghost btn-settings-rules" id="setting-open-custom-dict">' + MeddigIcons.icon('wiki') + ' ' + escapeHtml(dictBtnLabel) + '</button>' +
      '<button type="button" class="btn btn-ghost btn-settings-rules" id="setting-open-rules">Szabályok &amp; járműszintek megtekintése</button>' +
      '<button type="button" class="btn btn-ghost btn-settings-rules" id="setting-open-legal">' + MeddigIcons.icon('shield') + ' Adatvédelem, Felelősségkizárás &amp; Impresszum</button>' +
      '<div class="settings-version-foot" id="settings-version-foot">' +
        '<div>0 süti · Wikipédia (CC BY-SA 4.0) · Wikidata (CC0)</div>' +
        '<div>Verzió: <code>' + escapeHtml(APP_VERSION_INFO.label) + '</code>' + (APP_VERSION_INFO.buildTime ? ' · Frissítve: ' + escapeHtml(APP_VERSION_INFO.buildTime) : '') + '</div>' +
        renderDonationLinkHtml('legal-micro-link') +
      '</div>';

    openModal('Beállítások', html);

    const installBtn = document.getElementById('setting-install-pwa');
    if (installBtn && deferredInstallPrompt) {
      installBtn.addEventListener('click', async () => {
        const promptEv = deferredInstallPrompt;
        deferredInstallPrompt = null;
        installBtn.disabled = true;
        try {
          promptEv.prompt();
          await promptEv.userChoice;
        } catch (_) {}
        installBtn.remove();
      });
    }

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
          showToast('A böngésző blokkolja a hangkimenetet, ellenőrizd a némítást!');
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

    const statsBtn = document.getElementById('setting-open-stats');
    if (statsBtn) {
      statsBtn.addEventListener('click', openStatsModal);
    }

    const dictBtn = document.getElementById('setting-open-custom-dict');
    if (dictBtn) {
      dictBtn.addEventListener('click', openCustomDictModal);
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
          '<h3>Impresszum (hobbi, nem kereskedelmi projekt)</h3>' +
          '<ul class="rules-list">' +
            '<li>Projekt: ' + escapeHtml(OPERATOR_INFO.project) + ' (reklámmentes, szabadidős és nyílt forráskódú webes játék).</li>' +
            '<li>Üzemeltető / Fejlesztő: ' + escapeHtml(OPERATOR_INFO.maintainer) + '</li>' +
            '<li>Forráskód és kapcsolat: <a class="wiki-link" href="' + escapeHtml(OPERATOR_INFO.repoUrl) + '" target="_blank" rel="noopener noreferrer">GitHub repository →</a> · <a class="wiki-link" href="mailto:' + escapeHtml(OPERATOR_INFO.contactEmail) + '">' + escapeHtml(OPERATOR_INFO.contactEmail) + '</a></li>' +
            '<li>Tárhelyszolgáltató: ' + escapeHtml(OPERATOR_INFO.hostProvider) + '</li>' +
            '<li>Verzió: <code>' + escapeHtml(APP_VERSION_INFO.label) + '</code>' + (APP_VERSION_INFO.buildTime ? ' (build: ' + escapeHtml(APP_VERSION_INFO.buildTime) + ')' : '') + '</li>' +
            '<li>Önkéntes támogatás: az esetleges támogatói link kizárólag önkéntes hozzájárulás, nem minősül ellenérték fejében nyújtott szolgáltatásnak, és külső követőkódot nem tartalmaz.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-section">' +
          '<h3>Felelősségkizárás</h3>' +
          '<ul class="rules-list">' +
            '<li>A játék ingyenes, nem kereskedelmi hobbi projekt, amely „jelenlegi állapotában” (AS IS), mindenféle kifejezett vagy hallgatólagos garancia, szavatosság vagy rendelkezésre állási ígéret nélkül érhető el. A fejlesztő a jogszabályok által megengedett legteljesebb mértékig kizár minden felelősséget a használatból, elérhetetlenségből, hibás működésből vagy helyi adatvesztésből (pl. <code>localStorage</code> törlődése) eredő károkért.</li>' +
            '<li>A kérdések, kategóriák, szótárak, válaszértékelések, ritkasági becslések, valamint a Wikipédiáról, Wikidatáról és AI-ból érkező találatok kizárólag szórakoztatási célt szolgálnak; pontosságukért, teljességükért és az esetleges téves elfogadásokért vagy elutasításokért a fejlesztő nem vállal felelősséget.</li>' +
            '<li>A fejlesztő nem használ sütiket és nem gyűjt személyes analitikai adatokat; a kiszolgálásban vagy lekérdezésekben részt vevő harmadik felek (Cloudflare, Cloudflare Web Analytics, Turnstile, Wikimedia, illetve a böngésző vagy internetszolgáltató) technikai hálózati naplóiért és adatkezeléséért nem vállal felelősséget.</li>' +
            '<li>Tartalmi, jogi vagy adatvédelmi észrevétel esetén írj a <a class="wiki-link" href="mailto:' + escapeHtml(OPERATOR_INFO.contactEmail) + '">' + escapeHtml(OPERATOR_INFO.contactEmail) + '</a> címre.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-section">' +
          '<h3>Adatkezelés és ePrivacy</h3>' +
          '<ul class="rules-list">' +
            '<li>Az oldal nem használ sütiket (0 cookie), reklám- vagy marketing követőkódot, így az ePrivacy 5. cikk (3) bekezdése alapján nincs szükség cookie-bannerre. A Cloudflare webes verzió kizárólag a sütimentes, aggregált Cloudflare Web Analytics mérést használja személyes azonosítók nélkül (az offline egyfájlos build ezt nem tartalmazza).</li>' +
            '<li>A játékállás, archívum, statisztika, saját szótár és beállítások kizárólag a saját eszközödön (<code>localStorage</code>) tárolódnak.</li>' +
            '<li>A napi menet érvényes, ellenőrzött válaszai egyetlen kötegelt kérésben kizárólag anonim aggregált darabszámokat növelnek az EU-ban (<code>jurisdiction: eu</code>), IP-cím és személyes azonosító nélkül. Az éjfél utáni véglegesített pillanatkép (<code>daily_final</code>) és az összesített kategória-előzmények (<code>category_history</code>) csak anonim darabszámokat tartalmaznak; az ismeretlen (pl. Wikipédia-alapú) kulcsok egy nem nyilvános ellenőrzési táblába kerülnek.</li>' +
            '<li>Visszaélés elleni védelemhez az IP-címet átmenetileg, titkos sóval képzett HMAC-SHA-256 hash-ként kezeljük a memóriában, nem tároljuk és nem naplózzuk. A napi beküldést az utolsó forduló elején lustán betöltött Cloudflare Turnstile védi, amelyet a Cloudflare, Inc. adatfeldolgozóként üzemeltet.</li>' +
            '<li>Cloudflare-en az élő Wikipédia- és Wikidata-lekérdezések EU-s szerveroldali proxyn futnak (a játékos IP-címe nem kerül át a Wikimediához). Az opcionális <code>/api/validate</code> AI-ellenőrzés csak a válaszszöveget és a kategória nevét továbbítja személyes adat nélkül. A Beállításokban bármikor bekapcsolható a „Csak helyi szótár (100% offline)” mód.</li>' +
          '</ul>' +
        '</div>' +
        '<div class="legal-section">' +
          '<h3>Licenc és források</h3>' +
          '<ul class="rules-list">' +
            '<li>Forráskód: MIT licenc.</li>' +
            '<li>Enciklopédiai tartalmak: <a class="wiki-link" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Wikipédia (CC BY-SA 4.0)</a> · <a class="wiki-link" href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">Wikidata (CC0)</a>.</li>' +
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
        yesterdayFinalNotice = null;
        finalCheckAttempted.clear();
        manualTheme = false;
        applyTheme('dark');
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

  async function openCommunityVotesModal(puzzle, rounds) {
    if (!puzzle || !puzzle.dayNum) return;
    const dayNum = puzzle.dayNum;
    const cats = Array.isArray(puzzle.categories) ? puzzle.categories : [];
    const safeRounds = Array.isArray(rounds) ? rounds : [];
    const activeBatch = (
      gameState &&
      gameState.puzzle &&
      gameState.puzzle.dayNum === dayNum &&
      gameState.batchSubmit
    ) ? gameState.batchSubmit : null;

    openModal(
      'Közösségi szavazatok · #' + dayNum,
      '<div class="votes-modal-content" id="community-votes-body">' +
        '<p class="votes-status-note">' +
          (activeBatch && activeBatch.state === 'pending'
            ? 'Közösségi szavazat mentése és betöltése...'
            : 'Közösségi válaszok betöltése...') +
        '</p>' +
      '</div>'
    );

    if (activeBatch && activeBatch.state === 'pending' && activeBatch.donePromise) {
      await Promise.race([
        activeBatch.donePromise,
        new Promise((resolve) => setTimeout(resolve, 4000))
      ]);
    }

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
          'Offline vagy helyi módban a saját mai válaszaid és a becsült ritkaság látszik.' +
        '</p>' +
        cardsHtml;
    };

    const synthesizeFromLiveSnapshot = () => {
      if (
        !gameState ||
        !gameState.puzzle ||
        gameState.puzzle.dayNum !== dayNum ||
        gameState.communityStatus !== 'live' ||
        !gameState.raritySnapshot ||
        !gameState.raritySnapshot.categories
      ) {
        return null;
      }
      const snapCats = gameState.raritySnapshot.categories;
      const totals = [];
      const answers = [];
      for (const cat of cats) {
        const bucket = cat && snapCats[cat.id];
        if (!bucket) continue;
        const total = Number(bucket.total) || 0;
        if (total > 0) {
          totals.push({ category_id: cat.id, total_submissions: total });
        }
        const counts = bucket.counts || {};
        const labels = bucket.labels || {};
        const rows = Object.keys(counts).map((key) => ({
          category_id: cat.id,
          canonical_key: key,
          display_label: labels[key] || key,
          hits: Number(counts[key]) || 0
        }));
        rows.sort((a, b) => b.hits - a.hits);
        for (const row of rows.slice(0, 6)) answers.push(row);
      }
      return { ok: true, dayNum, totals, answers };
    };

    const renderStatsData = (data) => {
      const container = document.getElementById('community-votes-body');
      if (!container) return;
      if (!data || !data.ok) {
        const liveSynth = synthesizeFromLiveSnapshot();
        if (liveSynth) {
          renderStatsData(liveSynth);
          return;
        }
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

      const currentBatch = (
        gameState &&
        gameState.puzzle &&
        gameState.puzzle.dayNum === dayNum &&
        gameState.batchSubmit
      ) ? gameState.batchSubmit : null;
      const unsentNoticeHtml = (currentBatch && (currentBatch.state === 'retry' || currentBatch.state === 'error'))
        ? '<p class="votes-status-note">' +
            '<span>A saját mai szavazatod még nem rögzült (' + escapeHtml(currentBatch.message || 'átmeneti hiba') + ').</span>' +
            (typeof currentBatch.retry === 'function' && currentBatch.state === 'retry'
              ? ' <button type="button" class="btn-batch-retry" id="btn-votes-modal-retry">Újrapróbálás</button>'
              : '') +
          '</p>'
        : '';

      container.innerHTML =
        unsentNoticeHtml +
        '<p class="votes-status-note">Anonim, sütimentes közösségi bontás az EU D1 adatbázisból (legnépszerűbb válaszok kategóriánként).</p>' +
        cardsHtml;

      const btnModalRetry = document.getElementById('btn-votes-modal-retry');
      if (btnModalRetry && currentBatch && typeof currentBatch.retry === 'function') {
        btnModalRetry.addEventListener('click', () => {
          btnModalRetry.disabled = true;
          currentBatch.retry();
          setTimeout(() => {
            if (modalBackdrop.classList.contains('is-open') && modalTitle.textContent === 'Közösségi szavazatok · #' + dayNum) {
              openCommunityVotesModal(puzzle, rounds);
            }
          }, 150);
        });
      }
    };

    if (!window.MeddigWiki || typeof MeddigWiki.fetchDailyRarityStats !== 'function') {
      const liveSynth = synthesizeFromLiveSnapshot();
      if (liveSynth) renderStatsData(liveSynth);
      else renderFallback();
      return;
    }

    MeddigWiki.fetchDailyRarityStats(dayNum, 3000).then((data) => {
      renderStatsData(data);
    }).catch(() => {
      const liveSynth = synthesizeFromLiveSnapshot();
      if (liveSynth) renderStatsData(liveSynth);
      else renderFallback();
    });
  }

  function openArchiveModal() {
    const todayDay = MeddigEngine.getDayNumber();
    const history = MeddigEngine.getDailyHistory();

    if (todayDay <= 1) {
      openModal(
        'Archívum',
        '<p>Még nincs korábbi napi menet. Holnap jelenik meg az első archív nap!</p>',
        'archive'
      );
      return;
    }

    const yDay = todayDay - 1;
    const ySaved = yDay >= 1 ? history[String(yDay)] : null;
    if (ySaved && ySaved.isOfficial === true && ySaved.isFinalized !== true && !finalCheckAttempted.has(yDay)) {
      reconcileFinalizedDay(yDay).then((res) => {
        if (res && res.updated && modalBackdrop.classList.contains('is-open') && modalTitle.textContent === 'Archívum') {
          yesterdayFinalNotice = { dayNum: yDay, finalKm: res.finalKm, provisionalKm: res.provisionalKm };
          openArchiveModal();
        }
      }).catch(() => {});
    }

    const items = [];
    for (let d = todayDay - 1; d >= 1; d--) {
      const saved = history[String(d)] || null;
      const dateStr = MeddigEngine.formatHuDate(MeddigEngine.getDateFromDayNumber(d));
      const finalBadge = saved && saved.isFinalized ? ' · végleges' : '';
      items.push(
        '<button type="button" class="archive-item' + (saved ? ' is-done' : '') + '" data-day="' + d + '">' +
          '<div>#' + d + ' · ' + escapeHtml(dateStr) + '</div>' +
          '<div style="font-size:12.5px;color:var(--text-muted)">' +
            (saved
              ? '<strong style="color:var(--text)">' + saved.totalKm + ' km</strong> · ' + escapeHtml(saved.stopName) + finalBadge
              : 'Még nem játszottad →') +
          '</div>' +
        '</button>'
      );
    }

    openModal('Archívum', '<div class="archive-grid">' + items.join('') + '</div>', 'archive');

    modalBody.querySelectorAll('.archive-item').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        MeddigAudio.unlock();
        btn.disabled = true;
        const d = Number(btn.getAttribute('data-day'));
        let puzzle = null;
        try {
          puzzle = await loadDailyPuzzleSafe(d);
        } finally {
          btn.disabled = false;
        }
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

    const yDay = MeddigEngine.getDayNumber() - 1;
    const ySaved = yDay >= 1 ? MeddigEngine.getDailyResult(yDay) : null;
    if (ySaved && ySaved.isOfficial === true && ySaved.isFinalized !== true && !finalCheckAttempted.has(yDay)) {
      reconcileFinalizedDay(yDay).then((res) => {
        if (res && res.updated && modalBackdrop.classList.contains('is-open') && modalTitle.textContent === 'Statisztika') {
          yesterdayFinalNotice = { dayNum: yDay, finalKm: res.finalKm, provisionalKm: res.provisionalKm };
          openStatsModal();
        }
      }).catch(() => {});
    }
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
    const hasCustomEntries = Object.keys(MeddigEngine.getCustomDict()).length > 0;
    const hasCategories = Array.isArray(window.MEDDIG_CATEGORIES) && window.MEDDIG_CATEGORIES.length > 0;
    if (hasCustomEntries && !hasCategories) {
      ensurePracticeDataLoaded().then((ok) => {
        if (ok && modalBackdrop.classList.contains('is-open') && modalTitle.textContent === 'Saját szótáram') {
          renderCustomDictModalBody();
        }
      });
    }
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
          '<span><strong>' + escapeHtml(info.name) + '</strong>: +' + info.km + ' km (' + escapeHtml(rangeStr) + ')</span>' +
        '</li>'
      );
    }).join('');

    const stopsHtml = MeddigMap.STOPS.map((s) => (
      '<li><strong>' + escapeHtml(s.name) + '</strong> · ' + s.km + ' km</li>'
    )).join('');

    const totalCatCount = (window.MEDDIG_CATEGORIES || []).length || 665;
    const html =
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Játékmenet</h3>' +
        '<ul class="rules-list">' +
          '<li>' + totalCatCount + ' kategória, 8 forduló: naponta 5–6 mindennapi/játékos, 1–2 könnyű magyar és 0–1 könnyű kvízkérdés, 20 napos ismétlődésmentes rotációval.</li>' +
          '<li>Időmérés: 3 mp olvasási idő (ekkor még nem lehet írni), majd 25 mp aktív idő.</li>' +
          '<li>Válaszelfogadás: ékezet-, elgépelés-, egybeírás- és toldaléktűrő. Ha nincs a helyi szótárban, a játék a magyar és angol Wikipédián, a Wikidatán, valamint opcionálisan AI-val ellenőrzi. A ritkaság dönt a járműről.</li>' +
          '<li>Saját szótár: a fel nem ismert válaszodat egy kattintással felveheted (3. szintű Személyvonat érték).</li>' +
        '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Gyorsasági szorzók</h3>' +
        '<ul class="rules-list">' +
          '<li>' + MeddigIcons.icon('bolt') + ' Villámgyors (0–5 mp): <strong>×1,3</strong></li>' +
          '<li>' + MeddigIcons.icon('wind') + ' Gyors (5–12 mp): <strong>×1,15</strong></li>' +
          '<li>' + MeddigIcons.icon('clock') + ' Normál (12–20 mp): <strong>×1,0</strong></li>' +
          '<li>' + MeddigIcons.icon('snail') + ' Lassú (20–25 mp): <strong>×0,9</strong></li>' +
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

  function ensurePracticeDataLoaded() {
    if (Array.isArray(window.MEDDIG_CATEGORIES) && window.MEDDIG_CATEGORIES.length > 0) {
      return Promise.resolve(true);
    }
    if (practiceDataPromise) return practiceDataPromise;
    const meta = typeof document !== 'undefined' && document.querySelector
      ? document.querySelector('meta[name="meddig-practice-bundle"]')
      : null;
    const src = meta ? String(meta.getAttribute('content') || '').trim() : '';
    if (!src) {
      return Promise.resolve(false);
    }
    practiceDataPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => {
        resolve(Array.isArray(window.MEDDIG_CATEGORIES) && window.MEDDIG_CATEGORIES.length > 0);
      };
      script.onerror = () => {
        practiceDataPromise = null;
        if (script.parentNode) script.parentNode.removeChild(script);
        resolve(false);
      };
      document.head.appendChild(script);
    });
    return practiceDataPromise;
  }

  async function loadDailyPuzzleSafe(dayNum) {
    const d = Math.max(1, Math.floor(Number(dayNum) || MeddigEngine.getDayNumber()));
    const cachedOfficial = typeof MeddigEngine.getOfficialDailyPuzzle === 'function'
      ? MeddigEngine.getOfficialDailyPuzzle(d)
      : null;
    if (cachedOfficial && cachedOfficial.isOfficial === true) {
      return cachedOfficial;
    }
    let puzzle = null;
    if (typeof MeddigEngine.loadOfficialDailyPuzzle === 'function') {
      if (todayOfficialLoadPromise && todayOfficialLoadDay === d) {
        puzzle = await todayOfficialLoadPromise;
      } else {
        puzzle = await MeddigEngine.loadOfficialDailyPuzzle(d, { noLocalFallback: true });
      }
    }
    if (puzzle && puzzle.isOfficial === true) {
      return puzzle;
    }
    await ensurePracticeDataLoaded();
    fetchExternalDailyData();
    return MeddigEngine.getDailyPuzzle(d);
  }

  function prefetchTodayOfficialPuzzle() {
    if (typeof MeddigEngine.loadOfficialDailyPuzzle !== 'function') return;
    const day = MeddigEngine.getDayNumber();
    todayOfficialLoadDay = day;
    todayOfficialLoadPromise = MeddigEngine.loadOfficialDailyPuzzle(day, { noLocalFallback: true }).catch(() => null);
  }

  function fetchExternalDailyData() {
    if (externalDailyFetched) return;
    if (
      window.MEDDIG_BUNDLED_DAILY &&
      typeof window.MEDDIG_BUNDLED_DAILY === 'object'
    ) {
      externalDailyFetched = true;
      return;
    }
    if (typeof fetch !== 'function') return;
    if (window.location && window.location.protocol === 'file:') return;
    externalDailyFetched = true;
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
    syncVersionBadge();
    MeddigAudio.init();
    syncMuteButton();
    syncWikiButton();
    updateCustomDictBadge();

    btnHome.addEventListener('click', () => {
      if (currentView === 'home') return;
      renderHome();
      if (document.activeElement === btnHome) {
        btnHome.blur();
      }
    });

    btnArchive.addEventListener('click', openArchiveModal);
    btnStats.addEventListener('click', openStatsModal);
    if (btnCustomDict) {
      btnCustomDict.addEventListener('click', openCustomDictModal);
    }
    btnRules.addEventListener('click', openRulesModal);
    if (btnLegal) {
      btnLegal.addEventListener('click', openLegalModal);
    }
    if (btnSettings) {
      btnSettings.addEventListener('click', openSettingsModal);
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

    if (btnMobileStats) {
      btnMobileStats.addEventListener('click', openStatsModal);
    }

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
        if (currentView === 'home') return;
        renderHome();
        if (document.activeElement === navBtnHome) {
          navBtnHome.blur();
        }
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

    if (btnTheme) {
      btnTheme.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        manualTheme = true;
        MeddigEngine.SafeStorage.setItem(MeddigEngine.KEYS.THEME, next);
        applyTheme(next);
      });
    }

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
    checkYesterdayFinalizedOnStartup();
    initPwaSupport();
    renderHome();
    prefetchTodayOfficialPuzzle();
  }

  let deferredInstallPrompt = null;

  function isIosNonStandalone() {
    try {
      const ua = (navigator && navigator.userAgent) || '';
      const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
      const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || Boolean(navigator.standalone);
      return isIos && !isStandalone;
    } catch (_) {
      return false;
    }
  }

  function initPwaSupport() {
    try {
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
      });
      window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        showToast('A Meddig, tesó? telepítve lett!');
      });
      const proto = window.location && window.location.protocol;
      const host = (window.location && window.location.hostname) || '';
      const canRegister =
        proto === 'https:' ||
        host === 'localhost' ||
        host === '127.0.0.1';
      if (canRegister && 'serviceWorker' in navigator && typeof navigator.serviceWorker.register === 'function') {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
      }
    } catch (_) {}
  }

  function launchCelebration(kind) {
    try {
      if (typeof document === 'undefined' || !document.body) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (typeof requestAnimationFrame !== 'function') return;

      const isSopron = kind === 'sopron';
      const durationMs = isSopron ? 1800 : 950;
      const count = isSopron ? 64 : 30;
      const palette = isSopron
        ? ['#8ac926', '#ffd166', '#ff595e', '#4cc9f0', '#ffffff']
        : ['#ffd166', '#f4a261', '#fff3b0', '#8ac926'];

      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.position = 'fixed';
      canvas.style.inset = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.pointerEvents = 'none';
      canvas.style.zIndex = '9999';

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(320, window.innerWidth || 800);
      const h = Math.max(320, window.innerHeight || 600);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      document.body.appendChild(canvas);

      const particles = [];
      for (let i = 0; i < count; i++) {
        const originX = isSopron ? (i % 2 === 0 ? w * 0.25 : w * 0.75) : w * 0.5;
        const originY = isSopron ? h * 0.28 : h * 0.35;
        const angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
        const speed = (isSopron ? 220 : 160) + Math.random() * (isSopron ? 260 : 190);
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.75 + (Math.random() - 0.5) * 140,
          vy: -Math.abs(Math.sin(angle) * speed) - 60,
          size: (isSopron ? 6 : 5) + Math.random() * 5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10,
          color: palette[i % palette.length],
          shape: i % 3 === 0 ? 'circle' : 'rect'
        });
      }

      const startAt = performance.now();
      let lastAt = startAt;
      function frame(now) {
        const elapsed = now - startAt;
        const dt = Math.min(0.05, (now - lastAt) / 1000);
        lastAt = now;
        if (elapsed >= durationMs) {
          canvas.remove();
          return;
        }
        const alpha = elapsed > durationMs * 0.65
          ? Math.max(0, 1 - (elapsed - durationMs * 0.65) / (durationMs * 0.35))
          : 1;
        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = alpha;
        for (const p of particles) {
          p.vy += 420 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
          }
          ctx.restore();
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    } catch (_) {}
  }

  function fillRoundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawRoadSignEmblem(ctx, x, y, size) {
    const s = size / 64;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    fillRoundRect(ctx, 2, 2, 60, 60, 12);
    ctx.fillStyle = '#8ac926';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#111111';
    ctx.stroke();

    fillRoundRect(ctx, 7, 7, 50, 50, 8);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(21, 47);
    ctx.lineTo(21, 33);
    ctx.quadraticCurveTo(21, 21.5, 33, 21.5);
    ctx.lineTo(41, 21.5);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 8.5;
    ctx.strokeStyle = '#111111';
    ctx.stroke();
    ctx.lineWidth = 4.8;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(37, 11.5);
    ctx.lineTo(52, 21.5);
    ctx.lineTo(37, 31.5);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#111111';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(21, 47, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ff595e';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#111111';
    ctx.stroke();
    ctx.restore();
  }

  function renderProgressShareCardCanvas(modeLabel, totalKm, stopName, rounds, mapCanvasEl) {
    const W = 1200;
    const H = 675;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const fontStack = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const clampedKm = Math.max(0, Math.round(Number(totalKm) || 0));
    const pct = Math.max(0, Math.min(100, Math.round((clampedKm / TARGET_KM) * 100)));
    const wonSopron = clampedKm >= TARGET_KM;
    const tierColors = {
      0: '#ef476f',
      1: '#8d99ae',
      2: '#4cc9f0',
      3: '#52b788',
      4: '#8ac926',
      5: '#ffd166',
      6: '#f77f00',
      7: '#ff595e'
    };

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#071022');
    bg.addColorStop(0.55, '#0b1830');
    bg.addColorStop(1, '#10203a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle ambient glows
    const g1 = ctx.createRadialGradient(180, 110, 10, 180, 110, 380);
    g1.addColorStop(0, 'rgba(138, 201, 38, 0.22)');
    g1.addColorStop(1, 'rgba(138, 201, 38, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(1040, 560, 10, 1040, 560, 420);
    g2.addColorStop(0, wonSopron ? 'rgba(138, 201, 38, 0.2)' : 'rgba(255, 89, 94, 0.16)');
    g2.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Outer border card
    fillRoundRect(ctx, 24, 24, W - 48, H - 48, 28);
    ctx.strokeStyle = 'rgba(138, 201, 38, 0.34)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Header: logo + title + mode pill + URL
    drawRoadSignEmblem(ctx, 56, 52, 54);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 34px ' + fontStack;
    ctx.textBaseline = 'middle';
    ctx.fillText('Meddig, tesó?', 126, 79);

    const modeText = String(modeLabel || 'Gyakorló');
    ctx.font = '700 20px ' + fontStack;
    const modeW = Math.max(96, ctx.measureText(modeText).width + 32);
    ctx.font = '800 34px ' + fontStack;
    const titleEndX = 126 + ctx.measureText('Meddig, tesó?').width + 22;
    ctx.font = '700 20px ' + fontStack;
    fillRoundRect(ctx, titleEndX, 60, modeW, 38, 19);
    ctx.fillStyle = 'rgba(138, 201, 38, 0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 201, 38, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#d9f99d';
    ctx.textAlign = 'center';
    ctx.fillText(modeText, titleEndX + modeW / 2, 79);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px ' + fontStack;
    ctx.fillText('meddig-teso.meddigteso.workers.dev', W - 56, 79);
    ctx.textAlign = 'left';

    // Left hero metrics panel
    const destText = wonSopron ? 'Sopron!' : String(stopName || 'Záhony');
    ctx.fillStyle = wonSopron ? '#a3e635' : '#94a3b8';
    ctx.font = '700 19px ' + fontStack;
    ctx.fillText(wonSopron ? 'CÉLBA ÉRTÉL' : 'ELÉRT ÁLLOMÁS', 58, 152);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 58px ' + fontStack;
    const maxDestW = 540;
    let shownDest = destText;
    if (ctx.measureText(shownDest).width > maxDestW) {
      while (shownDest.length > 3 && ctx.measureText(shownDest + '...').width > maxDestW) {
        shownDest = shownDest.slice(0, -1);
      }
      shownDest += '...';
    }
    ctx.fillText(shownDest, 56, 206);

    ctx.fillStyle = '#ffd166';
    ctx.font = '800 46px ' + fontStack;
    ctx.fillText(clampedKm + ' km', 56, 272);
    const kmW = ctx.measureText(clampedKm + ' km').width;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 24px ' + fontStack;
    ctx.fillText('/ 1200 km  (' + pct + '%)', 66 + kmW, 276);

    ctx.fillStyle = wonSopron ? '#bef264' : '#94a3b8';
    ctx.font = '600 21px ' + fontStack;
    ctx.fillText(
      wonSopron ? 'Teljesítve a Záhony-Sopron táv!' : ('-' + Math.max(0, TARGET_KM - clampedKm) + ' km Sopronig'),
      58,
      318
    );

    // Progress bar Záhony -> Sopron
    const barX = 56;
    const barY = 360;
    const barW = 560;
    const barH = 18;
    fillRoundRect(ctx, barX, barY, barW, barH, 9);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fill();

    const fillW = Math.max(clampedKm > 0 ? 18 : 0, Math.round((barW * pct) / 100));
    if (fillW > 0) {
      fillRoundRect(ctx, barX, barY, fillW, barH, 9);
      const barGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      barGrad.addColorStop(0, '#ff595e');
      barGrad.addColorStop(0.5, '#ffd166');
      barGrad.addColorStop(1, '#8ac926');
      ctx.fillStyle = barGrad;
      ctx.fill();
    }

    const milestones = [
      { label: 'Záhony', km: 0 },
      { label: 'Szeged', km: 430 },
      { label: 'Budapest', km: 775 },
      { label: 'Győr', km: 1030 },
      { label: 'Sopron', km: 1200 }
    ];
    for (const ms of milestones) {
      const mx = barX + (barW * ms.km) / TARGET_KM;
      const reached = clampedKm >= ms.km;
      ctx.beginPath();
      ctx.arc(mx, barY + barH / 2, reached ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = reached ? '#ffffff' : '#475569';
      ctx.fill();
      ctx.font = '600 15px ' + fontStack;
      ctx.fillStyle = reached ? '#e2e8f0' : '#64748b';
      ctx.textAlign = ms.km === 0 ? 'left' : (ms.km === 1200 ? 'right' : 'center');
      ctx.fillText(ms.label, mx, barY + 34);
    }
    ctx.textAlign = 'left';

    // Right map thumbnail (live 2D Canvas map or clean vector route fallback)
    const mapX = 652;
    const mapY = 128;
    const mapW = 492;
    const mapH = 304;
    ctx.save();
    fillRoundRect(ctx, mapX, mapY, mapW, mapH, 20);
    ctx.fillStyle = '#061124';
    ctx.fill();
    ctx.clip();

    let drewLiveMap = false;
    if (mapCanvasEl && mapCanvasEl.width > 0 && mapCanvasEl.height > 0) {
      try {
        const srcRatio = mapCanvasEl.width / mapCanvasEl.height;
        const dstRatio = mapW / mapH;
        let sx = 0, sy = 0, sw = mapCanvasEl.width, sh = mapCanvasEl.height;
        if (srcRatio > dstRatio) {
          sw = Math.round(mapCanvasEl.height * dstRatio);
          sx = Math.round((mapCanvasEl.width - sw) / 2);
        } else {
          sh = Math.round(mapCanvasEl.width / dstRatio);
          sy = Math.round((mapCanvasEl.height - sh) / 2);
        }
        ctx.drawImage(mapCanvasEl, sx, sy, sw, sh, mapX, mapY, mapW, mapH);
        drewLiveMap = true;
      } catch (_) {
        drewLiveMap = false;
      }
    }
    if (!drewLiveMap) {
      const pts = [
        [mapX + 430, mapY + 120],
        [mapX + 375, mapY + 178],
        [mapX + 315, mapY + 230],
        [mapX + 245, mapY + 165],
        [mapX + 185, mapY + 215],
        [mapX + 120, mapY + 145],
        [mapX + 62, mapY + 170]
      ];
      ctx.beginPath();
      pts.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();

      const segs = Math.max(0, Math.min(pts.length - 1, Math.round(((pts.length - 1) * pct) / 100)));
      if (segs > 0) {
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
          else ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.strokeStyle = '#ff756c';
        ctx.lineWidth = 7;
        ctx.stroke();
      }
      pts.forEach(([px, py], i) => {
        ctx.beginPath();
        ctx.arc(px, py, i === 0 || i === pts.length - 1 ? 8 : 5, 0, Math.PI * 2);
        ctx.fillStyle = i === 0 ? '#ff595e' : (i === pts.length - 1 ? '#8ac926' : '#ffd166');
        ctx.fill();
      });
    }
    ctx.restore();

    fillRoundRect(ctx, mapX, mapY, mapW, mapH, 20);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Bottom spoiler-free 8-round tier strip
    const safeRounds = Array.isArray(rounds) ? rounds.slice(0, 8) : [];
    const stripY = 472;
    const stripW = W - 112;
    const gap = 14;
    const tileW = Math.floor((stripW - gap * 7) / 8);
    const tileH = 128;

    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 16px ' + fontStack;
    ctx.fillText('8 KÖR · SZINTEK (SPOILERMENTES)', 56, 452);

    for (let i = 0; i < 8; i++) {
      const r = safeRounds[i] || { tier: 0, km: 0 };
      const tier = Math.max(0, Math.min(7, Number(r.tier) || 0));
      const km = Math.max(0, Math.round(Number(r.km) || 0));
      const tx = 56 + i * (tileW + gap);
      const color = tierColors[tier] || '#8d99ae';

      fillRoundRect(ctx, tx, stripY, tileW, tileH, 16);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.fill();
      ctx.strokeStyle = tier > 0 ? color : 'rgba(239, 71, 111, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Top accent bar
      fillRoundRect(ctx, tx + 10, stripY + 10, tileW - 20, 7, 4);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 16px ' + fontStack;
      ctx.fillText((i + 1) + '. kör', tx + tileW / 2, stripY + 38);

      ctx.fillStyle = tier > 0 ? '#ffffff' : '#fda4af';
      ctx.font = '800 34px ' + fontStack;
      ctx.fillText(tier > 0 ? String(tier) : '-', tx + tileW / 2, stripY + 74);

      ctx.fillStyle = color;
      ctx.font = '700 17px ' + fontStack;
      ctx.fillText('+' + km + ' km', tx + tileW / 2, stripY + 108);
    }
    ctx.textAlign = 'left';

    return canvas;
  }

  async function shareProgressCard(modeLabel, totalKm, stopName, rounds, mapCanvasEl) {
    const canvas = renderProgressShareCardCanvas(modeLabel, totalKm, stopName, rounds, mapCanvasEl);
    if (!canvas) {
      showToast('Nem sikerült elkészíteni a képet.');
      return false;
    }

    const blob = await new Promise((resolve) => {
      try {
        canvas.toBlob(resolve, 'image/png');
      } catch (_) {
        resolve(null);
      }
    });
    if (!blob) {
      showToast('Nem sikerült PNG képpé alakítani a kártyát.');
      return false;
    }

    const slug = String(modeLabel || 'gyakorlo')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'eredmeny';
    const filename = 'meddig-teso-' + slug + '.png';
    const shareTitle = 'Meddig, tesó? · ' + modeLabel;
    const shareText = 'Meddig, tesó? (' + modeLabel + '): ' + totalKm + ' / 1200 km (' + stopName + ')';

    try {
      if (typeof File === 'function' && navigator && typeof navigator.share === 'function') {
        const file = new File([blob], filename, { type: 'image/png' });
        if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: shareTitle, text: shareText });
          return true;
        }
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return false;
    }

    const url = URL.createObjectURL(blob);
    try {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Haladáskártya letöltve (PNG)!');
      return true;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
