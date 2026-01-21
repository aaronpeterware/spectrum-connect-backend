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
        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({ error: 'OPENAI_API_KEY not configured' });
        }

        const { voice, instructions } = req.body || {};

        // Create an ephemeral token for the Realtime API
        // This token is short-lived and safe to use client-side
        const response = await fetch('https://api.openai.com/v1/realtime/sessions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'gpt-4o-realtime-preview-2024-12-17',
                voice: voice || 'shimmer',
                instructions: instructions || 'You are a friendly, caring companion. Be warm, supportive, and engaging.',
                input_audio_transcription: {
                    model: 'whisper-1'
                },
                turn_detection: {
                    type: 'server_vad',
                    threshold: 0.5,
                    prefix_padding_ms: 300,
                    silence_duration_ms: 500
                }
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('OpenAI Realtime session error:', error);
            return res.status(response.status).json({
                error: 'Failed to create realtime session',
                details: error
            });
        }

        const data = await response.json();

        // client_secret is an object with a 'value' property containing the actual token
        return res.status(200).json({
            client_secret: data.client_secret?.value || data.client_secret,
            session_id: data.id,
            expires_at: data.expires_at
        });

    } catch (error) {
        console.error('Realtime token error:', error);
        return res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
}
