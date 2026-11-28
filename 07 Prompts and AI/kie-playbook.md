# kie.ai for Palm and Parcel: the playbook (researched 2026-11-17)

The owner chose kie.ai for the content and asset agent (2026-11-17: "for content and asset gent i will be using kei.ai
... become an expert on kei including how to best promt and build consitant branded and brandstyle assets"). This file
is the short version for whoever builds that agent. The long versions, with every source cited:

| File | What |
|---|---|
| `digests/platform-audio-agents.md` | How kie works end to end (tasks, callbacks, uploads, limits, retention, security), audio and music, chat models, kie's own agent skills, a proposed server design |
| `digests/image-models.md` | All 79 image endpoints in 16 families: inputs, limits, reference images, prices |
| `digests/video-models.md` | All 103 video endpoints: durations, 9:16, audio, references, keyframes, prices |
| `digests/prompting-guides.md` | Each maker's own prompting guide (Google, OpenAI, Black Forest Labs, ByteDance, Kling, Ideogram, Alibaba, Recraft, xAI), brand-consistency methods, the real estate and platform rules, and a starter prompt kit |
| `source/docs/` | All 308 English pages of docs.kie.ai, as read 2026-11-17 |
| `source/pricing-full-2026-11-17.tsv` | All 676 kie prices (from the public pricing page's own data); 1 credit = $0.005 |
| `source/guides/` | The 62 outside guides and rules pages the prompting digest quotes |
| `source/skills/` | kie's two official agent skills (read, not installed) and the Terms of Use |

Nothing here has been generated or tested yet: there is no kie key on this Mac. Every model pick below is from the docs
and the makers' guides; the first step of the build is a small paid test (section 7).

## 1. What kie is, in five facts

1. One key, one credit balance, 200+ models (676 priced options: 172 image, 371 video, 32 music, 100 chat). 1 credit =
   $0.005. Failed tasks cost nothing. Prices change; re-read the price list before quoting.
2. Every job is a task: `POST https://api.kie.ai/api/v1/jobs/createTask` with `{model, input, callBackUrl}`, then a
   callback or `GET /api/v1/jobs/recordInfo?taskId=`. A `200` only means "created"; errors also come back as HTTP 200
   with an error `code` in the body. Veo 3.1 and Runway now use the same `createTask` (`model: "veo-3-1"`, `"runway"`).
3. Files vanish: results after 14 days, uploads after **24 hours**, download links after 20 minutes, logs after 2 months.
   So every result is copied to our own storage (Supabase) the moment it is done, and reference images (Mango) live
   on our own URL, never on kie's upload.
4. Limits: 20 new tasks per 10 seconds per account; extra requests are dropped, not queued. Callbacks are signed
   (`base64(HMAC-SHA256(taskId + "." + timestamp, key))`, headers `X-Webhook-Timestamp` and `X-Webhook-Signature`) but the
   signature does not cover the body, and callbacks stop after 3 failed tries: trust only Get Task Details.
5. Security: the key stays on the server (Vercel env, `.env` here), never in a browser; kie offers per-key spend caps
   and an IP allowlist. kie's Terms give kie a licence to "use, host, store, reproduce, modify" what we upload, and say
   nothing about who owns the output: don't upload anything private (his voice sample is the one to think about).

## 2. Which model for which job (prices from the full list, 2026-11-17)

| Job | Pick | Cost | Why (source) |
|---|---|---|---|
| Mango in a scene, same look every time | **Nano Banana Pro** (`nano-banana-pro`, up to 8 reference images, 2K) | $0.09 an image | Google's guide names Pro for keeping a brand consistent; documented reference formula (prompting-guides §1.1, §12a). Challenger: GPT Image 2.6 Sunburst (16 references, transparent PNG, "tighter consistency across edits", priced per token) — settle it with the test in section 7. |
| Photoreal South Florida header (generic, never a real address) | **FLUX.2 pro** (`flux-2/pro-text-to-image`, 2K, JSON prompt) | $0.035 | BFL documents camera language, hex colors tied to objects, and JSON templates (§3, §12b). Seedream 5.5 2K ($0.0315) is the second choice. |
| Flat illustration in the six colors | **GPT Image 2.6 Sunburst, SVG output** | per token (measure in the test) | SVG lets our code snap every fill to the six brand colors, so the colors are exact (§12c). |
| Edit one part of an approved image | Nano Banana Pro or edit model "change only X, keep everything else"; for a masked area **Qwen 2.1 image-to-image** with `mask_url` | $0.02–0.09 | Edit, don't regenerate (§10); Qwen's mask: black "is kept unchanged" (image-models). |
| Vertical 8 s video from an approved still | **Veo 3.1 Fast**, first frame = the still, 9:16, 1080p | $0.325 a clip (Lite $0.175, Quality $1.275) | Native 9:16 and 8 s, sound in the same pass (video-models §2.1, prompting §12d). |
| Mango himself moving | **Veo 3.1 reference-to-video** (1–3 Mango images, 8 s, Fast 1080p) | $0.325 | Cheapest priced reference mode; Kling 4.0 reference-to-video ($1.14 at 720p for 8 s) and Gemini Omni with a saved character are the fallbacks (video-models §3). |
| Cheap test drafts | Seedance 2 Mini 480p | $0.15 for 8 s | For trying prompts, never for posting. |
| Talking clip from his photo and voice | OmniHuman 2.0 (`enable_watermark: false`) | $0.07 a second | video-models §4c. Only with his OK, his own photo and voice. |
| His voice reading a script | Gemini 3.8 Flash TTS with `replica` (a voice clone) | about $6.30 per million audio tokens | kie's ElevenLabs voices are presets only; his ElevenLabs clone can't be used through kie (platform §3). |
| Upscale / cut out | kie Image Upscale 4K, then Recraft Remove Background (in that order: the upscaler fills transparency with white) | $0.02 + $0.005 | image-models §4e. Video: kie Video Upscale 1080p, $0.0075 a second. |

## 2b. Every kind of asset (he plans "all sorts of assets", 2026-11-17)

Prices from the full list, 2026-11-17. "Code" means our own code makes that part (exact words, numbers, logo, Keyes line).

**Pictures**
| Asset | How | Cost each |
|---|---|---|
| Instagram/Facebook feed post (4:5, 1:1) and story (9:16) | AI art (Nano Banana Pro with Mango, FLUX.2 pro photo, or flat art) + words and logo in code | $0.035–0.09 |
| Carousel (5–10 slides that match) | One approved image edited slide by slide ("change only…"), same style block and ratio; slide text in code | $0.09 a slide |
| Blog header (16:9) and email header | FLUX.2 pro JSON photo or flat illustration; captioned as AI | $0.035 |
| YouTube thumbnail (16:9) | AI background + his real photo + big words in code | $0.035–0.09 |
| Mango stickers and reactions (transparent PNG) | GPT Image 2.6 with `background: transparent`, or any model then Recraft Remove Background | about $0.03 |
| Animated GIF stickers | GPT Image 2.6 GIF output (Flare, Sunburst, Economy) | from $0.025 |
| Icons and spot illustrations | GPT Image 2.6 SVG, fills snapped to the six colors in code | per token |
| Neighborhood "postcard" art (Brickell, Aventura…) | Flat illustration of the area's feel; never drawn as a specific building for sale | $0.035–0.09 |
| Brand patterns and backgrounds (palms, waves, in the six colors) | Flat SVG or FLUX.2 with hex tied to shapes | a few cents |
| Ad creatives (Meta, Google) | Same as feed posts, in each ad size; ad text in code | $0.035–0.09 |
| Print (flyers, postcards, door hangers, signs) | Art made at 2K–4K, then kie Image Upscale to 8K (67 MP); text and the Keyes line in code | + $0.02–0.06 |
| Layered file to rework in a design tool | Seedream 5.5 layer decomposition | $0.018–0.03 |
| His own photos (headshot backgrounds, cleanup) | Light edit only, he stays himself; never a property | $0.02–0.09 |

**Video** (AI clips run 3–15 s; anything longer is clips joined by our video code, HyperFrames, with his voice and our charts)
| Asset | How | Cost |
|---|---|---|
| Reels / Shorts / TikToks (9:16, 5–15 s) | Veo 3.1 Fast from an approved still (8 s), or Kling 3.0 multi-shot up to 15 s (up to 5–6 shots in one go) | $0.33 (Veo 8 s); Kling 3.0 1080p with sound $0.15/s (15 s ≈ $2.27) |
| Mango episodes (a recurring series) | Veo 3.1 reference-to-video, Kling elements (`@Mango`, 2–4 images) or Gemini Omni with a saved character; same blocks every episode | $0.33–2 a clip |
| Longer YouTube market videos (1–5 min) | Our code: his voice + our charts + AI B-roll clips (scenes, Mango) + his real footage | B-roll $0.33 a clip |
| Talking video of him from one photo and his voice | Kling AI Avatar (audio up to 5 minutes) or OmniHuman 2.0; only with his OK | $0.05/s (720p) – $0.10/s (1080p); a 60 s clip $3–6 |
| Spanish version of a video he filmed | His voice in Spanish (Gemini TTS `replica`), then lip sync onto his footage (Volcengine, up to about 4 min) | $0.04/s (60 s ≈ $2.40) + voice |
| Clean up or upscale his phone videos | kie Video Upscale (up to 60 s, keeps sound) or Topaz | $0.0075–0.03/s |
| Transitions and openers/closers (Mango logo reveal) | PixVerse transition (first and last frame), Veo first-and-last-frame | $0.02–0.09/s |
| Restyle his own footage (sky, look) | Video edit models (Wan 2.7 edit, Kling Omni edit, HappyHorse); never on a property's features | $0.05–0.15/s |

**Sound**
| Asset | How | Cost |
|---|---|---|
| Voiceovers in his voice (English and Spanish) | Gemini 3.8 Flash TTS `replica` (10–30 s sample of his voice) | about $6.30 per million audio tokens (cents a minute) |
| Two-voice market update ("podcast") | Gemini TTS multi-speaker or ElevenLabs dialogue v3 (preset voices) | $0.07 per 1,000 characters (ElevenLabs) |
| Music beds and a Palm and Parcel jingle / sound logo | Suno generate (instrumental), extend, stems | $0.06 a song |
| Sound effects (waves, birds, a Mango chirp) | Suno sounds (loopable, set tempo and key) | $0.0125 |
| Captions and transcripts of his own videos (40 languages, translate to/from English) | Nemotron transcribe | $0.0015 a minute |

**Not from kie:** captions burned into video, slide text, charts and numbers, the logo, the Keyes line, page layouts:
our code. Music and voice rights: kie's docs and Terms don't say who owns generated audio; get it in writing from
kie support before music or AI voice goes into a paid ad (platform-audio-agents §3.5).

## 3. The brand kit (made once, approved by him, then frozen)

- **Mango reference set:** 3 or 4 separate PNGs, each Mango alone on white: (1) cut from his logo, side profile; (2)
  three-quarter view; (3) full body perched; maybe (4) flying. Made from (1) with Nano Banana Pro, approved by him,
  hosted on our own URL. **Separate files, not one sheet**: ByteDance's guide says multi-view sheets make the model see
  "multiple different subjects" (source/guides/bytedance-seedance-2-0-prompt-guide.txt). His own sharp logo file, when
  it comes, replaces the cut from `brand/logo-source.png`.
- **Three text blocks pasted unchanged into every prompt** (prompting-guides §12.0): the Mango character block, the
  flat-illustration style block (each of the six colors tied to named parts), and the photo style block (real South
  Florida details: royal palms, sea grape, coral stone, MiMo eyebrows, jalousie windows; morning light; 35mm, f/8).
- **Prompting rules that matter most** (from the makers' guides): give each reference image a numbered job ("image 1:
  Mango's shape and colors"); subject first, in sentences; say what you want, not what to avoid; tie each hex color to
  one object; keep the same block order and aspect ratio across a series; edit instead of regenerating; for video,
  start from an approved still and prompt only motion, camera and sound, one moment per clip.

## 4. What never comes from an AI model

- **Words, numbers, charts, the logo and "The Keyes Company".** Our code adds them on top (the Media Center's cards and
  HyperFrames videos already do). AI models misdraw text and digits, and every number on our posts must trace to our
  database. Generated images carry no text.
- **Any real home.** (Changed 2026-11-27 by the owner: listing photos of a building's outside may be the AI's
  reference for that building's hand-drawn portrait; see PROMPT-RECIPE.md version 3. The rest stands.) No MLS listing
  photo is edited or shown through an AI model, and no AI image is shown as a specific home for sale or its
  address; a building's portrait is our drawing of that building, made once and checked against its photos (NAR Code Article 12 and Standard 12-10; Florida rule 61J2-10.025; Florida Realtors on virtual
  staging; prompting-guides §11.1). The MIAMI MLS rulebook's photo section is behind a member login: he should read it
  before any listing photo is ever edited.
- **Fake people presented as real** (clients, reviews, testimonials).

## 5. Labels and captions

- Photoreal AI images on our pages carry a small line: "Illustration made with AI. Not a photo of a real home."
  Mango and flat art are plainly art (a line in the image credits is enough).
- On social: turn the AI label on for every realistic AI video or voice (Meta, YouTube and TikTok all require it; Google
  files carry C2PA and SynthID and get labeled anyway). Keep the models' visible watermarks off; the platform label
  and our caption do the job. Every real estate post carries "The Keyes Company" (Florida rule 61J2-10.025).

## 6. How the asset agent should work (design, for his OK first)

1. A request names the job and the channel (e.g. "Mango with a cafecito, Instagram 4:5").
2. The agent builds the prompt from the frozen blocks + one scene sentence, sends it with the Mango references,
   and saves prompt, model, task ID, references, seed and date beside the result.
3. Results are copied to Supabase storage at once (kie keeps them 14 days); a sweeper re-checks open tasks by
   Get Task Details, since callbacks can be lost.
4. Checks before he sees it: one bird, Mango matches, only brand colors (sample the pixels; snap SVG fills), no text,
   right ratio, nothing that reads as a real listing.
5. He approves in the Media Center; our code adds words, logo and the Keyes line; posting turns on the AI label.
6. Spend: a day cap in our code (like the $1 cap on picture reading) plus kie's own per-key cap; failed tasks are free.

## 7. First steps, each with his yes

1. He makes a kie API key (kie.ai/api-key), sets a spend cap on it, and adds it to `.env` as `KIE_API_KEY` himself.
2. **A small test (about $2):** make the Mango reference set (4–6 Nano Banana Pro images, about $0.50), then the same 3
   Mango scenes on Nano Banana Pro and GPT Image 2.6 Sunburst, 2 runs each (about $1), one FLUX.2 header ($0.035),
   one flat SVG illustration, one 8 s Veo 3.1 Fast clip ($0.33). He picks the winners; those become the templates.
3. Then the asset agent itself, designed on the Media Center preview first.

kie's own `kie-models` skill (`source/skills/`) was read, not installed: it needs the key in the shell and can spend
credits with no cap or approval step. Our agent calls kie from our own code instead, with the caps above.
