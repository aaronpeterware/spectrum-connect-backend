// Generate multi-voice conversation audio using ElevenLabs
// Creates realistic conversations for social cues training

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
        // Return a fallback response for dev/testing
        return res.status(200).json({
            success: true,
            audioUrl: null,
            message: 'Audio generation skipped - API key not configured. Using text fallback.'
        });
    }

    const { scenarioId, conversation } = req.body;

    if (!conversation || !Array.isArray(conversation)) {
        return res.status(400).json({ error: 'Conversation array is required' });
    }

    try {
        // Generate audio for each line and combine
        // For now, we'll generate individual lines and return them
        // In production, you'd want to stitch these together server-side

        const audioSegments = [];

        for (const line of conversation) {
            // Skip narrator lines or lines without voice
            if (line.speaker === 'Narrator' || !line.voiceId) {
                continue;
            }

            const response = await fetch(
                `https://api.elevenlabs.io/v1/text-to-speech/${line.voiceId}`,
                {
                    method: 'POST',
                    headers: {
                        'Accept': 'audio/mpeg',
                        'Content-Type': 'application/json',
                        'xi-api-key': ELEVENLABS_API_KEY
                    },
                    body: JSON.stringify({
                        text: line.text,
                        model_id: 'eleven_turbo_v2_5',
                        voice_settings: {
                            stability: 0.6,
                            similarity_boost: 0.8,
                            style: 0.4,
                            use_speaker_boost: true
                        }
                    })
                }
            );

            if (!response.ok) {
                console.error('ElevenLabs error for line:', line.text);
                continue;
            }

            const audioBuffer = await response.arrayBuffer();
            audioSegments.push({
                speaker: line.speaker,
                audio: Buffer.from(audioBuffer).toString('base64')
            });
        }

        if (audioSegments.length === 0) {
            return res.status(200).json({
                success: true,
                audioUrl: null,
                message: 'No audio generated - using text fallback'
            });
        }

        // For MVP: Return the audio segments
        // The client will play them sequentially
        // In production, you'd want to stitch audio server-side with ffmpeg
        return res.status(200).json({
            success: true,
            scenarioId,
            segments: audioSegments,
            totalSegments: audioSegments.length
        });

    } catch (error) {
        console.error('Audio generation error:', error);
        return res.status(200).json({
            success: true,
            audioUrl: null,
            message: 'Audio generation failed - using text fallback',
            error: error.message
        });
    }
}
