// ElevenLabs Text-to-Speech API
// Securely proxies TTS requests to ElevenLabs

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

    const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

    if (!ELEVENLABS_API_KEY) {
        return res.status(500).json({
            error: 'ElevenLabs API key not configured',
            message: 'Please add ELEVENLABS_API_KEY to environment variables'
        });
    }

    const { text, voiceId } = req.body;

    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }

    // Default voice - Rachel (professional female voice)
    const selectedVoiceId = voiceId || '21m00Tcm4TlvDq8ikWAM';

    try {
        const response = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${selectedVoiceId}`,
            {
                method: 'POST',
                headers: {
                    'Accept': 'audio/mpeg',
                    'Content-Type': 'application/json',
                    'xi-api-key': ELEVENLABS_API_KEY
                },
                body: JSON.stringify({
                    text: text,
                    model_id: 'eleven_monolingual_v1',
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.75
                    }
                })
            }
        );

        if (!response.ok) {
            const error = await response.text();
            console.error('ElevenLabs TTS error:', error);
            return res.status(response.status).json({
                error: 'Failed to generate speech',
                details: error
            });
        }

        // Get the audio data as a buffer
        const audioBuffer = await response.arrayBuffer();

        // Set appropriate headers for audio response
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Content-Length', audioBuffer.byteLength);

        // Send the audio data
        return res.status(200).send(Buffer.from(audioBuffer));

    } catch (error) {
        console.error('ElevenLabs TTS error:', error);
        return res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
}
