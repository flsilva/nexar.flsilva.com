import Link from "next/link";
import { GitHubLogoIcon } from "./GitHubLogoIcon";

export const SiteFooter = () => (
  <footer className="page-grid pt-24 pb-6 text-label md:pt-40">
    <div className="col-span-full grid grid-cols-subgrid items-center border-t border-ink pt-4">
      <Link
        href="https://flsilva.com"
        className="nav-link col-span-3 justify-self-start"
      >
        © Flavio Silva
      </Link>
      <p className="col-span-5 hidden text-muted md:block">
        Application architecture for Next.js App Router apps
      </p>
      <Link
        href="https://github.com/flsilva/nexar.flsilva.com/"
        aria-label="Nexar website on GitHub"
        className="-m-2.5 justify-self-end p-2.5 hover:text-signal md:col-start-12"
      >
        <GitHubLogoIcon
          className="fill-current"
          width="24"
          height="24"
          aria-hidden="true"
        />
      </Link>
    </div>
  </footer>
);
