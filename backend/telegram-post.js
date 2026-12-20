// Houtly «ផុសតាម Telegram»: the shop Admin sends photos to the Order Bot and publishes a product or a skin.
// Called by the webhook in order-bot.js; publishing itself is publishBotProduct() in server.js.
// Drafts stay in memory for 30 minutes (no table): after a server restart the Admin sends the photos again.
const CATEGORY = 'computer_accessories';
// Same values as MARKETPLACE_TAXONOMY.computer_accessories.subs in frontend/public/marketplace/app.js.
const SKIN = 'អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)';
const PRODUCT_TYPES = [
  'បិតស្គ្រីនទូរស័ព្ទ និង Tablet', 'គ្រឿងបន្លាស់ទូរស័ព្ទ', 'កាបូប Laptop', 'Keyboard', 'Mouse', 'Chargers',
  'Cables & Adapters', 'Webcams', 'Headphones & Speakers', 'Other Accessories'
];
const DRAFT_MS = 30 * 60 * 1000, MAX_PHOTOS = 10, MAX_PHOTO_BYTES = 20 * 1024 * 1024;
const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function parsePrice(text) {
  const plain = String(text || '').replace(/[០-៩]/g, digit => '០១២៣៤៥៦៧៨៩'.indexOf(digit)).trim();
  const match = /^(?:តម្លៃ\s*[:៖]?\s*)?\$?\s*(\d{1,6}(?:\.\d{1,2})?)\s*(?:\$|usd|ដុល្លារ)?$/i.exec(plain);
  const price = match ? Number(match[1]) : 0;
  return price > 0 ? price : null;
}
// Caption shortcut: first line = name, a line holding only a price = price, the rest = description.
export function parseCaption(caption) {
  const lines = String(caption || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const title = lines.shift() || '', at = lines.findIndex(line => parsePrice(line) !== null);
  const price = at >= 0 ? parsePrice(lines.splice(at, 1)[0]) : null;
  return { title: title.slice(0, 90), price, description: lines.join('\n').slice(0, 2000) };
}

export function createTelegramPosting({ bot, send, download, isAdmin, publish, appUrl, albumWaitMs = 1500 }) {
  const drafts = new Map();   // Telegram chat id -> draft
  let serial = 0;
  const current = chatId => {
    const draft = drafts.get(chatId);
    if (draft && Date.now() - draft.touched > DRAFT_MS && !draft.publishing) { drop(chatId); return null; }
    return draft || null;
  };
  function drop(chatId) { clearTimeout(drafts.get(chatId)?.timer); drafts.delete(chatId); }
  const button = (draft, text, action) => ({ text, callback_data: `post:${draft.id}:${action}` });
  const cancel = draft => [button(draft, '✖️ បោះបង់', 'no')];
  const HOW = '📸 <b>ផុសទំនិញតាម Telegram</b>\nផ្ញើរូបពិតរបស់ទំនិញមកទីនេះ (១ ដល់ ១០ រូប)។ បន្ទាប់មក Bot នឹងសួរប្រភេទ ឈ្មោះ និងតម្លៃ។\n\nចង់លឿន៖ សរសេរក្រោមរូប\nបន្ទាត់ទី១ ឈ្មោះ\nបន្ទាត់ទី២ តម្លៃ ឧ. 12$\nបន្ទាត់បន្ទាប់ ការពិពណ៌នា';

  // Asks for the first thing still missing, then shows the summary with «ផុស».
  async function next(chatId, draft) {
    draft.step = !draft.kind ? 'kind' : !draft.subcategory ? 'type' : !draft.title ? 'title' : !draft.price ? 'price' : draft.description === null ? 'description' : 'confirm';
    if (draft.step === 'kind') return send(chatId, `បានទទួល ${draft.photos.length} រូប។ តើផុសប្រភេទអ្វី?`, [[button(draft, '📦 ផលិតផល', 'product'), button(draft, '💻 ស្កុត', 'skin')], cancel(draft)]);
    if (draft.step === 'type') return send(chatId, 'ជ្រើសប្រភេទផលិតផល៖', [...PRODUCT_TYPES.map((label, index) => [button(draft, label, 't' + index)]), cancel(draft)]);
    if (draft.step === 'title') return send(chatId, draft.kind === 'skin' ? 'សរសេរឈ្មោះស្កុត ឧ. ស្កុតក្រមា MacBook Air 13"' : 'សរសេរឈ្មោះផលិតផល៖', [cancel(draft)]);
    if (draft.step === 'price') return send(chatId, 'សរសេរតម្លៃជាដុល្លារ ឧ. 12 ឬ 12.50', [cancel(draft)]);
    if (draft.step === 'description') return send(chatId, 'សរសេរការពិពណ៌នា ឬចុចរំលង៖', [[button(draft, 'រំលង', 'skip')], cancel(draft)]);
    return send(chatId, `<b>ពិនិត្យមុនផុស</b>\n${draft.kind === 'skin' ? '💻 ស្កុត' : '📦 ' + esc(draft.subcategory)}\n<b>${esc(draft.title)}</b>\nតម្លៃ $${draft.price}\nរូប ${draft.photos.length}${draft.description ? '\n\n' + esc(draft.description) : ''}`,
      [[button(draft, '✅ ផុស', 'ok')], cancel(draft)]);
  }

  const photoOf = message => {
    if (message.photo?.length) { const best = message.photo[message.photo.length - 1]; return { id: best.file_id, size: best.file_size || 0 }; }
    return /^image\/(jpeg|png|webp)$/.test(message.document?.mime_type || '') ? { id: message.document.file_id, size: message.document.file_size || 0 } : null;
  };

  // Returns true when the message belonged to posting; otherwise the Order Bot answers as before.
  async function onMessage(link, message) {
    const chatId = message.chat.id, photo = photoOf(message), text = String(message.text || '').trim();
    const command = /^\/(post|cancel)\b/.exec(text)?.[1];
    if (!photo && !command && (!current(chatId) || !text || text.startsWith('/'))) return false;
    if (!await isAdmin(link.user_id)) return false;
    if (command === 'post') { drop(chatId); await send(chatId, HOW); return true; }
    if (command === 'cancel') { const had = current(chatId); if (had?.publishing) return true; drop(chatId); await send(chatId, had ? 'បានបោះបង់ការផុស។' : 'មិនមានការផុសកំពុងរង់ចាំទេ។'); return true; }
    if (photo) {
      let draft = current(chatId);
      if (draft?.publishing) { await send(chatId, 'កំពុងផុសទំនិញមុន។ សូមរង់ចាំបន្តិច រួចផ្ញើរូបម្ដងទៀត។'); return true; }
      if (!draft) { draft = { id: (Date.now() + serial++).toString(36), photos: [], kind: '', subcategory: '', title: '', price: null, description: null, step: 'kind' }; drafts.set(chatId, draft); }
      draft.touched = Date.now();
      if (photo.size > MAX_PHOTO_BYTES) draft.note = 'រូបដែលធំជាង ២០MB មិនត្រូវបានយកទេ។';
      else if (draft.photos.length >= MAX_PHOTOS) draft.note = `យកបានតែ ${MAX_PHOTOS} រូបដំបូង។`;
      else draft.photos.push({ id: photo.id, order: message.message_id });
      if (message.caption && !draft.title) {
        const parsed = parseCaption(message.caption);
        draft.title = parsed.title.length >= 2 ? parsed.title : '';
        draft.price ||= parsed.price;
        if (parsed.price) draft.description ??= parsed.description;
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
    if (draft.step === 'title') {
      if (text.length < 2 || text.length > 90) { await send(chatId, 'ឈ្មោះត្រូវមាន 2 ដល់ 90 តួអក្សរ។ សូមសរសេរម្ដងទៀត។'); return true; }
      draft.title = text.replace(/\s+/g, ' ');
    } else if (draft.step === 'price') {
      const price = parsePrice(text);
      if (!price) { await send(chatId, 'តម្លៃមិនត្រឹមត្រូវទេ។ សូមសរសេរតែលេខជាដុល្លារ ឧ. 12 ឬ 12.50'); return true; }
      draft.price = price;
    } else if (draft.step === 'description') draft.description = text.slice(0, 2000);
    await next(chatId, draft);
    return true;
  }

  // Returns true when the pressed button belongs to posting.
  async function onCallback(link, callback) {
    const match = /^post:([a-z0-9]+):([a-z0-9]+)$/.exec(String(callback.data || ''));
    if (!match) return false;
    const chatId = callback.from?.id, [, id, action] = match, draft = current(chatId);
    const answer = text => bot('answerCallbackQuery', { callback_query_id: callback.id, ...(text ? { text } : {}) }).catch(() => {});
    if (!link || !await isAdmin(link.user_id)) { await answer('មានតែ Admin Houtly ប៉ុណ្ណោះដែលអាចផុសបាន។'); return true; }
    if (!draft || draft.id !== id) { await answer('ការផុសនេះផុតកំណត់ហើយ។ សូមផ្ញើរូបម្ដងទៀត។'); return true; }
    if (draft.publishing) { await answer('កំពុងផុស…'); return true; }
    draft.touched = Date.now();
    if (action === 'no') { drop(chatId); await answer(); await send(chatId, 'បានបោះបង់ការផុស។'); return true; }
    if (action === 'product') { draft.kind = 'product'; draft.subcategory = ''; }
    else if (action === 'skin') { draft.kind = 'skin'; draft.subcategory = SKIN; }
    else if (/^t\d+$/.test(action) && PRODUCT_TYPES[action.slice(1)]) { draft.kind = 'product'; draft.subcategory = PRODUCT_TYPES[action.slice(1)]; }
    else if (action === 'skip') draft.description ??= '';
    else if (action === 'ok') {
      if (draft.step !== 'confirm') { await answer(); await next(chatId, draft); return true; }
      draft.publishing = true;
      await answer('កំពុងផុស…');
      try {
        const files = [];
        for (const photo of draft.photos.sort((a, b) => a.order - b.order)) files.push(await download(photo.id));
        const product = await publish(link.user_id, { title: draft.title, price: draft.price, description: draft.description, category: CATEGORY, subcategory: draft.subcategory, files });
        drop(chatId);
        const url = appUrl();
        await send(chatId, `✅ <b>បានផុសរួច</b>\n${esc(draft.title)} · $${draft.price}`, url ? [[{ text: 'មើលក្នុង Houtly', url: `${url}/product/${product.id}` }]] : undefined);
      } catch (error) {
        draft.publishing = false;
        console.error('Telegram posting failed:', error.message);
        if (drafts.get(chatId) === draft) await send(chatId, error.userMessage || 'ផុសមិនបានទេ។ ទំនិញមិនទាន់បង្ហាញលើវេបសាយ។ សូមសាកម្ដងទៀត។', [[button(draft, '🔁 សាកម្ដងទៀត', 'ok')], cancel(draft)]);
      }
      return true;
    } else { await answer(); return true; }
    await answer();
    await next(chatId, draft);
    return true;
  }
  return { onMessage, onCallback };
}
