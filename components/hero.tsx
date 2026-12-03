import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, Check, CircleCheck, MapPin } from "lucide-react";
import { DrawnUnderline } from "@/components/motion/drawn-underline";
import { ParallaxLayer } from "@/components/motion/parallax-layer";
import { PulsePaths } from "@/components/pulse-paths";
import { PillboxIllustration } from "@/components/pillbox-illustration";
import { CtaButton } from "@/components/ui/cta-button";
import { common, hero, waitlist } from "@/content/landing";

const HERO_TITLE_ID = "inicio-titulo";

/** Retardo de la animación de entrada (variable CSS --d). */
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/** Foto + chips de vidrio. Los chips reutilizan textos de content (sin copy nuevo). */
function HeroVisual() {
  const chip = waitlist.illustration;

  return (
    <figure className="relative">
      <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-accent md:aspect-[4/5]">
        <ParallaxLayer>
          <Image
            src="/images/adulto-mayor-tomando-pastilla-lima.avif"
            alt={hero.photoAlt}
            fill
            priority
            sizes="(min-width: 1152px) 31rem, (min-width: 768px) 40vw, 100vw"
            className="zoom-settle object-cover object-[62%_30%]"
          />
        </ParallaxLayer>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/30 to-transparent"
        />
      </div>

      <div className="pop absolute left-4 top-4 md:-left-6 md:top-10" style={delay(0.8)}>
        <p className="glass float-soft flex items-center gap-3 rounded-2xl px-4 py-3 text-base text-ink">
          <span
            aria-hidden="true"
            className="led-pulse size-3.5 shrink-0 rounded-full bg-morning ring-4 ring-morning/35"
          />
          <span>
            <strong>{hero.illustration.morning}</strong> · {hero.illustration.time}
          </span>
        </p>
      </div>

      <div className="pop absolute bottom-4 right-4 md:-right-5 md:bottom-12" style={delay(1.05)}>
        <p className="glass-strong float-soft float-soft-delay flex items-center gap-3 rounded-2xl px-4 py-3 text-base text-ink">
          <CircleCheck aria-hidden="true" className="size-6 shrink-0 text-brand" />
          <span>
            {chip.person} · <strong className="text-brand">{chip.status}</strong>
          </span>
        </p>
      </div>

      <div
        className="glass pop absolute bottom-4 left-4 hidden w-36 rounded-3xl p-2 sm:block md:w-40"
        style={delay(1.3)}
      >
        <PillboxIllustration className="h-auto w-full" />
      </div>

      <figcaption className="mt-3 text-sm text-muted">{common.illustrativeNote}</figcaption>
    </figure>
  );
}

/** 4.1 Hero. El H1, el subtítulo y el CTA no se animan (LCP y HTML servido). */
export function Hero() {
  return (
    <section aria-labelledby={HERO_TITLE_ID} className="relative isolate">
      <PulsePaths />
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 md:pb-20 md:pt-16">
      <div className="grid items-center gap-12 md:grid-cols-[55fr_45fr] md:gap-16">
        <div>
          <p className="glass rise inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold text-accent-foreground">
            <span aria-hidden="true" className="flex gap-1">
              <span className="size-2 rounded-full bg-morning" />
              <span className="size-2 rounded-full bg-afternoon" />
              <span className="size-2 rounded-full bg-night" />
            </span>
            {hero.eyebrow}
          </p>

          <h1
            id={HERO_TITLE_ID}
            className="settle mt-6 text-[clamp(2.25rem,1.5rem+3.4vw,3.9rem)] font-bold text-ink"
            style={{ lineHeight: 1.08, ...delay(0.08) }}
          >
            {hero.title.before}
            <span className="relative inline-block text-brand">
              {hero.title.highlight}
              <DrawnUnderline />
            </span>
          </h1>

          <p
            className="settle mt-6 max-w-[34rem] text-lg text-muted md:text-xl"
            style={delay(0.18)}
          >
            {hero.subtitle}
          </p>

          <div
            className="settle mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
            style={delay(0.28)}
          >
            <CtaButton
              href={hero.primaryCta.href}
              withStrip
              data-hero-cta=""
              className="w-full sm:w-auto"
            >
              {hero.primaryCta.label}
            </CtaButton>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center gap-2 self-start font-bold text-brand decoration-2 underline-offset-[6px] hover:underline focus-visible:underline sm:self-auto"
            >
              {hero.secondaryCta.label}
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
          </div>

          <p className="rise mt-6 flex items-start gap-2 text-base text-muted" style={delay(0.45)}>
            <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
            {hero.microcopy}
          </p>
          <p className="rise mt-2 flex items-start gap-2 text-base text-muted" style={delay(0.55)}>
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
            {hero.trustLine}
          </p>
        </div>

        <HeroVisual />
      </div>
      </div>
    </section>
  );
}
