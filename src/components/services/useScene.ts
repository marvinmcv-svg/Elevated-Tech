"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/motion";

type Build = (tl: gsap.core.Timeline, q: gsap.utils.SelectorFunc) => void;

/**
 * Runs one looping GSAP timeline per scene.
 *  - The markup is the finished picture: it is what you get without JavaScript or with reduced motion.
 *  - The timeline is built shortly before the scene scrolls into view and plays only while it is visible
 *    (and, inside a sticky stack, only until the next panel covers it).
 */
export function useScene<T extends HTMLElement>(build: Build) {
  const ref = useRef<T>(null);
  const buildRef = useRef(build);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const { gsap } = getGsap();
    let tl: gsap.core.Timeline | null = null;
    let ctx: gsap.Context | null = null;
    let near = false;
    let visible = false;
    let covered = false;

    const sync = () => {
      if (near && !tl) {
        ctx = gsap.context(() => {
          tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "expo.out", duration: 0.8 } });
          buildRef.current(tl, gsap.utils.selector(el));
        }, el);
      }
      if (visible && !covered) tl?.play();
      else tl?.pause();
    };

    const nearIo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near = true;
        nearIo.disconnect();
        sync();
      },
      { rootMargin: "400px 0px" },
    );
    const visIo = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );
    nearIo.observe(el);
    visIo.observe(el);

    const next = el.closest("[data-panel]")?.nextElementSibling;
    const coverIo = next
      ? new IntersectionObserver(
          ([e]) => {
            covered = e.intersectionRatio > 0.8;
            sync();
          },
          { threshold: [0, 0.8, 0.9] },
        )
      : null;
    if (next) coverIo?.observe(next);

    return () => {
      nearIo.disconnect();
      visIo.disconnect();
      coverIo?.disconnect();
      ctx?.revert();
    };
  }, []);

  return ref;
}
