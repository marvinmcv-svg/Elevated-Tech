"use client";

import { useEffect, useState } from "react";
import { ACTIVE_HEADLINE, HEADLINES } from "./funnel.config";

/**
 * Which headline variant this visitor sees: `?h=1…5` on the URL, else ACTIVE_HEADLINE.
 * Returns the 0-based index. Read after mount so the page can stay statically rendered.
 */
export function useHeadlineVariant() {
  const [variant, setVariant] = useState<number>(ACTIVE_HEADLINE);
  useEffect(() => {
    const h = Number(new URLSearchParams(window.location.search).get("h"));
    if (Number.isInteger(h) && h >= 1 && h <= HEADLINES.es.length) setVariant(h - 1);
  }, []);
  return variant;
}
