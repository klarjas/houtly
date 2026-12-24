/* Houtly signboard storefront (2026-12-21): header category menu, home banner rows
   «ផលិតផលទើបមកដល់» and «ស្កុតទើបមកដល់», category tiles and shop map.
   Loaded after app.js and reuses its session, state, api, icons and translations.
   Admin › «ទំព័រដើម» edits the banner words and height, section titles and sizes, and category names, order and
   visibility (PUT /api/admin/home-layout, read back from /api/config as homeLayout). */
(() => {
  const $id = id => window.HoutlyPrivate.byId(id);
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
  // The Admin's picture for a sub-category (Admin › ការកំណត់) replaces the drawing.
  const catImage = slug => state.siteBranding?.categoryImages?.['sub:' + slug] || '';
  const tileArt = (slug, drawn = false) => catImage(slug) && !drawn
    ? `<span class="hs-cat-img"><img src="${esc(catImage(slug))}" alt="" loading="lazy" decoding="async"></span>`
    : `<svg viewBox="0 0 200 200" aria-hidden="true">${(TILE_ART[slug] || TILE_ART['other-accessories'])()}</svg>`;
  const goTo = value => `data-home-category data-category="${CATEGORY}" data-home-subcategory="${esc(value)}"`;

  /* ---------- Admin's home layout ---------- */
  const LAYOUT_CACHE = 'houtly.homeLayout';
  let layout = null;
  try { layout = JSON.parse(localStorage.getItem(LAYOUT_CACHE) || 'null'); } catch { layout = null; }
  applyAdminCategories(layout?.categories);
  // Categories in the Admin's order with the Admin's names; hidden and deleted ones are left out unless asked for.
  // «ផ្សេងៗ» comes back by itself while it holds products of a deleted category.
  const otherHasGoods = () => state.products.some(item => item.listing_type === 'product' && item.category === CATEGORY && inferMarketplaceSubcategory(item) === OTHER_SUBCATEGORY);
  function homeCats({ withHidden = false } = {}) {
    const list = subs(), saved = layout?.categories || [];
    const at = new Map(saved.map((item, index) => [item.slug, index]));
    const own = new Map(saved.map(item => [item.slug, item]));
    return list.map((item, index) => ({ ...item, rank: at.has(item.slug) ? at.get(item.slug) : 1000 + index, typed: own.get(item.slug)?.label || own.get(item.slug)?.name || '', custom: shopNameText(own.get(item.slug)?.label || own.get(item.slug)?.name || '', item.value), hidden: own.get(item.slug)?.hidden === true, removed: own.get(item.slug)?.removed === true }))
      .sort((a, b) => a.removed - b.removed || a.rank - b.rank)
      .filter(item => withHidden || !(item.hidden || item.removed) || (item.value === OTHER_SUBCATEGORY && otherHasGoods()));
  }
  // `typed` = the Admin's words, `custom` = the same in the visitor's language (shopNameText); without either, the translated default.
  const catName = item => item.custom ? `<span data-user-content>${esc(item.custom)}</span>` : esc(T(item.label));
  const SECTION_TITLES = { products: 'hsNewProductTitle', skins: 'hsNewSkinTitle', categories: 'hsCatsTitle', shelf: 'hsShelfTitle' };
  function applyLayout() {
    const home = $id('view-home');
    if (!home) return;
    const banner = layout?.banner || {}, sections = layout?.sections || {};
    home.dataset.hsBanner = banner.height || 'medium';
    const sizes = { '--hs-banner-title': banner.titleSize, '--hs-banner-sub': banner.subtitleSize, '--hs-size-products': sections.products?.size, '--hs-size-skins': sections.skins?.size, '--hs-size-categories': sections.categories?.size, '--hs-size-shelf': sections.shelf?.size };
    Object.entries(sizes).forEach(([name, px]) => px ? home.style.setProperty(name, px + 'px') : home.style.removeProperty(name));
    Object.entries(SECTION_TITLES).forEach(([key, id]) => {
      const h2 = $id(id);
      if (!h2) return;
      h2.dataset.hsDefault ??= h2.textContent.trim();
      const custom = shopNameText(sections[key]?.title || '');
      h2.toggleAttribute('data-user-content', Boolean(custom));
      h2.classList.toggle('has-size', Boolean(sections[key]?.size));
      if (custom) { h2.textContent = custom; return; }
      if (h2.textContent !== h2.dataset.hsDefault) { h2.textContent = h2.dataset.hsDefault; applyMarketplaceDynamicTranslations(h2); }
    });
    const carousel = $id('homeTopCarousel');
    if (carousel) {
      let words = carousel.querySelector('.hs-banner-text');
      if (!words) { words = document.createElement('div'); words.className = 'hs-banner-text'; words.setAttribute('data-user-content', ''); carousel.querySelector('.home-hero-dots')?.before(words) || carousel.append(words); }
      words.hidden = !banner.title && !banner.subtitle;
      words.innerHTML = (banner.title ? `<b>${esc(banner.title)}</b>` : '') + (banner.subtitle ? `<span>${esc(banner.subtitle)}</span>` : '');
    }
  }
  function setHomeLayout(value) {
    layout = value && typeof value === 'object' ? value : null;
    try { layout ? localStorage.setItem(LAYOUT_CACHE, JSON.stringify(layout)) : localStorage.removeItem(LAYOUT_CACHE); } catch {}
    applyAdminCategories(layout?.categories);
    applyLayout();
    renderCategoryMenu(); renderTiles();
  }

  /* ---------- 3. Header: «ប្រភេទ» menu, inside the search box ---------- */
  function renderCategoryMenu() {
    const menu = $id('hsCategoryMenu');
    if (!menu) return;
    menu.innerHTML = `<button type="button" ${goTo('all')}><span class="hs-menu-all" aria-hidden="true">${ic('grid', 22)}</span><span>${esc(T('ទំនិញទាំងអស់'))}</span></button>`
      + homeCats().map(item => `<button type="button" ${goTo(item.value)}>${tileArt(item.slug)}<span>${catName(item)}</span></button>`).join('');
    const foot = $id('hsFootCats');
    if (foot) foot.innerHTML = homeCats().map(item => `<button type="button" ${goTo(item.value)}>${catName(item)}</button>`).join('');
    syncCategoryButton();
  }
  // The box names the category that is open; a search from it stays in that category.
  const openCategory = () => document.querySelector('#view-category.active') && state.activeCategory === CATEGORY && state.activeSubcategory !== 'all' ? state.activeSubcategory : '';
  function syncCategoryButton() {
    const value = openCategory(), name = $id('hsCategoryName');
    if (!name) return;
    const item = value && homeCats({ withHidden: true }).find(cat => cat.value === value), html = item ? catName(item) : esc(T('ប្រភេទ'));
    // While a category page is still opening, the name from before the refresh stays.
    if (!item && /^\/category\/[^/]+\/[^/]+/.test(location.pathname) && !document.documentElement.classList.contains('document-refresh-ready')) return;
    if (name.dataset.html !== html) { name.innerHTML = html; name.dataset.html = html; }
    try { sessionStorage.setItem('houtly.catName', JSON.stringify([location.pathname, name.textContent])); } catch {}
    document.querySelectorAll('#hsCategoryMenu [data-home-subcategory]').forEach(button => button.setAttribute('aria-current', String(button.dataset.homeSubcategory === (value || (document.querySelector('#view-category.active') ? 'all' : ''))))); 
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
  // Two rows of up to six: newest products (not skins) and newest skins. An empty row is hidden from customers.
  function renderNewest() {
    const rows = [['hsNewProductList', 'hsNewProducts', 'hsNewProductAll', newest?.products, 'all'], ['hsNewList', 'hsNewSkins', 'hsNewSkinAll', newest?.skins, subValue(SKINS)]];
    // Two blocks of three side by side on PC (owner 2026-12-23); when only one kind has goods it takes the whole line.
    const pair = Boolean(newest?.products.length && newest.skins.length);
    document.querySelector('#view-home .hs-top')?.classList.toggle('is-pair', pair);
    rows.forEach(([listId, sectionId, allId, items, sub]) => {
      const list = $id(listId);
      if (!list) return;
      $id(allId).dataset.homeSubcategory = sub;
      list.setAttribute('aria-busy', String(newest === null));
      $id(sectionId).hidden = newest !== null && !items.length;
      homeSetHtml(list, newest === null
        ? Array.from({ length: 6 }, () => '<div class="hc" aria-hidden="true"><span class="hc-photo skeleton"></span><span class="skeleton hs-sk"></span><span class="skeleton hs-sk is-short"></span></div>').join('')
        : items.length ? items.slice(0, pair ? 3 : 6).map(productCard).join('') : `<p class="hs-empty">${esc(T('មិនទាន់មានទំនិញទេ'))}</p>`);
    });
  }
  // Called by renderProducts() in app.js each time the full, unsearched product list is on hand.
  function syncProducts() {
    syncMiniNames();
    syncCategoryButton();
    if (state.searchTerm || state.activeCategory !== CATEGORY) return;
    const items = state.products.filter(item => item.listing_type === 'product').sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    const isSkin = item => inferMarketplaceSubcategory(item) === subValue(SKINS);
    newest = { products: items.filter(item => !isSkin(item)).slice(0, 6), skins: items.filter(isSkin).slice(0, 6) };
    renderNewest();
    if ($id('hsTiles')?.childElementCount) { renderTiles(); renderCategoryMenu(); }
  }

  /* ---------- 5. Home: category tiles and shelf tabs ---------- */
  // Tile names drop the bracket («អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)» -> «អ៊ុតស្កុតកុំព្យូទ័រ») to stay on two lines.
  const shortName = item => item.custom ? catName(item) : esc(T(item.label).replace(/\s*[(（][^)）]*[)）]\s*$/, ''));
  // The Admin's picture when there is one, otherwise the drawing.
  const tile = item => `<button type="button" ${goTo(item.value)} title="${esc(item.custom || T(item.label))}">${tileArt(item.slug)}<span>${shortName(item)}</span></button>`;
  const categoryTiles = () => `<button type="button" class="hc-cat-all" ${goTo('all')}><span aria-hidden="true">${ic('grid', 26)}</span><span>${esc(T('ទាំងអស់'))}</span></button>` + homeCats().map(tile).join('');
  const categories = () => homeCats().map(item => ({ value: item.value, art: tileArt(item.slug), name: shortName(item) }));
  function renderTiles() {
    const root = $id('hsTiles');
    if (!root) return;
    // Every category is the same small tile (the two big tiles were removed by the owner, 2026-12-21).
    const items = homeCats();
    root.innerHTML = items.length ? `<div class="hs-small">${items.map(tile).join('')}</div>` : '';
  }

  /* ---------- 5b. Shop banner: shown while the Admin has no banner picture ---------- */
  let shopBanner = false;
  function setShopBanner(on) {
    shopBanner = on;
    const carousel = $id('homeTopCarousel');
    if (!carousel) return;
    carousel.classList.toggle('is-shop-banner', on);
    let root = carousel.querySelector('.hc-shop-banner');
    if (!on) { root?.remove(); return; }
    if (!root) { root = document.createElement('div'); root.className = 'hc-shop-banner'; carousel.prepend(root); }
    root.innerHTML = `<div><b>${esc(T('បិតស្គ្រីន និងអ៊ុតស្កុតកុំព្យូទ័រ គ្រប់ប្រភេទ'))}</b><button type="button" ${goTo(subValue(SKINS))}>${esc(T('មើលស្កុត'))}</button></div>${`<svg viewBox="0 0 200 200" aria-hidden="true">${TILE_ART[SKINS]()}</svg>`}`;
  }

  /* ---------- 6. Shop map ---------- */
  function mapSvg() {
    // Street name sits in the road (the dashes start after it); the shop is the one coloured building.
    return `<svg viewBox="0 0 640 300" role="img" aria-label="${esc(T('គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន'))}">
      <path d="M12 150h616a12 12 0 0 1 12 12v36a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12v-36a12 12 0 0 1 12-12zM502 12h40a12 12 0 0 1 12 12v252a12 12 0 0 1-12 12h-40a12 12 0 0 1-12-12V24a12 12 0 0 1 12-12z" fill="var(--hs-tint-2)"/>
      <path d="M292 180h186M566 180h62" stroke="var(--theme-surface)" stroke-width="3" stroke-dasharray="14 12" stroke-linecap="round"/>
      <text x="18" y="186" class="is-road">${esc(T('ផ្លូវកម្ពុជាក្រោម (St.128)'))}</text>
      <rect x="150" y="62" width="82" height="82" rx="8" fill="var(--hs-line)"/><text x="244" y="110" class="is-near">BRED BANK</text>
      <path d="M36 78h104v58a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="#e94b91"/><path d="M44 54h88a8 8 0 0 1 8 8v18H36V62a8 8 0 0 1 8-8z" fill="#d93616"/><path d="M76 106h24v38H76z" fill="#fff"/>
      <text x="88" y="40" text-anchor="middle" class="is-name" data-user-content>Houtly</text>
      <rect x="508" y="66" width="28" height="68" rx="9" fill="#2b2f45"/><circle cx="522" cy="81" r="7.5" fill="#d93616"/><circle cx="522" cy="100" r="7.5" fill="#fbbf6b"/><circle cx="522" cy="119" r="7.5" fill="#5bbd8b"/>
      <text x="478" y="60" text-anchor="end" class="is-near">${esc(T('ស្តុប D.N. (iBC)'))}</text>
      <path d="M88 236v14M88 243h434M522 236v14" fill="none" stroke="var(--theme-accent)" stroke-width="2.5" stroke-linecap="round"/>
      <text x="300" y="272" text-anchor="middle" class="is-far">${esc(T('ប្រហែល 250 ម៉ែត្រ'))}</text>
    </svg>`;
  }

  // The block in the «ទីតាំង» tab (PC) and under the details (phone) of a product.
  function placeHtml() {
    const box = document.createElement('div');
    box.append($id('houtlyPlace').content.cloneNode(true));
    box.querySelector('.hs-map').innerHTML = mapSvg();
    return box.innerHTML;
  }

  /* ---------- 9. Phone: search box opens from an icon ---------- */
  const PHONE = matchMedia('(max-width: 767px)');
  const mini = { box: document.querySelector('.hs-mini-names'), names: [], at: 0, name: '', words: '' };
  function setSearchOpen(open, focus = true) {
    const header = document.querySelector('body > header.hd');
    if (!header) return;
    header.classList.toggle('is-search-open', open);
    document.querySelectorAll('[data-search-toggle]').forEach(toggle => toggle.setAttribute('aria-expanded', String(open)));
    // On phones the product name shown in the small box is what an empty search looks for.
    const input = $id('searchInput');
    if (input && open && PHONE.matches && mini.name) { mini.words ||= input.placeholder; input.placeholder = mini.name; }
    else if (input && mini.words) { input.placeholder = mini.words; mini.words = ''; }
    // Focus inside the tap itself, or phones do not raise the keyboard.
    if (open && focus) input?.focus();
  }
  document.querySelectorAll('[data-search-toggle]').forEach(toggle => toggle.addEventListener('click', () => {
    const header = document.querySelector('body > header.hd');
    // Pages without the header on phones show only the search row, over the page that is open (owner 2026-12-25).
    if (header) setSearchOpen(!header.classList.contains('is-search-open'));
  }));
  const closeSearch = () => { setSearchOpen(false); [...document.querySelectorAll('[data-search-toggle]')].find(toggle => toggle.offsetParent)?.focus({ preventScroll: true }); };
  $id('hsSearchBack')?.addEventListener('click', closeSearch);
  // The row belongs to the page it was opened on: another page, or Back, closes it.
  const dropSearch = () => { if (PHONE.matches && !$id('searchInput')?.value) setSearchOpen(false); };
  window.addEventListener('popstate', dropSearch);
  document.addEventListener('click', event => { if (event.target.closest('#mobileMarketNav > :not([data-search-toggle])')) setSearchOpen(false); }, true);
  $id('searchForm')?.addEventListener('submit', () => {
    if (!PHONE.matches) return;
    const input = $id('searchInput');
    if (!input.value.trim() && mini.name) input.value = mini.name;
    setSearchOpen(false);
  }, true);

  /* Names of real products take turns in the small box (owner 2026-12-24): the old one rolls up and fades, the next comes from below. */
  // «3311ffe», «002»: a code says nothing to a visitor.
  const isRealName = name => /[\u1780-\u17B3]{2}|[a-z\u4e00-\u9fff]{2}/i.test(name) && (!/\d/.test(name) || /\s|[\u1780-\u17B3]/.test(name));
  function showMiniName(name, still) {
    const old = mini.box.querySelector('b:not(.is-out)');
    if (old?.textContent === name) return;
    const next = document.createElement('b');
    next.textContent = name; next.dataset.userContent = '';
    if (still) { mini.box.replaceChildren(next); return; }
    next.className = 'is-in';
    mini.box.append(next);
    void next.offsetWidth;
    next.className = '';
    if (old) { old.className = 'is-out'; setTimeout(() => old.remove(), 750); }
  }
  function syncMiniNames() {
    if (!mini.box) return;
    const names = [...new Set(state.products.filter(p => p.listing_type === 'product').map(p => String(p.title || '').trim()).filter(isRealName))].slice(0, 12);
    if (!names.length || names.join('\n') === mini.names.join('\n')) return;
    mini.names = names;
    mini.at = Math.max(0, names.indexOf(mini.name)); mini.name = names[mini.at];
    showMiniName(mini.name, true);
  }
  setInterval(() => {
    if (mini.names.length < 2 || document.hidden || !mini.box.offsetParent || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    mini.at = (mini.at + 1) % mini.names.length; mini.name = mini.names[mini.at];
    showMiniName(mini.name);
  }, 3200);
  $id('searchForm')?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && PHONE.matches) closeSearch();
  });
  /* ---------- 9b. Live search: a list opens under the box while typing (owner 2026-12-23) ---------- */
  (function liveSearch() {
    const input = $id('searchInput'), form = $id('searchForm');
    if (!input || !form) return;
    const panel = document.createElement('div');
    panel.className = 'hs-find'; panel.id = 'hsFind'; panel.hidden = true;
    panel.setAttribute('role', 'listbox');
    // Beside the form, not in it: the form clips its corners.
    const box = form.closest('.header-search-group') || form.parentElement;
    box.append(panel);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-controls', 'hsFind'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-autocomplete', 'list'); input.autocomplete = 'off';
    // A wide box shows many finds three a row; a phone keeps one list.
    const LIMIT = 6, WIDE_LIMIT = 9;
    let items = null, itemsAt = 0, loading = null, wait = 0, active = -1;
    // The whole shop list, kept for a minute.
    function shopItems() {
      if (items && Date.now() - itemsAt < 60000) return Promise.resolve(items);
      return loading ||= (async () => {
        const rows = [];
        for (let offset = 0; offset < 5000; offset += 50) {
          const page = await api(`/api/marketplace/listings?limit=50&type=product&category=${CATEGORY}&offset=${offset}`);
          rows.push(...(page.data || []));
          if ((page.data || []).length < 50) break;
        }
        items = rows; itemsAt = Date.now();
        return rows;
      })().finally(() => { loading = null; });
    }
    function show(open) {
      panel.hidden = !open; active = -1;
      input.setAttribute('aria-expanded', String(open)); input.removeAttribute('aria-activedescendant');
    }
    const picture = p => {
      const src = (p.product_images || []).filter(i => i.image_url).sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))[0]?.image_url;
      return src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">` : productArt(p);
    };
    function row(p, rank) {
      const price = p.display_price ?? p.price, old = Number(p.original_price) > Number(price) ? p.original_price : null;
      const note = rank === 0 ? `<small data-user-content>${esc(displayProductCode(p))}</small>` : `<small>${esc(T(shownCategoryName(p) || 'ទំនិញ'))}</small>`;
      return `<button type="button" role="option" tabindex="-1" data-find-id="${esc(p.id)}"><span class="hs-find-pic">${picture(p)}</span><span class="hs-find-name"><b data-user-content>${esc(p.title)}</b>${note}</span><span class="hs-find-price">${old ? `<s>${money(old)}</s>` : ''}<b>${money(price)}</b></span></button>`;
    }
    async function run() {
      const term = input.value.trim();
      if (!term) { show(false); return; }
      if (!items) { panel.innerHTML = '<div class="hs-find-wait skeleton" aria-hidden="true"></div>'.repeat(3); show(true); }
      let list;
      try { list = await shopItems(); } catch { show(false); return; }
      if (term !== input.value.trim() || document.activeElement !== input) return;
      const all = list.map(p => ({ p, rank: productSearchRank(p, term) })).filter(x => x.rank >= 0), value = openCategory();
      const inside = value ? all.filter(x => inferMarketplaceSubcategory(x.p) === value) : [];
      const found = (inside.length ? inside : all)
        .sort((a, b) => a.rank - b.rank || new Date(b.p.created_at || 0) - new Date(a.p.created_at || 0));
      const wide = found.length > 3 && box.offsetWidth >= 600;
      panel.classList.toggle('is-cols', wide);
      panel.setAttribute('aria-label', T('លទ្ធផលស្វែងរក'));
      panel.innerHTML = found.length
        ? found.slice(0, wide ? WIDE_LIMIT : LIMIT).map(x => row(x.p, x.rank)).join('') + `<button type="button" role="option" tabindex="-1" class="hs-find-all" data-find-all>${esc(T('មើលលទ្ធផលទាំងអស់'))} (${found.length})</button>`
        : `<div class="hs-find-none"><b>${esc(T('រកមិនឃើញទំនិញទេ'))}</b><small>${esc(T('សាកឈ្មោះ លេខ ID ឬប្រភេទផ្សេង ឬសួរអ្នកលក់។'))}</small><button type="button" data-support-chat>${ic('chat', 18)}${esc(T('ឆាតជាមួយអ្នកលក់'))}</button></div>`;
      panel.querySelectorAll('[role=option]').forEach((option, i) => { option.id = 'hsFind' + i; });
      show(true);
    }
    input.addEventListener('focus', () => { void shopItems().catch(() => {}); if (input.value.trim() && panel.hidden) void run(); });
    input.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(run, items ? 60 : 200); });
    input.addEventListener('keydown', event => {
      if (event.isComposing) return;
      const options = [...panel.querySelectorAll('[role=option]')];
      if (event.key === 'Escape' && !panel.hidden) { event.stopPropagation(); event.preventDefault(); show(false); return; }
      if (panel.hidden || !options.length) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        active = event.key === 'ArrowDown' ? (active + 1) % options.length : (active <= 0 ? options.length : active) - 1;
        options.forEach((option, i) => option.setAttribute('aria-selected', String(i === active)));
        input.setAttribute('aria-activedescendant', options[active].id);
        options[active].scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter' && active >= 0) { event.preventDefault(); options[active].click(); }
    });
    // Keep the focus in the box, or the list would close before the tap lands.
    panel.addEventListener('mousedown', event => event.preventDefault());
    panel.addEventListener('click', event => {
      const pick = event.target.closest('[data-find-id]');
      if (pick) { show(false); input.blur(); if (PHONE.matches) setSearchOpen(false); void openProduct(pick.dataset.findId); }
      else if (event.target.closest('[data-find-all]')) form.requestSubmit();
      else if (event.target.closest('[data-support-chat]')) show(false);
    });
    form.addEventListener('submit', () => { clearTimeout(wait); show(false); input.blur(); });
    document.addEventListener('pointerdown', event => { if (!box.contains(event.target)) show(false); });
    window.addEventListener('houtly:locale-change', () => show(false));
  })();
  // A search that is in use stays visible.
  if ($id('searchInput')?.value) setSearchOpen(true, false);

  // Phone: language and light / dark are chosen on the account page (guests: in the sign-in box).
  // Account menu on PC: language opens under its row, light / dark is one row with its icon (owner 2026-12-23).
  const MOON = '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/>', SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
  function openLanguages(open) {
    $id('menuLanguage')?.setAttribute('aria-expanded', String(open));
    const list = $id('menuLanguages');
    if (list) { list.classList.toggle('is-open', open); list.inert = !open; }
  }
  function syncMenu() {
    const theme = $id('menuTheme'), light = document.documentElement.dataset.theme === 'colorful', name = $id('menuLanguageName');
    if (name) name.textContent = { en: 'English', 'zh-CN': '简体中文' }[window.SiteI18n?.locale] || 'ខ្មែរ';
    if (!theme) return;
    const html = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${light ? MOON : SUN}</svg><span>${esc(T(light ? 'ផ្ទៃងងឹត' : 'ផ្ទៃភ្លឺ'))}</span>`;
    if (theme.dataset.html !== html) { theme.innerHTML = html; theme.dataset.html = html; }
  }
  $id('menuLanguage')?.addEventListener('click', event => openLanguages(event.currentTarget.getAttribute('aria-expanded') !== 'true'));
  // Redrawing the row would make this click look like one outside the menu, which closes it.
  $id('menuTheme')?.addEventListener('click', event => { event.stopPropagation(); applySiteTheme(document.documentElement.dataset.theme === 'colorful' ? 'dark' : 'colorful'); });
  $id('profileMenuBtn')?.addEventListener('click', () => { openLanguages(false); syncMenu(); });
  $id('profileMenu')?.addEventListener('click', event => { if (event.target.closest('[data-action], [data-home-side]')) closeDropdowns(); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !$id('profileMenu')?.classList.contains('open')) return;
    closeDropdowns(); $id('profileMenuBtn')?.focus();
  });
  function syncPrefs() {
    syncMenu();
    const lang = window.SiteI18n?.locale || 'km', theme = document.documentElement.dataset.theme;
    document.querySelectorAll('[data-pref-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.prefLang === lang)));
    document.querySelectorAll('[data-pref-theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.prefTheme === theme)));
  }
  document.addEventListener('click', event => {
    const pick = event.target.closest?.('[data-pref-lang], [data-pref-theme]');
    if (!pick) return;
    if (pick.dataset.prefTheme) applySiteTheme(pick.dataset.prefTheme);
    else { const select = $id('siteLanguageSelect'); select.value = pick.dataset.prefLang; select.dispatchEvent(new Event('change')); }
    syncPrefs();
  });
  // Footer on phones: «ភាសា» pushes its three choices open below it; the page follows so they are never under the bottom bar.
  const footLang = $id('hsFootLang'), footLangs = $id('hsFootLangs');
  function openFootLang(open) {
    footLang.setAttribute('aria-expanded', String(open));
    if (!open) return;
    const until = performance.now() + 320;
    const follow = now => { footLangs.scrollIntoView({ block: 'nearest', behavior: 'instant' }); if (now < until) requestAnimationFrame(follow); };
    requestAnimationFrame(follow);
  }
  footLang?.addEventListener('click', () => openFootLang(footLang.getAttribute('aria-expanded') !== 'true'));
  footLangs?.addEventListener('click', event => { if (event.target.closest('[data-pref-lang]')) { footLang.focus({ preventScroll: true }); openFootLang(false); } });
  window.addEventListener('houtly:locale-change', () => { syncPrefs(); syncCategoryButton(); });
  new MutationObserver(syncPrefs).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  syncPrefs();

  /* ---------- 7. Wiring ---------- */
  document.addEventListener('click', event => {
    const target = event.target;
    const chat = target.closest('[data-support-chat]');
    if (chat) { void window.openHoutlySupportChat?.({ about: chat.dataset.about || '' }); return; }
    const cartBtn = target.closest('[data-hs-cart]');
    if (cartBtn) {
      const product = [...state.products, ...(state.accountFeed || []), ...(state.currentStoreProducts || [])].find(item => String(item.id) === cartBtn.dataset.hsCart);
      if (!product) return;
      // A product with options needs its option chosen on the product page first.
      if ((product.product_variants || product.variants || []).length) { void openProduct(product.id); return; }
      addToCart(product);
      return;
    }
    // Cards in the home rows (the grids have their own listeners in app.js).
    const rowAction = target.closest('.hs-new-list [data-action]');
    if (rowAction?.dataset.action === 'save') { Promise.resolve(saveAction(rowAction.dataset.id, rowAction)); return; }
    if (rowAction?.dataset.action === 'view') { void openProduct(rowAction.dataset.id, { sourceElement: rowAction }); return; }
  });
  function renderCats() { renderCategoryMenu(); renderTiles(); }
  function renderAll() {
    renderCategoryMenu(); renderNewest(); renderTiles(); applyLayout(); if (shopBanner) setShopBanner(true);
  }
  document.body.insertAdjacentHTML('beforeend', defsSvg());
  bindCategoryMenu();
  renderAll();
  if (state.products.length) syncProducts();
  window.addEventListener('houtly:locale-change', renderAll);
  window.HoutlySignboard = { placeHtml, syncProducts, setHomeLayout, setShopBanner, renderCats, tileArt, categoryTiles, categories, homeCats, typedCategoryName: value => homeCats({ withHidden: true }).find(item => item.value === value)?.typed || '', nameOfCategory: value => homeCats({ withHidden: true }).find(item => item.value === value)?.custom || '', getHomeLayout: () => layout,
    categoryNames: () => homeCats().map(item => ({ value: item.value, name: item.custom || item.label, own: Boolean(item.custom) })), syncMenu, syncCategoryButton };
})();
