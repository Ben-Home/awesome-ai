import type { Metadata } from "next";
import Link from "next/link";
import { CopyCommand } from "@/components/copy-command";
import { mcpInstall, mcpInstallLinks, mcpUrl, repoUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Connect your AI: the Awesome AI MCP server",
  description:
    "Add the Awesome AI list to Claude Code, Codex, VS Code, Cursor or any MCP client. Your assistant can then find agent skills, MCP servers and AI tools and get their setup commands.",
  alternates: { canonical: "/connect" },
};

const tools = [
  ["find_skills", "Search agent skills, skill packs and plugins, with their install commands."],
  ["find_mcp_servers", "Search MCP servers, with the command that adds each one to a client."],
  ["search_tools", "Search the whole list. Filter by category, tag, or entries that have a setup command."],
  ["get_tool", "One entry in full: summary, what it is good for, first steps, pricing, setup and links."],
  ["list_categories", "Every category with its sections and entry counts."],
];

const prompts = [
  "Find me a skill for writing Word and Excel files, and install it.",
  "Which MCP server lets you control a browser? Add the best one.",
  "I need an open-source text-to-speech model I can use commercially.",
  "What can drive the Unity editor from Claude Code?",
];

export default function ConnectPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-16 sm:pt-24">
      <p className="rise font-mono text-xs uppercase tracking-widest text-accent">MCP server</p>
      <h1 className="rise mt-3 text-4xl font-semibold tracking-tight sm:text-5xl" style={{ ["--i" as string]: 1 }}>
        Give your AI the whole list.
      </h1>
      <p className="rise mt-5 text-lg leading-relaxed text-muted" style={{ ["--i" as string]: 2 }}>
        {site.name} is also an MCP server. Add it once and your assistant can look up the right skill, MCP
        server or tool for a task, read what it does, and get the exact setup command.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Add it to your client</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Pick your client. Each tab is the same server, written the way that client expects it.
        </p>
        <div className="mt-4">
          <CopyCommand install={mcpInstall} size="lg" />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">One click:</span>
          {mcpInstallLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="inline-flex h-9 items-center rounded-full border border-line px-4 transition hover:border-line-strong hover:bg-fg/5"
            >
              {l.label}
            </a>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Any other client</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Every client that supports remote MCP servers over HTTP works. Add a server with this address; the JSON tab
          above shows the usual file entry.
        </p>
        <div className="mt-4">
          <CopyCommand install={[{ label: "Server URL", command: mcpUrl }]} size="lg" />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Also listed on the{" "}
          <a className="underline hover:text-fg" href="https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.YusufStar/awesome-ai">
            official MCP Registry
          </a>{" "}
          as <code className="font-mono">io.github.YusufStar/awesome-ai</code> and on{" "}
          <a className="underline hover:text-fg" href="https://glama.ai/mcp/connectors/io.github.YusufStar/awesome-ai">
            Glama
          </a>
          , where you can check its tools and test it online.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">What your assistant gets</h2>
        <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
          {tools.map(([name, text]) => (
            <li key={name} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
              <code className="w-44 shrink-0 font-mono text-sm text-accent">{name}</code>
              <span className="text-sm text-soft">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Things to ask</h2>
        <ul className="stagger mt-4 grid gap-2 sm:grid-cols-2">
          {prompts.map((p) => (
            <li key={p} className="rounded-xl border border-line px-4 py-3 text-sm text-soft">
              “{p}”
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Good to know</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-soft marker:text-muted">
          <li>
            The server is read-only. It returns information and never installs or runs anything; your
            assistant runs a setup command only if you let it.
          </li>
          <li>
            Setup commands are copied from each project&apos;s own documentation, and a maintainer checks
            each one before it is served. Still read a command before approving it, as you would with
            anything from the internet.
          </li>
          <li>No account, no API key, no tracking of what you search for.</li>
          <li>
            The data is the same list you see on this site, also available as{" "}
            <Link href="/data.json" prefetch={false} className="text-fg underline underline-offset-4">
              JSON
            </Link>{" "}
            and{" "}
            <Link href="/llms.txt" prefetch={false} className="text-fg underline underline-offset-4">
              llms.txt
            </Link>
            . The server&apos;s source is in{" "}
            <a href={`${repoUrl}/blob/main/site/functions/mcp.ts`} className="text-fg underline underline-offset-4">
              the repository
            </a>
            .
          </li>
        </ul>
      </section>
    </div>
  );
}
