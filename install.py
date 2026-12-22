"""Salin styles/<slug>/ ke ~/lemo-my-styles/<slug>/ dan tambah satu baris README per style (tanpa duplikat).
Pakai: python install.py [--dest DIR]"""
import argparse, json, shutil
from pathlib import Path

HEAD = "# My styles\n\n| Name (EN) | Name (CN) | Slug | Base | What it is |\n|---|---|---|---|---|\n"


def install(dest: Path) -> int:
    dest.mkdir(parents=True, exist_ok=True)
    readme = dest / "README.md"
    text = readme.read_text(encoding="utf-8") if readme.exists() else HEAD
    n = 0
    for src in sorted((Path(__file__).parent / "styles").glob("*/")):
        if not (src / "style.json").is_file():
            continue
        m = json.loads((src / "style.json").read_text(encoding="utf-8"))
        shutil.copytree(src, dest / src.name, dirs_exist_ok=True)
        n += 1
        if f"| {src.name} |" not in text:
            if not text.endswith("\n"):
                text += "\n"
            text += f"| {m['en']} | {m.get('cn', '—')} | {src.name} | {m['based_on']} | {m['line']} |\n"
    readme.write_text(text, encoding="utf-8")
    return n


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--dest", default=str(Path.home() / "lemo-my-styles"))
    a = ap.parse_args()
    print(f"installed {install(Path(a.dest))} styles to {a.dest}")
