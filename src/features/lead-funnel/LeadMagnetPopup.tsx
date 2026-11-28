"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { events, track } from "@/lib/analytics";
import { buttonClasses, cn } from "@/lib/ui";
import { Close } from "@/components/ui/Icons";
import { funnelCopy } from "./copy";
import { FUNNEL_PATH, POPUP } from "./funnel.config";
import { LeadMagnetTrigger } from "./LeadMagnetTrigger";

const snoozed = () => {
  try {
    const at = Number(localStorage.getItem(POPUP.storageKey));
    return !!at && Date.now() - at < POPUP.snoozeDays * 864e5;
  } catch {
    return false;
  }
};
const snooze = () => {
  try {
    localStorage.setItem(POPUP.storageKey, String(Date.now()));
  } catch {
    /* storage blocked: it just shows again next visit */
  }
};

/**
 * Exit-intent card (desktop: pointer leaves through the top; mobile: scrolled past 60%).
 * Not a modal: a small dismissible card bottom-left, clear of WhatsApp and El-IAs.
 * Shows at most once per POPUP.snoozeDays, never on the calculator itself, never to bots.
 */
export function LeadMagnetPopup({ locale, closeLabel }: { locale: Locale; closeLabel: string }) {
  const t = funnelCopy[locale].trigger;
  const pathname = usePathname() || "";
  const onFunnel = pathname.endsWith(FUNNEL_PATH);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (onFunnel || show || navigator.webdriver || snoozed()) return;
    const since = Date.now();
    const ready = () => Date.now() - since > POPUP.minSecondsOnPage * 1000;
    const open = (trigger: string) => {
      if (!ready() || snoozed()) return;
      setShow(true);
      snooze();
      track(events.funnelPopupShow, { trigger, page: pathname });
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) open("exit-intent");
    };
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > POPUP.scrollShare) open("scroll");
    };
    document.addEventListener("mouseout", onLeave);
    if (coarse) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [onFunnel, show, pathname]);

  useEffect(() => {
    if (onFunnel) setShow(false);
  }, [onFunnel]);

  if (!show) return null;
  const dismiss = () => {
    setShow(false);
    track(events.funnelPopupDismiss, { page: pathname });
  };

  return (
    <aside
      aria-labelledby="leak-popup-title"
      className={cn(
        "fixed bottom-4 left-4 right-[5.5rem] z-[44] max-w-sm rounded-3xl bg-night p-5 text-white shadow-[0_30px_80px_-20px_rgb(4_57_28/0.6)] ring-1 ring-white/10 sm:bottom-7 sm:left-7 sm:right-auto sm:p-6",
        "on-dark animate-[dialog-in_0.5s_var(--ease-out-expo)] motion-reduce:animate-none",
      )}
    >
      <button type="button" onClick={dismiss} aria-label={closeLabel} className="absolute right-3 top-3 grid size-9 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white">
        <Close />
      </button>
      <p id="leak-popup-title" className="pr-8 text-lg font-semibold leading-snug tracking-tight">
        {t.popupTitle}
      </p>
      <p className="mt-2 text-sm text-white/65">{t.popupBody}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <LeadMagnetTrigger locale={locale} location="popup" variant="link" onClick={() => setShow(false)} className={buttonClasses("primary", "sm")}>
          {t.popupCta}
        </LeadMagnetTrigger>
        <button type="button" onClick={dismiss} className="text-sm text-white/60 underline underline-offset-4 hover:text-white">
          {t.popupDismiss}
        </button>
      </div>
    </aside>
  );
}
