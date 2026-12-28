"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Landing } from "@/content/landing";
import type { Locale } from "@/lib/i18n";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { buttonClasses, cn } from "@/lib/ui";
import { Burst, Glyph, Plus, Squiggle, type IconName } from "@/components/motion/Shapes";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";

/** What the case needs from the portfolio (picked on the server, so the whole list never ships to the browser). */
export type CaseProject = { key: string; name: string; url: string; type: string; city: string; offline?: boolean };

/** Each case takes over the page with its client's own colours. Text pairs meet WCAG AA. */
const LOOK: Record<string, { bg: string; fg: string; disc: string; a: string; b: string; icon: IconName }> = {
  "pollos-kiky": { bg: "#4a1259", fg: "#ffffff", disc: "#6b2180", a: "#ffc21a", b: "#ff5a36", icon: "fire" },
  "bubble-tea-house": { bg: "#ff8fab", fg: "#07100b", disc: "#ffb0c4", a: "#37e07a", b: "#d6336c", icon: "cup" },
  flow: { bg: "#22e55c", fg: "#07100b", disc: "#66f08f", a: "#07100b", b: "#ffd21f", icon: "bolt" },
  "burger-match": { bg: "#ffe600", fg: "#07100b", disc: "#fff26b", a: "#e01f2d", b: "#07100b", icon: "burger" },
  aviator: { bg: "#3f5426", fg: "#ffffff", disc: "#557034", a: "#f2c230", b: "#ff7a1a", icon: "globe" },
  novafit: { bg: "#ffb400", fg: "#07100b", disc: "#ffca4d", a: "#07100b", b: "#1557ff", icon: "heart" },
};

export function CaseList({ copy, projects, locale, open }: { copy: Landing["cases"]; projects: CaseProject[]; locale: Locale; open: string }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-case]", el).forEach((card) => {
        const q = gsap.utils.selector(card);
        const through = { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.5 };
        gsap.fromTo(q("[data-desk]"), { yPercent: 9, rotation: -5 }, { yPercent: -7, rotation: -1, ease: "none", scrollTrigger: through });
        gsap.fromTo(q("[data-phone]"), { yPercent: 34, rotation: 14 }, { yPercent: -22, rotation: 3, ease: "none", scrollTrigger: { ...through } });
        gsap.fromTo(q("[data-tile]"), { yPercent: 160, rotation: -30 }, { yPercent: -120, rotation: 20, ease: "none", scrollTrigger: { ...through } });
        gsap.from(q("[data-step]"), { x: 40, autoAlpha: 0, stagger: 0.09, duration: 0.7, ease: "expo.out", scrollTrigger: { trigger: q("[data-steps]")[0], start: "top 88%", once: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={ref} className="mt-14 space-y-6 sm:mt-16 sm:space-y-8">
      {copy.items.map((c, i) => {
        const pr = projects.find((p) => p.key === c.key);
        const look = LOOK[c.key];
        if (!pr || !look) return null;
        const flip = i % 2 === 1;
        const soft = look.fg === "#ffffff" ? "text-white/85" : "text-ink/85";
        return (
          <li key={c.key} data-case className="relative isolate overflow-hidden rounded-[2rem] sm:rounded-[3rem]" style={{ background: look.bg, color: look.fg }}>
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className={cn("mg-drift absolute top-[-10%] size-[44rem] rounded-full", flip ? "-right-[14%]" : "-left-[14%]")} style={{ background: look.disc }} />
              <Burst color={look.a} className="absolute -right-12 -top-14 w-32 sm:w-48" />
              <Squiggle color={look.b} className={cn("absolute bottom-10 hidden w-44 lg:block", flip ? "right-[12%]" : "left-[12%]")} />
              <Plus color={look.a} className="absolute bottom-8 right-8 w-9 sm:w-12" />
            </div>
            <div className="grid items-center gap-8 p-6 pt-10 sm:p-12 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:p-16">
              <Link href={`/${locale}/proyectos/${pr.key}`} aria-label={`${copy.caseLink}: ${pr.name}`} className={cn("group relative block pb-[12%] pt-[4%]", flip && "lg:order-2")}>
                <div data-desk className="overflow-hidden rounded-xl bg-white shadow-[0_50px_90px_-35px_rgb(7_16_11/0.7)] sm:rounded-2xl">
                  <div aria-hidden="true" className="flex h-6 items-center gap-1.5 px-3 sm:h-8 sm:px-4">
                    {["#ff5f57", "#febc2e", "#28c840"].map((d) => <span key={d} className="size-2 rounded-full sm:size-2.5" style={{ background: d }} />)}
                  </div>
                  <div className="relative aspect-[16/10.500] overflow-hidden">
                    <Image src={`/projects/${pr.key}.webp`} alt="" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover object-top transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                  </div>
                </div>
                <div data-phone aria-hidden="true" className={cn("absolute bottom-0 w-[25%] rounded-[1rem] bg-ink p-1 shadow-[0_40px_70px_-20px_rgb(7_16_11/0.75)] sm:rounded-[1.700rem] sm:p-1.5", flip ? "left-[3%] lg:-left-[5%]" : "right-[3%] lg:-right-[5%]")}>
                  <div className="relative aspect-[390/800] overflow-hidden rounded-[0.800rem] sm:rounded-[1.350rem]">
                    <Image src={`/projects/${pr.key}-m.webp`} alt="" fill sizes="(min-width: 1024px) 180px, 25vw" className="object-cover object-top" />
                  </div>
                </div>
                <div data-tile aria-hidden="true" className={cn("absolute bottom-[14%] grid size-12 place-items-center rounded-[28%] shadow-xl sm:size-20", flip ? "right-[6%]" : "left-[6%]")} style={{ background: look.b, color: ["#ffd21f", "#ff5a36", "#ff7a1a"].includes(look.b) ? "#07100b" : "#ffffff" }}>
                  <Glyph name={look.icon} className="w-[58%]" />
                </div>
              </Link>

              <div className={cn(flip && "lg:order-1")}>
                <p data-reveal className={cn("text-sm font-semibold", soft)}>{pr.type} · {pr.city}</p>
                <h3 data-reveal className="mt-2 text-[clamp(2.500rem,5.400vw,4.600rem)] font-semibold leading-[0.95] tracking-[-0.05em]">{pr.name}</h3>
                <dl className="mt-7 space-y-5">
                  <div data-reveal>
                    <dt className="text-sm font-semibold">{copy.problem}</dt>
                    <dd className={cn("mt-1 text-[17px] leading-relaxed", soft)}>{c.problem}</dd>
                  </div>
                  <div data-reveal>
                    <dt className="text-sm font-semibold">{copy.fix}</dt>
                    <dd className={cn("mt-1 text-[17px] leading-relaxed", soft)}>{c.fix}</dd>
                  </div>
                  <div data-steps>
                    <dt className="sr-only">{copy.how}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {c.steps.map((s) => (
                          <li key={s} data-step className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium", look.fg === "#ffffff" ? "bg-white/15" : "bg-ink/10")}>{s}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div data-reveal className="rounded-[1.500rem] bg-white p-5 text-ink sm:p-6">
                    <dt className="text-sm font-semibold text-ink-soft">{copy.result}</dt>
                    <dd className="mt-1 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{c.result}</dd>
                  </div>
                </dl>
                <div data-reveal className="mt-7 flex flex-wrap gap-3">
                  {!pr.offline && (
                    <a href={pr.url} target="_blank" rel="noopener" className={buttonClasses("dark", "md")}>
                      {open}
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  <Link href={`/${locale}/proyectos/${pr.key}`} className={buttonClasses("light", "md")}>
                    {copy.caseLink}
                    <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
