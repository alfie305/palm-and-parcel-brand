// The art recipes of the next four series in the Field Guide look (the owner, 2026-11-27: "do the next series!"):
// the same hand as field.v1.ts (its STYLE block, pasted whole), one new subject each, so no two series share a cover:
//   Condo Corner      the view from a condo's balcony                 'balcony-<place>'
//   House Hunt        one typical house of the place, from the street  'house-<place>'
//   New Tower Watch   a tower going up, with its crane                'crane-<place>'
//   Rent or Buy       a balance scale: a house on one pan, keys on the other   'scale'
// Every one is an invented, typical picture: never a real, named building or home. Model and settings as field.v1.ts
// (GPT Image 2.6 Sunburst, image to image, 4:5, 2K, quality high), image 1 the owner's hand-drawn Aventura cover for its
// style only. The same order of parts: the image wanted, the reference and its one job, the subject, the style, the
// layout, the constraints. No percent sign anywhere. A prompt file never changes once used.
import { STYLE } from './field.v1.ts';

const NO = 'Constraints: No words, letters, numbers, labels, signs, banners, logos, watermarks or house numbers anywhere. No people. No frame and no border: the cream paper runs to every edge.';
const REF = 'References: Image 1 is the style only: its fine ink linework, light watercolor, warm cream paper, colors and hand-made feel. It is a map; do not draw a map, and do not copy its layout, its title or any of its words. Change only the subject.';
const LAYOUT =
  'Layout: a tall picture, 4 wide by 5 tall. The subject sits in the lower three fifths. Its top edge is loose and uneven, like a watercolor sketch that fades into the paper. The top two fifths is plain cream paper with nothing in it; a title is set there later. The picture runs to the left, right and bottom edges.';

export const PICTURES: Record<string, { what: string; subject: string; layout?: string }> = {
  'balcony-sunny-isles-beach': {
    what: 'the view from a high condominium balcony over the ocean',
    subject:
      'seen from just inside the balcony, looking out and a little down: a glass railing with a slim metal rail across the foreground, two simple lounge chairs and a small round table with a coffee cup and a potted palm on a tiled floor; beyond the railing, far below, a long sandy beach and soft mint ocean with a few tiny boats, and a row of tall slim white condominium towers with long balconies curving away along the shore. An invented, typical view: not a real, named building',
  },
  'house-pembroke-pines': {
    what: 'one typical South Florida suburban house, seen from the street',
    subject:
      'seen straight on from across the street: a single-story stucco house in a soft cream color with a barrel-tile roof in burnt orange, a two-car garage with a paneled door, an arched entry with a front door, two windows with shutters, a paved driveway, a mailbox on a post at the curb, a royal palm and a round shade tree on a trimmed lawn with low hedges and flowers; a calm lake and more palms just visible behind the house. An invented, typical house: not a real, named home',
  },
  'crane-miami': {
    what: 'a new glass tower going up beside a bay',
    subject:
      'seen from across the water: one tall slim tower under construction, its lower two thirds finished in glass and balconies and its upper third still bare concrete floors with safety netting, a tall tower crane standing beside it with its long arm over the top; two finished glass towers of different heights next to it; royal palms and a waterfront walk at their feet; calm soft mint bay water with one small sailboat in front. Invented, typical towers: not real, named buildings',
  },
  scale: {
    what: 'an old brass balance scale weighing a house against a ring of keys',
    subject:
      'a hand-drawn balance scale with a slim center post on a small round base and two shallow pans hanging from thin chains, perfectly level; on the left pan sits a tiny house with a burnt-orange tile roof and a little palm; on the right pan lies a ring with three keys; the scale stands on a strip of lawn with small palms and flowers at its foot. Nothing else',
    layout:
      'Layout: a tall picture, 4 wide by 5 tall. The scale is centered in the lower three fifths, with room on both sides. The top two fifths is plain cream paper with nothing in it; a title is set there later. The lawn runs to the left, right and bottom edges as a loose watercolor sketch.',
  },
};

export function picturePrompt(id: string): string {
  const p = PICTURES[id];
  if (!p) throw new Error(`no picture is written for ${id}`);
  return [`Create a hand-drawn illustration of ${p.what}, in the style of image 1.`, REF, `Subject: ${p.subject}.`, STYLE, p.layout ?? LAYOUT, NO].join('\n');
}

export default { id: 'field-b', version: 1, PICTURES, picturePrompt };
