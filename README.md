# SciHub

Scientific calculator, equation archive with explanations and dimensional checks, practice and exams, a synced clock,
and an MCP server so AI agents can use it. Public, no accounts, runs in any browser (installable as a PWA).

Status: Phase 1 (Engine and content), foundation done. Three phases in total: see `docs/ROADMAP.md`.

## Layout

    packages/core   pure TypeScript: expression engine, equation schema, dimensional analysis, constants (shared by web + MCP)
    apps/web        React + Vite PWA
    apps/mcp        remote MCP server (phase 3)
    docs/           ARCHITECTURE, ROADMAP, DECISIONS, MCP spec
    legacy/         v1 (Databricks) equations, reference only

## Terminal workflow

    npm install
    npm run dev          # web app with hot reload
    npm run verify       # typecheck + all tests + build: run before every commit

Working with Copilot in VS Code (agent mode): open `.github/prompts/`, run one task prompt at a time, then run
`npm run verify` in the terminal and review `git diff` before committing. Project rules for Copilot live in
`.github/copilot-instructions.md`.

## License

MIT
