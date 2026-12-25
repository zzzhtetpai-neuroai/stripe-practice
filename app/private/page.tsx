import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Shell } from "../ui";
import { createClient } from "@/utils/supabase/server";
import { isPremium } from "@/lib/premium";
import { logout } from "../login/actions";

async function PrivateContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/private");

  const premium = await isPremium(supabase, user.id);

  return (
    <section className="card">
      <h2 className="h2">会員ページ</h2>
      <p className="p">{user.email} でログイン中</p>
      <p className="p">
        プレミアム：
        {premium ? <span className="badge yes">購入済み</span> : <span className="badge no">未購入</span>}
      </p>
      <div className="row" style={{ marginTop: 12 }}>
        {premium ? (
          <Link href="/premium" className="btn">プレミアムページへ</Link>
        ) : (
          <Link href="/checkout" className="btn" prefetch={false}>プレミアムを購入</Link>
        )}
        <Link href="/" className="btn ghost">トップへ</Link>
        <form action={logout}>
          <button className="btn ghost">ログアウト</button>
        </form>
      </div>
    </section>
  );
}

export default function PrivatePage() {
  return (
    <Shell>
      <h1 className="h1">会員ページ</h1>
      <Suspense fallback={<p className="lead">読み込み中…</p>}>
        <PrivateContent />
      </Suspense>
    </Shell>
  );
}
