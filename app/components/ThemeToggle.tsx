"use client";

import { Moon, Sun } from "lucide-react";

/** Crossfades the whole page, or switches at once where that isn't wanted or supported. */
function handleClick() {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) toggleTheme();
  else document.startViewTransition(toggleTheme);
}

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
}

/** CSS picks the icon and label, so both are right before React loads. */
export function ThemeToggle() {
  return (
    <button type="button" onClick={handleClick} className="icon-btn cursor-pointer">
      <Sun aria-hidden="true" className="size-[1.125rem] dark:hidden" />
      <Moon aria-hidden="true" className="hidden size-[1.125rem] dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
