# stripe-practice

A small web app for trying out payments with **Stripe Checkout** (test mode).
Log in with Supabase, buy a "Premium Membership" for ¥1,200 with a test card, and unlock a page only buyers can see.

Built with **Next.js (App Router) + TypeScript + Supabase + Stripe**, deployed on **Vercel**.

> Test mode only. No real money moves. Test card: `4242 4242 4242 4242`, any future date, any CVC.

## Screenshots

### 1. Login (heaven gate)
Clicking the form zooms toward the gate, and logging in opens the doors and flies you inside.

![Login](docs/login.png)

### 2. Home
One product: Premium Membership (1200円). The button changes to "購入する" (buy) once you are logged in.

![Home](docs/home.png)

### 3. Stripe Checkout (sandbox)
Clicking buy sends you to Stripe's own payment page, paid here with the test card.

![Stripe Checkout](docs/checkout.png)

### 4. Payment complete
After paying, Stripe sends you back and the app checks with Stripe that the payment is real.

![Success](docs/success.png)

### 5. Premium page (buyers only)

![Premium](docs/premium.png)

## Pages

| Path | Who can see it |
|---|---|
| `/` | Everyone |
| `/login` | Everyone (supports `?next=` to come back after login) |
| `/private` | Logged-in users |
| `/premium` | Users who bought premium |
| `/checkout` | Creates a Stripe Checkout session and redirects to Stripe |
| `/checkout/success` | Verifies the payment and saves the purchase |

## How the payment check works

1. `/checkout` creates a Stripe Checkout session with the user's id (`client_reference_id`).
2. After paying, Stripe redirects to `/checkout/success?session_id=...`.
3. The server asks Stripe directly whether that session is **paid** and belongs to **this user**, then saves the session id in the Supabase `purchases` table.
4. `/premium` re-checks the saved session with Stripe every time, so nobody can fake a purchase by writing to the database.

## Environment variables

Create `.env.local` (never commit it):

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
STRIPE_SECRET_KEY=sk_test_...
```

On Vercel, set the two `NEXT_PUBLIC_` values as **Config** and `STRIPE_SECRET_KEY` as **Secret**.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000.
