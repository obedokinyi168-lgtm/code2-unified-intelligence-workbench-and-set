import { NextResponse } from "next/server";

const allowedAgents = new Set([
  "JOSE", "OBE", "CODE_001", "CODE_2", "CODE_4", "CODE_5", "CODE_6", "CODE_7",
  "FRAMEWORK_A", "FRAMEWORK_B", "FRAMEWORK_C",
]);

export async function POST(request: Request) {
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

  // Fail closed: no authenticated actor, mandate lookup, permission check,
  // approved provider or live agent executor is connected.
  return NextResponse.json(
    {
      status: "not_configured",
      message:
        "Task received by the preview interface, but not executed. Authentication, verified mandate loading, permissions and an approved AI provider must be connected before agent execution is enabled.",
    },
    { status: 501 },
  );
}