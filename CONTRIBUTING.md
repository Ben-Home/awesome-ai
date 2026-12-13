# Contributing

Thanks for helping keep this list useful. The bar is simple: **would people actually use this today?**

## Adding an entry

1. Put it in the most specific section. If nothing fits, open an issue instead of inventing a section.
2. Use this exact format:

   ```markdown
   - [Name](https://link) - One sentence on what it does, ending with a period. `OSS`
   ```

   Tags (pick one pricing tag, add others only when true):

   | Tag | Meaning |
   |---|---|
   | `OSS` | Open source, runs locally |
   | `Free` | Free to use, not open source |
   | `Freemium` | Free tier plus paid plans |
   | `Paid` | Paid only |
   | `NC` | Non-commercial license: **you cannot use its output or code in a commercial product** |

3. If the project documents a one-line install, add it on indented lines under the entry (three at most). Copy the command exactly from the official docs, and say in the PR where it comes from:

   ```markdown
   - [Name](https://link) - One sentence on what it does. `OSS`
     - Claude Code: `claude mcp add name npx name-mcp@latest`
     - pip: `pip install name`
   ```

   A setup command does not go live when your pull request is merged. A maintainer first checks it against the project's own documentation and approves it; until then the website and the MCP server leave it out. Commands that chain other commands, need `sudo`, or load a script from a domain the project does not own are refused automatically. Please do not edit `data/commands.json`: that file is the maintainers' approval record. See [SECURITY.md](SECURITY.md).
4. Link to the official site or repo, not a blog post or affiliate link.
5. Keep the description neutral. No "best", "revolutionary", emojis or marketing copy.
6. One entry per pull request makes review fast.

The longer text on each tool's page on the website lives in `data/details/`. You do not need to write it: the maintainers add it after the entry is merged.

## What gets rejected

- Dead projects (archived, or no activity in 12+ months) unless they are still the standard tool.
- Thin wrappers around another tool already on the list.
- Tools with no public pricing, demo or code.
- Paid placement. Sponsoring the project does not get a tool listed or moved up; every entry is judged by the same rules.
- Self-promotion without a working product. Promoting your own tool is fine if it is real and relevant: say so in the PR.

## Reporting a problem

Broken link, pivoted company, license change? [Open an issue](../../issues/new/choose). These reports are the most valuable contribution.
