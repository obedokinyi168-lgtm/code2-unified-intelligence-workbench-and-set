"use client";

import { FormEvent, useMemo, useState } from "react";
import { agentCatalog, type AgentKey } from "@/lib/agent-catalog";

type Message = { role: "user" | "system"; text: string };

const sections = [
  { label: "Overview", icon: "◫" },
  { label: "JOSE", icon: "⌕" },
  { label: "OBE", icon: "▤" },
  { label: "Code workspaces", icon: "⌘" },
  { label: "Frameworks", icon: "◇" },
  { label: "Approvals", icon: "✓" },
  { label: "Audit trail", icon: "≋" },
];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("Overview");
  const [selectedAgent, setSelectedAgent] = useState<AgentKey>("JOSE");
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "system",
      text: "BOT PROGRAM task intake is available for authenticated users with approved workspace permissions. Tasks are queued for human-managed work. AI agent execution remains disabled.",
    },
  ]);
  const [sending, setSending] = useState(false);

  const selected = useMemo(
    () => agentCatalog.find((agent) => agent.id === selectedAgent),
    [selectedAgent],
  );

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = prompt.trim();
    if (!message || sending) return;

    setMessages((current) => [...current, { role: "user", text: message }]);
    setPrompt("");
    setSending(true);

    try {
      const response = await fetch("/api/bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, requestedAgent: selectedAgent }),
      });
      const result = (await response.json()) as { message?: string; workItem?: { workItemId?: string; versionLabel?: string } };
      const detail = result.workItem?.workItemId
        ? ` Work item: ${result.workItem.workItemId}.${result.workItem.versionLabel ? ` Approved baseline: ${result.workItem.versionLabel}.` : ""}`
        : "";
      setMessages((current) => [
        ...current,
        { role: "system", text: (result.message ?? "The task service is not configured.") + detail },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "system", text: "The application API could not be reached. No agent task was executed." },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">B</div>
          <div><strong>BOT PROGRAM</strong><span>INSTITUTIONAL WORKBENCH</span></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {sections.map((section) => (
            <button
              className={activeSection === section.label ? "nav-item active" : "nav-item"}
              key={section.label}
              onClick={() => setActiveSection(section.label)}
              type="button"
            >
              <span className="nav-icon">{section.icon}</span>{section.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="status-dot" /> Production service
          <small>Version 0.3 · Governed task intake</small>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">BOT PROGRAM <span>/</span> {activeSection}</div>
          <div className="topbar-right">
            <span className="environment">PRODUCTION</span>
            <div className="avatar" aria-label="User profile">U</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">MATRIX 1 DIGITAL PLATFORM</p>
              <h1>{activeSection === "Overview" ? "Command workspace" : activeSection}</h1>
              <p className="subtitle">A controlled workspace for investigation, evidence intelligence and knowledge management.</p>
            </div>
            <div className="connection-pill"><span className="status-dot amber" /> Integrations pending</div>
          </div>

          <div className="notice">
            <strong>Operational boundary:</strong> Authenticated task intake is permission-gated and recorded in the audit trail. Tasks remain queued; no AI agent executes them. Institutional mandates, approvals and code status remain under MATRIX 1 governance.
          </div>

          <div className="metrics-grid">
            <article className="metric-card"><span>Institutional structure</span><strong>2 divisions</strong><small>MATRIX 1 · JOSE and OBE</small></article>
            <article className="metric-card"><span>Code workspaces</span><strong>7 records</strong><small>Execution remains gated</small></article>
            <article className="metric-card"><span>Framework namespaces</span><strong>3 separate</strong><small>A · B · C</small></article>
            <article className="metric-card"><span>Connected services</span><strong>0 / 3</strong><small>Supabase · AI · Notion</small></article>
          </div>

          <div className="work-grid">
            <section className="panel agent-panel">
              <div className="panel-heading"><div><p className="eyebrow">SPECIALIST ROUTING</p><h2>Workspace directory</h2></div><span className="tag">Registry-gated</span></div>
              <div className="agent-list">
                {agentCatalog.map((agent) => (
                  <button
                    type="button"
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent.id)}
                    className={selectedAgent === agent.id ? "agent-row selected" : "agent-row"}
                  >
                    <span className="agent-symbol">{agent.id === "JOSE" ? "J" : agent.id === "OBE" ? "O" : agent.name.startsWith("Framework") ? "F" : "C"}</span>
                    <span className="agent-copy"><strong>{agent.name}</strong><small>{agent.responsibility}</small></span>
                    <span className="agent-state">Intake gated</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="panel chat-panel">
              <div className="panel-heading"><div><p className="eyebrow">WORK INTAKE</p><h2>Task console</h2></div><span className="tag muted">Human-managed queue</span></div>
              <label className="field-label" htmlFor="agent-select">Requested workspace</label>
              <select id="agent-select" value={selectedAgent} onChange={(event) => setSelectedAgent(event.target.value as AgentKey)}>
                {agentCatalog.map((agent) => <option key={agent.id} value={agent.id}>{agent.name}</option>)}
              </select>
              <div className="selected-description">{selected?.responsibility}</div>
              <div className="messages" aria-live="polite">
                {messages.map((message, index) => (
                  <div className={message.role === "user" ? "message user-message" : "message system-message"} key={index}>
                    <span>{message.role === "user" ? "YOU" : "SYSTEM"}</span>
                    <p>{message.text}</p>
                  </div>
                ))}
              </div>
              <form className="composer" onSubmit={submitMessage}>
                <textarea
                  aria-label="Describe a task"
                  placeholder="Describe the task you want to place in the selected workspace queue…"
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  rows={3}
                  maxLength={12000}
                />
                <div className="composer-footer"><small>Permission checked · Audit recorded · No agent execution</small><button type="submit" disabled={!prompt.trim() || sending}>{sending ? "Checking…" : "Queue task"}</button></div>
              </form>
            </section>
          </div>

          <section className="panel governance-panel">
            <div className="panel-heading"><div><p className="eyebrow">GOVERNANCE CONTROLS</p><h2>Operating boundaries</h2></div></div>
            <div className="governance-grid">
              <div><strong>JOSE</strong><p>Investigation and evidence intelligence.</p></div>
              <div><strong>OBE</strong><p>Central information and document custody; originating systems retain ownership and approval.</p></div>
              <div><strong>Code authority</strong><p>Each code's mandate, version and approval status must be verified before intake.</p></div>
              <div><strong>Human approval</strong><p>Reserved institutional decisions cannot be made by automated agents.</p></div>
            </div>
          </section>
          <footer>BOT PROGRAM · MATRIX 1 support platform · Governed task intake build</footer>
        </div>
      </section>
    </main>
  );
}
