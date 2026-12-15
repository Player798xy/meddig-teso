(function (root) {
  'use strict';

  const LAT0 = 47.16;
  const LON0 = 19.50;
  const COS_LAT = Math.cos((LAT0 * Math.PI) / 180);
  const WORLD_SCALE = 116;

  const SLAB_HEIGHT = 14;
  const HILL1_HEIGHT = 18.5;
  const HILL2_HEIGHT = 23.2;

  function latLonToWorld(lat, lon) {
    const wx = (lon - LON0) * COS_LAT * WORLD_SCALE;
    const wy = (LAT0 - lat) * WORLD_SCALE;
    return [Number(wx.toFixed(2)), Number(wy.toFixed(2))];
  }

  // Hungary border polygon (clockwise from Rajka/Sopron, refined contour)
  const BORDER_COORDS = [
    [48.01, 17.16], [47.92, 17.42], [47.82, 17.70], [47.76, 18.12], [47.79, 18.74],
    [47.82, 18.88], [48.06, 18.95], [48.10, 19.35], [48.18, 19.65], [48.21, 19.95],
    [48.28, 20.30], [48.49, 20.62], [48.55, 21.12], [48.56, 21.45], [48.41, 21.70],
    [48.36, 22.02], [48.41, 22.18], [48.27, 22.58], [48.09, 22.88], [47.94, 22.84],
    [47.76, 22.36], [47.55, 22.25], [47.24, 21.85], [46.96, 21.66], [46.67, 21.43],
    [46.32, 21.15], [46.16, 20.76], [46.12, 20.26], [46.15, 19.95], [45.98, 19.45],
    [45.93, 18.96], [45.80, 18.78], [45.75, 18.35], [45.80, 17.90], [45.95, 17.46],
    [46.23, 16.95], [46.39, 16.65], [46.47, 16.40], [46.84, 16.12], [46.98, 16.24],
    [47.25, 16.46], [47.41, 16.44], [47.69, 16.48], [47.76, 16.76], [47.69, 17.02],
    [47.88, 17.04]
  ];

  // Surrounding Central European neighbor border stubs on wz = 0 plane
  const NEIGHBOR_BORDERS = [
    [[48.01, 17.16], [48.18, 17.05], [48.55, 16.98], [48.95, 17.20]], // SK-AT
    [[48.01, 17.16], [47.88, 17.04], [47.69, 17.02]], // AT north
    [[47.88, 17.04], [47.98, 16.50], [48.15, 15.85]], // AT Danube
    [[46.84, 16.12], [46.62, 15.60], [46.50, 15.05]], // AT-SI
    [[46.47, 16.40], [46.22, 16.15], [45.92, 15.80]], // SI-HR
    [[45.93, 18.96], [45.65, 18.92], [45.28, 19.05], [44.95, 19.22]], // HR-RS
    [[46.15, 19.95], [45.82, 20.15], [45.32, 20.30]], // RS-RO north
    [[46.16, 20.76], [45.95, 21.15], [45.75, 21.65]], // RO Banat
    [[47.24, 21.85], [47.10, 22.35], [47.18, 22.85]], // RO Crisana
    [[48.09, 22.88], [48.20, 23.40], [48.02, 23.95]], // UA-RO
    [[48.41, 22.18], [48.65, 22.30], [48.92, 22.55]], // UA-SK
    [[48.55, 21.12], [48.85, 21.25], [49.15, 21.18]], // SK Kosice
    [[48.10, 19.35], [48.48, 19.30], [48.85, 19.15]]  // SK Zvolen
  ];

  // Elevated 3D relief highlands: Tier 1 plateaus (wz 14 -> 18.5)
  const HIGHLANDS_L1 = [
    // Eszaki-kozephegyseg (Borsod, Matra, Bukk, Borzsony)
    [[47.83, 18.88], [48.02, 18.98], [48.08, 19.38], [48.05, 19.85], [48.18, 20.45],
     [48.35, 21.25], [48.22, 21.52], [47.95, 21.02], [47.78, 20.32], [47.74, 19.65], [47.78, 19.15]],
    // Dunantuli-kozephegyseg (Bakony, Vertes, Pilis, Gerecse)
    [[47.02, 17.35], [47.28, 17.55], [47.55, 18.12], [47.72, 18.68], [47.58, 18.92],
     [47.34, 18.74], [47.12, 18.28], [46.96, 17.78]],
    // Mecsek & Baranyai-dombsag
    [[46.08, 17.92], [46.22, 18.08], [46.24, 18.48], [46.12, 18.58], [46.02, 18.30]],
    // Alpokalja (Koszegi & Soproni hegyseg)
    [[47.26, 16.48], [47.46, 16.45], [47.70, 16.49], [47.66, 16.65], [47.36, 16.62]]
  ];

  // Tier 2 crests (wz 18.5 -> 23.2)
  const HIGHLANDS_L2 = [
    // Matra & Kekes
    [[47.82, 19.78], [47.92, 19.95], [47.90, 20.18], [47.79, 20.08]],
    // Bukk & Zemplen crest
    [[48.02, 20.36], [48.15, 20.54], [48.08, 20.72], [47.95, 20.54]],
    // Bakony summit
    [[47.14, 17.64], [47.26, 17.80], [47.20, 18.02], [47.08, 17.85]],
    // Koszegi crest
    [[47.33, 16.46], [47.42, 16.47], [47.40, 16.56], [47.32, 16.54]]
  ];

  // Lakes
  const BALATON_COORDS = [
    [46.72, 17.25], [46.81, 17.45], [46.88, 17.70], [46.93, 17.88],
    [47.04, 18.14], [46.98, 18.17], [46.86, 17.92], [46.77, 17.64], [46.71, 17.34]
  ];
  const VELENCE_COORDS = [
    [47.19, 18.56], [47.21, 18.61], [47.20, 18.66], [47.18, 18.62]
  ];
  const TISZA_LAKE_COORDS = [
    [47.56, 20.62], [47.64, 20.72], [47.60, 20.79], [47.52, 20.70]
  ];
  const FERTO_COORDS = [
    [47.67, 16.70], [47.84, 16.78], [47.82, 16.86], [47.66, 16.78]
  ];

  // Rivers
  const DANUBE_COORDS = [
    [48.01, 17.16], [47.82, 17.68], [47.74, 18.14], [47.79, 18.74],
    [47.78, 18.96], [47.62, 19.08], [47.49, 19.05], [47.18, 18.92],
    [46.85, 18.93], [46.50, 18.93], [46.18, 18.94], [45.93, 18.76]
  ];
  const TISZA_COORDS = [
    [48.09, 22.88], [48.16, 22.35], [48.41, 22.17], [48.18, 21.48],
    [47.96, 21.05], [47.62, 20.68], [47.17, 20.20], [46.72, 20.15],
    [46.25, 20.15], [46.12, 20.10]
  ];
  const RABA_COORDS = [
    [46.96, 16.26], [47.16, 16.75], [47.42, 17.18], [47.68, 17.64]
  ];
  const KOROS_COORDS = [
    [46.96, 21.62], [46.94, 21.12], [46.88, 20.55], [46.72, 20.16]
  ];
  const DRAVA_COORDS = [
    [46.23, 16.95], [45.96, 17.46], [45.80, 17.90], [45.75, 18.35]
  ];

  // Secondary Hungarian towns (contextual geography labels)
  const SECONDARY_TOWNS = [
    { name: 'Miskolc', lat: 48.103, lon: 20.778 },
    { name: 'Tokaj', lat: 48.120, lon: 21.410 },
    { name: 'Kecskemét', lat: 46.896, lon: 19.689 },
    { name: 'Békéscsaba', lat: 46.674, lon: 21.091 },
    { name: 'Kaposvár', lat: 46.359, lon: 17.797 },
    { name: 'Zalaegerszeg', lat: 46.842, lon: 16.842 },
    { name: 'Székesfehérvár', lat: 47.186, lon: 18.422 },
    { name: 'Tatabánya', lat: 47.569, lon: 18.405 },
    { name: 'Salgótarján', lat: 48.094, lon: 19.800 },
    { name: 'Szekszárd', lat: 46.347, lon: 18.706 },
    { name: 'Baja', lat: 46.181, lon: 18.954 },
    { name: 'Keszthely', lat: 46.766, lon: 17.246 },
    { name: 'Hévíz', lat: 46.789, lon: 17.187 },
    { name: 'Mohács', lat: 45.993, lon: 18.683 }
  ].map((t) => {
    const [wx, wy] = latLonToWorld(t.lat, t.lon);
    return { ...t, wx, wy };
  });

  function convertPolygon(coords) {
    return coords.map((c) => latLonToWorld(c[0], c[1]));
  }

  const WORLD_BORDER = convertPolygon(BORDER_COORDS);
  const WORLD_NEIGHBORS = NEIGHBOR_BORDERS.map(convertPolygon);
  const WORLD_HILLS_L1 = HIGHLANDS_L1.map(convertPolygon);
  const WORLD_HILLS_L2 = HIGHLANDS_L2.map(convertPolygon);
  const WORLD_LAKES = [
    convertPolygon(BALATON_COORDS),
    convertPolygon(VELENCE_COORDS),
    convertPolygon(TISZA_LAKE_COORDS),
    convertPolygon(FERTO_COORDS)
  ];
  const WORLD_RIVERS = [
    convertPolygon(DANUBE_COORDS),
    convertPolygon(TISZA_COORDS),
    convertPolygon(RABA_COORDS),
    convertPolygon(KOROS_COORDS),
    convertPolygon(DRAVA_COORDS)
  ];

  function getStops() {
    const src = (root.MeddigMap && Array.isArray(root.MeddigMap.STOPS)) ? root.MeddigMap.STOPS : [];
    return src.map((s, idx) => {
      const [wx, wy] = latLonToWorld(s.lat, s.lon);
      return { ...s, idx, wx, wy };
    });
  }

  function catmullRom(p0, p1, p2, p3, t, tension) {
    const s = (1 - tension) * 0.5;
    const t2 = t * t;
    const t3 = t2 * t;
    const m1x = (p2[0] - p0[0]) * s;
    const m1y = (p2[1] - p0[1]) * s;
    const m2x = (p3[0] - p1[0]) * s;
    const m2y = (p3[1] - p1[1]) * s;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return [
      h00 * p1[0] + h10 * m1x + h01 * p2[0] + h11 * m2x,
      h00 * p1[1] + h10 * m1y + h01 * p2[1] + h11 * m2y
    ];
  }

  function getSplinePointAtKm(km) {
    const stops = getStops();
    if (stops.length === 0) return { wx: 0, wy: 0, stopIndex: 0 };
    const clamped = Math.max(0, Number(km) || 0);
    if (clamped === 0) {
      return { wx: stops[0].wx, wy: stops[0].wy, stopIndex: 0 };
    }
    const lastIdx = stops.length - 1;
    const last = stops[lastIdx];
    if (clamped >= last.km) {
      const extra = Math.min(48, ((clamped - last.km) / 300) * 44);
      return {
        wx: Number((last.wx - extra * 0.68).toFixed(2)),
        wy: Number((last.wy - extra * 0.73).toFixed(2)),
        stopIndex: lastIdx
      };
    }

    for (let i = 0; i < lastIdx; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (clamped >= a.km && clamped <= b.km) {
        const t = (clamped - a.km) / Math.max(1, b.km - a.km);
        const p0 = stops[Math.max(0, i - 1)];
        const p3 = stops[Math.min(lastIdx, i + 2)];
        const [wx, wy] = catmullRom(
          [p0.wx, p0.wy],
          [a.wx, a.wy],
          [b.wx, b.wy],
          [p3.wx, p3.wy],
          t,
          0.45
        );
        return {
          wx: Number(wx.toFixed(2)),
          wy: Number(wy.toFixed(2)),
          stopIndex: i
        };
      }
    }
    return { wx: last.wx, wy: last.wy, stopIndex: lastIdx };
  }

  function buildRouteSpline(maxKm, samplesPerSeg) {
    const stops = getStops();
    if (stops.length === 0) return [];
    const steps = samplesPerSeg || 12;
    const targetKm = Math.max(0, Number(maxKm) || 0);
    const pts = [[stops[0].wx, stops[0].wy]];
    if (targetKm === 0) return pts;

    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (targetKm < a.km) break;
      const segMaxT = targetKm >= b.km ? 1 : (targetKm - a.km) / Math.max(1, b.km - a.km);
      const p0 = stops[Math.max(0, i - 1)];
      const p3 = stops[Math.min(stops.length - 1, i + 2)];
      const nSub = Math.max(1, Math.ceil(steps * segMaxT));
      for (let s = 1; s <= nSub; s++) {
        const t = Math.min(segMaxT, (s / nSub) * segMaxT);
        pts.push(catmullRom(
          [p0.wx, p0.wy],
          [a.wx, a.wy],
          [b.wx, b.wy],
          [p3.wx, p3.wy],
          t,
          0.45
        ));
      }
      if (targetKm < b.km) return pts;
    }

    const last = stops[stops.length - 1];
    if (targetKm > last.km) {
      const endPt = getSplinePointAtKm(targetKm);
      pts.push([endPt.wx, endPt.wy]);
    }
    return pts;
  }

  function getUpcomingStops(km, count) {
    const stops = getStops();
    const limit = typeof count === 'number' ? count : 3;
    const curKm = Math.max(0, Number(km) || 0);
    const out = [];
    for (let i = 0; i < stops.length; i++) {
      const s = stops[i];
      if (s.km > curKm) {
        out.push({
          name: s.name,
          km: s.km,
          remainingKm: Math.max(1, Math.round(s.km - curKm))
        });
        if (out.length >= limit) break;
      }
    }
    return out;
  }

  // Exact camera projection looking from South & above toward North
  function project3D(wx, wy, wz, cam, w, h) {
    const dx = wx - cam.tx;
    const dy = wy - cam.ty;
    const dz = wz;
    const cosY = Math.cos(cam.yaw || 0);
    const sinY = Math.sin(cam.yaw || 0);
    const rx = dx * cosY - dy * sinY;
    const ry = dx * sinY + dy * cosY;

    const pitch = typeof cam.pitch === 'number' ? cam.pitch : 0.72;
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const cy = ry * cosP - dz * sinP;
    const cz = Math.max(45, cam.dist - ry * sinP - dz * cosP);
    const focal = cam.focal || Math.min(w, h) * 1.18;
    const scale = focal / cz;
    return {
      sx: w * 0.5 + rx * scale,
      sy: h * 0.52 + cy * scale,
      scale,
      depth: cz
    };
  }

  function getThemePalette() {
    const isDark =
      root.document &&
      root.document.documentElement &&
      root.document.documentElement.getAttribute('data-theme') === 'dark';

    if (isDark) {
      return {
        isDark: true,
        bgTop: '#0d1018',
        bgBottom: '#151b2a',
        gridDot: 'rgba(243, 238, 217, 0.08)',
        neighborLine: '#2b3348',
        baseShadow: 'rgba(0, 0, 0, 0.62)',
        wallDark: '#121520',
        wallMid: '#1a1f2e',
        wallLight: '#242b40',
        landTop: '#232838',
        landStroke: '#f3eed9',
        hill1Top: '#2c344a',
        hill1WallDark: '#181c29',
        hill1WallLight: '#232a3d',
        hill1Stroke: 'rgba(243, 238, 217, 0.42)',
        hill2Top: '#36415c',
        hill2WallDark: '#1d2233',
        hill2WallLight: '#293148',
        hill2Stroke: 'rgba(243, 238, 217, 0.5)',
        waterFill: '#38bdf8',
        waterStroke: '#0284c7',
        routeBase: '#4c546e',
        routeGlow: 'rgba(255, 107, 107, 0.35)',
        routeCasing: '#111111',
        routeProgress: '#ff6b6b',
        routeHighlight: '#ffd43b',
        stopStem: '#f3eed9',
        stopHead: '#1d1d24',
        stopPassed: '#ffd43b',
        stopEndpoint: '#ff6b6b',
        stopBorder: '#f3eed9',
        stopRipple: '#ffd43b',
        labelText: '#f7f4e8',
        labelMuted: '#9aa4bd',
        labelHalo: '#111521',
        townDot: '#49526c',
        pinBg: '#ffd43b',
        pinBorder: '#111111',
        pinShadow: 'rgba(0, 0, 0, 0.65)',
        pinPulse: 'rgba(255, 107, 107, 0.5)'
      };
    }

    return {
      isDark: false,
      bgTop: '#f5eed6',
      bgBottom: '#eae0be',
      gridDot: 'rgba(17, 17, 17, 0.08)',
      neighborLine: '#c5b994',
      baseShadow: 'rgba(17, 17, 17, 0.22)',
      wallDark: '#b8aa82',
      wallMid: '#cfc29c',
      wallLight: '#e3d7b3',
      landTop: '#ffffff',
      landStroke: '#111111',
      hill1Top: '#e3f4c4',
      hill1WallDark: '#9ebb6e',
      hill1WallLight: '#b9d687',
      hill1Stroke: '#111111',
      hill2Top: '#cae896',
      hill2WallDark: '#87a855',
      hill2WallLight: '#a2c46c',
      hill2Stroke: '#111111',
      waterFill: '#38bdf8',
      waterStroke: '#111111',
      routeBase: '#c8be9f',
      routeGlow: 'rgba(255, 89, 94, 0.24)',
      routeCasing: '#111111',
      routeProgress: '#ff595e',
      routeHighlight: '#ffca3a',
      stopStem: '#111111',
      stopHead: '#ffffff',
      stopPassed: '#ffca3a',
      stopEndpoint: '#ff595e',
      stopBorder: '#111111',
      stopRipple: '#ff595e',
      labelText: '#111111',
      labelMuted: '#5b564a',
      labelHalo: '#ffffff',
      townDot: '#948b75',
      pinBg: '#ffca3a',
      pinBorder: '#111111',
      pinShadow: 'rgba(17, 17, 17, 0.34)',
      pinPulse: 'rgba(255, 89, 94, 0.42)'
    };
  }

  // Preload offline SVG data-URI images into canvas-ready Image cache
  const IMG_CACHE = Object.create(null);

  function getCachedVehicleImage(keyOrTier, onLoadCb) {
    if (typeof Image !== 'function') return null;
    const raw = String(keyOrTier == null ? 'logo' : keyOrTier);
    const cacheKey = /^[0-7]$/.test(raw) ? 'tier' + raw : (raw === 'trophy' ? 'trophy' : 'logo');
    if (IMG_CACHE[cacheKey]) {
      return IMG_CACHE[cacheKey];
    }
    if (!root.MeddigAssets) return null;
    const url = cacheKey.startsWith('tier')
      ? root.MeddigAssets.getTierImgUrl(Number(cacheKey.slice(4)))
      : root.MeddigAssets.getAssetUrl(cacheKey);
    if (!url) return null;

    const img = new Image();
    const entry = { img, loaded: false };
    IMG_CACHE[cacheKey] = entry;
    img.onload = () => {
      entry.loaded = true;
      if (typeof onLoadCb === 'function') onLoadCb();
    };
    img.src = url;
    return entry;
  }

  function lerpColor(hexA, hexB, hexC, t) {
    // Choose discrete crisp Neo-Brutalist shading based on directional light factor t in [0, 1]
    if (t < 0.34) return hexA;
    if (t < 0.68) return hexB;
    return hexC;
  }

  function prefersReducedMotion() {
    return Boolean(
      root.matchMedia &&
      root.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function mount(container, options) {
    if (!container || typeof document === 'undefined') {
      return {
        setKm() {},
        setVehicleTier() {},
        setMode() {},
        animateToKm() {},
        refreshTheme() {},
        resize() {},
        destroy() {}
      };
    }

    const opts = options || {};
    let currentKm = Math.max(0, Number(opts.km) || 0);
    let vehicleTier = opts.vehicleTier != null ? opts.vehicleTier : 'logo';
    let camMode = opts.mode === 'overview' ? 'overview' : 'follow';
    const interactive = opts.interactive !== false;
    const onStopSelect = typeof opts.onStopSelect === 'function' ? opts.onStopSelect : null;
    const onModeChange = typeof opts.onModeChange === 'function' ? opts.onModeChange : null;

    const canvas = document.createElement('canvas');
    canvas.className = 'map-3d-canvas';
    canvas.setAttribute('aria-label', 'Interaktív 3D Magyarország domborzati térkép Záhonytól Sopronig');
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const stops = getStops();
    const FULL_ROUTE_PTS = buildRouteSpline(1200, 12);

    let width = container.clientWidth || 680;
    let height = container.clientHeight || 420;
    let dpr = Math.min(2, root.devicePixelRatio || 1);

    let palette = getThemePalette();
    let destroyed = false;
    let rafId = null;
    let needsDraw = true;
    let resizeObs = null;

    // Camera state + user offsets
    let manualYaw = 0;
    let manualPitchDelta = 0;
    let manualPanX = 0;
    let manualPanY = 0;
    let manualDistScale = 1;

    function getTargetCamera(mode) {
      const aspect = Math.max(0.55, width / Math.max(1, height));
      if (mode === 'overview') {
        const fitDist = aspect < 1 ? (670 / Math.max(0.68, aspect)) * 0.88 : 540;
        return {
          tx: manualPanX,
          ty: -6 + manualPanY,
          dist: Math.max(250, Math.min(980, fitDist * manualDistScale)),
          pitch: Math.max(0.35, Math.min(1.08, 0.64 + manualPitchDelta)),
          yaw: Math.max(-0.55, Math.min(0.55, manualYaw))
        };
      }

      // 'follow' mode: focus around active position biased slightly toward next stop
      const curPos = getSplinePointAtKm(currentKm);
      const nextStop = stops[Math.min(stops.length - 1, curPos.stopIndex + 1)] || stops[0];
      const targetX = curPos.wx * 0.72 + nextStop.wx * 0.28 + manualPanX;
      const targetY = curPos.wy * 0.72 + nextStop.wy * 0.28 + manualPanY;
      const baseDist = aspect < 0.85 ? 365 : 310;
      return {
        tx: targetX,
        ty: targetY,
        dist: Math.max(200, Math.min(720, baseDist * manualDistScale)),
        pitch: Math.max(0.38, Math.min(1.08, 0.86 + manualPitchDelta)),
        yaw: Math.max(-0.55, Math.min(0.55, manualYaw))
      };
    }

    const initialCam = getTargetCamera(camMode);
    const cam = {
      tx: initialCam.tx,
      ty: initialCam.ty,
      dist: initialCam.dist,
      pitch: initialCam.pitch,
      yaw: initialCam.yaw,
      focal: Math.min(width, height) * 1.18
    };

    // Route & stop ripple state
    const stopRipples = Object.create(null);
    let animTravel = null;
    let hitStops = [];

    function scheduleDraw() {
      needsDraw = true;
    }

    // Preload all icons so switching vehicle tiers is instantaneous
    for (let t = 0; t <= 7; t++) {
      getCachedVehicleImage(t, scheduleDraw);
    }
    getCachedVehicleImage('logo', scheduleDraw);
    getCachedVehicleImage('trophy', scheduleDraw);

    function resize() {
      if (destroyed) return;
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(120, Math.round(rect.width || container.clientWidth || 680));
      const nextH = Math.max(120, Math.round(rect.height || container.clientHeight || 420));
      dpr = Math.min(2, root.devicePixelRatio || 1);
      if (nextW !== width || nextH !== height || canvas.width !== Math.round(nextW * dpr)) {
        width = nextW;
        height = nextH;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        cam.focal = Math.min(width, height) * 1.18;
        needsDraw = true;
      }
    }

    function drawExtrudedSlab(polyPts, zBot, zTop, topColor, topStroke, wallDark, wallMid, wallLight, drawShadow) {
      if (drawShadow) {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < polyPts.length; i++) {
          const p = project3D(polyPts[i][0] + 6, polyPts[i][1] + 9, 0, cam, width, height);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.closePath();
        ctx.fillStyle = palette.baseShadow;
        ctx.fill();
        ctx.restore();
      }

      // Build and sort wall quads back-to-front
      const quads = [];
      for (let i = 0; i < polyPts.length; i++) {
        const a = polyPts[i];
        const b = polyPts[(i + 1) % polyPts.length];
        const pA0 = project3D(a[0], a[1], zBot, cam, width, height);
        const pB0 = project3D(b[0], b[1], zBot, cam, width, height);
        const pB1 = project3D(b[0], b[1], zTop, cam, width, height);
        const pA1 = project3D(a[0], a[1], zTop, cam, width, height);

        // Outward normal for clockwise polygon: (dy, -dx)
        const ex = b[0] - a[0];
        const ey = b[1] - a[1];
        const len = Math.hypot(ex, ey) || 1;
        const nx = ey / len;
        const ny = -ex / len;
        // Light direction from NW (-0.65, -0.75)
        const light = Math.max(0, Math.min(1, 0.5 + (nx * -0.65 + ny * -0.75) * 0.5));
        const depth = (pA0.depth + pB0.depth) * 0.5;
        quads.push({ pA0, pB0, pB1, pA1, depth, light });
      }
      quads.sort((u, v) => v.depth - u.depth);

      for (let i = 0; i < quads.length; i++) {
        const q = quads[i];
        ctx.beginPath();
        ctx.moveTo(q.pA0.sx, q.pA0.sy);
        ctx.lineTo(q.pB0.sx, q.pB0.sy);
        ctx.lineTo(q.pB1.sx, q.pB1.sy);
        ctx.lineTo(q.pA1.sx, q.pA1.sy);
        ctx.closePath();
        ctx.fillStyle = lerpColor(wallDark, wallMid, wallLight, q.light);
        ctx.fill();
      }

      // Top face polygon
      ctx.beginPath();
      for (let i = 0; i < polyPts.length; i++) {
        const p = project3D(polyPts[i][0], polyPts[i][1], zTop, cam, width, height);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.closePath();
      ctx.fillStyle = topColor;
      ctx.fill();
      if (topStroke) {
        ctx.lineWidth = drawShadow ? 2.2 : 1.3;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = topStroke;
        ctx.stroke();
      }
    }

    function boxesOverlap(a, b) {
      return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
    }

    function drawFrame(now) {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Background sky/basin gradient + subtle dot grid
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, palette.bgTop);
      grad.addColorStop(1, palette.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Perspective floor grid lines (wz = 0)
      ctx.fillStyle = palette.gridDot;
      for (let gx = -320; gx <= 320; gx += 40) {
        for (let gy = -200; gy <= 200; gy += 40) {
          const gp = project3D(gx, gy, 0, cam, width, height);
          if (gp.sx >= -10 && gp.sx <= width + 10 && gp.sy >= -10 && gp.sy <= height + 10) {
            ctx.beginPath();
            ctx.arc(gp.sx, gp.sy, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Neighbor borders on wz = 0
      ctx.save();
      ctx.strokeStyle = palette.neighborLine;
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 5]);
      for (let i = 0; i < WORLD_NEIGHBORS.length; i++) {
        const line = WORLD_NEIGHBORS[i];
        ctx.beginPath();
        for (let j = 0; j < line.length; j++) {
          const p = project3D(line[j][0], line[j][1], 0, cam, width, height);
          if (j === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 2. Extruded 3D Hungary slab & highlands
      drawExtrudedSlab(
        WORLD_BORDER, 0, SLAB_HEIGHT,
        palette.landTop, palette.landStroke,
        palette.wallDark, palette.wallMid, palette.wallLight,
        true
      );

      for (let i = 0; i < WORLD_HILLS_L1.length; i++) {
        drawExtrudedSlab(
          WORLD_HILLS_L1[i], SLAB_HEIGHT, HILL1_HEIGHT,
          palette.hill1Top, palette.hill1Stroke,
          palette.hill1WallDark, palette.hill1WallDark, palette.hill1WallLight,
          false
        );
      }

      for (let i = 0; i < WORLD_HILLS_L2.length; i++) {
        drawExtrudedSlab(
          WORLD_HILLS_L2[i], HILL1_HEIGHT, HILL2_HEIGHT,
          palette.hill2Top, palette.hill2Stroke,
          palette.hill2WallDark, palette.hill2WallDark, palette.hill2WallLight,
          false
        );
      }

      // 3. Rivers & Lakes on surface
      const waterZ = SLAB_HEIGHT + 0.18;
      ctx.save();
      ctx.strokeStyle = palette.waterFill;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < WORLD_RIVERS.length; i++) {
        const riv = WORLD_RIVERS[i];
        ctx.lineWidth = i < 2 ? Math.max(1.8, 2.7 * (520 / cam.dist)) : Math.max(1.2, 1.8 * (520 / cam.dist));
        ctx.beginPath();
        for (let j = 0; j < riv.length; j++) {
          const p = project3D(riv[j][0], riv[j][1], waterZ, cam, width, height);
          if (j === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }

      for (let i = 0; i < WORLD_LAKES.length; i++) {
        const lake = WORLD_LAKES[i];
        ctx.beginPath();
        for (let j = 0; j < lake.length; j++) {
          const p = project3D(lake[j][0], lake[j][1], waterZ, cam, width, height);
          if (j === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.closePath();
        ctx.fillStyle = palette.waterFill;
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = palette.waterStroke;
        ctx.stroke();
      }
      ctx.restore();

      // 4. Curved 3D Route (Base dashed + Progress glowing solid)
      const routeZ = SLAB_HEIGHT + 0.75;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Full route dashed guide
      ctx.beginPath();
      for (let i = 0; i < FULL_ROUTE_PTS.length; i++) {
        const p = project3D(FULL_ROUTE_PTS[i][0], FULL_ROUTE_PTS[i][1], routeZ, cam, width, height);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.lineWidth = camMode === 'follow' ? 4 : 3;
      ctx.strokeStyle = palette.routeBase;
      ctx.setLineDash([7, 7]);
      ctx.stroke();

      // Traveled route
      if (currentKm > 0) {
        const progPts = buildRouteSpline(currentKm, 12);
        if (progPts.length > 1) {
          ctx.setLineDash([]);
          ctx.beginPath();
          for (let i = 0; i < progPts.length; i++) {
            const p = project3D(progPts[i][0], progPts[i][1], routeZ + 0.25, cam, width, height);
            if (i === 0) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
          }
          ctx.lineWidth = camMode === 'follow' ? 7.5 : 5.5;
          ctx.strokeStyle = palette.routeCasing;
          ctx.stroke();

          ctx.lineWidth = camMode === 'follow' ? 4.5 : 3.2;
          ctx.strokeStyle = palette.routeProgress;
          ctx.stroke();
        }
      }
      ctx.restore();

      // Placed label bounding boxes for collision avoidance
      const placedBoxes = [];

      // 5. Standing 3D City Pins (sorted back-to-front)
      const stopProj = stops.map((s) => {
        const isEnd = s.idx === 0 || s.idx === stops.length - 1;
        const passed = currentKm >= s.km;
        const stemH = isEnd ? SLAB_HEIGHT + 12.5 : SLAB_HEIGHT + 8.5;
        const base = project3D(s.wx, s.wy, SLAB_HEIGHT + 0.35, cam, width, height);
        const top = project3D(s.wx, s.wy, stemH, cam, width, height);
        return { s, isEnd, passed, base, top, depth: base.depth };
      });
      stopProj.sort((a, b) => b.depth - a.depth);

      const nextHitStops = [];
      for (let i = 0; i < stopProj.length; i++) {
        const item = stopProj[i];
        const { s, isEnd, passed, base, top } = item;

        // Animated ripple ring when stop just passed
        const rippleAt = stopRipples[s.idx];
        if (rippleAt && !prefersReducedMotion()) {
          const age = (now - rippleAt) / 720;
          if (age >= 0 && age < 1) {
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(
              base.sx, base.sy,
              (6 + age * 18) * Math.max(0.75, base.scale * 0.9),
              (3.5 + age * 10) * Math.max(0.75, base.scale * 0.9),
              0, 0, Math.PI * 2
            );
            ctx.strokeStyle = palette.stopRipple;
            ctx.globalAlpha = 1 - age;
            ctx.lineWidth = 2.4;
            ctx.stroke();
            ctx.restore();
          } else if (age >= 1) {
            delete stopRipples[s.idx];
          }
        }

        // Ground shadow ring
        ctx.beginPath();
        ctx.ellipse(base.sx, base.sy, isEnd ? 5.2 : 3.8, isEnd ? 2.8 : 2, 0, 0, Math.PI * 2);
        ctx.fillStyle = palette.baseShadow;
        ctx.fill();

        // 3D Vertical Stem
        ctx.beginPath();
        ctx.moveTo(base.sx, base.sy);
        ctx.lineTo(top.sx, top.sy);
        ctx.lineWidth = isEnd ? 2.6 : 2;
        ctx.strokeStyle = palette.stopStem;
        ctx.stroke();

        // Pin Head
        const headR = isEnd ? 6.2 : (passed ? 4.8 : 3.8);
        ctx.beginPath();
        ctx.arc(top.sx, top.sy, headR, 0, Math.PI * 2);
        ctx.fillStyle = isEnd ? palette.stopEndpoint : (passed ? palette.stopPassed : palette.stopHead);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = palette.stopBorder;
        ctx.stroke();

        nextHitStops.push({
          idx: s.idx,
          sx: top.sx,
          sy: top.sy,
          r: Math.max(18, headR + 14),
          stop: s
        });
      }
      hitStops = nextHitStops;

      // Secondary towns (contextual dots when zoomed in or spacious)
      if (cam.dist < 590) {
        ctx.save();
        ctx.font = '700 10.5px "Inter", "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < SECONDARY_TOWNS.length; i++) {
          const t = SECONDARY_TOWNS[i];
          const p = project3D(t.wx, t.wy, SLAB_HEIGHT + 0.4, cam, width, height);
          if (p.sx < 24 || p.sx > width - 24 || p.sy < 24 || p.sy > height - 24) continue;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = palette.townDot;
          ctx.fill();

          if (cam.dist < 460) {
            const tw = ctx.measureText(t.name).width;
            const box = { x1: p.sx + 5, y1: p.sy - 7, x2: p.sx + 9 + tw, y2: p.sy + 7 };
            if (!placedBoxes.some((b) => boxesOverlap(box, b))) {
              placedBoxes.push(box);
              ctx.lineWidth = 3;
              ctx.lineJoin = 'round';
              ctx.strokeStyle = palette.labelHalo;
              ctx.strokeText(t.name, p.sx + 6, p.sy);
              ctx.fillStyle = palette.labelMuted;
              ctx.fillText(t.name, p.sx + 6, p.sy);
            }
          }
        }
        ctx.restore();
      }

      // Precompute 3D floating vehicle marker coordinates so stop labels avoid overlapping the puck
      const vWorld = getSplinePointAtKm(currentKm);
      const isPlane = vehicleTier === 6 || vehicleTier === 7;
      const baseAlt = isPlane ? SLAB_HEIGHT + 28 : SLAB_HEIGHT + 16;
      const bob = prefersReducedMotion() ? 0 : Math.sin(now * 0.0032) * 2.1;
      const vGround = project3D(vWorld.wx, vWorld.wy, SLAB_HEIGHT + 0.4, cam, width, height);
      const vHead = project3D(vWorld.wx, vWorld.wy, baseAlt + bob, cam, width, height);
      const puckR = camMode === 'follow' ? 19 : 16.5;
      const puckBox = {
        x1: vHead.sx - puckR - 3,
        y1: vHead.sy - puckR - 3,
        x2: vHead.sx + puckR + 3,
        y2: vHead.sy + puckR + 3
      };

      // Draw upright route stop labels (prioritized: endpoints first, then passed/nearest)
      const labelOrder = stopProj.slice().sort((a, b) => {
        const scoreA = (a.isEnd ? 100 : 0) + (a.passed ? 20 : 0) - a.depth * 0.01;
        const scoreB = (b.isEnd ? 100 : 0) + (b.passed ? 20 : 0) - b.depth * 0.01;
        return scoreB - scoreA;
      });

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      for (let i = 0; i < labelOrder.length; i++) {
        const { s, isEnd, top } = labelOrder[i];
        if (top.sx < 14 || top.sx > width - 14 || top.sy < 18 || top.sy > height - 12) continue;

        ctx.font = isEnd
          ? '900 13px "Inter", "Segoe UI", Roboto, sans-serif'
          : '800 11.5px "Inter", "Segoe UI", Roboto, sans-serif';
        const tw = ctx.measureText(s.name).width;
        const lx = Math.max(tw * 0.5 + 8, Math.min(width - tw * 0.5 - 8, top.sx));
        let ly = top.sy - (isEnd ? 9 : 7);
        let box = { x1: lx - tw * 0.5 - 4, y1: ly - 15, x2: lx + tw * 0.5 + 4, y2: ly + 2 };

        if (boxesOverlap(box, puckBox)) {
          ly = Math.max(18, vHead.sy - puckR - 4);
          box = { x1: lx - tw * 0.5 - 4, y1: ly - 15, x2: lx + tw * 0.5 + 4, y2: ly + 2 };
        }

        if (!isEnd && placedBoxes.some((b) => boxesOverlap(box, b))) {
          continue;
        }
        placedBoxes.push(box);

        ctx.lineWidth = 3.6;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = palette.labelHalo;
        ctx.strokeText(s.name, lx, ly);
        ctx.fillStyle = palette.labelText;
        ctx.fillText(s.name, lx, ly);
      }
      ctx.restore();

      // 6. Floating 3D Vehicle Marker

      // Ground pulse + shadow ellipse
      if (!prefersReducedMotion()) {
        const pulsePhase = ((now % 2000) / 2000);
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(vGround.sx, vGround.sy, 8 + pulsePhase * 16, 4.5 + pulsePhase * 9, 0, 0, Math.PI * 2);
        ctx.strokeStyle = palette.pinPulse;
        ctx.globalAlpha = Math.max(0, 1 - pulsePhase);
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      }

      ctx.beginPath();
      ctx.ellipse(vGround.sx, vGround.sy, 9.5, 5.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = palette.pinShadow;
      ctx.fill();

      // Vertical tether line
      ctx.beginPath();
      ctx.moveTo(vGround.sx, vGround.sy);
      ctx.lineTo(vHead.sx, vHead.sy);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = palette.stopStem;
      ctx.stroke();

      // Neo-Brutalist Hard-Shadowed Vehicle Puck
      ctx.beginPath();
      ctx.arc(vHead.sx + 3, vHead.sy + 3, puckR, 0, Math.PI * 2);
      ctx.fillStyle = '#111111';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(vHead.sx, vHead.sy, puckR, 0, Math.PI * 2);
      ctx.fillStyle = palette.pinBg;
      ctx.fill();

      const imgEntry = getCachedVehicleImage(vehicleTier, scheduleDraw);
      if (imgEntry && imgEntry.loaded) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(vHead.sx, vHead.sy, puckR - 2.4, 0, Math.PI * 2);
        ctx.clip();
        const imgSize = (puckR - 2) * 2;
        ctx.drawImage(imgEntry.img, vHead.sx - imgSize / 2, vHead.sy - imgSize / 2, imgSize, imgSize);
        ctx.restore();
      }

      ctx.beginPath();
      ctx.arc(vHead.sx, vHead.sy, puckR, 0, Math.PI * 2);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = palette.pinBorder;
      ctx.stroke();

      ctx.restore();
    }

    let lastTickTime = 0;
    function tick(now) {
      if (destroyed) return;
      rafId = requestAnimationFrame(tick);

      if (typeof document !== 'undefined' && document.hidden) {
        return;
      }

      const dt = lastTickTime ? Math.min(0.05, (now - lastTickTime) / 1000) : 0.016;
      lastTickTime = now;

      // Advance travel animation along route if active
      if (animTravel) {
        const p = Math.min(1, (now - animTravel.startTime) / animTravel.durationMs);
        const ease = 1 - Math.pow(1 - p, 3);
        const nextKm = animTravel.fromKm + (animTravel.toKm - animTravel.fromKm) * ease;
        for (let i = 0; i < stops.length; i++) {
          const s = stops[i];
          if (s.km > animTravel.prevTickKm && s.km <= nextKm) {
            stopRipples[s.idx] = now;
          }
        }
        animTravel.prevTickKm = nextKm;
        currentKm = nextKm;
        if (typeof animTravel.onProgress === 'function') {
          animTravel.onProgress(nextKm);
        }
        needsDraw = true;
        if (p >= 1) {
          currentKm = animTravel.toKm;
          animTravel = null;
        }
      }

      // Smoothly lerp camera toward mode target
      const target = getTargetCamera(camMode);
      const snap = prefersReducedMotion();
      const alpha = snap ? 1 : Math.min(1, dt * 7.5);
      const diff =
        Math.abs(target.tx - cam.tx) +
        Math.abs(target.ty - cam.ty) +
        Math.abs(target.dist - cam.dist) +
        Math.abs(target.pitch - cam.pitch) +
        Math.abs(target.yaw - cam.yaw);

      if (diff > 0.03) {
        cam.tx += (target.tx - cam.tx) * alpha;
        cam.ty += (target.ty - cam.ty) * alpha;
        cam.dist += (target.dist - cam.dist) * alpha;
        cam.pitch += (target.pitch - cam.pitch) * alpha;
        cam.yaw += (target.yaw - cam.yaw) * alpha;
        needsDraw = true;
      } else {
        cam.tx = target.tx;
        cam.ty = target.ty;
        cam.dist = target.dist;
        cam.pitch = target.pitch;
        cam.yaw = target.yaw;
      }

      // Ambient pulse + bobbing keeps canvas alive at smooth 30-60fps unless reduced motion
      const hasActiveRipples = Object.keys(stopRipples).length > 0;
      if (needsDraw || hasActiveRipples || !snap) {
        needsDraw = false;
        drawFrame(now);
      }
    }

    // Pointer drag orbit/pan & stop hit-testing
    let dragState = null;

    function getLocalXY(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    function onPointerDown(e) {
      if (!interactive) return;
      if (e.button !== undefined && e.button !== 0) return;
      const pt = getLocalXY(e);
      dragState = {
        pointerId: e.pointerId,
        startX: pt.x,
        startY: pt.y,
        lastX: pt.x,
        lastY: pt.y,
        moved: 0
      };
      canvas.style.cursor = 'grabbing';
      if (typeof canvas.setPointerCapture === 'function') {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
    }

    function onPointerMove(e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const pt = getLocalXY(e);
      const dx = pt.x - dragState.lastX;
      const dy = pt.y - dragState.lastY;
      dragState.moved += Math.hypot(dx, dy);
      dragState.lastX = pt.x;
      dragState.lastY = pt.y;

      manualYaw = Math.max(-0.45, Math.min(0.45, manualYaw - dx * 0.0032));
      manualPitchDelta = Math.max(-0.28, Math.min(0.32, manualPitchDelta + dy * 0.003));
      needsDraw = true;
    }

    function onPointerUp(e) {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const moved = dragState.moved;
      const pt = getLocalXY(e);
      dragState = null;
      canvas.style.cursor = interactive ? 'grab' : 'default';

      if (moved < 6 && onStopSelect) {
        let best = null;
        let bestD = Infinity;
        for (let i = 0; i < hitStops.length; i++) {
          const hs = hitStops[i];
          const d = Math.hypot(pt.x - hs.sx, pt.y - hs.sy);
          if (d <= hs.r && d < bestD) {
            best = hs.stop;
            bestD = d;
          }
        }
        onStopSelect(best, pt);
      }
    }

    function onWheel(e) {
      if (!interactive) return;
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.07 : 0.93;
      manualDistScale = Math.max(0.55, Math.min(1.65, manualDistScale * factor));
      needsDraw = true;
    }

    if (interactive) {
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);
      canvas.addEventListener('wheel', onWheel, { passive: false });
    } else {
      canvas.style.cursor = 'default';
    }

    if (typeof ResizeObserver === 'function') {
      resizeObs = new ResizeObserver(() => resize());
      resizeObs.observe(container);
    }
    root.addEventListener('resize', resize);

    resize();
    rafId = requestAnimationFrame(tick);

    return {
      setKm(km) {
        animTravel = null;
        currentKm = Math.max(0, Number(km) || 0);
        needsDraw = true;
      },
      setVehicleTier(tier) {
        vehicleTier = tier;
        needsDraw = true;
      },
      setMode(nextMode) {
        const normalized = nextMode === 'overview' ? 'overview' : 'follow';
        camMode = normalized;
        manualYaw = 0;
        manualPitchDelta = 0;
        manualPanX = 0;
        manualPanY = 0;
        manualDistScale = 1;
        needsDraw = true;
        if (onModeChange) onModeChange(normalized);
      },
      animateToKm(fromKm, toKm, animOpts) {
        const aOpts = animOpts || {};
        if (aOpts.vehicleTier !== undefined) {
          vehicleTier = aOpts.vehicleTier;
        }
        const fKm = Math.max(0, Number(fromKm) || 0);
        const tKm = Math.max(0, Number(toKm) || 0);
        if (tKm <= fKm || prefersReducedMotion()) {
          animTravel = null;
          currentKm = tKm;
          if (typeof aOpts.onProgress === 'function') aOpts.onProgress(tKm);
          needsDraw = true;
          return;
        }
        currentKm = fKm;
        animTravel = {
          fromKm: fKm,
          toKm: tKm,
          prevTickKm: fKm,
          startTime: root.performance ? root.performance.now() : Date.now(),
          durationMs: aOpts.durationMs || 950,
          onProgress: aOpts.onProgress
        };
        needsDraw = true;
      },
      refreshTheme() {
        palette = getThemePalette();
        needsDraw = true;
      },
      resize,
      destroy() {
        destroyed = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (resizeObs) {
          resizeObs.disconnect();
          resizeObs = null;
        }
        root.removeEventListener('resize', resize);
        if (interactive) {
          canvas.removeEventListener('pointerdown', onPointerDown);
          canvas.removeEventListener('pointermove', onPointerMove);
          canvas.removeEventListener('pointerup', onPointerUp);
          canvas.removeEventListener('pointercancel', onPointerUp);
          canvas.removeEventListener('wheel', onWheel);
        }
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      }
    };
  }

  root.MeddigMap3D = {
    latLonToWorld,
    project3D,
    getSplinePointAtKm,
    buildRouteSpline,
    getUpcomingStops,
    mount
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
