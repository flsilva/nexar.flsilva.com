"use client";

import { useEffect, useRef, useState } from "react";
import type { Heading } from "./headings";

/** The id of the section being read: the last heading above the fold line. */
function useCurrentSection(headings: Heading[]) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let next: string | undefined;
      for (const { id } of headings) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top === undefined || top > 180) break;
        next = id;
      }
      setCurrent(next);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [headings]);

  return current;
}

function DocsLinks({
  headings,
  current,
  onNavigate,
}: {
  headings: Heading[];
  current?: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="docs-links">
      {headings.map(({ id, label, depth }) => (
        <li key={id} data-depth={depth}>
          <a
            href={`#${id}`}
            aria-current={id === current ? "location" : undefined}
            onClick={onNavigate}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Wide screens: always visible next to the text. */
export function DocsSidebar({ headings }: { headings: Heading[] }) {
  const current = useCurrentSection(headings);
  const nav = useRef<HTMLElement>(null);

  // Keep the current link in sight inside the sidebar's own scroll area.
  useEffect(() => {
    const box = nav.current;
    const link = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !link) return;
    const top =
      link.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (top < 64 || top > box.clientHeight - 96) {
      box.scrollTop += top - box.clientHeight / 3;
    }
  }, [current]);

  return (
    <nav ref={nav} className="docs-sidebar" aria-label="Table of contents">
      <p className="docs-nav-title">Table of contents</p>
      <DocsLinks headings={headings} current={current} />
    </nav>
  );
}

/** Small screens: a bar that stays at the top and opens the same list. */
export function DocsMenu({ headings }: { headings: Heading[] }) {
  const current = useCurrentSection(headings);
  const details = useRef<HTMLDetailsElement>(null);
  const label = headings.find(({ id }) => id === current)?.label;

  const close = () => {
    if (details.current) details.current.open = false;
  };

  return (
    <nav className="docs-menu" aria-label="Table of contents">
      <details
        ref={details}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          close();
          details.current?.querySelector("summary")?.focus();
        }}
      >
        <summary>
          <span className="docs-nav-title">Table of contents</span>
          <span className="docs-menu-current">{label}</span>
        </summary>
        <DocsLinks headings={headings} current={current} onNavigate={close} />
      </details>
    </nav>
  );
}
