import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, ChevronRight, Radio, Rocket, Users, X } from "lucide-react";
import { request } from "../lib/api.js";

export default function SwarmBeacon() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState({
    active_agents: 3,
    active_tasks: 0,
    fleet: [
      { id: "SR-01", status: "standby" },
      { id: "SR-02", status: "standby" },
      { id: "SV-104", status: "available" },
    ],
  });
  const [live, setLive] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function refresh() {
      try {
        const [swarm, fleet] = await Promise.all([
          request("/swarm/status"),
          request("/swarm/fleet"),
        ]);
        if (!mounted) return;
        setStatus({
          ...swarm,
          fleet: fleet.fleet || swarm.fleet || [],
        });
        setLive(true);
      } catch {
        if (mounted) setLive(false);
      }
    }

    refresh();
    const timer = window.setInterval(refresh, 15000);
    return () => {
      mounted = false;
      window.clearInterval(timer);
    };
  }, []);

  const activeFleet = status.fleet?.filter(
    (unit) => unit.status === "available" || unit.status === "active"
  ).length || 0;

  return (
    <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-[300px] overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/25">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="font-mono text-[9px] tracking-[0.16em] text-teal">
                SUPER MONJED SWARM
              </p>
              <p className="mt-1 text-sm font-semibold text-bone">
                Mission Control
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1.5 text-slate hover:bg-raised hover:text-bone"
              aria-label="Close swarm status"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 p-3">
            <div className="rounded-md border border-line bg-night p-2 text-center">
              <Users size={14} className="mx-auto text-amber" />
              <p className="mt-1 font-mono text-sm font-bold text-bone">
                {status.active_agents || 0}
              </p>
              <p className="text-[9px] text-slate">Agents</p>
            </div>
            <div className="rounded-md border border-line bg-night p-2 text-center">
              <Bot size={14} className="mx-auto text-teal" />
              <p className="mt-1 font-mono text-sm font-bold text-bone">
                {status.active_tasks || 0}
              </p>
              <p className="text-[9px] text-slate">Missions</p>
            </div>
            <div className="rounded-md border border-line bg-night p-2 text-center">
              <Rocket size={14} className="mx-auto text-crimson" />
              <p className="mt-1 font-mono text-sm font-bold text-bone">
                {activeFleet}
              </p>
              <p className="text-[9px] text-slate">Fleet</p>
            </div>
          </div>

          <Link
            to="/swarm"
            onClick={() => setOpen(false)}
            className="mx-3 mb-3 flex items-center justify-between rounded-md bg-amber px-3 py-2.5 text-sm font-semibold text-white"
          >
            Open Swarm
            <ChevronRight size={16} />
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="group flex h-12 items-center gap-2 rounded-full border border-teal/40 bg-panel px-3 shadow-xl shadow-black/20 backdrop-blur"
        aria-label={open ? "Close swarm status" : "Open swarm status"}
        aria-expanded={open}
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-raised">
          <Radio size={17} className={live ? "text-teal" : "text-slate"} />
          <span
            className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-panel ${
              live ? "bg-teal" : "bg-slate"
            }`}
          />
        </span>
        <span className="hidden pr-1 text-left sm:block">
          <span className="block font-mono text-[9px] tracking-widest text-slate">
            SWARM
          </span>
          <span className="block text-xs font-semibold text-bone">
            {live ? "Connected" : "Preview"}
          </span>
        </span>
      </button>
    </div>
  );
}
