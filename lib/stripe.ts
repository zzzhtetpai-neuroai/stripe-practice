import Stripe from "stripe";

// Server only. The secret key comes from .env.local (and Vercel env vars), never from the browser.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export const PREMIUM_PRICE_YEN = 1200;
