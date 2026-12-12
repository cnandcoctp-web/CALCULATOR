---
description: Phase 3 (task 1 of 2) - stateless remote MCP server exposing SciHub's maths and equation knowledge
---
Goal: build `apps/mcp` per `docs/MCP.md`.

Before writing code:
1. Open the hosting provider's CURRENT guide for building a remote MCP server (Streamable HTTP, stateless) and the official MCP TypeScript SDK docs. Pin exact versions. Tell me which template/API you are following and its docs URL.
2. Do not rely on memory for API names; these packages change.

Then:
3. Implement every tool in docs/MCP.md as a thin wrapper over `@scihub/core`, with JSON-schema inputs, input size limits and clear error results.
4. Unit-test each tool's wrapper; add an end-to-end test that starts the server locally and calls every tool with an MCP client.
5. Document connecting from VS Code (MCP servers) and from a desktop AI client in `apps/mcp/README.md`.
6. Run `npm run verify` plus the end-to-end test and show the real output.
