import { Pill, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { SectionHeading, headingId } from "@/components/ui/section-heading";
import { pricing } from "@/content/landing";

/** Ícono y franja de color por tarjeta: pastillero (mañana) y app (marca). Decorativos. */
const cardDecor = [
  { icon: Pill, tile: "bg-morning text-ink", bar: "bg-morning" },
  { icon: Smartphone, tile: "bg-brand text-white", bar: "bg-brand" },
] as const;

/** 4.7 Precio de referencia. Sin urgencia ni descuentos. */
export function Pricing() {
  const titleId = headingId(pricing.id);

  return (
    <section id={pricing.id} aria-labelledby={titleId} className="relative isolate scroll-mt-24 py-20 md:py-28">
      <div aria-hidden="true" className="aurora aurora-soft" />
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Reveal className="lg:self-end">
          <SectionHeading id={titleId} title={pricing.title} intro={pricing.intro} />
        </Reveal>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {pricing.cards.map((card, index) => {
              const decor = cardDecor[index % cardDecor.length];
              const Icon = decor.icon;
              return (
                <Reveal
                  as="li"
                  key={card.label}
                  delay={index * 0.1}
                  className="glass-strong spot relative overflow-hidden rounded-card p-6 md:p-8"
                >
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${decor.bar}`} />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="inline-flex rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
                        {pricing.badge}
                      </p>
                      <h3 className="mt-4 text-xl font-bold text-ink">{card.label}</h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-md ${decor.tile}`}
                    >
                      <Icon className="size-6" />
                    </span>
                  </div>
                  <p className="mt-3 text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] font-bold leading-tight text-ink">
                    {card.price}
                  </p>
                </Reveal>
              );
            })}
          </ul>

          <p className="mt-5 text-base text-muted">{pricing.note}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-start lg:gap-3 lg:self-start">
          <CtaButton href={pricing.cta.href} className="w-full sm:w-auto">
            {pricing.cta.label}
          </CtaButton>
          <p className="text-base text-muted">{pricing.ctaMicrocopy}</p>
        </div>
      </div>
    </section>
  );
}
