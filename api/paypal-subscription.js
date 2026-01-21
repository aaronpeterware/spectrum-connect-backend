// PayPal Subscription API - Creates PayPal subscriptions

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
        // Check for PayPal credentials
        const clientId = process.env.PAYPAL_CLIENT_ID;
        const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
        const isProduction = process.env.PAYPAL_MODE === 'live';

        if (!clientId || !clientSecret) {
            console.error('PayPal credentials not configured');
            return res.status(500).json({
                error: 'Payment service not configured',
                message: 'PayPal credentials are missing'
            });
        }

        const baseUrl = isProduction
            ? 'https://api-m.paypal.com'
            : 'https://api-m.sandbox.paypal.com';

        const { planId, email, name, returnUrl, cancelUrl } = req.body;

        // Validate required fields
        if (!planId) {
            return res.status(400).json({ error: 'Plan ID is required' });
        }

        // Get PayPal access token
        const authResponse = await fetch(`${baseUrl}/v1/oauth2/token`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Accept-Language': 'en_US',
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
            },
            body: 'grant_type=client_credentials'
        });

        if (!authResponse.ok) {
            const authError = await authResponse.text();
            console.error('PayPal auth error:', authError);
            return res.status(500).json({
                error: 'Authentication failed',
                message: 'Failed to authenticate with PayPal'
            });
        }

        const authData = await authResponse.json();
        const accessToken = authData.access_token;

        // Build subscription request
        const subscriptionRequest = {
            plan_id: planId,
            application_context: {
                brand_name: 'Spectrum Connect',
                locale: 'en-AU',
                shipping_preference: 'NO_SHIPPING',
                user_action: 'SUBSCRIBE_NOW',
                return_url: returnUrl || `${process.env.APP_URL || 'https://spectrumconnect.app'}/thank-you`,
                cancel_url: cancelUrl || `${process.env.APP_URL || 'https://spectrumconnect.app'}/pricing`
            }
        };

        // Add subscriber info if provided
        if (email) {
            subscriptionRequest.subscriber = {
                email_address: email
            };
            if (name) {
                const nameParts = name.trim().split(' ');
                subscriptionRequest.subscriber.name = {
                    given_name: nameParts[0] || '',
                    surname: nameParts.slice(1).join(' ') || ''
                };
            }
        }

        // Create subscription
        const subscriptionResponse = await fetch(`${baseUrl}/v1/billing/subscriptions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(subscriptionRequest)
        });

        if (!subscriptionResponse.ok) {
            const subError = await subscriptionResponse.text();
            console.error('PayPal subscription error:', subError);
            return res.status(500).json({
                error: 'Subscription creation failed',
                message: 'Failed to create PayPal subscription'
            });
        }

        const subscription = await subscriptionResponse.json();

        console.log('Created PayPal subscription:', subscription.id);

        // Find the approval URL
        const approvalLink = subscription.links?.find(link => link.rel === 'approve');

        return res.status(200).json({
            success: true,
            subscriptionId: subscription.id,
            status: subscription.status,
            approvalUrl: approvalLink?.href || null,
            links: subscription.links,
            message: 'PayPal subscription created successfully'
        });

    } catch (error) {
        console.error('PayPal subscription error:', error.message || error);
        return res.status(500).json({
            error: 'Server error',
            message: 'Failed to create PayPal subscription'
        });
    }
}
