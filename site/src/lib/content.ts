import fs from "node:fs";
import path from "node:path";
import { allClients, parseClaudeMcpAdd } from "./mcp-clients";

// The repository is the single source of truth:
//   README.md            the list (categories, entries, setup commands)
//   data/details/*.json  longer summaries and reference links per entry, keyed by URL
//   CHANGELOG.md         the changelog
// The site is rebuilt from these, so editing them on GitHub updates the website.

export type Command = { label: string; command: string; hint?: string };
// `approved` is the day a maintainer checked the command against the project's own docs.
// `derived` marks a variant this site wrote for another client from an approved command.
export type Install = Command & { approved: string; derived?: boolean };

export type Details = {
  summary?: string;
  highlights?: string[];
  useCases?: string[];
  gettingStarted?: string[];
  pricing?: string;
  requirements?: string;
  worksWith?: string[];
  limitations?: string[];
  links?: Record<string, string>;
  maker?: string;
  license?: string;
  /** Day the page content was last checked against the official sources. */
  checked?: string;
};

export type Tool = {
  id: string;
  slug: string;
  path: string;
  name: string;
  url: string;
  host: string;
  description: string;
  tags: string[];
  github: string | null;
  category: string;
  categoryTitle: string;
  subcategory: string;
  install: Install[];
  details: Details | null;
};

export type Subcategory = { title: string; slug: string; tools: Tool[] };

export type Category = {
  title: string;
  slug: string;
  intro: string;
  subcategories: Subcategory[];
  count: number;
};

export type ChangelogEntry = { date: string; items: string[] };

const root = path.join(process.cwd(), "..");
const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const stripMarkdown = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_]/g, "")
    .trim();

const normalizeUrl = (u: string) =>
  u
    .toLowerCase()
    .split("#")[0]
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/+$/, "");

const ENTRY = /^- \[(.+?)\]\((\S+?)\) - (.+?)((?:\s*`[^`]+`)*)\s*$/;
// An approved `claude mcp add` command also yields the same server written for the other
// common clients. They are generated here from the approved text, never read from the README.
function withClients(install: Install[]): Install[] {
  for (const base of install) {
    const server = parseClaudeMcpAdd(base.command);
    if (!server) continue;
    const taken = new Set(install.map((i) => i.label.toLowerCase()));
    const extra = allClients(server)
      .filter((c) => c.label !== "Claude Code" && !taken.has(c.label.toLowerCase()))
      .map((c) => ({ ...c, approved: base.approved, derived: true }));
    return [...install, ...extra];
  }
  return install;
}

// An indented line under an entry:   - Label: `command`
const INSTALL = /^\s+- ([^`:]{1,24}):\s*`(.+)`\s*$/;

function loadDetails() {
  const dir = path.join(root, "data", "details");
  const map = new Map<string, Details>();
  if (!fs.existsSync(dir)) return map;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const json = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) as Record<string, Details>;
    for (const [url, d] of Object.entries(json)) map.set(normalizeUrl(url), d);
  }
  return map;
}

// Setup commands are shown only when data/commands.json lists them character for character.
// That file is changed by maintainers alone (see scripts/commands.mjs), so a command edited
// in the README by a pull request does not reach the site or the MCP server until approved.
function loadApprovals() {
  const file = path.join(root, "data", "commands.json");
  const map = new Map<string, string>();
  if (!fs.existsSync(file)) return map;
  const lock = JSON.parse(fs.readFileSync(file, "utf8")) as {
    entries?: Record<string, { commands?: Install[] }>;
  };
  for (const [url, entry] of Object.entries(lock.entries ?? {})) {
    for (const c of entry.commands ?? []) map.set(`${url}\n${c.label}\n${c.command}`, c.approved);
  }
  return map;
}

function parse() {
  const readme = read("README.md");
  const details = loadDetails();
  const approvals = loadApprovals();
  const start = readme.indexOf("<!-- LIST:START -->");
  const end = readme.indexOf("<!-- LIST:END -->");
  const body = start >= 0 && end > start ? readme.slice(start, end) : readme;

  const categories: Category[] = [];
  let cat: Category | null = null;
  let sub: Subcategory | null = null;
  let last: Tool | null = null;
  let slugs = new Set<string>();

  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      // "## 🔌 <a name="mcp-servers"></a>MCP Servers": drop the emoji and anchor
      const title = line.slice(3).replace(/<[^>]+>/g, "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
      cat = { title, slug: slugify(title), intro: "", subcategories: [], count: 0 };
      categories.push(cat);
      sub = null;
      last = null;
      slugs = new Set();
    } else if (line.startsWith("### ") && cat) {
      const title = line.slice(4).trim();
      sub = { title, slug: slugify(title), tools: [] };
      cat.subcategories.push(sub);
      last = null;
    } else if (last && INSTALL.test(raw)) {
      const [, label, command] = raw.match(INSTALL)!;
      const approved = approvals.get(`${last.url}\n${label.trim()}\n${command}`);
      if (approved) last.install.push({ label: label.trim(), command, approved });
    } else if (line.startsWith("- [") && cat) {
      const m = line.match(ENTRY);
      if (!m) continue;
      if (!sub) {
        sub = { title: "General", slug: "general", tools: [] };
        cat.subcategories.push(sub);
      }
      const [, rawName, url, description, tagText] = m;
      const name = stripMarkdown(rawName);
      const tags = [...tagText.matchAll(/`([^`]+)`/g)].map((t) => t[1]);
      let host = "";
      try {
        host = new URL(url).hostname.replace(/^www\./, "");
      } catch {}
      const gh = url.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/);
      let slug = slugify(name) || "tool";
      for (let n = 2; slugs.has(slug); n++) slug = `${slugify(name)}-${n}`;
      slugs.add(slug);
      last = {
        id: `${cat.slug}--${slug}`,
        slug,
        path: `/${cat.slug}/${slug}`,
        name,
        url,
        host,
        description: stripMarkdown(description),
        tags,
        github: gh ? gh[1].replace(/\.git$/, "") : null,
        category: cat.slug,
        categoryTitle: cat.title,
        subcategory: sub.title,
        install: [],
        details: details.get(normalizeUrl(url)) ?? null,
      };
      sub.tools.push(last);
      cat.count++;
    } else if (line && cat && !sub && !cat.intro && !line.startsWith("<")) {
      cat.intro = stripMarkdown(line);
    }
  }

  for (const c of categories) for (const s of c.subcategories) for (const t of s.tools) t.install = withClients(t.install);

  const updated = readme.match(/Last updated:\s*(\d{4}-\d{2}-\d{2})/)?.[1] ?? "";
  return { categories: categories.filter((c) => c.count > 0), updated };
}

let cache: ReturnType<typeof parse> | null = null;
// Cache for the build; in `next dev` re-read so README edits show up on refresh.
const data = () => (process.env.NODE_ENV === "production" ? (cache ??= parse()) : parse());

export const getCategories = () => data().categories;
export const getCategory = (slug: string) => data().categories.find((c) => c.slug === slug);
export const getAllTools = () =>
  data().categories.flatMap((c) => c.subcategories.flatMap((s) => s.tools));
export const getTool = (category: string, slug: string) =>
  getCategory(category)
    ?.subcategories.flatMap((s) => s.tools)
    .find((t) => t.slug === slug);
export const getLastUpdated = () => data().updated;

export type Sponsor = { login: string; name: string; url: string; avatar: string; level: "sponsor" | "backer" };

// Written by scripts/sponsors.mjs; only the $100 tier ("sponsor") is shown on the site.
export function getSponsors(): Sponsor[] {
  return (JSON.parse(read("data/sponsors.json")) as Sponsor[]).filter((s) => s.level === "sponsor");
}

export function getChangelog(): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];
  for (const raw of read("CHANGELOG.md").split(/\r?\n/)) {
    const line = raw.trim();
    const date = line.match(/^## (\d{4}-\d{2}-\d{2})/);
    if (date) entries.push({ date: date[1], items: [] });
    else if (line.startsWith("- ") && entries.length)
      entries[entries.length - 1].items.push(stripMarkdown(line.slice(2)));
  }
  return entries;
}

export const formatDate = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : "";

// For client components: the same tool without its long-form details, to keep pages small.
export const withoutDetails = (t: Tool): Tool => ({ ...t, details: null });
