import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, Camera, Users, ClipboardList, Sparkles } from "lucide-react";

const items = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/attendance", label: "Attendance", icon: Camera },
  { to: "/workers", label: "Workers", icon: Users },
  { to: "/records", label: "Records", icon: ClipboardList },
];

export function AppNav() {
  const { pathname } = useLocation();
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 shadow-3d">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-aurora shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">Smart Attendance</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Pro · 3D</div>
          </div>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {items.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <li key={to}>
                <Link
                  to={to}
                  className={`group relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-150 ease-out active:scale-[0.97] ${
                    active
                      ? "bg-aurora text-primary-foreground shadow-glow"
                      : "text-muted-foreground hover:text-foreground hover:-translate-y-0.5"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="h-2 w-2 animate-pulse rounded-full bg-success shadow-[0_0_12px_var(--color-success)]" />
          Live
        </div>
      </nav>
    </header>
  );
}
