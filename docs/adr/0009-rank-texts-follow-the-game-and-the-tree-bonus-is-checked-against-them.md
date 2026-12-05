# ADR 0009: Rank texts follow the game and the tree bonus is checked against them

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

Every skill rank gives a tree bonus on top of its own effect, and the summary adds the bonuses up. The
text a player reads and the number the planner adds must say the same thing.

## Decision

Rank 1 is the in-game tooltip wording, and ranks 2 and 3 put the per-rank values into it. The tree bonus
of a rank is its own last line (`AGENTS.md:65-68@a1c3561`). The `bonus` of each tree states the same
value as a number, with its stat and unit (`src/data/skills.ts:43,209,375,541@a1c3561`), and
`catalog.test.ts` checks that every rank text ends with that bonus times the rank
(`src/catalog/catalog.test.ts:68-74@a1c3561`).

## Considered

- **Texts from a wiki or a guide.** They are secondary sources and paraphrase the game.
- **Only the number, with the bonus line drawn from it.** The data would no longer read as the tooltip,
  which is what a player compares it with.

## Consequences

- A patch that changes a tree bonus touches the number and every rank text of the tree, and the test
  fails until both agree.
- A patch that only rewords a tooltip needs the new in-game wording, the patch notes rarely quote it.

Not verified: the in-game wording of ranks 2 and 3, they are built from the rank 1 text and the per-rank
values.

## Sources

- `src/data/skills.ts:43,209,375,541@a1c3561`
- `src/catalog/catalog.test.ts:68-74@a1c3561`
- `AGENTS.md:65-68@a1c3561`
