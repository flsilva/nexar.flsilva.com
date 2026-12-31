"use client";

import { useEffect, useState } from "react";

/* What the key plan can point at, most specific first. */
const PLACES: [RegExp, string][] = [
  [/domain-layer/, "domain"],
  [/data-access-layer/, "data"],
  [/ui-layer/, "ui"],
  [/module/, "module"],
];

/* Looks at the section itself, then at the ones it is nested in. */
const placeOf = (link: Element) => {
  for (
    let item = link.closest("li");
    item;
    item = item.parentElement?.closest("li") ?? null
  ) {
    const hash = item.querySelector("a")?.hash ?? "";
    const place = PLACES.find(([pattern]) => pattern.test(hash));
    if (place) return place[1];
  }
  return "";
};

/**
 * Names the section being read and marks it in the contents. The contents
 * themselves are server-rendered links that work without this.
 */
export const CurrentSection = ({ contentsId }: { contentsId: string }) => {
  const [name, setName] = useState("");

  useEffect(() => {
    const nav = document.getElementById(contentsId);
    const list = nav?.querySelector("ul");
    if (!nav || !list) return;

    const sections = [...nav.querySelectorAll<HTMLAnchorElement>("li a")]
      .map((link) => ({
        link,
        heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
      }))
      .filter((section) => section.heading);
    let current: HTMLAnchorElement | undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = sections.findLast(
        ({ heading }) => heading!.getBoundingClientRect().top < 160
      )?.link;
      if (next === current) return;

      current?.removeAttribute("aria-current");
      next?.setAttribute("aria-current", "location");
      current = next;
      nav.dataset.place = next ? placeOf(next) : "";
      setName(next?.textContent ?? "");

      reveal();
    };
    const reveal = () => {
      if (!current) return;
      const box = list.getBoundingClientRect();
      const { top, bottom } = current.getBoundingClientRect();
      if (top < box.top + 40 || bottom > box.bottom - 40)
        list.scrollTop += top - box.top - box.height / 2;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("a") && nav.matches(":popover-open"))
        nav.hidePopover();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    nav.addEventListener("click", onClick);
    nav.addEventListener("toggle", reveal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      nav.removeEventListener("click", onClick);
      nav.removeEventListener("toggle", reveal);
    };
  }, [contentsId]);

  return <span className="current-section">{name}</span>;
};
