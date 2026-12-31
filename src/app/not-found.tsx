import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { NotFoundDrawing } from "./landing/illustrations";

export const metadata: Metadata = { title: "Page not found | Nexar" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found">
        <div className="shell">
          <NotFoundDrawing />
          <h1>Page not found</h1>
          <p>This strand doesn&apos;t lead anywhere.</p>
          <Link href="/" className="button">
            Back to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
