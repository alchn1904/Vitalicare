import { BrandMark } from "@/components/brand-mark";
import { HeaderNav } from "@/components/header-nav";
import { CtaButton } from "@/components/ui/cta-button";
import { nav } from "@/content/landing";

/**
 * Header flotante de vidrio (pastilla). Las anclas se muestran desde `lg`: entre `md` y `lg`
 * no caben junto al CTA; en móvil la barra pegajosa cubre la conversión.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="glass header-pill mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full pl-5 pr-2 sm:pl-6">
        <a
          href={nav.homeHref}
          aria-label={nav.homeLabel}
          className="inline-flex min-h-12 shrink-0 items-center rounded-full"
        >
          <BrandMark />
        </a>
        <nav aria-label={nav.ariaLabel} className="flex items-center gap-3 lg:gap-5">
          <HeaderNav links={nav.links} />
          <CtaButton href={nav.cta.href} size="compact" className="rounded-full! max-sm:hidden">
            {nav.cta.label}
          </CtaButton>
        </nav>
      </div>
    </header>
  );
}
