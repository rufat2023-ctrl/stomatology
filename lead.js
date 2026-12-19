// POST /api/lead — принимает заявку с формы и отправляет её в Telegram.
// Переменные окружения (Vercel → Settings → Environment Variables):
//   TELEGRAM_BOT_TOKEN — токен бота от @BotFather
//   TELEGRAM_CHAT_ID   — id чата или группы, куда приходят заявки

const SERVICES = [
  'Консультация стоматолога',
  'Лечение кариеса',
  'Лечение глубокого кариеса',
  'Лечение пульпита',
  'Лечение периодонтита',
  'Художественная реставрация зуба',
  'Временная пломба',
  'Не знаю, нужен осмотр',
];
const TIMES = ['Утром, 8:00–12:00', 'Днём, 12:00–17:00', 'Вечером, 17:00–21:00'];

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'bad_request' });
  }

  // Скрытое поле-ловушка для ботов: делаем вид, что всё хорошо, но ничего не отправляем
  if (str(body.website, 200)) {
    return res.status(200).json({ ok: true });
  }

  const name = str(body.name, 100);
  const phone = str(body.phone, 30);
  const digits = phone.replace(/\D/g, '');
  const service = str(body.service, 100);
  const time = str(body.time, 100);

  if (!name) return res.status(400).json({ ok: false, error: 'name' });
  if (digits.length !== 11 || digits[0] !== '7') {
    return res.status(400).json({ ok: false, error: 'phone' });
  }
  if (body.consent !== true) {
    return res.status(400).json({ ok: false, error: 'consent' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('lead: TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы');
    return res.status(500).json({ ok: false, error: 'not_configured' });
  }

  const pretty = `+7 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
  const stamp = new Date().toLocaleString('ru-RU', {
    timeZone: 'Asia/Almaty',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const lines = [
    '🦷 <b>Новая заявка с сайта</b>',
    '',
    `<b>Имя:</b> ${esc(name)}`,
    `<b>Телефон:</b> ${esc(pretty)}`,
    `<b>Услуга:</b> ${esc(SERVICES.includes(service) ? service : service || '—')}`,
    `<b>Удобное время:</b> ${esc(TIMES.includes(time) ? time : time || '—')}`,
    '',
    `<i>${esc(stamp)}</i>`,
  ];

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      console.error('lead: Telegram вернул', r.status, await r.text());
      return res.status(502).json({ ok: false, error: 'upstream' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('lead: ошибка отправки', e && e.message);
    return res.status(502).json({ ok: false, error: 'upstream' });
  }
};
