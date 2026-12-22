# Stickman Viral — Style Prompt

Made from a blank page; techniques from 1930s Rubber Hose Cartoon (rubber-hose) in Lemo-Opuscar.
Default size: 1080×1920.

> Viral Stickman: the bold stickman storytelling short of Reels, TikTok and YouTube Shorts. A thick-outlined stickman acts in flat, saturated colour-block scenes with very fast cuts and punch-in zooms, big centred caption words that pop on the beat, rubber-hose stretch and bonk, one-frame impact flashes and a whoosh/bonk/pop sound design. Absurd escalation, overreaction, "stickman versus an ordinary object", and a sting in the last second.
> References (grammar only): the general look of viral stickman shorts and the rubber-hose cartoon tradition. Never reproduce a specific channel's character, joke or music, and never name them in the film.

## 1. Essence, and what it is not

A **thick black line, one flat loud colour, one problem, no waiting**. Each scene is a solid colour field with a few flat props, one stickman and one caption word big enough to read on a phone at arm's length. The viewer is never allowed to look away: cuts land every 0.6–2 s, the camera punches in on every reaction, and every beat has a sound. The comedy is **escalation and overreaction**: a stickman against a small ordinary thing (a mosquito, an alarm, a door) loses by ever bigger, ever sillier means, and the last second flips the result.

Different from `stick-figure-doodle`: that style is a **marker on white paper**, hand-wobbly lines, one or two accent colours, deadpan, slow-burn, and silence is the main instrument. This style is **clean, thick, uniform vector outline on saturated colour blocks**, loud and bouncy, never silent for long, with big pop-up caption words and impact frames. Different from `komik-panel-bergerak` (printed comic panels, speech balloons, halftone): there are no panels, no balloons, no halftone; the frame is always one full-bleed scene. Different from the library's `rubber-hose`: no 1930s film damage, no greyscale, no gloves and pie eyes, the limbs are lines, and the colour is neon-flat.

Not a whiteboard explainer, not a polished character animation, not a gaming montage.

## 2. Materials & rendering

- **Stickman**: round head (hollow or filled white, same outline), body and limbs as **lines of one uniform weight**, 14–22 px at 1080 px width, round caps and joins, **constant in screen space** (transform the points first, then stroke, so a zoom never thins the line). Limbs are **slightly rubbery**: one smooth bend, no sharp elbows, they may stretch up to 2.5× on a gag. Eyes are **two dots**, mouth is **one line** (flat, smile, "O", wavy); no brows needed, tilt the head instead. At most **one tiny accessory per character** (a cap, glasses, a scarf) to tell two stickmen apart.
- **Scenes**: **one solid background colour per scene**, with at most one flat floor band in a darker tone of the same hue. Props are flat fills with the **same thick outline**, three to five per scene, simple geometry (a bed is a box and a pillow).
- **Shadow**: a flat dark ellipse under every grounded character and prop. No gradients, no soft shadows, no texture.
- **Impact frames**: a 1–2 frame flash of white or black (or an inverted frame) on a hit, with radial speed lines in the flash. **At most 3 flashes in any one second.**
- **Effects** drawn as thick-outline shapes: stars, sweat drops, "!" marks, dust puffs, speed lines, a ring wave on impact.
- **Frame**: drawn per frame as a pure function of time, fixed seeds, no filters; grain none.

## 3. Colour logic

- **One colour field per scene, fully saturated** (hot red, electric blue, acid yellow, grass green, magenta, orange). Adjacent scenes differ in hue, never in a muddy tint of the previous one.
- **Outline and stickman are always the same near-black**; the head fill and caption words are white. Contrast rule: figure and background differ clearly in luminance (a white or black figure on a mid or saturated field passes; a figure that matches its field fails).
- **One hero accent prop** per scene may take a second saturated colour; props otherwise use the scene hue's lighter or darker step.
- Flash frames are pure white or pure black, nothing between.
- Rule: a scene reads in one colour at thumbnail size; if two things compete, flatten one into the field.

## 4. Type & subtitles

- **Caption words** are the main text: **one to three words**, centred (usually upper-middle, clear of the figure's face), **heavy rounded sans** (OFL, e.g. Lilita One), **white fill with a thick black stroke** (stroke ≥ 12 % of the font size), 150–230 px, upper case. They **pop** on the beat: scale 0 → 1.15 → 1.0 in 6–8 frames, then hold.
- **Readability**: a caption word is whole at its first frame (no half-typed word), holds **≥ 0.5 s**, and never leaves mid-word; it changes or leaves exactly on a cut or a pop-out. It never covers a face, a hand, or the prop that carries the gag. Keep ≥ 90 px from the edges; stay out of the bottom 280 px (phone UI) and the top 160 px.
- **Longer speech** (a full sentence) goes on a rounded dark plate at the bottom, one sentence at a time, hold ≥ max(1.8 s, speech + 0.6 s), changing on the cut. Use plates only when the joke needs a sentence; otherwise one word is stronger.
- **Sound words** (BONK, PLAK, ZZZ) are caption words drawn at an angle next to the action, same style, hold ≥ 0.5 s.
- **Emphasis**: one word in a caption may take the scene's accent colour as its fill; the stroke stays black.

## 5. Motion quality

- **Cut first, move second.** Shot length 0.6–2 s (an occasional 3 s beat for the twist). Between scenes: **hard cut, or a whip slide / zoom-through of ≤ 0.25 s**; no dissolves.
- **Punch-in**: on a reaction the camera scales 1.0 → 1.25–1.5 in 4–6 frames (ease-out), then holds or snaps back on the next cut. Scale is of the whole scene; the outline stays constant in screen space.
- **Rubber-hose physics**: **anticipate** (squash 0.85), **action** (stretch 1.3–2.5 along the motion), **impact** (flatten 0.6 across, ring wave), **recover** with a damped wobble. Limbs follow with a one-frame lag; a head can "flatten" or "spin" for a hit.
- **Bonk**: hit, 2-frame freeze, flash, stars; reaction one beat later.
- **Posing on twos** (12 fps) for the stickman, camera and caption pops on ones (24 fps).
- **Overshoot and settle** on every entrance: enter 10 % past the target, settle in 4 frames.
- **Never frozen**: a long hold keeps a small bob, blink or sway (1–2 %).
- Holds: the twist frame holds ≥ 0.8 s; the last frame (the sting) holds ≥ 0.6 s.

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

The stickman is framed **whole** at least once per scene; punch-ins are for reactions only. The camera never rests on empty colour for more than 0.4 s.

## 7. Sound palette

- **Sound design carries the style**: a **whoosh** on every slide and zoom, a **pop** on every caption word, a **bonk / thud** on every hit, a **boing** on stretch, a **rise** (pitch sweep) into a flash, a **ding** or record scratch for a twist. Every cut has a small sound.
- **Music**: optional, a bright synthesised loop (a four-note bass and a click hat) at ≥ 14 dB under the effects; **cut the music for the last hit** and let the sting land in a gap.
- **Sync**: a sound hit and its visual impact fall on the **same frame (±2 frames)**; the flash is the hit's frame.
- **Voice**: optional and fast; with no voice model, caption words carry the narration.
- Mix: effects dominate, −14 LUFS on the final mix, peak ≤ −1 dBFS, no clipping on stacked hits.

## 8. Native moves

A menu: use the ones the story needs; put the strongest at the peak.

- **Stickman vs object.** A tiny ordinary thing beats the hero over and over. *Fits content like:* a stubborn jar lid; a bus that leaves; a phone at 1 %.
- **Overreaction.** A small trouble gets a giant response, drawn 5–10× bigger. *Fits content like:* a hair out of place; a loud neighbour; a missing remote.
- **Rubber stretch.** An arm or neck stretches across the screen to reach or to hit. *Fits content like:* a snack on the top shelf; a slammed door; a fly just out of reach.
- **Impact flash.** A hit freezes for 2 frames, flashes, then the reaction. *Fits content like:* a slap; a slammed brake; a dropped egg.
- **Caption slam.** One word hits centre screen on the beat. *Fits content like:* "SIAL"; "PLAK"; "02.00".
- **Fast escalation.** The same action three times, each bigger and faster. *Fits content like:* a snooze button; a queue; a failed jump.
- **Twist sting.** The last second flips who won. *Fits content like:* the pest was a decoy; the prize was an alarm; the hero was asleep.

## 9. Pitfalls of the medium

- **Looks like the doodle** (wobbly line, white page) → thick uniform line, saturated colour field, never white paper.
- **Looks like a comic** (balloons, panels) → no balloons or panel borders; text is caption words.
- **Sensitive themes**: violence is **rubber slapstick only**: bonk, flatten, stars. No blood, no gore, no weapons aimed at people, no death played for laughs, no real people, no real brands or logos. Keep religion, ethnicity and politics out; mock a situation or an object, never a group.
- **Photosensitivity**: flashes ≤ 3 per second, no full-screen strobe rhythm, no red/blue alternation at flash speed.
- Caption words half-built at a cut, or leaving mid-word → whole at the first frame, hold ≥ 0.5 s, leave on a cut.
- Caption covers the face or the gag prop → give the word its own zone, move the figure if needed.
- Stickman clipped by the frame edge → keep a 60 px margin unless it is a deliberate entry or exit.
- More than 4 stickmen overlapping → crowds are a repeated row, not a pile.
- Characters floating → a ground shadow or a floor band under every figure; a prop that falls starts resting.
- Gag props (cap off, bandage, bump) return to normal or become a deliberate callback.
- Sound and impact on different frames → put the flash and the sound on one event time (±2 frames).
- A stretching limb or a stamp scaled past the frame → cap the stretch at 2.5× and any slam at 1.3× at the moment of entry.
- Line thinning on zoom → scale the points, stroke at a constant width.
- Same energy for 40 s → vary: a fast run of cuts, one 3 s beat, a silent frame before the sting.
- Stickman too small, frames mostly empty colour → the hero is ≥ 40 % of the frame height (≈ 800 px at 1080×1920); small gag creatures (a pest, a swarm) read at ≥ 80 px, never as specks.
- A prop that falls or is knocked off lands on the floor line and stays there; it never drops through the floor band, and leaves the frame only on purpose.
- Punch-in pivot → at zoom 1.0 the pivot is the frame centre; blend to the face only as the zoom grows, or the whole scene slides sideways.
- Cap visor, glasses or any accessory never crosses the eyes or covers the mouth; gag creatures never sit on a caption word's zone.
- Empty or placeholder text (a number plate with "—") → show a real value from its first frame.

## 10. Engine

The base `rubber-hose` ships demo source. After the treatment is written, run `sh <skill base>/scripts/setup.sh demo rubber-hose`, read the base's `DEMO.md` and `demo/`, and build on that engine. This style changes the base engine as follows; everything not listed stays as the base does it.

Everything is code-drawn in one Canvas 2D page, vertical, laid out from `innerWidth` × `innerHeight`, with no image generator. Change from the base: **drop the film-damage pass, the 4:3 gate, the greyscale ramp and the gloves, pie eyes and shoes**; the character is a **line rig** (head circle, spine, two arms and two legs as two-segment lines, each limb with a stretch scalar) stroked with one constant screen-space width; backgrounds become **solid colour fields** with a floor band instead of cached watercolour paintings; the **camera** is a scale-and-shake transform on the whole scene with an ease-out punch-in and a decaying shake; **impact frames** are a full-frame fill for 1–2 frames with radial lines, from one shared event list so the sound uses the same times; **caption words** are drawn as stroked text with a pop-scale curve and exported through the page's text list (mark them `pass: true`: the library's `readcheck` applies the 1.8 s sentence rule, while this style's rule for caption words is ≥ 0.5 s, checked on frames). Characters step on twos (12 fps), camera and captions on ones. Sound is synthesised (whoosh, pop, bonk, boing, rise, ding) from `core/audio`, driven by the same event list. A first test: one stickman, one prop, one caption word, one punch-in and one flash.

## 11. Variation space

You decide the topic, the cast, the structure, the opening, the ending and the pacing. All far from any one demo:

- Structures: **a losing streak** (the same fight, each round a notch absurder, the last round reversed); **a rule of three plans** (two plans fail normally, the third fails spectacularly); **a countdown** (a clock caption runs to a deadline that the hero beats or misses).
- Openings: **a caption word before any picture**; **a flash into the middle of the mess**; **the stickman already losing**.
- Endings: **a sting cut to a single caption**; **the pest wins and waves**; **the camera pulls back to show the hero was in a larger trap**.

## 12. Ritme lelucon

- **Setup, escalation, twist, sting.** 20–45 s total: setup (3–6 s, one problem), escalation (three rising attempts, 4–6 s each), twist (a flip, 2–3 s, one held beat), sting (a last hit, 1 s, on a flash).
- **Rule of three, fast.** Two attempts that fail by the same shape, a third that fails bigger.
- **Pause before the hit.** A 0.3–0.5 s hush (music cut) before the twist or sting, then a flash and the hit on the same frame.
- **One gag per beat**; caption words name the beat, never explain it.
- **Callback.** An early caption, prop or sound returns changed in the sting.

## 13. Suara narator

- **Optional.** Fast, bright, a little breathless, one short phrase per beat (3–8 words), like a friend telling it with their hands.
- Never describe what the caption already says; add the **reaction** ("Sepele. Katanya.").
- With no voice, the caption words are the narrator: one to three words per beat, rhythm over grammar.
- Language follows the audience; slang is fine if it stays readable. Tease situations and objects, never a group or a belief.

---

How a demo for this style is made (story, shots, score, end card, build) will live in DEMO.md once one exists. Read it after your treatment exists.
