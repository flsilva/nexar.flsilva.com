import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { GridOverlay } from "./components/GridOverlay";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-grotesk",
});

const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-mono",
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f7" },
    { media: "(prefers-color-scheme: dark)", color: "#161718" },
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
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <GridOverlay />
        <GoogleAnalytics gaId="G-QJRLJTTYZ9" />
      </body>
    </html>
  );
}
