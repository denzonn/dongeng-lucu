# Stickman Viral — Style Prompt

Made from a blank page; techniques from 1930s Rubber Hose Cartoon (rubber-hose) in Lemo-Opuscar.
Default size: 1080×1920.

> Viral Stickman: the bold stickman storytelling short of Reels, TikTok and YouTube Shorts. A thick-outlined stickman acts in flat, saturated colour-block scenes with very fast cuts and punch-in zooms, big centred caption words that pop on the beat, rubber-hose stretch and bonk, one-frame impact flashes and a whoosh/bonk/pop sound design. Absurd escalation, overreaction, "stickman versus an ordinary object", and a sting in the last second.
> References (grammar only): the general look of viral stickman shorts and the rubber-hose cartoon tradition. Never reproduce a specific channel's character, joke or music, and never name them in the film.

## 1. Essence, and what it is not

A **thick black line, one flat loud colour, one problem, no waiting**. Each scene is a solid colour field with a few flat props, one stickman and one caption word big enough to read on a phone at arm's length. Cuts land every 0.6–2 s, the camera punches in on every reaction, every beat has a sound. The comedy is **escalation and overreaction**: a stickman against a small ordinary thing (a mosquito, an alarm, a door) loses by ever sillier means, and the last second flips the result.

Different from `stick-figure-doodle`: that is a **marker on white paper**, wobbly line, one or two accents, deadpan, slow-burn, silence as the instrument. This is **clean, thick, uniform outline on saturated colour blocks**, loud and bouncy, rarely silent, with pop-up caption words and impact frames. Different from `komik-panel-bergerak`: no panels, balloons or halftone; the frame is one full-bleed scene. Different from the library's `rubber-hose`: no film damage, no greyscale, no gloves or pie eyes; limbs are lines, colour is neon-flat.

## 2. Materials & rendering

- **Stickman**: round head (white fill), body and limbs as **lines of one uniform weight**, 14–22 px at 1080 px width, round caps, **constant in screen space** (transform points first, then stroke, so zoom never thins the line). Limbs are **rubbery**: one smooth bend, stretch up to 2.5× on a gag. Eyes are **two dots**, mouth **one line** (flat, smile, "O", wavy); tilt the head instead of drawing brows. At most **one tiny accessory** (cap, glasses, scarf) per character.
- **Scenes**: **one solid background colour**, at most one flat floor band in a darker tone of the same hue. Three to five flat props with the same thick outline.
- **Shadow**: a flat dark ellipse under every grounded figure and prop. No gradients, soft shadows or texture.
- **Impact frames**: a 1–2 frame flash of white or black with radial speed lines, on a hit. **At most 3 flashes in any second.**
- **Frame**: a pure function of time, fixed seeds, no filters, no grain.

## 3. Colour logic

- **One fully saturated colour per scene** (hot red, electric blue, acid yellow, green, magenta, orange). Adjacent scenes differ in hue.
- **Outline and stickman are always the same near-black**; head fill and caption words are white. Figure and field differ clearly in luminance.
- **One hero accent prop** per scene may take a second saturated colour.
- Flash frames are pure white or pure black.
- Rule: a scene reads in one colour at thumbnail size; if two things compete, flatten one into the field.

## 4. Type & subtitles

- **Caption words** are the main text: **1–3 words**, centred, upper-middle, **heavy rounded sans** (OFL, e.g. Lilita One), **white fill, black stroke ≥ 12 % of the font size**, 150–230 px, upper case. They **pop**: scale 0 → 1.15 → 1.0 in 6–8 frames, then hold.
- **Readability**: whole at its first frame (no half-typed word), holds **≥ 0.5 s**, leaves only on a cut or a quick pop-out, never mid-word. Never covers a face, a hand or the gag prop; ≥ 90 px from the edges, out of the bottom 280 px and top 160 px.
- **Sentences** go on a rounded dark plate at the bottom, one at a time, hold ≥ max(1.8 s, speech + 0.6 s), changing on the cut. Prefer one strong word.

## 5. Motion quality

- **Cut first, move second.** Shots 0.6–2 s (an occasional 3 s beat for the twist). Between scenes: **hard cut or a whip slide / zoom-through ≤ 0.25 s**; no dissolves.
- **Punch-in**: on a reaction, scale 1.0 → 1.25–1.5 in 4–6 frames (ease-out), hold, snap back on the next cut. The pivot is the frame centre at zoom 1.0 and blends to the face as the zoom grows.
- **Rubber-hose physics**: anticipate (squash 0.85), stretch 1.3–2.5 along the motion, impact flatten 0.6 with a ring wave, damped wobble. Limbs lag one frame.
- **Bonk**: hit, 2-frame freeze, flash, stars; the reaction comes one beat later.
- Stickman on twos (12 fps); camera and caption pops on ones. Entrances overshoot 10 % and settle in 4 frames.
- **Never frozen**: long holds keep a bob, blink or sway (1–2 %). The twist frame holds ≥ 0.8 s; the final frame ≥ 0.6 s.

## 6. Camera grammar

A vocabulary, not a route. Opening and ending come from the topic.

| Move | What it expresses | Can serve |
|---|---|---|
| Punch-in to the face | The reaction is the joke | a shock; a realisation; a dread |
| Snap back to wide | The scale of the mess | an overreaction; a reveal; the aftermath |
| Whip slide | A new attempt, now | a next plan; a "meanwhile" |
| Zoom-through | Into the object, out the other side | a hole; a screen; a mouth |
| Shake | Impact and panic | a bonk; a crash; a scream |
| Spin / tilt | The world turns | a dizzy fall; a flip |
| Hold on a still pose | A beat of silence for the sting | a twist; a failure |

No row names the single move for an opening, a climax or an ending.

Frame the stickman **whole** at least once per scene; never rest on empty colour > 0.4 s.

## 7. Sound palette

- **Sound design carries the style**: **whoosh** on every slide and zoom, **pop** on every caption word, **bonk / thud** on every hit, **boing** on stretch, a pitch **rise** into a flash, a **ding** or record scratch for the twist. Every cut has a small sound.
- **Music** optional: a bright synthesised loop ≥ 14 dB under the effects; **cut it for the last hit**.
- **Sync**: a sound hit and its impact are on the **same frame (±2 frames)**; the flash is the hit's frame.
- **Voice** optional and fast; with no voice model, caption words carry the narration.
- Mix: −14 LUFS, peak ≤ −1 dBFS, no clipping on stacked hits.

## 8. Native moves

A menu: use what the story needs; put the strongest at the peak.

- **Stickman vs object.** A tiny ordinary thing beats the hero repeatedly. *Fits content like:* a stubborn jar lid; a bus that leaves; a phone at 1 %.
- **Overreaction.** A small trouble gets a response 5–10× bigger. *Fits content like:* a hair out of place; a loud neighbour; a missing remote.
- **Rubber stretch.** An arm or neck stretches across the screen. *Fits content like:* a snack on the top shelf; a slammed door; a fly just out of reach.
- **Impact flash.** A hit freezes 2 frames, flashes, then the reaction. *Fits content like:* a slap; a slammed brake; a dropped egg.
- **Caption slam.** One word hits centre on the beat. *Fits content like:* "SIAL"; "PLAK"; "02.00".
- **Fast escalation.** The same action three times, each bigger. *Fits content like:* a snooze button; a queue; a failed jump.
- **Twist sting.** The last second flips who won. *Fits content like:* the pest was a decoy; the prize was an alarm; the hero was asleep.

## 9. Pitfalls of the medium

- **Looks like the doodle** (wobbly line, white page) or **a comic** (balloons, panels) → thick uniform line, saturated field, caption words only.
- **Sensitive themes**: violence is **rubber slapstick only**: bonk, flatten, stars. No blood, gore, weapons aimed at people, death played for laughs, real people or real brands. Keep religion, ethnicity and politics out; mock a situation or an object, never a group.
- **Photosensitivity**: flashes ≤ 3 per second, no strobe rhythm, no red/blue alternation at flash speed.
- Caption word half-built at a cut, leaving mid-word, or shorter than 0.5 s → whole at frame one, hold ≥ 0.5 s, leave on a cut. Caption on a face, hand, gag prop or creature → give it its own zone.
- Stickman clipped by the frame edge → keep a 60 px margin unless entering or leaving; at most 4 stickmen overlapping (crowds are a repeated row).
- Hero too small, frames empty → the hero is ≥ 40 % of frame height (≈ 800 px); pests and swarm members read at ≥ 80 px, never as specks.
- Floating or sinking things → a shadow or floor band under every figure; a prop that falls starts resting, lands on the floor line and stays; it never drops through the floor band.
- A held prop stays attached to the hand joint for the whole action (draw it inside the figure's own transform, so squash never detaches it); only a deliberate throw or drop detaches it. A broken piece travels or lies on the floor; it never hovers.
- Continuity: an accessory's colour and presence are constant across scenes (one cap colour, worn in every shot, in bed too) unless the gag is the change; a scene colour never matches the accessory.
- Free-floating dots or particles that belong to no action → remove or attach to the action.
- Accessories (visor, glasses) crossing the eyes or mouth; bumps covering an eye → keep them clear of the face.
- Sound and impact on different frames → one event time for flash and sound (±2 frames).
- Stretch past 2.5×, slam entering above 1.3×, or line thinning on zoom → cap the stretch, start slams ≤ 1.3×, stroke at constant screen width.
- Same energy for 40 s → vary: a run of fast cuts, one 3 s beat, a silent frame before the sting.

## 10. Engine

The base `rubber-hose` ships demo source. After the treatment is written, run `sh <skill base>/scripts/setup.sh demo rubber-hose`, read the base's `DEMO.md` and `demo/`, and build on that engine. This style changes the base engine as follows; everything not listed stays as the base does it.

One Canvas 2D page, vertical, no image generator. **Drop the film-damage pass, 4:3 gate, greyscale ramp, gloves, pie eyes and shoes.** The character is a **line rig** (head circle, spine, two-segment arms and legs reaching a target, stretching when the target is far) stroked at one constant screen-space width. Backgrounds are **solid colour fields** with a floor band. The **camera** is a scale-and-shake transform with an ease-out punch-in and decaying shake. **Impact frames** are a full-frame fill for 1–2 frames with radial lines, from one shared event list that the sound also reads. **Caption words** are stroked text with a pop-scale curve, exported through the page's text list with `pass: true` (the library `readcheck` applies the 1.8 s sentence rule; this style's ≥ 0.5 s rule is checked on frames). Characters step on twos, camera and captions on ones. Sound is synthesised (whoosh, pop, bonk, boing, rise, ding) from `core/audio` on the same event list. A first test: one stickman, one prop, one caption word, one punch-in, one flash.

## 11. Variation space

You decide the topic, cast, structure, opening, ending and pacing. All far from any one demo:

- Structures: **a losing streak** (the same fight, each round absurder, the last reversed); **a rule of three plans** (two fail normally, the third spectacularly); **a countdown** (a clock caption runs to a deadline).
- Openings: **a caption word before any picture**; **a flash into the middle of the mess**; **the stickman already losing**.
- Endings: **a sting cut to a single caption**; **the pest wins and waves**; **the camera pulls back to show a larger trap**.

## 12. Ritme lelucon

- **Setup, escalation, twist, sting**, 20–45 s: setup (3–6 s, one problem), escalation (three rising attempts, 4–6 s each), twist (2–3 s, one held beat), sting (1 s, on a flash).
- **Rule of three, fast.** Two attempts fail by the same shape, the third fails bigger.
- **Pause before the hit.** A 0.3–0.5 s hush (music cut), then flash and hit on the same frame.
- **One gag per beat**; caption words name the beat, never explain it.

## 13. Suara narator

- **Optional.** Fast, bright, a little breathless, one short phrase per beat (3–8 words), like a friend telling it with their hands.
- Never repeat what the caption says; add the **reaction** ("Sepele. Katanya.").
- With no voice, caption words are the narrator: 1–3 words per beat, rhythm over grammar.

---

How a demo for this style is made (story, shots, score, end card, build) will live in DEMO.md once one exists. Read it after your treatment exists.
