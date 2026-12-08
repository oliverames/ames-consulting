# Release Process

A successful deployment from `main` is the release. The repository does not use version tags or a separate published release.

- Update `CHANGELOG.md` when behavior changes.
- Run `npm run check:build-idempotence`, `npm run check:all`, `npm run check:built-site`, and `npm run test:site`.
- Smoke-test `/`, `/blog/`, `/work/`, `/contact/`, and representative service and work pages in the built artifact.
- Confirm sitemap and robots generation, the production contact configuration, and the contact email fallback.
- Confirm project cards are newest-first and every public gallery has its declared chronological, reverse-chronological, or editorial order.
- Merge or push the verified commit to `main`. The `deploy-pages.yml` workflow reruns the quality and performance checks, then deploys `_site/` to Cloudflare Pages.
- Confirm the workflow's live route, contact endpoint, security header, publication-boundary, and retired-path checks pass.
