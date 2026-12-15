import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const exampleDir = resolve(here, '../example')
const css = readFileSync(resolve(here, '../dist/index.css'), 'utf8')

const defined = new Set([...css.matchAll(/(--sp-[a-z0-9-]+):/g)].map(([, name]) => name))
const failures: string[] = []
let checked = 0

for (const file of readdirSync(exampleDir).filter((entry) => entry.endsWith('.html'))) {
  const html = readFileSync(join(exampleDir, file), 'utf8')
  if (!html.includes('href="../dist/index.css"')) {
    failures.push(`${file}: does not load ../dist/index.css`)
  }
  for (const [, name] of html.matchAll(/var\((--sp-[a-z0-9-]+[a-z0-9])\)/g)) {
    checked++
    if (!defined.has(name)) failures.push(`${file}: var(${name}) is not defined in dist/index.css`)
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}

console.log(`Example references check passed (${checked} variable references resolve).`)
