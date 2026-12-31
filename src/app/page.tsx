import Link from "next/link";
import { CtaBlock } from "./components/CtaBlock";

const benefits = [
  {
    term: "Faster development:",
    text: "Build and deploy your apps quicker than ever with a well-organized yet straightforward structure.",
  },
  {
    term: "Scalability:",
    text: "Don't fear growth—Nexar's architecture seamlessly scales to dozens of modules/features.",
  },
  {
    term: "Improved collaboration and DX:",
    text: "Clear conventions streamline communication and ensure everyone's on the same page, improving your team's developer experience.",
  },
  {
    term: "Reduced overhead:",
    text: "Forget spending time crafting your own architecture—Nexar provides a proven blueprint.",
  },
];

/*
 * Everything hangs from three axes of the 12-column grid: columns 1, 4 and 9.
 */
export default function HomePage() {
  return (
    <>
      <section className="page-grid gap-y-8 pt-10 md:pt-16 lg:pt-20">
        <h1 className="display col-span-full md:row-start-1">
          <span className="block">Application</span>{" "}
          <span className="block">architecture</span>{" "}
          <span className="block md:pl-(--col-4)">for Next.js</span>{" "}
          <span className="block md:pl-(--col-4) md:whitespace-nowrap">
            App Router <span className="max-md:block">apps</span>
          </span>
        </h1>
        <CtaBlock
          href="/learn"
          label="Learn Nexar"
          className="col-span-full h-28 md:col-start-1 md:col-end-4 md:row-start-1 md:mb-(--display-baseline) md:h-(--display-2-lines) md:self-end"
        />
        <p className="col-span-full text-lead md:col-start-4 md:col-end-11 lg:col-start-9 lg:col-end-13 lg:row-start-1 lg:pt-(--display-cap-inset)">
          Tired of starting new Next.js apps with a spaghetti codebase? Nexar is
          here to help! It&apos;s a{" "}
          <Link href="https://flsilva.com/blog/what-is-software-architecture/#modules-and-modular-architectures">
            modular
          </Link>{" "}
          and{" "}
          <Link href="https://flsilva.com/blog/what-is-software-architecture/#layers-and-layered-architectures">
            layered
          </Link>{" "}
          application architecture designed specifically for building monolithic
          full-stack apps with the new{" "}
          <Link href="https://nextjs.org/docs/app">Next.js App Router</Link>.
        </p>
      </section>

      <section className="page-grid pt-24 md:pt-40">
        <h2
          id="why-nexar"
          className="heading col-span-full border-t border-ink pt-4 pb-10 md:col-span-3"
        >
          Why Nexar?
        </h2>
        <ul className="col-span-full grid grid-cols-subgrid md:col-start-4 md:col-end-13">
          {benefits.map(({ term, text }) => (
            <li
              key={term}
              className="col-span-full grid grid-cols-subgrid gap-y-3 border-t border-rule pt-4 pb-10 first:border-ink last:border-b md:pb-16"
            >
              <strong className="heading col-span-full md:col-span-5">
                {term}
              </strong>{" "}
              <span className="col-span-full md:col-span-4 md:pt-1.5">
                {text}
              </span>
            </li>
          ))}
        </ul>
        <p className="heading col-span-full pt-14 md:col-start-4 md:col-end-13">
          Inspired by industry best practices, Nexar is minimalistic and
          pragmatic, offering{" "}
          <Link href="https://flsilva.com/blog/what-is-software-architecture/#why-software-architecture-is-important">
            powerful benefits
          </Link>{" "}
          without unnecessary complexity.
        </p>
      </section>

      <section className="page-grid pt-24 md:pt-40">
        <h2
          id="learn-more-and-see-it-in-action"
          className="heading col-span-full border-t border-ink pt-4 pb-10 md:col-span-3"
        >
          Learn more and see it in action
        </h2>
        <ul className="col-span-full grid grid-cols-subgrid gap-y-10 text-lead md:col-start-4 md:col-end-13 md:*:col-span-3 *:col-span-full *:border-t *:border-ink *:pt-4">
          <li>
            Dive into the Nexar{" "}
            <Link href="https://nexar.flsilva.com/learn">documentation</Link>.
          </li>
          <li>
            Learn how I built{" "}
            <Link href="https://flsilva.com/blog/opentask-nextjs-app-router-case-study/">
              OpenTask
            </Link>
            , the open source reference implementation of Nexar.
          </li>
          <li>
            <Link href="https://github.com/flsilva/nexar.flsilva.com/discussions">
              Join the discussion
            </Link>{" "}
            and share your thoughts.
          </li>
        </ul>
      </section>

      <section className="page-grid gap-y-10 pt-24 md:pt-40">
        <p className="col-span-full text-lead md:col-start-4 md:col-end-10 lg:col-start-1 lg:col-end-4 lg:row-start-1 lg:pt-(--display-cap-inset)">
          Build scalable, maintainable, and well-organized monolith codebases
          with Nexar—the architecture for your next Next.js App Router MVPs.
        </p>
        <p className="display col-span-full md:col-start-4 lg:row-start-1">
          <span className="block">Say goodbye</span>{" "}
          <span className="block">to spaghetti</span>{" "}
          <span className="block">code!</span>
        </p>
        <CtaBlock
          href="/learn"
          label="Learn Nexar"
          className="col-span-full h-28 md:col-start-4 lg:col-start-7 lg:row-start-1 lg:mb-(--display-baseline) lg:h-(--display-x-height) lg:items-center lg:self-end lg:py-0 lg:*:self-center"
        />
      </section>
    </>
  );
}
