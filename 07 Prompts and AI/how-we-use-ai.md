# How we use AI for pictures

## The tools

| Job | Model (through kie.ai) | Cost each |
|---|---|---|
| Map covers, Mango poses, building drawings | GPT Image 2.6 Sunburst (the ChatGPT image model), image to image, 2K, high quality | about 11 cents at 2K |
| Real-looking news photos | FLUX.2 pro, 2K | about 3.5 cents |
| Moving pictures (tests only) | PixVerse V6 Max (sharper), Kling 4.0 | 44 to 71 cents |

The kie key lives only in the private settings file on the Mac. kie keeps pictures 14 days, so we save every result
ourselves right away.

## The recipe (same parts, same order, every time)

1. **The job**, in one line ("Redraw image 1 as a hand-drawn illustrated map...").
2. **Each reference picture with its job**: "Image 1 is the true map: keep every street where it is. Image 2 is the
   style only."
3. **The one line that changes**: which place, which building, which pose.
4. **The style card, pasted unchanged**: fine Jungle-green ink lines (#064132), light watercolor, Mint water (#E2EFE9),
   Clay (#B0451A) and Mango Orange (#E4682D) touches, warm Cream paper (#F8F4EC).
5. **The layout**: blank bands at the top and bottom for our words, edge to edge, no border.
6. **The don'ts**: no words, letters, numbers, labels, logos, pins or borders. Nothing added that isn't in image 1.

The real recipes are the .ts files in this folder (recipe-map-cover-and-mango.v1.ts, recipe-news-photo.v1.ts).
A recipe that has been used is never changed. A new version gets a new number (v2, v3).

## Rules

- **The AI draws only the art.** On Nov 24 an AI told "no words" still wrote "Alventro Florida". So our system writes
  every word.
- **Made once, approved, reused.** Each map cover, building and Mango pose is made one time. News may need a new picture
  per story.
- **Fix, don't redo.** When it's almost right: "Change only the roof. Keep everything else the same."
- **No percent sign (%) in a prompt.** kie fails it. Say "the top two fifths", not "40%".
- **Always 2K.** The 1K size is smaller than Instagram's 1080 × 1350.
- **Ask for blank bands**, or the art runs under our words.
- Nano Banana Pro draws borders even when told not to.
- **News photos**: a real free photo first (Wikimedia Commons, credit printed). If none, an AI photo of the story's idea
  in a plain scene, marked "Illustration: AI-generated". Never a real named building, person or event in an AI photo.
- **Every picture's record is kept**: the prompt, the model, the reference pictures, the cost and the date.
- Each day has a spending cap ($2 for pictures).

## Notes kept here

- prompt-recipe-notes.md: what each test found, Nov 24
- kie-playbook.md: kie, every model, prices, the brand-consistency methods (Nov 17)
