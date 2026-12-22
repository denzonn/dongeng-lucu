# Komik Panel Bergerak — Style Prompt

Made from a blank page; techniques from Manga Panels (manga-panels) in Lemo-Opuscar.
Default size: 1080×1920.

> Moving Comic Panels (Komik Panel Bergerak): a bold, colourful comic page that plays itself: panels slam in one after another, speech balloons pop, giant sound words hit the frame, and the camera shakes or snaps into a face for the punchline in the last panel.
> References (grammar only): newspaper strips, Indonesian comic strips and webtoon-style vertical comics for panel rhythm and lettering; slapstick comics for impact words. Never reproduce a specific strip, character or lettering, and never name them in the film.

## 1. Essence, and what it is not

The page is **the stage and the clock**. A tall frame is divided by white gutters into 3–6 panels; each new panel appears on a beat, and the **order of appearance is the timing of the joke**. Colour is flat and loud, outlines are thick black, and text is part of the picture: balloons, caption boxes and huge **onomatopoeia** ("DUAAR!", "BRUKK!", "KRING!") that hit and shake. The last panel is reserved for the punchline.

Not a manga page (colour, left-to-right reading, no screentone), not an animated cartoon (figures hold poses; the panel changes, the body rarely moves), not a slideshow of pictures (every panel has a layout move, a lettering move or a shake). Not a serious graphic novel: the register is a punchy comic strip.

## 2. Materials & rendering

- **Page**: off-white paper with fine print grain and slight halftone dots in shadows and skies; **panel borders** thick black (6–10 px), slightly uneven, with white gutters (20–36 px). A panel can break its border for a big moment (a hand or a word pokes out).
- **Linework**: bold ink contours with variable width, thicker on the outside, thin inside; flat fills with one shade step and optional halftone shading. No soft gradients.
- **Characters**: simple, expressive, large heads, very legible expressions: shock (eyes as dots, mouth huge), shame (a sweat drop), anger (cross-shaped veins), joy (stars and sparkles). Each character has **one defining feature** (a hat, a moustache, a comb of hair).
- **Balloons**: white ovals with a thick outline and a tail pointing to the speaker; a **shout balloon** has a jagged outline, a **thought balloon** is cloud-shaped with bubbles, a **whisper balloon** has a dashed outline. Caption boxes are rectangles with a tinted fill.
- **Onomatopoeia**: huge letters in thick outline with fill and shadow, rotated and scaled, drawn as part of the artwork and sometimes overflowing the border; a few have a **burst shape** behind them.
- **Effects**: speed lines, impact bursts, sweat drops, dust clouds, motion trails; all flat shapes with ink outlines.
- **Panel shapes**: rectangles, tall slivers, a wide strip, an inset circle for a face; a diagonal cut for action.

## 3. Colour logic

- **Flat, saturated process colours**: sunny yellow, tomato red, cobalt blue, leaf green, orange, pink, cream; one dark outline tone. Each panel has **two or three dominant colours** and a background that contrasts with the character.
- A **panel's colour mood** helps the joke: a warm yellow for a calm panel, a hot red-orange for the impact panel, a cold flat blue for an awkward silence.
- **The punchline panel** may flip to a **single flat colour** (all red, all white) with the character in ink only.
- Rule, not palette: any panel that fails the thumbnail test (one subject, one colour block, one word) gets simpler.

## 4. Type & subtitles

- Dialogue lives in **balloons** in a bold hand-lettered comic face (OFL), upper-case or mixed, 44–58 px; caption boxes hold narration. The balloons are the subtitles.
- Extra subtitles, if any, run on a caption strip at the bottom in the same face. Hold ≥ max(1.8 s, speech + 0.6 s); balloons appear **in reading order**.
- Keep balloons and boxes inside the safe area (≥ 120 px from the edges, clear of phone UI).
- **Onomatopoeia** are 150–400 px tall, tilted ±10–25°, with a thick outline and an offset shadow; they are part of the action, not a subtitle.
- **Titles** are a comic header: thick coloured letters, a starburst or a ribbon, "BAB 1" or "EPISODE 3"-style tags.

## 5. Motion quality

- **Panels pop in on the beat**: scale from 0.85 to 1.0 with a one-frame overshoot and a short shake, or slide in from one side with a hard stop. No fades.
- **Figures hold poses** and change by **swap**: a new expression, a new arm position; 3–6 swaps per second only when action requires it.
- **Impact**: a hard shake of the panel or the whole page (3–6 frames, 6–14 px, decaying), a **flash frame** of white or the accent colour (never more than 3 flashes per second), and the onomatopoeia **slams** in at 140 % and settles to 100 %.
- **Zoom to an expression**: a snap push (4–8 frames) into a face, held, often with a jittering outline.
- **Speed lines** streak across a panel while the camera is static to carry a fast action.
- **Beats and holds**: hold the last panel ≥ 1.2 s so the punchline can be read; a quiet panel holds 0.6–1.0 s.
- Never drifts: the page paper, the gutters' alignment (except for a deliberate break).

## 6. Camera grammar

A vocabulary, not a route. Opening and ending come from the topic.

| Move | What it expresses | Can serve |
|---|---|---|
| Whole page view | The shape of the gag | an opening; a setup; a recap |
| Snap to one panel | Attention to a moment | a reaction; a thing noticed |
| Push into a face | A thought or a shock | a realisation; a lie; a regret |
| Whip pan between panels | Fast cause and effect | a chase; a prank; a chain reaction |
| Shake with an impact word | The hit lands | a collision; a shout; a slam |
| Pull back through the gutter | Out of the scene to the next | a time skip; a new location |
| Vertical scroll down the page | Webtoon reading | a long fall; a long wait; a countdown |
| Tilt and rotate | Things go wrong | a drunk step; a confused character |

No row names the single move for an opening, a climax or an ending.

The camera always **frames panels**, not empty paper; it moves in hard steps or quick eases, never a drifting glide. Scene change = a **page flip** (the page slides away or is torn off) or a new page; no dissolves.

## 7. Sound palette

- **Impact first**: every drawn onomatopoeia has a matching sound hit: boom, thud, ring, crash, slap, honk, sneeze, balloon pop. The sound lands the **same frame** the word slams in.
- **Music**: a bouncy brass or marimba loop, a funk or dangdut-flavoured groove, a short stinger on the punchline, a record scratch or a descending trombone for a failure. No sustained pads.
- **Panel foley**: a paper "pop" for each new panel, a ruler-slap for the border, a tiny pencil tick for a balloon.
- **Silence**: hard cut the bed before the last panel; a single tick, then the hit.
- **Voice**: lines are voiced by short, characterful actors, or the narrator reads the balloons dry and fast; music ducked ~12 dB, foley ~4 dB, voice ≥ 12 dB above the bed; −14 LUFS; check each line with whisper alone and on the final mix.

## 8. Native moves

A menu: use the ones the story needs; put the strongest at the peak.

- **Last-panel punchline.** The whole page builds to one panel that flips the meaning. *Fits content like:* a price that turns out to be a typo; a hero who forgot the key; a polite refusal.
- **Panel-border gag.** A character steps over a border, hides in a gutter or knocks a panel off the page. *Fits content like:* a runaway; a late arrival; a character who wants out of the story.
- **Giant onomatopoeia.** A word is the whole action. *Fits content like:* a crash; a sneeze; a doorbell at the worst moment.
- **Face zoom.** A snap into a tiny change of expression. *Fits content like:* a lie noticed; a dawning dread; a sneaky grin.
- **Silent panel.** A panel without text or sound, held a beat longer than expected. *Fits content like:* an awkward silence; a reveal of a mess; a character caught.
- **Balloon misdirection.** A balloon's tail points to the wrong speaker, or a balloon is too large for its panel. *Fits content like:* a gossip; a showoff; a misheard rumour.
- **Page flip cut.** The page is turned or ripped to change place. *Fits content like:* a next morning; a different village; a flashback.

## 9. Pitfalls of the medium

- Looks like a slideshow → give every panel a layout move, a shake or a lettering move.
- Too much text in balloons → 4–10 words per balloon; make the picture say the rest.
- Onomatopoeia not synced → land the word and the sound in the same frame.
- Too many panels → 3–6 panels per page and one idea per panel.
- Flat colour merges → keep an outline and a contrasting ground for each figure.
- Smooth animation → keep figures on poses and let the panels carry the timing.
- Jokes land on top of each other → one punchline per page, in the last panel (section 12).
- Sensitive themes: keep religion, ethnicity, politics, violence and punishment safe for public and children's viewing. Slapstick shows impact with stars and words, never blood, wounds or cruelty; do not mock a belief or a group.
- Balloon text collides with edges → keep ≥ 120 px safe margins.

## 10. Engine

The base `manga-panels` ships demo source. After the treatment is written, run `sh <skill base>/scripts/setup.sh demo manga-panels`, read the base's `DEMO.md` and `demo/`, and build on that engine. This style changes the base engine as follows; everything not listed stays as the base does it.

Pictures (characters, backgrounds, key art) are made with an image generator exactly as the base does, using its `demo/prompts/` pattern; code never draws stand-ins for them. Code handles the rest: render each panel as its own canvas: background fill, ink outline paths, flat colour shapes and an optional halftone dot pattern clipped to a mask. Compose the panels into a page canvas at fixed gutter positions, and animate each panel's transform (scale, offset, rotation) and opacity independently. Balloons are rounded shapes drawn from a path with a tail triangle; text fits inside with a measured wrap. Onomatopoeia are stroked text with an offset shadow, drawn at a large scale and animated by scale (slam) and rotation. Impact shake is a decaying random offset applied to the panel or page; a flash frame is a one-frame full-page overlay. Camera moves are a transform of the page canvas. A first test: a three-panel page with a balloon, a slam word and a last panel that cuts to a face.

## 11. Variation space

You decide the story, the cast, what the page is about, the opening, the ending, the camera path and the pacing. All far from any one demo:

- Structures: **a rising-trouble strip** (each panel makes the problem bigger until the last pops it); **a two-faced conversation** (one panel shows what is said, the next what is meant); **a countdown** (numbered panels race to zero).
- Openings: **a blank page and a pencil** (panels are drawn in as grids); **a cover** (a title page, then a flip); **an in-medias-res panel** (a crash first, the cause after).
- Endings: **a "TAMAT" stamp** (the strip is stamped over the last panel); **a panel that spills out of the page**; **a stinger panel after the credits box**.

## 12. Ritme lelucon

- **Setup, pause, punchline.** Panels 1–2 set up (1–3 s each); panel 3 can be the **pause** (a silent or still panel, 0.4–0.8 s); the **punchline is the final panel**, with the sound hit on the frame it appears.
- **One punchline per page.** If a second gag is needed, make a new page after a flip; give each ≥ 1.2 s.
- **Rule of three.** Panels 1 and 2 repeat a pattern; the last panel breaks it.
- **The reaction is the joke.** The last panel may be only a face; hold it longer than the cause.
- **Callbacks.** A sound word from page one returns on the last page, smaller or bigger.
- **Page beats = panel count.** The panel count equals the gag's gear: three for a quick joke, six for a slow burn.

## 13. Suara narator

- A **brisk comic-strip narrator**: dry, quick, sometimes sarcastic, read as caption boxes ("Sementara itu…", "Lima menit kemudian…").
- Lines are **short** (3–10 words), spoken with clean timing so the caption's cadence matches the panel's appearance. Do not narrate what the picture already shows.
- Characters speak through balloons with a distinct voice: loud, squeaky, grumbly. Voiced lines are optional; text balloons alone are valid.
- The narrator can **argue with the panel** ("Bukan begitu ceritanya!") at most twice per 30 s.
- Voice leads, music ducks, impact sounds are above the bed but below the voice.
- Language follows the audience; keep slang readable from the balloon.
- Tease habits, never a group or a belief.

---

How a demo for this style is made (story, shots, score, end card, build) will live in DEMO.md once one exists. Read it after your treatment exists.
