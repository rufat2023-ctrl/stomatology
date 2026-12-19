# Dentara — сайт для Vercel

```
public/index.html   страница
api/lead.js         приём заявок → Telegram
vercel.json         настройки
.env.example        нужные переменные
```

## Перед публикацией

1. **WhatsApp.** В `public/index.html` замените `77XXXXXXXXX` (2 места) на мобильный номер клиники в формате `77012345678`, без `+` и пробелов. Городской номер на сайте (7232…) для WhatsApp не подойдёт.
2. **2ГИС.** Сейчас ссылка ищет по адресу «ул. Казахстан, 48». Когда найдёте клинику в 2ГИС, замените на ссылку карточки: `https://2gis.kz/ustkamenogorsk/firm/ВАШ_ID`.
3. **Telegram.** Кнопки «Написать в Telegram» (2 места) всё ещё ведут на `https://t.me/` — вставьте имя аккаунта.
4. **Картинка для соцсетей.** Положите `og-image.png` (1200×630) в `public/` и в `og:image` укажите полный адрес сайта.

## Заявки в Telegram

1. В @BotFather создайте бота, скопируйте токен.
2. Напишите боту (или добавьте его в группу) и узнайте chat id, например через @userinfobot или @RawDataBot.
3. В Vercel → Settings → Environment Variables добавьте `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`, затем сделайте Redeploy.

## Деплой

```
npm i -g vercel
vercel        # предпросмотр
vercel --prod
```

Или загрузите папку в GitHub и подключите репозиторий в Vercel (настройки менять не нужно).
