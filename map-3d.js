(function (root) {
  'use strict';

  const LAT0 = 47.16;
  const LON0 = 19.50;
  const COS_LAT = Math.cos((LAT0 * Math.PI) / 180);
  const WORLD_SCALE = 116;

  // Expanded Carpathian Basin terrain coverage (eliminates northern horizon cutoff)
  const TERRAIN_WX_MIN = -460;
  const TERRAIN_WX_MAX = 460;
  const TERRAIN_WY_MIN = -360;
  const TERRAIN_WY_MAX = 320;
  const TERRAIN_W_SPAN = TERRAIN_WX_MAX - TERRAIN_WX_MIN;
  const TERRAIN_H_SPAN = TERRAIN_WY_MAX - TERRAIN_WY_MIN;
  const TEX_W = 520;
  const TEX_H = 380;

  function latLonToWorld(lat, lon) {
    const wx = (lon - LON0) * COS_LAT * WORLD_SCALE;
    const wy = (LAT0 - lat) * WORLD_SCALE;
    return [Number(wx.toFixed(2)), Number(wy.toFixed(2))];
  }

  function convertPolygon(coords) {
    return coords.map((c) => latLonToWorld(c[0], c[1]));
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

  function subdivideClosedSpline(pts, stepsPerSeg, tension) {
    const n = pts.length;
    if (n < 3) return pts.slice();
    const steps = stepsPerSeg || 2;
    const tens = typeof tension === 'number' ? tension : 0.4;
    const out = [];
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % n];
      const p3 = pts[(i + 2) % n];
      out.push(p1);
      for (let s = 1; s < steps; s++) {
        out.push(catmullRom(p0, p1, p2, p3, s / steps, tens));
      }
    }
    return out;
  }

  function subdivideOpenSpline(pts, stepsPerSeg, tension) {
    const n = pts.length;
    if (n < 2) return pts.slice();
    const steps = stepsPerSeg || 3;
    const tens = typeof tension === 'number' ? tension : 0.45;
    const out = [pts[0]];
    for (let i = 0; i < n - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(n - 1, i + 2)];
      for (let s = 1; s <= steps; s++) {
        out.push(catmullRom(p0, p1, p2, p3, s / steps, tens));
      }
    }
    return out;
  }

  // High-resolution Hungary border (~98 accurate WGS84 points, clockwise from Rajka)
  const BORDER_COORDS = [
    [48.01, 17.16], [47.97, 17.28], [47.92, 17.42], [47.86, 17.57], [47.79, 17.71],
    [47.76, 17.86], [47.75, 18.02], [47.75, 18.18], [47.76, 18.38], [47.77, 18.58],
    [47.79, 18.74], [47.82, 18.88], [47.89, 18.78], [47.97, 18.84], [48.05, 18.96],
    [48.08, 19.14], [48.08, 19.30], [48.14, 19.48], [48.24, 19.62], [48.21, 19.74],
    [48.17, 19.83], [48.20, 20.02], [48.26, 20.18], [48.30, 20.34], [48.40, 20.44],
    [48.47, 20.51], [48.54, 20.64], [48.56, 20.78], [48.54, 20.98], [48.50, 21.22],
    [48.55, 21.34], [48.57, 21.42], [48.51, 21.55], [48.40, 21.66], [48.36, 21.82],
    [48.36, 21.96], [48.41, 22.12], [48.41, 22.19], [48.32, 22.34], [48.24, 22.48],
    [48.16, 22.58], [48.12, 22.74], [48.05, 22.86], [47.95, 22.89], [47.86, 22.73],
    [47.81, 22.55], [47.75, 22.38], [47.66, 22.24], [47.54, 22.05], [47.42, 21.96],
    [47.28, 21.85], [47.13, 21.74], [46.97, 21.63], [46.81, 21.50], [46.63, 21.34],
    [46.46, 21.20], [46.27, 21.02], [46.20, 20.86], [46.17, 20.70], [46.15, 20.48],
    [46.13, 20.26], [46.17, 19.97], [46.18, 19.76], [46.17, 19.55], [46.08, 19.32],
    [46.00, 19.12], [45.91, 18.90], [45.90, 18.68], [45.82, 18.58], [45.74, 18.43],
    [45.76, 18.30], [45.78, 18.18], [45.79, 17.95], [45.85, 17.72], [45.95, 17.46],
    [46.06, 17.28], [46.20, 17.14], [46.30, 16.90], [46.42, 16.70], [46.52, 16.56],
    [46.61, 16.46], [46.74, 16.28], [46.87, 16.11], [46.96, 16.27], [47.04, 16.45],
    [47.13, 16.47], [47.21, 16.47], [47.35, 16.43], [47.41, 16.53], [47.45, 16.68],
    [47.55, 16.67], [47.62, 16.58], [47.69, 16.51], [47.66, 16.44], [47.74, 16.63],
    [47.74, 16.75], [47.69, 16.88], [47.71, 17.07], [47.82, 17.09], [47.92, 17.12]
  ];

  // Full international borders extending cleanly across the Carpathian Basin
  const NEIGHBOR_BORDERS = [
    [[48.01, 17.16], [48.14, 17.05], [48.32, 16.96], [48.62, 16.95], [49.05, 17.22], [49.55, 17.95], [50.05, 18.55]],
    [[49.52, 18.85], [49.42, 19.45], [49.24, 20.15], [49.38, 20.95], [49.22, 21.85], [49.08, 22.56], [49.45, 23.15]],
    [[48.41, 22.19], [48.62, 22.25], [48.85, 22.38], [49.08, 22.56]],
    [[47.95, 22.89], [48.08, 23.35], [48.02, 23.95], [47.92, 24.85]],
    [[46.13, 20.26], [45.82, 20.68], [45.42, 20.98], [45.05, 21.38], [44.55, 21.85]],
    [[45.91, 18.90], [45.75, 18.88], [45.52, 18.98], [45.28, 19.12], [45.05, 19.22], [44.65, 18.95]],
    [[46.48, 16.58], [46.36, 16.22], [46.18, 15.72], [45.88, 15.35], [45.45, 14.65]],
    [[46.87, 16.11], [46.72, 15.75], [46.65, 15.35], [46.55, 14.40]]
  ];

  // Subtle Hungarian regional guide lines
  const REGION_DIVIDERS = [
    [[47.75, 18.12], [47.42, 17.95], [47.18, 17.65], [46.96, 17.30]],
    [[46.74, 17.24], [46.68, 17.90], [46.72, 18.55], [46.76, 18.92]],
    [[47.82, 19.15], [47.68, 19.72], [47.64, 20.38], [47.85, 20.98], [48.12, 21.40]],
    [[47.02, 18.95], [46.98, 19.65], [46.94, 20.42], [46.96, 21.20], [46.97, 21.63]]
  ];

  // Smoothed Lakes (Balaton with Tihany peninsula, Ferto, Velence, organic Tisza-to)
  const BALATON_COORDS = [
    [46.748, 17.245], [46.762, 17.310], [46.766, 17.380], [46.782, 17.455],
    [46.798, 17.520], [46.828, 17.625], [46.862, 17.730], [46.898, 17.845],
    [46.905, 17.875], [46.883, 17.888], [46.889, 17.906], [46.925, 17.902],
    [46.958, 17.900], [46.995, 17.955], [47.032, 18.025], [47.042, 18.105],
    [47.015, 18.158], [46.972, 18.162], [46.935, 18.110], [46.908, 18.045],
    [46.885, 17.960], [46.872, 17.905], [46.838, 17.815], [46.796, 17.705],
    [46.764, 17.605], [46.746, 17.510], [46.725, 17.395], [46.712, 17.310],
    [46.712, 17.248]
  ];

  const FERTO_COORDS = [
    [47.668, 16.715], [47.725, 16.685], [47.795, 16.715], [47.875, 16.760],
    [47.925, 16.825], [47.905, 16.875], [47.835, 16.855], [47.765, 16.835],
    [47.695, 16.820], [47.662, 16.775]
  ];

  const VELENCE_COORDS = [
    [47.186, 18.555], [47.206, 18.585], [47.214, 18.635], [47.202, 18.672],
    [47.184, 18.652], [47.178, 18.595]
  ];

  const TISZA_LAKE_COORDS = [
    [47.665, 20.680], [47.648, 20.735], [47.610, 20.768], [47.562, 20.725],
    [47.528, 20.665], [47.542, 20.618], [47.588, 20.635], [47.630, 20.642]
  ];

  // Smoothed Rivers & Canals (major + tributaries across Alfold & Dunantul)
  const RIVER_DEFS = [
    {
      name: 'Duna',
      major: true,
      coords: [
        [48.28, 16.10], [48.22, 16.38], [48.16, 16.82], [48.14, 17.11],
        [48.01, 17.16], [47.92, 17.42], [47.82, 17.68], [47.75, 17.92],
        [47.74, 18.14], [47.76, 18.45], [47.79, 18.74], [47.82, 18.88],
        [47.79, 18.97], [47.77, 19.12], [47.67, 19.08], [47.58, 19.06],
        [47.49, 19.05], [47.34, 19.00], [47.18, 18.92], [46.96, 18.95],
        [46.78, 18.92], [46.62, 18.87], [46.42, 18.91], [46.18, 18.93],
        [45.99, 18.69], [45.84, 18.88], [45.64, 18.96], [45.42, 19.02],
        [45.25, 19.84]
      ]
    },
    {
      name: 'Tisza',
      major: true,
      coords: [
        [48.03, 23.58], [48.07, 23.18], [48.09, 22.88], [48.12, 22.58],
        [48.16, 22.35], [48.32, 22.25], [48.41, 22.17], [48.32, 21.92],
        [48.24, 21.66], [48.18, 21.48], [48.12, 21.41], [48.02, 21.22],
        [47.95, 21.04], [47.78, 20.85], [47.62, 20.70], [47.45, 20.52],
        [47.28, 20.32], [47.17, 20.20], [46.95, 20.12], [46.71, 20.15],
        [46.48, 20.18], [46.25, 20.15], [46.12, 20.10], [45.82, 20.08],
        [45.48, 20.15], [45.20, 20.30]
      ]
    },
    {
      name: 'Dráva',
      major: true,
      coords: [
        [46.55, 15.65], [46.38, 16.25], [46.30, 16.90], [46.20, 17.14],
        [45.96, 17.46], [45.85, 17.74], [45.78, 18.18], [45.72, 18.45],
        [45.56, 18.70], [45.54, 18.92]
      ]
    },
    {
      name: 'Rába',
      major: false,
      coords: [
        [46.96, 15.85], [46.96, 16.27], [47.02, 16.58], [47.16, 16.78],
        [47.31, 17.02], [47.48, 17.28], [47.68, 17.64]
      ]
    },
    {
      name: 'Ipoly',
      major: false,
      coords: [
        [48.30, 19.65], [48.14, 19.45], [48.08, 19.28], [48.05, 18.96],
        [47.92, 18.80], [47.82, 18.88]
      ]
    },
    {
      name: 'Sajó',
      major: false,
      coords: [
        [48.42, 20.42], [48.26, 20.52], [48.14, 20.78], [48.02, 20.92],
        [47.95, 21.04]
      ]
    },
    {
      name: 'Hernád',
      major: false,
      coords: [
        [48.72, 21.28], [48.48, 21.22], [48.24, 21.12], [48.06, 20.98],
        [47.99, 20.94]
      ]
    },
    {
      name: 'Bodrog',
      major: false,
      coords: [
        [48.44, 21.75], [48.32, 21.58], [48.22, 21.48], [48.12, 21.41]
      ]
    },
    {
      name: 'Szamos',
      major: false,
      coords: [
        [47.76, 22.92], [47.88, 22.62], [48.00, 22.42], [48.12, 22.34]
      ]
    },
    {
      name: 'Kraszna',
      major: false,
      coords: [
        [47.68, 22.46], [47.84, 22.38], [48.02, 22.34], [48.12, 22.34]
      ]
    },
    {
      name: 'Zagyva',
      major: false,
      coords: [
        [48.04, 19.82], [47.82, 19.72], [47.64, 19.72], [47.50, 19.90],
        [47.34, 20.02], [47.17, 20.20]
      ]
    },
    {
      name: 'Tarna',
      major: false,
      coords: [
        [47.94, 20.14], [47.74, 20.18], [47.54, 20.10], [47.42, 20.00]
      ]
    },
    {
      name: 'Galga',
      major: false,
      coords: [
        [47.82, 19.34], [47.66, 19.48], [47.52, 19.68], [47.48, 19.84]
      ]
    },
    {
      name: 'Keleti-főcsatorna',
      major: false,
      coords: [
        [48.02, 21.38], [47.82, 21.35], [47.58, 21.34], [47.34, 21.32],
        [47.14, 21.22]
      ]
    },
    {
      name: 'Hortobágy',
      major: false,
      coords: [
        [47.72, 21.14], [47.56, 21.08], [47.36, 21.02], [47.12, 20.92],
        [46.96, 20.82]
      ]
    },
    {
      name: 'Berettyó',
      major: false,
      coords: [
        [47.26, 21.96], [47.22, 21.64], [47.16, 21.36], [47.06, 21.12],
        [46.96, 20.92]
      ]
    },
    {
      name: 'Hármas-Körös',
      major: false,
      coords: [
        [47.02, 21.95], [46.96, 21.52], [46.94, 21.12], [46.90, 20.72],
        [46.84, 20.42], [46.71, 20.15]
      ]
    },
    {
      name: 'Fekete-Körös',
      major: false,
      coords: [
        [46.72, 21.74], [46.74, 21.42], [46.78, 21.18], [46.88, 21.08]
      ]
    },
    {
      name: 'Fehér-Körös',
      major: false,
      coords: [
        [46.58, 21.62], [46.64, 21.32], [46.70, 21.16], [46.82, 21.06]
      ]
    },
    {
      name: 'Maros',
      major: false,
      coords: [
        [46.15, 21.65], [46.17, 21.25], [46.18, 20.72], [46.21, 20.45],
        [46.25, 20.15]
      ]
    },
    {
      name: 'Zala',
      major: false,
      coords: [
        [46.85, 16.58], [46.84, 16.86], [46.80, 17.08], [46.72, 17.25]
      ]
    },
    {
      name: 'Sió',
      major: false,
      coords: [
        [46.90, 18.06], [46.74, 18.22], [46.54, 18.52], [46.36, 18.74],
        [46.32, 18.91]
      ]
    },
    {
      name: 'Kapos',
      major: false,
      coords: [
        [46.36, 17.78], [46.38, 18.08], [46.46, 18.34], [46.52, 18.54]
      ]
    },
    {
      name: 'Mura',
      major: false,
      coords: [
        [46.72, 15.85], [46.54, 16.35], [46.42, 16.68], [46.30, 16.90]
      ]
    }
  ];

  const MAJOR_STOP_NAMES = new Set([
    'Záhony', 'Debrecen', 'Szeged', 'Pécs', 'Budapest', 'Győr', 'Sopron'
  ]);

  // Subtle Urban Footprint Glows (major Hungarian cities)
  const URBAN_AREAS = [
    // Budapest (Pest + Buda)
    { lat: 47.498, lon: 19.040, rx: 10.5, ry: 9.0 },
    { lat: 47.520, lon: 19.120, rx: 7.5, ry: 6.5 },
    { lat: 47.450, lon: 19.105, rx: 6.8, ry: 5.5 },
    // Major cities
    { lat: 47.532, lon: 21.627, rx: 6.2, ry: 5.4 }, // Debrecen
    { lat: 46.253, lon: 20.141, rx: 5.6, ry: 4.8 }, // Szeged
    { lat: 48.103, lon: 20.778, rx: 5.8, ry: 4.2 }, // Miskolc
    { lat: 46.073, lon: 18.232, rx: 5.4, ry: 4.2 }, // Pecs
    { lat: 47.687, lon: 17.650, rx: 5.2, ry: 4.2 }, // Gyor
    { lat: 47.955, lon: 21.717, rx: 4.8, ry: 4.2 }, // Nyiregyhaza
    { lat: 46.896, lon: 19.689, rx: 4.8, ry: 4.2 }, // Kecskemet
    { lat: 47.186, lon: 18.422, rx: 4.6, ry: 4.0 }, // Szekesfehervar
    { lat: 47.231, lon: 16.622, rx: 4.4, ry: 3.8 }, // Szombathely
    { lat: 47.174, lon: 20.199, rx: 4.3, ry: 3.6 }, // Szolnok
    { lat: 47.569, lon: 18.405, rx: 4.0, ry: 3.4 }, // Tatabanya
    { lat: 46.359, lon: 17.797, rx: 4.0, ry: 3.4 }, // Kaposvar
    { lat: 46.674, lon: 21.091, rx: 4.0, ry: 3.4 }, // Bekescsaba
    { lat: 47.093, lon: 17.912, rx: 3.8, ry: 3.2 }, // Veszprem
    { lat: 47.903, lon: 20.377, rx: 3.8, ry: 3.2 }, // Eger
    { lat: 47.685, lon: 16.591, rx: 3.8, ry: 3.2 }, // Sopron
    { lat: 46.962, lon: 18.936, rx: 3.6, ry: 3.0 }  // Dunaujvaros
  ].map((u) => {
    const [wx, wy] = latLonToWorld(u.lat, u.lon);
    return { ...u, wx, wy };
  });

  // Hungarian Motorway Network (M0, M1, M2, M3, M4, M5, M6, M7, M30, M35, M43, M44, M70, M85/M86)
  const MOTORWAYS = [
    [[47.62, 19.08], [47.56, 19.24], [47.42, 19.26], [47.35, 19.04], [47.41, 18.88], [47.52, 18.88]], // M0
    [[47.46, 18.92], [47.56, 18.42], [47.66, 17.95], [47.68, 17.65], [47.82, 17.30], [47.92, 17.12], [48.08, 16.72]], // M1
    [[47.60, 19.12], [47.76, 19.14], [47.86, 19.12]], // M2
    [[47.56, 19.16], [47.66, 19.68], [47.76, 20.15], [47.86, 20.68], [47.92, 21.15], [47.95, 21.72], [48.10, 22.24]], // M3
    [[47.86, 20.78], [48.10, 20.84], [48.34, 21.10], [48.52, 21.24]], // M30 -> Kassa
    [[47.87, 21.14], [47.68, 21.42], [47.53, 21.62], [47.24, 21.56], [47.14, 21.72]], // M35 + M4 east
    [[47.42, 19.24], [47.26, 19.62], [47.17, 20.20], [47.18, 20.68], [47.24, 21.56]], // M4
    [[47.38, 19.18], [47.12, 19.44], [46.90, 19.69], [46.58, 19.90], [46.25, 20.12], [46.16, 19.98]], // M5
    [[46.26, 20.16], [46.24, 20.48], [46.18, 20.72]], // M43 -> Mako/RO
    [[46.92, 19.74], [46.88, 20.12], [46.86, 20.54], [46.72, 21.02]], // M44 -> Bekescsaba
    [[47.36, 18.94], [46.96, 18.90], [46.62, 18.82], [46.35, 18.70], [46.16, 18.52], [46.08, 18.24], [45.92, 18.56]], // M6/M60
    [[47.42, 18.92], [47.19, 18.42], [46.96, 18.14], [46.88, 17.98], [46.74, 17.56], [46.46, 17.00], [46.42, 16.70]], // M7
    [[46.44, 16.74], [46.52, 16.52]], // M70 -> SI
    [[47.68, 17.64], [47.62, 17.24], [47.66, 16.88], [47.68, 16.59]], // M85
    [[47.62, 17.24], [47.44, 16.95], [47.23, 16.62], [47.02, 16.58]]  // M86
  ];

  // Primary Main Roads (Foutak connecting Alfold & Dunantul towns)
  const PRIMARY_ROADS = [
    [[47.17, 20.20], [47.22, 20.55], [47.32, 20.92], [47.34, 21.12], [47.44, 21.39], [47.53, 21.62], [47.95, 21.72], [48.22, 22.08], [48.40, 22.18]], // 4-es fout
    [[47.74, 20.42], [47.62, 20.76], [47.58, 21.15], [47.53, 21.62]], // 33-as Hortobagy
    [[47.53, 21.62], [47.22, 21.54], [47.02, 21.28], [46.67, 21.09], [46.56, 20.66], [46.42, 20.33], [46.25, 20.14]], // 47-es fout
    [[46.90, 19.69], [46.72, 19.86], [46.65, 20.26], [46.56, 20.66], [46.67, 21.09], [46.65, 21.28]], // 44/451 Alfold
    [[47.40, 19.04], [47.10, 19.02], [46.82, 19.00], [46.53, 18.98], [46.18, 18.95]], // 51-es Duna-menti
    [[46.80, 19.00], [46.62, 19.28], [46.43, 19.48], [46.22, 19.55]], // 53-as Kiskunsag
    [[46.25, 20.14], [46.24, 19.72], [46.20, 19.34], [46.18, 18.95], [46.20, 18.70]], // 55-os Del-Alfold
    [[47.17, 20.20], [46.92, 20.24], [46.71, 20.14], [46.65, 20.26], [46.42, 20.33]], // 45/442 Tisza-menti
    [[47.48, 19.24], [47.50, 19.62], [47.50, 19.91], [47.34, 20.06], [47.17, 20.20]], // 31/32 Jaszsag
    [[47.19, 18.42], [47.19, 18.14], [47.09, 17.91], [47.10, 17.56], [47.06, 17.15], [47.01, 16.60], [46.96, 16.27]], // 8-as fout
    [[47.68, 17.65], [47.42, 17.78], [47.26, 17.87], [47.09, 17.91]], // 82-es Bakony
    [[46.82, 18.92], [46.62, 18.42], [46.46, 18.14], [46.36, 17.80], [46.40, 17.42], [46.45, 16.99]], // 61-es Del-Dunantul
    [[46.07, 18.23], [46.22, 18.10], [46.36, 17.80]], // 66-os Mecsek
    [[47.67, 19.68], [47.88, 19.76], [48.09, 19.80]], // 21-es Nograd
    [[48.10, 20.78], [48.14, 21.18], [48.24, 21.46], [48.32, 21.57], [48.40, 21.66]], // 37-es Zemplen
    [[47.95, 21.72], [47.98, 22.02], [48.08, 22.32], [47.98, 22.52]], // 41-es Nyirseg
    [[47.53, 21.62], [47.76, 21.34], [47.92, 21.05]] // 35-os
  ];

  // Crisp Mini Highway Route Shields (shown when zoomed in)
  const HIGHWAY_SHIELDS = [
    { label: 'M1', lat: 47.62, lon: 18.18 },
    { label: 'M3', lat: 47.76, lon: 20.14 },
    { label: 'M4', lat: 47.26, lon: 19.78 },
    { label: 'M5', lat: 46.72, lon: 19.80 },
    { label: 'M6', lat: 46.78, lon: 18.86 },
    { label: 'M7', lat: 47.06, lon: 18.26 },
    { label: 'M35', lat: 47.68, lon: 21.42 },
    { label: 'M44', lat: 46.87, lon: 20.42 }
  ].map((s) => {
    const [wx, wy] = latLonToWorld(s.lat, s.lon);
    return { ...s, wx, wy };
  });

  // Dense Hungarian Towns (priority 1 = county seats, 2 = key regional, 3 = zoomed-in Alfold/Dunantul)
  const SECONDARY_TOWNS = [
    // Priority 1: County seats & major hubs
    { name: 'Miskolc', lat: 48.103, lon: 20.778, p: 1 },
    { name: 'Kecskemét', lat: 46.896, lon: 19.689, p: 1 },
    { name: 'Székesfehérvár', lat: 47.186, lon: 18.422, p: 1 },
    { name: 'Tatabánya', lat: 47.569, lon: 18.405, p: 1 },
    { name: 'Békéscsaba', lat: 46.674, lon: 21.091, p: 1 },
    { name: 'Kaposvár', lat: 46.359, lon: 17.797, p: 1 },
    { name: 'Zalaegerszeg', lat: 46.842, lon: 16.842, p: 1 },
    { name: 'Szekszárd', lat: 46.347, lon: 18.706, p: 1 },
    { name: 'Salgótarján', lat: 48.094, lon: 19.800, p: 1 },
    { name: 'Dunaújváros', lat: 46.962, lon: 18.936, p: 1 },
    { name: 'Nagykanizsa', lat: 46.453, lon: 16.991, p: 1 },
    // Priority 2: Key regional towns
    { name: 'Hódmezővásárhely', lat: 46.418, lon: 20.330, p: 2 },
    { name: 'Baja', lat: 46.181, lon: 18.954, p: 2 },
    { name: 'Tokaj', lat: 48.120, lon: 21.410, p: 2 },
    { name: 'Keszthely', lat: 46.766, lon: 17.246, p: 2 },
    { name: 'Tihany', lat: 46.914, lon: 17.889, p: 2 },
    { name: 'Balatonfüred', lat: 46.961, lon: 17.872, p: 2 },
    { name: 'Mohács', lat: 45.993, lon: 18.683, p: 2 },
    { name: 'Gyula', lat: 46.647, lon: 21.280, p: 2 },
    { name: 'Makó', lat: 46.216, lon: 20.474, p: 2 },
    { name: 'Paks', lat: 46.624, lon: 18.856, p: 2 },
    { name: 'Pápa', lat: 47.326, lon: 17.468, p: 2 },
    { name: 'Vác', lat: 47.778, lon: 19.128, p: 2 },
    { name: 'Sárospatak', lat: 48.320, lon: 21.566, p: 2 },
    { name: 'Hajdúszoboszló', lat: 47.446, lon: 21.392, p: 2 },
    { name: 'Hatvan', lat: 47.667, lon: 19.683, p: 2 },
    { name: 'Cegléd', lat: 47.173, lon: 19.799, p: 2 },
    { name: 'Kisvárda', lat: 48.222, lon: 22.081, p: 2 },
    { name: 'Komárom', lat: 47.743, lon: 18.119, p: 2 },
    { name: 'Mosonmagyaróvár', lat: 47.874, lon: 17.268, p: 2 },
    { name: 'Karcag', lat: 47.316, lon: 20.925, p: 2 },
    { name: 'Gödöllő', lat: 47.596, lon: 19.355, p: 2 },
    // Priority 3: Dense Alfold & Dunantul towns (shown when zoomed in)
    { name: 'Jászberény', lat: 47.500, lon: 19.914, p: 3 },
    { name: 'Kiskunfélegyháza', lat: 46.712, lon: 19.850, p: 3 },
    { name: 'Kiskunhalas', lat: 46.432, lon: 19.485, p: 3 },
    { name: 'Nagykőrös', lat: 47.034, lon: 19.779, p: 3 },
    { name: 'Kalocsa', lat: 46.532, lon: 18.986, p: 3 },
    { name: 'Szentes', lat: 46.652, lon: 20.258, p: 3 },
    { name: 'Csongrád', lat: 46.711, lon: 20.141, p: 3 },
    { name: 'Orosháza', lat: 46.566, lon: 20.668, p: 3 },
    { name: 'Szarvas', lat: 46.866, lon: 20.546, p: 3 },
    { name: 'Mezőtúr', lat: 47.004, lon: 20.625, p: 3 },
    { name: 'Törökszentmiklós', lat: 47.181, lon: 20.413, p: 3 },
    { name: 'Tiszafüred', lat: 47.618, lon: 20.758, p: 3 },
    { name: 'Püspökladány', lat: 47.319, lon: 21.116, p: 3 },
    { name: 'Berettyóújfalu', lat: 47.220, lon: 21.545, p: 3 },
    { name: 'Mezőkövesd', lat: 47.810, lon: 20.567, p: 3 },
    { name: 'Gyöngyös', lat: 47.783, lon: 19.928, p: 3 },
    { name: 'Ózd', lat: 48.219, lon: 20.287, p: 3 },
    { name: 'Kazincbarcika', lat: 48.253, lon: 20.646, p: 3 },
    { name: 'Balassagyarmat', lat: 48.073, lon: 19.296, p: 3 },
    { name: 'Tata', lat: 47.651, lon: 18.318, p: 3 },
    { name: 'Mór', lat: 47.376, lon: 18.204, p: 3 },
    { name: 'Várpalota', lat: 47.197, lon: 18.140, p: 3 },
    { name: 'Ajka', lat: 47.102, lon: 17.559, p: 3 },
    { name: 'Sárvár', lat: 47.254, lon: 16.935, p: 3 },
    { name: 'Körmend', lat: 47.011, lon: 16.605, p: 3 },
    { name: 'Kiskőrös', lat: 46.621, lon: 19.285, p: 3 },
    { name: 'Siklós', lat: 45.855, lon: 18.296, p: 3 },
    { name: 'Dombóvár', lat: 46.376, lon: 18.136, p: 3 },
    { name: 'Komló', lat: 46.192, lon: 18.264, p: 3 },
    { name: 'Marcali', lat: 46.583, lon: 17.412, p: 3 },
    { name: 'Bonyhád', lat: 46.299, lon: 18.531, p: 3 },
    { name: 'Kunszentmiklós', lat: 47.026, lon: 19.124, p: 3 },
    { name: 'Dabas', lat: 47.186, lon: 19.311, p: 3 },
    { name: 'Tiszaújváros', lat: 47.926, lon: 21.050, p: 3 },
    { name: 'Békés', lat: 46.774, lon: 21.129, p: 3 },
    { name: 'Mátészalka', lat: 47.955, lon: 22.323, p: 3 },
    { name: 'Szentendre', lat: 47.669, lon: 19.076, p: 3 }
  ].map((t) => {
    const [wx, wy] = latLonToWorld(t.lat, t.lon);
    return { ...t, wx, wy };
  });

  // Neighboring regional capitals / border cities
  const NEIGHBOR_CITIES = [
    { name: 'Bécs', lat: 48.208, lon: 16.373 },
    { name: 'Pozsony', lat: 48.148, lon: 17.107 },
    { name: 'Kassa', lat: 48.716, lon: 21.261 },
    { name: 'Ungvár', lat: 48.620, lon: 22.288 },
    { name: 'Nagyvárad', lat: 47.046, lon: 21.919 },
    { name: 'Arad', lat: 46.186, lon: 21.312 },
    { name: 'Temesvár', lat: 45.749, lon: 21.209 },
    { name: 'Szabadka', lat: 46.100, lon: 19.666 },
    { name: 'Újvidék', lat: 45.267, lon: 19.833 },
    { name: 'Eszék', lat: 45.555, lon: 18.695 },
    { name: 'Graz', lat: 47.071, lon: 15.439 }
  ].map((c) => {
    const [wx, wy] = latLonToWorld(c.lat, c.lon);
    return { ...c, wx, wy };
  });

  // Neighbor country watermarks
  const NEIGHBOR_LABELS = [
    { name: 'AUSZTRIA', lat: 47.55, lon: 15.65 },
    { name: 'SZLOVÁKIA', lat: 48.62, lon: 19.20 },
    { name: 'UKRAJNA', lat: 48.46, lon: 23.02 },
    { name: 'ROMÁNIA', lat: 46.78, lon: 22.65 },
    { name: 'SZERBIA', lat: 45.62, lon: 20.12 },
    { name: 'HORVÁTORSZÁG', lat: 45.68, lon: 17.22 },
    { name: 'SZLOVÉNIA', lat: 46.54, lon: 15.62 }
  ].map((n) => {
    const [wx, wy] = latLonToWorld(n.lat, n.lon);
    return { ...n, wx, wy };
  });

  // Subtle Hungarian Landscape & National Park Region Watermarks
  const LANDSCAPE_LABELS = [
    { name: 'NAGYALFÖLD', lat: 46.84, lon: 20.52, maxDist: 700 },
    { name: 'HORTOBÁGY', lat: 47.58, lon: 21.06, maxDist: 460 },
    { name: 'KISKUNSÁG', lat: 46.66, lon: 19.44, maxDist: 460 },
    { name: 'DUNA–TISZA KÖZE', lat: 46.92, lon: 19.34, maxDist: 380 },
    { name: 'NYÍRSÉG', lat: 47.82, lon: 22.02, maxDist: 460 },
    { name: 'KISALFÖLD', lat: 47.64, lon: 17.32, maxDist: 460 },
    { name: 'BAKONY', lat: 47.20, lon: 17.76, maxDist: 460 },
    { name: 'MÁTRA', lat: 47.86, lon: 19.96, maxDist: 420 },
    { name: 'BÜKK', lat: 48.07, lon: 20.52, maxDist: 420 },
    { name: 'MECSEK', lat: 46.16, lon: 18.28, maxDist: 460 },
    { name: 'ŐRSÉG', lat: 46.86, lon: 16.40, maxDist: 420 }
  ].map((l) => {
    const [wx, wy] = latLonToWorld(l.lat, l.lon);
    return { ...l, wx, wy };
  });

  // Iconic Hungarian mountain peaks
  const PEAKS = [
    { name: 'Kékes 1014 m', lat: 47.873, lon: 20.008 },
    { name: 'Írott-kő 882 m', lat: 47.353, lon: 16.434 },
    { name: 'Zengő 682 m', lat: 46.180, lon: 18.378 }
  ].map((pk) => {
    const [wx, wy] = latLonToWorld(pk.lat, pk.lon);
    return { ...pk, wx, wy };
  });

  // Water body italic labels
  const WATER_LABELS = [
    { name: 'Balaton', lat: 46.84, lon: 17.68, minDist: 760 },
    { name: 'Duna', lat: 46.76, lon: 18.92, minDist: 520 },
    { name: 'Tisza', lat: 47.02, lon: 20.14, minDist: 520 }
  ].map((w) => {
    const [wx, wy] = latLonToWorld(w.lat, w.lon);
    return { ...w, wx, wy };
  });

  // Precomputed smoothed world geometry
  const WORLD_BORDER = subdivideClosedSpline(convertPolygon(BORDER_COORDS), 2, 0.35);
  const WORLD_NEIGHBORS = NEIGHBOR_BORDERS.map((b) => subdivideOpenSpline(convertPolygon(b), 2, 0.4));
  const WORLD_REGION_DIVIDERS = REGION_DIVIDERS.map((r) => subdivideOpenSpline(convertPolygon(r), 2, 0.45));
  const WORLD_LAKES = [
    subdivideClosedSpline(convertPolygon(BALATON_COORDS), 2, 0.4),
    subdivideClosedSpline(convertPolygon(FERTO_COORDS), 2, 0.4),
    subdivideClosedSpline(convertPolygon(VELENCE_COORDS), 2, 0.4),
    subdivideClosedSpline(convertPolygon(TISZA_LAKE_COORDS), 2, 0.4)
  ];
  const WORLD_RIVERS = RIVER_DEFS.map((r) => ({
    name: r.name,
    major: r.major,
    pts: subdivideOpenSpline(convertPolygon(r.coords), 3, 0.45)
  }));
  const WORLD_MOTORWAYS = MOTORWAYS.map((m) => subdivideOpenSpline(convertPolygon(m), 2, 0.45));
  const WORLD_PRIMARY_ROADS = PRIMARY_ROADS.map((r) => subdivideOpenSpline(convertPolygon(r), 2, 0.45));

  // Analytical Carpathian Basin & Hungarian mountain ridges for procedural hillshade
  // [lat, lon, height, rxDegLon, ryDegLat, angleRad]
  const MOUNTAIN_RIDGES = [
    // Hungarian ranges
    [47.87, 20.00, 0.92, 0.34, 0.14, -0.22], // Matra / Kekes
    [48.07, 20.52, 0.88, 0.36, 0.18, -0.35], // Bukk
    [48.42, 21.40, 0.72, 0.28, 0.20, -0.55], // Zemplen
    [47.94, 18.95, 0.72, 0.22, 0.14, 0.15],  // Borzsony
    [47.94, 19.45, 0.45, 0.32, 0.15, -0.10], // Cserhat
    [47.72, 18.88, 0.62, 0.20, 0.12, -0.45], // Pilis / Visegradi
    [47.65, 18.45, 0.44, 0.22, 0.11, -0.30], // Gerecse
    [47.42, 18.35, 0.42, 0.20, 0.11, -0.42], // Vertes
    [47.18, 17.78, 0.68, 0.46, 0.17, -0.48], // Bakony
    [46.94, 17.56, 0.44, 0.34, 0.12, -0.35], // Balaton-felvidek
    [47.36, 16.45, 0.76, 0.18, 0.16, 0.10],  // Koszegi-hg.
    [47.66, 16.50, 0.56, 0.18, 0.12, -0.25], // Soproni-hg.
    [46.15, 18.28, 0.66, 0.32, 0.13, -0.18], // Mecsek
    [45.88, 18.38, 0.36, 0.18, 0.08, -0.10], // Villanyi-hg.
    [46.72, 16.85, 0.32, 0.42, 0.22, 0.20],  // Zalai-dombsag
    [46.48, 17.85, 0.30, 0.48, 0.20, -0.15], // Somogyi-dombsag
    [47.58, 19.42, 0.26, 0.30, 0.16, -0.25], // Godolloi-dombsag
    // Gentle lowland sand-ridges (subtle Alfold/Nyirseg character)
    [47.82, 22.02, 0.14, 0.45, 0.26, 0.15],  // Nyirseg gentle hills
    [46.62, 19.42, 0.11, 0.38, 0.42, -0.10], // Kiskunsagi homokhatsag
    // Surrounding Alpine & Carpathian Mountain Ring (extended north for full frame)
    [47.65, 15.65, 1.35, 0.85, 0.42, -0.35], // Eastern Alps / Schneeberg
    [47.15, 15.20, 1.40, 0.95, 0.45, -0.20], // Styrian Alps
    [46.62, 14.95, 1.25, 0.85, 0.38, 0.15],  // Karawanks / Pohorje
    [48.42, 17.30, 0.68, 0.34, 0.20, -0.58], // Little Carpathians
    [48.92, 17.80, 0.85, 0.55, 0.26, -0.45], // White Carpathians
    [49.52, 18.85, 1.15, 0.85, 0.35, -0.22], // Beskids North
    [49.15, 20.12, 1.55, 0.75, 0.30, -0.12], // High Tatras
    [49.55, 20.75, 1.10, 0.90, 0.35, -0.05], // Polish Carpathians
    [48.92, 19.55, 1.30, 0.72, 0.25, -0.08], // Low Tatras
    [49.04, 18.96, 1.12, 0.50, 0.28, -0.30], // Fatra
    [48.72, 20.42, 1.05, 0.75, 0.28, -0.18], // Slovak Ore Mountains
    [48.88, 21.85, 0.92, 0.65, 0.28, 0.25],  // Vihorlat / East SK
    [49.25, 22.75, 1.22, 0.95, 0.38, 0.38],  // Bieszczady / NE Carpathians
    [48.62, 23.25, 1.38, 0.95, 0.40, 0.48],  // Ukrainian Carpathians
    [48.10, 23.95, 1.45, 0.85, 0.42, 0.52],  // Maramures / Rodna
    [46.95, 22.85, 1.15, 0.65, 0.48, 0.22],  // Apuseni North
    [46.42, 22.72, 1.28, 0.72, 0.44, -0.15], // Bihar / Apuseni Core
    [45.75, 22.45, 1.20, 0.70, 0.38, -0.35], // Poiana Rusca / Banat
    [45.32, 22.05, 1.18, 0.65, 0.38, 0.20],  // Banat Mountains
    [45.52, 17.62, 0.74, 0.55, 0.22, 0.12],  // Papuk / Slavonian Hills
    [45.15, 19.72, 0.52, 0.45, 0.14, 0.05]   // Fruska Gora
  ];

  // Organic Forest & Woodland Zones [lat, lon, strength, rxDegLon, ryDegLat, angleRad]
  const FOREST_ZONES = [
    [47.18, 17.78, 0.95, 0.46, 0.20, -0.45], // Bakony forest
    [47.74, 18.88, 0.90, 0.26, 0.16, -0.35], // Pilis / Visegrad
    [47.95, 18.96, 0.92, 0.25, 0.18, 0.15],  // Borzsony
    [47.87, 20.00, 0.95, 0.34, 0.16, -0.20], // Matra
    [48.07, 20.52, 0.98, 0.38, 0.20, -0.30], // Bukk NP
    [48.44, 20.56, 0.85, 0.26, 0.14, -0.15], // Aggtelek NP
    [48.40, 21.40, 0.92, 0.32, 0.22, -0.50], // Zemplen
    [46.15, 18.28, 0.90, 0.34, 0.16, -0.18], // Mecsek
    [46.84, 16.40, 0.92, 0.32, 0.24, 0.15],  // Orseg NP & Zala woods
    [47.44, 16.52, 0.88, 0.24, 0.26, 0.05],  // Alpokalja / Koszeg / Sopron
    [46.46, 17.68, 0.65, 0.42, 0.20, -0.12], // Zselic / Somogy woods
    [46.18, 18.88, 0.95, 0.16, 0.28, 0.05],  // Gemenc / Duna-Drava floodplain
    [45.92, 17.85, 0.72, 0.42, 0.14, -0.18], // Drava floodplain forest
    [47.56, 19.38, 0.58, 0.28, 0.16, -0.20], // Godolloi erdok
    [47.84, 22.08, 0.52, 0.40, 0.26, 0.20]   // Nyirseg woods
  ];

  // National Parks, Steppe & Wetland Zones (Alfold / Kisalfold natural richness)
  const PARK_ZONES = [
    [47.58, 21.08, 1.00, 0.46, 0.24, 0.10],  // Hortobagyi Nemzeti Park
    [46.66, 19.44, 0.92, 0.36, 0.30, -0.15], // Kiskunsagi NP (Bugac / Fulophaza)
    [47.00, 19.16, 0.78, 0.26, 0.20, 0.05],  // Felso-Kiskunsag puszta
    [46.48, 20.48, 0.76, 0.42, 0.22, -0.10], // Koros-Maros NP
    [46.84, 20.92, 0.70, 0.34, 0.18, 0.15],  // Koros-volgy
    [47.72, 17.06, 0.85, 0.30, 0.16, -0.10], // Ferto-Hansag NP
    [46.66, 17.18, 0.88, 0.18, 0.14, 0.10],  // Kis-Balaton wetland
    [47.34, 20.28, 0.62, 0.24, 0.22, 0.18],  // Kozep-Tiszai Tajvedelmi Korzet
    [46.46, 20.14, 0.68, 0.18, 0.22, 0.05]   // Pusztaszeri Tajvedelmi Korzet
  ];

  function hash2D(ix, iy) {
    let n = (ix * 374761393 + iy * 668265263) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function valueNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2D(ix, iy);
    const b = hash2D(ix + 1, iy);
    const c = hash2D(ix, iy + 1);
    const d = hash2D(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function splatGaussianZones(grid, zones) {
    for (let r = 0; r < zones.length; r++) {
      const [lat, lon, amp, rxDeg, ryDeg, ang] = zones[r];
      const [cwx, cwy] = latLonToWorld(lat, lon);
      const sx = rxDeg * COS_LAT * WORLD_SCALE;
      const sy = ryDeg * WORLD_SCALE;
      const maxR = Math.max(sx, sy) * 2.8;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      const x0 = Math.max(0, Math.floor(((cwx - maxR - TERRAIN_WX_MIN) / TERRAIN_W_SPAN) * TEX_W));
      const x1 = Math.min(TEX_W - 1, Math.ceil(((cwx + maxR - TERRAIN_WX_MIN) / TERRAIN_W_SPAN) * TEX_W));
      const y0 = Math.max(0, Math.floor(((cwy - maxR - TERRAIN_WY_MIN) / TERRAIN_H_SPAN) * TEX_H));
      const y1 = Math.min(TEX_H - 1, Math.ceil(((cwy + maxR - TERRAIN_WY_MIN) / TERRAIN_H_SPAN) * TEX_H));

      const invSx2 = 1 / (2 * sx * sx);
      const invSy2 = 1 / (2 * sy * sy);

      for (let py = y0; py <= y1; py++) {
        const wy = TERRAIN_WY_MIN + ((py + 0.5) / TEX_H) * TERRAIN_H_SPAN;
        const dy = wy - cwy;
        const rowOff = py * TEX_W;
        for (let px = x0; px <= x1; px++) {
          const wx = TERRAIN_WX_MIN + ((px + 0.5) / TEX_W) * TERRAIN_W_SPAN;
          const dx = wx - cwx;
          const rx = dx * cosA + dy * sinA;
          const ry = -dx * sinA + dy * cosA;
          const d2 = rx * rx * invSx2 + ry * ry * invSy2;
          if (d2 < 4.5) {
            grid[rowOff + px] += amp * Math.exp(-d2);
          }
        }
      }
    }
  }

  let ELEV_GRID = null;
  let FOREST_GRID = null;
  let PARK_GRID = null;
  const TERRAIN_CACHE = { light: null, dark: null };

  function buildTerrainGrids() {
    if (ELEV_GRID && FOREST_GRID && PARK_GRID) return;

    const elev = new Float32Array(TEX_W * TEX_H);
    const forest = new Float32Array(TEX_W * TEX_H);
    const park = new Float32Array(TEX_W * TEX_H);

    splatGaussianZones(elev, MOUNTAIN_RIDGES);
    splatGaussianZones(forest, FOREST_ZONES);
    splatGaussianZones(park, PARK_ZONES);

    for (let py = 0; py < TEX_H; py++) {
      const rowOff = py * TEX_W;
      for (let px = 0; px < TEX_W; px++) {
        const idx = rowOff + px;
        const nLow = valueNoise(px * 0.032 + 5.2, py * 0.032 + 3.7);
        const n1 = valueNoise(px * 0.085, py * 0.085);
        const n2 = valueNoise(px * 0.19 + 17.3, py * 0.19 + 9.1);
        const n3 = valueNoise(px * 0.36 + 41.7, py * 0.36 + 23.5);
        const ridge1 = 1 - Math.abs(n1 * 2 - 1);
        const ridge2 = 1 - Math.abs(n2 * 2 - 1);
        const fbm = ridge1 * 0.55 + ridge2 * 0.30 + n3 * 0.15;

        const base = elev[idx];
        // Subtle undulating lowland micro-relief so plains never look sterile/blank
        const plainRelief = (nLow * 0.65 + n1 * 0.35) * 0.042;
        elev[idx] = base > 0.015
          ? base * (0.64 + fbm * 0.68) + plainRelief
          : plainRelief;

        // Organic noisy edges for forests & national parks
        const vegNoise = 0.55 + (n1 * 0.6 + n2 * 0.4) * 0.75;
        if (forest[idx] > 0.02) {
          forest[idx] = Math.min(1, forest[idx] * vegNoise);
        }
        if (park[idx] > 0.02) {
          park[idx] = Math.min(1, park[idx] * (0.62 + nLow * 0.55 + n2 * 0.25));
        }
      }
    }

    ELEV_GRID = elev;
    FOREST_GRID = forest;
    PARK_GRID = park;
  }

  function getTerrainCanvas(isDark) {
    const key = isDark ? 'dark' : 'light';
    if (TERRAIN_CACHE[key]) return TERRAIN_CACHE[key];
    if (typeof document === 'undefined') return null;

    buildTerrainGrids();
    const elev = ELEV_GRID;
    const forest = FOREST_GRID;
    const park = PARK_GRID;

    const off = document.createElement('canvas');
    off.width = TEX_W;
    off.height = TEX_H;
    const octx = off.getContext('2d');
    if (!octx) return null;

    const img = octx.createImageData(TEX_W, TEX_H);
    const data = img.data;

    // NW sun light vector
    const lx = -0.62;
    const ly = -0.62;
    const lz = 0.48;
    const slopeScale = isDark ? 6.8 : 7.4;
    const contours = [0.24, 0.50, 0.82, 1.15];

    for (let py = 0; py < TEX_H; py++) {
      const yUp = Math.max(0, py - 1);
      const yDn = Math.min(TEX_H - 1, py + 1);
      const rowOff = py * TEX_W;
      const rowUp = yUp * TEX_W;
      const rowDn = yDn * TEX_W;

      for (let px = 0; px < TEX_W; px++) {
        const xLt = Math.max(0, px - 1);
        const xRt = Math.min(TEX_W - 1, px + 1);
        const iCell = rowOff + px;

        const h = elev[iCell];
        const hRt = elev[rowOff + xRt];
        const hDn = elev[rowDn + px];
        const dzdx = (hRt - elev[rowOff + xLt]) * slopeScale;
        const dzdy = (hDn - elev[rowUp + px]) * slopeScale;

        const invLen = 1 / Math.sqrt(dzdx * dzdx + dzdy * dzdy + 1);
        const nx = -dzdx * invLen;
        const ny = -dzdy * invLen;
        const nz = invLen;

        const dot = nx * lx + ny * ly + nz * lz;
        const shade = (dot - lz) * 1.48;
        const elevClamped = Math.min(1.65, h);
        const hillFactor = Math.min(1, Math.max(0, (elevClamped - 0.04) * 0.84));
        const fAmt = Math.min(1, forest[iCell]);
        const pAmt = Math.min(1, park[iCell]);

        // Delicate pastoral variation across lowlands
        const fieldVar = valueNoise(px * 0.055 + 11.4, py * 0.055 + 7.2);

        // Topographic contour isoline detection (zero per-frame cost!)
        let onContour = false;
        if (h > 0.18) {
          for (let c = 0; c < contours.length; c++) {
            const lv = contours[c];
            if ((h < lv && (hRt >= lv || hDn >= lv)) || (h >= lv && (hRt < lv || hDn < lv))) {
              onContour = true;
              break;
            }
          }
        }

        let r, g, b;
        if (isDark) {
          // Deep navy-slate plains matching rgb(5, 10, 22) + subtle emerald-teal parks/forests + moonlit mountains
          r = 11 + fieldVar * 4 + hillFactor * 16;
          g = 18 + fieldVar * 5 + hillFactor * 22;
          b = 34 + fieldVar * 6 + hillFactor * 32;

          // Subtle park / wetland tint
          if (pAmt > 0.06) {
            const w = pAmt * 0.42;
            r = r * (1 - w) + 16 * w;
            g = g * (1 - w) + 34 * w;
            b = b * (1 - w) + 42 * w;
          }
          // Subtle forest tint
          if (fAmt > 0.06) {
            const w = fAmt * 0.45;
            r = r * (1 - w) + 13 * w;
            g = g * (1 - w) + 33 * w;
            b = b * (1 - w) + 39 * w;
          }

          const sAmt = shade * (20 + hillFactor * 28);
          r += sAmt * 0.85;
          g += sAmt * 0.95;
          b += sAmt * 1.12;

          if (onContour) {
            r += 10;
            g += 13;
            b += 18;
          }
        } else {
          // Warm cartographic parchment plains (#f4efe0) with gentle pastoral warmth
          r = 245 - fieldVar * 6 - hillFactor * 22;
          g = 241 - fieldVar * 5 - hillFactor * 18;
          b = 226 - fieldVar * 7 - hillFactor * 14;

          // Soft sage/steppe tint for National Parks (Hortobagy, Kiskunsag, Koros-Maros, Ferto)
          if (pAmt > 0.08) {
            const w = Math.min(0.68, pAmt * 0.64);
            r = r * (1 - w) + 221 * w;
            g = g * (1 - w) + 232 * w;
            b = b * (1 - w) + 202 * w;
          }
          // Lush soft meadow-sage tint for Forests & Wooded Hills
          if (fAmt > 0.08) {
            const w = Math.min(0.72, fAmt * 0.66);
            r = r * (1 - w) + 204 * w;
            g = g * (1 - w) + 224 * w;
            b = b * (1 - w) + 188 * w;
          }

          // NW directional sunlight & cool-slate hillshade
          const sAmt = shade * (22 + hillFactor * 34);
          r += sAmt * 1.04;
          g += sAmt * 1.02;
          b += sAmt * 0.96;

          // Delicate topographic contour line
          if (onContour) {
            r -= 14;
            g -= 13;
            b -= 12;
          }
        }

        const idx = iCell * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(r)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
        data[idx + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);
    TERRAIN_CACHE[key] = off;
    return off;
  }

  function getStops() {
    const src = (root.MeddigMap && Array.isArray(root.MeddigMap.STOPS)) ? root.MeddigMap.STOPS : [];
    return src.map((s, idx) => {
      const [wx, wy] = latLonToWorld(s.lat, s.lon);
      return { ...s, idx, wx, wy };
    });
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

    const pitch = typeof cam.pitch === 'number' ? cam.pitch : 0.65;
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
        bgBase: 'rgb(5, 10, 22)',
        horizonTop: 'rgba(5, 10, 22, 0.94)',
        horizonMid: 'rgba(5, 10, 22, 0.0)',
        graticule: 'rgba(148, 163, 196, 0.065)',
        outerMask: 'rgba(5, 10, 22, 0.56)',
        urbanFill: 'rgba(74, 92, 130, 0.32)',
        urbanStroke: 'rgba(130, 154, 198, 0.18)',
        borderGlow: 'rgba(125, 178, 255, 0.22)',
        borderStroke: 'rgba(214, 224, 245, 0.62)',
        borderInnerRim: 'rgba(255, 255, 255, 0.14)',
        neighborLine: 'rgba(148, 163, 196, 0.34)',
        regionLine: 'rgba(148, 163, 196, 0.16)',
        neighborLabel: 'rgba(155, 168, 196, 0.44)',
        landscapeLabel: 'rgba(142, 174, 168, 0.42)',
        primaryRoad: 'rgba(132, 152, 190, 0.22)',
        motorwayCasing: 'rgba(15, 20, 32, 0.65)',
        motorway: '#5276ad',
        shieldBg: '#1e4e8c',
        shieldBorder: 'rgba(244, 241, 232, 0.65)',
        shieldText: '#f4f1e8',
        waterCasing: 'rgba(56, 189, 248, 0.16)',
        waterMajor: '#4fb6f2',
        waterMinor: 'rgba(79, 182, 242, 0.62)',
        lakeFill: '#2989c9',
        lakeSheen: 'rgba(147, 217, 255, 0.28)',
        lakeStroke: 'rgba(125, 206, 250, 0.68)',
        waterLabel: 'rgba(125, 206, 250, 0.72)',
        routeAheadCasing: 'rgba(12, 16, 26, 0.82)',
        routeAheadDash: '#e85d63',
        routeGlow: 'rgba(255, 100, 104, 0.36)',
        routeCasing: 'rgba(244, 241, 232, 0.88)',
        routeProgress: '#ff5d64',
        routeHighlight: '#ffd25a',
        contrail: 'rgba(244, 241, 232, 0.55)',
        stopShadow: 'rgba(0, 0, 0, 0.48)',
        stopHead: '#1a2234',
        stopPassed: '#f7c948',
        stopEndpoint: '#ff5d64',
        stopBorder: '#f4f1e8',
        stopNextPulse: 'rgba(247, 201, 72, 0.68)',
        stopRipple: '#f7c948',
        labelText: '#f7f4ec',
        labelMuted: '#a9b4cc',
        labelNeighborCity: 'rgba(154, 166, 194, 0.65)',
        labelHalo: 'rgba(5, 10, 22, 0.94)',
        townDotFill: '#f7c948',
        townDotRim: '#111827',
        neighborDotFill: '#64748b',
        peakFill: '#94a3b8',
        pinBg: '#f7c948',
        pinBorder: '#ffffff',
        pinShadow: 'rgba(0, 0, 0, 0.52)',
        pinPulse: 'rgba(255, 100, 104, 0.52)',
        pinHeading: '#ff5d64',
        hudMiniBg: 'rgba(5, 10, 22, 0.78)',
        hudMiniBorder: 'rgba(244, 241, 232, 0.16)',
        hudMiniText: '#e6e9f2'
      };
    }

    return {
      isDark: false,
      bgBase: '#ebe6d8',
      horizonTop: 'rgba(235, 230, 216, 0.82)',
      horizonMid: 'rgba(235, 230, 216, 0.0)',
      graticule: 'rgba(88, 82, 68, 0.055)',
      outerMask: 'rgba(210, 204, 188, 0.42)',
      urbanFill: 'rgba(222, 204, 176, 0.58)',
      urbanStroke: 'rgba(178, 158, 128, 0.34)',
      borderGlow: 'rgba(28, 26, 23, 0.15)',
      borderStroke: '#585349',
      borderInnerRim: 'rgba(255, 255, 255, 0.76)',
      neighborLine: 'rgba(104, 98, 86, 0.46)',
      regionLine: 'rgba(104, 98, 86, 0.16)',
      neighborLabel: 'rgba(92, 86, 74, 0.48)',
      landscapeLabel: 'rgba(84, 106, 76, 0.50)',
      primaryRoad: 'rgba(186, 170, 140, 0.58)',
      motorwayCasing: 'rgba(170, 124, 48, 0.48)',
      motorway: '#f0c463',
      shieldBg: '#1c6bb0',
      shieldBorder: '#ffffff',
      shieldText: '#ffffff',
      waterCasing: 'rgba(56, 163, 224, 0.16)',
      waterMajor: '#45a6e0',
      waterMinor: 'rgba(69, 166, 224, 0.68)',
      lakeFill: '#6ec3f0',
      lakeSheen: 'rgba(255, 255, 255, 0.35)',
      lakeStroke: '#3896cf',
      waterLabel: 'rgba(30, 114, 168, 0.76)',
      routeAheadCasing: 'rgba(255, 255, 255, 0.94)',
      routeAheadDash: '#cf3842',
      routeGlow: 'rgba(232, 72, 79, 0.28)',
      routeCasing: 'rgba(255, 255, 255, 0.96)',
      routeProgress: '#e03e47',
      routeHighlight: '#f7c143',
      contrail: 'rgba(255, 255, 255, 0.82)',
      stopShadow: 'rgba(28, 26, 23, 0.22)',
      stopHead: '#ffffff',
      stopPassed: '#f5b82e',
      stopEndpoint: '#dc3540',
      stopBorder: '#2a2621',
      stopNextPulse: 'rgba(220, 53, 64, 0.52)',
      stopRipple: '#e03e47',
      labelText: '#1a1815',
      labelMuted: '#4e493f',
      labelNeighborCity: 'rgba(84, 79, 68, 0.64)',
      labelHalo: 'rgba(255, 253, 248, 0.94)',
      townDotFill: '#f5c23b',
      townDotRim: '#6e5820',
      neighborDotFill: '#9a9384',
      peakFill: '#6b655a',
      pinBg: '#f5b82e',
      pinBorder: '#ffffff',
      pinShadow: 'rgba(28, 26, 23, 0.28)',
      pinPulse: 'rgba(224, 62, 71, 0.45)',
      pinHeading: '#dc3540',
      hudMiniBg: 'rgba(255, 253, 248, 0.86)',
      hudMiniBorder: 'rgba(28, 26, 23, 0.14)',
      hudMiniText: '#2c2822'
    };
  }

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

  function prefersReducedMotion() {
    return Boolean(
      root.matchMedia &&
      root.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  // Perspective scanline renderer for pre-baked terrain hillshade (Safari/Firefox safe)
  function drawPerspectiveTerrain(ctx, terrainCanvas, cam, w, h) {
    if (!terrainCanvas) return;
    const pitch = typeof cam.pitch === 'number' ? cam.pitch : 0.65;
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const focal = cam.focal || Math.min(w, h) * 1.18;
    const cy0 = h * 0.52;
    const step = 2;

    ctx.save();
    ctx.imageSmoothingEnabled = true;

    for (let sy = 0; sy < h; sy += step) {
      const v = sy - cy0;
      const denom = cosP * focal + v * sinP;
      if (denom <= 14) continue;
      const ry = (v * cam.dist) / denom;
      const cz = cam.dist - ry * sinP;
      if (cz < 45) continue;

      const vNext = sy + step - cy0;
      const denomNext = cosP * focal + vNext * sinP;
      const ryNext = denomNext > 14 ? (vNext * cam.dist) / denomNext : ry + 2;

      const scale = focal / cz;
      const halfWWorld = (w * 0.5) / scale;
      const wxL = cam.tx - halfWWorld;
      const wxR = cam.tx + halfWWorld;
      const wy0 = cam.ty + ry;
      const wy1 = cam.ty + ryNext;

      const u0 = ((wxL - TERRAIN_WX_MIN) / TERRAIN_W_SPAN) * TEX_W;
      const u1 = ((wxR - TERRAIN_WX_MIN) / TERRAIN_W_SPAN) * TEX_W;
      let tv0 = ((wy0 - TERRAIN_WY_MIN) / TERRAIN_H_SPAN) * TEX_H;
      let tv1 = ((wy1 - TERRAIN_WY_MIN) / TERRAIN_H_SPAN) * TEX_H;

      if (tv1 <= 0 || tv0 >= TEX_H - 0.5) continue;
      if (tv0 < 0) tv0 = 0;
      if (tv1 > TEX_H) tv1 = TEX_H;
      const srcH = Math.max(0.5, Math.min(TEX_H - tv0, tv1 - tv0));

      const spanU = u1 - u0;
      if (spanU <= 0.001) continue;

      const cu0 = Math.max(0, u0);
      const cu1 = Math.min(TEX_W, u1);
      const srcW = cu1 - cu0;
      if (srcW < 0.5) continue;

      const destX = ((cu0 - u0) / spanU) * w;
      const destW = (srcW / spanU) * w;

      ctx.drawImage(
        terrainCanvas,
        cu0, tv0, srcW, srcH,
        destX, sy, destW + 0.5, step + 0.6
      );
    }

    ctx.restore();
  }

  function mount(container, options) {
    if (!container || typeof document === 'undefined') {
      return {
        setKm() {},
        setVehicleTier() {},
        setMode() {},
        setPaused() {},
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
    const cooperativeTouch = Boolean(opts.cooperativeTouch);
    const ambient = Boolean(opts.ambient);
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
    const shellEl = typeof container.closest === 'function' ? container.closest('.map-3d-shell') : null;

    let width = container.clientWidth || 680;
    let height = container.clientHeight || 420;
    let dpr = Math.min(2, root.devicePixelRatio || 1);

    let palette = getThemePalette();
    let terrainCanvas = getTerrainCanvas(palette.isDark);
    let destroyed = false;
    let paused = false;
    let rafId = null;
    let needsDraw = true;
    let resizeObs = null;

    let manualPitchDelta = 0;
    let manualPanX = 0;
    let manualPanY = 0;
    let manualDistScale = 1;

    function getTargetCamera(mode) {
      const aspect = Math.max(0.55, width / Math.max(1, height));
      if (mode === 'overview') {
        const fitDist = aspect < 1 ? (660 / Math.max(0.68, aspect)) * 0.86 : 525;
        return {
          tx: manualPanX,
          ty: -12 + manualPanY,
          dist: Math.max(200, Math.min(960, fitDist * manualDistScale)),
          pitch: Math.max(0.32, Math.min(1.02, 0.56 + manualPitchDelta)),
          yaw: 0
        };
      }

      const curPos = getSplinePointAtKm(currentKm);
      const nextStop = stops[Math.min(stops.length - 1, curPos.stopIndex + 1)] || stops[0];
      const targetX = curPos.wx * 0.66 + nextStop.wx * 0.34 + manualPanX;
      const targetY = curPos.wy * 0.66 + nextStop.wy * 0.34 - 8 + manualPanY;
      const baseDist = aspect < 0.85 ? 320 : 275;
      return {
        tx: targetX,
        ty: targetY,
        dist: Math.max(150, Math.min(680, baseDist * manualDistScale)),
        pitch: Math.max(0.36, Math.min(1.04, 0.72 + manualPitchDelta)),
        yaw: 0
      };
    }

    const initialCam = getTargetCamera(camMode);
    const cam = {
      tx: initialCam.tx,
      ty: initialCam.ty,
      dist: initialCam.dist,
      pitch: initialCam.pitch,
      yaw: 0,
      focal: Math.min(width, height) * 1.18
    };

    const stopRipples = Object.create(null);
    let animTravel = null;
    let hitStops = [];

    function scheduleDraw() {
      needsDraw = true;
    }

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

    function boxesOverlap(a, b) {
      return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
    }

    function collectHudSafeBoxes() {
      if (ambient) return [];
      const boxes = [];
      const pad = 6;

      if (shellEl && typeof shellEl.getBoundingClientRect === 'function') {
        const sRect = shellEl.getBoundingClientRect();
        const hudSelectors = [
          '.map-hud-loc',
          '.map-hud-sign',
          '.map-hud-cam-toggle',
          '.map-hud-reveal-pill'
        ];
        for (let i = 0; i < hudSelectors.length; i++) {
          const el = shellEl.querySelector(hudSelectors[i]);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            boxes.push({
              x1: r.left - sRect.left - pad,
              y1: r.top - sRect.top - pad,
              x2: r.right - sRect.left + pad,
              y2: r.bottom - sRect.top + pad
            });
          }
        }
      }

      if (boxes.length === 0) {
        boxes.push({ x1: 0, y1: 0, x2: Math.min(220, width * 0.48), y2: 58 });
        boxes.push({ x1: width - Math.min(195, width * 0.48), y1: 0, x2: width, y2: 72 });
        boxes.push({ x1: width - 210, y1: height - 48, x2: width, y2: height });
      }

      boxes.push({ x1: 6, y1: height - 42, x2: 144, y2: height - 4 });
      return boxes;
    }

    function strokePathProjected(pts, wz) {
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const p = project3D(pts[i][0], pts[i][1], wz, cam, width, height);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
    }

    function tracePolygonProjected(pts, wz) {
      for (let i = 0; i < pts.length; i++) {
        const p = project3D(pts[i][0], pts[i][1], wz, cam, width, height);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.closePath();
    }

    function drawGraticule() {
      ctx.save();
      ctx.strokeStyle = palette.graticule;
      ctx.lineWidth = 1;
      for (let lon = 15; lon <= 24; lon++) {
        const a = latLonToWorld(44.5, lon);
        const b = latLonToWorld(50.2, lon);
        const pa = project3D(a[0], a[1], 0, cam, width, height);
        const pb = project3D(b[0], b[1], 0, cam, width, height);
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }
      for (let lat = 45; lat <= 50; lat++) {
        const a = latLonToWorld(lat, 14.5);
        const b = latLonToWorld(lat, 24.5);
        const pa = project3D(a[0], a[1], 0, cam, width, height);
        const pb = project3D(b[0], b[1], 0, cam, width, height);
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawMiniCompassAndScale() {
      const hasRevealPill = Boolean(shellEl && shellEl.classList.contains('has-reveal-overlay'));
      if (hasRevealPill && width < 560) return;

      const cA = project3D(cam.tx, cam.ty, 0, cam, width, height);
      const cB = project3D(cam.tx + 20, cam.ty, 0, cam, width, height);
      const pxPerWorld = Math.max(0.1, Math.abs(cB.sx - cA.sx) / 20);
      const kmPerWorld = 111.32 / WORLD_SCALE;
      const pxPerKm = pxPerWorld / kmPerWorld;

      const niceKms = [20, 50, 100, 200];
      let chosenKm = 50;
      for (let i = 0; i < niceKms.length; i++) {
        const barW = niceKms[i] * pxPerKm;
        if (barW >= 36 && barW <= 92) {
          chosenKm = niceKms[i];
          break;
        }
        if (barW < 36) chosenKm = niceKms[i];
      }
      const scaleW = Math.max(28, Math.min(96, Math.round(chosenKm * pxPerKm)));

      const padX = 10;
      const baseY = height - 10;
      const pillH = 26;
      const pillW = 30 + scaleW + 14;
      const pillX = padX;
      const pillY = baseY - pillH;

      ctx.save();
      ctx.fillStyle = palette.hudMiniBg;
      ctx.strokeStyle = palette.hudMiniBorder;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(pillX, pillY, pillW, pillH, 9);
      } else {
        ctx.rect(pillX, pillY, pillW, pillH);
      }
      ctx.fill();
      ctx.stroke();

      const nx = pillX + 14;
      const ny = pillY + pillH * 0.5;
      ctx.beginPath();
      ctx.moveTo(nx, ny - 6.5);
      ctx.lineTo(nx + 4.2, ny + 4.5);
      ctx.lineTo(nx, ny + 2);
      ctx.lineTo(nx - 4.2, ny + 4.5);
      ctx.closePath();
      ctx.fillStyle = palette.stopEndpoint;
      ctx.fill();

      const sx0 = pillX + 28;
      const sx1 = sx0 + scaleW;
      const syLine = pillY + pillH - 7;
      ctx.strokeStyle = palette.hudMiniText;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx0, syLine - 4);
      ctx.lineTo(sx0, syLine);
      ctx.lineTo(sx1, syLine);
      ctx.lineTo(sx1, syLine - 4);
      ctx.stroke();

      ctx.font = '700 9.5px "Inter", "Segoe UI", Roboto, sans-serif';
      ctx.fillStyle = palette.hudMiniText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(chosenKm + ' km', (sx0 + sx1) * 0.5, syLine - 2.5);
      ctx.restore();
    }

    function drawFrame(now) {
      const isCompactMap = width < 560 || height < 310;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Base horizon fill + Perspective-Projected Procedural Shaded Relief & Biomes
      ctx.fillStyle = palette.bgBase;
      ctx.fillRect(0, 0, width, height);
      drawPerspectiveTerrain(ctx, terrainCanvas, cam, width, height);

      // 2. Subtle 1-degree Atlas Graticule
      drawGraticule();

      // 3. Soft Outer-Country Dim Wash (evenodd) so Hungary shines cleanly
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, height);
      tracePolygonProjected(WORLD_BORDER, 0);
      ctx.fillStyle = palette.outerMask;
      ctx.fill('evenodd');
      ctx.restore();

      // 4. Neighbor International Dashed Borders
      ctx.save();
      ctx.strokeStyle = palette.neighborLine;
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.setLineDash([5, 5]);
      for (let i = 0; i < WORLD_NEIGHBORS.length; i++) {
        strokePathProjected(WORLD_NEIGHBORS[i], 0);
      }
      ctx.restore();

      // 5. Subtle Hungarian Regional Dividers (when zoomed in)
      if (!isCompactMap && cam.dist < 470) {
        ctx.save();
        ctx.strokeStyle = palette.regionLine;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        for (let i = 0; i < WORLD_REGION_DIVIDERS.length; i++) {
          strokePathProjected(WORLD_REGION_DIVIDERS[i], 0);
        }
        ctx.restore();
      }

      // 6. Subtle Urban Footprint Glows (major cities under roads/labels)
      const cosP = Math.max(0.35, Math.cos(cam.pitch));
      ctx.save();
      ctx.fillStyle = palette.urbanFill;
      ctx.strokeStyle = palette.urbanStroke;
      ctx.lineWidth = 1;
      for (let i = 0; i < URBAN_AREAS.length; i++) {
        const u = URBAN_AREAS[i];
        const p = project3D(u.wx, u.wy, 0, cam, width, height);
        if (p.sx < -40 || p.sx > width + 40 || p.sy < -40 || p.sy > height + 40) continue;
        const rx = Math.max(2.5, u.rx * p.scale);
        const ry = Math.max(1.8, u.ry * p.scale * cosP);
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        if (cam.dist < 430) ctx.stroke();
      }
      ctx.restore();

      // 7. Rivers, Canals & Lakes
      const zoomScale = Math.max(0.75, Math.min(1.6, 460 / cam.dist));
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle = palette.waterCasing;
      for (let i = 0; i < WORLD_RIVERS.length; i++) {
        const riv = WORLD_RIVERS[i];
        if (!riv.major) continue;
        ctx.lineWidth = 4.6 * zoomScale;
        strokePathProjected(riv.pts, 0);
      }

      for (let i = 0; i < WORLD_RIVERS.length; i++) {
        const riv = WORLD_RIVERS[i];
        ctx.strokeStyle = riv.major ? palette.waterMajor : palette.waterMinor;
        ctx.lineWidth = riv.major ? Math.max(1.7, 2.3 * zoomScale) : Math.max(0.95, 1.25 * zoomScale);
        strokePathProjected(riv.pts, 0);
      }

      for (let i = 0; i < WORLD_LAKES.length; i++) {
        ctx.beginPath();
        tracePolygonProjected(WORLD_LAKES[i], 0);
        ctx.fillStyle = palette.lakeFill;
        ctx.fill();
        ctx.lineWidth = Math.max(1.0, 1.3 * zoomScale);
        ctx.strokeStyle = palette.lakeStroke;
        ctx.stroke();

        ctx.save();
        ctx.clip();
        ctx.fillStyle = palette.lakeSheen;
        ctx.fillRect(0, 0, width, height * 0.42);
        ctx.restore();
      }
      ctx.restore();

      // 8. Layered Hungarian Road Network (Primary Roads + Double-Stroke Motorways)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Primary roads (Foutak)
      if (!isCompactMap) {
        ctx.strokeStyle = palette.primaryRoad;
        ctx.lineWidth = Math.max(0.85, 1.05 * zoomScale);
        for (let i = 0; i < WORLD_PRIMARY_ROADS.length; i++) {
          strokePathProjected(WORLD_PRIMARY_ROADS[i], 0);
        }
      }

      // Motorways casing
      ctx.strokeStyle = palette.motorwayCasing;
      ctx.lineWidth = Math.max(2.0, 2.7 * zoomScale);
      for (let i = 0; i < WORLD_MOTORWAYS.length; i++) {
        strokePathProjected(WORLD_MOTORWAYS[i], 0);
      }
      // Motorways inner fill
      ctx.strokeStyle = palette.motorway;
      ctx.lineWidth = Math.max(1.1, 1.55 * zoomScale);
      for (let i = 0; i < WORLD_MOTORWAYS.length; i++) {
        strokePathProjected(WORLD_MOTORWAYS[i], 0);
      }
      ctx.restore();

      // 9. Hungary Crisp Multi-Pass Border
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      tracePolygonProjected(WORLD_BORDER, 0);
      ctx.lineWidth = 5.5;
      ctx.strokeStyle = palette.borderGlow;
      ctx.stroke();

      ctx.lineWidth = 1.9;
      ctx.strokeStyle = palette.borderStroke;
      ctx.stroke();

      ctx.lineWidth = 0.8;
      ctx.strokeStyle = palette.borderInnerRim;
      ctx.stroke();
      ctx.restore();

      // Subtle atmospheric top horizon fade
      const horGrad = ctx.createLinearGradient(0, 0, 0, Math.max(36, height * 0.13));
      horGrad.addColorStop(0, palette.horizonTop);
      horGrad.addColorStop(1, palette.horizonMid);
      ctx.fillStyle = horGrad;
      ctx.fillRect(0, 0, width, Math.max(36, height * 0.13));

      // Initialize collision boxes with HUD safe zones
      const placedBoxes = collectHudSafeBoxes();

      // 10. Subtle Neighbor Country & Hungarian Landscape Watermarks + Water Labels
      if (!isCompactMap) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 9.5px "Inter", "Segoe UI", Roboto, sans-serif';
        for (let i = 0; i < NEIGHBOR_LABELS.length; i++) {
          const nl = NEIGHBOR_LABELS[i];
          const p = project3D(nl.wx, nl.wy, 0, cam, width, height);
          if (p.sx < 24 || p.sx > width - 24 || p.sy < 20 || p.sy > height - 20) continue;
          const tw = ctx.measureText(nl.name).width + 14;
          const box = { x1: p.sx - tw * 0.5, y1: p.sy - 7, x2: p.sx + tw * 0.5, y2: p.sy + 7 };
          if (placedBoxes.some((b) => boxesOverlap(box, b))) continue;
          ctx.fillStyle = palette.neighborLabel;
          ctx.fillText(nl.name, p.sx, p.sy);
        }

        // Landscape region watermarks (Hortobagy, Kiskunsag, Nagyalfold, Bakony, etc.)
        ctx.font = 'italic 750 9.5px "Inter", "Segoe UI", Roboto, sans-serif';
        for (let i = 0; i < LANDSCAPE_LABELS.length; i++) {
          const ll = LANDSCAPE_LABELS[i];
          if (cam.dist > ll.maxDist) continue;
          const p = project3D(ll.wx, ll.wy, 0, cam, width, height);
          if (p.sx < 28 || p.sx > width - 28 || p.sy < 22 || p.sy > height - 22) continue;
          const tw = ctx.measureText(ll.name).width + 10;
          const box = { x1: p.sx - tw * 0.5, y1: p.sy - 6, x2: p.sx + tw * 0.5, y2: p.sy + 6 };
          if (placedBoxes.some((b) => boxesOverlap(box, b))) continue;
          ctx.fillStyle = palette.landscapeLabel;
          ctx.fillText(ll.name, p.sx, p.sy);
        }

        ctx.font = 'italic 700 10px "Inter", "Segoe UI", Roboto, sans-serif';
        for (let i = 0; i < WATER_LABELS.length; i++) {
          const wl = WATER_LABELS[i];
          if (cam.dist > wl.minDist) continue;
          const p = project3D(wl.wx, wl.wy, 0, cam, width, height);
          if (p.sx < 24 || p.sx > width - 24 || p.sy < 20 || p.sy > height - 20) continue;
          const tw = ctx.measureText(wl.name).width;
          const box = { x1: p.sx - tw * 0.5 - 3, y1: p.sy - 7, x2: p.sx + tw * 0.5 + 3, y2: p.sy + 7 };
          if (placedBoxes.some((b) => boxesOverlap(box, b))) continue;
          ctx.lineWidth = 2.6;
          ctx.strokeStyle = palette.labelHalo;
          ctx.strokeText(wl.name, p.sx, p.sy);
          ctx.fillStyle = palette.waterLabel;
          ctx.fillText(wl.name, p.sx, p.sy);
        }
        ctx.restore();
      }

      // 11. Vector Mountain Peak Markers (when zoomed in)
      if (!isCompactMap && cam.dist < 400) {
        ctx.save();
        ctx.font = '600 9px "Inter", "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < PEAKS.length; i++) {
          const pk = PEAKS[i];
          const p = project3D(pk.wx, pk.wy, 0, cam, width, height);
          if (p.sx < 20 || p.sx > width - 20 || p.sy < 20 || p.sy > height - 20) continue;
          ctx.beginPath();
          ctx.moveTo(p.sx, p.sy - 4);
          ctx.lineTo(p.sx + 3.8, p.sy + 3);
          ctx.lineTo(p.sx - 3.8, p.sy + 3);
          ctx.closePath();
          ctx.fillStyle = palette.peakFill;
          ctx.fill();

          const tw = ctx.measureText(pk.name).width;
          const box = { x1: p.sx + 5, y1: p.sy - 6, x2: p.sx + 8 + tw, y2: p.sy + 6 };
          if (!placedBoxes.some((b) => boxesOverlap(box, b))) {
            placedBoxes.push(box);
            ctx.lineWidth = 2.6;
            ctx.strokeStyle = palette.labelHalo;
            ctx.strokeText(pk.name, p.sx + 6, p.sy);
            ctx.fillStyle = palette.labelMuted;
            ctx.fillText(pk.name, p.sx + 6, p.sy);
          }
        }
        ctx.restore();
      }

      // 12. Hero Animated Game Route (Crisp white-cased crimson dashed + glowing progress)
      const isPlane = vehicleTier === 6 || vehicleTier === 7;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      for (let i = 0; i < FULL_ROUTE_PTS.length; i++) {
        const p = project3D(FULL_ROUTE_PTS[i][0], FULL_ROUTE_PTS[i][1], 0.2, cam, width, height);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.lineWidth = camMode === 'follow' ? 5.2 : 4.0;
      ctx.strokeStyle = palette.routeAheadCasing;
      ctx.stroke();

      ctx.lineWidth = camMode === 'follow' ? 2.7 : 2.1;
      ctx.strokeStyle = palette.routeAheadDash;
      ctx.setLineDash([6.5, 5.5]);
      if (animTravel && !prefersReducedMotion()) {
        ctx.lineDashOffset = -(now * 0.025) % 12;
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (currentKm > 0) {
        const progPts = buildRouteSpline(currentKm, 12);
        if (progPts.length > 1) {
          ctx.beginPath();
          for (let i = 0; i < progPts.length; i++) {
            const p = project3D(progPts[i][0], progPts[i][1], 0.35, cam, width, height);
            if (i === 0) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
          }
          ctx.lineWidth = camMode === 'follow' ? 10 : 7.5;
          ctx.strokeStyle = palette.routeGlow;
          ctx.stroke();

          ctx.lineWidth = camMode === 'follow' ? 6.6 : 5.0;
          ctx.strokeStyle = palette.routeCasing;
          ctx.stroke();

          ctx.lineWidth = camMode === 'follow' ? 3.8 : 2.9;
          ctx.strokeStyle = palette.routeProgress;
          ctx.stroke();

          ctx.lineWidth = camMode === 'follow' ? 1.2 : 0.9;
          ctx.strokeStyle = palette.routeHighlight;
          ctx.globalAlpha = 0.65;
          ctx.stroke();
          ctx.globalAlpha = 1;

          if (isPlane && animTravel && !prefersReducedMotion()) {
            const tailStart = Math.max(0, progPts.length - 10);
            ctx.beginPath();
            for (let i = tailStart; i < progPts.length; i++) {
              const p = project3D(progPts[i][0], progPts[i][1], 14, cam, width, height);
              if (i === tailStart) ctx.moveTo(p.sx, p.sy);
              else ctx.lineTo(p.sx, p.sy);
            }
            ctx.lineWidth = 2.6;
            ctx.strokeStyle = palette.contrail;
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }
      ctx.restore();

      // 13. Surface-Anchored Concentric Cartographic Stop Nodes
      let currentStopIdx = 0;
      let nextStopIdx = -1;
      for (let i = 0; i < stops.length; i++) {
        if (stops[i].km <= currentKm) {
          currentStopIdx = i;
        }
        if (nextStopIdx === -1 && stops[i].km > currentKm) {
          nextStopIdx = i;
        }
      }

      const stopProj = stops.map((s) => {
        const isEnd = s.idx === 0 || s.idx === stops.length - 1;
        const isMajor = isEnd || MAJOR_STOP_NAMES.has(s.name);
        const passed = currentKm >= s.km;
        const isNext = s.idx === nextStopIdx;
        const pt = project3D(s.wx, s.wy, 0.4, cam, width, height);
        return { s, isEnd, isMajor, passed, isNext, pt, depth: pt.depth };
      });
      stopProj.sort((a, b) => b.depth - a.depth);

      const nextHitStops = [];
      for (let i = 0; i < stopProj.length; i++) {
        const { s, isEnd, isMajor, passed, isNext, pt } = stopProj[i];

        const rippleAt = stopRipples[s.idx];
        if (rippleAt && !prefersReducedMotion()) {
          const age = (now - rippleAt) / 760;
          if (age >= 0 && age < 1) {
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(
              pt.sx, pt.sy,
              (6 + age * 20) * Math.max(0.75, pt.scale * 0.9),
              (3.8 + age * 12) * Math.max(0.75, pt.scale * 0.9),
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

        if (isNext && !prefersReducedMotion()) {
          const phase = (now % 2200) / 2200;
          ctx.save();
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 5 + phase * 11, 0, Math.PI * 2);
          ctx.strokeStyle = palette.stopNextPulse;
          ctx.globalAlpha = (1 - phase) * 0.85;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.restore();
        }

        const r = isEnd
          ? 6.2
          : (isNext
            ? 5.2
            : (isCompactMap && !isMajor && s.idx !== currentStopIdx
              ? 2.4
              : (passed ? 4.4 : 3.9)));

        ctx.beginPath();
        ctx.ellipse(pt.sx, pt.sy + 1.8, r + 1.2, (r + 1.2) * 0.65, 0, 0, Math.PI * 2);
        ctx.fillStyle = palette.stopShadow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r + 1.5, 0, Math.PI * 2);
        ctx.fillStyle = palette.pinBorder;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = isEnd ? palette.stopEndpoint : (passed ? palette.stopPassed : palette.stopHead);
        ctx.fill();
        ctx.lineWidth = isEnd || isNext ? 2 : 1.7;
        ctx.strokeStyle = isEnd ? palette.stopEndpoint : palette.stopBorder;
        ctx.stroke();

        if (isEnd) {
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }

        nextHitStops.push({
          idx: s.idx,
          sx: pt.sx,
          sy: pt.sy,
          r: Math.max(18, r + 14),
          stop: s
        });
      }
      hitStops = nextHitStops;

      // 14. Precompute Floating Vehicle Coordinates so labels avoid the puck
      const vWorld = getSplinePointAtKm(currentKm);
      const aheadWorld = getSplinePointAtKm(Math.min(1250, currentKm + 12));
      const baseAlt = isPlane ? 17.5 : 8.5;
      const bob = prefersReducedMotion() ? 0 : Math.sin(now * 0.0032) * (isPlane ? 2.4 : 1.3);
      const vGround = project3D(vWorld.wx, vWorld.wy, 0.4, cam, width, height);
      const vHead = project3D(vWorld.wx, vWorld.wy, baseAlt + bob, cam, width, height);
      const vAhead = project3D(aheadWorld.wx, aheadWorld.wy, 0.4, cam, width, height);
      const headingAngle = Math.atan2(vAhead.sy - vGround.sy, vAhead.sx - vGround.sx);
      const puckR = camMode === 'follow' ? 19.5 : 16.5;

      const puckBox = {
        x1: vHead.sx - puckR - 4,
        y1: vHead.sy - puckR - 4,
        x2: vHead.sx + puckR + 4,
        y2: vHead.sy + puckR + 4
      };
      placedBoxes.push(puckBox);

      // 15. Priority Route Stop Labels
      const labelOrder = stopProj.slice().sort((a, b) => {
        const scoreA = (a.isEnd ? 120 : 0) + (a.isNext ? 55 : 0) + (a.passed ? 20 : 0) - a.depth * 0.01;
        const scoreB = (b.isEnd ? 120 : 0) + (b.isNext ? 55 : 0) + (b.passed ? 20 : 0) - b.depth * 0.01;
        return scoreB - scoreA;
      });

      ctx.save();
      ctx.textBaseline = 'middle';
      for (let i = 0; i < labelOrder.length; i++) {
        const { s, isEnd, isMajor, isNext, pt } = labelOrder[i];
        if (isCompactMap && !isEnd && !isNext && s.idx !== currentStopIdx && !isMajor) continue;
        if (pt.sx < 14 || pt.sx > width - 14 || pt.sy < 14 || pt.sy > height - 14) continue;

        ctx.font = isEnd
          ? '850 12.5px "Inter", "Segoe UI", Roboto, sans-serif'
          : (isNext
            ? '800 11.5px "Inter", "Segoe UI", Roboto, sans-serif'
            : '750 11px "Inter", "Segoe UI", Roboto, sans-serif');
        const tw = ctx.measureText(s.name).width;
        const halfW = tw * 0.5 + (isCompactMap ? 7 : 4);
        const halfH = isCompactMap ? 10 : 8;

        const candidates = [
          { x: pt.sx, y: pt.sy - (isEnd ? 16 : 14), align: 'center' },
          { x: pt.sx, y: pt.sy + (isEnd ? 17 : 15), align: 'center' },
          { x: pt.sx + (isEnd ? 12 : 10), y: pt.sy, align: 'left' },
          { x: pt.sx - (isEnd ? 12 : 10), y: pt.sy, align: 'right' }
        ];

        let chosen = null;
        for (let c = 0; c < candidates.length; c++) {
          const cand = candidates[c];
          let cx1, cx2;
          if (cand.align === 'center') {
            const clampedX = Math.max(halfW + 6, Math.min(width - halfW - 6, cand.x));
            cand.x = clampedX;
            cx1 = clampedX - halfW;
            cx2 = clampedX + halfW;
          } else if (cand.align === 'left') {
            cx1 = cand.x - 2;
            cx2 = cand.x + tw + 4;
          } else {
            cx1 = cand.x - tw - 4;
            cx2 = cand.x + 2;
          }
          const cy1 = cand.y - halfH;
          const cy2 = cand.y + halfH;
          if (cx1 < 4 || cx2 > width - 4 || cy1 < 4 || cy2 > height - 4) continue;
          const box = { x1: cx1, y1: cy1, x2: cx2, y2: cy2 };
          if (!placedBoxes.some((b) => boxesOverlap(box, b))) {
            chosen = { cand, box };
            break;
          }
        }

        if (!chosen) continue;
        placedBoxes.push(chosen.box);
        ctx.textAlign = chosen.cand.align;
        ctx.lineWidth = 3.6;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = palette.labelHalo;
        ctx.strokeText(s.name, chosen.cand.x, chosen.cand.y);
        ctx.fillStyle = isEnd ? palette.stopEndpoint : palette.labelText;
        ctx.fillText(s.name, chosen.cand.x, chosen.cand.y);
      }
      ctx.restore();

      // 16. Crisp Mini Highway Shields (M1, M3, M4, M5, M6, M7, M35, M44 when zoomed in)
      if (!isCompactMap && cam.dist < 420) {
        ctx.save();
        ctx.font = '800 8.5px "Inter", "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < HIGHWAY_SHIELDS.length; i++) {
          const sh = HIGHWAY_SHIELDS[i];
          const p = project3D(sh.wx, sh.wy, 0.25, cam, width, height);
          if (p.sx < 22 || p.sx > width - 22 || p.sy < 22 || p.sy > height - 22) continue;
          const sw = sh.label.length > 2 ? 24 : 20;
          const shH = 13;
          const box = { x1: p.sx - sw * 0.5 - 2, y1: p.sy - shH * 0.5 - 2, x2: p.sx + sw * 0.5 + 2, y2: p.sy + shH * 0.5 + 2 };
          if (placedBoxes.some((b) => boxesOverlap(box, b))) continue;
          placedBoxes.push(box);

          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(p.sx - sw * 0.5, p.sy - shH * 0.5, sw, shH, 3.5);
          } else {
            ctx.rect(p.sx - sw * 0.5, p.sy - shH * 0.5, sw, shH);
          }
          ctx.fillStyle = palette.shieldBg;
          ctx.fill();
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = palette.shieldBorder;
          ctx.stroke();

          ctx.fillStyle = palette.shieldText;
          ctx.fillText(sh.label, p.sx, p.sy + 0.4);
        }
        ctx.restore();
      }

      // 17. Secondary Hungarian Towns (3 zoom priority tiers) & Neighbor Cities
      if (!isCompactMap) {
      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < SECONDARY_TOWNS.length; i++) {
        const t = SECONDARY_TOWNS[i];
        if (t.p === 3 && cam.dist > 350) continue;
        if (t.p === 2 && cam.dist > 450) continue;
        if (t.p === 1 && cam.dist > 660) continue;
        const p = project3D(t.wx, t.wy, 0.25, cam, width, height);
        if (p.sx < 16 || p.sx > width - 16 || p.sy < 16 || p.sy > height - 16) continue;

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, t.p === 1 ? 2.7 : (t.p === 2 ? 2.1 : 1.7), 0, Math.PI * 2);
        ctx.fillStyle = palette.townDotFill;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = palette.townDotRim;
        ctx.stroke();

        const showLabel =
          (t.p === 1 && cam.dist < 580) ||
          (t.p === 2 && cam.dist < 410) ||
          (t.p === 3 && cam.dist < 330);
        if (showLabel) {
          ctx.font = t.p === 1
            ? '700 10.2px "Inter", "Segoe UI", Roboto, sans-serif'
            : (t.p === 2
              ? '650 9.6px "Inter", "Segoe UI", Roboto, sans-serif'
              : '600 9.0px "Inter", "Segoe UI", Roboto, sans-serif');
          const tw = ctx.measureText(t.name).width;
          const box = { x1: p.sx + 4, y1: p.sy - 6.2, x2: p.sx + 8 + tw, y2: p.sy + 6.2 };
          if (box.x2 < width - 6 && !placedBoxes.some((b) => boxesOverlap(box, b))) {
            placedBoxes.push(box);
            ctx.lineWidth = 2.8;
            ctx.lineJoin = 'round';
            ctx.strokeStyle = palette.labelHalo;
            ctx.strokeText(t.name, p.sx + 5.5, p.sy);
            ctx.fillStyle = palette.labelMuted;
            ctx.fillText(t.name, p.sx + 5.5, p.sy);
          }
        }
      }

      if (cam.dist < 620) {
        ctx.font = '600 9.5px "Inter", "Segoe UI", Roboto, sans-serif';
        for (let i = 0; i < NEIGHBOR_CITIES.length; i++) {
          const nc = NEIGHBOR_CITIES[i];
          const p = project3D(nc.wx, nc.wy, 0.2, cam, width, height);
          if (p.sx < 18 || p.sx > width - 18 || p.sy < 18 || p.sy > height - 18) continue;

          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.0, 0, Math.PI * 2);
          ctx.fillStyle = palette.neighborDotFill;
          ctx.fill();

          const tw = ctx.measureText(nc.name).width;
          const box = { x1: p.sx + 4, y1: p.sy - 6, x2: p.sx + 8 + tw, y2: p.sy + 6 };
          if (box.x2 < width - 6 && !placedBoxes.some((b) => boxesOverlap(box, b))) {
            placedBoxes.push(box);
            ctx.lineWidth = 2.6;
            ctx.strokeStyle = palette.labelHalo;
            ctx.strokeText(nc.name, p.sx + 5.5, p.sy);
            ctx.fillStyle = palette.labelNeighborCity;
            ctx.fillText(nc.name, p.sx + 5.5, p.sy);
          }
        }
      }
      ctx.restore();
      }

      // 18. Elevated Floating Vehicle Marker
      if (!prefersReducedMotion()) {
        const pulsePhase = (now % 2000) / 2000;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(vGround.sx, vGround.sy, 8 + pulsePhase * 17, 4.8 + pulsePhase * 10, 0, 0, Math.PI * 2);
        ctx.strokeStyle = palette.pinPulse;
        ctx.globalAlpha = Math.max(0, 1 - pulsePhase);
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      }

      ctx.beginPath();
      ctx.ellipse(
        vGround.sx + (isPlane ? 5 : 0),
        vGround.sy + (isPlane ? 3 : 0),
        isPlane ? 10.5 : 9.2,
        isPlane ? 5.6 : 5.0,
        0, 0, Math.PI * 2
      );
      ctx.fillStyle = palette.pinShadow;
      ctx.fill();

      if (currentKm < 1200) {
        ctx.save();
        ctx.translate(vHead.sx, vHead.sy);
        ctx.rotate(headingAngle);
        ctx.beginPath();
        ctx.moveTo(puckR + 6.5, 0);
        ctx.lineTo(puckR - 1.5, -5.2);
        ctx.lineTo(puckR - 1.5, 5.2);
        ctx.closePath();
        ctx.fillStyle = palette.pinHeading;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = palette.pinBorder;
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;
      ctx.beginPath();
      ctx.arc(vHead.sx, vHead.sy, puckR, 0, Math.PI * 2);
      ctx.fillStyle = palette.pinBg;
      ctx.fill();
      ctx.restore();

      const imgEntry = getCachedVehicleImage(vehicleTier, scheduleDraw);
      if (imgEntry && imgEntry.loaded) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(vHead.sx, vHead.sy, puckR - 2.4, 0, Math.PI * 2);
        ctx.clip();
        const imgSize = (puckR - 2) * 2;
        const nw = imgEntry.img.naturalWidth || 128;
        const nh = imgEntry.img.naturalHeight || 128;
        if (nw > 0 && nh > 0 && nw !== nh) {
          const side = Math.min(nw, nh);
          const sx = (nw - side) / 2;
          const sy = (nh - side) / 2;
          ctx.drawImage(imgEntry.img, sx, sy, side, side, vHead.sx - imgSize / 2, vHead.sy - imgSize / 2, imgSize, imgSize);
        } else {
          ctx.drawImage(imgEntry.img, vHead.sx - imgSize / 2, vHead.sy - imgSize / 2, imgSize, imgSize);
        }
        ctx.restore();
      }

      ctx.beginPath();
      ctx.arc(vHead.sx, vHead.sy, puckR, 0, Math.PI * 2);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = palette.pinBorder;
      ctx.stroke();

      // 19. Bottom-Left Mini North Compass & Dynamic KM Scale Bar
      if (!ambient) {
        drawMiniCompassAndScale();
      }

      ctx.restore();
    }

    let lastTickTime = 0;
    function tick(now) {
      if (destroyed) return;
      rafId = requestAnimationFrame(tick);

      if (paused || (typeof document !== 'undefined' && document.hidden)) {
        return;
      }

      const dt = lastTickTime ? Math.min(0.05, (now - lastTickTime) / 1000) : 0.016;
      lastTickTime = now;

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

      const target = getTargetCamera(camMode);
      const snap = prefersReducedMotion();
      const alpha = snap ? 1 : Math.min(1, dt * 8.2);
      const diff =
        Math.abs(target.tx - cam.tx) +
        Math.abs(target.ty - cam.ty) +
        Math.abs(target.dist - cam.dist) +
        Math.abs(target.pitch - cam.pitch);

      if (diff > 0.03) {
        cam.tx += (target.tx - cam.tx) * alpha;
        cam.ty += (target.ty - cam.ty) * alpha;
        cam.dist += (target.dist - cam.dist) * alpha;
        cam.pitch += (target.pitch - cam.pitch) * alpha;
        needsDraw = true;
      } else {
        cam.tx = target.tx;
        cam.ty = target.ty;
        cam.dist = target.dist;
        cam.pitch = target.pitch;
      }

      const hasActiveRipples = Object.keys(stopRipples).length > 0;
      if (needsDraw || hasActiveRipples || !snap) {
        needsDraw = false;
        drawFrame(now);
      }
    }

    const activePointers = new Map();
    let dragState = null;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchLastMidX = 0;
    let pinchLastMidY = 0;
    let lastTapTime = 0;

    function getLocalXY(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    function resetManualCamera() {
      manualPanX = 0;
      manualPanY = 0;
      manualPitchDelta = 0;
      manualDistScale = 1;
      needsDraw = true;
    }

    function onPointerDown(e) {
      if (!interactive) return;
      if (e.button !== undefined && e.button !== 0) return;
      const pt = getLocalXY(e);
      const isCoopTouch = cooperativeTouch && e.pointerType === 'touch';
      activePointers.set(e.pointerId, pt);
      if (!isCoopTouch && typeof canvas.setPointerCapture === 'function') {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        pinchStartDist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        pinchStartScale = manualDistScale;
        pinchLastMidX = (pts[0].x + pts[1].x) * 0.5;
        pinchLastMidY = (pts[0].y + pts[1].y) * 0.5;
        dragState = null;
        return;
      }

      dragState = {
        pointerId: e.pointerId,
        lastX: pt.x,
        lastY: pt.y,
        moved: 0,
        isTilt: Boolean(e.shiftKey),
        touchScrollOnly: isCoopTouch
      };
      if (!isCoopTouch) {
        canvas.style.cursor = 'grabbing';
      }
    }

    function onPointerMove(e) {
      if (!activePointers.has(e.pointerId)) return;
      const pt = getLocalXY(e);
      activePointers.set(e.pointerId, pt);

      if (activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const curDist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        const ratio = pinchStartDist / curDist;
        manualDistScale = Math.max(0.42, Math.min(1.75, pinchStartScale * ratio));
        const curMidX = (pts[0].x + pts[1].x) * 0.5;
        const curMidY = (pts[0].y + pts[1].y) * 0.5;
        const midDx = curMidX - pinchLastMidX;
        const midDy = curMidY - pinchLastMidY;
        pinchLastMidX = curMidX;
        pinchLastMidY = curMidY;
        if (Math.abs(midDx) > 0 || Math.abs(midDy) > 0) {
          const centerProj = project3D(cam.tx, cam.ty, 0, cam, width, height);
          const invScale = 1 / Math.max(0.35, centerProj.scale);
          const cosP = Math.max(0.35, Math.cos(cam.pitch));
          manualPanX = Math.max(-220, Math.min(220, manualPanX - midDx * invScale));
          manualPanY = Math.max(-150, Math.min(150, manualPanY - (midDy * invScale) / cosP));
        }
        needsDraw = true;
        return;
      }

      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dx = pt.x - dragState.lastX;
      const dy = pt.y - dragState.lastY;
      dragState.moved += Math.hypot(dx, dy);
      dragState.lastX = pt.x;
      dragState.lastY = pt.y;

      // Single-finger touch in cooperative mode lets the browser scroll the page natively
      if (dragState.touchScrollOnly) {
        return;
      }

      if (dragState.isTilt || e.shiftKey) {
        manualPitchDelta = Math.max(-0.24, Math.min(0.28, manualPitchDelta + dy * 0.0032));
      } else {
        const centerProj = project3D(cam.tx, cam.ty, 0, cam, width, height);
        const invScale = 1 / Math.max(0.35, centerProj.scale);
        const cosP = Math.max(0.35, Math.cos(cam.pitch));
        manualPanX = Math.max(-220, Math.min(220, manualPanX - dx * invScale));
        manualPanY = Math.max(-150, Math.min(150, manualPanY - (dy * invScale) / cosP));
      }
      needsDraw = true;
    }

    function onPointerUp(e) {
      const pt = getLocalXY(e);
      activePointers.delete(e.pointerId);

      if (activePointers.size < 2) {
        pinchStartDist = 0;
      }

      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const moved = dragState.moved;
      dragState = null;
      canvas.style.cursor = interactive ? 'grab' : 'default';

      if (moved < 7) {
        const nowMs = Date.now();
        let hit = null;
        if (onStopSelect) {
          let bestD = Infinity;
          for (let i = 0; i < hitStops.length; i++) {
            const hs = hitStops[i];
            const d = Math.hypot(pt.x - hs.sx, pt.y - hs.sy);
            if (d <= hs.r && d < bestD) {
              hit = hs.stop;
              bestD = d;
            }
          }
        }
        if (hit && onStopSelect) {
          onStopSelect(hit, pt);
          lastTapTime = 0;
        } else if (nowMs - lastTapTime < 320) {
          resetManualCamera();
          lastTapTime = 0;
        } else {
          lastTapTime = nowMs;
          if (onStopSelect) onStopSelect(null, pt);
        }
      }
    }

    function onWheel(e) {
      if (!interactive) return;
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.07 : 0.93;
      manualDistScale = Math.max(0.42, Math.min(1.75, manualDistScale * factor));
      needsDraw = true;
    }

    function onDblClick(e) {
      if (!interactive) return;
      e.preventDefault();
      resetManualCamera();
    }

    function onTouchMove(e) {
      if (e.touches && e.touches.length >= 2) {
        e.preventDefault();
      }
    }

    if (interactive) {
      const ta = cooperativeTouch ? 'pan-y' : 'none';
      container.style.touchAction = ta;
      canvas.style.touchAction = ta;
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);
      canvas.addEventListener('wheel', onWheel, { passive: false });
      canvas.addEventListener('dblclick', onDblClick);
      if (cooperativeTouch) {
        canvas.addEventListener('touchmove', onTouchMove, { passive: false });
      }
    } else {
      container.style.touchAction = 'pan-y';
      canvas.style.cursor = 'default';
      canvas.style.touchAction = 'pan-y';
      canvas.style.pointerEvents = 'none';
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
        resetManualCamera();
        if (onModeChange) onModeChange(normalized);
      },
      setPaused(flag) {
        const nextPaused = Boolean(flag);
        if (paused === nextPaused) return;
        paused = nextPaused;
        if (!paused) {
          lastTickTime = 0;
          needsDraw = true;
          resize();
        }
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
        terrainCanvas = getTerrainCanvas(palette.isDark);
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
          canvas.removeEventListener('dblclick', onDblClick);
          if (cooperativeTouch) {
            canvas.removeEventListener('touchmove', onTouchMove);
          }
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
