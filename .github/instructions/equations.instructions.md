---
applyTo: "packages/core/src/equations/**"
---
# Equation content rules
- Every equation has: plain-language `summary`, `explanation`, `assumptions`, a `definition` for every variable, SI-consistent units, a `dimensionOf` that is written independently of `compute`, a difficulty tier, a worked `example`, and at least one real `sources` entry (textbook chapter, standard, or NIST/BIPM reference). Never fabricate a citation; if unsure, ask.
- Use constants from `constants.ts`; add new ones there with kind (exact/measured) and source.
- Work in SI units inside `compute`. If a practical unit is shown (kPa, mL), convert explicitly.
- `compute` returns NaN outside the valid domain (never throws).
- Add the worked example to the independent Python cross-check in `tools/` and make `npm run verify` pass.
