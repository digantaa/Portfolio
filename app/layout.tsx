import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { profile } from "@/data/portfolio";
import { SectionLink } from "./components/SectionLink";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ThemeScript } from "./components/ThemeScript";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

// JetBrains Mono cut down to Western letters in one weight, a third of Google's file.
const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-400.woff2",
  weight: "400",
  preload: false, // first used below the hero
  adjustFontFallback: false, // the stand-in would be Arial, which isn't monospaced
  variable: "--font-jetbrains-mono",
});

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title, description: profile.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // ThemeScript adds the dark class before React loads, hence suppressHydrationWarning.
    <html
      lang="en"
      className={`${instrumentSans.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth" // smooth within a page, instant between pages
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      {/* Focusable, so that Back to top also moves the keyboard back to the top. */}
      <body id="top" tabIndex={-1}>
        <SectionLink
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-30 focus:bg-surface focus:px-4 focus:py-2"
        >
          Skip to content
        </SectionLink>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
