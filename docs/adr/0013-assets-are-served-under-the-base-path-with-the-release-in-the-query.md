# ADR 0013: Assets are served under the base path with the release in the query

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

GitHub Pages serves the site under `/witcher3-build-planner/`, not at the root of the domain, and lets
a browser keep a file for ten minutes (`src/planner/asset-urls.ts:4-6@a1c3561`). The icons in
`public/images/` are looked up at runtime by the name or id of what they show.

## Decision

The base path is set once, in `vite.config.ts` (`vite.config.ts:19@a1c3561`). Runtime asset URLs are
built from `import.meta.env.BASE_URL` with the release version in the query
(`src/planner/asset-urls.ts:7-8@a1c3561`). Mutation and mutagen icons are named after their ids in
`src/data/mutations.ts` (`AGENTS.md:69-72@a1c3561`).

## Considered

- **Root-relative paths.** They break as soon as the site is not at the root of its domain.
- **Importing every image through the bundler.** The icons are found by name at runtime, so a static
  import per icon would replace the lookup with a long list.

## Consequences

- Renaming a mutation or mutagen id loses its icon (`AGENTS.md:69-72@a1c3561`).
- A release makes the browser fetch an image that was replaced under the same name.

Not verified: the ten-minute cache time is taken from the code comment, it was not measured.

## Sources

- `vite.config.ts:19@a1c3561`
- `src/planner/asset-urls.ts:4-8@a1c3561`
- `AGENTS.md:69-72@a1c3561`
