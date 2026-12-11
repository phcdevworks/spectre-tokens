# Spectre Tokens Execution Todo

Phases 1 through 17 are complete — see [ROADMAP.md](ROADMAP.md) for the full
delivery history and [CHANGELOG.md](CHANGELOG.md) for release-by-release detail.

Contract additions are proactive — see `TOKEN_CONTRACT.md` "Contract Expansion
Policy." This package leads; downstream catches up through
`DOWNSTREAM_PARITY.md` and `npm run audit:parity`.

## Requested by Downstream

- [ ] **Give `form.valid` and `form.invalid` dark-mode backgrounds.** Filed
  2026-12-10 by `spectre-ui`. `--sp-form-valid-bg` (`#f0fdf4`) and
  `--sp-form-invalid-bg` (`#fef2f2`) keep their light values in the dark and
  system-dark blocks, while `--sp-form-default-text` switches to `#eef1f6`.
  A success or error `sp-input` in dark mode therefore shows near-white
  typed text on a pale fill (about 1:1). Seen in
  `spectre-ui/examples/tokens-4-19-verification.html?theme=dark`.
  - **Ask:** mode-aware `form.valid.bg` and `form.invalid.bg` (and check the
    paired borders and text) so `form.default.text` reads at least 4.5:1 on
    them in every mode, with `check:contrast` covering the pairs.
  - **Link back:** `spectre-ui` consumes them unchanged through
    `--sp-component-input-role-bg-success` and `-error`; no UI change needed
    once the tokens ship.

- [ ] **Brand icon box roles.** Filed 2026-12-11 by `spectre-base` for a
  downstream child theme. Every icon box variant maps to a status colour or
  a button role, and the default `primary` resolves to `--sp-icon-box-icon-default`
  (sky, `#0369a1`), not the brand scale (`--sp-color-brand-600`, `#1f57db`).
  The child theme colours its own projected SVG under a stat-tile selector
  as a workaround.
  - **Ask:** icon box `brand` bg and icon roles (brand-50 background,
    brand-600 glyph in light mode, with a matching dark-mode pair) that pass
    `check:contrast`.
  - **Link back:** `spectre-ui` then adds `sp-iconbox--brand` to the iconbox
    recipe, and `spectre-components` accepts `variant="brand"` on
    `sp-icon-box`.

- [ ] **Soft background wash for heroes and section bands.** Filed
  2026-12-11 by `spectre-base` for downstream redesigns that want a hero
  (and inset section bands) on a pale brand wash with a soft radial glow
  that fades to the page surface. Nothing in the tokens or `sp-section`
  expresses this, so a child theme would hand-write a `radial-gradient()`
  per page.
  - **Ask:** first decide whether the wash belongs to the system or stays a
    brand choice in each child theme. If it belongs to the system, add a
    gradient token (e.g. `--sp-gradient-wash`) built from the brand scale and
    the page surface, with a dark-mode value.
  - **Link back:** `spectre-ui` then adds an `sp-bg-gradient-wash` utility
    and a section background option, and `spectre-components` exposes
    `background="plain" | "wash"` on `sp-section`.
