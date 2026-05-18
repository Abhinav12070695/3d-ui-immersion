import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Tilt } from "@/components/Tilt";
import { Camera, ScanFace, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { punchLabel, type PunchType } from "@/data/mock";

export const Route = createFileRoute("/attendance")({
  component: AttendancePage,
  head: () => ({
    meta: [
      { title: "Mark Attendance · Smart Attendance Pro" },
      { name: "description", content: "Capture face and confirm a punch in seconds." },
    ],
  }),
});

function AttendancePage() {
  const [phase, setPhase] = useState<"idle" | "scanning" | "match">("idle");
  const [punch, setPunch] = useState<PunchType>("IN");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (phase === "scanning") {
      const t = setTimeout(() => setPhase("match"), 1400);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <PageShell>
      <header className="mb-3">
        <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Capture</div>
        <h1 className="mt-0.5 text-2xl font-semibold tracking-tight">Mark <span className="text-gradient">attendance</span></h1>
      </header>

      <div className="grid flex-1 gap-4 lg:grid-cols-[1.2fr_1fr] min-h-0">
        {/* Camera card */}
        <Tilt className="group h-full" max={6}>
          <div className="card-3d relative flex h-full flex-col overflow-hidden p-4">
            <div className="flex-1 w-full rounded-2xl bg-gradient-to-br from-secondary to-card min-h-0">
              <div className="relative grid h-full place-items-center overflow-hidden rounded-2xl border border-border">
                {/* scan grid */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(oklch(0.75 0.18 200 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(0.75 0.18 200 / 0.5) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />
                {/* face frame */}
                <div className="relative">
                  <div
                    className={`grid h-44 w-44 place-items-center rounded-full border-2 ${
                      phase === "match" ? "border-success" : "border-primary/60"
                    } transition-colors`}
                    style={{
                      boxShadow:
                        phase === "match"
                          ? "0 0 60px oklch(0.74 0.18 155 / 0.6), inset 0 0 40px oklch(0.74 0.18 155 / 0.3)"
                          : "0 0 60px oklch(0.72 0.20 295 / 0.5), inset 0 0 40px oklch(0.72 0.20 295 / 0.2)",
                    }}
                  >
                    <ScanFace className="h-16 w-16 text-foreground/80" />
                  </div>
                  {phase === "scanning" && (
                    <div
                      className="absolute left-0 right-0 top-0 h-1 rounded-full bg-aurora"
                      style={{ animation: "scan 1.4s linear" }}
                    />
                  )}
                </div>
                <style>{`@keyframes scan { 0% { transform: translateY(0) } 100% { transform: translateY(176px) } }`}</style>
                {/* corners */}
                {[
                  "top-3 left-3 border-l-2 border-t-2",
                  "top-3 right-3 border-r-2 border-t-2",
                  "bottom-3 left-3 border-l-2 border-b-2",
                  "bottom-3 right-3 border-r-2 border-b-2",
                ].map((c) => (
                  <div key={c} className={`absolute h-6 w-6 border-primary ${c}`} />
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="text-sm text-muted-foreground">
                {phase === "idle" && "Position the worker's face inside the frame."}
                {phase === "scanning" && "Identifying…"}
                {phase === "match" && (
                  <span className="text-success">Recognised: <strong className="text-foreground">Aiko Tanaka (W001)</strong></span>
                )}
              </div>
              <button
                onClick={() => {
                  setConfirmed(false);
                  setPhase(phase === "idle" ? "scanning" : "idle");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-aurora px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-75 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                <Camera className="h-4 w-4" />
                {phase === "idle" ? "Start scan" : "Reset"}
              </button>
            </div>
          </div>
        </Tilt>

        {/* Punch panel */}
        <Tilt className="group h-full">
          <div className="card-3d flex h-full flex-col p-5">
            <h3 className="text-base font-semibold">Punch type</h3>
            <p className="text-xs text-muted-foreground">Select an action, then confirm.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(Object.keys(punchLabel) as PunchType[]).map((p) => {
                const active = punch === p;
                return (
                  <button
                    key={p}
                    onClick={() => setPunch(p)}
                    className={`relative rounded-xl border px-3 py-2 text-left text-sm transition-all duration-75 ease-out active:scale-[0.97] ${
                      active
                        ? "border-transparent bg-aurora text-primary-foreground shadow-glow -translate-y-0.5"
                        : "border-border bg-secondary/40 text-foreground hover:-translate-y-0.5"
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-widest opacity-80">{p.replace("_", " ")}</div>
                    <div className="font-medium">{punchLabel[p]}</div>
                  </button>
                );
              })}
            </div>

            <button
              disabled={phase !== "match"}
              onClick={() => setConfirmed(true)}
              className="mt-3 w-full rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition-all duration-75 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0"
            >
              {confirmed ? "✓ Recorded" : "Confirm attendance"}
            </button>

            <div className="mt-auto flex items-center gap-2 rounded-xl glass p-2.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-success" />
              Face data is processed locally — never stored.
            </div>
          </div>
        </Tilt>
      </div>
    </PageShell>
  );
}
