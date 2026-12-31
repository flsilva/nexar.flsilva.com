import type { Metadata } from "next";
import { CtaBlock } from "./components/CtaBlock";

export const metadata: Metadata = { title: "Page not found | Nexar" };

export default function NotFound() {
  return (
    <section className="page-grid gap-y-10 pt-10 md:pt-16">
      <h1 className="col-span-full grid grid-cols-subgrid gap-y-10 md:row-start-1 md:grid-rows-[auto_9rem]">
        <span
          className="numeral-steps col-span-full flex justify-between md:grid md:grid-cols-3 md:gap-x-(--gutter)"
          aria-hidden="true"
        >
          <span>4</span>
          <span>0</span>
          <span>4</span>
        </span>
        <span className="heading col-span-full self-end md:col-end-8">
          This page could not be found.
        </span>
      </h1>
      <CtaBlock
        href="/"
        label="Go to the home page"
        className="col-span-full h-28 md:col-start-9 md:row-start-1 md:h-36 md:self-end"
      />
    </section>
  );
}
