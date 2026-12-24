/* =====================================================================
   Íconos e ilustraciones referenciales (SVG generados, sin fotografías).
   ===================================================================== */
window.KAFI_ILLO = (function () {
  "use strict";

  const ICONS = {
    home: '<path d="M3.5 11.5 12 4.5l8.5 7"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.3 8.7-2 4.6-4.6 2 2-4.6z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    pin: '<path d="M12 21s-6.5-5.8-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.2-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
    book: '<path d="M3 5.8c3-1.2 6.2-.9 9 1 2.8-1.9 6-2.2 9-1v12.5c-3-1.2-6.2-.9-9 1-2.8-1.9-6-2.2-9-1z"/><path d="M12 6.8v12.5"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18h.01M12 18h.01M15.5 18h.01" stroke-width="2.4"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10.5" r="3.2"/><path d="M9 16.5h6"/>',
    cup: '<path d="M4 9.5h12v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.9 1 .9 2 0 3.2M12 3.5c-.9 1 .9 2 0 3.2"/>',
    chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.3A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z" stroke-width="1.4"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    drop: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5Z"/>',
    bean: '<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(30 12 12)"/><path d="M9.2 5.6c3.2 2.6.3 8.8 5.6 12.8"/>',
    thermo: '<path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0Z"/><path d="M12 9v7"/>',
    grind: '<path d="M6 4h12l-2.5 6h-7z"/><path d="M8 10v8.5A1.5 1.5 0 0 0 9.5 20h5a1.5 1.5 0 0 0 1.5-1.5V10"/><path d="M12 4V2.5M12 2.5h4"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8h.01"/>'
  };

  const METHOD = {
    moka:
      '<path d="M15 9h16l-2.5 13h-11z"/><path d="M17.5 22h11L32 40H14z"/><path d="M15 9l-3.5-2.5"/><path d="M31 11h4.5l-1.8 9H29"/><path d="M14 40h18"/>',
    prensa:
      '<rect x="12" y="13" width="20" height="27" rx="2"/><path d="M22 4v17M16.5 4h11M12 21h20"/><path d="M32 17h4.5v17H32"/><path d="M15 40v3M29 40v3"/>',
    v60:
      '<path d="M9 11h28L27.5 28h-9z"/><path d="M14 31h18"/><path d="M15 34h16v5a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><path d="M37 13.5l3 2.5"/>',
    espresso:
      '<path d="M6 11h24"/><path d="M11 11v5.5h14V11"/><path d="M30 11h11"/><path d="M18 16.5v3"/><path d="M11 26h14v5.5a5.5 5.5 0 0 1-5.5 5.5h-3A5.5 5.5 0 0 1 11 31.5z"/><path d="M25 28h2.5a2.5 2.5 0 0 1 0 5H25"/><path d="M8 41h20"/>'
  };

  function icon(name, cls) {
    return (
      '<svg class="' + (cls || "icon") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  function method(name, cls) {
    return (
      '<svg class="' + (cls || "method-icon") + '" viewBox="0 0 46 46" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      (METHOD[name] || "") +
      "</svg>"
    );
  }

  function leaf(x, y, rot, len, fill) {
    const a = len * 0.25, b = len * 0.75, h = len * 0.3;
    return (
      '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')">' +
      '<path d="M0 0C' + a + " -" + h + " " + b + " -" + h + " " + len + " 0C" + b + " " + h + " " + a + " " + h + ' 0 0Z" fill="' + fill + '"/>' +
      '<path d="M5 0H' + (len - 8) + '" stroke="rgba(255,255,255,.35)" stroke-width="1.6" fill="none"/>' +
      "</g>"
    );
  }

  function cherry(x, y, r, color) {
    return (
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>' +
      '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + r * 0.28 + '" fill="#fff" opacity=".45"/>'
    );
  }

  /* Rama de café con frutos del color de la variedad */
  function cafe(c, index) {
    const flip = index % 2 === 1;
    const a = c.color, s = c.colorSuave;
    const g1 = "#3F6B43", g2 = "#24432F", g3 = "#5E8A52";
    return (
      '<svg class="illo" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración referencial: rama de café">' +
      '<rect width="320" height="200" fill="' + s + '"/>' +
      '<circle cx="' + (flip ? 70 : 250) + '" cy="38" r="74" fill="#fff" opacity=".4"/>' +
      '<circle cx="' + (flip ? 280 : 40) + '" cy="196" r="86" fill="' + a + '" opacity=".1"/>' +
      '<g' + (flip ? ' transform="translate(320 0) scale(-1 1)"' : "") + ">" +
      '<path d="M-10 176C70 156 150 124 330 44" stroke="#5A3B26" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      leaf(52, 158, -64, 62, g2) + leaf(60, 156, 22, 58, g1) +
      leaf(126, 134, -78, 70, g1) + leaf(134, 131, 14, 64, g3) +
      leaf(204, 101, -70, 66, g2) + leaf(212, 98, 18, 60, g1) +
      leaf(276, 70, -60, 54, g3) +
      cherry(94, 150, 10, a) + cherry(108, 157, 9, a) + cherry(99, 165, 8, a) +
      cherry(166, 124, 10, a) + cherry(180, 130, 9, a) +
      cherry(242, 92, 9, a) + cherry(253, 99, 8, a) +
      "</g></svg>"
    );
  }

  const PEAKS = {
    cajamarca: ["M0 120 70 62 120 100 180 50 250 96 320 64V160H0Z", "M0 138 60 104 130 130 200 92 270 124 320 108V160H0Z"],
    "villa-rica": ["M0 112 90 70 160 98 230 58 320 92V160H0Z", "M0 136 80 112 150 132 240 104 320 126V160H0Z"],
    cusco: ["M0 116 50 54 110 92 170 34 240 88 290 50 320 76V160H0Z", "M0 138 70 100 140 128 210 96 280 122 320 110V160H0Z"]
  };

  /* Paisaje referencial de región productora */
  function region(id) {
    const p = PEAKS[id] || PEAKS.cajamarca;
    let rows = "";
    for (let i = 0; i < 9; i++) {
      const x = 18 + i * 36, y = 148 - (i % 2) * 4;
      rows += '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="8" fill="#2F5536"/>';
    }
    return (
      '<svg class="illo" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración referencial de paisaje cafetalero">' +
      '<rect width="320" height="160" fill="#F2E7D3"/>' +
      '<circle cx="250" cy="44" r="22" fill="#E7B970" opacity=".75"/>' +
      '<path d="' + p[0] + '" fill="#B9CCA7"/>' +
      '<path d="' + p[1] + '" fill="#6E9561"/>' +
      '<path d="M0 146C80 136 220 136 320 146V160H0Z" fill="#24432F"/>' +
      rows +
      "</svg>"
    );
  }

  /* Ilustración de portada */
  function hero() {
    return (
      '<svg class="illo" viewBox="0 0 320 240" role="img" aria-label="Ilustración referencial: taza de café con hojas">' +
      '<circle cx="160" cy="124" r="104" fill="#EFE4D0"/>' +
      leaf(58, 176, -38, 74, "#3F6B43") + leaf(56, 180, 8, 66, "#5E8A52") +
      leaf(262, 172, -150, 72, "#24432F") + leaf(264, 176, 160, 60, "#3F6B43") +
      '<path d="M138 60c-10 12 10 20 0 34M162 52c-10 12 10 22 0 38M186 60c-10 12 10 20 0 34" stroke="#B9A07C" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="160" cy="196" rx="86" ry="12" fill="#D9C7A6"/>' +
      '<path d="M96 110h128v40a52 52 0 0 1-52 52h-24a52 52 0 0 1-52-52z" fill="#FFFCF6" stroke="#24432F" stroke-width="4"/>' +
      '<path d="M224 122h12a20 20 0 0 1 0 40h-17" fill="none" stroke="#24432F" stroke-width="4"/>' +
      '<ellipse cx="160" cy="112" rx="62" ry="8" fill="#6B4328"/>' +
      cherry(122, 178, 7, "#A63A4F") + cherry(134, 184, 6, "#A63A4F") +
      "</svg>"
    );
  }

  return { icon: icon, method: method, cafe: cafe, region: region, hero: hero };
})();
