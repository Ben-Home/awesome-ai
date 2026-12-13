"""Add researched entries to the list, one commit per entry.

usage: python3 scripts/add-entry.py [--dry] entry.json [entry.json ...]

Each entry file is written by whoever researched the project (see MAINTAINING.md, "Entry files").
For every setup command, this script downloads the `source` page and keeps the command only if its
exact text appears there. It then inserts the line at the end of its section, writes the detail page
text, runs the command lint, approves the kept commands and commits `Add <name>`.
A command that loads from another host is approved only when that host appears on the official source
page, which must therefore be the project's own README or docs, never a third-party directory.
"""
import datetime, html, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TODAY = datetime.date.today().isoformat()
_cache = {}


def fetch(url):
    """Page text, or "" if it cannot be read. GitHub pages go through `gh api`, which also works
    behind the proxies of cloud sandboxes; everything else through curl."""
    gh = None
    m = re.match(r"https://github\.com/([^/]+)/([^/#?]+?)/?$", url)
    if m:  # a repository's README
        gh = f"repos/{m[1]}/{m[2]}/readme"
    m = re.match(r"https://github\.com/([^/]+)/([^/]+)/(?:blob|tree)/([^/]+)/(.+)", url)
    if m:  # a file, or a folder's README
        path = m[4].rstrip("/")
        if "." not in path.split("/")[-1]:
            path += "/README.md"
        gh = f"repos/{m[1]}/{m[2]}/contents/{path}?ref={m[3]}"
    if gh:
        out = subprocess.run(["gh", "api", "-H", "Accept: application/vnd.github.raw", gh], capture_output=True, text=True)
        if out.returncode == 0:
            return out.stdout
    out = subprocess.run(["curl", "-sfL", "--max-time", "30", "-A", "Mozilla/5.0 awesome-ai-maintenance", url], capture_output=True)
    return out.stdout.decode("utf-8", "replace") if out.returncode == 0 else ""


def page(url):
    if url not in _cache:
        raw = fetch(url)
        _cache[url] = (raw, html.unescape(re.sub(r"<[^>]+>", "", raw)))
    return _cache[url]


def on_page(cmd, src):
    raw, text = page(src)
    squash = lambda s: re.sub(r"\s+", " ", s)
    return cmd in raw or cmd in text or squash(cmd) in squash(text)


def run(*args):
    return subprocess.run(args, cwd=ROOT, capture_output=True, text=True)


def add(path, dry):
    e = json.load(open(path))
    readme = open(f"{ROOT}/README.md").read()
    if f"]({e['url']})" in readme:
        return print(f"SKIP {e['name']}: already listed")
    cmds = []
    for c in e.get("commands", [])[:3]:
        if on_page(c["command"], c["source"]):
            cmds.append(c)
        else:
            print(f"  drop {e['name']}: command not found on {c['source']}: {c['command']}")
    lines = readme.split("\n")
    if e["section"] not in lines:
        return print(f"SKIP {e['name']}: no section {e['section']!r}")
    i = lines.index(e["section"])
    category = next(l for l in reversed(lines[:i]) if l.startswith("## "))
    j = i + 1
    while not re.match(r"^(### |## |\*\*\[)", lines[j]):
        j += 1
    while lines[j - 1] == "":
        j -= 1
    lines[j:j] = [e["line"]] + [f"  - {c['label']}: `{c['command']}`" for c in cmds]
    title = re.sub(r"<[^>]+>", "", category[3:])  # "## 🔌 <a name=...></a>MCP Servers"
    slug = re.sub(r"[^a-z0-9]+", "-", re.sub(r"&", "", title.lower())).strip("-")
    details_file = f"data/details/{slug}.json"
    print(f"{e['name']}: {len(cmds)} commands -> {e['section']} ({details_file})")
    if dry:
        return
    open(f"{ROOT}/README.md", "w").write("\n".join(lines))
    details = json.load(open(f"{ROOT}/{details_file}"))
    details[e["url"]] = {**{k: v for k, v in e["details"].items() if k != "checked"}, "checked": TODAY}
    open(f"{ROOT}/{details_file}", "w").write(json.dumps(details, indent=2, ensure_ascii=False) + "\n")

    problems, trust = [], False
    for l in run("node", "scripts/commands.mjs", "check").stdout.splitlines():
        if not (l.startswith(("ERROR", "note")) and (e["name"] in l or e["url"] in l)):
            continue
        m = re.search(r"loads from (\S+), which is not this entry's own site", l)
        srcs = [c["source"] for c in cmds if m and m[1] in c["command"].lower()]
        if srcs and all(m[1] in page(s)[0].lower() for s in srcs):
            trust = True
        else:
            problems.append(l)
    if problems:
        run("git", "checkout", "--", "README.md", details_file)
        return print("  refused by the lint, nothing added:", *problems, sep="\n    ")
    if cmds:
        out = run("node", "scripts/commands.mjs", "approve", e["name"], *(["--trust-hosts"] if trust else []))
        print("  " + (out.stdout.strip().splitlines() or [out.stderr.strip()])[-1])
    run("git", "add", "README.md", "data")
    ok = run("git", "commit", "-q", "-m", f"Add {e['name']}").returncode == 0
    print("  committed" if ok else "  commit failed")


if __name__ == "__main__":
    dry = "--dry" in sys.argv
    for p in [a for a in sys.argv[1:] if a != "--dry"]:
        add(p, dry)
