"use client";

import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

type TypewriterTextProps = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
};

export function TypewriterText({ text, className, speed = 40, delay = 800 }: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started]);

  return (
    <p className={cn("font-mono text-sm md:text-base", className)}>
      <span className="text-cyan-400/90">{"> "}</span>
      {displayed}
      <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-cyan-400 align-middle" />
    </p>
  );
}
