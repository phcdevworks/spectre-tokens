# Token Contract

## Purpose

`@phcdevworks/spectre-tokens` is the design-token package for the Spectre
system.

Its job is to define token meaning, semantic roles, mode-aware values, and
generated token outputs that downstream Spectre packages and compatible
applications can trust. The goal is a complete, UI-ready token surface so
consumers never need to fill gaps with raw palette values or local inventions.

This repository is the contract authority for token meaning.

It does not own:

- downstream UI structure or composition
- framework adapters
- local consumer reinterpretation of Spectre token meaning

Token vocabulary expansion — new semantic roles, interactive states, component
token groups — is in scope here. Component structure and adapter behavior are
not.

## Source Of Truth

These rules apply in order:

1. `tokens/` is the source of truth for token data.
2. `contract.manifest.json` is the machine-readable source of truth for the
   public token contract.
3. Generated outputs must be derived from source data and must not be
   hand-maintained.
4. `README.md`, runtime exports, generated types, CSS output, DTCG output, and
   validation scripts must all describe the same public contract.

Operationally:

- Change token values in `tokens/`.
- Change contract surface expectations in `contract.manifest.json`.
- Regenerate outputs with `npm run build`.
- Validate the full contract with `npm run check`.

## What Is Public Contract

The public contract of this package includes:

- the runtime token object exported from the package root
- the named root exports from `src/index.ts`
- the generated TypeScript contract in `dist/index.d.ts`
- the generated CSS entry point at `@phcdevworks/spectre-tokens/index.css`
- the public namespaces declared in `contract.manifest.json`
- the documented contract described in `README.md`

The public contract does not include:

- source-only wrapper records such as `{ value, metadata }`
- implementation details of generation scripts
- example pages in `example/`
- internal helper behavior that is not exported

## Public Stable Namespaces

The current public top-level namespaces are:

- `colors`
- `space`
- `layout`
- `radii`
- `typography`
- `font`
- `shadows`
- `breakpoints`
- `zIndex`
- `transitions`
- `animations`
- `opacity`
- `aspectRatios`
- `icons`
- `border`
- `accessibility`
- `buttons`
- `forms`
- `link`
- `surface`
- `text`
- `component`
- `modes`
- `tracking`
- `leading`
- `textDecoration`
- `fontWeight`
- `fontSize`
- `control`
- `elevation`
- `action`
- `decorative`

These namespaces are treated as public and stable unless intentionally changed
through the contract process described in this document.

## Protected Semantic Groups

The following semantic groups are protected and must not change without explicit
approval:

- `success`
- `warning`
- `danger` semantic roles backed by the `error` palette
- CTA / primary action / brand-action semantics backed by `brand` and
  `buttons.cta`

Repository guidance currently treats these groups as optimized and protected.
This document formalizes that rule.

## Runtime And Output Expectations

This package currently guarantees these public output surfaces:

- JavaScript runtime tokens
- named exports for `tokens` and `generateCssVariables`
- TypeScript contract exports including `SpectreTokens`, `SpectreModeTokens`,
  and `SpectreModeName`
- CSS variables in `dist/index.css`
- W3C DTCG design-tool export in `dist/tokens.dtcg.json` for Figma/Tokens Studio
  sync
- `TOKEN_REFERENCE.md`, a generated exhaustive per-leaf reference (path,
  resolved value, usage note) for every public token. Like CSS and DTCG
  output, it is a derived artifact, not contract authority — `tokens/*.json`
  remains the source of truth.
- `DOWNSTREAM_PARITY.md`, a generated list of every `--sp-*` variable grouped
  by the family a downstream recipe consumes. It is also derived, not
  authority.

All of those outputs must remain aligned with `contract.manifest.json`.

Validation is expected to fail fast on:

- token overwrite across files in `tokens/`
- undocumented namespaces
- output drift across JS, CSS, and DTCG
- README mismatch with contract authority
- stale `dist` artifacts or a stale `TOKEN_REFERENCE.md`

## Semantic Tokens Vs Raw Palette Tokens

Use semantic tokens as the default interface for downstream UI:

- `surface`
- `text`
- `component`
- `buttons`
- `forms`
- `link`
- `modes`
- `typography.heading`, `typography.body`, `typography.display`,
  `typography.lead`

Use raw palette tokens from `colors` only when consumers need fixed color access
and are intentionally opting out of semantic abstraction. The same rule applies
to `typography.scale`: prefer `typography.heading.{h1..h6}`,
`typography.body`, `typography.display.{1..6}`, and `typography.lead` for
document/UI text roles, and reach for a raw `typography.scale` step only when a
consumer needs a font size independent of any text-role meaning.

Rules:

- Semantic tokens should express meaning, not package-specific implementation.
- Raw palette tokens may remain public, but they are not the preferred contract
  for theme-aware UI behavior.
- New downstream-facing token work should prefer semantic naming over direct
  palette references when the value represents UI meaning.
- `typography.heading.{h1..h6}`, `typography.body`,
  `typography.display.{1..6}`, and `typography.lead` are each a complete role
  object (`fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing`)
  expressed as `{typography.scale.*}` / `{typography.families.*}` references,
  never bare scale-step or family-name strings — every field must independently
  resolve for runtime, DTCG, and CSS consumers alike.
  `npm run check:typography-refs` enforces this.

## Modes And Themes

This package currently exposes mode-aware semantic values under `modes`.

Current behavior:

- `modes.default`, `modes.dark`, and `modes.highContrast` are part of the
  public contract. `modes.highContrast` is light-based, and every text pair in
  it meets WCAG AAA (7:1); it also overrides `buttons` and
  every `forms` state. `modes.dark.forms` does the same for dark
  surfaces
- `link` is mode-aware: `modes.dark.link` and `modes.highContrast.link`
  override the top-level (default-mode) values, and each link text colour is
  paired with the mode's surface for `check:contrast`
- in CSS, `data-spectre-theme="dark" | "high-contrast" | "light"` applies on
  any element and its descendants, and each mode block declares the full mode
  variable set. `light` restores `modes.default` values inside a dark
  ancestor, and `data-spectre-theme="system"` follows `prefers-color-scheme`
  without a script. `check:css` enforces the full set in every block
- semantic tokens are expected to map cleanly across modes
- consumers should prefer semantic mode-aware tokens rather than branching on
  palette values manually
- `modes.*` carries `surface`, `text`, `component`, `link` and `action` (dark
  and high-contrast), the `forms.default.{bg,text,placeholder}` subset,
  and `forms.default.border` and every other `forms` state (dark and
  high-contrast); top-level `forms.*` holds the default-mode value, which applies
  wherever a mode has no override
- field borders and focus rings meet 3:1 in every mode against
  `forms.default.bg`, and dark and high-contrast disabled text meets 3:1 on
  `forms.disabled.bg`; `check:contrast` enforces both
- `forms.default.text` and `forms.default.placeholder` must read on
  `forms.valid.bg` and `forms.invalid.bg` in every mode, and each state's
  border must meet 3:1 on its fill; `check:contrast` enforces both

Rules:

- Adding a new mode is additive only if it does not break existing mode shape or
  existing consumer assumptions
- changing the structure of `modes.default` or `modes.dark` is
  contract-impacting
- removing a mode or renaming a mode is breaking

Assumption:

- The current stable mode names are `default`, `dark`, and `highContrast`
  because those are the names exported and validated today. `light` and
  `system` are CSS attribute values, not token modes

## Contract Surfaces

These rules apply to specific token families beyond the general rules above.

### Type scales

- `typography.scale.*` and `font.*` use the same thirteen steps, `xs` through
  `9xl`, and their sizes match Tailwind's scale (12, 14, 16, 18, 20, 24, 30,
  36, 48, 60, 72, 96, 128px). `md` is Tailwind's `base`. Changing a step's
  size is a semantic change, and removing or renaming a step is breaking.
- Each step pairs a size with a line height, weight, and letter-spacing.
  Text roles (`typography.heading`, `body`, `display`, `lead`) reference
  steps, so when the scale moves, the roles are re-pointed to keep their
  rendered size unless the change is meant to resize them.
- `fontSize.<px>` keys name the size in pixels and their values are the rem
  equivalent at a 16px root, so `fontSize.18` is always `1.125rem`. Adding a
  key is additive; changing a value is breaking, because the key would no
  longer describe it.
- `fontWeight`, `leading`, `tracking`, and `textDecoration` are named scales
  that are not mode-aware. They are emitted once in `:root`.
- Headings and display roles are mobile first. A role's own value is its
  narrow-screen size, and `typography.responsive.<breakpoint>.{heading,display}.<level>`
  overrides `fontSize`, `lineHeight`, or `letterSpacing` from that breakpoint
  up. Each override is a `{typography.scale.*}` reference and never shrinks
  the role. CSS re-points the role variable inside
  `@media (min-width: <breakpoint>)`, so the variable name stays the same.
  `check:typography-refs` enforces all of this. Changing a responsive size is
  a semantic change.
- `typography.families.heading` and `typography.families.body` are role
  families. Each references another family stack (`sans` by default). Every
  heading and display role takes `{typography.families.heading}`, and body
  and lead take `{typography.families.body}`. In CSS the role `-family`
  variables are `var(--sp-font-family-heading)` or
  `var(--sp-font-family-body)`, and those two are the only `--sp-*`
  variables a consumer may set, on `:root`, to choose its faces. Every other
  role field stays a resolved literal. `check:typography-refs` enforces this.
  Re-pointing a role family at another stack is a semantic change.

### Decorative layer

- `decorative` holds values for textures and ambient effects:
  `pattern.cell`, `pattern.dotRadius`, and `pattern.lineWeight` reference
  `space` steps; `pattern.opacity` is `subtle`, `muted`, and `strong`;
  `fade.{edge,corner,radial}.{solid,clear}` and
  `shimmer.band.{start,peak,end}` are gradient stop percentages; and
  `shimmer.travel` is the share of a cycle spent sweeping. CSS drops the
  namespace (`--sp-pattern-*`, `--sp-fade-*`, `--sp-shimmer-*`).
- `decorative.gradient.<role>` is mode-aware (`modes.{dark,highContrast}.decorative.gradient`)
  and emitted as `--sp-gradient-<role>`. Brand steps in a gradient become
  `var(--sp-action-<step>)`, so it follows `data-spectre-action`.
- `decorative.gradient.action` is for gradient text, rules, and fills.
  `decorative.gradient.actionSurface` is for backgrounds that carry text, and
  pairs with `text.onGradient.action` (`--sp-text-on-gradient-action`).
  `check:contrast` checks that pair at every gradient stop for every
  `data-spectre-action` family: 4.5:1 in light and dark mode, 7:1 in
  high-contrast mode.
- `decorative.gradient.wash` is a soft radial glow for hero and section-band
  backgrounds. It must end on the mode's `surface.page`, and it carries
  `text.onPage.default` and `text.onPage.muted` only. `check:contrast` checks
  both roles at every stop for every `data-spectre-action` family. In
  high-contrast mode it is flat `surface.page`.
- `transitions.duration.ambient` is for decorative loops, not UI feedback.
- Adding a step or role is additive; changing a value is a semantic change;
  removing or renaming one is breaking.

### Action colour

- `action` is the theme-selectable action role: `bg`, `bgHover`, `bgActive`,
  `text`, `focusRing`, `onPage`, `onSurface`, and `rail`. Its source values
  reference `colors.brand` steps. In CSS each brand step becomes a
  `var(--sp-action-<step>)` reference to a ramp declared in `:root`, and
  `:root[data-spectre-action="<family>"]` swaps the ramp to that family.
- The selectable families are `brand`, `accent`, `info`, and every
  `colors.palette` family not excluded in `src/css.ts`. `check:contrast`
  re-runs every `action` and `modes.*.action` pair for each family, so a
  family is selectable only if it holds AA (AAA in high contrast, 3:1 for the
  rail). Adding a family is additive; removing one is breaking.
- `action` is new and separate from the protected `buttons.cta` and `brand`
  values, which it does not change.

### Accent rails

- An accent rail is `component.<name>.accent` with exactly these keys: the
  tones `neutral`, `brand`, `info`, `success`, `warning`, `danger`, `cta`,
  `accent`, and `thickness`. The components are `card`, `badge`,
  `testimonial`, `pricingCard`, `nav`, `footer`, `modal`, `toast`,
  `tooltip`, `dropdown`, `listGroup`, and `quote`. `footer.light.accent`
  carries the tone colours only and uses `footer.accent.thickness`.
- Every rail has the same tone set and a single shared thickness (`0.25rem`),
  so a consumer can switch the component without switching the tone name.
  Adding a rail to another component is additive. Adding a tone to every
  rail is additive. Removing a tone, or giving one rail a different tone set,
  is breaking.
- Tone colours are mode-aware. `success`, `warning`, `danger`, and `cta`
  belong to the protected families above.
- Rail position (which edge) and rendering stay downstream.

### Layout

- Layout spacing (`layout.section.*`, `layout.stack.gap`,
  `layout.container.paddingInline`) sits on an 8px grid, and responsive
  steps never shrink at a wider breakpoint. `layout.hero.*` must reference
  section padding steps. `check:structure` enforces all three.
- The only steps below the grid are `layout.stack.gap.xxs` (2px) and
  `layout.stack.gap.xs` (4px), for pairs that read as one unit, such as a
  title and its subtitle. `check:structure` pins both values. Adding another
  sub-grid step needs the same explicit exception.
- The `xl`–`4xl` steps are responsive: `layout.responsive.lg.*` holds their
  values from the `lg` breakpoint up, and CSS re-points
  `--sp-layout-*-{xl..4xl}` inside `@media (min-width: 1024px)`, so the
  variable name stays the same.

### Data visualisation

- `component.chart.series.{1..8}` must each meet 3:1 against
  `component.chart.bg` in every mode, and should differ in lightness as well
  as hue. `sequential` and `diverging` are seven-step ramps. `check:contrast`
  enforces the 3:1 pairs through `metadata.minContrast`.

### HTML element coverage

- [`element-coverage.json`](element-coverage.json) maps every element and
  pseudo-element in the canonical list (`scripts/element-coverage.ts`) to
  token paths that exist, or marks it as having no visual styling, with a
  reason. `check:elements` enforces this.
- Removing or renaming a token path that the map uses is breaking, the same
  as for any public path. The map itself is documentation and is not a
  public export.

## Change Types

Every contract-affecting change must be classified in `CHANGELOG.md` using one
of these labels:

- `additive`
- `semantic change`
- `breaking`

The required changelog prefix is:

`Contract change type:`

### Additive

Use `additive` when the change expands the contract without invalidating
existing consumer usage.

Examples:

- adding a new token namespace without changing existing ones
- adding a new token inside an existing family while preserving current names
  and meanings
- adding a new mode-aware semantic alias while preserving current paths
- adding new CSS variables or DTCG coverage without changing existing ones

### Semantic Change

Use `semantic change` when the path stays the same but the meaning, expectation,
or consumer interpretation changes in a meaningful way.

Examples:

- materially changing the intended semantic role of an existing token
- changing a token so downstream UI meaning shifts even if the path is stable
- changing protected semantic behavior with explicit approval
- changing mode behavior in a way that affects design intent but not the path

### Breaking

Use `breaking` when existing consumers may need code changes, migration work, or
contract updates.

Examples:

- renaming a public token path
- removing a public token
- removing a namespace
- changing exported root API shape
- changing mode names
- reintroducing banned namespace shapes such as `borders`

## Additive, Non-Breaking, And Breaking Rules

For this repository, "non-breaking" means one of two things:

- purely internal changes that do not alter the public contract
- additive changes that preserve all existing consumer paths and meanings

In practice:

- internal refactors with no public surface change are non-breaking
- additive public token additions are usually non-breaking and should be
  classified as `additive`
- semantic contract shifts are not breaking by path, but still require explicit
  classification as `semantic change`
- removals and renames are breaking

## Rename And Removal Policy

Public token renames and removals are breaking by default.

Rules:

- Do not rename public token paths in minor or patch releases.
- Do not remove public token paths in minor or patch releases.
- Do not remove public namespaces without a major-version decision.
- If a rename or removal is necessary, stage it through deprecation first when
  feasible.

## Deprecation Policy

### Lifecycle

Every token follows one of three states:

- **active** — the token is part of the stable public contract with no planned
  removal
- **deprecated** — the token is marked for future removal; it remains in the
  public export but consumers should migrate away from it
- **removed** — the token has been eliminated in a major release; its path is no
  longer part of the public contract

### Marking A Token Deprecated

To deprecate a token, add a `deprecated` object to its `metadata` block in the
source JSON:

```json
"someToken": {
  "value": "...",
  "metadata": {
    "deprecated": {
      "since": "2.x.0",
      "replacedBy": "new.token.path",
      "removeIn": "3.0.0"
    }
  }
}
```

Fields:

- `since` — the version when the deprecation was declared (required)
- `replacedBy` — the recommended replacement path, if one exists (optional)
- `removeIn` — the planned removal version (optional; sets a hard deadline for
  the `check:deprecation` gate)

`check:deprecation` will print a `[DEPRECATED]` warning for every token that
carries this marker, and will fail the check gate if the current package version
has reached or passed `removeIn`.

### Migration Window

- Deprecated tokens must remain in the public export for at least one minor
  release cycle before removal.
- Removal requires a major version bump and a `Contract change type: breaking`
  classification in `CHANGELOG.md`.
- When a `replacedBy` path is declared, the replacement must be stable before
  the deprecated token is removed.

### Deprecation Notice Format For CHANGELOG.md

Add a `### Deprecated` subsection under the affected version entry:

```markdown
### Deprecated

- `namespace.token.path` — deprecated in favor of `new.token.path`. Will be
  removed in vX.0.0.
```

If there is no direct replacement, omit the "in favor of" clause and document
the reason instead.

### Practical Rules

- Prefer additive aliasing before removal when the shape allows it.
- Keep deprecated paths working until the planned breaking release.
- Do not mark a token deprecated and remove it in the same release.

## Versioning Rules

This package follows SemVer for public token contract changes.

Guidance:

- Patch: internal fixes, validation improvements, doc clarifications, or
  generation fixes that do not change the public contract
- Minor: additive public token changes that preserve existing paths and
  semantics for current consumers
- Major: breaking public contract changes such as removals, renames, namespace
  changes, mode-name changes, or intentionally incompatible semantic contract
  shifts

If a change is hard to classify:

- default to the safer downstream interpretation
- document the assumption in the pull request and changelog

## Generated Output Rules

Generated outputs are part of the trust model for this repository.

Rules:

- `dist/` artifacts must stay in sync with source changes
- generated runtime tokens must stay aligned with generated TypeScript types
- CSS variables must stay aligned with runtime token meaning
- DTCG output must stay aligned with runtime token meaning
- generated outputs must not expose internal source wrappers as public runtime
  contract

## DTCG Design-Tool Export

`dist/tokens.dtcg.json` is generated by `scripts/build-dtcg.ts` in the
[W3C Design Tokens Community Group format](https://design-tokens.github.io/community-group/format/).
Every leaf is a `{ $value, $type }` object (plus `$description` where the source
token has one), mirroring the source token tree 1:1 under the same public
namespaces. `check:dtcg` validates every `$value` against its declared `$type`'s
structural shape; `check:dtcg-roundtrip` builds the file with a real DTCG
consumer (Style Dictionary) and asserts the rendered output is correct.

### Intentional Transformations

The generator applies structural transforms so `$value` matches the shape DTCG's
`$type` system expects, rather than emitting every value as a raw CSS string:

- **Aliases** (`{path.to.token}`): kept as the literal reference string in
  `$value` (valid DTCG alias syntax) — never resolved to a literal value. The
  `$type` is resolved from the alias _target's_ actual value shape (e.g.
  `animations.fadeIn.easing` is `"{transitions.easing.out}"` typed
  `cubicBezier`, not `string`), so a consumer's alias-resolution step lands on a
  correctly-typed token.
- **`zIndex.*` / `opacity.*`**: source values are numeric strings (`"1000"`,
  `"0.38"`); the DTCG `$value` is converted to an actual JSON number to match
  `$type: "number"`.
- **`transitions.easing.*`**: CSS `cubic-bezier(x1, y1, x2, y2)` strings (and
  the `"linear"` keyword, mapped to its mathematically equivalent
  `[0, 0, 1, 1]`) are parsed into a 4-number array to match
  `$type: "cubicBezier"`.
- **`typography.families.*`**: comma-separated CSS font stacks are split into an
  array of unquoted family names to match `$type: "fontFamily"`. The role
  families `heading` and `body` stay whole-value aliases.
- **`decorative.pattern.opacity.*`**: converted to JSON numbers, like
  `opacity.*`.
- **`shadows.*`, `component.modal.shadow`, `buttons.cta.shadow`**: CSS
  `box-shadow` strings are parsed into DTCG's structured shadow shape
  (`{ color, offsetX, offsetY, blur, spread }`, or an array of these for
  multi-layer shadows) to match `$type: "shadow"`. This transform is
  path-scoped, not shape-detected, so composite alpha-colors that happen to
  contain a `/ <alpha>` suffix (e.g. `surface.overlay`, `buttons.*.focusRing`)
  are never mistaken for a shadow and stay `$type: "color"`.
- **`surface.hero`, `decorative.gradient.*`**: CSS `linear-gradient(...)`
  and `radial-gradient(...)` strings are parsed into DTCG's `gradient` `$type` — an array of
  `{ color, position }` stops, with `position` normalized from a CSS percentage
  to a 0–1 number — per the
  [DTCG Format Module's gradient type](https://www.designtokens.org/tr/drafts/format/#gradient)
  (stable as of the 2025.10 draft). Each stop's `color` keeps the literal
  `{path}` alias reference where the source uses one, consistent with every
  other composite type here.

### Unsupported Source Shapes

- **`shadows.none`** (and any other single-keyword shadow-family value with no
  parseable offset/blur/spread/color layers) has no structural DTCG shadow
  representation and is left as `$type: "string"` rather than forced into a
  shadow shape it doesn't have.
- **`shadows.inset.*`**: the leading CSS `inset` keyword makes each layer
  fail the numeric-offset-first shadow-layer pattern above, so these values
  are left as `$type: "string"` rather than forced into a shadow shape the
  parser doesn't recognize.
- **Gradient angle/direction**: the DTCG `gradient` `$type` represents color
  stops only — it has no field for CSS gradient geometry (angle, shape,
  repeating). `surface.hero`'s `135deg` direction is therefore dropped when
  converting to DTCG; a downstream consumer reconstructing CSS from the DTCG
  value must supply its own direction (Spectre's linear gradients are always
  `135deg`; `decorative.gradient.wash` is a radial ellipse from the top centre)
  or use `dist/index.css`, which keeps the full gradient string.
- **`fontWeight`**: DTCG permits either a number or one of a small set of CSS
  keyword strings (e.g. `"bold"`); this repo only ever emits numeric weights, so
  the generator does not need to special-case keyword weights, but
  `check-dtcg-conformance.ts`'s validator accepts both shapes.

## Live Downstream Compatibility

`scripts/check-downstream-compat.ts` (`npm run check:downstream`) packs this
repo into a real npm tarball and, for each of `spectre-ui`, `spectre-ui-astro`,
and `spectre-components` present as a sibling repo on disk, installs that
tarball and runs the sibling's own `npm run check` — the same gate that repo
runs on every one of its own changes. This is the ecosystem contract authority
for compatibility: it validates against each downstream package's real build,
lint, type, and test suite, not a repository-local guess at what they need.

Rules:

- Each sibling repo must have a clean working tree before this check runs
  against it; a dirty tree is skipped rather than risking the check's restore
  step reverting uncommitted work.
- The sibling's `package.json`/`package-lock.json` are always restored to their
  committed state afterward via `git checkout` + `npm install`, whether the
  check passes or fails.
- This check requires the sibling repos to exist as local checkouts alongside
  this one; it is not part of `npm run check` and is not expected to run in
  every environment (e.g. CI that only checks out this repo). Repository-local
  fixtures (`check:consumer`, `check:integration`) remain the fast,
  always-available compatibility signal; this check is the pre-release
  confirmation against real consumers.
- A concrete failure surfaced here — a real downstream build/type/lint/test
  break caused by a token contract change — needs a fix before release. This
  check guards compatibility; it is not the source of new tokens. Additions
  follow "Contract Expansion Policy" below.

`npm run audit:downstream` (`scripts/audit-downstream-redeclarations.ts`) is
the read-only counterpart to this check: for each of `spectre-ui`,
`spectre-ui-astro`, `spectre-components`, and `spectre-base` present as a
sibling repo on disk, it greps that repo's `src/` tree for raw (non-`var()`)
`--sp-*` redeclarations, hardcoded hex/px/rem literals, and workaround-flavored
comments, and prints a report — one finding per line, with no fixed
allowlist. It never installs into, writes to, or otherwise mutates a sibling
repo, is not part of `npm run check`, and does not make any consumer-specific
file part of this package's public contract. Every finding needs a human
read: most are legitimate consumer-owned geometry (an icon's `1em` box, a
`transparent` outline background) with no action needed; a real hit is one
more input to "Contract Expansion Policy" below, filed under `TODO.md`
"Requested by Downstream" or fixed directly.

## Downstream Consumer Expectations

Downstream packages may rely on this repo to provide:

- stable semantic token paths
- stable top-level namespaces
- consistent generated CSS variables
- consistent DTCG token values
- mode-aware semantic tokens under `modes`

Downstream packages should not:

- redefine Spectre token meaning locally when a public semantic token already
  exists
- treat `example/` as a public contract surface
- depend on source-only generation wrappers
- assume undocumented token paths are stable

## Integration Constraints

These rules apply when this package is used alongside `spectre-ui` or any other
downstream consumer. They are part of the public contract.

### CSS Variable Namespace

All CSS custom properties generated by this package use the `--sp-` prefix.

Rules:

- Consumers must not define their own `--sp-*` variables in the same stylesheet
  scope. Doing so risks silently overriding or being overridden by Spectre token
  values.
- If a consumer needs to extend the variable set, use a distinct prefix.
- Mode blocks target `[data-spectre-theme="dark"]`, `"high-contrast"`,
  `"light"`, and `"system"`, on the root and on any descendant element. Each
  block declares every mode-varying variable, so the attribute switches the
  full mode for that subtree. Consumers must not apply the attribute to
  elements that are not intended to receive the full token set for that mode.
  `system` takes the light values, and the dark values under
  `@media (prefers-color-scheme: dark)`. With no attribute, the page is light.
- High-contrast mode is the `high-contrast` attribute value. Every text pair
  it renders must meet 7:1, including the `modes.highContrast.buttons`,
  `.link`, and `.forms.{valid,invalid}` overrides, and `check:contrast`
  enforces it.
- `[data-spectre-density="compact"]` re-points `--sp-control-{sm,md,lg}-*` at
  the `--sp-control-compact-*` values on whatever element carries it.

### Semantic Token Meaning

Rules:

- Consumers must not locally reinterpret the meaning of a public semantic token.
  If `surface.card` is consumed, it must be used as a card background — not
  repurposed as a different surface role.
- If an existing semantic token does not fit the consumer use case, request a
  new semantic token through the normal additive process rather than redefining
  the existing one locally.
- Mode-aware tokens under `modes.default` and `modes.dark` must not be mixed
  with hardcoded palette values in the same component unless the consumer is
  intentionally opting out of semantic abstraction for that element.

### Token Path Stability Expectations

- Consumers may depend on all paths listed in `contract.manifest.json` as stable
  across minor and patch releases.
- Paths not listed in the manifest are internal and may change without notice.
- Deprecated token paths remain stable until their declared `removeIn` version.

## Review Requirements For Contract-Impacting Changes

Before a contract-impacting change merges:

1. Update token source data in `tokens/` when the change is token-driven.
2. Update `contract.manifest.json` if public namespaces, required outputs, or
   protected semantic rules change.
3. Regenerate outputs with `npm run build`.
4. Run `npm run check`.
5. Confirm protected semantic groups were not changed without explicit approval.
6. Update `README.md` and this document if operator guidance changed.
7. Add a changelog note with `Contract change type: additive`,
   `Contract change type: semantic change`, or `Contract change type: breaking`.
8. Confirm the change does not expand this repo into downstream UI or adapter
   responsibilities.

## Contract Expansion Policy

This package leads the Spectre system. It is expected to grow the token
surface ahead of downstream demand, per the companywide "Proactive
Innovation" rule in the company `AGENTS.md`. There is no evidence gate: a
contract addition needs sound design judgment and one line of intent, not
proof that a consumer already asked for it.

Good reasons to add tokens, any one of which is enough:

- **Completing a vocabulary** — a missing state, mode, size step, or role in
  a family that already exists (hover without active, light without dark).
- **Covering an established pattern** — a component or role that mature
  design systems routinely provide and Spectre does not yet.
- **Setting up the roadmap** — tokens a planned `spectre-ui` recipe,
  component, or theme will need.
- **Input from downstream** — a request under `TODO.md` "Requested by
  Downstream" or an `npm run audit:downstream` finding. Still welcome, never
  required.

Every addition lands the same way: source tokens, manifest authority,
runtime/types, CSS, DTCG, docs, a passing `npm run check`, and a classified
`[Unreleased]` changelog entry whose first line says what the addition is
for. Once published, it appears in `DOWNSTREAM_PARITY.md`, and downstream
repos pick it up as their own backlog through `npm run audit:parity`.

What does not change: additions are additive by default, breaking changes
are classified `breaking`, the protected families (`success`, `warning`,
`danger`, CTA/brand) need Bradley Potts's approval, and this package defines
token meaning, not component structure.

## Acceptable Changes

- adding a new semantic token that does not alter existing paths
- adding a new raw palette value while preserving current semantic contracts
- tightening validation so contract drift fails sooner
- documenting an existing public namespace that was already exported
- adding an alias path during a planned deprecation window
- adding new CSS or DTCG coverage for an already-public token group

## Unacceptable Changes

- changing protected semantic groups without explicit approval
- renaming a public token path in a non-major release
- removing a public token path in a non-major release
- changing token meaning in a way that is undocumented and unclassified
- hand-editing generated outputs as if they were source of truth
- reintroducing `spacing` or `borders` as public contract namespaces
- moving token ownership into downstream UI structure or framework adapters

## Operating Principle

When there is tension between convenience and contract safety, choose contract
clarity and downstream trust.
