# ADR 0005: The catalog checks every reference and stops on a broken one

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

The game data is plain typed values that refer to each other by name: tree links, mutation requirements,
gear versions, the skills the rules read by name. A broken reference would otherwise turn up later as a
wrong number in a tooltip (`docs/architecture.md:26-30@a1c3561`).

## Decision

`src/catalog/catalog.ts` joins the data and checks it on the way, and throws with a message that names
what is broken: names listed twice (`src/catalog/catalog.ts:93-96,185-188@a1c3561`), a skill with no
tree position (`:109`), unknown starting skills (`:129`), a link to an unknown skill (`:142`), a skill the
rules read by name that does not exist (`:156`), unknown mutation requirements (`:179`) and gear of a
school without set bonuses (`:193`). The page stops at startup instead of opening with broken data.

Lookups by a checked id always find what they look for. Only names read from outside, such as an old
build code, go through the find lookups that may come back empty (`docs/architecture.md:30-31@a1c3561`).

## Considered

- **Skip what is broken and carry on.** The page would open, with a missing skill or a wrong number that
  nobody notices.
- **A separate validation script.** The checks would live apart from the joining code that relies on
  them, and could drift from it.

## Consequences

- A data mistake stops the page instead of showing wrong numbers.
- `catalog.test.ts` builds the catalog from the real data, so CI stops the mistake before a release
  (`docs/architecture.md:31-32@a1c3561`).

Not verified: what a visitor sees when the catalog throws on the live site.

## Sources

- `src/catalog/catalog.ts:93-96,109,129,142,156,179,185-193@a1c3561`
- `docs/architecture.md:24-32@a1c3561`
