# Roadmap: three phases

Each phase ends with `npm run verify` green and a commit. Tasks map to prompts in `.github/prompts/`.

## Phase 1: Engine and content
Foundation is done (monorepo, CI, expression engine, schema v2, dimensional analysis, constants, 5 pilot equations).
- [ ] Task 1 (`01-migrate-equations`): migrate the 65 v1 equations to schema v2; independent Python cross-check; solve-for-any-variable; grow toward ~150
- [ ] Task 2 (`02-advanced-calculator`): complex numbers, matrices, vectors, statistics, high-precision option, in core with tests

## Phase 2: The app
- [ ] Task 1 (`03-web-ui`): calculator, equation archive with explanations and "try it" solver
- [ ] Task 2 (`04-learning-and-exams`): beginner / intermediate / advanced practice, exams, on-device progress with export/import
- [ ] Task 3 (`05-clock-and-pwa`): synced clock, installable PWA, accessibility

## Phase 3: MCP and public launch
- [ ] Task 1 (`06-mcp-server`): stateless remote MCP server (spec in docs/MCP.md)
- [ ] Task 2 (`07-deploy`): reference-time endpoint, public deploy, rate limiting
