"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

/** Aparece con un resorte corto (escala 0.5 → 1) al entrar en pantalla. Para insignias numeradas. */
export function PopIn({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.span
      aria-hidden="true"
      className={className}
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.15 }}
    >
      {children}
    </m.span>
  );
}
