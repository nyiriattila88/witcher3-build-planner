# ADR 0002: Every game rule lives in the `Build` model

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

The rules of the skills, slots, mutagens and mutations reach into each other: research opens slots, a
slotted mutation decides what they take, a mutagen counts the skills around it
(`docs/architecture.md:44-46@a1c3561`). Rules spread over components would repeat each other and could
only be tested through React.

## Decision

`Build` (`src/build/build.ts`) is the only place that decides what is allowed. Components ask it and call
its commands (`docs/architecture.md:36-39@a1c3561`). Every command ends with `#normalize`, which drops
whatever the rules no longer allow, so the build is valid after any sequence of commands
(`src/build/build.ts:424-428@a1c3561`). `Build` owns the gear (`GearLoadout`) and the toxicity plan
(`ToxicityPlan`), whose rules stay inside them, and keeps what joins them to the rest, such as the
maximum Toxicity (`docs/architecture.md:46-49@a1c3561`).

`Build` is mutable inside. `useBuild` applies a change to a clone and stores the clone, so React sees a
new object for every change (`src/app/use-build.ts:34-40@a1c3561`, `src/build/build.ts:101-109@a1c3561`).
Components get a `BuildView`, the build with its commands left out
(`src/build/build.ts:50@a1c3561`, `src/build/query-view.ts:11@a1c3561`), and a type test holds them to
it (`src/build/build-view.test.ts:4-18@a1c3561`).

## Considered

- **Rules in the components.** The same rule would be needed by the tree, the board and the build code,
  and could only be tested by rendering.
- **An immutable model whose commands return a new `Build`.** It gives React new objects too, but every
  command would have to copy what it does not change. Mutating a clone keeps the commands simple
  (`docs/architecture.md:51@a1c3561`).

## Consequences

- A new rule goes into the model with a test, not into a component (`AGENTS.md:52-56@a1c3561`).
- The build held in state cannot be changed by mistake, only a draft can (`AGENTS.md:57-59@a1c3561`).
- Every change clones the build.

Not verified: how long a clone of a full build takes on a slow phone.

## Sources

- `src/build/build.ts:50,101-109,424-428@a1c3561`
- `src/build/query-view.ts:11@a1c3561`
- `src/build/build-view.test.ts:4-18@a1c3561`
- `src/app/use-build.ts:34-40@a1c3561`
- `AGENTS.md:52-59@a1c3561`
- `docs/architecture.md:34-55@a1c3561`
