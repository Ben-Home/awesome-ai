import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { StarCta } from "@/components/chrome";
import { CopyCommand } from "@/components/copy-command";
import { Explorer } from "@/components/explorer";
import { GitHubIcon } from "@/components/github-icon";
import { JsonLd } from "@/components/json-ld";
import { QuickSetup } from "@/components/quick-setup";
import { StarButton } from "@/components/star-button";
import { categoryMeta, groupCategories } from "@/lib/categories";
import {
  formatDate,
  getAllTools,
  getCategories,
  getChangelog,
  getLastUpdated,
  withoutDetails,
} from "@/lib/content";
import { mcpInstall, repoUrl, site } from "@/lib/site";

export default function Home() {
  const categories = getCategories();
  const tools = getAllTools();
  const updated = getLastUpdated();
  const latest = getChangelog().slice(0, 3);
  const count = (slug: string) => categories.find((c) => c.slug === slug)?.count ?? 0;

  const stats = [
    { value: tools.length, label: "Hand-picked entries" },
    { value: count("mcp-servers"), label: "MCP servers" },
    { value: count("agent-skills-plugins"), label: "Skills & plugins" },
    { value: tools.filter((t) => t.install.length > 0).length, label: "Setup commands" },
  ].filter((s) => s.value > 0);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.description,
          sameAs: [repoUrl],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:pt-28">
          <Link
            href="/changelog"
            className="rise group mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 py-1 pl-1 pr-3 text-xs text-muted backdrop-blur transition hover:border-line-strong hover:text-fg"
            style={{ ["--i" as string]: 0 }}
          >
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-medium text-accent">Updated</span>
            {formatDate(updated)}
            <ArrowRight className="size-3 transition group-hover:translate-x-0.5" />
          </Link>
          <h1
            className="rise mx-auto mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl"
            style={{ ["--i" as string]: 1 }}
          >
            <span className="text-gradient">Everything worth knowing in AI.</span>
          </h1>
          <p
            className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
            style={{ ["--i" as string]: 2 }}
          >
            {tools.length} hand-picked tools, MCP servers, agent skills and open models in{" "}
            {categories.length} categories. Each with a plain summary, reference links and a copy-paste
            setup command where there is one.
          </p>
          <div
            className="rise mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ ["--i" as string]: 3 }}
          >
            <StarButton size="lg" />
            <a
              href="#categories"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface/60 px-6 text-[15px] backdrop-blur transition hover:border-line-strong"
            >
              Browse categories
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="rise mx-auto mt-14 max-w-4xl" style={{ ["--i" as string]: 4 }}>
            <QuickSetup clients={mcpInstall} tools={["find_skills", "find_mcp_servers", "search_tools", "get_tool"]} />
          </div>

          <dl
            className="rise mx-auto mt-10 flex max-w-3xl flex-wrap gap-px overflow-hidden rounded-2xl border border-line bg-line"
            style={{ ["--i" as string]: 5 }}
          >
            {stats.map((s) => (
              <div key={s.label} className="min-w-[45%] flex-1 bg-bg px-4 py-5 sm:min-w-0">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Categories, grouped */}
      <section id="categories" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-12">
        <SectionTitle eyebrow="Categories" title="Start where you are." />
        <div className="space-y-12">
          {groupCategories(categories).map((g) => (
            <div key={g.id} className="grid gap-5 lg:grid-cols-[220px_1fr]">
              <div className="reveal lg:pt-2">
                <h3 className="text-lg font-semibold tracking-tight">{g.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{g.blurb}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {g.categories.map((c) => {
                  const { icon: Icon, hue } = categoryMeta(c.slug);
                  return (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}`}
                      className="card reveal group flex flex-col gap-3 rounded-2xl p-5"
                      style={{ ["--hue" as string]: hue }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="hue-chip grid size-10 place-items-center rounded-xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                          <Icon className="size-5" />
                        </span>
                        <span className="font-mono text-xs tabular-nums text-muted">{c.count}</span>
                      </div>
                      <div>
                        <h4 className="flex items-center gap-1.5 font-medium tracking-tight">
                          {c.title}
                          <ArrowRight className="size-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{c.intro}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MCP server */}
      <section className="mx-auto max-w-6xl px-4 pt-28">
        <div className="reveal grid items-center gap-10 rounded-3xl border border-line bg-surface/50 p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">MCP server</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Give your AI the whole list.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Add this list to Claude Code, Codex, VS Code, Cursor or any MCP client. Your assistant can then find the
              right skill or MCP server for a task and get the exact setup command, without you
              searching for it.
            </p>
            <Link
              href="/connect"
              className="group mt-6 inline-flex items-center gap-1.5 text-sm text-fg underline-offset-4 hover:underline"
            >
              How it works and other clients
              <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="space-y-3">
            <CopyCommand install={mcpInstall} size="lg" />
            <ul className="grid gap-2 font-mono text-xs text-muted sm:grid-cols-2">
              {["find_skills", "find_mcp_servers", "search_tools", "get_tool"].map((t) => (
                <li key={t} className="rounded-lg border border-line px-3 py-2">
                  <span className="text-accent">ƒ</span> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* All entries */}
      <section id="tools" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-28">
        <SectionTitle eyebrow="Directory" title="Search everything." />
        <Explorer
          categories={categories.map(({ slug, title, count }) => ({ slug, title, count }))}
          tools={tools.map(withoutDetails)}
        />
      </section>

      {/* Freshness */}
      <section className="mx-auto max-w-6xl px-4 pt-28">
        <div className="reveal grid gap-10 rounded-3xl border border-line p-8 sm:p-12 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Always fresh</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Most lists rot. This one gets pruned.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Every week new tools are added, pivoted companies and archived repos are removed, and an
              automated checker tests every link. Non-commercial licenses are tagged, so you know what you
              can ship.
            </p>
            <a
              href={repoUrl}
              className="mt-6 inline-flex items-center gap-2 text-sm text-fg underline-offset-4 hover:underline"
            >
              <GitHubIcon /> Watch the repo for updates
            </a>
          </div>
          <ol className="relative space-y-6 border-l border-line pl-6">
            {latest.map((e) => (
              <li key={e.date} className="relative">
                <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-accent ring-4 ring-bg" />
                <time className="font-mono text-xs text-muted">{formatDate(e.date)}</time>
                <ul className="mt-1.5 space-y-1 text-sm text-soft">
                  {e.items.slice(0, 4).map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
            <li>
              <Link href="/changelog" className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
                Full changelog <ArrowUpRight className="size-3.5" />
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-28">
        <StarCta id="contribute" />
      </div>
    </>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="reveal mb-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}
