import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import {
  Atkinson_Hyperlegible_Mono,
  Atkinson_Hyperlegible_Next,
  National_Park,
} from "next/font/google";
import "./globals.css";
import { TitleBlock } from "./TitleBlock";

/* Lettering drawn like a routed or stencilled drafting alphabet. */
const lettering = National_Park({
  subsets: ["latin"],
  variable: "--font-national-park",
});

const text = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
});

const mono = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  variable: "--font-atkinson-mono",
  preload: false,
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e6ecf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c3a8c" },
  ],
  width: "device-width",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nexar.flsilva.com"),
  title: "Nexar",
  description:
    "Nexar is an application architecture for Next.js App Router apps.",
  authors: [{ name: "Flavio Silva", url: "https://flsilva.com" }],
  creator: "Flavio Silva",
  publisher: "https://flsilva.com",
  formatDetection: { telephone: false },
  alternates: { canonical: "https://nexar.flsilva.com" },
  generator: "Next.js",
  keywords: ["nexar", "application", "architecture", "nextjs", "react", "app"],
  openGraph: {
    type: "website",
    title: "Nexar",
    description:
      "Nexar is an application architecture for Next.js App Router apps.",
    siteName: "Nexar",
    url: "https://nexar.flsilva.com",
    images: [{ url: "https://nexar.flsilva.com/images/tweet-card.png" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "https://nexar.flsilva.com",
    title: "Nexar",
    description:
      "Nexar is an application architecture for Next.js App Router apps.",
    images: [{ url: "https://nexar.flsilva.com/images/tweet-card.png" }],
    creator: "@flsilva7",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lettering.variable} ${text.variable} ${mono.variable}`}
    >
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <div className="sheet">
          {children}
          <TitleBlock />
        </div>
        <GoogleAnalytics gaId="G-QJRLJTTYZ9" />
      </body>
    </html>
  );
}
