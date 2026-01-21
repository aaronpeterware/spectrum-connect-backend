// Create Subscription/Payment API - Creates Stripe Checkout Sessions

import Stripe from 'stripe';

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
        // Check for Stripe secret key
        const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

        if (!stripeSecretKey) {
            console.error('STRIPE_SECRET_KEY not configured');
            return res.status(500).json({
                error: 'Payment service not configured',
                message: 'Stripe API key is missing'
            });
        }

        const stripe = new Stripe(stripeSecretKey, {
            apiVersion: '2023-10-16'
        });

        const { priceId, email, plan, billingCycle, mode, credits } = req.body;

        // Validate required fields
        if (!priceId) {
            return res.status(400).json({ error: 'Price ID is required' });
        }

        // Determine if this is a subscription or one-time payment
        const isSubscription = mode !== 'payment';

        // Get the base URL for redirects
        const baseUrl = process.env.VERCEL_URL
            ? `https://${process.env.VERCEL_URL}`
            : 'https://spectrum-connect-start.vercel.app';

        // Build session parameters
        const sessionParams = {
            payment_method_types: ['card'],
            line_items: [{
                price: priceId,
                quantity: 1
            }],
            mode: isSubscription ? 'subscription' : 'payment',
            success_url: `${baseUrl}/dashboard/index.html?payment=success&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${baseUrl}/dashboard/billing.html?payment=cancelled`,
            allow_promotion_codes: true,
            billing_address_collection: 'auto'
        };

        // Add customer email if provided
        if (email) {
            sessionParams.customer_email = email;
        }

        // Add subscription-specific options
        if (isSubscription) {
            sessionParams.subscription_data = {
                trial_period_days: 7,
                metadata: {
                    plan: plan || 'pro',
                    billingCycle: billingCycle || 'annual'
                }
            };
        } else {
            // One-time payment for credits
            sessionParams.metadata = {
                type: 'credits',
                credits: credits || 0
            };
        }

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create(sessionParams);

        console.log('Created checkout session:', session.id, 'mode:', session.mode);

        return res.status(200).json({
            success: true,
            sessionId: session.id,
            url: session.url
        });

    } catch (error) {
        console.error('Create checkout session error:', error.message || error);

        // Handle specific Stripe errors
        if (error.type === 'StripeInvalidRequestError') {
            return res.status(400).json({
                error: 'Invalid request',
                message: error.message
            });
        }

        return res.status(500).json({
            error: 'Server error',
            message: 'Failed to create checkout session'
        });
    }
}
