import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const allowedAgents = new Set([
  "JOSE", "OBE", "CODE_001", "CODE_2", "CODE_4", "CODE_5", "CODE_6", "CODE_7",
  "FRAMEWORK_A", "FRAMEWORK_B", "FRAMEWORK_C",
]);

export async function POST(request: Request) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return NextResponse.json({ message: "Authentication service is not configured." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Request body must be valid JSON." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("message" in body) ||
    typeof body.message !== "string" ||
    !body.message.trim()
  ) {
    return NextResponse.json({ message: "A non-empty task message is required." }, { status: 400 });
  }

  const requestedAgent =
    "requestedAgent" in body && typeof body.requestedAgent === "string"
      ? body.requestedAgent
      : "";

  if (!allowedAgents.has(requestedAgent)) {
    return NextResponse.json({ message: "Select a recognised workspace." }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    return NextResponse.json({ message: "Sign in before submitting a task." }, { status: 401 });
  }

  const { data: profile, error: profileError } = await supabase
    .from("user_profiles")
    .select("account_status")
    .eq("user_id", userId)
    .maybeSingle();

  if (profileError) {
    return NextResponse.json({ message: "Account authorisation could not be verified." }, { status: 503 });
  }

  if (profile?.account_status !== "active") {
    return NextResponse.json(
      { message: "Your account is not active. An authorised administrator must review and activate it." },
      { status: 403 },
    );
  }

  // Deliberately fail closed until per-agent permission checks, mandate/version
  // verification, audit recording, approval routing and an approved model exist.
  return NextResponse.json(
    {
      status: "not_configured",
      message:
        "Your identity and active account were verified. This task was not executed: the selected agent's permissions, approved mandate/version, audit workflow and AI provider are not yet connected.",
    },
    { status: 501 },
  );
}