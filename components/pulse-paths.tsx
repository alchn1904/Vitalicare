import type { CSSProperties } from "react";

/**
 * Fondo decorativo del hero: líneas de pulso (ECG) que recorren la pantalla con los
 * colores de marca. Inspirado en «Background Paths» (21st.dev), sin JS: solo SVG + CSS.
 */
const LINES = [
  { y: 90, spike: 220, color: "#0963b5", dur: 13, delay: 0 },
  { y: 170, spike: 820, color: "#f6c835", dur: 16, delay: -4 },
  { y: 250, spike: 460, color: "#0963b5", dur: 11, delay: -7 },
  { y: 330, spike: 980, color: "#f3821d", dur: 15, delay: -2 },
  { y: 410, spike: 320, color: "#1e3263", dur: 18, delay: -9 },
  { y: 490, spike: 700, color: "#0963b5", dur: 14, delay: -5 },
] as const;

function pulseLine(y: number, x: number): string {
  return `M -40 ${y} H ${x} l 14 -8 l 12 24 l 16 -56 l 14 46 l 12 -6 H 1240`;
}

export function PulsePaths() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 580"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_75%,transparent)]"
      fill="none"
    >
      {LINES.map((line) => {
        const d = pulseLine(line.y, line.spike);
        return (
          <g key={line.y}>
            <path d={d} stroke={line.color} strokeOpacity={0.16} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
            <path
              d={d}
              pathLength={1}
              className="pulse-path"
              stroke={line.color}
              strokeOpacity={0.7}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              style={{ "--dur": `${line.dur}s`, "--d": `${line.delay}s` } as CSSProperties}
            />
          </g>
        );
      })}
    </svg>
  );
}
