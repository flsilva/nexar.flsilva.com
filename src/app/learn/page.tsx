import type { Metadata } from "next";
import "@code-hike/mdx/dist/index.css";
import "./learn.css";
import { SiteHeader } from "../SiteHeader";
import { CurrentSection } from "./CurrentSection";
import { KeyPlan } from "./KeyPlan";
import LearnCopy from "./LearnCopy.mdx";
import { splitContents } from "./splitContents";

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

const contentsId = "contents";

export default function LearnPage() {
  // The copy starts at h3. Its headings move up one level, below the h1.
  const copy = LearnCopy({ components: { h3: "h2", h4: "h3" } });
  const { contents, body } = splitContents(copy.props.children);

  return (
    <>
      <SiteHeader current="/learn" />
      <div className="learn">
        <button
          type="button"
          className="toc-button"
          popoverTarget={contentsId}
        >
          <span>Contents</span>
          <CurrentSection contentsId={contentsId} />
        </button>
        <nav
          id={contentsId}
          className="toc"
          popover="auto"
          aria-labelledby="table-of-contents"
        >
          <KeyPlan />
          {contents}
        </nav>
        <main id="content">
          <div className="learn-title">
            <h1>Learn Nexar</h1>
            <p>{description}</p>
          </div>
          <article className="prose">{body}</article>
        </main>
      </div>
    </>
  );
}
