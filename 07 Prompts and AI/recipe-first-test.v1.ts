// The picture recipe, version 1 (the owner, 2026-11-24: "the posts u have on the page are very boring so we need to
// work on design", the research into each model's own prompting guides in docs/research/kie/digests/prompting-guides.md,
// and his "yes" to testing two looks side by side: the vintage Florida postcard and the clay miniature). The AI makes
// the art only; every word and number is set on top by our own template (his master brief, section 9: "AI image
// generation must NOT be trusted to render important text").
//
// Every prompt keeps the same order (the makers' guides: one fixed order and one frozen style block for a series):
// 1 the job and shape, 2 the references and their jobs, 3 the subject (the only part that changes), 4 Mango's pose,
// 5 the style, 6 the layout with room for our words, 7 the clean surfaces. Colors are the brand's six, each tied to the
// things it paints. A prompt file never changes once used: a change is a new version file.

export type Look = 'postcard' | 'clay';
export type Model = 'nano-banana-pro' | 'gpt-image-2-6/sunburst' | 'kling-4-0/image';

/** the brand's six colors, each tied to what it paints (CLAUDE.md, the brand) */
const COLORS: Record<Look, string> = {
  postcard:
    'Use only these colors, each on its own things: ink outlines, palm fronds and tower glass in deep jungle green #064132; roof tiles, awnings and one small accent in burnt clay #B0451A; the sun and a few small highlights in mango orange #E4682D; sky and water in soft mint #E2EFE9; the paper and the building walls in warm cream #F8F4EC; shadows in muted moss green #46605A.',
  clay: 'Use only these colors, each on its own things: the sky soft mint #E2EFE9; the ground and base warm cream #F8F4EC; buildings white with deep jungle green #064132 glass; palm fronds and lawns in jungle green and moss #46605A; one awning or boat in burnt clay #B0451A; the sun mango orange #E4682D.',
};

/** the frozen style blocks, pasted unchanged into every prompt of their look */
export const STYLE: Record<Look, string> = {
  postcard:
    'Style: a vintage Florida travel-postcard illustration, drawn by hand with fine ink outlines and light, flat watercolor washes on warm cream paper with a very faint paper grain. Organic, slightly imperfect linework like a skilled human illustrator; detailed but restrained; small hand-drawn palms, waves and a tiny sunburst. Flat washes only: no gradients, no glossy 3D, no photo look. ' +
    COLORS.postcard,
  clay:
    'Style: a toy-like 3D clay miniature diorama on a cream base, seen slightly from above, soft morning sun from the left, rounded matte surfaces with few small details, gentle soft shadows. ' + COLORS.clay,
};

/** Mango, from his own 3D pictures (brand/mango/source/), repeated word for word in every prompt he is in */
export const MANGO =
  'Mango is one small, round, fluffy 3D cartoon parakeet: a red crest, a yellow face with rosy pink cheeks, a lime-green body, teal and red wing feathers, a red tail, a grey hooked beak, big round brown eyes with white rims, grey feet. Keep his face, colors and proportions exactly as in the reference pictures; do not redesign him. There is exactly one parakeet.';

/** room for our words: the headline at the top, the name band at the foot */
// (no percent sign anywhere: kie fails a prompt that has one, tested 2026-11-24)
export const LAYOUT =
  'Layout: a tall portrait picture that runs edge to edge, with no border, frame, panel or box. The top two fifths is open, plain sky with nothing in it, so a headline can be set there later. The scene fills the rest and runs right down to the bottom edge, where it ends in calm water or lawn with little detail.';

export const CLEAN =
  'All surfaces are blank: buildings, signs, boats and flags carry no lettering. No words, letters, numbers, logos, frames or watermarks anywhere in the picture.';

/** the places, each its real feel (never a named business, never a logo) */
export const PLACES: Record<string, string> = {
  aventura:
    'Aventura, Florida: a row of tall white waterfront condominium towers along the Intracoastal Waterway, small boats tied at a marina in front, a green golf course with palm trees, and a palm-lined boulevard. Warm, sunny and calm.',
};

/** Mango's poses for the test */
export const POSES: Record<string, string> = {
  celebrating: 'Mango stands on a palm branch in the lower right, both wings raised high, beak open in a happy laugh, celebrating.',
  pointing: 'Mango stands on a palm branch in the lower right, one wing pointing up at the empty sky above, looking at the viewer with a friendly smile.',
};

export interface Brief {
  look: Look;
  place: string;
  pose?: string;
  /** how many reference pictures of Mango come with it (they come first) */
  mangoRefs?: number;
}

/** the parts in their fixed order, worded for one model (each maker's own guide: docs/research/kie/digests/prompting-guides.md) */
export function prompt(model: Model, b: Brief): string {
  const subject = PLACES[b.place] ?? b.place;
  const pose = b.pose ? (POSES[b.pose] ?? b.pose) : '';
  const refs = b.mangoRefs ?? 0;
  if (model === 'gpt-image-2-6/sunburst') {
    // OpenAI: labeled sections (scene, subject, details, constraints), a character-consistency list, exclusions allowed
    return [
      `Create an original illustrated Instagram poster for a South Florida real estate publication.`,
      refs ? `References: images 1 to ${refs} show Mango, our mascot. Use them only for Mango's look.` : '',
      `Scene: ${subject}`,
      pose ? `Subject: ${pose}` : '',
      pose ? `Character consistency: ${MANGO}` : '',
      `Details: ${STYLE[b.look]}`,
      `Constraints: ${LAYOUT} ${CLEAN}`,
    ]
      .filter(Boolean)
      .join('\n');
  }
  if (model === 'kling-4-0/image') {
    // Kling: references named in the prompt (@image_1, or a declared element such as @Mango)
    return [
      `Create an original illustrated poster for a South Florida real estate publication.`,
      `The scene: ${subject}`,
      pose ? pose.replace(/Mango/g, '@Mango') : '',
      pose ? MANGO.replace('Mango is', '@Mango is') : '',
      STYLE[b.look],
      LAYOUT,
      CLEAN + ' No other text of any kind.',
    ]
      .filter(Boolean)
      .join(' ');
  }
  // Google (Nano Banana Pro): start with the job, tell the scene in sentences, give each reference its job, say what you want
  return [
    `Create an original illustrated poster for a South Florida real estate publication.`,
    refs ? `Use image 1${refs > 1 ? ` to image ${refs}` : ''} only for Mango's exact look; the scene below is new.` : '',
    `The scene: ${subject}`,
    pose,
    pose ? MANGO : '',
    STYLE[b.look],
    LAYOUT,
    CLEAN,
  ]
    .filter(Boolean)
    .join(' ');
}

export default { id: 'art', version: 1, prompt, STYLE, MANGO, LAYOUT, CLEAN, PLACES, POSES };
