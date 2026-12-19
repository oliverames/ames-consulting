---
name: verify
description: Run targeted local verification for ames-consulting changes. Use before committing, when asked to verify or check a change, or before handoff in ames-consulting (static site, event galleries, Pages Functions, SEO and security headers).
---

# Verify ames-consulting

Run only the checks that cover what changed, then report them.

Before opening a PR, run `bash scripts/check.sh`: it is the pre-PR gate, runs every fast check, and is what the cloud Stop hook runs.

## Steps

1. Run the `check:*` scripts for the changed area:

   | Changed area | Command |
   |---|---|
   | Page HTML or content | `npm run check:html`, `npm run check:site-consistency`, `npm run check:structured-data` |
   | Media, galleries, or project order | `npm run check:publication-boundary`, `npm run check:media-provenance`, `npm run check:event-galleries`, `npm run check:gallery-order-modes`, `npm run check:project-order`, `npm run check:image-loading` |
   | Site JavaScript or scripts | `npm run lint:js`, `npm run check:js-syntax` |
   | Pages Functions (contact form, middleware) | `npm run check:functions` |
   | Headers or redirects | `npm run check:security-headers` |
   | Generators or build inputs | `npm run check:build-inputs`, `npm run check:build-idempotence` |

   Run `npm run check:all` when a change crosses areas. Run `npm run check:ship`, which rebuilds the site, only before a deploy.
2. For UI or layout changes, run the targeted Playwright spec (`npm run test:regression` or `npm run test:a11y`).
3. Report the exact commands, exit codes, and observed output.
