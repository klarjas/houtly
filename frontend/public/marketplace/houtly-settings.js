// Admin › «ការកំណត់» (Note.md 13.28): categories, product brands, shop & banners, watermark in one page.
// Lists open a side panel; one «រក្សាទុក» there saves everything in it. Loaded after app.js and houtly-signboard.js.
(() => {
  'use strict';
  const $id = id => window.HoutlyPrivate.byId(id);
  const list = $id('adminSettingsList'), wm = $id('adminImageWatermarkPanel');
  if (!list) return;
  const SB = window.HoutlySignboard, CATEGORY = 'computer_accessories', OTHER_SLUG = 'other-accessories';
  const T = text => marketplaceUiText(text);
  const fill = (text, values) => Object.entries(values).reduce((out, [key, value]) => out.replace(`{${key}}`, value), T(text));
  const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  const word = value => String(value || '').replace(/›/g, ' ').replace(/\s+/g, ' ').trim();
  const imageOf = slug => state.siteBranding?.categoryImages?.['sub:' + slug] || '';
  const TABS = [['cat', 'ប្រភេទ'], ['brand', 'ម៉ាក'], ['slide', 'Slide & Title'], ['shop', 'ហាង'], ['staff', 'បុគ្គលិក'], ['wm', 'Watermark']];
  // Rows of GROUPS shown in each of these two tabs.
  const TAB_GROUPS = { slide: [1, 2], shop: [0, 3, 5, 4] };
  // Only the owner manages the team.
  const shownTabs = () => TABS.filter(([key]) => key !== 'staff' || isOwner());
  let tab = 'cat', find = '';

  /* ---------- What the shop sells, to count and name the products ---------- */
  let goods = null, goodsAt = 0, goodsLoading = null;
  function loadGoods() {
    if (goods && Date.now() - goodsAt < 60000) return Promise.resolve();
    return goodsLoading ||= (async () => {
      const rows = [];
      for (let offset = 0; offset < 5000; offset += 50) {
        const page = (await api(`/api/marketplace/listings?limit=50&type=product&category=${CATEGORY}&offset=${offset}`, { silent: true })).data || [];
        rows.push(...page);
        if (page.length < 50) break;
      }
      goods = rows; goodsAt = Date.now();
      if (isShown() && !drag) render();
    })().catch(() => {}).finally(() => { goodsLoading = null; });
  }
  const brandText = item => specFilterValue(item, ['brand', 'manufacturer', 'spec_0']);
  const goodsOfCategory = value => (goods || []).filter(item => ownMarketplaceSubcategory(item) === value);
  const goodsOfBrand = name => (goods || []).filter(item => same(brandText(item), name));
  const goodsText = items => goods ? fill('{n} ទំនិញ', { n: items.length }) : '…';

  /* ---------- Data ---------- */
  // Every category, deleted ones included, in the form the server keeps.
  function categoryRows() {
    const saved = new Map((SB.getHomeLayout()?.categories || []).map(row => [row.slug, row]));
    return SB.homeCats({ withHidden: true }).map(({ slug }) => {
      const row = saved.get(slug) || {};
      return { slug, label: row.label || '', hidden: row.hidden === true, removed: row.removed === true, ...(row.name ? { name: row.name } : {}), types: row.types ? structuredClone(row.types) : null };
    });
  }
  const baseOf = row => row.name || getMarketplaceSubcategories(CATEGORY).find(item => item.slug === row.slug)?.value || '';
  const nameOf = row => row.label || row.name || T(baseOf(row));
  const typesOf = row => row.types || builtInTypes(baseOf(row));
  async function saveLayout(change) {
    const now = SB.getHomeLayout() || {}, next = { banner: { ...now.banner }, sections: structuredClone(now.sections || {}), categories: categoryRows() };
    change(next);
    SB.setHomeLayout((await api('/api/admin/home-layout', { method: 'PUT', body: JSON.stringify(next), silent: true })).data);
  }
  async function saveBrands(names) {
    const next = structuredClone(postOptions);
    next.lists.brand = names;
    setPostOptions((await api('/api/admin/post-options', { method: 'PUT', body: JSON.stringify(next), silent: true })).data);
  }
  async function sendImage(slug, file, onProgress) {
    const form = new FormData();
    form.append('category', 'sub:' + slug); form.append('file', file);
    const result = await apiUploadRequest('/api/admin/category-image', form, onProgress);
    state.siteBranding = { ...state.siteBranding, categoryImages: result.data || {} };
  }
  async function dropImage(slug) {
    const result = await api('/api/admin/category-image/' + encodeURIComponent('sub:' + slug), { method: 'DELETE', silent: true });
    state.siteBranding = { ...state.siteBranding, categoryImages: result.data || {} };
  }
  // A stored picture as a file again, so a renamed brand keeps its logo.
  async function fileFrom(url, name) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(T('មិនអាចរក្សាទុករូបបានទេ។'));
    const blob = await response.blob();
    return new File([blob], name, { type: /^image\/(jpeg|png|webp)$/.test(blob.type) ? blob.type : 'image/jpeg' });
  }

  /* ---------- The page ---------- */
  const isShown = () => !$id('view-admin')?.querySelector('[data-admin-panel="settings"]')?.hidden;
  const icon = (name, size = 18) => ic(name, size);
  const thumb = (html, cls = '') => `<span class="st-thumb${cls ? ' ' + cls : ''}">${html}</span>`;
  const brandArt = name => { const url = imageOf(brandImageSlug(name)); return url ? `<img src="${esc(url)}" alt="" loading="lazy">` : `<span class="st-mono" data-user-content>${esc(Array.from(name)[0]?.toUpperCase() || '?')}</span>`; };
  const rowHtml = ({ key, art, name, note, own = true, grip = true, off = false }) => `<li class="st-row${off ? ' is-off' : ''}${grip ? '' : ' no-grip'}" data-st-row="${esc(key)}">${grip ? `<button type="button" class="st-grip" aria-label="${esc(T('អូសប្តូរលំដាប់'))} ${esc(name)}" title="${esc(T('អូសប្តូរលំដាប់'))}"><i aria-hidden="true"></i></button>` : ''}${art}<button type="button" class="st-name"><b${own ? ' data-user-content' : ''}>${esc(name)}</b><small>${esc(note)}</small></button><span class="st-pen" aria-hidden="true">${icon('edit')}</span></li>`;
  function rowsHtml() {
    if (tab === 'cat') return categoryRows().filter(row => !row.removed).map(row => rowHtml({ key: row.slug, art: thumb(SB.tileArt(row.slug)), name: nameOf(row), note: `${goodsText(goodsOfCategory(baseOf(row)))} · ${fill('{n} ប្រភេទរង', { n: typesOf(row).length })}${row.hidden ? ' · ' + T('លាក់') : ''}`, off: row.hidden })).join('');
    if (tab === 'brand') return postList('brand').filter(name => name.toLowerCase().includes(find.trim().toLowerCase())).map(name => rowHtml({ key: name, art: thumb(brandArt(name)), name, note: goodsText(goodsOfBrand(name)), grip: !find.trim() })).join('') || `<li class="st-none">${esc(T('រកមិនឃើញម៉ាកនេះទេ។'))}</li>`;
    return TAB_GROUPS[tab].map(index => [GROUPS[index], index]).map(([group, index]) => rowHtml({ key: String(index), art: index ? thumb(icon(group.icon, 22), 'is-icon') : thumb(`<img src="${esc(state.siteBranding.siteLogoUrl || DEFAULT_BRAND_LOGO)}" alt="">`), name: T(group.title), note: group.note(), own: false, grip: false })).join('');
  }
  const addButton = () => `<button type="button" class="st-link" data-st-add>${icon('plus')}<span>${esc(T(tab === 'brand' ? 'បន្ថែមម៉ាក' : 'បន្ថែមប្រភេទ'))}</span></button>`;
  function render() {
    if (tab === 'staff' && !isOwner()) tab = 'cat';
    $id('adminSettingsTabs').innerHTML = shownTabs().map(([key, name]) => `<button type="button" role="tab" id="stTab-${key}" aria-selected="${tab === key}" aria-controls="${key === 'wm' ? 'adminImageWatermarkPanel' : 'adminSettingsList'}" tabindex="${tab === key ? 0 : -1}" data-st-tab="${key}">${esc(T(name))}</button>`).join('');
    list.hidden = tab === 'wm'; wm.hidden = tab !== 'wm';
    if (tab === 'wm') { syncImageWatermarkPreview(); syncWatermarkNumbers(); return; }
    if (tab === 'staff') { window.HoutlyStaff.open(list); return; }
    const box = document.activeElement?.matches?.('[data-st-find]') ? document.activeElement.selectionStart : -1;
    list.innerHTML = (TAB_GROUPS[tab] ? '' : `<div class="st-top">${tab === 'brand' ? `<input class="st-in" type="search" data-st-find value="${esc(find)}" placeholder="${esc(T('ស្វែងរកម៉ាក'))}" aria-label="${esc(T('ស្វែងរកម៉ាក'))}" autocomplete="off">` : '<span></span>'}${addButton()}</div>`) + `<ul class="st-rows">${rowsHtml()}</ul>`;
    if (box >= 0) { const input = list.querySelector('[data-st-find]'); input?.focus(); input?.setSelectionRange(box, box); }
    if (!TAB_GROUPS[tab]) void loadGoods();
  }
  async function leaveWatermark() {
    if (tab !== 'wm' || !imageWatermarkDirty) return true;
    if (!await appDialog({ title: 'Watermark មិនទាន់រក្សាទុក', message: 'ការកែ Watermark នឹងបាត់ បើចាកចេញឥឡូវ។ ចាកចេញដោយមិនរក្សាទុក?', confirmLabel: 'ចាកចេញ', danger: true })) return false;
    imageWatermarkDirty = false; void loadAdminImageWatermark();
    return true;
  }
  async function openTab(key) {
    if (!shownTabs().some(([name]) => name === key)) key = 'cat';
    if (key !== tab && !await leaveWatermark()) return;
    tab = key; find = '';
    render();
  }
  $id('adminSettingsTabs').addEventListener('click', event => { const key = event.target.closest('[data-st-tab]')?.dataset.stTab; if (key) void openTab(key); });
  $id('adminSettingsTabs').addEventListener('keydown', event => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const tabs = shownTabs(), at = tabs.findIndex(([key]) => key === tab), next = tabs[(at + step + tabs.length) % tabs.length][0];
    void openTab(next).then(() => $id('stTab-' + tab)?.focus());
  });
  list.addEventListener('input', event => { if (event.target.matches('[data-st-find]')) { find = event.target.value; render(); } });
  list.addEventListener('click', event => {
    if (event.target.closest('[data-st-add]')) { openPanel(tab, null); return; }
    if (event.target.closest('.st-grip')) return;
    const key = event.target.closest('[data-st-row]')?.dataset.stRow;
    if (key !== undefined) openPanel(tab, key);
  });

  /* ---------- Order: drag the dots, or arrow keys on them ---------- */
  let drag = null;
  async function moveRow(key, to) {
    const keys = tab === 'cat' ? categoryRows().filter(row => !row.removed).map(row => row.slug) : [...postList('brand')];
    const from = keys.indexOf(key);
    if (from < 0 || to < 0 || to >= keys.length || to === from) return;
    keys.splice(to, 0, keys.splice(from, 1)[0]);
    // The rows already stand in their new order while the server is told.
    const box = list.querySelector('.st-rows'), rows = new Map([...box.children].map(row => [row.dataset.stRow, row]));
    box.append(...keys.map(name => rows.get(name)));
    try {
      if (tab === 'cat') await saveLayout(next => { const at = new Map(keys.map((slug, index) => [slug, index])); next.categories.sort((a, b) => (at.get(a.slug) ?? 999) - (at.get(b.slug) ?? 999)); });
      else await saveBrands(keys);
      toast(T('បានរក្សាទុកលំដាប់'));
    } catch (error) { toast(error.message || T('មិនអាចរក្សាទុកបានទេ។'), 'error'); render(); }
  }
  list.addEventListener('pointerdown', event => {
    const row = event.target.closest('.st-grip')?.closest('.st-row');
    if (!row || event.button) return;
    event.preventDefault();
    event.target.closest('.st-grip').setPointerCapture(event.pointerId);
    const rows = [...row.parentNode.children], from = rows.indexOf(row);
    drag = { row, rows, from, to: from, y: event.clientY, step: rows.length > 1 ? Math.abs(rows[1].offsetTop - rows[0].offsetTop) : 78, scroll: window.scrollY };
    row.classList.add('is-drag'); rows.forEach(item => { if (item !== row) item.classList.add('is-moving'); });
  });
  list.addEventListener('pointermove', event => {
    if (!drag) return;
    // Near the edge the page scrolls, so a long list can be crossed in one go.
    if (event.clientY > window.innerHeight - 110) window.scrollBy(0, 12); else if (event.clientY < 110) window.scrollBy(0, -12);
    const { row, rows, from, step } = drag, by = Math.max(-from * step, Math.min((rows.length - 1 - from) * step, event.clientY - drag.y + window.scrollY - drag.scroll));
    row.style.transform = `translateY(${by}px)`;
    drag.to = from + Math.round(by / step);
    rows.forEach((item, index) => { if (item !== row) item.style.transform = index > from && index <= drag.to ? `translateY(${-step}px)` : index < from && index >= drag.to ? `translateY(${step}px)` : ''; });
  });
  function endDrag(keep) {
    if (!drag) return;
    const { row, rows, from, to } = drag; drag = null;
    rows.forEach(item => { item.classList.remove('is-drag', 'is-moving'); item.style.transform = ''; });
    if (keep && to !== from) void moveRow(row.dataset.stRow, to);
  }
  list.addEventListener('pointerup', () => endDrag(true));
  list.addEventListener('pointercancel', () => endDrag(false));
  list.addEventListener('keydown', event => {
    const row = event.target.closest('.st-grip')?.closest('.st-row'), step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!row || !step) return;
    event.preventDefault();
    void moveRow(row.dataset.stRow, [...row.parentNode.children].indexOf(row) + step);
    event.target.focus();
  });

  /* ---------- «Slide & Title» and «ហាង»: five groups ---------- */
  const text = (key, label, placeholder = '', max = 120, type = 'text') => ({ kind: 'text', key, label, placeholder, max, type });
  const picture = (key, label, hint = '', clear = false) => ({ kind: 'image', key, label, hint, clear });
  const colour = (key, label) => ({ kind: 'colour', key, label });
  const banner = () => SB.getHomeLayout()?.banner || {}, sectionTitle = key => SB.getHomeLayout()?.sections?.[key]?.title || '';
  // Three fixed places; an empty one stays empty.
  const heroUrls = () => [0, 1, 2].map(index => state.siteBranding.heroImages?.[index]?.url || '');
  const GROUPS = [
    { title: 'Logo និងឈ្មោះហាង', icon: 'image', note: () => state.siteBranding.siteTitle || 'Houtly',
      fields: [picture('logo', 'Logo ហាង', 'រូបការ៉េ ល្អបំផុត'), text('siteTitle', 'ឈ្មោះហាង', '', 80), text('siteSubtitle', 'អក្សរតូចក្រោមឈ្មោះ'), picture('favicon', 'រូបតូចលើ tab Browser និង App')],
      read: b => ({ logo: b.siteLogoUrl || '', siteTitle: b.siteTitle || '', siteSubtitle: b.siteSubtitle || '', favicon: b.faviconUrl || '' }) },
    { title: 'Slide ទំព័រដើម', icon: 'image', note: () => fill('{n} / 3 រូប', { n: heroUrls().filter(Boolean).length }),
      fields: [{ kind: 'banners', key: 'hero', label: 'រូប Slide (រហូតដល់ 3)' }, text('title', 'អក្សរធំលើ Slide', 'ទុកទទេ ដើម្បីមិនបង្ហាញ', 80), text('subtitle', 'អក្សរតូចលើ Slide', '', 160), { kind: 'choice', key: 'height', label: 'កម្ពស់ Slide', options: [['short', 'ទាប'], ['medium', 'មធ្យម'], ['tall', 'ខ្ពស់']] }],
      read: () => ({ hero: heroUrls(), title: banner().title || '', subtitle: banner().subtitle || '', height: banner().height || 'medium' }) },
    { title: 'Title ផ្នែក', icon: 'edit', note: () => T('ទុកទទេ ដើម្បីប្រើឈ្មោះដើម'),
      fields: [['products', 'ផលិតផលបញ្ចុះតម្លៃ'], ['skins', 'ស្កុតទើបមកដល់'], ['categories', 'ប្រភេទផលិតផល'], ['shelf', 'ទំនិញក្នុងហាង']].map(([key, label]) => text(key, label, label, 60)),
      read: () => Object.fromEntries(['products', 'skins', 'categories', 'shelf'].map(key => [key, sectionTitle(key)])) },
    { title: 'Link ទំនាក់ទំនង', icon: 'send', note: () => fill('{n} link', { n: Object.values(state.siteBranding.contactLinks || {}).filter(Boolean).length }),
      fields: [text('contact_telegram', 'Telegram', 'https://t.me/...', 300, 'url'), text('contact_map', 'ផែនទី (Google Maps)', 'https://maps.app.goo.gl/...', 300, 'url'), text('contact_facebook', 'Facebook', 'https://facebook.com/...', 300, 'url')],
      hint: 'បង្ហាញខាងក្រោមគេហទំព័រ។ ទុកទទេ ដើម្បីលាក់។',
      read: b => ({ contact_telegram: b.contactLinks?.telegram || '', contact_map: b.contactLinks?.map || '', contact_facebook: b.contactLinks?.facebook || '' }) },
    { title: 'App និងផ្ទាំងបើក', icon: 'download', note: () => T('ឈ្មោះ App និងរូបពេលបើក'),
      fields: [text('pwaShortName', 'ឈ្មោះក្រោមរូប App', '', 24), picture('splashScreen', 'រូបពេលបើក App', 'គ្មានរូប ប្រើ Logo ហាង', true), text('splashTitle', 'ចំណងជើង', '', 80), text('splashSubtitle', 'អក្សរតូច', '', 160), colour('splashBackgroundColor', 'ពណ៌ផ្ទៃ'), colour('splashTextColor', 'ពណ៌អក្សរ'), colour('pwaThemeColor', 'ពណ៌ App')],
      read: b => ({ pwaShortName: b.pwaShortName || b.siteTitle || '', splashScreen: b.splashScreenUrl || '', splashTitle: b.splashTitle || '', splashSubtitle: b.splashSubtitle || '', splashBackgroundColor: b.splashBackgroundColor || '#171A21', splashTextColor: b.splashTextColor || '#FFFFFF', pwaThemeColor: b.pwaThemeColor || '#1B2838' }) },
    { title: 'ធនាគារដែលទទួលយក', icon: 'wallet', note: () => fill('{n} / 6 រូប', { n: PAY_LOGO_KEYS.filter(imageOf).length }),
      fields: [{ kind: 'logos', key: 'pay' }], hint: 'បង្ហាញខាងក្រោមគេហទំព័រ។ ដាក់តែអ្វីដែលហាងទទួល។',
      read: () => ({ pay: PAY_LOGO_KEYS.map(imageOf) }) }
  ];
  const FILE_FIELDS = ['logo', 'favicon', 'splashScreen'];
  // The server replaces the whole brand record, so what this group does not hold is sent back unchanged.
  async function saveBranding(values) {
    // Read again first: a page that opened without the settings (or long ago) must not send old or empty ones back.
    const now = await api('/api/config', { silent: true, cache: 'no-store' });
    if (!now.contactLinks || !now.siteTitle) throw new Error(T('មិនអាចរក្សាទុកបានទេ។'));
    const b = now, form = new FormData();
    const all = { siteTitle: b.siteTitle, siteSubtitle: b.siteSubtitle, pwaShortName: b.pwaShortName, splashTitle: b.splashTitle, splashSubtitle: b.splashSubtitle, splashBackgroundColor: b.splashBackgroundColor, splashTextColor: b.splashTextColor, pwaThemeColor: b.pwaThemeColor, heroBadge: b.heroBadge, heroTitle: b.heroTitle, heroSubtitle: b.heroSubtitle, contact_telegram: b.contactLinks?.telegram, contact_map: b.contactLinks?.map, contact_facebook: b.contactLinks?.facebook };
    Object.entries(values).forEach(([key, value]) => { if (key in all) all[key] = value; });
    Object.entries(all).forEach(([key, value]) => form.append(key, String(value ?? '').trim()));
    FILE_FIELDS.forEach(key => { if (files.has(values[key])) form.append(key, files.get(values[key])); });
    form.append('clearSplashImage', String('splashScreen' in values && !values.splashScreen));
    applySiteBranding((await api('/api/admin/branding', { method: 'PATCH', body: form, silent: true })).data || {});
  }

  // Only the places that changed are sent.
  async function saveBanners(urls) {
    const saved = heroUrls();
    for (const [index, url] of urls.entries()) {
      if (url === saved[index]) continue;
      let result;
      if (url) { const form = new FormData(); form.append('slot', String(index)); form.append('file', files.get(url)); result = await apiUploadRequest('/api/admin/hero-image', form, sending); }
      else result = await api('/api/admin/hero-image/' + index, { method: 'DELETE', silent: true });
      applySiteBranding({ ...(result.data || {}), heroImages: result.data?.heroImages || [] });
    }
    say(T('កំពុងរក្សាទុក…'));
  }

  // Payment logos are kept with the category pictures (`sub:pay-1` … `sub:pay-6`); only the changed ones are sent.
  async function savePayLogos(urls) {
    for (const [index, url] of urls.entries()) {
      const key = PAY_LOGO_KEYS[index];
      if (url === imageOf(key)) continue;
      if (url) await sendImage(key, files.get(url), sending); else await dropImage(key);
      renderPayLogos();
    }
    say(T('កំពុងរក្សាទុក…'));
  }

  /* ---------- Side panel ---------- */
  document.body.insertAdjacentHTML('beforeend', `<div class="modal st-modal" id="settingDrawer" aria-hidden="true"><section class="modal-box st-drawer" role="dialog" aria-modal="true" aria-labelledby="settingDrawerTitle">
    <header><h2 id="settingDrawerTitle"></h2><button type="button" class="st-close" data-st-close></button></header><div class="st-body"></div><input type="file" class="st-file" accept="image/jpeg,image/png,image/webp" tabindex="-1" aria-hidden="true">
    <footer><button type="button" class="st-link is-red" data-st-delete></button><button type="button" class="st-save" data-st-save></button></footer></section></div>`);
  const modal = $id('settingDrawer'), body = modal.querySelector('.st-body'), fileInput = modal.querySelector('.st-file'), saveButton = modal.querySelector('[data-st-save]');
  const files = new Map();      // preview address -> chosen file
  let panel = null, picking = '', openType = -1, busy = false, release = null, opener = null;
  const isOpen = () => modal.classList.contains('open');
  const snapshot = () => JSON.stringify(panel.data);
  function openPanel(kind, key) {
    const what = TAB_GROUPS[kind] ? GROUPS[Number(key)] : null;
    openType = -1; opener = document.activeElement;
    if (kind === 'cat') { const row = key ? categoryRows().find(item => item.slug === key) : null; panel = { kind, row, data: { name: row ? nameOf(row) : '', image: row ? imageOf(row.slug) : '', on: !row?.hidden, types: row ? structuredClone(typesOf(row)) : [] } }; }
    else if (kind === 'brand') panel = { kind, old: key || '', data: { name: key || '', image: key ? imageOf(brandImageSlug(key)) : '' } };
    else panel = { kind: 'site', group: what, data: what.read(state.siteBranding) };
    panel.saved = snapshot();
    $id('settingDrawerTitle').textContent = what ? T(what.title) : T(kind === 'cat' ? (key ? 'កែប្រភេទ' : 'បន្ថែមប្រភេទ') : key ? 'កែម៉ាក' : 'បន្ថែមម៉ាក');
    const close = modal.querySelector('.st-close'); close.innerHTML = icon('x', 19); close.setAttribute('aria-label', T('បិទ')); close.title = T('បិទ');
    const drop = modal.querySelector('[data-st-delete]'); drop.innerHTML = `${icon('trash')}<span>${esc(T('លុប'))}</span>`; drop.hidden = !key || Boolean(what);
    saveButton.textContent = T('រក្សាទុក');
    drawBody(); body.scrollTop = 0;
    openModal('settingDrawer');
    release = overlayBackGuard(() => { release = null; void closePanel(true); });
    if (!key && window.matchMedia('(hover: hover) and (pointer: fine)').matches) setTimeout(() => $id('stName')?.focus(), 280);
  }
  // `back` = the phone's Back key: its history step is already used, so asking again needs a new one.
  async function closePanel(back = false) {
    if (!isOpen()) return;
    if (busy) { if (back) release = overlayBackGuard(() => { release = null; void closePanel(true); }); return; }
    if (snapshot() !== panel.saved && !await appDialog({ title: 'មិនទាន់រក្សាទុក', message: 'ចាកចេញដោយមិនរក្សាទុកការកែនេះ?', confirmLabel: 'ចាកចេញ', danger: true })) {
      if (back) release = overlayBackGuard(() => { release = null; void closePanel(true); });
      return;
    }
    shutPanel();
  }
  function shutPanel() {
    const done = release; release = null; done?.();
    closeModal('settingDrawer');
    files.forEach((file, url) => URL.revokeObjectURL(url)); files.clear();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  }
  const field = (id, label, input) => `<div class="st-field"><label class="st-label" for="${id}">${esc(T(label))}</label>${input}</div>`;
  const pickButton = (key, label) => `<button type="button" class="st-link" data-st-pick="${key}">${icon('camera')}<span>${esc(T(label))}</span></button>`;
  const clearButton = (key, label) => `<button type="button" class="st-link is-red" data-st-clear="${key}">${icon('x', 16)}<span>${esc(T(label))}</span></button>`;
  const inputHtml = (id, key, value, placeholder = '', max = 40, type = 'text') => `<input class="st-in" id="${id}" type="${type}"${type === 'url' ? ' inputmode="url"' : ''} maxlength="${max}" data-st-key="${key}" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off" data-user-content>`;
  const addForm = (attr, label) => `<form class="st-add" ${attr} novalidate><input class="st-in" type="text" maxlength="40" placeholder="${esc(label)}" aria-label="${esc(label)}" autocomplete="off" data-user-content><button type="submit" class="st-link">${icon('plus')}<span>${esc(T('បន្ថែម'))}</span></button></form>`;
  const removeButton = (attr, index, name) => `<button type="button" class="st-x" ${attr}="${index}" aria-label="${esc(T('លុប'))} ${esc(name)}" title="${esc(T('លុប'))}">${icon('x', 14)}</button>`;
  function typesHtml() {
    return panel.data.types.map((type, index) => { const open = openType === index; return `<div class="st-type${open ? ' is-open' : ''}"><button type="button" data-st-type="${index}" aria-expanded="${open}"><span data-user-content>${esc(type.name)}${type.kids.length ? ` (${type.kids.length})` : ''}</span>${icon('chevronDown', 15)}</button>${removeButton('data-st-type-x', index, type.name)}</div>${open ? `<div class="st-kids">${type.kids.map((kid, at) => `<div class="st-type"><span data-user-content>${esc(kid)}</span>${removeButton('data-st-kid-x', at, kid)}</div>`).join('')}${addForm('data-st-add-kid', fill('ឈ្មោះថ្មី ក្នុង {name}', { name: type.name }))}</div>` : ''}`; }).join('') + addForm('data-st-add-type', T('ឈ្មោះប្រភេទរងថ្មី'));
  }
  // What visitors read in the other languages, while the name is being typed.
  function wordsHtml() {
    const name = word(panel.data.name), value = panel.row ? baseOf(panel.row) : '';
    if (!name) return '';
    const missing = ['en', 'zh-CN'].every(locale => shopNameText(name, value, locale) === name) && /[\u1780-\u17ff]/.test(name);
    return missing ? esc(T('មិនទាន់ស្គាល់ពាក្យនេះ៖ English និង 中文 នឹងឃើញជាខ្មែរ')) : `English៖ <b data-user-content>${esc(shopNameText(name, value, 'en'))}</b> · 中文៖ <b data-user-content>${esc(shopNameText(name, value, 'zh-CN'))}</b>`;
  }
  function infoHtml() {
    if (!goods) return '';
    const items = panel.kind === 'cat' ? goodsOfCategory(baseOf(panel.row)) : goodsOfBrand(panel.old), base = panel.kind === 'cat' ? baseOf(panel.row) : '';
    const lines = [];
    // Says which category this really is, so a new name does not land on the wrong one.
    if (base && !same(T(base), nameOf(panel.row)) && !panel.row.name) lines.push(`${esc(T('ប្រភេទដើម៖'))} <b>${esc(T(base))}</b>`);
    lines.push(items.length ? `${esc(fill('មាន {n} ទំនិញ៖', { n: items.length }))} <b data-user-content>${esc([...new Set(items.map(item => item.title))].slice(0, 3).join(', '))}</b>` : esc(T('មិនទាន់មានទំនិញក្នុងនេះ')));
    if (panel.kind === 'brand' && items.length) lines.push(esc(T('ប្តូរឈ្មោះ ទំនិញទាំងនេះប្តូរតាម')));
    return `<p class="st-info">${lines.join('<br>')}</p>`;
  }
  function fieldHtml(item) {
    const value = panel.data[item.key], id = 'st-' + item.key;
    if (item.kind === 'text') return field(id, item.label, inputHtml(id, item.key, value, T(item.placeholder), item.max, item.type));
    if (item.kind === 'colour') return `<label class="st-line"><span class="st-label">${esc(T(item.label))}</span><input type="color" data-st-key="${item.key}" value="${esc(value)}"></label>`;
    if (item.kind === 'choice') return `<div class="st-field"><span class="st-label">${esc(T(item.label))}</span><div class="st-seg" role="radiogroup" aria-label="${esc(T(item.label))}">${item.options.map(([key, name]) => `<button type="button" role="radio" aria-checked="${value === key}" data-st-choice="${item.key}:${key}">${esc(T(name))}</button>`).join('')}</div></div>`;
    if (item.kind === 'logos') return `<div class="st-field"><p class="st-size"><b>${esc(T('ទំហំរូប៖ 240 × 150 px'))}</b><span>${esc(T('រូបផ្តេក PNG, JPG ឬ WEBP · ដាក់បានដល់ 6'))}</span></p><div class="st-logos">${value.map((url, index) => `<div class="st-logo"><button type="button" data-st-pick="${item.key}:${index}" aria-label="${esc(T(url ? 'ប្តូររូប' : 'ដាក់រូប'))} ${index + 1}">${url ? `<img src="${esc(url)}" alt="">` : `${icon('plus')}<span>240 × 150</span>`}</button>${url ? `<button type="button" class="st-logo-x" data-st-clear="${item.key}:${index}" aria-label="${esc(T('ដករូបចេញ'))} ${index + 1}" title="${esc(T('ដករូបចេញ'))}">${icon('x', 14)}</button>` : ''}</div>`).join('')}</div></div>`;
    if (item.kind === 'banners') return `<div class="st-field"><span class="st-label">${esc(T(item.label))}</span><div class="st-banners">${value.map((url, index) => `<div class="st-banner">${url ? `<img src="${esc(url)}" alt=""><button type="button" class="st-over" data-st-clear="hero:${index}" aria-label="${esc(T('ដករូបចេញ'))}" title="${esc(T('ដករូបចេញ'))}">${icon('x', 14)}</button>` : `<button type="button" data-st-pick="hero:${index}">${icon('plus')}<span>${esc(fill('រូប {n}', { n: index + 1 }))}</span></button>`}</div>`).join('')}</div></div>`;
    return `<div class="st-field"><span class="st-label">${esc(T(item.label))}</span><div class="st-photo is-small">${thumb(value ? `<img src="${esc(value)}" alt="">` : icon('image', 24), value ? '' : 'is-icon')}<div>${pickButton(item.key, value ? 'ប្តូររូប' : 'ដាក់រូប')}${value && item.clear ? clearButton(item.key, 'ដករូបចេញ') : item.hint ? `<p class="st-info">${esc(T(item.hint))}</p>` : ''}</div></div></div>`;
  }
  function drawBody() {
    const { kind, data } = panel;
    if (kind === 'site') { body.innerHTML = panel.group.fields.map(fieldHtml).join('') + (panel.group.hint ? `<p class="st-info">${esc(T(panel.group.hint))}</p>` : ''); return; }
    const brand = kind === 'brand', art = data.image ? `<img src="${esc(data.image)}" alt="">` : brand ? `<span class="st-mono" data-user-content>${esc(Array.from(data.name)[0]?.toUpperCase() || '?')}</span>` : SB.tileArt(panel.row?.slug || OTHER_SLUG, true);
    body.innerHTML = `<div class="st-photo">${thumb(art)}<div>${pickButton('image', brand ? (data.image ? 'ប្តូរ Logo' : 'ដាក់ Logo') : data.image ? 'ប្តូររូប' : 'ដាក់រូប')}${data.image ? clearButton('image', brand ? 'ដក Logo ចេញ' : 'ដករូបចេញ') : ''}</div></div>`
      + `<div class="st-field"><label class="st-label" for="stName">${esc(T('ឈ្មោះ'))}</label>${inputHtml('stName', 'name', data.name, T(brand ? 'ឧ. Xiaomi' : 'ឧ. ស្រោមការពារ'))}${brand ? '' : `<p class="st-info" data-st-words>${wordsHtml()}</p>`}${panel.row || panel.old ? infoHtml() : ''}</div>`
      + (brand ? '' : `<label class="st-line"><span>${esc(T('បង្ហាញឱ្យអតិថិជន'))}</span><input type="checkbox" class="st-switch" role="switch" data-st-on ${data.on ? 'checked' : ''}></label><div class="st-field"><span class="st-label">${esc(T('ប្រភេទរង'))}</span><div class="st-types">${typesHtml()}</div></div>`);
  }
  const drawTypes = focus => { const box = body.querySelector('.st-types'); box.innerHTML = typesHtml(); if (focus) box.querySelector(focus + ' input')?.focus({ preventScroll: true }); };
  body.addEventListener('input', event => { const key = event.target.dataset.stKey; if (!key) return; panel.data[key] = event.target.value; event.target.removeAttribute('aria-invalid'); const words = body.querySelector('[data-st-words]'); if (words && key === 'name') words.innerHTML = wordsHtml(); });
  body.addEventListener('change', event => { if (event.target.matches('[data-st-on]')) panel.data.on = event.target.checked; });
  body.addEventListener('submit', event => {
    event.preventDefault();
    const kid = event.target.matches('[data-st-add-kid]'), input = event.target.querySelector('input'), name = word(input.value);
    if (!name) { input.focus(); return; }
    const names = kid ? panel.data.types[openType].kids : panel.data.types.map(type => type.name);
    if (names.some(other => same(other, name))) { toast(fill('មាន «{name}» រួចហើយ', { name }), 'warning'); return; }
    if (kid) names.push(name); else panel.data.types.push({ name, kids: [] });
    drawTypes(kid ? '[data-st-add-kid]' : '[data-st-add-type]');
  });
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0]; fileInput.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) { toast('សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។', 'error'); return; }
    const url = URL.createObjectURL(file), [key, index] = picking.split(':');
    files.set(url, file);
    if (index !== undefined) panel.data[key][Number(index)] = url; else panel.data[key] = url;
    drawBody();
  });
  modal.addEventListener('click', event => {
    const at = selector => event.target.closest(selector), number = (element, key) => Number(element.dataset[key]);
    if (event.target === modal || at('[data-st-close]')) { void closePanel(); return; }
    if (busy) return;
    const pick = at('[data-st-pick]'), clear = at('[data-st-clear]'), choice = at('[data-st-choice]'), type = at('[data-st-type]'), typeX = at('[data-st-type-x]'), kidX = at('[data-st-kid-x]');
    if (pick) { picking = pick.dataset.stPick; fileInput.click(); return; }
    if (clear) { const [key, index] = clear.dataset.stClear.split(':'); if (index !== undefined) panel.data[key][Number(index)] = ''; else panel.data[key] = ''; drawBody(); return; }
    if (choice) { const [key, value] = choice.dataset.stChoice.split(':'); panel.data[key] = value; drawBody(); return; }
    if (type) { openType = openType === number(type, 'stType') ? -1 : number(type, 'stType'); drawTypes(); return; }
    if (typeX) { panel.data.types.splice(number(typeX, 'stTypeX'), 1); openType = -1; drawTypes(); return; }
    if (kidX) { panel.data.types[openType].kids.splice(number(kidX, 'stKidX'), 1); drawTypes(); return; }
    if (at('[data-st-save]')) { void save(); return; }
    if (at('[data-st-delete]')) void remove();
  });
  // Escape in the question closes only the question, so what was open is noted before anyone handles the key.
  let asked = false;
  document.addEventListener('keydown', event => { if (event.key === 'Escape') asked = Boolean($id('appDialogModal')); }, true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && isOpen() && !asked) void closePanel(); });

  /* ---------- Saving ---------- */
  const say = (label, percent = null) => { saveButton.innerHTML = `<span>${esc(label)}</span>${percent === null ? '' : `<i style="width:${percent}%"></i>`}`; };
  const sending = percent => percent >= 100 ? say(T('កំពុងរក្សាទុក…')) : say(`${T('កំពុងបញ្ជូនរូប…')} ${percent}%`, percent);
  async function work(task, message) {
    busy = true; saveButton.disabled = true; modal.querySelector('[data-st-delete]').disabled = true; say(T('កំពុងរក្សាទុក…'));
    try { await task(); shutPanel(); render(); toast(message); }
    catch (error) { toast(error.message || T('មិនអាចរក្សាទុកបានទេ។'), 'error'); }
    finally { busy = false; saveButton.disabled = false; modal.querySelector('[data-st-delete]').disabled = false; say(T('រក្សាទុក')); }
  }
  function badName(message) { const input = $id('stName'); input.setAttribute('aria-invalid', 'true'); input.focus(); if (message) toast(message, 'warning'); }
  async function save() {
    const { kind, data } = panel;
    if (kind === 'site') { await work(() => saveGroup(panel.group, data), fill('បានរក្សាទុក «{name}»', { name: T(panel.group.title) })); return; }
    const name = kind === 'cat' ? word(data.name) : postWord(data.name).slice(0, 40);
    if (!name) { badName(); return; }
    if (kind === 'cat') await saveCategory(name, data); else await saveBrand(name, data);
  }
  async function saveGroup(group, data) {
    const at = GROUPS.indexOf(group);
    if (at === 2) { await saveLayout(next => { Object.entries(data).forEach(([key, title]) => { next.sections[key] = { ...next.sections[key], title: title.trim() }; }); }); return; }
    if (at === 5) { await savePayLogos(data.pay); return; }
    if (at !== 1) { await saveBranding(data); return; }
    await saveBanners(data.hero);
    await saveLayout(next => { next.banner = { ...next.banner, title: data.title.trim(), subtitle: data.subtitle.trim(), height: data.height }; });
  }
  // Every built-in category is a fixed place: skins always go to `computer-skins-wraps`, a place has its own types and form boxes.
  // The Admin only thinks in names, so the name decides the place (owner 2026-12-24: «ហេតុមិនអោយគ្រប់យ៉ាង auto»).
  const PLACE_NAMES = [
    ['computer-skins-wraps', /ស្កុត|\bskins?\b|\bwraps?\b/], ['phone-screen-protectors', /បិតស្គ្រីន|បិទស្គ្រីន|screen protect|tempered/],
    ['keyboards', /^ក្តារចុច|^ឃីបត|^keyboards?\b/], ['computer-mice', /^(computer )?(mouse|mice)$|^ម៉ៅស៍|^កណ្តុរ/], ['laptop-bags', /^កាបូប|\bbags?\b|^backpacks?\b/],
    ['chargers', /^ឆ្នាំងសាក|^ដុំសាក|^chargers?\b/], ['cables-adapters', /^ខ្សែ|^cables?\b|^hubs?\b/], ['webcams', /^webcams?\b|^កាមេរ៉ា/],
    ['headphones-speakers', /^កាស|^ឧបករណ៍បំពង|^headphones?\b|^earphones?\b|^speakers?\b/]
  ];
  function placeOf(name) {
    const built = getMarketplaceSubcategories(CATEGORY).find(item => item.slug !== OTHER_SLUG && !item.slug.startsWith('c-') && [item.value, item.label_en, T(item.value)].some(other => same(other, name)));
    const text = searchText(name);
    return built?.slug || PLACE_NAMES.find(([, words]) => words.test(text))?.[0] || '';
  }
  // tiles = the shown categories in order, { slug, name }. Gives each its place; `extra` = places that keep products but lost their name.
  function arrange(tiles, count) {
    const at = new Map(tiles.filter(tile => tile.slug).map(tile => [tile.slug, tile])), to = new Map(), taken = new Set();
    const put = (tile, slug) => { to.set(tile, slug); taken.add(slug); };
    const wants = tile => tile.slug?.startsWith('c-') ? '' : placeOf(tile.name);
    tiles.forEach(tile => { if (tile.slug && wants(tile) === tile.slug) put(tile, tile.slug); });
    tiles.forEach(tile => {
      const slug = wants(tile), sitting = at.get(slug);
      if (!slug || to.has(tile) || taken.has(slug)) return;
      if (sitting && sitting !== tile && !wants(sitting) && count(slug)) return;   // a free name with products of its own stays
      put(tile, slug);
    });
    tiles.forEach((tile, index) => { if (!to.has(tile)) put(tile, tile.slug && !taken.has(tile.slug) ? tile.slug : 'c-' + (Date.now() + index).toString(36)); });
    return { to, extra: [...at.keys()].filter(slug => !taken.has(slug) && count(slug)), moved: tiles.some(tile => tile.slug ? to.get(tile) !== tile.slug : wants(tile) && to.get(tile) === wants(tile)) };
  }
  async function saveArranged(name, data, rows, tiles, plan) {
    const saved = new Map(rows.map(row => [row.slug, row])), mine = tiles.find(tile => tile.mine);
    await work(async () => {
      // All pictures are read before any is replaced.
      const pictures = [];
      for (const tile of tiles) {
        const slug = plan.to.get(tile), url = tile.image;
        if (slug === tile.slug && !files.has(url)) { if (!url && imageOf(slug)) pictures.push([slug, null]); continue; }
        pictures.push([slug, files.get(url) || (url ? await fileFrom(url, 'category') : null)]);
      }
      const used = new Set([...plan.to.values(), ...plan.extra]);
      for (const [slug, file] of pictures) { if (file) await sendImage(slug, file, sending); else if (imageOf(slug)) await dropImage(slug); }
      for (const tile of tiles) if (tile.slug && !used.has(tile.slug) && imageOf(tile.slug)) await dropImage(tile.slug).catch(() => {});
      say(T('កំពុងរក្សាទុក…'));
      await saveLayout(next => {
        const out = [];
        for (const tile of tiles) {
          const slug = plan.to.get(tile), stays = slug === tile.slug, there = saved.get(slug), own = there && !there.name && [baseOf(there), T(baseOf(there))].some(other => same(other, tile.name));
          const edited = tile === mine && JSON.stringify(data.types) !== JSON.stringify(panel.row ? typesOf(panel.row) : []);
          out.push({ slug, ...(slug.startsWith('c-') ? { name: there?.name || tile.name } : {}), label: own ? '' : tile.name, hidden: tile.hidden, removed: false, types: edited ? data.types : (stays ? tile.types : there?.types) ?? null });
          if (tile.slug && plan.extra.includes(tile.slug)) { const row = saved.get(tile.slug); out.push({ ...row, label: placeOf(nameOf(row)) === tile.slug ? row.label : '', hidden: false, removed: false }); }
        }
        const kept = new Set(out.map(row => row.slug));
        next.categories = [...out, ...rows.filter(row => !kept.has(row.slug)).map(row => ({ ...row, label: '', removed: true }))];
      });
    }, fill('បានរក្សាទុក «{name}»។ ប្រព័ន្ធដាក់ប្រភេទទៅកន្លែងត្រឹមត្រូវឱ្យហើយ។', { name }));
  }
  async function saveCategory(name, data) {
    const rows = categoryRows(), names = row => [baseOf(row), T(baseOf(row)), nameOf(row)];
    if (rows.some(row => !row.removed && row.slug !== panel.row?.slug && same(nameOf(row), name))) { badName(fill('មាន «{name}» រួចហើយ', { name })); return; }
    const tiles = rows.filter(row => !row.removed).map(row => row.slug === panel.row?.slug ? { slug: row.slug, name, image: data.image, hidden: !data.on, types: row.types, mine: true } : { slug: row.slug, name: nameOf(row), image: imageOf(row.slug), hidden: row.hidden, types: row.types });
    if (!panel.row) tiles.push({ slug: '', name, image: data.image, hidden: !data.on, types: null, mine: true });
    if (arrange(tiles, () => 1).moved || arrange(tiles, () => 0).moved) {
      goodsAt = 0; await loadGoods();
      if (!goodsAt) { toast(T('មិនអាចរក្សាទុកបានទេ។'), 'error'); return; }
      const plan = arrange(tiles, slug => goodsOfCategory(baseOf(rows.find(row => row.slug === slug) || { slug })).length);
      if (plan.moved) { await saveArranged(name, data, rows, tiles, plan); return; }
    }
    if (rows.some(row => !row.removed && row.slug !== panel.row?.slug && names(row).some(other => same(other, name)))) { badName(fill('មាន «{name}» រួចហើយ', { name })); return; }
    // The name of a deleted category brings that one back, with its products.
    const slug = panel.row?.slug || rows.find(row => row.removed && names(row).some(other => same(other, name)))?.slug || 'c-' + Date.now().toString(36);
    await work(async () => {
      if (files.has(data.image)) await sendImage(slug, files.get(data.image), sending);
      else if (!data.image && imageOf(slug)) await dropImage(slug);
      say(T('កំពុងរក្សាទុក…'));
      await saveLayout(next => {
        let row = next.categories.find(item => item.slug === slug);
        if (!row) { row = { slug, name }; next.categories.push(row); }
        else if (!panel.row) next.categories.push(...next.categories.splice(next.categories.indexOf(row), 1));
        const own = names({ ...row, label: '' }).some(other => same(other, name));
        const sameTypes = !row.types && JSON.stringify(data.types) === JSON.stringify(typesOf(row));
        Object.assign(row, { label: own ? '' : name, hidden: !data.on, removed: false, types: sameTypes && row.name === undefined ? null : panel.row || data.types.length ? data.types : row.types ?? (row.name ? [] : null) });
      });
    }, fill('បានរក្សាទុក «{name}»', { name }));
  }
  // A product keeps its brand as text: a new name is written into each of them.
  async function renameInProducts(items, name) {
    let failed = 0;
    for (const [index, item] of items.entries()) {
      say(`${T('កំពុងប្តូរទំនិញ…')} ${index + 1}/${items.length}`);
      try {
        const product = (await api('/api/products/' + encodeURIComponent(item.id), { silent: true })).data, details = product.listing_details || {};
        await api('/api/products/' + encodeURIComponent(item.id) + '/listing-details', { method: 'PUT', silent: true, body: JSON.stringify({ category: details.category || product.category, subcategory: details.subcategory || product.subcategory || '', detail_type: details.detail_type || product.detail_type || '', specifications: { ...(details.specifications || product.specifications || {}), brand: name }, province_code: details.province_code || '', district_code: details.district_code || '', commune_code: details.commune_code || '', village_code: details.village_code || '' }) });
      } catch { failed += 1; }
    }
    goodsAt = 0; state.productsCacheByKey?.clear?.();
    if (failed) toast(fill('{n} ទំនិញ មិនទាន់ប្តូរឈ្មោះម៉ាកបានទេ។', { n: failed }), 'warning');
  }
  async function saveBrand(name, data) {
    const old = panel.old, names = postList('brand');
    if (names.some(other => !same(other, old) && same(other, name))) { badName(fill('មាន «{name}» រួចហើយ', { name })); return; }
    const slug = brandImageSlug(name), oldSlug = old ? brandImageSlug(old) : '', had = old ? imageOf(oldSlug) : '';
    await work(async () => {
      if (old && old !== name) { goodsAt = 0; await loadGoods(); if (!goodsAt) throw new Error(T('មិនអាចរក្សាទុកបានទេ។')); }
      const items = old && old !== name ? goodsOfBrand(old) : [];
      if (files.has(data.image)) await sendImage(slug, files.get(data.image), sending);
      else if (data.image && had && slug !== oldSlug) await sendImage(slug, await fileFrom(had, 'logo'), sending);
      say(T('កំពុងរក្សាទុក…'));
      await saveBrands(old ? names.map(other => other === old ? name : other) : [name, ...names]);
      if (had && (!data.image || slug !== oldSlug)) await dropImage(oldSlug).catch(() => {});
      if (items.length) await renameInProducts(items, name);
    }, fill('បានរក្សាទុក «{name}»', { name }));
  }
  async function remove() {
    const cat = panel.kind === 'cat', name = cat ? nameOf(panel.row) : panel.old;
    goodsAt = 0; await loadGoods();
    const count = (cat ? goodsOfCategory(baseOf(panel.row)) : goodsOfBrand(panel.old)).length;
    if (cat && count && panel.row.slug === OTHER_SLUG) { toast(fill('«ផ្សេងៗ» មានទំនិញ {count} មិនទាន់លុបបានទេ។', { count }), 'warning'); return; }
    const message = cat ? (count ? fill('មានទំនិញ {count} ក្នុងប្រភេទនេះ។ ទំនិញមិនលុបទេ វានឹងចូលក្នុង «ផ្សេងៗ» ដោយខ្លួនឯង។', { count }) : T('គ្មានទំនិញក្នុងប្រភេទនេះទេ។'))
      : count ? fill('មាន {count} ទំនិញប្រើម៉ាកនេះ។ ទំនិញមិនប្តូរទេ គ្រាន់តែលែងមានម៉ាកនេះឱ្យជ្រើស។', { count }) : T('គ្មានទំនិញប្រើម៉ាកនេះទេ។');
    if (!await appDialog({ title: fill('លុប «{name}»?', { name }), message, confirmLabel: 'លុប', confirmIcon: 'trash', danger: true })) return;
    await work(async () => {
      if (cat) await saveLayout(next => { Object.assign(next.categories.find(row => row.slug === panel.row.slug), { removed: true, label: '' }); });
      else { await saveBrands(postList('brand').filter(other => other !== panel.old)); if (imageOf(brandImageSlug(panel.old))) await dropImage(brandImageSlug(panel.old)).catch(() => {}); }
    }, fill('បានលុប «{name}»', { name }));
  }

  /* ---------- Watermark tab: the numbers beside the sliders ---------- */
  function syncWatermarkNumbers() { $id('imageWatermarkSizeValue').textContent = $id('imageWatermarkFontSize').value; }
  $id('imageWatermarkFontSize').addEventListener('input', syncWatermarkNumbers);

  window.addEventListener('houtly:locale-change', () => { if (isShown() && !isOpen()) render(); });
  window.HoutlySettings = { open: key => { if (key) void openTab(key); else render(); }, leave: leaveWatermark };
})();
