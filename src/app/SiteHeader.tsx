import Link from "next/link";
import { LogoIcon } from "./LogoIcon";

/** Shared header. The landing page already has "Nexar" as its h1. */
export const SiteHeader = ({ current }: { current?: "learn" }) => (
  <header className="site-header">
    <div className="shell flex h-full items-center justify-between gap-4">
      <Link href="/" className="brand" aria-label="Nexar, home">
        <LogoIcon />
        <span>Nexar</span>
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-3">
        <Link
          href="/learn"
          className="nav-link"
          aria-current={current === "learn" ? "page" : undefined}
        >
          Learn
        </Link>
        <a
          href="https://github.com/flsilva/nexar.flsilva.com/discussions"
          className="nav-link"
        >
          Discussions
        </a>
      </nav>
    </div>
  </header>
);
