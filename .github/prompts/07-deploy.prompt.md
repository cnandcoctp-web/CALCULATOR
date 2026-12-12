---
description: Phase 3 (task 2 of 2) - reference-time endpoint, public deployment, rate limiting
---
Goal: deploy SciHub publicly with no accounts.

1. Add a reference-time endpoint next to the MCP worker and connect the web clock to it.
2. Check the hosting provider's CURRENT free-tier terms, including any commercial-use restrictions, and report them to me before deploying. Add a deploy workflow in `.github/workflows/`.
3. Add basic abuse protection (rate limiting) to the worker.
4. Run `npm run verify` and show the real output, then the live URL checks you performed.
