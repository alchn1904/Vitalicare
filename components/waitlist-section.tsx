import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { GradientBars } from "@/components/gradient-bars";
import { Reveal } from "@/components/motion/reveal";
import { ZoomIn } from "@/components/motion/zoom-in";
import { SectionHeading, headingId } from "@/components/ui/section-heading";
import { SocialFollow } from "@/components/social-follow";
import { WaitlistForm } from "@/components/waitlist-form";
import { common, waitlist } from "@/content/landing";

/** Foto del familiar + tarjeta de vidrio con el registro del día (textos de content). */
function FamilyPhoto() {
  const t = waitlist.illustration;

  return (
    <figure className="relative aspect-[4/5] h-full w-full sm:aspect-[4/3] overflow-hidden md:min-h-[18rem] rounded-[2rem] bg-accent md:aspect-auto">
      <ZoomIn>
        <Image
          src="/images/familiar-revisando-aviso-celular.avif"
          alt={waitlist.imageAlt}
          fill
          sizes="(min-width: 1152px) 30rem, (min-width: 768px) 40vw, 100vw"
          className="object-cover object-[40%_30%]"
        />
      </ZoomIn>
      <figcaption className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-sm text-ink">
        {common.illustrativeNote}
      </figcaption>
      <div className="glass-strong absolute inset-x-4 bottom-4 rounded-2xl p-4 sm:right-auto sm:max-w-[16rem]">
        <p className="text-sm font-bold text-muted">{t.heading}</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="rounded-full bg-morning px-3 py-1 text-sm font-bold text-ink">
            {t.compartment}
          </span>
          <span className="font-bold text-ink">{t.person}</span>
        </div>
        <p className="mt-2 flex items-center gap-2 font-bold text-brand">
          <CircleCheck aria-hidden="true" className="size-5 shrink-0" />
          <span>
            {t.status} <span className="font-normal text-muted">· {t.time}</span>
          </span>
        </p>
      </div>
    </figure>
  );
}

/** 4.9 CTA final + formulario. El formulario no lleva Reveal: es interactivo desde el frame 0. */
export function WaitlistSection() {
  const titleId = headingId(waitlist.id);

  return (
    <section
      id={waitlist.id}
      aria-labelledby={titleId}
      className="relative isolate scroll-mt-24 overflow-hidden bg-night py-20 md:py-28"
    >
      <GradientBars />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading id={titleId} tone="inverse" title={waitlist.title} intro={waitlist.intro} />
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 md:mt-16 md:grid-cols-[45fr_55fr] md:gap-8">
          <Reveal className="order-last md:order-none">
            <FamilyPhoto />
          </Reveal>
          <div className="rounded-[2rem] bg-cream p-6 shadow-2xl shadow-black/40 md:p-8">
            <WaitlistForm />
          </div>
        </div>

        <SocialFollow />
      </div>
    </section>
  );
}
