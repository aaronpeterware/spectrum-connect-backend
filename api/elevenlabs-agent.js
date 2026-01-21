// ElevenLabs Conversational AI Agent API
// Handles signed URL generation for secure client-side voice conversations

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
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

    const { agentId, scenario } = req.body;

    // Agent IDs - these should be created in ElevenLabs dashboard
    const AGENT_IDS = {
        'dating-coach': process.env.ELEVENLABS_DATING_COACH_ID || 'default_agent_id',
        'practice-date': process.env.ELEVENLABS_PRACTICE_DATE_ID || 'default_agent_id',
        'social-scenarios': process.env.ELEVENLABS_SOCIAL_ID || 'default_agent_id'
    };

    const selectedAgentId = AGENT_IDS[agentId] || AGENT_IDS['dating-coach'];

    try {
        // Get signed URL for client-side conversation
        const response = await fetch(
            `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${selectedAgentId}`,
            {
                method: 'GET',
                headers: {
                    'xi-api-key': ELEVENLABS_API_KEY
                }
            }
        );

        if (!response.ok) {
            const error = await response.text();
            console.error('ElevenLabs API error:', error);
            return res.status(response.status).json({
                error: 'Failed to get conversation URL',
                details: error
            });
        }

        const data = await response.json();

        return res.status(200).json({
            success: true,
            signedUrl: data.signed_url,
            agentId: selectedAgentId,
            scenario: scenario
        });

    } catch (error) {
        console.error('ElevenLabs agent error:', error);
        return res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
}
