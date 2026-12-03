"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

/** Capa que se desplaza apenas con el scroll (parallax). Debe vivir dentro de un contenedor `overflow-hidden`. */
export function ParallaxLayer({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], ["0%", "6%"]);

  return (
    <m.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -inset-y-[7%]">
      {children}
    </m.div>
  );
}
