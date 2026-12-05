# ADR 0010: `GAME_VERSION` names the patch the data was checked against

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

Patches change skill values and texts. A visitor needs to know which patch the numbers describe, and a
maintainer needs to know which patch notes were already applied.

## Decision

`GAME_VERSION` in `src/data/game-version.ts` names the patch that the skill, mutagen and mutation data
matches (`src/data/game-version.ts:1-3@a1c3561`). The header and the footer show it
(`src/app/app.tsx:93,235@a1c3561`). It is raised only after the patch notes were checked against the
data (`AGENTS.md:73-74@a1c3561`).

## Considered

- **No version on the page.** A visitor could not tell whether a nerf is already in the numbers.
- **Always the latest patch.** It would claim data that nobody checked.

## Consequences

- A patch whose new values are not yet known keeps the previous version on the page until they are.
- The version is a claim, a reviewer checks it against the patch notes, not against the code.

Not verified: nothing in the build checks the data against the game itself.

## Sources

- `src/data/game-version.ts:1-3@a1c3561`
- `src/app/app.tsx:93,235@a1c3561`
- `AGENTS.md:73-74@a1c3561`
