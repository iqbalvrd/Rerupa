"use client";

/* eslint-disable @next/next/no-img-element -- static pictures from public/landing/home */
import { useEffect, useRef, useState } from "react";
import type { HomeStep } from "@/lib/home";
import styles from "./home.module.css";

/**
 * The scroll-driven step frame for screens where the kit's pinned-chapters moment rests (it runs
 * only from 1024px wide and 640px tall). Below that, one frame sticks under the nav while the steps
 * scroll past it, and the frame shows the step that crosses the middle of the screen, the same
 * change of picture the desktop moment makes. Under reduced motion it does nothing, and the kit's
 * static rows (each step with its picture) stay.
 */
export function StepsStepper({ steps }: { steps: HomeStep[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = frame.current?.closest("section");
    if (!section) return;
    const small = matchMedia("(max-width: 1023px), (max-height: 639px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const items = [...section.querySelectorAll<HTMLElement>(".mo-pc__step")];
    let observer: IntersectionObserver | null = null;

    const apply = () => {
      observer?.disconnect();
      observer = null;
      const enable = small.matches && !reduced.matches && items.length > 1;
      setOn(enable);
      section.classList.toggle(styles.stepping, enable);
      if (!enable) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
        },
        // a step counts as current while it crosses a thin band in the lower middle of the screen
        { rootMargin: "-60% 0px -32% 0px" },
      );
      items.forEach((i) => observer!.observe(i));
    };

    apply();
    small.addEventListener("change", apply);
    reduced.addEventListener("change", apply);
    return () => {
      observer?.disconnect();
      small.removeEventListener("change", apply);
      reduced.removeEventListener("change", apply);
      section.classList.remove(styles.stepping);
    };
  }, []);

  useEffect(() => {
    const section = frame.current?.closest("section");
    section?.querySelectorAll(".mo-pc__step").forEach((s, n) => s.classList.toggle(styles.stepOn, n === active));
  }, [active]);

  return (
    <div ref={frame} className={styles.stepFrame} hidden={!on} aria-hidden="true">
      {steps.map((s, n) => (
        <img
          key={s.key}
          src={s.image}
          alt=""
          width={1000}
          height={709}
          loading="lazy"
          className={n === active ? styles.stepImgOn : undefined}
        />
      ))}
    </div>
  );
}
