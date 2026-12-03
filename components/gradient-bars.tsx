import type { CSSProperties } from "react";

/**
 * Fondo de barras verticales con los colores de los compartimentos que «respiran».
 * Inspirado en «Gradient Bar Hero» (21st.dev). Decorativo.
 */
const HEIGHTS = [52, 68, 84, 62, 92, 74, 58, 80, 96, 70, 60, 86, 72, 56] as const;
const COLORS = ["from-brand/70", "from-morning/55", "from-afternoon/55", "from-brand/60"] as const;

export function GradientBars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 flex items-end gap-1 px-1 opacity-70 blur-xl">
        {HEIGHTS.map((height, index) => (
          <span
            key={index}
            className={`bar-breathe flex-1 rounded-t-full bg-gradient-to-t ${COLORS[index % COLORS.length]} to-transparent`}
            style={
              {
                height: `${height}%`,
                "--d": `${-index * 0.6}s`,
                "--dur": `${6 + (index % 4)}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-night via-night/70 to-night/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
    </div>
  );
}
