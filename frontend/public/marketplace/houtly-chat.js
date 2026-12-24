// Houtly chat (Note.md 13.25): customer ↔ shop. A customer has one conversation; an Admin sees every customer.
// Look: the chat of 7inOne (`.tg-chat` in style.css) in the shop's colours. Text only; API in backend/support-chat.js.
(() => {
  'use strict';
  const $id = id => window.HoutlyPrivate.byId(id);
  const modal = $id('supportChat');
  if (!modal) return;
  const T = text => marketplaceUiText(text);
  const PHONE = window.matchMedia('(max-width: 767px)');
  const MOUSE = window.matchMedia('(hover: hover) and (pointer: fine)');
  const box = $id('supportChatMessages'), input = $id('supportChatInput'), send = $id('supportChatSend'), rows = $id('supportChatRows');
  const uid = () => state.session?.user?.id || '';

  let admin = false;          // which side is open
  let chats = null;           // Admin: list of conversations
  let current = null;         // Admin: open conversation
  let messages = null;        // messages on screen; null = loading
  let about = null;           // { title, id? } or { order, items } — product or order asked about, sent with the next message
  const asked = new Set();    // products already sent or taken away: the header button does not offer them again
  let kept = new Map(), keptFor = '';  // messages already seen, by conversation: reopening shows them at once
  let shopOnline = false;     // an Admin has the website open now (`shop_online` from GET /api/chat)
  let turn = 0;               // answers of an earlier conversation are ignored
  let pollTimer = 0, localId = 0, opener = null;
  let releasePanel = null, releaseThread = null;

  const isOpen = () => modal.classList.contains('open');
  const photoOf = chat => chat?.profiles?.avatar_url || '';
  const nameOf = chat => chat?.profiles?.display_name || T('អតិថិជន');
  const TICK = path => `<svg class="tg-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const LOGO = '<span class="tg-av is-logo"><img src="/marketplace/icons/houtly-logo.webp" alt=""></span>';
  // A letter from a name is content: the page translator must leave it alone.
  const faceOf = (...args) => chatAvatarHtml(...args).replace('<span', '<span data-user-content');
  const clock = value => new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  /* ---------- Product in a message ----------
     The message is plain text: «ខ្ញុំចង់សួរអំពី៖ » + name, the product's link on the next line, then the question.
     On screen the first two lines become a card. Older messages have no link and are matched by the exact name. */
  const ASK = 'ខ្ញុំចង់សួរអំពី៖ ';
  const ASKS = [...new Set([ASK, ...Object.values(MARKETPLACE_UI_MESSAGES[ASK] || {})])];
  const LINK = /^https?:\/\/([^/\s]+)\/product\/([\w-]{1,64})$/;
  // An order: its number, then for each product «• name × number» and the product's link.
  const ORDER = /^#([0-9A-F]{8})$/, ITEM = /^• (.+) × (\d{1,4})$/, MORE = /^\+(\d{1,3})$/;
  function linkId(line) {
    const link = LINK.exec((line || '').trim());
    return link && [location.host, new URL(SEO_ORIGIN).host].includes(link[1]) ? link[2] : '';
  }
  function readOrder(order, lines) {
    const items = []; let more = 0;
    for (let item; (item = ITEM.exec(lines[0] || ''));) {
      lines.shift();
      const id = linkId(lines[0]);
      if (id) lines.shift();
      items.push({ title: item[1], quantity: Number(item[2]), id });
    }
    if (!items.length) return null;
    const rest = MORE.exec(lines[0] || '');
    if (rest) { more = Number(rest[1]); lines.shift(); }
    return { order, items, more, rest: lines.join('\n') };
  }
  const orderText = ask => ['#' + ask.order, ...ask.items.flatMap(item => [`• ${item.title} × ${item.quantity}`, item.id && SEO_ORIGIN + '/product/' + item.id]), ask.more && '+' + ask.more].filter(Boolean).join('\n');
  const goods = new Map();     // product id → product, or null while asking / when it is gone
  function readAsk(body) {
    const text = String(body || ''), ask = ASKS.find(words => text.startsWith(words));
    if (!ask) return null;
    const lines = text.slice(ask.length).split('\n'), title = lines[0].trim();
    const order = ORDER.exec(title);
    if (order) return readOrder(order[1], lines.slice(1));
    const id = linkId(lines[1]);
    if (id) return { title, id, rest: lines.slice(2).join('\n') };
    const known = (state.products || []).find(p => p.listing_type === 'product' && String(p.title || '').trim() === title);
    return known ? { title, id: String(known.id), rest: lines.slice(1).join('\n') } : null;
  }
  function productOf(ask) {
    if (goods.get(ask.id)) return goods.get(ask.id);
    const known = (state.products || []).find(p => p.listing_type === 'product' && String(p.id) === ask.id);
    if (known) { goods.set(ask.id, known); return known; }
    if (!goods.has(ask.id)) {
      goods.set(ask.id, null);
      // Found through the search: opening `/api/products/:id` would count as a visit.
      api('/api/products?limit=50&q=' + encodeURIComponent(ask.title.slice(0, 100)), { silent: true }).then(result => {
        const found = (result.data || []).find(p => String(p.id) === ask.id);
        if (found) { goods.set(ask.id, found); if (isOpen() && messages) drawMessages(); }
      }).catch(() => goods.delete(ask.id));
    }
    return null;
  }
  // The order as one card: first product, total and how many. The total comes from the order itself, never from
  // the message, because a customer writes the message.
  let askedOrders = 0;
  function orderHtml(ask) {
    const view = window.HoutlyOrder, order = view?.find(ask.order), first = ask.items[0], items = order ? view.itemsOf(order) : ask.items;
    if (!order && view && (!admin || can('orders')) && Date.now() - askedOrders > 30000) {
      askedOrders = Date.now();
      view.load().then(() => { if (isOpen()) { if (messages) drawMessages(); if (about?.order) syncAbout(); } }).catch(() => {});
    }
    const p = first.id ? productOf(first) : null, photo = items[0]?.photo || (p && productImage(p));
    const pieces = order || !ask.more ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
    return `<button type="button" class="sc-order" data-chat-order="${esc(ask.order)}"><span class="sc-order-no"><b>សួរអំពីការបញ្ជាទិញ</b> <small data-user-content>#${esc(ask.order)}</small></span><span class="sc-item"><span class="sc-item-pic">${photo ? `<img src="${esc(photo)}" alt="">` : ''}</span><span class="sc-item-text"><span class="sc-order-name" data-user-content>${esc(items[0]?.title || first.title)}</span><span data-user-content>${order ? `<b class="sc-order-sum">${money(order.total)}</b> ` : ''}<small class="sc-item-n">${esc(view.countText(order ? items.length : items.length + ask.more, pieces))}</small></span></span></span></button>`;
  }
  function cardHtml(ask) {
    if (ask.order) return orderHtml(ask);
    const p = productOf(ask), photo = p && productImage(p), price = p && Number(p.display_price ?? p.price);
    return `<button type="button" class="sc-item" data-chat-product="${esc(ask.id)}"><span class="sc-item-pic">${photo ? `<img src="${esc(photo)}" alt="">` : ''}</span><span class="sc-item-text"><small>សួរអំពី</small><b data-user-content>${esc(p?.title || ask.title)}</b>${price > 0 ? `<span class="sc-item-price" data-user-content>${money(price)}</span>` : ''}</span></button>`;
  }
  function previewOf(text) {
    return String(text || '').replace(/\nhttps?:\/\/\S*(?=\n|$)/g, '');
  }

  /* ---------- Drawing ---------- */
  function drawMessages(toEnd = false) {
    const nearEnd = toEnd || box.scrollHeight - box.scrollTop - box.clientHeight < 110;
    if (!messages) {
      box.innerHTML = '<div class="sc-wait" role="status" aria-label="កំពុងផ្ទុកសារ">' + ['46%', '62%', '38%'].map((width, i) => `<span class="skeleton${i === 1 ? ' is-own' : ''}" style="width:${width}"></span>`).join('') + '</div>';
      return;
    }
    let lastDay = '';
    box.innerHTML = messages.map((m, i) => {
      const own = (m.sender_role === 'admin') === admin, day = chatDayLabel(m.created_at);
      const next = messages[i + 1], prev = messages[i - 1];
      const last = !next || next.sender_role !== m.sender_role || chatDayLabel(next.created_at) !== day;
      const chip = day && day !== lastDay ? `<div class="tg-day"><span>${esc(day)}</span></div>` : '';
      if (day) lastDay = day;
      const avatar = own ? '' : admin ? faceOf(nameOf(current), photoOf(current), current?.user_id, 'tg-av-xs') : LOGO.replace('tg-av ', 'tg-av tg-av-xs ');
      const tick = !own ? '' : m.failed ? TICK('<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16h.01"/>') : m.sending ? TICK('<circle cx="12" cy="12" r="7"/><path d="M12 8.5V12l2 1.5"/>') : TICK('<path d="m5 12.5 4 4L18 7.5"/>');
      const ask = readAsk(m.body), text = ask ? ask.rest : m.body || '';
      const bubble = `${text ? `<p data-user-content>${esc(text).replace(/\n/g, '<br>')}</p>` : ''}<small class="tg-meta">${clock(m.created_at)}${tick}</small>`;
      return chip + `<div class="tg-msg ${own ? 'own' : 'other'}${last ? ' is-last' : ''}${prev && prev.sender_role !== m.sender_role ? ' is-gap' : ''}${m.failed ? ' is-failed' : ''}">${avatar}${m.failed
        ? `<button type="button" class="tg-bubble" data-chat-retry="${esc(m.id)}">${bubble}<span class="sc-retry">មិនទាន់ផ្ញើ · ចុចដើម្បីផ្ញើម្តងទៀត</span></button>` : `<div class="tg-bubble${ask ? ' has-item' : ''}">${ask ? cardHtml(ask) : ''}${bubble}</div>`}</div>`;
    }).join('') || `<p class="tg-hello">${admin ? 'មិនទាន់មានសារទេ' : 'សួរអំពីទំនិញ ម៉ូដែល ឬការបញ្ជាទិញ'}</p>`;
    if (nearEnd) box.scrollTop = box.scrollHeight;
  }
  function drawRows() {
    if (!chats) { rows.innerHTML = Array.from({ length: 4 }, () => '<div class="tg-row-wrap"><span class="tg-row"><span class="tg-av skeleton"></span><span class="tg-row-body"><span class="tg-l1"><span class="skeleton chat-sk-name" style="width:45%"></span></span><span class="tg-l2"><span class="skeleton chat-sk-text" style="width:75%"></span></span></span></span></div>').join(''); return; }
    const find = $id('supportChatSearch').value.trim().toLowerCase();
    const list = chats.filter(chat => (chat.last_message_preview || chat.id === current?.id) && (!find || (nameOf(chat) + ' ' + (chat.profiles?.phone || '') + ' ' + chat.last_message_preview).toLowerCase().includes(find)));
    rows.innerHTML = list.map(chat => `<div class="tg-row-wrap"><button type="button" class="tg-row${chat.unread_admin_count ? ' unread' : ''}${chat.id === current?.id ? ' active' : ''}" data-chat-id="${esc(chat.id)}">${faceOf(nameOf(chat), photoOf(chat), chat.user_id)}<span class="tg-row-body"><span class="tg-l1"><b data-user-content>${esc(nameOf(chat))}</b><time>${esc(chatDayLabel(chat.last_message_at) === 'ថ្ងៃនេះ' ? clock(chat.last_message_at) : chatListTime(chat.last_message_at))}</time></span><span class="tg-l2"><span data-user-content>${esc(previewOf(chat.last_message_preview))}</span>${chat.unread_admin_count ? `<span class="tg-badge">${chat.unread_admin_count > 99 ? '99+' : chat.unread_admin_count}</span>` : ''}</span></span></button></div>`).join('')
      || `<p class="tg-empty">${find ? 'រកមិនឃើញសន្ទនា' : 'មិនទាន់មានសារពីអតិថិជនទេ'}</p>`;
  }
  function drawHead() {
    $id('supportChatAvatar').innerHTML = admin ? faceOf(nameOf(current), photoOf(current), current?.user_id) : LOGO + (shopOnline ? `<i class="tg-dot" role="img" aria-label="${esc(T('អនឡាញ'))}" title="${esc(T('អនឡាញ'))}"></i>` : '');
    const title = $id('supportChatTitle'), sub = $id('supportChatSub'), phone = admin ? current?.profiles?.phone || '' : '';
    title.textContent = admin ? nameOf(current) : 'Houtly';
    sub.innerHTML = phone ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" data-user-content>${esc(phone)}</a>` : admin ? 'អតិថិជន' : '';
    sub.hidden = !admin;
  }
  function syncAbout() {
    $id('supportChatAbout').hidden = !about;
    $id('supportChatAboutText').innerHTML = !about ? '' : about.id || about.order ? cardHtml(about) : `<span class="sc-item-text"><small>សួរអំពី</small><b data-user-content>${esc(about.title)}</b></span>`;
    syncInput();
  }
  function syncInput() {
    input.style.height = 'auto'; input.style.height = Math.min(140, input.scrollHeight) + 'px';
    send.disabled = !input.value.trim() && !about;
  }
  // The panel cannot take focus until its opening transition has begun, so ask again shortly after.
  const focusInput = () => { if (MOUSE.matches) [0, 60, 330].forEach(wait => setTimeout(() => { if (isOpen() && modal.classList.contains('is-thread') && !modal.contains(document.activeElement)) input.focus({ preventScroll: true }); }, wait)); };  // phones: the keyboard waits for a tap

  /* ---------- Loading ---------- */
  function takeMessages(list, toEnd) {
    const same = messages && list.length === messages.length && list.at(-1)?.id === messages.at(-1)?.id;
    if (same) return;
    const grew = messages && list.length > messages.length;
    messages = list; kept.set(current?.id || 'shop', list);
    drawMessages(toEnd || (grew && list.at(-1)?.sender_role === (admin ? 'admin' : 'user')));
  }
  async function loadThread(toEnd = false) {
    const mine = turn, chat = current;
    try {
      const data = (await api(admin ? '/api/admin/chats/' + encodeURIComponent(chat.id) : '/api/chat', { silent: true })).data || {};
      if (mine !== turn || messages?.some(m => m.sending)) return;
      takeMessages([...(data.messages || []), ...(messages || []).filter(m => m.failed)], toEnd);
      if (admin) { if (chat.unread_admin_count) { chat.unread_admin_count = 0; drawRows(); } countAdmin(); }
      else { setBadge(0); if (shopOnline !== (data.shop_online === true)) { shopOnline = !shopOnline; drawHead(); } }
    } catch (error) {
      if (mine === turn && !messages) box.innerHTML = `<p class="tg-hello">${esc(error.message || 'មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។')}</p>`;
    }
  }
  async function loadChats() {
    try {
      const list = (await api('/api/admin/chats', { silent: true })).data || [];
      const open = list.find(chat => chat.id === current?.id);
      if (open) { open.unread_admin_count = 0; current = open; }
      const key = data => JSON.stringify((data || []).map(chat => [chat.id, chat.last_message_at, chat.unread_admin_count]));
      const changed = !chats || key(chats) !== key(list);
      chats = list; countAdmin();
      if (admin && isOpen() && changed) drawRows();
    } catch (error) {
      if (admin && isOpen() && !chats) rows.innerHTML = `<p class="tg-empty">${esc(error.message || 'មិនអាចផ្ទុកបញ្ជី Chat បានទេ។')}</p>`;
    }
  }
  function poll() {
    clearTimeout(pollTimer);
    if (!isOpen()) return;
    pollTimer = setTimeout(async () => {
      if (!document.hidden && uid()) await Promise.all([admin ? loadChats() : null, (!admin || current) ? loadThread() : null]);
      poll();
    }, 8000);
  }

  /* ---------- Opening and closing ---------- */
  function openThread(chat) {
    if (keptFor !== uid()) { kept = new Map(); keptFor = uid(); }
    turn += 1; current = chat; messages = kept.get(chat?.id || 'shop') || null;
    input.value = ''; syncInput();
    modal.classList.remove('is-empty'); modal.classList.add('is-thread');
    drawHead(); drawMessages(true); if (admin) drawRows();
    if (admin && MOUSE.matches) input.focus({ preventScroll: true });
    if (admin && PHONE.matches && !releaseThread) releaseThread = overlayBackGuard(() => { releaseThread = null; closeThread(); });
    focusInput();
    void loadThread(true);
  }
  function closeThread() {
    const release = releaseThread; releaseThread = null; release?.();
    turn += 1; current = null; messages = null;
    modal.classList.remove('is-thread'); modal.classList.add('is-empty');
    drawRows();
  }
  // The product page's own button always brings its product; the other chat buttons do so once per product.
  function topicOf(topic, product, order) {
    if (order?.id) {
      const lines = (order.order_items || []).map(item => {
        const p = item.products || {}, id = p.id || item.product_id;
        if (p.id) goods.set(String(p.id), p);
        return { title: [p.title, item.variant_label].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim().slice(0, 100) || T('ទំនិញ'), quantity: Number(item.quantity) || 1, id: p.id ? String(id) : '' };
      });
      if (lines.length) return { order: String(order.id).slice(0, 8).toUpperCase(), items: lines.slice(0, 5), more: Math.max(0, lines.length - 5) };
    }
    const onPage = !topic && !product && $id('view-product')?.classList.contains('active') ? state.currentProduct : null;
    const item = product || (onPage && !asked.has(String(onPage.id)) ? onPage : null);
    if (item?.id && item.title) { goods.set(String(item.id), item); return { title: String(item.title).trim().slice(0, 300), id: String(item.id) }; }
    const title = String(topic || '').trim().slice(0, 300);
    return title ? { title } : null;
  }
  function openChat({ about: topic = '', product = null, order = null } = {}) {
    if (!uid()) { toast('សូមចូលគណនី Houtly ជាមុនសិន។', 'warning'); openAuth(); return; }
    if (!isOpen()) opener = document.activeElement;
    admin = can('chat');
    modal.classList.toggle('is-solo', !admin);
    about = admin ? null : topicOf(topic, product, order);
    // Admin: go back to the list while the panel is still hidden, so only the panel moves when it opens.
    if (admin) { const still = !isOpen(); modal.classList.toggle('is-still', still); closeThread(); if (still) { void modal.offsetWidth; modal.classList.remove('is-still'); } }
    if (!isOpen()) { openModal('supportChat'); releasePanel = overlayBackGuard(() => { releasePanel = null; closeChat(); }); }
    if (admin) void loadChats(); else openThread(null);
    syncAbout(); poll();
  }
  function dropAbout() { if (about?.id) asked.add(about.id); about = null; syncAbout(); }
  function showProduct(id) {
    const here = $id('view-product')?.classList.contains('active') && String(state.currentProduct?.id) === id;
    closeChat();
    if (!here) setTimeout(() => void openProduct(id), 60);  // after the panel's own Back step
  }
  function closeChat() {
    if (!isOpen()) return;
    clearTimeout(pollTimer);
    const releases = [releaseThread, releasePanel]; releaseThread = releasePanel = null; releases.forEach(release => release?.());
    turn += 1;
    closeModal('supportChat');
    opener?.focus?.({ preventScroll: true }); opener = null;
  }
  window.openHoutlySupportChat = openChat;
  window.closeHoutlySupportChat = () => { const was = isOpen(); closeChat(); return was; };

  /* ---------- Sending: the message shows at once ---------- */
  async function post(message) {
    const chat = current;
    message.sending = true; message.failed = false; drawMessages(true);
    try {
      const saved = (await api(admin ? '/api/admin/chats/' + encodeURIComponent(chat.id) + '/messages' : '/api/chat/messages', { method: 'POST', body: JSON.stringify({ body: message.body }), silent: true })).data?.message;
      Object.assign(message, saved || {}, { sending: false });
      if (chat) { chat.last_message_preview = message.body.slice(0, 180); chat.last_message_at = message.created_at; chats.sort((a, b) => String(b.last_message_at).localeCompare(String(a.last_message_at))); drawRows(); }
    } catch (error) {
      Object.assign(message, { sending: false, failed: true });
      toast(error.message || 'មិនអាចផ្ញើសារបានទេ។', 'error');
    }
    if (messages?.includes(message)) drawMessages();
  }
  $id('supportChatForm').addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if ((!text && !about) || !messages) return;
    const body = [about && T(ASK) + (about.order ? orderText(about) : about.title), about?.id && SEO_ORIGIN + '/product/' + about.id, text].filter(Boolean).join('\n');
    const message = { id: 'local-' + (++localId), sender_role: admin ? 'admin' : 'user', body, created_at: new Date().toISOString() };
    messages.push(message);
    dropAbout(); input.value = ''; syncInput(); if (MOUSE.matches) input.focus({ preventScroll: true });
    void post(message);
  });
  input.addEventListener('input', syncInput);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && MOUSE.matches) { event.preventDefault(); $id('supportChatForm').requestSubmit(); }
  });
  $id('supportChatSearch').addEventListener('input', () => { if (chats) drawRows(); });
  modal.addEventListener('click', event => {
    const t = event.target;
    const row = t.closest('[data-chat-id]');
    if (row) { const chat = chats?.find(item => item.id === row.dataset.chatId); if (chat && chat !== current) openThread(chat); return; }
    if (t.closest('[data-chat-back]')) { if (admin) closeThread(); else closeChat(); return; }
    if (t === modal || t.closest('[data-chat-close]')) { closeChat(); return; }
    if (t.closest('[data-chat-about-x]')) { dropAbout(); return; }
    const item = t.closest('[data-chat-product]');
    if (item) { showProduct(item.dataset.chatProduct); return; }
    const order = t.closest('[data-chat-order]');
    if (order) { if (admin && !can('orders')) toast('អ្នកមិនមានសិទ្ធិធ្វើការនេះទេ។', 'warning'); else void window.HoutlyOrder?.open(order.dataset.chatOrder); return; }
    const retry = t.closest('[data-chat-retry]');
    if (retry) { const message = messages?.find(m => m.id === retry.dataset.chatRetry); if (message && !message.sending) void post(message); }
  });
  // A profile photo that no longer loads becomes the letter again.
  modal.addEventListener('error', event => {
    const face = event.target.closest?.('.tg-av:not(.is-logo)');
    if (face) { const holder = document.createElement('div'); holder.innerHTML = faceOf(event.target.alt, '', '', face.classList.contains('tg-av-xs') ? 'tg-av-xs' : ''); face.replaceWith(holder.firstChild); }
  }, true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && isOpen() && !document.querySelector('#orderView[open]')) closeChat(); });
  PHONE.addEventListener?.('change', () => { if (isOpen()) closeChat(); });
  window.addEventListener('houtly:locale-change', () => { if (isOpen()) { drawHead(); drawMessages(); if (admin) drawRows(); } });

  /* ---------- Number of unread messages on the chat buttons ---------- */
  const badges = [...document.querySelectorAll('.header-shortcuts [data-support-chat], #mobileMarketNav [data-support-chat], .ad-nav[data-support-chat], .ad-tab[data-support-chat]')].map(button => {
    const badge = document.createElement('b'); badge.className = 'saved-count-badge sc-count'; badge.hidden = true; button.append(badge); return badge;
  });
  function setBadge(n) { badges.forEach(badge => { badge.textContent = n > 99 ? '99+' : String(n || ''); badge.hidden = !n; }); }
  const countAdmin = () => setBadge((chats || []).reduce((sum, chat) => sum + (Number(chat.unread_admin_count) || 0), 0));
  let countedFor = '', countedAt = 0;
  async function count() {
    const id = uid();
    if (id !== countedFor) { countedFor = id; countedAt = 0; chats = null; kept.clear(); setBadge(0); if (!id) { closeChat(); return; } }
    if (!id || document.hidden || isOpen() || Date.now() - countedAt < 60000 || !state.me) return;
    countedAt = Date.now();
    if (can('chat')) { await loadChats(); return; }
    // Read-only and under the customer's own row access, so looking does not mark anything as read.
    try {
      const { data } = await state.supabase.from('support_conversations').select('unread_user_count').eq('user_id', id).eq('status', 'open');
      if (uid() === id && !isOpen()) setBadge((data || []).reduce((sum, row) => sum + (Number(row.unread_user_count) || 0), 0));
    } catch {}
  }
  setInterval(count, 3000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { countedAt = 0; void count(); } });
  syncInput();
})();
