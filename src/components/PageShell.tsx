import { Orbs } from "./Orbs";
import { AppNav } from "./AppNav";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden">
      <Orbs />
      <AppNav />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden px-4 py-4 min-h-0">
        {children}
      </main>
    </div>
  );
}
