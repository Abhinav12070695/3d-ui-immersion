import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Tilt } from "@/components/Tilt";
import { workers, weekTrend } from "@/data/mock";
import { Users, CheckCircle2, Clock4, TrendingUp, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Dashboard · Smart Attendance Pro" },
      { name: "description", content: "3D attendance dashboard with live KPIs, weekly trend and team status." },
    ],
  }),
});

function Dashboard() {
  const total = workers.length;
  const present = workers.filter((w) => w.status === "present").length;
  const onLeave = workers.filter((w) => w.status === "leave").length;
  const max = Math.max(...weekTrend.map((d) => d.present));

  const kpis = [
    { label: "Total Workers", value: total, icon: Users, hue: "295" },
    { label: "Present Today", value: present, icon: CheckCircle2, hue: "155" },
    { label: "On Leave", value: onLeave, icon: Clock4, hue: "85" },
    { label: "Avg Hours", value: "7.8h", icon: TrendingUp, hue: "200" },
  ];

  return (
    <PageShell>
      <section className="perspective-far mb-12">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-aurora" /> Wednesday · May 13, 2026
        </div>
        <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
          Welcome back, <span className="text-gradient">team lead</span>.
        </h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Your floor at a glance — depth, motion, and clarity. Tap a metric to drill in.
        </p>
      </section>

      {/* KPI cards */}
      <section className="perspective-far grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(({ label, value, icon: Icon, hue }) => (
          <Tilt key={label} className="group">
            <div className="card-3d relative overflow-hidden p-5">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl"
                style={{ background: `radial-gradient(circle, oklch(0.72 0.20 ${hue} / 0.45), transparent 60%)` }}
              />
              <div className="relative flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
                  <div className="mt-3 text-4xl font-semibold tabular-nums">{value}</div>
                </div>
                <div
                  className="grid h-11 w-11 place-items-center rounded-xl"
                  style={{
                    background: `linear-gradient(145deg, oklch(0.72 0.20 ${hue} / 0.3), oklch(0.72 0.20 ${hue} / 0.1))`,
                    boxShadow: `inset 0 1px 0 oklch(1 0 0 / 0.15), 0 8px 20px -8px oklch(0.72 0.20 ${hue} / 0.6)`,
                  }}
                >
                  <Icon className="h-5 w-5" style={{ color: `oklch(0.85 0.15 ${hue})` }} />
                </div>
              </div>
            </div>
          </Tilt>
        ))}
      </section>

      {/* Weekly trend */}
      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <Tilt className="group lg:col-span-2">
          <div className="card-3d p-6">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h3 className="text-lg font-semibold">Weekly Attendance</h3>
                <p className="text-sm text-muted-foreground">Present workers over the last 7 days</p>
              </div>
              <span className="rounded-full bg-aurora/20 px-3 py-1 text-xs text-foreground">+12% vs prev</span>
            </div>
            <div className="flex h-56 items-end gap-3">
              {weekTrend.map((d) => {
                const h = (d.present / max) * 100;
                return (
                  <div key={d.day} className="group/bar relative flex flex-1 flex-col items-center gap-2">
                    <div className="relative w-full" style={{ height: "180px", perspective: "600px" }}>
                      <div
                        className="absolute bottom-0 left-0 right-0 rounded-t-lg transition-all duration-500 hover:brightness-125"
                        style={{
                          height: `${h}%`,
                          background: "var(--gradient-aurora)",
                          boxShadow:
                            "inset 0 2px 0 oklch(1 0 0 / 0.25), inset 0 -3px 0 oklch(0 0 0 / 0.3), 0 12px 24px -8px oklch(0.72 0.20 295 / 0.5)",
                          transform: "translateZ(20px)",
                        }}
                      />
                      <div
                        className="absolute -bottom-1 left-1 right-1 rounded-b-lg opacity-40 blur-md"
                        style={{ height: "16px", background: "var(--gradient-aurora)" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">{d.day}</div>
                    <div className="text-xs font-medium tabular-nums">{d.present}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Tilt>

        <Tilt className="group">
          <div className="card-3d relative h-full overflow-hidden p-6">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{ background: "var(--gradient-aurora)", filter: "blur(40px)" }}
            />
            <div className="relative">
              <h3 className="text-lg font-semibold">Mark Attendance</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Step in front of the camera. Recognition takes about 1.2s.
              </p>
              <Link
                to="/attendance"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-aurora px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-100"
              >
                Open camera <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-8 grid grid-cols-2 gap-3 text-center">
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">Accuracy</div>
                  <div className="text-xl font-semibold">99.4%</div>
                </div>
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">Avg latency</div>
                  <div className="text-xl font-semibold">1.2s</div>
                </div>
              </div>
            </div>
          </div>
        </Tilt>
      </section>
    </PageShell>
  );
}
