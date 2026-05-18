"use client";

export function EnergyLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="energy-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[80, 200, 320, 440, 560].map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} Q400 ${y + (i % 2 === 0 ? 40 : -40)} 800 ${y}`}
          fill="none"
          stroke="url(#energy-grad)"
          strokeWidth="1"
          className="energy-line"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      <circle cx="400" cy="300" r="120" fill="none" stroke="#22d3ee" strokeWidth="0.5" opacity="0.3" className="energy-pulse" />
      <circle cx="400" cy="300" r="180" fill="none" stroke="#8b5cf6" strokeWidth="0.5" opacity="0.2" className="energy-pulse" style={{ animationDelay: "1s" }} />
    </svg>
  );
}
