// Admin › «ការបញ្ជាទិញ» for the Admin and staff, and the staff list in Admin › ការកំណត់ (Note.md 13.36). Loaded after app.js.
(() => {
  'use strict';
  const $id = id => window.HoutlyPrivate.byId(id);
  const box = $id('adminOrderList'), search = $id('adminOrderSearch');
  if (!box) return;
  const T = text => marketplaceUiText(text);

  /* ---------- Orders ---------- */
  const TABS = [['pending', 'ថ្មី'], ['processing', 'រៀបចំ'], ['shipped', 'កំពុងដឹក'], ['completed', 'បានទទួល'], ['cancelled', 'បានបោះបង់']];
  const NEXT = { pending: ['processing', 'បញ្ជាក់', 'check'], processing: ['shipped', 'ចេញដឹក', 'truck'], shipped: ['completed', 'បានទទួល', 'check'] };
  let orders = null, tab = 'pending', owner = '', loading = null, loadedAt = 0, failed = false;
  // Each item has its own step; the order stands at the step of the item that is furthest behind.
  const stepOf = order => {
    const steps = order.order_items.map(item => item.fulfillment_status || 'pending');
    return steps.length && steps.every(step => step === 'cancelled') ? 'cancelled' : ['pending', 'processing', 'shipped', 'completed'].find(step => steps.includes(step)) || order.status || 'pending';
  };
  const code = order => '#' + String(order.id).slice(0, 8).toUpperCase();
  const when = iso => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '' : fmtDate(iso) + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
  const shown = () => state.adminPanel === 'orders' && $id('view-admin')?.classList.contains('active');

  function cardHtml(order) {
    const step = stepOf(order), next = NEXT[step], paid = order.payment_status === 'paid', phone = String(order.customer_phone || '').trim();
    const method = order.payment_method === 'bank_transfer' ? 'KHQR / ផ្ទេរប្រាក់' : 'ប្រាក់សុទ្ធពេលទទួល';
    return `<article class="or-card" data-order="${esc(order.id)}">
      <header><b>${esc(code(order))}</b><time>${esc(when(order.created_at))}</time></header>
      <ul>${order.order_items.map(item => `<li${item.fulfillment_status === 'cancelled' && step !== 'cancelled' ? ' class="is-off"' : ''}><span class="or-pic">${item.image_url ? `<img src="${esc(item.image_url)}" alt="" loading="lazy">` : ic('package', 18)}</span><span><b data-user-content>${esc(item.title || T('ទំនិញ'))}</b><small>${item.variant_label ? `<span data-user-content>${esc(item.variant_label)}</span> · ` : ''}${esc(money(item.unit_price))} × ${Number(item.quantity) || 1}</small></span></li>`).join('')}</ul>
      <div class="or-who"><b data-user-content>${esc(order.customer_name || T('អ្នកទិញ'))}</b>${phone ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}">${ic('call', 16)}<span>${esc(phone)}</span></a>` : ''}${order.delivery_address ? `<p>${ic('pin', 16)}<span data-user-content>${esc(order.delivery_address)}</span></p>` : ''}${order.delivery_note ? `<p>${ic('edit', 16)}<span data-user-content>${esc(order.delivery_note)}</span></p>` : ''}</div>
      <div class="or-pay"><strong>${esc(money(order.total))}</strong><span>${esc(T(method))}</span>${step === 'cancelled' ? '' : `<button type="button" class="${paid ? 'is-paid' : ''}" data-order-paid title="${esc(T(paid ? 'ប្តូរជា មិនទាន់បង់' : 'ប្តូរជា បានបង់'))}">${ic(paid ? 'check' : 'wallet', 16)}<span>${esc(T(paid ? 'បានបង់' : 'មិនទាន់បង់'))}</span></button>`}</div>
      ${next ? `<footer>${['pending', 'processing'].includes(step) ? `<button type="button" class="or-cancel" data-order-step="cancelled">${esc(T('បោះបង់'))}</button>` : ''}<button type="button" class="or-next" data-order-step="${next[0]}">${ic(next[2], 18)}<span>${esc(T(next[1]))}</span></button></footer>` : ''}
    </article>`;
  }
  function draw() {
    if (!orders) {
      box.innerHTML = failed ? `<p class="ad-empty">${esc(T('មិនអាចផ្ទុកការបញ្ជាទិញបានទេ។'))} <button type="button" class="hs-link" data-order-reload>${esc(T('ព្យាយាមម្តងទៀត'))}</button></p>` : '<div class="ad-loading" role="status">' + '<span class="skeleton"></span>'.repeat(3) + '</div>';
      return;
    }
    const q = search.value.trim().toLowerCase(), digits = q.replace(/\D/g, '');
    const found = orders.filter(order => !q || [code(order), order.customer_name, ...order.order_items.map(item => item.title)].join(' ').toLowerCase().includes(q) || (digits.length > 2 && String(order.customer_phone || '').replace(/\D/g, '').includes(digits)));
    const groups = Object.fromEntries(TABS.map(([key]) => [key, found.filter(order => stepOf(order) === key)]));
    // While searching, show the first step that has a match.
    const open = q && !groups[tab].length ? TABS.find(([key]) => groups[key].length)?.[0] || tab : tab;
    const html = `<div class="ad-seg" role="tablist">${TABS.map(([key, name]) => `<button type="button" role="tab" aria-selected="${key === open}" class="${key === open ? 'is-active' : ''}" data-order-tab="${key}">${esc(T(name))} <small>${groups[key].length}</small></button>`).join('')}</div>
      ${groups[open].length ? `<div class="or-list">${groups[open].map(cardHtml).join('')}</div>` : `<p class="ad-empty">${esc(T('មិនទាន់មានការបញ្ជាទិញនៅទីនេះទេ។'))}</p>`}`;
    if (box.dataset.html === html && box.childElementCount) return;
    box.dataset.html = html; box.innerHTML = html;
  }
  function badge() {
    const n = (orders || []).filter(order => stepOf(order) === 'pending').length;
    document.querySelectorAll('[data-orders-new]').forEach(node => { node.textContent = n > 99 ? '99+' : String(n || ''); node.hidden = !n; });
  }
  function load() {
    return loading ||= (async () => {
      const id = state.session?.user?.id;
      try {
        const rows = (await api('/api/admin/orders', { silent: true })).data || [];
        if (id !== state.session?.user?.id) return;
        orders = rows.map(order => ({ ...order, order_items: order.order_items || [] })); failed = false; loadedAt = Date.now();
      } catch (error) { failed = true; if (orders && shown()) toast(error.message || T('មិនអាចផ្ទុកការបញ្ជាទិញបានទេ។'), 'error'); }
      if (shown()) draw();
      badge();
    })().finally(() => { loading = null; });
  }
  async function send(order, change, button) {
    if (button.disabled) return;
    if (change.status === 'cancelled' && !await appDialog({ mode: 'confirm', title: 'បោះបង់ការបញ្ជាទិញនេះ?', message: 'ទំនិញនឹងចូលស្តុកវិញ ហើយអ្នកទិញនឹងដឹង។', confirmLabel: 'បោះបង់ការបញ្ជាទិញ', danger: true })) return;
    const card = button.closest('.or-card');
    card.querySelectorAll('button').forEach(node => { node.disabled = true; });
    try {
      await api('/api/admin/orders/' + encodeURIComponent(order.id), { method: 'PATCH', body: JSON.stringify(change) });
      if (change.payment_status) { order.payment_status = change.payment_status; toast(T(change.payment_status === 'paid' ? 'បានកត់ថា បង់ប្រាក់រួច' : 'បានកត់ថា មិនទាន់បង់')); }
      if (change.status) { order.order_items.forEach(item => { if (item.fulfillment_status !== 'cancelled') item.fulfillment_status = change.status; }); await uxRemove(card); toast(`${code(order)} · ${T(TABS.find(([key]) => key === change.status)[1])}`); }
      delete box.dataset.html; draw(); badge();
    } catch (error) {
      toast(error.message || T('មិនអាចធ្វើបានទេ។'), 'error');
      // Someone else may have moved it: show how it really stands.
      delete box.dataset.html; draw(); void load();
    }
  }
  box.addEventListener('click', event => {
    const t = event.target, pick = t.closest('[data-order-tab]');
    if (pick) { tab = pick.dataset.orderTab; draw(); return; }
    if (t.closest('[data-order-reload]')) { failed = false; draw(); void load(); return; }
    const order = orders?.find(row => String(row.id) === t.closest('[data-order]')?.dataset.order);
    if (!order) return;
    const step = t.closest('[data-order-step]'), pay = t.closest('[data-order-paid]');
    if (step) void send(order, { status: step.dataset.orderStep }, step);
    else if (pay) void send(order, { payment_status: order.payment_status === 'paid' ? 'unpaid' : 'paid' }, pay);
  });
  search.addEventListener('input', draw);
  window.addEventListener('houtly:locale-change', () => { if (shown()) draw(); if (staffBox?.isConnected && !editing) drawStaff(); });
  window.HoutlyOrders = { open() { draw(); void load(); } };
  // New orders appear by themselves: every 20 s on this page, every minute for the number on the menu.
  setInterval(() => {
    const id = state.session?.user?.id || '';
    if (id !== owner) { owner = id; orders = null; people = null; loadedAt = 0; failed = false; tab = 'pending'; badge(); }
    if (!id || !can('orders') || document.hidden || !$id('view-admin')?.classList.contains('active')) return;
    if (Date.now() - loadedAt > (shown() ? 20000 : 60000) && !box.querySelector('button:disabled')) { loadedAt = Date.now(); void load(); }
  }, 3000);

  /* ---------- The team (owner only) ---------- */
  const PERM_NAMES = { post: 'ផុសទំនិញ', edit: 'កែទំនិញ', delete: 'លុបទំនិញ', orders: 'គ្រប់គ្រងការបញ្ជាទិញ', chat: 'តបឆាតអតិថិជន', settings: 'កែការកំណត់ហាង' };
  const USUAL = ['post', 'edit', 'delete', 'orders', 'chat'];
  let people = null, staffBox = null, editing = '';   // editing = '' | 'new' | a person's id
  const summary = person => person.role === 'admin' ? `<span class="is-admin">${esc(T('Admin ពេញ'))}</span>` : esc(person.perms.map(perm => T(PERM_NAMES[perm])).join(' · '));
  function formHtml(person) {
    const role = person?.role || 'staff', perms = person?.role === 'staff' ? person.perms : USUAL;
    const field = (name, label, max, value = '') => `<label class="st-field"><span class="st-label">${esc(T(label))}</span><input class="st-in" type="text" name="${name}" maxlength="${max}" value="${esc(value)}" autocomplete="off" data-user-content></label>`;
    return `<form class="or-person" data-person="${esc(person?.id || '')}" novalidate>
      <div class="or-two">${person ? '' : field('account', '@username, Telegram ID ឬអ៊ីមែល', 254)}${field('name', person ? 'ឈ្មោះ' : 'ឈ្មោះ (មិនចាំបាច់)', 60, person?.name)}</div>
      <fieldset><legend class="st-label">${esc(T('តួនាទី'))}</legend><div class="or-roles">${[['staff', 'បុគ្គលិក'], ['admin', 'Admin ពេញ']].map(([key, name]) => `<label class="or-tick"><input type="radio" name="role" value="${key}"${role === key ? ' checked' : ''}><span>${esc(T(name))}</span></label>`).join('')}</div></fieldset>
      <p class="st-info" data-for="admin"${role === 'admin' ? '' : ' hidden'}>${esc(T('ធ្វើបានគ្រប់យ៉ាង លើកលែងតែបន្ថែម ឬដកបុគ្គលិក។'))}</p>
      <fieldset data-for="staff"${role === 'staff' ? '' : ' hidden'}><legend class="st-label">${esc(T('ធីកអ្វីដែលគាត់អាចធ្វើ។'))}</legend><div class="or-perms">${TEAM_PERMS.map(perm => `<label class="or-tick"><input type="checkbox" name="perm" value="${perm}"${perms.includes(perm) ? ' checked' : ''}><span>${esc(T(PERM_NAMES[perm]))}</span></label>`).join('')}</div></fieldset>
      ${person ? '' : `<p class="st-info">${esc(T('គាត់ត្រូវចូលគណនី Houtly ម្តងជាមុនសិន។ បើប្រើ @username ត្រូវចូលដោយ Telegram។'))}</p>`}
      <div class="or-acts"><button type="button" class="or-cancel" data-person-close>${esc(T('បោះបង់'))}</button><button type="submit" class="or-next">${ic(person ? 'check' : 'plus', 18)}<span>${esc(T(person ? 'រក្សាទុក' : 'បន្ថែមបុគ្គលិក'))}</span></button></div>
    </form>`;
  }
  const rowHtml = person => editing === String(person.id) ? `<li>${formHtml(person)}</li>` : `<li class="st-row no-grip" data-row="${esc(person.id)}"><span class="st-thumb"><span class="st-mono" data-user-content>${esc(Array.from(person.name || '?')[0].toUpperCase())}</span></span>
      <span class="or-staff-name"><b data-user-content>${esc(person.name)}</b><small data-user-content>${esc(person.account || '')}</small><small>${summary(person)}</small></span>
      <span class="or-staff-btns"><button type="button" data-staff-edit="${esc(person.id)}" aria-label="${esc(T('កែសិទ្ធិ'))} ${esc(person.name)}" title="${esc(T('កែសិទ្ធិ'))}">${ic('pencil', 18)}</button><button type="button" class="or-staff-x" data-staff-remove="${esc(person.id)}" aria-label="${esc(T('លុប'))} ${esc(person.name)}" title="${esc(T('លុប'))}">${ic('trash', 18)}</button></span></li>`;
  function drawStaff(focus = '') {
    staffBox.innerHTML = `${editing === 'new' ? formHtml(null) : `<div class="st-top"><span></span><button type="button" class="st-link" data-staff-new>${ic('plus', 18)}<span>${esc(T('បន្ថែមបុគ្គលិក'))}</span></button></div>`}
      ${!people ? '<div class="ad-loading" role="status"><span class="skeleton"></span></div>' : people.length ? `<ul class="st-rows or-staff">${people.map(rowHtml).join('')}</ul>` : `<p class="st-none">${esc(T('មិនទាន់មានបុគ្គលិកទេ។'))}</p>`}`;
    if (focus) staffBox.querySelector(focus)?.focus({ preventScroll: true });
  }
  async function savePerson(form) {
    const id = form.dataset.person, before = people?.find(row => String(row.id) === id), value = name => form.elements[name]?.value.trim() || '';
    const role = form.elements.role.value, perms = [...form.querySelectorAll('[name="perm"]:checked')].map(node => node.value), account = form.elements.account;
    if (account && !value('account')) { account.setAttribute('aria-invalid', 'true'); account.focus(); return; }
    if (role === 'staff' && !perms.length) { toast(T('សូមធីកសិទ្ធិយ៉ាងតិចមួយ។'), 'warning'); return; }
    if (role === 'admin' && before?.role !== 'admin' && !await appDialog({ mode: 'confirm', title: 'ដាក់ជា Admin ពេញ?', message: 'គាត់នឹងអាចប្តូរការកំណត់ទាំងអស់ លុបទំនិញ និងបិទវេបសាយបណ្តោះអាសន្ន។', confirmLabel: 'យល់ព្រម' })) return;
    const button = form.querySelector('[type="submit"]'); button.disabled = true;
    try {
      people = (await api('/api/admin/staff' + (id ? '/' + encodeURIComponent(id) : ''), { method: id ? 'PATCH' : 'POST', body: JSON.stringify({ account: value('account'), name: value('name'), role, perms }) })).data;
      editing = ''; drawStaff(); toast(T(id ? 'បានរក្សាទុកសិទ្ធិ' : 'បានបន្ថែមបុគ្គលិក'));
      const row = staffBox.querySelector(`[data-row="${CSS.escape(id || String(people.at(-1)?.id))}"]`); if (row) uxFlash(row);
    } catch (error) { button.disabled = false; toast(error.message || T('មិនអាចរក្សាទុកសិទ្ធិបានទេ។'), 'error'); }
  }
  async function openStaff(root) {
    root.innerHTML = '<div class="or-staff-box"></div>'; staffBox = root.firstElementChild; editing = '';
    const here = staffBox;
    here.addEventListener('submit', event => { event.preventDefault(); void savePerson(event.target); });
    here.addEventListener('change', event => { if (event.target.name === 'role') event.target.form.querySelectorAll('[data-for]').forEach(part => { part.hidden = part.dataset.for !== event.target.value; }); });
    here.addEventListener('click', async event => {
      const t = event.target, edit = t.closest('[data-staff-edit]'), drop = t.closest('[data-staff-remove]');
      if (t.closest('[data-staff-new]')) { editing = 'new'; drawStaff('[name="account"]'); return; }
      if (t.closest('[data-person-close]')) { editing = ''; drawStaff(); return; }
      if (edit) { editing = edit.dataset.staffEdit; drawStaff('[name="name"]'); return; }
      if (!drop || !await appDialog({ mode: 'confirm', title: 'ដកបុគ្គលិកនេះចេញ?', message: 'គាត់នឹងលែងអាចផុស តបឆាត និងមើលការបញ្ជាទិញ។', confirmLabel: 'លុប', danger: true })) return;
      try { const next = (await api('/api/admin/staff/' + encodeURIComponent(drop.dataset.staffRemove), { method: 'DELETE' })).data; await uxRemove(drop.closest('.st-row')); people = next; drawStaff(); toast(T('បានដកចេញ។')); }
      catch (error) { toast(error.message || T('មិនអាចដកបុគ្គលិកបានទេ។'), 'error'); }
    });
    drawStaff();
    try { const rows = (await api('/api/admin/staff', { silent: true })).data || []; const same = JSON.stringify(rows) === JSON.stringify(people); people = rows; if (!same && here.isConnected && !editing) drawStaff(); }
    catch (error) { toast(error.message || T('មិនអាចផ្ទុកបញ្ជីបុគ្គលិកបានទេ។'), 'error'); if (!people && here.isConnected) here.querySelector('.ad-loading')?.remove(); }
  }
  window.HoutlyStaff = { open(root) { if (staffBox?.isConnected && root.contains(staffBox)) { drawStaff(); return; } void openStaff(root); } };
})();
