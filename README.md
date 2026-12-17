# Bdentist — dental clinic CRM with a voice assistant

A working rebuild of the Dribbble shot [Dental Clinic CRM | SaaS Dashboard UI/UX | Healthcare Voice AI](https://dribbble.com/shots/27875508-Dental-Clinic-CRM-SaaS-Dashboard-UI-UX-Healthcare-Voice-AI) by **Dehtiarenko Nina**, written from scratch in React + TypeScript.

Nothing is lifted from the shot: no images, crops, frames or extracted assets. Every pixel is DOM, CSS and inline SVG, and the demo data is invented.

![Dashboard](screenshot.png)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```

## Design standard

Every screen follows [docs/ui-ux-playbook.md](docs/ui-ux-playbook.md): one type ramp, a 4/8 spacing scale, colour roles with the measured contrast ratios written down, the six states for every control, keyboard and focus rules, empty/loading/error contracts, and the breakpoints down to phone. Run the checks in its section 9 before shipping a build.

## What is in it

**Dashboard** — the screen from the shot.
- Top bar with the waveform mark, section pills, search (⌘K), Issue invoice, avatar.
- Greeting, clinic and date blocks, Today / Week / Month switch that re-scales the production chart.
- Today's schedule tab with the waitlist, recalls and no-shows counters, plus doctors-on-shift and chairs-busy pills.
- Patients Today: the next-up card with **Seat**, and a 4-chair × 09:00–18:00 timeline with appointment chips, open slots, an offer to waitlisted patients, the 15-minute-late flag and the 11:40 now-line. The All / Expected / In clinic / Finished filter actually filters the timeline.
- Production (lollipop chart, 88% of the daily plan), Chair Utilization (barcode bars per chair, orange under target), Clinical KPIs (radar with a dashed target polygon, 3 of 5 below target).
- Financial Snapshot: collected total, average ticket, patient balance, collection rate, progress bar and pending / deferred chips. "Send payment links" marks the overdue invoices.
- The voice bar at the bottom opens the assistant: it listens, then answers about the next patient, the free chairs and the money, with actions.

**Patients** — records table with search, balances and a detail panel.
**Analytics** — production by month, treatment mix, clinic KPIs.
**Finance** — invoices with payment links per invoice.
**Pulse** — live feed of what needs a decision, waitlist and recalls.

## Design language

Taken from the shot's own palette and type pages: Steel `#97A8BF`, Ink `#151617`, Periwinkle `#B8CBF7`, Butter `#FFE58A`, Ember `#D4562F`, Surface `#F4F5F6`. Type is **Urbanist** in three weights — Light for headings and key numbers, Regular for details, Medium for names and actions. The font is bundled locally (`src/fonts/`, SIL Open Font License).

## Scope and honesty

- The shot shows the Dashboard screen only. **Patients, Analytics, Finance and Pulse are my own**, drawn in the same language; they are not in the reference.
- No backend. Everything lives in `src/data.ts`; the interactions are local state.
- The avatars are initials, not the photos in the shot.
- Deep links for review: `?s=patients`, `?s=analytics`, `?s=finance`, `?s=pulse`, and `?voice=1&q=...` to open the assistant with a question.

## Structure

```
src/
  App.tsx      screens, cards, charts, voice assistant
  data.ts      demo data and design figures
  style.css    the whole stylesheet
  fonts/       Urbanist, bundled
```

Design credit: Dehtiarenko Nina (Dribbble). This is an independent study build, not affiliated with the author.
