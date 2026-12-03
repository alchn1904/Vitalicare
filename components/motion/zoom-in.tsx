"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "./ease";

/** Foto que se asienta (zoom 1.12 → 1) al entrar en pantalla. Va dentro de un contenedor `relative overflow-hidden`. */
export function ZoomIn({ children }: { children: ReactNode }) {
  return (
    <m.div
      className="absolute inset-0"
      initial={{ scale: 1.12 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.4, ease: EASE_OUT }}
    >
      {children}
    </m.div>
  );
}
