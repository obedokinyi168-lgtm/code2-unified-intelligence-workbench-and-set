/**
 * UI catalogue only. This does not activate an agent or confer authority.
 * Enable execution only after its mandate, version, approval state and
 * permissions have been verified against the controlled registry.
 */
export type AgentKey =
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

export interface AgentCard {
  id: AgentKey;
  name: string;
  responsibility: string;
  state: "interface_only";
}

export const agentCatalog: AgentCard[] = [
  { id: "JOSE", name: "JOSE", responsibility: "Investigation and evidence intelligence", state: "interface_only" },
  { id: "OBE", name: "OBE", responsibility: "Information and knowledge management", state: "interface_only" },
  { id: "CODE_001", name: "CODE 001", responsibility: "Specialist workspace — mandate verification required", state: "interface_only" },
  { id: "CODE_2", name: "CODE 2", responsibility: "Specialist workspace — mandate verification required", state: "interface_only" },
  { id: "CODE_4", name: "CODE 4", responsibility: "Research methodology and evidence standards — V1.2 draft", state: "interface_only" },
  { id: "CODE_5", name: "CODE 5", responsibility: "Specialist workspace — mandate verification required", state: "interface_only" },
  { id: "CODE_6", name: "CODE 6", responsibility: "Specialist workspace — mandate verification required", state: "interface_only" },
  { id: "CODE_7", name: "CODE 7", responsibility: "Specialist workspace — establishment and approval gates apply", state: "interface_only" },
  { id: "FRAMEWORK_A", name: "Framework A", responsibility: "Separate framework workspace", state: "interface_only" },
  { id: "FRAMEWORK_B", name: "Framework B", responsibility: "Separate framework workspace", state: "interface_only" },
  { id: "FRAMEWORK_C", name: "Framework C", responsibility: "Separate framework workspace", state: "interface_only" },
];