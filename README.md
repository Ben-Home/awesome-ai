<div align="center">

# Awesome AI [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

**A curated, hand-checked list of AI tools, MCP servers, agent skills and open models.**
574 entries in 15 categories, 550 with a copy-paste setup command.

[![Entries](https://img.shields.io/badge/entries-574-6366f1?style=flat-square)](#-contents)
[![Setup commands](https://img.shields.io/badge/setup%20commands-550-0ea5e9?style=flat-square)](SECURITY.md)
[![MCP server](https://img.shields.io/badge/MCP-server-84cc16?style=flat-square)](#-use-this-list-from-your-ai)
[![Updated twice a week](https://img.shields.io/github/last-commit/YusufStar/awesome-ai?style=flat-square&label=updated)](CHANGELOG.md)
[![Stars](https://img.shields.io/github/stars/YusufStar/awesome-ai?style=flat-square&color=f59e0b)](https://github.com/YusufStar/awesome-ai)
[![Sponsors](https://img.shields.io/github/sponsors/YusufStar?style=flat-square&color=ea4aaa&label=sponsors)](https://github.com/sponsors/YusufStar)
[![License: CC0](https://img.shields.io/badge/license-CC0-64748b?style=flat-square)](LICENSE)
[![mcptry](https://mcptry.com/badge/io.github.YusufStar/awesome-ai)](https://mcptry.com/servers/io.github.YusufStar/awesome-ai)

[🌐 **Browse the website**](https://awesome-ai.yusufstar.com) · [🔌 Connect your AI](#-use-this-list-from-your-ai) · [📰 Changelog](CHANGELOG.md) · [🤝 Contribute](CONTRIBUTING.md) · [💖 Sponsor](https://github.com/sponsors/YusufStar)

<sub>Last updated: 2026-12-16 · Every link checked by hand and by a weekly link checker.</sub>

</div>

## 🔌 Use this list from your AI

This list is also an MCP server. Add it once, and your agent can search the list and get the exact setup command for any MCP server, skill or tool on it.

**Claude Code**

```bash
claude mcp add --transport http awesome-ai https://awesome-ai.yusufstar.com/mcp
```

**Codex**

```bash
codex mcp add awesome-ai --url https://awesome-ai.yusufstar.com/mcp
```

**VS Code**

```bash
code --add-mcp '{"name":"awesome-ai","type":"http","url":"https://awesome-ai.yusufstar.com/mcp"}'
```

<details>
<summary><b>Cursor and other clients</b> (JSON config)</summary>

Cursor: add this to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project).

```json
{
  "mcpServers": {
    "awesome-ai": {
      "url": "https://awesome-ai.yusufstar.com/mcp"
    }
  }
}
```

Any other client that supports remote MCP servers: add the same address as a Streamable HTTP server. Most take this entry in their MCP config file:

```json
{
  "mcpServers": {
    "awesome-ai": {
      "type": "http",
      "url": "https://awesome-ai.yusufstar.com/mcp"
    }
  }
}
```

</details>

No account, no API key. One-click install links for VS Code and Cursor are on the [Connect page](https://awesome-ai.yusufstar.com/connect). The server is also on the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.YusufStar/awesome-ai) as `io.github.YusufStar/awesome-ai`, and on [Glama](https://glama.ai/mcp/connectors/io.github.YusufStar/awesome-ai), where you can browse its tools and test it online.

Then ask things like:

- "Find an MCP server for Postgres and set it up."
- "Which skills help with frontend design? Install the best one."
- "What open-source tools turn text into speech?"

The server is read-only: it returns commands, and your agent shows them to you before running anything. Every command it returns was first checked by a maintainer against the project's own docs ([how that works](SECURITY.md)).

## ✨ Why this list

- 🔄 **Fresh.** Reviewed twice a week. Dead projects, pivoted companies and archived repos are removed, not left to rot.
- ✂️ **Short.** The tools worth knowing in each category, most useful first. Not every AI startup that launched this month.
- 📋 **Ready to install.** Where a project documents a one-line install, it sits right under the entry, copied from the official docs.
- ⚖️ **License-aware.** Non-commercial models are tagged `NC`, so you know what you can use in a product.

### Legend

| Tag | Meaning |
|---|---|
| `OSS` | 🟢 Open source |
| `Free` | 🔵 Free to use, not open source |
| `Freemium` | 🟡 Free tier plus paid plans |
| `Paid` | 🟠 Paid only |
| `NC` | 🔴 Non-commercial license: not for use in a product |

> [!TIP]
> Read a command before you run it: these are copied from each project's own docs, and they run on your machine.

## 📑 Contents

<!-- CONTENTS:START -->
| | Category | Entries |
|:-:|---|--:|
| 💬 | [Chat Assistants](#chat-assistants) | 16 |
| 🔎 | [Search & Research](#search--research) | 7 |
| ✍️ | [Writing & Productivity](#writing--productivity) | 9 |
| 🧑‍💻 | [Coding Agents & IDEs](#coding-agents--ides) | 25 |
| 🔌 | [MCP Servers](#mcp-servers) | 154 |
| 🧩 | [Agent Skills & Plugins](#agent-skills--plugins) | 86 |
| 🤖 | [Agent Frameworks](#agent-frameworks) | 15 |
| 🧠 | [Open Models & Local AI](#open-models--local-ai) | 19 |
| 🛠️ | [LLM Developer Tools](#llm-developer-tools) | 20 |
| 🎨 | [Image Generation & Editing](#image-generation--editing) | 35 |
| 🎬 | [Video Generation & Editing](#video-generation--editing) | 17 |
| 🎧 | [Audio, Music & Voice](#audio-music--voice) | 30 |
| 🧊 | [3D & Animation](#3d--animation) | 35 |
| 🎮 | [Game Development](#game-development) | 81 |
| 📚 | [Learning & Community](#learning--community) | 25 |
<!-- CONTENTS:END -->

<!-- LIST:START -->

## 💬 <a name="chat-assistants"></a>Chat Assistants

General-purpose AI assistants, agent workspaces that turn a goal into finished work, and open-source chat interfaces you can self-host.

### Assistants

- [ChatGPT](https://chatgpt.com) - OpenAI's general-purpose assistant with web search, deep research, file analysis, image generation and agent mode. `Freemium`
- [Claude](https://claude.com) - Anthropic's assistant for writing, analysis and coding, with desktop/mobile apps and Microsoft 365, Google Workspace and Chrome integrations. `Freemium`
- [Gemini](https://gemini.google.com) - Google's assistant integrated with Search, Gmail, Docs and the rest of Google Workspace. `Freemium`
- [Grok](https://grok.com) - xAI's assistant with real-time answers drawn from the web and X, plus image generation. `Freemium`
- [Microsoft Copilot](https://copilot.com) - Microsoft's consumer AI assistant available on the web, Windows and mobile. `Freemium`
- [Mistral Vibe](https://chat.mistral.ai) - Mistral AI's assistant (formerly Le Chat) for chat, research and coding, from a European provider. `Freemium`
- [DeepSeek](https://chat.deepseek.com) - Chat interface for DeepSeek's open-weight models, including a reasoning mode. `Free`
- [Meta AI](https://www.meta.ai) - Meta's assistant available on the web and inside WhatsApp, Instagram and Messenger. `Free`

### AI Agents & Workspaces

- [Genspark](https://www.genspark.ai) - All-in-one AI workspace that produces slides, docs, sheets, images and research with agents. `Freemium`
- [Orkas](https://github.com/Orkas-AI/Orkas) - Open-source, local-first desktop workspace that coordinates specialist agents to produce reports, editable presentations and other project deliverables. `OSS`

### Open-Source Chat UIs

- [Open WebUI](https://github.com/open-webui/open-webui) - Self-hosted ChatGPT-style interface for Ollama and OpenAI-compatible APIs, with RAG, tools and multi-user support. `OSS`
  - pip: `pip install open-webui`
  - Docker: `docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main`
- [LobeHub](https://github.com/lobehub/lobehub) - Polished multi-provider chat and agent workspace (formerly LobeChat) with plugins, knowledge bases and self-hosting. `OSS`
- [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) - All-in-one desktop and Docker app for chatting with your documents using local or cloud models, with agents. `OSS`
- [Cherry Studio](https://github.com/CherryHQ/cherry-studio) - Desktop client that unifies many LLM providers, assistants and knowledge bases in one app. `OSS`
- [LibreChat](https://github.com/LibreChat-AI/LibreChat) - Self-hosted ChatGPT clone supporting many providers, agents, MCP and multi-user auth. `OSS`
- [Jan](https://github.com/janhq/jan) - Offline-first desktop app for running and chatting with local LLMs, with optional cloud providers. `OSS`
  - Linux: `flatpak install flathub ai.jan.Jan`

**[⬆ back to top](#-contents)**

## 🔎 <a name="search--research"></a>Search & Research

AI search engines and deep-research tools that cite their sources.

### AI Search & Deep Research

- [Perplexity](https://www.perplexity.ai) - AI answer engine that searches the web in real time and responds with cited sources. `Freemium`
- [Kagi](https://kagi.com) - Ad-free paid search engine with a built-in multi-model AI Assistant and quick answers. `Paid`
- [Gemini Notebook](https://notebooklm.google) - Google's source-grounded research notebook (formerly NotebookLM) that analyzes your uploads and generates summaries and audio overviews. `Freemium`
- [Elicit](https://elicit.com) - AI research assistant that searches, screens and extracts data from scientific papers. `Freemium`
- [Consensus](https://consensus.app) - AI academic search engine that answers questions from peer-reviewed literature. `Freemium`
- [Vane](https://github.com/ItzCrazyKns/Vane) - Self-hosted, privacy-focused AI answer engine (formerly Perplexica) with cited sources and local model support. `OSS`
- [GPT Researcher](https://github.com/assafelovic/gpt-researcher) - Autonomous agent that researches a topic across the web and local docs and writes a cited report. `OSS`

**[⬆ back to top](#-contents)**

## ✍️ <a name="writing--productivity"></a>Writing & Productivity

AI for writing, meetings, notes, presentations and translation.

### Writing, Docs & Presentations

- [Grammarly](https://www.grammarly.com) - Writing assistant (now part of Superhuman) for grammar, tone and AI text generation that works across apps and websites. `Freemium`
- [Notion AI](https://www.notion.com/product/ai) - AI search, writing, analysis and agents built into the Notion workspace. `Paid`
- [Gamma](https://gamma.app) - Generates presentations, documents and web pages from a text prompt. `Freemium`

### Meetings, Notes & Transcription

- [Granola](https://www.granola.ai) - AI notepad that combines your rough meeting notes with the transcript to produce clean notes, without a bot joining the call. `Freemium`
- [Otter](https://otter.ai) - Meeting agent that records, transcribes and summarizes meetings in real time. `Freemium`
- [Fireflies.ai](https://fireflies.ai) - Meeting assistant that records, transcribes and summarizes calls across Zoom, Meet and Teams. `Freemium`
- [Meetily](https://github.com/Zackriya-Solutions/meetily) - Privacy-first, self-hosted meeting assistant with local transcription and summarization. `OSS`
- [MacWhisper](https://www.macwhisper.com) - Mac app that transcribes audio, video and meetings locally using Whisper and other models. `Freemium`

### Translation

- [DeepL](https://www.deepl.com/en/translator) - High-quality text and document translator, with DeepL Write for rewriting and polishing text. `Freemium`

**[⬆ back to top](#-contents)**

## 🧑‍💻 <a name="coding-agents--ides"></a>Coding Agents & IDEs

AI coding agents, editors and app builders that write, run and review code.

### Coding Agents

- [Claude Code](https://code.claude.com/docs/en/overview) - Anthropic's agentic coding tool for the terminal, IDEs, desktop and web that reads, edits and runs code across a repo. `Paid`
  - macOS/Linux: `curl -fsSL https://claude.ai/install.sh | bash`
  - Windows: `irm https://claude.ai/install.ps1 | iex`
- [OpenAI Codex](https://github.com/openai/codex) - OpenAI's coding agent, available as an open-source CLI and as a cloud agent in ChatGPT and IDEs. `OSS`
  - macOS/Linux: `curl -fsSL https://chatgpt.com/codex/install.sh | sh`
  - Windows: `powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"`
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) - Google's open-source terminal agent that brings Gemini models to coding and shell tasks; since June 2026 it is offered through enterprise Gemini Code Assist. `OSS`
  - npm: `npm install -g @google/gemini-cli`
  - Homebrew: `brew install gemini-cli`
- [OpenCode](https://github.com/anomalyco/opencode) - Open-source terminal coding agent that works with many model providers (repo moved from sst/opencode). `OSS`
  - macOS/Linux: `curl -fsSL https://opencode.ai/v2/install | bash`
  - npm: `npm i -g @opencode/cli@latest`
- [OpenHands](https://github.com/OpenHands/OpenHands) - Open-source platform for running autonomous coding agents locally or in the cloud (formerly All-Hands-AI/OpenHands). `OSS`
  - npm: `npm install -g @openhands/agent-canvas`
- [goose](https://github.com/aaif-goose/goose) - Extensible open-source on-machine agent for coding and automation, built around MCP (moved from block/goose). `OSS`
  - macOS/Linux: `curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | bash`
  - Homebrew: `brew install block-goose-cli`
- [Aider](https://github.com/Aider-AI/aider) - Terminal pair-programming tool that edits code in your local git repo with any LLM. `OSS`
  - macOS/Linux: `curl -LsSf https://aider.chat/install.sh | sh`
  - Windows: `powershell -ExecutionPolicy ByPass -c "irm https://aider.chat/install.ps1 | iex"`
- [Jules](https://jules.google) - Google's asynchronous coding agent that works on GitHub repos and opens pull requests. `Freemium`
  - npm: `npm install -g @google/jules`
- [Devin](https://devin.ai) - Cognition's autonomous cloud software-engineering agent. `Paid`
  - macOS/Linux: `curl -fsSL https://cli.devin.ai/install.sh | bash`
  - Windows: `irm https://static.devin.ai/cli/setup.ps1 | iex`

### AI IDEs & Editor Extensions

- [Cursor](https://cursor.com) - AI-first code editor with agent mode, tab completion and cloud agents (acquired by SpaceX in 2026 and being rebranded as Grok Build). `Freemium`
- [GitHub Copilot](https://github.com/features/copilot) - GitHub's AI assistant across editors, CLI and github.com, including an agent that works from issues to PRs. `Freemium`
  - macOS/Linux: `curl -fsSL https://gh.io/copilot-install | bash`
  - Windows: `winget install GitHub.Copilot`
- [Devin Desktop](https://devin.ai/desktop) - Cognition's agent IDE and command center, formerly Windsurf (renamed June 2026). `Freemium`
- [Google Antigravity](https://antigravity.google) - Google's Gemini-powered agent platform, shipped as a desktop app, IDE, CLI and Python SDK. `Free`
  - macOS/Linux: `curl -fsSL https://antigravity.google/cli/install.sh | bash`
  - Windows: `irm https://antigravity.google/cli/install.ps1 | iex`
- [Kiro](https://kiro.dev) - Spec-driven agentic IDE and CLI that plans, builds and verifies work. `Freemium`
  - macOS/Linux: `curl -fsSL https://cli.kiro.dev/install | bash`
  - Windows: `irm 'https://cli.kiro.dev/install.ps1' | iex`
- [Zed](https://github.com/zed-industries/zed) - High-performance open-source editor with built-in agent panel and support for external agents. `OSS`
  - Linux: `curl -f https://zed.dev/install.sh | sh`
  - macOS: `brew install --cask zed`
- [Cline](https://github.com/cline/cline) - Open-source autonomous coding agent for VS Code and the terminal, with Plan/Act modes and MCP support. `OSS`
  - npm: `npm i -g cline`
- [Kilo Code](https://github.com/Kilo-Org/kilocode) - Open-source coding agent for VS Code, JetBrains, CLI and cloud with 500+ models. `OSS`
  - npm: `npm install -g @kilocode/cli`
  - macOS/Linux: `curl -fsSL https://kilo.ai/cli/install | bash`

### App Builders

- [v0](https://v0.app) - Vercel's AI builder that turns prompts into full-stack Next.js apps and UI. `Freemium`
- [Lovable](https://lovable.dev) - Prompt-to-app builder that generates and hosts full-stack web apps. `Freemium`
- [Bolt](https://bolt.new) - In-browser AI builder for websites, apps and prototypes. `Freemium`
- [Replit](https://replit.com) - Cloud IDE whose Agent builds, runs and deploys apps from natural language. `Freemium`

### Code Review

- [CodeRabbit](https://www.coderabbit.ai) - AI pull-request reviewer with line-by-line comments, PR triage and security checks. `Freemium`
  - macOS/Linux: `curl -fsSL https://cli.coderabbit.ai/install.sh | sh`
  - Windows: `irm https://cli.coderabbit.ai/install.ps1 | iex`
- [Greptile](https://www.greptile.com) - AI code reviewer that indexes the whole codebase for context-aware PR reviews. `Freemium`
- [Cursor Bugbot](https://cursor.com/bugbot) - Cursor's PR review agent focused on catching logic bugs and security issues. `Paid`
- [PR-Agent](https://github.com/The-PR-Agent/pr-agent) - Open-source AI PR reviewer for GitHub, GitLab and Bitbucket (moved from qodo-ai/pr-agent). `OSS`
  - pip: `pip install "pr-agent[github]"`

**[⬆ back to top](#-contents)**

## 🔌 <a name="mcp-servers"></a>MCP Servers

Model Context Protocol servers that connect AI agents to browsers, code hosts, databases, clouds and apps. Engine servers for Unity, Unreal, Godot and Blender are under [Game Development](#game-development).

### Protocol & Registries

- [Model Context Protocol](https://modelcontextprotocol.io) - Official site and specification for the open protocol that connects AI apps to tools and data. `OSS`
- [MCP Reference Servers](https://github.com/modelcontextprotocol/servers) - Reference server implementations maintained by the MCP steering group (Everything, Fetch, Filesystem, Git, Memory, Sequential Thinking, Time). `OSS`
- [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) - Large community-curated list of MCP servers by category. `OSS`
- [MCP Registry](https://registry.modelcontextprotocol.io) - Official community registry and API for discovering published MCP servers. `OSS`
- [GitHub MCP Registry](https://github.com/mcp) - GitHub's directory that centralizes MCP servers for discovery and integration. `Free`

### Browser & Web

- [Playwright MCP](https://github.com/microsoft/playwright-mcp) - Microsoft's server that lets agents drive a browser through structured accessibility snapshots instead of screenshots. `OSS`
  - Claude Code: `claude mcp add playwright npx @playwright/mcp@latest`
  - npx: `npx @playwright/mcp@latest`
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) - Lets coding agents control and inspect a live Chrome browser for debugging, network and performance analysis. `OSS`
  - Claude Code: `claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest`
- [Firecrawl MCP](https://github.com/firecrawl/firecrawl-mcp-server) - Web search, scraping and page extraction through the Firecrawl API. `OSS`
  - Claude Code: `claude mcp add --web firecrawl https://mcp.firecrawl.dev/v2/mcp-search`
  - npx: `env FIRECRAWL_API_KEY=fc-YOUR_API_KEY npx -y firecrawl-mcp@latest`
- [Fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch) - Reference server that fetches web pages and converts HTML to markdown for LLM use. `OSS`
  - pip: `pip install mcp-server-fetch`
- [Browser MCP](https://github.com/BrowserMCP/mcp) - Lets AI apps use your own Chrome profile and signed-in sites through a local server and a browser extension. `OSS`
  - npx: `npx @browsermcp/mcp@latest`
- [Exa MCP Server](https://github.com/exa-labs/exa-mcp-server) - Connects agents to Exa for web search, content fetching and multi-step research. `OSS`
  - Claude Code: `claude plugin install exa@claude-plugins-official`
- [Perplexity MCP Server](https://github.com/perplexityai/modelcontextprotocol) - Official server for the Perplexity API with real-time web search, reasoning and research tools. `OSS`
  - Claude Code: `claude mcp add --transport http perplexity https://api.perplexity.ai/mcp --header "Authorization: Bearer YOUR_API_KEY"`
  - npx: `claude mcp add perplexity --env PERPLEXITY_API_KEY="your_key_here" -- npx -y @perplexity-ai/mcp-server`
- [Tavily MCP](https://github.com/tavily-ai/tavily-mcp) - Web search, extract, map, crawl and research tools backed by the Tavily API. `OSS`
  - Claude Code: `claude mcp add --transport http tavily https://mcp.tavily.com/mcp`
  - npx: `npx -y tavily-mcp@latest`
- [Lightpanda](https://github.com/lightpanda-io/browser) - Headless browser written in Zig for agents and automation, with a built-in MCP server alongside CDP and a page fetch mode. `OSS`
  - Homebrew: `brew install lightpanda-io/browser/lightpanda`
- [Brave Search MCP Server](https://github.com/brave/brave-search-mcp-server) - Brave's official server for web, news, image, video and local search and grounded answers. `OSS`
- [Apify MCP Server](https://github.com/apify/apify-mcp-server) - Apify's official server that lets agents find and run thousands of ready-made scrapers and automation Actors from Apify Store. `OSS`
  - Claude Code: `claude mcp add apify "https://mcp.apify.com" -t http`
  - npx: `npx @apify/actors-mcp-server`
- [Bright Data MCP](https://github.com/brightdata/brightdata-mcp) - Bright Data's official server for web search, page scraping, pre-built scrapers and remote browser automation. `OSS`
  - Claude Code: `claude mcp add --transport http brightdata "https://mcp.brightdata.com/mcp?token=YOUR_API_TOKEN"`
  - npx: `npx @brightdata/mcp`
- [SearXNG MCP Server](https://github.com/ihor-sokoliuk/mcp-searxng) - Web search and URL reading for AI clients through a SearXNG instance you run or trust, with no search API key. `OSS`
  - npm: `npm install -g mcp-searxng`
  - Docker: `docker pull isokoliuk/mcp-searxng:latest`
- [Browserless MCP Server](https://docs.browserless.io/ai-integrations/mcp) - Browserless's hosted server for scraping, searching, mapping and crawling sites, exporting pages and running browser agents in cloud browsers that handle anti-bot measures. `Freemium`
  - Codex: `codex mcp add browserless --url https://mcp.browserless.io/mcp`
- [Social Fetch MCP](https://www.socialfetch.dev/docs/integrations/mcp) - Social Fetch's hosted server for public profiles, posts, comments, transcripts and search results from TikTok, Instagram, YouTube, X, Reddit, LinkedIn and other platforms. `Freemium`
  - Claude Code: `claude mcp add --transport http socialfetch https://api.socialfetch.dev/mcp`

### Developer Tools & Git

- [GitHub MCP Server](https://github.com/github/github-mcp-server) - GitHub's official server for repositories, issues, pull requests, Actions and code security. `OSS`
  - Claude Code: `claude mcp add-json github '{"type":"http","url":"https://api.githubcopilot.com/mcp","headers":{"Authorization":"Bearer YOUR_GITHUB_PAT"}}'`
  - Docker: `claude mcp add github -e GITHUB_PERSONAL_ACCESS_TOKEN=YOUR_GITHUB_PAT -- docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server`
- [Context7](https://github.com/upstash/context7) - Feeds agents up-to-date, version-specific library documentation and code examples. `OSS`
  - Claude Code: `claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY`
  - npx: `npx ctx7 setup`
- [Serena](https://github.com/oraios/serena) - Symbol-level code retrieval, editing and refactoring tools for coding agents, backed by language servers. `OSS`
  - uv: `uv tool install -p 3.13 serena-agent`
  - Claude Code: `claude mcp add --scope user serena -- serena start-mcp-server --context claude-code --project-from-cwd`
- [Filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) - Reference server for file operations restricted to allowed directories. `OSS`
- [Memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) - Reference server that keeps persistent memory in a local knowledge graph. `OSS`
  - npx: `npx -y @modelcontextprotocol/server-memory`
- [Sequential Thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking) - Reference server offering a tool for step-by-step, revisable problem solving. `OSS`
- [Git](https://github.com/modelcontextprotocol/servers/tree/main/src/git) - Reference server with tools to read, search and manipulate Git repositories. `OSS`
  - uvx: `uvx mcp-server-git`
- [Sentry MCP](https://mcp.sentry.dev) - Sentry's hosted server for searching errors, triaging issues and analyzing traces from a coding agent. `Freemium`
  - Claude Code: `claude mcp add --transport http sentry https://mcp.sentry.dev/mcp`
- [Linear MCP](https://linear.app/docs/mcp) - Linear's hosted server that gives AI models and agents access to Linear issues, projects and comments. `Freemium`
  - Claude Code: `claude mcp add --transport http linear-server https://mcp.linear.app/mcp`
- [GitLab MCP Server](https://docs.gitlab.com/user/model_context_protocol/mcp_server/) - Built-in GitLab server that lets AI tools work with projects, issues, merge requests and pipelines. `Freemium`
  - Claude Code: `claude mcp add -s user --transport http GitLab https://<gitlab.example.com>/api/v4/mcp`
- [Expo MCP Server](https://docs.expo.dev/eas/ai/mcp/) - Expo's hosted server for Expo and React Native projects; with the expo-mcp package in the app it also takes simulator screenshots, taps views by testID and reads app logs. `Freemium`
  - Claude Code: `claude mcp add --transport http expo https://mcp.expo.dev/mcp`
- [Maestro MCP](https://docs.maestro.dev/get-started/maestro-mcp) - Server built into the Maestro CLI that lets coding agents inspect screens and write, run and debug end-to-end UI tests for mobile and web apps. `OSS`
  - Claude Code: `claude mcp add maestro -- maestro mcp`
  - Codex: `codex mcp add maestro -- maestro mcp`
- [Mobile MCP](https://github.com/mobile-next/mobile-mcp) - Lets agents drive iOS and Android simulators, emulators and real devices through accessibility snapshots or screenshots, for testing apps from a coding agent. `OSS`
  - Claude Code: `claude mcp add mobile-mcp -- npx -y @mobilenext/mobile-mcp@latest`
- [Lingo.dev MCP](https://lingo.dev/en/docs/mcp/setup) - Lingo.dev's hosted server that lets a coding agent create and tune a localization engine with glossary terms and rules; its open-source CLI translates i18n files from a terminal or CI. `Freemium`
  - Claude Code: `claude mcp add lingo --transport http https://mcp.lingo.dev/mcp --scope user`
- [Crowdin MCP Server](https://support.crowdin.com/developer/crowdin-mcp-server/) - Crowdin's hosted server that gives AI agents access to Crowdin projects and the localization workflow through the Crowdin API, with OAuth sign-in. `Freemium`
  - Claude Code: `claude mcp add --transport http crowdin https://mcp.crowdin.com/v2/mcp`
- [iOS Simulator MCP](https://github.com/joshuayoes/ios-simulator-mcp) - Lets agents inspect and control iOS simulators: tap, type, swipe, take screenshots, record video and manage apps. `OSS`
  - Claude Code: `claude mcp add ios-simulator npx ios-simulator-mcp`
- [agent-device](https://github.com/callstack/agent-device) - Callstack's CLI and MCP server for agents to inspect, control and verify apps on mobile, TV, web and desktop devices. `OSS`
  - npm: `npm install -g agent-device@latest`
  - Claude Code: `claude mcp add --transport stdio --scope user agent-device -- agent-device mcp`
- [Storybook MCP](https://storybook.js.org/docs/ai/reference/mcp-server) - Storybook's official addon that lets agents look up components, write and test stories, and create UI reviews. `OSS`
  - npx: `npx storybook add @storybook/addon-mcp`
- [PostHog MCP](https://posthog.com/docs/model-context-protocol) - PostHog's official hosted server for analytics queries, feature flags, experiments, error tracking and surveys. `Freemium`
  - Claude Code: `claude mcp add --transport http posthog https://mcp.posthog.com/mcp -s user`
  - Codex: `codex mcp add posthog --url https://mcp.posthog.com/mcp`
  - npx: `npx @posthog/wizard mcp add`
- [Semgrep Guardian](https://docs.semgrep.dev/semgrep-guardian/overview) - Semgrep's official MCP server, hooks and skills that security-scan code written by coding agents. `Freemium`
  - Claude Code: `claude plugin install semgrep@claude-plugins-official`
  - Docker: `docker run -i --rm semgrep/semgrep semgrep mcp -t stdio`
- [Next.js DevTools MCP](https://github.com/vercel/next-devtools-mcp) - Vercel's official server that connects coding agents to running Next.js 16+ dev servers for live errors, routes and logs. `OSS`
  - Claude Code: `claude mcp add next-devtools npx next-devtools-mcp@latest`
  - Codex: `codex mcp add next-devtools -- npx next-devtools-mcp@latest`
  - npx: `npx add-mcp next-devtools-mcp@latest`
- [Desktop Commander MCP](https://github.com/wonderwhy-er/DesktopCommanderMCP) - Server that gives AI clients terminal control, process management, file search and diff-based edits. `OSS`
  - Claude Code: `claude mcp add --scope user desktop-commander -- npx -y @wonderwhy-er/desktop-commander@latest`
  - Codex: `codex mcp add desktop-commander -- npx -y @wonderwhy-er/desktop-commander@latest`
  - npx: `npx @wonderwhy-er/desktop-commander@latest setup`
- [Task Master](https://github.com/eyaltoledano/claude-task-master) - MCP server and CLI that turns a product requirements document into dependency-aware tasks that coding agents work through. `Free`
  - Claude Code: `claude mcp add taskmaster-ai -- npx -y task-master-ai`
  - npm: `npm install -g task-master-ai`
- [Codebase Memory MCP](https://github.com/DeusData/codebase-memory-mcp) - Local server that indexes code, docs and infrastructure into a persistent knowledge graph for agents. `OSS`
- [GhidraMCP](https://github.com/LaurieWired/GhidraMCP) - Ghidra plugin and MCP server that let AI clients decompile, analyze and annotate binaries for reverse engineering. `OSS`
  - Claude Code: `claude mcp add ghidra -- uvx --from git+https://github.com/LaurieWired/GhidraMCP ghidra-mcp --ghidra-server http://127.0.0.1:8080/`
  - pip: `pip install git+https://github.com/LaurieWired/GhidraMCP`
- [Octocode](https://github.com/bgauryy/octocode) - MCP server and CLI for code research across GitHub and local code, with PR history, package lookups and LSP navigation. `OSS`
  - npx: `npx -y octocode-mcp install --enable-local true`
- [SafeDep MCP](https://docs.safedep.io/ai-security/mcp-server) - SafeDep's hosted server that lets coding agents check packages for malware before installing them. `Freemium`
  - npx: `npx @safedep/cli setup mcp install`
- [MCP-NixOS](https://github.com/utensils/mcp-nixos) - Server that gives AI clients current data on NixOS packages and options, Home Manager, nix-darwin, flakes and Nix docs. `OSS`
  - Claude Code: `claude mcp add nixos -- uvx mcp-nixos`
  - Codex: `codex mcp add nixos -- uvx mcp-nixos`
  - uvx: `uvx mcp-nixos`
- [Docker Hub MCP Server](https://github.com/docker/hub-mcp) - Docker's official server for searching Docker Hub images and managing repositories and tags. `OSS`
- [Opik MCP Server](https://github.com/comet-ml/opik-mcp) - Comet's official server for reading Opik LLM traces, logging scores and managing prompts from coding agents. `OSS`
  - Claude Code: `claude mcp add --scope user --transport http opik-mcp https://www.comet.com/opik/api/v1/mcp`
  - Codex: `codex mcp add opik-mcp --url https://www.comet.com/opik/api/v1/mcp`
  - uvx: `uvx opik@latest mcp configure`
- [Postman MCP Server](https://github.com/postmanlabs/postman-mcp-server) - Postman's official server that connects agents to Postman workspaces, collections, specs and environments. `Freemium`
  - Claude Code: `claude mcp add --transport http postman https://mcp.postman.com/minimal`
  - Codex: `codex mcp add postman --url https://mcp.postman.com/minimal`
  - npx: `npx @postman/postman-mcp-server`
- [Xcode MCP](https://developer.apple.com/documentation/xcode/giving-external-agents-access-to-xcode) - Apple's built-in Xcode server that lets external coding agents work on the open project and build it. `Free`
  - Claude Code: `claude mcp add --transport stdio xcode -- xcrun mcpbridge`
  - Codex: `codex mcp add xcode -- xcrun mcpbridge`
- [Stripe MCP](https://docs.stripe.com/mcp) - Stripe's official hosted server for calling the Stripe API, searching Stripe docs and querying billing analytics from an agent. `Free`
  - Claude Code: `claude mcp add --transport http stripe https://mcp.stripe.com/`
  - Codex: `codex mcp add stripe --url https://mcp.stripe.com`
- [Shopify Dev MCP](https://shopify.dev/docs/api/ai-toolkit) - Shopify's official local server for searching Shopify docs and API schemas and validating GraphQL, Liquid and extension code. `Free`
  - Claude Code: `claude mcp add --transport stdio shopify-dev-mcp -- npx -y @shopify/dev-mcp@latest`
  - Claude Code: `claude plugin install shopify-ai-toolkit@claude-plugins-official`
  - Codex: `codex plugin add shopify@openai-curated`
- [Square MCP](https://developer.squareup.com/docs/mcp) - Square's official server for the Square API, hosted with OAuth sign-in or run locally with an access token. `OSS`
  - npx: `npx mcp-remote https://mcp.squareup.com/mcp`
  - npx: `npx square-mcp-server start`
- [Twilio Docs MCP](https://www.twilio.com/docs/ai/mcp) - Twilio's official hosted, read-only server for searching Twilio, SendGrid and Segment API docs and retrieving endpoint schemas. `Free`
  - Claude Code: `claude mcp add --transport http twilio-docs https://mcp.twilio.com/docs`
  - Codex: `codex mcp add twilio-docs --url https://mcp.twilio.com/docs`
- [Auth0 MCP](https://auth0.com/docs/get-started/auth0-mcp-server/configure-auth0-mcp) - Auth0's official server for managing apps, APIs, Actions, logs, users and roles in an Auth0 tenant. `Freemium`
  - Claude Code: `claude mcp add --transport http -s user auth0-management https://mcp.auth0.com/mcp/management`
  - npx: `npx @auth0/auth0-mcp-server init --client claude-code`
- [Buildkite MCP Server](https://buildkite.com/docs/apis/mcp-server) - Buildkite's open-source server, hosted or local, for reading pipelines, builds, job logs and test results and retrying failed jobs from an agent. `Freemium`
  - Claude Code: `claude mcp add --transport http buildkite https://mcp.buildkite.com/mcp`
- [GitKraken MCP Server](https://help.gitkraken.com/mcp/mcp-getting-started/) - GitKraken's local server for git operations, issues and pull requests across GitHub, GitLab, Jira and Azure DevOps, shipped with GitLens and the GitKraken CLI. `Freemium`
  - Claude Code: `claude mcp add -t stdio gitkraken gk mcp`
  - Homebrew: `brew install gitkraken-cli`
- [GrowthBook MCP](https://github.com/growthbook/growthbook-mcp) - GrowthBook's server for creating and managing feature flags and experiments, with bundled GrowthBook skills and read and write passthrough to its API. `OSS`
  - npx: `npx @growthbook/mcp`
- [Optuna MCP](https://github.com/optuna/optuna-mcp) - The Optuna project's server that lets an agent run hyperparameter optimization studies, add trials, plot results and open the Optuna Dashboard. `OSS`

### Databases & Data

- [MCP Toolbox for Databases](https://github.com/googleapis/mcp-toolbox) - Google's open-source MCP server that connects agents and IDEs to databases with prebuilt or custom tools. `OSS`
  - npx: `npx @toolbox-sdk/server --config tools.yaml`
- [DBHub](https://github.com/bytebase/dbhub) - One database server for Postgres, MySQL, SQL Server, Oracle, MariaDB, SQLite and ClickHouse from Bytebase. `OSS`
  - npx: `npx @bytebase/dbhub@latest --transport http --port 8080 --dsn "postgres://user:password@localhost:5432/dbname?sslmode=disable"`
- [Postgres MCP Pro](https://github.com/crystaldba/postgres-mcp) - Postgres server with index tuning, explain plans, health checks and safe SQL execution. `OSS`
  - pipx: `pipx install postgres-mcp`
- [Supabase MCP](https://github.com/supabase/mcp) - Connects AI assistants to Supabase projects for tables, queries, logs and configuration. `OSS`
  - Claude Code: `claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp?features=docs%2Caccount%2Cdatabase%2Cdebugging%2Cdevelopment%2Cfunctions%2Cbranching%2Cfeedback%2Cnotebooks"`
- [Qdrant MCP Server](https://github.com/qdrant/mcp-server-qdrant) - Official server that stores and retrieves memories in the Qdrant vector search engine. `OSS`
- [MongoDB MCP Server](https://github.com/mongodb-js/mongodb-mcp-server) - Official server for MongoDB databases and MongoDB Atlas. `OSS`
  - npx: `npx -y mongodb-mcp-server@latest setup`
- [Redis MCP Server](https://github.com/redis/mcp-redis) - Official natural-language interface for managing and searching data in Redis. `OSS`
  - uvx: `uvx --from git+https://github.com/redis/mcp-redis.git redis-mcp-server --url redis://localhost:6379/0`
- [DuckDB / MotherDuck MCP Server](https://github.com/motherduckdb/mcp-server-motherduck) - SQL analytics over local DuckDB files, in-memory databases or MotherDuck. `OSS`
  - Claude Code: `claude mcp add --scope user duckdb --transport stdio -- uvx mcp-server-motherduck --db-path :memory: --read-write --allow-switch-databases`
- [Convex MCP](https://docs.convex.dev/ai/convex-mcp-server) - Convex's official server, built into its CLI, for reading tables, running functions and checking logs. `OSS`
  - npx: `npx -y convex@latest mcp start`
  - Claude Code: `claude plugin marketplace add convex/convex-backend-skill`
  - Claude Code: `claude plugin install convex@convex`
- [dbt MCP](https://github.com/dbt-labs/dbt-mcp) - dbt Labs' official server that gives agents dbt project context, lineage, Semantic Layer queries and dbt commands. `OSS`
  - uvx: `uvx dbt-mcp`
- [Vizro MCP](https://vizro.readthedocs.io/projects/vizro-mcp/) - McKinsey's MCP server that helps an LLM build Vizro dashboards and charts from local or remote data. `OSS`
- [BigQuery MCP Server](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp) - Google's official remote server for listing BigQuery datasets and tables, reading metadata and running SQL. `Freemium`
- [ClickHouse MCP Server](https://github.com/ClickHouse/mcp-clickhouse) - ClickHouse's official server for listing databases and tables and running read-only SQL on ClickHouse or embedded chDB. `OSS`
  - pip: `python3 -m pip install mcp-clickhouse`
- [Elastic Agent Builder MCP Server](https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server) - Elastic's official MCP endpoint, built into Kibana, that exposes Agent Builder tools such as ES|QL search to external agents. `Paid`
- [Neon MCP Server](https://neon.com/docs/ai/neon-mcp-server) - Neon's official hosted server for managing Neon Postgres projects and branches and running SQL. `Freemium`
  - Claude Code: `claude mcp add --transport http neon https://mcp.neon.tech/mcp`
  - npx: `npx neon@latest mcp`
- [Pinecone Developer MCP Server](https://github.com/pinecone-io/pinecone-mcp) - Pinecone's official server for searching Pinecone docs and creating, upserting into and querying indexes from coding agents. `OSS`
  - Gemini CLI: `gemini extensions install https://github.com/pinecone-io/pinecone-mcp`
- [Prisma MCP Server](https://www.prisma.io/docs/ai/tools/mcp-server) - Prisma's official hosted server for Prisma Postgres databases, backups and Compute deployments. `Freemium`
  - Claude Code: `claude mcp add --transport http prisma https://mcp.prisma.io/mcp`
  - Codex: `codex plugin marketplace add prisma/codex-plugin`
- [Snowflake-managed MCP Server](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-mcp) - Snowflake's official hosted server that exposes Cortex Agents, Cortex Analyst, Cortex Search and SQL as tools. `Paid`
- [Jupyter MCP Server](https://github.com/datalayer/jupyter-mcp-server) - Datalayer's server that lets agents edit and run Jupyter notebook cells in real time. `OSS`
  - Claude Code: `claude mcp add datalayer --transport http https://mcp.datalayer.run/mcp`
- [AntV MCP Server Chart](https://github.com/antvis/mcp-server-chart) - AntV's server that turns data into 26+ chart types, from line and sankey charts to mind maps, flow diagrams and pivot tables. `OSS`
  - npm: `npm install -g @antv/mcp-server-chart`
- [Appwrite MCP Server](https://github.com/appwrite/mcp) - Appwrite's hosted server for databases, users, functions, teams and storage, with a no-account mode that spins up a temporary project. `OSS`
  - Claude Code: `claude mcp add --transport http appwrite https://mcp.appwrite.io/`
  - Claude Code: `claude mcp add appwrite-zero -- uvx mcp-server-appwrite`
- [Couchbase MCP Server](https://github.com/Couchbase-Ecosystem/mcp-server-couchbase) - Couchbase's server for querying and inspecting Capella or self-managed clusters, with SQL++ queries, schema inference, cluster health tools and a read-only mode. `OSS`
- [InfluxDB 3 MCP Server](https://github.com/influxdata/influxdb3_mcp_server) - InfluxData's server for InfluxDB 3 Core, Enterprise, Cloud, Dedicated and Clustered, exposing SQL queries, schema discovery, writes and health checks with tool profiles. `OSS`
- [Improvado MCP](https://improvado.io/docs-section-topic/improvado-mcp) - Improvado's hosted server that lets agents query and act on the advertising, analytics and CRM data connected to an Improvado workspace. `Freemium`

### Cloud & Infrastructure

- [AWS MCP Servers](https://github.com/awslabs/mcp) - AWS Labs suite of servers for the AWS API, documentation, pricing, infrastructure as code and more. `OSS`
  - Claude Code: `claude mcp add aws-api uvx awslabs.aws-api-mcp-server@latest`
- [Cloudflare MCP Servers](https://github.com/cloudflare/mcp-server-cloudflare) - Cloudflare's remote servers for its API, documentation, containers, browser rendering and other products. `OSS`
  - Claude Code: `claude mcp add --transport http cloudflare https://mcp.cloudflare.com/mcp`
- [Azure MCP Server](https://github.com/microsoft/mcp) - Microsoft's server that exposes Azure services to AI agents, built from the Microsoft MCP repository. `OSS`
  - npx: `npx -y @azure/mcp@latest server start`
- [Grafana MCP](https://github.com/grafana/mcp-grafana) - Grafana's server for access to a Grafana instance and its surrounding ecosystem. `OSS`
  - uvx: `uvx mcp-grafana`
  - Docker: `docker run --rm -i -e GRAFANA_URL=http://localhost:3000 -e GRAFANA_SERVICE_ACCOUNT_TOKEN=<your service account token> grafana/mcp-grafana -t stdio`
- [Vercel MCP](https://vercel.com/docs/mcp/vercel-mcp) - Vercel's hosted server for searching docs, managing projects and deployments and reading logs. `Freemium`
  - Claude Code: `claude mcp add --transport http vercel https://mcp.vercel.com`
  - npx: `npx -y add-mcp https://mcp.vercel.com -g`
- [Kubernetes MCP Server](https://github.com/Flux159/mcp-server-kubernetes) - Connects agents to a Kubernetes cluster through kubectl and Helm. `OSS`
  - Claude Code: `claude mcp add kubernetes -- npx mcp-server-kubernetes`
  - npx: `npx mcp-server-kubernetes`
- [Terraform MCP Server](https://github.com/hashicorp/terraform-mcp-server) - HashiCorp's server for the Terraform Registry and HCP Terraform workspaces. `OSS`
  - Claude Code: `claude mcp add terraform -s user -t stdio -- docker run -i --rm hashicorp/terraform-mcp-server`
- [Netdata MCP](https://learn.netdata.cloud/docs/netdata-ai/mcp) - Netdata's server, built into its Agent and hosted in Netdata Cloud, for querying metrics, alerts and logs. `OSS`
- [SSH MCP Server](https://github.com/tufantunc/ssh-mcp) - Server that gives agents SSH access to remote hosts with command classification, role-based policy, approvals and audit logs. `OSS`
  - Claude Code: `claude mcp add --transport stdio ssh-mcp -- ssh-mcp`
  - npm: `npm install -g ssh-mcp`
- [Kubernetes MCP Server (containers)](https://github.com/containers/kubernetes-mcp-server) - Go server for Kubernetes and OpenShift that calls the API directly, with optional Helm and Tekton tools. `OSS`
- [Datadog MCP Server](https://docs.datadoghq.com/mcp_server/) - Datadog's official hosted server for querying logs, metrics, traces, incidents and monitors from AI agents. `Paid`
  - Claude Code: `claude mcp add --transport http datadog https://mcp.datadoghq.com/v1/mcp`
- [DigitalOcean MCP Server](https://docs.digitalocean.com/reference/mcp/configure-mcp/) - DigitalOcean's official hosted servers for Droplets, App Platform, Kubernetes, databases and more. `Paid`
  - Claude Code: `claude mcp add --transport http digitalocean --scope user https://mcp.digitalocean.com/mcp`
  - Codex: `codex mcp add digitalocean --url https://mcp.digitalocean.com/mcp`
- [Dynatrace MCP Server](https://docs.dynatrace.com/docs/shortlink/dynatrace-mcp-server) - Dynatrace's official remote server for DQL queries, problems, vulnerabilities, logs and anomaly detection from AI agents. `Paid`
  - Claude Code: `claude plugin install dynatrace@claude-plugins-official`
- [Firebase MCP Server](https://firebase.google.com/docs/ai-assistance/mcp-server) - Firebase's official local server, part of the Firebase CLI, for projects, Auth, Firestore, rules and deploys. `Freemium`
  - Claude Code: `claude mcp add firebase -- npx -y firebase-tools@latest mcp`
  - Codex: `codex mcp add firebase -- npx -y firebase-tools@latest mcp`
- [Heroku MCP Server](https://github.com/heroku/heroku-mcp-server) - Heroku's official server for deploying and scaling apps, add-ons, logs and Postgres via the Heroku CLI. `Paid`
- [Honeycomb MCP](https://docs.honeycomb.io/integrations/mcp/) - Honeycomb's official hosted server for querying traces and events, running BubbleUp and managing boards, triggers and SLOs from AI agents. `Freemium`
  - Claude Code: `claude mcp add honeycomb --transport http https://mcp.honeycomb.io/mcp`
  - Claude Code: `claude plugin marketplace add honeycombio/agent-skill`
  - Claude Code: `claude plugin install honeycomb`
- [Netlify MCP Server](https://docs.netlify.com/build/build-with-ai/agent-setup-guides/agent-setup-overview/) - Netlify's official server for creating, deploying and managing Netlify projects and settings. `Freemium`
  - Claude Code: `claude mcp add --transport http netlify https://mcp.netlify.com/mcp`
  - Codex: `codex mcp add netlify --url https://mcp.netlify.com/mcp`
  - Claude Code: `claude mcp add netlify -- npx -y @netlify/mcp`
- [New Relic MCP Server](https://docs.newrelic.com/docs/agentic-ai/mcp/overview) - New Relic's official hosted server for NRQL queries, alerts, incidents, logs and deployment analysis from AI agents. `Paid`
  - Claude Code: `claude mcp add --transport http --scope user newrelic https://mcp.newrelic.com/mcp/`
  - Codex: `codex mcp add newrelic --url https://mcp.newrelic.com/mcp/`
- [PagerDuty MCP Server](https://docs.pagerduty.com/ai-automation/advance/pagerduty-mcp-server) - PagerDuty's official hosted server for managing incidents, services, schedules, on-call and event orchestration from AI agents. `Paid`
  - Claude Code: `claude mcp add --transport http pagerduty "https://mcp.pagerduty.com/mcp?tool_groups=full-tools,ai-agents"`
- [Pulumi MCP Server](https://www.pulumi.com/docs/ai/guides/set-up-mcp-server/) - Pulumi's official hosted server for querying stacks, searching resources and Registry schemas. `Freemium`
  - Claude Code: `claude mcp add --transport http pulumi https://mcp.ai.pulumi.com/mcp`
  - Codex: `codex mcp add pulumi --url https://mcp.ai.pulumi.com/mcp`
- [Railway MCP Server](https://docs.railway.com/ai/mcp-server) - Railway's official hosted server for projects, deploys, databases and automations on Railway. `Freemium`
  - Claude Code: `/plugin install railway@claude-plugins-official`
  - Codex: `codex plugin marketplace add railwayapp/railway-skills`
- [Globalping MCP Server](https://github.com/jsdelivr/globalping-mcp-server) - jsDelivr's hosted server for running ping, traceroute, DNS, MTR and HTTP tests from Globalping's worldwide probe network. `Free`
  - Claude Code: `claude mcp add --transport http globalping https://mcp.globalping.dev/mcp`
  - Codex: `codex mcp add globalping --url https://mcp.globalping.dev/mcp`
- [LocalStack MCP Server](https://github.com/localstack/localstack-mcp-server) - LocalStack's server that lets an agent run the local AWS, Azure and Snowflake emulators, deploy CDK, Terraform and SAM projects, analyze IAM denials and inject chaos faults. `Freemium`
  - npx: `npx -y @localstack/localstack-mcp-server init`
- [Rootly MCP Server](https://github.com/rootlyhq/rootly-mcp-server) - Rootly's hosted server for incidents, alerts, on-call schedules, workflows, status pages and AI SRE investigations, split into toolsets to save context. `Paid`
  - Claude Code: `claude mcp add --transport http rootly https://mcp.rootly.com/mcp`
- [VictoriaMetrics MCP Server](https://github.com/VictoriaMetrics/mcp-victoriametrics) - VictoriaMetrics' server for querying metrics, exploring labels and cardinality, testing alerting rules and searching embedded docs on a VictoriaMetrics instance. `OSS`
- [Panther MCP Server](https://github.com/panther-labs/mcp-panther) - Panther's server for its cloud SIEM, letting an agent write and tune detections, query security logs in the data lake and triage alerts. `Paid`

### Productivity & Knowledge

- [Notion MCP](https://developers.notion.com/docs/mcp) - Notion's hosted server for searching, reading and editing workspace pages. `Freemium`
  - Claude Code: `claude mcp add --transport http notion https://mcp.notion.com/mcp`
- [Atlassian MCP Server](https://github.com/atlassian/atlassian-mcp-server) - Official cloud-hosted server for Jira, Confluence, Jira Service Management, Bitbucket and Compass. `Freemium`
  - Claude Code: `claude mcp add --transport http atlassian https://mcp.atlassian.com/v2/mcp`
- [Google Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp) - Community server covering Gmail, Drive, Calendar, Docs, Sheets and other Workspace services. `OSS`
  - uvx: `uvx workspace-mcp --tool-tier core`
- [Slack MCP Server](https://docs.slack.dev/ai/slack-mcp-server/) - Slack's hosted server that lets approved apps search channels, send messages and perform other Slack actions. `Freemium`
- [Obsidian MCP](https://github.com/MarkusPfundstein/mcp-obsidian) - Community server that reads, searches and edits an Obsidian vault through the Local REST API plugin. `OSS`
- [Todoist MCP](https://github.com/todoist/todoist-mcp) - Official server that lets agents read and modify a Todoist account. `OSS`
  - Claude Code: `claude mcp add --transport http todoist https://ai.todoist.net/mcp`
- [MarkItDown MCP](https://github.com/microsoft/markitdown/tree/main/packages/markitdown-mcp) - Microsoft's server that converts PDFs, Office files, web pages and other URIs to Markdown. `OSS`
  - pip: `pip install markitdown-mcp`
- [Cognee](https://github.com/topoteretes/cognee) - Open-source memory engine that builds a knowledge graph from documents, code and conversations, with an MCP server for recall. `OSS`
  - Docker: `docker run -e TRANSPORT_MODE=http --env-file ./.env -p 8000:8000 --rm -it cognee/cognee-mcp:main`
  - Claude Code: `claude mcp add cognee-http -t http http://localhost:8000/mcp`
- [Basic Memory](https://github.com/basicmachines-co/basic-memory) - Local-first server that stores AI and human notes as linked Markdown files and serves them as a searchable knowledge graph. `OSS`
  - Claude Code: `claude mcp add basic-memory -- uvx basic-memory mcp`
  - uv: `uv tool install basic-memory`
- [Hindsight](https://github.com/hindsightai/hindsight) - Agent memory server whose built-in MCP endpoint lets agents retain, recall and reflect on long-term memories per memory bank. `OSS`
  - pip: `pip install hindsight-api`
  - npx: `npx @vectorize-io/hindsight-coding-agents install claude-code`
- [Excel MCP Server](https://github.com/haris-musa/excel-mcp-server) - Community server that edits Excel workbooks, including formulas, charts and PivotTables, without Excel installed. `OSS`
  - Claude Code: `claude mcp add excel --scope user -- uvx excel-mcp-server stdio --allow-dir /path/to/workbooks`
  - Codex: `codex mcp add excel -- uvx excel-mcp-server stdio --allow-dir /path/to/workbooks`
- [arXiv MCP Server](https://github.com/blazickjp/arxiv-mcp-server) - Local server for searching arXiv, reading papers section by section, exporting BibTeX and watching topics. `OSS`
  - Claude Code: `claude mcp add --transport stdio --scope user arxiv -- uvx arxiv-mcp-server`
  - Codex: `codex mcp add arxiv -- uvx arxiv-mcp-server`
  - uvx: `uvx arxiv-mcp-server`
- [Screenpipe](https://github.com/screenpipe/screenpipe) - Records screen and audio locally into a searchable history that AI clients can query over MCP. `Freemium` `NC`
  - Claude Code: `claude mcp add screenpipe -- npx -y screenpipe-mcp@latest`
  - npx: `npx screenpipe record`
  - npx: `npx screenpipe setup`
- [Asana MCP Server](https://developers.asana.com/docs/using-asanas-mcp-server) - Asana's hosted server for reading and managing tasks, projects and reports in an Asana workspace. `Freemium`
- [ClickUp MCP Server](https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server) - ClickUp's hosted server for managing tasks, docs, comments and time tracking. `Freemium`
  - Claude Code: `claude mcp add --transport http clickup https://mcp.clickup.com/mcp`
- [Dropbox MCP Server](https://help.dropbox.com/integrations/connect-dropbox-mcp-server) - Dropbox's hosted beta server for file search, reading, sharing, Paper docs and Sign requests. `Freemium`
  - Claude Code: `claude mcp add --transport http DropboxMCP https://mcp.dropbox.com/mcp`
  - Codex: `codex mcp add DropboxMCP --url https://mcp.dropbox.com/mcp`
- [HubSpot MCP Server](https://developers.hubspot.com/mcp) - HubSpot's hosted server for reading and writing CRM records, activities, marketing content and campaigns. `Freemium`
- [CorpusIQ](https://www.corpusiq.io) - Hosted server that connects AI assistants to 40+ business apps such as QuickBooks, Shopify, Stripe, HubSpot and Google Analytics for source-cited answers. `Paid`
- [Intercom MCP Server](https://developers.intercom.com/docs/guides/mcp) - Intercom's hosted server for searching conversations and contacts, adding notes and managing Help Center articles. `Paid`
- [monday.com MCP](https://github.com/mondaycom/mcp) - monday.com's official server, hosted or local, for managing boards, items, columns, users and forms. `Freemium`
  - Gemini CLI: `gemini mcp add -t http monday https://mcp.monday.com/mcp`
  - Gemini CLI: `gemini extensions install https://github.com/mondaycom/mcp`
- [Zapier MCP](https://docs.zapier.com/mcp/home) - Zapier's hosted server that lets an agent run actions across thousands of apps connected to a Zapier account. `Freemium`
  - Claude Code: `claude mcp add --transport http "Zapier-MCP" https://mcp.zapier.com/api/v1/connect`
  - Claude Code: `/plugin install zapier@claude-plugins-official`
- [Zotero MCP](https://github.com/54yyyu/zotero-mcp) - Community server and CLI for searching, reading, annotating and adding items to a Zotero research library. `OSS`
  - uv: `uv tool install zotero-mcp-server`
  - pip: `pip install zotero-mcp-server`
- [Mintlify Docs MCP](https://www.mintlify.com/docs/ai/model-context-protocol) - Mintlify's built-in feature that gives every Mintlify docs site a hosted MCP server for searching its pages. `Freemium`
  - Claude Code: `claude mcp add --transport http Mintlify https://mintlify.com/docs/mcp`
- [GitBook MCP](https://gitbook.com/docs/docs-as-code/gitbook-mcp) - GitBook's official hosted server for creating sites, opening change requests and editing pages in GitBook. `Freemium`
  - Claude Code: `claude mcp add --transport http gitbook https://mcp.gitbook.com/mcp`
  - Codex: `codex mcp add gitbook --url https://mcp.gitbook.com/mcp`
- [Discourse MCP](https://github.com/discourse/discourse-mcp) - Discourse's server for searching and reading forum topics, posts, users and chat, with opt-in writes, moderation, Data Explorer queries and admin toolsets. `OSS`
  - npx: `npx -y @discourse/mcp@latest`
- [Lara Translate MCP](https://github.com/translated/lara-mcp) - Translated's hosted server for Lara Translate, adding context-aware translation, language detection, translation memories and glossaries to an agent. `Freemium`
  - Claude Code: `claude mcp add --transport http lara-translate https://mcp.laratranslate.com/v1`

### Design & Creative

- [Figma MCP Server](https://github.com/figma/mcp-server-guide) - Figma's official server that gives coding agents design context from Figma files. `Freemium`
  - Claude Code: `claude mcp add --transport http figma https://mcp.figma.com/mcp`
  - Claude plugin: `claude plugin install figma@claude-plugins-official`
- [Framelink MCP for Figma](https://github.com/GLips/Figma-Context-MCP) - Community server that gives coding agents simplified layout and styling data from Figma files. `OSS`
- [Hugging Face MCP Server](https://github.com/huggingface/hf-mcp-server) - Official server that connects an LLM to the Hugging Face Hub and Gradio apps. `OSS`
  - Claude Code: `claude mcp add hf-mcp-server -t http https://huggingface.co/mcp?login`
  - npx: `npx @llmindset/hf-mcp-server`
- [Replicate MCP](https://replicate.com/docs/reference/mcp) - Replicate's server for searching hosted models, running predictions and fetching model metadata through its HTTP API. `Paid`
  - Claude Code: `claude mcp add replicate https://mcp.replicate.com/sse --transport sse --scope user`
  - npx: `npx -y replicate-mcp`
- [TwelveLabs Jockey MCP](https://docs.twelvelabs.io/docs/advanced/model-context-protocol) - TwelveLabs' hosted video-understanding server that indexes videos from URLs, searches across them and answers questions with cited clips. `Freemium`
  - Claude Code: `claude mcp add --transport http --scope user jockey https://mcp.twelvelabs.io/jockey/mcp`
- [Next AI Draw.io](https://github.com/DayuanJiang/next-ai-draw-io) - Web app and MCP server that let an AI draw and edit draw.io diagrams on a live canvas shared with the user. `OSS`
  - Claude Code: `claude mcp add --scope user drawio -- npx @next-ai-drawio/mcp-server@latest`
  - Claude Code: `/plugin install next-ai-drawio --marketplace anthropics/claude-plugins-community`
  - Codex: `codex mcp add drawio -- npx @next-ai-drawio/mcp-server@latest`
- [21st.dev MCP](https://21st.dev/mcp) - 21st.dev's hosted server, formerly Magic MCP, for searching React and Tailwind components and generating UI from prompts. `Freemium`
  - Claude Code: `/plugin install 21st --marketplace 21st-dev/magic-mcp`
  - npx: `npx @21st-dev/cli@latest init --client cursor`
- [DaVinci Resolve MCP](https://github.com/samuelgursky/davinci-resolve-mcp) - Community server that drives DaVinci Resolve's scripting API for editing, media management, grading and rendering. `OSS`
  - npx: `npx davinci-resolve-mcp setup`
- [shadcn MCP Server](https://ui.shadcn.com/docs/mcp) - shadcn/ui's official server for browsing, searching and installing components from shadcn and custom registries. `OSS`
  - Claude Code: `npx shadcn@latest mcp init --client claude`
  - Cursor: `npx shadcn@latest mcp init --client cursor`
  - VS Code: `npx shadcn@latest mcp init --client vscode`
- [Miro MCP Server](https://github.com/miroapp/miro-ai) - Miro's hosted beta server and plugins that let agents read boards and create diagrams, docs and tables on them. `Freemium`
  - Claude Code: `claude mcp add --transport http miro https://mcp.miro.com`
  - Claude Code: `/plugin marketplace add miroapp/miro-ai`
  - Claude Code: `/plugin install miro@miro-ai`
- [Webflow MCP](https://developers.webflow.com/mcp/reference/overview) - Webflow's official hosted server for designing pages and managing CMS, SEO and analytics on Webflow sites. `Freemium`
  - Claude Code: `claude mcp add --transport http webflow https://mcp.webflow.com/mcp`
- [Wix MCP](https://dev.wix.com/docs/overview/ai-the-wix-platform/the-wix-mcp) - Wix's official hosted server for searching Wix docs, writing Wix code and building and managing Wix sites. `Freemium`
  - Claude Code: `claude mcp add --transport http wix-mcp-remote https://mcp.wix.com/mcp`
  - Claude Code: `/plugin marketplace add wix/skills`
  - Claude Code: `/plugin install wix@wix`

### MCP Tooling

- [FastMCP](https://github.com/PrefectHQ/fastmcp) - Python framework for building MCP servers, clients and interactive apps. `OSS`
  - uv: `uv add fastmcp`
- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) - Official Python SDK for building MCP servers and clients. `OSS`
  - uv: `uv add "mcp[cli]"`
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) - Official TypeScript SDK for building MCP servers and clients. `OSS`
  - npm: `npm install @modelcontextprotocol/server`
- [MCP Inspector](https://github.com/modelcontextprotocol/inspector) - Official developer tool for inspecting and testing MCP servers from a web UI, CLI or TUI. `OSS`
  - npx: `npx @modelcontextprotocol/inspector`
- [ContextForge](https://github.com/IBM/mcp-context-forge) - IBM's open-source registry and proxy that federates MCP, A2A and REST/gRPC APIs behind one endpoint. `OSS`
  - pip: `pip install mcp-contextforge-gateway`
- [Docker MCP Gateway](https://github.com/docker/mcp-gateway) - Docker CLI plugin that runs MCP servers in isolated containers behind a single gateway. `OSS`
  - Docker: `docker mcp gateway run`

**[⬆ back to top](#-contents)**

## 🧩 <a name="agent-skills--plugins"></a>Agent Skills & Plugins

Skill packs, plugins, subagents and rule files that teach coding agents new workflows, plus the tools to install them.

### Official Collections & Docs

- [Anthropic Skills](https://github.com/anthropics/skills) - Anthropic's own repository of Agent Skills for Claude, including the document skills (docx, pdf, pptx, xlsx), example skills and a skill template. `OSS`
  - Claude Code: `/plugin marketplace add anthropics/skills`
  - Claude Code: `/plugin install document-skills@anthropic-agent-skills`
- [Claude Code Plugins (official)](https://github.com/anthropics/claude-plugins-official) - Home of Anthropic's own Claude Code plugins and the claude-plugins-official marketplace that Claude Code registers by default. `OSS`
  - Claude Code: `/plugin install commit-commands@claude-plugins-official`
- [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills) - Vercel's skill collection for coding agents, covering React and web design guidelines plus Vercel deployment and optimization. `OSS`
  - npx: `npx skills add vercel-labs/agent-skills`
- [Agent Skills Specification](https://agentskills.io) - Open specification and documentation for the SKILL.md format, originally developed by Anthropic and adopted across agent products. `OSS`
- [Google Skills](https://github.com/google/skills) - Google's official Agent Skills for its products and technologies, including Google Cloud. `OSS`
  - npx: `npx skills add google/skills`
- [Hugging Face Skills](https://github.com/huggingface/skills) - Hugging Face's skills for AI/ML tasks such as dataset creation, model training and evaluation, bootstrapped by the hf-cli skill. `OSS`
  - Claude Code: `/plugin marketplace add huggingface/skills`
  - Claude Code: `/plugin install hf-cli@huggingface-skills`
- [OpenAI Codex Plugins](https://github.com/openai/plugins) - OpenAI's curated collection of Codex plugin examples that bundle skills, MCP servers, agents and hooks, replacing the deprecated openai/skills repo. `Free`
- [Cloudflare Skills](https://github.com/cloudflare/skills) - Cloudflare's Agent Skills for building on Workers, the Agents SDK and the wider Cloudflare Developer Platform. `OSS`
  - Claude Code: `/plugin marketplace add cloudflare/skills`
  - Claude Code: `/plugin install cloudflare@cloudflare`
- [Microsoft Skills](https://github.com/microsoft/skills) - Microsoft's skills, custom agents, AGENTS.md templates and MCP configurations for agents working with Azure SDKs and Microsoft AI Foundry. `OSS`
  - npx: `npx skills add microsoft/skills`
- [Supabase Agent Skills](https://github.com/supabase/agent-skills) - Supabase's official Agent Skills for building with Supabase and following Postgres best practices. `OSS`
  - npx: `npx skills add supabase/agent-skills`
- [Stripe AI](https://github.com/stripe/ai) - Stripe's agent plugins and skills for building Stripe integrations with current best practices. `OSS`
  - Claude Code: `claude plugin install stripe@claude-plugins-official`
  - Codex: `codex plugin add stripe@openai-curated`
- [Expo Skills](https://github.com/expo/skills) - The Expo team's official agent skills for Expo Router, native UI, SDK upgrades and EAS builds, updates and workflows; the Claude Code plugin also adds the Expo MCP server. `OSS`
  - Claude Code: `claude plugin install expo@claude-plugins-official`
  - npx: `npx skills@latest add expo/skills --skill '*'`
- [Remotion Skills](https://github.com/remotion-dev/skills) - Remotion's official Agent Skills for creating, editing and rendering videos written in React with Remotion. `Freemium`
  - npx: `npx skills add remotion-dev/skills`
  - npx: `npx remotion skills add`
- [Obsidian Skills](https://github.com/obsidianmd/obsidian-skills) - Obsidian's official Agent Skills for working with Obsidian Markdown, Bases, JSON Canvas, the Obsidian CLI and vaults. `OSS`
  - Claude Code: `claude plugin marketplace add obsidianmd/obsidian-skills`
  - Claude Code: `claude plugin install obsidian@obsidian-skills`
  - npx: `npx skills add https://github.com/obsidianmd/obsidian-skills`
- [Trail of Bits Skills](https://github.com/trailofbits/skills) - Trail of Bits' plugin marketplace of security auditing, vulnerability research and verification skills for Claude Code and Codex. `OSS`
  - Claude Code: `/plugin marketplace add trailofbits/skills`
  - Codex: `codex plugin marketplace add trailofbits/skills`
- [Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model) - Google plugin that drafts software designs with project context and reviews them with fresh-context subagents. `OSS`
  - Claude Code: `claude plugin marketplace add google/elephant-goldfish-model`
  - Claude Code: `claude plugin install egm@egm`
  - Codex: `codex plugin marketplace add google/elephant-goldfish-model`
- [Angular Skills](https://github.com/angular/skills) - The Angular team's Agent Skills for generating idiomatic modern Angular code and scaffolding new Angular apps with the Angular CLI. `OSS`
  - npx: `npx skills add https://github.com/angular/skills`
- [Better Auth Skills](https://github.com/better-auth/skills) - Better Auth's Agent Skills for setting up authentication in TypeScript projects, covering best practices, email and password, two-factor, organizations and security. `Free`
  - npx: `npx skills add better-auth/skills`
- [Firecrawl Skills](https://github.com/firecrawl/skills) - Firecrawl's full catalog of Agent Skills for web search, scraping, crawling and browser interaction, plus skills for integrating the Firecrawl API and ready-made workflows. `OSS`
  - npx: `npx skills add firecrawl/skills`
  - npx: `npx -y firecrawl-cli@latest init`
- [Flutter Agent Plugins](https://github.com/flutter/agent-plugins) - The Flutter team's agent plugin with Flutter skills, rules and the Dart and Flutter MCP server, for testing, layouts, routing, localization and architecture. `OSS`
  - Claude Code: `claude plugin install dart-and-flutter@anthropic-plugin-directory`
  - Codex: `codex plugin marketplace add flutter/agent-plugins`
  - npx: `npx skills add flutter/agent-plugins --skill '*' --agent universal --yes`
- [Gemini Skills](https://github.com/google-gemini/gemini-skills) - Google's Agent Skills for building with the Gemini API, Live API and Gemini SDKs, packaged as a plugin for Claude Code, Codex, Cursor and Antigravity. `OSS`
  - Claude Code: `/plugin marketplace add google-gemini/gemini-skills`
  - Claude Code: `/plugin install gemini-skills@gemini-skills`
  - npx: `npx skills add google-gemini/gemini-skills --skill gemini-api-dev`
- [HashiCorp Agent Skills](https://github.com/hashicorp/agent-skills) - HashiCorp's Agent Skills and Claude Code plugins for Terraform and Packer, covering provider development, modules, tests, policy and image builds. `OSS`
  - Claude Code: `claude plugin marketplace add hashicorp/agent-skills`
  - Claude Code: `claude plugin install terraform@hashicorp`
  - npx: `npx skills add hashicorp/agent-skills`
- [LangChain Skills](https://github.com/langchain-ai/langchain-skills) - LangChain's plugin of skills for building agents with Deep Agents, LangGraph and LangChain and evaluating them with LangSmith, bundled with LangChain docs MCP servers. `OSS`
  - Claude Code: `claude plugin install langchain-skills --marketplace langchain-ai/langchain-skills`
  - Codex: `codex plugin marketplace add langchain-ai/langchain-skills`
  - npx: `npx skills add langchain-ai/langchain-skills --skill '*' --yes`
- [MongoDB Agent Skills](https://github.com/mongodb/agent-skills) - MongoDB's official Agent Skills for queries, schema design, query optimization, Atlas Search and Vector Search, with plugins that add the MongoDB MCP server. `OSS`
  - Claude Code: `/plugin install mongodb-atlas`
  - npx: `npx skills add mongodb/agent-skills`
- [Neon Agent Skills](https://github.com/neondatabase/agent-skills) - Neon's Agent Skills for its Postgres platform, covering branching, Neon Auth, object storage, functions and AI Gateway, with a plugin that adds the Neon MCP server. `OSS`
  - Claude Code: `/plugin marketplace add neondatabase/agent-skills`
  - Claude Code: `/plugin install neon-postgres@neon`
  - npx: `npx skills add neondatabase/agent-skills`
- [Prisma Skills](https://github.com/prisma/skills) - Prisma's Agent Skills for Prisma ORM, Prisma Postgres and Prisma Compute, covering the CLI, Client API, version upgrades, setup and deployment. `OSS`
  - npx: `npx skills add prisma/skills`
- [Sentry Skills](https://github.com/getsentry/skills) - Sentry's engineering team's own skills for code review, commits, PR writing, security review and skill authoring, published as a Claude Code plugin marketplace. `OSS`
  - Claude Code: `claude plugin marketplace add getsentry/skills`
  - Claude Code: `claude plugin install sentry-skills@sentry-skills`
  - npx: `npx skills add getsentry/skills`
- [AntV Chart Visualization Skills](https://github.com/antvis/chart-visualization-skills) - AntV's skills for picking and generating charts, G2 charts, G6 graphs, X6 diagram editors, infographics and narrative text visualizations. `OSS`
  - npx: `npx skills add antvis/chart-visualization-skills`
  - Claude Code: `/plugin marketplace add antvis/chart-visualization-skills`
- [Azure Skills Plugin](https://github.com/microsoft/azure-skills) - Microsoft's plugin of Azure skills for preparing, validating and deploying apps, diagnostics, cost and RBAC, wired to the Azure MCP Server and Foundry MCP. `OSS`
  - Claude Code: `/plugin install azure@claude-plugins-official`
  - Codex: `codex plugin marketplace add microsoft/azure-skills`
  - Gemini CLI: `gemini extensions install https://github.com/microsoft/azure-skills`
- [ClickHouse Agent Skills](https://github.com/ClickHouse/agent-skills) - ClickHouse's official skills with impact-ranked rules for schema design, queries and ingestion, an architecture advisor and chDB guidance. `OSS`
  - npx: `npx skills add clickhouse/agent-skills`
- [Databricks Agent Skills](https://github.com/databricks/databricks-agent-skills) - Databricks' skills and plugins for building apps, jobs and pipelines, Lakebase, Model Serving and Declarative Automation Bundles. `Free`
  - Claude Code: `/plugin marketplace add databricks/databricks-agent-skills`
  - Claude Code: `/plugin install databricks@databricks-agent-skills`
  - Codex: `codex plugin marketplace add databricks/databricks-agent-skills`
- [DuckDB Skills](https://github.com/duckdb/duckdb-skills) - DuckDB's Claude Code plugin with skills to query databases and any data file, search DuckDB docs and search past Claude Code sessions. `OSS`
  - Claude Code: `/plugin marketplace add duckdb/duckdb-skills`
  - Claude Code: `/plugin install duckdb-skills@duckdb-skills`
- [Apollo GraphQL Skills](https://github.com/apollographql/skills) - Apollo GraphQL's skills for Apollo Client, Server, iOS, Kotlin, Rover, GraphOS, Apollo MCP Server and GraphQL schema and operation design. `OSS`
  - npx: `npx skills add apollographql/skills`
  - Claude Code: `/plugin marketplace add apollographql/skills`
  - Claude Code: `/plugin install apollo-skills@apollo-marketplace`
- [MLflow Skills](https://github.com/mlflow/skills) - MLflow's skills for tracing, evaluating and improving AI agents with MLflow, from instrumenting code to trace analysis, metrics and evaluation. `OSS`
  - npx: `npx skills add mlflow/skills`
- [Mapbox Agent Skills](https://github.com/mapbox/mapbox-agent-skills) - Mapbox's skills for building map apps on web, iOS, Android and Flutter, covering performance, cartography, search, navigation, token security and migrations. `OSS`
  - Claude Code: `/plugin marketplace add mapbox/mapbox-agent-skills`
  - Claude Code: `/plugin install mapbox`
  - npx: `npx skills add mapbox/mapbox-agent-skills`
- [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) - Skills from the Chrome, Edge, Firefox and MDN teams that steer coding agents to current web platform features, with browser compatibility data and a legacy-code scan. `OSS`
  - npx: `npx skills add GoogleChrome/modern-web-guidance`
  - Claude Code: `/plugin marketplace add GoogleChrome/modern-web-guidance`
  - Claude Code: `/plugin install modern-web-guidance@googlechrome`
- [Agent Toolkit for AWS](https://github.com/aws/agent-toolkit-for-aws) - AWS's plugins of skills and AWS MCP Server setup for building and deploying on AWS, building agents on Bedrock and AgentCore, data analytics and DevSecOps. `OSS`
  - Claude Code: `/plugin install aws-core@claude-plugins-official`
  - Claude Code: `/plugin install aws-agents@claude-plugins-official`
- [incident.io Skills](https://github.com/incident-io/skills) - incident.io's plugin that bundles its skills with the incident.io MCP server, for responding to incidents, on-call schedules and escalations, and writing investigation runbooks. `OSS`
  - Claude Code: `/plugin install incident-io@claude-plugins-official`
- [Canva Skills](https://github.com/canva-sdks/canva-skills) - Canva's skills on top of the Canva MCP server for creating, editing, resizing, autofilling and brand-checking designs such as social posts, flyers and ads. `OSS`
  - Claude Code: `/plugin marketplace add canva-sdks/canva-skills`
  - Claude Code: `/plugin install canva@canva-skills`
- [Pydantic Skills](https://github.com/pydantic/skills) - Pydantic's plugins for adding Logfire observability and querying telemetry, building agents with Pydantic AI and its harness, and validating data with Pydantic. `OSS`
  - Claude Code: `claude plugin marketplace add pydantic/skills`
  - Claude Code: `claude plugin install logfire@pydantic-skills`
  - Claude Code: `claude plugin install ai@pydantic-skills`

### Skill Managers & Directories

- [skills CLI](https://github.com/vercel-labs/skills) - Vercel Labs' command-line installer for the open agent skills ecosystem, supporting Claude Code, Codex, Cursor, OpenCode and dozens of other agents. `OSS`
  - npx: `npx skills add vercel-labs/agent-skills`
  - npx: `npx skills find`
- [skills.sh](https://skills.sh) - Vercel-run directory and leaderboard of agent skills, ranked by anonymous install telemetry from the skills CLI. `Free`
- [GitHub CLI gh skill](https://cli.github.com/manual/gh_skill) - GitHub CLI command group (in preview) for installing, searching, previewing, updating and publishing agent skills from GitHub repositories. `OSS`
  - GitHub CLI: `gh skill install github/awesome-copilot git-commit`
  - GitHub CLI: `gh skill search terraform`
- [Claude Marketplace Plugins](https://claude.com/plugins) - Anthropic's web catalog of plugins for Claude and Claude Code that bundle tools, skills and integrations. `Free`
- [ClawHub](https://clawhub.ai) - Public registry for publishing, versioning and installing skills and plugins for OpenClaw agents. `OSS`
  - npm: `npm i -g clawhub`
- [Skill Seekers](https://github.com/yusufkaraaslan/Skill_Seekers) - Python CLI and MCP server that turns documentation sites, GitHub repos, PDFs, videos and other sources into Claude skills or RAG-ready data. `OSS`
  - pip: `pip install skill-seekers`
- [SkillSpector](https://github.com/NVIDIA/SkillSpector) - NVIDIA's security scanner that checks agent skills for prompt injection, data exfiltration, malicious code and supply-chain risks before installation. `OSS`
  - pip: `python -m pip install --upgrade skillspector`
  - uv: `uv tool install --python 3.13 git+https://github.com/NVIDIA/skillspector.git`

### Community Skill Packs

- [Matt Pocock Skills](https://github.com/mattpocock/skills) - Matt Pocock's small, composable engineering skills for planning, TDD, triage and code review with any coding agent. `OSS`
  - Claude Code: `claude plugin install mattpocock-skills@claude-plugins-official`
- [Superpowers](https://github.com/obra/superpowers) - Software development methodology for coding agents built from composable skills for brainstorming, planning, TDD and subagent-driven development. `OSS`
  - Claude Code: `/plugin install superpowers@claude-plugins-official`
- [ECC](https://github.com/affaan-m/ECC) - Large engineering system of skills, agents, commands and hooks for Claude Code and Codex, formerly named everything-claude-code. `OSS`
  - Claude Code: `/plugin marketplace add https://github.com/affaan-m/ECC`
  - Claude Code: `/plugin install ecc@ecc`
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) - Design-intelligence skill that generates tailored design systems from a searchable database of styles, palettes and font pairings. `OSS`
  - Claude Code: `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`
  - Claude Code: `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`
- [gstack](https://github.com/garrytan/gstack) - Garry Tan's slash-command roles for Claude Code and Codex that review diffs, run browser QA, guard destructive commands and ship PRs. `OSS`
  - git: `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) - Agent Skill that pushes coding agents toward professional website design instead of generic landing pages. `OSS`
  - npx: `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`
- [Caveman](https://github.com/JuliusBrussee/caveman) - Skill and plugin that makes agents answer in terse language to cut output tokens while keeping code exact. `OSS`
  - npx: `npx skills add JuliusBrussee/caveman -g`
  - Claude Code: `claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman`
- [Impeccable](https://github.com/pbakaus/impeccable) - Frontend design skills with critique and audit commands plus a CLI detector for common AI-generated design flaws. `OSS`
  - npx: `npx impeccable install`
- [Addy Osmani Agent Skills](https://github.com/addyosmani/agent-skills) - Addy Osmani's 26 production-grade engineering skills covering spec, plan, build, test, review and ship phases. `OSS`
  - Claude Code: `/plugin marketplace add addyosmani/agent-skills`
  - Claude Code: `/plugin install agent-skills@addy-agent-skills`
- [Marketing Skills](https://github.com/coreyhaines31/marketingskills) - Corey Haines' skills for marketing work such as conversion optimization, copywriting, SEO and analytics. `OSS`
  - npx: `npx skills add coreyhaines31/marketingskills`
- [Callstack React Native Skills](https://github.com/callstackincubator/agent-skills) - Callstack's React Native skills for performance, React Navigation, upgrades, library creation and brownfield migration. `OSS`
  - npx: `npx skills@latest add callstackincubator/agent-skills --skill react-native-best-practices`
- [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) - Local FFmpeg toolkit for coding agents, as a skill or MCP server: probes media, finds scene changes, silence and black or frozen frames, builds contact sheets and checks its own edits. `OSS`
  - npx: `npx ffmpeg-skill`
- [Scientific Agent Skills](https://github.com/K-Dense-AI/scientific-agent-skills) - K-Dense's collection of 177 Agent Skills for scientific libraries, databases and research workflows. `OSS`
  - npx: `npx skills add K-Dense-AI/scientific-agent-skills`
  - GitHub CLI: `gh skill install K-Dense-AI/scientific-agent-skills --agent claude-code`
- [Emil Kowalski Skills](https://github.com/emilkowalski/skills) - Emil Kowalski's design engineering skills for building, reviewing and improving UI animations and interfaces. `OSS`
  - npx: `npx skills@latest add emilkowalski/skills`
  - Claude Code: `/plugin marketplace add emilkowalski/skills`
  - Claude Code: `/plugin install emil@emilkowalski`
- [Humanizer](https://github.com/blader/humanizer) - Agent skill that rewrites text to remove 26 common signs of AI-generated writing, based on Wikipedia's guide. `OSS`
  - Claude Code: `/plugin marketplace add blader/humanizer`
  - Claude Code: `/plugin install humanizer@humanizer`
  - Codex: `npx skills add blader/humanizer --global --agent codex`
- [Planning with Files](https://github.com/OthmanAdi/planning-with-files) - Skill and hooks that keep an agent's plan, findings and progress in Markdown files to survive /clear and compaction. `OSS`
  - Claude Code: `/plugin marketplace add OthmanAdi/planning-with-files`
  - Claude Code: `/plugin install planning-with-files@planning-with-files`
  - npx: `npx skills add OthmanAdi/planning-with-files --skill planning-with-files -g`
- [PM Skills](https://github.com/phuryn/pm-skills) - Plugin marketplace of product management skills and chained workflows for discovery, strategy, PRDs, launches and growth. `OSS`
  - Claude Code: `claude plugin marketplace add phuryn/pm-skills`
  - Claude Code: `claude plugin install pm-product-discovery@pm-skills`
  - Codex: `codex plugin marketplace add phuryn/pm-skills`
- [last30days](https://github.com/mvanhorn/last30days-skill) - Agent skill that researches a topic across Reddit, X, YouTube, Hacker News, Polymarket and other sources from the last 30 days and writes one brief. `OSS`
  - Claude Code: `/plugin marketplace add mvanhorn/last30days-skill`
  - Claude Code: `/plugin install last30days`
  - npx: `npx skills add mvanhorn/last30days-skill -g`
- [Archify](https://github.com/tt-a1i/archify) - Agent skill that turns a description or a codebase into validated interactive HTML diagrams, one-page explainers and PR walkthroughs. `OSS`
- [Diagram Design](https://github.com/cathrynlavery/diagram-design) - Agent skill that draws 54 diagram types as self-contained HTML and SVG files in an editorial style that can match your brand. `OSS`
  - npx: `npx skills add cathrynlavery/diagram-design`
  - Claude Code: `/plugin marketplace add cathrynlavery/diagram-design`
  - Claude Code: `/plugin install diagram-design@diagram-design`
- [HyperFrames](https://github.com/heygen-com/hyperframes) - HeyGen's open-source framework and agent skills for making and editing videos as HTML and rendering them to MP4. `OSS`
  - npx: `npx skills add heygen-com/hyperframes`
  - Claude Code: `claude plugin marketplace add heygen-com/hyperframes`
  - Claude Code: `claude plugin install hyperframes@hyperframes`

### Claude Code Plugins, Subagents & Hooks

- [Agency Agents](https://github.com/msitarzewski/agency-agents) - Roster of 230+ specialist agent definitions organized by division, installable into Claude Code, Cursor, Codex and other tools. `OSS`
  - Homebrew: `brew install --cask msitarzewski/agency-agents/agency-agents`
- [claude-mem](https://github.com/thedotmack/claude-mem) - Persistent memory plugin that records session observations through hooks and loads a compact index of them into later sessions. `OSS`
  - npx: `npx claude-mem install`
- [wshobson/agents](https://github.com/wshobson/agents) - Marketplace of 93 plugins with 199 agents, 185 skills and 103 commands, generated for Claude Code, Codex, Cursor and other harnesses. `OSS`
  - Claude Code: `/plugin marketplace add wshobson/agents`
  - Claude Code: `/plugin install python-development@claude-code-workflows`
- [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) - Multi-agent orchestration plugin for Claude Code with autopilot and team modes. `OSS`
  - Claude Code: `/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode`
  - Claude Code: `/plugin install oh-my-claudecode`
- [Claude Code Templates](https://github.com/davila7/claude-code-templates) - Open catalog and CLI for installing Claude Code skills, subagents, slash commands, hooks, MCP servers and settings. `OSS`
  - npx: `npx claude-code-templates@latest`
- [Claude HUD](https://github.com/jarrodwatts/claude-hud) - Claude Code statusline plugin showing context usage, rate limits, active tools, running agents and todo progress. `OSS`
  - Claude Code: `/plugin marketplace add jarrodwatts/claude-hud`
  - Claude Code: `/plugin install claude-hud`
- [Awesome Claude Code Subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) - VoltAgent's collection of specialized Claude Code subagents across 10 categories, packaged as installable plugins. `OSS`
  - Claude Code: `claude plugin marketplace add VoltAgent/awesome-claude-code-subagents`
- [Ponytail](https://github.com/DietrichGebert/ponytail) - Skill and plugin that makes coding agents reuse existing code, the standard library and native features before writing new code. `OSS`
  - Claude Code: `/plugin marketplace add DietrichGebert/ponytail`
  - Claude Code: `/plugin install ponytail@ponytail`
- [Understand Anything](https://github.com/Egonex-AI/Understand-Anything) - Claude Code plugin that builds an explorable knowledge graph of a codebase with a multi-agent pipeline and a local dashboard. `OSS`
  - Claude Code: `/plugin marketplace add Egonex-AI/Understand-Anything`
  - Claude Code: `/plugin install understand-anything`
  - Copilot CLI: `copilot plugin install Egonex-AI/Understand-Anything:understand-anything-plugin`

### Rules & Instruction Files

- [AGENTS.md](https://agents.md) - Open Markdown format for giving coding agents project instructions, stewarded by the Agentic AI Foundation under the Linux Foundation. `OSS`
- [Claude Code Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory) - Official documentation for CLAUDE.md files, AGENTS.md support, .claude/rules and auto memory in Claude Code. `Free`
  - Claude Code: `/init`
- [Karpathy-Inspired Claude Code Guidelines](https://github.com/multica-ai/andrej-karpathy-skills) - Single CLAUDE.md file of coding guidelines derived from Andrej Karpathy's observations on LLM coding pitfalls. `OSS`
- [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) - Reference repository of Claude Code concepts, tips and workflows for CLAUDE.md, skills, subagents, commands and hooks. `OSS`
- [Awesome GitHub Copilot](https://github.com/github/awesome-copilot) - GitHub's community-created collection of custom instructions, agents, skills, hooks and plugins for GitHub Copilot. `OSS`
  - Copilot CLI: `copilot plugin marketplace add github/awesome-copilot`
- [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) - Collection of Cursor project rule files (.mdc) organized by framework, language and workflow. `OSS`

### Curated Lists

- [awesome-claude-skills (Composio)](https://github.com/ComposioHQ/awesome-claude-skills) - Curated list of Claude Skills and plugins that also work across Codex, Cursor, Gemini CLI and other agents. `OSS`
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) - Hand-picked list of Claude Code skills, agents, status lines, hooks, slash commands and tooling. `Free` `NC`
- [awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) - Curated list of official and community Agent Skills from engineering teams, compatible with many coding agents. `OSS`

**[⬆ back to top](#-contents)**

## 🤖 <a name="agent-frameworks"></a>Agent Frameworks

SDKs and frameworks for building your own agents, and agents that drive a browser or a desktop.

### Frameworks & SDKs

- [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) - The agent harness behind Claude Code, packaged as Python and TypeScript SDKs for building custom agents. `Free`
  - npm: `npm install @anthropic-ai/claude-agent-sdk`
  - pip: `pip install claude-agent-sdk`
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) - Lightweight Python framework for multi-agent workflows with handoffs, guardrails and tracing. `OSS`
  - pip: `pip install openai-agents`
- [LangGraph](https://github.com/langchain-ai/langgraph) - Low-level framework for building stateful, long-running agents as graphs. `OSS`
  - pip: `pip install -U langgraph`
- [CrewAI](https://github.com/crewAIInc/crewAI) - Python framework for orchestrating teams of role-playing autonomous agents. `OSS`
  - uv: `uv tool install crewai`
- [Mastra](https://github.com/mastra-ai/mastra) - TypeScript framework for agents, workflows, RAG and evals. `OSS`
  - npm: `npm create mastra@latest`
- [Pydantic AI](https://github.com/pydantic/pydantic-ai) - Type-safe Python agent framework from the Pydantic team. `OSS`
  - pip: `pip install pydantic-ai`
  - uv: `uv add pydantic-ai`
- [Google ADK](https://github.com/google/adk-python) - Google's Agent Development Kit for building, evaluating and deploying agents in Python. `OSS`
  - pip: `pip install google-adk`
- [AI SDK](https://github.com/vercel/ai) - Vercel's TypeScript toolkit for LLM apps and agents with a unified provider API. `OSS`
  - npm: `npm install ai`
- [smolagents](https://github.com/huggingface/smolagents) - Hugging Face's minimal library for agents that think in code. `OSS`
  - pip: `pip install "smolagents[toolkit]"`

### Browser & Computer-Use Agents

- [Comet](https://www.perplexity.ai/comet) - Perplexity's AI browser with a built-in assistant that summarizes pages, navigates sites and completes tasks. `Free`
- [Claude in Chrome](https://claude.com/chrome) - Chrome extension that lets Claude read, click, type and fill forms in your signed-in browser. `Paid`
- [Dia](https://www.diabrowser.com) - AI-first browser from The Browser Company that answers questions and works across your tabs; AI features need a paid plan after a 14-day trial. `Freemium`
- [Browser Use](https://github.com/browser-use/browser-use) - Python library that lets LLM agents control a real browser to complete web tasks. `OSS`
  - pip: `pip install 'browser-use==1.0.12'`
  - uv: `uv add 'browser-use==1.0.12'`
- [Stagehand](https://github.com/browserbase/stagehand) - Browserbase's SDK mixing code and natural-language actions for browser automation. `OSS`
  - pnpm: `pnpm add @browserbasehq/stagehand 'zod@~4.4.3'`
  - pip: `pip install stagehand`
- [Claude Computer Use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) - Claude API tool for controlling a desktop through screenshots, mouse and keyboard. `Paid`

**[⬆ back to top](#-contents)**

## 🧠 <a name="open-models--local-ai"></a>Open Models & Local AI

Open-weight models and the tools to run them on your own hardware.

### Open-Weight Model Families

- [Qwen](https://qwen.ai) - Alibaba's open-weight LLM and multimodal family, latest Qwen4 (Qwen4-35B-A3B, Dec 2026) and Qwen3.8 series. `OSS`
  - Ollama: `ollama run qwen4`
- [DeepSeek](https://www.deepseek.com) - Open-weight MoE reasoning and chat models, latest DeepSeek-V4.1-Flash and V4-Pro. `OSS`
  - Ollama cloud: `ollama run deepseek-v4.1-flash:cloud`
- [Mistral AI Models](https://mistral.ai/models) - French lab's open-weight models including Mistral Large 4 (1T MoE), Timestral and multimodal embeddings. `OSS`
  - Ollama cloud: `ollama run mistral-large-4:cloud`
- [Gemma](https://ai.google.dev/gemma) - Google's lightweight open models, latest Gemma 4 (E2B to 31B) plus MedGemma 2 and EmbeddingGemma 2 variants. `OSS`
  - Ollama: `ollama run gemma4`
- [gpt-oss](https://openai.com/open-models) - OpenAI's open-weight reasoning models gpt-oss-120b and gpt-oss-20b. `OSS`
  - Ollama: `ollama run gpt-oss`
- [Llama](https://www.llama.com) - Meta's open-weight model family, latest Llama 4 Scout and Maverick (no new Llama weights since 2025-04). `Free`
  - Ollama: `ollama run llama4`
- [Kimi](https://huggingface.co/moonshotai) - Moonshot AI's open-weight agentic MoE models, latest Kimi K3.1 Pro. `OSS`
  - Ollama cloud: `ollama run kimi-k3.1-pro:cloud`
- [GLM](https://huggingface.co/zai-org) - Z.ai's open-weight GLM models for coding and agents, latest GLM-5.3. `OSS`
  - Ollama cloud: `ollama run glm-5.3:cloud`

### Local Inference & Serving

- [Ollama](https://ollama.com) - Command-line tool and local server for downloading and running open models with one command. `OSS`
  - macOS/Linux: `curl -fsSL https://ollama.com/install.sh | sh`
  - Windows: `irm https://ollama.com/install.ps1 | iex`
- [llama.cpp](https://github.com/ggml-org/llama.cpp) - C/C++ inference engine for GGUF models on CPUs and GPUs that underpins most local runners. `OSS`
  - macOS/Linux: `curl -LsSf https://llama.app/install.sh | sh`
  - Windows: `irm https://llama.app/install.ps1 | iex`
- [LM Studio](https://lmstudio.ai) - Desktop app for discovering, running and serving local models with an OpenAI-compatible API. `Free`
  - macOS/Linux: `curl -fsSL https://lmstudio.ai/install.sh | bash`
  - Windows: `irm https://lmstudio.ai/install.ps1 | iex`
- [Jan](https://jan.ai) - Open-source offline ChatGPT-style desktop app that runs local models or connects to remote APIs. `OSS`
  - Linux: `flatpak install flathub ai.jan.Jan`
- [vLLM](https://docs.vllm.ai) - High-throughput LLM serving engine with PagedAttention and an OpenAI-compatible server. `OSS`
  - uv: `uv pip install vllm --torch-backend=auto`
- [SGLang](https://docs.sglang.ai) - Fast serving framework for LLMs and vision-language models with RadixAttention prefix caching. `OSS`
  - uv: `uv pip install --prerelease=allow sglang`
  - Docker: `docker pull lmsysorg/sglang:latest`
- [MLX LM](https://github.com/ml-explore/mlx-lm) - Apple's package for running and fine-tuning LLMs on Apple silicon via the MLX framework. `OSS`
  - pip: `pip install mlx-lm`
- [LocalAI](https://github.com/mudler/LocalAI) - Self-hosted drop-in replacement for the OpenAI API that runs text, image and audio models locally. `OSS`
  - macOS/Linux: `curl -sSL https://localai.io/install.sh | sh`

### Model Hubs & Gateways

- [Hugging Face](https://huggingface.co) - Central hub for open models, datasets and Spaces, plus the Transformers library. `Freemium`
  - macOS/Linux: `curl -LsSf https://hf.co/cli/install.sh | bash`
  - Windows: `powershell -ExecutionPolicy ByPass -c "irm https://hf.co/cli/install.ps1 | iex"`
- [OpenRouter](https://openrouter.ai) - Unified API and marketplace that routes requests to hundreds of open and proprietary models. `Paid`
  - npm: `npm install @openrouter/sdk`
  - pip: `pip install openrouter`
- [LiteLLM](https://docs.litellm.ai) - Python SDK and proxy that calls 100+ LLM APIs in the OpenAI format with budgets and fallbacks. `OSS`
  - macOS/Linux: `curl -fsSL https://raw.githubusercontent.com/BerriAI/litellm/main/litellm/scripts/quickstart.sh | sh`
  - uv: `uv add litellm`

**[⬆ back to top](#-contents)**

## 🛠️ <a name="llm-developer-tools"></a>LLM Developer Tools

APIs, RAG, vector databases, evaluation, observability and fine-tuning.

### RAG & Vector Databases

- [LlamaIndex](https://www.llamaindex.ai) - Framework for connecting LLMs to private data with ingestion, indexing and retrieval pipelines. `OSS`
  - pip: `pip install llama-index`
- [LangChain](https://github.com/langchain-ai/langchain) - Framework for building LLM applications and agents from composable components and integrations. `OSS`
  - pip: `pip install -U langchain`
  - uv: `uv add langchain`
- [Qdrant](https://qdrant.tech) - Rust vector database and similarity search engine with filtering and hybrid search. `OSS`
  - Docker: `docker run -p 6333:6333 qdrant/qdrant`
- [Chroma](https://www.trychroma.com) - Open-source embedding database aimed at simple AI application development. `OSS`
  - pip: `pip install chromadb`
  - npm: `npm install chromadb @chroma-core/default-embed`
- [pgvector](https://github.com/pgvector/pgvector) - PostgreSQL extension for vector similarity search alongside relational data. `OSS`
  - Homebrew: `brew install pgvector`
  - Docker: `docker pull pgvector/pgvector:pg19-trixie`
- [Milvus](https://milvus.io) - Cloud-native vector database built for billion-scale similarity search. `OSS`
  - pip: `pip install -U pymilvus`
- [LanceDB](https://lancedb.com) - Embedded, serverless multimodal vector database built on the Lance columnar format. `OSS`
  - pip: `pip install lancedb`
  - npm: `npm install @lancedb/lancedb`

### Evaluation & Observability

- [Langfuse](https://langfuse.com) - Open-source LLM engineering platform for tracing, prompt management, evals and metrics. `OSS`
  - pip: `pip install langfuse`
- [promptfoo](https://www.promptfoo.dev) - CLI and library for testing prompts, comparing models and red-teaming LLM apps. `OSS`
  - npm: `npm install -g promptfoo`
  - Homebrew: `brew install promptfoo`
- [DeepEval](https://github.com/confident-ai/deepeval) - Pytest-style framework for unit-testing LLM outputs with research-backed metrics. `OSS`
  - pip: `pip install -U deepeval`
- [Arize Phoenix](https://github.com/Arize-ai/phoenix) - Source-available (Elastic License 2.0) AI observability tool for tracing, evaluating and troubleshooting LLM apps. `Free`
  - pip: `pip install arize-phoenix`
  - uv: `uvx arize-phoenix serve`
- [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) - EleutherAI's standard framework for few-shot benchmark evaluation of language models. `OSS`
  - pip: `pip install "lm_eval[hf]"`

### Fine-Tuning

- [Unsloth](https://github.com/unslothai/unsloth) - Library for faster, lower-memory LoRA, full fine-tuning and RL of open LLMs. `OSS`
  - macOS/Linux: `curl -fsSL https://unsloth.ai/install.sh | sh`
  - Windows: `irm https://unsloth.ai/install.ps1 | iex`
- [Axolotl](https://docs.axolotl.ai) - YAML-configured tool for fine-tuning LLMs with LoRA, QLoRA, full fine-tuning and multi-GPU setups. `OSS`
  - Docker: `docker run --gpus '"all"' --rm -it --ipc=host axolotlai/axolotl-uv:main-latest`
- [LlamaFactory](https://github.com/hiyouga/LLaMA-Factory) - Unified fine-tuning toolkit for 100+ LLMs and VLMs with a web UI. `OSS`
  - Docker: `docker run -it --rm --gpus=all --ipc=host hiyouga/llamafactory:latest`
- [TRL](https://huggingface.co/docs/trl) - Hugging Face library for post-training with SFT, DPO, GRPO and reward modeling. `OSS`
  - pip: `pip install trl`
  - uv: `uv pip install trl`

### Official LLM APIs & SDKs

- [OpenAI API](https://platform.openai.com/docs) - OpenAI's platform and official SDKs for GPT models, the Responses API and built-in tools. `Paid`
  - pip: `pip install openai`
  - npm: `npm install openai`
- [Claude API](https://docs.anthropic.com) - Anthropic's API and official SDKs for Claude models with tool use and prompt caching. `Paid`
  - pip: `pip install anthropic`
  - npm: `npm install @anthropic-ai/sdk`
- [Gemini API](https://ai.google.dev/gemini-api/docs) - Google's developer API and Gen AI SDK for Gemini models with a free tier. `Freemium`
  - pip: `pip install -U google-genai`
  - npm: `npm install @google/genai`
- [Mistral AI API](https://docs.mistral.ai) - Mistral's hosted API and SDKs for its open and commercial models. `Freemium`
  - pip: `pip install mistralai`
  - npm: `npm add @mistralai/mistralai`

**[⬆ back to top](#-contents)**

## 🎨 <a name="image-generation--editing"></a>Image Generation & Editing

Text-to-image models, local image tools and AI image editing.

### Image Generation Services

- [Midjourney](https://www.midjourney.com) - Text-to-image service known for its distinctive aesthetic, now on V8.x and with short image-to-video clips and the Niji V8 anime model. `Paid`
- [ChatGPT Images (GPT Image)](https://openai.com/index/introducing-images-2-6/) - OpenAI's image generation and editing in ChatGPT, Codex and the API; Images 2.6 (Nov 2026) adds faster renders, GIFs and SVG export through the API (gpt-image-2.6 Flare/Sunburst). `Freemium`
- [Nano Banana (Gemini Image)](https://deepmind.google/models/nano-banana/) - Google DeepMind's Gemini image models (Nano Banana 3, 2.1, 2 Lite) for generation and conversational editing in the Gemini app, AI Studio and the Gemini API. `Freemium`
- [Ideogram](https://ideogram.ai) - Image generator (Ideogram 4.6) built around legible typography for posters, logos and packaging, plus editing tools. `Paid`
- [Recraft](https://www.recraft.ai) - Design-focused generator (Recraft V4.1) that outputs editable vector graphics as well as raster images. `Freemium`
- [Adobe Firefly](https://firefly.adobe.com) - Adobe's creative AI studio for images, video and audio, combining Firefly models with 30+ partner models and links into Photoshop and Premiere. `Freemium`
- [Krea](https://www.krea.ai) - Creative suite with a realtime live canvas, its own Krea 2 image models, hosted third-party video models, an enhancer/upscaler and LoRA training. `Freemium`
- [Black Forest Labs (FLUX API)](https://bfl.ai) - Developer of the FLUX family; FLUX 3.1 image and video models are offered through an API and the FLUX Studio web app. `Paid`
- [Grok Imagine](https://grok.com/imagine) - xAI's image and short-video generator inside Grok. `Freemium`

### Open Image Models

- [FLUX.2](https://github.com/black-forest-labs/flux2) - Official inference code and open weights for FLUX.2 [dev] (32B) and [klein] 4B/9B text-to-image and editing models. `OSS` `NC`
- [FLUX 3 Image Klein](https://bfl.ai/models/flux-3-image-klein) - 5.6B open-weight image generation and editing model that runs on a single consumer GPU, in distilled and undistilled variants; open weights under BFL's own license, with commercial use limited by company revenue. `Free`
  - pip: `pip install git+https://github.com/huggingface/diffusers.git`
- [Qwen-Image](https://github.com/QwenLM/Qwen-Image) - Alibaba's open image model family (Qwen-Image-2512, Edit-2511, Layered), strong at text rendering and instruction-based editing. `OSS`
  - pip: `pip install git+https://github.com/huggingface/diffusers`
- [Z-Image](https://github.com/Tongyi-MAI/Z-Image) - 6B image model from Alibaba Tongyi; Z-Image-Turbo generates in 8 steps and fits in 16 GB VRAM. `OSS`
  - pip: `pip install git+https://github.com/huggingface/diffusers`
- [HunyuanImage-3.0](https://github.com/Tencent-Hunyuan/HunyuanImage-3.0) - Tencent's 80B-parameter MoE autoregressive multimodal image generation and editing model (needs multiple 80 GB GPUs); the community license excludes the EU, the UK and South Korea. `Free`
- [FLUX.2 [dev]](https://huggingface.co/black-forest-labs/FLUX.2-dev) - Open-weight image model with text-to-image and multi-reference editing, useful for keeping characters and assets consistent. `Free` `NC`
- [FLUX.2 [klein] 4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) - Small, fast FLUX.2 variant that runs on consumer GPUs. `OSS`
  - pip: `pip install git+https://github.com/huggingface/diffusers.git`
- [Qwen-Image-Edit-2511](https://huggingface.co/Qwen/Qwen-Image-Edit-2511) - Instruction-based image editing model for pose and outfit changes and variations that keep character identity. `OSS`
  - pip: `pip install git+https://github.com/huggingface/diffusers`
- [Z-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) - Fast few-step text-to-image model with a large LoRA ecosystem. `OSS`
  - pip: `pip install git+https://github.com/huggingface/diffusers`
  - Weights: `HF_XET_HIGH_PERFORMANCE=1 hf download Tongyi-MAI/Z-Image-Turbo`
- [Pixel Art Style LoRA for Z-Image-Turbo](https://huggingface.co/tarn59/pixel_art_style_lora_z_image_turbo) - LoRA that pushes Z-Image-Turbo toward a clean pixel-art style; still needs grid snapping afterward. `OSS`

### Local UIs & Toolkits

- [ComfyUI](https://github.com/Comfy-Org/ComfyUI) - Node-graph engine and GUI for running image, video, 3D and audio diffusion models locally, with a desktop app and the optional paid Comfy Cloud. `OSS`
  - comfy-cli: `pip install comfy-cli && comfy install`
  - git: `git clone https://github.com/Comfy-Org/ComfyUI.git`
- [InvokeAI](https://github.com/invoke-ai/InvokeAI) - Polished local creative app with a unified canvas for generation, inpainting and outpainting, plus node workflows. `OSS`
  - Docker: `docker run --runtime=nvidia --gpus=all --volume invokeai-data:/invokeai --publish 127.0.0.1:9090:9090 ghcr.io/invoke-ai/invokeai`
- [Krita AI Diffusion](https://github.com/Acly/krita-ai-diffusion) - Krita plugin that adds generation, inpainting, live painting, regions and upscaling, using a local or cloud ComfyUI backend. `OSS`
- [SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI) - Modular web UI that pairs a simple generate tab with a full ComfyUI backend for image and video models. `OSS`
  - git: `git clone https://github.com/mcmonkeyprojects/SwarmUI`
- [WanGP](https://github.com/deepbeepmeep/WanGP) - Low-VRAM web UI for running open video and image models (Wan, Hunyuan, LTX, FLUX, Qwen) on consumer GPUs. `Free`
  - git: `git clone https://github.com/deepbeepmeep/Wan2GP.git`
- [Diffusers](https://github.com/huggingface/diffusers) - Hugging Face's Python library of pipelines for open image, video and audio diffusion models. `OSS`
  - pip: `pip install --upgrade diffusers[torch]`
  - conda: `conda install -c conda-forge diffusers`
- [AI Toolkit](https://github.com/ostris/ai-toolkit) - Training suite with a UI for fine-tuning LoRAs on open image and video models. `OSS`
  - git: `git clone https://github.com/ostris/ai-toolkit.git`
- [ComfyUI-seamless-tiling](https://github.com/spinagon/ComfyUI-seamless-tiling) - ComfyUI nodes that make generated images tile seamlessly on X, Y or both axes, for terrain and background textures. `OSS`

### Image Editing, Background Removal & Upscaling

- [Photoroom](https://www.photoroom.com) - Background remover and AI product-photo editor for e-commerce, with batch editing and a REST API. `Freemium`
- [Clipdrop](https://clipdrop.co) - Web toolset for background removal and replacement, cleanup/object removal, uncrop, relighting and upscaling (now owned by Jasper). `Freemium`
- [rembg](https://github.com/danielgatis/rembg) - CLI, Python library and HTTP server for background removal using local models (BiRefNet, ISNet, U2-Net, SAM and others). `OSS`
  - pip: `pip install "rembg[cpu,cli]"`
  - Docker: `docker run -v .:/data danielgatis/rembg i /data/input.png /data/output.png`
- [BiRefNet](https://github.com/ZhengPeng7/BiRefNet) - High-resolution segmentation model widely used for precise background removal and matting. `OSS`
- [Upscayl](https://github.com/upscayl/upscayl) - Free desktop image upscaler for Windows, macOS and Linux based on Real-ESRGAN and Vulkan. `OSS`
  - Homebrew: `brew install --cask upscayl`
- [Topaz Labs](https://www.topazlabs.com) - Desktop and web apps (Topaz Photo, Gigapixel, Topaz Video) for AI upscaling, denoising and restoring photos and footage. `Paid`
- [chaiNNer](https://github.com/chaiNNer-org/chaiNNer) - Node-based batch image pipeline for running upscaling models (ESRGAN family and others) on concept art and textures, not pixel art. `OSS`
- [ComfyUI-RMBG](https://github.com/1038lab/ComfyUI-RMBG) - ComfyUI nodes bundling BiRefNet, RMBG, SAM and other matting models for transparent-sprite output inside workflows. `OSS`
  - ComfyUI: `comfy node install ComfyUI-RMBG`
  - git: `git clone https://github.com/1038lab/ComfyUI-RMBG`

**[⬆ back to top](#-contents)**

## 🎬 <a name="video-generation--editing"></a>Video Generation & Editing

Text-to-video and image-to-video models, avatars and AI video editing.

### Video Generation Services

- [Veo](https://deepmind.google/models/veo/) - Google DeepMind's video model (Veo 3.1) with native audio, available in the Gemini app and the [Flow](https://flow.google.com) filmmaking studio; the Gemini API now points developers to Gemini Omni Flash. `Freemium`
- [Runway](https://runway.com) - Creative suite for generating and editing video, images and audio (Gen-4.5 video model) with an API platform for developers. `Freemium`
- [Kling AI](https://kling.ai) - Kuaishou's video and image generator (Kling 4.0 with audio, motion control, native 4K) with a node canvas, API, CLI and MCP access. `Freemium`
- [Luma](https://lumalabs.ai) - Luma's agent-driven creative platform with the Ray3.2 video model, frame-level control and an API. `Paid`
- [Pika](https://pika.art) - Video-first creative suite with its own Pika 2.5 models plus hosted third-party video and image models, and talking-head and audio tools. `Freemium`
- [Seedance](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) - ByteDance Seed's audio-video model (Seedance 2.5) that generates up to 30 s per pass from many image, video and audio references; available in Jimeng/Doubao, with a BytePlus API announced. `Paid`
- [Hailuo AI](https://hailuoai.video) - MiniMax's video and image generation platform, running its H3 model family. `Freemium`

### Open Video Models

- [Wan 2.2](https://github.com/Wan-Video/Wan2.2) - Alibaba's open video models (T2V/I2V 14B MoE, TI2V-5B on a 24 GB GPU, speech-to-video, Animate). `OSS`
- [LTX-2](https://github.com/Lightricks/LTX-2) - Lightricks' joint audio-video DiT model (LTX-2.5) with inference pipelines and a LoRA trainer. `OSS`
- [HunyuanVideo-1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5) - Tencent's 8.3B text/image-to-video model that runs in ~14 GB VRAM with offloading. `OSS`

### Avatars & Lip-Sync

- [HeyGen](https://www.heygen.com) - AI avatar videos, lip-synced video translation in 175+ languages, and text/image/PPT-to-video. `Freemium`
- [Synthesia](https://www.synthesia.io) - Business video platform for AI-avatar presenters, dubbing in 140+ languages, and interactive avatar sessions. `Freemium`
- [LivePortrait](https://github.com/KlingAIResearch/LivePortrait) - Animates a still portrait (human or pet) from a driving video, with fine-grained expression control. `OSS` `NC`
- [InfiniteTalk](https://github.com/MeiGen-AI/InfiniteTalk) - Audio-driven model that generates unlimited-length talking videos, re-syncing lips, head and body to new audio (built on Wan). `OSS`

### AI Video Editing

- [Descript](https://www.descript.com) - Video and podcast editor where you cut footage by editing the transcript, with the Underlord AI assistant, Studio Sound, filler-word removal and AI voices. `Freemium`
- [CapCut](https://www.capcut.com) - ByteDance's video and photo editor with auto captions, background removal, AI generation (Seedance, Veo) and the EditPilot timeline assistant. `Freemium`
- [Captions](https://captions.ai) - Mobile and web editor that auto-cuts talking videos, adds B-roll, captions and translations, and offers AI-twin avatars. `Freemium`

**[⬆ back to top](#-contents)**

## 🎧 <a name="audio-music--voice"></a>Audio, Music & Voice

Music and sound-effect generation, text-to-speech, voice cloning and audio cleanup.

### Music Generation — Services

- [Suno](https://suno.com/pricing) - Text/lyrics-to-song generator with vocals (v6 models). `Freemium`
- [ElevenLabs Music](https://elevenlabs.io/music) - Text-to-music with vocals or instrumental, plus API. `Freemium`
- [AIVA](https://www.aiva.ai/pricing) - Composition assistant that generates editable tracks with MIDI export, aimed at soundtrack-style music. `Freemium` `NC`
- [Lyria 3.5 (Gemini API)](https://aistudio.google.com/docs/music-generation) - Google API for full songs (`lyria-3.5`) or 30-second clips (`lyria-3-clip-preview`) from text or image prompts. `Paid`
- [Stable Audio](https://stability.ai/stable-audio) - Stability AI's web app and API for music and SFX (Stable Audio 3.0 Large is API-only). `Freemium`

### Music Generation — Open Models

- [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) - Fast local song generator with text-to-music, covers, repainting (editing a section), stem separation and LoRA training; runs on CUDA, Mac, AMD and Intel. `OSS`
- [YuE](https://github.com/multimodal-art-projection/YuE) - Lyrics-to-full-song model (now YuE2) that first writes an editable melody/chord plan, then renders vocals and accompaniment. `OSS` `NC`
  - git: `git clone https://github.com/multimodal-art-projection/YuE.git`
- [Stable Audio 3](https://github.com/Stability-AI/stable-audio-3) - Inference and LoRA fine-tuning library for open Stable Audio 3 Medium/Small models (music and SFX) with inpainting and continuation. `OSS`
- [AudioCraft](https://github.com/facebookresearch/audiocraft) - Meta's reference library for MusicGen (music) and AudioGen (SFX). `OSS` `NC`
  - pip: `python -m pip install -U audiocraft`

### Adaptive / Real-Time Music

- [Magenta RealTime](https://github.com/magenta/magenta-realtime) - Open models for streaming music generation steered live by text, audio prompts and MIDI (MRT2), or generating an accompaniment for an input track (MRT3); ships an AUv3 plugin and a C++ engine. `OSS`
  - uv: `uv pip install "magenta-rt[mlx]"`

### Sound Effects (Text-to-SFX & Video-to-Audio)

- [ElevenLabs Sound Effects](https://elevenlabs.io/sound-effects) - Text-to-SFX with seamless-loop option, clips up to 30 s, and an API. `Freemium` `NC`
- [Stable Audio 3 Small-SFX](https://huggingface.co/stabilityai/stable-audio-3-small-sfx) - 433M-parameter text-to-SFX model that runs on CPU and supports inpainting/extension. `OSS`
- [MMAudio](https://github.com/hkchengrex/MMAudio) - Video-to-audio (foley) and text-to-audio synthesis that syncs sounds to on-screen action. `OSS` `NC`
  - git: `git clone https://github.com/hkchengrex/MMAudio.git`
- [Woosh](https://github.com/SonyResearch/Woosh-SFX) - Sony AI's sound-effect foundation model for text-to-audio and video-to-audio. `OSS` `NC`

### Voice / TTS — Services

- [ElevenLabs Text to Speech](https://elevenlabs.io/text-to-speech) - Expressive TTS (Eleven v4, Flash v2.5 for low latency), voice cloning, voice design, multi-speaker dialogue and streaming API. `Freemium` `NC`

### Voice / TTS — Open Models

- [Kokoro](https://github.com/hexgrad/kokoro) - Tiny 82M-parameter TTS that is fast enough for cheap bulk or on-device narration. `OSS`
  - pip: `pip install kokoro`
- [Chatterbox](https://github.com/resemble-ai/chatterbox) - Zero-shot voice-cloning TTS family (Multilingual V3, Turbo 350M, Nano 110M for CPU) with paralinguistic tags like `[laugh]`; the README marks it as retired research, unmaintained since August 2026. `OSS`
  - pip: `pip install chatterbox-tts`
- [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) - Multilingual TTS with voice design from a text description (handy for inventing NPC voices) and 3-second voice cloning. `OSS`
  - pip: `pip install -U qwen-tts`
- [Fun-CosyVoice](https://github.com/QwenAudio/CosyVoice) - Multilingual zero-shot TTS (CosyVoice 3) with training and inference scripts. `OSS`
- [Dia](https://github.com/nari-labs/dia) - Dialogue TTS that writes multi-speaker conversations with nonverbals (laughs, coughs) in one pass. `OSS`
  - pip: `pip install git+https://github.com/nari-labs/dia.git`
- [Fish Speech](https://github.com/fishaudio/fish-speech) - High-quality multilingual TTS and voice cloning (latest: Fish Audio Drama 3). `OSS`
- [IndexTTS](https://github.com/index-tts/index-tts) - Zero-shot TTS (IndexTTS-2.5) with emotion control from reference audio, vectors or text, plus speed control. `OSS`
- [F5-TTS](https://github.com/SWivid/F5-TTS) - Flow-matching zero-shot voice-cloning TTS, popular for fine-tuning. `OSS` `NC`
  - pip: `pip install f5-tts`
  - Docker: `docker container run --rm -it --gpus=all --mount 'type=volume,source=f5-tts,target=/root/.cache/huggingface/hub/' -p 7860:7860 ghcr.io/swivid/f5-tts:main f5-tts_infer-gradio --host 0.0.0.0`
- [Piper](https://github.com/OHF-Voice/piper1-gpl) - Lightweight local neural TTS (successor to rhasspy/piper) suited to runtime/in-game speech on low-end hardware. `OSS`
  - pip: `pip install piper-tts`

### Voice Conversion

- [RVC WebUI](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) - Retrieval-based voice conversion: train a voice on ~10 min of audio and re-voice recorded lines. `OSS`

### Stem Separation & Audio Cleanup

- [Ultimate Vocal Remover GUI](https://github.com/Anjok07/ultimatevocalremovergui) - Desktop GUI for separating vocals and instruments using MDX-Net, Demucs, VR and RoFormer models. `OSS`
- [python-audio-separator](https://github.com/nomadkaraoke/python-audio-separator) - CLI/Python package that runs UVR models (BS-RoFormer, MDX, Demucs, VR) for stems, denoise and de-reverb in batch pipelines. `OSS`
  - pip (CPU): `pip install "audio-separator[cpu]"`
  - pip (GPU): `pip install "audio-separator[gpu]"`
- [Demucs](https://github.com/adefossez/demucs) - Hybrid Transformer music source separation (drums/bass/vocals/other); maintained fork by the original author. `OSS`
  - uvx: `uvx demucs MY_TRACK.mp3`
  - uv: `uv tool install demucs`
- [DeepFilterNet](https://github.com/Rikorose/DeepFilterNet) - Real-time 48 kHz speech denoiser (CLI, Python, LADSPA plugin) for cleaning VO takes. `OSS`
  - pip: `pip install deepfilternet`

### Middleware Integrations

- [Wwise Similar Sound Search](https://ai.sony/news/sony-ai-and-audiokinetic-partner-to-create-first-ai-powered-text-to-audio-and-audio-to-audio-sound-effect-search-tool-for-professional-production) - Sony AI and Audiokinetic text-to-audio and audio-to-audio search for SFX libraries inside Wwise (from 2025.1). `Paid`

**[⬆ back to top](#-contents)**

## 🧊 <a name="3d--animation"></a>3D & Animation

Text-to-3D and image-to-3D, AI texturing, rigging and motion generation.

### Open 3D Generation Models

- [TRELLIS.2](https://github.com/microsoft/TRELLIS.2) - Microsoft's 4B-parameter image-to-3D model that outputs textured meshes with PBR materials, using its O-Voxel sparse structure. `OSS`
- [Pixal3D](https://github.com/TencentARC/Pixal3D) - Tencent ARC image-to-3D model built on the TRELLIS.2 backbone, with geometry aligned tightly to the input image; inference and training code included. `OSS`
- [Hunyuan3D 2.1](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) - Tencent's open image-to-3D shape and PBR texture-painting pipeline; the [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) repo (~15.7k) adds mini/turbo models and a Blender add-on. `OSS`
- [SAM 3D Objects](https://github.com/facebookresearch/sam-3d-objects) - Meta model that reconstructs textured 3D objects from a single image, including objects in cluttered real photos. `OSS`
- [PartCrafter](https://github.com/wgsxm/PartCrafter) - Generates a 3D mesh from one image as separate, semantically meaningful parts, which is useful for props you want to split or animate. `OSS`
- [ComfyUI-3D-Pack](https://github.com/MrForExample/ComfyUI-3D-Pack) - ComfyUI nodes that wrap many 3D generators (Hunyuan3D, TRELLIS, TripoSG and others) plus mesh and texture utilities in one node graph. `OSS`
  - git: `git clone https://github.com/MrForExample/ComfyUI-3D-Pack.git`

### 3D Generation Services

- [Meshy](https://www.meshy.ai/) - Text- and image-to-3D with PBR texturing, a low-poly/smart-topology mode with adjustable poly count, retexturing, auto-rigging and 600+ animation presets; has Unity, Unreal, Godot, Roblox and Blender plugins. `Freemium`
- [Tripo](https://www.tripo3d.ai/) - Text- and image-to-3D with the H-series models for high-detail assets, Smart Mesh P1.0 for fast low-poly output, and P2.0 for native quad topology (up to 25k quads) with part regeneration. `Freemium`
- [Rodin (Hyper3D)](https://hyper3d.ai/) - Image- and text-to-3D generator (Gen-2.5) that outputs clean topology, UVs and PBR materials. `Freemium`
- [Sloyd](https://www.sloyd.ai/) - Text- and image-to-3D aimed at game props, with refinement, texturing, rigging and export. `Freemium`
- [Kaedim](https://www.kaedim3d.com/) - Production service that combines AI generation with artist cleanup to deliver game-ready assets for studios. `Paid`

### Texturing & PBR Materials

- [StableGen](https://github.com/sakalond/StableGen) - Blender add-on that projects multi-view Stable Diffusion/FLUX images (through ComfyUI) onto your own meshes to texture them. `OSS`
- [Dream Textures](https://github.com/carson-katri/dream-textures) - Blender add-on for Stable Diffusion inside the shader and image editors: seamless textures, texture projection onto scenes, and img2img. `OSS`
- [Substance 3D Sampler](https://www.adobe.com/products/substance3d/apps/sampler.html) - Adobe's material authoring tool whose AI "Image to Material" turns a photo into a delighted, tileable PBR material (albedo, roughness, normal, height). `Paid` `NC`

### Auto-Rigging

- [UniRig](https://github.com/VAST-AI-Research/UniRig) - Predicts a skeleton and skin weights for arbitrary meshes (humanoids, animals, objects); its successor [SkinTokens](https://github.com/VAST-AI-Research/SkinTokens) (MIT, ~0.8k) handles both steps in one model. `OSS`
- [Make-It-Animatable](https://github.com/jasongzy/Make-It-Animatable) - Predicts joints, skin weights and pose for humanoid character meshes to make them animation-ready; v2 uses a Hunyuan3D 2.1 backbone and integrates with Blender. `OSS`
- [AccuRIG 2](https://actorcore.reallusion.com/auto-rig) - Reallusion's desktop auto-rigger that exports a body and finger rig as FBX or USD and can preview 4,500+ ActorCore motions in the app. `Free`
- [Mixamo](https://www.mixamo.com/) - Adobe's web auto-rigger and humanoid animation library. `Free`

### Motion Generation & Video Mocap

- [Kimodo](https://github.com/nv-tlabs/kimodo) - NVIDIA text-to-motion diffusion model with keyframe and path constraints, trained on commercially licensed optical mocap; checkpoints for SOMA, SMPL-X and Unitree G1 skeletons. `OSS`
  - pip: `pip install git+https://github.com/nv-tlabs/kimodo.git`
  - pip (demo): `pip install "kimodo[all] @ git+https://github.com/nv-tlabs/kimodo.git"`
- [HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0) - Tencent billion-parameter text-to-motion model covering 200+ motion categories, including game-style actions. `OSS`
- [GVHMR](https://github.com/zju3dv/GVHMR) - Recovers world-grounded human motion (SMPL) from a single monocular video. `OSS` `NC`
- [SAM 3D Body](https://github.com/facebookresearch/sam-3d-body) - Meta model that estimates full-body 3D human mesh and pose from images, usable as a single-view mocap front end. `OSS`
- [FreeMoCap](https://github.com/freemocap/freemocap) - Free markerless motion capture from multiple ordinary webcams, with Blender export. `OSS`
  - pip (GPU): `pip install freemocap[cuda]`
  - pip (CPU): `pip install freemocap[cpu]`
- [Rokoko Vision](https://www.rokoko.com/products/vision) - Mocap from a single video with no suit, now part of Rokoko Create; BVH export needs a paid plan. `Freemium`
- [QuickMagic](https://www.quickmagic.ai/) - Converts video or text into editable body, hand and face motion data with exports for Blender, Unreal, Unity and Maya. `Freemium`
- [DeepMotion](https://www.deepmotion.com/) - Animate 3D (video to animation) and SayMotion (text to animation), both with APIs. `Freemium` `NC`
- [Move.ai](https://move.ai/) - Markerless mocap from multi-camera video, aimed at production studios. `Paid`
- [Cascadeur](https://cascadeur.com/) - Keyframe animation tool with AI-assisted posing, physics, mocap cleanup and AI motion generation; the free plan is for non-commercial use. `Freemium`

### 3D Scenes, Worlds & Gaussian Splats

- [Marble (World Labs)](https://www.worldlabs.ai/) - Generates explorable 3D worlds from text or images and exports Gaussian splats (SPZ/PLY), collider meshes and textured GLB meshes; Marble closes on January 8, 2027 and takes no new accounts, with World Labs' Atlas as its successor. `Freemium`
- [HunyuanWorld 1.0](https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0) - Generates explorable, mesh-exportable 360° 3D worlds from text or an image. `OSS`
- [HunyuanWorld-Voyager](https://github.com/Tencent-Hunyuan/HunyuanWorld-Voyager) - Generates world-consistent RGB-D video along a camera path from one image, which can be turned into point clouds or 3D scenes. `OSS`
- [Lyra](https://github.com/nv-tlabs/lyra) - NVIDIA generative 3D world models (Lyra 1.0/2.0) that distill video diffusion into explorable 3D Gaussian scenes; the Lyra 2.0 weights are for research use only. `OSS` `NC`
- [Jawset Postshot](https://www.jawset.com/) - Local Windows and macOS app that trains Gaussian splat and radiance-field scenes from photos or video, with Unreal Engine and After Effects integrations. `Freemium`
- [gsplat](https://github.com/nerfstudio-project/gsplat) - CUDA-accelerated Gaussian splatting training and rasterization library used by many splat pipelines. `OSS`
  - pip: `pip install gsplat`

### Blender AI Add-ons

- [BlenderMCP](https://github.com/ahujasid/mcp-for-blender) - Connects Blender to LLM agents through MCP so they can model, set up materials and scenes, and pull assets from Poly Haven, Sketchfab, Hyper3D Rodin and Hunyuan3D (repo now named mcp-for-blender). `OSS`
  - uvx: `uvx mcp-for-blender setup`

**[⬆ back to top](#-contents)**

## 🎮 <a name="game-development"></a>Game Development

Engine MCP servers, sprite and pixel-art tools, in-game AI, and generative world models.

### Official Engine AI & MCP

- [Unity AI](https://unity.com/features/ai) - Unity's in-editor Assistant, plus a free MCP server and CLI that let outside agents drive the Unity 6+ Editor; it is in beta and replaces the deprecated Muse. `Freemium`
  - winget: `winget install Unity.CLI`
  - brew: `brew install --cask unity-cli`
- [Unity Agent Plugin](https://github.com/Unity-Technologies/unity-agent-plugin) - Official Unity plugin for Claude Code, Codex, Grok and Antigravity that installs Unity skills, and the Unity CLI. `Free`
  - Claude Code: `/plugin marketplace add Unity-Technologies/unity-agent-plugin`
  - Claude Code: `/plugin install unity@unity-agent-plugin`
- [Unreal MCP](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor) - Experimental MCP server built into the Unreal Editor (5.8+) that exposes actors, Blueprints and materials as tools, and can run Claude Code, Codex or Cursor in the Unreal Assistant panel. `Free`
- [Unreal Engine Skills for Claude Code](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) - Epic's official Claude Code plugin with skills for driving the editor through Unreal MCP and for writing new toolsets and agent skills. `OSS`
  - Claude Code: `/plugin install unreal-engine-skills-for-claude-code@claude-plugins-official`
- [Roblox Studio MCP Server](https://create.roblox.com/docs/studio/mcp) - MCP server built into Studio that lets external agents read the data model, edit scripts, run Luau, insert models and control play mode. `Free`
- [Roblox Assistant](https://create.roblox.com/docs/assistant/guide) - Studio's built-in AI agent that edits the data model and scripts, inserts Creator Store assets, and generates materials and meshes. `Free`
- [GameMaker CLI (gm-cli)](https://github.com/YoYoGames/gm-cli) - Official GameMaker CLI with an MCP server (`gm-cli resourcetool mcp`) for editing project resources without the IDE, plus AGENTS.md/Claude setup and manual search. `OSS`
  - npm: `npm install -g @gamemaker/gm-cli@latest`
  - npx: `npx @gamemaker/gm-cli@latest init`
- [Blender Lab MCP Server](https://www.blender.org/lab/mcp-server/) - Blender Foundation's official MCP server and add-on (Blender 5.1+) that gives agents access to Blender's Python API and docs for scene analysis and scripting. `OSS`
  - pip: `pip install git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp`
- [s&box MCP Server](https://sbox.game/dev/doc/editor/mcp-server) - MCP server built into the s&box editor that lets agents edit scenes and GameObjects, search assets, enter play mode, read the console and take screenshots. `Free`
  - Claude Code: `claude mcp add sbox -- "<engine>/bin/managed/sbox-cli.exe" --connect`
- [Defold Automation Bridge](https://github.com/defold/extension-automation-bridge) - Official debug-only extension that lets agents inspect a running Defold game and send it input; Defold's [AI agents manual](https://defold.com/manuals/ai-agents) covers using it alongside the editor HTTP API. `OSS`

### Community Engine MCP Servers

- [Unity MCP (Coplay)](https://github.com/CoplayDev/unity-mcp) - Most popular community bridge between MCP clients and the Unity Editor for managing assets, scenes, scripts and editor automation. `OSS`
  - Unity UPM: `https://github.com/CoplayDev/unity-mcp.git?path=/MCPForUnity#main`
  - OpenUPM: `openupm add com.coplaydev.unity-mcp`
- [Unity-MCP (IvanMurzak)](https://github.com/IvanMurzak/Unity-MCP) - Unity AI toolkit with MCP tools, skills and a CLI that works in both the Editor and running game builds. `OSS`
  - OpenUPM: `openupm add com.ivanmurzak.unity.mcp`
  - npm: `npm install -g unity-mcp-cli`
- [mcp-unity](https://github.com/CoderGamester/mcp-unity) - MCP plugin connecting the Unity Editor to Cursor, Claude Code, Codex and other clients. `OSS`
  - Unity UPM: `https://github.com/CoderGamester/mcp-unity.git`
- [Unreal Engine MCP (flopperam)](https://github.com/flopperam/unreal-engine-mcp) - MCP server for controlling a live Unreal Editor in natural language, with strong level and world-building tools; it is now owned by Aura. `OSS`
  - Claude Code: `claude mcp add -H "Authorization: Bearer YOUR_API_KEY" --transport http flopperam-unreal https://agent.flopperam.com/mcp`
- [ue-mcp](https://github.com/db-lyon/ue-mcp) - Broad Unreal Engine toolkit that exposes editor, asset and project operations as MCP tools. `OSS`
  - npx: `npx ue-mcp init`
- [Godot AI](https://github.com/hi-godot/godot-ai) - Editor plugin that hosts an MCP server inside Godot, with a status dock and a large set of scene, script and node tools. `OSS`
- [Godot MCP (Coding-Solo)](https://github.com/Coding-Solo/godot-mcp) - Widely used MCP server for launching the Godot editor, running projects and capturing debug output. `OSS`
  - Claude Code: `claude mcp add godot -- npx @coding-solo/godot-mcp`
- [Godot MCP Pro](https://github.com/youichi-uda/godot-mcp-pro) - Godot 4 addon with 197 MCP tools for scenes, animation, physics, shaders and input simulation; the addon is open source and the server costs $15. `Paid`
- [Ziva](https://ziva.sh) - AI plugin and agent for Godot 4 that reads the scene tree, edits nodes, writes GDScript and debugs editor errors. `Freemium`
  - curl: `curl -fsSL https://ziva.sh/install.sh | bash`
  - PowerShell: `irm https://ziva.sh/install.ps1 | iex`
- [Blender MCP](https://github.com/ahujasid/blender-mcp) - Most-starred community add-on and MCP server (renamed "MCP for Blender") for letting LLMs build and modify Blender scenes. `OSS`
  - uvx: `uvx mcp-for-blender setup`
  - Claude Code: `claude mcp add blender uvx mcp-for-blender`
- [bevy_brp](https://github.com/natepiano/bevy_brp) - MCP server and extras plugin that let agents inspect and mutate running Bevy apps over the Bevy Remote Protocol, including screenshots and input. `OSS`
  - cargo: `cargo install bevy_brp_mcp`
- [threejs-devtools-mcp](https://github.com/DmitriyGolub/threejs-devtools-mcp) - MCP server for inspecting and editing live Three.js scenes, materials, shaders and lights from any agent. `OSS`
  - Claude Code: `claude mcp add threejs-devtools-mcp -- npx threejs-devtools-mcp`
- [Cocos MCP Server](https://github.com/DaxianLee/cocos-mcp-server) - One-click Cocos Creator (3.8+) extension that exposes scene, node, component and asset operations as MCP tools; source is public but the README forbids commercial use. `Free` `NC`
  - Claude Code: `claude mcp add --transport http cocos-creator http://127.0.0.1:3000/mcp`
- [Defold MCP](https://github.com/Fulviuus/defold-mcp) - MCP server and desktop app that let agents build, bundle, run, hot-reload and inspect Defold projects. `OSS`

### Engine Coding Agents & Skills

- [Aura](https://www.tryaura.dev/) - AI agent for Unreal (5.4+) and Unity that builds features and playtests its own work, and runs in the editor, in Claude Code/Codex, or in an IDE; it absorbed Coplay. `Paid`
- [Bezi](https://www.bezi.com/) - Agentic workspace for Unity and Unreal that indexes scenes and prefabs, then debugs, writes code and shaders, and runs in-engine tasks. `Freemium`
- [Ludus AI](https://ludusengine.com/) - In-editor toolkit for UE 5.5-5.8 that generates and debugs Blueprints and C++, creates assets, and has an MCP server for external agents. `Paid`
  - Claude Code: `claude mcp add --transport http ludus https://mcp.ludusengine.com/mcp`
- [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) - Claude Code setup with 49 agents and 75 workflow skills organized as a game studio hierarchy for Godot, Unity and Unreal projects. `OSS`
  - git: `git clone https://github.com/Donchitos/Claude-Code-Game-Studios.git my-game`

### Sprites & Pixel Art

- [PixelLab](https://www.pixellab.ai) - Pixel art generator for game assets with 4- and 8-direction character rotations, skeleton- and text-driven animation, tilesets (top-down, side-scroller, isometric, hex), an Aseprite extension, an API, and a [hosted MCP server](https://www.pixellab.ai/mcp). `Freemium`
  - Claude Code: `claude mcp add pixellab https://api.pixellab.ai/mcp -t http -H "Authorization: Bearer YOUR_SECRET"`
- [Retro Diffusion](https://retrodiffusion.ai) - Pixel-art-specific models with sprite animation (4-16 frame sheets), seamless tiles and tile objects, a REST API, and an [MCP server](https://github.com/Retro-Diffusion/retro-diffusion-mcp). `Paid`
  - Claude Code: `/plugin marketplace add Retro-Diffusion/retro-diffusion-mcp`
  - Claude Code: `/plugin install pixel-art@retro-diffusion`
- [Sprite Fusion](https://www.spritefusion.com) - Free browser tilemap editor that exports to Unity, Godot, Defold, Phaser, Bevy and others, plus a pixel art generator for props and animated sprites. `Freemium`
- [Ludo.ai](https://ludo.ai/features/sprite-generator) - Generates sprites from text or art and animates them into sprite sheets from motion prompts, keyframes, reference video or presets, with 8-direction re-rendering, TexturePacker JSON and normal-map export. `Freemium`
  - npm: `npm install -g @ludoai/cli`
  - Claude Code: `claude mcp add --transport http ludo https://mcp.ludo.ai/mcp --header "Authorization: ApiKey YOUR_API_KEY"`
- [AutoSprite](https://www.autosprite.io) - Turns one character image or prompt into idle/walk/run/jump/attack sprite sheets with atlas data for Unity, Godot, GameMaker, Phaser and others. `Freemium`
  - Claude Code: `claude mcp add --transport http --scope user autosprite https://www.autosprite.io/api/mcp`
- [God Mode AI](https://www.godmodeai.co) - Animates an uploaded character into sprite sheets or MP4s in side-scroller, top-down and 8-direction isometric views. `Paid`
  - npx: `npx skills add lyogavin/godmodeai-sprites-skill`
- [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) - Claude Code / Codex skill that animates an approved character still with image-to-video, then keys, loops and exports the frames using deterministic Python tools. `OSS`
  - Claude Code: `claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills`
  - Claude Code: `claude plugin install agent-sprite-forge@agent-sprite-forge`
- [Sprite Sheet Creator](https://github.com/blendi-remade/sprite-sheet-creator) - Web app that generates pixel-art characters and consistent per-animation sprite sheets through fal.ai models; source is public but the repo has no license. `Free`
- [PixelAI](https://red335.itch.io/pixelai-local-ai-directly-in-aseprite) - Free Aseprite extension that drives a local Stable Diffusion server for pixel-art generation. `Free`

### Pixel-Art Cleanup

- [Pixel Art Fixer](https://github.com/Retro-Diffusion/pixel-art-fixer) - Open-source tool from Retro Diffusion that converts fake or blurry AI pixel art to a true pixel grid and palette. `OSS`
- [Sprite Fusion Pixel Snapper](https://github.com/Hugo-Dz/spritefusion-pixel-snapper) - Snaps messy AI-generated pixel art to a consistent grid and a strict quantized palette. `OSS`
  - cargo: `cargo install spritefusion-pixel-snapper`
  - brew: `brew install Hugo-Dz/tap/spritefusion-pixel-snapper`
- [unfake.js](https://github.com/jenissimo/unfake.js) - Browser/JS library that detects pixel scale, downscales AI pixel art and cleans up its palette. `OSS`
- [proper-pixel-art](https://github.com/KennethJAllen/proper-pixel-art) - Python CLI/library that recovers true-resolution pixel art from AI or upscaled images, with color-count control. `OSS`
  - pip: `pip install proper-pixel-art`
  - uv: `uv add proper-pixel-art`
- [PixelOE](https://github.com/KohakuBlueleaf/PixelOE) - Detail-aware downscaler that turns high-resolution images into pixel art without AI, and works well as a post-process step. `OSS`
  - pip: `pip install pixeloe`
  - git (ComfyUI): `git clone https://github.com/KohakuBlueleaf/PixelOE`
- [ComfyUI-PixelArt-Detector](https://github.com/dimtoneff/ComfyUI-PixelArt-Detector) - ComfyUI nodes for pixel-art downscaling, palette reduction and palette swapping inside a workflow. `OSS`
  - git (ComfyUI): `git clone https://github.com/dimtoneff/ComfyUI-PixelArt-Detector`

### Game Asset Platforms

- [Scenario](https://www.scenario.com) - Game-focused generation platform where you train custom style models on your own art and chain image, 3D and video models into workflows, with an API and an MCP server. `Freemium`
- [Layer](https://layer.ai) - Studio-oriented asset platform with LoRA style training, sprite sheets, inpainting and upscaling, plus engine plugins (Unity, Unreal, Godot), a REST API and an MCP server. `Freemium`
  - Claude Code: `claude mcp add --transport http Layer https://mcp.app.layer.ai/mcp`
- [Recraft](https://www.recraft.ai/generate/icons) - Generates style-consistent icon sets of up to six at a time, useful for UI and inventory icons; a separate vector generator exports SVG. `Freemium`

### In-Game AI & NPCs

- [LLMUnity](https://github.com/undreamai/LLMUnity) - Unity package that runs local llama.cpp models (via LlamaLib) on PC, mobile and VR, with built-in RAG, function calling and grammar-constrained output. `OSS`
  - Unity UPM: `https://github.com/undreamai/LLMUnity.git`
- [NobodyWho](https://github.com/nobodywho-ooo/nobodywho) - Rust/llama.cpp library for local LLM dialogue with type-safe tool calling, plus on-device STT/TTS, with bindings for Godot, Python, Flutter, Swift, Kotlin and React Native. `OSS`
  - pip: `pip install nobodywho`
  - npx: `npx skills add https://github.com/nobodywho-ooo/nobodywho --skill nobodywho`
- [Llama-Unreal](https://github.com/getnamo/Llama-Unreal) - Unreal Engine plugin that embeds llama.cpp for local LLMs, with RAG, multimodal input and Whisper speech-to-text. `OSS`
- [LLamaSharp](https://github.com/SciSharp/LLamaSharp) - C#/.NET bindings for llama.cpp, usable from Unity, Godot (C#) and other .NET engines. `OSS`
  - NuGet console: `Install-Package LLamaSharp`
- [NVIDIA In-Game Inferencing SDK (NVIGI)](https://developer.nvidia.com/rtx/in-game-inferencing) - In-process C++ inference manager for running local LLM, ASR, TTS and embedding models (TensorRT, ONNX Runtime, llama.cpp backends) alongside game rendering. `Free`
- [Sentis (Unity Inference Engine)](https://docs.unity3d.com/Packages/com.unity.ai.inference@2.6/manual/index.html) - Unity's official runtime for running ONNX, LiteRT and exported PyTorch models on CPU/GPU across all Unity platforms (renamed from Inference Engine back to Sentis in 2.4). `Free`
- [Player2](https://player2.game) - AI platform with free and credit-based model access for game characters, with SDKs/plugins for Unity, Godot and Defold. `Freemium`
- [Convai](https://convai.com) - Hosted conversational-agent platform with Unity, Unreal, three.js and Web SDKs; now positioned mainly toward enterprise XR/simulation rather than games. `Paid`
- [WebLLM](https://github.com/mlc-ai/web-llm) - In-browser LLM inference on WebGPU with an OpenAI-compatible API, suitable for web games. `OSS`
  - npm: `npm install @mlc-ai/web-llm`
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) - C/C++ port of OpenAI Whisper for fast offline speech recognition on CPU/GPU, easy to embed in engines. `OSS`
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) - Offline streaming ASR, TTS, VAD and keyword spotting on ONNX Runtime with bindings for C/C++, C#, mobile and WASM. `OSS`
  - pip: `pip install sherpa-onnx sherpa-onnx-bin`
- [Moonshine](https://github.com/moonshine-ai/moonshine) - Low-latency on-device streaming STT and TTS toolkit for desktop, mobile, WASM and Raspberry Pi. `OSS` `NC`
  - pip: `pip install moonshine-voice`
  - npx: `npx skills add moonshine-ai/moonshine --skill moonshine-voice`

### World Models & Generative Engines

- [Project Genie](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/project-genie/) - Google DeepMind/Labs prototype for generating and exploring short interactive worlds from text and images. `Paid`
- [Muse / WHAM](https://www.microsoft.com/en-us/research/project/wham/) - Microsoft Research's World and Human Action Model trained on Bleeding Edge gameplay; WHAM-1.6B weights, sample data and demonstrator released for researchers on Azure AI Foundry. `Free`
- [GameNGen](https://gamengen.github.io) - Research showing a diffusion model can simulate DOOM in real time at 20 fps on one TPU (ICLR 2025). `Free`
- [Oasis 500M](https://huggingface.co/Etched/oasis-500m) - Open weights of Decart/Etched's action-conditioned Minecraft-like world model. `OSS`
- [Matrix-Game](https://github.com/SkyworkAI/Matrix-Game) - Skywork's open interactive world models; v4.0 neurally re-renders low-poly engine frames in real time on consumer RTX GPUs. `OSS`
- [Hunyuan-GameCraft](https://github.com/Tencent-Hunyuan/Hunyuan-GameCraft-1.0) - Tencent model generating playable game video from an image, prompt and keyboard/mouse input (24-80 GB VRAM). `OSS`
- [DIAMOND](https://github.com/eloialonso/diamond) - Diffusion world model research (NeurIPS 2024) with playable Atari and CS:GO models. `OSS`
- [Awesome Interactive World Model](https://github.com/EasonTuT/Awesome-Interactive-World-Model) - Curated, regularly updated list of interactive/playable world model papers marking which are open source. `OSS`

### Design, Playtesting & Localization

- [modl.ai](https://modl.ai) - AI QA bots that play builds via screen and input without SDK integration, producing bug reports with video, logs and severity; best on mobile/UI-driven games. `Paid`
- [nunu.ai](https://nunu.ai) - Multimodal AI agents that play and test games on PC and mobile via touch/keyboard/mouse, with optional SDK. `Freemium`
- [Unity ML-Agents](https://github.com/Unity-Technologies/ml-agents) - Toolkit for training reinforcement-learning agents in Unity scenes, used for game-playing bots, automated testing and NPC behavior. `OSS`
  - pip: `python -m pip install mlagents==1.1.0`
- [Ludo.ai](https://ludo.ai) - Game ideation and design-document tool with idea generator, design Q&A, API/MCP server and Unity plugin. `Freemium`
  - Claude Code: `claude mcp add --transport http ludo https://mcp.ludo.ai/mcp --header "Authorization: ApiKey YOUR_API_KEY"`
  - npm: `npm install -g @ludoai/cli`
- [RuleSmith](https://github.com/Adonis-galaxy/RuleSmith) - Research code pairing LLM self-play agents with Bayesian optimization to auto-balance game rule parameters. `OSS`
- [MarioGPT](https://github.com/shyamsn97/mario-gpt) - Text-prompted Super Mario level generation with a fine-tuned GPT-2, a reference example of LLM-based PCG. `OSS`
  - pip: `pip install mario-gpt`
- [Crowdin AI Localization](https://crowdin.com/ai-localization) - Localization platform with LLM pipelines that use glossaries, screenshots and style guides, plus placeholder/plural QA checks. `Freemium`

### Learning & Showcases

- [Artificial Intelligence and Games](https://gameaibook.org) - Textbook by Yannakakis and Togelius covering game-playing AI, content generation and player modeling (2nd ed., 2025). `Paid`
- [Procedural Content Generation in Games](https://pcgbook.com) - Textbook by Shaker, Togelius and Nelson with all chapters free as author PDFs. `Free`
- [AI and Games](https://www.aiandgames.com) - Tommy Thompson's newsletter on research and applications of AI in commercial games. `Freemium`
- [Hugging Face ML for Games Course](https://huggingface.co/learn/ml-games-course/unit0/introduction) - Self-paced Unity-based course on LLM NPCs, local vs. API inference and AI tools in the pipeline. `Free`
- [Awesome LLM Game Agent Papers](https://github.com/git-disl/awesome-LLM-game-agent-papers) - Curated paper list on LLM-based agents that play and act in games. `OSS`
- [AI Town](https://github.com/a16z-infra/ai-town) - Deployable town simulation where LLM agents live and chat, running locally on Ollama by default (Convex + PixiJS). `OSS`
- [Generative Agents](https://github.com/joonspk-research/generative_agents) - Stanford's original "Smallville" generative-agents simulation code that inspired AI Town and many NPC systems. `OSS`
- [Interactive LLM Powered NPCs](https://github.com/AkshitIreddy/Interactive-LLM-Powered-NPCs) - Mod layer that adds voice/LLM conversations to NPCs in existing games without modifying the game. `OSS`

**[⬆ back to top](#-contents)**

## 📚 <a name="learning--community"></a>Learning & Community

Courses, docs, leaderboards, newsletters and communities to stay current.

### Courses

- [Claude Academy](https://academy.claude.com/) - Anthropic's official courses on using Claude, the Claude API, MCP and Claude Code. `Free`
- [DeepLearning.AI Courses](https://www.deeplearning.ai/courses) - Short courses and specializations on LLMs, agents, RAG and ML, made with industry partners. `Freemium`
- [Practical Deep Learning for Coders](https://course.fast.ai/) - fast.ai's top-down, code-first deep learning course. `Free`
- [Hugging Face Learn](https://huggingface.co/learn) - Hands-on courses on LLMs, agents, diffusion, audio and reinforcement learning using the Hugging Face ecosystem. `Free`
- [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html) - Andrej Karpathy's video series that builds neural networks and a GPT from scratch. `Free`
- [OpenAI Academy](https://academy.openai.com/) - OpenAI's learning hub with workshops and guides on using ChatGPT and the OpenAI API. `Free`
- [LLMs from Scratch](https://github.com/rasbt/LLMs-from-scratch) - Sebastian Raschka's step-by-step code for building a ChatGPT-like LLM in PyTorch. `Free`

### Official Docs & Cookbooks

- [Claude Platform Docs](https://platform.claude.com/docs/en/home) - Anthropic's official documentation for the Claude API, tools and agent features. `Free`
- [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks) - Anthropic's notebooks and recipes showing common patterns for building with Claude. `Free`
- [OpenAI Cookbook](https://developers.openai.com/cookbook) - Example code and guides for common tasks with the OpenAI API. `Free`

### Leaderboards & Benchmarks

- [Arena](https://arena.ai/leaderboard) - Crowdsourced leaderboard (formerly LMArena) that ranks text, coding, vision, image and video models by human preference votes. `Free`
- [Artificial Analysis](https://artificialanalysis.ai/) - Independent comparisons of model quality, price, speed and API providers. `Free`
- [SWE-bench](https://www.swebench.com/) - Leaderboards that score models and agents on fixing real GitHub issues. `Free`
- [LiveBench](https://livebench.ai/) - Regularly refreshed benchmark built to resist test-set contamination. `Free`
- [Terminal-Bench](https://www.tbench.ai/) - Benchmark that measures how well AI agents complete tasks in a real terminal. `Free`
- [Epoch AI](https://epoch.ai/) - Research group that publishes data, trends and benchmark results on AI progress and compute. `Free`

### Newsletters, Blogs & Podcasts

- [Latent Space](https://latent.space/) - Newsletter and podcast for AI engineers, now also home to the daily AINews digest. `Freemium`
- [The Batch](https://www.deeplearning.ai/the-batch/) - DeepLearning.AI's weekly AI news newsletter with commentary by Andrew Ng. `Free`
- [Import AI](https://importai.substack.com/) - Jack Clark's weekly newsletter on AI research and policy. `Free`
- [Simon Willison's Weblog](https://simonwillison.net/) - Frequent, hands-on notes on new LLM releases, tools and prompt injection. `Free`
- [Dwarkesh Podcast](https://www.dwarkesh.com/) - Long-form interviews with AI researchers, founders and thinkers. `Free`

### Communities

- [Hugging Face Forums](https://discuss.huggingface.co/) - Official discussion forum for Hugging Face libraries, models and courses. `Free`
- [Hacker News](https://news.ycombinator.com/) - Tech news aggregator where many AI releases and papers are discussed. `Free`

### Papers

- [Hugging Face Daily Papers](https://huggingface.co/papers) - Community-curated feed of trending AI papers with linked models and code. `Free`
- [arXiv cs.AI](https://arxiv.org/list/cs.AI/recent) - Preprint listing of the newest artificial intelligence papers. `Free`

**[⬆ back to top](#-contents)**

<!-- LIST:END -->

## 🤝 Contributing

Know a tool that belongs here, or spotted a dead link? Read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue or pull request.

If this list saved you time, **star the repo** so others can find it too.

## 💖 Sponsors

Keeping every entry and setup command checked takes time each week. If the list is useful to you or your company, you can support it through [GitHub Sponsors](https://github.com/sponsors/YusufStar).

Sponsorship never buys a place on the list or a better position in it. Sponsors are named only in this section.

<!-- SPONSORS:START -->

_Be the first: your name or logo goes here._

<!-- SPONSORS:END -->

## 📄 License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](LICENSE)

To the extent possible under law, the contributors have waived all copyright and related rights to this work.
