# Spectre Tokens Roadmap

`@phcdevworks/spectre-tokens` is the authoritative contract layer for token
meaning across the Spectre system. It owns token definitions, semantic token
contracts, modes and themes, and the generated outputs consumed by downstream
packages. Its job is to keep token meaning stable, enforceable, and safe to
consume — not to model component structure or framework behavior.

This document tracks what's next. For what already shipped and why, see
[CHANGELOG.md](CHANGELOG.md) (release-by-release detail) and git history —
this file does not restate delivered work.

---

## Delivered Phases

| Phase | Summary | Shipped in |
| --- | --- | --- |
| 1 | Contract foundation — manifest authority, deterministic loading, `npm run check` gate, CI | 2.5.0 |
| 2 | Downstream integration hardening, versioning automation, DTCG design-tool sync, deprecation policy | 2.5.0–2.9.0 |
| 3 | Validation integrity — vitest, negative-path tests for critical validators | 2.9.0 |
| 4 | Token surface completion — focus/link/interactive-surface tokens, five `component.*` groups, motion/surface polish | 2.9.0–3.0.0 |
| 5 | Fixed dropped `link.*`/`surface.*` CSS variables | 3.1.0 |
| 4 P4 | Layout width scale — `layout.sidebar.width`, `layout.container.maxWidthProse` | 3.1.0 |
| 7 | Form-field component token groups (checkbox, radio, select, textarea, fieldset, label) | 3.2.0 |
| 8 | Select/textarea invalid+success state roles; CSS generation coverage fix | 3.3.0 / 3.3.1 |
| 9 | Manifest-driven CSS generation, exhaustive output parity, DTCG conformance hardening, live downstream compat check | 3.4.0–4.0.0 |
| 10 | Utility-engine token foundation — `colors.palette`, Tailwind export removal | 4.0.0 |
| 11 | Independent `component.footer` semantic contract — bg, text, heading, muted, link, linkHover, border, divider, chipBg in default/dark modes, decoupled from Nav | 4.2.0 |
| 12 | Downstream contract-debt audit — additive `layout.container.maxWidthWide` (`80rem`); proactive `--sp-*` redeclaration/workaround audit across all four downstream repos (one confirmed hit, already tracked); `audit:downstream` script added; `TOKEN_CONTRACT.md` "Contract Expansion Policy" section settles the evidence-gated-but-proactive posture so it doesn't regress to downstream-request-only | 4.7.0 |
| 13 | Card edge-accent contract, requested by `spectre-ui` — mode-aware `component.card.accent` color roles (`neutral`, `brand`, `info`, `success`, `warning`, `danger`, `cta`, the locked families included by explicit approval) plus a single standard `component.card.accent.thickness` (`0.25rem`); edge position and rendering stay downstream | 4.9.0 |
| 14 | Accent-rail tokens beyond card, owner-directed by Bradley Potts in response to client feedback — the same mode-aware `accent.*` color-role + `accent.thickness` (`0.25rem`) contract extended to `badge`, `testimonial`, `pricingCard`, `nav`, `footer`, `modal`, `toast`, `tooltip`, and `dropdown` (63 new color leaves, 9 new thickness leaves); form-control groups and `button`/`rating`/`iconBox` excluded; edge position and rendering stay downstream | 4.9.0 |
| 15 | Downstream component readiness — seven evidence-backed delivery waves covering navigation, core components, form/content roles, existing-contract completion, datepicker/day states, prose, provider-neutral external authentication, and choice-card states; every contract is mode-aware and emitted through runtime, TypeScript, CSS, and DTCG outputs | 4.10.0 |
| 16 | CSS contract coverage and parity tooling — mode-aware `forms.default.{bg,text,placeholder}` (requested by `spectre-ui`), `--sp-display-*`/`--sp-lead-*` CSS variables for the typography display/lead roles (requested by `spectre-ui`), generated `DOWNSTREAM_PARITY.md` checklist, and read-only `audit:parity` report | 4.11.0 |
| — | Element-scoped and system color modes, requested by `spectre-base` — `dark`, `high-contrast`, and a new `light` mode block apply on any element carrying `data-spectre-theme`, each declaring the full mode variable set; `data-spectre-theme="system"` follows `prefers-color-scheme` without a script | 4.12.0 |
| 16 (vocabulary) | Proactive vocabulary expansion, owner-directed — `modes.highContrast` under `[data-spectre-theme="high-contrast"]` with every text pair at AAA (7:1); mode-aware `component.chart` data-viz palette (8 categorical series at 3:1, sequential and diverging ramps, grid/axis/label); `control` sizing with `compact` density and a `[data-spectre-density="compact"]` block; `elevation` levels pairing shadow, surface, and z-index; selection, caret, scrollbar, skeleton, and `kbd` colors; high-contrast overrides for buttons, links, and form states (locked colors owner-approved) so every text pair in the mode meets 7:1 | 4.12.0 |
| — | Downstream layout and footer requests from `spectre-base` — one 8px layout grid enforced by `check:structure` (`layout.stack.gap` now 8/16/24px), responsive `xl`–`4xl` section padding, section/stack gap, and container padding steps with `layout.responsive.lg.*` values and an `@media (min-width: 1024px)` CSS block, `layout.hero.paddingTop`/`paddingBottom` pairs referencing section padding, `space.128`/`160`/`192`, and a mode-aware `component.footer.light.*` palette | 4.12.0 |
| — | Child-theme roles requested by `spectre-base` — mode-aware `text.onPage.accent`/`text.onSurface.accent`, a named `leading` scale (`none` through `loose`), a `buttons.accentOutline` variant with high-contrast override, mode-aware `component.stepper.tone.{brand,accent}.{active,done}` roles, a mode-aware `component.quote` group (text, attribution, accent-coloured mark, plain edge, accent rail), an `accent` tone in every component accent rail, and `text.onInverse.{brand,accent}` | 4.13.0 |
| 17 | Complete HTML element coverage, owner-directed ("HTML 7") — `element-coverage.json` maps all 115 HTML Living Standard elements and 14 pseudo-elements to token roles, enforced by `check:elements`; new `fontWeight` and `textDecoration` namespaces, link underline colours, `<del>`/`<ins>` edit marks, `component.meter`, list markers, figure/table captions, table footer, description lists, `component.code.syntax` highlighting, `layout.prose.flow` spacing, select option roles, and `::spelling-error`/`::grammar-error` proofing roles | 4.13.0 |
| — | Responsive text roles and a themeable action colour, requested by `spectre-base` — mobile-first `heading.h1`–`h5` and `display.1`–`3` with `typography.responsive.md.*` restoring the wide sizes inside `@media (min-width: 768px)`; a new `action` namespace (fill, hover, active, text, focus ring, on-page/on-surface text, rail) behind a `--sp-action-{50..900}` ramp that a theme swaps with `data-spectre-action="<family>"` on `<html>`, with every selectable family contrast-checked in default, dark, and high-contrast modes | 4.15.0 |
| — | Table stripe fix requested by `spectre-base`, dark-mode link contrast (`modes.dark.link`, enforced by `check:contrast`), and the Tailwind-matched font scale with a numeric `fontSize` scale | 4.14.0 |
| — | Dark-mode secondary buttons, requested by two downstream web integrations — `modes.dark.buttons.secondary` keeps secondary buttons outlined on dark surfaces | 4.16.0 |
| — | Font choice, decorative layer, and personal palette, requested by two downstream web integrations — `typography.families.heading`/`body` role families that a site sets with `--sp-font-family-heading`/`--sp-font-family-body` on `:root`; `transitions.duration.ambient` (7000ms) for decorative loops; a new `decorative` namespace (pattern cell, dot, line, and opacity steps, fade and shimmer stops, and a mode-aware `gradient.action` that follows `data-spectre-action`) for the `spectre-ui` pattern layer; and `colors.palette.bradpotts-teal` and `bradpotts-ink`, both selectable with `data-spectre-action` | 4.17.0 |
| — | Text-safe action gradient — `decorative.gradient.actionSurface` (700→900, 800→900 in high-contrast mode) paired with `text.onGradient.action`, contrast-checked at every stop for every `data-spectre-action` family; whole-project `check:types` step in `npm run check` | 4.18.0 |
| — | Small headings and tight stack gaps, requested by `spectre-base` — `heading.h4`–`h6` weight raised from 600 to 700; `layout.stack.gap.xxs` (2px) and `xs` (4px), the only layout steps below the 8px grid, pinned by `check:structure` | 4.19.0 |

---

## What's Next

Phases 1 through 17 have shipped (see the table above), including every
downstream request. Phase 17 completed the current "HTML 7" coverage goal:
every standard element and styleable pseudo-element in the canonical list is
mapped, and `npm run check:elements` keeps that true. [TODO.md](TODO.md) is
empty; new gaps go there as they come up.

4.17.0 (2026-12-05) ships all four requests filed by two downstream web
integrations that day: font family choice, the ambient duration, the
`decorative` namespace, and the `bradpotts-teal`/`bradpotts-ink` palette
families. Once published to npm:

- Both integrations can retire their local font override, switch their
  action colour from `teal` if they choose, and replace their hard-coded
  `7s` shimmer cycle with `--sp-duration-ambient`.
- `spectre-ui` can build its decorative pattern layer (patterns, fades,
  shimmer, gradient text) on `--sp-pattern-*`, `--sp-fade-*`,
  `--sp-shimmer-*`, and `--sp-gradient-action`, and its heading-face utility
  on `--sp-font-family-heading`.

4.18.0 (2026-12-10) adds `--sp-gradient-action-surface` and
`--sp-text-on-gradient-action`, so `spectre-ui` has a documented accessible
pairing for `.sp-bg-gradient-action`.

4.19.0 (2026-12-10) sets `heading.h4`–`h6` to weight 700 and makes
`--sp-layout-stack-gap-xxs` (2px) and `--sp-layout-stack-gap-xs` (4px)
available for tight pairs such as a title and subtitle. Once published,
`spectre-base` can drop its child-theme heading-weight override, and
`spectre-ui` can expose `xs` and `xxs` in its stack recipe.

4.16.0 (2026-12-02) fixed dark-mode secondary buttons. Downstream repos are
on 4.15.0 or 4.16.0. No downstream repo is blocked on this package.

There is no active delivery phase. Add the next phase here when new work is
planned; do not use `Unreleased` for work already included in a versioned
changelog entry and release tag.

Contract expansion stays proactive. Downstream repos pick up new families through
`npm run audit:parity`, and `npm run audit:downstream` stays available as one
more source of ideas.

---

## Explicitly Out of Scope

- Component structure or composition — belongs in `@phcdevworks/spectre-ui`.
- Framework-specific token delivery — belongs in adapter packages.
- UI primitives or component anatomy — `example/` is illustrative only.
- Local consumer reinterpretation of Spectre token meaning.
- Anything that moves styling, component anatomy, or adapter concerns into this
  repo.
