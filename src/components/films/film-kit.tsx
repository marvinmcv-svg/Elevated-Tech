"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { events, track } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/ui";
import { Pause, Play } from "@/components/ui/Icons";

/**
 * Live "films": HyperFrames-style compositions rendered in the page instead of as video.
 * A scene is copy (eyebrow, title, sub) + a visual drawn on a fixed 600×600 board.
 * The stage is a fixed canvas (1280×720 landscape, 720×1040 portrait on phones) scaled to fit,
 * so everything stays pixel-consistent at any width. Time drives the visuals through
 * <A at={…}> (appear at a time) and useT() (current scene time, for counters and typing).
 */

export type L = { es: string; en: string };
export type Scene = {
  chapter: L;
  eyebrow: L;
  title: L;
  sub?: L;
  /** Seconds. */
  dur: number;
  /** "warm" paints the eyebrow amber, used for the pain scene. */
  tone?: "warm";
  Visual: React.ComponentType<{ locale: Locale }>;
};
export type FilmScript = { scenes: Scene[]; caption: L };

const TimeCtx = createContext({ t: 0, reduced: false });
/** Current time inside the scene, in seconds. */
export const useT = () => useContext(TimeCtx).t;

/** Appear at `at` seconds: fade + motion via CSS transition (so 15 fps time ticks stay smooth). */
export function A({
  at = 0,
  fx = "up",
  className,
  style,
  children,
}: {
  at?: number;
  fx?: "up" | "down" | "left" | "right" | "scale" | "fade" | "pop";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  const { t, reduced } = useContext(TimeCtx);
  const on = t >= at;
  const from: Record<string, string> = {
    up: "translate3d(0,28px,0)",
    down: "translate3d(0,-28px,0)",
    left: "translate3d(40px,0,0)",
    right: "translate3d(-40px,0,0)",
    scale: "scale(.85)",
    pop: "scale(.6)",
    fade: "none",
  };
  return (
    <div
      className={className}
      style={{
        ...style,
        opacity: on ? 1 : 0,
        transform: on ? (style?.transform ?? "none") : `${from[fx]} ${style?.transform ?? ""}`,
        transition: reduced
          ? "none"
          : `opacity .5s cubic-bezier(.16,1,.3,1), transform ${fx === "pop" ? ".55s cubic-bezier(.34,1.56,.64,1)" : ".8s cubic-bezier(.16,1,.3,1)"}`,
      }}
    >
      {children}
    </div>
  );
}

/** Number that counts from → to between `at` and `at + dur`. */
export function Count({ from = 0, to, at = 0, dur = 1.2, format = (n: number) => String(Math.round(n)) }: { from?: number; to: number; at?: number; dur?: number; format?: (n: number) => string }) {
  const t = useT();
  const k = Math.min(1, Math.max(0, (t - at) / dur));
  const eased = 1 - Math.pow(1 - k, 3);
  return <>{format(from + (to - from) * eased)}</>;
}

/** Text typed out between `at` and `at + dur`. */
export function Type({ text, at = 0, dur = 1.2, caret = true }: { text: string; at?: number; dur?: number; caret?: boolean }) {
  const t = useT();
  const k = Math.min(1, Math.max(0, (t - at) / dur));
  const n = Math.round(text.length * k);
  return (
    <>
      {text.slice(0, n)}
      {caret && k > 0 && k < 1 && <span className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[3px] bg-current" />}
    </>
  );
}

/* ───────────────────────── Shared mockups (board units: px) ───────────────────────── */

export function Phone({ children, className, style, dark = false }: { children?: React.ReactNode; className?: string; style?: React.CSSProperties; dark?: boolean }) {
  return (
    <div className={cn("absolute h-[540px] w-[270px] rounded-[44px] bg-[#111] p-[10px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8),0_0_0_2px_#2a2f2c]", className)} style={style}>
      <div className={cn("relative h-full w-full overflow-hidden rounded-[36px]", dark ? "bg-[#0d1410] text-white" : "bg-white text-[#0a0f0c]")}>
        <div className="absolute left-1/2 top-[10px] z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#111]" />
        {children}
      </div>
    </div>
  );
}

export function Browser({ url, children, className, style }: { url: string; children?: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("absolute overflow-hidden rounded-2xl border border-white/10 bg-[#0f1913] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8)]", className)} style={style}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-full bg-white/5 px-3 py-1 font-mono text-[13px] text-white/50">{url}</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** WhatsApp-style chat header inside a Phone. */
export function ChatHead({ name, sub, color = "#075e54", avatar }: { name: string; sub: string; color?: string; avatar: string }) {
  return (
    <div className="flex items-center gap-3 px-4 pb-3 pt-11 text-white" style={{ background: color }}>
      <span className="grid size-9 place-items-center rounded-full bg-[#19e36b] text-[15px] font-black text-[#0a0f0c]">{avatar}</span>
      <div className="leading-tight">
        <p className="text-[15px] font-bold">{name}</p>
        <p className="text-[12px] opacity-80">{sub}</p>
      </div>
    </div>
  );
}

export function Bubble({ out = false, children, className }: { out?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-[86%] px-3.5 py-2.5 text-[14px] leading-snug shadow-[0_1px_0_rgb(0_0_0/0.08)]",
        out ? "ml-auto rounded-[16px_4px_16px_16px] bg-[#d9fdd3] text-[#0a0f0c]" : "rounded-[4px_16px_16px_16px] bg-white text-[#0a0f0c]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Three bouncing dots, shown between `at` and `until`. */
export function Typing({ at, until }: { at: number; until: number }) {
  const t = useT();
  if (t < at || t >= until) return null;
  return (
    <div className="flex w-fit gap-1 rounded-[4px_16px_16px_16px] bg-white px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span key={i} className="film-dot size-2 rounded-full bg-[#9aa5a0]" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  );
}

/** Small floating label card. */
export function Tag({ children, className, style, tone = "dark" }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; tone?: "dark" | "green" | "red" | "light" }) {
  const tones = {
    dark: "bg-[#0b130e]/95 text-white ring-1 ring-white/10",
    green: "bg-[#19e36b] text-[#0a0f0c]",
    red: "bg-[#ff5b4d] text-white",
    light: "bg-white text-[#0a0f0c]",
  };
  return (
    <div className={cn("absolute rounded-2xl px-4 py-3 text-[15px] font-semibold shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)]", tones[tone], className)} style={style}>
      {children}
    </div>
  );
}

/* ───────────────────────── Player ───────────────────────── */

const LAND = { w: 1280, h: 720 };
const PORT = { w: 720, h: 1040 };

export function FilmStage({
  script,
  locale,
  id,
  labels,
  className,
}: {
  script: FilmScript;
  locale: Locale;
  id: string;
  labels: { play: string; pause: string; chapters: string };
  className?: string;
}) {
  const scenes = script.scenes;
  const total = scenes.reduce((s, x) => s + x.dur, 0);
  const starts = scenes.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + scenes[i - 1].dur], []);

  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const visible = useRef(false);
  const userPaused = useRef(false);
  const tracked = useRef(false);
  const clock = useRef({ last: 0, t: 0 });

  // Fit the canvas.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth;
      const p = w < 640;
      setPortrait(p);
      setScale(w / (p ? PORT.w : LAND.w));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reduced motion: no autoplay, show each chapter's finished state.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setReduced(true);
      setTime(scenes[0].dur - 0.01);
    }
  }, [scenes]);

  // Play while on screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting && !userPaused.current) setPlaying(true);
        if (!e.isIntersecting) setPlaying(false);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    const onVis = () => {
      if (document.hidden) setPlaying(false);
      else if (visible.current && !userPaused.current) setPlaying(true);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);

  // Clock: rAF, but React only hears about it ~15 times a second.
  useEffect(() => {
    if (!playing) return;
    if (!tracked.current) {
      tracked.current = true;
      track(events.filmPlay, { film: id });
    }
    let raf = 0;
    let lastPush = 0;
    clock.current.last = performance.now();
    const tick = (now: number) => {
      const c = clock.current;
      c.t = (c.t + (now - c.last) / 1000) % total;
      c.last = now;
      if (now - lastPush > 66) {
        lastPush = now;
        setTime(c.t);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, total, id]);

  let idx = 0;
  starts.forEach((s, i) => {
    if (time >= s) idx = i;
  });
  const scene = scenes[idx];
  const local = time - starts[idx];

  const jump = (i: number) => {
    const t = reduced ? starts[i] + scenes[i].dur - 0.01 : starts[i];
    clock.current.t = t;
    setTime(t);
    if (!reduced && !userPaused.current) setPlaying(true);
  };
  const toggle = () => {
    userPaused.current = playing;
    setPlaying(!playing);
  };

  const canvas = portrait ? PORT : LAND;
  const Visual = scene.Visual;

  return (
    <figure className={cn("relative", className)}>
      <div
        ref={wrap}
        className="on-dark relative w-full overflow-hidden rounded-[1.75rem] bg-[#07100b] ring-1 ring-white/10"
        style={{ aspectRatio: `${canvas.w} / ${canvas.h}` }}
        role="img"
        aria-label={`${scene.eyebrow[locale]}: ${scene.title[locale]}`}
      >
        {scale > 0 && (
          <div className="absolute left-0 top-0 origin-top-left text-white" style={{ width: canvas.w, height: canvas.h, transform: `scale(${scale})` }}>
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_60%_at_80%_25%,rgb(25_227_107/0.16),transparent_70%),radial-gradient(45%_50%_at_10%_100%,rgb(25_227_107/0.08),transparent_70%)]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />
            <TimeCtx.Provider value={{ t: local, reduced }}>
              <div key={idx} className="absolute inset-0">
                {/* copy */}
                <div className={cn("absolute", portrait ? "left-[56px] right-[56px] top-[56px]" : "left-[72px] top-1/2 w-[540px] -translate-y-1/2")}>
                  <A at={0} fx="up">
                    <p className={cn("flex items-center gap-3 font-mono text-[18px] uppercase tracking-[0.16em]", scene.tone === "warm" ? "text-[#ffb04d]" : "text-[#19e36b]")}>
                      <span className={cn("h-[2px] w-9", scene.tone === "warm" ? "bg-[#ffb04d]" : "bg-[#19e36b]")} />
                      {scene.eyebrow[locale]}
                    </p>
                  </A>
                  <A at={0.15} fx="up">
                    <h3 className={cn("mt-5 font-semibold leading-[1.02] tracking-[-0.035em] text-white", portrait ? "text-[54px]" : "text-[56px]")}>{scene.title[locale]}</h3>
                  </A>
                  {scene.sub && (
                    <A at={0.5} fx="up">
                      <p className="mt-5 text-[22px] leading-snug text-white/65">{scene.sub[locale]}</p>
                    </A>
                  )}
                </div>
                {/* visual: a 600×600 board */}
                <div aria-hidden="true" className={cn("absolute h-[600px] w-[600px]", portrait ? "bottom-[40px] left-[60px]" : "right-[56px] top-1/2 -translate-y-1/2")}>
                  <Visual locale={locale} />
                </div>
              </div>
            </TimeCtx.Provider>
          </div>
        )}
      </div>

      {/* controls */}
      <div className="mt-4 flex items-stretch gap-2">
        <button
          type="button"
          onClick={toggle}
          disabled={reduced}
          aria-label={playing ? labels.pause : labels.play}
          className="grid w-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-white ring-1 ring-inset ring-white/10 transition hover:bg-white/10 disabled:opacity-40"
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <ol aria-label={labels.chapters} className="-mx-1 flex flex-1 gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {scenes.map((s, i) => {
            const active = i === idx;
            const k = active ? Math.min(1, local / s.dur) : i < idx ? 1 : 0;
            return (
              <li key={i} className="min-w-[7.5rem] flex-1">
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-current={active ? "step" : undefined}
                  className={cn("relative w-full rounded-xl px-3 pb-3 pt-2.5 text-left transition-colors", active ? "bg-white/[0.08]" : "hover:bg-white/[0.05]")}
                >
                  <span className={cn("block font-mono text-[11px]", active ? "text-brand" : "text-white/40")}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={cn("mt-0.5 block truncate text-sm font-medium", active ? "text-white" : "text-white/60")}>{s.chapter[locale]}</span>
                  <span aria-hidden="true" className="absolute inset-x-3 bottom-1.5 h-[2px] overflow-hidden rounded-full bg-white/10">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${k * 100}%` }} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="mt-3 text-sm text-white/45">{script.caption[locale]}</figcaption>
    </figure>
  );
}
