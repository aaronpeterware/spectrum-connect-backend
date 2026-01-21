import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const SPECTRUM_AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'aaron@careforce.agency';
const FROM_EMAIL = process.env.FROM_EMAIL || 'Spectrum Connect <hello@careforce.agency>';

function getWelcomeEmailHtml(firstName) {
    return `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: 'Outfit', Arial, sans-serif; background: #1A1A2E; padding: 40px; margin: 0;">
    <div style="max-width: 600px; margin: 0 auto; background: #1A1A2E; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">

        <!-- Header -->
        <div style="background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Spectrum Connect</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0; font-size: 16px;">You're on the waitlist!</p>
        </div>

        <!-- Welcome message -->
        <div style="padding: 40px; color: white;">
            <h2 style="color: white; margin: 0 0 20px;">Hey ${firstName}! 👋</h2>

            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6; margin: 0 0 16px;">
                You've secured your spot in our free Skool community for people on the spectrum.
            </p>

            <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6; margin: 0 0 20px;">
                We're launching in just a few days, and you'll be one of our founding members!
            </p>

            <!-- What to expect -->
            <div style="background: rgba(108, 99, 255, 0.2); padding: 20px; border-radius: 12px; margin: 20px 0; border: 1px solid rgba(108, 99, 255, 0.3);">
                <h3 style="margin: 0 0 15px; color: white; font-size: 18px;">What you'll get access to:</h3>
                <ul style="color: rgba(255,255,255,0.8); font-size: 15px; line-height: 1.8; margin: 0; padding-left: 20px;">
                    <li>Free video courses on social skills & dating</li>
                    <li>Supportive Skool community</li>
                    <li>Weekly group calls & events</li>
                    <li>Connect with others who get it</li>
                </ul>
            </div>

            <p style="margin: 30px 0 16px; color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.6;">
                We'll email you the moment the doors open. Keep an eye on your inbox!
            </p>

            <p style="margin: 0; color: white; font-size: 16px;">
                <strong>— The Spectrum Connect Team</strong>
            </p>
        </div>

        <!-- Footer -->
        <div style="background: rgba(255,255,255,0.05); padding: 20px; text-align: center; font-size: 12px; color: rgba(255,255,255,0.5); border-top: 1px solid rgba(255,255,255,0.1);">
            <p style="margin: 0 0 8px;">Spectrum Connect | Find Real Connection</p>
            <p style="margin: 0;">You're receiving this because you joined our waitlist.</p>
        </div>
    </div>
</body>
</html>`;
}

function getAdminNotificationHtml(data) {
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; padding: 20px;">
    <h2>🎉 New Spectrum Connect Signup!</h2>
    <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>NDIS Funding:</strong> ${data.funding || 'Not specified'}</p>
    <p><strong>Goals:</strong> ${data.goals || 'Not specified'}</p>
    <p><strong>Time:</strong> ${new Date().toLocaleString('en-AU', { timeZone: 'Australia/Sydney' })}</p>
</body>
</html>`;
}

export default async function handler(req, res) {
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
        const { firstName, lastName, email, funding, goals } = req.body;

        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        if (!firstName || !lastName) {
            return res.status(400).json({ error: 'Name is required' });
        }

        // 1. Add to Resend audience
        let contactId = null;
        let audienceError = null;

        console.log('RESEND_AUDIENCE_ID:', SPECTRUM_AUDIENCE_ID ? 'SET' : 'NOT SET');
        console.log('RESEND_API_KEY:', process.env.RESEND_API_KEY ? 'SET' : 'NOT SET');

        if (SPECTRUM_AUDIENCE_ID) {
            try {
                console.log('Adding contact to audience:', email);
                const contact = await resend.contacts.create({
                    email: email,
                    firstName: firstName,
                    lastName: lastName,
                    unsubscribed: false,
                    audienceId: SPECTRUM_AUDIENCE_ID
                });
                console.log('Contact result:', JSON.stringify(contact));
                if (contact.data?.id) {
                    contactId = contact.data.id;
                }
                if (contact.error) {
                    audienceError = contact.error.message;
                    console.error('Audience API error:', contact.error);
                }
            } catch (err) {
                audienceError = err.message;
                console.error('Audience exception:', err.message);
            }
        } else {
            audienceError = 'No RESEND_AUDIENCE_ID configured';
            console.log('No RESEND_AUDIENCE_ID configured, skipping audience');
        }

        // 2. Send welcome email to user
        let welcomeEmailError = null;
        let welcomeEmailId = null;
        try {
            console.log('Sending welcome email to:', email, 'from:', FROM_EMAIL);
            const welcomeResult = await resend.emails.send({
                from: FROM_EMAIL,
                to: email,
                subject: "You're on the Spectrum Connect waitlist! 🎉",
                html: getWelcomeEmailHtml(firstName)
            });
            console.log('Welcome email result:', JSON.stringify(welcomeResult));
            welcomeEmailId = welcomeResult.data?.id;
            if (welcomeResult.error) {
                welcomeEmailError = welcomeResult.error.message;
            }
        } catch (emailError) {
            welcomeEmailError = emailError.message;
            console.error('Welcome email error:', emailError.message);
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 600));

        // 3. Send notification to admin
        let adminEmailError = null;
        let adminEmailId = null;
        try {
            console.log('Sending admin notification to:', ADMIN_EMAIL);
            const notifyResult = await resend.emails.send({
                from: FROM_EMAIL,
                to: ADMIN_EMAIL,
                subject: `New Signup: ${firstName} ${lastName}`,
                html: getAdminNotificationHtml({ firstName, lastName, email, funding, goals })
            });
            console.log('Admin notification result:', JSON.stringify(notifyResult));
            adminEmailId = notifyResult.data?.id;
            if (notifyResult.error) {
                adminEmailError = notifyResult.error.message;
            }
        } catch (notifyError) {
            adminEmailError = notifyError.message;
            console.error('Admin notification error:', notifyError.message);
        }

        return res.status(200).json({
            success: true,
            message: 'Registration successful. Please check your email to confirm.',
            contactId: contactId,
            debug: {
                audienceConfigured: !!SPECTRUM_AUDIENCE_ID,
                audienceError: audienceError,
                contactAdded: !!contactId,
                welcomeEmailSent: !!welcomeEmailId,
                welcomeEmailError: welcomeEmailError,
                adminEmailSent: !!adminEmailId,
                adminEmailError: adminEmailError,
                fromEmail: FROM_EMAIL,
                adminEmail: ADMIN_EMAIL
            }
        });

    } catch (error) {
        console.error('Server error:', error);
        return res.status(500).json({ error: 'Registration failed. Please try again.' });
    }
}
