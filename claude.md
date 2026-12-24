# Portfolio Design System & Constraints

## Reference
- The look follows https://www.masirjafri.in/contact (source: https://github.com/MasirJafri1/Portfolio-website, audited read-only on 2026-12-24).
- That repo has no licence. Match its visual language, but don't copy its code, text or images.
- Taken from it: the monochrome palette, centred headings with a badge, the fading word in titles, icon-tile cards, soft grey corner glows, the faint hero grid, pill buttons and the underlined nav link.
- Left out on purpose: the typing effect, cursor spotlight, parallax, pulsing blobs, hiding header, star counts and the full shadcn/Radix/Motion stack.

## Themes (light and dark)
- Both themes are first-class. Check every visual change in both.
- The header always shows a sun/moon button, on every page and screen size.
- A first visit follows the system setting. A click is saved in `localStorage` under `theme` and wins from then on.
- `app/components/ThemeScript.tsx` sets the `dark` class on `<html>` before first paint, so there is no flash.
- Colours are tokens in `app/globals.css`. Use the tokens in components, never raw hex values or per-component `dark:` colours. `dark:` is only for swapping the toggle's icon and label.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `paper` | `#FFFFFF` | `#0A0A0A` | page background |
| `surface` | `#FFFFFF` | `#141414` | cards, fields |
| `tile` | `#F0F0F0` | `#262626` | icon tiles, tags |
| `ink` | `#0A0A0A` | `#FAFAFA` | main text, solid buttons, active link, focus ring |
| `muted` | `#636363` | `#A3A3A3` | secondary text |
| `line` | `#E5E5E5` | `#272727` | 1px borders |

- Strictly monochrome: there is no accent hue. Text must keep at least 4.5:1 contrast in both themes.

## Typography
- `Instrument Sans` for text, `JetBrains Mono` for dates, stack tags and indices. Never use Inter, Roboto or Space Grotesk.
- Headings are bold with tight tracking. Section headings are centred, with a badge above and an optional intro below.
- The last word of a title may fade from `ink` towards `muted` (`fade-text`). Titles only.

## Layout and components
- Content column: `max-w-5xl` (`wrap`). Running text stays under about 42rem.
- Cards: `rounded-2xl`, 1px border, `surface` background. Linked cards lift slightly on hover.
- Buttons and filters are pills. Icons come from `lucide-react`, in a `tile` square or beside a label.
- Pages: `/` (photo banner, selected work, contact), `/about` (portrait, bio, stack, experience), `/projects` (every project, archive) and `/projects/[slug]`.
- Every project shows its real logo beside its name, on the light or dark tile it was drawn for (`Logos`). Photos, logos and screenshots keep their own colours.
- All content lives in `data/portfolio.ts` and follows the résumé in `public/`. Describe the part actually played in client work; don't claim client results as personal ones.
- Unknown facts stay marked `TODO`; never invent them.

## Hard Anti-Slop Rules (STRICT)
- NO coloured gradients, neon or coloured glows. Only neutral grey glows, in the hero and contact sections.
- NO glass cards. Background blur is for the sticky header only.
- NO cliché hero copy ("Passionate developer", "Turning ideas into reality", "Welcome to my digital garden").
- NO fake metrics ("100% client satisfaction"), progress bars for skills, or icons that don't label something.
- NO scroll-jacking, parallax or bouncy animations. Use CSS transitions (`150ms–200ms ease-out`) and one staggered page-load reveal. Three longer moves are allowed: native smooth scrolling to sections, a 250ms fade between pages, and a 350ms crossfade when the theme changes. Always respect `prefers-reduced-motion`.
