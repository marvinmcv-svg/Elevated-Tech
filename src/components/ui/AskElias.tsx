"use client";

import { cn } from "@/lib/ui";

/** Opens the El-IAs chat (see the "elias:open" listener in Elias.tsx). */
export function AskElias({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("elias:open"))} className={cn(className)}>
      {children}
    </button>
  );
}
