// Exercise Feedback API - Analyzes user responses and provides coaching feedback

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

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

    if (!OPENAI_API_KEY) {
        // Fallback to rule-based feedback if no API key
        return res.status(200).json({
            success: true,
            feedback: generateFallbackFeedback(req.body)
        });
    }

    const { exerciseType, scenario, userResponse, hint, lessonContext } = req.body;

    if (!userResponse || userResponse.trim().length < 3) {
        return res.status(400).json({
            error: 'Please write a longer response to get feedback'
        });
    }

    const systemPrompt = `You are a supportive social skills coach for adults on the autism spectrum. Your role is to provide constructive, encouraging feedback on their social skills practice exercises.

Guidelines:
- Always start with something positive they did well
- Be specific and concrete in your feedback
- Suggest 1-2 small improvements, not overwhelming lists
- Use a warm, supportive tone
- Keep feedback concise (3-4 sentences max)
- Relate feedback to practical real-world application
- Never be condescending or overly critical
- Acknowledge that social skills take practice`;

    const userPrompt = `Exercise Type: ${exerciseType || 'Conversation Practice'}
Scenario: ${scenario}
Hint Given: ${hint || 'None'}
Lesson Context: ${lessonContext || 'Social skills practice'}

User's Response:
"${userResponse}"

Please provide brief, encouraging feedback on their response. What did they do well? What's one thing they could try differently?`;

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                ],
                max_tokens: 250,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('OpenAI API error:', error);
            // Fall back to rule-based feedback
            return res.status(200).json({
                success: true,
                feedback: generateFallbackFeedback(req.body)
            });
        }

        const data = await response.json();
        const feedback = data.choices[0]?.message?.content || generateFallbackFeedback(req.body);

        return res.status(200).json({
            success: true,
            feedback: feedback
        });

    } catch (error) {
        console.error('Exercise feedback error:', error);
        return res.status(200).json({
            success: true,
            feedback: generateFallbackFeedback(req.body)
        });
    }
}

// Fallback feedback when API is unavailable
function generateFallbackFeedback(body) {
    const { userResponse, scenario, exerciseType, hint } = body;
    const response = (userResponse || '').toLowerCase();
    const exerciseLower = (exerciseType || '').toLowerCase();

    let positives = [];
    let suggestions = [];

    // Detect question words (even without question mark)
    const hasQuestionWord = /\b(what|how|why|when|where|who|which|could|would|can|should|do you|did you|have you|are you|is it|was it|is that|is this|is there|was that|was this|any good|ever read|ever tried|ever been)\b/i.test(response);
    const hasQuestionMark = response.includes('?');

    // Check for open-ended question words
    const hasOpenQuestion = /\b(what|how|why|tell me)\b/i.test(response);

    // ---- POSITIVE FEEDBACK ----

    // Greeting detection
    if (/\b(hi|hello|hey|g'day)\b/i.test(response)) {
        positives.push("Nice friendly greeting to start!");
    }

    // Question detection
    if (hasQuestionWord || hasQuestionMark) {
        if (hasOpenQuestion) {
            positives.push("Great use of an open-ended question - this invites a detailed response!");
        } else {
            positives.push("Good job including a question to keep the conversation going.");
        }
    }

    // Self-introduction
    if (/\b(i'm|im|my name|i am)\b/i.test(response) && /\b[A-Z][a-z]+\b/.test(userResponse)) {
        positives.push("Introducing yourself shows confidence - well done!");
    }

    // Scenario-specific feedback
    if (scenario) {
        const scenarioLower = scenario.toLowerCase();

        // Book-related scenario
        if (scenarioLower.includes('book') || scenarioLower.includes('reading')) {
            if (/\b(book|reading|read|page|chapter|author|story)\b/i.test(response)) {
                positives.push("You mentioned the book - that's a perfect situational comment!");
            }
        }

        // Movie-related scenario
        if (scenarioLower.includes('movie') || scenarioLower.includes('film')) {
            if (/\b(movie|film|scene|part|character|ending|favorite|fav|best)\b/i.test(response)) {
                positives.push("You're asking about their experience with the movie - great approach!");
            }
        }

        // Coffee shop scenario
        if (scenarioLower.includes('coffee')) {
            if (/\b(coffee|drink|order|cafe|place)\b/i.test(response)) {
                positives.push("Referencing the shared environment is a smart way to connect!");
            }
        }
    }

    // Exercise type specific
    if (exerciseLower.includes('transform') || exerciseLower.includes('open')) {
        if (hasOpenQuestion) {
            positives.push("You successfully transformed it into an open question!");
        }
    }

    // ---- SUGGESTIONS ----

    // Length check
    if (response.length < 15) {
        suggestions.push("You could add a bit more to give them something to build on.");
    }

    // Question check (only if no question detected)
    if (!hasQuestionWord && !hasQuestionMark) {
        suggestions.push("Adding a question at the end helps invite their response.");
    }

    // Open vs closed question
    if (exerciseLower.includes('open') && !hasOpenQuestion && hasQuestionWord) {
        suggestions.push("Try using 'what', 'how', or 'why' to make it more open-ended.");
    }

    // ---- BUILD FINAL FEEDBACK ----

    let feedback = [];

    if (positives.length > 0) {
        feedback = feedback.concat(positives.slice(0, 3)); // Max 3 positives
    } else {
        feedback.push("Good effort! You're engaging with the scenario.");
    }

    if (suggestions.length > 0 && positives.length > 0) {
        feedback.push("One thing to try: " + suggestions[0].charAt(0).toLowerCase() + suggestions[0].slice(1));
    } else if (suggestions.length > 0) {
        feedback.push(suggestions[0]);
    }

    // Closing encouragement
    feedback.push("Keep practicing - social skills improve with each attempt!");

    return feedback.join(" ");
}
