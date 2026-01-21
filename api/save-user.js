// Save User API - Saves user data to Supabase

import { createClient } from '@supabase/supabase-js';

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
        // Check for Supabase configuration
        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

        if (!supabaseUrl || !supabaseServiceKey) {
            console.error('Supabase configuration missing');
            return res.status(500).json({
                error: 'Database configuration error',
                message: 'Supabase credentials not configured'
            });
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        const { name, email, phone, userId } = req.body;

        // Validate required fields
        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        if (!name) {
            return res.status(400).json({ error: 'Name is required' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Prepare user data
        const userData = {
            name: name.trim(),
            email: email.toLowerCase().trim(),
            phone: phone ? phone.trim() : null,
            user_id: userId || null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        // Insert or update user in Supabase
        const { data, error } = await supabase
            .from('users')
            .upsert(userData, {
                onConflict: 'email',
                ignoreDuplicates: false
            })
            .select()
            .single();

        if (error) {
            console.error('Supabase error:', error);
            return res.status(500).json({
                error: 'Failed to save user',
                message: error.message
            });
        }

        return res.status(200).json({
            success: true,
            message: 'User saved successfully',
            user: data
        });

    } catch (error) {
        console.error('Save user error:', error.message || error);
        return res.status(500).json({
            error: 'Server error',
            message: 'Failed to save user data'
        });
    }
}
