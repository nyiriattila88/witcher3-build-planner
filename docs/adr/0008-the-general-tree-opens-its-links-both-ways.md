# ADR 0008: The General tree opens its links both ways

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

In the Combat, Signs and Alchemy trees a skill opens from the skill above it. The General tree is a
network: The Witcher Wiki describes its links as opening both ways, while the Reddit text and
Fextralife read them one way only (`AGENTS.md:60-64@a1c3561`). Up to 2.12 the planner read them one way
too (`CHANGELOG.md:27-33@a1c3561`).

## Decision

A tree opens either by branches, parent to child only, or as a network, where every link opens both ways
and only the starting skills need nothing (`src/data/tree-layout.ts:6-9@a1c3561`). The General tree is a
network whose starting skills are the six School Techniques (`src/data/tree-layout.ts:183-192@a1c3561`),
and a link never opens into a School Techniques (`src/catalog/catalog.ts:125-145@a1c3561`,
`src/catalog/catalog.test.ts:46@a1c3561`).

Taking the last point from a skill also takes the skills that only it tied to a starting skill, so two
General skills cannot keep each other open (`docs/architecture.md:40-42@a1c3561`).

## Considered

- **One way, as the Reddit text and Fextralife read it.** The planner did this up to 2.12. It forbids
  builds the game allows, such as opening Elemental Attunement from Advanced Pyrotechnics
  (`CHANGELOG.md:29-31@a1c3561`).

## Consequences

- The build code had to change its walk, and codes since 2.13 start with `.`. The unmarked codes before
  still open with every link read one way
  ([ADR 0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md)).
- `#normalize` has to cascade until nothing changes ([ADR 0002](0002-every-game-rule-lives-in-the-build-model.md)).

Not verified: every General link in the game itself, the sources are the wiki and the screenshots.

## Sources

- `src/data/tree-layout.ts:6-9,183-192@a1c3561`
- `src/catalog/catalog.ts:125-145@a1c3561`
- `src/catalog/catalog.test.ts:46@a1c3561`
- `AGENTS.md:60-64@a1c3561`
- `CHANGELOG.md:27-33@a1c3561`
- `docs/architecture.md:40-42@a1c3561`
