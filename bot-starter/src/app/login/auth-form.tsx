"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup";

export default function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    setErrorMessage("");

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: displayName.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          },
        });
        if (error) throw error;

        if (data.session && data.user) {
          const { error: profileError } = await supabase.from("user_profiles").upsert({
            user_id: data.user.id,
            display_name: displayName.trim() || null,
            account_status: "pending",
          });
          if (profileError) throw profileError;
          router.replace("/dashboard");
          router.refresh();
          return;
        }

        setNotice("Registration received. Check your email for the confirmation link. Your account will remain pending until an authorised administrator grants access.");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;

        if (data.user) {
          const { error: profileError } = await supabase.from("user_profiles").upsert({
            user_id: data.user.id,
            display_name:
              typeof data.user.user_metadata?.display_name === "string"
                ? data.user.user_metadata.display_name
                : null,
            account_status: "pending",
          }, { onConflict: "user_id", ignoreDuplicates: true });
          if (profileError) throw profileError;
        }

        const next = searchParams.get("next");
        router.replace(next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
        router.refresh();
        return;
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Authentication could not be completed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <a className="auth-brand" href="/" aria-label="BOT PROGRAM home">
          <span className="auth-mark">B</span>
          <span><strong>BOT PROGRAM</strong><small>MATRIX 1 WORKBENCH</small></span>
        </a>
        <p className="eyebrow">SECURE ACCESS</p>
        <h1>{mode === "signin" ? "Sign in to your workspace" : "Create an account"}</h1>
        <p className="auth-intro">Authentication is separate from institutional authorisation. New accounts start with pending access.</p>

        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button type="button" className={mode === "signin" ? "chosen" : ""} onClick={() => { setMode("signin"); setNotice(""); setErrorMessage(""); }}>Sign in</button>
          <button type="button" className={mode === "signup" ? "chosen" : ""} onClick={() => { setMode("signup"); setNotice(""); setErrorMessage(""); }}>Register</button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "signup" && (
            <label>Display name
              <input autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} maxLength={100} required />
            </label>
          )}
          <label>Email address
            <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>Password
            <input type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} required />
          </label>
          <button className="auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in securely" : "Create account"}</button>
        </form>

        {notice && <p className="auth-notice" role="status">{notice}</p>}
        {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        {searchParams.get("reason") === "configuration" && <p className="auth-error">The application administrator must configure Supabase environment variables before sign-in.</p>}
        <p className="auth-footnote">Access is granted separately through approved role assignments. Registration does not create administrator privileges or institutional authority.</p>
      </section>
    </main>
  );
}