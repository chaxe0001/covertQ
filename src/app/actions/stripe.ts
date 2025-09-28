
'use server';

import { stripe } from '@/lib/stripe';
import { redirect } from 'next/navigation';

const plans = {
    'Starter': 'price_1P5gY2HAb9JbVwJc..._starter',
    'Pro': 'price_1P5gY2HAb9JbVwJc..._pro',
    'Agency': 'price_1P5gY2HAb9JbVwJc..._agency'
};

export async function createCheckoutSession(planName: keyof typeof plans, customerEmail: string) {
    const priceId = plans[planName];

    if (!priceId) {
        throw new Error(`Price ID for plan "${planName}" not found.`);
    }

    const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
            {
                price: priceId,
                quantity: 1,
            },
        ],
        mode: 'subscription',
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?payment=success`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/plans?payment=cancelled`,
        customer_email: customerEmail,
    });

    if (session.url) {
        redirect(session.url);
    } else {
        throw new Error('Could not create Stripe checkout session.');
    }
}
