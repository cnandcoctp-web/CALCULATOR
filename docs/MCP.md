# MCP server specification (phase 3)

Goal: let a user's AI agent use SciHub's maths and equation knowledge.

- Transport: Streamable HTTP at `/mcp` (stateless). Optional stdio package later.
- Runtime: edge worker; reuse `@scihub/core` unchanged.
- **Before coding, follow the host's current MCP guide and pin exact SDK versions** (the MCP SDK and host helpers are changing; check the docs, do not rely on this file for API names).
- No authentication, no user data stored, read-only tools. Guard against abuse: cap expression length, matrix dimensions and request rate.

## Tools

| Tool | Input | Output |
|------|-------|--------|
| `calculate` | expression, angleMode | result as number and formatted string, or a clear error |
| `list_equations` | subject?, difficulty?, query? | id, name, subject, topic, difficulty |
| `get_equation` | id | formula, summary, explanation, variables with units and dimensions, assumptions, sources, worked example |
| `solve_equation` | id, values (SI), solve_for? | result with unit; refuses inputs outside the valid domain |
| `check_dimensions` | id | dimensional-analysis report |
| `generate_problem` | subject?, difficulty?, seed? | problem statement, given values, unit of the answer |
| `grade_answer` | id, values, answer | correct / incorrect with tolerance and worked solution |
| `get_time` | none | reference time and sync info |
| (phase 1 additions, once core has them) | matrix / vector / complex / statistics tools | as in core |

Acceptance: every tool has a JSON-schema input, a unit test calling the underlying core function, and an end-to-end test using an MCP client against a locally running server.
