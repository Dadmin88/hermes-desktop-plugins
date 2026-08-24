import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

let source = readFileSync(new URL('../plugin.js', import.meta.url), 'utf8')
source = source
  .replace(/import\s*\{[\s\S]*?\}\s*from\s*'@hermes\/plugin-sdk'\s*/m, '')
  .replace(/import\s*\{[\s\S]*?\}\s*from\s*'react'\s*/m, '')
  .replace(/import\s*\{[\s\S]*?\}\s*from\s*'react\/jsx-runtime'\s*/m, '')
  .replace(/export default plugin\s*$/, 'return { parseGoalStatus, plugin }')

const activeLine = '⊙ Goal (active, 3/20 turns, 2 subgoals, contract): Ship a compact goal widget'
const pausedLine = '⏸ Goal (paused, 9/20 turns — user-paused): Ship a compact goal widget'
const doneLine = '✓ Goal done (7/20 turns): Ship a compact goal widget'

const atom = initial => {
  let value = initial
  const listeners = new Set()
  return {
    get: () => value,
    set: next => {
      value = next
      for (const listener of listeners) listener(next)
    },
    listen: listener => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    }
  }
}
const stateAtom = value => ({ get: () => value })
const host = {
  state: {
    activeSessionId: stateAtom('session-1'),
    busy: stateAtom(false),
    focusedSessionId: stateAtom('session-1')
  },
  request: async () => ({ output: activeLine }),
  onEvent: () => () => undefined
}
const queryClient = { invalidateQueries: async () => undefined }
const useValue = store => store.get()
const useQuery = () => ({ data: null, refetch: async () => undefined })
const useEffect = () => undefined
const useState = initial => [initial, () => undefined]
const haptic = () => undefined
const passthrough = props => props.children
const Dialog = passthrough
const DialogContent = passthrough
const DialogHeader = passthrough
const DialogTitle = passthrough
const Fragment = passthrough
const Tip = passthrough
const jsx = (type, props) => (typeof type === 'function' ? type(props || {}) : { type, props: props || {} })
const jsxs = jsx
const PANES_AREA = 'panes'
const STATUSBAR_AREAS = { left: 'status:left', right: 'status:right' }

const load = new Function(
  'Dialog',
  'DialogContent',
  'DialogHeader',
  'DialogTitle',
  'PANES_AREA',
  'STATUSBAR_AREAS',
  'Tip',
  'atom',
  'haptic',
  'host',
  'queryClient',
  'useQuery',
  'useValue',
  'useEffect',
  'useState',
  'Fragment',
  'jsx',
  'jsxs',
  source
)
const { parseGoalStatus, plugin } = load(
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  PANES_AREA,
  STATUSBAR_AREAS,
  Tip,
  atom,
  haptic,
  host,
  queryClient,
  useQuery,
  useValue,
  useEffect,
  useState,
  Fragment,
  jsx,
  jsxs
)

assert.deepEqual(parseGoalStatus('No active goal. Set one with /goal <text>.'), null)
assert.deepEqual(parseGoalStatus(activeLine), {
  line: activeLine,
  percent: 15,
  status: 'active',
  subgoals: 2,
  title: 'Ship a compact goal widget',
  total: 20,
  used: 3
})
assert.equal(parseGoalStatus(pausedLine).status, 'paused')
assert.equal(parseGoalStatus(pausedLine).percent, 45)
assert.equal(parseGoalStatus(doneLine).status, 'done')
assert.equal(parseGoalStatus(doneLine).percent, 35)
assert.equal(parseGoalStatus('⊙ Goal set (20-turn budget): Build it').percent, 4)

const contributions = []
const storage = new Map()
const disposers = []
const ctx = {
  storage: {
    get: (key, fallback) => storage.has(key) ? storage.get(key) : fallback,
    set: (key, value) => storage.set(key, value)
  },
  register: contribution => {
    contributions.push(contribution)
    return () => {
      const index = contributions.indexOf(contribution)
      if (index >= 0) contributions.splice(index, 1)
    }
  },
  onDispose: disposer => disposers.push(disposer)
}
plugin.register(ctx)
assert.equal(contributions.length, 1)
assert.equal(contributions[0].area, 'panes')
assert.deepEqual(contributions[0].data.dock, { pane: 'workspace', pos: 'bottom' })
assert.equal(contributions[0].data.height, '128px')

const paneTree = contributions[0].render()
assert.equal(paneTree.type, 'div')
const controls = paneTree.props.children[1]
const group = controls.props && controls.props.children
const leftButton = (group && group.props && group.props.children || []).find(node => node.props.children === 'Left')
leftButton.props.onClick()
assert.equal(storage.get('placement'), 'status-left')
assert.equal(contributions.length, 1)
assert.equal(contributions[0].area, 'status:left')
assert.doesNotThrow(() => contributions[0].render())

for (const dispose of disposers) dispose()
assert.equal(contributions.length, 0)

// Simulate Reload desktop plugins: evaluate a fresh module (fresh atoms and
// listeners), but keep the same namespaced storage. The new registration must
// restore the placement selected by the previous module instance.
const { plugin: reloadedPlugin } = load(
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  PANES_AREA,
  STATUSBAR_AREAS,
  Tip,
  atom,
  haptic,
  host,
  queryClient,
  useQuery,
  useValue,
  useEffect,
  useState,
  Fragment,
  jsx,
  jsxs
)
const reloadDisposers = []
reloadedPlugin.register({
  ...ctx,
  onDispose: disposer => reloadDisposers.push(disposer)
})
assert.equal(contributions.length, 1)
assert.equal(contributions[0].area, 'status:left')
assert.equal(storage.get('placement'), 'status-left')
for (const dispose of reloadDisposers) dispose()

console.log('parser, placement persistence, and render smoke passed')
