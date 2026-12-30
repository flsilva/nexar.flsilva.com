import type { Metadata } from "next";
import "@code-hike/mdx/dist/index.css";
import "../github-from-css.css";
import LearnCopy from "./LearnCopy.mdx";
import { LogoIcon } from "../LogoIcon";
import Link from "next/link";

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

export default function LearnPage() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col w-full max-w-5xl">
        <Link href="/" className="flex flex-row items-center">
          <LogoIcon className="fill-black dark:fill-white" />
          <p className="mt-2 ml-2 text-xl">Nexar</p>
        </Link>
        <article className="mt-8 text-left prose lg:prose-xl dark:prose-invert !max-w-5xl">
          <LearnCopy />
        </article>
      </div>
    </div>
  );
}
