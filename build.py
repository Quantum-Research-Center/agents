"""Refresh the map, reading list, questions, problem pages and roadmap."""
import json
import re
from pathlib import Path

import build_branches
import build_problems

ROOT = Path(__file__).resolve().parent
START = "// Generated from claims.json and build_problems.py by build.py."
END = "// End of generated data."


def ensure_mathjax():
    """Also cover hand-written pages and future branch notes at any depth."""
    pages = list(ROOT.glob("*.html"))
    for folder in ("branches", "problems", "assets"):
        pages.extend((ROOT / folder).rglob("*.html"))
    for page in pages:
        root = "../" * (len(page.relative_to(ROOT).parts) - 1)
        tags = build_problems.MATHJAX.format(root=root)
        html = page.read_text(encoding="utf-8")
        head, end, body = html.partition("</head>")
        if not end or re.search(r"<script\b[^>]*src=[^>]*mathjax", html.replace(tags, "", 1), re.I):
            raise ValueError(f"Check the head and MathJax setup in {page}")
        if tags not in head:
            page.write_text(head + tags + end + body, encoding="utf-8")


def markdown_math(text):
    """GitHub Markdown uses dollar delimiters for MathJax."""
    return (text.replace(r"\(", "$").replace(r"\)", "$")
            .replace(r"\[", "\n\n$$\n").replace(r"\]", "\n$$\n\n"))


def build_literature(data):
    """Keep the GitHub reading list in sync with the map and its problem pages."""
    entries = ["# Mathematical models of agent safety", "",
               "This selection includes theory, experiments and proposed designs. "
               "Dates use the first arXiv submission or the year of the linked proceedings. "
               "Each entry links to the original source and the project notes that use it."]
    notes = {p["key"]: [] for p in data["papers"]}
    for c in data["claims"]:
        link = f'[{c["label"]}](problems/{build_problems.page_path(c)})'
        for key in c["papers"]:
            notes[key].append(link)
    year = None
    for p in sorted(data["papers"], key=lambda p: (p["year"], p["authors"])):
        if p["year"] != year:
            year = p["year"]
            entries.extend(["", f"## {year}"])
        entries.extend(["", f'### [{p["title"]}]({p["url"]})',
                        "", f'{p["authors"]} · {p["venue"]}', "", markdown_math(p["summary"]),
                        "", " · ".join(notes[p["key"]])])
    (ROOT / "literature.md").write_text("\n".join(entries) + "\n", encoding="utf-8")


def build_map():
    data = json.loads((ROOT / "claims.json").read_text(encoding="utf-8"))
    constants = {
        "DATA": data,
        "STATUS": {key: {"name": name, "def": desc}
                   for key, (name, desc) in build_problems.STATUS.items()},
        "CATS": build_problems.CATS,
        "FOLDERS": build_problems.FOLDERS,
    }
    # Keep the map usable when opened from disk. Escape closing script tags.
    index = ROOT / "index.html"
    before, rest = index.read_text(encoding="utf-8").split(START)
    _, after = rest.split(END)
    lines = [before + START]
    for name, value in constants.items():
        literal = json.dumps(value, ensure_ascii=False).replace("<", r"\u003c")
        lines.append(f"const {name} = {literal};")
    lines.append(END + after)
    index.write_text("\n".join(lines), encoding="utf-8")

    questions = ["# Research questions", "", "Open within this project. No claim of novelty is implied."]
    for c in data["claims"]:
        if c["status"] == "open":
            url = build_problems.page_path(c)
            questions.extend(["", f'## [{c["label"]}](problems/{url})', "", markdown_math(c["unknown"])])
    (ROOT / "questions.md").write_text("\n".join(questions) + "\n", encoding="utf-8")
    build_literature(data)


if __name__ == "__main__":
    build_problems.main()
    build_branches.main()
    build_map()
    ensure_mathjax()
