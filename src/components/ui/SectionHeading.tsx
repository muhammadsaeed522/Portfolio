"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/utils/cn";

gsap.registerPlugin(ScrollTrigger);

type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ label, title, subtitle, className }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll("[data-reveal]"), {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={cn("mb-16 text-center", className)}>
      <p
        data-reveal
        className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-purple-400"
      >
        {label}
      </p>
      <h2
        data-reveal
        className="font-display bg-gradient-to-r from-white via-neutral-200 to-purple-300 bg-clip-text text-5xl uppercase text-transparent md:text-6xl lg:text-7xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p data-reveal className="mx-auto mt-4 max-w-2xl text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
