import type { Service } from "./services";

/**
 * One colour per service. It floods the service's card, its panel on /servicios and its own page.
 * `bg`/`fg` always meet WCAG AA (4.5:1) for body text; `pop` is the contrasting accent inside the scene.
 */
export const serviceColors: Record<Service["key"], { bg: string; fg: string; pop: string }> = {
  web: { bg: "#19e36b", fg: "#0a0f0c", pop: "#ffd21f" },
  ai: { bg: "#5b3df5", fg: "#ffffff", pop: "#ffd21f" },
  automation: { bg: "#ff7a1a", fg: "#0a0f0c", pop: "#5b3df5" },
  apps: { bg: "#ff6aa9", fg: "#0a0f0c", pop: "#1557ff" },
  systems: { bg: "#1557ff", fg: "#ffffff", pop: "#19e36b" },
  ux: { bg: "#ffd21f", fg: "#0a0f0c", pop: "#ff4f9a" },
  content: { bg: "#d81f30", fg: "#ffffff", pop: "#ffd21f" },
  social: { bg: "#2cc8ff", fg: "#0a0f0c", pop: "#ff4f9a" },
};

/** CSS custom properties for a coloured block: use with bg-[var(--sv)] text-[var(--sv-fg)]. */
export const serviceVars = (key: Service["key"]) =>
  ({ "--sv": serviceColors[key].bg, "--sv-fg": serviceColors[key].fg, "--sv-pop": serviceColors[key].pop }) as React.CSSProperties;

export const isLightText = (key: Service["key"]) => serviceColors[key].fg === "#ffffff";
