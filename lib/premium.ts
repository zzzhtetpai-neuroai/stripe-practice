import type { SupabaseClient } from "@supabase/supabase-js";
import { stripe } from "./stripe";

// A user is premium only if their saved Stripe session is really paid
// and really belongs to them (we ask Stripe every time, so nobody can fake it).
export async function isPremium(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase
    .from("purchases")
    .select("stripe_session_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (!data?.stripe_session_id) return false;

  try {
    const session = await stripe.checkout.sessions.retrieve(data.stripe_session_id);
    return session.payment_status === "paid" && session.client_reference_id === userId;
  } catch {
    return false;
  }
}
