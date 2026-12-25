// Houtly «Post Bot»: a Telegram bot used only for posting. The shop Admin sends photos and publishes a product or a skin.
// Separate from the upload/login bot (TELEGRAM_BOT_TOKEN) and the Order Bot (ORDER_BOT_TOKEN).
// Env (Render): POST_BOT_TOKEN; PUBLIC_APP_URL is recommended. The webhook secret is derived from the token.
// Who may post: the Telegram account already linked to an Admin's Houtly account (profiles.telegram_id). No table of its own.
// Publishing is publishBotProduct() in server.js. Drafts stay in memory for 30 minutes: after a restart the Admin sends the photos again.
import { createHash, timingSafeEqual } from 'node:crypto';

const CATEGORY = 'computer_accessories';
// Same values as MARKETPLACE_TAXONOMY.computer_accessories in frontend/public/marketplace/app.js.
const SKIN = 'អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)';
const SCREEN = 'បិតស្គ្រីនទូរស័ព្ទ និង Tablet';
// Goods categories: slug (the Admin's renames and removals are saved under it), value saved on the product, built-in types.
const GOODS = [
  ['phone-accessories', 'គ្រឿងបន្លាស់ទូរស័ព្ទ', ['Case & Cover', 'Phone Holder']],
  ['laptop-bags', 'កាបូប Laptop', ['Backpack', 'Messenger Bag', 'Sleeve', 'Hard Case']],
  ['keyboards', 'Keyboard', ['Cable', 'Bluetooth', 'Wireless 2.4G']],
  ['computer-mice', 'Mouse', ['Cable', 'Bluetooth', 'Wireless 2.4G']],
  ['chargers', 'Chargers', ['Laptop', 'USB-C / PD', 'Power Bank']],
  ['cables-adapters', 'Cables & Adapters', ['USB-C', 'Lightning', 'HDMI', 'Hub / Adapter']],
  ['webcams', 'Webcams', []],
  ['headphones-speakers', 'Headphones & Speakers', ['Cable', 'Bluetooth', 'Speaker']],
  ['other-accessories', 'Other Accessories', []]
];
// Screen films (owner 2026-12-26). `ទូរស័ព្ទ` keeps the value products already save.
const DEVICES = [['📱 Phone', 'ទូរស័ព្ទ'], ['📲 Tablet', 'Tablet'], ['💻 Laptop', 'Laptop']];
const CUTS = ['ទំហំស្រាប់', 'កាត់តាមតម្រូវ'];
const SIZES = ['13.3"', '14"', '15.6"', '16"', '17.3"'];
const FILMS = ['ថ្លា (Clear)', 'Matte', 'Privacy Screen', 'Glass'];
const QUALITIES = ['ធម្មតា', 'ល្អ (Premium)'];

// The website's category list as the Admin left it (Note.md 13.26): renamed, added and removed categories and their types.
export function goodsCategories(rows = []) {
  const saved = new Map((rows || []).map(row => [row.slug, row]));
  const plain = names => names.map(name => ({ name, kids: [] }));
  const built = GOODS.map(([slug, value, types]) => {
    const own = saved.get(slug);
    return own?.removed ? null : { value, label: own?.label || value, types: Array.isArray(own?.types) ? own.types : plain(types) };
  });
  const added = (rows || []).filter(row => String(row.slug).startsWith('c-') && row.name && !row.removed)
    .map(row => ({ value: row.name, label: row.label || row.name, types: Array.isArray(row.types) ? row.types : [] }));
  // «Other» stays the last button.
  const list = [...built.filter(Boolean), ...added];
  return [...list.filter(item => item.value !== 'Other Accessories'), ...list.filter(item => item.value === 'Other Accessories')];
}
// Two buttons a row; a single one left over takes the whole row (owner 2026-12-26).
const grid = buttons => Array.from({ length: Math.ceil(buttons.length / 2) }, (_, i) => buttons.slice(i * 2, i * 2 + 2));
const DRAFT_MS = 30 * 60 * 1000, MAX_PHOTOS = 10, MAX_PHOTO_BYTES = 20 * 1024 * 1024;
const priceLine = draft => `តម្លៃ $${draft.price}${draft.original ? ` · ដើម <s>$${draft.original}</s> (−${Math.round((1 - draft.price / draft.original) * 100)}%)` : ''}`;
const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function parsePrice(text) {
  const plain = String(text || '').replace(/[០-៩]/g, digit => '០១២៣៤៥៦៧៨៩'.indexOf(digit)).trim();
  const match = /^(?:តម្លៃ\s*[:៖]?\s*)?\$?\s*(\d{1,6}(?:\.\d{1,2})?)\s*(?:\$|usd|ដុល្លារ)?$/i.exec(plain);
  const price = match ? Number(match[1]) : 0;
  return price > 0 ? price : null;
}
// Caption shortcut: first line = name, a line holding only a price = price, the rest = description.
// Two price lines are the selling price and the price before the discount, in any order: the higher one is the old price.
export function parseCaption(caption) {
  const lines = String(caption || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean), title = lines.shift() || '';
  const take = () => { const at = lines.findIndex(line => parsePrice(line) !== null); return at >= 0 ? parsePrice(lines.splice(at, 1)[0]) : null; };
  const first = take(), second = first && take(), price = second ? Math.min(first, second) : first;
  return { title: title.slice(0, 90), price, original: second && second !== first ? Math.max(first, second) : null, description: lines.join('\n').slice(0, 2000) };
}

export function createTelegramPosting({ bot, send: sendMessage, edit, download, publish, appUrl, catalog = async () => goodsCategories(), shop = {}, albumWaitMs = 1500, editEveryMs = 800 }) {
  const drafts = new Map();   // Telegram chat id -> draft
  let serial = 0;
  const current = chatId => {
    const draft = drafts.get(chatId);
    if (draft && Date.now() - draft.touched > DRAFT_MS && !draft.publishing) { drop(chatId); return null; }
    return draft || null;
  };
  function drop(chatId) { clearTimeout(drafts.get(chatId)?.timer); drafts.delete(chatId); }
  // The chat stays tidy: questions and answers are remembered here and deleted once the summary holds everything.
  const talk = new Map();   // Telegram chat id -> message ids
  const remember = (chatId, id) => { if (id) talk.set(chatId, [...(talk.get(chatId) || []), id].slice(-100)); };
  const remove = (chatId, ids) => ids.length ? bot('deleteMessages', { chat_id: chatId, message_ids: ids.slice(0, 100) }).catch(() => {}) : null;
  const tidy = async chatId => { const ids = talk.get(chatId) || []; talk.delete(chatId); await remove(chatId, ids); };
  const send = async (chatId, text, buttons) => { const sent = await sendMessage(chatId, text, buttons); remember(chatId, sent?.message_id); return sent; };
  const MORE = { text: '➕ ផុសបន្ថែម', callback_data: 'post:new:more' };
  const editing = new Map();  // Telegram chat id -> the posted card whose price is being typed
  // The summary carries the main photo. An image sent as a file cannot be shown that way, so the next real photo is used, or text only.
  async function summary(chatId, text, draft) {
    const buttons = grid([button(draft, '✏️ ឈ្មោះ', 'ename'), button(draft, '💵 តម្លៃ', 'eprice'), button(draft, '📝 ពិពណ៌នា', 'edesc'), button(draft, '📂 ប្រភេទ', 'ecat'), button(draft, '✅ ផុស', 'ok'), ...cancel(draft)]), main = [...draft.photos].sort((a, b) => a.order - b.order).find(photo => !photo.file);
    if (main) try { return await bot('sendPhoto', { chat_id: chatId, photo: main.id, caption: text, parse_mode: 'HTML', reply_markup: { inline_keyboard: buttons } }); } catch (error) { console.error('Post bot photo summary failed:', error.message); }
    return sendMessage(chatId, text, buttons);
  }
  const button = (draft, text, action) => ({ text, callback_data: `post:${draft.id}:${action}` });
  const cancel = draft => [button(draft, '✖️ បោះបង់', 'no')];
  const HOW = '📸 <b>ផុសទំនិញតាម Telegram</b>\nផ្ញើរូបពិតរបស់ទំនិញមកទីនេះ (១ ដល់ ១០ រូប)។ បន្ទាប់មក Bot នឹងសួរថាជាផលិតផល អ៊ុតតួ ឬ Screen រួចសួរឈ្មោះ និងតម្លៃ។\n\nចង់លឿន៖ សរសេរក្រោមរូប\nបន្ទាត់ទី១ ឈ្មោះ\nបន្ទាត់ទី២ តម្លៃលក់ ឧ. 12$\nបន្ទាត់ទី៣ តម្លៃដើម ឧ. 15$ (បើបញ្ចុះតម្លៃ)\nបន្ទាត់បន្ទាប់ ការពិពណ៌នា';

  // The choices made so far, so «ត្រឡប់ក្រោយ» can undo one.
  const CHOICES = ['kind', 'subcategory', 'typeName', 'kidName', 'types', 'device', 'film', 'quality', 'cuts', 'cutDone', 'sizes', 'sizeDone', 'models'];
  const EMPTY = { kind: '', subcategory: '', typeName: null, kidName: null, types: null, device: '', film: '', quality: null, cuts: [], cutDone: false, sizes: [], sizeDone: false, models: null };
  const snapshot = draft => Object.fromEntries(CHOICES.map(key => [key, draft[key]]));
  const stepOf = draft => {
    if (!draft.kind) return 'kind';
    if (draft.kind === 'product') {
      if (!draft.subcategory) return 'category';
      if (draft.typeName === null) return 'type';
      if (draft.kidName === null) return 'kid';
    }
    if (draft.kind === 'screen') {
      if (!draft.device) return 'device';
      if (!draft.film) return 'film';
      if (draft.quality === null) return 'quality';
      if (!draft.cutDone) return 'cut';
      // A film cut to fit goes on any machine; ready ones are listed by size and model.
      if (draft.cuts.includes(CUTS[0])) {
        if (draft.device === 'Laptop' && !draft.sizeDone) return 'size';
        if (draft.models === null) return 'models';
      }
    }
    return !draft.title ? 'title' : !draft.price ? 'price' : draft.original === null ? 'original' : draft.description === null ? 'description' : 'confirm';
  };
  // What the post will be filed under, as the summary shows it.
  const placeOf = draft => draft.kind === 'skin' ? '💻 អ៊ុតតួ'
    : draft.kind === 'screen' ? '📱 Screen › ' + [DEVICES.find(([, value]) => value === draft.device)?.[0].slice(3), draft.film, draft.quality, draft.cuts.join(' + '), draft.sizes.join(', '), draft.models?.join(', ')].filter(Boolean).join(' › ')
      : '📦 ' + [draft.label, draft.typeName, draft.kidName].filter(Boolean).join(' › ');
  const nav = draft => [...(draft.history.length ? [button(draft, '↩️ ត្រឡប់ក្រោយ', 'back')] : []), ...cancel(draft)];
  const choose = (draft, text, actions, extra = []) => send(draft.chatId, text, grid([...actions.map(([label, action]) => button(draft, label, action)), ...extra, ...nav(draft)]));
  // Several may be ticked: ready and cut to fit, or many laptop sizes.
  const ticks = draft => {
    const cut = draft.step === 'cut', chosen = cut ? draft.cuts : draft.sizes;
    const list = cut ? CUTS : [...SIZES, ...chosen.filter(size => !SIZES.includes(size))];
    return [cut ? 'ទំហំស្រាប់ ឬកាត់តាមតម្រូវ? (ធីកបានទាំងពីរ)' : 'ធីកទំហំ Laptop ដែលមាន ឬវាយទំហំផ្សេង៖',
      grid([...list.map((label, index) => button(draft, (chosen.includes(label) ? '✅ ' : '') + label, (cut ? 'm' : 's') + index)), button(draft, '➡️ បន្ត', cut ? 'cutdone' : 'sizedone'), ...nav(draft)])];
  };
  const toggle = (list, value) => list.includes(value) ? list.filter(item => item !== value) : [...list, value];
  // While one detail is being changed from the summary, «ត្រឡប់ក្រោយ» keeps the old one.
  const keep = draft => draft.before ? [button(draft, '↩️ ត្រឡប់ក្រោយ', 'keep')] : [];

  // Asks for the first thing still missing, then shows the summary with «ផុស».
  async function next(chatId, draft) {
    draft.step = stepOf(draft);
    if (draft.step === 'kind') return choose(draft, `បានទទួល ${draft.photos.length} រូប។ តើចង់ផុសអ្វី?`, [['📦 ផលិតផល', 'product'], ['💻 អ៊ុតតួ', 'skin'], ['📱 Screen', 'screen']]);
    if (draft.step === 'category') {
      draft.cats = await catalog();
      return choose(draft, 'ជ្រើសប្រភេទ៖', draft.cats.map((item, index) => [item.label, 'c' + index]));
    }
    if (draft.step === 'type') return choose(draft, esc(draft.label) + '\nជ្រើសប្រភេទរង៖', draft.types.map((type, index) => [type.name, 'y' + index]), [button(draft, '⏭ រំលង', 'skiptype')]);
    if (draft.step === 'kid') return choose(draft, esc(draft.label + ' › ' + draft.typeName) + '\nជ្រើសប្រភេទរង៖', (draft.types.find(type => type.name === draft.typeName)?.kids || []).map((name, index) => [name, 'k' + index]), [button(draft, '⏭ រំលង', 'skipkid')]);
    if (draft.step === 'device') return choose(draft, '📱 Screen\nសម្រាប់ឧបករណ៍អ្វី?', DEVICES.map(([label], index) => [label, 'd' + index]));
    if (draft.step === 'cut' || draft.step === 'size') { const [text, buttons] = ticks(draft); return send(chatId, text, buttons); }
    if (draft.step === 'models') return send(chatId, `វាយម៉ូដែលដែលមានស្គ្រីនស្រាប់ បំបែកដោយសញ្ញាក្បៀស\nឧ. ${draft.device === 'Laptop' ? 'MacBook Air 13, MacBook Pro 14' : draft.device === 'Tablet' ? 'iPad Air, iPad Pro' : 'iPhone 13, iPhone 14, Samsung S24'}`, grid([button(draft, '⏭ រំលង', 'skipmodels'), ...nav(draft)]));
    if (draft.step === 'film') return choose(draft, 'ជ្រើសប្រភេទស្គ្រីន៖', FILMS.map((label, index) => [label, 'f' + index]));
    if (draft.step === 'quality') return choose(draft, 'ជ្រើសគុណភាព៖', QUALITIES.map((label, index) => [label, 'q' + index]), [button(draft, '⏭ រំលង', 'skipquality')]);
    const stop = [...keep(draft), ...cancel(draft)];
    if (draft.step === 'title') return send(chatId, draft.kind === 'skin' ? 'សរសេរឈ្មោះស្កុត ឧ. ស្កុតក្រមា MacBook Air 13"' : 'សរសេរឈ្មោះទំនិញ៖', grid(stop));
    if (draft.step === 'price') return send(chatId, draft.kind === 'skin' ? 'សរសេរតម្លៃជាដុល្លារ តាមទំហំម៉ាស៊ីននេះ ឧ. 12' : 'សរសេរតម្លៃលក់ជាដុល្លារ ឧ. 12 ឬ 12.50', grid(stop));
    if (draft.step === 'original') return send(chatId, `មានបញ្ចុះតម្លៃទេ? សរសេរតម្លៃដើម (ខ្ពស់ជាង $${draft.price}) ឬចុចរំលង៖`, grid([button(draft, '⏭ គ្មានបញ្ចុះតម្លៃ', 'full'), ...cancel(draft)]));
    if (draft.step === 'description') return send(chatId, 'សរសេរការពិពណ៌នា ឬចុចរំលង៖', grid([button(draft, '⏭ រំលង', 'skip'), ...keep(draft), ...cancel(draft)]));
    draft.before = null;
    // A caption holds 1024 characters.
    const about = draft.description && draft.description.length > 600 ? draft.description.slice(0, 600) + '…' : draft.description;
    const old = draft.card, card = await summary(chatId, `<b>ពិនិត្យមុនផុស</b>\n${esc(placeOf(draft))}\n<b>${esc(draft.title)}</b>\n${priceLine(draft)}\nរូប ${draft.photos.length}${about ? '\n\n' + esc(about) : ''}`, draft);
    draft.card = card?.message_id;
    if (old) await remove(chatId, [old]);
    await tidy(chatId);
  }

  /* ---------- After posting: the card under a post changes its price or stock, or removes it ---------- */
  const item = (id, text, action) => ({ text, callback_data: `item:${id}:${action}` });
  const itemButtons = product => {
    const url = appUrl();
    return [...(url ? [[{ text: 'មើលក្នុង Houtly', url: `${url}/product/${product.id}` }]] : []),
      ...grid([item(product.id, '💵 កែតម្លៃ', 'price'), item(product.id, product.stock ? '📦 អស់ស្តុក' : '📦 មានស្តុកវិញ', 'stock'), item(product.id, '🗑 លុប', 'del'), MORE])];
  };
  const itemText = (head, product) => `${head}\n<b>${esc(product.title)}</b>\n${priceLine({ price: Number(product.price), original: Number(product.original_price) > Number(product.price) ? Number(product.original_price) : 0 })}${product.stock ? '' : '\n📦 អស់ស្តុក'}`;
  const showItem = async (chatId, card, head, product) => {
    try { await edit(chatId, card.messageId, itemText(head, product), itemButtons(product), card.photo); }
    catch { await sendMessage(chatId, itemText(head, product), itemButtons(product)); }
  };
  const failed = async (chatId, error) => {
    console.error('Post bot item change failed:', error.message);
    await send(chatId, '⚠️ ' + (error.userMessage || 'មិនអាចកែបានទេ។ សូមសាកម្ដងទៀត។'));
  };
  async function onItem(userId, callback, id, action, answer) {
    const chatId = callback.from?.id, card = { messageId: callback.message?.message_id, photo: Boolean(callback.message?.photo) };
    await answer();
    try {
      const product = await shop.get(userId, id);
      if (!product) return void await edit(chatId, card.messageId, '🗑 ទំនិញនេះមិនមានលើវេបសាយទៀតទេ។', [[MORE]], card.photo);
      if (action === 'price') { editing.set(chatId, { id, card, userId }); await send(chatId, `សរសេរតម្លៃថ្មីជាដុល្លារ\nឥឡូវ៖ $${Number(product.price)}`, [[item(id, '↩️ ត្រឡប់ក្រោយ', 'keep')]]); return; }
      editing.delete(chatId);
      if (action === 'stock') await showItem(chatId, card, '✅ បានប្តូរស្តុក', await shop.setStock(userId, id, product.stock ? 0 : 1));
      else if (action === 'del') await edit(chatId, card.messageId, `⚠️ លុប «${esc(product.title)}» ចេញពីវេបសាយ?`, grid([item(id, '🗑 បាទ លុប', 'delyes'), item(id, 'ទេ រក្សាទុក', 'show')]), card.photo);
      else if (action === 'delyes') {
        const { archived } = await shop.remove(userId, id);
        await edit(chatId, card.messageId, `🗑 <b>${archived ? 'បានដកចេញពីហាង' : 'បានលុប'}</b>\n${esc(product.title)}${archived ? '\nទំនិញនេះធ្លាប់មានគេបញ្ជាទិញ ដូច្នេះប្រវត្តិនៅដដែល។' : ''}`, [[MORE]], card.photo);
      } else if (action === 'keep') await tidy(chatId);
      else await showItem(chatId, card, '✅ <b>បានផុសរួច</b>', product);
    } catch (error) { await failed(chatId, error); }
  }

  // While publishing, the summary message itself shows how far it is. Edits are spaced out (Telegram limits them) and never stop the post.
  function progress(chatId, message, draft) {
    const messageId = message?.message_id, photo = Boolean(message?.photo);
    const total = draft.photos.length * 2 + 1;
    let last = 0, busy = Promise.resolve(), closed = false;
    const show = (done, label, force) => {
      if (closed || !messageId || (!force && Date.now() - last < editEveryMs)) return;
      last = Date.now();
      const full = Math.round(done / total * 10);
      const text = `⏳ <b>កំពុងផុស… ${Math.round(done / total * 100)}%</b>\n${'▰'.repeat(full)}${'▱'.repeat(10 - full)}\n${label}\n\n${esc(draft.title)}`;
      busy = busy.then(() => edit(chatId, messageId, text, null, photo)).catch(() => {});
      void bot('sendChatAction', { chat_id: chatId, action: 'upload_photo' }).catch(() => {});
    };
    // The last word replaces the bar; if that message is gone, it is sent as a new one.
    const finish = async (text, buttons) => {
      closed = true;
      await busy;
      if (messageId) try { return await edit(chatId, messageId, text, buttons, photo); } catch {}
      return sendMessage(chatId, text, buttons);
    };
    return { show, finish, total };
  }

  // The person's photos stay in the chat after a cancel, so they can be sent again.
  async function cancelled(chatId, draft, text = 'បានបោះបង់ការផុស។') {
    drop(chatId);
    await tidy(chatId);
    if (draft?.card) await remove(chatId, [draft.card]);
    await send(chatId, text, [[MORE]]);
  }

  const photoOf = message => {
    if (message.photo?.length) { const best = message.photo[message.photo.length - 1]; return { id: best.file_id, size: best.file_size || 0, file: false }; }
    return /^image\/(jpeg|png|webp)$/.test(message.document?.mime_type || '') ? { id: message.document.file_id, size: message.document.file_size || 0, file: true } : null;
  };

  async function onMessage(message) {
    const chatId = message.chat.id, photo = photoOf(message), text = String(message.text || '').trim();
    const command = /^\/(post|cancel)\b/.exec(text)?.[1];
    if (!photo) remember(chatId, message.message_id);
    const change = editing.get(chatId);
    if (photo || command) editing.delete(chatId);
    else if (change && text && !text.startsWith('/')) {
      const price = parsePrice(text);
      if (!price) { await send(chatId, 'តម្លៃមិនត្រឹមត្រូវទេ។ សូមសរសេរតែលេខជាដុល្លារ ឧ. 12 ឬ 12.50'); return true; }
      editing.delete(chatId);
      try { await showItem(chatId, change.card, '✅ បានកែតម្លៃ', await shop.setPrice(change.userId, change.id, price)); await tidy(chatId); }
      catch (error) { await failed(chatId, error); }
      return true;
    }
    if (!photo && !command && (!current(chatId) || !text || text.startsWith('/'))) { await send(chatId, HOW); return; }
    if (command === 'post') { const had = current(chatId); if (had && !had.publishing) { drop(chatId); if (had.card) await remove(chatId, [had.card]); } await send(chatId, HOW); return true; }
    if (command === 'cancel') { const had = current(chatId); if (had?.publishing) return true; await cancelled(chatId, had, had ? undefined : 'មិនមានការផុសកំពុងរង់ចាំទេ។'); return true; }
    if (photo) {
      let draft = current(chatId);
      if (draft?.publishing) { await send(chatId, 'កំពុងផុសទំនិញមុន។ សូមរង់ចាំបន្តិច រួចផ្ញើរូបម្ដងទៀត។'); return true; }
      if (!draft) { draft = { id: (Date.now() + serial++).toString(36), chatId, photos: [], ...EMPTY, history: [], before: null, title: '', price: null, original: null, description: null, step: 'kind' }; drafts.set(chatId, draft); }
      draft.touched = Date.now();
      if (!draft.photos.length) void bot('sendChatAction', { chat_id: chatId, action: 'typing' }).catch(() => {});
      if (photo.size > MAX_PHOTO_BYTES) draft.note = 'រូបដែលធំជាង ២០MB មិនត្រូវបានយកទេ។';
      else if (draft.photos.length >= MAX_PHOTOS) draft.note = `យកបានតែ ${MAX_PHOTOS} រូបដំបូង។`;
      else draft.photos.push({ id: photo.id, file: photo.file, order: message.message_id });
      if (message.caption && !draft.title) {
        const parsed = parseCaption(message.caption);
        draft.title = parsed.title.length >= 2 ? parsed.title : '';
        // A caption with a price holds everything: nothing more is asked.
        if (parsed.price && !draft.price) { draft.price = parsed.price; draft.original = parsed.original || 0; draft.description ??= parsed.description; }
      }
      // An album arrives as separate messages: answer once, after the last one.
      clearTimeout(draft.timer);
      draft.timer = setTimeout(() => {
        const note = draft.note; draft.note = '';
        if (drafts.get(chatId) !== draft || draft.publishing) return;
        if (!draft.photos.length) { drop(chatId); void send(chatId, note).catch(() => {}); return; }
        void (note ? send(chatId, note) : Promise.resolve()).then(() => next(chatId, draft)).catch(error => console.error('Telegram posting reply failed:', error.message));
      }, albumWaitMs);
      return true;
    }
    const draft = current(chatId);
    if (!draft || draft.publishing) return true;
    draft.touched = Date.now();
    if (draft.step === 'size') {
      const size = text.replace(/\s+/g, ' ');
      if (size.length > 30 || draft.sizes.length >= 20) { await send(chatId, 'ទំហំវែង ឬច្រើនពេក។ សូមសរសេរម្ដងទៀត។'); return true; }
      if (!draft.sizes.includes(size)) draft.sizes = [...draft.sizes, size];
    } else if (draft.step === 'models') {
      const models = [...new Set(text.split(/[,;\n、，]+/).map(item => item.replace(/\s+/g, ' ').trim()).filter(Boolean))];
      if (!models.length || models.length > 40 || models.some(item => item.length > 40)) { await send(chatId, 'សូមវាយម៉ូដែលបំបែកដោយសញ្ញាក្បៀស (មិនលើស ៤០)។'); return true; }
      draft.history.push(snapshot(draft));
      draft.models = models;
    } else if (draft.step === 'title') {
      if (text.length < 2 || text.length > 90) { await send(chatId, 'ឈ្មោះត្រូវមាន 2 ដល់ 90 តួអក្សរ។ សូមសរសេរម្ដងទៀត។'); return true; }
      draft.title = text.replace(/\s+/g, ' ');
    } else if (draft.step === 'price') {
      const price = parsePrice(text);
      if (!price) { await send(chatId, 'តម្លៃមិនត្រឹមត្រូវទេ។ សូមសរសេរតែលេខជាដុល្លារ ឧ. 12 ឬ 12.50'); return true; }
      draft.price = price;
      // A new price at or above the old one means there is no discount left.
      if (draft.original && draft.original <= price) draft.original = 0;
    } else if (draft.step === 'original') {
      const original = parsePrice(text);
      if (!original || original <= draft.price) { await send(chatId, `តម្លៃដើមត្រូវខ្ពស់ជាងតម្លៃលក់ $${draft.price}។ សូមសរសេរម្ដងទៀត ឬចុចរំលង៖`, [[button(draft, 'រំលង · គ្មានបញ្ចុះតម្លៃ', 'full')], cancel(draft)]); return true; }
      draft.original = original;
    } else if (draft.step === 'description') draft.description = text.slice(0, 2000);
    await next(chatId, draft);
    return true;
  }

  // Returns true when the pressed button belongs to posting.
  async function onCallback(userId, callback) {
    const posted = /^item:([0-9a-zA-Z-]{1,40}):([a-z]+)$/.exec(String(callback.data || ''));
    const match = /^post:([a-z0-9]+):([a-z0-9]+)$/.exec(String(callback.data || ''));
    if (!match && !posted) return false;
    const chatId = callback.from?.id;
    const answer = text => bot('answerCallbackQuery', { callback_query_id: callback.id, ...(text ? { text } : {}) }).catch(() => {});
    if (posted) { await onItem(userId, callback, posted[1], posted[2], answer); return true; }
    const [, id, action] = match, draft = current(chatId);
    if (id === 'new') { await answer(); if (!draft) await send(chatId, '📸 ផ្ញើរូបទំនិញបន្ទាប់មក (១ ដល់ ១០ រូប)។ អាចសរសេរឈ្មោះ និងតម្លៃក្រោមរូបបាន។'); else if (!draft.publishing) await next(chatId, draft); return true; }
    if (!draft || draft.id !== id) { await answer('ការផុសនេះផុតកំណត់ហើយ។ សូមផ្ញើរូបម្ដងទៀត។'); return true; }
    if (draft.publishing) { await answer('កំពុងផុស…'); return true; }
    draft.touched = Date.now();
    if (action === 'no') { await answer(); await cancelled(chatId, draft); return true; }
    // One choice: remember how things stood, then set it. A button of an earlier question changes nothing.
    const pick = (step, values) => { if (stepOf(draft) === step && values) { draft.history.push(snapshot(draft)); Object.assign(draft, values); } };
    const at = list => list?.[Number(action.slice(1))];
    if (action === 'product') pick('kind', { kind: 'product' });
    else if (action === 'skin') pick('kind', { kind: 'skin', subcategory: SKIN });
    else if (action === 'screen') pick('kind', { kind: 'screen', subcategory: SCREEN });
    else if (/^c\d+$/.test(action)) { const found = at(draft.cats); pick('category', found && { subcategory: found.value, label: found.label, types: found.types, ...(found.types.length ? {} : { typeName: '', kidName: '' }) }); }
    else if (/^y\d+$/.test(action)) { const found = at(draft.types); pick('type', found && { typeName: found.name, ...(found.kids?.length ? {} : { kidName: '' }) }); }
    else if (/^k\d+$/.test(action)) { const found = at(draft.types?.find(type => type.name === draft.typeName)?.kids); pick('kid', found && { kidName: found }); }
    else if (action === 'skiptype') pick('type', { typeName: '', kidName: '' });
    else if (action === 'skipkid') pick('kid', { kidName: '' });
    else if (/^d\d+$/.test(action)) pick('device', at(DEVICES) && { device: at(DEVICES)[1] });
    else if (/^[ms]\d+$/.test(action)) {
      // A tick changes the question in place; «បន្ត» moves on.
      const cut = action[0] === 'm', list = cut ? CUTS : [...SIZES, ...draft.sizes.filter(size => !SIZES.includes(size))];
      if (stepOf(draft) !== (cut ? 'cut' : 'size') || !at(list)) return true;
      draft[cut ? 'cuts' : 'sizes'] = toggle(draft[cut ? 'cuts' : 'sizes'], at(list));
      await edit(chatId, callback.message?.message_id, ...ticks(draft)).catch(() => {});
      return true;
    } else if (action === 'cutdone' || action === 'sizedone') {
      const cut = action === 'cutdone';
      if (stepOf(draft) !== (cut ? 'cut' : 'size')) return true;
      if (!(cut ? draft.cuts : draft.sizes).length) { await send(chatId, 'សូមធីកយ៉ាងតិច ១ មុនចុច «បន្ត»។'); return true; }
      pick(cut ? 'cut' : 'size', cut ? { cutDone: true } : { sizeDone: true });
    } else if (action === 'skipmodels') pick('models', { models: [] });
    else if (/^f\d+$/.test(action)) pick('film', at(FILMS) && { film: at(FILMS) });
    else if (/^q\d+$/.test(action)) pick('quality', at(QUALITIES) && { quality: at(QUALITIES) });
    else if (action === 'skipquality') pick('quality', { quality: '' });
    else if (action === 'back') Object.assign(draft, draft.history.pop());
    // Changing one detail from the summary; «keep» puts the old one back.
    else if (action === 'ename' && draft.title) { draft.before = { title: draft.title }; draft.title = ''; }
    else if (action === 'eprice' && draft.price) { draft.before = { price: draft.price }; draft.price = null; }
    else if (action === 'edesc' && draft.description !== null) { draft.before = { description: draft.description }; draft.description = null; }
    else if (action === 'ecat') { Object.assign(draft, EMPTY); draft.history = []; }
    else if (action === 'keep') { Object.assign(draft, draft.before); draft.before = null; }
    else if (action === 'full') draft.original ??= 0;
    else if (action === 'skip') draft.description ??= '';
    else if (action === 'ok') {
      if (draft.step !== 'confirm') { await answer(); await next(chatId, draft); return true; }
      draft.publishing = true;
      await answer('កំពុងផុស…');
      const count = draft.photos.length, bar = progress(chatId, callback.message, draft);
      try {
        bar.show(0, `ទាញយករូប 0/${count}`, true);
        const files = [];
        for (const photo of draft.photos.sort((a, b) => a.order - b.order)) { files.push(await download(photo.id)); bar.show(files.length, `ទាញយករូប ${files.length}/${count}`); }
        // The product page shows these lines, so buyers see which film this is.
        const screen = draft.kind === 'screen' ? Object.fromEntries(Object.entries({
          screen_film: draft.film, screen_quality: draft.quality, screen_cut: draft.cuts.join(', '), screen_size: draft.sizes.join(', '), screen_models: (draft.models || []).join(', ')
        }).filter(([, value]) => value)) : null;
        const lines = [['ប្រភេទស្គ្រីន', 'screen_film'], ['គុណភាព', 'screen_quality'], ['ការកាត់', 'screen_cut'], ['ទំហំ', 'screen_size'], ['ម៉ូដែល', 'screen_models']].filter(([, key]) => screen?.[key]).map(([label, key]) => label + '៖ ' + screen[key]);
        const fits = screen && [screen.screen_models, screen.screen_size].filter(Boolean).join(', ');
        const product = await publish(userId, {
          title: draft.title, price: draft.price, originalPrice: draft.original || null, description: [draft.description, lines.join('\n')].filter(Boolean).join('\n\n'), category: CATEGORY, subcategory: draft.subcategory, files,
          detailType: screen ? draft.device : [draft.typeName, draft.kidName].filter(Boolean).join(' › '),
          specifications: screen ? { ...screen, ...(fits ? { compatibility: fits } : {}) } : {},
          onPhoto: stored => bar.show(count + stored, stored < count ? `រក្សាទុករូប ${stored}/${count}` : 'កំពុងដាក់លើវេបសាយ', stored === count)
        });
        drop(chatId);
        await bar.finish(`✅ <b>បានផុសរួច</b>\n<b>${esc(draft.title)}</b>\n${priceLine(draft)}\nរូប ${count}`, itemButtons({ id: product.id, stock: 1 }));
        // Only the posted card stays; the photos are on the website now.
        talk.set(chatId, [...(talk.get(chatId) || []), ...draft.photos.map(photo => photo.order)]);
        await tidy(chatId);
      } catch (error) {
        draft.publishing = false;
        console.error('Telegram posting failed:', error.message);
        if (drafts.get(chatId) === draft) await bar.finish('⚠️ ' + (error.userMessage || 'ផុសមិនបានទេ។ ទំនិញមិនទាន់បង្ហាញលើវេបសាយ។ សូមសាកម្ដងទៀត។'), [[button(draft, '🔁 សាកម្ដងទៀត', 'ok')], cancel(draft)]);
      }
      return true;
    } else { await answer(); return true; }
    await answer();
    await next(chatId, draft);
    return true;
  }
  return { onMessage, onCallback };
}

export function registerPostBotRoutes(app, { supabase, authenticate, requireAdmin, isAdmin, publishProduct, homeCategories, shop }) {
  const token = () => process.env.POST_BOT_TOKEN || '';
  // One bot can have only one webhook, so this must not be the token of another Houtly bot.
  const shared = () => [process.env.TELEGRAM_BOT_TOKEN, process.env.ORDER_BOT_TOKEN, process.env.LOGIN_BOT_TOKEN].includes(token());
  const configured = () => Boolean(token()) && !shared();
  if (token() && shared()) console.error('Post bot is off: POST_BOT_TOKEN must belong to its own bot, not the upload/login bot or the Order Bot.');
  const secret = () => createHash('sha256').update('houtly-post-bot:' + token()).digest('hex');
  let seenBase = '', webhookReadyFor = '', botUsername = '';
  const appUrl = () => String(process.env.PUBLIC_APP_URL || seenBase).trim().replace(/\/$/, '');

  async function bot(method, body) {
    const response = await fetch(`https://api.telegram.org/bot${token()}/${method}`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}), signal: AbortSignal.timeout(30_000)
    });
    const payload = await response.json().catch(() => ({}));
    if (!payload.ok) throw new Error(payload.description || `Telegram ${method} failed`);
    return payload.result;
  }
  const send = (chatId, text, buttons) => bot('sendMessage', {
    chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true,
    ...(buttons ? { reply_markup: { inline_keyboard: buttons } } : {})
  });
  const edit = (chatId, messageId, text, buttons, photo) => bot(photo ? 'editMessageCaption' : 'editMessageText', {
    chat_id: chatId, message_id: messageId, parse_mode: 'HTML', ...(photo ? { caption: text } : { text, disable_web_page_preview: true }),
    reply_markup: { inline_keyboard: buttons || [] }
  });
  // Fetched with this bot's token, then stored through the normal upload pipeline.
  async function download(fileId) {
    const info = await bot('getFile', { file_id: fileId });
    const response = await fetch(`https://api.telegram.org/file/bot${token()}/${info.file_path}`, { signal: AbortSignal.timeout(60_000) });
    if (!response.ok) throw new Error('Telegram photo download failed: HTTP ' + response.status);
    const buffer = Buffer.from(await response.arrayBuffer());
    return { buffer, size: buffer.length, mimetype: 'image/jpeg', originalname: 'telegram-photo.jpg' };
  }
  async function ensureWebhook() {
    const base = appUrl();
    if (!/^https:\/\//i.test(base)) throw new Error('The post bot webhook needs an HTTPS PUBLIC_APP_URL.');
    const url = base + '/api/post-bot/webhook';
    if (webhookReadyFor === url) return;
    await bot('setWebhook', { url, secret_token: secret(), allowed_updates: ['message', 'callback_query'], drop_pending_updates: false });
    webhookReadyFor = url;
    await bot('setMyCommands', { commands: [{ command: 'post', description: 'ផុសផលិតផល អ៊ុតតួ ឬ Screen' }, { command: 'cancel', description: 'បោះបង់ការផុស' }] }).catch(() => {});
  }
  async function setupOnBoot(attempt = 1) {
    if (!configured()) return;
    try { await ensureWebhook(); console.log('Post bot webhook ready:', webhookReadyFor); }
    catch (error) {
      console.error('Post bot webhook setup failed (try ' + attempt + '):', error.message);
      if (attempt < 5) setTimeout(() => setupOnBoot(attempt + 1), attempt * 15000);
    }
  }
  if (process.env.PUBLIC_APP_URL) setTimeout(() => setupOnBoot(), 3000);

  const posting = createTelegramPosting({ bot, send, edit, download, publish: publishProduct, appUrl, shop, catalog: async () => goodsCategories(await homeCategories?.()) });
  // The same person has the same Telegram ID in every bot, so the existing account link is enough.
  async function adminByTelegram(telegramId) {
    if (!telegramId) return null;
    const { data, error } = await supabase.from('profiles').select('id').eq('telegram_id', String(telegramId)).maybeSingle();
    if (error) throw new Error('Post bot account lookup failed: ' + error.message);
    return data && await isAdmin(data.id) ? data.id : null;
  }

  // Website: is the bot ready, and is this Admin's Telegram linked?
  app.get('/api/admin/post-bot', authenticate, requireAdmin, async (req, res) => {
    res.set('Cache-Control', 'no-store');
    if (!configured()) return res.json({ data: { configured: false } });
    if (!process.env.PUBLIC_APP_URL && !/localhost|127\.0\.0\.1/.test(req.get('host') || '')) seenBase = `https://${req.get('host')}`;
    ensureWebhook().catch(error => console.error('Post bot webhook setup failed:', error.message));
    if (!botUsername) botUsername = (await bot('getMe').catch(() => null))?.username || '';
    const { data } = await supabase.from('profiles').select('telegram_id').eq('id', req.user.id).maybeSingle();
    res.json({ data: { configured: Boolean(botUsername), bot_username: botUsername, linked: Boolean(data?.telegram_id) } });
  });

  app.post('/api/post-bot/webhook', async (req, res) => {
    const supplied = Buffer.from(req.get('x-telegram-bot-api-secret-token') || ''), expected = Buffer.from(secret());
    if (!configured() || supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return res.status(401).json({ error: 'Unauthorized webhook' });
    res.sendStatus(200);
    try {
      const callback = req.body?.callback_query, message = req.body?.message;
      if (!callback && message?.chat?.type !== 'private') return;
      const userId = await adminByTelegram((callback || message).from?.id);
      if (callback) {
        if (!userId) await bot('answerCallbackQuery', { callback_query_id: callback.id, text: 'មានតែ Admin និងបុគ្គលិក Houtly ប៉ុណ្ណោះដែលអាចផុសបាន។' }).catch(() => {});
        else await posting.onCallback(userId, callback);
        return;
      }
      if (!userId) {
        // Answer commands only, so a customer's album does not get ten replies.
        if (String(message.text || '').startsWith('/')) await send(message.chat.id, `Bot នេះសម្រាប់ Admin និងបុគ្គលិក Houtly ផុសទំនិញ។\n\nបើអ្នកជាបុគ្គលិក៖ សូមចូលគណនីតាម Telegram ម្តងនៅ houtly.com រួចផ្ញើលេខខាងក្រោមទៅ Admin។\nTelegram ID៖ <code>${Number(message.from?.id)}</code>`);
        return;
      }
      await posting.onMessage(message);
    } catch (error) { console.error('Post bot webhook failed:', error.message); }
  });
}
