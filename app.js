(function () {
  'use strict';

  const READIN_MS = 5000;
  const ACTIVE_MS = 25000;
  const TARGET_KM = 1200;

  const TIER_TAGLINES = {
    0: 'Áll a sor a belső sávban, most sajnos egy centit sem mozdult a mutató.',
    1: 'Lassan, de biztosan — minden lépés számít Záhony és Sopron között!',
    2: 'Két keréken, csengővel az alagútban — megvan a lendület!',
    3: 'Kattognak a sínek, a kalauz már lyukasztja a jegyedet.',
    4: 'Klasszikus sárga harmonika, megbízható vidéki tempó!',
    5: 'Mindenki húzódjon le a külsőbe, jön a csomagfutár!',
    6: 'Csak kézipoggyásszal, de máris a felhők felett hasítasz!',
    7: 'Orbán magángépe, VIP légtér-engedély! Záhonyból egyenesen a felhők fölött!'
  };

  const mainView = document.getElementById('main-view');
  const modePill = document.getElementById('mode-pill');
  const btnHome = document.getElementById('btn-home');
  const btnArchive = document.getElementById('btn-archive');
  const btnStats = document.getElementById('btn-stats');
  const btnCustomDict = document.getElementById('btn-custom-dict');
  const customDictCountEl = document.getElementById('custom-dict-count');
  const btnRules = document.getElementById('btn-rules');
  const btnWikiToggle = document.getElementById('btn-wiki-toggle');
  const btnMute = document.getElementById('btn-mute');
  const btnTheme = document.getElementById('btn-theme');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const btnModalClose = document.getElementById('btn-modal-close');
  const toastEl = document.getElementById('toast');

  let manualTheme = false;
  let toastTimer = null;
  let roundTimerId = null;
  let countdownTimerId = null;
  let revealRafId = null;
  let revealEnterHandler = null;
  let revealEnterEnableTimer = null;

  let currentView = 'home'; // 'home' | 'play' | 'reveal' | 'summary'
  let practiceDiff = 'normal'; // 'normal' | 'hard'
  let gameState = null;
  let roundState = null;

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

  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    if (btnTheme) {
      const glyph = btnTheme.querySelector('.icon-glyph');
      if (glyph) glyph.textContent = next === 'dark' ? '☀️' : '🌙';
      btnTheme.setAttribute(
        'aria-label',
        next === 'dark' ? 'Világos mód bekapcsolása' : 'Sötét mód bekapcsolása'
      );
      btnTheme.setAttribute('title', next === 'dark' ? 'Világos mód' : 'Sötét mód');
    }
  }

  function initTheme() {
    const saved = MeddigEngine.SafeStorage.getItem(MeddigEngine.KEYS.THEME);
    if (saved === 'light' || saved === 'dark') {
      manualTheme = true;
      applyTheme(saved);
    } else {
      manualTheme = false;
      applyTheme(getHostPreferredTheme());
    }

    window.addEventListener('themechange', (e) => {
      if (manualTheme) return;
      if (e && e.detail && (e.detail.theme === 'dark' || e.detail.theme === 'light')) {
        applyTheme(e.detail.theme);
      } else {
        applyTheme(getHostPreferredTheme());
      }
    });

    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => {
        if (!manualTheme) applyTheme(getHostPreferredTheme());
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(onChange);
      }
    }
  }

  function syncMuteButton() {
    const muted = MeddigAudio.isMuted();
    btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
    const glyph = btnMute.querySelector('.icon-glyph');
    if (glyph) glyph.textContent = muted ? '🔇' : '🔊';
    btnMute.setAttribute('aria-label', muted ? 'Hang bekapcsolása' : 'Hang némítása');
    btnMute.setAttribute('title', muted ? 'Hang bekapcsolása' : 'Hang némítása');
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
    customDictCountEl.textContent = count > 0 ? String(count) : '';
    customDictCountEl.dataset.count = String(count);
  }

  function clearActiveEffects() {
    if (roundTimerId) {
      clearInterval(roundTimerId);
      roundTimerId = null;
    }
    if (countdownTimerId) {
      clearInterval(countdownTimerId);
      countdownTimerId = null;
    }
    if (revealRafId) {
      cancelAnimationFrame(revealRafId);
      revealRafId = null;
    }
    if (revealEnterEnableTimer) {
      clearTimeout(revealEnterEnableTimer);
      revealEnterEnableTimer = null;
    }
    if (revealEnterHandler) {
      document.removeEventListener('keydown', revealEnterHandler);
      revealEnterHandler = null;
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

  function getLastPositiveVehicleEmoji(rounds) {
    if (!Array.isArray(rounds) || rounds.length === 0) return '📍';
    for (let i = rounds.length - 1; i >= 0; i--) {
      if (rounds[i].tier > 0 && MeddigEngine.TIERS[rounds[i].tier]) {
        return MeddigEngine.TIERS[rounds[i].tier].emoji;
      }
    }
    return '📍';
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

  // ==================== HOME VIEW ====================
  function renderHome() {
    clearActiveEffects();
    currentView = 'home';
    gameState = null;
    roundState = null;

    const todayDay = MeddigEngine.getDayNumber();
    const todayPuzzle = MeddigEngine.getDailyPuzzle(todayDay);
    const todayResult = MeddigEngine.getDailyResult(todayDay);
    const todayKm = todayResult ? todayResult.totalKm : 0;
    const todayStatus = MeddigMap.getStopStatusForKm(todayKm);
    const homeVehicle = todayResult
      ? (todayKm >= 1200 ? '🏆' : getLastPositiveVehicleEmoji(todayResult.rounds))
      : '📍';

    setModePill('Nap #' + todayDay + ' · ' + todayPuzzle.dateLabel);

    const tierChipsHtml = [1, 2, 3, 4, 5, 6, 7].map((t) => {
      const info = MeddigEngine.TIERS[t];
      return (
        '<div class="tier-chip" data-tier="' + t + '">' +
          '<span aria-hidden="true">' + info.emoji + '</span>' +
          '<span style="display:flex;flex-direction:column;gap:1px;min-width:0">' +
            '<span>' + escapeHtml(info.name) + '</span>' +
            '<span style="color:var(--text-muted);font-size:12px">+' + info.km + ' km</span>' +
          '</span>' +
        '</div>'
      );
    }).join('');

    mainView.innerHTML =
      '<section class="view-home">' +
        '<div class="hero-card">' +
          '<p class="route-overline"><span class="route-shield">🇭🇺 Záhony → Sopron · 1200 km</span></p>' +
          '<h1 class="hero-title">Meddig, tesó?</h1>' +
          '<p class="hero-sub">8 kategória, fordulónként 30 másodperc. Minél ritkább és kreatívabb az elfogadott válaszod, annál gyorsabb járművel hasítasz át az országon!</p>' +
          '<div class="cta-row">' +
            '<button type="button" class="btn btn-primary" id="btn-start-daily">' +
              (todayResult ? 'Mai eredmény megtekintése' : 'Indulás Záhonyból') +
            '</button>' +
            '<button type="button" class="btn btn-secondary" id="btn-start-practice">Gyakorló menet</button>' +
            '<button type="button" class="btn btn-ghost" id="btn-open-archive">Archívum</button>' +
          '</div>' +
          '<div class="practice-diff-row" role="group" aria-label="Gyakorló menet nehézsége">' +
            '<span class="practice-diff-label">Gyakorló mód:</span>' +
            '<button type="button" class="diff-chip' + (practiceDiff === 'normal' ? ' is-active' : '') + '" data-diff="normal" aria-pressed="' + (practiceDiff === 'normal' ? 'true' : 'false') + '">Normál</button>' +
            '<button type="button" class="diff-chip' + (practiceDiff === 'hard' ? ' is-active' : '') + '" data-diff="hard" aria-pressed="' + (practiceDiff === 'hard' ? 'true' : 'false') + '">🔥 Nehéz</button>' +
          '</div>' +
        '</div>' +

        '<div class="map-card">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;font-size:13.5px">' +
            '<strong>' + (todayResult ? 'Mai út: ' + escapeHtml(todayStatus.milestoneName) + ' (' + todayKm + ' km)' : 'Mai járat · Záhony (0 km)') + '</strong>' +
            '<span style="color:var(--text-muted)">Kattints vagy mutass egy városra!</span>' +
          '</div>' +
          '<div class="map-stage">' +
            MeddigMap.renderMapSvg(todayKm, {
              interactive: true,
              idPrefix: 'home',
              vehicleEmoji: homeVehicle
            }) +
            '<div class="map-tooltip" role="status"></div>' +
          '</div>' +
        '</div>' +

        '<div class="tiers-strip" aria-label="Járműszintek">' +
          tierChipsHtml +
        '</div>' +

        '<div class="rules-mini-grid">' +
          '<div class="rule-mini-item">' +
            '<h3>64 kategória · 🔥 Nehezítések</h3>' +
            '<p style="margin:0">Magyarország, Általános, Játékos és Kvíz — nehezített napi kérdésekkel is.</p>' +
          '</div>' +
          '<div class="rule-mini-item">' +
            '<h3>5 + 25 mp Dokle-óra</h3>' +
            '<p style="margin:0">Az 5 mp-es előidő alatt is beküldhetsz választ ×1,3 villámszorzóval!</p>' +
          '</div>' +
          '<div class="rule-mini-item">' +
            '<h3>Ritkaság = gyorsabb jármű</h3>' +
            '<p style="margin:0">A kézenfekvő válasz gyalogos tempó, a ritka gyöngyszem Orbán magángépe (+220 km).</p>' +
          '</div>' +
          '<div class="rule-mini-item">' +
            '<h3>Élő Wikipédia API + Szótár</h3>' +
            '<p style="margin:0">Élő magyar Wikipédia-ellenőrzés és egykattintásos saját szótár helyben!</p>' +
          '</div>' +
        '</div>' +
      '</section>';

    bindMapInteractions(mainView.querySelector('.map-card'));

    mainView.querySelectorAll('.diff-chip[data-diff]').forEach((chip) => {
      chip.addEventListener('click', () => {
        practiceDiff = chip.getAttribute('data-diff') === 'hard' ? 'hard' : 'normal';
        mainView.querySelectorAll('.diff-chip[data-diff]').forEach((btn) => {
          const active = btn.getAttribute('data-diff') === practiceDiff;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });

    document.getElementById('btn-start-daily').addEventListener('click', () => {
      if (todayResult) {
        openSummaryFromSaved('daily', todayPuzzle, todayResult);
      } else {
        startGame('daily', todayPuzzle);
      }
    });

    document.getElementById('btn-start-practice').addEventListener('click', () => {
      startGame('practice', MeddigEngine.getPracticePuzzle(practiceDiff));
    });

    document.getElementById('btn-open-archive').addEventListener('click', () => {
      openArchiveModal();
    });
  }

  // ==================== GAME FLOW ====================
  function startGame(mode, puzzle) {
    clearActiveEffects();
    gameState = {
      mode: mode, // 'daily' | 'archive' | 'practice'
      puzzle: puzzle,
      roundIndex: 0,
      totalKm: 0,
      rounds: [],
      minimapOpen: false,
      zeroCount: 0,
      isSavedReplay: false
    };
    renderPlayRound();
  }

  function updatePlayModePill() {
    if (!gameState) return;
    if (gameState.mode === 'practice') {
      const diff = (gameState.puzzle && gameState.puzzle.difficulty) || practiceDiff;
      setModePill(diff === 'hard' ? 'Gyakorló · 🔥 Nehéz' : 'Gyakorló menet');
    } else if (gameState.mode === 'archive') {
      setModePill('Archívum · #' + gameState.puzzle.dayNum);
    } else {
      setModePill('Napi járat · #' + gameState.puzzle.dayNum);
    }
  }

  function renderPlayRound() {
    clearActiveEffects();
    currentView = 'play';
    updatePlayModePill();

    const idx = gameState.roundIndex;
    const cat = gameState.puzzle.categories[idx];
    const groupInfo = MeddigEngine.GROUPS[cat.group] || { label: cat.group, icon: '📍' };
    const status = MeddigMap.getStopStatusForKm(gameState.totalKm);
    const pct = Math.min(100, (gameState.totalKm / TARGET_KM) * 100).toFixed(1);
    const pinEmoji = getLastPositiveVehicleEmoji(gameState.rounds);
    const isHard = Boolean(cat.hard && cat.constraint);

    mainView.innerHTML =
      '<section class="view-play">' +
        '<div class="journey-bar">' +
          '<div class="journey-meta">' +
            '<span class="round-counter">Kör ' + (idx + 1) + '/8</span>' +
            '<span class="journey-stops">' +
              escapeHtml(status.reached.name) + ' → ' +
              escapeHtml(status.next ? status.next.name : 'Sopron / Cél') +
            '</span>' +
            '<span class="km-counter">' + gameState.totalKm + ' km</span>' +
          '</div>' +
          '<div class="journey-progress-track">' +
            '<div class="journey-progress-fill" style="width: ' + pct + '%"></div>' +
          '</div>' +
          '<button type="button" class="mini-map-toggle" id="btn-toggle-minimap" aria-expanded="' + (gameState.minimapOpen ? 'true' : 'false') + '">' +
            (gameState.minimapOpen ? 'Térkép elrejtése ▲' : 'Útvonal térkép ▼') +
          '</button>' +
          '<div class="mini-map-wrap' + (gameState.minimapOpen ? ' is-open' : '') + '" id="mini-map-wrap"' + (gameState.minimapOpen ? '' : ' hidden') + '>' +
            MeddigMap.renderMapSvg(gameState.totalKm, {
              compact: true,
              interactive: false,
              idPrefix: 'mini',
              vehicleEmoji: pinEmoji
            }) +
          '</div>' +
        '</div>' +

        '<div class="question-card">' +
          '<div class="question-badges">' +
            '<span class="group-badge" data-group="' + escapeHtml(cat.group) + '">' +
              groupInfo.icon + ' ' + escapeHtml(groupInfo.label) +
            '</span>' +
            (isHard ? '<span class="hard-badge">🔥 Nehezített</span>' : '') +
          '</div>' +
          '<h2 class="question-prompt">' + escapeHtml(cat.prompt) + '</h2>' +
          '<p class="question-hint">' + escapeHtml(cat.hint || '') + '</p>' +
          (isHard
            ? '<div class="constraint-banner">' + escapeHtml(cat.constraint.label) + '</div>'
            : '') +

          '<div class="timer-wrap">' +
            '<div class="timer-header">' +
              '<span class="timer-phase-label" id="timer-phase-label">Olvasási előidő (már írhatsz!)</span>' +
              '<span class="speed-pill" id="speed-pill">⚡ ×1,3</span>' +
              '<span class="timer-seconds" id="timer-seconds">5 mp</span>' +
            '</div>' +
            '<div class="timer-track">' +
              '<div class="timer-fill is-readin" id="timer-fill" style="width: 0%"></div>' +
            '</div>' +
          '</div>' +

          '<form class="answer-form" id="answer-form" autocomplete="off">' +
            '<input type="text" class="answer-input" id="answer-input" placeholder="Írd be a válaszod..." enterkeyhint="send" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' +
            '<button type="submit" class="btn btn-primary" id="btn-submit">Mehet!</button>' +
            '<button type="button" class="btn btn-ghost" id="btn-pass">Passz (0 km)</button>' +
          '</form>' +

          '<div class="feedback-box" id="feedback-box" aria-live="polite"></div>' +
        '</div>' +
      '</section>';

    const btnToggleMini = document.getElementById('btn-toggle-minimap');
    const miniWrap = document.getElementById('mini-map-wrap');
    btnToggleMini.addEventListener('click', () => {
      gameState.minimapOpen = !gameState.minimapOpen;
      miniWrap.hidden = !gameState.minimapOpen;
      miniWrap.classList.toggle('is-open', gameState.minimapOpen);
      btnToggleMini.setAttribute('aria-expanded', gameState.minimapOpen ? 'true' : 'false');
      btnToggleMini.textContent = gameState.minimapOpen ? 'Térkép elrejtése ▲' : 'Útvonal térkép ▼';
    });

    const answerForm = document.getElementById('answer-form');
    const answerInput = document.getElementById('answer-input');
    const btnSubmit = document.getElementById('btn-submit');
    const btnPass = document.getElementById('btn-pass');
    const feedbackBox = document.getElementById('feedback-box');
    const phaseLabelEl = document.getElementById('timer-phase-label');
    const speedPillEl = document.getElementById('speed-pill');
    const timerSecEl = document.getElementById('timer-seconds');
    const timerFillEl = document.getElementById('timer-fill');

    roundState = {
      cat: cat,
      startedAt: performance.now(),
      pausedAt: null,
      lookingUp: false,
      phase: 'readin',
      rejectedAttempts: [],
      currentSuggestion: null,
      lastUrgentSecond: null
    };

    // Input MUST be focused immediately during 5s read-in!
    answerInput.focus();

    function updateTimerTick() {
      if (!roundState || roundState.phase === 'finished') return;
      if (roundState.pausedAt !== null) return;
      const elapsedMs = performance.now() - roundState.startedAt;

      if (elapsedMs < READIN_MS) {
        roundState.phase = 'readin';
        const remSec = Math.max(1, Math.ceil((READIN_MS - elapsedMs) / 1000));
        const pctReadin = Math.min(100, (elapsedMs / READIN_MS) * 100);
        phaseLabelEl.textContent = 'Olvasási előidő (már írhatsz!)';
        timerSecEl.textContent = remSec + ' mp';
        speedPillEl.textContent = '⚡ ×1,3';
        speedPillEl.setAttribute('title', 'Villámgyors');
        timerFillEl.classList.add('is-readin');
        timerFillEl.classList.remove('is-urgent');
        timerFillEl.style.width = pctReadin.toFixed(1) + '%';
        return;
      }

      const activeElapsedMs = elapsedMs - READIN_MS;
      const activeElapsedSec = activeElapsedMs / 1000;
      const activeRemMs = ACTIVE_MS - activeElapsedMs;

      if (activeRemMs <= 0) {
        timerFillEl.style.width = '0%';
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
      const pctRem = Math.max(0, Math.min(100, (activeRemMs / ACTIVE_MS) * 100));
      const speed = MeddigEngine.getSpeedInfo(activeElapsedSec);

      phaseLabelEl.textContent = 'Aktív idő';
      timerSecEl.textContent = remSec + ' mp';
      speedPillEl.textContent = speed.icon + ' ' + speed.short;
      speedPillEl.setAttribute('title', speed.label);
      timerFillEl.classList.remove('is-readin');

      if (activeRemMs <= 5000) {
        timerFillEl.classList.add('is-urgent');
        if (roundState.lastUrgentSecond !== remSec) {
          roundState.lastUrgentSecond = remSec;
          MeddigAudio.playTick(true);
        }
      } else {
        timerFillEl.classList.remove('is-urgent');
      }

      timerFillEl.style.width = pctRem.toFixed(1) + '%';
    }

    updateTimerTick();
    roundTimerId = setInterval(updateTimerTick, 50);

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
        '<p class="feedback-msg">⚠️ ' + escapeHtml(msg || 'A válasz nem felel meg a kategória feltételének!') + '</p>';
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
          html += '<p class="feedback-msg">⚠️ ' + escapeHtml(constraintCheck.msg) + '</p>';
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
              'Erre gondoltál: ' + escapeHtml(res.suggestion) + '? (Tab)' +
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
              tier: 6,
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
        feedbackBox.innerHTML = '<div class="wiki-status">📚 Ellenőrzés a magyar Wikipédián...</div>';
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
    if (roundTimerId) {
      clearInterval(roundTimerId);
      roundTimerId = null;
    }

    const cat = roundState.cat;
    const prevKm = gameState.totalKm;

    let roundRecord;
    if (evalResult && evalResult.ok) {
      const tier = evalResult.tier;
      const baseKm = MeddigEngine.TIERS[tier].km;
      const speed = MeddigEngine.getSpeedInfo(activeElapsedSec);
      const earnedKm = Math.round(baseKm * speed.mult);
      const rarity = MeddigEngine.computeRarityPercent(cat.id, evalResult.canonical, tier);

      gameState.totalKm += earnedKm;
      roundRecord = {
        catId: cat.id,
        prompt: cat.prompt,
        hard: Boolean(cat.hard),
        constraint: cat.constraint || null,
        constraintLabel: (cat.constraint && cat.constraint.label) || null,
        answer: evalResult.canonical,
        userInput: rawUserInput || evalResult.canonical,
        tier: tier,
        km: earnedKm,
        baseKm: baseKm,
        mult: speed.mult,
        speedIcon: speed.icon,
        speedShort: speed.short,
        rarity: rarity,
        isCustom: Boolean(evalResult.isCustom),
        isWiki: Boolean(evalResult.isWiki),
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
    } else {
      const alts = MeddigEngine.TIERS[0].alts;
      const jamName = alts[gameState.zeroCount % alts.length];
      gameState.zeroCount += 1;
      const rejectedList = roundState.rejectedAttempts.slice();
      const lastRejected = rawUserInput || (rejectedList.length > 0 ? rejectedList[rejectedList.length - 1] : '');

      roundRecord = {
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
        isCustom: false,
        isWiki: false,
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
    }

    gameState.rounds.push(roundRecord);
    renderRevealView(roundRecord);
  }

  // ==================== REVEAL VIEW ====================
  function animateRevealMap(mapCardEl, prevKm, newKm) {
    const svg = mapCardEl.querySelector('.hu-map-svg');
    if (!svg || newKm <= prevKm) return;

    const pin = svg.querySelector('.map-vehicle-pin');
    const progLine = svg.querySelector('.map-route-progress');
    const stopNodes = svg.querySelectorAll('.map-stop[data-stop-idx]');

    const durationMs = 780;
    const startTime = performance.now();
    if (pin) pin.style.transition = 'none';

    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const ease = 1 - Math.pow(1 - t, 3);
      const curKm = prevKm + (newKm - prevKm) * ease;
      const pos = MeddigMap.getPointAtKm(curKm);

      if (pin) pin.setAttribute('transform', 'translate(' + pos.x + ', ' + pos.y + ')');
      if (progLine) progLine.setAttribute('points', MeddigMap.getProgressPoints(curKm));
      stopNodes.forEach((node) => {
        const stopKm = Number(node.getAttribute('data-stop-km'));
        if (curKm >= stopKm) node.classList.add('is-passed');
      });

      if (t < 1) {
        revealRafId = requestAnimationFrame(step);
      } else {
        revealRafId = null;
      }
    }

    revealRafId = requestAnimationFrame(step);
  }

  function renderRevealView(round) {
    clearActiveEffects();
    currentView = 'reveal';
    updatePlayModePill();

    MeddigAudio.playTravel(round.tier);

    const tierInfo = MeddigEngine.TIERS[round.tier] || MeddigEngine.TIERS[0];
    const vehicleName = round.tier === 0 ? (round.jamName || tierInfo.name) : tierInfo.name;
    let tagline = TIER_TAGLINES[round.tier] || '';
    if (round.tier === 0 && round.reason === 'pass') {
      tagline = 'Inkább lehúzódtál a pihenőbe, most 0 km jött össze.';
    } else if (round.tier === 0 && round.reason === 'timeout') {
      tagline = 'Lejárt a 25 másodperc — a piros lámpa előtt ragadtál!';
    }

    const formulaHtml = round.tier === 0
      ? '+0 km'
      : '+' + round.baseKm + ' km × ' + MeddigEngine.formatHuDecimal(round.mult) + ' = +' + round.km + ' km';

    let recapHtml = '';
    if (round.tier > 0) {
      recapHtml = 'Válaszod: <strong>' + escapeHtml(round.answer) + '</strong>';
      if (round.isCustom) {
        recapHtml += ' <span class="custom-tag">Saját szótár</span>';
      } else if (round.isWiki) {
        const viewsStr = round.wikiViews
          ? ' · ~' + Number(round.wikiViews).toLocaleString('hu-HU') + ' havi néző'
          : '';
        recapHtml += ' <span class="wiki-badge">📚 Wikipédia' + escapeHtml(viewsStr) + '</span>';
      } else if (round.matchType === 'fuzzy' && round.note) {
        recapHtml += ' <span class="custom-tag">' + escapeHtml(round.note) + '</span>';
      }
    } else if (round.lastRejected) {
      recapHtml = 'Utolsó tipped: <strong>' + escapeHtml(round.lastRejected) + '</strong> (nem szerepelt a szótárban)';
    } else if (round.reason === 'pass') {
      recapHtml = 'Passzoltad ezt a kategóriát.';
    } else {
      recapHtml = 'Lejárt az idő (0 km).';
    }

    let wikiExtraHtml = '';
    if (round.isWiki) {
      const snippet = getFirstSentence(round.wikiExtract);
      const safeWikiUrl =
        typeof round.wikiUrl === 'string' && round.wikiUrl.startsWith('https://hu.wikipedia.org/')
          ? round.wikiUrl
          : '';
      if (snippet) {
        wikiExtraHtml += '<p class="wiki-snippet">' + escapeHtml(snippet) + '</p>';
      }
      if (safeWikiUrl) {
        wikiExtraHtml +=
          '<a class="wiki-link" href="' + escapeHtml(safeWikiUrl) + '" target="_blank" rel="noopener noreferrer">' +
            'Olvasd el a Wikipédián ↗' +
          '</a>';
      }
    }

    const rarityText = round.tier > 0
      ? 'A játékosok ~' + MeddigEngine.formatHuDecimal(round.rarity) + '%-a írta ezt'
      : 'Nincs haladás ebben a fordulóban';
    const rarityWidth = round.tier > 0
      ? Math.min(100, Math.max(4, round.rarity)).toFixed(1)
      : '0';

    const prevStatus = MeddigMap.getStopStatusForKm(round.prevKm);
    const newStatus = MeddigMap.getStopStatusForKm(round.newKm);
    const reachedNewStop = round.newKm > round.prevKm && newStatus.milestoneName !== prevStatus.milestoneName;
    const quipHeading = reachedNewStop
      ? 'Új állomás elérve: ' + newStatus.milestoneName + ' (' + round.newKm + ' km)'
      : 'Jelenlegi pozíció: ' + newStatus.milestoneName + ' (' + round.newKm + ' km' +
        (newStatus.next ? ' · Következő: ' + newStatus.next.name + ' ' + newStatus.next.km + ' km' : '') + ')';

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
        '<div class="reveal-card" data-tier="' + round.tier + '">' +
          '<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:13px;color:var(--text-muted);font-weight:600">' +
            '<span>Kör ' + (gameState.roundIndex + 1) + '/8 · ' + escapeHtml(round.prompt) + '</span>' +
            '<span>Összesen: ' + round.newKm + ' km</span>' +
          '</div>' +
          '<div class="vehicle-hero">' +
            '<div class="vehicle-emoji" aria-hidden="true">' + tierInfo.emoji + '</div>' +
            '<div>' +
              '<h2 class="vehicle-name">' + escapeHtml(vehicleName) + '</h2>' +
              '<p class="vehicle-tagline">' + escapeHtml(tagline) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="km-formula">' + escapeHtml(formulaHtml) + '</div>' +
          '<div class="answer-recap">' + recapHtml + '</div>' +
          wikiExtraHtml +
          '<div class="rarity-meter">' +
            '<span>' + escapeHtml(rarityText) + '</span>' +
            '<div class="rarity-bar">' +
              '<div class="rarity-bar-fill" style="width: ' + rarityWidth + '%"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="reveal-map-card">' +
          '<div class="map-stage">' +
            MeddigMap.renderMapSvg(round.prevKm, {
              interactive: true,
              idPrefix: 'reveal',
              vehicleEmoji: round.tier > 0 ? tierInfo.emoji : '🚧'
            }) +
            '<div class="map-tooltip" role="status"></div>' +
          '</div>' +
          '<div class="city-quip-box">' +
            '<strong>' + escapeHtml(quipHeading) + '</strong>' +
            '<p style="margin:4px 0 0">' + escapeHtml(newStatus.milestoneQuip) + '</p>' +
          '</div>' +
        '</div>' +

        '<div class="reveal-actions">' +
          '<button type="button" class="btn btn-primary" id="btn-next-round">' + nextBtnLabel + '</button>' +
          (showMissedCustomBtn
            ? '<button type="button" class="btn btn-secondary" id="btn-add-missed-custom"' +
              (alreadyInCustom ? ' disabled' : '') + '>' +
              (alreadyInCustom ? '✓ Már a saját szótárban' : '+ Szótárba: „' + escapeHtml(round.lastRejected) + '”') +
              '</button>'
            : '') +
        '</div>' +
      '</section>';

    const mapCardEl = mainView.querySelector('.reveal-map-card');
    bindMapInteractions(mapCardEl);
    animateRevealMap(mapCardEl, round.prevKm, round.newKm);

    function advanceFromReveal() {
      if (!gameState) return;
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
        MeddigEngine.addCustomWord(round.catId, round.lastRejected);
        updateCustomDictBadge();
        btnMissedCustom.disabled = true;
        btnMissedCustom.textContent = '✓ Felvéve a saját szótárba';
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
    currentView = 'summary';

    const todayDay = MeddigEngine.getDayNumber();
    const isLiveToday = Boolean(puzzle.dayNum && puzzle.dayNum === todayDay);

    if (mode === 'practice' || !puzzle.dayNum) {
      const diff = (puzzle && puzzle.difficulty) || practiceDiff;
      setModePill(diff === 'hard' ? 'Gyakorló · 🔥 Nehéz' : 'Gyakorló menet');
    } else if (isLiveToday) {
      setModePill('Napi járat · #' + puzzle.dayNum);
    } else {
      setModePill('Archívum · #' + puzzle.dayNum);
    }

    const status = MeddigMap.getStopStatusForKm(totalKm);
    const destHeadline = totalKm >= TARGET_KM
      ? '🏁 Célba értél: ' + status.milestoneName + '!'
      : '📍 Elért állomás: ' + status.milestoneName;

    let quipText = status.milestoneQuip;
    if (totalKm < TARGET_KM) {
      quipText += ' (Sopronig még ' + (TARGET_KM - totalKm) + ' km hiányzott.)';
    }

    const customDict = MeddigEngine.getCustomDict();
    const puzzleCats = (puzzle && Array.isArray(puzzle.categories)) ? puzzle.categories : [];

    const roundsHtml = rounds.map((r, idx) => {
      const tInfo = MeddigEngine.TIERS[r.tier] || MeddigEngine.TIERS[0];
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

      const wikiSummaryTag = r.isWiki
        ? '<span class="wiki-badge">📚 Wikipédia' +
          escapeHtml(r.wikiViews ? ' · ~' + Number(r.wikiViews).toLocaleString('hu-HU') + ' havi néző' : '') +
          '</span>'
        : '';

      return (
        '<div class="round-row" data-tier="' + r.tier + '">' +
          '<div style="display:flex;align-items:center;gap:10px;flex:1 1 220px;min-width:0">' +
            '<span style="font-size:1.4rem;line-height:1;flex-shrink:0" aria-hidden="true">' + tInfo.emoji + '</span>' +
            '<div style="min-width:0">' +
              '<div style="font-size:13px;color:var(--text-muted);font-weight:600">' + (idx + 1) + '. ' + escapeHtml(r.prompt) + '</div>' +
              '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-weight:700">' +
                (r.tier > 0
                  ? '<span>' + escapeHtml(r.answer || '') + '</span>' +
                    (r.isCustom ? '<span class="custom-tag">Saját szótár</span>' : '') +
                    wikiSummaryTag
                  : (rejectedWord
                    ? '<span>Tipp: ' + escapeHtml(rejectedWord) + '</span>' + actionHtml
                    : '<span style="color:var(--text-muted)">Nem született érvényes válasz</span>')) +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="font-weight:800;white-space:nowrap">+' + r.km + ' km</div>' +
        '</div>'
      );
    }).join('');

    const gemsHtml = (puzzle.gems || []).filter(Boolean).map((gem) => {
      const gTier = MeddigEngine.TIERS[gem.tier] || MeddigEngine.TIERS[7];
      return (
        '<li>' +
          '<div style="font-size:12.5px;color:var(--text-muted);font-weight:600">' + escapeHtml(gem.prompt) + '</div>' +
          '<div style="margin-top:2px"><strong>' + gTier.emoji + ' ' + escapeHtml(gem.answer) + '</strong></div>' +
        '</li>'
      );
    }).join('');

    const countdownText = isLiveToday
      ? formatCountdownToMidnight()
      : (puzzle.dayNum
        ? 'Archív napi menet (#' + puzzle.dayNum + ' · ' + escapeHtml(puzzle.dateLabel) + ')'
        : 'Gyakorló menet — nem módosítja a napi sorozatot');

    mainView.innerHTML =
      '<section class="view-summary">' +
        '<div class="summary-hero">' +
          '<h1 class="summary-destination">' + escapeHtml(destHeadline) + '</h1>' +
          '<div class="summary-badge">' + totalKm + ' / 1200 km</div>' +
          '<p class="summary-quip">' + escapeHtml(quipText) + '</p>' +
          '<div class="summary-actions">' +
            '<button type="button" class="btn btn-primary" id="btn-share">Eredmény másolása</button>' +
            '<button type="button" class="btn btn-secondary" id="btn-play-practice">Gyakorló menet</button>' +
            '<button type="button" class="btn btn-text" id="btn-summary-archive">Archívum</button>' +
          '</div>' +
          '<p class="countdown-note" id="midnight-countdown">' + escapeHtml(countdownText) + '</p>' +
        '</div>' +

        '<div class="summary-map-card">' +
          '<div class="map-stage">' +
            MeddigMap.renderMapSvg(totalKm, {
              interactive: true,
              idPrefix: 'summary',
              vehicleEmoji: totalKm >= TARGET_KM ? '🏆' : getLastPositiveVehicleEmoji(rounds)
            }) +
            '<div class="map-tooltip" role="status"></div>' +
          '</div>' +
        '</div>' +

        '<div class="rounds-list" aria-label="Fordulók részletei">' +
          roundsHtml +
        '</div>' +

        '<div class="gems-card">' +
          '<h3>🛩️ Magángépes gyöngyszemek</h3>' +
          '<ul class="gems-list">' + gemsHtml + '</ul>' +
        '</div>' +
      '</section>';

    bindMapInteractions(mainView.querySelector('.summary-map-card'));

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

  // ==================== MODALS ====================
  function openModal(title, bodyHtml) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    btnModalClose.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function openArchiveModal() {
    const todayDay = MeddigEngine.getDayNumber();
    const history = MeddigEngine.getDailyHistory();

    if (todayDay <= 1) {
      openModal(
        'Archívum',
        '<p>Még nincs korábbi napi menet — holnap jelenik meg az első archív nap!</p>'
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

    openModal('Archívum', '<div class="archive-grid">' + items.join('') + '</div>');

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
          '<span>' + info.emoji + ' ' + escapeHtml(info.name) + '</span>' +
          '<div class="rarity-bar">' +
            '<div class="rarity-bar-fill" style="width: ' + pct + '%"></div>' +
          '</div>' +
          '<strong>' + count + '</strong>' +
        '</div>'
      );
    }).join('');

    const html =
      '<div class="stats-kpi-grid">' +
        '<div class="kpi-card"><strong style="font-size:1.3rem">' + stats.played + '</strong><span style="font-size:12.5px;color:var(--text-muted)">Lejátszott</span></div>' +
        '<div class="kpi-card"><strong style="font-size:1.3rem">' + stats.currentStreak + '</strong><span style="font-size:12.5px;color:var(--text-muted)">Sorozat</span></div>' +
        '<div class="kpi-card"><strong style="font-size:1.3rem">' + stats.bestStreak + '</strong><span style="font-size:12.5px;color:var(--text-muted)">Legjobb sorozat</span></div>' +
        '<div class="kpi-card"><strong style="font-size:1.3rem">' + avgKm + ' km</strong><span style="font-size:12.5px;color:var(--text-muted)">Átlag km</span></div>' +
        '<div class="kpi-card"><strong style="font-size:1.3rem">' + stats.bestKm + ' km</strong><span style="font-size:12.5px;color:var(--text-muted)">Rekord km</span></div>' +
        '<div class="kpi-card"><strong style="font-size:1.3rem">' + stats.sopronCount + '×</strong><span style="font-size:12.5px;color:var(--text-muted)">Sopron elérve</span></div>' +
      '</div>' +
      '<h3 style="margin:0;font-size:1rem">Járművek megoszlása</h3>' +
      '<div class="tier-dist-list">' + distRows + '</div>';

    openModal('Statisztika', html);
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
        '<p>Még nincs egyetlen saját szavad sem. Ha játék közben nem ismerünk fel egy érvényes válaszodat, a „+ Felveszem a saját szótáramba” gombbal bármikor felveheted (6. szint, Wizz Air értékkel).</p>';
      return;
    }

    const catMap = getCategoryPromptMap();
    const groupsHtml = entries.map(([catId, words]) => {
      const catTitle = catMap[catId] || catId;
      const pills = words.map((word) => (
        '<span class="custom-word-pill">' +
          '<span>' + escapeHtml(word) + '</span>' +
          '<button type="button" class="remove-word-btn" data-cat-id="' + escapeHtml(catId) + '" data-word="' + escapeHtml(word) + '" aria-label="Törlés">✕</button>' +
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
    openModal('Saját szótáram', '');
    renderCustomDictModalBody();
  }

  function openRulesModal() {
    const vehiclesHtml = [7, 6, 5, 4, 3, 2, 1, 0].map((t) => {
      const info = MeddigEngine.TIERS[t];
      const rangeStr = info.range
        ? MeddigEngine.formatHuDecimal(info.range[0]) + '–' + MeddigEngine.formatHuDecimal(info.range[1]) + '%'
        : '0 km';
      return (
        '<li>' +
          info.emoji + ' <strong>' + escapeHtml(info.name) + '</strong> — +' + info.km + ' km (' + escapeHtml(rangeStr) + ')' +
        '</li>'
      );
    }).join('');

    const stopsHtml = MeddigMap.STOPS.map((s) => (
      '<li><strong>' + escapeHtml(s.name) + '</strong> · ' + s.km + ' km</li>'
    )).join('');

    const html =
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Játékmenet</h3>' +
        '<ul class="rules-list">' +
          '<li><strong>64 kategória, 8 forduló:</strong> 4 témakörből (Magyarország, Általános, Játékos, Kvíz) 2-2 kategória, köztük <strong>🔥 nehezített napi kérdések</strong> (kezdőbetű, minimum szóhossz vagy tiltólista).</li>' +
          '<li><strong>Időmérés:</strong> 5 mp olvasási előidő (már ekkor is küldhetsz választ!), majd 25 mp aktív idő.</li>' +
          '<li><strong>Elfogadás &amp; Élő Wikipédia API:</strong> Ékezetfüggetlen, apró elgépeléseket elfogad, és ha nincs a helyi szótárban, élőben ellenőrzi a magyar Wikipédián (a havi nézettség dönt a járműről — a legritkább találat 🛩️ Orbán magángépe!).</li>' +
          '<li><strong>Saját szótár:</strong> A fel nem ismert, feltételeknek megfelelő választ egy kattintással felveheted (6. szintű Wizz Air érték).</li>' +
        '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Gyorsasági szorzók</h3>' +
        '<ul class="rules-list">' +
          '<li>⚡ Villámgyors (előidő vagy 0–5 mp) — <strong>×1,3</strong></li>' +
          '<li>💨 Gyors (5–12 mp) — <strong>×1,15</strong></li>' +
          '<li>⏱️ Normál (12–20 mp) — <strong>×1,0</strong></li>' +
          '<li>🐌 Lassú (20–25 mp) — <strong>×0,9</strong></li>' +
        '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">Járművek (ritkaság szerint)</h3>' +
        '<ul class="rules-list">' + vehiclesHtml + '</ul>' +
      '</div>' +
      '<div>' +
        '<h3 style="margin:0 0 8px;font-size:1rem">15 állomás Záhonytól Sopronig</h3>' +
        '<ul class="stops-list">' + stopsHtml + '</ul>' +
      '</div>';

    openModal('Szabályok & Útvonal', html);
  }

  function fetchExternalDailyData() {
    if (
      window.MEDDIG_BUNDLED_DAILY &&
      typeof window.MEDDIG_BUNDLED_DAILY === 'object' &&
      typeof MeddigEngine.registerExternalDailyData === 'function'
    ) {
      MeddigEngine.registerExternalDailyData(window.MEDDIG_BUNDLED_DAILY);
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
        }, 1200);
      }
      fetch('./daily-questions.json', controller ? { signal: controller.signal } : undefined)
        .then((res) => (res && res.ok ? res.json() : null))
        .then((json) => {
          if (json && typeof json === 'object' && typeof MeddigEngine.registerExternalDailyData === 'function') {
            MeddigEngine.registerExternalDailyData(json);
            if (currentView === 'home') {
              renderHome();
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
      showToast(muted ? 'Hangok elnémítva' : 'Hangok bekapcsolva');
    });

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

    renderHome();
    fetchExternalDailyData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
