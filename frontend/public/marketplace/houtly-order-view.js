// One order in full: where it goes, its way, the products bought, payment (Note.md 13.40).
// Opened from the order card in the shop chat and from the buyer's list of orders. Loaded after app.js.
(() => {
  'use strict';
  const T = text => marketplaceUiText(text);
  const codeOf = id => String(id || '').slice(0, 8).toUpperCase();
  const forShop = () => can('orders');
  let shopOrders = null, loading = null, owner = '', dialog = null, release = null, current = null, opener = null;

  /* ---------- Finding an order: the buyer's own list, or the shop's ---------- */
  const mine = () => state.session?.user?.id || '';
  function checkOwner() { if (owner !== mine()) { owner = mine(); shopOrders = null; } }
  function find(key) {
    checkOwner();
    const code = codeOf(key);
    return ((forShop() ? shopOrders : state.myOrders) || []).find(order => codeOf(order.id) === code) || null;
  }
  function load() {
    checkOwner();
    return loading ||= (async () => {
      const who = mine();
      if (!forShop()) { await loadOrders(); return; }
      const rows = (await api('/api/admin/orders', { silent: true })).data || [];
      if (who === mine()) shopOrders = rows;
    })().finally(() => { loading = null; });
  }
  // The shop's list and the buyer's list name the same things differently.
  function itemsOf(order) {
    return (order?.order_items || []).map(item => ({
      id: String(item.products?.id || item.product_id || ''), title: item.products?.title || item.title || T('ទំនិញ'), variant: item.variant_label || '',
      photo: item.image_url || (item.products ? productImage(item.products) : ''), price: Number(item.unit_price) || 0, quantity: Number(item.quantity) || 1,
      off: item.fulfillment_status === 'cancelled', step: item.fulfillment_status || 'pending',
      gone: !(item.products?.id || item.title)
    }));
  }
  function statusOf(order, items) {
    if (!forShop() || !items.length) return order.status || 'pending';
    return items.every(item => item.step === 'cancelled') ? 'cancelled' : ['pending', 'processing', 'shipped', 'completed'].find(step => items.some(item => item.step === step)) || order.status || 'pending';
  }
  const countText = (kinds, pieces) => `${kinds} ${T('មុខ')}${pieces ? ` · ${pieces} ${T('ដុំ')}` : ''}`;

  /* ---------- Drawing ---------- */
  function html(order) {
    const items = itemsOf(order), status = statusOf(order, items), off = status === 'cancelled', shop = forShop();
    const phone = String(order.customer_phone || '').trim(), bought = new Set(items.map(item => item.id));
    const row = (name, value) => value ? `<p><span>${name}</span><b data-user-content>${esc(value)}</b></p>` : '';
    const others = shop ? [] : (state.products || []).filter(p => p.listing_type === 'product' && !bought.has(String(p.id)) && productImage(p) && isInStock(p.stock, stockQuantityOf(p))).slice(0, 8);
    return `<header class="ov-head"><button type="button" data-ov-close aria-label="ត្រឡប់ក្រោយ">${ic('chevronLeft', 24)}</button><h2>${esc((ORDER_STATUS_LABELS[status] || [status])[0])}</h2></header>
      <div class="ov-body">
        ${off ? '' : orderStepsHtml(status)}
        <section class="ov-to">${ic('pin', 20)}<div><b data-user-content>${esc(order.customer_name || '')}</b>${phone ? (shop ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" data-user-content>${esc(phone)}</a>` : `<span data-user-content>${esc(phone)}</span>`) : ''}<p data-user-content>${esc(order.delivery_address || '')}</p></div></section>
        <section class="ov-items">${items.map(item => `<${item.gone ? 'div' : 'button type="button" data-ov-product="' + esc(item.id) + '"'} class="ov-item${item.off && !off ? ' is-off' : ''}"><span class="ov-pic">${item.photo ? `<img src="${esc(item.photo)}" alt="" loading="lazy">` : ic('package', 22)}</span><span class="ov-name"><b data-user-content>${esc(item.title)}</b>${item.variant ? `<small data-user-content>${esc(item.variant)}</small>` : ''}</span><span class="ov-price"><b data-user-content>${money(item.price)}</b><small data-user-content>× ${item.quantity}</small></span></${item.gone ? 'div' : 'button'}>`).join('')}
          <p class="ov-sum"><small data-user-content>${esc(countText(items.length, items.reduce((sum, item) => sum + item.quantity, 0)))}</small><span>សរុប</span> <strong data-user-content>${money(order.total)}</strong></p></section>
        <section class="ov-info">${row('លេខបញ្ជាទិញ', '#' + codeOf(order.id))}${row('ថ្ងៃបញ្ជាទិញ', fmtDate(order.created_at))}
          <p><span>ការទូទាត់</span><b><span>${order.payment_method === 'bank_transfer' ? 'KHQR / ផ្ទេរប្រាក់' : 'ប្រាក់សុទ្ធពេលទទួល'}</span></b></p>
          ${off ? '' : `<p><span>ស្ថានភាពទូទាត់</span><b class="${order.payment_status === 'paid' ? 'is-paid' : ''}"><span>${order.payment_status === 'paid' ? 'បានបង់' : 'មិនទាន់បង់'}</span></b></p>`}
          ${row('ចំណាំ', order.delivery_note)}</section>
        ${others.length ? `<section class="ov-more"><h3>ទំនិញផ្សេងទៀត</h3><div>${others.map(p => `<button type="button" data-ov-product="${esc(p.id)}" aria-label="${esc(p.title)}"><img src="${esc(productImage(p))}" alt="" loading="lazy"><b data-user-content>${money(p.display_price ?? p.price)}</b></button>`).join('')}</div></section>` : ''}
      </div>
      <footer class="ov-foot">${shop ? '<button type="button" class="ov-main" data-ov-manage>គ្រប់គ្រងការបញ្ជាទិញ</button>' : `<button type="button" class="${off || status === 'completed' ? '' : 'ov-main'}" data-ov-ask>${ic('chat', 18)}<span>សួរ</span></button>${off || status === 'completed' ? '<button type="button" class="ov-main" data-ov-again>ទិញម្តងទៀត</button>' : ''}`}</footer>`;
  }

  /* ---------- Opening and closing ---------- */
  function ensure() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'hs-ov'; dialog.id = 'orderView';
    document.body.append(dialog);
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    // Escape closes this page only, not the chat behind it.
    dialog.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); } });
    dialog.addEventListener('click', event => {
      const t = event.target, order = current;
      if (t === dialog || t.closest('[data-ov-close]')) { close(); return; }
      const product = t.closest('[data-ov-product]');
      if (product) { leave(() => void openProduct(product.dataset.ovProduct)); return; }
      if (t.closest('[data-ov-ask]')) { leave(() => void window.openHoutlySupportChat?.({ order })); return; }
      if (t.closest('[data-ov-again]')) { leave(() => void buyAgain(order.id)); return; }
      if (t.closest('[data-ov-manage]')) leave(() => { state.adminPanel = 'orders'; void Promise.resolve(showView('admin')).then(() => switchAdminPanel('orders')); });
    });
    return dialog;
  }
  function close(now = false) {
    if (!dialog?.open) return;
    const back = release; release = null; back?.();
    dialog.classList.remove('is-open');
    const finish = () => { dialog.close(); syncBodyScrollLock(); opener?.focus?.({ preventScroll: true }); opener = null; };
    if (now === true || prefersReducedMotion()) finish(); else setTimeout(() => { if (!dialog.classList.contains('is-open')) finish(); }, DRAWER_MOTION_MS);
  }
  // Close everything on top of the page, one history step at a time, then go on.
  function leave(next) {
    close(true);
    setTimeout(() => {
      const sheet = document.getElementById('accSheet')?.open, chat = window.closeHoutlySupportChat?.();
      if (sheet) closeAccSheet({ now: true });
      setTimeout(next, sheet || chat ? 60 : 0);
    }, 60);
  }
  async function open(key) {
    let order = find(key);
    if (!order) { try { await load(); } catch (error) { toast(error.message || 'មិនអាចផ្ទុកការបញ្ជាទិញបានទេ។', 'error'); return; } order = find(key); }
    if (!order) { toast('រកមិនឃើញការបញ្ជាទិញនេះទេ។', 'warning'); return; }
    ensure(); current = order;
    dialog.innerHTML = html(order);
    if (!dialog.open) {
      opener = document.activeElement;
      dialog.showModal(); release = overlayBackGuard(() => { release = null; close(); });
    }
    void dialog.offsetWidth; dialog.classList.add('is-open');
    syncBodyScrollLock();
    // Steps move on in Admin: show what is known at once, then the newest.
    load().then(() => { const fresh = find(key); if (fresh && dialog.open && current === order) { const next = html(fresh); current = fresh; if (next !== html(order)) { const top = dialog.querySelector('.ov-body').scrollTop; dialog.innerHTML = next; dialog.querySelector('.ov-body').scrollTop = top; } } }).catch(() => {});
  }
  window.HoutlyOrder = { open, find, load, itemsOf, countText };
})();
