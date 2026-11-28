/* Receipt designs and the receipt editor's data.
   A receipt is a list of parts ("blocks") the owner can show, hide, move and
   restyle; a design ("preset") decides the fonts, ornaments and dividers.
   Everything prints in black, for thermal receipt printers. */
(function (root) {
  'use strict';

  const PRESETS = {
    simple: { body: 'Vazirmatn', display: 'Vazirmatn', latin: 'Vazirmatn', divider: 'dashed', items: 'plain', name: ['Simple', 'ساده'] },
    classic: { body: 'Markazi Text', display: 'Markazi Text', latin: 'Playfair Display', divider: 'double', items: 'lead', frame: true, name: ['Classic frame', 'قاب کلاسیک'] },
    nastaliq: { body: 'Vazirmatn', display: 'Noto Nastaliq Urdu', latin: 'Cormorant Garamond', divider: 'star', items: 'ring', name: ['Nastaliq arch', 'محراب نستعلیق'] },
    noir: { body: 'Vazirmatn', display: 'Lalezar', latin: 'Inter Tight', divider: 'line', items: 'badge', name: ['Modern noir', 'مدرن مشکی'] },
    deco: { body: 'Reem Kufi', display: 'Reem Kufi', latin: 'Poiret One', divider: 'zigzag', items: 'times', name: ['Art deco', 'آرت دکو'] },
    seal: { body: 'Vazirmatn', display: 'Aref Ruqaa', latin: 'DM Serif Display', divider: 'dashed', items: 'cols', name: ['Boutique seal', 'مهر بوتیک'] },
  };
  const FONTS = [
    ['Vazirmatn', 'وزیر', 'fa'], ['Lalezar', 'لاله‌زار', 'fa'], ['Markazi Text', 'مرکزی', 'fa'], ['Noto Nastaliq Urdu', 'نستعلیق', 'fa'],
    ['Reem Kufi', 'کوفی', 'fa'], ['Aref Ruqaa', 'رقعه', 'fa'],
    ['Playfair Display', 'Playfair', 'en'], ['Cormorant Garamond', 'Cormorant', 'en'], ['DM Serif Display', 'DM Serif', 'en'],
    ['Poiret One', 'Poiret', 'en'], ['Inter Tight', 'Inter Tight', 'en'],
  ];
  const DIVIDERS = ['line', 'double', 'dashed', 'dotted', 'ornament', 'star', 'zigzag', 'scissors'];
  // Parts every receipt has, in their usual order. Custom ones: text, divider, spacer, image.
  const BASE = ['logo', 'tagline', 'contact', 'address', 'divider', 'order', 'customer', 'divider', 'items', 'divider', 'totals', 'payment', 'loyalty', 'note', 'divider', 'footer'];
  const CUSTOM = ['text', 'divider', 'spacer', 'image'];

  let seq = 0;
  const bid = () => 'b' + Date.now().toString(36) + (seq++).toString(36);
  const block = (type, extra) => ({ id: bid(), type, on: true, align: '', size: 1, font: '', bold: false, ...(type === 'items' ? { en: true, unit: true } : {}), ...extra });
  const defaults = preset => ({ v: 1, logo: true, preset: preset || 'noir', base: 12.5, lh: 1.5, body: '', display: '', latin: '', lang: 'both', blocks: BASE.map(type => block(type)) });
  /** The receipt settings, filled in where missing. */
  function get(settings) {
    const r = settings && settings.receipt;
    if (!r || !Array.isArray(r.blocks) || !r.blocks.length) return defaults(r && r.preset);
    return { ...defaults(r.preset), ...r, blocks: r.blocks.filter(b => b && b.type).map(b => ({ align: '', size: 1, font: '', bold: false, on: true, ...b })) };
  }

  const L = {
    order: ['Order', 'سفارش'], table: ['Table', 'میز'], dine: ['Dine in', 'داخل کافه'], take: ['Takeaway', 'بیرون‌بر'], delivery: ['Delivery', 'تحویل'],
    date: ['Date', 'تاریخ'], time: ['Time', 'ساعت'], customer: ['Customer', 'مشتری'], subtotal: ['Subtotal', 'جمع'], discount: ['Discount', 'تخفیف'],
    points_disc: ['Points', 'امتیاز'], tax: ['Tax', 'مالیات'], total: ['Total', 'جمع کل'], pay: ['Paid by', 'پرداخت'], received: ['Received', 'دریافت'],
    change: ['Change', 'باقی'], points: ['Points', 'امتیاز'], owes: ['Owes', 'قرض'], note: ['Note', 'یادداشت'], void: ['VOID', 'باطل'], credit: ['Credit', 'قرض'],
    thanks_fa: ['Thank you', 'نوش جان'], without: ['no', 'بدون'], each_disc: ['discount', 'تخفیف'],
  };

  const svgs = {
    ornament: w => `<svg class="rs" width="${w}" height="12" viewBox="0 0 150 12" aria-hidden="true"><path d="M0 6h58M92 6h58" stroke="#000" stroke-width="1"/><path d="M75 0l6 6-6 6-6-6z" fill="#000"/><path d="M62 6l3-3 3 3-3 3zM82 6l3-3 3 3-3 3z" fill="#000"/></svg>`,
    star: () => `<svg class="rs" width="100%" height="14" viewBox="0 0 266 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7h112M154 7h112" stroke="#000" stroke-width="1"/><g transform="translate(133 7)" fill="none" stroke="#000" stroke-width="1"><rect x="-5" y="-5" width="10" height="10"/><rect x="-5" y="-5" width="10" height="10" transform="rotate(45)"/></g></svg>`,
    zigzag: () => `<svg class="rs" width="100%" height="9" viewBox="0 0 264 9" preserveAspectRatio="none" aria-hidden="true"><path d="${Array.from({ length: 27 }, (_, i) => `${i ? 'L' : 'M'}${i * 10} ${i % 2 ? 1 : 8}`).join('')}" fill="none" stroke="#000" stroke-width="1.2"/></svg>`,
    scissors: () => `<div class="rs-cut"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6L20 18M8.6 16.4L20 6"/></svg><span></span></div>`,
    arch: () => `<svg class="rs-arch" width="190" height="150" viewBox="0 0 210 166" aria-hidden="true"><path d="M8 166V82C8 46 52 26 80 16C92 12 100 7 105 0C110 7 118 12 130 16C158 26 202 46 202 82V166" fill="none" stroke="#000" stroke-width="2"/><path d="M18 166V85C18 54 58 35 84 26C95 22 101 17 105 11C109 17 115 22 126 26C152 35 192 54 192 85V166" fill="none" stroke="#000" stroke-width=".8"/><g transform="translate(105 52)" fill="none" stroke="#000" stroke-width="1.2"><rect x="-8" y="-8" width="16" height="16"/><rect x="-8" y="-8" width="16" height="16" transform="rotate(45)"/><circle r="2.6" fill="#000"/></g></svg>`,
    fan: () => `<svg class="rs" width="200" height="84" viewBox="0 0 220 92" aria-hidden="true"><g stroke="#000" stroke-width="1.3"><path d="M110 90L20 90M110 90L24 62M110 90L36 36M110 90L56 16M110 90L82 4M110 90L110 0M110 90L138 4M110 90L164 16M110 90L184 36M110 90L196 62M110 90L200 90"/></g><path d="M60 90a50 50 0 0 1 100 0" fill="#fff" stroke="#000" stroke-width="2"/><path d="M72 90a38 38 0 0 1 76 0" fill="none" stroke="#000"/><path d="M110 58l7 7-7 7-7-7z" fill="#000"/></svg>`,
  };
  const fam = f => `'${String(f).replace(/'/g, '')}', 'Vazirmatn', 'Segoe UI', Tahoma, sans-serif`;
  const sizeOf = b => Math.max(0.6, Math.min(2.4, +b.size || 1));

  /**
   * Builds the receipt HTML.
   * X: { settings, order, customer, esc, n (number → shop digits), money, day, time, payFa, payEn, paper }
   */
  function render(X) {
    const R = get(X.settings), P = PRESETS[R.preset] || PRESETS.simple, o = X.order, sh = X.settings.shop || {};
    const esc = X.esc, n = X.n;
    const fa = R.lang !== 'en', en = R.lang !== 'fa', rtl = fa;
    const l = k => (L[k] ? L[k][fa ? 1 : 0] : k);
    const lat = s => `<span class="lat" dir="ltr">${s}</span>`;
    const name = esc(sh.name || ''), nameFa = esc(sh.fa || '');
    const uid = 'r' + Math.random().toString(36).slice(2, 8);
    const svc = l(o.service === 'take' ? 'take' : o.service === 'delivery' ? 'delivery' : 'dine');
    const cust = X.customer;
    const row = (a, b, cls) => `<div class="r${cls ? ' ' + cls : ''}"><span>${a}</span><span>${b}</span></div>`;
    const pay = o.pay === 'credit' ? l('credit') : fa ? X.payFa(o.pay) : X.payEn(o.pay);

    const B = {
      logo() {
        const faLine = fa && nameFa ? `<div class="nm-fa d">${nameFa}</div>` : '';
        const enLine = en && name ? `<div class="nm-en">${lat(name)}</div>` : '';
        const mark = esc((sh.fa || sh.name || 'S').trim().charAt(0));
        const logo = R.logo === false ? '' : `<img class="brand-img" src="img/logo-${R.preset === 'noir' ? 'white' : 'black'}.png" alt="">`;
        switch (R.preset) {
          case 'classic': return `${svgs.ornament(150)}${logo}${enLine}${logo ? '' : faLine}${svgs.ornament(150)}`;
          case 'nastaliq': return `<div class="arch">${svgs.arch()}<div class="arch-in">${logo || faLine}${enLine}</div></div>`;
          case 'noir': return `<div class="inv noir-head">${logo || `<div class="rmark d">${mark}</div>`}${enLine}${logo ? '' : faLine}</div>`;
          case 'deco': return `${svgs.fan()}${logo || faLine}${enLine}`;
          case 'seal': {
            const ring = `${(sh.name || 'SENSO').toUpperCase()} ✦ `.repeat(3);
            return `<div class="seal-row"><div class="seal-names">${logo || faLine}${enLine}</div><svg class="seal" width="104" height="104" viewBox="0 0 112 112" aria-hidden="true"><defs><path id="${uid}" d="M56 56m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0"/></defs><circle cx="56" cy="56" r="53" fill="none" stroke="#000" stroke-width="2.5"/><circle cx="56" cy="56" r="48" fill="none" stroke="#000" stroke-width=".8"/><circle cx="56" cy="56" r="30" fill="none" stroke="#000" stroke-width="1.2"/><text font-size="10.5" letter-spacing="1.6" fill="#000" direction="ltr" style="font-family:var(--rl);direction:ltr;unicode-bidi:embed"><textPath href="#${uid}" textLength="246">${esc(ring)}</textPath></text><text x="56" y="67" text-anchor="middle" font-size="32" fill="#000" style="font-family:var(--rd)">${mark}</text></svg></div>`;
          }
          default: return `${logo}${enLine}${logo ? '' : faLine}`;
        }
      },
      tagline: () => (sh.tagline ? `<div class="tag">${esc(sh.tagline)}</div>` : ''),
      contact: () => (sh.phone || sh.insta ? `<div class="sm" dir="ltr">${[sh.phone, sh.insta].filter(Boolean).map(esc).join(' · ')}</div>` : ''),
      address: () => (sh.address ? `<div class="sm">${esc(sh.address)}</div>` : ''),
      order() {
        const no = n(o.no), table = o.table ? esc(String(o.table).replace(/^\s*(میز|table)\s*/i, '')) : '';
        const v = o.status === 'void' ? `<div class="void">${L.void[0]} · ${L.void[1]}</div>` : '';
        if (R.preset === 'noir' || R.preset === 'nastaliq') {
          const cells = [[l('order'), no], [l('table'), table || svc], [l('date'), `<span class="sm">${X.day}</span>`], [l('time'), X.time]];
          return `<div class="boxes">${cells.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>${table ? `<div class="sm c">${svc}</div>` : ''}${v}`;
        }
        return `${row(`<b>${l('order')} ${no}</b>`, [table && `${l('table')} ${table}`, svc].filter(Boolean).join(' · '))}${row(X.day, X.time, 'sm')}${v}`;
      },
      customer: () => (cust ? row(l('customer'), esc(cust.name)) : ''),
      items(b) {
        return `<div class="items v-${P.items}">${o.items.map(i => {
          const nm = fa ? esc(i.fa || i.en) : esc(i.en || i.fa);
          const sub = en && fa && b.en && i.en ? lat(esc(i.en)) : '';
          const each = b.unit ? `${n(i.qty)} × ${n(i.price)}` : '';
          const amt = n(i.qty * (i.price - (i.ld || 0)));
          const optParts = [...(i.ex || []).map(x => '+ ' + esc(fa ? x.fa || x.en : x.en || x.fa)), ...(i.rm || []).map(r => `${l('without')} ${esc(fa ? r.fa : r.en)}`)];
          if (i.ld) optParts.push(`${l('each_disc')} −${n(i.ld)}`);
          const opt = optParts.length ? `<div class="sm opt">${optParts.join(' · ')}</div>` : '';
          switch (P.items) {
            case 'lead': return `<div class="it"><div class="r1 d"><span>${nm}</span><i class="lead"></i><span class="amt">${amt}</span></div>${sub || each ? `<div class="r sm">${sub || '<span></span>'}<span>${each}</span></div>` : ''}${opt}</div>`;
            case 'badge': case 'ring': return `<div class="it g"><span class="q">${n(i.qty)}</span><div><div class="nm">${nm}</div>${sub || (b.unit ? `<div class="sm">${n(i.price)}</div>` : '')}${opt}</div><span class="amt">${amt}</span></div>`;
            case 'times': return `<div class="it"><div class="r"><span class="nm">${nm} <small>× ${n(i.qty)}</small></span><span class="amt">${amt}</span></div>${sub ? `<div class="sm">${sub}</div>` : ''}${opt}</div>`;
            case 'cols': return `<div class="it c3"><div><div class="nm">${nm}</div>${sub ? `<div class="sm">${sub}</div>` : ''}${opt}</div><span class="sm">× ${n(i.qty)}</span><span class="amt">${amt}</span></div>`;
            default: return `<div class="it"><div class="r"><span class="nm">${nm}</span><span>${amt}</span></div>${sub || each ? `<div class="r sm">${sub || '<span></span>'}<span>${each}</span></div>` : ''}${opt}</div>`;
          }
        }).join('')}</div>`;
      },
      totals() {
        const lines = (o.discount || o.itemDisc || o.pointsValue || o.tax ? row(l('subtotal'), n(o.sub)) : '') + (o.itemDisc ? row(l('each_disc'), '−' + n(o.itemDisc)) : '') + (o.discount ? row(l('discount'), '−' + n(o.discount)) : '')
          + (o.pointsValue ? row(l('points_disc'), '−' + n(o.pointsValue)) : '') + (o.tax ? row(l('tax'), n(o.tax)) : '');
        return `${lines}<div class="tot"><span class="d">${l('total')}</span><b>${X.money(o.total)}</b></div>`;
      },
      payment: () => `${row(l('pay'), esc(pay), 'sm')}${o.received ? row(`${l('received')} ${n(o.received)}`, `${l('change')} ${n(o.change)}`, 'sm') : ''}`,
      loyalty: () => (cust && (o.pointsEarned || cust.balance > 0) ? `${o.pointsEarned || cust.points ? row(l('points'), `+${n(o.pointsEarned || 0)} → ${n(cust.points || 0)}`, 'sm') : ''}${cust.balance > 0 ? row(l('owes'), X.money(cust.balance), 'sm') : ''}` : ''),
      note: () => (o.note ? `<div class="sm">${l('note')}: ${esc(o.note)}</div>` : ''),
      footer: () => {
        const f = sh.footer ? `<div class="foot">${esc(sh.footer)}</div>` : '';
        if (R.preset === 'seal') return `${svgs.scissors()}<div class="foot-big d">${fa ? L.thanks_fa[1] : L.thanks_fa[0]}</div>${f}`;
        if (R.preset === 'nastaliq') return `<div class="foot-big d">${fa ? L.thanks_fa[1] : L.thanks_fa[0]}</div>${f}`;
        if (R.preset === 'classic') return `${svgs.ornament(70)}${f}`;
        return f;
      },
      text: b => (b.text ? `<div class="txt">${esc(b.text)}</div>` : ''),
      divider: b => {
        const s = b.style || P.divider;
        if (s === 'ornament') return svgs.ornament(150);
        if (s === 'star' || s === 'zigzag' || s === 'scissors') return svgs[s]();
        return `<div class="ln ln-${DIVIDERS.includes(s) ? s : 'dashed'}"></div>`;
      },
      spacer: b => `<div style="height:${Math.max(2, Math.min(80, +b.h || 12))}px"></div>`,
      image: b => (b.img && /^data:image\//.test(b.img) ? `<img class="logo-img" src="${esc(b.img)}" alt="" style="width:${Math.max(10, Math.min(100, +b.w || 50))}%">` : ''),
    };

    const html = get(X.settings).blocks.filter(b => b.on !== false && B[b.type]).map(b => {
      const inner = B[b.type](b);
      if (!inner) return '';
      const st = [];
      if (b.align) st.push(`text-align:${b.align === 'center' ? 'center' : b.align === 'end' ? 'end' : 'start'}`);
      if (sizeOf(b) !== 1) st.push(`font-size:${sizeOf(b)}em`);
      if (b.font) st.push(`font-family:${fam(b.font)}`);
      if (b.bold) st.push('font-weight:800');
      return `<div class="rb rb-${b.type}${b.align ? ' al-' + b.align : ''}"${st.length ? ` style="${st.join(';')}"` : ''}>${inner}</div>`;
    }).join('');
    const vars = `--pw:${X.paper || 80}mm;--rf:${fam(R.body || P.body)};--rd:${fam(R.display || P.display)};--rl:${fam(R.latin || P.latin)};font-size:${Math.max(9, Math.min(18, +R.base || 12.5))}px;line-height:${Math.max(1.1, Math.min(2.2, +R.lh || 1.5))}`;
    return `<div class="rc p-${esc(R.preset)}${P.frame ? ' framed' : ''}" dir="${rtl ? 'rtl' : 'ltr'}" style="${vars}"><div class="rc-in">${html}</div></div>`;
  }

  root.SensoReceipt = { PRESETS, FONTS, DIVIDERS, BASE, CUSTOM, defaults, get, block, render };
  if (typeof module !== 'undefined') module.exports = root.SensoReceipt;
})(typeof window !== 'undefined' ? window : globalThis);
