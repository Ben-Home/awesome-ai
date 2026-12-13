# Maintaining

This list stays valuable only if it is fresh. The routine below is written so a person **or a scheduled agent** can run it the same way every time.

## Weekly (every Monday)

1. **Triage.** Read open issues and pull requests. Merge valid additions that follow [CONTRIBUTING.md](CONTRIBUTING.md); fix or close broken-link issues opened by the link checker.
2. **Discover.** Look for new tools in each section's area. MCP servers and agent skills grow fastest, so search them every week:
   - **MCP servers:** new entries in [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) and [awesome-remote-mcp-servers](https://github.com/punkpeye/awesome-remote-mcp-servers), the [official MCP Registry](https://registry.modelcontextprotocol.io), and vendor announcements of official servers.
   - **Skills and plugins:** `gh search repos --topic agent-skills --sort stars`, the same for `claude-skills` and `claude-code-plugin`, [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official), and official skill repositories from companies whose products are on the list.
   - Everything else: GitHub Trending, Hugging Face trending models and spaces, Hacker News front page, product changelogs of listed tools, and r/LocalLLaMA, r/StableDiffusion, r/ClaudeAI, r/ChatGPTCoding, r/aivideo, r/gamedev, r/aigamedev.
3. **Pick.** An entry must be official or open source, maintained (commits in the last 3 months, not archived, not marked deprecated in its README) and actually used. As a rule of thumb for open-source projects: about 1,000 GitHub stars, or fewer if it is the vendor's own. Skip thin wrappers around a listed tool, demos presented as products, and anything that handles money or credentials without a clearly identified operator.
4. **Research and add.** For each pick, read its own README, docs and pricing page, then write an entry file (see "Entry files" below) and run `python3 scripts/add-entry.py <files>`. It keeps only setup commands it finds word for word on their source page, runs the lint, approves what passed and makes one commit per entry (`Add <name>`). Fix and re-run any entry it refuses.
5. **Prune.** Re-check entries whose status is uncertain: company pivoted or shut down, repo archived, license changed. Remove or update them (README line, `data/details` key and approved commands). Never keep an entry you could not verify.
6. **Log.** Add a dated entry at the top of [CHANGELOG.md](CHANGELOG.md): what was added, removed or changed, grouped by category. Update the "Last updated" date and the entry and command counts at the top of the README (the site build prints them in `site/out/data.json`).
7. **Check.** `node scripts/commands.mjs check` must report 0 waiting and 0 errors, `node scripts/commands.test.mjs` must pass, and `npm run build` in `site/` must succeed.
8. **Commit and push** the log as `Weekly update YYYY-MM-DD`. Commits carry no AI attribution (no `Co-Authored-By`, no "Generated with" lines).
9. **Release.** Publish a GitHub release named after the date: `gh release create YYYY-MM-DD --title "YYYY-MM-DD: <summary>" --notes-file <that day's CHANGELOG section>`. The summary after the date is posted to X as it is (`.github/workflows/post-to-x.yml`), so write it as one English sentence under 220 characters that names the count and two or three standout additions, for example `14 new MCP servers and skills this week, including Stripe MCP, Linear MCP and the Remotion skill.` No hashtags, no emoji.

Aim for 10–30 good additions a week. A short list of good tools beats a long list of everything.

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
- Neutral language. No emojis, no "best", no affiliate links.

## Setup commands

People paste these into a terminal, and AI agents fetch them through the MCP server. Treat every one as code you are about to run on a stranger's machine. [SECURITY.md](SECURITY.md) explains the design; the working rules are:

- **A command comes from the project's official docs, never from a pull request, an issue or a comment.** When a contributor proposes one, treat it as a hint: go to the project's own site or repository, find the command there, and use that text. If you cannot find it there, do not add it.
- **Nothing is live until it is approved.** The site and the MCP server show a command only if `data/commands.json` holds it character for character. `node scripts/commands.mjs approve <name>` adds it after linting it. Never edit that file by hand.
- **A script from another domain needs a second look.** If the lint says a command "loads from X, which is not this entry's own site", check that X really belongs to the project (the project's docs link to it). Only then approve with `--trust-hosts`, which records the host for that one entry. A changed domain on an existing entry is the classic takeover: stop and check.
- **Do not merge a pull request from a non-maintainer that changes `data/commands.json`, `scripts/`, `.github/` or `site/functions/`.** The "Setup commands" check fails on those; do not override it.
- If the lint refuses a command the project really documents (for example one that needs `sudo`), leave it out and let the entry link to the docs instead. Do not loosen the lint for one entry.
- Text in `data/details/` is prose only: no commands, no URLs outside `links`. The same check reports violations.

A scheduled agent following this file must not approve a command it has not itself read on the project's official page during that run.
