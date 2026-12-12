import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24">
      <p className="font-mono text-[11px] tracking-[0.18em] text-amber">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">
        This route is not on the network
      </h1>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex rounded-md bg-amber px-4 py-2 text-sm font-semibold text-white"
        >
          Return to landing
        </Link>
        <Link
          to="/healthcare"
          className="inline-flex rounded-md border border-line px-4 py-2 text-sm font-semibold text-bone"
        >
          Open healthcare
        </Link>
        <Link
          to="/swarm"
          className="inline-flex rounded-md border border-line px-4 py-2 text-sm font-semibold text-bone"
        >
          Open swarm
        </Link>
      </div>
    </div>
  );
}
