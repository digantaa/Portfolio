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
| `accent` | `#CC4B00` | `#CC4B00` | `btn-fill` buttons only |
| `accent-ink` | `#FFFFFF` | `#FFFFFF` | text and circle on `btn-fill` buttons |
| `wave` | `#0400FF` | `#0400FF` | hover fill of `btn-wave` buttons only |
| `wave-paper`, `wave-ink` | `#FFFFFF`, `#0A0A0A` | `#FFFFFF`, `#0A0A0A` | `btn-wave` background and label |
| `on-photo`, `photo-shade` | `#FFFFFF`, `#000000` | `#FFFFFF`, `#000000` | title and shade over `HoverCard` screenshots |

- Strictly monochrome, with two exceptions the user chose: the orange and white `btn-fill` buttons on the home page, and the blue hover of `btn-wave` buttons. Neither colour goes anywhere else.
- Text must keep at least 4.5:1 contrast in both themes. That is why `accent` is darker than the `#FF5F00` of the original button.

## Typography
- `Instrument Sans` for text, `JetBrains Mono` for dates, stack tags, indices and the detail line of the contact links (weight 400 only, from a cut-down file in `app/fonts/`). Never use Inter, Roboto or Space Grotesk.
- Headings are bold with tight tracking. Section headings are centred, with a badge above and an optional intro below.
- The last word of a title may fade from `ink` towards `muted` (`fade-text`). Titles only.

## Layout and components
- Content column: `max-w-5xl` (`wrap`). Running text stays under about 42rem.
- Cards: `rounded-2xl`, 1px border, `surface` background. Linked cards lift slightly on hover. Selected work on the home page uses `HoverCard` instead, after a Framer card the user chose: the screenshot fills the card with the title on it, then shrinks into a frame on hover to show the summary and stack. On touch screens it is always open and grows with its text. It has no logo, category label or cursor parallax.
- "Get in touch" and "Resume" buttons, on every page, use `btn-wave` with `WaveReveal`: a white button that a blue wave floods on hover. The other home page buttons use `btn-fill` with `ArrowFill`: a circled arrow that grows to fill the pill. Both follow Framer buttons the user chose, rebuilt because the originals only run in Framer.
- The contact links (GitHub, LinkedIn, Resume) follow a screenshot the user chose: three cards with 20px corners, each with a bare icon and a small arrow on top, then the name and a detail line. GitHub and LinkedIn use their solid marks, which `lucide-react` doesn't have. Below `md` the cards become compact rows. A thin line separates them from the form. There is no email card, because the form does that job.
- On the site, write "Resume", without accents.
- Buttons and filters are pills. Icons come from `lucide-react`, in a `tile` square or beside a label.
- Pages: `/` (photo banner, selected work, contact), `/about` (portrait, bio, stack, experience), `/projects` (every project, archive) and `/projects/[slug]`.
- Every project shows its real logo beside its name (except on the home page `HoverCard`s), on the light or dark tile it was drawn for (`Logos`). Photos, logos and screenshots keep their own colours.
- All content lives in `data/portfolio.ts` and follows the résumé in `public/`. Describe the part actually played in client work; don't claim client results as personal ones.
- Unknown facts stay marked `TODO`; never invent them.

## Hard Anti-Slop Rules (STRICT)
- NO coloured gradients, neon or coloured glows. Only neutral grey glows, in the hero and contact sections.
- NO glass cards. Background blur is for the sticky header only.
- NO cliché hero copy ("Passionate developer", "Turning ideas into reality", "Welcome to my digital garden").
- NO fake metrics ("100% client satisfaction"), progress bars for skills, or icons that don't label something.
- NO scroll-jacking, parallax or bouncy animations. Use CSS transitions (`150ms–200ms ease-out`) and one staggered page-load reveal. Six longer moves are allowed: the 700ms `HoverCard` opening, the 400ms `btn-fill` hover, the 1s `btn-wave` hover, native smooth scrolling to sections, a 250ms fade between pages (never on the first load, which it would slow down), and a 350ms crossfade when the theme changes. Always respect `prefers-reduced-motion`.
