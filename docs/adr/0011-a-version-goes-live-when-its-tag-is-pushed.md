# ADR 0011: A version goes live when its tag is pushed

- Status: Accepted (2026-12-05)
- Date: 2026-12-05

## Context

The site is deployed to GitHub Pages. Work on `main` is not always ready to go out, and a visitor or a
maintainer must be able to tell which version is live.

## Decision

Every push to `main` and every pull request runs the checks, the tests and the build
(`.github/workflows/ci.yml:5-9@a1c3561`). A version goes live through its tag: pushing a `v*.*.*` tag
(`.github/workflows/release.yml:7@a1c3561`) checks that the tag names the version in `package.json` and
that `CHANGELOG.md` has an entry for it (`.github/workflows/release.yml:23-31@a1c3561`), runs the same CI
on the tagged commit, deploys to GitHub Pages (`.github/workflows/release.yml:53@a1c3561`) and publishes a
GitHub release with the version's CHANGELOG section (`.github/workflows/release.yml:63-80@a1c3561`).

The footer names the version, the commit and the build date of what is live
(`src/app/app.tsx:239@a1c3561`). The commit comes from `GITHUB_SHA` in CI
(`vite.config.ts:8-9,21-23@a1c3561`, `src/app/release.ts:4@a1c3561`).

## Considered

- **Deploy every push to `main`.** Unfinished work would go live without a version or a CHANGELOG entry.
- **Deploy by hand.** What is live would depend on whose machine built it.

## Consequences

- A GitHub release exists only for what went out, dated when it did
  (`docs/architecture.md:112-120@a1c3561`).
- What is live is never a guess, the footer says it (`AGENTS.md:90-93@a1c3561`).
- The tag must point at the release commit. Other commits go after it.

Not verified: how long a visitor's browser keeps the previous page after a deploy.

## Sources

- `.github/workflows/ci.yml:5-9@a1c3561`
- `.github/workflows/release.yml:7,23-31,53,63-80@a1c3561`
- `vite.config.ts:8-9,21-23@a1c3561`
- `src/app/release.ts:4@a1c3561`
- `src/app/app.tsx:239@a1c3561`
- `AGENTS.md:90-93@a1c3561`
- `docs/architecture.md:112-120@a1c3561`
