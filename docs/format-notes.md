# Format notes: lemo-opuscar (library commit 439b98a)

Library installed at `LIB=/c/Users/Denson/lemo-opuscar` (via setup.sh, no `deps`).

## VERDICT: custom styles CAN be loaded from outside the library. Not blocked.

Quote, `AGENTS.md` > Start: "**Their own styles first.** If `~/lemo-my-styles/README.md` exists, read it: it lists every style the user has saved, wherever it's kept, and their own styles ([`MY-STYLES.md`](MY-STYLES.md)) count like library styles. When they name a style, look there first, then in the library."

It is a convention followed by the agent reading the guides, not code: grep finds `lemo-my-styles` only in docs (AGENTS.md, MY-STYLES.md, SKILL.md, READMEs), not in `core/` or `tools/`.

## (a) STYLE.md structure (identical in `rubber-hose` and `shadow-puppet`, and in `styles/_template/STYLE.md`)

Note: the slugs are `rubber-hose` and `shadow-puppet` (not `1930s-rubber-hose` / `shadow-puppetry`).

Line 1 title: `# <Style Name> — Style Prompt` (em dash).
Then a blockquote:
```
> One or two sentences: what the medium is and what it does on screen. No demo title, no story.
> References (grammar only): films, artists or traditions ... Never copy their characters, layouts, typefaces or music, and never name them in the film.
```
Then 11 sections, exact headings, in this order (numbers are fixed: "other guides refer to them"):

1. `## 1. Essence, and what it is not`
2. `## 2. Materials & rendering`
3. `## 3. Colour logic`
4. `## 4. Type & subtitles`
5. `## 5. Motion quality`
6. `## 6. Camera grammar`  (contains a table `| Move | What it expresses | Can serve |`, then "No row names the single move for an opening, a climax or an ending.")
7. `## 7. Sound palette`
8. `## 8. Native moves`  (bullets: `- **Move name.** What it does on screen. *Fits content like:* a ...; a ...; a ....`, 3+ examples unlike the demo)
9. `## 9. Pitfalls of the medium`
10. `## 10. Engine`  (in a library style: files in `demo/` that draw the style + link `[DEMO.md](DEMO.md#build-notes)`)
11. `## 11. Variation space`  (rubber-hose/shadow-puppet: "You decide the location..., All far from our demo:" then bullets `Structures:`, `Openings:`, `Endings:`)

Ends with `---` and: "How our demo was made (story, shots, score, end card, build): [DEMO.md](DEMO.md). Read it after your treatment exists."

Template rules (from `_template/STYLE.md` comment): holds only invariants; 6-11 KB; no story, arc, beat table, opening/ending, score arc, BPM/key, demo durations/palette/props, end card; rules not history; section numbers fixed. Section 3 gives "Rules, not a palette". Section 4 reading-time rule: hold >= max(1.8 s, speech + 0.6 s). Section 7 mix: loudness -14 LUFS.
MY-STYLES.md: "the sections of a library `STYLE.md` (11 in most; a changed style keeps its base's)". Language: files in English, style name in both languages.

## (b) How the library finds user styles

- Root: `~/lemo-my-styles/` (outside the library; library updates/uninstall never touch it).
- Index: `~/lemo-my-styles/README.md`: "lists every style, one row each (English and Chinese name, slug, base, one line on what it is, and the folder when it isn't in `~/lemo-my-styles/`): it's how a later session finds a style by name." A style may live elsewhere if its row has the full path. Create README.md "a title and a table with one row per style" if missing (it does not exist on this machine yet).
- Per-style folder `~/lemo-my-styles/<slug>/`, "shaped like a library style":

| File | Holds |
|---|---|
| `style.json` | `slug`, `en`, `cn`, `based_on`, `borrows` (may be empty), `size` (only if not 1920x1080), `needs` (only if base has any), `library_version`, `created`, `line`, `line_cn` |
| `STYLE.md` | invariants only, 11 sections as above. Under title: `Made from a blank page; techniques from <base name> (<base slug>) in Lemo-Opuscar.` (or `Based on <base name> (<base slug>) from Lemo-Opuscar.`); optional `Default size: 1080×1440.` |
| `CHANGES.md` | one row per decision: section, base, now, why ("base" is "—" for something new) |
| `DEMO.md` | opens "One example among many. Don't reuse its story, arc, shots, props or timings." then story, shots, palette, score, build notes |
| `demo/` | source with one-command `build.sh` (`LIB=<path>` at top, `$LIB/...`, output to `${OUT:-...}`) and `CREDITS`; no renders/node_modules |
| `styleframe.jpg`, `styleframe-vs-base.jpg` (library-style changes only), `test.mp4`, `test.jpg` | approved frame, demo film and poster |

- Name and slug must not match a library style or an existing README row. Links to the base in STYLE.md become `$LIB/styles/<base slug>/...`.
- Library `style.json` (e.g. rubber-hose) additionally has `num`, `category_en/cn`, `film`, `film_cn`, `uses`, `frame_sec`, `dur`; those are gallery fields, not needed for user styles.
- Real slugs to use as `based_on`/technique base: `rubber-hose`, `shadow-puppet` (gallery list in `styles/README.md`).

## (c) How a custom style is invoked

- Skill: `lemo-opuscar:lemo-opuscar` (SKILL.md: fetch library with `setup.sh`, then "Read `$LIB/AGENTS.md` and do what it says, starting with **Start**"). The skill description already covers "use a style they saved (我的风格)".
- User phrasing (README/MY-STYLES): "Make a film in my <name> style about..." / "Make a 30-second film in my **Night Ukiyo-e** style about...". AGENTS.md routing: the request "names a style in `~/lemo-my-styles/`" goes to MY-STYLES.md.
- MY-STYLES.md section 7 "Using it": "find it through `~/lemo-my-styles/README.md`. Read its `STYLE.md` in place of a library `STYLE.md` and follow the normal workflow in `AGENTS.md`, treatment first, at the style's default size unless the user asks for another. For techniques, read the style's own `DEMO.md` and `demo/` first, then the base's (`$LIB/styles/<based_on>/DEMO.md`)."
- Workflow (AGENTS.md): Brief (one round of questions; language first if user wrote nothing) -> `TREATMENT.md` (three candidate structures, DIRECTOR.md section 4) before opening any DEMO -> Look (style frames) -> optional storyboard -> Produce -> Self-check. "`STYLE.md` is fixed ... Keep all of it. Everything else is yours to direct."
- Films in user styles: no LemoLab credit, no watermark. Never build inside `styles/`.

## DIRECTOR.md section 11 "Before you deliver" (delivery contract a style must support)

Review loop; one fix round; "Not the demo again": after treatment compare with DEMO.md, at least 4 of 6 (structure, opening, signature shot, camera path, score shape, ending) must differ; voice transcribes back correctly; loudness about -14 LUFS, no black/NaN frames, subtitles in sync; every sound-design row in the mix; no LemoLab sign-off (`grep -rniE "lemo ?lab|opus 5\.5"` finds nothing outside LICENSE, CREDITS, LIB= lines).
Deliver in project folder: `<name>.mp4` (24 fps unless STYLE.md sets another) + `poster.jpg`; `<name>.srt` (or `subtitles_<lang>.srt` if burned in); `TREATMENT.md`; `CREDITS`; source with one-command `build.sh`.

## Implications for the dongeng-lucu plugin

- Ship each style as `<slug>/` in the section-(b) shape (at minimum `style.json` + 11-section `STYLE.md`; demo files optional until a demo is built).
- Installation = copying folders to `~/lemo-my-styles/<slug>/` and adding a row per style to `~/lemo-my-styles/README.md` (create it if missing; do not overwrite existing rows). That is the only hook; there is no registry code.
- A `STYLE.md` should say `Made from a blank page; techniques from <base name> (<base slug>) in Lemo-Opuscar.` with a base such as `rubber-hose` or `shadow-puppet`.
