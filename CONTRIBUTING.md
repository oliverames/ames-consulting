# Contributing

Run the local checks before opening a pull request:

```bash
npm ci
npx playwright install chromium
npm run check:all
npm run test:e2e
```

## Pull requests

- Use semantic PR titles (`feat:`, `fix:`, `docs:`, etc.).
- Include a brief testing summary.
- Update `CHANGELOG.md` for user-visible behavior changes.
