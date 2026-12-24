"""Cek plugin dongeng-lucu: python check.py -> 'OK <n> styles' (exit 0) atau 'MISSING <slug>: <bagian>' (exit 1)."""
import json, os, re, sys
from pathlib import Path

ROOT = Path(__file__).parent
LIB = Path(os.environ.get("LEMO_LIB") or Path.home() / "lemo-opuscar" / "styles")
REQUIRED = [
    "## 1. Essence, and what it is not", "## 2. Materials & rendering", "## 3. Colour logic",
    "## 4. Type & subtitles", "## 5. Motion quality", "## 6. Camera grammar", "## 7. Sound palette",
    "## 8. Native moves", "## 9. Pitfalls of the medium", "## 10. Engine", "## 11. Variation space",
    "## 12. Ritme lelucon", "## 13. Suara narator",
]
JSON_KEYS = ["slug", "en", "based_on", "library_version", "created", "line"]


def missing(slug: str) -> list[str]:
    d = ROOT / "styles" / slug
    if not d.is_dir():
        return [f"folder styles/{slug}"]
    out = []
    f = d / "STYLE.md"
    if not f.is_file():
        out.append("STYLE.md")
    else:
        lines = f.read_text(encoding="utf-8").splitlines()
        out += [h for h in REQUIRED if h not in lines]
    for n in ("naskah.json", "suara.py", "vo.py", "suara/dengar.html", "suara/pemuda.mp3", "mix.py", "periksa.mjs", "build.sh", "index.html", "rig.js", "latar.js", "font/ShantellSans-Italic.ttf", "font/OFL.txt", "CREDITS.md", "README.md"):
        if not (d / "demo" / n).is_file():
            out.append(f"demo/{n}")
    try:
        json.loads((d / "demo/naskah.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        out.append("demo/naskah.json rusak")
    j = d / "style.json"
    try:
        data = json.loads(j.read_text(encoding="utf-8"))
        out += [f"style.json key {k}" for k in JSON_KEYS if k not in data]
        if data.get("slug") != slug:
            out.append("style.json slug != folder name")
        if LIB.is_dir() and (LIB / slug).is_dir():
            out.append("slug collides with library style")
    except (OSError, ValueError) as e:
        out.append(f"style.json invalid ({e.__class__.__name__})")
    return out


def plugin_errors() -> list[str]:
    errs = []
    try:
        json.loads((ROOT / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        errs.append(f"plugin.json invalid ({e.__class__.__name__})")
    try:
        t = (ROOT / "skills/dongeng-lucu/SKILL.md").read_text(encoding="utf-8")
        m = re.match(r"---\r?\n(.*?)\r?\n---", t, re.S)
        fm = m.group(1) if m else ""
        if not re.search(r"^name:\s*dongeng-lucu\s*$", fm, re.M):
            errs.append("SKILL.md frontmatter name: dongeng-lucu")
        if not re.search(r"^description:\s*\S", fm, re.M):
            errs.append("SKILL.md frontmatter description")
    except OSError:
        errs.append("SKILL.md missing")
    return errs


if __name__ == "__main__":
    assert missing("tidak-ada"), "folder tak ada harus gagal"
    if not LIB.is_dir():
        print(f"NOTE: library {LIB} not found, collision check skipped")
    else:
        ens = {}
        for j in LIB.glob("*/style.json"):
            try:
                ens[json.loads(j.read_text(encoding="utf-8")).get("en", "").lower()] = j.parent.name
            except (OSError, ValueError):
                pass
        for j in (ROOT / "styles").glob("*/style.json"):
            try:
                en = json.loads(j.read_text(encoding="utf-8")).get("en", "").lower()
            except (OSError, ValueError):
                continue                                # dilaporkan oleh missing()
            if en and en in ens:
                print(f"NOTE: {j.parent.name} en name equals library style {ens[en]}")
    bad = [f"MISSING plugin: {e}" for e in plugin_errors()]
    slugs = sorted(p.name for p in (ROOT / "styles").glob("*") if p.is_dir())
    if not slugs:
        bad.append("MISSING styles: folder styles/ kosong atau hilang")
    for s in slugs:
        bad += [f"MISSING {s}: {m}" for m in missing(s)]
    print("\n".join(bad) if bad else f"OK {len(slugs)} styles")
    sys.exit(1 if bad else 0)
