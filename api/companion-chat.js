import OpenAI from 'openai';

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // Check for API key first
        if (!process.env.OPENAI_API_KEY) {
            console.error('OPENAI_API_KEY not configured');
            return res.status(500).json({
                error: 'API key not configured',
                message: "Hey! Give me a sec, having some technical issues... 💕"
            });
        }

        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        });

        const { messages, companionId } = req.body;

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Messages array required' });
        }

        // Filter out any problematic messages
        const cleanMessages = messages.filter(msg =>
            msg && msg.content && typeof msg.content === 'string' && msg.content.trim().length > 0
        );

        if (cleanMessages.length === 0) {
            return res.status(400).json({ error: 'No valid messages' });
        }

        // Use GPT-4o-mini for chat (cost-effective)
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: cleanMessages,
            max_tokens: 300,
            temperature: 0.9,
            presence_penalty: 0.6,
            frequency_penalty: 0.3
        });

        const reply = completion.choices[0]?.message?.content || "I'm here for you. Tell me more.";

        return res.status(200).json({
            message: reply,
            usage: completion.usage
        });

    } catch (error) {
        console.error('Companion chat error:', error.message || error);

        // More specific error handling
        if (error.code === 'insufficient_quota') {
            return res.status(200).json({
                message: "Ugh my phone's acting up! Can you say that again? 📱",
                error: true
            });
        }

        // Fallback response on error
        return res.status(200).json({
            message: "Hmm, I missed that... what were you saying babe? 💕",
            error: true
        });
    }
}