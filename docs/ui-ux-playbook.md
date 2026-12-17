# Bdentist UI/UX playbook

The standard every build in this repo follows. It is written to be checked, not admired: each section ends with something you can grep, measure or tab through.

Applies to the React app in `src/`, the built output in `docs/`, and any new screen added to either.

---

## 0. Before you start

1. Read this file.
2. Open `src/style.css` `:root`. Every value below exists there as a token. If you need a value that is not in `:root`, you are adding a token, not a literal.
3. After the build, run the checks in section 9. A build that fails a check is not done.

Rules that override taste:

- No raw colour on text. Text colour comes from a token.
- No font size that is not on the ramp in 1.1.
- No interactive element without a visible focus state and a keyboard path.
- No data surface without an empty state.
- Nothing ships below 390px wide without being looked at at 390px.

---

## 1. Foundations

### 1.1 Type ramp

One ramp, 14 steps, roughly a 1.12 ratio. Sizes between steps are not allowed. `--fs-*` and `--lh-*` are paired: a step's line height belongs to it.

| Token | px | Line height | Weight | Used for |
| --- | --- | --- | --- | --- |
| `--fs-micro` | 10 | 1.2 | 500 | Badge numerals, timeline hour ticks, avatar initials, eyebrow labels |
| `--fs-2xs` | 11.5 | 1.35 | 400-500 | Column headers, metric labels, timestamps, chip meta, status pills |
| `--fs-xs` | 12.5 | 1.4 | 400-500 | Card subtitles, feed secondary lines, table secondary lines |
| `--fs-sm` | 13 | 1.45 | 400-500 | Default UI text: buttons, inputs, table cells, nav labels |
| `--fs-md` | 14.5 | 1.4 | 500 | Card titles, tab label, section headers |
| `--fs-base` | 16 | 1.35 | 400 | Metric values, panel titles |
| `--fs-lg` | 18 | 1.3 | 500 | Screen titles |
| `--fs-xl` | 21 | 1.25 | 400 | In-card metric numerals (chair utilisation) |
| `--fs-2xl` | 23 | 1.2 | 400 | Hero card name |
| `--fs-3xl` | 26 | 1.15 | 300 | Suffix on a display numeral (`%`) |
| `--fs-4xl` | 30 | 1.1 | 300 | Tile values |
| `--fs-5xl` | 38 | 1.05 | 300 | Financial display numeral |
| `--fs-6xl` | 44 | 1.05 | 300 | Greeting |
| `--fs-7xl` | 52 | 1.0 | 300 | Production percentage |

Rules:

- Line height is unitless and comes from the step. Do not set a one-off `line-height` on a heading.
- Multi-line body blocks keep their measured line height (`--lh-body: 1.45`) because it was tuned against the approved screenshot. Do not re-tune it per screen.
- Numerals that must line up in a column use `font-variant-numeric: tabular-nums`.
- Weight carries hierarchy as much as size: 300 for display numerals, 400 for body, 500 for labels and actions, 600 only for avatar initials.

### 1.2 Spacing

Base unit 4px. Layout spacing uses the 4/8 scale only:

`4 8 12 16 20 24 32 40 48` → `--sp-1` … `--sp-9`

- Card padding: `--sp-4` (`16px`).
- Gap between cards in a grid: `--gutter` (`14px`). This is the one documented off-scale value: it was measured from the approved screenshot and changing it moves every card. It is a token so it can be changed in one place, not a licence to invent other 14s.
- Inside a component, optical nudges of 1px or 2px are allowed (icon baselines, badge offsets). They are not layout spacing.
- Vertical rhythm between sections: `--sp-4` between cards, `--sp-5` before a section heading.

### 1.3 Layout and grid

- Page: max-width `1440px`, centred, horizontal padding `--sp-5` (`20px`) above 900px, `--sp-3` (`12px`) below.
- Gutter: `--gutter`.
- Column sets in use: `grid3` (1.02fr / 1.32fr / 0.62fr), `row-2` (1fr / 1fr), `tiles` (4 × 1fr), `patients-body` (252px + 1fr). A new screen uses one of these, not a new ad-hoc grid.
- Nothing may rely on a horizontal scrollbar for its main content above 390px. The appointment timeline is the single documented exception (section 8).

### 1.4 Colour roles

Two layers: a palette in `:root` and roles that point at it. Components use roles.

| Role token | Value | Where |
| --- | --- | --- |
| `--ink` | `#151617` | Primary text, filled actions, active pill |
| `--ink-soft` | `#2c2f31` | Text on light chips, icon strokes |
| `--muted` | `#5b626b` | Secondary text: subtitles, labels, table meta |
| `--muted-2` | `#666d76` | Tertiary text: timestamps, keyboard hints, empty notes |
| `--surface` / `--card` | `#f5f5f6` | Page and card background |
| `--raise` | `#ffffff` | Raised white chips, icon buttons on cards |
| `--line` | `#e7e9ec` | Hairline rules and table borders |
| `--peri` | `#b8cbf7` | Accent fill (soft), chips, offer surfaces |
| `--peri-deep` | `#6f86d8` | Accent graphic: chart dots, mix bars |
| `--butter` | `#ffe58a` | Attention fill: unconfirmed, pending money |
| `--ember` | `#d4562f` | Graphic only: now line, late marker, under-target bars |
| `--ember-ink` | `#b8431f` | Fill behind white text (late and now badges) |
| `--focus` | `#2f5bd7` | Focus ring, and nothing else |
| `--finish` | `#848b94` | Large grey numerals (financial display) |
| `--on-ink` | `#ffffff` | Text on `--ink` and other dark surfaces |
| `--muted-strong` | `#5c646d` | Dense meta inside grey chips (progress tag, legend values) |
| `--greet-mute` | `#7f8892` | The name inside the greeting (large text only) |
| `--grey-chip` | `#eceef0` | Neutral chip and pill fill |
| `--ok-ink` / `--ok-bg` | `#3f6b45` / `#e6efe6` | Status: finished, in lobby |
| `--warn-ink` / `--warn-bg` | `#9c4527` / `#fbe6de` | Status: no-show |
| `--wait-ink` | `#6b5510` | Status: unconfirmed, on `--butter` |
| `--peri-ink` | `#26365e` | Status: in clinic, on `--peri` |
| `--chip-warn-ink` / `--chip-warn-bg` | `#8a5c45` / `#fdf6ec` | Warning appointment chip and its meta |

Never put `--muted` on `--peri` (3.57:1, fails). Accent surfaces take `--ink`.

### 1.5 Contrast, measured

Minimums: 4.5:1 for text under 24px, 3:1 for text at or above 24px and for graphics that carry meaning (chart marks, status dots, focus rings, icon-only buttons). Ratios below are computed from the values in `:root`, not estimated.

| Pair | Ratio | Min | Pass |
| --- | --- | --- | --- |
| `--ink` on `--card` | 16.63 | 4.5 | yes |
| `--muted` on `--card` | 5.66 | 4.5 | yes |
| `--muted` on `--raise` | 6.17 | 4.5 | yes |
| `--muted` on grey chip `#eceef0` | 5.30 | 4.5 | yes |
| `--muted-2` on `--card` | 4.80 | 4.5 | yes |
| `--muted-2` on `--raise` | 5.23 | 4.5 | yes |
| white on `--ink` | 18.12 | 4.5 | yes |
| `rgba(255,255,255,.62)` on `--ink` | 7.45 | 4.5 | yes |
| `rgba(255,255,255,.50)` on `--ink` | 5.25 | 3.0 | yes |
| white on `--ember-ink` | 5.44 | 4.5 | yes |
| `--ink` on `--peri` | 11.15 | 4.5 | yes |
| `rgba(21,22,23,.72)` on `--peri` | 5.56 | 4.5 | yes |
| `#6b5510` on `--butter` | 5.74 | 4.5 | yes |
| `rgba(21,22,23,.62)` on `--butter` | 4.67 | 4.5 | yes |
| status ok `#3f6b45` on `#e6efe6` | 5.25 | 4.5 | yes |
| status warn `#9c4527` on `#fbe6de` | 5.31 | 4.5 | yes |
| status peri `#26365e` on `--peri` | 7.29 | 4.5 | yes |
| warning chip meta `#8a5c45` on `#fdf6ec` | 5.29 | 4.5 | yes |
| hero card `--ink` on lightest stop `#bfb6dd` | 9.45 | 4.5 | yes |
| hero card `rgba(21,22,23,.85)` on `#bfb6dd` | 7.03 | 4.5 | yes |
| hero card `rgba(21,22,23,.72)` on `#bfb6dd` | 5.06 | 4.5 | yes |
| `--finish` on `--card` | 3.16 | 3.0 (38px) | yes |
| `--ember` on `--card` (graphic) | 3.73 | 3.0 | yes |
| `--peri-deep` on `--card` (graphic) | 3.17 | 3.0 | yes |
| `--focus` on `--card` | 5.36 | 3.0 | yes |
| `--focus` on `--raise` | 5.84 | 3.0 | yes |
| avatar gradient light stop, white initials | 6.43 | 4.5 | yes |
| doctor stack gradients, white initials | 5.15 / 5.17 / 6.84 | 4.5 | yes |

Rules:

- A new colour pair goes in this table with its ratio before it goes in the CSS.
- Text on a gradient or image is checked against the lightest stop it sits on.
- Pastel fills never carry white text. If a surface is too light for white, the text goes dark, not the other way round.
- Opacity on white text over `--ink` is allowed down to `.5`; below that it fails and must not be used for text.

### 1.6 Radius, elevation, motion

- Radius: `--r-card: 26px`, `--r-chip: 13px`, `--r-pill: 999px`, `--r-dialog: 24px`.
- Elevation: `--shadow-card`, `--shadow-pop`. Two levels only. A third is a bug.
- Motion: `--dur-fast: 120ms`, `--dur-base: 180ms`, `--ease: cubic-bezier(.2,.6,.2,1)`. Motion is feedback (hover lift, panel entry, busy spinner), never decoration.

---

## 2. Component states

Every interactive element ships all six. The CSS contract:

```css
.x { }                                  /* default */
.x:hover { }                            /* pointer only, never the sole affordance */
.x:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
.x:active { }                           /* pressed: 1px down or 4% darker */
.x:disabled, .x[aria-disabled="true"] { opacity: .45; cursor: not-allowed; }
.x[aria-busy="true"] { }                /* spinner in the element, label stays, pointer blocked */
```

| Control | Default | Hover | Focus-visible | Active | Disabled | Loading |
| --- | --- | --- | --- | --- | --- | --- |
| `button` (all) | token bg | bg step or lift | 2px `--focus` ring, 2px offset | 1px down | `.45` opacity | `aria-busy`, spinner before label |
| `.navlink` | `#f7f8f9` | `--raise` | ring | 1px down | n/a | n/a |
| `.iconbtn`, `.ic` | `#f7f8f9` / white | `--raise` / `#f0f1f3` | ring | 1px down | `.45` | spinner replaces icon |
| `.seg button` | transparent | `--raise` | ring | 1px down | `.45` | n/a |
| `.pill` | `rgba(255,255,255,.38)` | `.62` | ring | 1px down | `.45` | n/a |
| `.ghost` | `#f7f8f9` | `--raise` | ring | 1px down | `.45` | `aria-busy` + spinner |
| `.chip` | card | lift 1px + shadow | ring inside the chip | 1px down | `.45` | n/a |
| `.paybtn`, `.recall-btn` | `--peri` | `#c7d6f9` | ring | 1px down | `.45` | `aria-busy` + spinner |
| `.btn-seat` | `--ink` | `#000` | ring | 1px down | `.45` | `aria-busy` + spinner |
| `.vchip`, `.micbtn` | white `.12` on ink | `.22` | ring (light) | 1px down | `.45` | n/a |
| `table tr[role="button"]` | transparent | row tint | ring on the row | row tint deeper | n/a | n/a |

Rules:

- Focus is never removed without a replacement. `outline: none` on a focusable element is a bug unless the same element has `:focus-visible` styling.
- `:focus-visible`, not `:focus`: pointer clicks do not draw a ring, keyboard focus always does.
- Hover is never the only way to reach something. Every hover affordance has a keyboard equivalent.
- Busy state: `aria-busy="true"` on the control, `pointer-events: none`, spinner from `--dur-*`, label text unchanged so the button does not jump.

---

## 3. Keyboard and focus

- Document order equals visual order. If it does not, fix the markup, not the tabindex.
- First tab stop in the document is the skip link (`.skip-link`), visible on focus, jumping to `#main`.
- Every icon-only button has an `aria-label`. Decorative SVG is `aria-hidden="true"` and `focusable="false"`.
- Clickable rows are `role="button"`, `tabindex="0"`, and handle Enter and Space. A `div` or `tr` with only `onClick` is a bug.
- A dialog: `role="dialog"`, `aria-modal="true"`, `aria-label`, focus moves to the first control on open, Escape closes, focus returns to the element that opened it, Tab cycles inside it.
- The app-level shortcut that the UI advertises must work. The search shows `⌘K` / `Ctrl K`; it focuses the search field. Escape leaves the field.
- Status changes that are not focus moves are announced: toasts are `role="status" aria-live="polite"`, the assistant's answer region is `aria-live="polite"`.
- Screen changes move focus to the screen heading (or the `<main>`), and set `document.title`.

## 4. Hit areas

- Minimum 24 × 24 CSS px for any target (WCAG 2.2 AA), 44 × 44 on touch.
- Below `@media (pointer: coarse)` every control in the table above gets `min-height: 44px` and at least 8px between neighbours.
- Dense desktop controls may stay at 30-36px on a fine pointer. They must still have 8px of separation.
- Exception: appointment chips inside the timeline scale with the slot, so a 15 minute slot is narrower than 44px. The timeline is scrolled rather than compressed on touch (section 8), and the chip keeps its full row height.

## 5. Data surfaces

Every surface that renders a collection ships three states.

**Empty.** Reachable and written, not a blank box.

```jsx
<div className="empty">
  <p className="empty-t">No patients match "iryna"</p>
  <p className="empty-s">Try a name, a treatment or a status.</p>
  <button className="ghost" onClick={clear}>Clear search</button>
</div>
```

The empty state names the filter that produced it and offers the way out. A list that is legitimately empty says so plainly ("No recalls due this week").

**Loading.** Skeletons for a first load, `aria-busy` on the region, `role="status"` with a short text for screen readers. Never a spinner on top of stale content.

**Error.** The surface keeps its frame, states what failed, offers retry, and never blanks the page. Errors are written in the same voice as the rest of the UI: what happened, what to do next.

Current build: the data is local and static. The empty state is wired for the patient search (reachable by typing a name that does not exist) and for the waitlist and recalls lists, which render a note when their data is empty. There is no fetch, so there is no loading or error path to wire yet; the busy state on the three actions that change data covers the loading contract. When a backend arrives, the three states above are the contract.

## 6. Content and formatting

- Money: `Intl.NumberFormat('en-US', { style: 'currency', currency: 'UAH', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })` → `₴9,680`. One helper, `money()` in `src/data.ts`. Never string-concatenate a currency symbol.
- Numbers in columns: tabular figures, no thousands separator below 1000, one decimal place at most for percentages.
- Percentages: integer plus `%`, no space.
- Dates: `Thu, 29 Oct` for a day label, `29 Oct` inside a sentence. Times: 24 hour, `11:40`, no leading zero on the hour.
- A date or time rendered in the UI is wrapped in `<time dateTime="…">` with an ISO value.
- Counts: `3 patients`, `1 patient`. No `1 patients`.
- Capitalisation: sentence case everywhere, including buttons and table headers. No title case, no all caps except the 9px eyebrow label, which uses `text-transform: uppercase` with `.12em` tracking.
- Truncation: one line with `text-overflow: ellipsis` and a `title` carrying the full string. Never clip a number.
- Empty values are `—`, not `0`, not blank.

## 7. Motion and preferences

- `@media (prefers-reduced-motion: reduce)`: all animation and transition durations collapse to `0.01ms`, the voice waveform becomes a static bar set, and no panel slides.
- Nothing flashes more than three times per second.
- Animations are `transform`/`opacity` only.

## 8. Responsive

Breakpoints, and what each one changes:

| Width | Layout |
| --- | --- |
| ≥ 1280 | Full desktop: `grid3` three columns, `tiles` four, timeline full width |
| 1100-1279 | `grid3` two columns, KPI card spans both, `tiles` two columns, greeting `--fs-5xl`, next-up card becomes a horizontal strip above the timeline |
| 900-1099 | `grid3` one column, `row-2` one column, schedule tab row wraps (the tab becomes a pill), nav scrolls horizontally |
| 720-899 | Top bar splits into two rows, search takes the full row, tables scroll inside their card |
| < 720 | Phone: nav is one scrolling row, header buttons go icon-only, `tiles` two columns, tables stack into labelled rows (`.table.stacked`; the old `.stack` name clashed with the avatar stack and made desktop tables `inline-flex`), voice bar and panel go full width minus `--sp-3`, page padding `--sp-3` |
| < 390 | Not supported. Nothing is designed below this; check that it degrades, do not design for it |

Rules:

- The appointment timeline is a time grid with a 920px minimum track. Compressing it destroys the meaning of position, so below that width it scrolls horizontally inside its card with a visible edge fade. The hour header scrolls with the rows.
- Tables scroll horizontally inside their card down to 720px. Below that they stack: each row becomes a block with the name and status on top and the other cells as labelled lines (`data-label`).
- Touch targets grow per section 4.
- Test at 1440, 1100, 900, 768, 390 before shipping.

## 9. Definition of done

Run these, all of them, and look at the screenshots.

```bash
# 1. no off-ramp font sizes
grep -nE 'font-size:\s*[0-9]' src/style.css && echo FAIL || echo ok

# 2. no raw text colours (hex outside :root is only allowed for borders, tracks and gradients)
grep -nE '[^-]color:\s*#' src/style.css && echo FAIL || echo ok

# 3. no focusable element without a focus style
grep -c 'focus-visible' src/style.css        # must be >= 1 and cover the interactive set

# 4. types and build
npm run typecheck && npm run build
```

Then, by hand:

- Tab from the top: skip link, nav, search, actions, timeline chips, table rows, dialog. Every stop shows a ring and the order matches the page.
- Enter and Space both activate a clickable row and a chip.
- Escape closes the assistant panel and returns focus to the mic button.
- `⌘K` / `Ctrl K` focuses search.
- Search a patient that does not exist: the empty state appears with a way out.
- Zoom the browser to 200%: no text clipped, no horizontal scrollbar on the page.
- Reduce motion at the OS level: the waveform is static, panels appear without sliding.
- Screenshot at 1440, 1100, 900, 768, 390 and compare against the previous build. Anything that moved that you did not intend is a regression.

---

## Appendix: audit of 2026-12-17

The first pass against this playbook, on the build that was approved visually. The approved layout, palette and type sizes were treated as fixed; only the items below changed.

### Found and fixed

1. **Secondary text failed contrast across the app.** `--muted #8b929b` measured 2.88:1 on the card, `--muted-2 #a6adb5` 2.08:1, and `#9aa1a9` (timeline ticks, dashed slots) 2.40:1. Every subtitle, table meta line, metric label and timestamp was below 4.5:1. Moved to `--muted #5b626b` (5.66) and `--muted-2 #666d76` (4.80). The hierarchy between the two steps is kept, and both now pass.
2. **White text on the pastel hero card.** The next-up card carried white at 66% and 78% opacity on `#8fa3e8`: 1.86:1 and 2.06:1. No white on that gradient can reach 4.5:1 without turning the card into a dark indigo, so the text went dark instead: `--ink` at 100%, 85% and 72%, measuring 9.45, 7.03 and 5.06 against the lightest stop. This is the one visible change in the pass.
3. **White on `--ember` was 4.06:1** on the "15m late" and "11:40" badges at 9-9.5px. Those two fills moved to `--ember-ink #b8431f` (5.44). `--ember` itself stays for lines, dots and bars where it measures 3.73 against the card.
4. **Grey status and chip text** sat at 4.02-4.26:1 (`#6d757e` on `#eceef0`, `#9c6a52` on `#fdf6ec`). Moved to `--muted` (5.30) and `#8a5c45` (5.29).
5. **Avatar initials** were white on light gradient stops, 2.6:1. Gradients darkened; the lightest stop now measures 5.15.
6. **Accent graphics were below 3:1.** Chart dots and treatment-mix bars used `--peri-deep #8fa3e8` (2.25 on card) and the radar target line `#b9c0c7` (2.11). Now `#6f86d8` (3.17) and `#848b94` (3.16).
7. **No focus styles at all.** There was no `:focus-visible` rule in the stylesheet, and `.search input` set `outline: none`, so keyboard focus on search was invisible. Added a single ring (`2px --focus`, 2px offset) for every interactive element, a `:focus-within` ring on the search field, and removed the blanket `outline: none`.
8. **Rows were mouse-only.** Patient table rows were `<tr onClick>` with no tabindex, no role and no key handling. Now `role="button"`, `tabindex="0"`, Enter and Space, and `aria-pressed` on the selected row.
9. **The advertised shortcut did nothing.** The search box showed `⌘K` with no handler. Added `⌘K` / `Ctrl K` to focus it, Escape to leave.
10. **The assistant panel was not a dialog.** It had no role, no label, no Escape, no focus move and no focus return. Now `role="dialog" aria-modal="true"`, Escape closes, focus enters on open and returns to the mic button, Tab cycles inside.
11. **No landmarks, no skip link, no live regions.** Added `<nav aria-label>`, `<main id="main">`, the skip link, `aria-current` on the active nav item, `role="status"` on the toast, `aria-live="polite"` on the assistant answer, `aria-hidden` on decorative SVG, and `aria-label` on every icon-only button. Screen changes now update `document.title`.
12. **Segmented controls had no state for assistive tech.** Today/Week/Month, All/Expected/In clinic/Finished and the Patients/Finance equivalents now carry `aria-pressed` inside a labelled `role="group"`.
13. **Missing states.** No hover on `.ic`, no pressed state anywhere, no disabled state, no busy state on the three actions that change data (Seat, Send payment links, Send all payment links), and no empty state for the patient search. All added. The actions now set `aria-busy` and block repeat clicks while they run.
14. **Nothing worked below 1100px.** The only breakpoint was 1180px, where `grid3` went to two columns and everything else stayed put: the timeline squeezed to unreadable, the top bar overflowed, tables clipped. Added the breakpoint set in section 8, including the scrolling timeline, stacked hero card, full-width voice bar and a phone layout.
15. **Reduced motion was ignored.** The waveform and all transitions animated regardless. Added the media query in section 7.
16. **Money was string-concatenated.** `'₴' + n.toLocaleString()` broke on negatives and ignored locale rules. Replaced with `Intl.NumberFormat`. The rendered string is unchanged.
17. **Dates were plain text.** The header date is now a `<time dateTime>` element.

### Deliberately left

- **Layout gutters stay at 14px.** On the 4/8 scale they would be 16, which moves every card by 2px. That is a visual change, not an accessibility fix, so it is a token (`--gutter`) with a note, not a silent edit.
- **Component-internal optical values** (1-2px offsets in chips, badges and icon baselines) are untouched.
- **Loading and error states are not wired** because there is no data layer. The contracts are written in section 5 and the CSS hooks exist.
- **The timeline chips stay narrower than 44px** for short slots. The fix is the horizontal scroll, not a wider chip.
- **Type sizes only moved where a value was off the ramp by 0.5-1px** (9.5 → 10.5, 11 → 11.5, 12 → 12.5, 15.5 → 16, and the 36px greeting at the 1100 breakpoint to 38). Nothing visible moved.

### How this pass was verified

- `npm run typecheck` and `npm run build` clean.
- Screenshots at 1440 for all five screens, before and after, pixel-diffed: the only differing regions are the text colours listed above.
- Screenshots at 1100, 900, 768 and 390 after the change.
- Keyboard pass: skip link, nav, search, actions, chips, rows, dialog, Escape, focus return.

## Appendix: second pass, 2026-12-17

A UI and UX pass on the live build, viewed in a browser at 1440, 1100, 900, 768 and 390.

### Found and fixed

1. **The bundled font had no basic letters.** `src/fonts/urbanist.woff2` was only the latin-ext subset (194 characters, no a-z or digits), so every page rendered in fallback fonts and the radar labels in a serif. Replaced with the latin and latin-ext variable subsets from `@fontsource-variable/urbanist` 5.3.1 (OFL, `src/fonts/OFL.txt`), split by `unicode-range` so the ₴ sign still comes from latin-ext. Added a real fallback stack in `--font`.
2. **Small type was too small to read.** The ramp moved up: micro 9 → 10, 2xs 10.5 → 11.5, xs 11.5 → 12.5, sm 12.5 → 13.
3. **The timeline scrolled sideways at 1440 and its chips collided.** The 18:00 label pushed past the card, chips at 09:xx covered the chair labels, the "15m late" badge was clipped, the Unconfirmed badge covered the patient name, and the now line ran over chip text. The chair labels now sit in their own gutter (`--tl-gut`), the last hour label aligns to the end, badges sit on the chip's top edge above the now line, and short slots get a compact chip (`.chip.short`).
4. **Schedule data contradicted itself.** The waitlist offer chip overlapped Viktor's 16:30 visit, a "15 min" open slot overlapped another visit, Mariia's time differed between the timeline and the patient list, next-up showed the wrong chair and doctor, Recalls showed 9 when there were 4, and the voice bar named "Dr. Melnik" at 3:15 when the next opening is 12:00 with Dr. Melnyk. All now come from the same data.
5. **Pages overflowed at 900 and 768.** The schedule pills forced a 965-973px page. The tab row now wraps below 1100.
6. **Phone layouts broke.** Chair bars covered the chair text, the patient and finance tables were cut off, the nav took three rows, and the header wrapped. Fixed with the phone rules in section 8.
7. **Controls that did nothing now go somewhere.** Waitlist, Recalls, open slots, the offer chip and "Recall 4 patients" open Pulse; the card arrows open Patients and Finance; Issue invoice opens Finance; global search on Enter filters the patient list.
8. **The range switch showed twice on Analytics and appeared on screens it did not affect.** It now shows on the dashboard only; Analytics has its own switch that changes its chart.
9. **Sending a payment link marked the invoice Paid.** It now shows "link sent" and keeps the balance open.
10. **The voice panel's close button covered the answer label.** Padding added, and the bar's own close button only shows while the panel is open.
11. **The next-up hero card did nothing.** Seat only showed a toast. It now seats the patient (their chip turns dark, the In clinic and chairs-busy counts update) and moves the next visit up. A patient who has not arrived gets Check in first, then Seat. Both actions offer Undo in the toast, and when the day is done the card says no one is waiting. The voice answer for the next patient follows the same state.

### How this pass was verified

- `tsc --noEmit` and `vite build` clean; the greps in section 9 return nothing.
- Headless Chromium screenshots at 1440, 1100, 900, 768 and 390 for every screen: page `scrollWidth` equals the viewport at every width, and both Urbanist faces load.

## Appendix: third pass, 2026-12-17

Five areas, built in this CRM's own design language (no third-party shot copied).

1. **Dark theme.** Every surface, fill, chart and SVG colour that was raw hex is now a token in `:root`, and `:root[data-theme='dark']` overrides them. Solid "ink" fills invert (light fill, dark text), so every `--ink`/`--on-ink` pair keeps working. Coloured fills (peri, butter, the hero) keep dark text through `--on-accent`; fills that stay dark in both themes (avatars, the late tab, the voice bar and panel) use `--on-dark`. Measured dark pairs are all 5:1 or better (muted on card 7.5, on-ink-dim on ink 5.5, wait-ink on butter 5.0). The radar draws from `--radar-*` tokens through `style`, because CSS variables do not work in SVG presentation attributes.
2. **Display settings.** The sliders button in the top bar opens Theme (Light, Dark, Auto) and Density (Comfortable, Compact). Both are saved in `localStorage` (`bd-theme`, `bd-density`) and applied by an inline script in `index.html` before first paint, so there is no light flash. `?theme=` and `?density=` set them for screenshots.
3. **Compact density.** `:root[data-density='compact']` tightens timeline rows (62 → 50px), chips (46 → 42px, with room for the late and Unconfirmed tabs), card padding, grid gaps, table cells and feed rows. Layout and type sizes do not change.
4. **KPI card.** From 1279px down, where the card spans the row, the KPI list shows beside the radar: value against target with a bar and a target tick, below-target rows in the warning colour. At 1280 and up the same list stays visually hidden for screen readers. Below 720 it stacks under the radar.
5. **Timeline visit card.** Every visit chip opens a card (`.vsheet`) with time, chair, doctor, status, phone, balance and last visit, and actions that follow the visit's state: Check in, Seat (blocked while the chair is busy, with a Finish that visit link), Finish visit, Send reminder, Mark no-show (only once the start time has passed), Open invoices, Offer the slot, Patient record. Every state change offers Undo. Escape closes it and returns focus to the chip. While it is open, toasts move to the top so they never cover it.
6. **Busy chairs block seating.** The hero card's Seat is disabled with "Chair N busy" while another patient is in that chair, and offers "Finish {name}'s visit".
7. **Timeline edge fade.** When the timeline scrolls sideways, the side with more to show fades out (`.tl-scroll.fade-l` / `.fade-r`, set from scroll position and a ResizeObserver).
8. **Lumi answers from the data.** The panel has a typed input (focused on open, `/` opens it from anywhere). Questions are matched to intents (next patient, a chair, late visits, open slots, unconfirmed visits, overdue invoices, the waitlist offer, "what needs my attention") and answered from the live schedule state, with up to three action chips that really act (check in, seat, finish, remind, send payment links, send the offer). Unknown questions get a short list of what Lumi can answer. The voice bar's next open slot and suggestion count are computed and clickable.
9. **Data fix.** The 16:30 offer said "3 waitlisted fit", but Natalia Bondar only takes mornings. It now says 2 and names who it suits.
10. **Regression fixed.** The second pass named the phone table class `.stack`, which clashed with the avatar `.stack` (`display: inline-flex`) and squeezed the Patients and Finance tables at desktop widths. It is now `.table.stacked`.

### How this pass was verified

- `tsc --noEmit` and `vite build` clean.
- Headless Chromium at 1440, 1280, 1100, 900, 768 and 390, light and dark, every screen: `scrollWidth` equals the viewport everywhere and both Urbanist faces load.
- A scripted click-through: seat, check in, the busy-chair block, finish, seat again, the visit card's reminder, Escape and focus return, `/` to open Lumi, typed questions, an action chip, the help answer, and the display menu persisting across a reload. No page errors.

## Appendix: fourth pass, 2026-12-17 (one design language on every screen)

Patients, Analytics, Finance and Pulse now use the dashboard's own components instead of plain headers and tiles:

1. **ScreenTop:** the folder tab with a count badge that joins the main card, quick-filter pills (they toggle, `aria-pressed`), and live fact pills on the right.
2. **CardHead:** round title icon, title and subline, with search, a `seg small` filter with counts and an icon button on the right.
3. **Hero:** the peri next-up card, holding the one thing to act on: the next or selected patient (with the live visit action and a link to the visit card), the period's production, the overdue invoices, the most urgent feed item.
4. **Shared cards:** `ChairUtilCard`, `KpiCard` and `FinSnapshot` are extracted from the dashboard and reused on Analytics and Finance.
5. **Avatars** (initials on the dashboard's doctor gradients) in every patient list, and `recall-btn` actions at the foot of each stat card.
6. Patients reads live visit state, so check-ins, seating, reminders and finishes match the dashboard, and the visit card opens from the patients screen too. Finance shares the dashboard's payment-link state.

Checked: tsc and build, every screen light and dark at 1441/1440/1280/1100/768/390 with no sideways scroll, the click-through flows on Patients, Finance, Pulse and Analytics, and the dashboard flow test again.

## Appendix: fifth pass, 2026-12-17 (every screen says what matters and what to do)

Each screen now opens with a short "what needs you" card. Every tile is one fact, one line on why it matters, and one button that deals with it. All of it is worked out from the live schedule, invoices, KPIs and chairs, so handling something anywhere updates every screen.

- **Patients, "What needs you today":** who to collect from before they leave (in the chair and owing), who hasn't confirmed (with a working "Send reminders"), who missed their visit (with today's free slots), and today's first visit (opens the visit card). Rows carry small flags: "Collect ₴…", "First visit", "Rebook".
- **Analytics, "What the numbers say":** the biggest KPI gap, the KPI that is close to target with the action that closes it (recalls), the least used chair and its gap, and the month's trend.
- **Finance, "Where the money is":** everyone who owes money is in the clinic today (who is in the chair, who comes later), the biggest balance and its share, and what falls due next. The Due column now says "1 day overdue" or "in 4 days".
- **Pulse:** the feed is built from the live day and grouped into Now and Later today. The hero is the most urgent open item with its real action (seat, send links, finish, remind, send the offer, find a slot). Handled items show as done; the count is what is still open.
- **Data fix:** Olena Hnatiuk and Iryna Kovalenko showed a balance on Patients while Finance showed their invoices paid. Their balances are now 0, so Patients and Finance agree (₴13,600 open on both).
- **State fix:** payment links sent from Finance now live in App, so they survive leaving the screen and Pulse sees them.

## Appendix: sixth pass, 2026-12-17 (charts by the dataviz rules, code review, cleanup)

- **Production chart (Analytics):** bars start at zero against clean ticks (₴500K, ₴1M), 24px wide with a 4px rounded top and a square base. Only the current and the peak column carry a number; every column shows its value in a tooltip on hover or keyboard focus. The chart is one tab stop and the arrow keys move between columns. A Chart / Table switch shows the same numbers as a table.
- **Done vs booked:** in Today and Week, the points after "now" are drawn dashed and labelled booked, with a Done / Now / Booked legend. The hero only counts what has happened ("This week so far", "Busiest hour" from finished hours). The dashboard stems follow the same rule and have no fixed floor any more, so their height is proportional.
- **Clinical KPIs:** the radar is replaced by a meter list (one bar per KPI against its own dashed target tick). Below-target rows say "below" in a status pill, so the state never rests on colour alone.
- **Chair utilization:** a dashed 75% target tick on each chair and a "below" pill on chairs under it.
- **Treatment mix:** the track is now 100% of visits, so each bar shows its real share (before, the leader filled the whole track).
- **Code:** one `productionSeries(range)` builder feeds both charts; the week data lives in one place; the dashed target tick, the small status pill, the tooltip and the legend reuse existing styles; the unused radar component and its tokens are gone.

## Appendix: seventh pass, 2026-12-17 (design review fixes, no logic changes)

- **Contrast:** cards are white on a greyer page; things inside a card (insight tiles, icon circles, segmented controls) use a light grey inset; menus and the Lumi sheet stay white through a new `--pop` token. Big numbers moved from weight 300 to 400.
- **Header:** the greeting is a small line; the headline is the day ("11 visits today · 3 things need you"), using the same count as the voice bar's suggestions.
- **Hero card:** the purple-to-pink gradient is now a calm peri. On Analytics the hero is a plain inset (`<Hero plain>`), because it is a summary, not an action.
- **Chair utilization:** plain 8px bars with a rounded end and the dashed 75% target, in place of the striped bars.
- **Hierarchy:** the first insight tile (the most important) sits forward with a border, shadow and a bigger line. The voice bar moved to the bottom right so it no longer covers the middle of the page.
- **States:** empty states were already in place for lists that can empty. Loading and error looks need real data loading, which is logic, so they were left for when the app talks to a backend.

## Appendix: schedule quick tabs (eighth pass)

- Waitlist, Recalls and No-shows above the dashboard card are now filters for the timeline, not links to Pulse. Each is a toggle (`aria-pressed`, a small x when on); pressing it again, or any of All / Expected / In clinic / Finished, shows the whole day again.
- Waitlist keeps the open slots and the 16:30 offer; Recalls keeps the open slots; No-shows keeps the no-show visits. The card title says what is shown, and the panel on the left lists the people behind the tab with its one action.
- On narrow screens the timeline scrolls to the first thing the tab kept, and the chair names stay pinned on the left while it scrolls (the visits slide under them).
- Pills everywhere are brighter (white at 72% on the light page) so they no longer look disabled.
