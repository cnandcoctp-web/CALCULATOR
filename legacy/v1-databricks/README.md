# v1 reference (read-only)

The 65 equations from the Databricks version (old schema, `data/`), plus the independent Python cross-check
(`expected.py` → `expected.json`). This folder is migration source material only: it is excluded from the build,
type-checking and tests. Note v1 used g = 9.81; v2 uses standard gravity 9.80665 (see packages/core/src/equations/constants.ts),
so migrated worked examples must be re-derived, not copied.
