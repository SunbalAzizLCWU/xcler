"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-60px", amount: 0.15 });

  const directions = {
    up: { y: 28, x: 0 },
    down: { y: -28, x: 0 },
    left: { y: 0, x: -12 },
    right: { y: 0, x: 12 },
    none: { y: 0, x: 0 },
  };

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  // Transform-only entrance: content is painted at full opacity straight from the server HTML.
  // Starting from opacity 0 hid above-the-fold text (the LCP element) until hydration, which pushed
  // mobile LCP to 4-5.5 s. A small slide-in keeps the motion without delaying first paint.
  return (
    <motion.div
      ref={ref}
      initial={{
        y: directions[direction].y,
        x: directions[direction].x,
      }}
      animate={
        isInView
          ? { y: 0, x: 0 }
          : {
              y: directions[direction].y,
              x: directions[direction].x,
            }
      }
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
