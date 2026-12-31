import Link from "next/link";
import { ChildrenProps } from "./ChildrenProps";
import { AppDrawing } from "./drawing/AppDrawing";
import {
  DrawnPlan,
  ManyModules,
  ModuleInPlace,
  SharedLines,
} from "./drawing/details";
import { Untangled } from "./drawing/Untangled";
import { SiteHeader } from "./SiteHeader";
import "./landing.css";

const blog = "https://flsilva.com/blog";

const Reason = ({
  title,
  drawing,
  children,
}: ChildrenProps & { title: string; drawing: React.ReactNode }) => (
  <li>
    {drawing}
    <p>
      <strong>{title}</strong> {children}
    </p>
  </li>
);

/* Section mark: on a drawing, it points to the sheet that shows more. */
const SectionMark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <path className="solid" d="M16 0 32 16 16 32Z" />
    <circle cx="16" cy="16" r="11.3" />
    <path d="M4.7 16h22.6" />
  </svg>
);

const LearnButton = () => (
  <Link href="/learn" className="button">
    Learn Nexar
  </Link>
);

export default function HomePage() {
  return (
    <>
      <SiteHeader current="/" />
      <main id="content" className="landing">
        <section className="hero">
          <div className="hero-copy">
            <h1>
              <span>Nexar</span> Application architecture for Next.js App Router
              apps
            </h1>
            <p>
              Tired of starting new Next.js apps with a spaghetti codebase?
              Nexar is here to help! It&apos;s a{" "}
              <a
                href={`${blog}/what-is-software-architecture/#modules-and-modular-architectures`}
              >
                modular
              </a>{" "}
              and{" "}
              <a
                href={`${blog}/what-is-software-architecture/#layers-and-layered-architectures`}
              >
                layered
              </a>{" "}
              application architecture designed specifically for building
              monolithic full-stack apps with the new{" "}
              <a href="https://nextjs.org/docs/app">Next.js App Router</a>.
            </p>
            <LearnButton />
          </div>
          <AppDrawing />
        </section>

        <section className="why" aria-labelledby="why-nexar">
          <h2 id="why-nexar">Why Nexar?</h2>
          <ul>
            <Reason title="Faster development:" drawing={<ModuleInPlace />}>
              Build and deploy your apps quicker than ever with a well-organized
              yet straightforward structure.
            </Reason>
            <Reason title="Scalability:" drawing={<ManyModules />}>
              Don&apos;t fear growth—Nexar&apos;s architecture seamlessly scales
              to dozens of modules/features.
            </Reason>
            <Reason
              title="Improved collaboration and DX:"
              drawing={<SharedLines />}
            >
              Clear conventions streamline communication and ensure
              everyone&apos;s on the same page, improving your team&apos;s
              developer experience.
            </Reason>
            <Reason title="Reduced overhead:" drawing={<DrawnPlan />}>
              Forget spending time crafting your own architecture—Nexar provides
              a proven blueprint.
            </Reason>
          </ul>
          <p className="statement">
            Inspired by industry best practices, Nexar is minimalistic and
            pragmatic, offering{" "}
            <a
              href={`${blog}/what-is-software-architecture/#why-software-architecture-is-important`}
            >
              powerful benefits
            </a>{" "}
            without unnecessary complexity.
          </p>
        </section>

        <section className="more-sheets" aria-labelledby="learn-more">
          <h2 id="learn-more">Learn more and see it in action</h2>
          <ul>
            <li>
              <SectionMark />
              <p>
                Dive into the Nexar{" "}
                <a href="https://nexar.flsilva.com/learn">documentation</a>.
              </p>
            </li>
            <li>
              <SectionMark />
              <p>
                Learn how I built{" "}
                <a href={`${blog}/opentask-nextjs-app-router-case-study/`}>
                  OpenTask
                </a>
                , the open source reference implementation of Nexar.
              </p>
            </li>
            <li>
              <SectionMark />
              <p>
                <a href="https://github.com/flsilva/nexar.flsilva.com/discussions">
                  Join the discussion
                </a>{" "}
                and share your thoughts.
              </p>
            </li>
          </ul>
        </section>

        <section className="closing">
          <Untangled />
          <p>
            Build scalable, maintainable, and well-organized monolith codebases
            with Nexar—the architecture for your next Next.js App Router MVPs.
            Say goodbye to spaghetti code!
          </p>
          <LearnButton />
        </section>
      </main>
    </>
  );
}
