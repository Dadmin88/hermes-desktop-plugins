import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../plugin.js', import.meta.url), 'utf8')
const manifest = JSON.parse(readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'))
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

assert.match(source, /id:\s*ID/)
assert.match(source, /const ID = 'goal-progress'/)
assert.match(source, /area:\s*PANES_AREA/)
assert.match(source, /dock:\s*\{ pane: 'workspace', pos: 'bottom' \}/)
assert.match(source, /height:\s*'128px'/)
assert.match(source, /STATUSBAR_AREAS\.left : STATUSBAR_AREAS\.right/)
assert.match(source, /ctx\.storage\.get\('placement', 'pane'\)/)
assert.match(source, /ctx\.storage\.set\('placement', value\)/)
assert.match(source, /placementButton\('Pane', 'pane'/)
assert.match(source, /placementButton\('Left', 'status-left'/)
assert.match(source, /placementButton\('Right', 'status-right'/)
assert.match(source, /host\.request\('slash\.exec', \{ command: 'goal status', session_id: sessionId \}\)/)
assert.match(source, /host\.state\.focusedSessionId/)
assert.match(source, /host\.onEvent\('status\.update'/)
assert.match(source, /refetchInterval:\s*busy \? 3_000 : POLL_MS/)
assert.match(source, /Approximate progress uses the goal turn budget/)
assert.doesNotMatch(source, /https?:\/\//)
assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b/i)

const imports = [...source.matchAll(/from\s+['"]([^'"]+)['"]/g)].map(match => match[1])
assert.deepEqual([...new Set(imports)].sort(), ['@hermes/plugin-sdk', 'react', 'react/jsx-runtime'])
assert.equal(manifest.hermesDesktop.type, 'runtime-plugin')
assert.equal(manifest.hermesDesktop.buildRequired, false)
assert.equal(pkg.private, true)

console.log('contract validation passed')
