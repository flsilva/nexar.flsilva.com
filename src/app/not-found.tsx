import type { Metadata } from "next";
import Link from "next/link";
import { MissingModule } from "./drawing/details";
import { SiteHeader } from "./SiteHeader";
import "./not-found.css";

export const metadata: Metadata = { title: "Page not found | Nexar" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="not-found">
        <div>
          <h1>Page not found</h1>
          <p>There is a gap here. Nothing was built at this address.</p>
          <p className="links">
            <Link href="/" className="button">
              Go to the home page
            </Link>
            <Link href="/learn">Learn Nexar</Link>
          </p>
        </div>
        <MissingModule />
      </main>
    </>
  );
}
