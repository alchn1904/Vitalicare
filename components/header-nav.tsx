"use client";

import { useEffect, useState } from "react";

type HeaderNavProps = {
  links: readonly { href: string; label: string }[];
};

/** Enlaces del header (desde `lg`) con resaltado de la sección que se está leyendo. */
export function HeaderNav({ links }: HeaderNavProps) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const linkHrefs = new Set(links.map((link) => link.href));
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const href = `#${entry.target.id}`;
          setActive(linkHrefs.has(href) ? href : null);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [links]);

  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {links.map((link) => {
        const isActive = active === link.href;
        return (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex min-h-12 items-center rounded-full px-4 text-base transition-colors duration-200 ${
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-ink hover:bg-white/70 focus-visible:bg-white/70"
              }`}
            >
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
