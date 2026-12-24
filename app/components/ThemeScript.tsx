/**
 * Runs before first paint, so the page never flashes the wrong theme.
 * Uses the saved choice, or follows the system setting until there is one.
 */
const script = `(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let saved;
    try { saved = localStorage.getItem("theme"); } catch {}
    const dark = saved === "dark" || (saved !== "light" && system.matches);
    document.documentElement.classList.toggle("dark", dark);
  };
  apply();
  system.addEventListener("change", apply);
  addEventListener("storage", apply);
})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
