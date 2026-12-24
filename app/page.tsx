import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { SelectedWork } from "./components/SelectedWork";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <SelectedWork />
      <Contact />
    </main>
  );
}
