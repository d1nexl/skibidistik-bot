const Groq = require('groq-sdk');
const config = require('../config');

class GroqService {
    constructor() {
        this.client = new Groq({
            apiKey: config.groqApiKey,
        });
        this.model = config.groqConfig.model;
    }

    async getResponse(userMessage) {
        try {
            const completion = await this.client.chat.completions.create({
                messages: [
                    {
                        role: 'system',
                        content: config.systemPrompt
                    },
                    {
                        role: 'user',
                        content: userMessage
                    }
                ],
                model: this.model,
                temperature: config.groqConfig.temperature,
                max_tokens: config.groqConfig.max_tokens,
            });

            return completion.choices[0]?.message?.content || 'Вибач, щось пішло не так. Спробуй ще раз! 😅';
        } catch (error) {
            console.error('Помилка Groq API:', error);
            return 'Ой, здається в мене проблеми з інтернетом. Спробуй пізніше! 🤖';
        }
    }
}

module.exports = new GroqService();