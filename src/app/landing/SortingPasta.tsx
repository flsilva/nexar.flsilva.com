"use client";

import { useEffect, useRef, useState } from "react";
import { PastaScene } from "./PastaScene";

const DURATION = 3200;

const label =
  "A plate of tangled spaghetti, with UI, Data access and Domain mixed up in it, sorts itself into a lasagna where each of them has its own layer.";

/**
 * Sorts itself once when it scrolls into view, then belongs to the visitor:
 * the slider goes from spaghetti to lasagna and back. Without JavaScript, and
 * with reduced motion, CSS shows the finished lasagna instead.
 */
export function SortingPasta() {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [t, setT] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame.current = requestAnimationFrame(() => {
        setT(1);
        setReady(true);
      });
      return () => cancelAnimationFrame(frame.current);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const tick = (now: number) => {
          start ||= now + 700;
          const next = Math.min(1, Math.max(0, (now - start) / DURATION));
          setT(next);
          if (next < 1) frame.current = requestAnimationFrame(tick);
        };
        frame.current = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const value = Math.round(t * 100);

  return (
    <div ref={stage} className="stage" data-ready={ready || undefined}>
      <PastaScene t={t} label={label} className="scene scene-live" />
      <PastaScene t={1} label={label} className="scene scene-static" />
      <div className="sorter">
        <span aria-hidden="true">Spaghetti</span>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          aria-label="Sort the spaghetti into layers"
          aria-valuetext={
            value === 0 ? "Spaghetti" : value === 100 ? "Lasagna" : `${value}% sorted`
          }
          onChange={(event) => {
            cancelAnimationFrame(frame.current);
            setT(Number(event.target.value) / 100);
          }}
        />
        <span aria-hidden="true">Lasagna</span>
      </div>
    </div>
  );
}
