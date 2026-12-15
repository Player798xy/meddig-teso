(function (root) {
  const MAP_W = 680;
  const MAP_H = 420;
  const LON_MIN = 15.95;
  const LON_MAX = 23.05;
  const LAT_MIN = 45.65;
  const LAT_MAX = 48.68;
  const PAD_X = 44;
  const PAD_TOP = 32;
  const PAD_BOTTOM = 38;

  function project(lat, lon) {
    const innerW = MAP_W - PAD_X * 2;
    const innerH = MAP_H - PAD_TOP - PAD_BOTTOM;
    const x = PAD_X + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * innerW;
    const y = PAD_TOP + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * innerH;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  }

  // Real geographic outline of Hungary (lat, lon) clockwise from Sopron/Rajka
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

  // Lake Balaton contour (lat, lon)
  const BALATON_COORDS = [
    [46.72, 17.25], [46.81, 17.45], [46.88, 17.70], [46.93, 17.88],
    [47.04, 18.14], [46.98, 18.17], [46.86, 17.92], [46.77, 17.64],
    [46.71, 17.34]
  ];

  // Danube river through Hungary
  const DANUBE_COORDS = [
    [48.01, 17.16], [47.82, 17.68], [47.74, 18.14], [47.79, 18.74],
    [47.78, 18.96], [47.62, 19.08], [47.49, 19.05], [47.18, 18.92],
    [46.85, 18.93], [46.50, 18.93], [46.18, 18.94], [45.93, 18.76]
  ];

  // Tisza river through Hungary
  const TISZA_COORDS = [
    [48.09, 22.88], [48.16, 22.35], [48.41, 22.17], [48.18, 21.48],
    [47.96, 21.05], [47.62, 20.68], [47.17, 20.20], [46.72, 20.15],
    [46.25, 20.15], [46.12, 20.10]
  ];

  // 15 Iconic Stops (0 -> 1200 km)
  const STOPS = [
    {
      name: 'Záhony',
      km: 0,
      lat: 48.405,
      lon: 22.178,
      labelDx: -8,
      labelDy: -14,
      anchor: 'end',
      quip: 'Itt indul a menet! A keleti végpontról még hosszú az út a Tűztoronyig.'
    },
    {
      name: 'Nyíregyháza',
      km: 70,
      lat: 47.955,
      lon: 21.717,
      labelDx: 12,
      labelDy: 4,
      anchor: 'start',
      quip: 'Megvan az első tirpák körforgalom! A Sóstó felől már száll a lángosillat.'
    },
    {
      name: 'Debrecen',
      km: 140,
      lat: 47.532,
      lon: 21.627,
      labelDx: 12,
      labelDy: 6,
      anchor: 'start',
      quip: 'A cívisvárosban még a Nagytemplom tornya is rácsodálkozott a tempódra.'
    },
    {
      name: 'Eger',
      km: 240,
      lat: 47.903,
      lon: 20.377,
      labelDx: -10,
      labelDy: -12,
      anchor: 'middle',
      quip: 'Dobó István bólintana erre a rohamra — egy korty Egri Csillag után irány tovább!'
    },
    {
      name: 'Szolnok',
      km: 340,
      lat: 47.174,
      lon: 20.199,
      labelDx: 12,
      labelDy: 5,
      anchor: 'start',
      quip: 'Átsuhantál a Tiszavirág hídon, még a pelikánok is integetnek!'
    },
    {
      name: 'Szeged',
      km: 440,
      lat: 46.253,
      lon: 20.141,
      labelDx: 12,
      labelDy: 5,
      anchor: 'start',
      quip: 'A napfény városában a halászlé még rotyog, de te már húzol is tovább!'
    },
    {
      name: 'Pécs',
      km: 550,
      lat: 46.073,
      lon: 18.232,
      labelDx: -10,
      labelDy: 16,
      anchor: 'middle',
      quip: 'Mecseki kanyarok után megérkeztél a Széchenyi térre — mediterrán hangulat!'
    },
    {
      name: 'Siófok',
      km: 650,
      lat: 46.904,
      lon: 18.058,
      labelDx: 10,
      labelDy: 15,
      anchor: 'start',
      quip: 'Balatoni nyár, hekk és lángos! Csak nehogy beragadj a Petőfi sétányon!'
    },
    {
      name: 'Veszprém',
      km: 730,
      lat: 47.093,
      lon: 17.912,
      labelDx: -6,
      labelDy: -12,
      anchor: 'end',
      quip: 'A királynék városában még a legendás bakonyi szél is hátba támogat.'
    },
    {
      name: 'Budapest',
      km: 830,
      lat: 47.498,
      lon: 19.040,
      labelDx: 11,
      labelDy: -11,
      anchor: 'start',
      quip: 'Dugó helyett átrepültél a Lánchídon! Már csak egy északi kanyar van hátra.'
    },
    {
      name: 'Esztergom',
      km: 900,
      lat: 47.785,
      lon: 18.740,
      labelDx: 0,
      labelDy: -14,
      anchor: 'middle',
      quip: 'A Bazilika kupolája alól már látszik a Dunakanyar minden egyes kanyarja.'
    },
    {
      name: 'Győr',
      km: 990,
      lat: 47.687,
      lon: 17.650,
      labelDx: 0,
      labelDy: -13,
      anchor: 'middle',
      quip: 'A folyók városában négy vízen is átkeltél — célegyenesben vagy, tesó!'
    },
    {
      name: 'Szombathely',
      km: 1080,
      lat: 47.231,
      lon: 16.622,
      labelDx: -4,
      labelDy: 18,
      anchor: 'middle',
      quip: 'Savaria óta nem láttak ilyen lendületes utazót a Nyugat-Dunántúlon!'
    },
    {
      name: 'Kőszeg',
      km: 1140,
      lat: 47.389,
      lon: 16.541,
      labelDx: -10,
      labelDy: 3,
      anchor: 'end',
      quip: 'Jurisics Miklós már nyitja a várkaput, Sopron innen csak egy köpésre van!'
    },
    {
      name: 'Sopron',
      km: 1200,
      lat: 47.685,
      lon: 16.591,
      labelDx: -6,
      labelDy: -12,
      anchor: 'end',
      quip: 'Megérkeztél a Hűség Városába! A Tűztoronyból integethetsz az egész országnak!'
    }
  ].map(s => {
    const [x, y] = project(s.lat, s.lon);
    return { ...s, x, y };
  });

  function coordsToPath(coords, close = false) {
    return coords
      .map((c, i) => {
        const [x, y] = project(c[0], c[1]);
        return `${i === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ') + (close ? ' Z' : '');
  }

  const BORDER_PATH = coordsToPath(BORDER_COORDS, true);
  const BALATON_PATH = coordsToPath(BALATON_COORDS, true);
  const DANUBE_PATH = coordsToPath(DANUBE_COORDS, false);
  const TISZA_PATH = coordsToPath(TISZA_COORDS, false);
  const ROUTE_FULL_POINTS = STOPS.map(s => `${s.x},${s.y}`).join(' ');

  function getPointAtKm(km) {
    const clamped = Math.max(0, km);
    if (clamped === 0) return { x: STOPS[0].x, y: STOPS[0].y, stopIndex: 0 };

    if (clamped >= 1200) {
      // Extend gently past Sopron toward NW (Vienna direction) up to ~38px
      const extra = Math.min(36, ((clamped - 1200) / 300) * 34);
      const last = STOPS[STOPS.length - 1];
      return {
        x: Number((last.x - extra * 0.65).toFixed(1)),
        y: Number((last.y - extra * 0.75).toFixed(1)),
        stopIndex: STOPS.length - 1
      };
    }

    for (let i = 0; i < STOPS.length - 1; i++) {
      const a = STOPS[i];
      const b = STOPS[i + 1];
      if (clamped >= a.km && clamped <= b.km) {
        const t = (clamped - a.km) / (b.km - a.km);
        return {
          x: Number((a.x + (b.x - a.x) * t).toFixed(1)),
          y: Number((a.y + (b.y - a.y) * t).toFixed(1)),
          stopIndex: i
        };
      }
    }
    const last = STOPS[STOPS.length - 1];
    return { x: last.x, y: last.y, stopIndex: STOPS.length - 1 };
  }

  function getProgressPoints(km) {
    const clamped = Math.max(0, km);
    const pts = [`${STOPS[0].x},${STOPS[0].y}`];
    for (let i = 1; i < STOPS.length; i++) {
      if (clamped >= STOPS[i].km) {
        pts.push(`${STOPS[i].x},${STOPS[i].y}`);
      } else {
        const p = getPointAtKm(clamped);
        pts.push(`${p.x},${p.y}`);
        return pts.join(' ');
      }
    }
    if (clamped > 1200) {
      const p = getPointAtKm(clamped);
      pts.push(`${p.x},${p.y}`);
    }
    return pts.join(' ');
  }

  function getStopStatusForKm(km) {
    let reached = STOPS[0];
    let next = STOPS[1];
    for (let i = 0; i < STOPS.length; i++) {
      if (km >= STOPS[i].km) {
        reached = STOPS[i];
        next = STOPS[i + 1] || null;
      }
    }
    let milestoneName = reached.name;
    let milestoneQuip = reached.quip;
    if (km >= 1450) {
      milestoneName = 'Alpok (határon túl!)';
      milestoneQuip = 'Te már Orbán magángépével sem álltál meg Sopronban — irány az Alpok csúcsa!';
    } else if (km >= 1300) {
      milestoneName = 'Bécs (határon túl!)';
      milestoneQuip = 'Hoppá, tesó, átszaladtál a határon! Egy gyors bécsi szelet a Práter mellett?';
    }
    return { reached, next, milestoneName, milestoneQuip };
  }

  function renderMapSvg(km, options = {}) {
    const {
      compact = false,
      vehicleTier = null,
      vehicleEmoji = '•',
      vehicleImg = null,
      interactive = true,
      idPrefix = 'map'
    } = options;
    const pos = getPointAtKm(km);
    const progPts = getProgressPoints(km);
    const majorNames = new Set(['Záhony', 'Debrecen', 'Szeged', 'Pécs', 'Budapest', 'Győr', 'Sopron']);

    const stopNodes = STOPS.map((s, idx) => {
      const passed = km >= s.km;
      const isEnd = idx === 0 || idx === STOPS.length - 1;
      const showLabel = !compact || isEnd || majorNames.has(s.name);
      const r = isEnd ? 6 : (passed ? 4.4 : 3.4);
      const safeQuip = s.quip.replace(/"/g, '&quot;');
      return `
        <g class="map-stop ${passed ? 'is-passed' : ''} ${isEnd ? 'is-endpoint' : ''}"
           ${interactive ? `data-stop-idx="${idx}" data-stop-name="${s.name}" data-stop-km="${s.km}" data-stop-quip="${safeQuip}"` : ''}>
          <circle cx="${s.x}" cy="${s.y}" r="${interactive ? 18 : r}" fill="transparent" />
          <circle class="stop-ripple" cx="${s.x}" cy="${s.y}" r="${r + 2}" />
          <circle class="stop-dot" cx="${s.x}" cy="${s.y}" r="${r}" />
          ${showLabel ? `
            <text class="stop-label ${isEnd ? 'is-endpoint-label' : ''}"
                  x="${s.x + s.labelDx}"
                  y="${s.y + s.labelDy}"
                  text-anchor="${s.anchor}">${s.name}</text>
          ` : ''}
        </g>
      `;
    }).join('');

    const hasInlineTier =
      vehicleTier !== null &&
      vehicleTier !== undefined &&
      root.MeddigIcons &&
      typeof root.MeddigIcons.getBadgeMarkup === 'function';

    const needsClip = hasInlineTier || Boolean(vehicleImg);
    let pinMarkup = '';
    if (hasInlineTier) {
      const badgeInner = root.MeddigIcons.getBadgeMarkup(vehicleTier);
      pinMarkup = `
        <g class="map-vehicle-pin has-svg-icon" transform="translate(${pos.x}, ${pos.y})">
          <circle class="pin-pulse" cx="0" cy="0" r="20" />
          <circle class="pin-shadow" cx="3" cy="3" r="16.5" />
          <circle class="pin-bg" cx="0" cy="0" r="16.5" />
          <g clip-path="url(#${idPrefix}-pin-clip)">
            <g class="pin-svg-icon" transform="translate(-14, -14) scale(0.4375)">${badgeInner}</g>
          </g>
          <circle class="pin-ring" cx="0" cy="0" r="16.5" fill="none" />
        </g>
      `;
    } else if (vehicleImg) {
      pinMarkup = `
        <g class="map-vehicle-pin has-img" transform="translate(${pos.x}, ${pos.y})">
          <circle class="pin-pulse" cx="0" cy="0" r="19" />
          <circle class="pin-shadow" cx="3" cy="3" r="16" />
          <circle class="pin-bg" cx="0" cy="0" r="16" />
          <image class="pin-img" href="${vehicleImg}" x="-14" y="-14" width="28" height="28" clip-path="url(#${idPrefix}-pin-clip)" preserveAspectRatio="xMidYMid slice" />
          <circle class="pin-ring" cx="0" cy="0" r="16" fill="none" />
        </g>
      `;
    } else {
      pinMarkup = `
        <g class="map-vehicle-pin" transform="translate(${pos.x}, ${pos.y})">
          <circle class="pin-pulse" cx="0" cy="0" r="15" />
          <circle class="pin-shadow" cx="3" cy="3" r="13.5" />
          <circle class="pin-bg" cx="0" cy="0" r="13.5" />
          <text class="pin-emoji" x="0" y="5" text-anchor="middle">${vehicleEmoji}</text>
        </g>
      `;
    }

    return `
      <svg class="hu-map-svg ${compact ? 'is-compact' : ''}" viewBox="0 0 ${MAP_W} ${MAP_H}" role="img" aria-label="Magyarország útvonaltérkép Záhonytól Sopronig">
        ${needsClip ? `<defs><clipPath id="${idPrefix}-pin-clip"><circle cx="0" cy="0" r="14" /></clipPath></defs>` : ''}
        <path class="map-country" d="${BORDER_PATH}" />
        <path class="map-river" d="${DANUBE_PATH}" />
        <path class="map-river" d="${TISZA_PATH}" />
        <path class="map-lake" d="${BALATON_PATH}" />
        <polyline class="map-route-base" points="${ROUTE_FULL_POINTS}" />
        <polyline class="map-route-progress" points="${progPts}" />
        ${stopNodes}
        ${pinMarkup}
      </svg>
    `;
  }

  root.MeddigMap = {
    MAP_W,
    MAP_H,
    STOPS,
    project,
    getPointAtKm,
    getProgressPoints,
    getStopStatusForKm,
    renderMapSvg
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
