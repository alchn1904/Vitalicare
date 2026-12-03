import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { InstagramIcon, TikTokIcon } from "@/components/ui/social-icons";
import { common, footer } from "@/content/landing";
import { social } from "@/lib/config";

/** Año actual. Con cacheComponents, `new Date()` debe ir en un ámbito cacheado. */
async function CurrentYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-flex min-h-12 items-center gap-2 text-white underline decoration-white/40 underline-offset-4 hover:decoration-white";

function ExternalLinkItem({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {icon}
        {label}
        <span className="sr-only">{common.newTab}</span>
      </a>
    </li>
  );
}

/** 4.10 Footer. la barra pegajosa ya se oculta en esta zona. */
export function SiteFooter() {
  return (
    <footer className="focus-ring-light bg-night pb-10 pt-14 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark tone="light" />
            <p className="mt-4 max-w-md text-sm text-white/85">{footer.academicNote}</p>
          </div>

          <nav aria-label={footer.legalNavLabel} className="md:col-span-3">
            <ul className="flex flex-col">
              {footer.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.contactNavLabel} className="md:col-span-4">
            <ul className="flex flex-col">
              <ExternalLinkItem href={social.tiktok} icon={<TikTokIcon />} label={footer.social.tiktok} />
              <ExternalLinkItem
                href={social.instagram}
                icon={<InstagramIcon />}
                label={footer.social.instagram}
              />
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/85">
          {footer.copyrightPrefix} <CurrentYear /> {footer.logo}
        </p>
      </div>
    </footer>
  );
}
