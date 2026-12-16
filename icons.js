(function (root) {
  'use strict';

  function escapeAttr(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Neo-Brutalist Pop 64x64 inline vector illustrations:
  // thick #111111 ink outlines, flat pop colors, zero blur/gradients, zero emojis.
  const BADGE_SVGS = {
    // Logo: Bold Hungarian directional highway road sign (forgalmi tábla)
    logo:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#8ac926" stroke="#111111" stroke-width="3.5"/>' +
      '<rect x="7" y="7" width="50" height="50" rx="8" fill="none" stroke="#ffffff" stroke-width="3"/>' +
      '<path d="M21 47 V33 C21 25.5 25.5 21.5 33 21.5 H41" fill="none" stroke="#111111" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M21 47 V33 C21 25.5 25.5 21.5 33 21.5 H41" fill="none" stroke="#ffffff" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polygon points="37,11.5 52,21.5 37,31.5" fill="#ffffff" stroke="#111111" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="21" cy="47" r="4.5" fill="#ff595e" stroke="#111111" stroke-width="2.2"/>',

    // Tier 0: Dugó az M0-son / terelőbója-barikád
    tier0:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#fff2b8" stroke="#111111" stroke-width="3"/>' +
      '<rect x="2" y="39" width="60" height="23" rx="0" fill="#52525b"/>' +
      '<line x1="2" y1="39" x2="62" y2="39" stroke="#111111" stroke-width="2.5"/>' +
      '<line x1="8" y1="51" x2="18" y2="51" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>' +
      '<line x1="46" y1="51" x2="56" y2="51" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>' +
      // Stopped car behind barricade
      '<path d="M9 31 L14 20 H34 L39 31 Z" fill="#94a3b8" stroke="#111111" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<rect x="6" y="30" width="36" height="12" rx="4" fill="#64748b" stroke="#111111" stroke-width="2.4"/>' +
      '<rect x="9" y="33" width="7" height="5" rx="1.5" fill="#ff595e" stroke="#111111" stroke-width="1.6"/>' +
      '<rect x="32" y="33" width="7" height="5" rx="1.5" fill="#ff595e" stroke="#111111" stroke-width="1.6"/>' +
      // Striped roadwork barricade + cone
      '<rect x="30" y="13" width="26" height="9" rx="2" fill="#ffffff" stroke="#111111" stroke-width="2.2"/>' +
      '<polygon points="34,13 40,13 36,22 30,22" fill="#ff595e"/>' +
      '<polygon points="45,13 51,13 47,22 41,22" fill="#ff595e"/>' +
      '<line x1="36" y1="22" x2="36" y2="33" stroke="#111111" stroke-width="2.5"/>' +
      '<line x1="50" y1="22" x2="50" y2="33" stroke="#111111" stroke-width="2.5"/>' +
      '<polygon points="45,27 37,51 53,51" fill="#ff595e" stroke="#111111" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<polygon points="41.2,39 48.8,39 50.2,44 39.8,44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>' +
      '<rect x="34" y="50" width="22" height="5" rx="1.5" fill="#ffca3a" stroke="#111111" stroke-width="2"/>',

    // Tier 1: Gyalogos
    tier1:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#fff8dc" stroke="#111111" stroke-width="3"/>' +
      '<path d="M2 45 Q26 37 62 46 V62 H2 Z" fill="#8ac926" stroke="#111111" stroke-width="2.4"/>' +
      '<circle cx="35" cy="16" r="5.5" fill="#ffca3a" stroke="#111111" stroke-width="2.5"/>' +
      '<path d="M33 22 L30 35 L20 48" fill="none" stroke="#111111" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M32 34 L42 41 L45 52" fill="none" stroke="#111111" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M33 24 L22 31" fill="none" stroke="#1982c4" stroke-width="4.2" stroke-linecap="round"/>' +
      '<path d="M34 24 L45 30" fill="none" stroke="#ff595e" stroke-width="4.2" stroke-linecap="round"/>' +
      '<rect x="14" y="47" width="10" height="5" rx="2" fill="#ff595e" stroke="#111111" stroke-width="2"/>' +
      '<rect x="41" y="51" width="10" height="5" rx="2" fill="#ff595e" stroke="#111111" stroke-width="2"/>',

    // Tier 2: Városi bringa
    tier2:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#ecfccb" stroke="#111111" stroke-width="3"/>' +
      '<rect x="2" y="49" width="60" height="13" fill="#8ac926"/>' +
      '<line x1="2" y1="49" x2="62" y2="49" stroke="#111111" stroke-width="2.4"/>' +
      '<circle cx="17" cy="41" r="10.5" fill="#ffffff" stroke="#111111" stroke-width="3.2"/>' +
      '<circle cx="47" cy="41" r="10.5" fill="#ffffff" stroke="#111111" stroke-width="3.2"/>' +
      '<circle cx="17" cy="41" r="2.6" fill="#111111"/>' +
      '<circle cx="47" cy="41" r="2.6" fill="#111111"/>' +
      '<path d="M17 41 L29 41 L40 26 L25 30 Z" fill="none" stroke="#111111" stroke-width="4.2" stroke-linejoin="round"/>' +
      '<path d="M17 41 L29 41 L40 26 L25 30 Z" fill="none" stroke="#8ac926" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M24 23 L29 41 M47 41 L39 20 H46" fill="none" stroke="#111111" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="19" y="20" width="11" height="4.5" rx="2" fill="#111111"/>' +
      '<polygon points="43,23 54,23 52,32 44,32" fill="#ffca3a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>',

    // Tier 3: Személyvonat
    tier3:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#dbeafe" stroke="#111111" stroke-width="3"/>' +
      '<path d="M9 56 L22 45 H42 L55 56" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="14" y1="52" x2="50" y2="52" stroke="#111111" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M25 12 L32 7 L39 12 L32 16 Z" fill="none" stroke="#111111" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<rect x="16" y="16" width="32" height="32" rx="7" fill="#1982c4" stroke="#111111" stroke-width="2.8"/>' +
      '<rect x="20" y="20" width="24" height="12" rx="3" fill="#111111"/>' +
      '<rect x="22" y="22" width="8" height="4" rx="1" fill="#38bdf8" opacity="0.7"/>' +
      '<rect x="16" y="35" width="32" height="6.5" fill="#ffca3a" stroke="#111111" stroke-width="2"/>' +
      '<circle cx="23" cy="44" r="2.8" fill="#ffca3a" stroke="#111111" stroke-width="1.5"/>' +
      '<circle cx="41" cy="44" r="2.8" fill="#ffca3a" stroke="#111111" stroke-width="1.5"/>' +
      '<rect x="28" y="43" width="8" height="3.5" rx="1" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>',

    // Tier 4: Távolsági busz
    tier4:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#fff2b8" stroke="#111111" stroke-width="3"/>' +
      '<rect x="2" y="49" width="60" height="13" fill="#ffe58f"/>' +
      '<line x1="2" y1="49" x2="62" y2="49" stroke="#111111" stroke-width="2.4"/>' +
      '<rect x="11" y="13" width="42" height="36" rx="6" fill="#ffca3a" stroke="#111111" stroke-width="2.8"/>' +
      '<rect x="15" y="18" width="34" height="14" rx="2.5" fill="#111111"/>' +
      '<line x1="32" y1="18" x2="32" y2="32" stroke="#ffca3a" stroke-width="2.4"/>' +
      '<rect x="23" y="36" width="18" height="7" rx="1.5" fill="#ffffff" stroke="#111111" stroke-width="1.8"/>' +
      '<circle cx="17.5" cy="40" r="3" fill="#ffffff" stroke="#111111" stroke-width="1.8"/>' +
      '<circle cx="46.5" cy="40" r="3" fill="#ffffff" stroke="#111111" stroke-width="1.8"/>' +
      '<rect x="14" y="48" width="7" height="6" rx="1.5" fill="#111111"/>' +
      '<rect x="43" y="48" width="7" height="6" rx="1.5" fill="#111111"/>',

    // Tier 5: Villogó fehér furgon
    tier5:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#ffedd5" stroke="#111111" stroke-width="3"/>' +
      '<line x1="5" y1="26" x2="14" y2="26" stroke="#ff595e" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="4" y1="33" x2="13" y2="33" stroke="#111111" stroke-width="2.8" stroke-linecap="round"/>' +
      '<line x1="6" y1="40" x2="14" y2="40" stroke="#ff595e" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="31" y="12" width="12" height="6" rx="2" fill="#ff595e" stroke="#111111" stroke-width="2.2"/>' +
      '<path d="M29 10 L25 7 M37 9 V5 M45 10 L49 7" stroke="#111111" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M16 19 H40 L54 31 V44 H16 Z" fill="#ffffff" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M37 22 H40 L50 30 H37 Z" fill="#1982c4" stroke="#111111" stroke-width="2"/>' +
      '<rect x="16" y="38" width="38" height="4.5" fill="#ffca3a" stroke="#111111" stroke-width="1.6"/>' +
      '<circle cx="24" cy="46" r="5.8" fill="#111111"/>' +
      '<circle cx="24" cy="46" r="2.2" fill="#ffffff"/>' +
      '<circle cx="44" cy="46" r="5.8" fill="#111111"/>' +
      '<circle cx="44" cy="46" r="2.2" fill="#ffffff"/>',

    // Tier 6: Fapados repülő
    tier6:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#fce7f3" stroke="#111111" stroke-width="3"/>' +
      '<circle cx="49" cy="17" r="6" fill="#ffffff" stroke="#111111" stroke-width="2"/>' +
      '<circle cx="15" cy="48" r="5.5" fill="#ffffff" stroke="#111111" stroke-width="2"/>' +
      '<g transform="translate(32 32) rotate(-32) translate(-32 -32)">' +
        '<path d="M11 31 L17 19 H23 L20 31 Z" fill="#e6007a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M28 31 L22 21 H28 L37 31 Z" fill="#e6007a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M12 31 H44 C51 31 55 33 55 35 C55 37 50 38 43 38 H14 Z" fill="#ffffff" stroke="#111111" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M13 35 H54 C52 37 48 38 43 38 H14 Z" fill="#1982c4"/>' +
        '<path d="M26 36 L17 50 H24 L37 36 Z" fill="#e6007a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>' +
      '</g>',

    // Tier 7: VIP magánjet
    tier7:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#1982c4" stroke="#111111" stroke-width="3"/>' +
      '<rect x="6" y="6" width="52" height="52" rx="8" fill="none" stroke="#ffca3a" stroke-width="2.4"/>' +
      '<polygon points="18,14 20,19 25,21 20,23 18,28 16,23 11,21 16,19" fill="#ffca3a" stroke="#111111" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<polygon points="48,43 49.5,46.5 53,48 49.5,49.5 48,53 46.5,49.5 43,48 46.5,46.5" fill="#ffca3a" stroke="#111111" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<g transform="translate(33 31) rotate(-32) translate(-33 -31)">' +
        '<path d="M12 30 L17 18 H22 L20 30 Z" fill="#ffca3a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M29 30 L22 20 H27 L36 30 Z" fill="#ffca3a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M12 30 H45 C52 30 56 32 56 33.8 C56 35.5 51 36.8 44 36.8 H14 Z" fill="#ffffff" stroke="#111111" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M14 34 H54 C51 36 47 36.8 43 36.8 H14 Z" fill="#ffca3a"/>' +
        '<path d="M27 35 L16 50 H23 L38 35 Z" fill="#ffca3a" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>' +
      '</g>',

    // Victory Sopron Tűztorony emblem
    trophy:
      '<rect x="2" y="2" width="60" height="60" rx="12" fill="#ffca3a" stroke="#111111" stroke-width="3"/>' +
      '<rect x="6" y="6" width="52" height="52" rx="8" fill="none" stroke="#111111" stroke-width="2"/>' +
      '<path d="M17 50 C10 42 10 26 18 18" fill="none" stroke="#8ac926" stroke-width="4.2" stroke-linecap="round"/>' +
      '<path d="M47 50 C54 42 54 26 46 18" fill="none" stroke="#8ac926" stroke-width="4.2" stroke-linecap="round"/>' +
      '<polygon points="32,8 34.5,14 32,15 29.5,14" fill="#ff595e" stroke="#111111" stroke-width="1.5"/>' +
      '<path d="M28 23 L32 11 L36 23 Z" fill="#8ac926" stroke="#111111" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M24 28 C24 22 40 22 40 28 Z" fill="#1982c4" stroke="#111111" stroke-width="2"/>' +
      '<rect x="25" y="28" width="14" height="10" fill="#ffffff" stroke="#111111" stroke-width="2"/>' +
      '<circle cx="32" cy="33" r="2.2" fill="#ffca3a" stroke="#111111" stroke-width="1.3"/>' +
      '<rect x="22" y="38" width="20" height="4" rx="1" fill="#ff595e" stroke="#111111" stroke-width="1.8"/>' +
      '<rect x="25" y="42" width="14" height="13" fill="#ffffff" stroke="#111111" stroke-width="2"/>' +
      '<rect x="29.5" y="48" width="5" height="7" rx="2.5" fill="#111111"/>'
  };

  function resolveKey(keyOrTier) {
    const raw = String(keyOrTier == null ? '' : keyOrTier).trim();
    if (BADGE_SVGS[raw]) return raw;
    if (/^[0-7]$/.test(raw)) return 'tier' + raw;
    if (raw.includes('logo')) return 'logo';
    if (raw.includes('trophy')) return 'trophy';
    const tierMatch = raw.match(/tier-?([0-7])/i);
    if (tierMatch) return 'tier' + tierMatch[1];
    return 'logo';
  }

  function getBadgeMarkup(keyOrTier) {
    return BADGE_SVGS[resolveKey(keyOrTier)];
  }

  function svgToDataUri(innerMarkup) {
    const fullSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">' +
      innerMarkup +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fullSvg);
  }

  function getAssetUrl(key) {
    return svgToDataUri(getBadgeMarkup(key));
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
    crown:
      '<path d="M3 18h18v2H3z"></path>' +
      '<path d="M4 15l2-9 6 4 6-4 2 9H4z"></path>',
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
      '<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>',
    shield:
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' +
      '<polyline points="9 12 11 14 15 10"></polyline>',
    heart:
      '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>'
  };

  function icon(name, className = '') {
    const body = SVG_PATHS[name] || SVG_PATHS.pin;
    const cls = ['ui-icon', 'ui-icon-' + name, className].filter(Boolean).join(' ');
    return (
      '<svg class="' + escapeAttr(cls) + '" width="18" height="18" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" ' +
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
    getBadgeMarkup,
    icon,
    vehicleImg,
    logoImg,
    trophyImg
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
