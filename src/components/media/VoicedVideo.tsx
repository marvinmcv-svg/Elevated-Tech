"use client";

import { useEffect, useRef, useState } from "react";
import { events, track } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/ui";
import { Pause, Play } from "@/components/ui/Icons";

/**
 * Narrated video (rendered from videos/ by make.py): autoplays muted and looped while on
 * screen (the captions are burned in), pauses off screen. "Sound on" restarts it from the
 * beginning with the voice. Reduced motion: never autoplays. Loads nothing until needed.
 */
export function VoicedVideo({
  src,
  poster,
  id,
  labels,
  className,
}: {
  src: string;
  poster: string;
  id: string;
  labels: { soundOn: string; soundOff: string; play: string; pause: string; label: string };
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);
  const tracked = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    const wrap = wrapRef.current;
    if (!v || !wrap || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else if (!e.isIntersecting) v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      v.currentTime = 0;
      userPaused.current = false;
      v.play().catch(() => {});
      setMuted(false);
      track(events.filmPlay, { film: id, sound: true });
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  return (
    <div
      ref={wrapRef}
      className={cn("group/vv relative overflow-hidden rounded-[1.5rem] bg-night shadow-[0_50px_120px_-40px_rgb(4_57_28/0.65)] ring-1 ring-white/10 sm:rounded-[1.75rem]", className)}
    >
      <video
        ref={videoRef}
        id={id}
        className="block aspect-video w-full object-cover"
        poster={poster}
        muted
        playsInline
        loop
        preload="none"
        aria-label={labels.label}
        onPlay={() => {
          setPlaying(true);
          if (!tracked.current) {
            tracked.current = true;
            track(events.filmPlay, { film: id });
          }
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
      >
        <source src={src} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        aria-controls={id}
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity duration-500",
          playing ? "opacity-0 hover:opacity-100 focus-visible:opacity-100" : "bg-night/30 opacity-100",
        )}
      >
        <span className="grid size-16 place-items-center rounded-full bg-brand text-ink shadow-[0_0_60px_rgb(25_227_107/0.55)] transition-transform duration-300 group-hover/vv:scale-105 sm:size-20">
          {playing ? <Pause className="size-6" /> : <Play className="size-6 translate-x-0.5" />}
        </span>
      </button>

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={!muted}
        aria-controls={id}
        className={cn(
          "absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold backdrop-blur transition-colors sm:bottom-4 sm:right-4 sm:text-sm",
          muted ? "bg-brand text-ink shadow-[0_8px_30px_-6px_rgb(25_227_107/0.8)] hover:bg-[#2df07a]" : "bg-night/70 text-white hover:bg-night/90",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {muted ? <path d="m16 9 5 5m0-5-5 5" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
        </svg>
        {muted ? labels.soundOn : labels.soundOff}
      </button>

      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
        <span className="block h-full origin-left bg-brand" style={{ transform: `scaleX(${progress})` }} />
      </span>
    </div>
  );
}
