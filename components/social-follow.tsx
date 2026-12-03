import { Reveal } from "@/components/motion/reveal";
import { InstagramIcon, TikTokIcon } from "@/components/ui/social-icons";
import { common, followUs } from "@/content/landing";
import { social } from "@/lib/config";

const linkClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white bg-white px-5 font-bold text-brand transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-accent focus-visible:bg-accent";

/** Cierre suave para quien aún no se decide: seguir el proyecto en redes (único canal de contacto público). */
export function SocialFollow() {
  const links = [
    { href: social.instagram, icon: <InstagramIcon />, label: followUs.instagram },
    { href: social.tiktok, icon: <TikTokIcon />, label: followUs.tiktok },
  ];

  return (
    <Reveal className="mt-6 md:mt-8">
      <div className="glass-dark focus-ring-light flex flex-col items-start gap-5 rounded-[2rem] p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <h3 className="text-xl font-bold text-white">{followUs.title}</h3>
          <p className="mt-1 max-w-[34rem] text-white/90">{followUs.text}</p>
        </div>
        <ul className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {links.map((link) => (
            <li key={link.href} className="sm:shrink-0">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} w-full sm:w-auto`}
              >
                {link.icon}
                {link.label}
                <span className="sr-only"> {common.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
