import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { SortingPasta } from "./landing/SortingPasta";
import {
  DishDrawing,
  LasagnaDrawing,
  LooseStrand,
  PenneDrawing,
  RavioliDrawing,
  RavioliSheetDrawing,
  SharedStrandDrawing,
  StampDrawing,
  StraightStrand,
  TwirlDrawing,
} from "./landing/illustrations";

const architecture = "https://flsilva.com/blog/what-is-software-architecture/";

const dishes = [
  { Drawing: RavioliDrawing, caption: "Modular, like ravioli" },
  { Drawing: LasagnaDrawing, caption: "Layered, like lasagna" },
  { Drawing: DishDrawing, caption: "Monolithic: one dish" },
];

const benefits = [
  {
    Drawing: PenneDrawing,
    title: "Faster development:",
    text: "Build and deploy your apps quicker than ever with a well-organized yet straightforward structure.",
  },
  {
    Drawing: RavioliSheetDrawing,
    title: "Scalability:",
    text: "Don't fear growth—Nexar's architecture seamlessly scales to dozens of modules/features.",
  },
  {
    Drawing: SharedStrandDrawing,
    title: "Improved collaboration and DX:",
    text: "Clear conventions streamline communication and ensure everyone's on the same page, improving your team's developer experience.",
  },
  {
    Drawing: StampDrawing,
    title: "Reduced overhead:",
    text: "Forget spending time crafting your own architecture—Nexar provides a proven blueprint.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1>Nexar</h1>
              <p>Application architecture for Next.js App Router apps</p>
              <Link href="/learn" className="button">
                Learn Nexar
              </Link>
            </div>
            <SortingPasta />
          </div>
        </section>

        <section className="layer question">
          <div className="shell">
            <p className="question-lead">
              Tired of starting new Next.js apps with a{" "}
              <span className="loose">
                spaghetti
                <LooseStrand />
              </span>{" "}
              codebase?
            </p>
            <div className="answer">
              <p>
                <strong>Nexar is here to help!</strong> It&apos;s a{" "}
                <a href={`${architecture}#modules-and-modular-architectures`}>
                  modular
                </a>{" "}
                and{" "}
                <a href={`${architecture}#layers-and-layered-architectures`}>
                  layered
                </a>{" "}
                application architecture designed specifically for building
                monolithic full-stack apps with the new{" "}
                <a href="https://nextjs.org/docs/app">Next.js App Router</a>.
              </p>
              <ul className="dishes">
                {dishes.map(({ Drawing, caption }) => (
                  <li key={caption}>
                    <Drawing />
                    <span>{caption}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="layer pantry" aria-labelledby="why-nexar">
          <div className="shell">
            <h2 id="why-nexar">Why Nexar?</h2>
            <ul className="boxes">
              {benefits.map(({ Drawing, title, text }) => (
                <li key={title} className="box">
                  <div className="box-window">
                    <Drawing />
                  </div>
                  <div className="box-label">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="shelf" />
        </section>

        <section className="simple">
          <div className="shell">
            <p>
              Inspired by industry best practices, Nexar is minimalistic and
              pragmatic, offering{" "}
              <a href={`${architecture}#why-software-architecture-is-important`}>
                powerful benefits
              </a>{" "}
              without unnecessary complexity.
            </p>
          </div>
          <StraightStrand className="simple-strand" />
        </section>

        <section className="menu" aria-labelledby="learn-more">
          <div className="shell">
            <h2 id="learn-more">Learn more and see it in action</h2>
            <ul>
              <li>
                <p>
                  Dive into the Nexar{" "}
                  <a href="https://nexar.flsilva.com/learn">documentation</a>.
                </p>
                <span className="menu-dots" />
                <span className="menu-price">Docs</span>
              </li>
              <li>
                <p>
                  Learn how I built{" "}
                  <a href="https://flsilva.com/blog/opentask-nextjs-app-router-case-study/">
                    OpenTask
                  </a>
                  , the open source reference implementation of Nexar.
                </p>
                <span className="menu-dots" />
                <span className="menu-price">Case study</span>
              </li>
              <li>
                <p>
                  <a href="https://github.com/flsilva/nexar.flsilva.com/discussions">
                    Join the discussion
                  </a>{" "}
                  and share your thoughts.
                </p>
                <span className="menu-dots" />
                <span className="menu-price">GitHub</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="layer goodbye">
          <div className="shell goodbye-grid">
            <div>
              <p className="goodbye-lead">
                Build scalable, maintainable, and well-organized monolith
                codebases with Nexar—the architecture for your next Next.js App
                Router MVPs.
              </p>
              <p className="goodbye-shout">Say goodbye to spaghetti code!</p>
              <Link href="/learn" className="button">
                Learn Nexar
              </Link>
            </div>
            <TwirlDrawing className="twirl" />
          </div>
        </section>
      </main>
    </>
  );
}
