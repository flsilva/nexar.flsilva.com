import type { ComponentProps } from "react";
import type { Metadata } from "next";
import "@code-hike/mdx/dist/index.css";
import "../github-from-css.css";
import "./manual.css";
import { Contents } from "./Contents";
import LearnCopy from "./LearnCopy.mdx";
import { splitDocument } from "./sections";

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

// The MDX uses h3 and h4, but on this page they come right after the h1.
const Section = (props: ComponentProps<"h2">) => <h2 {...props} />;
const Subsection = (props: ComponentProps<"h3">) => <h3 {...props} />;

export default function LearnPage() {
  const { body, sections } = splitDocument(
    LearnCopy({ components: { h3: Section, h4: Subsection } }),
    { section: Section, subsection: Subsection }
  );

  return (
    <div className="page-grid pt-10 md:pt-16 lg:pt-20">
      <h1 className="display col-span-full lg:col-start-4">Learn Nexar</h1>
      <p className="col-span-full mt-8 text-lead md:col-span-8 lg:col-start-5 lg:col-end-10">
        {description}
      </p>
      <div
        id="table-of-contents"
        className="col-span-full mt-16 grid grid-cols-subgrid md:mt-24"
      >
        <Contents sections={sections} />
        <article className="manual">{body}</article>
      </div>
    </div>
  );
}
