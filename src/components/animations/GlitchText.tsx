"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/utils/cn";

type GlitchTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "span";
};

export function GlitchText({ text, className, as: Tag = "h1" }: GlitchTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
    tl.to(ref.current, {
      duration: 0.05,
      skewX: 8,
      x: 4,
      textShadow: "2px 0 #3b82f6, -2px 0 #a78bfa",
      ease: "power4.inOut",
    })
      .to(ref.current, { duration: 0.05, skewX: 0, x: 0, textShadow: "none" })
      .to(ref.current, {
        duration: 0.03,
        skewX: -6,
        x: -3,
        textShadow: "-2px 0 #22d3ee, 2px 0 #ec4899",
      })
      .to(ref.current, { duration: 0.05, skewX: 0, x: 0, textShadow: "none" });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn(
        "relative font-display tracking-tight",
        "bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent",
        className
      )}
      data-text={text}
    >
      {text}
    </Tag>
  );
}
