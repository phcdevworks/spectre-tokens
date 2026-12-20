# Changelog

All notable changes to this project will be documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the versioning
reflects package releases published to npm.

## [Unreleased]

## [4.20.0] - 2026-12-20

**Release Title:** Accessible Form States and Action-Tinted Washes

Contract change type: semantic change

### Added

- `component.iconBox.bgBrand` and `iconBrand` (`--sp-icon-box-bg-brand`,
  `--sp-icon-box-icon-brand`), a brand pair for icon boxes: `brand.600` on
  `brand.50` in light mode, `brand.300` on `brand.900` in dark mode, and
  `brand.800` on `brand.50` in high-contrast mode. Requested by
  `spectre-base`; `spectre-ui` can add `sp-iconbox--brand` on them.
- `decorative.gradient.wash` (`--sp-gradient-wash`), a soft radial glow for
  hero and section-band backgrounds that fades to `surface.page`. It follows
  `data-spectre-action` and is flat in high-contrast mode. It carries
  `text.onPage.default` and `text.onPage.muted`, and `check:contrast` checks
  both at every stop for every action family. Requested by `spectre-base`.
- The DTCG build parses `radial-gradient(...)` stops as well as linear ones.

### Fixed

- Success and error inputs are readable in dark mode. `forms.valid` and
  `forms.invalid` kept their pale light-mode fills there, about 1:1 against
  the typed text. `modes.dark.forms.{valid,invalid}` now sets a `900` fill,
  `400` border, and `200` text from the same family, so `forms.default.text`
  reads at 8.0:1 and 8.8:1. `--sp-form-{valid,invalid}-*` change in the dark
  and system-dark blocks only. `check:contrast` now pairs
  `forms.default.text` with both fills in every mode. Requested by
  `spectre-ui`, which needs no change.
- Light-mode form controls meet WCAG contrast minimums, so field outlines are
  visibly darker on every site. Approved by Bradley Potts, locked success and
  warning roles included:
  - Resting borders go from `neutral.300` (1.8:1) to `neutral.500` (4.9:1) on
    `forms.default`, select, textarea, checkbox, radio, file input, and input
    group addons.
  - Hover and focus borders and the focus ring go from `info.500` (2.8:1) to
    `info.600` (5.9:1), on the same controls where they have them.
  - Placeholders go from `neutral.500` to `neutral.600`, or `neutral.700` in
    high-contrast mode, so they read on valid and invalid fills.
  - `forms.valid.border` goes from `success.500` (2.2:1) to `success.600`
    (3.1:1).
  - `component.iconBox.iconWarning` goes from `warning.600` (2.9:1) to
    `warning.700` (4.4:1) in light and high-contrast modes.
  - `modes.dark.forms` pins the previous dark border, hover, and focus values,
    so those do not change. `check:contrast` now covers all of these pairs.
- Select, textarea, and file input match inputs in every mode. Their success
  border moves to `success.600` in light mode (approved by Bradley Potts), and
  their valid and invalid states now have dark (`900` fill, `400` border) and
  high-contrast (`700` border) values. They kept pale light-mode fills in dark
  mode, which hid the field's text.
- Dark-mode resting borders on select, textarea, checkbox, radio, file input,
  and input group addons go from `neutral.600` (1.95:1) to `neutral.400`, and
  select and textarea placeholders from `neutral.400` to `neutral.300`.
  `check:contrast` covers these pairs.
- Disabled inputs no longer stay near-white in dark mode.
  `modes.dark.forms.disabled` sets a `neutral.800` fill, `neutral.700` border,
  and `neutral.400` text.
- High-contrast mode now darkens field edges. The default border was 1.8:1 and
  the focus border 2.8:1 on the field; `modes.highContrast.forms` sets them to
  `neutral.700` and `info.700`, along with the hover border and focus ring, and
  raises disabled text and border to `neutral.500`. `check:contrast` holds
  these to 3:1.

### Changed

- Added an `Examples` workflow that publishes `example/*.html` and
  `dist/index.css` to GitHub Pages, with a root page that redirects to the
  examples index. The examples index and the README link to
  docs.phcdevworks.com. It uses the newest Pages actions
  (`configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`),
  with the deploy in its own job after the build job, as the actions' READMEs
  show.
- Docs brought current: `ROADMAP.md` "What's Next" now reflects 4.19.0 on
  npm and downstream adoption; the README names npm `12.2.3` (was `12.0.1`) and lists
  `check:examples`; the Codex playbooks no longer ask about Tailwind output,
  which was removed in 4.0.0, and `CODEX.md` lists the full gate order.
- Added `example/all-tokens.html`, generated on every build from
  `dist/index.css`: all 1,656 CSS variables in 115 families, with live color,
  shadow, and radius previews, a filter, and a theme switch. It covers the 877
  variables no hand-written example showed, including the full primitive
  palette. The examples index links it, and `check:dist` keeps it in sync.
- Added `check:examples` to `npm run check`: every `var(--sp-*)` in
  `example/*.html` must be defined in `dist/index.css`, and every example must
  load the built CSS.
- The published package no longer ships source maps: `dist/index.js.map` and
  `dist/index.cjs.map` mapped the generated token data back to itself and
  were 1.5 MB of the 3.3 MB unpacked size. The package is now 157.5 kB packed
  (was 270.4 kB) and 1.8 MB unpacked; exports and runtime code are unchanged.
- `npm run check` no longer builds twice: the dist sync step reuses the
  build from the start of the gate (`check:dist` run alone still builds
  first), and ESLint caches results under `node_modules/.cache/`. The full
  gate drops from about 25 s to about 15 s.
- Brought the repo to the companywide repo standard (`REPO_STANDARD.md` in both
  HQ roots, 2026-12-15): standard `.editorconfig`, `.gitattributes`, and
  `.claude/settings.json`, Dependabot config, and issue templates; every agent
  guide carries the required sections; guides name Claude Code without a model
  ID. Retired issue templates `docs_request.md`; their standard replacements
  cover them.
- Google Antigravity replaces Google Jules as the bounded automated-maintenance
  agent (Bradley Potts, 2026-12-15), with the same scope and commit authority:
  `JULES.md` is now `ANTIGRAVITY.md`, and every agent guide names Antigravity.
  Docs only: no token, CSS variable, or export changes.
- The `Publish to npm` workflow now matches the companywide copy
  (`actions/checkout@v7`, a 15-minute timeout).
- CI uses `actions/checkout@v7`, matching the other npm packages.
- Claude Code now has read-only git access here, as companywide (Bradley
  Potts, 2026-12-12): it may read status, diffs, and history, and every
  mutating git command stays denied in the agent guides and
  `.claude/settings.json`. Codex still executes all commits and pushes.

## [4.19.0] - 2026-12-10

**Release Title:** Tighter Stack Gaps and Bolder Small Headings

Contract change type: semantic change

### Changed

- `typography.heading.h4`, `h5`, and `h6` now use weight 700 (was 600), the
  same as `h2` and `h3`. Small headings read light beside the larger ones,
  especially as card titles. `--sp-heading-h4-weight` through
  `--sp-heading-h6-weight` and the JS and DTCG values change with them.
  Sizes, line heights, and families do not change. Requested by
  `spectre-base`, whose child theme can drop its local bold override.

### Added

- `layout.stack.gap.xxs` (2px, `--sp-layout-stack-gap-xxs`) and
  `layout.stack.gap.xs` (4px, `--sp-layout-stack-gap-xs`), for pairs that
  read as one unit, such as a title and its subtitle. They are the only
  layout steps below the 8px grid: `check:structure` allows exactly these
  two and pins their values. Both are fixed at every breakpoint. Requested
  by `spectre-base`; `spectre-ui` can expose them in its stack recipe.

## [4.18.0] - 2026-12-10

**Release Title:** Accessible Action Gradients and Stronger Validation

Contract change type: additive

### Added

- `decorative.gradient.actionSurface` (`--sp-gradient-action-surface`), the
  action gradient for backgrounds that carry text. It runs `brand.700` to
  `brand.900`, or `brand.800` to `brand.900` in high-contrast mode, and
  follows `data-spectre-action` like `decorative.gradient.action`, which
  stays the lighter gradient for gradient text and rules.
- `text.onGradient.action` (`--sp-text-on-gradient-action`), white text that
  reads at every stop of the action surface gradient for every
  `data-spectre-action` family: at least 4.95:1 in light and dark mode and
  7.05:1 in high-contrast mode. `check:contrast` now re-runs this pair for
  every action family. Lets `spectre-ui` ship `.sp-bg-gradient-action` with
  a documented accessible text pairing.
- In `dist/tokens.dtcg.json`, `decorative.gradient.actionSurface` is a DTCG
  `gradient` with parsed stops, the same as `decorative.gradient.action`.
  The build now treats every `decorative.gradient.*` role as a gradient.
  Before, it typed the new role as `string`.

### Changed

- `npm run check` now type-checks the whole project (`src/`, `scripts/`,
  `tests/`, and config files) with a new `check:types` step
  (`tsc --noEmit`) right after the build. Fixed the 27 type errors in
  `scripts/` and `tests/` that had gone unchecked. Tooling only; the
  published package is unchanged.
- Removed the unused `@typescript/native` and `ts-node` dev dependencies
  and the `ignoreDeprecations` setting that TypeScript 6 no longer needs.
  The `typescript` dev dependency stays on TypeScript 6 until
  `typescript-eslint` supports TypeScript 7.
- The example pages now cover the tokens added since 4.14.0. A new
  `example/decorative.html` shows the action gradients, dot and line
  patterns, fade masks, and the ambient shimmer. `colors.html` gains the
  action role and ramp, with a `data-spectre-action` switcher, and the
  `bradpotts-teal` and `bradpotts-ink` palettes. `typography.html` gains
  role font families and responsive heading sizes. `animations.html` lists
  every duration, including `ambient`. Examples only; the published package
  is unchanged.

## [4.17.0] - 2026-12-05

**Release Title:** Themeable Typography and Decorative Tokens

Contract change type: additive

### Added

- Font family selection. `typography.families.heading` and
  `typography.families.body` are role families that default to
  `typography.families.sans`. Every heading and display role now takes
  `{typography.families.heading}`, and body and lead take
  `{typography.families.body}`. In CSS, `--sp-font-family-heading` and
  `--sp-font-family-body` are `var(--sp-font-family-sans)`, and each role's
  `-family` variable is a `var()` reference to one of them. A site sets
  those two variables on `:root` to choose its faces. Sizes, weights, and
  spacing stay resolved literals. Rendered fonts do not change unless a site
  sets them. `check:typography-refs` now checks the role families and allows
  `var()` only in `-family` variables. Requested by two downstream web
  integrations that currently reassign 15 role variables to load their own
  faces.
- `transitions.duration.ambient` (`7000ms`, `--sp-duration-ambient`), a slow
  duration for decorative loops such as shimmer sweeps. The existing
  durations are tuned for UI feedback. Requested by the same integrations.
- The `decorative` namespace, for the `spectre-ui` pattern layer:
  - `pattern.cell.{sm,md,lg,xl}` (12/20/32/48px),
    `pattern.dotRadius.{sm,md,lg}` and `pattern.lineWeight.{sm,md,lg}`
    (1/2/4px), all `space` references, plus
    `pattern.opacity.{subtle,muted,strong}` (0.25/0.5/0.75).
  - `fade.{edge,corner,radial}.{solid,clear}` mask stops.
  - `shimmer.band.{start,peak,end}` and `shimmer.travel`.
  - `gradient.action`, a 135° gradient from the action ramp that follows
    `data-spectre-action`: 500→700 by default, 300→500 in
    `modes.dark.decorative.gradient.action`, and 700→900 in
    `modes.highContrast.decorative.gradient.action`.
  CSS drops the namespace: `--sp-pattern-*`, `--sp-fade-*`,
  `--sp-shimmer-*`, and `--sp-gradient-action`, which is redeclared in every
  mode block. In DTCG, the pattern opacities are numbers and
  `gradient.action` is a `gradient`. `DOWNSTREAM_PARITY.md` gains a
  `decorative` family.
- `colors.palette.bradpotts-teal` and `colors.palette.bradpotts-ink`, full
  `50`–`950` ramps for two downstream web integrations. Both were generated
  in OKLCH and keep the lightness of their template at every step.
  `bradpotts-teal` is `teal`
  turned 12° toward blue with 88% of its chroma, so it is calmer and less
  neon. `bradpotts-ink` is the sites' dark `slate` (the social card's ink)
  tinted to a teal-blue hue, 225°. Both pass every `check:contrast` action
  pair, so a site can select either with
  `data-spectre-action="bradpotts-teal"` or `"bradpotts-ink"`.

## [4.16.0] - 2026-12-02

**Release Title:** Dark Mode Secondary Buttons

Contract change type: additive

### Fixed

- Secondary buttons no longer render as solid white blocks in dark mode.
  `modes.dark` now overrides `buttons.secondary` so it is outlined on dark
  surfaces, as it is in light: transparent `bg`, `text` `info.300`, `border`
  `info.400`, `bgHover` `neutral.800`, `bgActive` `neutral.700`, and muted
  disabled states. The dark and system-dark CSS blocks now redeclare the
  `--sp-button-secondary-*` variables. The light and high-contrast values
  are unchanged. Requested by two downstream web integrations.

### Added

- `modes.dark.buttons.secondary.{bg,bgHover,bgActive,bgDisabled,text,textDisabled,border,borderDisabled,focusRing,focusVisible}`
  in the JS and DTCG outputs.

## [4.15.0] - 2026-10-23

**Release Title:** Adaptive Typography and Themeable Actions

Contract change type: semantic change

### Changed

- Headings and display text are now mobile first. Below 768px,
  `heading.h1` is 36px (was 60px), `h2` 30px (48), `h3` 24px (36), `h4`
  20px (30), `h5` 20px (24), and `display.1`–`3` are 36px (72/60/48). From
  the `md` breakpoint (768px) up they render at their previous sizes, so
  desktop is unchanged. `h6` and `display.4`–`6` do not change. Each size
  keeps its scale step's line height; weights do not change. Requested by
  spectre-base, whose child theme carried its own ramp below 768px and can
  now drop it.
- Downstream impact: anything reading `--sp-heading-*` or `--sp-display-*`
  gets the smaller sizes on narrow screens with no change. The JS and DTCG
  values of `typography.heading.*` and `typography.display.*` are now the
  narrow-screen sizes; the wide sizes are in `typography.responsive.md.*`.

### Added

- `typography.responsive.md.{heading,display}.<level>.{fontSize,lineHeight}`,
  emitted as `--sp-typography-responsive-md-*`. Inside
  `@media (min-width: 768px)`, the role variables are re-pointed at them,
  the same way `layout.responsive.lg` works for spacing.
  `check:typography-refs` now checks that each one references a scale step,
  emits a resolved value, is re-pointed in CSS, and never shrinks the role.
- `action`, a theme-selectable action colour role: `bg`, `bgHover`,
  `bgActive`, `text`, `focusRing`, `onPage`, `onSurface`, and `rail`
  (`--sp-action-*`). It defaults to `brand` 700/800/900 with white text, 700
  for text and rails, 400 for text and rails in dark mode, and 800/900/900
  fills with 900 text in high-contrast mode. A theme sets its own colour with
  `data-spectre-action="<family>"` on `<html>`, which swaps the
  `--sp-action-{50..900}` ramp behind the roles, so hover and active shades
  follow and no `--sp-*` is declared. The selectable families are `brand`,
  `accent`, `info`, and every `colors.palette` family except `yellow` and
  `integration-icy-blue`, which miss a contrast minimum. `check:contrast`
  re-runs every action pair for every selectable family. `brand` and
  `buttons.cta` values are unchanged. Requested by spectre-base; spectre-ui
  still needs the button variant, stat-unit tone, and quote-rail tone that
  use it.

### Fixed

- Buildkite CI now runs in a pinned `node:24` container. It used the
  agent's own Node 20.18.3, which is below the build tooling's minimum
  (tsup 9 needs `^22.18.0 || ^24.11.0`), so `npm run build` failed loading
  tsup before any check ran. The step also marks the checkout as a git
  safe directory, because `check:dist` and `check:classification` call git.
  The GitHub Actions minimum matrix entry moves from Node 22.13.0 to
  22.18.0 for the same reason. No package contents changed.

## [4.14.0] - 2026-10-15

**Release Title:** Typography Scale and Readability Refinements

Contract change type: semantic change

### Changed

- The font scale now matches Tailwind's sizes. Before, it jumped straight
  from `md` (16px) to `lg` (20px), and every step above `md` sat one step
  larger than Tailwind's. `typography.scale.*` and `font.*` (`--sp-font-*`)
  are now: `xs` 12, `sm` 14, `md` 16, `lg` 18, `xl` 20, `2xl` 24, `3xl` 30,
  `4xl` 36, `5xl` 48, `6xl` 60, `7xl` 72, `8xl` 96, `9xl` 128 (px). Each
  size keeps its existing line height, weight, and letter-spacing. The new
  18px `lg` uses a 30px line height and weight 500. `md` keeps its name
  instead of being renamed to Tailwind's `base`.
- Headings, display text, and the lead paragraph now point one step up, so
  they render at exactly the same size as before. For example, `heading.h6`
  moves from `lg` to `xl`, still 20px. `body` is unchanged.
- Downstream impact: any direct use of `--sp-font-lg-*` through
  `--sp-font-6xl-*` now renders one step smaller. For example,
  `--sp-font-lg-size` goes from 20px to 18px. To keep a previous size,
  switch to the next step up.

### Added

- Numeric font-size scale `fontSize.{12,14,16,18,20,24,30,36,48,60,72,96,128}`,
  emitted as `--sp-font-size-<px>` (for example `--sp-font-size-18:
  1.125rem`). These are plain sizes for when you need an exact size without
  a preset's line height and weight. Pair them with `leading.*` for line
  height and `fontWeight.*` for weight.
- `font.7xl`, `font.8xl`, `font.9xl` (72/96/128px) and their
  `typography.scale` entries.
- Documentation for everything shipped in Phases 10–17 that had no
  explanation. README gains sections on the type scales (presets, plain
  sizes, weight, leading, tracking, text decoration), accent rails, accent
  and inverse roles, the footer, the extended palette, and HTML element
  coverage. TOKEN_CONTRACT.md gains a "Contract Surfaces" section with rules
  for type scales, accent rails, layout, data visualisation, and element
  coverage. Its modes section now covers `highContrast`, element-scoped
  modes, and `system`, which were missing. No token values changed.
- Six new example pages: colour modes, layout, elevation and controls, data
  visualisation, accents, and HTML elements. The typography page now shows
  all 13 preset steps, the text roles, and the new scales. Every example
  page now uses tokens only; hardcoded px, rem, and font-weight values were
  replaced.

### Fixed

- Links are now readable in dark mode. `link.*` had no dark-mode value, so
  `--sp-link-default` stayed `brand.600` on dark backgrounds: 2.84:1 on the
  dark page and 2.34:1 on a dark card, below the 4.5:1 text minimum. The new
  `modes.dark.link` sets `default` to `brand.400` (4.75:1 on the dark card),
  `hover` to `brand.300`, `active` to `brand.200`, `visited` to
  `accent.300`, and the underline colours to match, so links get lighter on
  hover in dark mode. Each is paired with `modes.dark.surface.card`, so
  `check:contrast` now enforces 4.5:1. `link.onInverse*` is unchanged. The
  dark values apply under `data-spectre-theme="dark"` and under `system`
  when the OS is dark. `link` moves from the `duplicated` to the
  `mode-scoped` CSS parity group, because its light and dark values now
  differ. Approved by Bradley Potts, 2026-10-15.
- Striped tables now show their stripes on both the page background and
  cards (reported by `spectre-base`, 2026-10-11). `component.table.stripeBg`
  (`--sp-table-stripe-bg`) was an opaque colour that matched the page
  background in light mode (`neutral.50`) and the card background in dark
  mode (`neutral.800`). It is now a translucent overlay, `colors.black` at
  5% in light mode and `colors.white` at 6% in dark mode, so it darkens or
  lightens whatever surface the table sits on. High-contrast mode is
  unchanged (`neutral.50` on a white page and card).

## [4.13.0] - 2026-10-11

**Release Title:** Complete Element and Accent Vocabulary

Contract change type: additive

### Added

- Phase 17, complete HTML element coverage (owner-directed, 2026-10-11).
  The goal is an unofficial "HTML 7", where every standard HTML element has
  a token contract. Every addition below is additive. Colour roles are
  mode-aware (`default`, `dark`, `highContrast`) and pass the contrast gate:
  AA for text, AAA in high-contrast mode, and 3:1 for non-text fills.
- Element coverage map `element-coverage.json`. It maps all 115 elements in
  the HTML Living Standard's element index, and 14 styleable
  pseudo-elements, to the token roles that style them. Elements with no
  visual styling of their own (`<div>`, `<meta>`, `<template>`, …) are
  marked as such, with a reason. The new `npm run check:elements` step,
  part of `npm run check`, fails when an element is unmapped, when a mapping
  names a token path that does not exist, or when the map lists an element
  outside the canonical list in `scripts/element-coverage.ts`.
  `TOKEN_REFERENCE.md` gains a generated "HTML element coverage" table, and
  now also lists the `tracking`, `leading`, `textDecoration`, and
  `fontWeight` namespaces.
- Named font weights `fontWeight.{normal,medium,semibold,bold,extrabold,black}`
  (400–900), emitted as `--sp-font-weight-*`, for `<strong>`, `<b>`, `<th>`,
  `<dt>`, and `<legend>`. Until now a weight was only available through a
  size preset (`--sp-font-md-weight`).
- Text decoration `textDecoration.thickness.{thin,base,thick}` (1/2/3px)
  and `textDecoration.offset.{sm,md,lg}` (0.125/0.2/0.3em), emitted as
  `--sp-text-decoration-*`, plus `link.underline` (`brand.600` at 40%) and
  `link.underlineHover` (`brand.700`), emitted as `--sp-link-underline*`.
  High-contrast mode uses `brand.700`/`brand.800` underlines. Covers `<a>`,
  `<abbr>`, and `<u>`, and gives `spectre-ui` a real underline offset in
  place of `--sp-space-2`.
- Edit marks `component.prose.del.{bg,text}` (error palette) and
  `component.prose.ins.{bg,text}` (success palette), emitted as
  `--sp-prose-del-*` / `--sp-prose-ins-*`. `<s>` uses `del.text` without
  the background.
- `<meter>` roles `component.meter.track` and
  `component.meter.fill.{optimum,suboptimum,critical}` (success / warning /
  error), emitted as `--sp-meter-*`. Each fill meets 3:1 against the track.
- List markers `component.prose.marker` (muted) and
  `component.prose.markerAccent` (accent), emitted as `--sp-prose-marker`
  and `--sp-prose-marker-accent`.
- `component.prose.figcaption.text`, `component.prose.dt.text`, and
  `component.prose.dd.text`, emitted as `--sp-prose-figcaption-text`,
  `--sp-prose-dt-text`, and `--sp-prose-dd-text`.
- Table caption and footer `component.table.caption.text` and
  `component.table.footer.{bg,text}`, emitted as `--sp-table-caption-*` and
  `--sp-table-footer-*`.
- Syntax highlighting `component.code.syntax.{keyword,string,number,
  comment,function,variable,type,operator,punctuation,tag,attribute}`,
  emitted as `--sp-code-syntax-*`. Every colour, `comment` included, meets
  AA on the code-block background, and AAA in high-contrast mode.
- Prose flow spacing `layout.prose.flow.{listItem,headingAfter,paragraph,
  list,blockquote,figure,heading,hr}` (8–48px), emitted as
  `--sp-layout-prose-flow-*`. Every step is a `space` value on the 8px grid,
  which `check:structure` and `check:regression` enforce. Layout scale keys
  in camelCase are now kebab-cased in CSS (`list-item`, `heading-after`).
  Every existing key is already lowercase, so no published variable
  changes.
- Proofing marks `component.proofing.{spelling,grammar}` (danger / info:
  `error.600`/`info.600` light, `400` dark, `700` high contrast), emitted as
  `--sp-proofing-spelling` and `--sp-proofing-grammar`, for the
  `::spelling-error` and `::grammar-error` underlines. Each meets 3:1
  against the page. Both pseudo-elements join the coverage map, which now
  covers 14.
- Select options `component.select.option.{hoverBg,selectedBg,selectedText,
  disabledText}` and `component.select.optgroup.labelText`, emitted as
  `--sp-select-option-*` / `--sp-select-optgroup-*`, for custom listboxes
  and `appearance: base-select`.
- The following roles were requested by `spectre-base` (2026-10-11) after an
  audit of a child theme that overrides component internals. Each is
  additive and covers runtime, TypeScript, CSS, DTCG, and docs.
- Accent text role `text.onPage.accent` and `text.onSurface.accent`
  (mode-aware: `accent.600` light, `accent.400` dark, `accent.700`
  high-contrast), emitted as `--sp-text-on-page-accent` and
  `--sp-text-on-surface-accent`. Use it for eyebrows, stat units, and quote
  marks, so a child theme can re-point one role instead of redeclaring
  palette steps. Every pair meets AA, and AAA in high-contrast mode.
- Named leading scale `leading.{none,tight,snug,normal,relaxed,loose}`
  (`1` / `1.25` / `1.375` / `1.5` / `1.625` / `2`, unitless), emitted as
  `--sp-leading-*`. `spectre-ui` can expose it as a text option alongside
  the per-preset `--sp-font-*-line-height` values. It works the same way as
  `tracking`.
- Accent outline button variant `buttons.accentOutline` (`bg`, `bgHover`,
  `bgActive`, `bgDisabled`, `text`, `textDisabled`, `border`,
  `borderDisabled`, `focusRing`, `focusVisible`), emitted as
  `--sp-button-accentoutline-*`. It has the same shape as `secondary`: white
  background, `accent.50`/`accent.100` hover and active backgrounds, and
  `accent.700` text and border. The high-contrast override uses
  `accent.800` text and border, so every text pair meets 7:1.
- Stepper tone roles `component.stepper.tone.{brand,accent}.{active,done}.{bg,text}`
  (mode-aware), emitted as `--sp-stepper-tone-*`. `brand` repeats today's
  `step.active`/`step.done` values (`brand.600` / `success.700`; high
  contrast `brand.700` / `success.800`). `accent` uses `accent.600` /
  `accent.800` (high contrast `accent.700` / `accent.900`).
  `component.stepper.step.*` is unchanged and remains the default.
- Quote contract for accent blockquotes and pull quotes (covers the
  `spectre-ui` quote recipe and `spectre-base` core quote block styles).
  The new mode-aware `component.quote` group has `text`, `attributionName`,
  `attributionRole`, `mark`, `border`, and an `accent` rail (every tone plus
  `thickness`). It is emitted as `--sp-quote-*`. `mark` is accent-coloured
  by default (`accent.600` light, `accent.400` dark, `accent.700` high
  contrast), so a child theme re-points one role. Every text pair meets AA
  against the page, and AAA in high-contrast mode. The type is exported as
  `ComponentQuoteTokens`.
- `accent` tone in every component accent rail (`card`, `badge`,
  `testimonial`, `pricingCard`, `nav`, `footer`, `footer.light`, `modal`,
  `toast`, `tooltip`, `dropdown`, `listGroup`, and the new `quote`),
  mode-aware (`accent.600` light, `accent.400` dark), emitted as
  `--sp-<group>-accent-accent` (`--sp-component-card-accent-accent` for
  `card`, which keeps its older prefix). Until now no rail could take the accent
  palette, so an accent-coloured leading edge needed a local value.
  `ComponentAccentTokens` gains `accent`.
- Inverse text roles `text.onInverse.brand` (`brand.300`) and
  `text.onInverse.accent` (`accent.300`), emitted as
  `--sp-text-on-inverse-brand` and `--sp-text-on-inverse-accent`, so an
  inverse quote, stat, or eyebrow keeps its accent on `surface.inverse`.

## [4.12.0] - 2026-10-03

**Release Title:** Adaptive Modes and Responsive Foundations

Contract change type: semantic change

### Added

- Element-scoped and system color modes (requested by `spectre-base`,
  2026-09-27), so one section (header, footer, hero) can carry its own mode
  and "follow the OS" works without JavaScript. Every mode block now matches
  the attribute on the root and on any element:
  `:root[data-spectre-theme="dark"], :root [data-spectre-theme="dark"]`, and
  the same for `high-contrast`. A new `light` block restores default values
  inside a dark or high-contrast ancestor. `data-spectre-theme="system"`
  takes the light values, and the dark values inside
  `@media (prefers-color-scheme: dark)`. A page with no attribute stays light
  as before. `system` is opt-in, so existing sites don't switch to dark on
  their own. Each mode block now declares the full set of mode-varying
  variables, including the high-contrast-only button, link, and form-state
  overrides, so a nested section fully resets. `--sp-elevation-*-surface`
  (which reads `var(--sp-surface-*)`) is re-declared in each block so it
  resolves in a scoped section. `check:css` enforces all of this.
- Phase 16 proactive vocabulary expansion (owner-directed, 2026-09-26). Each
  wave below is additive and covers runtime, TypeScript, CSS, DTCG, and docs.
- High-contrast mode `modes.highContrast`, emitted under
  `[data-spectre-theme="high-contrast"]`, so a site can offer a stronger
  accessibility setting than AA. It starts from `default` (light), with
  `surface.page` set to white and every text pair raised to WCAG AAA (7:1).
  Borders, dividers, and tracks that were step 500 or lighter move to
  `neutral.700` (or step 600 of their own hue), and `surface.divider` is
  `neutral.700`. 98 leaves differ from `default`, including text and border
  shades of the success, warning, and danger roles in alerts, toasts,
  badges, and table rows. Their `default`/`dark` values are unchanged.
  `check:contrast` now requires 7:1 for every text pair under
  `modes.highContrast`. `SpectreModeName` gains `'highContrast'`.
- High-contrast overrides for values that are not otherwise mode-aware, so
  every button, link, and form-state text pair in high-contrast mode also
  meets 7:1. `modes.highContrast.buttons`, `modes.highContrast.link`, and
  `modes.highContrast.forms.{valid,invalid}` take effect only in the
  `[data-spectre-theme="high-contrast"]` block; `:root`, `light`, and dark
  keep the top-level `buttons.*`, `link.*`, and `forms.*` values. Changes: `primary`
  bg `info.700`/`800`/`900` (was 5.93:1, now 7.56:1); `secondary` and `ghost`
  text `info.800`; `link` button text `info.700`/`800`/`900`; inline links
  `brand.700`/`800`/`900` (5.74 → 8.15:1). The locked colors were approved for
  high-contrast mode only by Bradley Potts on 2026-10-03: `cta` bg
  `brand.700`/`800`/`900` (6.09 → 8.15:1), `danger` `error.800`/`900`/`900`
  (4.82 → 8.31:1), `success` `success.800`/`900`/`900` (5.01 → 7.13:1),
  `warning` `warning.900` with hover/pressed `palette.amber.950` because the
  warning scale ends at 900 (6.22 → 8.52:1), `forms.valid` text
  `success.900` and border `success.700` (4.79 → 8.70:1), and `forms.invalid`
  text `error.800` and border `error.700` (5.91 → 7.59:1). `check:css` fails
  if any `modes.highContrast.buttons`/`link` override is missing from the
  high-contrast block or from `:root`.
- Data-visualization palette `component.chart` (mode-aware), so charts use
  token colors instead of a library default. Eight categorical `series`
  colors alternate light and dark as well as hue, and each meets 3:1 against
  `chart.bg`. Seven-step `sequential` (brand) and `diverging` (red to blue
  through neutral) ramps run toward higher contrast with the background in
  each mode. `grid`, `axis` (3:1), and `label` (AA) roles complete the group.
  Emitted as `--sp-chart-*`.
- Control sizing and density `control.{sm,md,lg}` (`height` 32/40/48px,
  `paddingInline` 12/16/20px, `iconSize` → `icons.sm/md/lg`) and
  `control.compact.{sm,md,lg}` (24/32/40px, 8/12/16px,
  `icons.xs/sm/md`), so buttons, inputs, and selects share one size scale.
  Emitted as `--sp-control-*`. A
  `[data-spectre-density="compact"]` block re-points the default sizes at
  the compact values on any element carrying the attribute.
- Semantic elevation `elevation.{flat,raised,overlay,modal}`, so consumers
  pick one level instead of combining raw shadow and z-index steps. Each
  level pairs a `shadow`, `surface`, and `zIndex` by reference (`raised` =
  `shadows.md` + `surface.card` + `zIndex.base`; `modal` = `shadows.2xl` +
  `surface.card` + `zIndex.modal`). `--sp-elevation-*` are `var()`
  references, so the surface follows the active color mode.
- Text selection, caret, and scrollbar colors: `component.selection.{bg,text}`
  (AA pair), `component.caret.color`, and
  `component.scrollbar.{track,thumb,thumbHover}`, per mode.
- Skeleton loading colors `component.skeleton.{base,shimmer}`, per mode.
- Keycap colors `component.prose.kbd.{bg,border,text}` (AA pair), per mode.
- `metadata.minContrast` on a token marks a non-text pair (chart series and
  axis) and sets its required ratio. `check:contrast` uses it in place of the
  text-pair threshold.
- `outputParity.css.groups` entries may set `"kebab": true` to kebab-split
  camelCase keys in a cascade-only group. `check:parity` now covers `control`,
  `elevation` (shadow and z-index cascade-only; the surface as `duplicated`,
  since every mode block re-declares it), and the new mode-aware component
  groups. It also requires
  mode-scoped and duplicated variables in the high-contrast block and keeps
  cascade-only variables out of it.
- Light footer palette `component.footer.light.*` (requested by
  `spectre-base`, 2026-09-27), so a footer can sit on a light surface with
  token-backed colors. It covers `bg`, `text`, `heading`, `muted`, `link`,
  `linkHover`, `border`, `divider`, `chipBg`, and `accent.*` (all but
  `thickness`, which stays shared at `component.footer.accent.thickness`).
  Values are set in `modes.default` (`neutral.100` surface) and `modes.dark`
  (`neutral.200` surface: it stays light but less bright on a dark page),
  with contrast `pair` metadata on every text role. Emitted as
  `--sp-footer-light-*` in every mode block. The existing dark
  `component.footer.*` values are unchanged.
- Responsive layout steps `xl | 2xl | 3xl | 4xl` for
  `layout.section.padding`, `layout.section.gap`, `layout.stack.gap`, and
  `layout.container.paddingInline` (requested by `spectre-base`,
  2026-10-01). Each step has a narrow-viewport base value and a wider value
  under `layout.responsive.lg.*`, applied at the `lg` breakpoint (1024px):
  section padding 64→96, 80→128, 96→160, 128→192px. Gaps and container
  padding 40→48, 48→64, 64→96, 80→128px. In CSS, an
  `@media (min-width: 1024px)` block after the mode blocks re-points
  `--sp-layout-*-{xl..4xl}` at the new `--sp-layout-responsive-lg-*`
  variables, so consumers keep using one variable name. Section padding stays
  symmetric.
- Hero padding pairs `layout.hero.paddingTop.{sm,md,lg}` (`2xl`, `3xl`,
  `4xl`) and `layout.hero.paddingBottom.{sm,md,lg}` (`xl`, `2xl`, `3xl`),
  referencing section padding steps rather than adding a parallel scale.
  `--sp-layout-hero-padding-*` are emitted as `var()` references to the
  section padding variables, so they follow the responsive override.
- `space.128`, `space.160`, and `space.192` (`8rem`, `10rem`, `12rem`) to
  back the new layout steps.
- `check:structure` now fails on any layout spacing value off the 8px grid,
  on a `layout.responsive.<breakpoint>` key that isn't a breakpoint, on a
  responsive step smaller than its base value, and on a hero step that
  doesn't reference a `layout.section.padding` step.

### Changed

- Layout spacing follows one 8px grid (owner-directed, 2026-10-03). 4px is
  only for spacing inside a component, never between layout blocks.
  `layout.stack.gap.md` was the one off-grid layout value (12px). The stack
  gap scale is now `sm` 8px (unchanged), `md` 16px (was 12px), `lg` 24px
  (was 16px), so `--sp-layout-stack-gap-md` and `--sp-layout-stack-gap-lg`
  render larger. `lg` moved too so that `md` and `lg` stay different.
- `sm | md | lg` stay fixed across viewports for dense layouts. Only
  `xl`–`4xl` are responsive.
- The dark block selector changed from `:root[data-spectre-theme="dark"]`
  alone to that selector plus `:root [data-spectre-theme="dark"]` (the new
  `high-contrast` and `light` blocks use the same pair). Same values at the
  root. Tooling that
  matches the exact block header (such as `spectre-ui`'s cross-bundle
  selector test) needs updating. Each mode block now also repeats
  mode-independent variables that another mode overrides (e.g. `buttons.*`
  in the dark block), so `dist/index.css` grows from about 2,500 to about
  4,000 lines.
- `DOWNSTREAM_PARITY.md`'s "Dark mode" column is now "Varies by mode": it
  marks a variable only when the dark or high-contrast block gives it a
  different value (or a `var()` that re-resolves per mode), not merely when
  the dark block declares it. Variables with one value in every mode, such as
  `--sp-surface-overlay`, are no longer marked.
- DTCG output types a whole-value alias to a shadow as `shadow` (was
  `string`), and shadow and gradient detection now covers
  `modes.highContrast.*` paths as it does `default` and `dark`.

## [4.11.0] - 2026-09-26

**Release Title:** CSS Contract Coverage and Parity Tooling

Contract change type: additive

### Fixed

- `forms.default.{bg,text,placeholder}` are now mode-aware (requested by
  `spectre-ui`, 2026-09-26). Added `modes.default.forms.default.*` and
  `modes.dark.forms.default.*`; the dark values (`neutral.700`/`neutral.100`/
  `neutral.300`) duplicate the literals `surface.input` and
  `component.input.text`/`.placeholder` already use per mode, and the dark
  pair is contrast-checked. `--sp-form-default-{bg,text,placeholder}` are now
  redeclared in the `[data-spectre-theme="dark"]` block instead of cascading
  the light value from `:root`. Top-level `forms.default.*` keeps its light
  value, and `forms.default.border` and every other `forms.*` state are
  unchanged (still `:root` only). `outputParity.css.groups` now checks
  `modes.default.forms` as a `mode-scoped` group, so a regression back to
  light-only fails `check:parity`.
- `typography.display.{1-6}` and `typography.lead` are now emitted as CSS
  custom properties (requested by `spectre-ui`, 2026-09-25). 4.10.0 added
  them to the token source, JS, TypeScript, and DTCG outputs, but
  `src/css.ts` emits typography roles by name and only listed `heading` and
  `body`. New variables follow the heading/body shape:
  `--sp-display-{1-6}-{family,size,line-height,weight,letter-spacing}` and
  `--sp-lead-{family,size,line-height,weight,letter-spacing}`, each a
  resolved literal. `TypographyTokens` now declares `display` and `lead`, and
  `check:typography-refs` validates both roles' references and resolved CSS
  output, so the next role added to `typography.json` without CSS emission
  fails the gate.

### Added

- `DOWNSTREAM_PARITY.md`, generated by `npm run build` from the published CSS
  output: every `--sp-*` variable grouped into one of 69 families (roughly one
  per downstream recipe or stylesheet), with its variable prefixes, count,
  dark-mode coverage, and token source. The build fails if a published
  variable fits no family, so a new token group cannot ship without appearing
  there. `check:dist` now keeps it in sync alongside `TOKEN_REFERENCE.md`.
- `TOKEN_CONTRACT.md` "Contract Expansion Policy" is now proactive (owner
  direction, 2026-09-26): the package grows the token surface ahead of
  downstream demand with one line of intent per addition, replacing the
  evidence gate that required a filed request or audit finding first.
  Guardrails (additive by default, classified breaking changes, protected
  families, token meaning only) are unchanged. Phase 16 (data-viz palette,
  high-contrast mode, control sizing, semantic elevation, selection/caret/
  scrollbar, skeleton, `kbd`) is planned in `TODO.md`.
- `npm run audit:parity [repo]`: read-only report that prints those families
  as a Markdown checklist against a sibling repo (default `spectre-ui`), with
  missing variables and the files that already consume each family. Not part
  of `npm run check`.

## [4.10.0] - 2026-09-24

**Release Title:** Component Readiness Contracts

Contract change type: additive

### Added

- Add `component.prose` (Wave 6 of the Bootstrap-scale component inventory
  expansion tracked in `TODO.md`), evidenced by the blog example's rendered
  long-form content having no color contract of its own —
  `component.testimonial.quoteMark` is a card-style pull quote, not the same
  surface as an inline `<blockquote>` in body copy, and there was no code or
  highlight contract at all despite `font.mono` already existing for the
  family. `blockquote.border`/`.text`, `code.bg`/`.text`,
  `codeBlock.bg`/`.text`/`.border`, `mark.bg`/`.text`, and `hr`. `code.bg`/
  `codeBlock.bg` duplicate the literal values `surface.subtle` already uses
  per mode (`neutral.100`/`neutral.800`) rather than cross-referencing it,
  matching how every other component in this contract duplicates rather than
  aliases a semantic-roles value; `hr` does the same against
  `surface.divider`. `mark.bg`/`.text` alias the `warning` family rather than
  forking a new highlight color, since warning is the closest existing
  "attention" pair. Definition lists, abbreviations, citations, del/ins, and
  sup/sub carry no color of their own and need no token — they inherit body
  text color.
- Add `component.externalAuthButton` (Wave 7, closing out the Bootstrap-scale
  component inventory expansion tracked in `TODO.md`) — `bg`/`text`/`border`/
  `hoverBg`/`activeBg`/`disabledBg`/`disabledText`/`focusRing`, a single
  neutral, mode-aware treatment for third-party sign-in actions (e.g. a
  sign-up modal's "Continue with..." buttons). This intentionally does not
  encode any provider's identity or externally-mandated brand color —
  provider names and brand palettes must not appear in this repository's
  token paths, tracked files, metadata, or release notes; per-provider
  logo/color treatment stays downstream. `focusRing` aliases the existing
  `buttons.primary.focusRing` value rather than defining a new one.
- Add `component.choiceCard` — `bg`/`text`/`border`/`hoverBorder`/
  `selectedBg`/`selectedBorder`/`disabledBg`/`disabledText`/`focusRing`, for
  a whole-card clickable radio target (e.g. a checkout payment/shipping
  option picker), the last item flagged during the Bootstrap-scale component
  inventory expansion tracked in `TODO.md`. `bg`/`text` duplicate the literal
  values `surface.card` already uses per mode, and `selectedBg` duplicates
  `surface.selected`, rather than cross-referencing either — consistent with
  how every other component in this contract duplicates rather than aliases
  a semantic-roles value. `selectedBorder` stays at the `brand.600` shade in
  both modes, matching the mode-invariant filled-accent precedent already
  set by `component.tabs.pill.active.bg` and `component.day.selected.bg`.
  `focusRing` aliases `buttons.primary.focusRing`.

- Add twelve mode-aware `component.*` color contracts (Wave 2 of the
  Bootstrap-scale component inventory expansion tracked in `TODO.md`):
  `accordion`, `breadcrumb`, `listGroup` (including a full `accent.*` block
  matching the existing card/badge/nav/etc. precedent), `offcanvas`, `carousel`,
  `table` (including neutral/info/success/warning/danger contextual row
  treatments), `alert` (neutral/brand/info/success/warning/danger, each with
  bg/text/border/icon, mirroring the existing `component.toast` shape),
  `pagination`, `stepper`, `popover`, `progress`, and `loadingIndicator`.
  `carousel`'s indicator/control/caption colors are mode-invariant (same values
  in both `modes.default` and `modes.dark`) since they render over photo content
  rather than the page's own light/dark surface. `stepper.step.done.bg` uses
  `success.700` rather than the `600` shade used elsewhere in this batch — `600`
  failed WCAG AA against white step-label text at 3.29:1.
- Add `component.switch`, `component.range`, `component.fileInput`, and
  `component.inputGroup` (Wave 3 of the Bootstrap-scale component inventory
  expansion tracked in `TODO.md`), following the flat field-naming convention
  already used by the sibling form-control components (`checkbox`, `select`,
  `textarea`) rather than the nested-state convention used by Waves 1–2.
  `fileInput`'s `borderInvalid`/`bgInvalid`/`borderSuccess`/`bgSuccess` are
  base-only (not mirrored into `modes.json`), matching the existing
  `component.select`/`component.textarea` precedent for validation-state
  colors. `focusBorder` on `fileInput`/`inputGroup` shifts `info.500` (light)
  to `info.400` (dark), matching `component.select.focusBorder`'s existing
  mode behavior; `switch`/`range`'s checked/filled accent colors stay at the
  `600` shade in both modes, matching the mode-invariant precedent already
  established for `component.tabs.pill.active.bg` and `buttons.*`.
- Add `typography.display.{1-6}` and `typography.lead` (also Wave 3),
  expressed entirely as references to the existing `typography.scale`/
  `typography.families` contract — no new raw font values. `display.*` reuses
  the same scale steps as `typography.heading.h1`–`h6` shifted one step
  larger (`display.1` → `scale.6xl`, one step above `heading.h1`'s `scale.5xl`,
  and so on), giving marketing/hero headings a size distinct from in-page
  headings without inventing new scale values. `lead` reuses `scale.lg` at the
  body's regular `400` weight, sitting between body copy and `heading.h6` in
  size.
- Extend four existing component/button contracts to close asymmetries found
  auditing the buttons, dropdowns, and badges examples (Wave 4 of the
  Bootstrap-scale component inventory expansion tracked in `TODO.md`):
  - `buttons.warning`, `buttons.link`, `buttons.light`, and `buttons.dark` —
    every other status color already had a full button variant; `warning` was
    the one missing. `link` is distinct from the existing `buttons.ghost`
    (which tints its background on hover/active — `link`'s `bg` stays
    `transparent` at every state). `light`/`dark` are solid-fill variants
    distinct from `buttons.secondary`'s outline treatment and
    `buttons.inverse`'s on-dark-surface purpose. `buttons.warning.bg` uses the
    `800` shade (darker than the `700` used by `buttons.success`/
    `buttons.danger`) — `700` only reached 4.41:1 against white text, short of
    the 4.5:1 WCAG AA floor.
  - `component.dropdown` gains `header` (group-label text), `divider`,
    `item.disabledText`, and `item.selectedBg`/`item.selectedText` (the
    checked-item highlight, distinct from the existing keyboard-navigation
    `item.active` state).
  - `component.toast` gains a `neutral` variant alongside the existing
    `success`/`warning`/`danger`/`info` roles.
  - `component.badge` gains `brandBg`/`brandBgHover`/`brandText` (closing the
    same asymmetry as `buttons.warning` — every other semantic color already
    had a full tint triad) and `dotBorder`, for the notification-dot badge
    overlaid on an avatar image, so the dot has a visible ring separating it
    from the photo underneath.
  - `component.modal`, `component.card`, and `component.nav` were audited
    against the same examples and found to already compose cleanly from
    existing `bg`/`border`/`overlay`/`accent`/`text.onSurface` fields — no new
    fields added for those three.
- Add `component.datepicker` and `component.day` (kept as two distinct
  top-level component contracts rather than nesting `day` under
  `datepicker`, since day-cell coloring may be reused by other calendar-ish
  surfaces later) — Wave 5 of the Bootstrap-scale component inventory
  expansion tracked in `TODO.md`, evidenced by the calendar-dropdown pattern
  found auditing the dropdowns examples. `datepicker.panel`/`header`/
  `weekday` reuse the same literal values as `component.dropdown`'s
  `bg`/`border`/`item.text` (duplicated per mode rather than cross-referenced,
  matching how every other component in this contract duplicates rather than
  aliases a sibling component's mode-dependent value).
  `day.selected.bg`/`day.selected.text` are mode-invariant (`brand.600`/
  white), matching the filled-accent precedent set by
  `component.tabs.pill.active.bg`. `day.today.ringColor` aliases
  `buttons.primary.focusRing` directly — the same underlying value
  `component.tabs.item.focus.ringColor` already aliases — rather than
  chaining through another component's field. This wave owns day-cell color
  states only; the calendar grid layout, keyboard navigation, and
  range-selection fills remain downstream.

- Add a mode-aware `component.tabs` color contract (Wave 1 of the
  Bootstrap-scale component inventory expansion tracked in `TODO.md`) —
  `list.bg`/`list.border`, `item.text`/`item.hover.bg`/`item.active.text`/
  `item.active.indicator`/`item.focus.ringColor`/`item.disabled.text`,
  `pill.active.bg`/`pill.active.text` for the filled segmented-control pills
  variant, and `panel.bg`. `item.focus.ringColor` aliases the existing
  `buttons.primary.focusRing` value rather than defining a new focus color;
  `pill.active.bg` stays at the `600` brand shade in both modes (matching the
  mode-invariant precedent set by `buttons.*` for solid-fill interactive
  elements) rather than following the `600`→`400` accent-shift pattern used
  elsewhere, since the `400` shade failed WCAG AA against white pill text.

### Changed

- Refresh compatible transitive build dependencies in the lockfile.

## [4.9.0] - 2026-09-18

**Release Title:** Component Accent Rail Contracts

Contract change type: additive

### Added

- Add a mode-aware `component.card.accent` color contract — `neutral`, `brand`,
  `info`, `success`, `warning`, `danger`, and `cta` roles, each referencing the
  matching palette/semantic family (locked `success`, `warning`, `danger`, and
  CTA/brand-action families included by explicit approval) — plus a standard
  `component.card.accent.thickness` (`0.25rem`, matching the existing `space.4`
  primitive) for optional decorative card edge rails. Requested by `spectre-ui`
  to support thicker accent rails on any card edge; edge position and rendering
  remain downstream. Colors are decorative-only (no `metadata.pair`) and shift
  from the `600` family shade in light mode to the `400` shade in dark mode,
  matching the existing `component.iconBox` precedent.
- Extend the `component.card.accent` pattern to nine more component groups —
  `badge`, `testimonial`, `pricingCard`, `nav`, `footer`, `modal`, `toast`,
  `tooltip`, and `dropdown` — each gaining the same mode-aware `accent.*` color
  contract (`neutral`, `brand`, `info`, `success`, `warning`, `danger`, `cta`)
  plus the same standard `accent.thickness` (`0.25rem`, matching `space.4`), for
  a total of 63 new color leaves and 9 new thickness leaves. Requested by
  Bradley Potts on 2026-09-18, owner-directed, in response to client feedback
  that the current UI reads as too plain (see `TODO.md` "Requested by
  Downstream"). Colors remain decorative-only (no `metadata.pair`) and follow
  the same `600` light / `400` dark shade pattern as `component.card.accent`.
  Form-control groups (`input`, `checkbox`, `radio`, `select`, `textarea`,
  `fieldset`, `label`) and `button`/`rating`/`iconBox` are excluded, matching
  the owner-directed scope. Edge position and rendering remain downstream in
  `spectre-ui`.
- Export the shared `ComponentAccentTokens` and `ComponentFooterTokens`
  interfaces and expose each new accent contract through the corresponding
  hand-maintained component interfaces, keeping the exported TypeScript contract
  aligned with generated runtime tokens.

### Changed

- Standardized the package summary against the approved PHCDevworks product
  description.
- Refresh development dependencies, including Node types, Prettier, and Vitest,
  with the lockfile updated for reproducible installs.

## [4.8.0] - 2026-09-05

**Release Title:** Tooling and Validation Hardening

Contract change type: additive

This release adds validation safeguards and updates development tooling. The
public token contract, token values, and generated package outputs are
unchanged.

### Changed

- Upgrade Vitest from `4.1.11` to `5.0.0`, ESLint to `10.10.0`, the TypeScript
  lint packages to `8.69.0`, and Node types to `26.4.1`; refresh the dependency
  lockfile for reproducible installs.
- Update the Node 22 CI job to `22.13.0` to meet lint-tool requirements.
- Align agent guidance with the completed roadmap, the public `tracking`
  namespace, actual regression-check guarantees, and standing git/release
  authority.

### Added

- Regression cases proving CSS coverage rejects missing declarations even when
  longer variable names or variable references remain.

### Fixed

- Require exact CSS custom-property declarations in semantic coverage checks
  instead of accepting partial variable-name matches.
- Fail test runs when no tests are discovered instead of silently succeeding.

## [4.7.0] - 2026-08-30

**Release Title:** Downstream Contract Completeness

Contract change type: additive

### Added

- `layout.container.maxWidthWide` (`80rem`), generating
  `--sp-layout-container-max-width-wide`. Adds a named wide step alongside the
  existing `maxWidth` (`72rem`) default and `maxWidthProse` (`65ch`) rather than
  moving the shared default, so no existing consumer's measure changes. Resolves
  the `spectre-base` downstream request tracked in this repo's `TODO.md` under
  "Requested by Downstream" (filed 2026-08-29): the published `72rem` default
  was cropping a reusable multi-column archive layout, forcing a local
  `--sp-layout-container-max-width` override that this token now makes
  unnecessary.
- `npm run audit:downstream` (`scripts/audit-downstream-redeclarations.ts`), a
  read-only report of raw `--sp-*` redeclarations, hardcoded hex/px/rem
  literals, and workaround-flavored comments across all four downstream
  design-layer repos present on disk. Never mutates a sibling repo and is not
  part of `npm run check`; a proactive audit run against all four repos found
  one confirmed hit (the container max-width override above, already tracked)
  and no other undiscovered gaps.
- `component.card.padding` scale (`sm`: `1.5rem`, `md`: `2rem`, `lg`: `2.5rem`),
  generating `--sp-component-card-padding-sm`/`-md`/`-lg`. Resolves the
  `spectre-base` downstream request tracked in this repo's `TODO.md` under
  "Requested by Downstream" (filed 2026-08-29): `sp-card`'s `padded` state was
  boolean-only, resolving to one hardcoded `var(--sp-space-32)` value in
  `spectre-ui` with no token-backed scale to opt into a smaller or larger pad,
  unlike the sibling `layout.container.paddingInline` scale. `md` keeps the
  existing `2rem` (`space.32`) value so no current card silently changes size.
- `surface.inverse`, `text.onInverse.{default,muted}`,
  `link.onInverse`/`onInverseHover`,
  `component.badge.inverse{Bg,BgHover,Text,Border}`, and `buttons.inverse.*` — a
  semantic "on-dark" role set for content islands not owned by the page's own
  light/dark mode (a photo-backed card, a brand-dark card body, a utility bar),
  generating `--sp-surface-inverse`, `--sp-text-on-inverse-*`,
  `--sp-link-on-inverse`/`-hover`, `--sp-badge-inverse-*`, and
  `--sp-button-inverse-*`. Fixed (non-mode-varying) values, following the same
  "duplicated" pattern as the existing `link.*` namespace, since an inverse
  surface stays dark regardless of the page's own mode. Contrast-paired the same
  way existing roles are — `text.onInverse.default`, `text.onInverse.muted`,
  `link.onInverse`, `component.badge.inverseText`, and `buttons.inverse.text`
  each declare `metadata.pair: surface.inverse` (the translucent
  `inverseBg`/`inverseBgHover`/`inverseBorder`/`bg`/`border` fields follow the
  existing unpaired-translucent precedent set by `surface.overlay`, since their
  real contrast depends on whatever sits behind them). Resolves the
  `spectre-base` downstream request tracked in this repo's `TODO.md` under
  "Requested by Downstream" (filed 2026-08-29): one downstream theme was
  hand-painting this five separate times with a contrast measurement taken by
  hand against a hardcoded background each time.

### Fixed

- `generateCssVariables`'s `link.*` handling didn't kebab-case multi-word keys
  the way every other semantic group does (`onPage` -> `on-page`), only
  invisible until now because every existing `link.*` key was a single word.
  Fixed so `link.onInverse`/`onInverseHover` above emit
  `--sp-link-on-inverse`/`-on-inverse-hover` consistent with
  `--sp-text-on-page-*`, rather than the unsplit
  `--sp-link-oninverse`/`-oninversehover`. `scripts/check-output-parity.ts` and
  `tests/css-semantic-coverage.test.ts` both carried the same unsplit-key
  assumption for the `link` group and are corrected alongside.

### Changed

- Added a "Contract Expansion Policy" section to `TOKEN_CONTRACT.md`
  consolidating the evidence-gated-but-proactive contract-expansion posture (a
  filed downstream request or a proactive audit finding, either is sufficient
  evidence) that was previously only stated loosely across
  `ROADMAP.md`/`TODO.md`/`AGENTS.md`, and corrected `TOKEN_CONTRACT.md`'s prior
  "demand-driven expansion policy" wording, which contradicted that posture.

## [4.6.0] - 2026-08-29

**Release Title:** Expanded Palette Ramps

Contract change type: additive

### Added

- `colors.palette.integration-ink`, `colors.palette.integration-gunmetal`,
  `colors.palette.integration-signal-blue`, and
  `colors.palette.integration-icy-blue` — four colors for a downstream
  integration, each expanded into a full `50`-`950` shade ramp (matching the
  structural shape of every other `colors.palette.*` family) by holding the
  supplied hex fixed at its nearest-matching lightness step and generating the
  remaining steps in CIE LCH space with the `blue`/`slate` families'
  lightness/chroma curves as the template.
- `colors.palette.phcdevworks-raspberry-red`,
  `colors.palette.phcdevworks-deep-space-blue`, and
  `colors.palette.phcdevworks-paper` — three PHCDevworks brand colors, expanded
  into full `50`-`950` shade ramps using the same anchor-hold / CIE LCH
  generation method, templated against the `rose`, `blue`, and `stone` families
  respectively.

### Changed

- Refreshed compatible development dependencies and their transitive lockfile
  entries.

## [4.5.0] - 2026-08-19

**Release Title:** Inset Shadow Scale

Contract change type: additive

### Added

- `shadows.inset` scale (`sm`/`md`/`lg`/`xl`/`2xl`), generating
  `--sp-shadow-inset-*` CSS variables. Each step is a composed two-layer
  `box-shadow` value — a top-edge and a bottom-edge `inset` shadow sharing the
  corresponding outer `shadows.*` step's offset, blur, and negative spread — for
  section bands that need to feather both edges without the consumer
  hand-matching offset/blur/spread per edge. Requested by `spectre-base`'s
  downstream child-theme integration (filed 2026-08-07, re-audited 2026-08-19),
  tracked in this repo's `TODO.md` under "Requested by Downstream". These values
  are left as DTCG `$type: "string"` (see `TOKEN_CONTRACT.md` "Unsupported
  Source Shapes") since the leading `inset` keyword doesn't fit the structured
  `shadow` `$type` parser.

### Changed

- Updated the test runner from 4.1.10 to 4.1.11 and refreshed compatible
  transitive development dependencies in `package-lock.json`.

## [4.4.0] - 2026-08-18

**Release Title:** Standalone Tracking Scale

Contract change type: additive

### Added

- `tracking` primitive namespace (`tightest`/`tighter`/`tight`/`normal`/
  `wide`/`wider`/`widest`, `-0.075em` through `0.1em`), generating
  `--sp-tracking-*` CSS variables. Confirmed downstream need from a production
  consumer (2026-08-15, tracked in `spectre-ui`'s `TODO.md`): brand display type
  sets tight negative tracking (around `-0.07em`) distinct per heading level,
  and the only existing letter-spacing tokens are bundled per font-size step
  (`font.{step}.letterSpacing`, `typography.heading.h{n}.letterSpacing`), with
  no standalone scale a utility class or recipe option could point to
  independent of size. This is a generic step scale, not the consumer's exact
  brand value — unblocks `spectre-ui` adding standalone `sp-tracking-*`
  utilities.

### Changed

- Refreshed compatible transitive development dependencies in
  `package-lock.json`.

## [4.3.0] - 2026-08-08

**Release Title:** Space Scale Extension

Contract change type: additive

### Added

- `space.240` (15rem / 240px) primitive step, extending the space scale past its
  previous ceiling (`space.96`, 6rem). Demand-driven: `spectre-ui`'s Grid
  `fixedTracks` option needed a fixed-width step matching a confirmed production
  mega-menu column width, and no existing step reached it.

## [4.2.0] - 2026-08-07

**Release Title:** Footer Semantic Contract and Dependency Refresh

Contract change type: additive

### Added

- `component.footer` semantic token group (`bg`, `text`, `heading`, `muted`,
  `link`, `linkHover`, `border`, `divider`, `chipBg`) in default and dark modes,
  with contrast-pair metadata for every footer foreground/background pair.
  Footer previously aliased Nav's background, text, and border roles; it now has
  an independent semantic contract. Requested by a downstream consumer through
  `spectre-ui`.

  **Migration:** this is additive — no existing token path changed or was
  removed, so no consumer is broken by upgrading. Consumers that were manually
  reusing `component.nav.bg` / `component.nav.text` / `component.nav.border` to
  style a footer should migrate those call sites to the new `component.footer.*`
  paths so footer styling can evolve independently of nav.

### Changed

- Updated `tsx` from 4.23.5 to 4.23.10 and refreshed compatible transitive
  development dependencies in `package-lock.json`.

## [4.1.0] - 2026-08-05

**Release Title:** Documentation and Dependency Maintenance

Contract change type: additive

### Added

- `TOKEN_REFERENCE.md`, a generated exhaustive per-leaf token reference (path,
  resolved value, usage note) for every public namespace, linked from README.md.
  Regenerated by `npm run build` (`scripts/build-token-reference.ts`) and
  checked for drift by `check:dist`.

### Changed

- Updated the TypeScript ESLint toolchain from 8.65.0 to 8.66.0 and `tsx` from
  4.23.4 to 4.23.5, including refreshed transitive development dependencies in
  `package-lock.json`.

## [4.0.0] - 2026-07-25

**Release Title:** Tailwind Integration Removal and Token Contract Expansion

Contract change type: breaking

### Removed

- Removed the `tailwindTheme` and `tailwindPreset` root exports and the
  `TailwindTheme` type export. Spectre no longer ships a Tailwind CSS
  integration — consumers should use the `tokens` runtime object and `index.css`
  custom properties directly, or `generateCssVariables` for a custom CSS build.
  `contract.manifest.json`'s `requiredOutputs.tailwind` section and the
  `check:tailwind` validation gate are removed. The consumer smoke and
  integration fixtures no longer exercise a Tailwind config.

### Added

- Added `colors.palette` — the full Tailwind CSS v4.3 raw color ramp (red,
  orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo,
  violet, purple, fuchsia, pink, rose, slate, gray, zinc, neutral, stone, mauve,
  olive, mist, taupe; steps 50-950), ported to hex for consistency with the rest
  of `colors`. This is a new, separate sub-namespace alongside the existing
  brand/neutral/accent/success/warning/error/info ramps in `colors` and does not
  replace or alter them. `src/css.ts`'s color CSS-variable generation now walks
  `colors` recursively to support this extra nesting depth, so existing
  two-level color groups are unaffected.
- Added `typography.heading` (h1-h6) and `typography.body` role tokens so
  downstream consumers have a semantic heading/body contract instead of
  hand-picking raw `typography.scale` steps. Each role is a complete, portable
  token (`fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing`)
  expressed via `{typography.scale.*}` / `{typography.families.*}` references
  rather than bare scale/family keys, so every consumer format receives a real,
  resolvable reference instead of a string only the CSS generator knows how to
  interpret. Runtime (JS/TS) consumers receive the portable `{...}` reference
  strings as-is, for the consumer to resolve; DTCG output emits the same
  references as standards-based aliases; CSS output resolves them at generation
  time to fully resolved literal values —
  `--sp-heading-{level}-{family,size,line-height,weight,letter-spacing}` and
  `--sp-body-{family,size,line-height,weight,letter-spacing}` — none of these
  variables reference another `--sp-font-*` variable at runtime. A new
  `check:typography-refs` gate, part of `npm run check`, validates that every
  heading/body role field is a `{...}` reference (never a bare string) that
  resolves to a real `typography.json` leaf, and that generated CSS carries the
  fully resolved value through with no dangling references.

### Changed

- `src/css.ts`: color CSS variable generation now recurses through arbitrary
  nesting depth under `colors` instead of assuming exactly two levels
  (group/step), to support `colors.palette.<hue>.<step>`.

### Fixed

- Updated the live downstream compatibility gate to accept both the array and
  package-name-keyed object JSON shapes emitted by supported npm versions when
  running `npm pack --json`.

## [3.5.0] - 2026-07-21

**Release Title:** TypeScript 7 Compatibility

Contract change type: additive

### Changed

- Widened the `typescript` peer dependency range to add TypeScript 7 support:
  `^5.9 || ^6.0` → `^5.0 || ^6.0 || ^7.0`. Internal tooling
  (ESLint/typescript-eslint) runs against TypeScript 6 via an
  `npm:@typescript/typescript6` alias since `typescript-eslint` does not yet
  support TypeScript 7's programmatic API; TypeScript 7's native compiler is
  available via the `@typescript/native` devDependency alias.

## [3.4.0] - 2026-07-16

**Release Title:** Contract Generation and Ecosystem Maturity

Contract change type: additive

### Changed

- Phase 9 P0: replaced the hand-maintained field-mapping arrays in
  `generateCssVariables` (`src/css.ts`) — `BADGE_VARIANTS`, `ICON_BOX_FIELDS`,
  `NAV_FIELDS`, `MODAL_FIELDS`, `TESTIMONIAL_FIELDS`, `PRICING_CARD_FIELDS`,
  `RATING_FIELDS`, `TOAST_VARIANTS`, `TOOLTIP_FIELDS`, `DROPDOWN_FIELDS`,
  `SELECTION_CONTROL_FIELDS`, `SELECT_FIELDS`, `TEXTAREA_FIELDS`,
  `FIELDSET_FIELDS`, `LABEL_FIELDS` — with a recursive walker that derives every
  leaf path directly from `tokens.modes.default.*` / `tokens.modes.dark.*`
  (unioned with the top-level `surface`/`text`/ `component` alias objects), so a
  new field under any `component.*`, `surface`, or `text` group reaches
  generated CSS by construction instead of requiring a matching array update.
  This is the defect class behind the `3.1.0`, `3.3.0`, and `3.3.1`
  CSS-generation gaps.
- `resolveSemanticValue` now throws with the precise token path when it
  encounters a value shape it cannot resolve (an object with `metadata`/
  `description` but no `value`, or a non-object/non-primitive), instead of
  silently skipping it — turning "token exists but CSS output is missing" into a
  build-time failure.
- Generated `dist/index.css` variable names and values are unchanged (byte-
  identical variable-to-value mapping in both light and dark blocks; declaration
  order within each block differs since it now follows object key order instead
  of a curated array order).
- `tests/css-semantic-coverage.test.ts` continues to pass unmodified, confirming
  coverage parity with the array-based implementation it replaces.
- Phase 9 P1: added `contract.manifest.json`'s `outputParity` section and
  `scripts/check-output-parity.ts` (wired into `npm run check` as
  `check:parity`), which derives exhaustive leaf-path coverage assertions from
  the token tree instead of the curated path samples
  `requiredOutputs.js.requiredPaths` / `requiredOutputs.css.requiredVariables`
  relied on:
  - JS runtime: every leaf under each `outputParity.js.namespaces` entry must
    resolve to an equal value in both the runtime `tokens` export and generated
    `coreTokens`.
  - Generated TypeScript: every leaf under each `outputParity.js.namespaces`
    entry (excluding `modes`, which is JS/DTCG-only) must have a concrete
    (`string`/`number`/`boolean`/literal/array — not `unknown`/`any`/an index
    signature) field in the `SpectreGeneratedTokens` interface as it appears in
    the _shipped_ `dist/index.d.ts`, parsed via the TypeScript compiler API.
    `SpectreGeneratedTokens` and `coreTokens` are generated from the same object
    literal in `generate-types.ts` and so cannot structurally drift from each
    other, and `tsc` (via `build:ts`) already guarantees `coreTokens`
    type-checks against its own declared type; this check verifies the thing
    `tsc` does not — that the bundled declaration downstream consumers actually
    type-check against was not separately narrowed by a hand-edit to
    `src/types.ts` or a bundling change.
  - DTCG: every leaf under each `outputParity.dtcg.namespaces` entry must have a
    corresponding `$value` in `dist/tokens.dtcg.json`.
  - CSS: `outputParity.css.groups` declares, per CSS-emitting group, the source
    path, variable-name prefix parts, and a `blockStrategy` describing how the
    variable is expected to reach dark mode: `cascade-only` (declared once in
    `:root`; MUST be absent from the dark block, reaching dark mode purely via
    CSS cascade inheritance — colors, space, radii, shadows, and other
    mode-invariant primitives), `mode-scoped` (explicitly redeclared in both
    blocks from independent `modes.default.*`/`modes.dark.*` sources —
    surface/text), or `duplicated` (explicitly redeclared in both blocks with
    the same value, no `modes.*` backing — link). Every leaf is checked against
    the default block unconditionally, and against the dark block according to
    its `blockStrategy` — not merely "the variable appears somewhere in the
    generated CSS." Namespaces with genuinely irregular per-field CSS naming
    (`typography`, `font`, `layout`, `accessibility`, `buttons`, `forms`,
    `animations`) are listed as documented `outputParity.css.exceptions` rather
    than force-fit into the generic walker, and remain covered by the existing
    curated `requiredVariables` checks.
  - Running this check against the pre-fix codebase surfaced two real,
    previously-undetected gaps: `icons` and `aspectRatios` are public namespaces
    with zero CSS output, and `accessibility.forcedColors` was never emitted.
    All three are fixed in `src/css.ts` (`--sp-icon-*`, `--sp-aspect-ratio-*`,
    `--sp-forced-colors`) as part of this change — purely additive, no existing
    CSS variable name or value changed.
  - `collectRuntimeLeafPaths` added to `scripts/token-utils.ts`: walks a runtime
    (already-unwrapped) token subtree and returns every leaf path, for use by
    output-parity assertions.
  - Both the CSS `blockStrategy` semantics and the TypeScript declaration check
    were verified by deliberately reintroducing each regression class (a dropped
    dark-mode variable, a cascade-only primitive wrongly redeclared in the dark
    block, a missing `.d.ts` field, a `.d.ts` field widened to `unknown`)
    against a temporary copy of the built output and confirming `check:parity`
    fails with the precise token/type path, then confirming it passes clean
    again once reverted.
- Corrected release-note phrasing: `npm run check` runs `build` through `lint`
  as one `&&` chain, so it does not "pass" if any stage — including
  `check:dist`, which fails whenever `dist/` has uncommitted rebuild output —
  exits non-zero. As of this change, every stage through `check:deprecation`
  passes; `check:dist` fails only because the rebuilt `dist/` artifacts from
  this change are not yet committed (expected — dist is committed by human
  review, not by Claude Code); `lint` was verified separately and passes.
- Phase 9 P2: hardened `scripts/build-dtcg.ts`'s DTCG conformance and added the
  validation/interop coverage the roadmap's DTCG hardening item called for.
  Auditing the generator's `$type` inference against every namespace's actual
  value shape found several real spec-conformance gaps — not just missing test
  coverage — all fixed here:
  - `zIndex.*` / `opacity.*`: source values are numeric strings (`"1000"`,
    `"0.38"`); DTCG `$value` now emits an actual JSON `number` to match
    `$type: "number"` (previously a string tagged as `number`, which the DTCG
    spec does not permit).
  - `transitions.easing.*`: `cubic-bezier(x1, y1, x2, y2)` CSS strings (and the
    `"linear"` keyword, mapped to its mathematically equivalent `[0, 0, 1, 1]`)
    are now parsed into a 4-number array to match `$type: "cubicBezier"`
    (previously the raw CSS string, which is not a valid `cubicBezier` `$value`
    per spec).
  - `typography.families.*`: comma-separated CSS font stacks are now split into
    an array of unquoted family names to match `$type: "fontFamily"` (previously
    a single joined string).
  - `shadows.*`, `component.modal.shadow`, `buttons.cta.shadow`: CSS
    `box-shadow` strings are now parsed into DTCG's structured shadow shape
    (`{ color, offsetX, offsetY, blur, spread }`, array for multi-layer) to
    match `$type: "shadow"` (previously `$type: "string"`, a weaker
    representation). `shadows.none` and other unparseable single-keyword values
    are left as `$type: "string"` rather than forced into a shape they don't
    have. This transform is path-scoped, not shape-detected, so composite
    alpha-colors like `surface.overlay` (`"{colors.black} / 0.6"`) are never
    mistaken for a shadow.
  - Whole-value alias references (e.g. `animations.fadeIn.easing`'s
    `"{transitions.easing.out}"`) now resolve `$type` from the alias _target's_
    real value shape instead of falling through to `$type: "string"` —
    `inferTypeWithAliasResolution` looks up the referenced token in the merged
    source tree (following alias chains) and infers from what it actually
    resolves to. `$value` keeps the literal `{path}` reference string (valid
    DTCG alias syntax); only `$type` changes.
  - `surface.hero`: **correction to an initial pass of this change** — the DTCG
    Format Module's `gradient` `$type` (stable as of the 2025.10 draft) was
    initially and incorrectly treated as nonexistent, leaving gradients as
    `$type: "string"`. It is a real, implementation-ready type: an array of
    `{ color, position }` stops with `position` normalized 0–1. CSS
    `linear-gradient(<angle>, <color> <pos>%, ...)` strings are now parsed into
    that stop-array shape to match `$type: "gradient"`. The `color` field of
    each stop keeps the literal `{path}` alias reference where the source uses
    one, consistent with the other composite types here. The CSS gradient
    angle/direction (`135deg`) has no field in the DTCG gradient type — it
    represents stops only, not CSS geometry — so it is correctly dropped, and
    this is documented as the real (spec-level) limitation rather than
    "gradients aren't supported."
  - `scripts/check-dtcg-conformance.ts` added (wired into `npm run check` as
    `check:dtcg`): walks the full generated `dist/tokens.dtcg.json` and
    validates every `$value` against its declared `$type`'s required structural
    shape (color/dimension/duration/number/cubicBezier/
    fontFamily/shadow/gradient/fontWeight/string), skipping whole-value alias
    references (valid for any `$type`). Verified to catch real regressions by
    deliberately reintroducing the zIndex string/number mismatch, an
    unrecognized `$type`, and a malformed gradient stop (single-stop array,
    non-numeric `position`), confirming all fail with a precise path, then
    confirming a clean pass once reverted.
  - `scripts/check-dtcg-style-dictionary.ts` added (wired into `npm run check`
    as `check:dtcg-roundtrip`; `style-dictionary` added as a devDependency):
    builds `dist/tokens.dtcg.json` with a real DTCG consumer and asserts the
    rendered CSS output is correct for every structural transform above —
    proving genuine downstream interoperability, not just that our own scripts
    consider the file well-formed. Most assertions discriminate a
    correctly-typed value from a mistyped one (e.g. Style Dictionary renders a
    wrongly-`string`-typed shadow object as the literal text `[object Object]`,
    verified by deliberately breaking that field); the zIndex/color/gradient
    checks are weaker in that specific sense — Style Dictionary's built-in
    `css/variables` format has no gradient-to-CSS transform yet (as of v5.5.0),
    so a `gradient` stop array and a `string`-typed array both stringify to the
    same `[object Object],[object Object]` text, and a `number` and a
    numeric-looking string likewise render identical CSS text — but they still
    confirm real ingestion (ambient parsing, alias resolution) succeeds without
    erroring; `check:dtcg` is what rejects the wrong JS shape for these specific
    types.
  - `tests/build-dtcg.test.ts` added: 50 fixture assertions across `inferType`,
    `inferTypeWithAliasResolution`, `parseCubicBezier`, `parseFontFamily`,
    `parseShadowValue`, `parseGradientValue`, `isShadowPath`, `isGradientPath`,
    and `toDTCG`, covering aliases, font families, shadows, gradients,
    cubic-bezier values, unitless numbers, dimensions, typography values, and
    array/composite values per the roadmap's fixture list.
  - `TOKEN_CONTRACT.md` gained a "DTCG Design-Tool Export" section documenting
    every intentional transformation and unsupported source shape above, so the
    distinction between "not yet handled" and "deliberately left as a string" is
    explicit contract text, not tribal knowledge.
  - The full generated output was diffed leaf-by-leaf before/after: every change
    is additive/corrective to a `$value`'s shape or a `$type`'s correctness; no
    token path was added, removed, or renamed.
- Phase 9 P3: added `scripts/check-downstream-compat.ts`
  (`npm run check:downstream`), the live downstream compatibility check the
  roadmap called for. It packs this repo into a real npm tarball, then for each
  of `spectre-ui`, `spectre-ui-astro`, and `spectre-components` present as a
  sibling checkout on disk, installs that tarball and runs the sibling's own
  `npm run check` — proving the packed candidate artifact against each
  downstream package's actual build/lint/type/test gate, not a repository-local
  guess at what they need. A sibling with a dirty working tree is skipped rather
  than risking its uncommitted work; every sibling's
  `package.json`/`package-lock.json` is restored via `git checkout` +
  `npm install` afterward regardless of pass/fail. Verified end-to-end against
  the real sibling repos: all three passed against the current candidate, and
  all three were confirmed clean (`git status`) after the run. Not part of
  `npm run check` — it requires sibling repos on disk and is meaningfully slower
  (three full downstream check suites), so it's wired as a separate pre-release
  gate (documented in `CLAUDE.md`'s Release Procedure) rather than the fast
  default loop. `TOKEN_CONTRACT.md` gained a "Live Downstream Compatibility"
  section documenting the mechanism and the demand-driven policy: a concrete
  failure here is what justifies a token proposal, not speculative namespace
  expansion.

## [3.3.1] - 2026-06-30

**Release Title:** Component CSS Generation Coverage Fix

Contract change type: additive

### Fixed

- `generateCssVariables` in `src/css.ts` builds component CSS variables from
  hand-maintained field-mapping arrays (e.g. `SELECT_FIELDS`, `TEXTAREA_FIELDS`,
  `BADGE_VARIANTS`) instead of iterating the token JSON directly, so adding a
  field to `tokens/components.json` does not automatically reach generated CSS
  or `src/types.ts`. This bug recurred three times, all fixed in this release:
  - `component.select`/`component.textarea`: the `3.3.0` token additions
    (`borderInvalid`, `bgInvalid`, `borderSuccess`, `bgSuccess`) were never
    added to `SELECT_FIELDS`/`TEXTAREA_FIELDS`, so `--sp-select-border-invalid`,
    `--sp-select-bg-invalid`, `--sp-select-border-success`,
    `--sp-select-bg-success`, and the `--sp-textarea-*` equivalents were
    silently missing from `dist/index.css` in `3.3.0` despite that release's
    changelog claiming they were emitted.
    `ComponentSelectTokens`/`ComponentTextareaTokens` in `src/types.ts` were
    also missing the four new fields.
  - `component.badge`: the `*BgHover` fields (`neutralBgHover`, `infoBgHover`,
    `successBgHover`, `warningBgHover`, `dangerBgHover`) had no corresponding
    CSS variable at all - `BADGE_VARIANTS` only ever mapped a `bg`/`text` pair
    per variant, never the hover key.
  - `component.testimonial`, `component.pricingCard`, `component.rating`:
    entirely absent from `generateCssVariables` - no field-mapping arrays
    existed for these groups despite the tokens and TypeScript types being fully
    defined, so none of their 19 combined fields ever reached CSS in any prior
    release.
  - Same class of bug as the `3.1.0` CSS generation fix (Phase 5), which only
    covered `tokens.link`/`tokens.surface` drift and so didn't catch any of the
    above.
- Added the missing fields/groups to `src/css.ts` (`SELECT_FIELDS`,
  `TEXTAREA_FIELDS`, `BADGE_VARIANTS`, and new `TESTIMONIAL_FIELDS`,
  `PRICING_CARD_FIELDS`, `RATING_FIELDS` arrays) and to `src/types.ts`
  (`ComponentSelectTokens`, `ComponentTextareaTokens`). `dist/index.css` now
  emits all of the above in both light and dark blocks.
- Extended `tests/css-semantic-coverage.test.ts` to assert every key under every
  `tokens.component.*` group (not just `link`/`surface`) has a matching CSS
  variable in `generateCssVariables` output, closing the gap that let this bug
  class recur three times across `3.1.0`-`3.3.0`.

## [3.3.0] - 2026-06-30

**Release Title:** Form Validation State Tokens

Contract change type: additive

### Added

- Added `borderInvalid`, `bgInvalid`, `borderSuccess`, and `bgSuccess` roles to
  `component.select` and `component.textarea`, mirroring the `forms.invalid`/
  `forms.valid` border/bg pair already used by `component.input`. Emits
  `--sp-select-border-invalid`, `--sp-select-bg-invalid`,
  `--sp-select-border-success`, `--sp-select-bg-success`, and the
  `--sp-textarea-*` equivalents. Unblocks `spectre-ui`'s deferred
  `invalid`/`success` state options on `getSelectClasses`/`getTextareaClasses`
  (see `spectre-ui/TODO.md` Phase 5 P0). `loading` state remains structural-only
  (opacity/cursor) with no dedicated color role, matching `getInputClasses`'s
  existing handling.

## [3.2.0] - 2026-06-26

**Release Title:** Form Field Component Tokens

Contract change type: additive

### Added

- Added `component.checkbox`, `component.radio`, `component.select`,
  `component.textarea`, `component.fieldset`, and `component.label` token
  groups, backing the `sp-checkbox`, `sp-radio`, `sp-select`, `sp-textarea`,
  `sp-fieldset`, and `sp-label` components already shipped in
  `spectre-components` since Phase 1 with no token contract behind them.
  `checkbox` and `radio` share the same shape (`bg`, `border`, `checkedBg`,
  `checkedBorder`, `text`, `disabledBg`, `disabledBorder`); `select` and
  `textarea` add `focusBorder`; `fieldset` covers `border` and `legendText`;
  `label` covers `text`, `disabledText`, and `requiredIndicatorText`. Emits
  `--sp-checkbox-*`, `--sp-radio-*`, `--sp-select-*`, `--sp-textarea-*`,
  `--sp-fieldset-*`, and `--sp-label-*` CSS variables in both light and dark
  mode. Unblocks the corresponding `spectre-ui` recipes (`getCheckboxClasses`,
  `getRadioClasses`, `getSelectClasses`, `getTextareaClasses`,
  `getFieldsetClasses`, `getLabelClasses`).

## [3.1.0] - 2026-06-19

**Release Title:** Layout Width Tokens and CSS Variable Parity

Contract change type: additive

### Fixed

- Fixed `generateCssVariables` in `src/css.ts` silently dropping `link.*` and
  `surface.hover/selected/active/divider` from `dist/index.css`. These tokens
  existed in the runtime JS/TS export since `2.9.0`/`3.0.0` but had no
  corresponding entry in the hand-maintained `semanticEntries` array, so they
  never reached the generated CSS. Now emits `--sp-link-default`,
  `--sp-link-hover`, `--sp-link-active`, `--sp-link-visited`,
  `--sp-surface-hover`, `--sp-surface-selected`, `--sp-surface-active`, and
  `--sp-surface-divider`.

### Added

- Added `layout.container.maxWidthProse` (`65ch`) for readable prose-width
  containers, and a new `layout.sidebar.width` (`16rem`) for app shell sidebar
  layouts. Both are fixed single values, matching the existing
  `layout.container.maxWidth` precedent, not multi-step scales. Emits
  `--sp-layout-container-max-width-prose` and `--sp-layout-sidebar-width` in
  `dist/index.css`, and `maxWidth.prose` / `width.sidebar` in the Tailwind theme
  export. Unblocks `spectre-ui` Phase 4d (Sidebar recipe, Container prose
  variant).
- Updated README consumer examples to document the new runtime, CSS variable,
  and Tailwind layout width mappings for prose containers and sidebars.

## [3.0.0] - 2026-06-17

**Release Title:** Surface Subtle Contract Rename

Contract change type: breaking

### Changed

- Standardized repository guidance around current public namespaces, Phase 4
  roadmap status, package-manager expectations, and the full validation gate.
- Renamed `surface.alternate` to `surface.subtle` in `tokens/modes.json`,
  `src/types.ts`, and `src/css.ts`. "alternate" was too vague for a public
  contract token; "subtle" precisely describes a one-step-recessed background
  used for zebra rows, section bands, and inset panels. CSS variable renamed
  from `--sp-surface-alternate` to `--sp-surface-subtle`. **Breaking** -
  consumers using `surface.alternate` or `--sp-surface-alternate` must update to
  `surface.subtle` / `--sp-surface-subtle`.
- Added explicit `description` to `surface.hero` in `tokens/modes.json` (both
  default and dark modes) documenting it as a gradient surface for hero and
  marketing sections only, not a general-purpose surface role. No value change -
  semantic change only.

## [2.9.0] - 2026-06-10

**Release Title:** Motion Accessibility and UI Component Tokens

Contract change type: additive

### Added

- Added `reduced` (0.01ms) duration to `transitions.duration` and
  `reducedMotion` semantic token to `accessibility` in `tokens/primitives.json`.
- Added `animations.reducedMotion` variants for all 8 named animations
  (`fadeIn`, `fadeOut`, `slideUp`, `slideDown`, `scaleIn`, `bounce`, `shake`,
  `pulse`) to provide near-zero duration alternatives for reduced-motion
  accessibility.
- Added `forcedColors` token with value `"auto"` to the `accessibility` family
  in `tokens/primitives.json` to address a Priority 1 gap in the accessibility
  contract.
- Added `link` semantic namespace (`link.default`, `link.hover`, `link.active`,
  `link.visited`) to `tokens/semantic-roles.json` so consumers no longer need to
  fall back to raw `colors.brand`/`colors.accent` palette values for inline
  links. Registered in `contract.manifest.json` `publicNamespaces` and
  `SpectreModeTokens` is unaffected since `link` is not mode-scoped.
- Added interactive surface state tokens `surface.hover`, `surface.selected`,
  `surface.active`, and a semantic divider token `surface.divider` to
  `tokens/semantic-roles.json`, with `default`/`dark` mode variants in
  `tokens/modes.json` and corresponding fields on `SpectreModeTokens` in
  `src/types.ts`. These cover clickable list items, table rows, menu items, and
  `<hr>`/section-separator styling without composing from raw palette values.
- Added `component.nav`, `component.modal`, `component.toast`,
  `component.tooltip`, and `component.dropdown` token groups to
  `tokens/components.json`, with `default`/`dark` mode variants in
  `tokens/modes.json`, corresponding `ComponentNavTokens`,
  `ComponentModalTokens`, `ComponentToastTokens`, `ComponentTooltipTokens`, and
  `ComponentDropdownTokens` interfaces in `src/types.ts`, and mode-aware CSS
  variables (`--sp-nav-*`, `--sp-modal-*`, `--sp-toast-*`, `--sp-tooltip-*`,
  `--sp-dropdown-*`) in `src/css.ts`. Registered new required paths and CSS
  variables in `contract.manifest.json`. This unblocks `spectre-ui` and
  `spectre-ui-astro` Phase 4 recipes (Nav, Toast, Tooltip, Dropdown, Modal) that
  previously had to compose these from raw palette values.

## [2.8.0] - 2026-06-06

**Release Title:** Focus Token Parity and Color Reference Consistency

Contract change type: additive

### Added

- Added `@phcdevworks/spectre-manifest` as a devDependency and wired ecosystem
  validation into the check pipeline via `check:ecosystem`. The new
  `spectre.manifest.json` at the repo root records this package's role, layer
  membership (`foundation`), declared exports, allowed dependency targets, and
  AI guidance in a schema-validated format. `check:ecosystem` runs
  `spectre-manifest-validate` (schema check) followed by
  `spectre-manifest-check` (package registration check) and is placed in the
  gate after `check:integration`.
- Added `3xl` (24px) and `4xl` (32px) radius tokens to the `radii` primitive
  family in `tokens/primitives.json` to fill the scale gap between `2xl` and
  `pill`, providing more options for larger rounded UI elements like cards and
  modals.
- Added `none` (0) to `border.width` and `dashed`, `dotted` to `border.style` in
  `tokens/primitives.json` to complete the core border primitive scale and
  provide more options for decorative and conditional borders.
- Added W3C DTCG design-tool output at `dist/tokens.dtcg.json`, generated by
  `npm run build:design` (wired into the main `npm run build`). Tokens Studio
  and Style Dictionary v4 can consume this file directly for Figma sync.
- Added `design` output declaration to `contract.manifest.json` with required
  top-level keys and DTCG structure validation in `check:manifest`.
- Added Design Tool Handoff section to `CONTRIBUTING.md` documenting the Tokens
  Studio workflow for pulling updated tokens into Figma.
- Added missing scale steps to the `space` primitive family in
  `tokens/primitives.json`: `1` (1px), `2` (2px), `6` (6px), `10` (10px), `14`
  (14px), `28` (28px), and `72` (72px). These additions bridge gaps and provide
  finer increments (down to 2px in key ranges) at both the low and high ends of
  the spacing scale to support more precise layout control.
- Added `focusVisible` token to `buttons.danger` (`{colors.error.500} / 0.4`)
  and `buttons.success` (`{colors.success.500} / 0.4`) to match the parity
  already present on `primary`, `secondary`, `ghost`, and `accent` variants.
  Updated `locked-color-baseline.json` to record the approved new state. Closes
  the gap identified in spectre-ui Phase 3 P1 token sync audit.
- Converted `colors.focus.primary`, `colors.focus.error`, and
  `colors.focus.info` from raw hex literals to token references
  (`{colors.brand.500}`, `{colors.error.500}`, `{colors.info.600}`) for
  consistency with the rest of the token system.

## [2.7.0] - 2026-06-03

**Release Title:** Token Vocabulary and Integration Hardening

Contract change type: additive

### Added

- Added integration fixture coverage for downstream-style component usage,
  Tailwind preset composition, and CSS variable namespace collision checks.
- Added `scripts/check-integration.ts` and wired the integration check into the
  main validation gate.
- Added deprecation policy documentation, source-level deprecation metadata
  support, and `scripts/check-deprecation.ts` validation.
- Added `npm run release:propose` to derive an advisory version bump from the
  `CHANGELOG.md [Unreleased]` contract classification.
- Standardized `letterSpacing` across the entire typography scale in
  `tokens/typography.json`, adding explicit `0em` values to all sizes from `sm`
  through `6xl` to complete the typographic contract.
- Added `classic` (3:2) aspect ratio to the `aspectRatios` primitive family in
  `tokens/primitives.json` to fill the gap in common photographic ratios.
- Added `style` tokens (`solid` and `none`) to the `border` primitive family in
  `tokens/primitives.json` to complete the core border contract.
- Added `xl` (12px) and `2xl` (16px) radius tokens to the `radii` primitive
  family in `tokens/primitives.json` to address the scale gap between `lg` and
  `pill`.
- Added `xl` and `2xl` shadow elevation tokens to complete the shadow scale.
- Added `toast` to the z-index scale for application notification layering.
- Added `loading` to the opacity scale for semantic loading and disabled-like
  pending states.
- Added `relaxed` (250ms), `long` (1000ms), and `slowest` (1200ms) duration
  tokens and `overshoot` easing token to the `transitions` primitive family in
  `tokens/primitives.json` to complete the motion scale.

### Changed

- Refactored all `animations` in `tokens/primitives.json` to use semantic
  `transitions` token references instead of hardcoded literal values, ensuring
  contract integrity.
- Refreshed repository guidance, roadmap, TODO, README badges, and release
  documentation so maintenance procedures reflect the current validation and
  release workflow.
- Bumped the npm package manager declaration to `npm@11.16.0` and refreshed
  compatible lint/build dependency versions.
- Refactored token utility loops for clearer validation internals without
  changing the public token contract.

### Fixed

- Improved WCAG AA contrast for the neutral badge in dark mode by updating
  `modes.dark.component.badge.neutralText` to `{colors.neutral.50}`. This
  resolves a contrast failure (4.41:1 -> 4.79:1) against the interactive
  `neutralBgHover` background.
- Fixed duplicate CSS variable declarations in `generateCssVariables` output.
  The `text`, `badge`, and `iconBox` semantic tokens were emitted twice per
  `:root` block - once via `semanticEntries` (mode-resolved) and once via
  `createCssVariableMap` (base-only). The base-only block was winning via CSS
  cascade, silently applying wrong badge text colors (e.g. `successText`
  resolved to `colors.success.800` instead of the mode override `.700`). Removed
  the redundant assignments from `createCssVariableMap`; the `semanticEntries`
  path in `generateCssVariables` is now the sole emitter for these tokens.

## [2.6.0] - 2026-05-21

**Release Title:** Contrast Metadata and Overlay Stabilization

Contract change type: additive

### Added

- Added explicit contrast-pair metadata to the `buttons` text tokens for
  `primary`, `secondary`, and `ghost` variants in `tokens/components.json` to
  enable automated reverse contrast validation against their respective
  backgrounds.
- Added explicit contrast-pair metadata to the `pricingCard` featured text and
  badge tokens in `tokens/components.json` and `tokens/modes.json` to enable
  consistent automated contrast validation against their respective backgrounds
  across the base contract and theme modes.

### Changed

- Standardized the `surface.overlay` token in `tokens/semantic-roles.json` to
  `{colors.black} / 0.6`, achieving consistency with the mode-specific
  definitions and ensuring stable overlay treatment across themes.
- Standardized the `surface.overlay` token in the default mode within
  `tokens/modes.json` to `{colors.black} / 0.6`, achieving parity with the dark
  mode definition and ensuring consistent overlay treatment across themes.
- Standardized non-protected semantic text roles (`default`, `muted`, `subtle`,
  `meta`) in `tokens/semantic-roles.json` to the object-based structure to
  enable automated contrast validation for the base semantic contract and
  achieve structural parity with surface roles.

## [2.5.0] - 2026-05-04

**Release Title:** Badge Contrast Metadata and Contract Change Guidance

Contract change type: semantic change

### Added

- Added explicit contrast-pair metadata to the base `infoText` badge foreground
  token in `tokens/components.json` to enable automated contrast validation
  against its interactive hover background at the source level.
- Added a maintainer-facing contract-impacting change checklist to
  `CONTRIBUTING.md` covering required source, manifest, build, validation,
  documentation, and changelog classification steps.
- Linked `TOKEN_CONTRACT.md` and `ROADMAP.md` from the README navigation so
  contract and planning docs are easier to find from the package homepage.

### Changed

- Synchronized base `neutralText` and `infoText` badge contrast metadata with
  interactive background states to ensure the core contract is validated
  consistently across all themes.
- Synchronized `infoText` badge contrast metadata in both default and dark modes
  to ensure foreground contrast is validated against the stricter hover state.
- Deepened accent button background, hover, and active tokens to improve text
  contrast while preserving the existing accent button contract.
- Updated CI to validate against Node.js 22 explicitly.
- Refreshed the execution TODO to mark delivered contract-integrity work as
  complete and keep remaining planning focused on maintainer clarity and
  release-note quality.
- Bumped ESLint and TypeScript ESLint tooling to current compatible patch
  releases.

### Fixed

- Added explicit contrast-pair metadata to neutral and info badge foreground
  tokens in both modes to ensure they are validated against their stricter hover
  state.
- Improved accent button accessibility by moving interactive backgrounds to a
  stronger accent ramp.

## [2.4.0] - 2026-04-25

**Release Title:** Surface Parity and Elevation Stabilization

Contract change type: semantic change

### Changed

- Standardized dark-mode `surface.overlay` on true black with opacity so overlay
  treatment has consistent parity with the default mode.
- Strengthened muted foreground tokens for cards, testimonials, and pricing
  cards to improve readability while preserving their semantic roles.
- Standardized shadow primitives on `colors.black` so elevation behaves
  consistently across color modes.
- Refactored CSS variable generation around shared semantic entry mappings to
  reduce drift risk between default and dark mode output.
- Removed the unused `chroma-js` dependency and refreshed Rollup and TypeScript
  ESLint tooling.

### Fixed

- Updated testimonial and pricing-card contrast metadata to validate against
  hover backgrounds where those components are most constrained.
- Reused the shared `getPathValue` utility in validation scripts to keep
  contract path checks consistent.

## [2.3.0] - 2026-04-18

**Release Title:** Contract Authority and CSS Output Hardening

Contract change type: semantic change

### Added

- Added `contract.manifest.json` as the machine-readable contract authority for
  public namespaces, required outputs, protected semantic groups, and change
  classification rules.
- Added `TOKEN_CONTRACT.md` and stronger doc validation so README, token
  contract docs, runtime exports, and generated outputs are checked together.
- Added smoke-consumer fixtures and a consumer contract check to verify the
  package shape from a downstream integration path.
- Added roadmap and TODO planning documents to make the contract-led direction
  of the package more explicit.

### Changed

- Tightened the publish gate to run the full validation suite before verifying
  `dist` sync to prevent releases without contract checks.
- Aligned `font.xs` with `typography.scale.xs` to keep the font scale consistent
  with the canonical typography sizing.
- Added contract-authority enforcement through `contract.manifest.json`,
  fail-fast namespace/output/doc validation, and downstream change
  classification checks.
- Clarified package ownership, consumer guidance, and documentation boundaries
  so token meaning remains centralized in this package rather than drifting into
  examples or downstream UI structure.
- Refined contract manifest validation coverage, synchronized supporting docs,
  and refreshed development dependencies for the current toolchain.

### Fixed

- Fixed CSS variable resolution for nested token references so generated CSS
  resolves the intended token values consistently.
- Aligned dark-mode hero gradient flow with the default-mode direction to keep
  hero treatment visually consistent across themes.
- Corrected CSS generation for scalar color groups so single-value palette
  entries such as `white` and `black` emit stable CSS variables instead of
  fragmented indexed artifacts.
- Expanded emitted semantic CSS variables to include brand text aliases and the
  mode-aware `surface.alternate` contract for better alignment with runtime
  token semantics.
- Tightened CSS contract validation and refreshed exported helper typings so
  generated outputs, public TypeScript helpers, and runtime tokens stay in sync
  more reliably.

## [2.2.0] - 2026-04-11

**Release Title:** Contract Alignment and Interaction Coverage

Contract change type: semantic change

### Added

- Added `focusVisible` token aliases for supported button variants plus a
  top-level `forms.focusVisible` block to keep focus styling consistent across
  the token contract.
- Added `bgHover` interaction-state tokens for `pricingCard` and `testimonial`,
  including mode-aware overrides and contrast-pair metadata for validation
  coverage.
- Added a Buildkite verification pipeline for repository validation alongside
  the existing GitHub Actions workflow.

### Changed

- Flattened the generated public token tree to string values so the generated
  TypeScript contract now matches the runtime export and keeps internal
  `{ value, metadata }` wrappers private to source generation.
- Synchronized the derived `font` scale with `typography.scale`, including the
  missing larger size entries and corrected font weights.
- Preserved the built `dist/index.css` artifact in published outputs and
  clarified packaging behavior with `sideEffects`.
- Clarified token contract rules, release hygiene, and validation expectations
  across repository documentation and agent guidance.
- Refined dependency-management automation and bumped development tooling to
  current compatible versions.

### Fixed

- Aligned `component.card.textMuted` with the muted semantic role in default
  mode.
- Aligned dark-mode `iconBox.iconDefault` tokens more consistently with the rest
  of the icon-box color system.
- Improved testimonial `quoteMark` contrast and expanded contrast-validation
  coverage for that component.

## [2.1.2] - 2026-04-05

**Release Title:** Validation Guardrails and CI

Contract change type: additive

### Added

- Added a locked color contract regression check and baseline covering the
  protected success, warning, danger, and CTA/brand-action families.
- Added a GitHub Actions CI workflow that runs `npm run build` and
  `npm run check` on pushes to `main` and on pull requests.
- Added `metadata.pair` mappings across inputs, badges, cards, ratings, and icon
  box tokens to expand automated contrast validation coverage.
- Added missing `neutralBgHover` and `infoBgHover` badge tokens in default mode
  to improve hover-state parity across semantic variants.

### Changed

- Changed the validation flow so `npm run build` regenerates outputs only while
  `npm run check` acts as the full validation gate for structure, locked colors,
  contrast, regression, and linting.
- Clarified repository guidance around release hygiene, locked color families,
  Tailwind theme exports, and the role of `example/` as illustrative token
  documentation rather than downstream UI ownership.
- Refined dark-mode neutral text hierarchy and related component text tokens to
  improve separation and readability while preserving semantic clarity.
- Silenced the TypeScript 6 deprecation gate during DTS generation so
  `npm run build` completes cleanly under the current toolchain.
- Bumped the TypeScript, ESLint, and Node type tooling to current compatible
  versions.

### Fixed

- Improved placeholder contrast for input and form tokens to meet WCAG AA and
  wired those surfaces into automated contrast checks.
- Standardized info badge dark-mode backgrounds and hover behavior to align
  semantic badge ramps more consistently across modes.

## [2.1.1] - 2026-03-29

**Release Title:** Semantic Color Refinement

Contract change type: additive

### Added

- Added `metadata.pair` mappings across token definitions to make contrast
  validation more explicit and easier to maintain across buttons, badges, and
  semantic surfaces.

### Changed

- Refined the color system with clearer semantic separation between `brand`,
  `info`, `success`, `warning`, `error`, and `accent` palettes.
- Reworked CTA button tokens to use the brand ramp instead of the warning ramp
  so primary conversion actions no longer read as cautionary.
- Renamed the HTML examples hub from `index.html` to `examples.html` to better
  reflect its purpose as a demo index rather than a site homepage.
- Updated generated TypeScript and CSS outputs to reflect the revised token
  source data.
- Refreshed the main example pages and markdown references so the published
  examples match the current token contract.

### Fixed

- Improved badge hover contrast and dark-mode badge pairings so warning and
  status variants remain WCAG AA compliant.
- Corrected stale example colors and back-navigation links in the example
  documentation set.

## [2.1.0] - 2026-03-22

**Release Title:** Accessibility and Workflow Expansion

Contract change type: additive

### Added

- Added `focusRing` tokens to all button variants (Primary, Secondary, Success,
  Danger) and established a top-level `accessibility.focusRing` token group.
- Introduced `BgHover` overrides for dark mode badges to ensure consistent
  hover-state coverage across themes.
- Added `borderWidth` tokens with Tailwind mapping and new `maxWidth` container
  tokens.
- Integrated ESLint and Prettier into `devDependencies` for automated code
  health.
- Standardized `npm run lint` and `npm run format` scripts for consistent
  development workflows.

### Changed

- Harmonized the `accent` color palette for better visual consistency across the
  ecosystem.
- Replaced legacy `.vscode` settings with a centralized `phcdevworks.workspace`
  configuration.
- Revised `README.md` and `CONTRIBUTING.md` to emphasize the Layer 1 hierarchy
  and modular token structure.
- Standardized ESM import ordering and reformatted the codebase.
- Removed all legacy Astro dependencies from the `tsup` build pipeline.

### Removed

- Removed legacy `.vscode` folder and Astro-specific configurations.

### Fixed

- Implemented circular reference detection in `check-contrast.ts` via a visited
  set to prevent infinite recursion.
- Removed remaining `any` type-casts in `src/css.ts` in favor of strict
  `Record<string, unknown>` validation.

## [2.0.0] - 2026-03-15

**Release Title:** Modular Token Architecture

Contract change type: breaking

### Added

- Added semantic brand text roles (`text.onPage.brand`, `text.onSurface.brand`)
  for theme-aware brand typography.
- Added interactive state tokens (`hoverBg`) to component badge definitions.

### Changed

- Split the monolithic `core.json` into domain-specific source files
  (`palette.json`, `primitives.json`, `semantic-roles.json`, `components.json`,
  `typography.json`, `modes.json`).
- Re-engineered the build pipeline to use a type-safe deep-merge engine
  (`token-utils.ts`) for multi-file token resolution.
- Updated `generate-types.ts` to export both strict interfaces and the internal
  `coreTokens` data constant, decoupling the runtime from JSON file system
  dependencies.
- Decoupled `src/index.ts` from direct JSON imports in favor of strictly-typed
  generated data.
- Optimized `check-contrast.ts` for performance and added protection against
  circular token references.

### Fixed

- Eliminated the `any` keyword across all project scripts and utilities.
- Resolved performance bottlenecks and potential hangs in recursive token
  validation.

## [1.1.0] - 2026-03-11

**Release Title:** Generated Types and Strict Typing

### Added

- Added automated TypeScript definition generation script (`generate-types.ts`)
  derived verbatim from `core.json`.
- Enforced 100% strict adherence against "any" typings within core token
  consumption.

### Changed

- Refactored `src/types.ts` to strictly derive `Tokens` and `TailwindTheme`
  interfaces from auto-generated typings.
- Updated `package.json` with `generate` and `prebuild` scripts to execute TS
  generation automatically on build.
- Revised formatting, exports, and rewritten directives for `AGENTS.md` to
  optimize for downstream LLM framework parsing boundaries.
- Bumped `esbuild` and `rollup` to match lockfile definitions.

### Fixed

- Fixed unhandled typecast and variable declaration conflicts in
  `check-tokens-regression.ts`.
- Resolved TypeScript errors regarding optional `letterSpacing` access within
  index styling logic.

## [1.0.0] - 2026-02-01

**Release Title:** Stable Documentation and Component Coverage

### Added

- Added comprehensive visual documentation with 13 HTML example pages
  demonstrating all token categories.
- Added 12 GitHub-browsable markdown documentation files with detailed tables,
  usage guidelines, and best practices.
- Added `icons` token group with 7 size scales for consistent iconography across
  all surfaces.
- Added `aspectRatios` token group with 6 ratio definitions for media and image
  containers.
- Added `testimonial` component tokens with dark mode support.
- Added `pricingCard` component tokens for pricing tiers.
- Added `rating` component tokens for star ratings and review scores.
- Added enhanced color contrast documentation to `accessibility.md` with
  WCAG-verified examples.
- Added `examples.md` as central documentation hub linked from main README.

### Changed

- **Major version bump to 1.0.0** - Stable API with comprehensive documentation
  and production-ready outputs.
- Reorganized example documentation structure with `examples.md` as central hub.
- Updated `package.json` version to 1.0.0 reflecting stable, production-ready
  status.
- Improved formatting and exports consistency across TypeScript files.

### Fixed

- Fixed TypeScript type errors by adding missing component tokens to top-level
  component object.
- Fixed broken back navigation links in markdown documentation after renaming.
- Enhanced build output with updated source maps for better debugging.

## [0.2.1] - 2026-01-14

**Release Title:** Documentation Expansion and Text Hierarchy

### Added

- Added comprehensive Quick Start section representing integration approaches
  for CSS variables, JS/TS, and Tailwind.
- Added complete Token Reference section documenting all available tokens with
  examples.
- Added detailed Typography section explaining typographic scales and usage
  guidelines.
- Added Icon Box component tokens documentation.
- Added comprehensive Modes & Theme Switching section explaining the semantic
  token system.
- Added Practical Examples section with real-world implementations for buttons,
  cards, and forms.
- Added Troubleshooting & FAQ section and Migration & Comparison Guide.
- Added `subtle` text color tokens for improved typographic hierarchy.

### Changed

- Expanded README documentation with comprehensive token reference and examples.
- Improved documentation structure with detailed explanations of token access
  patterns.

### Fixed

- Enhanced documentation accuracy by aligning token access examples with actual
  implementation.
- Corrected badge token access paths and added missing iconBox documentation.

## [0.2.0] - 2025-12-20

**Release Title:** Spacing System Standardization

### Added

- Added `layout.*` token group for semantic spacing patterns.
- Added `space.*` token group following an 8px grid system.
- Added comprehensive documentation for Spectre design system non-negotiables.

### Changed

- Revised spacing token structure and documentation for improved clarity.
- Enforced stricter validation checks for token spacing and layout properties.

### Deprecated

- Deprecated `spacing.*` tokens in favor of `space.*` tokens for clearer
  semantic naming.

## [0.1.0] - 2025-12-08

**Release Title:** Typography and Badge Foundations

### Added

- Added `font` tokens with size, line-height, and weight properties for
  typography scale.
- Introduced `meta` text token for secondary/metadata text styling.
- Added `badge` component tokens for status indicators.
- Extended CSS variable generation to support new token groups.
- Integrated new tokens into Tailwind theme system.

## [0.0.4] - 2025-12-07

**Release Title:** Dark Mode and Token Validation

### Added

- Implemented dark mode CSS variable generation with `.dark` class selector
  support.
- Added core token assertion script to validate token structure integrity.
- Added documentation for theme modes and CSS variable usage patterns.

### Changed

- Updated color tokens in `modes.default` for improved light mode contrast.
- Populated `modes.dark` with complete dark mode color definitions.

## [0.0.3] - 2025-12-06

**Release Title:** Semantic Surfaces and Regression Protection

### Added

- Introduced `surface.*` roles for page, card, input, and overlay backgrounds.
- Added `text.onPage.*` and `text.onSurface.*` roles for contextual typography.
- Added `component.*` semantic aliases mapping to underlying text roles.
- Added `borders.*` token group for card and input definitions.
- Reserved `modes.default` and `modes.dark` structures for theming support.
- Added token regression check script to protect against breaking changes.

## [0.0.2] - 2025-12-04

**Release Title:** Type Safety and Documentation Corrections

### Changed

- Refactored TypeScript types for improved strictness and flexibility.
- Updated README with corrected API usage examples and type documentation.

### Fixed

- Resolved TypeScript type mismatches when importing JSON tokens.
- Corrected CSS import path in README.

## [0.0.1] - 2025-11-21

**Release Title:** Initial Spectre Tokens Foundation

### Added

- Initial Spectre Tokens package scaffolding with TypeScript build pipeline.
- CRO-focused button, form, accessibility, animation, and opacity token sets.
- Semantic color scales, breakpoint definitions, and transition tokens.
- Standardized documentation and contributing guidelines.

[Unreleased]: https://github.com/phcdevworks/spectre-tokens/compare/v4.20.0...HEAD
[4.20.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.19.0...v4.20.0
[4.19.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.18.0...v4.19.0
[4.18.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.17.0...v4.18.0
[4.17.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.16.0...v4.17.0
[4.16.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.15.0...v4.16.0
[4.15.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.14.0...v4.15.0
[4.14.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.13.0...v4.14.0
[4.13.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.12.0...v4.13.0
[4.12.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.11.0...v4.12.0
[4.11.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.10.0...v4.11.0
[4.10.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.9.0...v4.10.0
[4.9.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.8.0...v4.9.0
[4.8.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.7.0...v4.8.0
[4.7.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.6.0...v4.7.0
[4.6.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.5.0...v4.6.0
[4.5.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.4.0...v4.5.0
[4.4.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.3.0...v4.4.0
[4.3.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.2.0...v4.3.0
[4.2.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.1.0...v4.2.0
[4.1.0]: https://github.com/phcdevworks/spectre-tokens/compare/v4.0.0...v4.1.0
[4.0.0]: https://github.com/phcdevworks/spectre-tokens/compare/v3.5.0...v4.0.0
[3.5.0]: https://github.com/phcdevworks/spectre-tokens/compare/v3.4.0...v3.5.0
[3.4.0]: https://github.com/phcdevworks/spectre-tokens/compare/v3.3.1...v3.4.0
[3.3.1]: https://github.com/phcdevworks/spectre-tokens/compare/v3.3.0...v3.3.1
[3.3.0]: https://github.com/phcdevworks/spectre-tokens/compare/v3.2.0...v3.3.0
[3.2.0]: https://github.com/phcdevworks/spectre-tokens/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/phcdevworks/spectre-tokens/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.9.0...v3.0.0
[2.9.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.8.0...v2.9.0
[2.8.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.7.0...v2.8.0
[2.7.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.5.0...v2.6.0
[2.5.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.3.0...v2.4.0
[2.3.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.1.2...v2.2.0
[2.1.2]: https://github.com/phcdevworks/spectre-tokens/compare/v2.1.1...v2.1.2
[2.1.1]: https://github.com/phcdevworks/spectre-tokens/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/phcdevworks/spectre-tokens/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/phcdevworks/spectre-tokens/compare/v1.1.0...v2.0.0
[1.1.0]: https://github.com/phcdevworks/spectre-tokens/compare/v0.2.1...v1.1.0
[0.2.1]: https://github.com/phcdevworks/spectre-tokens/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/phcdevworks/spectre-tokens/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/phcdevworks/spectre-tokens/compare/v0.0.4...v0.1.0
[0.0.4]: https://github.com/phcdevworks/spectre-tokens/compare/v0.0.3...v0.0.4
[0.0.3]: https://github.com/phcdevworks/spectre-tokens/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/phcdevworks/spectre-tokens/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/phcdevworks/spectre-tokens/tree/v0.0.1
