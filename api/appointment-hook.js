// Vercel Serverless Function: уведомление в Telegram о новой заявке.
// Вызывается базой Supabase (Database Webhook на вставку в appointments), а не страницей сайта.
// Переменные окружения: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, WEBHOOK_SECRET
const crypto = require('crypto');
const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
const same = (a, b) => {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) { console.error('hook: не задана WEBHOOK_SECRET'); return res.status(503).json({ ok: false }); }
  if (!same(req.headers['x-webhook-secret'], secret)) { console.warn('hook: неверный секрет'); return res.status(401).json({ ok: false }); }
  let b = {};
  try { b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}; } catch (e) { return res.status(400).json({ ok: false }); }
  const r = b.record;
  if (b.type !== 'INSERT' || b.table !== 'appointments' || !r) { console.warn('hook: пропущено событие ' + b.type + ' ' + b.table); return res.status(200).json({ ok: true, skipped: true }); }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) { console.error('hook: нет TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID'); return res.status(503).json({ ok: false }); }
  const text = [
    '<b>Новая заявка DENTARA</b>',
    'Имя: ' + esc(String(r.name || '').slice(0, 80)),
    'Телефон: ' + esc(String(r.phone || '').slice(0, 20)),
    'Услуга: ' + esc(String(r.service || '').slice(0, 80)),
    'Дата: ' + esc(String(r.pref_date || '').slice(0, 10)) + ' ' + esc(String(r.pref_time || '').slice(0, 5)),
    'Комментарий: ' + esc(String(r.comment || '').slice(0, 500)),
  ].join('\n');
  try {
    const t = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML' }),
    });
    if (!t.ok) { let d = ''; try { d = (await t.text()).slice(0, 200); } catch (e) {} console.error('hook: Telegram ответил ' + t.status + ' ' + d); return res.status(502).json({ ok: false }); }
    console.log('hook: заявка отправлена в Telegram');
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('hook: ошибка сети ' + e.message);
    return res.status(502).json({ ok: false });
  }
};
