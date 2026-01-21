// Send Email API - Sends emails via Resend

import { Resend } from 'resend';

const FROM_EMAIL = process.env.FROM_EMAIL || 'Spectrum Connect <hello@careforce.agency>';

// Email templates based on type
const emailTemplates = {
    welcome: (name) => ({
        subject: "Welcome to Spectrum Connect! 🎉",
        html: `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: 'Outfit', Arial, sans-serif; background: #1A1A2E; padding: 40px; margin: 0;">
    <div style="max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
        <div style="background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to Spectrum Connect!</h1>
        </div>
        <div style="padding: 40px; color: white;">
            <h2 style="color: white; margin: 0 0 20px;">Hey ${name || 'there'}! 👋</h2>
            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                We're thrilled to have you join our community! You're now part of a supportive space designed specifically for people on the spectrum.
            </p>
            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                Get ready to learn, connect, and grow with others who truly understand.
            </p>
            <p style="margin: 30px 0 0; color: white; font-size: 16px;">
                <strong>— The Spectrum Connect Team</strong>
            </p>
        </div>
    </div>
</body>
</html>`
    }),

    confirmation: (name) => ({
        subject: "Please confirm your email",
        html: `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: 'Outfit', Arial, sans-serif; background: #1A1A2E; padding: 40px; margin: 0;">
    <div style="max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
        <div style="background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Confirm Your Email</h1>
        </div>
        <div style="padding: 40px; color: white;">
            <h2 style="color: white; margin: 0 0 20px;">Hi ${name || 'there'},</h2>
            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                Thanks for signing up! Please confirm your email address to complete your registration.
            </p>
            <p style="margin: 30px 0 0; color: white; font-size: 16px;">
                <strong>— The Spectrum Connect Team</strong>
            </p>
        </div>
    </div>
</body>
</html>`
    }),

    'subscription-created': (name) => ({
        subject: "Your subscription is active! 🚀",
        html: `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: 'Outfit', Arial, sans-serif; background: #1A1A2E; padding: 40px; margin: 0;">
    <div style="max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
        <div style="background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Subscription Activated!</h1>
        </div>
        <div style="padding: 40px; color: white;">
            <h2 style="color: white; margin: 0 0 20px;">Hey ${name || 'there'}! 🎉</h2>
            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                Your subscription is now active! You have full access to all Spectrum Connect features.
            </p>
            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                Dive in and start your journey to building stronger social connections.
            </p>
            <p style="margin: 30px 0 0; color: white; font-size: 16px;">
                <strong>— The Spectrum Connect Team</strong>
            </p>
        </div>
    </div>
</body>
</html>`
    }),

    'password-reset': (name) => ({
        subject: "Reset your password",
        html: `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: 'Outfit', Arial, sans-serif; background: #1A1A2E; padding: 40px; margin: 0;">
    <div style="max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
        <div style="background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Reset Your Password</h1>
        </div>
        <div style="padding: 40px; color: white;">
            <h2 style="color: white; margin: 0 0 20px;">Hi ${name || 'there'},</h2>
            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                We received a request to reset your password. If you didn't make this request, you can safely ignore this email.
            </p>
            <p style="margin: 30px 0 0; color: white; font-size: 16px;">
                <strong>— The Spectrum Connect Team</strong>
            </p>
        </div>
    </div>
</body>
</html>`
    })
};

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
        // Check for Resend API key
        const resendApiKey = process.env.RESEND_API_KEY;

        if (!resendApiKey) {
            console.error('RESEND_API_KEY not configured');
            return res.status(500).json({
                error: 'Email service not configured',
                message: 'Resend API key is missing'
            });
        }

        const resend = new Resend(resendApiKey);

        const { type, email, name } = req.body;

        // Validate required fields
        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        if (!type) {
            return res.status(400).json({ error: 'Email type is required' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Get email template
        const templateFn = emailTemplates[type];
        if (!templateFn) {
            return res.status(400).json({
                error: 'Invalid email type',
                validTypes: Object.keys(emailTemplates)
            });
        }

        const template = templateFn(name);

        // Send email
        console.log(`Sending ${type} email to:`, email);
        const result = await resend.emails.send({
            from: FROM_EMAIL,
            to: email,
            subject: template.subject,
            html: template.html
        });

        if (result.error) {
            console.error('Resend API error:', result.error);
            return res.status(500).json({
                error: 'Failed to send email',
                message: result.error.message
            });
        }

        console.log('Email sent successfully:', result.data?.id);

        return res.status(200).json({
            success: true,
            message: 'Email sent successfully',
            emailId: result.data?.id
        });

    } catch (error) {
        console.error('Send email error:', error.message || error);
        return res.status(500).json({
            error: 'Server error',
            message: 'Failed to send email'
        });
    }
}
