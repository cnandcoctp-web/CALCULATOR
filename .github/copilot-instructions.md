# SciHub: instructions for Copilot

SciHub is a public, no-accounts scientific calculator + equation archive + practice/exams + MCP server.
Monorepo (npm workspaces): `packages/core` (pure TypeScript), `apps/web` (React + Vite PWA), `apps/mcp` (phase 3).

## Non-negotiable rules
- Finish every task completely. No TODOs, stubs, placeholder data or "implement later". If something cannot be done, say so explicitly at the top of your reply.
- Before saying a task is done, run `npm run verify` in the terminal and report the real output. Never claim tests pass without running them.
- Report every bug or mistake you notice, including your own, immediately and explicitly.
- Do not invent sources, constants or numeric facts. Constants come only from `packages/core/src/equations/constants.ts`. If you are unsure of a value, stop and ask.
- Never use `eval`, `new Function`, or dynamic code execution on user input.
- Keep `packages/core` free of DOM and Node APIs so it runs in the browser, tests and edge workers.

## Conventions
- TypeScript strict. No `any`. Exact dependency versions (no ^ or ~). Ask before adding a dependency and state its size impact.
- Every behaviour change ships with tests. Numeric tests must compare against independently computed values (hand calculation or the Python cross-check), not against the code under test.
- Equations use the v2 schema (`packages/core/src/equations/schema.ts`) and must pass `validateEquation`.
- Prefer small, reviewable changes; one phase prompt at a time.
- Mobile first: touch targets of at least 44px, no horizontal scrolling at 360px width, support light and dark mode.
