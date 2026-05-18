"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";

type CountUpProps = {
  value: string;
  className?: string;
};

export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { numeric, suffix, isNumeric } = useMemo(() => {
    const parsed = parseInt(value.replace(/\D/g, ""), 10);
    return {
      numeric: parsed,
      suffix: value.replace(/[0-9]/g, ""),
      isNumeric: !Number.isNaN(parsed),
    };
  }, [value]);
  const [display, setDisplay] = useState(() => (isNumeric ? `0${suffix}` : value));

  useEffect(() => {
    if (!inView || !isNumeric) return;
    let frame = 0;
    const total = 40;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / total;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${Math.round(numeric * eased)}${suffix}`);
      if (frame >= total) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [inView, isNumeric, numeric, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
