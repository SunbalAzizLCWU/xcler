"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type CountUpProps = {
  value: string;
  className?: string;
};

/**
 * Animates numeric prefixes like "50+" / "24h" once when scrolled into view.
 * The final value is rendered on the server (and for crawlers / no-JS); the
 * count-up only runs in the browser, starting when the element becomes visible.
 */
export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const match = /^(\d+)(.*)$/.exec(value);
  const hasNumber = match !== null;
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || !hasNumber || reduceMotion || started.current) return;
    started.current = true;
    let frame = 0;
    const duration = 1100;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setN(target);
    };
  }, [inView, hasNumber, reduceMotion, target]);

  if (!hasNumber) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}
