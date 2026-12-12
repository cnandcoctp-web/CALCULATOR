---
description: Phase 1 (task 2 of 2) - complex numbers, matrices, vectors and statistics in core, with tests
---
Goal: extend `packages/core` with complex numbers, matrices (determinant, inverse, RREF, transpose, multiply, eigenvalues for small matrices), vectors (dot, cross, norm, angle) and statistics (mean, median, mode, variance, standard deviation, linear regression with r, normal/binomial/Poisson distributions).

Steps:
1. First write a short spike note in `docs/DECISIONS.md`: custom implementation vs a lazy-loaded library. Include bundle-size numbers you measured and the test-coverage implication. Ask me to confirm before adding any dependency.
2. Implement in core with exact error messages for invalid input (singular matrix, dimension mismatch, empty data).
3. Every function needs tests against hand-computed or independently computed values, including edge cases.
4. Do not touch the UI in this phase. Run `npm run verify` and show the real output.
