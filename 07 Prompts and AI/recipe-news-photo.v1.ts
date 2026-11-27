// The news posts' cover photos, version 1 (the owner, 2026-11-24: news "has to objectively look different", "more
// actual pictures that look like images, and they can be created using AI"; the plan he approved: 3 stories, each on
// three models). A photo shows the story's idea in a plain South Florida scene, never a real named building, a person,
// a courtroom or the event itself (AP's rule against "false depictions of reality"; Florida rule 61J2-10.025). Our code
// sets every word, and the cover says "Illustration: AI-generated".
// The makers' advice against the "AI look" (docs/research/kie/digests/prompting-guides.md; BFL's style table; OpenAI's
// photoreal example): eye level, an ordinary lens, plain daylight, worn everyday detail, no glamour, no glowing sunset.
// No percent sign anywhere (kie fails a prompt that has one). A prompt file never changes once used.

export type PhotoModel = 'flux' | 'sunburst' | 'nbp';
/** where the cover's words go, so the photo keeps that part calm */
export type Calm = 'bottom' | 'top' | 'none';

export const SCENES: Record<string, { scene: string; calm: Calm }> = {
  law: {
    scene:
      'A row of low and mid-rise oceanfront apartment buildings in a South Florida beach town, seen from across the street at eye level: pastel and white stucco with some weathering, balconies, a few palm trees, a parked car, an empty sidewalk. A partly cloudy late-morning sky.',
    calm: 'none',
  },
  insurance: {
    scene:
      'A quiet South Florida residential street just after heavy rain: standing water across the road reflecting the sky, single-story stucco houses with tile roofs on both sides, palm trees, wet driveways, overcast gray daylight. No people, no cars moving.',
    calm: 'top',
  },
  towers: {
    scene:
      'A South Florida golf course fairway in plain midday light: mown grass, a sand bunker, a line of palms and oaks, and far behind the trees one tall construction crane beside a half-built concrete tower. A pale blue sky with thin clouds.',
    calm: 'none',
  },
};

const CAMERA = 'Documentary news photograph, shot at eye level on a 35mm lens at f/8, everything in focus, natural color, honest and unposed, slight film grain, ordinary daylight, everyday worn detail. No glamorization, no heavy retouching, no dramatic sunset glow.';
const CLEAN = 'No people. No words, letters, numbers, signs with writing, logos or watermarks anywhere.';
const ROOM: Record<Calm, string> = {
  bottom: 'The lower third of the frame is calm, plain pavement or grass with little detail.',
  top: 'The upper third of the frame is plain sky with nothing in it.',
  none: '',
};

export function photoPrompt(model: PhotoModel, key: string): string {
  const s = SCENES[key]!;
  if (model === 'sunburst')
    // OpenAI: labeled sections
    return [`Create a realistic news photograph.`, `Scene: ${s.scene}`, `Details: ${CAMERA}`, `Constraints: ${ROOM[s.calm]} ${CLEAN}`.trim()].join('\n');
  if (model === 'flux')
    // BFL: subject first, then the camera, in plain sentences; no negatives it can't use, so the clean line stays short
    return [s.scene, CAMERA, 'Shot on Sony A7IV, clean sharp, high dynamic range.', ROOM[s.calm], 'The scene has no people and no visible text.'].filter(Boolean).join(' ');
  // Google: the job first, then the scene told in sentences
  return [`Create a realistic news photograph.`, s.scene, CAMERA, ROOM[s.calm], CLEAN].filter(Boolean).join(' ');
}

export default { id: 'news-photo', version: 1, photoPrompt, SCENES };
