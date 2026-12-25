import { Suspense } from "react";
import Link from "next/link";
import { Shell } from "./ui";
import { createClient } from "@/utils/supabase/server";
import { PREMIUM_PRICE_YEN } from "@/lib/stripe";

async function BuyButton() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? (
    <Link href="/checkout" className="btn" prefetch={false}>
      購入する
    </Link>
  ) : (
    <Link href="/login?next=/checkout" className="btn">
      ログインして購入
    </Link>
  );
}

export default function Home() {
  return (
    <Shell>
      <h1 className="h1">stripe-practice</h1>
      <p className="lead">Stripeで購入を試すアプリです。</p>

      <section className="card links">
        <Link href="/login" className="link">ログイン</Link>
        <Link href="/private" className="link">会員ページ（ログインした人だけ）</Link>
        <Link href="/premium" className="link">プレミアムページ（購入した人だけ）</Link>
      </section>

      <section className="card">
        <h2 className="h2">プレミアム会員</h2>
        <p className="price">{PREMIUM_PRICE_YEN}円</p>
        <Suspense fallback={<span className="note">読み込み中…</span>}>
          <BuyButton />
        </Suspense>
        <p className="note">テストモードです。本物のお金は動きません（テストカード 4242 4242 4242 4242）。</p>
      </section>
    </Shell>
  );
}
