import { describe, it, expect } from 'vitest'
import { generateCssVariables, tokens } from '../src/index'
import type { TypographyRoleEntry } from '../src/types'

const HEADING_LEVELS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const

const REFERENCE_PATTERN = /^\{([^}]+)\}$/

const resolveReference = (value: string): string => {
  const match = value.match(REFERENCE_PATTERN)
  if (!match) return value
  const resolved = match[1]!
    .split('.')
    .reduce<unknown>((acc, key) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[key] : undefined), tokens)
  expect(resolved).not.toBeUndefined()
  return String(resolved)
}

const resolveRole = (entry: TypographyRoleEntry) => ({
  fontSize: resolveReference(entry.fontSize),
  lineHeight: resolveReference(entry.lineHeight),
  fontWeight: entry.fontWeight,
  letterSpacing: resolveReference(entry.letterSpacing)
})

describe('typography.heading / typography.body roles', () => {
  const css = generateCssVariables(tokens)

  it('emits the heading family reference and resolved size/line-height/weight/letter-spacing for every heading level', () => {
    HEADING_LEVELS.forEach((level) => {
      const entry = resolveRole(tokens.typography.heading[level])
      expect(css).toContain(`--sp-heading-${level}-family: var(--sp-font-family-heading);`)
      expect(css).toContain(`--sp-heading-${level}-size: ${entry.fontSize}`)
      expect(css).toContain(`--sp-heading-${level}-line-height: ${entry.lineHeight}`)
      expect(css).toContain(`--sp-heading-${level}-weight: ${entry.fontWeight}`)
      expect(css).toContain(`--sp-heading-${level}-letter-spacing: ${entry.letterSpacing}`)
    })
  })

  it('emits the body family reference and resolved size/line-height/weight/letter-spacing for body', () => {
    const entry = resolveRole(tokens.typography.body)
    expect(css).toContain('--sp-body-family: var(--sp-font-family-body);')
    expect(css).toContain(`--sp-body-size: ${entry.fontSize}`)
    expect(css).toContain(`--sp-body-line-height: ${entry.lineHeight}`)
    expect(css).toContain(`--sp-body-weight: ${entry.fontWeight}`)
    expect(css).toContain(`--sp-body-letter-spacing: ${entry.letterSpacing}`)
  })

  it('points the heading and body role families at the sans stack by default', () => {
    expect(css).toContain('--sp-font-family-heading: var(--sp-font-family-sans);')
    expect(css).toContain('--sp-font-family-body: var(--sp-font-family-sans);')
  })

  it('never leaks an unresolved token reference into heading/body CSS variables', () => {
    const roleLines = css
      .split('\n')
      .filter((line) => /--sp-(heading|body)-/.test(line))

    roleLines.forEach((line) => {
      expect(line).not.toContain('{')
      expect(line).not.toContain('}')
    })
  })

  it('derives only the family field through a var() indirection to another --sp-font-* variable', () => {
    const roleLines = css
      .split('\n')
      .filter((line) => /--sp-(heading|body)-/.test(line) && !/-family:/.test(line))

    roleLines.forEach((line) => {
      expect(line).not.toContain('var(--sp-font-')
    })
  })
})
