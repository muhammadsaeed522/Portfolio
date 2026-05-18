"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/utils/cn";

type TextRevealProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
};

export function TextReveal({ text, className, as: Tag = "h1", delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const chars = text.split("");
    ref.current.innerHTML = chars
      .map((c) => `<span class="inline-block overflow-hidden"><span class="char inline-block">${c === " " ? "&nbsp;" : c}</span></span>`)
      .join("");

    gsap.from(ref.current.querySelectorAll(".char"), {
      y: "110%",
      opacity: 0,
      duration: 0.8,
      stagger: 0.03,
      delay,
      ease: "power4.out",
    });
  }, [text, delay]);

  return <Tag ref={ref as never} className={cn(className)} />;
}
