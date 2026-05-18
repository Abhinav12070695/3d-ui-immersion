import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Tilt } from "@/components/Tilt";
import { records, punchLabel } from "@/data/mock";

export const Route = createFileRoute("/records")({
  component: RecordsPage,
  head: () => ({
    meta: [
      { title: "Records · Smart Attendance Pro" },
      { name: "description", content: "Audit log of attendance punches." },
    ],
  }),
});

function fmt(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const punchColor: Record<string, string> = {
  IN: "from-success/30 to-success/5 text-success",
  OUT: "from-destructive/30 to-destructive/5 text-destructive",
  BREAK_OUT: "from-warning/30 to-warning/5 text-warning",
  BREAK_IN: "from-accent/30 to-accent/5 text-accent",
};

function RecordsPage() {
  return (
    <PageShell>
      <header className="mb-3 flex items-end justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Audit log</div>
          <h1 className="mt-0.5 text-2xl font-semibold tracking-tight">Attendance <span className="text-gradient">records</span></h1>
        </div>
        <button className="rounded-xl glass px-3 py-1.5 text-xs font-medium hover:-translate-y-0.5 transition-transform">
          Export CSV
        </button>
      </header>

      <Tilt className="group flex-1 min-h-0" max={3}>
        <div className="card-3d flex h-full flex-col overflow-hidden p-2">
          <div className="flex h-full flex-col overflow-hidden rounded-xl">
            <div className="grid grid-cols-[1fr_1.4fr_1fr_1fr_1.4fr] gap-2 bg-secondary/40 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground shrink-0">
              <div>Emp ID</div>
              <div>Name</div>
              <div>Punch</div>
              <div>Time</div>
              <div>Taken by</div>
            </div>
            <ul className="flex-1 overflow-auto">
              {records.map((r, i) => (
                <li
                  key={r.id}
                  className="grid grid-cols-[1fr_1.4fr_1fr_1fr_1.4fr] items-center gap-2 border-t border-border px-4 py-2.5 text-sm transition-colors hover:bg-secondary/30"
                  style={{ animation: "fade-in 0.5s ease-out backwards", animationDelay: `${i * 60}ms` }}
                >
                  <div className="font-mono text-xs text-muted-foreground">{r.empId}</div>
                  <div className="text-sm font-medium">{r.name}</div>
                  <div>
                    <span
                      className={`inline-flex rounded-lg bg-gradient-to-br px-2 py-0.5 text-[11px] font-semibold ${punchColor[r.punch]}`}
                      style={{ boxShadow: "inset 0 1px 0 oklch(1 0 0 / 0.1)" }}
                    >
                      {punchLabel[r.punch]}
                    </span>
                  </div>
                  <div className="tabular-nums text-muted-foreground">{fmt(r.at)}</div>
                  <div className="truncate text-xs text-muted-foreground">{r.takenBy}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Tilt>
    </PageShell>
  );
}
