import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") redirect("/login");

  const [{ data: userData }, { data: profile, error: profileError }, { data: assignments }] =
    await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from("user_profiles")
        .select("display_name, account_status, created_at")
        .eq("user_id", userId)
        .maybeSingle(),
      supabase
        .from("user_role_assignments")
        .select("id, authority_reference, assigned_at, expires_at, revoked_at, app_roles(role_key, display_name)")
        .eq("user_id", userId)
        .is("revoked_at", null),
    ]);

  const accountStatus = profile?.account_status ?? "pending";
  const activeAssignments = (assignments ?? []).filter(
    (assignment) => !assignment.expires_at || new Date(assignment.expires_at) > new Date(),
  );

  return (
    <main className="member-shell">
      <header className="member-topbar">
        <a className="auth-brand" href="/"><span className="auth-mark">B</span><span><strong>BOT PROGRAM</strong><small>MATRIX 1 WORKBENCH</small></span></a>
        <form action="/auth/signout" method="post"><button className="signout-button" type="submit">Sign out</button></form>
      </header>
      <section className="member-content">
        <p className="eyebrow">AUTHENTICATED WORKSPACE</p>
        <h1>Account and access</h1>
        <p className="auth-intro">This page confirms your identity and displays the access status recorded by the BOT PROGRAM database.</p>

        <article className="member-card">
          <div className="member-avatar">{(profile?.display_name ?? userData.user?.email ?? "U").slice(0, 1).toUpperCase()}</div>
          <div className="member-identity"><h2>{profile?.display_name ?? "Registered user"}</h2><p>{userData.user?.email ?? "Verified account"}</p></div>
          <span className={accountStatus === "active" ? "account-state active" : accountStatus === "suspended" ? "account-state suspended" : "account-state pending"}>{accountStatus}</span>
        </article>

        {profileError && <p className="auth-error">Profile information could not be loaded. Contact the platform administrator.</p>}

        {accountStatus === "pending" && (
          <article className="access-notice">
            <h2>Access awaiting authorisation</h2>
            <p>Your account is authenticated, but it has not been activated. An authorised administrator must review your request and assign an appropriate role with a documented authority reference.</p>
            <p>Registration does not automatically grant access to JOSE, OBE, code workspaces, institutional records or administrative functions.</p>
          </article>
        )}
        {accountStatus === "suspended" && (
          <article className="access-notice"><h2>Account suspended</h2><p>Access is currently suspended. Contact the authorised platform administrator.</p></article>
        )}
        {accountStatus === "closed" && (
          <article className="access-notice"><h2>Account closed</h2><p>This account is closed and cannot access operational workspaces.</p></article>
        )}

        <section className="member-card roles-card">
          <div><p className="eyebrow">ROLE ASSIGNMENTS</p><h2>Verified access roles</h2></div>
          {activeAssignments.length === 0 ? (
            <p className="empty-roles">No active role assignments are recorded for this account.</p>
          ) : (
            <ul>{activeAssignments.map((assignment) => {
              const role = Array.isArray(assignment.app_roles) ? assignment.app_roles[0] : assignment.app_roles;
              return <li key={assignment.id}><strong>{role?.display_name ?? "Assigned role"}</strong><span>{assignment.authority_reference}</span></li>;
            })}</ul>
          )}
        </section>
        <p className="auth-footnote">Permission checks remain enforced by Supabase Row Level Security and server-side application controls. Account status alone does not grant role permissions.</p>
      </section>
    </main>
  );
}