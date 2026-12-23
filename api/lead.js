// Vercel Serverless Function: приём заявок и отправка в Telegram.
// Переменные окружения (Vercel → Settings → Environment Variables): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
const hits = new Map(); // простая защита от спама (на один экземпляр функции)
const esc = (s) => String(s || '').replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || 'x';
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (list.length >= 3) { console.warn('lead: отклонено, слишком частые запросы'); return res.status(429).json({ ok: false }); }
  hits.set(ip, [...list, now]);

  let b = {};
  try { b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}; } catch (e) { console.warn('lead: отклонено, нечитаемое тело запроса'); return res.status(400).json({ ok: false }); }
  if (b.website) { console.warn('lead: отклонено, сработала ловушка для ботов'); return res.status(200).json({ ok: true }); } // honeypot: бот
  const name = String(b.name || '').trim();
  const phone = String(b.phone || '').trim();
  const phoneOk = /^\+?[0-9\s\-()]{10,18}$/.test(phone) && phone.replace(/\D/g, '').length >= 10;
  if (name.length < 2 || name.length > 80 || !phoneOk || b.consent !== true) {
    console.warn('lead: отклонено, не прошла проверка полей (имя ' + name.length + ' симв., телефон «' + phone.slice(0, 20) + '», согласие ' + b.consent + ')');
    return res.status(400).json({ ok: false });
  }
  console.log('lead: заявка принята');
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) { console.error('lead: нет TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID (token:' + !!token + ', chat:' + !!chat + ')'); return res.status(503).json({ ok: false }); }

  const text = [
    '<b>Новая заявка DENTARA</b>',
    'Имя: ' + esc(name),
    'Телефон: ' + esc(phone),
    'Услуга: ' + esc(String(b.service || '').slice(0, 80)),
    'Дата: ' + esc(String(b.date || '').slice(0, 10)) + ' ' + esc(String(b.time || '').slice(0, 5)),
    'Комментарий: ' + esc(String(b.comment || '').slice(0, 500)),
  ].join('\n');
  try {
    const r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML' }),
    });
    if (!r.ok) { let d = ''; try { d = (await r.text()).slice(0, 200); } catch (e) {} console.error('lead: Telegram ответил ' + r.status + ' ' + d); return res.status(502).json({ ok: false }); }
    console.log('lead: отправлено в Telegram');
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('lead: ошибка сети ' + e.message);
    return res.status(502).json({ ok: false });
  }
};
