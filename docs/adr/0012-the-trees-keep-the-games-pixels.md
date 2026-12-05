# ADR 0012: The trees keep the game's pixels

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

The trees are drawn over backdrops made from the in-game screenshots, with the skill boxes removed
(`AGENTS.md:75-77@a1c3561`). Nodes and backdrop must stay aligned on every screen, also on a phone.

## Decision

A node's position is its pixel on the screenshot, scaled by one factor, `TREE_SCALE`, from
`SCREENSHOT_ORIGIN` (`src/planner/geometry.ts:2-3,16-17@a1c3561`). The backdrop is sized and positioned
by the same two values (`src/planner/geometry.ts:30-32@a1c3561`). The trees, the mutation tree and the
slot board keep this pixel layout on every screen. On a narrow one `FitToWidth` scales them down instead
of laying them out again (`src/planner/fit-to-width.tsx:9,20-31@a1c3561`), and a position measured on the
screen, such as where a drag is over the board, is divided by that scale before it meets the layout
(`docs/architecture.md:80-85@a1c3561`).

## Considered

- **A responsive layout per screen width.** The nodes would leave the backdrop, and every width would be
  a second layout to keep right.

## Consequences

- Changing `TREE_SCALE` moves the nodes and the backdrop together, changing one of them alone does not
  (`AGENTS.md:75-77@a1c3561`).
- Code that reads a position from the screen has to divide by the scale (`AGENTS.md:78-80@a1c3561`).

Not verified: how legible the scaled-down trees are on the narrowest phones.

## Sources

- `src/planner/geometry.ts:2-3,16-17,30-32@a1c3561`
- `src/planner/fit-to-width.tsx:9,20-31@a1c3561`
- `AGENTS.md:75-80@a1c3561`
- `docs/architecture.md:80-85@a1c3561`
