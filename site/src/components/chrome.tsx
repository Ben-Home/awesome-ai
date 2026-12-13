import Link from "next/link";
import { groupCategories } from "@/lib/categories";
import { formatDate, getCategories, getLastUpdated, getSponsors } from "@/lib/content";
import { repoUrl, site } from "@/lib/site";
import { CommandPalette } from "./command-palette";
import { GitHubIcon } from "./github-icon";
import { Logo } from "./logo";
import { StarButton } from "./star-button";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const categories = getCategories().map(({ slug, title, count }) => ({ slug, title, count }));
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden items-center gap-1 text-sm lg:flex">
            {[
              ["/#categories", "Categories"],
              ["/mcp-servers", "MCP servers"],
              ["/agent-skills-plugins", "Skills"],
              ["/connect", "Connect your AI"],
            ]
              // Category links only while that category exists in the README.
              .filter(([href]) => /[#]|connect/.test(href) || categories.some((c) => `/${c.slug}` === href))
              .map(([href, label]) => (
              <Link key={href} href={href} className="rounded-md px-2.5 py-2 text-muted transition hover:text-fg">
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <CommandPalette categories={categories} />
          <ThemeToggle />
          <span className="hidden sm:block">
            <StarButton label="Star" />
          </span>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const grouped = groupCategories(getCategories());
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_2.4fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {site.tagline} Open source, community-maintained, reviewed every week.
          </p>
          <p className="text-xs text-muted">Last updated {formatDate(getLastUpdated())}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {grouped.slice(0, 3).map((g) => (
            <div key={g.id}>
              <h2 className="mb-3 text-sm font-medium">{g.title}</h2>
              <ul className="space-y-2 text-sm text-muted">
                {g.categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${c.slug}`} className="transition hover:text-fg">
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-3 text-sm font-medium">Project</h2>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href={repoUrl} className="inline-flex items-center gap-1.5 transition hover:text-fg">
                  <GitHubIcon className="size-3.5" /> GitHub
                </a>
              </li>
              {[
                ["/connect", "MCP server"],
                ["/learning-community", "Learn"],
                ["/changelog", "Changelog"],
                ["/llms.txt", "llms.txt"],
                ["/data.json", "JSON data"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-fg" prefetch={false}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`${repoUrl}/blob/main/CONTRIBUTING.md`} className="transition hover:text-fg">
                  Contribute
                </a>
              </li>
              <li>
                <a href="https://github.com/sponsors/YusufStar" className="transition hover:text-fg">
                  Sponsor
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function StarCta({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="reveal relative overflow-hidden rounded-3xl border border-line px-6 py-14 text-center sm:px-12"
    >
      <div className="grid-bg absolute inset-0 -z-10 opacity-60" />
      <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        Help others find the good tools.
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-muted">
        This list is free and open source. A star on GitHub keeps it visible, pull requests keep it
        fresh, and sponsors pay for the weekly checks.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <StarButton size="lg" />
        <a
          href={`${repoUrl}/issues/new/choose`}
          className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] text-fg transition hover:border-line-strong hover:bg-fg/5"
        >
          Suggest a tool
        </a>
        <a
          href="https://github.com/sponsors/YusufStar"
          className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] text-fg transition hover:border-line-strong hover:bg-fg/5"
        >
          Sponsor
        </a>
      </div>
      <Sponsors />
    </section>
  );
}

function Sponsors() {
  const sponsors = getSponsors();
  if (!sponsors.length) return null;
  return (
    <div className="mt-10">
      <p className="text-xs uppercase tracking-wider text-muted">Sponsored by</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
        {sponsors.map((s) => (
          <a key={s.login} href={s.url} title={s.name} rel="sponsored noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.avatar} alt={s.name} width={48} height={48} className="size-12 rounded-full border border-line" />
          </a>
        ))}
      </div>
    </div>
  );
}
