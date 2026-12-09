import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const workspaceEntityKeys: Record<string, string> = {
  JOSE: "JOSE",
  OBE: "OBE",
  CODE_001: "CODE-001",
  CODE_2: "CODE-2",
  CODE_4: "CODE-4",
  CODE_5: "CODE-5",
  CODE_6: "CODE-6",
  CODE_7: "CODE-7",
  FRAMEWORK_A: "FRAMEWORK-A",
  FRAMEWORK_B: "FRAMEWORK-B",
  FRAMEWORK_C: "FRAMEWORK-C",
};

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
    !body.message.trim() ||
    body.message.length > 12000
  ) {
    return NextResponse.json(
      { message: "Enter a task message between 1 and 12000 characters." },
      { status: 400 },
    );
  }

  const requestedAgent =
    "requestedAgent" in body && typeof body.requestedAgent === "string"
      ? body.requestedAgent
      : "";

  const entityKey = workspaceEntityKeys[requestedAgent];
  if (!entityKey) {
    return NextResponse.json({ message: "Select a recognised workspace." }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || typeof userId !== "string") {
    return NextResponse.json({ message: "Sign in before submitting a task." }, { status: 401 });
  }

  const { data, error } = await supabase.rpc("create_bot_work_item", {
    p_entity_key: entityKey,
    p_message: body.message.trim(),
  });

  if (error) {
    const statusByCode: Record<string, number> = {
      "28000": 401,
      "42501": 403,
      "55000": 409,
      "22023": 400,
    };
    const status = statusByCode[error.code ?? ""] ?? 503;
    const messageByCode: Record<string, string> = {
      "28000": "Sign in before submitting a task.",
      "42501": "Your account is pending or does not have task-creation permission for this workspace.",
      "55000": "This workspace is not currently eligible for task intake. Its mandate or approved version must be verified first.",
      "22023": "The task message is invalid or exceeds the permitted length.",
    };
    return NextResponse.json(
      { message: messageByCode[error.code ?? ""] ?? "The task could not be recorded. No agent was executed." },
      { status },
    );
  }

  return NextResponse.json({
    status: "queued",
    workItem: data,
    message: "Task recorded in the authorised workspace queue. It has not been sent to an AI agent or executed.",
  });
}
