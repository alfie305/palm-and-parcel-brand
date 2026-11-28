---
name: pp-post-design
description: Design or change a Palm and Parcel social post series in the Field Guide look (carousel slides, covers, signature slides, checks, finished Instagram pictures). Use before designing, building or reviewing any post for the content factory, or when adding the look to another of the 22 series.
---

# Palm and Parcel post design (the Field Guide look)

Made 2026-11-27 with the first four series. The owner's words: "all brandinded and the series are unique", "we can't
just hope and pray that it comes out well". Talk to him in plain 6th to 7th grade words; show the work, then ask.

## The idea: one hand, one subject per series

Every series looks like Palm and Parcel because the system is shared. No two series look alike because each owns one
**subject** (its cover art) and one **signature slide** (its own way to draw its number).

| Series | Cover subject (AI art, made once) | Signature | Deck |
|---|---|---|---|
| The Weekly Receipt | the whole coast, hand-drawn from our true map | a paper receipt of six totals laid on the map | `receiptDeck` |
| Price-cut Watch | one city's hand-drawn street map | a price tag for the hook; buildings pinned on the true map | `cutsDeck` |
| Place Today | a postcard street scene of the place's feel | the day's postmark; months to sell as calendar tiles | `placeDeck` |
| Building Spotlight | the building's portrait, from its listing photos | its homes as windows, the ones for sale lit | `buildingDeck` |

A new series needs both: pick a subject no other series uses, and one slide only it has. If it can share neither,
it is not ready to design.

## The shared system (never changes per series)

- **Slides:** 1080 × 1350 (4:5). Seven is the target (4 to 8 allowed). Cream paper and Jungle night take turns; the
  cover, a pinned map and the last slide are always paper (`turn()` in `src/lib/factory/field.ts`).
- **Order:** 1 cover (stops the thumb) · 2 the hook again, alone (Instagram shows slide 2 to people who did not
  swipe) · 3 to 5 one idea each · 6 "What it means for you", signed Alfie · 7 Mango, the site, the handle, a line to
  send it on, the MLS line.
- **Type:** Barlow Condensed 700 headings and numbers, 600 the top line; Inter for small words; Permanent Marker for
  the hand-lettered title and "Alfie"; Patrick Hand for hand notes and map labels. Nothing under 3 cqw (32 px); the
  map credit 2.3 cqw.
- **Margins:** words keep 9 cqw (97 px) from each side. Words sit on plain paper or a solid card, never on a drawing.
- **Color:** the six only. Jungle #064132, Clay #B0451A, Mango Orange #E4682D (Ink #03261D words on it, never
  white), Moss #46605A, Cream #F8F4EC, Mint #E2EFE9. One accent per slide: the number that matters is Mango Orange
  at night, Clay on paper.
- **Top line:** `SERIES · ABOUT · WHEN`, one line, 47 letters at most (the component shortens it).
- **Foot:** @palmandparcel, the page count, "Alfredo Morejon · The Keyes Company", and "© OpenStreetMap
  contributors" on every slide that shows a map.
- **Last slide:** Mango's watercolor pose (by `moodOf`), `palmandparcel.com`, a hand-written "send them this" line,
  the MLS notice (`noticeOf`).

## Rules for words and numbers

- Every number is the series' own count and is listed in the deck's `numbers`; `fieldFaults(deck)` fails any other.
- A buyer's words: "lowered the price", "half ask $X or less". Never median, average, deal, bargain, MLS, listing.
  Advice ("room to bargain") belongs to Alfredo's Insight only.
- A cover hook is 8 words or fewer and leads with a number. A headline is 14 words or fewer. One idea per slide,
  about 25 words at most.
- A top-3 list always shows real leaders: a city needs 200 homes for sale, and is never one in `HELD_SHARE`
  (Broward cities only partly in our data). Never compare the two counties: Broward is partly covered.
- A post never names another broker's home: places, buildings and counts only. Pins mark buildings or cities.
- A week is the last whole week: the 7 days to yesterday on Miami's calendar (`receiptOf`, and cuts.ts `windows`).
  Never a window that holds part of today: its numbers change through the day and drop a day at 7 pm.

## How to add the look to another series

1. Read its page in `docs/CONTENT-FACTORY-RULES.md` and its evidence shape (`src/lib/factory/evidence.ts` or its
   module in `src/lib/factory/series/`).
2. Pick its subject and its signature slide. Sketch the seven slides as a table (slide, job, number, words).
3. Add its art recipe if the subject is new (see the `pp-art-prompts` skill), make the art once, look at it.
4. Write `<series>Deck` in `src/lib/factory/field.ts` from the evidence; add new slide types to `FieldSlide` and to
   `src/components/factory/kit/looks/field/Slide.astro` only when no existing type fits
   (cover, hook, versus, cards, tally, pins, windows, months, means, end).
5. Add it to `FIELD_POSTS` and `fieldDeck`; add tests in `tests/field.test.ts` (its counts against the site's, its
   checks empty, its pins inside the crop).
6. Look at it on `/design/factory/first-four/` in your own window (`tools/shotwin.sh`), then make the pictures
   (`node tools/render-post.ts field <id>`) and read every JPEG. The picture is the truth, not the review page.
7. `npm run check`, commit, show him, change it until he says OK.

## Checks before showing him

- `fieldFaults` is empty for every deck; the review page prints it.
- Every slide read at full size: no word cut off, nothing over the foot, nothing under 32 px, every pin inside its
  map, the title clear of the drawing.
- The same number reads the same on every slide of the post and matches the site.
- The four sheets side by side: can you tell the series apart with the words covered? If not, the signature is weak.

## Traps we hit (2026-11-27)

- **Two boxes.** The review page resets `box-sizing`; the picture maker's bare page does not. The component sets
  `box-sizing: border-box` itself. Always judge the JPEG.
- **Squeezed maps.** A map inset in a flex column shrinks and its pins drift. It is `flex: none` and sized from the
  room the slide has left; `fitPins` gives the crop.
- **Class names.** A modifier class that matches another block (`receipt`) takes that block's styles. Prefix them
  (`a-receipt`).
- **One value, two casts.** `choicesWhere` writes `$2::date` and `$2::timestamptz`. Asked in one query, Postgres
  types the value by the first cast it meets, and a count comes out a day off. Pass a moment as text and cast it each
  time (`receiptOf` does for the site's open-house rule).
- **A rolling week.** "The 7 days to the last check" read 887 new homes at 6 pm and 708 at 7 pm (the date rolled over
  in UTC). The receipt counts whole Miami days.
- **Long top lines** wrap; keep them to 47 letters.

## Files

`src/lib/factory/field.ts` (decks, `fitPins`, `fieldFaults`) · `src/components/factory/kit/looks/field/Slide.astro` ·
`src/pages/design/factory/first-four.astro` (review) · `src/pages/design/factory/slide.astro` (`?look=field`) ·
`tools/render-post.ts` · `tests/field.test.ts` · `src/lib/factory/places/frames.ts` · `src/lib/maps/post.ts`.
