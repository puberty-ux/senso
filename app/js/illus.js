/* Illustrated pictures for every menu item (an alternative to the menu photos).
   Flat drawings with soft light, one per item, built from shared pieces. */
(function (root) {
  'use strict';
  let uid = 0;
  // ---------- garnish pieces (x, y = centre) ----------
  const G = {
    strawberry: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 12C-9 6-11-3-7-7c3-3 5-2 7-1 2-1 4-2 7 1 4 4 2 13-7 19z" fill="#E2394A"/><path d="M-4-1v.1M3-2v.1M-1 4v.1M4 3v.1M-5 5v.1" stroke="#FFE3A6" stroke-width="1.6" stroke-linecap="round"/><path d="M-6-7c2 1 4 1 6-1 2 2 4 2 6 1-1 3-3 4-6 4s-5-1-6-4z" fill="#3E9B4F"/></g>`,
    oreo: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="10" ry="10" fill="#2B2422"/><ellipse rx="10" ry="3" cy="1" fill="#F3EEE6"/><ellipse rx="10" ry="4" cy="-2" fill="#2B2422"/><path d="M-5-3h10M-6 0h3M3 0h3" stroke="#4A3E3A" stroke-width="1" stroke-linecap="round"/></g>`,
    lotus: (x, y, s = 1) => `<g transform="translate(${x} ${y}) rotate(-14) scale(${s})"><rect x="-13" y="-8" width="26" height="16" rx="3" fill="#C9813E"/><rect x="-10" y="-5" width="20" height="10" rx="2" fill="none" stroke="#A8652A" stroke-width="1.2"/><path d="M-6 0h12" stroke="#A8652A" stroke-width="1.4" stroke-linecap="round"/></g>`,
    banana: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="7" fill="#F6E7A8"/><circle r="7" fill="none" stroke="#E5CF7A" stroke-width="1.4"/><path d="M0-2.5v.1M2.2 1.3v.1M-2.2 1.3v.1" stroke="#B89A4A" stroke-width="1.6" stroke-linecap="round"/></g>`,
    kiwi: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" fill="#7A5A33"/><circle r="9.6" fill="#8CC63F"/><circle r="4" fill="#E9F3C8"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * 5.8).toFixed(1)}" cy="${(Math.sin(a) * 5.8).toFixed(1)}" r=".9" fill="#2A2A1E"/>`; }).join('')}</g>`,
    wheel: (x, y, s = 1, c = '#9CCB3B', rind = '#5E9E2A') => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="12" fill="${rind}"/><circle r="10.4" fill="#F7F9E8"/><circle r="9.4" fill="${c}"/>${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M0 0L${(Math.cos(a) * 9.4).toFixed(1)} ${(Math.sin(a) * 9.4).toFixed(1)}" stroke="#F7F9E8" stroke-width="1.1"/>`; }).join('')}<circle r="1.6" fill="#F7F9E8"/></g>`,
    mint: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-10-2-14-10-12-16 -4-14 0-8 0 0z" fill="#3FA65A"/><path d="M0 0C9-3 14-10 12-17 4-14 0-8 0 0z" fill="#56C06E"/><path d="M0 0-8-11M0 0 8-12" stroke="#2C7E43" stroke-width="1" stroke-linecap="round"/></g>`,
    mango: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-6" width="9" height="9" rx="2.2" fill="#F7A21B"/><rect x="-2" y="-9" width="9" height="9" rx="2.2" fill="#FFB938"/><rect x="2" y="1" width="9" height="9" rx="2.2" fill="#F29111"/></g>`,
    berries: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-6, 1], [3, -3], [5, 6], [-2, 7]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.6" fill="#3B3F8C"/><circle cx="${a - 1.3}" cy="${b - 1.4}" r="1.2" fill="#8C90D6"/>`).join('')}</g>`,
    flower: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 5 }, (_, i) => `<ellipse rx="4" ry="8" cy="-7" fill="#FFFDF5" transform="rotate(${i * 72})"/>`).join('')}<circle r="3.4" fill="#F2C94C"/></g>`,
    almonds: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="4" ry="7" fill="#C68A4E" transform="rotate(30)"/><ellipse cx="9" cy="2" rx="4" ry="7" fill="#B8783C" transform="rotate(-20 9 2)"/><rect x="-14" y="2" width="8" height="12" rx="4" fill="#6B3A22" transform="rotate(-30 -10 8)"/></g>`,
    ice: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-6" width="12" height="12" rx="3" fill="#fff" opacity=".55" transform="rotate(12)"/><path d="M-3-3l3 1" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/></g>`,
    cinnamon: (x, y, s = 1, r = -20) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-17" y="-3.5" width="34" height="7" rx="3.5" fill="#9A5632"/><path d="M-15-1h30" stroke="#C07A4C" stroke-width="1.3"/></g>`,
    anise: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 8 }, (_, i) => `<ellipse rx="2.6" ry="6.5" cy="-6" fill="#7A3E24" transform="rotate(${i * 45})"/>`).join('')}<circle r="2" fill="#C88A4E"/></g>`,
    saffron: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#D4271E" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M0 0c3-4 5-6 9-7M0 0c1-5 0-8-2-11M0 0c-3-3-6-4-10-3M2 2c4 0 6 2 8 5"/></g>`,
    hibiscus: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 5 }, (_, i) => `<path d="M0 0C-6-4-6-13 0-14 6-13 6-4 0 0z" fill="#D9234B" transform="rotate(${i * 72})"/>`).join('')}<circle r="3" fill="#7E0F2C"/><path d="M0 0l7-9" stroke="#F6C343" stroke-width="1.6" stroke-linecap="round"/></g>`,
    lavender: (x, y, s = 1) => `<g transform="translate(${x} ${y}) rotate(18) scale(${s})"><path d="M0 18V-14" stroke="#5E8C4C" stroke-width="1.8" stroke-linecap="round"/>${[-12, -7, -2, 3, 8].map((b, i) => `<ellipse cx="${i % 2 ? 2.6 : -2.6}" cy="${b}" rx="2.8" ry="3.8" fill="#9A7BD1"/>`).join('')}</g>`,
    leaf: (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 9C-8 2-6-8 0-12 6-8 8 2 0 9z" fill="#6DB33F"/><path d="M0 8V-10" stroke="#3F7F28" stroke-width="1.1"/></g>`,
    sugar: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#C9BCA8" stroke-width="1.2"><rect x="-7" y="-7" width="12" height="12" rx="2" fill="#FFFFFF"/><rect x="4" y="-2" width="11" height="11" rx="2" fill="#FBF8F2"/><rect x="-3" y="5" width="11" height="10" rx="2" fill="#FFFFFF"/></g>`,
    orange: (x, y, s = 1) => G.wheel(x, y, s, '#F7A23B', '#E07B12'),
    marsh: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-4" width="10" height="8" rx="3" fill="#FFF6F0"/><rect x="2" y="-7" width="9" height="7" rx="3" fill="#FFE4EC"/></g>`,
    choc: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-6" width="16" height="12" rx="1.6" fill="#4A2A1A"/><path d="M-8 0h16M0-6v12" stroke="#6B4029" stroke-width="1.2"/></g>`,
  };
  const plate = () => `<ellipse cx="60" cy="101" rx="52" ry="12" fill="#E7DED1"/><ellipse cx="60" cy="98.5" rx="43" ry="8.5" fill="#FBF8F3"/>`;
  const shine = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".33"/>`;
  const svg = body => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

  // ---------- drinks ----------
  function shake({ fill, cream = '#FFF8EC', straw = '#E2463F', drip = '', top = '', side = '' }) {
    return svg(`<ellipse cx="60" cy="111" rx="26" ry="4.5" fill="#000" opacity=".08"/>
      <rect x="66" y="-2" width="6.5" height="44" rx="3.2" fill="${straw}" transform="rotate(15 69 20)"/><path d="M66 6l7 1.8M65 14l7 1.8M64 22l7 1.8" stroke="#fff" stroke-width="2.2" opacity=".7" transform="rotate(15 69 20)"/>
      <path d="M33 30h54l-6.6 74a5 5 0 0 1-5 4.6H44.6a5 5 0 0 1-5-4.6z" fill="${fill}"/>
      ${drip ? `<path d="M33.4 31h53.2l-.7 8c-2 0-2.3 8-4.6 8s-2-5-4.2-5-1.8 10-4.4 10-2.2-9-4.4-9-2 6-4.4 6-2.2-7-4.4-7-2.4 11-4.8 11-2.2-10-4.4-10-1.8 5-4 5-2.4-7-4.6-7l-.6-6z" fill="${drip}"/>` : ''}
      <path d="M31 29c-3-9 7-15 15-12 2-9 26-10 28 0 9-3 17 4 15 12z" fill="${cream}"/><path d="M41 22c6 3 14 3 20-1 4 4 11 4 16 1" stroke="#000" stroke-opacity=".06" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M70 30h17l-6.6 74a5 5 0 0 1-5 4.6H66z" fill="#000" opacity=".1"/>${top}<path d="M31.5 26h57l-6.8 79a6 6 0 0 1-6 5.4H44.3a6 6 0 0 1-6-5.4z" fill="#fff" opacity=".12" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/>
      ${shine(40, 44, 44, 98)}${side}`);
  }
  function tumbler({ fill, opacity = .88, top = '', inside = '' }) {
    return svg(`<ellipse cx="60" cy="111" rx="27" ry="4.5" fill="#000" opacity=".08"/>
      <rect x="64" y="0" width="5" height="50" rx="2.5" fill="#F4F1EA" transform="rotate(12 66 25)"/>
      <path d="M33 34h54v67a8 8 0 0 1-8 8H41a8 8 0 0 1-8-8z" fill="${fill}" opacity="${opacity}"/><path d="M70 34h17v67a8 8 0 0 1-8 8h-9z" fill="#000" opacity=".08"/>${inside}
      <path d="M31 22h58v80a9 9 0 0 1-9 9H40a9 9 0 0 1-9-9z" fill="#fff" opacity=".14" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
      ${shine(38, 40, 38, 98)}${top}`);
  }
  function smoothie({ fill, top = '', foam = '' }) {
    return svg(`<ellipse cx="60" cy="111" rx="28" ry="4.5" fill="#000" opacity=".08"/>
      <rect x="63" y="4" width="6" height="46" rx="3" fill="#F4F1EA" transform="rotate(-12 66 27)"/>
      <path d="M30 42h60l-5 61a6 6 0 0 1-6 5.4H41a6 6 0 0 1-6-5.4z" fill="${fill}"/><path d="M70 42h20l-5 61a6 6 0 0 1-6 5.4h-9z" fill="#000" opacity=".1"/>
      <path d="M30 42c8-6 20-5 30-2 10-3 22-4 30 2v6H30z" fill="${foam || fill}"/><path d="M30 46c10 3 20 3 30 0s20-3 30 0" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/>
      <path d="M28 38h64l-5.6 66a7 7 0 0 1-7 6.3H40.6a7 7 0 0 1-7-6.3z" fill="#fff" opacity=".12" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/>
      ${shine(37, 52, 40, 98)}${top}`);
  }
  function tulip({ fill, saucer = true, side = '', top = '' }) { // Afghan tea glass on a saucer
    return svg(`${saucer ? `<ellipse cx="60" cy="104" rx="40" ry="9" fill="#E9E1D4"/><ellipse cx="60" cy="102" rx="31" ry="6" fill="#FBF8F3"/>` : ''}
      <path d="M40 44c0 8 8 14 8 26s-6 18-6 26c0 4 8 6 18 6s18-2 18-6c0-8-6-14-6-26s8-18 8-26z" fill="${fill}"/><path d="M64 44h16c0 8-8 14-8 26s6 18 6 26c0 4-6 5.5-14 6z" fill="#000" opacity=".12"/>
      <path d="M38 34c0 10 8 16 8 30 0 12-6 18-6 30 0 6 9 9 20 9s20-3 20-9c0-12-6-18-6-30 0-14 8-20 8-30z" fill="#fff" opacity=".16" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
      <ellipse cx="60" cy="44" rx="20" ry="3.6" fill="#fff" opacity=".25"/>${shine(46, 52, 48, 66)}${top}${side}`);
  }
  function cup({ fill, crema = '#C68A52', big = false, side = '' }) { // espresso / hot chocolate cup
    const w = big ? 30 : 22, y = big ? 52 : 60;
    return svg(`<ellipse cx="60" cy="100" rx="44" ry="10" fill="#E9E1D4"/><ellipse cx="60" cy="98" rx="34" ry="6.5" fill="#FBF8F3"/>
      <path d="M${60 + w - 2} ${y + 8}h6a9 9 0 0 1 0 18h-8" stroke="#1F5F5C" stroke-width="5" fill="none"/>
      <path d="M${60 - w} ${y}h${w * 2}v12c0 14-10 24-${w} 24s-${w}-10-${w}-24z" fill="#2A7A76"/><path d="M60 ${y}h${w}v12c0 14-10 24-${w} 24z" fill="#000" opacity=".12"/><path d="M${60 - w + 5} ${y + 6}c0 8 3 14 8 18" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="${y}" rx="${w}" ry="5" fill="${fill}"/><ellipse cx="60" cy="${y}" rx="${w - 3}" ry="3.4" fill="${crema}" opacity=".75"/>
      <path d="M52 ${y - 10}c-3-4 3-6 0-10M60 ${y - 12}c-3-4 3-6 0-10M68 ${y - 10}c-3-4 3-6 0-10" stroke="#B9A98F" stroke-width="2" fill="none" stroke-linecap="round" opacity=".55"/>${side}`);
  }
  function mug({ fill, top = '' }) {
    return svg(`<ellipse cx="60" cy="108" rx="34" ry="5" fill="#000" opacity=".08"/>
      <path d="M88 52h5a12 12 0 0 1 0 24h-6" stroke="#8C4A2F" stroke-width="7" fill="none"/>
      <path d="M30 42h58v46a18 18 0 0 1-18 18H48a18 18 0 0 1-18-18z" fill="#B65A3A"/><path d="M30 42h58v8H30z" fill="#000" opacity=".06"/>
      <ellipse cx="59" cy="42" rx="29" ry="6" fill="${fill}"/>${top}${shine(38, 54, 38, 90)}`);
  }

  // ---------- plates ----------
  function pancakes({ syrup, top = '' }) {
    const cake = y => `<rect x="20" y="${y}" width="80" height="15" rx="7.5" fill="#D99348"/><rect x="22" y="${y}" width="76" height="7" rx="3.5" fill="#EBB46A"/>`;
    return svg(`${plate()}${cake(80)}${cake(67)}${cake(54)}
      <path d="M22 56c0-6 18-9 38-9s38 3 38 9c0 3-2 4-4 4s-2 9-5 9-2-6-4-6-2 4-4 4-2-5-5-5-2 8-5 8-2-7-5-7-2 3-4 3-2-5-5-5-2 6-4 6-3-8-5-8-2 3-4 3-3-6-3-6z" fill="${syrup}"/>${top}`);
  }
  function waffle({ syrup, top = '' }) {
    return svg(`${plate()}<ellipse cx="60" cy="78" rx="40" ry="20" fill="#C77F38"/><ellipse cx="60" cy="74" rx="40" ry="20" fill="#E3A355"/>
      <g stroke="#C07A35" stroke-width="2.6" stroke-linecap="round" opacity=".9"><path d="M36 62v24M48 56v36M60 54v40M72 56v36M84 62v24M24 68h72M22 76h76M26 84h68"/></g>
      <ellipse cx="60" cy="74" rx="40" ry="20" fill="none" stroke="#C88540" stroke-width="2.5"/>
      ${syrup ? `<path d="M34 70c6-6 14 2 20-3s12 4 18-1 12 2 16-1" stroke="${syrup}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M42 78c6-3 10 2 16-1s10 3 16 0" stroke="${syrup}" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : ''}${top}`);
  }
  function crepe({ top = '' }) {
    return svg(`${plate()}<path d="M14 94C14 58 38 44 60 44s46 14 46 50z" fill="#D4924A"/><path d="M22 94C24 66 42 54 60 54s34 10 38 40z" fill="#EDBB72"/><path d="M60 54c-6 10-8 24-6 40" stroke="#C98642" stroke-width="2" fill="none"/>
      <path d="M26 74c8-6 14 2 22-3s12 4 20-1 12 3 18-2" stroke="#4A2A1A" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M30 86c7-4 12 2 18-2s10 3 16-1 10 2 16-2" stroke="#4A2A1A" stroke-width="3.2" fill="none" stroke-linecap="round"/>${top}`);
  }

  // ---------- the menu ----------
  const ITEMS = {
    'm-shake-vanilla': () => shake({ fill: '#F3E6C4', top: G.flower(48, 20, .9) }),
    'm-shake-oreo': () => shake({ fill: '#B9B4B4', cream: '#FBFAF7', top: `${G.oreo(46, 19, .9)}<g fill="#2B2422"><circle cx="62" cy="16" r="1.8"/><circle cx="70" cy="21" r="1.5"/><circle cx="57" cy="23" r="1.3"/></g>`, side: G.oreo(90, 98, .8) }),
    'm-shake-strawberry': () => shake({ fill: '#F2A0B6', top: G.strawberry(48, 14, .95), side: G.strawberry(92, 100, .8) }),
    'm-shake-lotus': () => shake({ fill: '#D9A05E', drip: '#B8743A', top: G.lotus(48, 17, .9), side: G.lotus(92, 101, .8) }),
    'm-shake-chocbanana': () => shake({ fill: '#9A6040', drip: '#4A2A1A', top: G.banana(46, 18), side: `${G.banana(88, 102, .9)}${G.banana(98, 96, .8)}` }),
    'm-mojito': () => tumbler({ fill: '#B9E07A', opacity: .78, inside: `${G.ice(48, 58)}${G.ice(66, 70, 1.1)}${G.ice(52, 86)}${G.mint(58, 98, .8)}`, top: `${G.wheel(86, 26, 1.05)}${G.mint(48, 28, .9)}` }),
    'm-lemonade': () => tumbler({ fill: '#F8DC5A', opacity: .85, inside: `${G.ice(48, 56)}${G.ice(68, 66, 1.1)}${G.ice(50, 84)}${G.ice(70, 92)}`, top: G.wheel(86, 26, 1.05, '#F9E26A', '#E6B417') }),
    'm-banana-milk': () => shake({ fill: '#F4E7B5', cream: '#FFFDF6', straw: '#F2B632', top: G.banana(48, 18), side: `${G.banana(90, 101)}${G.banana(100, 95, .8)}` }),
    'm-energy-bomb': () => shake({ fill: '#C08B5E', cream: '#F7EBDD', straw: '#5A3420', top: G.almonds(52, 16, .8), side: G.almonds(92, 100, .8) }),
    'm-smoothie-strawberry': () => smoothie({ fill: '#E8526B', foam: '#F06F86', top: `${G.strawberry(86, 34, 1)}` }),
    'm-smoothie-mango': () => smoothie({ fill: '#F6A623', foam: '#FBBF4A', top: G.mango(84, 36, 1) }),
    'm-smoothie-kiwi': () => smoothie({ fill: '#8BC34A', foam: '#A3D464', top: G.kiwi(86, 36, .95) }),
    'm-smoothie-berry': () => smoothie({ fill: '#7E3F86', foam: '#94549B', top: G.berries(84, 36, 1) }),
    'm-smoothie-banana': () => smoothie({ fill: '#EADBA6', foam: '#F3E7BF', top: G.banana(86, 36, 1.2) }),
    'm-smoothie-mix': () => smoothie({ fill: '#EE7D5C', foam: '#F59779', top: `${G.strawberry(80, 33, .8)}${G.kiwi(94, 40, .7)}` }),
    'm-pancake-senso': () => pancakes({ syrup: '#5A3420', top: `${G.strawberry(48, 46, .9)}${G.kiwi(66, 47, .7)}${G.banana(80, 50)}${G.banana(38, 52, .9)}` }),
    'm-pancake-nutella': () => pancakes({ syrup: '#4A2A1A', top: `${G.banana(48, 48)}${G.banana(62, 46)}${G.banana(76, 49)}` }),
    'm-pancake-honey': () => pancakes({ syrup: '#E7A325', top: `${G.banana(50, 48)}${G.banana(66, 47)}` }),
    'm-waffle-honey-nutella': () => waffle({ syrup: '#4A2A1A', top: `${G.banana(50, 70)}${G.banana(68, 72)}<path d="M40 80c8 2 16-1 24 1" stroke="#E7A325" stroke-width="3.5" fill="none" stroke-linecap="round"/>` }),
    'm-waffle-senso': () => waffle({ syrup: '#4A2A1A', top: `${G.strawberry(48, 66, .85)}${G.kiwi(66, 72, .7)}${G.banana(80, 68)}${G.berries(58, 80, .6)}` }),
    'm-waffle-nutella': () => waffle({ syrup: '#4A2A1A', top: `${G.banana(52, 70)}${G.banana(68, 70)}` }),
    'm-crepe': () => crepe({ top: `${G.banana(46, 62)}${G.banana(62, 60)}${G.banana(78, 64)}${G.strawberry(92, 72, .65)}` }),
    'm-espresso-single': () => cup({ fill: '#3B2416' }),
    'm-espresso-double': () => cup({ fill: '#2E1B10', big: true }),
    'm-hot-chocolate': () => mug({ fill: '#5E3420', top: `<path d="M38 42c-2-8 8-12 14-8 4-6 16-6 18 1 8-2 12 6 9 9z" fill="#FFF8EE"/>${G.marsh(58, 34)}<g fill="#5E3420"><circle cx="48" cy="37" r="1"/><circle cx="70" cy="37" r="1"/></g>` }),
    'm-masala-chai': () => tulip({ fill: '#C99263', side: `${G.cinnamon(92, 96, .8, 20)}${G.anise(26, 98, .8)}` }),
    'm-saffron-tea': () => tulip({ fill: '#E9A21E', side: G.saffron(24, 98, 1.2) }),
    'm-herbal-1': () => tulip({ fill: '#D9853A', side: `${G.cinnamon(92, 97, .8, 15)}${G.orange(26, 98, .85)}` }),
    'm-herbal-calm': () => tulip({ fill: '#C9B26A', side: G.lavender(26, 92, 1.1) }),
    'm-tea-3': () => tulip({ fill: '#B3203A', side: G.hibiscus(26, 96, 1) }),
    'm-green-tea': () => tulip({ fill: '#C9C46A', side: `${G.leaf(24, 98, 1, -30)}${G.leaf(34, 100, .8, 30)}` }),
    'm-black-tea': () => tulip({ fill: '#9C2F1C', side: G.sugar(26, 98, 1) }),
  };
  // Items added later fall back to a drawing for their category.
  const BY_CAT = {
    shakes: m => shake({ fill: m.color || '#E8D3B0' }), mocktails: m => tumbler({ fill: m.color || '#B9E07A' }), energy: m => shake({ fill: m.color || '#F0DFA0' }),
    smoothies: m => smoothie({ fill: m.color || '#EE7D5C' }), pancakes: () => pancakes({ syrup: '#E7A325' }), waffles: () => waffle({ syrup: '#4A2A1A' }),
    crepe: () => crepe({}), hot: m => cup({ fill: m.color || '#3B2416' }), tea: m => tulip({ fill: m.color || '#9C2F1C' }),
  };
  const ok = c => (/^#[0-9a-fA-F]{6}$/.test(c || '') ? c : '');
  root.SensoIllus = {
    has: id => !!ITEMS[id],
    draw: m => { uid++; const f = ITEMS[m.id] || BY_CAT[m.cat] || (x => tumbler({ fill: ok(x.color) || '#C9A27E' })); return f({ ...m, color: ok(m.color) }); },
  };
})(typeof window !== 'undefined' ? window : globalThis);
