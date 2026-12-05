# ADR 0006: The layers are enforced by ESLint import rules

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

The code is split into `src/data/`, `src/catalog/`, `src/build/`, `src/planner/` and `src/app/`, and each
layer only imports from the layers above it. The game rules know nothing about React
(`docs/architecture.md:8-19@a1c3561`). A convention that only a reviewer checks is broken by the first
convenient import.

## Decision

ESLint enforces the order with `import-x/no-restricted-paths` zones
(`eslint.config.js:45-60@a1c3561`) and keeps React out of `src/data/`, `src/catalog/` and `src/build/`
with `no-restricted-imports` (`eslint.config.js:68-71@a1c3561`). `src/main.tsx` is the composition root
that creates the catalog, the build codec and the browser address once
(`docs/architecture.md:21-22@a1c3561`).

## Considered

- **A convention in the documentation only.** Nothing would stop a component from importing the data
  directly, or the model from importing React.
- **One package per layer.** It enforces the same order through package boundaries, at the cost of a
  workspace with five packages for one small site.

## Consequences

- A wrong import fails `pnpm check` (`AGENTS.md:19-20@a1c3561`).
- The model and its rules are tested without rendering anything.

Not verified: whether the zones catch an import that reaches another layer through a re-export.

## Sources

- `eslint.config.js:45-60,68-71@a1c3561`
- `AGENTS.md:17-29@a1c3561`
- `docs/architecture.md:8-22@a1c3561`
