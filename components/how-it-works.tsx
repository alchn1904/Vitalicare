import { Fragment, type CSSProperties } from "react";
import { Hand, Pill, Smartphone, type LucideIcon } from "lucide-react";
import { StepAlarm } from "@/components/illustrations/step-alarm";
import { StepConfirm } from "@/components/illustrations/step-confirm";
import { StepNotify } from "@/components/illustrations/step-notify";
import { PopIn } from "@/components/motion/pop-in";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading, headingId } from "@/components/ui/section-heading";
import { howItWorks } from "@/content/landing";

const illustrations = [StepAlarm, StepConfirm, StepNotify] as const;

/** Color de cada paso = su compartimento (contrastes de SPEC §8). */
const numberStyles = [
  "bg-morning text-ink",
  "bg-afternoon text-ink",
  "bg-night text-white",
] as const;

type FlowNode = { icon: LucideIcon; label: string };

const nodes: readonly FlowNode[] = [
  { icon: Pill, label: howItWorks.flow.pillbox },
  { icon: Hand, label: howItWorks.flow.button },
  { icon: Smartphone, label: howItWorks.flow.family },
];

/** Tramo entre nodos con un haz de luz que lo recorre. */
function Connector({ delay }: { delay: number }) {
  const style = { "--d": `${delay}s` } as CSSProperties;
  return (
    <div className="relative mt-[1.625rem] h-1 min-w-4 flex-1 self-start overflow-hidden rounded-full bg-line/60 md:mx-2 md:mt-[2.375rem]">
      <span
        className="beam-x absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-brand to-transparent md:w-1/4"
        style={style}
      />
    </div>
  );
}

/** Diagrama vivo pastillero → botón → celular de la familia (inspirado en «Animated Beam»). */
function FlowDiagram() {
  return (
    <div aria-hidden="true" className="glass rounded-[2rem] px-4 py-6 sm:px-6 md:px-12 md:py-10">
      <div className="flex items-start">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <Fragment key={node.label}>
              <div className="flex w-20 shrink-0 flex-col items-center gap-2 text-center sm:w-28 md:w-40 md:gap-3">
                <span
                  className={`relative flex size-14 items-center justify-center rounded-2xl shadow-lg md:size-20 md:rounded-3xl ${numberStyles[index]}`}
                >
                  <Icon className="size-7 md:size-9" />
                  <span className="absolute -right-2 -top-2 flex size-6 md:size-7 items-center justify-center rounded-full bg-white text-sm font-bold text-ink shadow">
                    {index + 1}
                  </span>
                </span>
                <span className="text-sm font-bold text-ink md:text-lg">{node.label}</span>
              </div>
              {index < nodes.length - 1 ? <Connector delay={index * 1.3} /> : null}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

/** 4.3 Cómo funciona: diagrama del flujo + tres tarjetas de pasos. */
export function HowItWorks() {
  const titleId = headingId(howItWorks.id);

  return (
    <section
      id={howItWorks.id}
      aria-labelledby={titleId}
      className="relative isolate scroll-mt-24 py-20 md:py-28"
    >
      <div aria-hidden="true" className="aurora aurora-soft" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading id={titleId} title={howItWorks.title} intro={howItWorks.intro} />
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <FlowDiagram />
        </Reveal>

        <ol className="mt-6 grid gap-4 md:grid-cols-3 md:gap-6">
          {howItWorks.steps.map((step, index) => {
            const Illustration = illustrations[index % illustrations.length];
            return (
              <Reveal
                as="li"
                key={step.number}
                delay={index * 0.1}
                className="glass spot relative flex flex-col rounded-card p-6 md:p-7"
              >
                <PopIn
                  className={`flex size-12 items-center justify-center rounded-full text-xl font-bold ${
                    numberStyles[index % numberStyles.length]
                  }`}
                >
                  {step.number}
                </PopIn>
                <h3 className="mt-5 text-xl font-bold text-ink md:text-2xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.description}</p>
                <div className="mt-6 flex h-44 items-center sm:h-auto sm:aspect-[4/3] justify-center rounded-2xl bg-accent/70 p-4 md:mt-auto md:pt-4">
                  <Illustration label={step.imageAlt} className="h-full w-full" />
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
