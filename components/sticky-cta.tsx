"use client";

import { useEffect, useState } from "react";
import { CtaButton } from "@/components/ui/cta-button";
import { stickyCta } from "@/content/landing";

/**
 * Barra CTA pegajosa (solo < md). Aparece cuando ningún CTA de la página (`main [data-cta]`)
 * está en pantalla y se oculta al llegar a la sección del formulario (o pasarla):
 * así nunca se apilan dos botones iguales.
 * Oculta: `aria-hidden` + `inert`, no es enfocable ni clicable.
 */
export function StickyCta() {
  const [ctasInView, setCtasInView] = useState(1);
  const [atWaitlist, setAtWaitlist] = useState(false);

  useEffect(() => {
    const ctas = Array.from(document.querySelectorAll("main [data-cta]"));
    const waitlist = document.getElementById(stickyCta.href.slice(1));
    if (ctas.length === 0 && !waitlist) return;

    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === waitlist) {
          // Visible o ya por encima del viewport (el usuario está en el formulario o en el footer).
          setAtWaitlist(entry.isIntersecting || entry.boundingClientRect.top < 0);
        } else if (entry.isIntersecting) {
          inView.add(entry.target);
        } else {
          inView.delete(entry.target);
        }
      }
      setCtasInView(inView.size);
    });

    ctas.forEach((cta) => observer.observe(cta));
    if (waitlist) observer.observe(waitlist);
    return () => observer.disconnect();
  }, []);

  const visible = ctasInView === 0 && !atWaitlist;

  return (
    <aside
      aria-label={stickyCta.ariaLabel}
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 glass-strong rounded-t-3xl border-b-0 px-4 pt-3 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity md:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 motion-reduce:translate-y-0"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <CtaButton href={stickyCta.href} fullWidth>
        {stickyCta.label}
      </CtaButton>
    </aside>
  );
}
