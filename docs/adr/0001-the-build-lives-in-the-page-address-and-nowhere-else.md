# ADR 0001: The build lives in the page address and nowhere else

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

The planner is a static page on GitHub Pages with no backend (`docs/architecture.md:3-5@a1c3561`). A
planned build has to travel as a link that opens exactly the build it was copied from.

## Decision

The build is held in the `build` query parameter of the page address, as a build code
(`src/app/build-address.ts:10@a1c3561`). A plain address opens an empty build. `show` puts the code into
the address bar with `history.replaceState`, so editing adds no history entries
(`src/app/build-address.ts:38-44@a1c3561`). Nothing is stored in the browser.

A 1.x link, which kept the code in its hash, is read and rewritten with the code in the parameter
(`src/app/build-address.ts:12-19,27-33@a1c3561`). A code the page cannot read stays in the address bar
until the build changes, so it can be checked (`src/app/use-build.ts:27-32@a1c3561`).

## Considered

- **Browser storage.** It does not travel with a link, and a shared link must open the same build on
  every device.
- **A server-side store.** The site is static, a server would be a new thing to run and pay for.
- **The hash, where 1.x kept the code.** Links from 1.x still open. Why 2.x moved the code into the
  parameter is not recorded in the repository.

## Consequences

- A build survives only as a link or a copied code. Clearing the browser loses nothing, and moving to
  another device needs the link.
- The code has to stay short because it travels in a URL, see
  [ADR 0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md).
- Safari refuses more than 100 history changes in 30 seconds, so `show` swallows that error and the
  planner keeps working (`src/app/build-address.ts:39-43@a1c3561`).

Not verified: how chat apps and link shorteners treat the longest codes.

## Sources

- `src/app/build-address.ts:10,12-19,27-33,38-44@a1c3561`
- `src/app/use-build.ts:27-32@a1c3561`
- `src/app/build-address.test.ts:13@a1c3561`
- `AGENTS.md:49-51@a1c3561`
- `docs/architecture.md:3-5,72-76@a1c3561`
