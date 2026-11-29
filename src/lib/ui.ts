export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type Variant = "primary" | "dark" | "ghost" | "light";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-300 ease-out select-none disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-ink shadow-[0_8px_30px_-8px_rgb(25_227_107/0.7)] hover:shadow-[0_12px_40px_-8px_rgb(25_227_107/0.9)] hover:bg-[#2df07a]",
  dark: "bg-ink text-white hover:bg-[#1a231e]",
  ghost: "text-ink ring-1 ring-inset ring-line hover:ring-ink/30 bg-white/60 backdrop-blur",
  light: "bg-white text-ink hover:bg-brand-50",
};

export function buttonClasses(variant: Variant = "primary", size: "md" | "lg" | "sm" = "md") {
  const sizes = { sm: "h-10 px-4 text-sm", md: "h-12 px-6 text-[15px]", lg: "h-14 px-7 text-base" };
  return cn(base, variants[variant], sizes[size]);
}

/** Accent colour per service (RGB triplet for rgb(var(--tint) / a)). Shared by cards, chips and links. */
export const serviceTint: Record<string, string> = {
  web: "25 227 107",
  ai: "25 227 107",
  automation: "45 212 191",
  apps: "163 230 53",
  systems: "16 185 129",
  ux: "124 156 255",
  content: "245 158 11",
  social: "255 77 109",
};

/** A small rotating palette for feature grids, so a row of cards isn't one flat colour. */
export const featureTints = ["25 227 107", "45 212 191", "163 230 53", "124 156 255", "245 158 11", "16 185 129"];
