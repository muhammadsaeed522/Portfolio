"use client";

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  left: `${((i * 17 + 7) % 100)}%`,
  top: `${((i * 23 + 11) % 100)}%`,
  delay: `${(i % 8) * 0.4}s`,
  duration: `${2.5 + (i % 6)}s`,
  size: i % 3 === 0 ? "h-1.5 w-1.5" : "h-1 w-1",
}));

export function ParticleField({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`particle-dot absolute rounded-full bg-teal-400/60 ${p.size}`}
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
