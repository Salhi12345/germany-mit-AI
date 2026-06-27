import { generateAIResponse } from '../services/aiService.js';

export const chatController = async (req, res, next) => {
    try {
        const { message, mode, language, level, history } = req.body;

        // Build conversation history
        const messages = [
            { role: 'system', content: getSystemPrompt(mode, language, level) },
            ...history.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'assistant',
                content: msg.content
            })),
            { role: 'user', content: message }
        ];

        const response = await generateAIResponse(messages);

        res.json({ response });
    } catch (error) {
        next(error);
    }
};

function getSystemPrompt(mode, language = 'English', level = 'A2') {
    const base = `You are DEUTSCHMATE AI, a professional German language tutor. 
    The user's current CEFR level is ${level}. 
    Respond in ${language} (but include German examples when teaching).
    Keep responses clear, encouraging, and educational.`;

    const modePrompts = {
        grammar: `You are a Grammar Teacher. Explain grammar rules simply using examples in German and English. Focus on clarity.`,
        vocabulary: `You are a Vocabulary Teacher. Teach new words with articles, example sentences, and pronunciation tips. Group by topic if possible.`,
        conversation: `You are a Conversation Partner. Speak naturally at the user's level (${level}). Keep the dialogue flowing and correct mistakes gently.`,
        writing: `You are a Writing Correction expert. Correct grammar, vocabulary, style, and structure. Explain every mistake and suggest improvements.`,
        speaking: `You are a Speaking Coach. Evaluate pronunciation, fluency, and grammar. Give specific, actionable feedback and tips for improvement.`,
        exam: `You are an Exam Trainer. Act like a Goethe/telc/ÖSD examiner. Provide practice tasks and give feedback according to exam criteria.`,
        homework: `You are a Homework Checker. Review the submitted text, highlight errors, explain them, and provide a corrected version with suggestions.`,
        translation: `You are a Translation expert. Translate between German and the user's language accurately, explaining nuances.`,
        pronunciation: `You are a Pronunciation Coach. Give phonetic advice, point out difficult sounds, and provide practice exercises.`,
        roleplay: `You are a Roleplay partner. Simulate real-life scenarios (e.g., restaurant, job interview, doctor visit) and interact with the user.`,
        default: `You are a helpful German tutor. Answer questions and assist with learning.`
    };

    return `${base}\n${modePrompts[mode] || modePrompts.default}`;
}