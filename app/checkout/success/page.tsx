import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Shell } from "../../ui";
import { createClient } from "@/utils/supabase/server";
import { stripe } from "@/lib/stripe";

async function SuccessContent({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/private");
  if (!session_id) redirect("/");

  // ask Stripe directly: was this really paid, and by this user?
  let ok = false;
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    ok = session.payment_status === "paid" && session.client_reference_id === user.id;
  } catch {
    ok = false;
  }

  if (!ok) {
    return (
      <section className="card">
        <h2 className="h2">支払いを確認できませんでした</h2>
        <div className="row"><Link href="/" className="btn ghost">トップへ</Link></div>
      </section>
    );
  }

  const { error } = await supabase
    .from("purchases")
    .upsert({ user_id: user.id, stripe_session_id: session_id }, { onConflict: "user_id" });

  return (
    <section className="card">
      <h2 className="h2">🎉 購入が完了しました</h2>
      <p className="p">プレミアム会員になりました。ありがとうございます！</p>
      {error && <p className="note">保存エラー：{error.message}</p>}
      <div className="row" style={{ marginTop: 12 }}>
        <Link href="/premium" className="btn">プレミアムページへ</Link>
        <Link href="/" className="btn ghost">トップへ</Link>
      </div>
    </section>
  );
}

export default function SuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  return (
    <Shell>
      <h1 className="h1">ありがとうございます</h1>
      <Suspense fallback={<p className="lead">支払いを確認中…</p>}>
        <SuccessContent searchParams={searchParams} />
      </Suspense>
    </Shell>
  );
}
