"use client";

import { useEffect, useRef } from "react";
import type { Landing } from "@/content/landing";
import type { Locale } from "@/lib/i18n";
import { getGsap, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/ui";
import { Burst, Glyph, Plus, Squiggle } from "@/components/motion/Shapes";
import { useScene } from "@/components/services/useScene";
import { SplitText } from "@/components/ui/SplitText";

const T = {
  es: { trust: "Confía", judge: "Te juzga", load: "Cargando…", bye: "Se fue", order: "Un pedido", them: "para ellos", you: "para ti", holes: ["Mala imagen", "Web lenta", "Comisiones"], fixed: "Fugas tapadas" },
  en: { trust: "Trusts you", judge: "Judges you", load: "Loading…", bye: "Gone", order: "One order", them: "for them", you: "for you", holes: ["Bad first look", "Slow site", "Commissions"], fixed: "Leaks plugged" },
} as const;

/** The deal, one word at a time: ink fills the sentence as it scrolls past. Plain readable text without JavaScript. */
export function DealText({ eyebrow, text }: { eyebrow: string; text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-w]", { opacity: 0.22 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: 0.4 } });
      gsap.fromTo("[data-hl]", { scaleX: 0 }, { scaleX: 1, stagger: 0.4, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 45%", scrub: 0.4 } });
    }, el);
    return () => ctx.revert();
  }, []);
  // *marked* words get a highlighter stroke
  const colors = ["#ffd21f", "#ff92c0", "#19e36b", "#73dbff"];
  let n = 0;
  return (
    <section className="relative isolate overflow-hidden bg-white py-24 sm:py-36">
      <Squiggle color="#ff4f9a" className="absolute right-[6%] top-14 -z-10 w-36 sm:w-56" />
      <Plus color="#5b3df5" className="absolute bottom-12 right-[12%] -z-10 w-10 sm:w-16" />
      <div className="container-x">
        <p data-reveal className="inline-flex rounded-full bg-[#5b3df5] px-4 py-1.5 text-sm font-semibold text-white">{eyebrow}</p>
        <p className="sr-only">{text.replaceAll("*", "")}</p>
        <p ref={ref} aria-hidden="true" className="mt-8 max-w-5xl text-[clamp(1.9rem,4.4vw,3.8rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
          {text.split(/(\*[^*]+\*)/).map((part, i) =>
            part.startsWith("*") ? (
              <span key={i} data-w className="relative inline-block whitespace-nowrap px-[0.12em]">
                <span data-hl className="absolute inset-x-0 bottom-[0.06em] top-[0.1em] -z-10 origin-left -rotate-1 rounded-[0.18em]" style={{ background: colors[n++ % colors.length] }} />
                {part.slice(1, -1)}
              </span>
            ) : (
              part.split(" ").map((w, k, all) => (
                <span key={`${i}-${k}`}>
                  <span data-w>{w}</span>
                  {k < all.length - 1 ? " " : ""}
                </span>
              ))
            ),
          )}
        </p>
      </div>
    </section>
  );
}

const Face = ({ sad }: { sad?: boolean }) => (
  <svg viewBox="0 0 100 100" className="size-full">
    <circle cx="50" cy="50" r="48" fill={sad ? "#d81f30" : "#19e36b"} />
    <circle cx="34" cy="42" r="6" fill="#07100b" />
    <circle cx="66" cy="42" r="6" fill="#07100b" />
    <path d={sad ? "M30 72q20-20 40 0" : "M28 60q22 24 44 0"} fill="none" stroke="#07100b" strokeWidth="7" strokeLinecap="round" />
    {sad && <path d="M24 27l16 7M76 27l-16 7" stroke="#07100b" strokeWidth="6" strokeLinecap="round" />}
  </svg>
);

/** Three out of four visitors turn their back. */
function Judges({ t }: { t: (typeof T)[Locale] }) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    tl.from(q("[data-face]"), { scale: 0, rotation: -40, stagger: 0.12, ease: "back.out(2)" }, 0)
      .from(q("[data-sad]"), { scale: 0, stagger: 0.28, duration: 0.45, ease: "back.out(2.5)" }, 1.1)
      .from(q("[data-label]"), { y: 14, autoAlpha: 0, stagger: 0.28, duration: 0.4 }, 1.25)
      .to(q("[data-face]"), { y: -8, duration: 0.5, stagger: 0.1, yoyo: true, repeat: 3, ease: "sine.inOut" }, 2.4)
      .to(q("[data-face]"), { scale: 0, stagger: 0.06, duration: 0.4, ease: "back.in(2)" }, 5.2);
  });
  return (
    <div ref={ref} aria-hidden="true" className="grid grid-cols-4 gap-3 sm:gap-5">
      {[1, 1, 1, 0].map((sad, i) => (
        <div key={i} data-face className="text-center">
          <div className="relative aspect-square">
            <Face />
            {!!sad && <div data-sad className="absolute inset-0"><Face sad /></div>}
          </div>
          <p data-label className={cn("mt-3 whitespace-nowrap text-[11px] font-semibold sm:text-sm", sad ? "text-white" : "text-[#8dffb9]")}>{sad ? t.judge : t.trust}</p>
        </div>
      ))}
    </div>
  );
}

/** The bar crawls, the clock passes three seconds, the visitor walks out. */
function Slow({ t }: { t: (typeof T)[Locale] }) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const s = q("[data-sec]")[0];
    const o = { v: 0 };
    tl.set(q("[data-gone]"), { autoAlpha: 0, scale: 0.4 }, 0)
      .fromTo(q("[data-bar]"), { scaleX: 0 }, { scaleX: 0.55, duration: 3.1, ease: "steps(7)" }, 0)
      .to(o, { v: 3.1, duration: 3.1, ease: "none", onUpdate: () => { if (s) s.textContent = `${o.v.toFixed(1)} s`; } }, 0)
      .fromTo(q("[data-ring]"), { rotation: 0 }, { rotation: 1080, duration: 3.1, ease: "none" }, 0)
      .to(q("[data-user]"), { x: "190%", rotation: 14, autoAlpha: 0, duration: 0.8, ease: "power3.in" }, 3.1)
      .to(q("[data-gone]"), { autoAlpha: 1, scale: 1, duration: 0.6, ease: "back.out(2.5)" }, 3.6)
      .to(q("[data-gone]"), { autoAlpha: 0, duration: 0.3 }, 5.6)
      .fromTo(q("[data-user]"), { x: "-80%", rotation: 0, autoAlpha: 0 }, { x: "0%", autoAlpha: 1, duration: 0.6, immediateRender: false }, 5.7);
  });
  return (
    <div ref={ref} aria-hidden="true" className="flex items-center gap-5 sm:gap-8">
      <div className="relative flex-1 rounded-[1.5rem] bg-white p-5 shadow-[0_24px_50px_-25px_rgb(0_0_0/0.5)]">
        <div className="flex items-center justify-between text-sm font-medium text-ink-soft">
          <span>{t.load}</span>
          <span data-sec className="rounded-full bg-[#d81f30] px-3 py-1 font-semibold text-white tabular-nums">3.1 s</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-mist"><div data-bar className="h-full origin-left scale-x-[0.55] rounded-full bg-[#1557ff]" /></div>
        <div className="mt-4 grid h-20 place-items-center rounded-xl bg-mist sm:h-24">
          <svg data-ring viewBox="0 0 24 24" className="size-9 text-[#1557ff]"><path d="M12 3a9 9 0 1 1-8.500 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
        </div>
      </div>
      <div className="relative w-[26%] max-w-32">
        <div data-user className="aspect-square"><Face /></div>
        <span data-gone className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-[#ffd21f]">{t.bye}</span>
      </div>
    </div>
  );
}

/** Ten coins from one order; three walk away. */
function Cut({ t }: { t: (typeof T)[Locale] }) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    tl.from(q("[data-coin]"), { y: -90, autoAlpha: 0, stagger: 0.07, duration: 0.6, ease: "bounce.out" }, 0)
      .fromTo(q("[data-them]"), { x: 0, y: 0, rotation: 0 }, { x: 0, y: -22, rotation: 14, stagger: 0.12, duration: 0.5, ease: "back.out(2)" }, 1.5)
      .from(q("[data-tag]"), { scale: 0, stagger: 0.2, duration: 0.5, ease: "back.out(2.5)" }, 1.8)
      .to(q("[data-them]"), { y: -150, autoAlpha: 0, rotation: 200, stagger: 0.12, duration: 0.8, ease: "power2.in" }, 3.4)
      .to(q("[data-coin]"), { autoAlpha: 0, duration: 0.4 }, 5.4);
  });
  return (
    <div ref={ref} aria-hidden="true">
      <div className="grid grid-cols-10 gap-1 sm:gap-2">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} data-coin {...(i > 6 ? { "data-them": "" } : {})} className={cn("grid aspect-square place-items-center rounded-full text-sm font-bold ring-[3px] ring-inset sm:text-xl sm:ring-4", i > 6 ? "bg-[#ff6b57] text-[#6d0f0a] ring-[#d81f30]" : "bg-[#ffd21f] text-[#a86f00] ring-[#f0ae00]")}>$</div>
        ))}
      </div>
      <div className="mt-5 flex justify-between text-sm font-semibold">
        <span data-tag className="rounded-full bg-white px-4 py-1.5 text-ink">70–85% {t.you}</span>
        <span data-tag className="rounded-full bg-[#d81f30] px-4 py-1.5 text-white">15–30% {t.them}</span>
      </div>
    </div>
  );
}

const COINS = Array.from({ length: 63 }, (_, i) => ({ x: 34 + (i % 9) * 34 + (Math.floor(i / 9) % 2) * 15, y: 142 + Math.floor(i / 9) * 33 }));
const HOLES = [{ x: 74, y: 214, d: -1 }, { x: 282, y: 262, d: 1 }, { x: 172, y: 330, d: 0 }];

/**
 * The bucket: full of money at the top of the section. Each card you scroll past opens a hole and the level
 * drops; at the end the holes are plugged, it fills back up and the whole section turns green.
 */
export function Leaks({ copy, locale }: { copy: Landing["pains"]; locale: Locale }) {
  const t = T[locale];
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const cards = q("[data-card]");
      // Beside the cards on desktop the bucket reacts to each one; on phones it empties as it scrolls by itself.
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const bucket = q("[data-bucket]")[0];
      gsap.set(q("[data-plug]"), { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(q("[data-hole]"), { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(q("[data-fixed]"), { scale: 0, autoAlpha: 0 });
      gsap.set(q("[data-tag]"), { scale: 0 });
      gsap.set(q("[data-level]"), { y: 0 });

      cards.forEach((card, i) => {
        const at = wide ? { trigger: card, start: "top 72%", end: "bottom 60%", scrub: 0.6 } : { trigger: bucket, start: `top ${62 - i * 20}%`, end: `top ${42 - i * 20}%`, scrub: 0.6 };
        const tl = gsap.timeline({ scrollTrigger: at, defaults: { ease: "none" } });
        tl.to(q("[data-hole]")[i], { scale: 1, duration: 0.18, ease: "back.out(2)" }, 0)
          .to(q("[data-bucket-tag]")[i], { scale: 1, autoAlpha: 1, duration: 0.18, ease: "back.out(2)" }, 0.05)
          .to(q("[data-level]"), { y: (i + 1) * 62, duration: 0.9, immediateRender: false }, 0.1);
        gsap.from(card, { rotation: i % 2 ? 5 : -5, y: 120, scale: 0.9, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 55%", scrub: 0.5 } });
      });

      // Coins fall out of every open hole while the section is on screen.
      const drops = q("[data-drop]").map((d, i) => {
        const h = HOLES[i % 3];
        return gsap.fromTo(d, { x: h.x, y: h.y, autoAlpha: 0, rotation: 0 }, { keyframes: [{ autoAlpha: 1, duration: 0.05 }, { x: h.x + h.d * (50 + (i % 4) * 14), y: 560, rotation: 260, duration: 1.15, ease: "power2.in" }, { autoAlpha: 0, duration: 0.05 }], repeat: -1, delay: (i % 5) * 0.27 + (i % 3) * 0.09, repeatDelay: 0.1, paused: true });
      });
      const open = [false, false, false];
      const flow = () => drops.forEach((d, i) => (open[i % 3] ? d.play() : d.pause(0)));
      cards.forEach((card, i) => ScrollTrigger.create({ trigger: wide ? card : bucket, start: wide ? "top 66%" : `top ${60 - i * 20}%`, onEnter: () => { open[i] = true; flow(); }, onLeaveBack: () => { open[i] = false; flow(); } }));

      const fix = gsap.timeline({ paused: true, defaults: { duration: 0.7 } });
      fix.to(el, { backgroundColor: "#19e36b", duration: 0.6, ease: "power2.out" }, 0)
        .to(q("[data-on-red]"), { color: "#07100b", duration: 0.4 }, 0)
        .to(q("[data-plug]"), { scale: 1, stagger: 0.12, ease: "back.out(2.5)" }, 0)
        .to(q("[data-bucket-tag]"), { scale: 0, autoAlpha: 0, duration: 0.3 }, 0)
        .to(q("[data-refill]"), { y: -186, duration: 1.3, ease: "power2.out" }, 0.3)
        .to(q("[data-fixed]"), { scale: 1, autoAlpha: 1, ease: "back.out(2)" }, 0.6);
      ScrollTrigger.create({
        trigger: q("[data-footer]")[0],
        start: "top 94%",
        onEnter: () => { open.fill(false); flow(); fix.timeScale(1).play(); },
        onLeaveBack: () => { open.fill(true); flow(); fix.timeScale(2).reverse(); },
      });
      ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => { if (!s.isActive) drops.forEach((d) => d.pause()); else flow(); } });
    }, el);
    return () => ctx.revert();
  }, []);

  const scenes = [<Judges key="a" t={t} />, <Slow key="b" t={t} />, <Cut key="c" t={t} />];
  const tones = ["bg-[#5b3df5] text-white", "bg-[#ffd21f] text-ink", "bg-[#1557ff] text-white"];

  return (
    <section ref={root} id="fugas" className="relative isolate scroll-mt-20 overflow-clip bg-[#d81f30] py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <Burst color="#ffd21f" className="absolute -right-16 -top-16 w-44 sm:w-64" />
        <div className="mg-drift absolute -left-[18%] top-[30%] size-[44rem] rounded-full bg-white/10" />
        <Squiggle color="#ffffff" className="absolute bottom-24 right-[8%] w-52 opacity-30" />
      </div>
      <div className="container-x">
        <p data-reveal className="inline-flex rounded-full bg-[#ffd21f] px-4 py-1.5 text-sm font-semibold text-ink">{copy.eyebrow}</p>
        <div data-on-red className="text-white">
          <SplitText as="h2" text={copy.title} className="mt-6 max-w-4xl text-balance text-[clamp(2.3rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em]" />
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[0.82fr_1fr] lg:gap-20">
          <div aria-hidden="true" className="relative">
            <div data-bucket className="mx-auto w-[min(72%,20rem)] lg:sticky lg:top-28 lg:w-[min(100%,27rem)]">
              <svg viewBox="0 0 356 470" className="block w-full overflow-visible">
                <defs><clipPath id="leak-bucket"><path d="M22 96h312l-34 316a18 18 0 0 1-18 16H74a18 18 0 0 1-18-16z" /></clipPath></defs>
                <path d="M40 92C46-14 310-14 316 92" fill="none" stroke="#07100b" strokeWidth="13" strokeLinecap="round" />
                <path d="M22 96h312l-34 316a18 18 0 0 1-18 16H74a18 18 0 0 1-18-16z" fill="#fff" />
                <g clipPath="url(#leak-bucket)">
                  <g data-refill><g data-level>
                    <rect x="0" y="150" width="356" height="520" fill="#f0ae00" />
                    {[...COINS, ...COINS.map((c) => ({ x: c.x, y: c.y + 231 }))].map((c, i) => (
                      <g key={i} transform={`translate(${c.x} ${c.y})`}>
                        <circle r="17" fill="#ffd21f" stroke="#c98a00" strokeWidth="2.500" />
                        <path d="M4.500-5.500C1-9-6-6.500-4.500-2.500S6 1.500 4.500 5-3 8.500-5.500 5M0-10v20" fill="none" stroke="#a86f00" strokeWidth="2.400" strokeLinecap="round" />
                      </g>
                    ))}
                  </g></g>
                </g>
                <path d="M22 96h312l-34 316a18 18 0 0 1-18 16H74a18 18 0 0 1-18-16z" fill="none" stroke="#07100b" strokeWidth="13" strokeLinejoin="round" />
                <rect x="4" y="80" width="348" height="30" rx="15" fill="#07100b" />
                {HOLES.map((h, i) => (
                  <g key={i}>
                    <circle data-hole cx={h.x} cy={h.y} r="21" fill="#07100b" />
                    <g data-plug>
                      <circle cx={h.x} cy={h.y} r="27" fill="#19e36b" stroke="#07100b" strokeWidth="6" />
                      <path d={`M${h.x - 10} ${h.y}l7 8 14-15`} fill="none" stroke="#07100b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                ))}
                {Array.from({ length: 15 }, (_, i) => (
                  <g key={i} data-drop style={{ visibility: "hidden" }}>
                    <circle r="14" fill="#ffd21f" stroke="#c98a00" strokeWidth="2.500" />
                    <path d="M0-7v14" stroke="#a86f00" strokeWidth="3" strokeLinecap="round" />
                  </g>
                ))}
              </svg>
              {t.holes.map((h, i) => (
                <span key={h} data-bucket-tag className={cn("absolute whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink opacity-0 shadow-lg", ["-left-[6%] top-[31%] -rotate-6 lg:-left-[14%]", "-right-[6%] top-[42%] rotate-6 lg:-right-[16%]", "bottom-[12%] left-[30%] -rotate-3"][i])}>{h}</span>
              ))}
              <span data-fixed className="absolute left-1/2 top-[46%] inline-flex -translate-x-1/2 -rotate-6 items-center gap-2 whitespace-nowrap rounded-full bg-[#5b3df5] px-6 py-3 text-lg font-semibold text-white shadow-2xl">
                <Glyph name="bolt" className="size-5" />
                {t.fixed}
              </span>
            </div>
          </div>

          <ul className="space-y-8 lg:space-y-[16svh] lg:pb-[10svh] lg:pt-[6svh]">
            {copy.items.map((p, i) => (
              <li key={p.n} data-card className={cn("rounded-[2rem] p-7 shadow-[0_40px_80px_-40px_rgb(7_16_11/0.7)] sm:rounded-[2.500rem] sm:p-10", tones[i])}>
                <div className="flex min-h-40 flex-col justify-center sm:min-h-48">{scenes[i]}</div>
                <p className="mt-8 text-[clamp(3.6rem,9vw,7rem)] font-semibold leading-[0.85] tracking-[-0.06em] tabular-nums">{p.n}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{p.t}</h3>
                <p className={cn("mt-3 text-lg leading-relaxed", i === 1 ? "text-ink/80" : "text-white/85")}>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <p data-footer data-on-red className="mt-14 max-w-4xl text-balance text-[clamp(1.700rem,3.800vw,3.200rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
          {copy.footer}
        </p>
      </div>
    </section>
  );
}
