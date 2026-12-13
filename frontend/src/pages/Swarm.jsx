import { useEffect, useState } from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  HeartPulse,
  MapPin,
  Radio,
  Rocket,
  Shield,
  Siren,
  Users,
  Zap,
} from "lucide-react";
import { request } from "../lib/api.js";

const DEMO_AGENTS = [
  { id: "coordinator", name: "Mission Coordinator", role: "Decomposes objectives and assigns work", status: "active", icon: Bot },
  { id: "risk", name: "Risk Analyst", role: "Monitors hazard evidence and thresholds", status: "active", icon: Shield },
  { id: "health", name: "Health Specialist", role: "Provides offline clinical guidance", status: "active", icon: HeartPulse },
  { id: "rescue", name: "Rescue Operator", role: "Coordinates volunteers and response", status: "standby", icon: Siren },
  { id: "communications", name: "Communications Agent", role: "Prepares validated public alerts", status: "standby", icon: Radio },
];

export default function SwarmPage() {
  const [agents, setAgents] = useState(DEMO_AGENTS);
  const [tasks, setTasks] = useState([]);
  const [fleet, setFleet] = useState([]);
  const [title, setTitle] = useState("");
  const [objective, setObjective] = useState("");
  const [priority, setPriority] = useState("normal");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadSwarm() {
    try {
      const [status, taskData, fleetData] = await Promise.all([
        request("/swarm/status"),
        request("/swarm/tasks"),
        request("/swarm/fleet"),
      ]);
      setAgents(
        (status.agents || DEMO_AGENTS).map((agent) => ({
          ...DEMO_AGENTS.find((demo) => demo.id === agent.id),
          ...agent,
          icon: DEMO_AGENTS.find((demo) => demo.id === agent.id)?.icon || Bot,
        }))
      );
      setTasks(taskData.tasks || []);
      setFleet(fleetData.fleet || []);
      setError("");
    } catch {
      setError("Live swarm API unavailable. Showing local mission-control preview.");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(loadSwarm, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function updateTask(taskId, status) {
    try {
      const updated = await request(`/swarm/tasks/${taskId}?status=${status}`, {
        method: "PATCH",
      });
      setTasks((current) =>
        current.map((task) => (task.id === taskId ? updated : task))
      );
    } catch {
      setTasks((current) =>
        current.map((task) =>
          task.id === taskId ? { ...task, status } : task
        )
      );
    }
  }

  async function submitTask(event) {
    event.preventDefault();
    if (title.trim().length < 3 || objective.trim().length < 3) {
      setError("Enter a task title and objective.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const task = await request("/swarm/tasks", {
        method: "POST",
        body: { title: title.trim(), objective: objective.trim(), priority },
      });
      setTasks((current) => [task, ...current]);
      setTitle("");
      setObjective("");
    } catch {
      const localTask = {
        id: `local-${Date.now()}`,
        title: title.trim(),
        objective: objective.trim(),
        priority,
        status: "executing",
        owner: "Mission Coordinator",
        created_at: new Date().toISOString(),
      };
      setTasks((current) => [localTask, ...current]);
      setTitle("");
      setObjective("");
      setError("Task queued locally. Start the FastAPI backend for live swarm state.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 pb-16">
      <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-teal">
              SUPER MONJED · AGENT SWARM
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Mission-control swarm
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate">
              Coordinate specialized agents for hazard analysis, healthcare guidance,
              rescue operations, and validated public communications.
            </p>
          </div>
          <Zap className="hidden sm:block text-amber" size={42} />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Agents", agents.length, Users],
            ["Active", agents.filter((agent) => agent.status === "active").length, Activity],
            ["Parallel tasks", tasks.filter((task) => task.status === "executing").length, Bot],
            ["Fleet", fleet.length, Rocket],
          ].map(([label, value, Icon]) => (
            <div key={label} className="rounded-xl border border-line bg-night p-4">
              <Icon size={18} className="text-teal" />
              <p className="mt-3 font-mono text-xl font-bold text-bone">{value}</p>
              <p className="mt-1 text-xs text-slate">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-md border border-amber/30 bg-amber/10 px-3 py-2 text-sm text-mist">
          {error}
        </p>
      )}

      <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-display text-2xl font-bold">Swarm agents</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {agents.map((agent) => {
              const Icon = agent.icon || Bot;
              return (
                <div key={agent.id} className="rounded-xl border border-line bg-panel p-5">
                  <div className="flex items-start justify-between">
                    <Icon size={22} className="text-teal" />
                    <span
                      className={`rounded-full px-2 py-1 font-mono text-[9px] uppercase tracking-widest ${
                        agent.status === "active"
                          ? "bg-teal/10 text-teal"
                          : "bg-raised text-slate"
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display font-bold">{agent.name}</h3>
                  <p className="mt-2 text-sm leading-5 text-slate">{agent.role}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-line bg-panel p-5">
          <h2 className="font-display text-lg font-bold">Create a swarm mission</h2>
          <form onSubmit={submitTask} className="mt-4 space-y-3">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Mission title"
              className="w-full rounded-md border border-line bg-night px-3 py-2.5 text-sm text-bone placeholder:text-muted"
            />
            <textarea
              value={objective}
              onChange={(event) => setObjective(event.target.value)}
              placeholder="Objective for the coordinated agents"
              rows={4}
              className="w-full resize-none rounded-md border border-line bg-night px-3 py-2.5 text-sm text-bone placeholder:text-muted"
            />
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="w-full rounded-md border border-line bg-night px-3 py-2.5 text-sm text-bone"
            >
              <option value="low">Low priority</option>
              <option value="normal">Normal priority</option>
              <option value="high">High priority</option>
              <option value="critical">Critical priority</option>
            </select>
            <button
              disabled={busy}
              type="submit"
              className="w-full rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              Launch parallel mission
            </button>
          </form>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-teal">
              LIVE RESPONSE FLEET
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">Connected units</h2>
          </div>
          <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-teal">
            swarm-linked
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fleet.map((unit) => (
            <article key={unit.id} className="rounded-xl border border-line bg-panel p-5">
              <div className="flex items-start justify-between">
                <Rocket size={21} className="text-amber" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-teal">
                  {unit.status}
                </span>
              </div>
              <h3 className="mt-3 font-display font-bold">{unit.name}</h3>
              <p className="mt-2 flex items-center gap-1 text-xs text-slate">
                <MapPin size={12} />
                {unit.zone} · {unit.unit_type} · {unit.health}% ready
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">Mission queue</h2>
        {tasks.length === 0 ? (
          <div className="mt-4 rounded-xl border border-line bg-panel p-6 text-sm text-slate">
            No missions are running. Create a mission to activate the swarm.
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {tasks.map((task) => (
              <article key={task.id} className="rounded-xl border border-line bg-panel p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-slate">
                      {task.priority} · {task.owner}
                    </p>
                    <h3 className="mt-1 font-display font-bold">{task.title}</h3>
                    <p className="mt-2 text-sm text-slate">{task.objective}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    {task.status === "completed" ? (
                      <CheckCircle2 size={18} className="ml-auto text-teal" />
                    ) : (
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => updateTask(task.id, "completed")}
                          className="rounded-md border border-teal/30 px-2 py-1 text-[10px] font-semibold text-teal"
                        >
                          Complete
                        </button>
                        <button
                          type="button"
                          onClick={() => updateTask(task.id, "cancelled")}
                          className="rounded-md border border-line px-2 py-1 text-[10px] text-slate"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
