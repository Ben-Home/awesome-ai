"""Rewrite the README's counts: the header badges and line, and the Contents table.

usage: python3 scripts/readme-counts.py          (run after adding or removing entries)
       python3 scripts/readme-counts.py --test   (checks the parsing on a small sample)

Category headings look like `## 🔌 <a name="mcp-servers"></a>MCP Servers`: the emoji is shown in the
Contents table, the <a name> keeps the old #mcp-servers links working.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEADING = re.compile(r'^## (\S+) <a name="([^"]+)"></a>(.+)$')
SETUP = re.compile(r"^  - [^:]+: `.+`$")


def categories(readme):
    body = readme[readme.index("<!-- LIST:START -->"):readme.index("<!-- LIST:END -->")]
    cats = []
    for line in body.split("\n"):
        m = HEADING.match(line)
        if m:
            cats.append({"emoji": m[1], "anchor": m[2], "title": m[3], "entries": 0, "setup": 0})
        elif cats and line.startswith("- ["):
            cats[-1]["entries"] += 1
        elif cats and SETUP.match(line):
            cats[-1]["setup"] += 1
    return cats


def render(readme):
    cats = categories(readme)
    entries, setup = sum(c["entries"] for c in cats), sum(c["setup"] for c in cats)
    rows = ["| | Category | Entries |", "|:-:|---|--:|"]
    rows += [f"| {c['emoji']} | [{c['title']}](#{c['anchor']}) | {c['entries']} |" for c in cats]
    readme = re.sub(r"<!-- CONTENTS:START -->.*?<!-- CONTENTS:END -->",
                    "<!-- CONTENTS:START -->\n" + "\n".join(rows) + "\n<!-- CONTENTS:END -->", readme, flags=re.S)
    readme = re.sub(r"badge/entries-\d+-", f"badge/entries-{entries}-", readme)
    readme = re.sub(r"badge/setup%20commands-\d+-", f"badge/setup%20commands-{setup}-", readme)
    readme = re.sub(r"\d+ entries in \d+ categories, \d+ with a copy-paste setup command",
                    f"{entries} entries in {len(cats)} categories, {setup} with a copy-paste setup command", readme)
    return readme, entries, len(cats), setup


if __name__ == "__main__":
    if "--test" in sys.argv:
        sample = ("![](https://img.shields.io/badge/entries-1-x) 1 entries in 1 categories, 1 with a copy-paste setup command\n"
                  "<!-- CONTENTS:START -->\nold\n<!-- CONTENTS:END -->\n<!-- LIST:START -->\n"
                  '## 🔌 <a name="mcp-servers"></a>MCP Servers\n\n### Sub\n\n- [A](u) - x. `OSS`\n  - npx: `npx a`\n- [B](u) - y. `OSS`\n'
                  '## 🎮 <a name="game-development"></a>Game Development\n- [C](u) - z. `Free`\n<!-- LIST:END -->\n')
        out, n, c, s = render(sample)
        assert (n, c, s) == (3, 2, 1), (n, c, s)
        assert "| 🔌 | [MCP Servers](#mcp-servers) | 2 |" in out and "entries-3-" in out and "3 entries in 2 categories, 1 with" in out, out
        print("ok")
        sys.exit(0)
    path = f"{ROOT}/README.md"
    out, n, c, s = render(open(path).read())
    open(path, "w").write(out)
    print(f"{n} entries in {c} categories, {s} setup commands")
