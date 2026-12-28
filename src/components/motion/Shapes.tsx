import { cn } from "@/lib/ui";

/** 24-unit stroke icons shared by the motion graphics. */
const ICONS = {
  wa: "M4 20l1.3-4.2A8 8 0 1 1 8.3 18.9ZM9 8.5c0 3.5 3 6.5 6.5 6.5l.8-1.8-2-1-1 .9c-1.2-.5-2-1.3-2.5-2.5l.9-1-1-2Z",
  cal: "M4 6h16v14H4ZM4 10.5h16M8 3.5v4M16 3.5v4M9 15.5l2 2 4-4",
  cart: "M3 4h3l2 11h10l2-7.5H7M9.5 19.5h.01M16.5 19.5h.01",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15ZM10 20.5h4",
  globe: "M12 3.5a8.5 8.5 0 1 0 .01 0ZM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17",
  fire: "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.5 1 2 1.5 2C11 8.5 10.5 6 12 3Z",
  bolt: "M13 3 5 13.5h6L10 21l8-10.5h-6Z",
  bot: "M5 8h14v11H5ZM12 8V4.5M9 13h.01M15 13h.01M2.5 12v3M21.5 12v3",
  chart: "M4 20h16M7 16v-4M12 16V7M17 16v-7",
  heart: "M12 20C5 15.5 3.5 12 3.5 9a4.3 4.3 0 0 1 8.5-1.5A4.3 4.3 0 0 1 20.5 9c0 3-1.500 6.500-8.500 11Z",
  card: "M3 6h18v12H3ZM3 10h18M6.500 14.500h4",
  qr: "M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h2.500v2.500M20 14v6h-6",
  pencil: "M4 20l1-4.500L16.500 4 20 7.500 8.500 19ZM14 6.500 17.500 10",
  shirt: "M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z",
  burger: "M4 10a8 6 0 0 1 16 0ZM3.500 13.500h17M5 17h14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z",
  cup: "M6 8h12l-1.500 12h-9ZM5 8h14M12 8l2-5h2.500",
} as const;
export type IconName = keyof typeof ICONS;

export const Glyph = ({ name, className }: { name: IconName; className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={ICONS[name]} />
  </svg>
);

const BURST = Array.from({ length: 32 }, (_, i) => {
  const a = (i * Math.PI) / 16;
  const r = i % 2 ? 41 : 50;
  return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
}).join(" ");

/** A turning starburst, optionally with something still in the middle. */
export const Burst = ({ color, className, children }: { color: string; className?: string; children?: React.ReactNode }) => (
  <div className={cn("aspect-square", !className?.includes("absolute") && "relative", className)}>
    <svg aria-hidden="true" viewBox="0 0 100 100" className="mg-spin absolute inset-0 size-full">
      <polygon points={BURST} fill={color} />
    </svg>
    {children && <div className="absolute inset-0 grid place-items-center text-center">{children}</div>}
  </div>
);

export const Squiggle = ({ color, className }: { color: string; className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 220 34" fill="none" className={cn("mg-sway", className)}>
    <path d="M8 17c17-20 34-20 51 0s34 20 51 0 34-20 51 0 34 20 51 0" stroke={color} strokeWidth="11" strokeLinecap="round" />
  </svg>
);

export const Plus = ({ color, className }: { color: string; className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("mg-spin", className)}>
    <path d="M9 0h6v9h9v6h-9v9H9v-9H0V9h9z" fill={color} />
  </svg>
);

export const Dots = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn("block h-16 w-32 bg-[radial-gradient(currentColor_22%,transparent_24%)] [background-size:16px_16px]", className)} />
);

/** The shapes that frame a full-colour section. They sit behind the content and never catch a click. */
export function ShapeField({ a, b, c, className }: { a: string; b: string; c: string; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="mg-drift absolute -right-[12%] top-[8%] size-[min(46rem,110vw)] rounded-full" style={{ background: a }} />
      <Burst color={b} className="absolute -right-14 -top-14 w-40 sm:w-60" />
      <div className="mg-drift absolute -bottom-24 -left-20 size-52 rounded-full sm:size-72" style={{ background: c }} />
      <Squiggle color={b} className="absolute bottom-[12%] left-[38%] hidden w-52 lg:block" />
      <Plus color={c} className="absolute right-[7%] bottom-[9%] w-10 sm:w-14" />
    </div>
  );
}
