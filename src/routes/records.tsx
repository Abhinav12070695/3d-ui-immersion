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
      <header className="mb-8 flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Audit log</div>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight">Attendance <span className="text-gradient">records</span></h1>
        </div>
        <button className="rounded-xl glass px-4 py-2 text-sm font-medium hover:-translate-y-0.5 transition-transform">
          Export CSV
        </button>
      </header>

      <Tilt className="group" max={3}>
        <div className="card-3d overflow-hidden p-2">
          <div className="overflow-hidden rounded-xl">
            <div className="grid grid-cols-[1fr_1.4fr_1fr_1fr_1.4fr] gap-2 bg-secondary/40 px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <div>Emp ID</div>
              <div>Name</div>
              <div>Punch</div>
              <div>Time</div>
              <div>Taken by</div>
            </div>
            <ul>
              {records.map((r, i) => (
                <li
                  key={r.id}
                  className="grid grid-cols-[1fr_1.4fr_1fr_1fr_1.4fr] items-center gap-2 border-t border-border px-4 py-3.5 text-sm transition-colors hover:bg-secondary/30"
                  style={{ animation: "fade-in 0.5s ease-out backwards", animationDelay: `${i * 60}ms` }}
                >
                  <div className="font-mono text-xs text-muted-foreground">{r.empId}</div>
                  <div className="font-medium">{r.name}</div>
                  <div>
                    <span
                      className={`inline-flex rounded-lg bg-gradient-to-br px-2.5 py-1 text-[11px] font-semibold ${punchColor[r.punch]}`}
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
