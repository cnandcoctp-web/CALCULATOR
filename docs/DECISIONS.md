# Decisions

| # | Decision | Why | Revisit when |
|---|----------|-----|--------------|
| 1 | No user accounts for now | Simpler, no auth/privacy duties; export/import covers device changes | Users ask for sync |
| 2 | Static PWA, client-side maths | Free public hosting, works offline-ish, no per-user cost | Heavy server compute is needed |
| 3 | Stateless remote MCP server over Streamable HTTP | Cheap to host, no per-session state needed | A tool needs state |
| 4 | Dimension checks via hand-written `dimensionOf` | Small, testable, no heavy unit library | Phase 1 spike finds a unit library is clearly better |
| 5 | Standard gravity g = 9.80665 m/s² | Defined conventional value | Never (document if a source uses 9.81) |
| 6 | MIT licence | Maximum reuse | Content needs a separate licence |
| 7 | Hosting provider not final | Cloudflare Pages + Workers is the working plan; verify free-tier terms (including any commercial-use limits) before launch | Before phase 3 deploy |
