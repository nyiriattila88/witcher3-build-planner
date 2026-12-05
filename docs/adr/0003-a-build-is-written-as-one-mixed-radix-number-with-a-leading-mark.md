# ADR 0003: A build is written as one mixed-radix number with a leading mark

- Status: Accepted (2026-12-05). Amended by
  [ADR 0014](0014-a-build-name-travels-in-the-build-code-as-its-own-section.md) on 2026-12-05: a named
  build adds its name after the number.
- Date: 2026-12-05

## Context

The code travels in the page address
([ADR 0001](0001-the-build-lives-in-the-page-address-and-nowhere-else.md)), so it has to be short, and a
build should have one code, so two links to the same build look the same.

## Decision

A build is one mixed-radix number written in base64url. The encoder walks the build field by field, and
each field offers only what the rules of `Build` allow once the fields before it are known, so a field
with one option and empty fields at the end cost nothing (`src/build/build-code.ts:77-81@a1c3561`).

Since 2.13 a code starts with `.` (`src/build/build-code.ts:14-17@a1c3561`), because the General links
open both ways since then
([ADR 0008](0008-the-general-tree-opens-its-links-both-ways.md)). The decoder still reads the older
formats: unmarked codes with every link read one way, the `2.` prefix of 2.1.0, and `W3R1.` through
`legacy-build-code.ts` (`src/build/build-code.ts:18-19,225-237@a1c3561`,
`src/build/legacy-build-code.ts:5@a1c3561`). The encoder only writes the current format
(`src/build/build-code.ts:239@a1c3561`).

## Considered

- **A snapshot of every field, such as the `W3R1.` format.** It is longer, and fields the rules do not
  allow could still be spelled out, so one build could have several codes.
- **A version number inside the code.** A leading mark does the same job in one character, and the older
  codes never start with it.

## Consequences

- Reordering the data, changing a link or changing a rule silently changes what every shared code means.
  Such a change needs a new marker that today's codes cannot contain, `~` is the next one
  (`AGENTS.md:33-48@a1c3561`).
- The pinned codes of earlier versions guard this and are never changed to make a test pass
  (`src/build/build-code.test.ts:116,152,244,261@a1c3561`). One code per build is tested both ways
  (`src/build/build-code.test.ts:185,219@a1c3561`).

Not verified: codes shared by earlier versions beyond the pinned examples.

## Sources

- `src/build/build-code.ts:14-19,77-81,225-239@a1c3561`
- `src/build/legacy-build-code.ts:5@a1c3561`
- `src/build/build-code.test.ts:116,152,185,219,244,261@a1c3561`
- `AGENTS.md:33-48@a1c3561`
- `docs/architecture.md:57-70@a1c3561`
