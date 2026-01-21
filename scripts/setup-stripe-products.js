#!/usr/bin/env node

/**
 * Stripe Products and Prices Setup Script
 *
 * This script creates the required products and prices in Stripe for:
 * - Pro Plan (monthly, quarterly, annual subscriptions)
 * - Premium Plan (monthly, quarterly, annual subscriptions)
 * - Credit Packages (one-time purchases)
 *
 * Usage:
 *   STRIPE_SECRET_KEY=sk_test_xxx node scripts/setup-stripe-products.js
 *
 * The script is idempotent - it will skip creating products/prices that already exist
 * by checking for existing products with matching metadata.
 */

const Stripe = require('stripe');

// Validate environment
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
if (!STRIPE_SECRET_KEY) {
    console.error('Error: STRIPE_SECRET_KEY environment variable is required');
    console.error('Usage: STRIPE_SECRET_KEY=sk_test_xxx node scripts/setup-stripe-products.js');
    process.exit(1);
}

const stripe = new Stripe(STRIPE_SECRET_KEY);

// Product definitions
const PRODUCTS = {
    pro: {
        name: 'Pro Plan',
        description: 'Full access to all course modules and community',
        metadata: { product_id: 'spectrum_pro_plan' },
        prices: [
            {
                nickname: 'Pro Monthly',
                unit_amount: 1499, // $14.99 in cents
                currency: 'usd',
                recurring: { interval: 'month', interval_count: 1 },
                metadata: { price_id: 'pro_monthly' }
            },
            {
                nickname: 'Pro Quarterly',
                unit_amount: 3897, // $38.97 in cents
                currency: 'usd',
                recurring: { interval: 'month', interval_count: 3 },
                metadata: { price_id: 'pro_quarterly' }
            },
            {
                nickname: 'Pro Annual',
                unit_amount: 11988, // $119.88 in cents
                currency: 'usd',
                recurring: { interval: 'year', interval_count: 1 },
                metadata: { price_id: 'pro_annual' }
            }
        ]
    },
    premium: {
        name: 'Premium Plan',
        description: 'Pro features plus AI companion and priority support',
        metadata: { product_id: 'spectrum_premium_plan' },
        prices: [
            {
                nickname: 'Premium Monthly',
                unit_amount: 2999, // $29.99 in cents
                currency: 'usd',
                recurring: { interval: 'month', interval_count: 1 },
                metadata: { price_id: 'premium_monthly' }
            },
            {
                nickname: 'Premium Quarterly',
                unit_amount: 7497, // $74.97 in cents
                currency: 'usd',
                recurring: { interval: 'month', interval_count: 3 },
                metadata: { price_id: 'premium_quarterly' }
            },
            {
                nickname: 'Premium Annual',
                unit_amount: 23988, // $239.88 in cents
                currency: 'usd',
                recurring: { interval: 'year', interval_count: 1 },
                metadata: { price_id: 'premium_annual' }
            }
        ]
    },
    credits: {
        name: 'Credit Packages',
        description: 'One-time credit purchases for Spectrum Connect',
        metadata: { product_id: 'spectrum_credits' },
        prices: [
            {
                nickname: '500 Credits',
                unit_amount: 499, // $4.99 in cents
                currency: 'usd',
                metadata: { price_id: 'credits_500', credits: '500' }
            },
            {
                nickname: '1,200 Credits',
                unit_amount: 999, // $9.99 in cents
                currency: 'usd',
                metadata: { price_id: 'credits_1200', credits: '1200' }
            },
            {
                nickname: '3,000 Credits',
                unit_amount: 1999, // $19.99 in cents
                currency: 'usd',
                metadata: { price_id: 'credits_3000', credits: '3000' }
            },
            {
                nickname: '8,000 Credits',
                unit_amount: 4999, // $49.99 in cents
                currency: 'usd',
                metadata: { price_id: 'credits_8000', credits: '8000' }
            },
            {
                nickname: '20,000 Credits',
                unit_amount: 9999, // $99.99 in cents
                currency: 'usd',
                metadata: { price_id: 'credits_20000', credits: '20000' }
            }
        ]
    }
};

/**
 * Find an existing product by metadata
 */
async function findExistingProduct(productId) {
    try {
        const products = await stripe.products.list({ limit: 100, active: true });
        return products.data.find(p => p.metadata?.product_id === productId);
    } catch (error) {
        console.error(`Error searching for product: ${error.message}`);
        return null;
    }
}

/**
 * Find an existing price by metadata
 */
async function findExistingPrice(productStripeId, priceMetadataId) {
    try {
        const prices = await stripe.prices.list({
            product: productStripeId,
            limit: 100,
            active: true
        });
        return prices.data.find(p => p.metadata?.price_id === priceMetadataId);
    } catch (error) {
        console.error(`Error searching for price: ${error.message}`);
        return null;
    }
}

/**
 * Create or get a product
 */
async function createOrGetProduct(productConfig) {
    const existingProduct = await findExistingProduct(productConfig.metadata.product_id);

    if (existingProduct) {
        console.log(`  Found existing product: ${existingProduct.name} (${existingProduct.id})`);
        return existingProduct;
    }

    try {
        const product = await stripe.products.create({
            name: productConfig.name,
            description: productConfig.description,
            metadata: productConfig.metadata
        });
        console.log(`  Created new product: ${product.name} (${product.id})`);
        return product;
    } catch (error) {
        console.error(`  Error creating product: ${error.message}`);
        throw error;
    }
}

/**
 * Create or get a price
 */
async function createOrGetPrice(productStripeId, priceConfig) {
    const existingPrice = await findExistingPrice(productStripeId, priceConfig.metadata.price_id);

    if (existingPrice) {
        console.log(`    Found existing price: ${priceConfig.nickname} (${existingPrice.id})`);
        return existingPrice;
    }

    try {
        const priceData = {
            product: productStripeId,
            unit_amount: priceConfig.unit_amount,
            currency: priceConfig.currency,
            nickname: priceConfig.nickname,
            metadata: priceConfig.metadata
        };

        // Add recurring config if it's a subscription price
        if (priceConfig.recurring) {
            priceData.recurring = priceConfig.recurring;
        }

        const price = await stripe.prices.create(priceData);
        console.log(`    Created new price: ${priceConfig.nickname} (${price.id})`);
        return price;
    } catch (error) {
        console.error(`    Error creating price: ${error.message}`);
        throw error;
    }
}

/**
 * Main setup function
 */
async function setupStripeProducts() {
    console.log('='.repeat(60));
    console.log('Stripe Products and Prices Setup');
    console.log('='.repeat(60));
    console.log('');

    const results = {
        products: {},
        prices: {}
    };

    for (const [key, productConfig] of Object.entries(PRODUCTS)) {
        console.log(`\nSetting up ${productConfig.name}...`);

        try {
            // Create or get the product
            const product = await createOrGetProduct(productConfig);
            results.products[key] = product.id;

            // Create or get prices for this product
            console.log('  Setting up prices:');
            for (const priceConfig of productConfig.prices) {
                const price = await createOrGetPrice(product.id, priceConfig);
                const priceKey = priceConfig.metadata.price_id;
                results.prices[priceKey] = price.id;
            }
        } catch (error) {
            console.error(`\nFailed to set up ${productConfig.name}: ${error.message}`);
            process.exit(1);
        }
    }

    // Output results
    console.log('\n' + '='.repeat(60));
    console.log('Setup Complete!');
    console.log('='.repeat(60));
    console.log('\nProducts created:');
    for (const [key, id] of Object.entries(results.products)) {
        console.log(`  ${key}: ${id}`);
    }

    console.log('\nPrice IDs for your checkout code:');
    console.log('-'.repeat(60));

    console.log('\n// Pro Plan Price IDs');
    console.log(`const STRIPE_PRO_MONTHLY_PRICE_ID = '${results.prices.pro_monthly}';`);
    console.log(`const STRIPE_PRO_QUARTERLY_PRICE_ID = '${results.prices.pro_quarterly}';`);
    console.log(`const STRIPE_PRO_ANNUAL_PRICE_ID = '${results.prices.pro_annual}';`);

    console.log('\n// Premium Plan Price IDs');
    console.log(`const STRIPE_PREMIUM_MONTHLY_PRICE_ID = '${results.prices.premium_monthly}';`);
    console.log(`const STRIPE_PREMIUM_QUARTERLY_PRICE_ID = '${results.prices.premium_quarterly}';`);
    console.log(`const STRIPE_PREMIUM_ANNUAL_PRICE_ID = '${results.prices.premium_annual}';`);

    console.log('\n// Credit Package Price IDs');
    console.log(`const STRIPE_CREDITS_500_PRICE_ID = '${results.prices.credits_500}';`);
    console.log(`const STRIPE_CREDITS_1200_PRICE_ID = '${results.prices.credits_1200}';`);
    console.log(`const STRIPE_CREDITS_3000_PRICE_ID = '${results.prices.credits_3000}';`);
    console.log(`const STRIPE_CREDITS_8000_PRICE_ID = '${results.prices.credits_8000}';`);
    console.log(`const STRIPE_CREDITS_20000_PRICE_ID = '${results.prices.credits_20000}';`);

    console.log('\n// Environment variables format:');
    console.log(`STRIPE_PRO_MONTHLY_PRICE_ID=${results.prices.pro_monthly}`);
    console.log(`STRIPE_PRO_QUARTERLY_PRICE_ID=${results.prices.pro_quarterly}`);
    console.log(`STRIPE_PRO_ANNUAL_PRICE_ID=${results.prices.pro_annual}`);
    console.log(`STRIPE_PREMIUM_MONTHLY_PRICE_ID=${results.prices.premium_monthly}`);
    console.log(`STRIPE_PREMIUM_QUARTERLY_PRICE_ID=${results.prices.premium_quarterly}`);
    console.log(`STRIPE_PREMIUM_ANNUAL_PRICE_ID=${results.prices.premium_annual}`);
    console.log(`STRIPE_CREDITS_500_PRICE_ID=${results.prices.credits_500}`);
    console.log(`STRIPE_CREDITS_1200_PRICE_ID=${results.prices.credits_1200}`);
    console.log(`STRIPE_CREDITS_3000_PRICE_ID=${results.prices.credits_3000}`);
    console.log(`STRIPE_CREDITS_8000_PRICE_ID=${results.prices.credits_8000}`);
    console.log(`STRIPE_CREDITS_20000_PRICE_ID=${results.prices.credits_20000}`);

    console.log('\n' + '='.repeat(60));
    console.log('Save these Price IDs and use them in your checkout integration!');
    console.log('='.repeat(60));

    return results;
}

// Run the setup
setupStripeProducts()
    .then(() => {
        console.log('\nSetup completed successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('\nSetup failed:', error.message);
        process.exit(1);
    });
