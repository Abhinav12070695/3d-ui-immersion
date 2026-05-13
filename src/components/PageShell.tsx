import { Orbs } from "./Orbs";
import { AppNav } from "./AppNav";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Orbs />
      <AppNav />
      <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
      <footer className="mx-auto max-w-6xl px-4 pb-10 text-center text-xs text-muted-foreground">
        Smart Attendance Pro · crafted with depth
      </footer>
    </div>
  );
}
