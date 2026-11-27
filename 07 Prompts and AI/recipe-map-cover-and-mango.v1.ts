// The Field Guide look's prompts, version 1 (the plan the owner said yes to, 2026-11-24). Two jobs, both on GPT Image
// 2.6 Sunburst, image to image, in OpenAI's own form (labeled sections; each reference given its role; "Preserve the
// exact layout, proportions, and perspective ... Do not add new elements or text", developers.openai.com image-prompting
// guide):
//   coverPrompt  image 1 is our true map (src/lib/maps/post.ts, the "ink" skin, its top and bottom bands left blank),
//                image 2 his own hand-drawn Aventura cover, for its style only. The AI redraws; the streets stay.
//   mangoPrompt  image 1 his 3D Mango (brand/mango/source/scene-branch.png), image 2 the watercolor Mango he liked
//                (2026-11-24 test), for the style. One pose, alone, on a clear background, made once and then reused.
// No percent sign anywhere: kie fails a prompt that has one (tested 2026-11-24). A prompt file never changes once used.
import type { PlaceMap } from '../../factory/places/landmarks.ts';

const W = 1088,
  H = 1360;

/** where on the picture, in words a model reads well ("left third, upper middle") */
function where(x: number, y: number): string {
  const col = x < W / 3 ? 'left' : x < (2 * W) / 3 ? 'middle' : 'right';
  const row = y < H * 0.4 ? 'upper' : y < H * 0.62 ? 'middle' : 'lower';
  return `${row} ${col} of the picture, at about ${Math.round(x)} pixels from the left and ${Math.round(y)} pixels from the top of a ${W} by ${H} picture`;
}

export function coverPrompt(p: PlaceMap, spots?: Record<string, number[]>): string {
  const marks = p.landmarks
    .map((l) => {
      const s = spots?.[l.name];
      return `- ${l.draw}${s ? `, in the ${where(s[0]!, s[1]!)}` : ''}`;
    })
    .join('\n');
  return [
    `Redraw image 1 as a hand-drawn illustrated map of a South Florida neighborhood, in the style of image 2.`,
    `References: Image 1 is the true street map. Preserve its exact layout, proportions and perspective: every street, shoreline, canal, lake, park and golf course stays exactly where it is, seen straight from above. Image 2 is the style only: its fine ink linework, light watercolor, warm cream paper, colors and hand-made feel. Do not copy image 2's layout, title, banner, compass or any of its words.`,
    `Scene: ${p.feel}.`,
    marks ? `Small hand-drawn landmark illustrations, each drawn on its own spot of the map, seen at a slight angle:\n${marks}` : '',
    `Details: fine deep jungle-green ink lines (#064132). Light watercolor washes: water in soft mint (#E2EFE9) with small ink wave marks, parks and golf courses in soft green, a few roofs, awnings and boats in burnt orange (#B0451A) and mango orange (#E4682D). Warm cream paper (#F8F4EC) with a faint grain. Small palms along the main roads, a few small boats on the water, a few tiny stars and leaves as decoration. Detailed but calm.`,
    `Layout: keep the blank band across the top of image 1 and the blank band across the bottom as plain cream paper with nothing in them; a title and a name go there later. Edge to edge, no border, no frame.`,
    `Constraints: No words, letters, numbers, labels, street names, signs, banners, compass, scale bar, map pins or logos anywhere. Do not add streets, water or buildings that are not in image 1.`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Mango's poses: each made once, approved, then pasted onto posts by our code */
export const POSES: Record<string, string> = {
  pointing: 'standing, one wing stretched up and to the side, pointing at something above him, friendly open-beak smile',
  celebrating: 'standing, both wings raised high, eyes closed in a big happy laugh',
  thinking: 'standing, one wing tip on his chin, looking up, curious',
  worried: 'standing, wings held close, eyebrows up, a small worried frown, one bead of sweat',
  waving: 'standing, one wing raised in a friendly wave, smiling at the viewer',
  reading: 'standing, holding a small folded newspaper with both wings, peeking over it with raised eyebrows',
};

const MANGO =
  'Mango is one small, round, fluffy parakeet: a red crest, a yellow face with rosy pink cheeks, a lime-green body, teal and red wing feathers, a red tail, a grey hooked beak, big round brown eyes with white rims, grey feet.';

export function mangoPrompt(pose: string): string {
  return [
    `Create one character illustration of Mango, our mascot.`,
    `References: Image 1 shows Mango: use it for his exact shape, colors, face and proportions. Image 2 shows the drawing style to use: fine ink outlines and soft watercolor, as in the parakeet on the right of image 2. Use nothing else from either image.`,
    `Subject: ${MANGO} Pose: ${POSES[pose] ?? pose}.`,
    `Character consistency: same face, same colors, same proportions as image 1. Do not redesign him. Exactly one parakeet.`,
    `Details: hand-drawn ink-and-watercolor illustration, fine dark ink outlines, soft watercolor color, the whole bird in view, centered, facing the viewer at a slight angle.`,
    `Constraints: transparent background. No branch, no ground, no scenery, no shadow, no frame. No words, letters or logos.`,
  ].join('\n');
}

export default { id: 'guide', version: 1, coverPrompt, mangoPrompt, POSES };
