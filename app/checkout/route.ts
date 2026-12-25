import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { stripe, PREMIUM_PRICE_YEN } from "@/lib/stripe";
import { isPremium } from "@/lib/premium";

// GET /checkout → make a Stripe Checkout session and send the user to Stripe's payment page
export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}/login?next=/checkout`, 303);
  }

  if (await isPremium(supabase, user.id)) {
    return NextResponse.redirect(`${origin}/premium`, 303);
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "jpy",
          unit_amount: PREMIUM_PRICE_YEN, // yen has no decimals, so 1200 means 1200円
          product_data: { name: "プレミアム会員" },
        },
      },
    ],
    client_reference_id: user.id,
    customer_email: user.email ?? undefined,
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/?canceled=1`,
  });

  return NextResponse.redirect(session.url!, 303);
}
