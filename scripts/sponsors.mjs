// Syncs GitHub Sponsors into data/sponsors.json and the README's Sponsors section,
// so every sponsor gets what their tier promises:
//   $100+/month  logo and link in the README and on the website   (level "sponsor")
//   $25+/month   name and link in the README                      (level "backer")
//   $10 one-time name and link in the README for 31 days          (level "backer")
//   $5/month     only the GitHub profile badge, which GitHub shows by itself
// Private sponsorships are never listed.
//
// usage: node scripts/sponsors.mjs            (needs `gh` signed in as the maintainer with the read:user scope:
//                                              gh auth refresh -h github.com -s read:user)
//        node scripts/sponsors.mjs --test     (checks the tier rules and README rendering offline)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const ROOT = new URL("..", import.meta.url).pathname;
const START = "<!-- SPONSORS:START -->";
const END = "<!-- SPONSORS:END -->";
const DAY = 86400000;

export function level(s, now) {
  const price = s.tier?.monthlyPriceInDollars ?? 0;
  if (s.privacyLevel !== "PUBLIC") return null;
  if (s.isOneTimePayment) return price >= 10 && now - Date.parse(s.createdAt) <= 31 * DAY ? "backer" : null;
  if (price >= 100) return "sponsor";
  if (price >= 25) return "backer";
  return null;
}

export function pick(nodes, now) {
  const out = [];
  for (const n of nodes) {
    const lv = level(n, now);
    const e = n.sponsorEntity;
    if (!lv || !e || out.some((o) => o.login === e.login)) continue;
    out.push({ login: e.login, name: e.name || e.login, url: e.websiteUrl || e.url, avatar: e.avatarUrl, level: lv });
  }
  const rank = { sponsor: 0, backer: 1 };
  return out.sort((a, b) => rank[a.level] - rank[b.level] || a.name.localeCompare(b.name));
}

export function block(list) {
  const top = list.filter((s) => s.level === "sponsor");
  const rest = list.filter((s) => s.level === "backer");
  const lines = [START];
  if (top.length)
    lines.push("", top.map((s) => `<a href="${s.url}"><img src="${s.avatar}" width="64" height="64" alt="${s.name}" /></a>`).join(" "));
  if (rest.length) lines.push("", rest.map((s) => `[${s.name}](${s.url})`).join(" · "));
  if (!list.length) lines.push("", "_Be the first: your name or logo goes here._");
  lines.push("", END);
  return lines.join("\n");
}

function fetchSponsors() {
  const nodes = [];
  let after = null;
  do {
    const q = `query($after:String){viewer{sponsorshipsAsMaintainer(first:100, after:$after, activeOnly:true, includePrivate:true){
      pageInfo{hasNextPage endCursor}
      nodes{privacyLevel isOneTimePayment createdAt tier{monthlyPriceInDollars}
        sponsorEntity{... on Actor{login url avatarUrl} ... on User{name websiteUrl}}}}}}`; // read:user only; organization name/website would need read:org
    const args = ["api", "graphql", "-f", `query=${q}`];
    if (after) args.push("-f", `after=${after}`);
    const page = JSON.parse(execFileSync("gh", args, { encoding: "utf8" })).data.viewer.sponsorshipsAsMaintainer;
    nodes.push(...page.nodes);
    after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (after);
  return nodes;
}

if (process.argv[2] === "--test") {
  const now = Date.parse("2026-12-20");
  const u = (login, extra) => ({ privacyLevel: "PUBLIC", isOneTimePayment: false, createdAt: "2026-12-01", sponsorEntity: { login, url: `https://github.com/${login}`, avatarUrl: "a" }, ...extra });
  const list = pick([
    u("big", { tier: { monthlyPriceInDollars: 100 } }),
    u("mid", { tier: { monthlyPriceInDollars: 25 } }),
    u("small", { tier: { monthlyPriceInDollars: 5 } }),
    u("hidden", { tier: { monthlyPriceInDollars: 100 }, privacyLevel: "PRIVATE" }),
    u("once", { isOneTimePayment: true, tier: { monthlyPriceInDollars: 10 } }),
    u("old", { isOneTimePayment: true, createdAt: "2026-10-01", tier: { monthlyPriceInDollars: 10 } }),
  ], now);
  const got = list.map((s) => `${s.login}:${s.level}`).join(",");
  if (got !== "big:sponsor,mid:backer,once:backer") throw new Error(got);
  const md = block(list);
  if (!md.includes('alt="big"') || !md.includes("[mid](https://github.com/mid) · [once]") || md.includes("small")) throw new Error(md);
  console.log("ok");
  process.exit(0);
}

const list = pick(fetchSponsors(), Date.now());
writeFileSync(`${ROOT}data/sponsors.json`, JSON.stringify(list, null, 2) + "\n");
const readme = readFileSync(`${ROOT}README.md`, "utf8");
const a = readme.indexOf(START), b = readme.indexOf(END);
if (a < 0 || b < 0) throw new Error("README has no sponsor markers");
writeFileSync(`${ROOT}README.md`, readme.slice(0, a) + block(list) + readme.slice(b + END.length));
console.log(`${list.length} sponsors listed (${list.filter((s) => s.level === "sponsor").length} with logo).`);
