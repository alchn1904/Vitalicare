import { benefits } from "@/content/landing";

const DOTS = ["bg-morning", "bg-afternoon", "bg-night"] as const;

/**
 * Banda que desfila con los beneficios (mismos títulos de la sección Beneficios).
 * Decorativa: se oculta a lectores de pantalla para no duplicar contenido.
 */
export function FeatureMarquee() {
  const items = benefits.items.map((item) => item.title);
  const loop = [...items, ...items];

  return (
    <div aria-hidden="true" className="marquee overflow-hidden py-6 md:py-8">
      <ul className="marquee-track flex w-max items-center gap-10 pr-10">
        {loop.map((title, index) => (
          <li key={`${title}-${index}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="text-xl font-bold text-ink/80 md:text-2xl">{title}</span>
            <span className={`size-2.5 rounded-full ${DOTS[index % DOTS.length]}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
