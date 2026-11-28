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
| Condo Corner | the view from a condo's balcony | the price tower: a floor for each size, what half ask on it | `condoDeckOf` |
| House Hunt | one typical house of the place | the hunt's trail: three stops on a dotted path | `houseDeckOf` |
| New Tower Watch | a tower going up, with its crane | the skyline: a tower for each new building, as tall as its homes for sale | `towersDeckOf` |
| Rent or Buy | a balance scale: a house against keys | each $100 of price as a hundred squares, a year of rent filled in | `rentBuyDeckOf` |
| The Real Tax | a mailbox with the tax envelope | the bills side by side, each as tall as its amount | `taxDeckOf` |
| Extra Bills and Safety Checks | a hard hat, a clipboard and plans by a tower | the inspector's clipboard: every answer with its count | `safetyDeckOf` |
| The Crowded Elevator | an elevator packed with moving boxes | its panel: 100 buttons, the homes for sale lit | `elevatorDeckOf` |
| Rent Pulse | a front door with the keys in the lock | three weeks as a pulse line, a beat a week | `rentDeckOf` |
| Open House Weekend | a house with its door wide open, balloons | the weekend's two calendar pages | `openDeckOf` |
| The Fee Bite | a piggy bank and coins by a model tower | the fee by bedrooms as stacks of coins | `feesDeckOf` |
| Who Pays the Extra Bill | a bill on a tray with a pen | the bill torn in two: the seller's half, the buyer's | `whoPaysDeckOf` |
| Renter's Fine Print | a lease under a magnifying glass | a lease page, each count marked with a highlighter | `finePrintDeckOf` |
| Stuck at First Price | a yard sign grown over with vines | the long wait split in two, to scale | `stuckDeckOf` |
| Investor Rules | an owner's ledger, a key, a model building | a signpost for each renting rule | `investorDeckOf` |
| Sell or Rent? | a signpost where a path splits | two measuring tapes: before the costs, and after | `sellRentDeckOf` |
| Below the Building | a wall of balconies, one unlike the rest | the condos on the line, and the one that dropped under | `belowDeckOf` |

| News (not one of the 22; its own track) | a **real photo** (free license, credit printed; an AI photo only as a fallback, marked) | "The sources": every source with its count of facts, the law or the city's own page marked | `newsDeckOf` |

That is 20 of the 22 (2026-11-27), and news. Not designed: **Alfredo's Insight** (made only from his own note) and **Rates This
Week** (waits for a dated rate from Freddie Mac; a rate is never made up).

The twelve newer subjects name no place (`subject-<id>.png`): one picture serves every city. A place's own picture
(a balcony view, a house, a street scene, a building's portrait) is made for each place.

Every subject above is taken, so a new series needs another. Still free: a moving truck, a welcome mat, a set of
blueprints on a table, a ladder and paint, a beach umbrella, a boat at a dock, a calculator, a calendar on a wall.

A new series needs both: pick a subject no other series uses, and one slide only it has. If it can share neither,
it is not ready to design.

## The shared system (never changes per series)

- **Slides:** 1080 × 1350 (4:5). Six or seven is the target (4 to 8 allowed): a slide earns its place or is left out. Cream paper and Jungle night take turns; the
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
   (cover, hook, versus, cards, tally, pins, windows, months, floors, trail, skyline, hundred, bills, checklist, panel,
   pulse, weekend, coins, torn, lease, wait, signs, tape, under, means, end; news: ncover, nhook, nlines, nsides,
   nsources).
5. Add it to `FIELD_POSTS` and `fieldDeck`; add tests in `tests/field.test.ts` (its counts against the site's, its
   checks empty, its pins inside the crop).
6. Look at it on its review page (`/design/factory/first-four/`, `/design/factory/next-four/`,
   `/design/factory/the-rest/`; a new batch gets a new page, an old page is never replaced) in your own window (`tools/shotwin.sh`), then make the pictures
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
- **Class names.** A modifier class that matches another block (`receipt`, `top`) takes that block's styles: the
  skyline's first tower was classed `top` and flew to the top of the slide. Prefix them (`a-receipt`, `tb-lead`).
- **Half-empty slides.** A tally of two rows is drawn bigger (`.two`), and the hundred squares are ten by ten with
  the hand note beside them. If a slide's lower third is bare, make its one drawing bigger; never add filler words.
- **One value, two casts.** `choicesWhere` writes `$2::date` and `$2::timestamptz`. Asked in one query, Postgres
  types the value by the first cast it meets, and a count comes out a day off. Pass a moment as text and cast it each
  time (`receiptOf` does for the site's open-house rule).
- **A rolling week.** "The 7 days to the last check" read 887 new homes at 6 pm and 708 at 7 pm (the date rolled over
  in UTC). The receipt counts whole Miami days.
- **Long top lines** wrap; keep them to 47 letters.
- **What sellers wrote** (extra bills, renting rules, a rental's fine print): every answer with its count, in the
  same order each time, "Not clear" too; never a share, never a winner; the series' own small print on the last slide
  (`noticeBy`). A small print of three lines lifts Mango (`long-notice`).
- **Lists of six** run into the foot unless they take the tightest size (`.tally.six`); a clipboard or a lease page
  holds seven rows only under a one-line heading and a one-line sub.
- **A style rule set earlier in the file loses** to a later one of the same weight (`.six .bar` lost to `.many .bar`):
  give the special case one more class (`.tally.six .bar`).
- **Two picture runs at once** hit Cloudflare's rate limit (429). One run at a time.
- **News is different on purpose** (his rule, 2026-11-24: photos, never maps): `plain: true` on the deck draws no map
  behind a slide and no map credit; the headline sits on a solid panel, never on the photo; every photo prints its
  credit and license; the words are the story's checked draft (`newsWrite.ts`), and a draft with a fault makes no
  post. Its review page is `/design/factory/news-field/`.

## Files

`src/lib/factory/field.ts` (decks, `fitPins`, `fieldFaults`) · `src/components/factory/kit/looks/field/Slide.astro` ·
`src/pages/design/factory/first-four.astro`, `next-four.astro`, `the-rest.astro` (review) · `src/pages/design/factory/slide.astro` (`?look=field`) ·
`tools/render-post.ts` · `tests/field.test.ts` · `src/lib/factory/places/frames.ts` · `src/lib/maps/post.ts`.
