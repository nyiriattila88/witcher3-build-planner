# ADR 0007: The tree links follow the in-game screenshots

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

A skill opens once the skill linked above it has a point, so the links decide what a build may hold and
what a build code means. The written sources disagree: the Reddit text lists a few links that the game
does not have (`AGENTS.md:60-64@a1c3561`).

## Decision

The links and the node positions are taken from the in-game screenshots of the trees. A node's position
is its pixel coordinate on the screenshot, and a link is `[parent, child]`
(`src/data/tree-layout.ts:1-2@a1c3561`). Where a written source disagrees with the screenshots, the
screenshots win: Razor Focus does not unlock Flood of Anger.

`catalog.test.ts` holds every skill of the four trees with the links of the screenshots and pins
examples where the Reddit text is wrong (`src/catalog/catalog.test.ts:29,36-43@a1c3561`).

## Considered

- **The Reddit text.** It is easy to transcribe, but it lists wrong links, such as Razor Focus opening
  Flood of Anger.
- **Fextralife.** It reads the General tree one way only, see
  [ADR 0008](0008-the-general-tree-opens-its-links-both-ways.md).

## Consequences

- Changing a link changes what existing build codes mean
  ([ADR 0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md)).
- The same screenshots give the tree backdrops
  ([ADR 0012](0012-the-trees-keep-the-games-pixels.md)).

Not verified: that no patch since the screenshots were taken moved a link.

## Sources

- `src/data/tree-layout.ts:1-2@a1c3561`
- `src/catalog/catalog.test.ts:29,36-43@a1c3561`
- `AGENTS.md:60-64@a1c3561`
- `docs/architecture.md:80-82@a1c3561`
