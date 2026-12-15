# CLAUDE.md - Spectre Tokens

## Verified TODO Completion Workflow

For every TODO item Claude Code completes, use this sequence in the same change:

1. Keep the item in `TODO.md` while implementation or verification is in progress.
2. Confirm every acceptance criterion is met and the repository's required tests and validation gate pass.
3. Only after verification passes, remove the completed item from `TODO.md` immediately; do not leave it active or checked off.
4. Update `CHANGELOG.md` under `[Unreleased]` as usual, update the applicable `ROADMAP.md` shipped/status table and phase text, and update every other affected status or dependency reference.

If implementation is incomplete or any required check fails, keep the TODO item open and do not describe the work as shipped.

## Project Identity

- **Package:** `@phcdevworks/spectre-tokens`
- **Human owner:** Bradley Potts
- **Primary AI developer:** Claude Code

`@phcdevworks/spectre-tokens` is the Layer 1 design-token package of the Spectre
system. It defines visual language, semantic roles, and token contracts consumed
by downstream Spectre packages and compatible applications. The goal is a
complete, UI-ready token surface — not a minimal set that waits for downstream
demand to drive every addition.

This file is the authoritative guide for Claude Code operating in this
repository. Read it before touching any source file.

## Multi-Agent Team

Full roster, authority table, and PR requirements: [AGENTS.md](AGENTS.md).
Claude Code remains the lead implementation authority for token authoring,
source changes, and architecture. Resolve implementation conflicts by
referencing this file and `contract.manifest.json`.

## Git Access — Read-Only

**Claude Code has read-only git access in this repo, as part of a companywide
policy.** Claude Code must not run `git commit`, `git push`, `git tag`, or
any other git command that changes the repository, its refs, its configuration, or a remote — here. This supersedes the
prior commit/push/tag grant described in this repo's `AGENTS.md`. OpenAI
Codex now executes all git operations for this repo, including cutting
release tags for this npm-published package; see `AGENTS.md` and `CODEX.md`.

When work is ready, Claude Code stops short of any mutating git command and hands off
to Codex (or Bradley Potts) with a summary of files changed and validation
performed (`npm run check`).

## Pull Request Creation

Follow the shared PR requirements in [AGENTS.md](AGENTS.md). Claude Code does
not create commits or tags; PR creation and any direct pushes are handled by
Codex (or Bradley Potts) once Claude Code's handoff is validated.

## The One Rule That Overrides Everything

`tokens/` is the source of truth. `contract.manifest.json` is the
machine-readable contract authority. Generated outputs in `dist/` and
`src/generated/` are always derived - never hand-edited.

## Development Workflow

```bash
npm install           # install dependencies
npm run build         # regenerate all outputs (always run after token changes)
npm run check         # full validation gate - must pass before any commit
```

`npm run check` runs build -> types -> manifest -> structure -> locked-color -> contrast
-> regression -> docs -> exports -> css -> typography references -> parity ->
DTCG conformance -> DTCG round-trip -> consumer -> integration -> ecosystem ->
classification -> deprecation -> elements -> examples -> dist -> lint. All must pass.

## File Structure

```
tokens/               source token JSON (source of truth)
src/
  index.ts            public package entry point
  css.ts              CSS variable generation
  types.ts            public TypeScript types
  generated/
    tokens.ts         auto-generated - DO NOT EDIT
scripts/              build and validation scripts
dist/                 generated release artifacts - DO NOT EDIT
contract.manifest.json  machine-readable contract authority
```

## Edit Permissions

Follow the shared edit-permission table in `AGENTS.md`. For Claude Code, the
important operational rule is that `tokens/`, `contract.manifest.json`, and
`src/index.ts` / `src/types.ts` / `src/css.ts` are contract-authority surfaces.
Changes to those files must be regenerated, validated, and classified in
`CHANGELOG.md [Unreleased]`.

## Key Scripts Reference

| Script                 | What it validates                                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:types`          | `tsc --noEmit` over src, scripts, tests, and config files                                                                                                            |
| `check:manifest`       | public namespaces and required outputs vs contract.manifest.json                                                                                                     |
| `check:structure`      | token tree shape; layout spacing on the 8px grid (except the pinned 2px/4px `stack.gap.xxs`/`xs`), responsive steps never shrinking, hero padding referencing section padding |
| `check:locked`         | protected color families unchanged                                                                                                                                   |
| `check:contrast`       | paired tokens meet WCAG AA (4.5:1), AAA (7:1) under `modes.highContrast`, or their `metadata.minContrast` for non-text pairs                                         |
| `check:regression`     | required paths, flattened values, banned aliases, and space-linked layout values                                                                                                                                   |
| `check:docs`           | README.md and TOKEN_CONTRACT.md aligned to manifest                                                                                                                  |
| `check:exports`        | public runtime exports match declared contract                                                                                                                       |
| `check:css`            | required CSS variables present; every mode block (dark, high-contrast, light/system, system dark) scoped to root and descendants with the same full variable set   |
| `check:parity`         | exhaustive JS/TS/CSS/DTCG leaf-path coverage per contract.manifest.json outputParity                                                                                 |
| `check:dtcg`           | every DTCG $value matches its declared $type structural shape                                                                                                        |
| `check:dtcg-roundtrip` | a real DTCG consumer (Style Dictionary) builds dist/tokens.dtcg.json successfully                                                                                    |
| `check:consumer`       | downstream smoke fixture passes                                                                                                                                      |
| `check:classification` | contract-authority changes have changelog entry                                                                                                                      |
| `check:elements`       | every HTML element and pseudo-element in `scripts/element-coverage.ts` is mapped in `element-coverage.json` to token paths that exist (or marked "no visual styling") |
| `check:examples`       | every `var(--sp-*)` in `example/*.html` is defined in `dist/index.css`, and every example loads the built CSS |
| `check:dist`           | dist artifacts, generated docs, and `example/all-tokens.html` are in sync with source                                                                                                                               |
| `check:downstream`     | packs the tarball and runs spectre-ui/spectre-ui-astro/spectre-components's own `npm run check` against it (sibling repos on disk only; not part of `npm run check`) |
| `audit:downstream`     | read-only report of raw `--sp-*` redeclarations, hardcoded visual values, and workaround comments across all four downstream repos (sibling repos on disk only; not part of `npm run check`; never mutates a sibling repo) |
| `audit:parity`         | read-only checklist of which published CSS variable families (see `DOWNSTREAM_PARITY.md`) a sibling repo consumes, with missing variables per family; defaults to `spectre-ui`, pass another repo name after `--` (not part of `npm run check`; never mutates a sibling repo) |
| `lint`                 | ESLint passes                                                                                                                                                        |

## Token Change Procedure

1. Edit source data in `tokens/*.json` only.
2. Run `npm run build` to regenerate `src/generated/tokens.ts` and `dist/`.
3. Run `npm run check` - must pass clean.
4. If a contract-authority file changed (`tokens/`, `contract.manifest.json`,
   `src/index.ts`, `src/types.ts`, `src/css.ts`, `README.md`), add a
   classification line to `CHANGELOG.md [Unreleased]`:
   - `Contract change type: additive`
   - `Contract change type: semantic change`
   - `Contract change type: breaking`

## Locked Color Families (Do Not Touch Without Human Approval)

- `success` family
- `warning` family
- `danger` semantic roles (backed by `error` palette)
- CTA / primary-action / brand-action (backed by `brand` and `buttons.cta`)

Changes to these require explicit approval from Bradley Potts.

## Public Contract Namespaces

Current: `colors`, `space`, `layout`, `radii`, `typography`, `font`, `shadows`,
`breakpoints`, `zIndex`, `transitions`, `animations`, `opacity`, `aspectRatios`,
`icons`, `border`, `accessibility`, `buttons`, `forms`, `link`, `surface`,
`text`, `component`, `modes`, `tracking`, `leading`, `textDecoration`, `fontWeight`, `fontSize`, `control`, `elevation`

Phases 1 through 17 are complete. Delivery history is tracked in `ROADMAP.md`;
active work, both proactive and downstream-requested, is tracked in
`TODO.md`. Contract expansion is proactive: add what the vocabulary needs
without waiting for a downstream request or proving demand, per "Contract
Expansion Policy" in `TOKEN_CONTRACT.md`.

Adding a new namespace is additive. Removing or renaming is breaking. The banned
namespace is `borders` - always use `border` (singular).

## Code Style

- ES modules throughout, strict TypeScript, no `any`.
- Prettier config: single quotes, no semicolons, trailing commas off, 80-char
  print width.
- No comments unless the WHY is non-obvious. Never comment what the code does.
- Do not add error handling for scenarios that cannot happen.
- Do not add features beyond what the task requires.

## Release Procedure

Claude Code implements features and fixes with a `CHANGELOG.md [Unreleased]`
entry classified per change (additive / semantic change / breaking). Cutting
the release itself — version bump, changelog versioning, `v<version>` tag,
and GitHub Release — is Codex's job; see `CODEX.md` "Release Mechanics" for
the full procedure. `npm publish` stays with Bradley Potts regardless of who
prepares the release.

## What This Package Does Not Own

Shared ownership boundaries live in `AGENTS.md` and `TOKEN_CONTRACT.md`. Claude
Code must keep this package focused on token meaning — expanding it proactively
to cover the full UI vocabulary is in scope. Component structure, adapter
behavior, and downstream UI anatomy are not.

## Gotchas

- `src/generated/tokens.ts` is always regenerated on `npm run build`. Any manual
  edits are immediately overwritten.
- Token values using `{path.to.token}` references are resolved at CSS-generation
  time in `src/css.ts`. They are NOT resolved in the JS runtime object.
- The `metadata.pair` field on token objects in source JSON drives automated
  contrast validation. It is stripped from the public runtime export.
- `check:classification` only fires when contract-authority files changed in the
  working tree or HEAD commit. It is a no-op when nothing contract-related
  changed.
