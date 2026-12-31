import Link from "next/link";
import { Logo } from "./Logo";

const SHEETS = [
  { href: "/", name: "Overview" },
  { href: "/learn", name: "Learn Nexar" },
];

export const SiteHeader = ({ current }: { current?: string }) => (
  <header className="site-header">
    <Link href="/" className="brand" aria-label="Nexar, home">
      <Logo />
      <span>Nexar</span>
    </Link>
    <nav aria-label="Main">
      {SHEETS.map(({ href, name }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === current ? "page" : undefined}
        >
          {name}
        </Link>
      ))}
    </nav>
  </header>
);
