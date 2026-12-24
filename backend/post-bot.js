// Houtly «Post Bot»: a Telegram bot used only for posting. The shop Admin sends photos and publishes a product or a skin.
// Separate from the upload/login bot (TELEGRAM_BOT_TOKEN) and the Order Bot (ORDER_BOT_TOKEN).
// Env (Render): POST_BOT_TOKEN; PUBLIC_APP_URL is recommended. The webhook secret is derived from the token.
// Who may post: the Telegram account already linked to an Admin's Houtly account (profiles.telegram_id). No table of its own.
// Publishing is publishBotProduct() in server.js. Drafts stay in memory for 30 minutes: after a restart the Admin sends the photos again.
import { createHash, timingSafeEqual } from 'node:crypto';

const CATEGORY = 'computer_accessories';
// Same values as MARKETPLACE_TAXONOMY.computer_accessories.subs in frontend/public/marketplace/app.js.
const SKIN = 'អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)';
const PRODUCT_TYPES = [
  'បិតស្គ្រីនទូរស័ព្ទ និង Tablet', 'គ្រឿងបន្លាស់ទូរស័ព្ទ', 'កាបូប Laptop', 'Keyboard', 'Mouse', 'Chargers',
  'Cables & Adapters', 'Webcams', 'Headphones & Speakers', 'Other Accessories'
];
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

function createTelegramPosting({ bot, send: sendMessage, edit, download, publish, appUrl, albumWaitMs = 1500, editEveryMs = 800 }) {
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
  // The summary carries the main photo. An image sent as a file cannot be shown that way, so the next real photo is used, or text only.
  async function summary(chatId, text, draft) {
    const buttons = [[button(draft, '✅ ផុស', 'ok')], cancel(draft)], main = [...draft.photos].sort((a, b) => a.order - b.order).find(photo => !photo.file);
    if (main) try { return await bot('sendPhoto', { chat_id: chatId, photo: main.id, caption: text, parse_mode: 'HTML', reply_markup: { inline_keyboard: buttons } }); } catch (error) { console.error('Post bot photo summary failed:', error.message); }
    return sendMessage(chatId, text, buttons);
  }
  const button = (draft, text, action) => ({ text, callback_data: `post:${draft.id}:${action}` });
  const cancel = draft => [button(draft, '✖️ បោះបង់', 'no')];
  const HOW = '📸 <b>ផុសទំនិញតាម Telegram</b>\nផ្ញើរូបពិតរបស់ទំនិញមកទីនេះ (១ ដល់ ១០ រូប)។ បន្ទាប់មក Bot នឹងសួរប្រភេទ ឈ្មោះ និងតម្លៃ។\n\nចង់លឿន៖ សរសេរក្រោមរូប\nបន្ទាត់ទី១ ឈ្មោះ\nបន្ទាត់ទី២ តម្លៃលក់ ឧ. 12$\nបន្ទាត់ទី៣ តម្លៃដើម ឧ. 15$ (បើបញ្ចុះតម្លៃ)\nបន្ទាត់បន្ទាប់ ការពិពណ៌នា';

  // Asks for the first thing still missing, then shows the summary with «ផុស».
  async function next(chatId, draft) {
    draft.step = !draft.kind ? 'kind' : !draft.subcategory ? 'type' : !draft.title ? 'title' : !draft.price ? 'price' : draft.original === null ? 'original' : draft.description === null ? 'description' : 'confirm';
    if (draft.step === 'kind') return send(chatId, `បានទទួល ${draft.photos.length} រូប។ តើផុសប្រភេទអ្វី?`, [[button(draft, '📦 ផលិតផល', 'product'), button(draft, '💻 ស្កុត', 'skin')], cancel(draft)]);
    if (draft.step === 'type') return send(chatId, 'ជ្រើសប្រភេទផលិតផល៖', [...PRODUCT_TYPES.map((label, index) => [button(draft, label, 't' + index)]), cancel(draft)]);
    if (draft.step === 'title') return send(chatId, draft.kind === 'skin' ? 'សរសេរឈ្មោះស្កុត ឧ. ស្កុតក្រមា MacBook Air 13"' : 'សរសេរឈ្មោះផលិតផល៖', [cancel(draft)]);
    if (draft.step === 'price') return send(chatId, 'សរសេរតម្លៃលក់ជាដុល្លារ ឧ. 12 ឬ 12.50', [cancel(draft)]);
    if (draft.step === 'original') return send(chatId, `មានបញ្ចុះតម្លៃទេ? សរសេរតម្លៃដើម (ខ្ពស់ជាង $${draft.price}) ឬចុចរំលង៖`, [[button(draft, 'រំលង · គ្មានបញ្ចុះតម្លៃ', 'full')], cancel(draft)]);
    if (draft.step === 'description') return send(chatId, 'សរសេរការពិពណ៌នា ឬចុចរំលង៖', [[button(draft, 'រំលង', 'skip')], cancel(draft)]);
    // A caption holds 1024 characters.
    const about = draft.description && draft.description.length > 600 ? draft.description.slice(0, 600) + '…' : draft.description;
    const old = draft.card, card = await summary(chatId, `<b>ពិនិត្យមុនផុស</b>\n${draft.kind === 'skin' ? '💻 ស្កុត' : '📦 ' + esc(draft.subcategory)}\n<b>${esc(draft.title)}</b>\n${priceLine(draft)}\nរូប ${draft.photos.length}${about ? '\n\n' + esc(about) : ''}`, draft);
    draft.card = card?.message_id;
    if (old) await remove(chatId, [old]);
    await tidy(chatId);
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
    if (!photo && !command && (!current(chatId) || !text || text.startsWith('/'))) { await send(chatId, HOW); return; }
    if (command === 'post') { const had = current(chatId); if (had && !had.publishing) { drop(chatId); if (had.card) await remove(chatId, [had.card]); } await send(chatId, HOW); return true; }
    if (command === 'cancel') { const had = current(chatId); if (had?.publishing) return true; await cancelled(chatId, had, had ? undefined : 'មិនមានការផុសកំពុងរង់ចាំទេ។'); return true; }
    if (photo) {
      let draft = current(chatId);
      if (draft?.publishing) { await send(chatId, 'កំពុងផុសទំនិញមុន។ សូមរង់ចាំបន្តិច រួចផ្ញើរូបម្ដងទៀត។'); return true; }
      if (!draft) { draft = { id: (Date.now() + serial++).toString(36), photos: [], kind: '', subcategory: '', title: '', price: null, original: null, description: null, step: 'kind' }; drafts.set(chatId, draft); }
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
    if (draft.step === 'title') {
      if (text.length < 2 || text.length > 90) { await send(chatId, 'ឈ្មោះត្រូវមាន 2 ដល់ 90 តួអក្សរ។ សូមសរសេរម្ដងទៀត។'); return true; }
      draft.title = text.replace(/\s+/g, ' ');
    } else if (draft.step === 'price') {
      const price = parsePrice(text);
      if (!price) { await send(chatId, 'តម្លៃមិនត្រឹមត្រូវទេ។ សូមសរសេរតែលេខជាដុល្លារ ឧ. 12 ឬ 12.50'); return true; }
      draft.price = price;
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
    const match = /^post:([a-z0-9]+):([a-z0-9]+)$/.exec(String(callback.data || ''));
    if (!match) return false;
    const chatId = callback.from?.id, [, id, action] = match, draft = current(chatId);
    const answer = text => bot('answerCallbackQuery', { callback_query_id: callback.id, ...(text ? { text } : {}) }).catch(() => {});
    if (id === 'new') { await answer(); if (!draft) await send(chatId, '📸 ផ្ញើរូបទំនិញបន្ទាប់មក (១ ដល់ ១០ រូប)។ អាចសរសេរឈ្មោះ និងតម្លៃក្រោមរូបបាន។'); else if (!draft.publishing) await next(chatId, draft); return true; }
    if (!draft || draft.id !== id) { await answer('ការផុសនេះផុតកំណត់ហើយ។ សូមផ្ញើរូបម្ដងទៀត។'); return true; }
    if (draft.publishing) { await answer('កំពុងផុស…'); return true; }
    draft.touched = Date.now();
    if (action === 'no') { await answer(); await cancelled(chatId, draft); return true; }
    if (action === 'product') { draft.kind = 'product'; draft.subcategory = ''; }
    else if (action === 'skin') { draft.kind = 'skin'; draft.subcategory = SKIN; }
    else if (/^t\d+$/.test(action) && PRODUCT_TYPES[action.slice(1)]) { draft.kind = 'product'; draft.subcategory = PRODUCT_TYPES[action.slice(1)]; }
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
        const product = await publish(userId, {
          title: draft.title, price: draft.price, originalPrice: draft.original || null, description: draft.description, category: CATEGORY, subcategory: draft.subcategory, files,
          onPhoto: stored => bar.show(count + stored, stored < count ? `រក្សាទុករូប ${stored}/${count}` : 'កំពុងដាក់លើវេបសាយ', stored === count)
        });
        drop(chatId);
        const url = appUrl();
        await bar.finish(`✅ <b>បានផុសរួច</b>\n<b>${esc(draft.title)}</b>\n${priceLine(draft)}\nរូប ${count}`, [...(url ? [[{ text: 'មើលក្នុង Houtly', url: `${url}/product/${product.id}` }]] : []), [MORE]]);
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

export function registerPostBotRoutes(app, { supabase, authenticate, requireAdmin, isAdmin, publishProduct }) {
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
    await bot('setMyCommands', { commands: [{ command: 'post', description: 'ផុសផលិតផល ឬស្កុត' }, { command: 'cancel', description: 'បោះបង់ការផុស' }] }).catch(() => {});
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

  const posting = createTelegramPosting({ bot, send, edit, download, publish: publishProduct, appUrl });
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
