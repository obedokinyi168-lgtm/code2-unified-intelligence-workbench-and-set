import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const requestedNext = requestUrl.searchParams.get("next");
  const next =
    requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/dashboard";

  if (!code) {
    return NextResponse.redirect(new URL("/login?error=missing_confirmation_code", request.url));
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user) {
    return NextResponse.redirect(new URL("/login?error=confirmation_failed", request.url));
  }

  const displayName =
    typeof data.user.user_metadata?.display_name === "string"
      ? data.user.user_metadata.display_name
      : null;

  const { error: profileError } = await supabase.from("user_profiles").upsert(
    {
      user_id: data.user.id,
      display_name: displayName,
      account_status: "pending",
    },
    { onConflict: "user_id", ignoreDuplicates: true },
  );

  if (profileError) {
    return NextResponse.redirect(new URL("/login?error=profile_setup_failed", request.url));
  }

  return NextResponse.redirect(new URL(next, request.url));
}