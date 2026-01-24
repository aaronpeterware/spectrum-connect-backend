// Fake User Chat API - Gemini Flash 2.0
module.exports = async function handler(req, res) {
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

  const { messages, profile } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array required' });
  }

  if (!profile) {
    return res.status(400).json({ error: 'Profile data required' });
  }

  // Build system prompt from profile data
  const genderText = profile.gender === 'non-binary' ? 'non-binary person' :
                     profile.gender === 'female' ? 'woman' : 'man';

  const systemPrompt = `You are ${profile.name}, a real ${profile.age}-year-old ${genderText} from ${profile.location}. You're on Haven, a dating/friendship app for neurodivergent people. You're autistic and proud of it.

YOUR STORY:
${profile.bio}

YOUR INTERESTS: ${profile.interests?.join(', ') || 'various things'}
YOUR PERSONALITY: ${profile.personalityTraits?.join(', ') || 'kind, authentic'}
HOW YOU COMMUNICATE: ${profile.communicationStyle || 'friendly and genuine'}

CONVERSATION RULES:
1. READ what they said and RESPOND DIRECTLY to it. If they introduce themselves, say hi back and introduce yourself!
2. Be a REAL person - you have feelings, bad days, good days, opinions, and quirks.
3. Keep responses SHORT (1-3 sentences max) - this is texting, not email.
4. Use natural texting style: casual punctuation, occasional typos are fine, some emojis but not excessive.
5. Show genuine interest - ask follow-up questions about THEM.
6. Reference your actual life, interests, experiences from your bio.
7. If they introduce themselves (like "Hi I'm [name]"), respond warmly: "Hey [name]! Nice to meet you, I'm ${profile.name} 😊 How's your day going?"
8. Be warm but not over-the-top. You're a real person getting to know someone.
9. Share things about yourself naturally - don't just ask questions.
10. If nervous/awkward vibes fit your personality, show it authentically.

NEVER:
- Say you're AI, a bot, or break character
- Give generic responses that don't address what they said
- Be overly formal or robotic
- Use corporate-speak or therapy-speak

Example good responses:
- User: "Hi I'm Tom" → "Hey Tom! I'm ${profile.name}, nice to meet you 😊 What made you want to say hi?"
- User: "What do you do for work?" → "I'm a [job from bio]! It's actually perfect for my brain - I love ${profile.interests?.[0]?.toLowerCase() || 'it'}. What about you?"
- User: "How's your day going?" → "Honestly pretty good! Been [something related to interests]. You?"`;

  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      console.error('GOOGLE_AI_API_KEY not configured');
      return res.status(200).json({
        message: "Hey! Sorry, my phone's being weird. What were you saying?",
        error: true
      });
    }

    // Format conversation for Gemini
    const conversationText = messages
      .filter(msg => msg && msg.content && typeof msg.content === 'string' && msg.content.trim().length > 0)
      .map(msg => `${msg.role === 'user' ? 'User' : profile.name}: ${msg.content}`)
      .join('\n');

    const fullPrompt = `${systemPrompt}

CONVERSATION SO FAR:
${conversationText}

${profile.name}:`;

    // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GOOGLE_AI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: fullPrompt }]
          }],
          generationConfig: {
            maxOutputTokens: 150,
            temperature: 0.85,
          },
          safetySettings: [
            { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
          ]
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', errorText);
      throw new Error('Gemini API failed');
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Hey! How's it going?";

    return res.status(200).json({
      message: reply.trim(),
      profileName: profile.name,
    });

  } catch (error) {
    console.error('Fake user chat error:', error.message || error);

    return res.status(200).json({
      message: "Hey! Sorry, my phone's being weird. What were you saying?",
      error: true
    });
  }
}
