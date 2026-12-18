import { useEffect, useState } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function SpotlightBackground() {
  const reducedMotion = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    if (reducedMotion) return undefined;

    const onMove = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 grid-overlay opacity-50" />
      <div className="noise-overlay absolute inset-0" />
      <div
        className="absolute h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 ease-out"
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--primary) 22%, transparent) 0%, color-mix(in srgb, var(--secondary) 12%, transparent) 35%, transparent 70%)",
        }}
      />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-secondary/15 blur-3xl" />
      <div className="absolute bottom-24 left-1/3 h-64 w-64 rounded-full bg-highlight/10 blur-3xl" />
    </div>
  );
}
