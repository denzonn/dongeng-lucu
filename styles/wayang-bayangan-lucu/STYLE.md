# Wayang Bayangan Lucu — Style Prompt

Made from a blank page; techniques from Shadow Puppet (shadow-puppet) in Lemo-Opuscar.
Default size: 1080×1920.

> Funny Shadow Puppet (Wayang Bayangan Lucu): flat leather puppets cut with lace-like holes, pressed against a white kelir and lit from behind by a single blencong lamp, jerking along on rods while a dalang talks over them and the puppets answer back.
> References (grammar only): Javanese and Balinese wayang kulit for silhouette, perforation and gamelan rhythm; Lotte Reiniger's profile acting; the punakawan comic interludes (goro-goro) of wayang. Never reproduce a specific lakon, puppet design, melody or recording, and never name them in the film.

## 1. Essence, and what it is not

A bright **kelir** (white cotton screen) with a banana-log base below it, and behind it a **blencong** (oil lamp) that makes every puppet a crisp silhouette with glowing holes. Puppets are **buffalo-hide** pieces with perforated edges, jointed at shoulders and elbows, moved by **thin rods** (body and hands). Funny comes from the **medium misbehaving**: a puppet that clacks, a rod that shows, an arm that swings late, and a dalang who comments on it. It is live comedy theatre, not a serious ritual and not a mock of the tradition.

Not a flat black cut-out film (the hide has holes, lamp flicker and rods), not Western cartoon squash-and-stretch (puppets never deform), not a sacred performance (the humour is punakawan-style: earthy, kind, aimed at the powerful or at ourselves, never at a faith).

## 2. Materials & rendering

**Rendering model.** `image = tonemap( lampLight × hideTransmission × clothTexture )`, as in Shadow Puppet.
- `hideTransmission`: a canvas that starts **white**; each piece is drawn with `multiply`. Solid hide is near-black ink; **perforations stay bright** and glow warm.
- `lampLight`: one blencong, a broad lobe plus a tight hotspot, flickering a few percent at ~7 Hz. Warm amber, never white; the lamp is slightly off-centre so shadows lean.
- **Cloth**: procedural weave, fibre speckle, edges darker, a warm vignette toward brown. A **banana-log strip** (dark, rough) closes the bottom of the kelir; a hanging lamp silhouette may sit top-centre.
- **Puppets**: 6–10 pieces (head with tall headdress, torso, two-piece arms, legs, a long thin hand rod). Profile only. Head ~1.3× natural, **long slim arms**, perforated ornament along sleeves and crowns. Visible dark rods trail below the hands.
- **Punakawan read by silhouette alone**: Semar (round, low belly, small top-knot), Gareng (thin, bent), Petruk (very long nose and limbs), Bagong (round, squat). Invented characters follow the same rule: one exaggerated feature each.
- **Props and scenery** are cut leather pieces on rods: a **gunungan** (leaf-shaped mountain-of-life piece) stands centre between scenes; trees, water and huts are separate carved pieces. Never particles.

## 3. Colour logic

- Base: a **warm amber kelir** and ink-black hide. Holes are the brightest values.
- At most one accent dye per scene (vermilion, ochre or jade) as a translucent tint on a single piece, so the eye knows who matters.
- Brightness comes from lamp strength, not grading. Night is a dimmer lamp, never added blue.
- Thin things that must read (rods, strings, text) are dark.
- Rule, not palette: if a frame in thumbnail does not show one clear silhouette against glow, remove a piece.

## 4. Type & subtitles

- Subtitles live in the theatre: a **gunungan-shaped plaque** or a plain dark board near the bottom, bold readable face (OFL, e.g. a rounded sans or a chunky serif), 52–64 px, cream on dark, short pop-in. Hold ≥ max(1.8 s, speech + 0.6 s).
- Keep subtitles inside the safe area (≥ 120 px from the edges, clear of phone UI).
- **Titles are puppets**: dark hide plaques with cut-out letters that glow, carried on a rod, pressed on and lifted off.
- Dalang lines can show in a different colour to the puppets' lines.

## 5. Motion quality

- **Stepped, jerky puppet motion**: animate on twos or threes (8–12 poses per second) while the camera and lamp stay at 24 fps.
- **Rod-driven**: the body glides on its rod; arms swing a few frames late on their rivets and settle with a small overshoot. Heads nod by rotating, never by changing the face.
- **Clack beats**: each decisive move ends with a hard stop on a gamelan hit, then a 2–4 frame tremble.
- Faces never change; attitude = head angle and body tilt. Comedy uses **speed contrast**: a long still, then a sudden dash.
- Entrances slide in from the side, rod first; exits are yanked off. Pieces rotate, slide or are swapped; nothing morphs or squashes.
- **Lamp flicker** is constant; a joke can make the flame gutter or flare.
- Never moves: the kelir, the banana-log base.

## 6. Camera grammar

A vocabulary, not a route. Opening and ending come from the topic.

| Move | What it expresses | Can serve |
|---|---|---|
| Audience seat (full kelir, heads below) | "This is a show" | a fable; a retelling; a framed gag |
| Locked wide on the kelir | The joke plays out in one frame | a chase; a slow-burn gag; a list |
| Push to a puppet's head | A thought or a scheme | a lie; a plan; a realization |
| Crash zoom on a gamelan hit | The drum becomes the camera | a punchline; an entrance; a reveal |
| Lateral pan along the kelir | Distance and travel | a journey; a pursuit |
| Cut to the dalang's silhouette at the side | The narrator reacts | a groan; an aside; a correction |
| Truck behind the kelir (mirror view) | The trick revealed | a rod seen; a hand fixing a puppet |
| Pull back into the dark room | The tale becomes an object | an ending; a moral |

No row names the single move for an opening, a climax or an ending.

Puppets in profile; most of the kelir stays empty. Clamp the camera to the screen rectangle. **Scene divider: the gunungan** sweeps or swings across the kelir and the lamp changes; the new scene appears behind it. Never a generic crossfade or digital wipe.

## 7. Sound palette

- **Gamelan first**: kendang (drum) for accents and entrances, saron and bonang for a bright slendro tune, kenong and kempul for punctuation, **gong ageng** for big hits, a gender for soft lines, a suling (bamboo flute) for quiet. Slendro five-note feel; never a Western major scale.
- **Comic percussion**: a wooden **kepyak** clapper (the dalang's foot clacker) for gag hits; a single rim tap inside a silence; accelerating kendang into an entrance.
- **Techniques, as options**: a gong on a punchline; a held drone under a long still; a deliberately wrong note once for a gag; a hard stop (≤ 30 ms, tails included).
- **Silence**: hard-cut the bed; at most one sound inside.
- **Foley follows the materials**: leather steps, rod taps, hide flaps, cloth rustle, lamp flare, banana-log thumps.
- **Voice**: the dalang's voice is warm, close and dry, a light room; music ducked ~12 dB, foley ~4 dB, voice ≥ 12 dB above the bed; −14 LUFS; check each line with whisper alone and on the final mix.

## 8. Native moves

A menu: use the ones the story needs; put the strongest at the peak.

- **Dalang interjects.** The narrator's silhouette or voice cuts across a scene to comment, correct or complain. *Fits content like:* an explainer that admits a point is dull; a fable's teller doubting its moral; a product demo with a heckler.
- **Puppet answers the dalang.** A puppet turns to the side and talks back, breaking the fourth wall. *Fits content like:* a customer-service sketch; a lesson where the pupil objects; a sports recap with a sulky player.
- **Gunungan wipe.** The gunungan sweeps across and the scene changes behind it. *Fits content like:* chapters of a how-to; days of a week; stages of a trial.
- **Goro-goro gag.** A punakawan duo hijacks a serious moment with a silly one. *Fits content like:* a history lesson interrupted by lunch; a heist that stalls over a snack; a meeting that goes off-topic.
- **Rod slip.** A rod becomes visible, a puppet dangles or tangles, and the cast pretends it didn't happen. *Fits content like:* a showoff getting caught out; a plan with an obvious hole; a promise breaking.
- **Lamp mood.** The blencong flares or gutters on a beat. *Fits content like:* sudden fear; a bright idea; a hush.
- **Piece swap.** A carved prop on a rod replaced by another. *Fits content like:* seasons; before and after; a trick revealed.

## 9. Pitfalls of the medium

- Flat clip-art look → more perforation, hide mottling, outlines, lamp flicker.
- Figures unreadable → bigger head and headdress, fuller lower body, one exaggerated feature per character.
- Smooth cartoon motion kills the style → step the puppets, add clack stops.
- Overlapping silhouettes merge into one blob → stagger them in depth or leave a gap.
- Thin pale pieces vanish on a bright kelir → make them dark.
- Too much narration → the dalang speaks in short lines; let puppets and sound carry the joke.
- Jokes land on top of each other → one punchline per beat, with its pause (section 12).
- Sensitive themes: keep religion, ethnicity, politics and violence safe for public viewing. Mock folly, greed and vanity, not belief or a group; show harm off-screen or as a shadow, never graphic. Do not depict sacred figures or scripture as a joke.
- Mirror view flips pieces when rotation uses one scale for both axes → x scale for x, y scale for y.
- Beds leaking into a silence → hard-cut them.

## 10. Engine

The base `shadow-puppet` ships demo source. After the treatment is written, run `sh <skill base>/scripts/setup.sh demo shadow-puppet`, read the base's `DEMO.md` and `demo/`, and build on that engine. This style changes the base engine as follows; everything not listed stays as the base does it.

Draw a **lit kelir** (warm radial lamp gradient, weave and vignette), then a separate hide layer that starts transparent: fill each puppet piece near-black, cut perforations with `destination-out`, and composite the layer over the kelir so holes show the lamp. Keep one lamp with a slight flicker. Differences from the full Shadow Puppet model: one warm lamp instead of several, near-black solid hide with bright perforations instead of many dyes, and **stepped** puppet poses (8–12 per second) while camera and lamp run at 24 fps. Rods are thin dark lines; the gunungan is a separate leaf-shaped piece swept across for scene changes. A first test: carve a Semar-like figure and a thin foil with perforated crowns, press them on the kelir, and make one rod slip on a gong hit.

## 11. Variation space

You decide the story, the cast, what the lamp means, the opening, the ending, the camera path and the pacing. All far from any one demo:

- Structures: **a gossip chain** (a rumour passes puppet to puppet and grows each time); **a dalang losing control** (the puppets stop obeying and rewrite the tale); **a contest** (two puppets compete while the dalang keeps score and cheats).
- Openings: **rod first** (a rod and a hand appear before the puppet); **dalang yawns** (the show starts late and badly); **the gunungan wobbles** (it sways in the middle of the kelir before settling).
- Endings: **the lamp is carried off** (the kelir dims from one side); **the dalang bows alone** (the puppets have already left); **the moral is mumbled** (the story ends before the lesson, and the dalang improvises).

## 12. Ritme lelucon

- **Setup, pause, punchline.** Every gag has three parts. The setup states a fact or a plan (1–3 s). A **pause** follows: silence or a held drone, 0.4–0.8 s, often a freeze pose. The **punchline** lands on a gamelan or kepyak hit, with the puppet's reaction on the very next beat.
- **One punchline per beat.** Never layer two gags in the same hit; give each a gap of ≥ 1.2 s.
- **Rule of three.** Repeat a pattern twice, break it on the third; the break gets the biggest hit.
- **The reaction is the joke.** Hold on a puppet's frozen head turn longer than the action itself.
- **Callbacks** pay off a setup again later, shorter and sillier.
- **Silence is a rimshot.** After a bad joke, a pause then a single tap.
- Keep punchlines in the visual field; do not leave them only in the dalang's words.

## 13. Suara narator

- The narrator is the **dalang**, heard (and sometimes seen as a side silhouette) throughout. They tell the tale, but also **interject**: a groan, a correction, a sly aside to the audience.
- **Break the fourth wall** on purpose: the dalang addresses the viewer ("Sabar ya, ini belum selesai"), argues with a puppet, or stops to fix a rod. Keep it short and warm.
- Lines are **short** (4–12 words), spoken dry, with a light room reverb and no big announcer polish. Two or three interjections per 30 s, not more.
- Voice leads, music ducks. Puppets themselves are mostly mute; they react in motion and sound.
- Language follows the audience; mixing Indonesian with a little regional flavour (Jawa, Sunda) is fine if every line can still be understood from the subtitle.
- Respectful of the tradition: the dalang can tease a puppet, never the craft or the audience's beliefs.

---

How a demo for this style is made (story, shots, score, end card, build) will live in DEMO.md once one exists. Read it after your treatment exists.
