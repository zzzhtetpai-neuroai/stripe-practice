import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Shell } from "../ui";
import { createClient } from "@/utils/supabase/server";
import { isPremium } from "@/lib/premium";

async function PremiumContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/premium");

  const premium = await isPremium(supabase, user.id);

  if (!premium) {
    return (
      <section className="card">
        <h2 className="h2">このページは購入した人だけ見られます</h2>
        <p className="p">プレミアム会員を購入すると、ここが開きます。</p>
        <div className="row" style={{ marginTop: 12 }}>
          <Link href="/checkout" className="btn" prefetch={false}>購入する（1200円）</Link>
          <Link href="/" className="btn ghost">トップへ</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="card">
      <h2 className="h2">✨ プレミアムへようこそ ✨</h2>
      <p className="p">購入ありがとうございます。ここはプレミアム会員だけの特別なページです。</p>
      <p className="p">天の光があなたを祝福しています。</p>
      <div className="row" style={{ marginTop: 12 }}>
        <Link href="/private" className="btn ghost">会員ページへ</Link>
        <Link href="/" className="btn ghost">トップへ</Link>
      </div>
    </section>
  );
}

export default function PremiumPage() {
  return (
    <Shell>
      <h1 className="h1">プレミアムページ</h1>
      <Suspense fallback={<p className="lead">読み込み中…</p>}>
        <PremiumContent />
      </Suspense>
    </Shell>
  );
}
