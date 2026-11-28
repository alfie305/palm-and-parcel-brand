// The art recipes of the first four series in the Field Guide look (the owner, 2026-11-27: "figure out the best designs
// and prompts ... all brandinded and the series are unique"). One hand, four subjects: every picture is the same
// ink-and-watercolor on cream paper, and each series owns one subject:
//   The Weekly Receipt   the whole coast, hand-drawn from our true map          coastPrompt
//   Price-cut Watch      one city's street map, hand-drawn from our true map    guide.v1.ts coverPrompt (made 2026-11-24)
//   Place Today          a street-level postcard scene of the place's feel      scenePrompt
//   Building Spotlight   the building's own portrait, from its listing photos   buildingPrompt (his decision, 2026-11-27:
//                        MLS photos may be the AI's reference)
// Model: GPT Image 2.6 Sunburst, image to image, 4:5, 2K, quality high (kie). The makers' rules these follow
// (docs/research/kie/digests/prompting-guides.md section 2 and 10; OpenAI's image prompting guide, read again
// 2026-11-27): start with the image wanted; labeled sections (References, Subject, Style, Layout, Constraints); every
// reference image numbered with one job; the style reference gives "palette, texture and medium" only; say what must stay
// (geometry, layout); a fixed style block pasted unchanged; exclusions last. Ours: the AI draws no word (it wrote
// "Alventro Florida" when told not to, 2026-11-24), leaves plain paper where our words go, and never a percent sign
// (kie fails the prompt). A prompt file never changes once used: a new look is field.v2.ts.

/** the one style every picture shares, pasted unchanged */
export const STYLE =
  'Style: a hand-drawn page from a traveler’s field guide. Fine deep jungle-green ink linework (#064132), slightly uneven like a dip pen. Light, transparent watercolor washes that stay loose inside the lines, with a little bare paper showing. Warm cream paper (#F8F4EC) with a faint grain. Water in soft mint (#E2EFE9) with small ink wave marks. Leaves and lawns in soft natural greens. Roofs, awnings, umbrellas and small accents in burnt orange (#B0451A) and mango orange (#E4682D). Calm, detailed, friendly. No photographic shading, no gradients, no 3D render look.';

const NO = 'Constraints: No words, letters, numbers, labels, signs, banners, logos, watermarks, compass, scale bar or map pins anywhere. No people. No frame and no border: the cream paper runs to every edge.';

/** the whole coast for the Weekly Receipt. Image 1: our true map of both counties in ink, blank bands top and foot.
 *  Image 2: the owner's hand-drawn Aventura cover, for its style only. */
export function coastPrompt(): string {
  return [
    'Redraw image 1 as a hand-drawn illustrated map of the South Florida coast, in the style of image 2.',
    'References: Image 1 is the true map. Preserve its exact layout, proportions and view straight from above: the coastline, the long thin barrier islands, the bays and inlets, the big lakes and the main highways stay exactly where they are. Image 2 is the style only: its ink linework, watercolor, paper and hand-made feel. Do not copy image 2’s layout, title, banner or any of its words.',
    'Subject: the ocean and the bays fill the right side in soft mint with small ink wave marks and three or four tiny sailboats. The built-up strip along the coast is drawn as tiny clusters of little buildings between the highways, with small towers right along the shore and little houses and palms inland. The wide empty land on the left is wetland: soft green marsh with small tufts of grass and a few tiny wading birds. The highways are thin ink lines with a light orange wash.',
    STYLE,
    'Layout: keep the blank band across the top of image 1 and the blank band across the bottom as plain cream paper with nothing in them. Keep the middle of the picture calm and light: a paper card is laid over it later.',
    NO + ' Do not add coastline, islands or highways that are not in image 1.',
  ].join('\n');
}

/** a place's postcard scene for Place Today: what a street there feels like, never a real named building */
export const SCENES: Record<string, string> = {
  'coral-gables':
    'a quiet residential street in an old Florida garden suburb, seen from the middle of the road at eye level: Mediterranean Revival houses with red barrel-tile roofs, arched doorways and cream stucco walls on both sides; huge old banyan and live oak trees whose branches meet over the street; royal palms; a low coral-rock wall with bougainvillea; a brick-paved sidewalk; dappled shade on the road',
  aventura:
    'a waterfront walk in a modern South Florida city, seen at eye level: tall white condominium towers with long balconies standing behind a marina of small boats; a palm-lined promenade with a low railing; calm waterway in front; a golf-course green and royal palms to one side',
  hialeah:
    'a sunny neighborhood street in a working South Florida city, seen at eye level: small single-story houses with flat and low gable roofs, iron fences and carports; a corner bakery window with a striped awning; mango and palm trees in the yards; a canal with a small bridge at the end of the street',
};

/** Image 1: the owner's hand-drawn Aventura cover, for its style only. */
export function scenePrompt(slug: string): string {
  const scene = SCENES[slug];
  if (!scene) throw new Error(`no scene is written for ${slug}`);
  return [
    'Create a hand-drawn postcard illustration of a street scene, in the style of image 1.',
    'References: Image 1 is the style only: its fine ink linework, light watercolor, warm cream paper, colors and hand-made feel. It is a map; do not draw a map, and do not copy its layout, its title or any of its words. Change only the subject.',
    `Subject: ${scene}. An invented, typical street: not a real, named place or building.`,
    STYLE,
    'Layout: a tall picture, 4 wide by 5 tall. The scene sits in the lower three fifths. Its top edge is loose and uneven, like a watercolor sketch that fades into the paper: tree tops and palm fronds reach up into the top two fifths, which is otherwise plain cream paper with nothing in it; a title is set there later. The scene runs to the left, right and bottom edges.',
    NO + ' No cars in the foreground.',
  ].join('\n');
}

/** a building's portrait for Building Spotlight. Images 1 to n: listing photos of the outside of the building. The last
 *  image: the owner's hand-drawn Aventura cover, for its style only. `looks` is the building in plain words, written
 *  from the same photos (the makers' guides: repeat the defining details). */
export function buildingPrompt(o: { photos: number; looks: string; setting: string }): string {
  const last = o.photos + 1;
  const range = o.photos === 1 ? 'image 1' : `images 1 to ${String(o.photos)}`;
  return [
    `Create a hand-drawn portrait of the building shown in ${range}, in the style of image ${String(last)}.`,
    `References: ${o.photos === 1 ? 'Image 1 is a photo' : `Images 1 to ${String(o.photos)} are photos`} of the same real building from different sides: use them for its true shape, its number of floors, the pattern of its windows and balconies, its colors, its base and what stands around it. Ignore any watermark or text printed on the photos. Image ${String(last)} is the style only: its fine ink linework, light watercolor, warm cream paper and hand-made feel. It is a map; do not draw a map, and do not copy its layout, its title or any of its words.`,
    `Subject: ${o.looks} Setting: ${o.setting}`,
    'Building consistency: the same massing, the same proportions, the same number of floors and the same window pattern as in the photos. Do not redesign the building, do not add or remove floors, wings or towers.',
    STYLE,
    'Layout: a tall picture, 4 wide by 5 tall. The whole building is in view, seen from the street at a three-quarter angle, in the lower three fifths of the picture, with room on both sides. The top two fifths is plain cream paper with nothing in it except a few palm fronds reaching up; a title is set there later. The ground, plants and water run to the left, right and bottom edges as a loose watercolor sketch.',
    NO + ' No other tall buildings beside it.',
  ].join('\n');
}

export default { id: 'field', version: 1, STYLE, coastPrompt, scenePrompt, buildingPrompt, SCENES };
