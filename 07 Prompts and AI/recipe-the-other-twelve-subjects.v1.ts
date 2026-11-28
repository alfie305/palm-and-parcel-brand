// The art recipes of the other twelve series in the Field Guide look (the owner, 2026-11-27: "i want u to design them
// all"): the same hand as field.v1.ts (its STYLE block, pasted whole), one new subject each, so no two of the twenty
// series share a cover. None names a place: a subject belongs to its series and is reused for every city.
//   The Real Tax                     a mailbox with a tax envelope, in front of a home          'mailbox'
//   Extra Bills and Safety Checks    a hard hat, a clipboard and plans at the foot of a tower   'hardhat'
//   The Crowded Elevator             an elevator, doors open, packed with moving boxes          'elevator'
//   Rent Pulse                       an apartment's front door with the keys in the lock        'door'
//   Open House Weekend               a house with its front door wide open and balloons         'openhouse'
//   The Fee Bite                     a piggy bank and coins beside a small model condo tower    'piggybank'
//   Who Pays the Extra Bill          a paper bill on a small tray with a pen and coins          'bill'
//   Renter's Fine Print              a lease under a magnifying glass, with keys                'lease'
//   Stuck at First Price             a yard sign so old that vines climb its post               'vines'
//   Investor Rules                   an open ledger with a key and a small model building       'ledger'
//   Sell or Rent?                    a signpost with two blank boards pointing two ways         'signpost'
//   Below the Building               a wall of balconies, one with an orange awning             'awning'
// Every one is an invented, typical picture: never a real, named building or home. Model and settings as field.v1.ts
// (GPT Image 2.6 Sunburst, image to image, 4:5, 2K, quality high), image 1 the owner's hand-drawn Aventura cover for its
// style only. The same order of parts: the image wanted, the reference and its one job, the subject, the style, the
// layout, the constraints. No percent sign anywhere. A prompt file never changes once used.
import { STYLE } from './field.v1.ts';

const NO =
  'Constraints: No words, letters, numbers, labels, banners, logos, watermarks or house numbers anywhere. Every sign, page, envelope, dial and screen in the picture is blank: plain, with no writing on it. No people and no hands. No frame and no border: the cream paper runs to every edge.';
const REF = 'References: Image 1 is the style only: its fine ink linework, light watercolor, warm cream paper, colors and hand-made feel. It is a map; do not draw a map, and do not copy its layout, its title or any of its words. Change only the subject.';
const LAYOUT =
  'Layout: a tall picture, 4 wide by 5 tall. The subject sits in the lower three fifths. Its top edge is loose and uneven, like a watercolor sketch that fades into the paper. The top two fifths is plain cream paper with nothing in it; a title is set there later. The picture runs to the left, right and bottom edges.';
const STILL =
  'Layout: a tall picture, 4 wide by 5 tall. The objects are centered in the lower three fifths, large, with a little room on both sides, resting on a strip of ground that runs to the left, right and bottom edges as a loose watercolor sketch. The top two fifths is plain cream paper with nothing in it; a title is set there later.';

export const PICTURES: Record<string, { what: string; subject: string; layout?: string }> = {
  mailbox: {
    what: 'a mailbox at the curb of a South Florida home, with one large envelope in it',
    subject:
      'seen from the sidewalk, close: a classic rounded metal mailbox on a wooden post, its door open and its small flag up, with one large cream envelope sticking half out of it; a few small flowers and a tuft of grass at the foot of the post; behind it, a little out of focus, a single-story stucco house with a burnt-orange barrel-tile roof, a front lawn, a royal palm and a low hedge. An invented, typical home: not a real, named one',
  },
  hardhat: {
    what: 'an inspector’s things at the foot of an older condominium tower',
    subject:
      'in the foreground, large, on a low concrete planter wall: a burnt-orange hard hat, a clipboard holding one blank sheet with a pencil on top, and two rolled building plans tied with string; behind them, rising up the middle of the picture, an older white mid-century condominium tower of about twelve floors with long balconies, a light metal scaffold up one corner of it and a painter’s swing stage hanging near the top; royal palms and a hedge at its foot. An invented, typical tower: not a real, named building',
  },
  elevator: {
    what: 'a condominium lobby elevator with its doors open, packed full of moving boxes',
    subject:
      'seen straight on from the lobby: one elevator with brushed-metal doors slid fully open; inside, the car is packed to the ceiling with stacked cardboard moving boxes, two suitcases, a rolled rug standing on end, a floor lamp and a potted palm squeezed in at the front, with one box tipping out over the threshold; above the doors a small blank half-round dial with a single pointer; beside the doors a plain call button; a polished stone lobby floor, a tall potted palm on the left and a simple bench on the right. An invented, typical lobby',
  },
  door: {
    what: 'the front door of an apartment, with the keys still in the lock',
    subject:
      'seen straight on from the walkway: a solid front door painted burnt orange, set in a white stucco wall, standing slightly ajar, with a ring of three keys hanging from the lock; a woven doormat with no writing on it, a wall lamp beside the door, a tall potted palm on one side and a small potted flowering plant on the other; a strip of tiled walkway in front; a glimpse of a bright room with a wooden floor through the gap. An invented, typical apartment door',
  },
  openhouse: {
    what: 'a South Florida house on the morning of an open house',
    subject:
      'seen from the front walk, a little to one side: a single-story stucco house in soft cream with a burnt-orange barrel-tile roof, its front door standing wide open with warm light inside; a paved path leading straight to the door from the bottom edge of the picture; a bunch of three balloons in mango orange and soft green tied to a blank yard sign on a white post beside the path; flowering shrubs along the path, a trimmed lawn, a royal palm and a round shade tree. An invented, typical house: not a real, named home',
  },
  piggybank: {
    what: 'a piggy bank and coins beside a small model of a condominium tower',
    subject:
      'a round ceramic piggy bank glazed in mango orange, seen from the side, with one coin dropping into the slot on its back; beside it three uneven stacks of plain gold coins of different heights and two loose coins lying flat; behind them a small architect’s model of a slim white condominium tower with long balconies, about twice as tall as the piggy bank; small potted palms at each side. Nothing else',
    layout: STILL,
  },
  bill: {
    what: 'a paper bill on a small tray, waiting to be paid',
    subject:
      'seen from above at an angle, on a wooden table: a small oval metal tray holding one long paper bill with a torn top edge and only faint blank ruled lines on it, held down by a round peppermint candy; a fountain pen lying across the corner of the tray; four plain gold coins and a small ring with two keys beside it; a small potted palm at the back of the table. Nothing else',
    layout: STILL,
  },
  lease: {
    what: 'a rental agreement under a magnifying glass',
    subject:
      'seen from above at an angle, on a wooden desk: a few sheets of paper held by a clip, covered only with faint blank ruled lines, with one empty signature line at the foot; a large round magnifying glass with a wooden handle lying over the lower half of the page; a fountain pen beside it; a ring with two keys and a small plain key tag; a small pet’s collar with a round blank tag at the corner of the desk; a potted plant at the back. Nothing else',
    layout: STILL,
  },
  vines: {
    what: 'a yard sign that has stood in front of a house for a very long time',
    subject:
      'seen from the sidewalk: a white wooden signpost with a blank hanging sign board, leaning a little, with green vines climbing up the post and along its arm, a small bird’s nest on top of the arm and a cobweb in its corner; tall uncut grass and a few wildflowers at its foot; behind it a single-story stucco house in soft cream with a burnt-orange barrel-tile roof, closed shutters, and a royal palm, with a few fallen palm fronds on the lawn. An invented, typical house: not a real, named home',
  },
  ledger: {
    what: 'an owner’s desk: an open ledger, a key and a small model building',
    subject:
      'seen from above at an angle, on a wooden desk: a large open ledger book with faint blank ruled columns on both pages and a ribbon bookmark; a single brass key with a round blank tag lying on the right page; a fountain pen in the fold; behind the book a small architect’s model of a white four-story apartment building with balconies and a burnt-orange awning; a round brass desk bell and a potted palm at the back of the desk. Nothing else',
    layout: STILL,
  },
  signpost: {
    what: 'a wooden signpost where a path splits in two, in front of a small house',
    subject:
      'seen from the path: a sandy garden path that comes up from the bottom edge and splits into two paths, one going left and one going right; at the split stands a tall wooden signpost with two blank arrow-shaped boards, one pointing left and one pointing right; behind the signpost, between the two paths, a small stucco house in soft cream with a burnt-orange barrel-tile roof and a front door; royal palms, low hedges and flowers along both paths. An invented, typical house: not a real, named home',
  },
  awning: {
    what: 'the face of a condominium building where one balcony stands out from all the others',
    subject:
      'seen straight on, close: the flat white front of a condominium building, six floors of it filling the picture, each floor a row of four identical balconies with glass railings, sliding doors and a small chair; every balcony is drawn alike in soft white, pale green and mint, except one balcony a little left of center on the third floor, which has a burnt-orange striped awning, a mango-orange chair and pots of flowers; palm tops rising at the very bottom edge. An invented, typical building: not a real, named one',
    layout:
      'Layout: a tall picture, 4 wide by 5 tall. The building’s face fills the lower three fifths from the left edge to the right edge and down to the bottom edge. Its top edge is loose and uneven, like a watercolor sketch that fades into the paper. The top two fifths is plain cream paper with nothing in it; a title is set there later.',
  },
};

export function picturePrompt(id: string): string {
  const p = PICTURES[id];
  if (!p) throw new Error(`no picture is written for ${id}`);
  return [`Create a hand-drawn illustration of ${p.what}, in the style of image 1.`, REF, `Subject: ${p.subject}.`, STYLE, p.layout ?? LAYOUT, NO].join('\n');
}

export default { id: 'field-c', version: 1, PICTURES, picturePrompt };
