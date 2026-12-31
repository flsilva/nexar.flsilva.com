import Link from "next/link";
import { GitHubLogoIcon } from "./GitHubLogoIcon";
import { Logo } from "./Logo";

/** The site footer, laid out as the title block of a drawing. */
export const TitleBlock = () => (
  <footer className="title-block">
    <div className="tb-title">
      <Logo width="3.25rem" height="3.25rem" />
      <p>
        <strong>Nexar</strong>
        Application architecture for Next.js App Router apps
      </p>
    </div>
    <dl>
      <div>
        <dt>Projection</dt>
        <dd>Isometric</dd>
      </div>
      <div>
        <dt>Scale</dt>
        <dd>None</dd>
      </div>
    </dl>
    <Link href="https://flsilva.com" className="tb-cell">
      © Flavio Silva
    </Link>
    <Link
      href="https://github.com/flsilva/nexar.flsilva.com/"
      className="tb-cell"
      aria-label="Nexar website on GitHub"
    >
      <GitHubLogoIcon aria-hidden="true" width="1.75rem" height="1.75rem" />
    </Link>
  </footer>
);
