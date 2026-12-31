import Link from "next/link";
import { GitHubLogoIcon } from "./GitHubLogoIcon";
import { LogoIcon } from "./LogoIcon";

export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
      <Link href="/" className="brand" aria-label="Nexar, home">
        <LogoIcon />
        <span>Nexar</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link href="https://flsilva.com" className="nav-link">
          © Flavio Silva
        </Link>
        <Link
          href="https://github.com/flsilva/nexar.flsilva.com/"
          className="nav-link"
          aria-label="Nexar on GitHub"
        >
          <GitHubLogoIcon
            className="fill-current"
            width="1.75rem"
            height="1.75rem"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  </footer>
);
