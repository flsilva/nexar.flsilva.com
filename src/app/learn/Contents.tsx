"use client";

import { useEffect, useRef, useState } from "react";
import type { Section } from "./sections";

/* How far below the top of the window a heading counts as reached, in px. */
const READING_LINE = 160;

const flatten = (sections: Section[]): Section[] =>
  sections.flatMap((section) => [section, ...section.children]);

function useCurrentSection(sections: Section[]) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const ids = flatten(sections).map(({ id }) => id);
    let frame = 0;

    const update = () => {
      frame = 0;
      // The last sections are too short to ever scroll up to the reading line.
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
      const atEnd = scrollTop + clientHeight >= scrollHeight - 2;
      setCurrent(
        ids.findLast((id) => {
          const heading = document.getElementById(id);
          return (
            heading &&
            (atEnd || heading.getBoundingClientRect().top <= READING_LINE)
          );
        })
      );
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
  }, [sections]);

  return current;
}

interface ListProps {
  sections: Section[];
  current?: string;
}

const List = ({ sections, current }: ListProps) => (
  <ol>
    {sections.map(({ id, number, label, children }) => (
      <li key={id}>
        <a href={`#${id}`} aria-current={id === current ? "location" : undefined}>
          <span className="toc-number">{number}</span>
          <span>{label}</span>
        </a>
        {children.length > 0 && <List sections={children} current={current} />}
      </li>
    ))}
  </ol>
);

/*
 * The manual's navigation: a column beside the text on large screens, a bar with
 * a collapsible list on small ones. Both work without JavaScript, which only
 * adds the current section.
 */
export const Contents = ({ sections }: { sections: Section[] }) => {
  const current = useCurrentSection(sections);
  const column = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDetailsElement>(null);
  const currentSection = flatten(sections).find(({ id }) => id === current);

  // Keep the current link in view when the column itself scrolls.
  useEffect(() => {
    const nav = column.current;
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !link) return;

    const box = nav.getBoundingClientRect();
    const { top, bottom } = link.getBoundingClientRect();
    if (top < box.top + 80 || bottom > box.bottom - 80) {
      nav.scrollTop += top - box.top - box.height / 3;
    }
  }, [current]);

  return (
    <>
      <nav ref={column} aria-label="Contents" className="toc toc-column">
        <p className="toc-title">
          Contents <a href="#top">Top</a>
        </p>
        <List sections={sections} current={current} />
      </nav>

      <nav aria-label="Contents" className="toc toc-bar">
        <details
          ref={bar}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) {
              bar.current?.removeAttribute("open");
            }
          }}
        >
          <summary>
            {currentSection ? (
              <span className="toc-current">
                <span className="toc-number">{currentSection.number}</span>
                {currentSection.label}
              </span>
            ) : (
              <span className="toc-current">Contents</span>
            )}
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M0 8h16" stroke="currentColor" strokeWidth="2" />
              <path
                className="toc-plus"
                d="M8 0v16"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </summary>
          <List sections={sections} current={current} />
        </details>
      </nav>
    </>
  );
};
