---
name: verify
description: Run targeted local verification for ames-consulting changes before committing.
---

# Verify ames-consulting

Run targeted checks for what changed before committing or handing off.

## Steps

1. Run the project checks:
   ```bash
   npm run check:all
npm run check:ship
   ```
2. For UI or layout changes, run targeted Playwright specs (`npm run test:regression` or `npm run test:a11y`).
3. Report the exact commands run, exit codes, and observed output.
