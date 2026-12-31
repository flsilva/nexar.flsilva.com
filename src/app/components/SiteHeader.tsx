import Link from "next/link";
import { Logo } from "./Logo";

export const SiteHeader = () => (
  <header id="top" className="page-grid items-center py-4 md:py-5">
    <Link
      href="/"
      className="col-span-2 -my-2 flex items-center gap-3 justify-self-start py-2 md:col-span-3"
    >
      <Logo />
      <span className="text-lead leading-none font-semibold tracking-tight">
        Nexar
      </span>
    </Link>
    <nav
      aria-label="Main"
      className="col-span-2 flex justify-end gap-6 md:col-start-9 md:col-end-13 md:justify-start"
    >
      <Link href="/learn" className="nav-link">
        Learn
      </Link>
      <Link
        href="https://github.com/flsilva/nexar.flsilva.com/"
        className="nav-link"
      >
        GitHub
      </Link>
      <label className="nav-link ml-auto hidden cursor-pointer items-center gap-2 md:flex">
        <input type="checkbox" id="layout-grid" className="grid-toggle" />
        <span>
          <span className="sr-only">Show layout </span>
          <span className="inline-block first-letter:uppercase">grid</span>
        </span>
      </label>
    </nav>
  </header>
);
