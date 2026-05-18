"use client";

import { ParticleField } from "./ParticleField";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="float-blob float-blob-1" />
      <div className="float-blob float-blob-2" />
      <div className="float-blob float-blob-3" />
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute inset-0 bg-dot-pattern opacity-50" />
      <ParticleField />
    </div>
  );
}
