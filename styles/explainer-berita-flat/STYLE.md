# Explainer Berita Flat — Style Prompt

Made from a blank page; techniques from Broadcast News Package (news-package) in Lemo-Opuscar.
Default size: 1080×1920.

> Flat News Explainer (Explainer Berita Flat): a comedy parody of the flat-vector news explainer. Simple geometric rooms and round-headed figures, soft gradients under a gentle vignette, a hard split screen that sets "what you imagine" against "what is really there", a heavy condensed title with a yellow second line, small label chips, counters that roll, and a narrator who reports absurd things in a calm, wry voice.
> References (grammar only): Indonesian flat-vector news-explainer shorts, comparison split screens, lower-third and label chips, number counters, map and data call-outs. Never reproduce a specific channel's characters, layouts, typefaces or music, and never name them in the film.

## 1. Essence, and what it is not

The frame is **a graphics desk, not a drawing**. Every shot is built from a few flat shapes (a room, a sofa, a bunk bed, a screen) plus **explainer furniture**: a title block, a label chip, a counter, a call-out arrow, a split line. The joke is the **gap between the calm package and the absurd content**: a serious infographic treatment of a silly question.

The signature shot is the **split screen**: one frame, two worlds, a hard seam: vertical or diagonal on a wide frame, **horizontal (top and bottom halves) on a 1080×1920 frame**, because side-by-side halves would be only 540 px wide. One half is the cold, crowded, plain version (dark teal, rows of identical heads); the other is the warm, roomy, glamorous version (orange, a sofa, a green screen). On a 1080×1920 frame the halves are top and bottom (the thumbnail's left and right). The narrator compares them as if filing a report.

**This style imitates the look of news explainers, so it is for invented, everyday subjects (a cat, a warung, a fictional village, a household object).** Never a real institution, a real place-specific case or a current news event, even with a parody chip. Every film carries a clearly readable PARODI or FIKSI chip.

Not a real news bulletin (no anchor, no studio set, no broadcaster idents; see the base for the package system, here shrunk to chips and a title), not a slideshow (every shot has a slide, a count or a split move), not a hand-drawn doodle (shapes are geometric and gradients are soft, not scribbled), not a cinematic render (no depth of field, no 3D).

## 2. Materials & rendering

- **Flat vector**: solid shapes with at most one soft gradient per surface (a wall fading from lighter to darker, a floor tone). No outlines on furniture; faces and hands can use a thin darker tone.
- **Vignette**: a gentle dark radial edge on each half of a split, the same strength throughout; never so dark it hides a face.
- **Rooms**: a back wall, a floor band, two or three pieces of simple geometric furniture, one prop that carries the gag (a TV with a green screen, a bunk bed ladder). Repeat shapes for crowds: identical round heads on rounded bodies, differing only in tone or one accessory.
- **Figures**: a circle head, a rounded-rectangle body, two dot eyes, no nose, a small mouth line; one defining feature per named character (ears, a hat). Everything stands on a floor line or has a soft shadow ellipse.
- **Chips and plates**: rounded rectangles, flat fill, small bold text. Red for the topic label, yellow for the highlight, white or cream for a plate. The **PARODI / FIKSI chip** is always the same corner and the same size.
- **Counters and call-outs**: big numerals in a plate, a thin leader line and a dot to an object, an arrow, a ring. All flat.
- **Frame**: drawn per frame as a pure function of time; fixed seeds; grain only in ffmpeg or none.

## 3. Colour logic

- **Two worlds, two temperatures**: a cold side (deep teal and blue-grey) and a warm side (orange, cream, a touch of green on the screen). The split is read by temperature before shape.
- **One accent for the headline** (title yellow) and **one alarm colour for label chips** (red). Each is used for that role only.
- **Neutral figures**: crowd heads in two or three skin and hair tones, no more; a hero figure may take the accent.
- Rule: every half of a split passes the thumbnail test (one room, one temperature, one prop) and keeps a clear tone gap between figure and wall.

## 4. Type & subtitles

- **Titles**: a heavy condensed sans (OFL, e.g. Anton or Bebas Neue downloaded into `fonts/`; Lilita One scaled to ~85 % width is an acceptable stand-in), white first line, **yellow second line**, upper case, 150–230 px, a soft drop shadow. A title is a **question or a claim**, two lines at most.
- **Title reveal**: words or letters appear **left to right** and the whole title is complete and readable ≥ 1.0 s before the shot changes. No half-typed word at a cut; the title leaves with the shot or by a clean slide.
- **Label chips**: 34–44 px bold, ≤ 3 words, top-left or beside the subject. Chips never cover a face, a counter, or the data they label.
- **Subtitles**: burned in, a rounded plate at the bottom, one sentence at a time, hold ≥ max(1.8 s, speech + 0.6 s). A sentence is never split across two shots; it changes exactly at the cut. Keep ≥ 120 px from the edges; a subtitle must not cover faces or the split seam's key props.
- **Counters** roll up in 0.8–1.2 s and **hold ≥ 1.0 s** before the cut.

## 5. Motion quality

- **Flat motion**: shapes slide, scale and rotate as whole pieces with ease-out; no squash-and-stretch except a small pop on a chip.
- **Whip slide**: the old shot is pushed off by a horizontal or vertical slide of 0.25–0.35 s with a motion streak; the new shot's first frame already has content. No dissolves.
- **Split open**: the seam draws from the centre outward (0.3 s) and the two halves may enter together **only as a setup frame** (both rooms visible, nothing yet revealed); each half **settles fully inside its area**. A half never shows its content clipped by the frame edge or the seam.
- **Crowd**: identical heads bob in a staggered cycle (±4 px, 1–2 Hz); one head does something different, and that is the gag.
- **Chips** pop in with a short overshoot (6–8 frames). **Call-outs** draw their leader line first, then the label.
- **Camera**: slow push (≤ 8 %) or a pan between the two halves; never drifting during a title.
- Holds: a gag frame holds ≥ 0.8 s; the last frame holds ≥ 1.2 s.

## 6. Camera grammar

A vocabulary, not a route. Opening and ending come from the topic.

| Move | What it expresses | Can serve |
|---|---|---|
| Hard split | Two worlds compared | an expectation vs reality; a before and after |
| Whip slide | A new item in the report | a next fact; a change of place |
| Push into one half | Focus on a detail | a ridiculous prop; a face in a crowd |
| Pan across the seam | The gap between the two | a punchline of contrast |
| Counter close-up | A number matters | a count; a price; a duration |
| Pull back to the full desk | The overview | a recap; a conclusion |

No row names the single move for an opening, a climax or an ending.

The camera frames **whole halves**, not fragments. Scene change is a whip slide or a seam wipe; nothing else.

## 7. Sound palette

- **Music**: a light, sparse news-explainer bed (soft plucks, a muted bass, a brush loop), never a full orchestra; stop it for the punchline.
- **Package foley**: a soft tick for each chip, a whoosh for each whip slide, a roll-up tick for each counter step, a short "ding" when a counter lands, a thud for a title hit.
- **Gag hits**: a muted trombone slide, a record scratch, a cartoon boing, a rubber squeak. One per gag, on the same frame as the visual (within 2 frames).
- **Silence**: drop the bed for a beat before the contrast punchline.
- **Voice**: narrator ≥ 12 dB above the bed; music ducked ~12 dB under speech; −14 LUFS on the final mix; with no voice model, burned-in subtitles carry the narration.

## 8. Native moves

A menu: use what the topic needs; put the strongest at the peak.

- **Reality vs expectation split.** Two halves, one seam, the narrator reading each. *Fits content like:* a "luxury" that is a bunk bed; a "quick" errand that takes a day; a pet's "elegant" landing that is a flop.
- **Fake data call-out.** A chip, a leader line, a number with a deadpan unit. *Fits content like:* "17 jam tidur per hari"; "0 rasa malu"; "1 kali tertawa".
- **Title question.** A big two-line question, answer deferred. *Fits content like:* a pet mystery; a household ritual; a tiny rivalry.
- **Counter that overshoots.** The number rolls past a sensible value, then settles on an absurd one. *Fits content like:* a snack tally; a nap count; a queue.
- **Odd one out.** One head in a crowd behaves differently and a ring circles it. *Fits content like:* a crowd of identical figures; a lineup; a class photo.
- **Mock lower-third.** A plate names an object or place as if it were a witness. *Fits content like:* a sofa "source"; a toaster "expert"; a sleeping cat.
- **Map or diagram pointer.** A flat map or diagram with one silly arrow. *Fits content like:* the route to the fridge; the sun's path across the floor.

## 9. Pitfalls of the medium

- **Looks like real news and misinforms** → topics, places and institutions are invented or everyday (a cat, a warung, a fictional village). Never name or depict a real institution, a real place-specific case or a current news event, even with a parody chip: the chip does not make an invented claim about a real thing acceptable. Never use a real person's name, face or logo. Keep a PARODI / FIKSI chip in the frame for the whole film, never covered, with text ≥ 34 px (chip ≥ 80 px high) and any footnote such as "*karangan sendiri" ≥ 24 px on a 1080-wide frame.
- **Sensitive themes**: keep religion, ethnicity, politics, violence and punishment safe for public and children's viewing; mock a situation or an object, never a belief or a group. No blood, no cruelty; crowded rooms are funny, a real prison or real victims are not the target.
- Title letters or words appear whole or strictly left to right; never half-typed at a cut; complete ≥ 1.0 s before the shot changes.
- Label chips cover faces or data → give each chip its own zone beside the subject.
- Split halves clipped or overlapped → each half fully visible; the seam is a line, not a cover.
- Anything clipped by the frame edge (crowd heads, props, chips) → keep a margin of 60 px unless it is a deliberate entry or exit.
- Counters unfinished at the cut → finish the roll ≥ 1.0 s before the shot changes.
- Subtitle split across a cut or covering a face → change it on the cut, in its own plate zone.
- Too many characters stacked → at most 4 overlapping in one frame; crowds are drawn as a repeated row, not a pile.
- Characters floating → each stands on a floor line or has a shadow.
- Gag props (a hat, a bandage) returning for no reason → they either return to normal or become a deliberate callback.
- Slideshow feel → every shot has a slide, a split or a count.
- Chips pop only after the whip slide has settled; a chip never sits half-hidden under a fixed chip during a slide. The PARODI chip is measured to its text so the text never touches the edge.
- A prop that will fall or move starts resting on a surface, never hovering.
- A moving figure's path never crosses a counter, screen text or label; a leader line runs through the gaps between faces, never over them.
- A counter plate never shows an empty or placeholder value; it appears with its first value (0 is a value).
- A stamp or slam starts at ≤ 1.3× so it is never clipped by the frame edge.
- Long holds keep a little life (tail, bob, a 1° rock) so the frame does not read as frozen.

## 10. Engine

The base `news-package` ships demo source. After the treatment is written, run `sh <skill base>/scripts/setup.sh demo news-package`, read the base's `DEMO.md` and `demo/`, and build on that engine. This style changes the base engine as follows; everything not listed stays as the base does it.

Everything is code-drawn in one Canvas 2D page (no image generator needed). Change from the base: the package layer (strap, rundown, source line, channel bug) shrinks to a **label chip, a title block, a counter plate and a PARODI chip**; the frame is **vertical** (laid out from `innerWidth` × `innerHeight`); a **split-screen compositor** draws two rooms into two clipped regions that share one seam; rooms are drawn from flat shapes with gradient fills and one shared vignette; crowds are a seeded repeat of one head-and-body function with a staggered bob; whip slides are a transform of the whole frame with a streak overlay. Burned-in subtitles are added (the base ships subtitles as a separate `.srt`). A first test: one split screen with a crowd in one half and a sofa and TV in the other, one chip, one title, one counter.

## 11. Variation space

You decide the topic, the cast, the structure, the opening, the ending and the pacing. All far from any one demo:

- Structures: **a case file** (claim, evidence, absurd verdict); **a ranking** (a countdown of ridiculous things); **a before and after** (the plan versus what happened).
- Openings: **a question title over a split**; **a counter that starts at an impossible number**; **a mock "breaking" chip over an everyday object**.
- Endings: **a verdict plate** ("TERBUKTI: tidak ada"); **a counter that returns to zero**; **a final split where both sides are the same**.

## 12. Ritme lelucon

- **Setup, pause, punchline.** Claim (the question), evidence (data and the split), a one-beat pause (the seam holds, the bed stops), then the deadpan verdict.
- **Rule of three.** Three call-outs or counters of the same shape; the third breaks it.
- **Expectation first.** Both halves may enter together as a setup frame, but the *reveal* (the punchline half's gag) comes after a pause, never on the same beat as the entry; show the glamorous half's payoff before the plain one's, or the reverse.
- **The comparison is the joke.** Hold the split ≥ 1.5 s so the eye can travel between halves.
- **Callbacks.** A chip or number from the opening returns, changed, in the verdict.
- **One punchline per beat**; the last one is the heaviest.

## 13. Suara narator

- **Calm, wry, deadpan**: a news-explainer voice that never admits it is joking. Short sentences (6–14 words), dry numbers, the occasional "Ini bukan kebetulan."
- Do not narrate what the picture already shows; add the *judgement* ("Fasilitas: lengkap. Alasan: tidak ada.").
- Sparing rhetorical questions, at most two per 30 s; a mock-serious "Menurut data…" only for an absurd number.
- Voice leads, music ducks, gag hits sit above the bed but below the voice.
- Language follows the audience; keep slang readable from the subtitle. Tease habits and situations, never a group or a belief.

---

How a demo for this style is made (story, shots, score, end card, build) will live in DEMO.md once one exists. Read it after your treatment exists.
