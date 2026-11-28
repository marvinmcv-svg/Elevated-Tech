"use client";

import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/ui";
import { HEADLINES } from "./funnel.config";
import { useHeadlineVariant } from "./headline";

/** The page's h1: the winning headline, or the `?h=` variant being split-tested. */
export function FunnelHeadline({ locale, className }: { locale: Locale; className?: string }) {
  const variant = useHeadlineVariant();
  return <h1 className={cn("text-balance", className)}>{HEADLINES[locale][variant]?.title}</h1>;
}
