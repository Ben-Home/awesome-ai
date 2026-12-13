# Maintaining

This list stays valuable only if it is fresh. The routine below is written so a person **or a scheduled agent** can run it the same way every time.

## Weekly (every Monday)

1. **Triage.** Read open issues and pull requests. Merge valid additions that follow [CONTRIBUTING.md](CONTRIBUTING.md); fix or close broken-link issues opened by the link checker.
2. **Discover.** Look for new tools released in the past 7 days in each section's area:
   - GitHub Trending (daily/weekly), Hugging Face trending models and spaces, Hacker News front page.
   - Product launches and changelogs of the tools already listed (a big release can change an entry's description or ranking).
   - Communities per category: r/LocalLLaMA, r/StableDiffusion, r/ClaudeAI, r/ChatGPTCoding, r/aivideo, r/gamedev, r/aigamedev.
3. **Verify before adding.** Open every new link. It must work, be the official source, and for repos not be archived. Check the license: mark non-commercial models with `NC`.
4. **Prune.** Re-check entries whose status is uncertain: company pivoted or shut down, repo archived, license changed. Remove or update them. Never keep an entry you could not verify.
5. **Log.** Add a dated entry at the top of [CHANGELOG.md](CHANGELOG.md): what was added, removed or changed, in one line each. Update the "Last updated" date in the README.
6. **Approve setup commands.** Run `node scripts/commands.mjs check`. For every command it lists as waiting: open the project's own docs or README, confirm the command is there word for word, then run `node scripts/commands.mjs approve "<entry name>"`. See the rules below.
7. **Commit** with the message `Weekly update YYYY-MM-DD`.
8. **Release.** Push, then publish a GitHub release named after the date (`gh release create YYYY-MM-DD --notes-file <that day's CHANGELOG section>`), so people who watch releases get the update.

Limit a weekly update to the best ~3–10 additions. A short list of good tools beats a long list of everything.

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
