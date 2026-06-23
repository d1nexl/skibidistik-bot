const config = require('../config');
const groqService = require('../services/groqService');
// const tavilyService = require('../services/tavilyService'); // Розкоментуй якщо будеш використовувати

class MessageHandler {
    async handleMessage(ctx) {
        const messageText = ctx.message.text;
        
        // Перевіряємо чи є ключове слово
        if (!messageText.toLowerCase().includes(config.triggerWord.toLowerCase())) {
            return; // Ігноруємо повідомлення без ключового слова
        }

        try {
            // Показуємо що бот друкує
            await ctx.sendChatAction('typing');

            // Видаляємо ключове слово з повідомлення
            const userQuery = messageText
                .replace(new RegExp(config.triggerWord, 'gi'), '')
                .trim();

            // Якщо нічого не питають
            if (!userQuery) {
                return ctx.reply(
                    'А спрашивать что будешь?" 😄\n\n' +
                    'Пример: Скибидистик кто такой Тарас Шевченко'
                );
            }

            // Опціонально: якщо є Tavily і потрібен пошук
            // const searchResults = await tavilyService.search(userQuery);
            // const finalQuery = searchResults ? 
            //     `Информация из интернета:\n${searchResults}\n\nВопрос пользователя: ${userQuery}` : 
            //     userQuery;

            // Отримуємо відповідь від Groq
            const response = await groqService.getResponse(userQuery);

            // Відправляємо відповідь
            await ctx.reply(response);

        } catch (error) {
            console.error('Помилка обробки повідомлення:', error);
            await ctx.reply('Ой, щось пішло не так! Спробуй ще раз або напиши пізніше 😅');
        }
    }
}

module.exports = new MessageHandler();