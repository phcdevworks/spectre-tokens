# COPILOT.md - Spectre Tokens Support

Copilot's full instructions for this repository live in
[.github/copilot-instructions.md](.github/copilot-instructions.md) — that is
the canonical file (GitHub reads it automatically). Copilot has commit,
push, and tag authority per the companywide grant. Shared roster, authority
table, and PR requirements: [AGENTS.md](AGENTS.md).

This file exists only as a root-level pointer for humans and other tools that
scan `*.md` by convention.

## Role Summary

GitHub Copilot is the general development support assistant for `spectre-tokens`:
targeted edits, refactors, test suggestions, API usage hints, and
documentation synchronization. Copilot does not own implementation direction,
architecture, release coordination, production stabilization, AI governance,
or automated maintenance workflows.

## Authority Boundaries

Full roster and authority table: [AGENTS.md](AGENTS.md). Copilot has commit,
push, and tag authority per the companywide grant, scoped to its own work.

## Practical Guardrails

- Follow the shared source, validation, and PR rules in `AGENTS.md`.
- Run `npm run check` before committing; never commit a failing state.
- Keep assistance — and any resulting commits — scoped to targeted edits,
  suggestions, and local cleanup.
- Defer release, architecture, and governance decisions to the owning guide.

## Source of Detailed Guidance

Primary Copilot guidance lives in `.github/copilot-instructions.md` (where
present). Shared repo boundaries live in `AGENTS.md`.
