import { Outlet, Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../lib/auth.jsx";
import MonjedLogo from "./MonjedLogo.jsx";
import BackNav from "./BackNav.jsx";
import UserProfileMenu from "./UserProfileMenu.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const PUBLIC_NAV = [
  { to: "/map", label: "Map" },
  { to: "/healthcare", label: "Healthcare" },
  { to: "/swarm", label: "Swarm" },
];

const MEMBER_NAV = [
  { to: "/report", label: "Report" },
  { to: "/help", label: "Request help" },
];

const AUTH_PATHS = [
  "/volunteer",
  "/admin/login",
  "/about",
  "/contact",
];

/** Pages where the Map link should not appear in the navbar. */
const HIDE_MAP_PATHS = [
  "/volunteer",
  "/admin/login",
  "/about",
  "/contact",
];

function logoHome(session) {
  if (!session) return "/";
  if (session.role === "admin") return "/admin";
  if (session.role === "volunteer") return "/volunteer/dashboard";
  return "/map";
}

/** Public + member shell — logo left, tools centered, profile right. */
export default function AppLayout() {
  const { session, isSignedIn } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const hideMap = HIDE_MAP_PATHS.some(
    (p) =>
      location.pathname === p || location.pathname.startsWith(`${p}/`)
  );

  // Report / Request help / Trends are open to everyone — no account needed.
  let navLinks = [...PUBLIC_NAV, ...MEMBER_NAV];

  if (hideMap) {
    navLinks = navLinks.filter((l) => l.to !== "/map");
  }

  const hideAuthMenu = !isSignedIn && AUTH_PATHS.includes(location.pathname);

  return (
    <div className="min-h-screen bg-night text-bone flex flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-panel/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center h-14 gap-2">
            <Link
              to={logoHome(session)}
              className="justify-self-start shrink-0"
              aria-label="Super MONJED"
            >
              <MonjedLogo size="sm" tone="dark" superBrand />
            </Link>

            <nav className="hidden md:flex justify-self-center items-center gap-1 sm:gap-5 text-sm text-mist">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `px-2 sm:px-2 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-bone font-semibold bg-raised"
                        : "hover:text-bone hover:bg-raised/60"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="justify-self-end flex items-center gap-2">
              <ThemeToggle />
              {!hideAuthMenu && <UserProfileMenu />}
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-mist hover:text-bone hover:bg-raised"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
        {menuOpen && (
          <nav className="md:hidden border-t border-line bg-panel px-5 py-3">
            <div className="mx-auto flex max-w-6xl flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm ${
                      isActive
                        ? "bg-raised font-semibold text-bone"
                        : "text-mist hover:bg-raised/60 hover:text-bone"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-4">
          <BackNav />
        </div>
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-slate">
        <span>HAZARDS, HEALTH, AND HUMAN SUPPORT · ONE PLATFORM</span>
        <span>SUPER MONJED · RESILIENT ACTION</span>
        </div>
      </footer>
    </div>
  );
}
