# Architecture

    packages/core  ──►  apps/web   (static PWA, all maths runs in the browser)
         │
         └──────────►  apps/mcp   (stateless remote MCP server, same maths, no user data)

- **core** has no DOM or Node dependencies, so the same code runs in the browser, in tests and on the edge.
- **No accounts, no server state.** Progress and exam history live on the device (IndexedDB/localStorage) with export/import of a JSON file.
- **Static hosting** for the web app; a small edge function serves the clock's reference time and the MCP endpoint.
- **Correctness layers for every equation** (enforced in CI):
  1. structural validation (definitions, assumptions, source, example),
  2. dimensional analysis (`dimensionOf` must equal the declared output dimension),
  3. numeric cross-check against an independent implementation (Python, `tools/`),
  4. constants only from `constants.ts`, each with kind (exact/measured) and source.
- **Numeric precision:** IEEE-754 doubles (about 15–16 significant digits) by default; an optional arbitrary-precision mode is planned. Display rounds to 12 significant digits to hide floating-point noise.
