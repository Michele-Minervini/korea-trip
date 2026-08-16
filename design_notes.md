# Design notes — extracted from `clip.webm`

Source: `clip.webm` (140 s, 3840×2160). 70 frames extracted at 1 fps/2 s plus 7 high-resolution
stills at key timestamps. The clip shows an Italian-language travel dashboard,
`irlanda-2-pre-partenza.html`, opened as a **local file** (`file:///…/Dashboard/…`) in Safari.

Content of that trip (Ireland, Dublin→Atlantic, July 2026) is **not** reused. What follows is the
visual and structural grammar only.

---

## 1. Format

A **single self-contained HTML file, opened from disk.** No server, no build, no login. That is a
deliberate choice worth copying: the reference dashboard works on a laptop with no network, and ours
has to work on a phone in Korea with patchy data.

The reference is desktop-width and scroll-driven (one long page, anchor nav). Ours is mobile-first,
so the long-scroll page becomes tabbed views with a bottom bar — but the *page grammar inside each
view* is copied closely.

## 2. Layout structure

- **Sticky context strip** at the very top: dark olive-black bar, small centred text
  `⊘ Irlanda · 21-28 luglio 2026`. Always tells you *which trip and which dates* you are looking at.
- **Nav row** directly under it: plain text links, uppercase, letter-spaced, monospace,
  no boxes or pills — `ITINERARIO  COSA VEDERE  DORMIRE  MANGIARE  METEO  NOLEGGIO  VOLI  LOGISTICA
  DA FARE ORA`. Active item is darker; the rest are muted grey-green.
- **Hero**: enormous serif title on two lines with an italic second half
  (`Irlanda,` / `da Dublino *all'Atlantico*`), then a 3–4 line intro paragraph set at a comfortable
  measure (~65 characters), then a **row of bare statistics** (`7` days, `1.187` km, `21→28`) with
  tiny mono captions underneath. No boxes around the stats.
- **Sections** separated by generous vertical space and a single hairline rule. Each opens with a
  very large serif heading (`Mangiare`, `Meteo`, `Il noleggio`), then a short editorial paragraph in
  the author's voice, then the structured content.
- **Two-column prose blocks** for advice: a bold sub-heading + one paragraph per column. Used for
  "how meals work here" type content. On mobile these stack.
- **Itinerary view is split**: sticky map on the left (~40 %), scrolling list of days on the right
  (~60 %). On a phone this must become map-on-top-collapsible, list below.

## 3. Card and section types

| Type | Anatomy |
|---|---|
| **Day row** (itinerary) | coloured `GIORNO N` chip · mono uppercase date (`MARTEDÌ 21 LUGLIO`) · huge serif title (`Arrivo a Dublino`) · right-aligned mono meta (`305 km / 3h59`, or `niente auto`, `a piedi`) |
| **Stop** (inside a day) | left vertical hairline rule · bold serif name · tiny `maps ›` link right after the name · 1–2 sentence prose description, specific and opinionated |
| **Callout** | tinted panel, thick left border in an accent colour, bold lead-in sentence then coloured body text. Used for warnings ("don't take the car today, here's why") |
| **Action button** | outlined rectangle, monospace label, trailing `›` — e.g. `Questa giornata su Google Maps ›`. Low-key, not a filled CTA |
| **Sight card** (`Cosa vedere`) | photo (16:9, flush to card edges) · serif title · 3–5 lines of prose with **bold** on the one fact that matters · hairline · footer meta row in mono: `VALE · GRATIS · 2H` on the left, `sito · maps` links on the right. Booking-required cards swap the verdict for an amber `CON RISERVA · DA 19 EUR` |
| **Booked box** (`Il noleggio`) | bordered panel with a faint tint · mono label `PRENOTATO · SIXT #9737004715` · serif title · prose where every hard fact (time, address, price) is bolded |
| **Weather strip** | horizontal row of narrow cards, each with a **coloured top border matching that day's colour**, mono `GIORNO N`, serif place name, condition glyph, big temp + small min, condition word |
| **Data table** | mono numerals, hairline row separators, no vertical borders, no zebra. Colour + a short left rule mark rows that need attention; a plain-language verdict sits in the last column (`onda alta, sbarco improbabile`) |
| **Comparison table** (`Chi ho scartato, e perché`) | two columns, mono uppercase headers, name on the left, a paragraph of reasoning on the right |

## 4. Colour

Sampled from the frames:

- **Background**: pale sage paper, roughly `#EDF1E8` — warm off-white with a green cast. Never pure white.
- **Ink**: near-black with a green undertone, roughly `#1C211B`. Body text slightly lighter, ~`#3A423A`.
- **Muted**: grey-green ~`#6E7A6C` for mono labels, captions, inactive nav.
- **Hairlines**: ~`#CBD3C4`.
- **Panel tint**: ~`#E3EAD9` with a border a shade darker.
- **Primary accent**: muted brick red ~`#A2453B` — day-1 chip, map markers, table warnings, links.
- **Day ramp**: each day gets its own colour, cycling warm→cool:
  brick `#A2453B` → burnt orange `#B4713A` → olive `#8A8636` → green `#4F7A44` →
  teal `#3C7268` → slate blue `#3D6183` → indigo `#5A5488` → plum `#7A4568`.
  The same colour is reused for that day everywhere (chip, map marker, weather card border).
- **Amber warning** ~`#B4713A` for "must book ahead".

Overall: earthy, printed-matter, zero saturation spikes. Nothing glows.

## 5. Typography

The signature of this design is a **two-font contrast**:

- **Serif for everything you read**: titles, section headings, place names, prose. High-contrast
  transitional serif (Times/Spectral family feel). Headings are *large* — section titles run
  ~44–56 px on desktop — and set tight. Italic is used as a deliberate accent in the hero.
- **Monospace, uppercase, letter-spaced (~0.08 em) for everything you scan**: nav, dates, day chips,
  meta rows, table headers, reference numbers, button labels. Always small (11–13 px) and muted.

Prose is generous: ~1.6 line-height, ~65-character measure, and **bold is used surgically** — one
phrase per paragraph, always the actionable fact (a time, a price, a rule).

Because the dashboard must work offline with no remote requests, we reproduce this with **system
font stacks** rather than webfonts: `Iowan Old Style / Palatino / Georgia / serif` and
`ui-monospace / SF Mono / Menlo / monospace`. Same contrast, zero bytes downloaded.

## 6. Voice

Worth copying, and cheap to copy: the reference never writes "a beautiful historic site". It writes
the one concrete thing you would not have known — *the Long Room has no books until 2027*,
*cancellations are released between 09:15 and 09:30*, *dinner is 18:00–21:00, book for 19:00*. Every
card earns its space with a fact. Sights carry a plain verdict (`VALE` — worth it) rather than a
star rating.

## 7. What to reproduce

1. Single self-contained HTML file opened from disk. ✔
2. Sticky context strip naming the trip and dates. ✔
3. Serif/mono two-font contrast, pale sage paper, earthy palette. ✔
4. Per-day colour, used consistently across every view. ✔
5. Day row anatomy: chip · mono date · serif title · right-aligned meta. ✔
6. Stop anatomy: bold name · inline `maps ›` · one or two specific sentences. ✔
7. Meta row on cards: verdict · price · duration on the left, links on the right. ✔
8. Callout boxes with a thick left border for anything that can go wrong. ✔
9. Booked box with a mono reference number for every reservation. ✔
10. Tables with mono numerals and a plain-language verdict column. ✔
11. Restraint: hairlines instead of borders, no shadows, no rounded pills, no animation.

## 8. What to change for mobile

- Top anchor nav → **fixed bottom tab bar**, five items, thumb-reachable, ≥44 px targets.
- Split map/list → single column; map collapsed behind a toggle per day.
- Desktop two-column prose → stacked.
- Section headings drop from ~52 px to ~30 px; hero from ~64 px to ~34 px.
- Horizontal weather strip → 2-up grid, or a scroll container that scrolls *inside itself* so the
  page body never scrolls sideways.
- Add a **Today** view, which the reference does not have — it is a pre-departure document, ours is
  used *during* the trip.

## 9. What NOT to copy

Ireland, Dublin, the Wild Atlantic Way, Skellig Michael, Sixt, the specific dates (21–28 July 2026),
the author's photographs, and the presenter's face. Structure and styling only.
