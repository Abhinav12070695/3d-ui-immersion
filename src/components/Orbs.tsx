export function Orbs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.72 0.20 295 / 0.6), transparent 60%)", animation: "orb 22s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.75 0.18 200 / 0.7), transparent 60%)", animation: "orb 28s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.70 0.20 330 / 0.6), transparent 60%)", animation: "orb 32s ease-in-out infinite" }}
      />
      {/* grid floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "linear-gradient(to top, black, transparent)",
          transform: "perspective(600px) rotateX(60deg) translateY(20%)",
          transformOrigin: "bottom",
        }}
      />
    </div>
  );
}
