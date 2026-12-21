/* Houtly signboard storefront (2026-12-21): header category menu, home banner rows
   «ផលិតផលទើបមកដល់» and «ស្កុតទើបមកដល់», category tiles and shop map.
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

  // Corners of the lid and of the keyboard base, seen from behind.
  const LID = lensOf(380, 250, [[119, 20], [396, 20], [349, 300], [90, 210]]), DECK = lensOf(380, 250, [[90, 210], [349, 300], [430, 216], [240, 155]]);
  const PLATE = path(roundRect(380, 250, 17), LID), FLOOR = path(roundRect(380, 250, 17), DECK);

  // Pattern drawn on the skin category tile.
  const run = (length, step, draw) => Array.from({ length: Math.ceil(length / step) + 1 }, (_, i) => draw(i * step)).join('');
  const wavy = (lens, y, amp, period) => path(Array.from({ length: 96 }, (_, i) => [i * 4, y + amp * Math.sin(i * 4 / period * 2 * Math.PI)]), lens, true);
  const SAMPLE = {
    krama: { label: 'ក្រមា', draw: (l, plate) => `<path d="${plate}" fill="#fff"/><path d="${run(380, 28, x => path(quad(x, 0, 14, 250), l))}" fill="#d93616" fill-opacity=".55"/><path d="${run(250, 28, y => path(quad(0, y, 380, 14), l))}" fill="#d93616" fill-opacity=".55"/>` },
    carbon: { label: 'កាបូន', draw: (l, plate) => `<path d="${plate}" fill="#30343f"/><path d="${run(380, 14, x => run(250, 14, y => path(quad(x, y, 7, 7), l) + path(quad(x + 7, y + 7, 7, 7), l)))}" fill="#4a5060"/>` },
    dots: { label: 'អុចៗ', draw: (l, plate) => `<path d="${plate}" fill="#252c8e"/><path d="${run(380, 30, x => run(250, 30, y => path(ring(x + 8, y + 8, 4.6), l)))}" fill="#f7a8c8"/><path d="${run(380, 30, x => run(250, 30, y => path(ring(x + 23, y + 23, 4.6), l)))}" fill="#fff"/>` },
    wave: { label: 'រលក', draw: (l, plate) => `<path d="${plate}" fill="#e94b91"/><path d="${run(250, 22, y => wavy(l, y + 8, 6, 44))}" fill="none" stroke="#ffd6e6" stroke-width="4.5"/>` },
    wood: { label: 'ឈើ', draw: (l, plate) => `<path d="${plate}" fill="#b98156"/><path d="${run(250, 24, y => wavy(l, y + 4, 3, 120) + wavy(l, y + 14, -4, 95))}" fill="none" stroke="#95603a" stroke-width="1.8"/>` }
  };
  const drawn = {};      // pattern -> finished artwork
  const skinArt = key => drawn[key] ??= `<g clip-path="url(#hsCut)">${SAMPLE[key].draw(LID, PLATE)}</g>`;

  const layer = (d, fill, x, y, extra = '') => `<path d="${d}" transform="translate(${x} ${y})" fill="${fill}" ${extra}/>`;
  const down = n => Array.from({ length: n }, (_, i) => n - i);
  const laptop = cover => layer(FLOOR, '#1d2140', -2, 24, 'opacity=".36" filter="url(#hsSoft)"')
    + down(11).map(d => layer(FLOOR, d > 9 ? '#747a8d' : 'url(#hsSide)', 0, d)).join('')
    + `<path d="${FLOOR}" fill="url(#hsMetal)"/><path d="${path(quad(17, 28, 350, 128), DECK)}" fill="#1e2230"/><path d="${[0, 1, 2, 3, 4, 5].map(a => Array.from({ length: 14 }, (_, b) => path(quad(20 + b * 24.8, 31 + a * 21, 21, 17.5), DECK)).join('')).join('')}" fill="#3f4558"/>`
    + down(7).map(d => layer(PLATE, d > 5 ? '#23283a' : '#bfc4d2', d * .8, d * -.1)).join('') + `<path d="${path(quad(70, 246, 240, 10), LID)}" fill="#23283a"/>`
    + `<path d="${PLATE}" fill="url(#hsMetal)"/>${cover}<path d="${PLATE}" fill="url(#hsSheen)" pointer-events="none"/><path d="${PLATE}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/>`;
  const defsSvg = () => `<svg width="0" height="0" class="hs-defs" aria-hidden="true"><defs>
    <linearGradient id="hsMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f4f8"/><stop offset=".5" stop-color="#cfd3de"/><stop offset="1" stop-color="#e3e6ee"/></linearGradient>
    <linearGradient id="hsSide" x1="0" x2="1"><stop offset="0" stop-color="#8d93a5"/><stop offset=".12" stop-color="#d5d9e3"/><stop offset=".6" stop-color="#b3b8c7"/><stop offset="1" stop-color="#8a90a2"/></linearGradient>
    <linearGradient id="hsSheen" x1="0" y1="0" x2="1" y2=".8"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".34" stop-color="#fff" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset=".56" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
    <filter id="hsSoft" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="9"/></filter>
    <clipPath id="hsCut"><path d="${PLATE}"/></clipPath></defs></svg>`;

  /* ---------- 2. Small drawings for the category tiles ---------- */
  const screen = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f7a8c8"/><circle cx="${x + w * .72}" cy="${y + h * .34}" r="${w * .17}" fill="#fff1d6"/><path fill="#e94b91" d="M${x} ${y + h * .62}q${w * .25}-${h * .16} ${w * .5} 0t${w * .5}-${h * .04}V${y + h}H${x}z"/><path fill="#252c8e" d="M${x} ${y + h * .8}q${w * .3}-${h * .12} ${w * .6} 0t${w * .4}-${h * .02}V${y + h}H${x}z"/>`;
  const film = (key, x, y, w, h) => key === 'clear'
    ? `<path fill="#fff" fill-opacity=".42" d="M${x + w * .15} ${y}h${w * .25}L${x} ${y + h * .6}v-${h * .3}zM${x + w * .6} ${y}h${w * .1}L${x} ${y + h}v-${h * .14}z"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${key === 'matte' ? '#fff' : '#12152e'}" fill-opacity="${key === 'matte' ? .4 : .72}"/>`;
  const TILE_ART = {
    [FILMS]: () => `<rect x="54" y="14" width="92" height="172" rx="14" fill="#2b2f45"/>${screen(60, 22, 80, 156)}<g transform="translate(16 -8)">${film('clear', 60, 22, 80, 156)}<rect x="60" y="22" width="80" height="156" rx="4" fill="none" stroke="#e94b91" stroke-width="2"/></g>`,
    [SKINS]: () => `<g transform="translate(-31 18) scale(.5)">${laptop(skinArt('krama'))}</g>`,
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

  /* ---------- 4. Home: newest products and skins ---------- */
  let newest = null;     // null = still loading
  const firstPhoto = product => (product.product_images || []).filter(item => item.image_url).sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))[0]?.image_url || '';
  function newTile(product, index) {
    const price = product.display_price ?? product.price, off = discountPercent(product.original_price, price), photo = firstPhoto(product);
    return `<article class="hs-new-item"><button type="button" class="hs-new-open" data-home-product="${esc(product.id)}"><span class="hs-photo">${photo ? `<img src="${esc(photo)}" alt="" loading="${index ? 'lazy' : 'eager'}" decoding="async">` : ic('image', 30)}</span><b data-user-content>${esc(product.title)}</b></button>
      <small>${timeAgoKm(product.created_at)}</small><div class="hs-new-foot"><span class="hs-price${off ? ' is-off' : ''}">${money(price)}${off ? `<s>${money(product.original_price)}</s>` : ''}</span></div></article>`;
  }
  // Two rows of three: newest products (not skins) and newest skins. An empty row is hidden from customers.
  function renderNewest() {
    const rows = [['hsNewProductList', 'hsNewProducts', 'hsNewProductAll', newest?.products, 'all'], ['hsNewList', 'hsNewSkins', 'hsNewSkinAll', newest?.skins, subValue(SKINS)]];
    rows.forEach(([listId, sectionId, allId, items, sub]) => {
      const list = $id(listId);
      if (!list) return;
      $id(allId).dataset.homeSubcategory = sub;
      list.setAttribute('aria-busy', String(newest === null));
      $id(sectionId).hidden = newest !== null && !items.length && !document.body.classList.contains('is-site-admin');
      homeSetHtml(list, newest === null
        ? Array.from({ length: 3 }, () => '<div class="hs-new-item" aria-hidden="true"><span class="hs-photo skeleton"></span><span class="skeleton hs-sk"></span><span class="skeleton hs-sk is-short"></span></div>').join('')
        : items.length ? items.map(newTile).join('') : `<p class="hs-empty">${esc(T('មិនទាន់មានទំនិញទេ'))}</p>`);
    });
  }
  // Called by renderProducts() in app.js each time the full, unsearched product list is on hand.
  function syncProducts() {
    if (state.searchTerm || state.activeCategory !== CATEGORY) return;
    const items = state.products.filter(item => item.listing_type === 'product').sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    const isSkin = item => inferMarketplaceSubcategory(item) === subValue(SKINS);
    newest = { products: items.filter(item => !isSkin(item)).slice(0, 3), skins: items.filter(isSkin).slice(0, 3) };
    renderNewest();
  }

  /* ---------- 5. Home: category tiles and shelf tabs ---------- */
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

  /* ---------- 6. Shop map ---------- */
  function renderMap() {
    const root = $id('hsMap');
    if (!root) return;
    root.innerHTML = `<svg viewBox="0 0 640 330" role="img" aria-label="${esc(T('គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន'))}"><path d="M0 165h640v64H0zM490 0h64v330h-64z" fill="var(--hs-tint-2)"/><path d="M0 197h482M562 197h78" stroke="var(--theme-surface)" stroke-width="3" stroke-dasharray="16 12"/><rect x="84" y="84" width="104" height="74" rx="8" fill="#e94b91"/><path d="M84 92q0-8 8-8h88q8 0 8 8v14H84z" fill="#d93616"/><path d="M122 158v-34h28v34z" fill="#fff"/><rect x="198" y="64" width="84" height="94" rx="8" fill="var(--hs-device)"/><text x="136" y="68" text-anchor="middle" class="is-name">Houtly</text><text x="240" y="50" text-anchor="middle">BRED BANK</text><rect x="508" y="92" width="28" height="66" rx="10" fill="#2b2f45"/><circle cx="522" cy="106" r="7" fill="#d93616"/><circle cx="522" cy="125" r="7" fill="#ffc36b"/><circle cx="522" cy="144" r="7" fill="#58b98a"/><text x="478" y="82" text-anchor="end">${esc(T('ស្តុប D.N. (iBC)'))}</text><path d="M136 252h386M136 244v16M522 244v16" stroke="var(--hs-accent)" stroke-width="2"/><text x="312" y="280" text-anchor="middle">${esc(T('ប្រហែល 250 ម៉ែត្រ'))}</text><text x="14" y="221">${esc(T('ផ្លូវកម្ពុជាក្រោម (St.128)'))}</text><text x="14" y="318" class="is-note">${esc(T('គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន'))}</text></svg>`;
  }

  /* ---------- 7. Wiring ---------- */
  document.addEventListener('click', event => {
    const target = event.target;
    const chat = target.closest('[data-support-chat]');
    if (chat) { void window.openHoutlySupportChat?.({ about: chat.dataset.about || '' }); return; }
    const shelf = target.closest('[data-hs-shelf]');
    if (shelf) { state.activeSubcategory = shelf.dataset.hsShelf; renderShelfTabs(); renderProducts(); return; }
    const post = target.closest('[data-hs-post]');
    if (post) void renderProductForm(null, post.dataset.hsPost || 'skin');
  });
  function renderAll() {
    renderCategoryMenu(); renderNewest(); renderTiles(); renderShelfTabs(); renderMap();
  }
  document.body.insertAdjacentHTML('beforeend', defsSvg());
  bindCategoryMenu();
  renderAll();
  if (state.products.length) syncProducts();
  window.addEventListener('houtly:locale-change', renderAll);
  window.HoutlySignboard = { syncProducts, renderShelfTabs };
})();
