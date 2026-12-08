import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AuthForm from "./auth-form";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims?.sub) redirect("/dashboard");

  return (
    <Suspense fallback={<main className="auth-shell"><section className="auth-card">Loading secure sign-in…</section></main>}>
      <AuthForm />
    </Suspense>
  );
}