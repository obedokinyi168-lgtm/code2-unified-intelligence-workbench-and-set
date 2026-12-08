/**
 * BOT PROGRAM — MATRIX 1 central orchestrator
 * Provider-agnostic routing core. No secrets or service-role keys belong here.
 *
 * The API layer must authenticate the caller and enforce permissions before
 * invoking this module. Agents must independently enforce their own scopes.
 */

export type AgentId =
  | "JOSE"
  | "OBE"
  | "CODE_001"
  | "CODE_2"
  | "CODE_4"
  | "CODE_5"
  | "CODE_6"
  | "CODE_7"
  | "FRAMEWORK_A"
  | "FRAMEWORK_B"
  | "FRAMEWORK_C";

export type TaskIntent =
  | "investigation"
  | "knowledge_management"
  | "code_execution"
  | "framework_work"
  | "general";

export interface ActorContext {
  userId: string;
  roles: string[];
  permissions: string[];
  organizationId: string;
}

export interface BotRequest {
  requestId: string;
  actor: ActorContext;
  message: string;
  intent?: TaskIntent;
  requestedAgent?: AgentId;
  metadata?: Record<string, unknown>;
}

export interface AgentInput {
  requestId: string;
  actor: ActorContext;
  message: string;
  metadata?: Record<string, unknown>;
}

export interface AgentResult {
  agent: AgentId;
  status: "completed" | "needs_approval" | "rejected" | "failed";
  output: string;
  evidence?: Array<{
    title: string;
    uri?: string;
    sourceType: "document" | "repository" | "web" | "database" | "other";
  }>;
  approvalRequired?: boolean;
  auditMetadata?: Record<string, unknown>;
}

export interface Agent {
  id: AgentId;
  execute(input: AgentInput): Promise<AgentResult>;
}

export class OrchestratorError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "INVALID_REQUEST"
      | "AGENT_NOT_REGISTERED"
      | "PERMISSION_DENIED"
      | "AGENT_FAILURE",
  ) {
    super(message);
    this.name = "OrchestratorError";
  }
}

const AGENT_PERMISSIONS: Record<AgentId, string[]> = {
  JOSE: ["jose.investigate"],
  OBE: ["obe.manage_records"],
  CODE_001: ["code_001.execute"],
  CODE_2: ["code_2.execute"],
  CODE_4: ["code_4.execute"],
  CODE_5: ["code_5.execute"],
  CODE_6: ["code_6.execute"],
  CODE_7: ["code_7.execute"],
  FRAMEWORK_A: ["framework_a.execute"],
  FRAMEWORK_B: ["framework_b.execute"],
  FRAMEWORK_C: ["framework_c.execute"],
};

function routeByIntent(intent: TaskIntent, message: string): AgentId {
  if (intent === "investigation") return "JOSE";
  if (intent === "knowledge_management") return "OBE";
  if (intent === "code_execution") {
    const match = message.match(/\b(CODE\s*0?01|CODE\s*[2-7])\b/i);
    if (!match) throw new OrchestratorError(
      "Specify which registered code should handle this task.",
      "INVALID_REQUEST",
    );
    return match[1].replace(/\s+/g, "_").toUpperCase() as AgentId;
  }
  if (intent === "framework_work") {
    const match = message.match(/\bFRAMEWORK\s*([ABC])\b/i);
    if (!match) throw new OrchestratorError(
      "Specify Framework A, B, or C.",
      "INVALID_REQUEST",
    );
    return `FRAMEWORK_${match[1].toUpperCase()}` as AgentId;
  }
  return "JOSE";
}

export class MatrixOneOrchestrator {
  private readonly agents = new Map<AgentId, Agent>();

  register(agent: Agent): void {
    if (this.agents.has(agent.id)) {
      throw new Error(`Agent already registered: ${agent.id}`);
    }
    this.agents.set(agent.id, agent);
  }

  async dispatch(request: BotRequest): Promise<AgentResult> {
    if (!request.requestId || !request.actor?.userId || !request.message?.trim()) {
      throw new OrchestratorError("A request ID, authenticated actor, and message are required.", "INVALID_REQUEST");
    }

    const target = request.requestedAgent ??
      routeByIntent(request.intent ?? "general", request.message);

    const required = AGENT_PERMISSIONS[target];
    if (!required || !required.some((permission) =>
      request.actor.permissions.includes(permission)
    )) {
      throw new OrchestratorError(
        `Actor is not authorised to invoke ${target}.`,
        "PERMISSION_DENIED",
      );
    }

    const agent = this.agents.get(target);
    if (!agent) {
      throw new OrchestratorError(`Agent is not registered: ${target}`, "AGENT_NOT_REGISTERED");
    }

    try {
      return await agent.execute({
        requestId: request.requestId,
        actor: request.actor,
        message: request.message,
        metadata: request.metadata,
      });
    } catch (error) {
      throw new OrchestratorError(
        error instanceof Error ? error.message : "Unknown agent failure",
        "AGENT_FAILURE",
      );
    }
  }
}
