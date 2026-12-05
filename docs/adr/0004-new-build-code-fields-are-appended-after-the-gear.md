# ADR 0004: New build code fields are appended after the gear

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

A build code is read field by field in a fixed order
([ADR 0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md)). A field added in
the middle would shift every field after it, so every code written before would open a different build.

## Decision

New fields only ever go at the end of the walk, and the data lists only grow at their end
(`docs/architecture.md:66-68@a1c3561`). The toxicity plan comes after the skills, mutagens and mutations
(`src/build/build-code.ts:155@a1c3561`), and the gear after the toxicity plan
(`src/build/build-code.ts:168@a1c3561`). Anything new belongs after the gear (`AGENTS.md:33-48@a1c3561`).

Within the gear, a slot names its school by the final item and walks the sockets of that final item,
which has the most sockets of its slot, and the versions come at the very end
(`src/build/build-code.ts:168-171@a1c3561`, `AGENTS.md:33-48@a1c3561`).

## Considered

- **Each new field where it belongs logically.** Every code shared before the change would open a
  different build.
- **A new marker for every addition.** It works, but each marker adds a decoder branch to keep forever,
  while an appended field costs nothing in codes that leave it empty.

## Consequences

- A code from before the toxicity plan or the gear opens with them empty. A code from before the gear
  keeps its own count of Manticore pieces until armor is picked (`AGENTS.md:33-48@a1c3561`).
- The gear codes of 2.6, written when only the final versions existed, still open
  (`src/build/build-code.test.ts:244@a1c3561`).

Not verified: codes written between 2.6 and 2.14 beyond the pinned examples.

## Sources

- `src/build/build-code.ts:155,168-171@a1c3561`
- `src/build/build-code.test.ts:244@a1c3561`
- `AGENTS.md:33-48@a1c3561`
- `docs/architecture.md:66-70@a1c3561`
