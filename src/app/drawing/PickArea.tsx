"use client";

import { type MouseEvent } from "react";
import { ChildrenProps } from "../ChildrenProps";

/**
 * Lets people click or tap the drawing itself. Each [data-pick] names the
 * radio button it stands for; picking the current one again clears it. The
 * radio buttons do the real work and need no JavaScript.
 */
export const PickArea = ({ children }: ChildrenProps) => {
  const onClick = (event: MouseEvent) => {
    const id = (event.target as Element)
      .closest("[data-pick]")
      ?.getAttribute("data-pick");
    const radio = id && document.getElementById(id);
    if (!(radio instanceof HTMLInputElement)) return;

    if (radio.checked) document.getElementById(`${radio.name}-all`)?.click();
    else radio.click();
  };

  return <g onClick={onClick}>{children}</g>;
};
