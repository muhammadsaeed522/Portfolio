"use client";

export function SmokyBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="smoke-orb smoke-orb-1" />
      <div className="smoke-orb smoke-orb-2" />
      <div className="smoke-orb smoke-orb-3" />
      <div className="smoke-orb smoke-orb-4" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#000_70%)]" />
    </div>
  );
}
