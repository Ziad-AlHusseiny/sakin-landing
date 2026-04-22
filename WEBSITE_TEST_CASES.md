# Sakin landing — test cases

Use this for manual QA and release checks. Automated checks live in `src/**/*.test.tsx` (`npm run test:run`).

## Smoke & layout

| ID | Steps | Expected |
|----|--------|----------|
| S1 | Open the site (cold load, empty cache). | Page renders without a blank screen; hero, header, and background visible. |
| S2 | Scroll from top to footer. | Sections appear in order: hero → stats strip → path → about → journal → contact → footer. No overlapping text that blocks reading. |
| S3 | Resize window: mobile (~375px), tablet, desktop. | Header shows hamburger on small widths; desktop nav and “Begin journey” visible on `md+`. No horizontal overflow. |

## Internationalization

| ID | Steps | Expected |
|----|--------|----------|
| I1 | Clear `localStorage`, reload. | Default copy is **English**; `<html lang="en" dir="ltr">`. |
| I2 | Click the language control in the header (e.g. label for switching to Arabic). | Copy switches to Arabic; `<html lang="ar" dir="rtl">`. Preference stored under `sakin-lang`. |
| I3 | Reload after I2. | Language persists. |
| I4 | Open mobile menu, switch language, tap a nav link. | Menu closes; anchor navigation works; strings match selected language. |

## Navigation & CTAs

| ID | Steps | Expected |
|----|--------|----------|
| N1 | From hero, use “Read latest essays” / journal link. | Scroll or focus lands on `#journal`. |
| N2 | Footer links (Home, Path, Journal, Contact). | Each jumps to the correct `#` section. |
| N3 | Contact “Email us”. | Opens `mailto:hello@sakin.studio`. |
| N4 | Designer credit “Ziad Al-Husseiny on LinkedIn”. | Opens LinkedIn in a new tab (`rel` includes `noopener`). |

## Media & motion

| ID | Steps | Expected |
|----|--------|----------|
| M1 | Inspect hero `<video>` (when motion-safe and Save-Data is off). | `autoplay`, `muted`, `loop`, `playsInline` present; `<source>` appears after a short idle deferral (no huge immediate download). |
| M1b | OS “reduce motion” **on**, or enable Save-Data. | No hero `<video>`; gradient + stars still show. |
| M2 | Slow network (DevTools throttling). | Page stays usable while video buffers; text and nav remain interactive. |

## Performance & “heavy” behavior (subjective + measurable)

The page combines a **full-screen MP4**, **animated gradient**, **star layers**, **backdrop blur**, and **scroll-driven header** updates. That can feel heavy on low-end devices or when the network is slow.

| ID | Steps | Expected / note |
|----|--------|------------------|
| P1 | Chrome DevTools → **Performance**: record 10s while scrolling. | Main thread not continuously pegged; no long tasks blocking input for hundreds of ms every frame (investigate if so). |
| P2 | Lighthouse (mobile). | Review **LCP**, **TBT**, **CLS**; large video often dominates LCP or bandwidth—document baseline and regressions. |
| P3 | Activity Monitor / Task Manager: watch CPU/GPU while idle on the page. | Note baseline; compare after future changes (fewer layers, poster image, `prefers-reduced-motion`, etc.). |
| P4 | Enable **prefers-reduced-motion** (OS or DevTools emulate). | *Future enhancement:* consider reducing or pausing non-essential animation when this is set. |
| P5 | Memory tab: load, scroll full page, idle 1 min. | No unbounded DOM/node growth from repeated mounts (sanity check). |

## Accessibility (spot checks)

| ID | Steps | Expected |
|----|--------|----------|
| A1 | Tab through header, hero CTAs, footer. | Focus visible; order logical. |
| A2 | Screen reader (optional): landmark for header, main sections. | Headings and `aria-label`s on stats/footer nav read sensibly. |

---

**Automated coverage today:** English default, `localStorage` language, `documentElement` `lang`/`dir`, section IDs, hero video flags, Arabic toggle via header control, mailto and designer link (`npm run test:run`).
