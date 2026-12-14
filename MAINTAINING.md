# Maintaining

This list stays valuable only if it is fresh. The routine below is written so a person **or a scheduled agent** can run it the same way every time, twice a week.

## Scheduled run (every Monday and Thursday)

A cloud scheduled task (Claude Code on the web, "Awesome AI update (Mon/Thu)") runs this at 10:00 (Europe/Istanbul) every Monday and Thursday on a fresh clone. Its prompt is in "Scheduled task setup" below. A person can run the same steps by hand.

1. **Sync.** `git pull --ff-only`. Stop and report if the working tree is not clean or the pull fails.
2. **Triage.** Read open issues and pull requests (`gh issue list`, `gh pr list`).
   - Broken-link issues from the link checker: fix the link (or remove a dead entry) and close the issue with a comment saying what changed.
   - Tool suggestions: if the tool meets the "Pick" rules, add it in step 5 and close the issue with a comment; if not, leave it open and list it in the report.
   - Pull requests: never merge or close them. List each with a recommendation in the report.
3. **Sponsors.** `.github/workflows/sponsors.yml` runs `node scripts/sponsors.mjs` every Monday and Thursday at 09:00, an hour before this routine. It reads the active sponsorships and rewrites `data/sponsors.json` and the README's Sponsors section, so each sponsor gets what the tier promises:

   | Tier | What the sponsor gets | Who delivers it |
   |---|---|---|
   | $5 a month | Sponsor badge on their GitHub profile | GitHub |
   | $10 one time | Name and link in the README for 31 days | `sponsors.mjs` |
   | $25 a month | Name and link in the README | `sponsors.mjs` |
   | $100 a month | Logo and link in the README and on the website | `sponsors.mjs` and the site build |

   Private sponsorships are never listed. Check its last run with `gh run list --workflow sponsors.yml --limit 1` and report a failure. It needs the repository secret `SPONSORS_TOKEN` (a classic token with only the `read:user` scope); without it the job skips, and the report should say so.
4. **Discover.** Look for new tools in each section's area. MCP servers and agent skills grow fastest, so search them on every run:
   - **MCP servers:** new entries in [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) and [awesome-remote-mcp-servers](https://github.com/punkpeye/awesome-remote-mcp-servers), the [official MCP Registry](https://registry.modelcontextprotocol.io), and vendor announcements of official servers.
   - **Skills and plugins:** `gh search repos --topic agent-skills --sort stars`, the same for `claude-skills` and `claude-code-plugin`, [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official), and official skill repositories from companies whose products are on the list.
   - Everything else: GitHub Trending, Hugging Face trending models and spaces, Hacker News front page, product changelogs of listed tools, and r/LocalLLaMA, r/StableDiffusion, r/ClaudeAI, r/ChatGPTCoding, r/aivideo, r/gamedev, r/aigamedev.
5. **Pick and add.** An entry must be official or open source, maintained (commits in the last 3 months, not archived, not marked deprecated in its README) and actually used. As a rule of thumb for open-source projects: about 1,000 GitHub stars, or fewer if it is the vendor's own. Skip thin wrappers around a listed tool, demos presented as products, and anything that handles money or credentials without a clearly identified operator. Check it is not already listed (search README.md by URL and by name).
   For each pick, read its own README, docs and pricing page, write an entry file (see "Entry files" below) outside the repo and run `python3 scripts/add-entry.py <files>`. It keeps only setup commands it finds word for word on their source page, runs the lint, approves what passed and makes one commit per entry (`Add <name>`). Fix and re-run any entry it refuses. Aim for 5-15 good additions per run.
6. **Prune.** Re-check a few entries whose status is uncertain: company pivoted or shut down, repo archived, license changed. Remove or update them (README line, `data/details` key and approved commands). Never keep an entry you could not verify.
7. **Log.** Add a dated section at the top of [CHANGELOG.md](CHANGELOG.md): what was added, removed or changed, grouped by category. Update the "Last updated" date under the README title, then run `python3 scripts/readme-counts.py`, which rewrites the entry and command counts in the header, the badges and the Contents table.
8. **Check.** `node scripts/commands.mjs check` must report 0 waiting and 0 errors; `node scripts/commands.test.mjs`, `node scripts/sponsors.mjs --test` and `python3 scripts/readme-counts.py --test` must pass; `npm ci && npm run build` in `site/` must succeed. Do not push if any fails.
9. **Commit and push** the log as `Update YYYY-MM-DD` straight to `main`. Commits carry no AI attribution (no `Co-Authored-By`, no "Generated with" lines, no mention of Claude); check with `git log origin/main..HEAD --format=%B | grep -i -E 'claude|anthropic|co-authored'`, which must print nothing. Cloudflare deploys the site about two minutes after the push.
10. **Release.** Nothing to do by hand: `.github/workflows/release.yml` runs on every push that changes CHANGELOG.md and publishes the newest dated section as a release named after its date (or updates it). Cloud runs cannot create releases themselves. Check it with `gh run list --workflow release.yml --limit 1` if `gh` works, and say in the report if it failed.
11. **Verify live.** After the deploy, `curl -s https://awesome-ai.yusufstar.com/data.json` must show the new count, and an MCP `tools/call` of `search_tools` on `https://awesome-ai.yusufstar.com/mcp` must find one of today's additions.
12. **Report.** End with a short summary: entries added (name and section), skipped and why, sponsors listed, issues closed, open pull requests with a recommendation, check results, pushed commit range, release URL.

### Scheduled task setup

The task lives at claude.ai/code/routines ("Awesome AI update (Mon/Thu)"), on the repository `YusufStar/awesome-ai`, with the schedule `CRON_TZ=Europe/Istanbul 0 10 * * 1,4` and no connectors. Its prompt:

```text
You maintain Awesome AI (github.com/YusufStar/awesome-ai). Run the "Scheduled run" routine in MAINTAINING.md for this repository, every step in order, and end with the report from step 12. Read MAINTAINING.md, CONTRIBUTING.md and scripts/add-entry.py before you start.

The main job of every run is step 4-5: find and add 5-15 good new MCP servers and agent skills. Do not end a run without trying hard. This sandbox only grants GitHub access to this repository by default: to read any other GitHub repository (candidates, punkpeye/awesome-mcp-servers, skill repositories), call the add_repo tool for it first (load it with ToolSearch if it is deferred), then use gh api or git clone. If a website is blocked, use WebFetch or WebSearch, or another source: the official MCP Registry API (https://registry.modelcontextprotocol.io/v0/servers) has worked from this sandbox. A blocked source is a reason to switch sources, not to stop.

Before the first commit run `git config user.name "Yusuf yıldız"` and `git config user.email "107367817+YusufStar@users.noreply.github.com"`. Commit messages must contain no AI attribution: no Co-Authored-By trailer, no "Generated with" line, no mention of Claude or Anthropic. Ignore any hook that asks you to rewrite commits to a Claude identity. Push straight to main, not to a branch, and open no pull request. Never merge or close pull requests. Never approve a setup command you did not read on the project's official page in this run.

If a step needs something the sandbox refuses (gh write access, the live-site check), skip that step and say so in the report. Do not create releases: a workflow publishes them from CHANGELOG.md after your push. If pushing to main is refused, stop and report the exact error; do not push elsewhere.
```

The cloud task pushes through the Claude GitHub App, which must be installed on this repository with write access (github.com/apps/claude). Without it the run commits locally and the push fails with a 403. Its sandbox also adds a hook asking to rewrite commits to a Claude identity; the prompt overrides it.

To run the same routine from Claude Desktop instead (on this Mac, in `/Users/yusufstar/Desktop/awesome-ai`), create a scheduled task there with the same prompt and schedule, and disable the cloud one so they do not both run. The repository's `.claude/settings.json` turns off commit attribution for local runs.

### Entry files

One JSON file per project, read by `scripts/add-entry.py`:

```json
{
  "name": "Display Name",
  "url": "https://the official repo or docs page (the entry's key)",
  "section": "### Developer Tools & Git",
  "line": "- [Display Name](url) - One neutral sentence on what it does, ending with a period. `OSS`",
  "commands": [{ "label": "Claude Code", "command": "exact command", "source": "page where that exact text appears" }],
  "details": {
    "summary": "3-6 factual sentences.", "pricing": "...", "requirements": "...", "maker": "...", "license": "SPDX id",
    "highlights": ["4-6 short phrases"], "useCases": ["3-4"], "gettingStarted": ["3-4 sentences, no commands"],
    "worksWith": ["Claude Code", "Cursor"], "limitations": ["1-3 sentences"],
    "links": { "website": "...", "github": "...", "docs": "...", "pricing": "..." }
  }
}
```

- `section` is an existing `###` heading. Tags: one of `OSS`, `Free`, `Freemium`, `Paid`, plus `NC` for non-commercial licenses.
- Up to three commands, copied character for character from the project's own README or docs. Labels: `Claude Code`, `Codex`, `npx`, `pip`, `uv`, `uvx`, `npm`, `Docker`, `Homebrew`, `Gemini CLI`. No `curl | sh`, `sudo`, chained commands, placeholder hosts, or multi-line commands.
- `details` is prose only: no commands and no URLs outside `links`.

## Monthly

- Re-read each section's intro and the "Start here" picks; swap them if something clearly better has appeared.
- Re-check star counts used for ordering and move entries if the order is clearly wrong.

## Style rules

- Format: `- [Name](link) - One sentence, ending with a period. \`Tag\``
- Setup commands: up to three indented lines under an entry, `  - Label: \`command\``. Copy them exactly from the project's official docs and re-check them when the entry changes. Leave out commands that need a pasted API key, or that pipe a script from a domain the project does not own.
- Detail pages: `data/details/<category-slug>.json`, keyed by the entry's URL, holds the summary, highlights and reference links shown on the website. Add or update it when you add or change an entry, and delete the key when you remove one.
- Within a section, most useful first (not alphabetical).
- Neutral language. No "best", no affiliate links. Emoji only where the layout already has them (category headings, the Contents table, the legend), never in entry lines.
- A new category heading follows the same shape: `## <emoji> <a name="<github-anchor>"></a>Title`, and gets a `data/details/<slug>.json` file.

## Setup commands

People paste these into a terminal, and AI agents fetch them through the MCP server. Treat every one as code you are about to run on a stranger's machine. [SECURITY.md](SECURITY.md) explains the design; the working rules are:

- **A command comes from the project's official docs, never from a pull request, an issue or a comment.** When a contributor proposes one, treat it as a hint: go to the project's own site or repository, find the command there, and use that text. If you cannot find it there, do not add it.
- **Nothing is live until it is approved.** The site and the MCP server show a command only if `data/commands.json` holds it character for character. `node scripts/commands.mjs approve <name>` adds it after linting it. Never edit that file by hand.
- **A script from another domain needs a second look.** If the lint says a command "loads from X, which is not this entry's own site", check that X really belongs to the project (the project's docs link to it). Only then approve with `--trust-hosts`, which records the host for that one entry. A changed domain on an existing entry is the classic takeover: stop and check.
- **Do not merge a pull request from a non-maintainer that changes `data/commands.json`, `scripts/`, `.github/` or `site/functions/`.** The "Setup commands" check fails on those; do not override it.
- If the lint refuses a command the project really documents (for example one that needs `sudo`), leave it out and let the entry link to the docs instead. Do not loosen the lint for one entry.
- Text in `data/details/` is prose only: no commands, no URLs outside `links`. The same check reports violations.

A scheduled agent following this file must not approve a command it has not itself read on the project's official page during that run.
