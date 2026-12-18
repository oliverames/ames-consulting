# Review instructions

Failure in this repo means broken site build or links, leaking private or non-public media/content across the publication boundary, broken contact function, or security header / SEO regressions. Those are always Important.

- Every claim about behavior needs a file path and line number as evidence.
- If a bug is part of a pattern, name the pattern so every call site gets fixed.
- When modifying content, galleries, or scripts, verify publication boundary (`check:publication-boundary`), build idempotence (`check:build-idempotence`), and security headers (`check:security-headers`).
- Skip generated build output, lockfiles, and anything `npm run check:all` or Playwright suites already check.
- Style and naming are a Nit. Report five of those at most.
