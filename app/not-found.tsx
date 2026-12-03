import type { Metadata } from "next";
import { BrandMark } from "@/components/brand-mark";
import { CtaButton } from "@/components/ui/cta-button";
import { notFound } from "@/content/landing";

export const metadata: Metadata = { title: notFound.title, robots: { index: false } };

/** 404 con la marca: mismo logo, vidrio y aurora que la landing. */
export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center px-4 py-16">
      <div aria-hidden="true" className="aurora aurora-top" />
      <div className="glass-strong rise mx-auto flex max-w-lg flex-col items-center rounded-[2rem] p-8 text-center md:p-12">
        <BrandMark />
        <h1 className="mt-8 text-balance text-3xl font-bold text-ink md:text-4xl">
          {notFound.title}
        </h1>
        <p className="mt-4 text-pretty text-muted">{notFound.text}</p>
        <CtaButton href={notFound.href} className="mt-8 w-full sm:w-auto">
          {notFound.cta}
        </CtaButton>
      </div>
    </main>
  );
}
