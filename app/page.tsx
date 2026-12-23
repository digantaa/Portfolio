import { Archive } from "./components/Archive";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { SelectedWork } from "./components/SelectedWork";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-4xl px-5 sm:px-8">
        <Hero />
        <SelectedWork />
        <Archive />
        <Experience />
      </main>
      <SiteFooter />
    </>
  );
}
