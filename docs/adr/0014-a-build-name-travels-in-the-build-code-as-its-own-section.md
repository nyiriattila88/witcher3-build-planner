# ADR 0014: A build name travels in the build code as its own section

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

A planned build is shared as a link or a build code
([ADR 0001](0001-the-build-lives-in-the-page-address-and-nowhere-else.md)), and a player keeps several
of them, so a build needs a name that travels with it. The code is one mixed-radix number in which every
field offers only what the rules allow
([ADR 0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md)), and a name is
free text, with no finite set of options to walk. Every build has exactly one code, and the older codes
must keep opening.

## Decision

A named build's code adds a second `.` and the name after the number, `.<number>.<name>`, the name's
UTF-8 bytes in base64url without padding (`src/build/build-code.ts:15-18,66-81,296-302@ce88d82`). The
number is written exactly as for the same build without a name. Only the `.` codes have a name section:
the `W3R1.`, unmarked and `2.` codes open without a name and refuse one
(`src/build/build-code.ts:274-283,291@ce88d82`).

The name lives in `Build` (`src/build/build.ts:79,135-141@ce88d82`) and has one spelling,
`normalizeBuildName`: NFC, every whitespace run as one space, no control characters, trimmed, at most 60
code points (`src/build/build.ts:33-50@ce88d82`). The decoder accepts a name section only when it is
canonical base64url of UTF-8 that is a name in that spelling, so a named build too has exactly one code
(`src/build/build-code.ts:24-25,83-109@ce88d82`). A build with only a name is not empty, so the address
carries it (`src/build/build.ts:156@ce88d82`).

The page shows the name in a field above the tabs, in the title of the browser tab and in the share
panel (`src/planner/build-name-field.tsx:9-40@ce88d82`, `src/app/app.tsx:30-31,44-47,106,199@ce88d82`).

## Considered

- **A second address parameter for the name.** A copied build code would lose the name, and two
  parameters would have to be kept in step.
- **The name as a field of the number.** Free text has no finite options to walk, and every field after
  it would move as the name changes.
- **The name as percent-encoded text.** A `.` in a name would collide with the mark, and the code would
  leave the base64url alphabet the rest of it uses.
- **Repairing a name on decode** (trimming it, folding its spaces) instead of refusing it. One build
  would then have several codes, which ADR 0003 rules out.

## Consequences

- The number of a build is the same with and without a name, so the pinned codes and the older formats
  are untouched (`src/build/build-code.test.ts:221,235,239@ce88d82`).
- A new field still goes into the number, never into the name section, and a later layout takes a new
  marker such as `~` (`AGENTS.md:50-55@ce88d82`).
- Changing `normalizeBuildName` can turn away names that were shared before
  (`AGENTS.md:50-55@ce88d82`).
- A name makes the code longer by four characters for every three UTF-8 bytes, up to 320 characters
  for 60 code points of four bytes each.
- It amends [ADR 0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md): a
  code is the number, and for a named build the name after it.

Not verified: how the longest names look in the share panel and the tab title of every browser. The page
was checked in Chromium at a desktop width and at 375 pixels.

## Sources

- `src/build/build.ts:33-50,79,135-141,156@ce88d82`
- `src/build/build-code.ts:15-18,24-25,66-109,274-302@ce88d82`
- `src/build/build-code.test.ts:221,235,239,247,256@ce88d82`
- `src/build/build.test.ts:449,477,485@ce88d82`
- `src/planner/build-name-field.tsx:9-40@ce88d82`
- `src/app/app.tsx:30-31,44-47,106,199@ce88d82`
- `AGENTS.md:50-55@ce88d82`
- `docs/architecture.md:66-70@ce88d82`
