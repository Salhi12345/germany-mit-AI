import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateAIResponse(messages) {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4-turbo', // or 'gpt-3.5-turbo' for lower cost
            messages,
            temperature: 0.7,
            max_tokens: 1500,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        console.error('OpenAI API error:', error);
        throw new Error('Failed to get AI response');
    }
}