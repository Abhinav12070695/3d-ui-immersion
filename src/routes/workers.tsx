import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Tilt } from "@/components/Tilt";
import { workers } from "@/data/mock";

export const Route = createFileRoute("/workers")({
  component: WorkersPage,
  head: () => ({
    meta: [
      { title: "Workers · Smart Attendance Pro" },
      { name: "description", content: "Browse the team roster with live status." },
    ],
  }),
});

const statusStyle: Record<string, string> = {
  present: "bg-success/20 text-success",
  absent: "bg-destructive/20 text-destructive",
  leave: "bg-warning/20 text-warning",
};

function WorkersPage() {
  return (
    <PageShell>
      <header className="mb-8 flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Roster</div>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight">Your <span className="text-gradient">team</span></h1>
        </div>
        <div className="text-sm text-muted-foreground">{workers.length} members</div>
      </header>

      <div className="perspective-far grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {workers.map((w, i) => (
          <Tilt key={w.id} className="group" max={8}>
            <div
              className="card-3d p-5"
              style={{ animation: `float 7s ease-in-out infinite`, animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="grid h-14 w-14 place-items-center rounded-2xl bg-aurora text-lg font-semibold text-primary-foreground"
                  style={{ boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.25), 0 12px 24px -8px oklch(0.72 0.20 295 / 0.6)" }}
                >
                  {w.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold">{w.name}</div>
                  <div className="text-xs text-muted-foreground">{w.role} · {w.team}</div>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${statusStyle[w.status]}`}>
                  {w.status}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                <span>ID · {w.id}</span>
                <button className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline">View</button>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </PageShell>
  );
}
