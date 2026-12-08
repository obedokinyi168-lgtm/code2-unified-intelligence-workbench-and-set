/**
 * MATRIX 1 — Agent implementation contracts
 *
 * Each specialist must implement this contract. This file deliberately does
 * not invent the substantive mandates of institutional codes: load each
 * approved mandate/configuration from the controlled registry before enabling
 * an agent.
 */

import type {
  Agent,
  AgentInput,
  AgentResult,
  AgentId,
} from "./orchestrator";

export interface AgentExecutionContext {
  /** The approved mandate and version loaded from the institutional registry. */
  mandate: {
    reference: string;
    version: string;
    approved: boolean;
    instructions: string;
  };
  /** Tools are capability-limited and must be scoped to the actor. */
  tools: Record<string, (...args: unknown[]) => Promise<unknown>>;
}

export interface SpecialistExecutor {
  run(input: AgentInput, context: AgentExecutionContext): Promise<AgentResult>;
}

export interface AgentConfiguration {
  id: AgentId;
  mandateReference: string;
  mandateVersion: string;
  enabled: boolean;
}

export function createSpecialistAgent(
  configuration: AgentConfiguration,
  loadContext: (input: AgentInput) => Promise<AgentExecutionContext>,
  executor: SpecialistExecutor,
): Agent {
  return {
    id: configuration.id,
    async execute(input): Promise<AgentResult> {
      if (!configuration.enabled) {
        return {
          agent: configuration.id,
          status: "rejected",
          output: "This specialist is disabled in the controlled agent registry.",
        };
      }

      const context = await loadContext(input);
      if (!context.mandate.approved) {
        return {
          agent: configuration.id,
          status: "needs_approval",
          approvalRequired: true,
          output: "The mandate is not approved. Execution is blocked pending formal approval.",
          auditMetadata: {
            mandateReference: configuration.mandateReference,
            mandateVersion: configuration.mandateVersion,
          },
        };
      }

      if (
        context.mandate.reference !== configuration.mandateReference ||
        context.mandate.version !== configuration.mandateVersion
      ) {
        return {
          agent: configuration.id,
          status: "rejected",
          output: "Loaded mandate does not match the configured mandate reference and version.",
        };
      }

      return executor.run(input, context);
    },
  };
}
