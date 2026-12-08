# Open work

- The Store link is hidden behind `STORE_LINK_ENABLED` in `scripts/apply-shared-ui.mjs` because `store.ames.consulting` has no TLS certificate from Gumroad. Restore the link and its site-consistency assertions once HTTPS works.
- The EastRise and Blue Cross Vermont work pages are due for a rebuild. To republish a route, remove it from `RETIRED_ROUTE_PREFIXES` in `scripts/publication-denylist.mjs` and from the tombstone list in `deploy-pages.yml`.
