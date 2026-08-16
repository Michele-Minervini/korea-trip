# Korea — Michele & Selene, 22 Aug – 11 Sep 2026

**→ [michele-minervini.github.io/korea-trip](https://michele-minervini.github.io/korea-trip/)**

A single-file, mobile-first travel dashboard: day-by-day plan, meals, intercity and
intracity transport, and practical information. Built around the AQIS 2026 conference at
KAIST Daejeon (24–28 Aug) and four hotel bases — Daejeon, Gyeongju, Busan, Seoul.

## Put it on your phone

Open the link, then **Share → Add to Home Screen**. Do it once while you still have wifi:
that populates the offline cache, and the whole dashboard then works with no signal.

## Files

| | |
|---|---|
| `index.html` | The dashboard. Self-contained — no build step, no runtime network calls |
| `trip_facts.json` | Canonical facts: flights, hotels, per-day conference hours, day flags |
| `sources.md` | Every URL used, grouped by section, with a confidence rating per claim |
| `design_notes.md` | Layout, palette and typography extracted from the reference video |
| `sw.js`, `manifest.webmanifest` | Offline cache and home-screen install |

The `.docx` and `.pdf` files are the original bookings and the conference timetable —
they are the authoritative inputs `trip_facts.json` is derived from.

## Run it locally

```bash
python3 -m http.server 8787
```

Then open `http://localhost:8787`. Opening `index.html` directly works too; it just
won't register the service worker over `file://`.

## Updating it

Edit and `git push` — GitHub Pages redeploys in about a minute, and phones pick up the
new version next time they load it with signal. If you change `index.html`
substantially, bump `CACHE` in `sw.js` so stale caches get cleared.

## Caveats

Facts marked with an amber **VERIFY** badge in the UI came from aggregators rather than
official sources. `sources.md` says which is which. Opening hours and prices in Korea
change; the badges link to what was actually read.
