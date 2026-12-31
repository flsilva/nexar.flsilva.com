import type { Metadata } from "next";
import "@code-hike/mdx/dist/index.css";
import "./code-theme.css";
import LearnCopy from "./LearnCopy.mdx";
import { PastaScene } from "../landing/PastaScene";
import { SiteHeader } from "../SiteHeader";
import { DocsMenu, DocsSidebar } from "./DocsNav";
import { readDocument } from "./headings";

const title = "Learn Nexar: Next.js App Router Architecture";
const description =
  "Learn how to structure Next.js App Router apps with Nexar: folder structure, feature modules, and layers, explained with OpenTask, a real open-source app.";
const images = [{ url: "/images/tweet-card.png" }];

// Next.js replaces (doesn't merge) the root layout's openGraph and twitter
// objects, so shared fields are repeated here.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/learn" },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Nexar",
    url: "/learn",
    images,
  },
  twitter: {
    card: "summary_large_image",
    site: "https://nexar.flsilva.com",
    title,
    description,
    images,
    creator: "@flsilva7",
  },
};

// The document starts at h3. This page has its own h1, so move them up a level.
const SectionHeading = (props: React.ComponentProps<"h2">) => <h2 {...props} />;
const SubsectionHeading = (props: React.ComponentProps<"h3">) => (
  <h3 {...props} />
);

export default function LearnPage() {
  const { body, headings, contentsId } = readDocument(
    LearnCopy({ components: { h3: SectionHeading, h4: SubsectionHeading } }),
    { main: SectionHeading, sub: SubsectionHeading, list: "ul" },
  );

  return (
    <div className="docs">
      <SiteHeader current="learn" />
      <main>
        <div className="docs-hero">
          <div className="shell">
            <h1>Learn Nexar</h1>
            <PastaScene
              t={1}
              className="docs-hero-art"
              label="A lasagna with three layers: UI, Data access and Domain."
            />
          </div>
        </div>
        <div className="layer docs-body">
          <div id={contentsId} className="docs-contents-anchor" />
          <DocsMenu headings={headings} />
          <div className="shell docs-grid">
            <DocsSidebar headings={headings} />
            <div id="main" className="docs-main">
              <article className="prose prose-lg docs-prose">{body}</article>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
