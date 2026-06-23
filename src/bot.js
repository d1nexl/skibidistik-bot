const { Telegraf } = require('telegraf');
const dotenv = require('dotenv');
const messageHandler = require('./src/handlers/messageHandler');

dotenv.config();

const bot = new Telegraf(process.env.BOT_TOKEN);

// Команда /start
bot.start((ctx) => {
    ctx.reply(
        `👋 Привет! Я SkibidtikBot - смешной бот-помощник!\n\n` +
        `Чтобы спросить у меня, исполюзуй ключовое слово:\n` +
        `🇺🇦 Скибидистик [текст запиту]\n` +
        `🇷🇺 Скибидистик [текст запроса]\n\n` +
        `Пример: Скибидистик кто такой Тарас Шевченко`
    );
});

// Обробка текстових повідомлень
bot.on('text', messageHandler.handleMessage);

// Запуск бота
bot.launch()
    .then(() => console.log('✅ Бот запущений!'))
    .catch((err) => console.error('❌ Помилка запуску:', err));

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));