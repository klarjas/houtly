/* Houtly signboard storefront (2026-12-21): header category menu, «ស្កុតទើបមកដល់ថ្មី», «សាកបិត»,
   category tiles, shop map and the product «សាកមើល Demo» drawer.
   Loaded after app.js and reuses its session, state, api, icons and translations. No backend calls of its own. */
(() => {
  const $id = id => document.getElementById(id);
  const T = value => marketplaceUiText(value);
  const CATEGORY = 'computer_accessories';
  const subs = () => getMarketplaceSubcategories(CATEGORY);
  const subValue = slug => subs().find(item => item.slug === slug)?.value || '';
  const FILMS = 'phone-screen-protectors', SKINS = 'computer-skins-wraps';

  /* ---------- 1. Perspective drawing ---------- */
  // Maps flat W x H artwork onto four corners (top-left, top-right, bottom-right, bottom-left).
  const lensOf = (W, H, [a, b, c, d]) => {
    const dx = b[0] - c[0], ex = d[0] - c[0], sx = a[0] - b[0] + c[0] - d[0];
    const dy = b[1] - c[1], ey = d[1] - c[1], sy = a[1] - b[1] + c[1] - d[1];
    const q = dx * ey - ex * dy, g = (sx * ey - ex * sy) / q, h = (dx * sy - sx * dy) / q;
    const A = b[0] - a[0] + g * b[0], B = d[0] - a[0] + h * d[0], C = a[0];
    const D = b[1] - a[1] + g * b[1], E = d[1] - a[1] + h * d[1], F = a[1];
    return {
      to: (x, y) => { const u = x / W, v = y / H, w = g * u + h * v + 1; return [(A * u + B * v + C) / w, (D * u + E * v + F) / w]; },
      // Picture point -> flat artwork, both as 0..1.
      from: (X, Y) => {
        const w = (D * h - E * g) * X + (B * g - A * h) * Y + A * E - B * D;
        return [((E - F * h) * X + (C * h - B) * Y + B * F - C * E) / w, ((F * g - D) * X + (A - C * g) * Y + C * D - A * F) / w];
      }
    };
  };
  const FLAT = { to: (x, y) => [x, y], from: null };
  const path = (points, lens, open) => 'M' + points.map(([x, y]) => lens.to(x, y).map(n => n.toFixed(1)).join(' ')).join('L') + (open ? '' : 'z');
  const quad = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const ring = (x, y, r, n = 10) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n)]);
  const roundRect = (w, h, r) => [[w - r, r, -90], [w - r, h - r, 0], [r, h - r, 90], [r, r, 180]].flatMap(([x, y, start]) =>
    [0, 22.5, 45, 67.5, 90].map(step => { const t = (start + step) * Math.PI / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)]; }));

  // The four directions: corners of the lid, corners of the keyboard base, and where the lid's thin edge shows.
  const VIEWS = {
    left: { lid: [[124, 20], [401, 20], [430, 210], [171, 300]], deck: [[171, 300], [430, 210], [280, 155], [90, 216]], x: -.8, y: -.1, label: 'បញ្ឆិតឆ្វេង' },
    back: { lid: [[96, 24], [424, 24], [440, 272], [80, 272]], deck: [[80, 272], [440, 272], [420, 262], [100, 262]], x: 0, y: -.45, label: 'ពីក្រោយត្រង់' },
    right: { lid: [[119, 20], [396, 20], [349, 300], [90, 210]], deck: [[90, 210], [349, 300], [430, 216], [240, 155]], x: .8, y: -.1, label: 'បញ្ឆិតស្តាំ' },
    top: { lid: [[112, 44], [408, 44], [456, 284], [64, 284]], x: 0, y: 0, shut: true, label: 'បិទ មើលពីលើ' }
  };
  Object.values(VIEWS).forEach(view => {
    const lid = view.lid;
    view.lid = lensOf(380, 250, lid);
    view.deck = lensOf(380, 250, view.deck || lid);
    view.plate = path(roundRect(380, 250, 17), view.lid);
    view.floor = path(roundRect(380, 250, 17), view.deck);
  });

  // Houtly badge (joined H and L, crown, laurel) redrawn from the shop sign. Units: -50..50 around the centre.
  // The same artwork is in icons/houtly-badge.svg; here it is drawn through a lens so it lies on the lid.
  const HL = [[-23.3, -18.7], [-6.6, -18.7], [-6.6, -15.5], [-11.5, -15.5], [-11.5, -3.5], [2.4, -3.5], [2.4, -15.5], [-.7, -15.5], [-.7, -18.7], [15.8, -18.7], [15.8, -15.5], [10.9, -15.5], [10.9, 14], [19.5, 14], [23.2, 7.9], [25.4, 7.9], [25.4, 17.7], [-2, 17.7], [-2, 14.5], [2.4, 14.5], [2.4, .9], [-11.5, .9], [-11.5, 14.5], [-6.9, 14.5], [-6.9, 17.7], [-23.6, 17.7], [-23.6, 14.5], [-19.5, 14.5], [-19.5, -15.5], [-23.3, -15.5]];
  const CROWN = [[1.2, -20.4], [-.2, -26.6], [4.4, -23.6], [7.9, -28.8], [11.4, -23.6], [16, -26.6], [14.6, -20.4]];
  const leaf = (angle, side, tilt) => {
    const b = angle * Math.PI / 180, x = 40 * Math.cos(b), y = 40 * Math.sin(b), q = b - side * Math.PI / 2 + side * tilt, c = Math.cos(q), n = Math.sin(q);
    return Array.from({ length: 16 }, (_, i) => { const t = i < 8 ? i / 7 : (15 - i) / 7, w = (i < 8 ? 1 : -1) * 3.7 * Math.sin(Math.PI * t ** .75), l = 20.5 * t; return [x + l * c - w * n, y + l * n + w * c]; });
  };
  const WREATH = [1, -1].flatMap(d => Array.from({ length: 8 }, (_, i) => 64 - i * 18.7).flatMap(a => { const g = d > 0 ? a : 180 - a; return [leaf(g, d, .2), leaf(g, d, -.42)]; }));
  const badge = (lens, cx, cy, k) => {
    const p = list => path(list.map(([x, y]) => [cx + x * k, cy + y * k]), lens), disc = ring(cx, cy, 48.5 * k, 96);
    return `<path d="${path(disc.map(([x, y]) => [x + 2.4 * k, y + 2.6 * k]), lens)}" fill="#252c8e"/><path d="${path(disc, lens)}" fill="#f6f5fc"/><path d="${WREATH.map(p).join('')}" fill="url(#hsBronze)" stroke="#f6f5fc" stroke-width="${(.9 * k).toFixed(2)}"/><path d="${p(HL)}${p(CROWN)}" fill="url(#hsBronze)"/>`;
  };

  // Sample patterns for «សាកបិត». Real skins join the list when a product carries a flat pattern image (skin_pattern_url).
  const run = (length, step, draw) => Array.from({ length: Math.ceil(length / step) + 1 }, (_, i) => draw(i * step)).join('');
  const wavy = (lens, y, amp, period) => path(Array.from({ length: 96 }, (_, i) => [i * 4, y + amp * Math.sin(i * 4 / period * 2 * Math.PI)]), lens, true);
  const SAMPLE = {
    krama: { label: 'ក្រមា', draw: (l, plate) => `<path d="${plate}" fill="#fff"/><path d="${run(380, 28, x => path(quad(x, 0, 14, 250), l))}" fill="#d93616" fill-opacity=".55"/><path d="${run(250, 28, y => path(quad(0, y, 380, 14), l))}" fill="#d93616" fill-opacity=".55"/>` },
    carbon: { label: 'កាបូន', draw: (l, plate) => `<path d="${plate}" fill="#30343f"/><path d="${run(380, 14, x => run(250, 14, y => path(quad(x, y, 7, 7), l) + path(quad(x + 7, y + 7, 7, 7), l)))}" fill="#4a5060"/>` },
    dots: { label: 'អុចៗ', draw: (l, plate) => `<path d="${plate}" fill="#252c8e"/><path d="${run(380, 30, x => run(250, 30, y => path(ring(x + 8, y + 8, 4.6), l)))}" fill="#f7a8c8"/><path d="${run(380, 30, x => run(250, 30, y => path(ring(x + 23, y + 23, 4.6), l)))}" fill="#fff"/>` },
    wave: { label: 'រលក', draw: (l, plate) => `<path d="${plate}" fill="#e94b91"/><path d="${run(250, 22, y => wavy(l, y + 8, 6, 44))}" fill="none" stroke="#ffd6e6" stroke-width="4.5"/>` },
    wood: { label: 'ឈើ', draw: (l, plate) => `<path d="${plate}" fill="#b98156"/><path d="${run(250, 24, y => wavy(l, y + 4, 3, 120) + wavy(l, y + 14, -4, 95))}" fill="none" stroke="#95603a" stroke-width="1.8"/>` }
  };
  const drawn = {};      // pattern + direction -> finished artwork
  const patterns = {};   // product id -> { name, flat, left, back, right, top }
  const skinArt = (key, name) => drawn[key + ':' + name] ??= patterns[key]
    ? `<g clip-path="url(#hsCut-${name})"><image href="${patterns[key][name]}" width="520" height="340"/></g>`
    : `<g clip-path="url(#hsCut-${name})">${SAMPLE[key].draw(VIEWS[name].lid, VIEWS[name].plate)}</g>`;

  const layer = (d, fill, x, y, extra = '') => `<path d="${d}" transform="translate(${x} ${y})" fill="${fill}" ${extra}/>`;
  const down = n => Array.from({ length: n }, (_, i) => n - i);
  const laptop = (cover, name = 'right') => {
    const { lid, deck, plate, floor, x, y, shut } = VIEWS[name], thick = shut ? 15 : 11;
    return layer(floor, '#1d2140', x < 0 ? 2 : x > 0 ? -2 : 0, 24, 'opacity=".36" filter="url(#hsSoft)"')
      + down(thick).map(d => layer(floor, shut && d === 6 ? '#3a3f50' : d > thick - 2 ? '#747a8d' : 'url(#hsSide)', 0, d)).join('')
      + (shut ? '' : `<path d="${floor}" fill="url(#hsMetal)"/><path d="${path(quad(17, 28, 350, 128), deck)}" fill="#1e2230"/><path d="${[0, 1, 2, 3, 4, 5].map(a => Array.from({ length: 14 }, (_, b) => path(quad(20 + b * 24.8, 31 + a * 21, 21, 17.5), deck)).join('')).join('')}" fill="#3f4558"/>`
        + down(7).map(d => layer(plate, d > 5 ? '#23283a' : '#bfc4d2', d * x, d * y)).join('') + `<path d="${path(quad(70, 246, 240, 10), lid)}" fill="#23283a"/>`)
      + `<path d="${plate}" fill="url(#hsMetal)"/>${cover}<path d="${plate}" fill="url(#hsSheen)" pointer-events="none"/><path d="${plate}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/>`;
  };
  const defsSvg = () => `<svg width="0" height="0" class="hs-defs" aria-hidden="true"><defs>
    <linearGradient id="hsMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f4f8"/><stop offset=".5" stop-color="#cfd3de"/><stop offset="1" stop-color="#e3e6ee"/></linearGradient>
    <linearGradient id="hsSide" x1="0" x2="1"><stop offset="0" stop-color="#8d93a5"/><stop offset=".12" stop-color="#d5d9e3"/><stop offset=".6" stop-color="#b3b8c7"/><stop offset="1" stop-color="#8a90a2"/></linearGradient>
    <linearGradient id="hsSheen" x1="0" y1="0" x2="1" y2=".8"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".34" stop-color="#fff" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset=".56" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
    <linearGradient id="hsBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c4350"/><stop offset=".5" stop-color="#8d6656"/><stop offset="1" stop-color="#514350"/></linearGradient>
    <filter id="hsSoft" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="9"/></filter>
    ${Object.keys(VIEWS).map(name => `<clipPath id="hsCut-${name}"><path d="${VIEWS[name].plate}"/></clipPath>`).join('')}</defs></svg>`;

  // One flat pattern image -> the skin seen from all four directions. The photo proxy is same-origin, so the canvas stays readable.
  async function loadPattern(product) {
    const key = String(product.id);
    if (patterns[key]) return key;
    const img = new Image();
    img.decoding = 'async';
    img.src = product.skin_pattern_url;
    await img.decode();
    const flat = document.createElement('canvas');
    flat.width = 760; flat.height = 500;
    const scale = Math.max(760 / img.naturalWidth, 500 / img.naturalHeight), c = flat.getContext('2d', { willReadFrequently: true });
    c.imageSmoothingQuality = 'high';
    c.drawImage(img, (760 - img.naturalWidth * scale) / 2, (500 - img.naturalHeight * scale) / 2, img.naturalWidth * scale, img.naturalHeight * scale);
    const source = new Uint32Array(c.getImageData(0, 0, 760, 500).data.buffer), result = { name: product.title || '', flat: flat.toDataURL('image/jpeg', .88) };
    for (const name of Object.keys(VIEWS)) {
      const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
      canvas.width = 1040; canvas.height = 680;
      const data = ctx.createImageData(1040, 680), out = new Uint32Array(data.data.buffer), { from } = VIEWS[name].lid;
      for (let y = 0, i = 0; y < 680; y++) for (let x = 0; x < 1040; x++, i++) {
        const [u, v] = from(x / 2, y / 2);
        if (u > -.02 && u < 1.02 && v > -.02 && v < 1.02) out[i] = source[Math.max(0, Math.min(499, v * 500 | 0)) * 760 + Math.max(0, Math.min(759, u * 760 | 0))];
      }
      ctx.putImageData(data, 0, 0);
      result[name] = canvas.toDataURL('image/webp', .9);
    }
    patterns[key] = result;
    return key;
  }
  const hasPattern = product => Boolean(product?.skin_pattern_url);

  /* ---------- 2. Small drawings for the category tiles ---------- */
  const screen = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f7a8c8"/><circle cx="${x + w * .72}" cy="${y + h * .34}" r="${w * .17}" fill="#fff1d6"/><path fill="#e94b91" d="M${x} ${y + h * .62}q${w * .25}-${h * .16} ${w * .5} 0t${w * .5}-${h * .04}V${y + h}H${x}z"/><path fill="#252c8e" d="M${x} ${y + h * .8}q${w * .3}-${h * .12} ${w * .6} 0t${w * .4}-${h * .02}V${y + h}H${x}z"/>`;
  const film = (key, x, y, w, h) => key === 'clear'
    ? `<path fill="#fff" fill-opacity=".42" d="M${x + w * .15} ${y}h${w * .25}L${x} ${y + h * .6}v-${h * .3}zM${x + w * .6} ${y}h${w * .1}L${x} ${y + h}v-${h * .14}z"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${key === 'matte' ? '#fff' : '#12152e'}" fill-opacity="${key === 'matte' ? .4 : .72}"/>`;
  const TILE_ART = {
    [FILMS]: () => `<rect x="54" y="14" width="92" height="172" rx="14" fill="#2b2f45"/>${screen(60, 22, 80, 156)}<g transform="translate(16 -8)">${film('clear', 60, 22, 80, 156)}<rect x="60" y="22" width="80" height="156" rx="4" fill="none" stroke="#e94b91" stroke-width="2"/></g>`,
    [SKINS]: () => `<g transform="translate(-31 18) scale(.5)">${laptop(skinArt('krama', 'right'))}</g>`,
    'phone-accessories': () => '<rect x="56" y="16" width="88" height="168" rx="20" fill="#e94b91"/><rect x="66" y="28" width="38" height="42" rx="11" fill="#2b2f45"/><circle cx="78" cy="41" r="6" fill="#d9dbe8"/><circle cx="92" cy="56" r="6" fill="#d9dbe8"/>',
    'laptop-bags': () => '<path d="M74 62V46q0-12 12-12h28q12 0 12 12v16" fill="none" stroke="var(--theme-heading)" stroke-width="7"/><rect x="24" y="60" width="152" height="108" rx="14" fill="#252c8e"/><path d="M24 92h152" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><rect x="86" y="84" width="28" height="18" rx="4" fill="#f7a8c8"/>',
    keyboards: () => `<rect x="12" y="62" width="176" height="78" rx="10" fill="var(--hs-device)"/>${[0, 1, 2].map(r => Array.from({ length: 9 }, (_, i) => `<rect x="${21 + i * 17.8}" y="${71 + r * 16}" width="14" height="12" rx="3" fill="${i === 8 && r === 1 ? '#d93616' : '#fff'}"/>`).join('')).join('')}<rect x="57" y="119" width="86" height="12" rx="3" fill="#fff"/>`,
    'computer-mice': () => '<rect x="58" y="30" width="84" height="140" rx="42" fill="#e94b91"/><path d="M58 84h84M100 30v54" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><rect x="94" y="48" width="12" height="26" rx="6" fill="#fff"/>',
    chargers: () => '<path d="M78 34v26M122 34v26" stroke="var(--theme-muted)" stroke-width="9" stroke-linecap="round"/><rect x="50" y="56" width="100" height="104" rx="16" fill="#252c8e"/><path d="m106 74-18 24h12l-6 18 20-26h-12z" fill="#ffd6e6"/><rect x="84" y="126" width="32" height="12" rx="6" fill="#fff"/>',
    'cables-adapters': () => '<path d="M52 60c0 90 60-20 60 50s-64 60-64 20 100-40 100-70" fill="none" stroke="#d93616" stroke-width="9"/><rect x="40" y="26" width="24" height="38" rx="6" fill="var(--hs-device)"/><rect x="136" y="26" width="24" height="38" rx="6" fill="var(--hs-device)"/><path d="M46 14h12v12H46zM142 14h12v12h-12z" fill="var(--theme-muted)"/>',
    webcams: () => '<rect x="26" y="52" width="148" height="62" rx="31" fill="#252c8e"/><circle cx="100" cy="83" r="23" fill="#fff"/><circle cx="100" cy="83" r="13" fill="#2b2f45"/><circle cx="148" cy="83" r="4" fill="#ff8a73"/><path d="M84 114h32l8 40H76z" fill="var(--hs-device)"/>',
    'headphones-speakers': () => '<path d="M44 116V96a56 56 0 0 1 112 0v20" fill="none" stroke="var(--hs-device)" stroke-width="12"/><rect x="28" y="100" width="34" height="62" rx="15" fill="#e94b91"/><rect x="138" y="100" width="34" height="62" rx="15" fill="#e94b91"/>',
    'other-accessories': () => '<path d="m30 92 126-38 8 14L40 108z" fill="#d93616"/><path d="m62 96 62 66M124 78 70 162M44 166h112" fill="none" stroke="var(--theme-muted)" stroke-width="10" stroke-linecap="round"/>'
  };
  const tileArt = slug => `<svg viewBox="0 0 200 200" aria-hidden="true">${(TILE_ART[slug] || TILE_ART['other-accessories'])()}</svg>`;
  const goTo = value => `data-home-category data-category="${CATEGORY}" data-home-subcategory="${esc(value)}"`;

  /* ---------- 3. Header: «ប្រភេទ» menu ---------- */
  function renderCategoryMenu() {
    const menu = $id('hsCategoryMenu');
    if (!menu) return;
    menu.innerHTML = `<button type="button" ${goTo('all')}><span class="hs-menu-all" aria-hidden="true">${ic('grid', 22)}</span><span>${esc(T('ទំនិញទាំងអស់'))}</span></button>`
      + subs().map(item => `<button type="button" ${goTo(item.value)}>${tileArt(item.slug)}<span>${esc(T(item.label))}</span></button>`).join('');
  }
  function toggleCategoryMenu(open) {
    $id('hsCategoryMenu')?.classList.toggle('is-open', open);
    $id('hsCategoryBtn')?.setAttribute('aria-expanded', String(open));
  }
  function bindCategoryMenu() {
    const button = $id('hsCategoryBtn'), menu = $id('hsCategoryMenu');
    if (!button || !menu) return;
    button.addEventListener('click', () => toggleCategoryMenu(!menu.classList.contains('is-open')));
    menu.addEventListener('click', event => { if (event.target.closest('button')) toggleCategoryMenu(false); });
    document.addEventListener('click', event => { if (!event.target.closest('.hs-cat')) toggleCategoryMenu(false); });
    button.parentElement.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) { toggleCategoryMenu(false); button.focus(); return; }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      toggleCategoryMenu(true);
      const items = [...menu.querySelectorAll('button')], at = items.indexOf(document.activeElement);
      items[(at + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
    });
  }

  /* ---------- 4. Home: «ស្កុតទើបមកដល់ថ្មី» ---------- */
  let newest = null;     // null = still loading
  const firstPhoto = product => (product.product_images || []).filter(item => item.image_url).sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))[0]?.image_url || '';
  function newTile(product, index) {
    const price = product.display_price ?? product.price, off = discountPercent(product.original_price, price), photo = firstPhoto(product);
    return `<article class="hs-new-item"><button type="button" class="hs-new-open" data-home-product="${esc(product.id)}"><span class="hs-photo">${photo ? `<img src="${esc(photo)}" alt="" loading="${index ? 'lazy' : 'eager'}" decoding="async">` : ic('image', 30)}</span><b data-user-content>${esc(product.title)}</b></button>
      <small>${timeAgoKm(product.created_at)}</small><div class="hs-new-foot"><span class="hs-price${off ? ' is-off' : ''}">${money(price)}${off ? `<s>${money(product.original_price)}</s>` : ''}</span>${hasPattern(product) ? `<button type="button" class="hs-link" data-hs-try="${esc(product.id)}">${esc(T('សាកបិត'))}</button>` : ''}</div></article>`;
  }
  function renderNewest() {
    const list = $id('hsNewList');
    if (!list) return;
    const onlySkins = newest === null || newest.skins;
    $id('hsNewTitle').textContent = T(onlySkins ? 'ស្កុតទើបមកដល់ថ្មី' : 'ទំនិញទើបមកដល់ថ្មី');
    $id('hsNewAll').dataset.homeSubcategory = onlySkins ? subValue(SKINS) : 'all';
    list.setAttribute('aria-busy', String(newest === null));
    homeSetHtml(list, newest === null
      ? Array.from({ length: 5 }, () => '<div class="hs-new-item" aria-hidden="true"><span class="hs-photo skeleton"></span><span class="skeleton hs-sk"></span><span class="skeleton hs-sk is-short"></span></div>').join('')
      : newest.items.length ? newest.items.map(newTile).join('') : `<p class="hs-empty">${esc(T('មិនទាន់មានទំនិញទេ'))}</p>`);
  }
  // Called by renderProducts() in app.js each time the full, unsearched product list is on hand.
  function syncProducts() {
    if (state.searchTerm || state.activeCategory !== CATEGORY) return;
    const items = state.products.filter(item => item.listing_type === 'product').sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    const skins = items.filter(item => inferMarketplaceSubcategory(item) === subValue(SKINS));
    newest = { skins: skins.length > 0, items: (skins.length ? skins : items).slice(0, 5) };
    renderNewest();
  }

  /* ---------- 5. Home: «សាកបិត» ---------- */
  const FILM_LABELS = { clear: 'ថ្លា', matte: 'ម៉ាត់', privacy: 'ការពារការលួចមើល' };
  const LOGO_KEY = 'houtly.skinLogo';
  const tryOn = { device: 'laptop', skin: 'krama', film: 'clear', amount: 66, logo: true };
  try { tryOn.logo = localStorage.getItem(LOGO_KEY) !== '0'; } catch {}
  const area = () => ({ laptop: [0, 0, 380, 250], phone: [177, 30, 166, 360], tablet: [136, 30, 248, 360] })[tryOn.device];
  const lens = () => tryOn.device === 'laptop' ? VIEWS.right.lid : FLAT;
  const logoOn = name => tryOn.logo ? badge(VIEWS[name].lid, 190, 125, .6) : '';
  const logoSwitch = () => `<button type="button" class="hs-switch" role="switch" aria-checked="${tryOn.logo}" data-hs-logo><i aria-hidden="true"></i><span>${esc(T('ឡូហ្គោ Houtly'))}</span></button>`;
  const choices = () => tryOn.device === 'laptop'
    ? [...Object.keys(patterns).map(key => [key, patterns[key].name]), ...Object.entries(SAMPLE).map(([key, item]) => [key, T(item.label)])]
    : Object.entries(FILM_LABELS).map(([key, label]) => [key, T(label)]);
  function swatch(key) {
    if (tryOn.device !== 'laptop') return screen(0, 0, 60, 60) + film(key, 0, 0, 60, 60);
    if (patterns[key]) return `<image href="${patterns[key].flat}" width="60" height="60" preserveAspectRatio="xMidYMid slice"/>`;
    return `<g transform="translate(-6 -6)">${SAMPLE[key].draw(FLAT, 'M0 0H380V250H0z')}</g>`;
  }
  function drawStage() {
    const stage = $id('hsStage');
    if (!stage) return;
    const [x, y, w, h] = area(), phone = tryOn.device === 'phone', on = art => `<g clip-path="url(#hsLaid)">${art}</g>`;
    stage.setAttribute('viewBox', tryOn.device === 'laptop' ? '0 10 520 330' : '0 0 520 420');
    stage.innerHTML = `<defs><clipPath id="hsScreen"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${phone ? 22 : 12}"/></clipPath><clipPath id="hsLaid"><path id="hsLaidPath" d=""/></clipPath></defs>`
      + (tryOn.device === 'laptop' ? laptop(on(skinArt(tryOn.skin, 'right') + logoOn('right')))
        : `<rect x="${x - 10}" y="${y - 12}" width="${w + 20}" height="${h + 24}" rx="${phone ? 32 : 22}" fill="#2b2f45" stroke="var(--hs-device)" stroke-width="2"/><g clip-path="url(#hsScreen)">${screen(x, y, w, h)}</g>` + on(`<g clip-path="url(#hsScreen)">${film(tryOn.film, x, y, w, h)}</g>`))
      + '<g id="hsTool"></g>';
    layTo(tryOn.amount);
  }
  function layTo(amount) {
    tryOn.amount = Math.max(0, Math.min(100, amount));
    const laid = $id('hsLaidPath');
    if (!laid) return;
    const [x, y, w, h] = area(), edge = x + w * tryOn.amount / 100, middle = y + h / 2, shape = (a, b, c, d) => path(quad(a, b, c, d), lens());
    laid.setAttribute('d', shape(x, y, Math.max(.1, w * tryOn.amount / 100), h));
    $id('hsTool').innerHTML = `<path d="${path([[edge, y - 8], [edge, y + h + 8]], lens(), true)}" stroke="#fff" stroke-width="3"/><path d="${shape(edge, middle - 52, 42, 104)}" fill="#ff7a52"/><path d="${shape(edge, middle - 52, 8, 104)}" fill="#d93616"/><path d="${shape(edge + 19, middle - 18, 3, 36) + shape(edge + 27, middle - 18, 3, 36)}" fill="#fff" fill-opacity=".75"/>`;
    $id('hsRange').value = tryOn.amount;
  }
  let frame = 0;
  function layAgain() {
    cancelAnimationFrame(frame);
    if (prefersReducedMotion()) { layTo(100); return; }
    const start = performance.now(), step = now => {
      const q = Math.max(0, Math.min(1, (now - start) / 900));
      layTo(100 * (1 - (1 - q) ** 3));
      if (q < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }
  function drawTryControls() {
    const root = $id('hsTry');
    if (!root) return;
    root.querySelectorAll('[data-hs-device]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.hsDevice === tryOn.device)));
    const current = tryOn.device === 'laptop' ? tryOn.skin : tryOn.film;
    $id('hsSwatches').innerHTML = choices().map(([key, label]) => `<button type="button" data-hs-pick="${esc(key)}" aria-pressed="${key === current}"><svg viewBox="0 0 60 60" aria-hidden="true">${swatch(key)}</svg><span>${esc(label)}</span></button>`).join('');
    $id('hsLogo').innerHTML = tryOn.device === 'laptop' ? logoSwitch() : '';
  }
  async function tryProduct(id) {
    const product = state.products.find(item => String(item.id) === String(id));
    if (!hasPattern(product)) return;
    try { tryOn.skin = await loadPattern(product); } catch { toast(T('មិនអាចផ្ទុករូបលាយស្កុតបានទេ។'), 'error'); return; }
    tryOn.device = 'laptop';
    drawTryControls(); drawStage(); layAgain();
    const box = $id('hsTry').getBoundingClientRect();
    if (box.bottom > innerHeight || box.top < 80) window.scrollBy({ top: box.top - 140, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  function setLogo() {
    tryOn.logo = !tryOn.logo;
    try { localStorage.setItem(LOGO_KEY, tryOn.logo ? '1' : '0'); } catch {}
    document.querySelectorAll('[data-hs-logo]').forEach(button => button.setAttribute('aria-checked', String(tryOn.logo)));
    drawStage();
    if ($id('hsDemoDrawer')?.classList.contains('open')) drawDemo();
  }
  function bindTryOn() {
    const root = $id('hsTry'), stage = $id('hsStage');
    if (!root || !stage) return;
    root.addEventListener('click', event => {
      const device = event.target.closest('[data-hs-device]'), pick = event.target.closest('[data-hs-pick]');
      if (device) { tryOn.device = device.dataset.hsDevice; drawTryControls(); drawStage(); layAgain(); }
      if (pick) {
        tryOn[tryOn.device === 'laptop' ? 'skin' : 'film'] = pick.dataset.hsPick;
        root.querySelectorAll('[data-hs-pick]').forEach(button => button.setAttribute('aria-pressed', String(button === pick)));
        drawStage(); layAgain();
      }
    });
    $id('hsRange').addEventListener('input', event => { cancelAnimationFrame(frame); layTo(Number(event.target.value)); });
    let dragging = false;
    const move = event => {
      if (!dragging) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(stage.getScreenCTM().inverse()), [x, , w] = area();
      cancelAnimationFrame(frame);
      layTo((tryOn.device === 'laptop' ? lens().from(point.x, point.y)[0] : (point.x - x) / w) * 100);
    };
    stage.addEventListener('pointerdown', event => { dragging = true; move(event); });
    window.addEventListener('pointermove', move);
    ['pointerup', 'pointercancel'].forEach(type => window.addEventListener(type, () => { dragging = false; }));
  }

  /* ---------- 6. Home: category tiles and shelf tabs ---------- */
  function renderTiles() {
    const root = $id('hsTiles');
    if (!root) return;
    const items = subs(), big = items.filter(item => [FILMS, SKINS].includes(item.slug)), small = items.filter(item => ![FILMS, SKINS].includes(item.slug));
    root.innerHTML = big.map(item => `<button type="button" class="hs-big" ${goTo(item.value)}>${tileArt(item.slug)}<b>${esc(T(item.label))}</b></button>`).join('')
      + `<div class="hs-small">${small.map(item => `<button type="button" ${goTo(item.value)}>${tileArt(item.slug)}<span>${esc(T(item.label))}</span></button>`).join('')}</div>`;
  }
  function renderShelfTabs() {
    const root = $id('hsShelfTabs');
    if (!root) return;
    const current = state.activeSubcategory || 'all';
    root.innerHTML = [['all', 'ទាំងអស់'], ...subs().filter(item => [FILMS, SKINS, 'phone-accessories'].includes(item.slug)).map(item => [item.value, item.label])]
      .map(([value, label]) => `<button type="button" data-hs-shelf="${esc(value)}" aria-pressed="${value === current}">${esc(T(label))}</button>`).join('');
  }

  /* ---------- 7. Shop map ---------- */
  function renderMap() {
    const root = $id('hsMap');
    if (!root) return;
    root.innerHTML = `<svg viewBox="0 0 640 330" role="img" aria-label="${esc(T('គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន'))}"><path d="M0 165h640v64H0zM490 0h64v330h-64z" fill="var(--hs-tint-2)"/><path d="M0 197h482M562 197h78" stroke="var(--theme-surface)" stroke-width="3" stroke-dasharray="16 12"/><rect x="84" y="84" width="104" height="74" rx="8" fill="#e94b91"/><path d="M84 92q0-8 8-8h88q8 0 8 8v14H84z" fill="#d93616"/><path d="M122 158v-34h28v34z" fill="#fff"/><rect x="198" y="64" width="84" height="94" rx="8" fill="var(--hs-device)"/><text x="136" y="68" text-anchor="middle" class="is-name">Houtly</text><text x="240" y="50" text-anchor="middle">BRED BANK</text><rect x="508" y="92" width="28" height="66" rx="10" fill="#2b2f45"/><circle cx="522" cy="106" r="7" fill="#d93616"/><circle cx="522" cy="125" r="7" fill="#ffc36b"/><circle cx="522" cy="144" r="7" fill="#58b98a"/><text x="478" y="82" text-anchor="end">${esc(T('ស្តុប D.N. (iBC)'))}</text><path d="M136 252h386M136 244v16M522 244v16" stroke="var(--hs-accent)" stroke-width="2"/><text x="312" y="280" text-anchor="middle">${esc(T('ប្រហែល 250 ម៉ែត្រ'))}</text><text x="14" y="221">${esc(T('ផ្លូវកម្ពុជាក្រោម (St.128)'))}</text><text x="14" y="318" class="is-note">${esc(T('គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន'))}</text></svg>`;
  }

  /* ---------- 8. Product page: «សាកមើល Demo» drawer ---------- */
  let demoSide = 'right', demoKey = '', releaseDemo = null;
  function drawDemo() {
    const body = $id('hsDemoBody');
    if (!body || !demoKey) return;
    $id('hsDemoTitle').textContent = T('មើល 4 ទិស');
    body.innerHTML = `<div class="hs-demo-main"><svg viewBox="0 0 520 340" role="img" aria-label="${esc(T(VIEWS[demoSide].label))}">${laptop(skinArt(demoKey, demoSide) + logoOn(demoSide), demoSide)}</svg></div><div class="hs-demo-logo">${logoSwitch()}</div><div class="hs-demo-sides">${Object.entries(VIEWS).map(([name, view]) => `<button type="button" data-hs-side="${name}" aria-pressed="${name === demoSide}"><svg viewBox="40 0 440 340" aria-hidden="true">${laptop(skinArt(demoKey, name), name)}</svg><span>${esc(T(view.label))}</span></button>`).join('')}</div>`;
  }
  async function openDemo() {
    const product = state.currentProduct;
    if (!hasPattern(product)) return;
    try { demoKey = await loadPattern(product); } catch { toast(T('មិនអាចផ្ទុករូបលាយស្កុតបានទេ។'), 'error'); return; }
    drawDemo();
    openModal('hsDemoDrawer');
    releaseDemo = overlayBackGuard(closeDemo);   // phone Back closes the drawer
  }
  function closeDemo() {
    closeModal('hsDemoDrawer');
    const release = releaseDemo; releaseDemo = null; release?.();
  }
  const demoButton = product => hasPattern(product) ? `<button type="button" class="hs-demo-open" data-hs-demo>${ic('laptop', 18)} ${esc(T('សាកមើល Demo'))}</button>` : '';

  /* ---------- 9. Wiring ---------- */
  document.addEventListener('click', event => {
    const target = event.target;
    if (target.closest('[data-support-chat]')) { void window.openHoutlySupportChat?.(); return; }
    if (target.closest('[data-hs-logo]')) { setLogo(); return; }
    if (target.closest('[data-hs-demo]')) { void openDemo(); return; }
    if (target.id === 'hsDemoDrawer' || target.closest('[data-hs-demo-close]')) { closeDemo(); return; }
    const side = target.closest('[data-hs-side]');
    if (side) { demoSide = side.dataset.hsSide; drawDemo(); document.querySelector(`[data-hs-side="${demoSide}"]`)?.focus({ preventScroll: true }); return; }
    const tryButton = target.closest('[data-hs-try]');
    if (tryButton) { void tryProduct(tryButton.dataset.hsTry); return; }
    const shelf = target.closest('[data-hs-shelf]');
    if (shelf) { state.activeSubcategory = shelf.dataset.hsShelf; renderShelfTabs(); renderProducts(); return; }
    if (target.closest('[data-hs-post]')) void postSkin();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && $id('hsDemoDrawer')?.classList.contains('open')) closeDemo(); });
  // «+ ផុសស្កុតថ្មី» (Admin only): the normal product form, with the skin sub-category already chosen.
  async function postSkin() {
    if (!canManageProducts()) return;
    await renderProductForm();
    const category = $id('productCategory'), sub = $id('productSubcategory');
    if (!category || category.value || $id('editProductId')?.value) return;
    category.value = CATEGORY;
    category.dispatchEvent(new Event('change', { bubbles: true }));
    sub.value = subValue(SKINS);
    sub.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function renderAll() {
    renderCategoryMenu(); renderNewest(); drawTryControls(); drawStage(); renderTiles(); renderShelfTabs(); renderMap();
    if ($id('hsDemoDrawer')?.classList.contains('open')) drawDemo();
  }
  document.body.insertAdjacentHTML('beforeend', defsSvg());
  bindCategoryMenu();
  bindTryOn();
  renderAll();
  if (state.products.length) syncProducts();
  window.addEventListener('houtly:locale-change', renderAll);
  window.HoutlySignboard = { syncProducts, renderShelfTabs, demoButton };
})();
