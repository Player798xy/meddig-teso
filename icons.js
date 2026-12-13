(function (root) {
  'use strict';

  function escapeAttr(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Hand-crafted 64x64 flat-vector SVG badges (zero raster images, zero text clutter)
  const BADGE_SVGS = {
    // Simple Hungarian emerald highway / directional road sign (forgalmi tábla)
    logo:
      '<rect x="2" y="2" width="60" height="60" rx="14" fill="#24663b"/>' +
      '<rect x="6.5" y="6.5" width="51" height="51" rx="10" fill="none" stroke="#fffdf9" stroke-width="3"/>' +
      '<path d="M21 47 V33 C21 26 25 22 32 22 H42" fill="none" stroke="#fffdf9" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polygon points="38,13 51,22 38,31" fill="#fffdf9"/>' +
      '<circle cx="21" cy="47" r="3.5" fill="#e5a922"/>',

    // Tier 0: Dugó az M0-son (cars stopped with red brake lights behind work cone)
    tier0:
      '<rect width="64" height="64" rx="14" fill="#e5e7eb"/>' +
      '<rect x="0" y="37" width="64" height="27" fill="#52525b"/>' +
      '<line x1="6" y1="50" x2="20" y2="50" stroke="#e4e4e7" stroke-width="2.5" stroke-linecap="round"/>' +
      '<line x1="44" y1="50" x2="58" y2="50" stroke="#e4e4e7" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M10 34 L14 23 H32 L36 34 Z" fill="#64748b"/>' +
      '<rect x="7" y="33" width="32" height="12" rx="4" fill="#475569"/>' +
      '<rect x="9" y="36" width="6" height="4" rx="1.5" fill="#ef4444"/>' +
      '<rect x="31" y="36" width="6" height="4" rx="1.5" fill="#ef4444"/>' +
      '<path d="M30 37 L34 27 H50 L54 37 Z" fill="#94a3b8"/>' +
      '<rect x="27" y="36" width="30" height="12" rx="4" fill="#64748b"/>' +
      '<rect x="29" y="39" width="6" height="4" rx="1.5" fill="#ef4444"/>' +
      '<rect x="49" y="39" width="6" height="4" rx="1.5" fill="#ef4444"/>' +
      '<polygon points="32,33 25,53 39,53" fill="#f97316"/>' +
      '<polygon points="28.5,43 35.5,43 36.8,47 27.2,47" fill="#fffdf9"/>' +
      '<rect x="22" y="52" width="20" height="4" rx="1.5" fill="#ea580c"/>',

    // Tier 1: Gyalog (walking boots / stride along sunlit countryside trail)
    tier1:
      '<rect width="64" height="64" rx="14" fill="#efe6d5"/>' +
      '<path d="M0 44 Q24 38 64 46 V64 H0 Z" fill="#6b9e5b"/>' +
      '<path d="M10 64 Q26 48 44 42" fill="none" stroke="#d8c39e" stroke-width="10" stroke-linecap="round"/>' +
      '<circle cx="34" cy="17" r="5" fill="#3f3a34"/>' +
      '<path d="M32 23 L29 36 L21 49" fill="none" stroke="#3f3a34" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M31 35 L41 43 L44 52" fill="none" stroke="#3f3a34" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M32 25 L23 32" fill="none" stroke="#57534e" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M33 25 L43 31" fill="none" stroke="#57534e" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M16 49 H24" stroke="#9a7b4f" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M40 53 H48" stroke="#9a7b4f" stroke-width="3.5" stroke-linecap="round"/>',

    // Tier 2: MOL Bubi (bright apple-green city rental bicycle with basket)
    tier2:
      '<rect width="64" height="64" rx="14" fill="#ecfccb"/>' +
      '<rect x="0" y="48" width="64" height="16" fill="#d9f99d"/>' +
      '<circle cx="17" cy="42" r="10" fill="none" stroke="#365314" stroke-width="3"/>' +
      '<circle cx="47" cy="42" r="10" fill="none" stroke="#365314" stroke-width="3"/>' +
      '<circle cx="17" cy="42" r="2.2" fill="#365314"/>' +
      '<circle cx="47" cy="42" r="2.2" fill="#365314"/>' +
      '<path d="M17 42 L28 42 L39 27 L25 32 Z" fill="none" stroke="#65a30d" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M25 25 L28 42 M47 42 L39 22 H45" fill="none" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M21 24 H29" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M43 24 H52 L50 32 H44 Z" fill="#475569"/>',

    // Tier 3: MÁV (Hungarian royal-blue & yellow electric train)
    tier3:
      '<rect width="64" height="64" rx="14" fill="#dbeafe"/>' +
      '<path d="M10 56 L22 44 H42 L54 56" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>' +
      '<line x1="15" y1="52" x2="49" y2="52" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M26 12 L32 8 L38 12 L32 16 Z" fill="none" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect x="17" y="16" width="30" height="31" rx="7" fill="#005ca9"/>' +
      '<rect x="21" y="21" width="22" height="11" rx="3" fill="#0f172a"/>' +
      '<rect x="17" y="35" width="30" height="6" fill="#f5b800"/>' +
      '<circle cx="24" cy="43" r="2.5" fill="#fef08a"/>' +
      '<circle cx="40" cy="43" r="2.5" fill="#fef08a"/>' +
      '<rect x="28" y="42" width="8" height="3" rx="1" fill="#e2e8f0"/>',

    // Tier 4: Ikarus / Volánbusz (classic yellow Hungarian bus front/3-4)
    tier4:
      '<rect width="64" height="64" rx="14" fill="#fef3c7"/>' +
      '<rect x="0" y="48" width="64" height="16" fill="#fde68a"/>' +
      '<rect x="12" y="14" width="40" height="34" rx="6" fill="#eab308" stroke="#92400e" stroke-width="1.5"/>' +
      '<rect x="16" y="19" width="32" height="13" rx="2.5" fill="#1e293b"/>' +
      '<line x1="32" y1="19" x2="32" y2="32" stroke="#eab308" stroke-width="2"/>' +
      '<rect x="23" y="36" width="18" height="7" rx="1.5" fill="#334155"/>' +
      '<circle cx="18" cy="40" r="2.6" fill="#fffbeb"/>' +
      '<circle cx="46" cy="40" r="2.6" fill="#fffbeb"/>' +
      '<rect x="15" y="47" width="6" height="5" rx="1.5" fill="#1f2937"/>' +
      '<rect x="43" y="47" width="6" height="5" rx="1.5" fill="#1f2937"/>',

    // Tier 5: Villogó fehér furgon (white express courier van + amber roof beacon + speed lines)
    tier5:
      '<rect width="64" height="64" rx="14" fill="#ffedd5"/>' +
      '<line x1="5" y1="25" x2="15" y2="25" stroke="#ea580c" stroke-width="2.5" stroke-linecap="round"/>' +
      '<line x1="3" y1="32" x2="13" y2="32" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>' +
      '<line x1="6" y1="39" x2="15" y2="39" stroke="#ea580c" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="33" y="14" width="10" height="5" rx="2" fill="#f59e0b"/>' +
      '<path d="M31 12 L27 9 M38 11 V7 M45 12 L49 9" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M16 20 H39 L53 31 V44 H16 Z" fill="#ffffff" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M37 22 H40 L49 30 H37 Z" fill="#1e293b"/>' +
      '<rect x="16" y="38" width="37" height="4" fill="#cbd5e1"/>' +
      '<circle cx="24" cy="45" r="5.5" fill="#1e293b"/>' +
      '<circle cx="24" cy="45" r="2.2" fill="#e2e8f0"/>' +
      '<circle cx="44" cy="45" r="5.5" fill="#1e293b"/>' +
      '<circle cx="44" cy="45" r="2.2" fill="#e2e8f0"/>',

    // Tier 6: Wizz Air (magenta, navy, white airliner climbing upward)
    tier6:
      '<rect width="64" height="64" rx="14" fill="#fce7f3"/>' +
      '<circle cx="49" cy="18" r="7" fill="#fffdf9" opacity="0.8"/>' +
      '<circle cx="15" cy="48" r="6" fill="#fffdf9" opacity="0.75"/>' +
      '<g transform="translate(32 32) rotate(-32) translate(-32 -32)">' +
        '<path d="M12 31 H44 C51 31 55 33 55 35 C55 37 50 38 43 38 H14 Z" fill="#1e3a8a"/>' +
        '<path d="M12 31 H42 C48 31 53 32.5 54 34 H13 Z" fill="#ffffff"/>' +
        '<path d="M11 31 L17 20 H23 L20 31 Z" fill="#c6007e"/>' +
        '<path d="M26 36 L17 50 H24 L37 36 Z" fill="#c6007e"/>' +
        '<path d="M28 31 L22 21 H28 L37 31 Z" fill="#db2777"/>' +
      '</g>',

    // Tier 7: Orbán magángépe (VIP pearl-white & gold private jet on deep emerald backdrop)
    tier7:
      '<rect width="64" height="64" rx="14" fill="#0f766e"/>' +
      '<rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="#d4a017" stroke-width="2"/>' +
      '<path d="M10 49 L25 41" stroke="#facc15" stroke-width="2" stroke-linecap="round" opacity="0.85"/>' +
      '<path d="M14 54 L28 46" stroke="#fde047" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>' +
      '<polygon points="18,16 19.6,20.4 24,22 19.6,23.6 18,28 16.4,23.6 12,22 16.4,20.4" fill="#fde047"/>' +
      '<polygon points="48,44 49.2,47.2 52.4,48.4 49.2,49.6 48,52.8 46.8,49.6 43.6,48.4 46.8,47.2" fill="#facc15"/>' +
      '<g transform="translate(33 31) rotate(-32) translate(-33 -31)">' +
        '<path d="M12 30 H45 C52 30 56 32 56 33.5 C56 35 51 36.5 44 36.5 H14 Z" fill="#fffdf9"/>' +
        '<path d="M14 34 H52 C54 34 55 34.5 55 35 C52 36 47 36.5 43 36.5 H14 Z" fill="#d4a017"/>' +
        '<path d="M12 30 L17 19 H22 L20 30 Z" fill="#d4a017"/>' +
        '<path d="M27 35 L16 50 H23 L38 35 Z" fill="#facc15"/>' +
        '<path d="M29 30 L22 20 H27 L36 30 Z" fill="#fde047"/>' +
      '</g>',

    // Victory Sopron Tűztorony emblem
    trophy:
      '<rect width="64" height="64" rx="14" fill="#1e5631"/>' +
      '<rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="#d4a017" stroke-width="2"/>' +
      '<path d="M18 50 C11 42 11 26 19 18" fill="none" stroke="#eab308" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M46 50 C53 42 53 26 45 18" fill="none" stroke="#eab308" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon points="32,8 33.8,13 32,14 30.2,13" fill="#facc15"/>' +
      '<path d="M29 22 L32 11 L35 22 Z" fill="#5eead4"/>' +
      '<path d="M25 27 C25 22 39 22 39 27 Z" fill="#4db6ac"/>' +
      '<rect x="26" y="27" width="12" height="10" fill="#f7f3ea"/>' +
      '<circle cx="32" cy="31" r="2.2" fill="#d4a017"/>' +
      '<rect x="23" y="37" width="18" height="3" rx="1" fill="#eab308"/>' +
      '<rect x="26" y="40" width="12" height="14" fill="#ede4d3"/>' +
      '<rect x="30" y="47" width="4" height="7" rx="2" fill="#78350f"/>'
  };

  function resolveKey(keyOrTier) {
    const raw = String(keyOrTier == null ? '' : keyOrTier).trim();
    if (BADGE_SVGS[raw]) return raw;
    if (raw.includes('logo')) return 'logo';
    if (raw.includes('trophy')) return 'trophy';
    const tierMatch = raw.match(/tier-?([0-7])/i);
    if (tierMatch) return 'tier' + tierMatch[1];
    return 'logo';
  }

  function svgToDataUri(innerMarkup) {
    const fullSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      innerMarkup +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fullSvg);
  }

  function getAssetUrl(key) {
    const resolved = resolveKey(key);
    return svgToDataUri(BADGE_SVGS[resolved]);
  }

  function getTierImgUrl(tier) {
    const num = Number(tier);
    const clamped = Number.isFinite(num) ? Math.max(0, Math.min(7, Math.round(num))) : 0;
    return getAssetUrl('tier' + clamped);
  }

  function renderBadgeSvg(key, baseClass, className, alt) {
    const resolved = resolveKey(key);
    const cls = [baseClass, className].filter(Boolean).join(' ');
    const roleAttr = alt ? ' role="img" aria-label="' + escapeAttr(alt) + '"' : ' aria-hidden="true"';
    return (
      '<svg class="' + escapeAttr(cls) + '" viewBox="0 0 64 64"' + roleAttr + '>' +
        BADGE_SVGS[resolved] +
      '</svg>'
    );
  }

  function vehicleImg(tier, className = '', alt = '') {
    const num = Number(tier);
    const clamped = Number.isFinite(num) ? Math.max(0, Math.min(7, Math.round(num))) : 0;
    return renderBadgeSvg('tier' + clamped, 'vehicle-art', className, alt);
  }

  function logoImg(className = '', alt = '') {
    return renderBadgeSvg('logo', 'brand-logo-img', className, alt);
  }

  function trophyImg(className = '', alt = '') {
    return renderBadgeSvg('trophy', 'trophy-art', className, alt);
  }

  const SVG_PATHS = {
    soundOn:
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
      '<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>',
    soundOff:
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<line x1="23" y1="9" x2="17" y2="15"></line>' +
      '<line x1="17" y1="9" x2="23" y2="15"></line>',
    wiki:
      '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>' +
      '<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>' +
      '<line x1="9" y1="7" x2="16" y2="7"></line>' +
      '<line x1="9" y1="11" x2="16" y2="11"></line>',
    sun:
      '<circle cx="12" cy="12" r="4"></circle>' +
      '<path d="M12 2v2"></path><path d="M12 20v2"></path>' +
      '<path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path>' +
      '<path d="M2 12h2"></path><path d="M20 12h2"></path>' +
      '<path d="M6.34 17.66l-1.41 1.41"></path><path d="M19.07 4.93l-1.41 1.41"></path>',
    moon:
      '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>',
    flame:
      '<path d="M12 2c.5 3.2-2.2 5-2.2 8 0 1.4.9 2.5 2.2 2.8-.7-1.4.2-3.1 1.6-4.1 2.2 1.9 3.4 4.3 3.4 6.8a5 5 0 0 1-10 0c0-3.2 2.2-6 5-9.5z"></path>',
    map:
      '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>' +
      '<line x1="8" y1="2" x2="8" y2="18"></line>' +
      '<line x1="16" y1="6" x2="16" y2="22"></line>',
    bolt:
      '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
    wind:
      '<path d="M9.59 4.59A2 2 0 1 1 11 8H2"></path>' +
      '<path d="M12.59 19.41A2 2 0 1 0 14 16H2"></path>' +
      '<path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"></path>',
    clock:
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<polyline points="12 7 12 12 15.5 14"></polyline>',
    snail:
      '<circle cx="10.5" cy="13.5" r="5.5"></circle>' +
      '<circle cx="10.5" cy="13.5" r="2.2"></circle>' +
      '<path d="M4 19h15.5a2.5 2.5 0 0 0 2.5-2.5c0-1.4-1.1-2.5-2.5-2.5H16"></path>' +
      '<path d="M18 11l1-3"></path><path d="M20.5 11.5l1.5-2.5"></path>',
    warning:
      '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>' +
      '<line x1="12" y1="9" x2="12" y2="13"></line>' +
      '<line x1="12" y1="17" x2="12.01" y2="17"></line>',
    check:
      '<polyline points="20 6 9 17 4 12"></polyline>',
    flag:
      '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>' +
      '<line x1="4" y1="22" x2="4" y2="15"></line>',
    pin:
      '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>' +
      '<circle cx="12" cy="10" r="3"></circle>',
    route:
      '<circle cx="6" cy="18" r="3"></circle>' +
      '<circle cx="18" cy="6" r="3"></circle>' +
      '<path d="M6 15V9a3 3 0 0 1 3-3h6"></path>',
    magyarorszag:
      '<path d="M3 10l4-4 5 2 6-3 3 4-2 6-5 4-6-1-5-3z"></path>' +
      '<circle cx="11" cy="11" r="1.5"></circle>',
    altalanos:
      '<circle cx="12" cy="12" r="9.5"></circle>' +
      '<line x1="2.5" y1="12" x2="21.5" y2="12"></line>' +
      '<path d="M12 2.5a14 14 0 0 1 0 19"></path>' +
      '<path d="M12 2.5a14 14 0 0 0 0 19"></path>',
    jatekos:
      '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"></rect>' +
      '<circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"></circle>',
    kviz:
      '<path d="M9.5 2A4.5 4.5 0 0 0 5 6.5c0 .7.16 1.35.44 1.94A3.5 3.5 0 0 0 4 11.5c0 1.25.66 2.34 1.65 2.96A3.5 3.5 0 0 0 9 19.5h2v-15A2.5 2.5 0 0 0 9.5 2z"></path>' +
      '<path d="M14.5 2A4.5 4.5 0 0 1 19 6.5c0 .7-.16 1.35-.44 1.94A3.5 3.5 0 0 1 20 11.5c0 1.25-.66 2.34-1.65 2.96A3.5 3.5 0 0 1 15 19.5h-2v-15A2.5 2.5 0 0 1 14.5 2z"></path>',
    chevronUp:
      '<polyline points="18 15 12 9 6 15"></polyline>',
    chevronDown:
      '<polyline points="6 9 12 15 18 9"></polyline>',
    close:
      '<line x1="18" y1="6" x2="6" y2="18"></line>' +
      '<line x1="6" y1="6" x2="18" y2="18"></line>',
    sparkle:
      '<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"></path>',
    trophy:
      '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>' +
      '<path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>' +
      '<path d="M4 22h16"></path>' +
      '<path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>' +
      '<path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>' +
      '<path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path>',
    spinner:
      '<path d="M21 12a9 9 0 1 1-6.219-8.56"></path>',
    share:
      '<circle cx="18" cy="5" r="3"></circle>' +
      '<circle cx="6" cy="12" r="3"></circle>' +
      '<circle cx="18" cy="19" r="3"></circle>' +
      '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>' +
      '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',
    play:
      '<polygon points="6 4 20 12 6 20 6 4"></polygon>',
    compass:
      '<circle cx="12" cy="12" r="10"></circle>' +
      '<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>'
  };

  function icon(name, className = '') {
    const body = SVG_PATHS[name] || SVG_PATHS.pin;
    const cls = ['ui-icon', 'ui-icon-' + name, className].filter(Boolean).join(' ');
    return (
      '<svg class="' + escapeAttr(cls) + '" width="18" height="18" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true">' + body + '</svg>'
    );
  }

  root.MeddigAssets = {
    BADGE_SVGS,
    getAssetUrl,
    getTierImgUrl
  };

  root.MeddigIcons = {
    BADGE_SVGS,
    SVG_PATHS,
    icon,
    vehicleImg,
    logoImg,
    trophyImg
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
