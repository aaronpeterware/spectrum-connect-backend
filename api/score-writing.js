// Score Writing API - Scores writing tests using OpenAI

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
        // Check for OpenAI API key
        if (!process.env.OPENAI_API_KEY) {
            console.error('OPENAI_API_KEY not configured');
            return res.status(500).json({
                error: 'API key not configured',
                message: 'OpenAI API key is missing'
            });
        }

        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        });

        const { task, response, criteria } = req.body;

        // Validate required fields
        if (!task) {
            return res.status(400).json({ error: 'Task is required' });
        }

        if (!response || response.trim().length < 10) {
            return res.status(400).json({
                error: 'Response is required',
                message: 'Please write a longer response (at least 10 characters)'
            });
        }

        // Build the scoring prompt
        const systemPrompt = `You are an expert writing evaluator for adults on the autism spectrum practicing social communication skills. Your role is to score their writing and provide constructive, encouraging feedback.

Your evaluation should be:
- Supportive and encouraging
- Specific with concrete examples
- Focused on improvement rather than criticism
- Practical and actionable

You must respond with valid JSON only, no markdown or other formatting.`;

        const criteriaText = criteria && criteria.length > 0
            ? `Evaluation Criteria:\n${criteria.map((c, i) => `${i + 1}. ${c}`).join('\n')}`
            : `Evaluation Criteria:
1. Clarity - Is the message clear and easy to understand?
2. Appropriateness - Is the tone and content appropriate for the context?
3. Completeness - Does it address the task requirements?
4. Social awareness - Does it demonstrate understanding of social nuances?`;

        const userPrompt = `Task: ${task}

${criteriaText}

User's Written Response:
"${response}"

Please evaluate this writing and respond with JSON in this exact format:
{
    "score": <number from 1-10>,
    "feedback": "<2-3 sentences of overall feedback>",
    "suggestions": ["<specific suggestion 1>", "<specific suggestion 2>", "<specific suggestion 3>"]
}

Be encouraging while providing helpful guidance for improvement.`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            max_tokens: 500,
            temperature: 0.7
        });

        const aiResponse = completion.choices[0]?.message?.content;

        if (!aiResponse) {
            throw new Error('No response from AI');
        }

        // Parse the JSON response
        let result;
        try {
            // Clean up the response in case it has markdown formatting
            const cleanedResponse = aiResponse
                .replace(/```json\n?/g, '')
                .replace(/```\n?/g, '')
                .trim();
            result = JSON.parse(cleanedResponse);
        } catch (parseError) {
            console.error('Failed to parse AI response:', aiResponse);
            // Fallback response
            result = {
                score: 7,
                feedback: "Good effort! Your response shows understanding of the task. Keep practicing to refine your communication skills.",
                suggestions: [
                    "Consider adding more specific details",
                    "Try to vary your sentence structure",
                    "Practice reading your response aloud to check flow"
                ]
            };
        }

        // Ensure score is within valid range
        result.score = Math.max(1, Math.min(10, Number(result.score) || 7));

        // Ensure suggestions is an array
        if (!Array.isArray(result.suggestions)) {
            result.suggestions = [result.suggestions || "Keep practicing!"];
        }

        return res.status(200).json({
            success: true,
            score: result.score,
            feedback: result.feedback,
            suggestions: result.suggestions,
            usage: completion.usage
        });

    } catch (error) {
        console.error('Score writing error:', error.message || error);

        // Handle specific OpenAI errors
        if (error.code === 'insufficient_quota') {
            return res.status(503).json({
                error: 'Service temporarily unavailable',
                message: 'Please try again later'
            });
        }

        return res.status(500).json({
            error: 'Server error',
            message: 'Failed to score writing'
        });
    }
}
