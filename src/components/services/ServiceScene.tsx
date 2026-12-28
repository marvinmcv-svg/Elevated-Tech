"use client";

import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/content/services";
import { cn } from "@/lib/ui";
import { getGsap } from "@/lib/motion";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useScene } from "./useScene";

/**
 * One motion graphic per service, built from our own work: live client sites, El Camba and real app screens.
 * Every scene is sized in container units (cqw/cqh), so the same scene fits a small card, a full-height
 * panel or a page hero. Colours come from content/service-colors.ts through --sv, --sv-fg and --sv-pop.
 */

const INK = "#0a0f0c";
const T = {
  es: {
    chat: ["¿Tienen mesa para 4 hoy?", "¡Sí! 20:00 o 21:30. ¿Cuál te guardo?", "20:00 porfa", "Listo, mesa para 4 a las 20:00."],
    nodes: ["Mensaje", "IA", "CRM", "Reporte"],
    push: "Tu paseo empieza en 5 min",
    book: "Reservar",
    hello: "Hola.",
    prompt: "El Camba, cinco oficios, fondo de color",
    generate: "Crear",
    post: "tunegocio",
  },
  en: {
    chat: ["Table for 4 tonight?", "Yes! 8:00 or 9:30. Which one?", "8:00 please", "Done, table for 4 at 8:00."],
    nodes: ["Message", "AI", "CRM", "Report"],
    push: "Your walk starts in 5 min",
    book: "Book now",
    hello: "Hello.",
    prompt: "El Camba, five jobs, bold backdrops",
    generate: "Create",
    post: "yourbusiness",
  },
} as const;
type SceneProps = { locale: Locale; eager?: boolean };

/** `bleed`: let the art spill past the stage (the coloured card or panel around it does the clipping). */
const Stage = ({ children, innerRef, bleed = false }: { children: React.ReactNode; innerRef: React.Ref<HTMLDivElement>; bleed?: boolean }) => (
  <div ref={innerRef} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 select-none [container-type:size]", !bleed && "overflow-hidden")}>
    {children}
  </div>
);

const Cursor = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("drop-shadow-[0_3px_4px_rgb(0_0_0/0.35)]", className)}>
    <path d="M4 2.5 20.5 11l-7.2 2.1L9.8 20z" fill={INK} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/* ───────────────────────── Web: one browser, four real client sites ───────────────────────── */
const SITES = ["pollos-kiky", "bubble-tea-house", "flow", "burger-match"];
const LOOP = [...SITES, SITES[0]];

function Web({ eager }: SceneProps) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const desk = q("[data-d]");
    const phone = q("[data-p]");
    const url = q("[data-u]");
    tl.set([...desk.slice(1), ...phone.slice(1)], { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" }, 0);
    for (let i = 1; i < LOOP.length; i++) {
      const at = i * 2.6 - 1.2;
      tl.to(q("[data-cur]"), { xPercent: -18, yPercent: -14, duration: 0.7, ease: "power3.inOut" }, at - 0.75)
        .to(q("[data-cur] svg"), { scale: 0.78, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1 }, at - 0.05)
        .to(desk[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" }, at)
        .fromTo(desk[i].firstElementChild, { yPercent: 14, scale: 1.12 }, { yPercent: 0, scale: 1, duration: 1.2 }, at)
        .to(phone[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" }, at + 0.16)
        .set(url, { autoAlpha: 0 }, at + 0.5)
        .set(url[i], { autoAlpha: 1 }, at + 0.5)
        .to(q("[data-cur]"), { xPercent: 0, yPercent: 0, duration: 1, ease: "power3.inOut" }, at + 0.7);
    }
    tl.to(q("[data-back]"), { rotation: (i) => (i ? 9 : -9), duration: tl.duration() / 2, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0);
    tl.to(q("[data-phone]"), { yPercent: -4, duration: tl.duration() / 4, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0);
  });
  return (
    <Stage innerRef={ref} bleed>
      <div className="absolute left-1/2 top-1/2 aspect-[16/10.6] w-[min(80cqw,116cqh)] -translate-x-1/2 -translate-y-1/2">
        <div data-back className="absolute inset-0 rotate-[-6deg] rounded-[2.4cqw] bg-[#ffd21f]" />
        <div data-back className="absolute inset-0 rotate-[5deg] rounded-[2.4cqw] bg-[#5b3df5]" />
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.8cqw] bg-white shadow-[0_2.5cqw_6cqw_-2cqw_rgb(0_0_0/0.55)]">
          <div className="flex h-[8%] min-h-5 shrink-0 items-center gap-1.5 bg-white px-3">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
            <span className="relative ml-2 h-3.5 flex-1 text-[10px] font-medium leading-[14px] text-ink">
              {LOOP.map((k, i) => (
                <span key={i} data-u className={cn("absolute inset-0 truncate", i > 0 && "invisible")}>{k}</span>
              ))}
            </span>
          </div>
          <div className="relative flex-1">
            {LOOP.map((k, i) => (
              <div key={i} data-d className={cn("absolute inset-0 overflow-hidden", i > 0 && "invisible")}>
                <Image src={`/projects/${k}.webp`} alt="" fill priority={eager && !i} sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
        <div data-phone className="absolute -bottom-[9%] -right-[5%] aspect-[390/800] w-[23%] rounded-[2.2cqw] bg-[#0a0f0c] p-[0.7cqw] shadow-[0_2cqw_5cqw_-1cqw_rgb(0_0_0/0.6)]">
          <div className="relative size-full overflow-hidden rounded-[1.7cqw]">
            {LOOP.map((k, i) => (
              <div key={i} data-p className={cn("absolute inset-0", i > 0 && "invisible")}>
                <Image src={`/projects/${k}-m.webp`} alt="" fill sizes="180px" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
        <div data-cur className="absolute inset-0">
          <Cursor className="absolute left-[62%] top-[78%] w-[max(1.25rem,4cqw)]" />
        </div>
      </div>
    </Stage>
  );
}

/* ───────────────────────── AI: the receptionist answers and books ───────────────────────── */
function Ai({ locale }: SceneProps) {
  const chat = T[locale].chat;
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const m = q("[data-m]");
    tl.set(m, { autoAlpha: 0, scale: 0.7, y: 14 }, 0).set(q("[data-typing]"), { autoAlpha: 0 }, 0);
    let at = 0.3;
    m.forEach((el, i) => {
      if (i % 2) {
        const dots = q("[data-typing]")[(i - 1) / 2];
        tl.set(dots, { autoAlpha: 1 }, at)
          .fromTo(dots.children, { y: 0 }, { y: -4, duration: 0.18, stagger: 0.09, yoyo: true, repeat: 3, ease: "sine.inOut" }, at)
          .set(dots, { autoAlpha: 0 }, at + 0.85);
        at += 0.85;
      }
      tl.to(el, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6 }, at);
      if (i % 2) tl.to(q("[data-disc]"), { scale: 1.08, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 }, at);
      at += 1.15;
    });
    tl.to(m, { autoAlpha: 0, y: -14, duration: 0.4, stagger: 0.05, ease: "power2.in" }, at + 1.6);
    const half = tl.duration() / 4;
    tl.fromTo(q("[data-bot]"), { yPercent: 0, rotation: -1.5 }, { yPercent: -2, rotation: 1.5, duration: half, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0);
  });
  return (
    <Stage innerRef={ref}>
      <div data-disc className="absolute bottom-[-16cqh] left-0 aspect-square w-[52cqw] rounded-full bg-[#ff4f9a]" />
      <div data-disc className="absolute bottom-[-12cqh] left-[7cqw] aspect-square w-[38cqw] rounded-full bg-[#ffd21f]" />
      <div data-bot className="absolute -bottom-[min(46cqh,35cqw)] left-[calc(26cqw-min(71cqh,54cqw))] aspect-square w-[min(142cqh,108cqw)] origin-bottom">
        <Image src="/robot/el-camba-1.webp" alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain" />
      </div>
      <div className="absolute inset-y-[6cqh] right-[4cqw] flex w-[56cqw] flex-col justify-center gap-[2.6cqh] text-[clamp(12px,2.9cqw,19px)] font-medium leading-snug">
        {chat.map((c, i) => (
          <div key={i} className={cn("relative", i % 2 ? "self-start" : "self-end")}>
            {i % 2 === 1 && (
              <span data-typing className="invisible absolute bottom-0 left-0 flex gap-1 rounded-full bg-[#ffd21f] px-4 py-3">
                {[0, 1, 2].map((d) => <i key={d} className="size-1.5 rounded-full bg-ink" />)}
              </span>
            )}
            <p
              data-m
              className={cn(
                "rounded-[1.4em] px-[1.1em] py-[0.65em] shadow-[0_1.2cqw_3cqw_-1.2cqw_rgb(0_0_0/0.5)]",
                i % 2 ? "origin-bottom-left rounded-bl-[0.3em] bg-[#ffd21f] text-ink" : "origin-bottom-right rounded-br-[0.3em] bg-white text-ink",
              )}
            >
              {c}
            </p>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ───────────────────────── Automation: messages travel, each stop does its job ───────────────────────── */
const TRACK = "M70 78 H250 a62 62 0 0 1 0 124 H110 a62 62 0 0 0 0 124 H290";
const STOPS = [
  { x: 70, y: 78, c: "#19e36b", at: 0 },
  { x: 250, y: 78, c: "#5b3df5", at: 0.23 },
  { x: 110, y: 202, c: "#ffffff", at: 0.63 },
  { x: 290, y: 326, c: "#ffd21f", at: 1 },
];
const STOP_ICONS = [
  <path key="0" d="M-15-11h30v20H-3l-8 8v-8h-4z" />,
  <path key="1" d="M0-18c2 11 7 16 18 18C7 2 2 7 0 18-2 7-7 2-18 0-7-2-2-7 0-18z" />,
  <g key="2"><circle r="6.5" cy="-7" /><path d="M-14 15c0-9 6-13 14-13s14 4 14 13z" /></g>,
  <path key="3" d="M-15 14V0h7v14zM-3.5 14v-26h7v26zM8 14V-7h7v21z" />,
];

function Automation({ locale }: SceneProps) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const { gsap } = getGsap();
    gsap.registerPlugin(MotionPathPlugin);
    const packets = q("[data-packet]");
    const stops = q("[data-stop]");
    const run = 3.6;
    tl.fromTo(q("[data-dash]"), { strokeDashoffset: 0 }, { strokeDashoffset: -240, duration: run + 3, ease: "none" }, 0);
    packets.forEach((p, i) => {
      const start = i * 1;
      tl.fromTo(p, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.3 }, start);
      tl.to(p, { motionPath: { path: TRACK, start: 0, end: 1 }, duration: run, ease: "none", immediateRender: false }, start);
      tl.to(p, { scale: 0, duration: 0.25, ease: "power2.in" }, start + run - 0.15);
      STOPS.forEach((s, k) => {
        tl.to(stops[k], { scale: 1.16, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, Math.max(0, start + s.at * run - 0.08));
      });
    });
  });
  return (
    <Stage innerRef={ref}>
      <svg viewBox="0 0 360 404" className="absolute left-1/2 top-1/2 h-[96cqh] w-[96cqw] -translate-x-1/2 -translate-y-1/2" fill="none">
        <path d={TRACK} stroke="#0a0f0c" strokeWidth="26" strokeLinecap="round" />
        <path data-dash d={TRACK} stroke="#ff7a1a" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 11" />
        {[0, 1, 2].map((i) => (
          <g key={i} data-packet transform={`translate(${[165, 306, 200][i]} ${[78, 122, 326][i]})`}>
            <rect x="-15" y="-11" width="30" height="22" rx="6" fill={["#ff4f9a", "#2cc8ff", "#ffffff"][i]} />
            <path d="m-10-6 10 8 10-8" stroke="#0a0f0c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        {STOPS.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y})`}>
            <g data-stop>
              <circle r="38" fill={s.c} />
              <g fill={i === 1 ? "#ffffff" : INK}>{STOP_ICONS[i]}</g>
            </g>
            <text y="60" textAnchor="middle" fill={INK} fontSize="17" fontWeight="700" style={{ letterSpacing: "-0.02em" }}>{T[locale].nodes[i]}</text>
          </g>
        ))}
      </svg>
    </Stage>
  );
}

/* ───────────────────────── Apps: three real apps take turns up front ───────────────────────── */
const APPS = ["fuerzaflow", "firu-walk", "bloom"];
const SLOTS = [
  { xPercent: -76, yPercent: 7, rotation: -11, scale: 0.84 },
  { xPercent: 0, yPercent: 0, rotation: 0, scale: 1 },
  { xPercent: 76, yPercent: 7, rotation: 11, scale: 0.84 },
];

function Apps({ locale }: SceneProps) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const ph = q("[data-ph]");
    const push = q("[data-push]");
    ph.forEach((p, i) => tl.set(p, { x: 0, y: 0, ...SLOTS[i], zIndex: i === 1 ? 3 : 1 }, 0));
    tl.set(push, { autoAlpha: 0, yPercent: -80, scale: 0.9 }, 0);
    for (let step = 1; step <= 3; step++) {
      const at = step * 2.4 - 1.1;
      tl.to(push, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.6 }, at - 1.3).to(push, { autoAlpha: 0, yPercent: -60, scale: 0.9, duration: 0.3, ease: "power2.in" }, at - 0.15);
      ph.forEach((p, i) => {
        const slot = (i + 3 - (step % 3)) % 3;
        const behind = slot === 2;
        tl.to(p, { ...SLOTS[slot], duration: 1, ease: "expo.inOut" }, at);
        if (behind) tl.to(p, { scale: 0.7, duration: 0.5, ease: "power2.in" }, at).to(p, { scale: SLOTS[2].scale, duration: 0.5 }, at + 0.5);
        tl.set(p, { zIndex: slot === 1 ? 3 : behind ? 0 : 1 }, at + 0.42);
      });
    }
    tl.to({}, { duration: 0.2 });
  });
  return (
    <Stage innerRef={ref}>
      <div className="absolute left-1/2 top-1/2 aspect-square w-[min(92cqw,97cqh)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1557ff]" />
      <div className="absolute left-1/2 top-1/2 aspect-square w-[min(62cqw,66cqh)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd21f]" />
      <div className="absolute left-1/2 top-[10cqh] w-[min(36cqw,40cqh)] -translate-x-1/2">
        {APPS.map((k, i) => (
          <div
            key={k}
            data-ph
            className={cn("aspect-[390/800] w-full rounded-[min(4.5cqw,5cqh)] bg-[#0a0f0c] p-[min(0.9cqw,1cqh)] shadow-[0_2cqh_5cqh_-1cqh_rgb(0_0_0/0.55)]", i ? "absolute inset-0" : "relative")}
            style={{
              transform: `translate(${SLOTS[i].xPercent}%, ${SLOTS[i].yPercent}%) rotate(${SLOTS[i].rotation}deg) scale(${SLOTS[i].scale})`,
              zIndex: i === 1 ? 3 : 1,
            }}
          >
            <div className="relative size-full overflow-hidden rounded-[min(3.700cqw,4.100cqh)] bg-white">
              <Image src={`/projects/${k}-m.webp`} alt="" fill sizes="280px" className="object-cover object-top" />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-[5cqh] z-10 flex justify-center">
        <p data-push className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white py-2 pl-2 pr-4 text-[clamp(11px,2.4cqw,16px)] font-semibold text-ink shadow-[0_1.5cqh_4cqh_-1cqh_rgb(0_0_0/0.5)]">
          <span className="grid size-6 place-items-center rounded-full bg-[#19e36b]">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 4 4L19 7" /></svg>
          </span>
          {T[locale].push}
        </p>
      </div>
    </Stage>
  );
}

/* ───────────────────────── Systems: four loose tools snap into one ───────────────────────── */
const TILES = [
  { n: "CRM", bg: "#ffd21f", from: { xPercent: -34, yPercent: -20, rotation: -14 } },
  { n: "ERP", bg: "#19e36b", from: { xPercent: 36, yPercent: -26, rotation: 11 } },
  { n: "SIS", bg: "#ff6aa9", from: { xPercent: -40, yPercent: 24, rotation: 9 } },
  { n: "POS", bg: "#ffffff", from: { xPercent: 30, yPercent: 30, rotation: -12 } },
];

function Systems() {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const tiles = q("[data-tile]");
    tiles.forEach((t, i) => {
      tl.set(t, { ...TILES[i].from, scale: 0.86 }, 0);
      tl.to(t, { yPercent: TILES[i].from.yPercent + (i % 2 ? 6 : -6), duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0);
      tl.to(t, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 0.7, ease: "expo.in" }, 1.4 + i * 0.09);
      tl.to(t, { ...TILES[i].from, scale: 0.86, duration: 1, ease: "expo.inOut" }, 6);
    });
    tl.to(q("[data-block]"), { scale: 1.05, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, 2.36);
    tl.fromTo(q("[data-bar]"), { scaleY: 0.2 }, { scaleY: 1, stagger: 0.07 }, 2.5);
    tl.fromTo(q("[data-face]"), { scale: 0 }, { scale: 1, stagger: 0.08 }, 2.5);
    tl.fromTo(q("[data-tick]"), { strokeDashoffset: 24 }, { strokeDashoffset: 0, stagger: 0.2, duration: 0.5 }, 2.6);
    tl.fromTo(q("[data-line]"), { scaleX: 0 }, { scaleX: 1, stagger: 0.12 }, 2.6);
    tl.to(q("[data-bar]"), { scaleY: 0.2, stagger: 0.03, duration: 0.5 }, 6);
  });
  const face = ["#ff4f9a", "#1557ff", "#0a0f0c"];
  return (
    <Stage innerRef={ref}>
      <div data-block className="absolute left-1/2 top-1/2 grid aspect-square w-[min(66cqw,76cqh)] -translate-x-1/2 -translate-y-1/2 grid-cols-2 overflow-visible">
        {TILES.map((t, i) => (
          <div
            key={t.n}
            data-tile
            style={{ background: t.bg }}
            className={cn(
              "flex flex-col justify-between p-[min(3.500cqw,4cqh)] text-ink",
              ["rounded-tl-[min(5cqw,6cqh)]", "rounded-tr-[min(5cqw,6cqh)]", "rounded-bl-[min(5cqw,6cqh)]", "rounded-br-[min(5cqw,6cqh)]"][i],
            )}
          >
            <span className="text-[min(9cqw,10cqh)] font-bold leading-none tracking-[-0.05em]">{t.n}</span>
            {i === 0 && (
              <span className="flex">
                {face.map((c) => (
                  <svg key={c} data-face viewBox="0 0 40 40" className="-mr-[12%] w-[38%]">
                    <circle cx="20" cy="20" r="19" fill={c} stroke="#ffd21f" strokeWidth="2.5" />
                    <circle cx="20" cy="16" r="6.5" fill="#fff" />
                    <path d="M8 33c1-8 6-11 12-11s11 3 12 11c-3 3-8 5-12 5s-9-2-12-5z" fill="#fff" />
                  </svg>
                ))}
              </span>
            )}
            {i === 1 && (
              <span className="flex h-[42%] items-end gap-[7%]">
                {[45, 70, 58, 100].map((h, k) => (
                  <i key={k} data-bar className="block flex-1 origin-bottom rounded-t-[0.6cqw] bg-ink" style={{ height: `${h}%` }} />
                ))}
              </span>
            )}
            {i === 2 && (
              <span className="grid gap-[1.200cqh]">
                {[0, 1].map((k) => (
                  <span key={k} className="flex items-center gap-[8%]">
                    <svg viewBox="0 0 24 24" className="w-[22%]"><rect width="24" height="24" rx="7" fill={INK} /><path data-tick d="m6 12.5 4 4 8-9" fill="none" stroke="#ff6aa9" strokeWidth="3" strokeDasharray="24" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <i data-line className="block h-[min(1.600cqw,1.800cqh)] flex-1 origin-left rounded-full bg-ink" style={{ maxWidth: k ? "45%" : "64%" }} />
                  </span>
                ))}
              </span>
            )}
            {i === 3 && (
              <span className="flex items-end justify-between">
                <span className="whitespace-nowrap text-[min(5.6cqw,6.4cqh)] font-bold leading-none tracking-[-0.05em]">Bs 86</span>
                <span className="grid h-[min(8cqw,9cqh)] w-[34%] place-items-center rounded-full bg-[#d81f30]">
                  <svg viewBox="0 0 24 24" className="w-1/2" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path data-tick d="m6 12.5 4 4 8-9" strokeDasharray="24" /></svg>
                </span>
              </span>
            )}
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ───────────────────────── UX: a wireframe turns into a brand, one swatch at a time ───────────────────────── */
const LOOKS = [
  { page: "#ffffff", shape: "transparent", text: INK, cta: "transparent", ctaText: INK, line: true },
  { page: "#d81f30", shape: "#ffd21f", text: "#ffffff", cta: "#ffffff", ctaText: "#d81f30", line: false },
  { page: "#0a0f0c", shape: "#2cc8ff", text: "#ffffff", cta: "#19e36b", ctaText: INK, line: false },
  { page: "#ff6aa9", shape: "#5b3df5", text: INK, cta: INK, ctaText: "#ffffff", line: false },
];
const SWATCHES = [["#d81f30", "#ffd21f"], ["#0a0f0c", "#2cc8ff"], ["#ff6aa9", "#5b3df5"]];

function Ux({ locale }: SceneProps) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const looks = q("[data-look]");
    const sw = q("[data-sw]");
    const hidden = "circle(0% at 108% 50%)";
    tl.set(looks, { clipPath: (i) => (i ? hidden : "circle(160% at 108% 50%)"), autoAlpha: 1 }, 0);
    for (let i = 1; i <= 4; i++) {
      const at = i * 2 - 0.9;
      const target = i <= 3 ? sw[i - 1] : null;
      tl.to(q("[data-cur]"), { yPercent: i <= 3 ? (i - 1) * 100 : 40, xPercent: i <= 3 ? 0 : 90, duration: 0.7, ease: "power3.inOut" }, at - 0.75);
      if (target) tl.to(target, { scale: 0.82, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1 }, at - 0.04);
      const y = i <= 3 ? [18, 50, 82][i - 1] : 50;
      tl.fromTo(looks[i], { clipPath: `circle(0% at 108% ${y}%)` }, { clipPath: `circle(160% at 108% ${y}%)`, duration: 1.1, ease: "power3.inOut" }, at);
      tl.fromTo(looks[i].querySelector("[data-shape]"), { rotation: -40, scale: 0.7 }, { rotation: 0, scale: 1, duration: 1.2 }, at + 0.2);
    }
    tl.to({}, { duration: 0.5 });
  });
  const all = [...LOOKS, LOOKS[0]];
  return (
    <Stage innerRef={ref}>
      <div className="absolute left-1/2 top-1/2 flex h-[82cqh] -translate-x-1/2 -translate-y-1/2 items-center gap-[4cqw]">
        <div className="relative aspect-[3/4] h-[min(82cqh,84cqw)] -rotate-3 overflow-hidden rounded-[min(5cqw,5cqh)] bg-white shadow-[0_2.500cqh_6cqh_-2cqh_rgb(0_0_0/0.5)]">
          {all.map((l, i) => (
            <div key={i} data-look className={cn("absolute inset-0 flex flex-col justify-between p-[8%]", i === 4 && "invisible")} style={{ background: l.page, color: l.text }}>
              <svg data-shape viewBox="0 0 100 100" className="absolute -right-[16%] top-[4%] w-[88%]" fill={l.shape} stroke={l.line ? INK : "none"} strokeWidth="1.2" strokeDasharray="4 3">
                <path d="M50 2c9 0 12 11 20 14s18-2 24 5-1 17 2 25 10 10 2 18-8 16-16 20-16-1-24 6-14 9-22 4-7-14-15-18-15-1-19-9 4-14 3-22-8-15-3-23 15-5 22-10S41 2 50 2z" />
              </svg>
              <span className="relative flex items-center justify-between">
                <i className="block size-[min(6cqw,6cqh)] rounded-full border-2 border-current" style={l.line ? { borderStyle: "dashed" } : { background: "currentColor" }} />
                <svg viewBox="0 0 24 24" className="w-[min(7cqw,7cqh)]" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M3 8h18M9 16h12" /></svg>
              </span>
              <span className="relative">
                <span className={cn("block text-[min(17cqw,18cqh)] font-bold leading-[0.9] tracking-[-0.06em]", l.line && "text-transparent [-webkit-text-stroke:1.5px_#0a0f0c]")}>{T[locale].hello}</span>
                <span className="mt-[7%] inline-block rounded-full border-2 px-[1.100em] py-[0.500em] text-[min(4.500cqw,5cqh)] font-semibold leading-none" style={{ background: l.cta, color: l.ctaText, borderColor: l.line ? INK : l.cta, borderStyle: l.line ? "dashed" : "solid" }}>
                  {T[locale].book}
                </span>
              </span>
            </div>
          ))}
        </div>
        <div className="relative grid h-[64cqh] content-between">
          {SWATCHES.map(([a, b]) => (
            <svg key={a} data-sw viewBox="0 0 40 40" className="w-[min(14cqw,16cqh)]">
              <circle cx="20" cy="20" r="20" fill="#fff" />
              <path d="M20 4a16 16 0 0 0 0 32z" fill={a} />
              <path d="M20 4a16 16 0 0 1 0 32z" fill={b} />
            </svg>
          ))}
          <div data-cur className="absolute inset-x-0 top-0 h-[24cqh]">
            <Cursor className="absolute left-[62%] top-[min(8cqw,9cqh)] w-[max(1.250rem,min(9cqw,9cqh))]" />
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────────────────── Content: one prompt deals five pictures ───────────────────────── */
const DECK = ["#ffd21f", "#5b3df5", "#19e36b", "#ff7a1a", "#2cc8ff"];
const fan = (i: number) => ({ xPercent: (i - 2) * 64, yPercent: Math.abs(i - 2) ** 2 * 4, rotation: (i - 2) * 6 });
const stack = (i: number) => ({ xPercent: 0, yPercent: 4, rotation: (i - 2) * 4, scale: 0.78 });

function Content({ locale }: SceneProps) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const cards = q("[data-card]");
    const n = T[locale].prompt.length;
    tl.set(cards, { x: 0, y: 0, ...stack(0), rotation: (i: number) => stack(i).rotation }, 0);
    tl.fromTo(q("[data-type]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: n * 0.035, ease: `steps(${n})` }, 0.2);
    tl.to(q("[data-go]"), { scale: 0.88, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1 }, 1.75);
    cards.forEach((c, i) => {
      tl.to(c, { ...fan(i), scale: 1, duration: 1.1 }, 1.95 + i * 0.09);
      tl.to(c, { yPercent: fan(i).yPercent - 12, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1 }, 3.5 + i * 0.16);
      tl.to(c, { ...stack(i), duration: 0.7, ease: "expo.inOut" }, 6.2 + (4 - i) * 0.05);
    });
  });
  return (
    <Stage innerRef={ref}>
      <div className="absolute left-1/2 top-[calc(40cqh-min(16.7cqw,28cqh))] w-[min(25cqw,42cqh)] -translate-x-1/2">
        {DECK.map((bg, i) => {
          const f = fan(i);
          return (
            <div
              key={bg}
              data-card
              className={cn("aspect-[3/4] w-full overflow-hidden rounded-[min(2.400cqw,4cqh)] shadow-[0_2cqh_5cqh_-1.500cqh_rgb(0_0_0/0.6)]", i ? "absolute inset-0" : "relative")}
              style={{ background: bg, transform: `translate(${f.xPercent}%, ${f.yPercent}%) rotate(${f.rotation}deg)` }}
            >
              <Image src={`/robot/el-camba-${i}.webp`} alt="" width={600} height={600} sizes="420px" className="absolute left-1/2 top-[6%] w-[215%] max-w-none -translate-x-1/2" />
            </div>
          );
        })}
      </div>
      <div className="absolute inset-x-0 top-[calc(50cqh+min(16.7cqw,28cqh))] z-10 flex justify-center">
        <div className="flex max-w-[92cqw] items-center gap-3 rounded-full bg-white p-1.5 pl-5 text-[clamp(12px,2.500cqw,17px)] font-medium text-ink shadow-[0_1.500cqh_4cqh_-1cqh_rgb(0_0_0/0.5)]">
          <span data-type className="min-w-0 truncate">{T[locale].prompt}</span>
          <span data-go className="shrink-0 rounded-full bg-ink px-4 py-2 font-semibold text-white">{T[locale].generate}</span>
        </div>
      </div>
    </Stage>
  );
}

/* ───────────────────────── Social: one post, and the people it reaches ───────────────────────── */
const CROWD = [
  [9, 24, "#ffd21f"], [23, 70, "#ff4f9a"], [5, 58, "#5b3df5"], [25, 13, "#19e36b"], [77, 12, "#ff7a1a"],
  [93, 30, "#5b3df5"], [79, 76, "#19e36b"], [95, 66, "#ffd21f"], [13, 92, "#ff7a1a"], [90, 93, "#ff4f9a"],
] as const;

function Social({ locale }: SceneProps) {
  const ref = useScene<HTMLDivElement>((tl, q) => {
    const people = q("[data-who]");
    const hearts = q("[data-heart]");
    tl.set(people, { scale: 0 }, 0).set(hearts, { autoAlpha: 0 }, 0);
    [0.4, 2.2, 4].forEach((at, w) => {
      tl.to(q("[data-post]"), { scale: 1.05, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, at);
      tl.fromTo(q("[data-ring]")[w], { scale: 0.3, autoAlpha: 1 }, { scale: 2.5, autoAlpha: 0, duration: 2.2, ease: "power2.out" }, at);
      tl.fromTo(hearts[w], { autoAlpha: 1, y: 0, yPercent: 0, scale: 0.4, rotation: -14 }, { yPercent: -300, scale: 1, rotation: 12, duration: 1.7, ease: "power2.out", immediateRender: false }, at).to(hearts[w], { autoAlpha: 0, duration: 0.4 }, at + 1.3);
      tl.to(people.slice(w * 4, w * 4 + 4), { scale: 1, stagger: 0.09, duration: 0.7 }, at + 0.35);
    });
    tl.to(people, { yPercent: -14, duration: 0.4, ease: "sine.inOut", stagger: 0.05, yoyo: true, repeat: 1 }, 5.6);
    tl.to(people, { scale: 0, duration: 0.4, ease: "power2.in", stagger: 0.03 }, 7.2);
  });
  return (
    <Stage innerRef={ref} bleed>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          data-ring
          className="absolute left-1/2 top-1/2 -ml-[min(30cqw,42cqh)] -mt-[min(30cqw,42cqh)] aspect-square w-[min(60cqw,84cqh)] rounded-full border-[min(2.600cqw,3.600cqh)] border-white"
          style={{ transform: `scale(${1 + i * 0.42})`, opacity: 0.75 - i * 0.22 }}
        />
      ))}
      {CROWD.map(([x, y, c], i) => (
        <svg key={i} data-who viewBox="0 0 40 40" className="absolute w-[min(10cqw,16cqh)]" style={{ left: `calc(${x}cqw - min(5cqw,8cqh))`, top: `calc(${y}cqh - min(5cqw,8cqh))` }}>
          <circle cx="20" cy="20" r="20" fill={c} />
          <circle cx="20" cy="16" r="6.5" fill={INK} />
          <path d="M8 33c1-8 6-11 12-11s11 3 12 11c-3 4-8 6-12 6s-9-2-12-6z" fill={INK} />
        </svg>
      ))}
      <div data-post className="absolute left-1/2 top-1/2 -ml-[min(19cqw,30cqh)] -mt-[min(26cqw,41cqh)] w-[min(38cqw,60cqh)]">
        <div className="overflow-hidden rounded-[min(3cqw,4.500cqh)] bg-white p-[min(1.600cqw,2.400cqh)] shadow-[0_2.500cqh_6cqh_-2cqh_rgb(0_0_0/0.55)]">
          <span className="flex items-center gap-[4%] pb-[4%] text-[clamp(10px,min(2.600cqw,4cqh),18px)] font-semibold leading-none text-ink">
            <i className="block aspect-square w-[12%] rounded-full bg-[#ff4f9a]" />
            {T[locale].post}
          </span>
          <span className="relative block aspect-square overflow-hidden rounded-[min(1.800cqw,2.600cqh)] bg-[#ff4f9a]">
            <Image src="/projects/bubble-tea-house-m.webp" alt="" fill sizes="300px" className="object-cover object-[50%_18%]" />
          </span>
          <span className="flex gap-[5%] pt-[4.5%]">
            <svg viewBox="0 0 24 24" className="w-[11%]" fill="#d81f30"><path d="M12 21S3 15 3 8.500A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.500C21 15 12 21 12 21z" /></svg>
            <svg viewBox="0 0 24 24" className="w-[11%]" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round"><path d="M20.5 11.500a8 8 0 0 1-11.7 7.100L4 20l1.4-4.600a8 8 0 1 1 15.1-3.900z" /></svg>
            <svg viewBox="0 0 24 24" className="w-[11%]" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" /></svg>
          </span>
        </div>
      </div>
      {["#d81f30", "#ff4f9a", "#ffffff"].map((c, i) => (
        <svg key={c} data-heart viewBox="0 0 24 24" className="absolute top-[64cqh] w-[min(10cqw,15cqh)]" style={{ left: `${[66, 27, 70][i]}cqw`, transform: `translateY(${[-34, -20, -4][i]}cqh)` }} fill={c}>
          <path d="M12 21S3 15 3 8.500A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.500C21 15 12 21 12 21z" />
        </svg>
      ))}
    </Stage>
  );
}

const SCENES: Record<Service["key"], (p: SceneProps) => React.ReactNode> = {
  web: Web,
  ai: Ai,
  automation: Automation,
  apps: Apps,
  systems: Systems,
  ux: Ux,
  content: Content,
  social: Social,
};

export function ServiceScene({ kind, ...props }: SceneProps & { kind: Service["key"] }) {
  const Scene = SCENES[kind];
  return <Scene {...props} />;
}
