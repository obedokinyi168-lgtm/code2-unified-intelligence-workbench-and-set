import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkNotionConnection } from "@/lib/integrations/notion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    return NextResponse.json(
      { message: "Authentication service is not configured." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    return NextResponse.json(
      { message: "Sign in to inspect integration status." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("user_profiles")
    .select("account_status")
    .eq("user_id", userId)
    .maybeSingle();

  if (profileError) {
    return NextResponse.json(
      { message: "Account status could not be verified." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!profile || profile.account_status !== "active") {
    return NextResponse.json(
      { message: "An active, institutionally approved application account is required." },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  const connection = await checkNotionConnection();
  return NextResponse.json(connection, {
    status: 200,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
