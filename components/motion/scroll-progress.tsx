"use client";

import { m, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Barra fina de progreso de lectura con los tres colores de los compartimentos. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  if (reduce) return null;
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-morning via-afternoon to-night"
    />
  );
}
