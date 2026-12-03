import { BackToTop } from "@/components/back-to-top";
import { Benefits } from "@/components/benefits";
import { CompartmentDivider } from "@/components/compartment-divider";
import { Faq } from "@/components/faq";
import { FeatureMarquee } from "@/components/feature-marquee";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { RevealNoscript } from "@/components/motion/reveal";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Spotlight } from "@/components/motion/spotlight";
import { Pricing } from "@/components/pricing";
import { Problem } from "@/components/problem";
import { PrototypeShowcase } from "@/components/prototype-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyCta } from "@/components/sticky-cta";
import { ValidationStrip } from "@/components/validation-strip";
import { WaitlistSection } from "@/components/waitlist-section";
import { showValidation } from "@/lib/config";

export default function Home() {
  return (
    <div className="relative isolate overflow-x-clip">
      <ScrollProgress />
      <Spotlight />
      <div aria-hidden="true" className="aurora aurora-top" />
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <FeatureMarquee />
        <Problem />
        <HowItWorks />
        <Benefits />
        <PrototypeShowcase />
        {showValidation ? <ValidationStrip /> : null}
        <Pricing />
        <CompartmentDivider />
        <Faq />
        <WaitlistSection />
      </main>
      <SiteFooter />
      <StickyCta />
      <BackToTop />
      <RevealNoscript />
    </div>
  );
}
