# Sources

Every factual claim in the dashboard traces to something here. Anchors (`#src-…`) match the amber
**VERIFY** badges in the UI — tapping one lands on the relevant block below.

**How to read the confidence column:**

| | Meaning |
|---|---|
| ✅ **Checked** | Read directly from an official or primary source during research on 15 Aug 2026 |
| ⚠️ **Secondary** | From an aggregator or travel site, not a primary source. Treat the number as indicative and re-check before relying on it |
| 🔴 **Unverified** | Inferred or not yet confirmed at all. Flagged in the UI |

Prices are in KRW. **KRW 1,000 ≈ $0.68**, derived from the Booking.com receipt in the repo dated
**25 July 2026** (KRW 823,680 = $562). For euros, divide KRW by roughly 1,600 and check your own
card's rate — no primary EUR source was available.

---

<a id="src-repo"></a>
## Repo documents (highest authority)

These override everything below.

- `Arrival Trip.docx` — Selene CTA→FCO (Ryanair FR1171, ref A8YV6E) and FCO→ICN (Asiana OZ562, ref CJ8RR9); Michele ABQ→SLC→ICN (Delta DL4152 / DL173, **no PNR — search screenshot only**)
- `Trip back.docx` — Michele ICN→PVG (China Eastern MU5042, ref PZ08Y3); Selene ICN→MXP (Korean Air KE927, ref CKEGCM)
- `2weeks plan.docx` — hotel list and three Booking.com confirmations (Gyeongju, Busan, Seoul). **Its date line "24 - 29 august: Daejeong" is wrong** — Michele confirmed on 15 Aug 2026 that Daejeon is booked 22–29 Aug
- `AQIS_2026_overall_timetable_August_10 (1).pdf` — the conference timetable, dated 10 Aug 2026
- `Internet in Korea.docx` — eSIM shortlist (Saily, Airalo, Holafly, Nomad, Ubigi), no decision recorded
- `BUSAN.docx`, `GYEONGJU.docx` — Michele's own shortlists, drawn from two YouTube guides. Restaurants and sights from these are folded into the Busan and Gyeongju days
- `clip.webm` — design reference only, see `design_notes.md`

---

<a id="src-aqis"></a>
## Conference — AQIS 2026

| Claim | Source | Confidence |
|---|---|---|
| Full session timetable, all five days | `AQIS_2026_overall_timetable_August_10 (1).pdf` (repo) | ✅ Checked |
| Venue is **KAIST Auditorium (E15)**, 291 Daehak-ro, Yuseong-gu 34141 | https://aqis-conf.org/2026/venue-access/ | ✅ Checked |
| Venue **moved** from Fusion Hall, KI Building (E4) — the repo's `Arrival Trip.docx` is out of date | https://aqis-conf.org/2026/ | ✅ Checked |
| Banquet **Thu 27 Aug, 18:30–20:30, Vesta Buffet, 70 Mannyeon-ro, Seo-gu** | https://aqis-conf.org/2026/venue-access/ | ✅ Checked |
| Taxi Korean for the venue: 카이스트 대강당(E15) | https://aqis-conf.org/2026/venue-access/ | ✅ Checked |
| Wed 26 Aug free 12:00–18:30, labelled "Free time (Excursion)" | Timetable PDF | ✅ Checked |
| Whether an official Wednesday excursion exists, and whether Selene can buy a banquet ticket | — | 🔴 **Ask the organisers** |

---

<a id="src-hotel-dj"></a><a id="src-hotel-seoul"></a>
## Hotels

| Claim | Source | Confidence |
|---|---|---|
| Gyeongju, Busan, Seoul bookings, refs and prices | Booking.com confirmations embedded in `2weeks plan.docx` | ✅ Checked |
| Seoul room has a **desk, kitchen, washing machine** | Booking.com confirmation (repo) | ✅ Checked |
| Seoul **wifi** — not itemised on the confirmation | — | 🔴 **Ask the property** |
| Daejeon booked 22–29 Aug | Michele, 15 Aug 2026 | ✅ Confirmed by Michele |
| Daejeon address 21 Dunsan-ro 73beon-gil, Seo-gu; tel +82 42 489 4000; ~10 min from Tanbang Station | https://www.momondo.com/hotels/daejeon/Good-Morning-Residence-Hue.mhd576223.ksp · https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=76345 | ⚠️ **Secondary** — no booking document in the repo |
| Daejeon hotel → KAIST is 15–25 min by taxi | Inferred from Dunsan-dong ↔ Yuseong-gu geography; AQIS says Daejeon Station → venue is 20–30 min | ⚠️ **Secondary** |

---

<a id="src-bus"></a><a id="src-rail"></a><a id="src-arex"></a>
## Transport

| Claim | Source | Confidence |
|---|---|---|
| ICN → Daejeon limousine bus, ₩26,000–33,000, stops at Daejeon Government Complex | https://askkoreatravel.com/incheon-airport-limousine-bus-guide/ · https://mileasia.com/korea/incheon-airport-limousine-bus/ | ⚠️ **Secondary** — confirm at the airport counter |
| ICN → Daejeon by bus/rail, both routes recommended by the organisers | https://aqis-conf.org/2026/venue-access/ | ✅ Checked |
| AREX Express ICN ↔ Seoul Station, 43–55 min, ~₩9,500–11,000 | https://askkoreatravel.com/incheon-airport-limousine-bus-guide/ | ⚠️ **Secondary** |
| KTX Seoul → Daejeon ~50 min, ~₩23,700 | https://www.koreantrain.com/train-seoul-daejeon · https://mileasia.com/korea/seoul-to-daejeon/ | ⚠️ **Secondary** |
| KTX stops at **Singyeongju**, ~9 km from central Gyeongju; bus 60/61 ~30 min or taxi ₩12,000–15,000 | https://mileasia.com/korea/seoul-to-gyeongju/ | ⚠️ **Secondary** |
| Gyeongju → Busan bus every 30 min, ~50 min, from ~₩8,000 | https://www.rome2rio.com/Bus/Gyeongju/Busan | ⚠️ **Secondary** |
| KTX Busan → Seoul, 2h18–2h40 | https://www.koreantrain.com/train-busan-seoul · https://us.trip.com/trains/korail/route/seoul-to-busan/ | ⚠️ **Secondary** |
| Book on **korail.com/global/eng**, not the Korean app (rejects foreign cards) | https://www.korail.com/global/eng/main · https://innerkorea.com/guide/ktx-booking-foreigners-guide | ⚠️ **Secondary** |
| **Google Maps gives no walking/transit directions in Korea**; use Naver or KakaoMap | https://aqis-conf.org/2026/venue-access/ (organisers say the same) | ✅ Checked |
| **KTX Daejeon → Singyeongju exact time and fare** | — | 🔴 **Not confirmed** — check on Korail when booking |
| T-money price, metro fares, taxi base fares | General Korean transit norms | ⚠️ **Secondary** — verify at the counter |

---

<a id="src-palaces"></a><a id="src-seoul"></a>
## Seoul

| Claim | Source | Confidence |
|---|---|---|
| **Gyeongbokgung closed Tuesdays**; Sep hours 09:00–18:00, last entry 17:00; ₩3,000; free in hanbok | https://english.visitseoul.net/attractions/Gyeongbokgung/ENP000072 | ✅ Checked |
| **Changdeokgung closed Mondays**; ₩3,000 | https://english.visitseoul.net/attractions/2024-cdggarden/ENPl8f5md | ✅ Checked |
| **Deoksugung and Changgyeonggung closed Mondays** | https://www.machupicchu.org/seoul-royal-palaces-complete-guide-2026-ultimate-experience.htm | ⚠️ **Secondary** |
| **Huwon (Secret Garden)**: guided tour only, +₩5,000, **booking opens online 6 days ahead at 10:00 KST** | https://kculture.com/how-to-book-changdeokgung-secret-garden-jongmyo-online-2026/ · https://english.visitseoul.net/attractions/2024-cdggarden/ENPl8f5md | ⚠️ **Secondary** — this is the single most important booking detail on the trip, re-check it |
| **Jongmyo closed Tuesdays**, guided tour only on weekdays, English at 10:00/12:00/14:00/16:00 | https://www.timetravelturtle.com/south-korea/jongmyo-shrine-seoul/ · https://kculture.com/how-to-book-changdeokgung-secret-garden-jongmyo-online-2026/ | ⚠️ **Secondary** |
| Combined palace ticket ₩6,000 for five palaces + Jongmyo, valid 6 months | https://www.machupicchu.org/seoul-royal-palaces-complete-guide-2026-ultimate-experience.htm | ⚠️ **Secondary** |
| Changing of the Guard usually 10:00 and 14:00 at Gwanghwamun | https://english.visitseoul.net/attractions/Gyeongbokgung/ENP000072 (ceremony noted, times not listed) | 🔴 **Times unverified** — check the board on the day |
| National Museum of Korea free; Gwangjang, Bukchon, Ikseon-dong descriptions | General; not individually verified this session | ⚠️ **Secondary** |

<a id="src-suwon"></a>
### Suwon
| Claim | Source | Confidence |
|---|---|---|
| Hwaseong fortress, 1794–96, UNESCO, 5.7 km circuit; outdoor and open daily | General knowledge, not verified this session | ⚠️ **Secondary** — confirm Haenggung palace hours before going |

<a id="src-dmz"></a>
### DMZ
| Claim | Source | Confidence |
|---|---|---|
| DMZ tours operating normally in 2026; standard sites are Imjingak, 3rd Tunnel, Dora Observatory, Dorasan | https://www.seoultourism.org/dmz-tour-guide/ · https://dmz-korea-tour.com/ | ⚠️ **Secondary** |
| **JSA/Panmunjom tours unavailable Sundays, Mondays and holidays**; 72-hour minimum booking | https://korea-insider.com/best-dmz-tours-seoul/ · https://www.trazy.com/experience/detail/dmz-jsa-tour | ⚠️ **Secondary** |
| **The Panmunjom blue conference buildings have not reopened** since the July 2023 incident; JSA orientation tour redesigned without them | https://www.seoultourism.org/dmz-tour-guide/ | ⚠️ **Secondary** — **confirm exactly what your tour includes before paying** |

---

<a id="src-gyeongju"></a><a id="src-gyeongju-museum"></a>
## Gyeongju

| Claim | Source | Confidence |
|---|---|---|
| **Gyeongju National Museum is OPEN Mondays** — closes only 1 Jan, Seollal, Chuseok, and the first Monday of March and November. **Free.** Weekdays 10:00–18:00, weekends 10:00–19:00, last entry 30 min before | https://gyeongju.museum.go.kr/eng/html/sub01/0102.html · https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=111324 | ✅ **Checked — both sources agree** |
| **Donggung Palace & Wolji Pond 09:00–22:00**, last entry 21:30 | https://us.trip.com/travel-guide/attraction/gyeongju/donggung-palace-and-wolji-pond-136098849/ | ⚠️ **Secondary** |
| Bulguksa open from ~07:00 to ~18:00, varies seasonally | https://us.trip.com/travel-guide/attraction/gyeongju/bulguksa-temple-78883/ | ⚠️ **Secondary** — confirm the day before |
| Seokguram: bus 12 from Bulguksa; viewed through glass, no photography | General; hours **not confirmed** | 🔴 **Check bus 12 return times on arrival** |
| Bulguksa 774 AD, Seokguram ~751 AD, Cheomseongdae ~640 AD, Daereungwon/Cheonmachong excavated 1973 | General historical record | ⚠️ **Secondary** |
| Sights list (Bulguksa, Daereungwon, Hwangridan-gil, sibwonppang, Donggung, Woljeonggyo, folk village) | `GYEONGJU.docx` (repo) | ✅ Repo |
| Bulguksa and Seokguram admission fees | — | 🔴 **Not confirmed** |

---

<a id="src-busan"></a>
## Busan

| Claim | Source | Confidence |
|---|---|---|
| **Sky Capsule must be booked in advance — sells out weeks ahead**; from ~₩50,000 depending on route and time; ~30 min one way | https://www.klook.com/en-US/activity/133293-haeundae-blueline-park-ticket-in-busan/ · https://travel-stained.com/haeundae-sky-capsule-busan/ | ⚠️ **Secondary** — official site blocked automated access; check price and slots directly |
| Haedong Yonggungsa quiet before 09:00 | https://awaytothecity.com/haeundae-sky-capsule-busan/ | ⚠️ **Secondary** |
| Gamcheon Culture Village — 1950s refugee settlement, art project from 2009 | https://www.getyourguide.com/busan-l32281/busan-gamcheon-village-and-haeundae-blueline-park-tour-t557737/ | ⚠️ **Secondary** |
| Sights and restaurants: Blueline Park, Gamcheon, Gamcheon Beef Soup, eel restaurants, Tide Coffee, Jeonpo, Samgwangsa, Gwangalli, Eonyang Bulgogi Busangib (Michelin), Sirak Gukbap, Haeundae market | `BUSAN.docx` (repo) | ✅ Repo |
| Tongyeong ~1h20 by express bus from Busan Seobu (Sasang); Hallyeosudo cable car closes in high wind | https://www.rome2rio.com/s/Busan/Gyeongju (regional bus data) | 🔴 **Fares and times not confirmed** — check at the terminal |
| Gamcheon, Jagalchi, Gukje, Taejongdae, Gwangalli opening hours | — | 🔴 **Not individually confirmed** — most are open public areas without fixed hours |

---

<a id="src-daejeon"></a>
## Daejeon

| Claim | Source | Confidence |
|---|---|---|
| **Sungsimdang**, Eunhaeng-dong, since 1956, main branch **08:00–22:00**, famous for twigim soboro | https://en.wikipedia.org/wiki/Sungsimdang · https://airial.travel/attractions/south-korea/sungsimdang-bakery-original-hq-uNvfNd8N | ⚠️ **Secondary** |
| **Hanbat Arboretum** — largest man-made arboretum in central Korea, **free**, summer hours 06:00–21:00, between the Government Complex and Expo Park | https://www.thecrazytourist.com/15-best-things-to-do-in-daejeon-south-korea/ · https://sg.trip.com/moments/detail/daejeon-21419-142750428/ | ⚠️ **Secondary** — the search result mentioned a possible Monday/Tuesday closure; **verify before Sunday 23 Aug** |
| **Eunneungjeong Sky Road**, Jung-gu, 5 min walk from Jungangno Station | https://www.thecrazytourist.com/15-best-things-to-do-in-daejeon-south-korea/ | ⚠️ **Secondary** |
| Ppuri Park, Expo Science Park, Hanbit Tower, National Science Museum | https://www.thecrazytourist.com/15-best-things-to-do-in-daejeon-south-korea/ · https://wanderlog.com/list/geoCategory/1586412/top-things-to-do-and-attractions-in-daejeon | ⚠️ **Secondary** |
| **Gyeryongsan National Park / Donghaksa** — hours, bus 107 routing, taxi fare | — | 🔴 **Not confirmed** — check bus times before Wednesday |
| Yuseong Oncheon free public foot bath | General local knowledge | 🔴 **Not confirmed** |

---

<a id="src-keta"></a>
## Entry requirements

| Claim | Source | Confidence |
|---|---|---|
| **K-ETA temporary exemption extended to 31 Dec 2026**; 22 countries including **Italy and the United States**; mandatory K-ETA returns 1 Jan 2027 | https://atlanta.mofa.go.kr/us-atlanta-en/brd/m_24389/view.do?seq=28 (Korean consulate) · https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-024.html · https://loyaltylobby.com/2026/01/02/south-korea-extends-k-eta-waiver-through-december-2026-for-select-nationals-of-22-countries/ | ✅ **Checked — consulate source** |
| Without a K-ETA you must complete the paper arrival card and cannot use automated gates | Same sources | ✅ Checked |
| Official site is **k-eta.go.kr** — beware copycat sites charging more | Standard advisory | ⚠️ **Secondary** |

---

<a id="src-weather"></a>
## Weather

| Claim | Source | Confidence |
|---|---|---|
| Late August: 32–34 °C central Korea, 33–35 °C Busan, high humidity | https://www.odynovotours.com/south-korea/weather-in-august.html | ⚠️ **Secondary** |
| September: easing to 20–25 °C, humidity above 60 %, drier through the month | https://www.odynovotours.com/south-korea/weather-in-september.html | ⚠️ **Secondary** |
| Typhoon season July–September, tail end in September, southern and coastal areas affected first | https://www.odynovotours.com/south-korea/weather-in-september.html · https://www.worlddata.info/asia/south-korea/typhoons.php | ⚠️ **Secondary** |
| Live forecast — **check the Korea Meteorological Administration nearer the time** | https://www.weather.go.kr/w/index.do | — |

---

<a id="src-esim"></a>
## Connectivity

| Claim | Source | Confidence |
|---|---|---|
| Provider shortlist and the Holafly 22-day quote for 21 Aug – 11 Sep 2026 | `Internet in Korea.docx` (repo) | ✅ Repo |
| https://saily.com/it/esim-south-korea/ · https://www.airalo.com/it/south-korea-esim · https://esim.holafly.com/esim-south-korea/ · https://www.nomadesim.com/it/south-korea-eSIM/50gb-30day · https://cellulardata.ubigi.com/it/data-plans-and-coverage/ubigi-esim-data-plans/?destination=kor | Repo links | ✅ Repo |
| Prices quoted in the dashboard (€15–35, €60–90, ₩30,000–60,000) | Indicative ranges, **not** quoted from the providers this session | 🔴 **Check current pricing on the links above** |

---

<a id="src-emb"></a>
## Practical

| Claim | Source | Confidence |
|---|---|---|
| Emergency numbers 112 (police), 119 (fire/ambulance), 1330 (tourist helpline, 24h, multilingual) | Standard Korean public information | ⚠️ **Secondary** |
| Italian Embassy Seoul +82 2 796 0491 · US Embassy Seoul +82 2 397 4114 | Not verified this session | 🔴 **Verify before travelling** |
| 220 V / 60 Hz, Type C and F plugs | Standard | ✅ Well established |
| No tipping; two-hand etiquette; shoes off; two-person minimums; banchan free | Standard Korean norms | ⚠️ **Secondary** |
| Tax refund threshold ₩15,000, immediate-refund cap ₩500,000, customs inspection over ₩600,000 | Not verified this session | 🔴 **Verify at the first Tax Free shop** |
| Luggage delivery via Hanjin / CJ Logistics, ₩15,000–25,000 | Not verified this session | 🔴 **Ask your hotel desk** |
| Card acceptance near-universal; use Global ATMs in 7-Eleven / CU / GS25 | Widely reported | ⚠️ **Secondary** |

---

<a id="src-design"></a>
## Design reference

- `clip.webm` (repo) — Italian travel dashboard `irlanda-2-pre-partenza.html`. Structure, layout and
  palette only; no content, place names or dates reused. See `design_notes.md`.
