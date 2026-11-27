# The picture recipe and the first test (2026-11-24)

His words: "we need to workin on getting the images perfect!!", "the posts u have on the page are very boring", his
master brief for a vintage Florida postcard look (pasted 2026-11-24), then "yes" to testing that look against the clay
miniature. The recipe is `src/lib/media/prompts/art.v1.ts`; the kie connection `src/lib/ai/kie.ts`; the run
`tools/art-test.ts` (pictures and their records in `private/art-test/`, not in git); the review page
`/design/factory/art-test/` (preview only).

## The rule that does not change

The AI draws only the art. Every word and number is set on top by our own template from the database (his brief,
section 9; CLAUDE.md, words and numbers). Proven in the test: Kling was told "no words of any kind" and still wrote a
made-up title ("Alventro Florida").

## The recipe

One fixed order, worded per model (each maker's guide, `digests/prompting-guides.md`): the job, the references and
their jobs, the subject (the only line that changes), Mango's pose, the frozen style block, the layout with open sky for
our words, clean surfaces. The six brand colors are each tied to the things they paint, with their hex.

- Nano Banana Pro: sentences, "Create ...", "Use image 1 to image N only for Mango's exact look".
- GPT Image 2.6 Sunburst: labeled sections (Scene, Subject, Character consistency, Details, Constraints).
- Kling 4.0 Image: Mango as a declared element (`elements: [{name: 'Mango', image_urls: 2 to 4}]`), named `@Mango`.

## What the test found (spent $0.79 of $5.40; $0.18 of it on first tries)

| Picture | Model | Cost | Time | What we saw |
| --- | --- | --- | --- | --- |
| Aventura, postcard | Kling 4.0 Image (2k, 3:4) | 5.6 cents | 42 s | Edge to edge, real paper grain, towers with the Aventura feel; a tower reaches into the headline space |
| Aventura, postcard | GPT Image 2.6 Sunburst (1K, 4:5) | 3.5 cents | 42 s | Kept the open sky best; brand colors; 1024 x 1280 at 1K (below Instagram's 1080 x 1350) |
| Aventura, clay | Nano Banana Pro (2K, 4:5) | 9 cents | 31 s | Drew a cream border though told not to; the sun sits in the headline space |
| Mango, clay | Nano Banana Pro | 9 cents | 47 s | Mango right (crest, cheeks, wings); the water came out cream |
| Mango, clay | Kling, Mango as an element | 5.9 cents | 63 s | Mango right; scene the most finished |
| Mango, clay | GPT Image 2.6 Sunburst | 4.9 cents | 47 s | Mango right; open sky kept |
| Mango, postcard | Kling | 5.9 cents | 63 s | A lovely watercolor Mango, but it wrote made-up words |
| A matching set of 3 | Kling, `mode: series` | 17 cents for 3 | 283 s | The three slides look drawn by one hand on one day |

Lessons for version 2:

1. kie fails any prompt with a percent sign ("Internal Error", no charge): say "the top two fifths", never "40%".
2. Nano Banana Pro failed the postcard prompt four times at 2K and 1K (no charge) and passed a shorter one.
3. Kling has no 4:5; its 3:4 is trimmed top and bottom, so the open sky must be asked a little larger.
4. A model asked for a "bottom strip" may draw a separate box: ask for the scene to run to the bottom edge.
5. Real costs per picture: Sunburst 3.5 to 4.9 cents at 1K, Kling 5.6 to 5.9 cents at 2k, Nano Banana Pro 9 cents.

## Waiting for his picks

The look (postcard or clay), the model, the heading font (his brief asks for hand-lettered tall capitals; today every
heading is Inter Tight Bold), and Mango in a post (his 3D self, or a watercolor Mango made once from his originals).

## Version 2: the Field Guide look (2026-11-24, his "yes" to the plan)

His picks after the first test: the hand-drawn map covers he made in ChatGPT, the dark number slides with a faint
real map, the watercolor Mango; "u can alternate and be creative" (paper and night slides in turn); both new fonts,
for posts only (Barlow Condensed for headings and numbers, Permanent Marker or Patrick Hand for city names); the
handle @palmandparcel.

How it stays true:

- **The map is ours.** `src/lib/maps/post.ts` draws the place from OpenStreetMap (OpenFreeMap tiles; the reader
  `src/lib/maps/tiles.ts` is the one removed on 2026-11-03, back with names and points). Three skins: paper, night,
  ink. Mapbox is out: its terms (Oct 20, 2026, §1.5, §1.7, §1.9) forbid automated picture exports and AI use.
  Credit on every map slide: "© OpenStreetMap contributors".
- **The AI only redraws it.** GPT Image 2.6 Sunburst, image to image, 2K, quality high (`src/lib/media/prompts/guide.v1.ts`):
  image 1 our ink map with blank bands at the top and foot, image 2 his Aventura cover as the style only. "Preserve
  the exact layout, proportions and perspective"; landmarks drawn at their real spots. 11 cents a cover, about 75 s.
  Checked by eye against the true map: the bay, the golf course, the waterway and the main roads stayed in place.
- **The landmarks are checked.** `src/lib/factory/places/landmarks.ts`: each one OpenStreetMap's own point, with its
  OSM record (Aventura Mall, Turnberry Isle, Founders Park; the Biltmore, Venetian Pool, Miracle Mile, the University
  of Miami; Hialeah Park, Amelia Earhart Park, Westland Mall, Milander Park).
- **Every word is ours.** `src/components/factory/kit/looks/guide/Slide.astro` sets the city name, hook, labels,
  numbers, the brand line and the MLS notice in real fonts, on plain paper or solid cards, with a 9 cqw side margin and
  a 3 cqw (32 px) type floor.
- **Mango is made once.** Six watercolor poses from his 3D original plus the watercolor style (Sunburst, 1K, a clear
  background, 6.6 cents each), then pasted by our code. Pose from `moodOf` (`src/lib/factory/guide.ts` POSE_OF).
- **The hook is written from the numbers.** `src/lib/factory/hooks.ts` (tests in `tests/hooks.test.ts`).

Spent on version 2: three covers $0.34, six Mango poses about $0.40.

## News posts: real-looking photos (2026-11-24, the plan he approved)

His words: news "has to objectively look different", "more actual pictures that look like images, and they can be
created using AI", no city map; "3 different looks using the 3 news in the news now tab"; the last slide "you may not
see me again (mascot) be sure to follow". Review page `/design/factory/news-test/`; prompts
`src/lib/media/prompts/news-photo.v1.ts`; the post `src/lib/factory/newsPost.ts`; the slides
`src/components/factory/kit/looks/news/Slide.astro` (looks: front page, poster, clipping).

Research first (no published guide to how news outlets lay out Instagram posts was found; the layouts are our own):
a solid bar or strip behind the headline; "HOUSING NEWS", never "BREAKING"; the source named on the cover; AP's rule
against AI pictures that are "false depictions of reality", so a photo shows the story's idea in a plain scene, never a
real named building, a person or the event; "Illustration: AI-generated" on the slide (Meta requires no label on
pictures; RTDNA and NAR practice say disclose).

| Photo | FLUX.2 pro (2K, 3:4) | GPT Image 2.6 Sunburst (1K, high) | Nano Banana Pro (2K) |
| --- | --- | --- | --- |
| Beachfront apartments | 3.5 cents, 79 s: worn, most like a real news photo | 4.1 cents, 441 s: clean, a little postcard-like | failed (kie Internal Error, no charge) |
| Street after rain | 3.5 cents, 26 s | 4.2 cents, 47 s | 9 cents, 37 s; drew a white border |
| Golf course and crane | 3.5 cents, 26 s | not made: the day's $2 cap for pictures was reached | 9 cents, 37 s |

FLUX.2 pro leads on this test: the cheapest, the fastest, and the least "AI look". None of the 7 had words, people
or logos.
