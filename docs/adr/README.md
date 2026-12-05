# Architecture decision records

Each file records one decision: what the planner does and why. The title states the decision, so the
file names read as a list of them.

| ADR                                                                                   | Decision                                                              |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| [0001](0001-the-build-lives-in-the-page-address-and-nowhere-else.md)                  | The build lives in the page address and nowhere else                  |
| [0002](0002-every-game-rule-lives-in-the-build-model.md)                              | Every game rule lives in the `Build` model                            |
| [0003](0003-a-build-is-written-as-one-mixed-radix-number-with-a-leading-mark.md)      | A build is written as one mixed-radix number with a leading mark      |
| [0004](0004-new-build-code-fields-are-appended-after-the-gear.md)                     | New build code fields are appended after the gear                     |
| [0005](0005-the-catalog-checks-every-reference-and-stops-on-a-broken-one.md)          | The catalog checks every reference and stops on a broken one          |
| [0006](0006-the-layers-are-enforced-by-eslint-import-rules.md)                        | The layers are enforced by ESLint import rules                        |
| [0007](0007-the-tree-links-follow-the-in-game-screenshots.md)                         | The tree links follow the in-game screenshots                         |
| [0008](0008-the-general-tree-opens-its-links-both-ways.md)                            | The General tree opens its links both ways                            |
| [0009](0009-rank-texts-follow-the-game-and-the-tree-bonus-is-checked-against-them.md) | Rank texts follow the game and the tree bonus is checked against them |
| [0010](0010-game-version-names-the-patch-the-data-was-checked-against.md)             | `GAME_VERSION` names the patch the data was checked against           |
| [0011](0011-a-version-goes-live-when-its-tag-is-pushed.md)                            | A version goes live when its tag is pushed                            |
| [0012](0012-the-trees-keep-the-games-pixels.md)                                       | The trees keep the game's pixels                                      |
| [0013](0013-assets-are-served-under-the-base-path-with-the-release-in-the-query.md)   | Assets are served under the base path with the release in the query   |
| [0014](0014-a-build-name-travels-in-the-build-code-as-its-own-section.md)             | A build name travels in the build code as its own section             |

## How to write one

- One decision per record, named after the decision, numbered in order.
- Sections: Context, Decision (present tense), Considered, Consequences (ending with what was not
  verified), Sources (`path:line@sha`, checked against committed code).
- A changed decision gets a new record or an amendment. The old record keeps its text, and its Status
  line gains `Superseded by [ADR NNNN](...) on <date>: <one line>`, or `Amended by` when the new
  record only extends it. Links go both ways.
- English, names exactly as the code spells them, no em dash.

## About the first thirteen

Records 0001 to 0013 were written on 2026-12-05 from the code and the documents at commit `a1c3561`
(release 2.14.3), they record decisions that were already in the code. The Considered sections name the
obvious alternatives and what each loses on. That is a reconstruction, the alternatives were not
written down at the time, except where a CHANGELOG entry or a code comment records them.
