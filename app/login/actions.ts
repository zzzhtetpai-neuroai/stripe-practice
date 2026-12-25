"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// only allow moving inside our own site (blocks "//evil.com" tricks)
function safeNext(formData: FormData) {
  const next = String(formData.get("next") ?? "");
  return next.startsWith("/") && !next.startsWith("//") ? next : "/private";
}

function backToLogin(message: string, next: string) {
  redirect(`/login?message=${encodeURIComponent(message)}&next=${encodeURIComponent(next)}`);
}

export async function login(formData: FormData) {
  const next = safeNext(formData);
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });

  if (error) backToLogin(`ログインに失敗しました：${error.message}`, next);

  revalidatePath("/", "layout");
  redirect(next);
}

export async function signup(formData: FormData) {
  const next = safeNext(formData);
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });

  if (error) backToLogin(`登録に失敗しました：${error.message}`, next);
  if (!data.session) backToLogin("確認メールを送りました。メールのリンクを開いてからログインしてください。", next);

  revalidatePath("/", "layout");
  redirect(next);
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
