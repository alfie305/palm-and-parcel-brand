---
name: pp-art-prompts
description: Write prompts and make AI art for Palm and Parcel posts (hand-drawn maps, place scenes, building portraits from listing photos, Mango poses, news photos) with GPT Image through kie.ai so every picture matches the brand. Use before generating, editing or reviewing any AI picture for Palm and Parcel.
---

# Palm and Parcel art prompts

Made 2026-11-27. Sources: OpenAI's image prompting guide (read again that day), each maker's guide in
`docs/research/kie/digests/prompting-guides.md`, kie's docs in `docs/research/kie/`, and our own tests in
`docs/research/kie/PROMPT-RECIPE.md`.

## The rules that do not bend

1. **The AI draws only the art.** Our code sets every word, number, logo and line. (Told "no words", a model wrote
   "Alventro Florida".) Ask for plain paper where words go.
2. **Made once, looked at, approved, reused.** A cover is never drawn fresh for a post. News is the one exception.
3. **A used prompt file never changes.** A new look is a new version (`field.v2.ts`).
4. **Every picture keeps its record:** model, settings, prompt, reference pictures, cost, date (`<name>.json`).
5. **Paid:** say the cost first, stay under the $2 day cap (`src/lib/ai/kie.ts`), report what was spent. Check the
   balance before promising anything; kie keys expire.

## Model and settings

| Job | Model on kie | Settings | Cost |
|---|---|---|---|
| Maps, scenes, building portraits, Mango poses | `gpt-image-2-6/sunburst-image-to-image` | `aspect_ratio: '4:5'`, `resolution: '2K'`, `quality: 'high'`, `output_format: 'png'` | about 10 to 13 cents |
| Mango alone, clear background | the same, `aspect_ratio: '1:1'`, `resolution: '1K'`, `background: 'transparent'` | | about 7 cents |
| Real-looking news photo | `flux-2/pro-text-to-image`, 3:4, 2K | | 3.5 cents |

Sunburst is the model its maker describes as giving "tighter consistency across edits". 1K is smaller than
Instagram's 1080 × 1350, so covers are 2K. There is no seed on GPT Image: consistency comes from the references and
the frozen style block, never from luck.

## The recipe: same parts, same order

```
1. The image wanted, in one line.           "Create a hand-drawn portrait of the building shown in images 1 to 3, in the style of image 4."
2. References: each image numbered, one job. "Images 1 to 3 are photos of the same real building: use them for its true shape, floors, windows, colors.
                                              Image 4 is the style only: its ink linework, watercolor, paper. Do not copy its layout or its words."
3. Subject: the only part that changes.      the place's feel, or the building in plain words
4. Consistency: what must not change.        "Do not redesign the building, do not add or remove floors."
5. Style: the frozen block, pasted whole.    STYLE in src/lib/media/prompts/field.v1.ts
6. Layout: where our words go.               "The top two fifths is plain cream paper with nothing in it; a title is set there later."
7. Constraints, last.                        "No words, letters, numbers, labels, signs, logos, watermarks. No people. No frame and no border."
```

Why this order (OpenAI): "Start with the image you need, then describe the subject, composition, style, and
constraints"; "Assign roles to references. Identify each input by number and purpose"; for a style reference, give it
"its palette, texture, or visual medium" and "describe the new subject separately"; "Separate changes from
constraints"; repeat the defining details to keep something consistent.

## The style block (frozen)

> Style: a hand-drawn page from a traveler's field guide. Fine deep jungle-green ink linework (#064132), slightly
> uneven like a dip pen. Light, transparent watercolor washes that stay loose inside the lines, with a little bare
> paper showing. Warm cream paper (#F8F4EC) with a faint grain. Water in soft mint (#E2EFE9) with small ink wave
> marks. Leaves and lawns in soft natural greens. Roofs, awnings, umbrellas and small accents in burnt orange
> (#B0451A) and mango orange (#E4682D). Calm, detailed, friendly. No photographic shading, no gradients, no 3D render
> look.

Each hex is tied to the things it paints. The style picture is always `private/guide/style-aventura.png` (his own
hand-drawn Aventura cover), passed last, "for its style only".

## The four subjects

| Subject | Function | Image 1 | Keep |
|---|---|---|---|
| A city's map | `coverPrompt` (`guide.v1.ts`) | our true map in ink, blank bands top and foot | every street, shoreline and park where it is; landmarks at given pixel spots |
| The coast | `coastPrompt` (`field.v1.ts`) | our true map of both counties in ink | the coastline, islands, bays, highways |
| A place's scene | `scenePrompt` | none (style only) | an invented, typical street; never a real named place |
| A building | `buildingPrompt` | 2 to 4 listing photos of the outside | its massing, floors, window pattern; "ignore any watermark or text printed on the photos" |
| A series' own subject (a balcony view, one house, a crane, a scale) | `picturePrompt(id)` (`field-b.v1.ts` `PICTURES`) | none (style only) | invented and typical, never a real named building; one entry per picture: `what` and `subject` |
| A series' own subject that names no place (a mailbox, a hard hat, an elevator, a door, an open house, a piggy bank, a bill, a lease, a vine-covered sign, a ledger, a signpost, a wall of balconies) | `picturePrompt(id)` (`field-c.v1.ts` `PICTURES`), kept as `subject-<id>.png` | none (style only) | "Every sign, page, envelope, dial and screen in the picture is blank"; no people and no hands; a still life uses the `STILL` layout (objects large, on a strip of ground) |

**A building, step by step** (his decision, 2026-11-27: MLS photos may be the AI's reference):
1. Pull the photos of its homes we may show (`${MARKET} where ${ON_MARKET} and ${A_HOME}`), make a contact sheet,
   and pick 2 to 4 that show the **outside** from different sides. Never the inside of someone's home.
2. Write the building in plain words from those photos (shape, floors, window pattern, colors, base, setting) into
   `private/guide/building-<slug>.refs.json` with the photo keys. That file stays on the Mac.
3. `node tools/field-art.ts building <slug>`. Look at the result beside the photos: same shape, same floors, same
   base. A wrong detail gets an edit, not a new picture.

## Fix, don't redo

When a picture is nearly right, edit it: the picture goes in as image 1 with "Change only X. Keep the building, the
palms, the paper and the layout exactly as they are." One change per edit; repeat what must stay. `complexity: 'low'`
suits a one-detail edit. For a region, pass `mask_url`. If a part must stay pixel-exact, paste the approved part
back in code.

## Traps

- **No percent sign in a prompt.** kie fails it ("Internal Error", no charge). Write "two fifths".
- Ask for the scene "to run to the edges" or a model draws a boxed strip; ask for "no frame and no border" (Nano
  Banana Pro draws one anyway).
- Kling has no 4:5 and writes made-up words; it is not used for covers.
- kie deletes uploads after 24 hours and results after 14 days: every result is saved at once in `private/guide/`.
- The blank band at the top comes back a little taller than asked; layouts allow for it.
- A sign, a page or a dial in the picture gets made-up writing unless the prompt says it is blank. Twelve of twelve
  came back clean with "Every sign, page, envelope, dial and screen in the picture is blank: plain, with no writing
  on it" (field-c.v1.ts, 2026-11-27).
- The day's cap is checked against the worst case (40 cents) before each picture, so the last picture it allows starts
  at $1.60 spent: about 9 pictures on a day that began at 75 cents. `--cap=N` on `tools/field-art.ts` raises it for
  one run, on the owner's word only.
- Palm fronds asked into the top corners take the title's room (the building recipe, v1): the cover's words stay in
  the middle two thirds.

## Checks on every picture

Right size (2048 × 2560 at 2K), no letters anywhere, cream paper to every edge, plain paper where the title goes,
only our colors plus natural greens. For a map: the coast, the water and the main roads sit where the true map has
them (lay it over the ink map). For a building: it matches its photos. Then his OK.

## Commands

```
node tools/field-art.ts maps [building path ...]        # true maps, free
set -a; . ./.env; set +a
node tools/field-art.ts place <slug> [...]              # a city's or neighborhood's true maps, framed by its outline, free
node tools/field-art.ts coast | scene <slug> | building <slug> | picture <id>   # about 10 to 13 cents each; --again=2 for another try
node tools/guide.ts covers <slug> | mango <pose>        # a city's hand-drawn map, Mango's poses
```
