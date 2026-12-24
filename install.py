"""Salin styles/<slug>/ ke ~/lemo-my-styles/ (+ satu baris README per style, tanpa duplikat) dan skill ke ~/.claude/skills/dongeng-lucu.
Pakai: python install.py [--dest DIR] [--skills-dest DIR] [--force]
Folder yang sudah ada dilewati kecuali --force."""
import argparse, json, shutil
from pathlib import Path

ROOT = Path(__file__).parent
HEAD = "# My styles\n\n| Name (EN) | Name (CN) | Slug | Base | What it is |\n|---|---|---|---|---|\n"


def cell(s) -> str:
    return str(s).replace("|", "/").replace("\n", " ")


def slugs_in(text: str) -> set[str]:
    out = set()
    for ln in text.splitlines():
        c = [x.strip() for x in ln.strip().strip("|").split("|")]
        if ln.lstrip().startswith("|") and len(c) >= 3:
            out.add(c[2])
    return out


def install(dest: Path, skills_dest: Path, force: bool = False) -> int:
    skipped, n = [], 0
    srcs = [s for s in sorted((ROOT / "styles").glob("*/")) if (s / "style.json").is_file()]
    if srcs:
        dest.mkdir(parents=True, exist_ok=True)
        readme = dest / "README.md"
        text = readme.read_text(encoding="utf-8") if readme.exists() else HEAD
        have = slugs_in(text)
        for src in srcs:
            m = json.loads((src / "style.json").read_text(encoding="utf-8"))
            if (dest / src.name).exists() and not force:
                skipped.append(src.name)
            else:
                shutil.copytree(src, dest / src.name, dirs_exist_ok=True, ignore=shutil.ignore_patterns("out", "film.mp4", "__pycache__")); n += 1
            if src.name not in have:
                if not text.endswith("\n"):
                    text += "\n"
                text += "| " + " | ".join(cell(x) for x in (m["en"], m.get("cn", "—"), src.name, m["based_on"], m["line"])) + " |\n"
                have.add(src.name)
        readme.write_text(text, encoding="utf-8")
    if skills_dest.exists() and not force:
        skipped.append("skill")
    else:
        shutil.copytree(ROOT / "skills" / "dongeng-lucu", skills_dest, dirs_exist_ok=True)
    if skipped:
        print("dilewati karena sudah ada (pakai --force untuk memperbarui):", ", ".join(skipped))
    return n


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dest", default=str(Path.home() / "lemo-my-styles"))
    ap.add_argument("--skills-dest", default=str(Path.home() / ".claude" / "skills" / "dongeng-lucu"))
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args(); a.dest, a.skills_dest = (str(Path(p).expanduser()) for p in (a.dest, a.skills_dest))   # PowerShell tidak membuka "~"
    n = install(Path(a.dest), Path(a.skills_dest), a.force)
    print(f"{n} style dipasang ke {a.dest}; skill di {a.skills_dest}")
