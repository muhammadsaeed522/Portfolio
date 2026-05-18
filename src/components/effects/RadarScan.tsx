"use client";

const RINGS = [1, 2, 3] as const;

export function RadarScan() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-25">
      <div className="relative h-64 w-64 md:h-80 md:w-80">
        {RINGS.map((ring) => (
          <div
            key={ring}
            className="absolute inset-0 rounded-full border border-cyan-500/25"
            style={{ transform: `scale(${ring * 0.33})` }}
          />
        ))}
        <div className="radar-sweep absolute inset-0 rounded-full" />
      </div>
    </div>
  );
}
