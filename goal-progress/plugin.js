import {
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
  useValue
} from '@hermes/plugin-sdk'
import { useEffect, useState } from 'react'
import { Fragment, jsx, jsxs } from 'react/jsx-runtime'

const ID = 'goal-progress'
const QUERY_ROOT = 'goal-progress'
const POLL_MS = 5_000
const PLACEMENTS = new Set(['pane', 'status-left', 'status-right'])
const $placement = atom('pane')

function firstLine(value) {
  return String(value || '').replace(/\r/g, '').trim().split('\n')[0]?.trim() || ''
}

function parseGoalStatus(output) {
  const line = firstLine(output)
  if (!line || /^No (?:active )?goal\b/i.test(line) || /^✓ Goal cleared\b/i.test(line)) return null

  const turns = line.match(/(\d+)\s*\/\s*(\d+)\s+turns?/i)
  const budget = line.match(/\((\d+)-turn budget\)/i)
  const used = turns ? Number(turns[1]) : 0
  const total = turns ? Number(turns[2]) : budget ? Number(budget[1]) : 0
  const subgoals = Number(line.match(/,\s*(\d+)\s+subgoals?/i)?.[1] || 0)
  const status = /^✓/.test(line)
    ? 'done'
    : /^⏸/.test(line)
      ? 'paused'
      : /^⏳/.test(line)
        ? 'waiting'
        : 'active'

  const title =
    line.match(/^⊙ Goal set(?:\s*\([^)]*\))?:\s*(.+)$/i)?.[1]?.trim() ||
    line.match(/\):\s*(.+)$/)?.[1]?.trim() ||
    line.match(/^Goal(?:\s*\([^)]*\))?:\s*(.+)$/i)?.[1]?.trim() ||
    'Standing goal'

  const budgetPercent = total > 0 ? Math.round((used / total) * 100) : 0
  const percent = Math.max(status === 'done' ? 0 : 4, Math.min(status === 'done' ? 100 : 96, budgetPercent))

  return { line, percent, status, subgoals, title, total, used }
}

async function fetchGoal(sessionId) {
  if (!sessionId) return null
  const result = await host.request('slash.exec', { command: 'goal status', session_id: sessionId })
  return parseGoalStatus(result?.output)
}

function progressColor(status) {
  if (status === 'done') return 'var(--ui-success)'
  if (status === 'paused' || status === 'waiting') return 'var(--ui-warning)'
  return 'var(--ui-accent)'
}

function statusLabel(status) {
  if (status === 'done') return 'done'
  if (status === 'paused') return 'paused'
  if (status === 'waiting') return 'waiting'
  return 'active'
}

function GoalProgressChip({ onActivate }) {
  const sessionAtom = host.state.focusedSessionId || host.state.activeSessionId
  const sessionId = useValue(sessionAtom)
  const busy = useValue(host.state.busy)
  const query = useQuery({
    queryKey: [QUERY_ROOT, sessionId],
    queryFn: () => fetchGoal(sessionId),
    enabled: Boolean(sessionId),
    refetchInterval: busy ? 3_000 : POLL_MS,
    staleTime: 1_000,
    retry: false
  })

  useEffect(() => {
    if (sessionId) void query.refetch()
  }, [sessionId])

  const goal = query.data
  const exact = goal?.total > 0 ? `${goal.used}/${goal.total} turns` : goal ? statusLabel(goal.status) : 'no standing goal'
  const subgoalText = goal?.subgoals > 0 ? ` · ${goal.subgoals} subgoal${goal.subgoals === 1 ? '' : 's'}` : ''
  const tooltip = goal
    ? `${goal.title}\n${statusLabel(goal.status)} · ${exact}${subgoalText}\nApproximate progress uses the goal turn budget; completion may happen earlier.`
    : 'No standing goal in the focused chat. Set one with /goal <text>.'
  const color = goal ? progressColor(goal.status) : 'var(--ui-text-quaternary)'
  const percent = goal?.percent || 0

  return jsx(Tip, {
    label: tooltip,
    children: jsxs('button', {
      type: 'button',
      'aria-label': goal
        ? `Goal progress: ${goal.title}, approximately ${goal.percent}%`
        : 'Goal progress: no standing goal',
      onClick: () => {
        haptic('tap')
        if (onActivate) onActivate()
        else void query.refetch()
      },
      style: {
        alignItems: 'center',
        background: 'transparent',
        border: 0,
        color: 'var(--ui-text-tertiary)',
        cursor: 'pointer',
        display: 'inline-flex',
        gap: '6px',
        height: '100%',
        minWidth: '116px',
        padding: '0 10px',
        width: '100%'
      },
      children: [
        jsx('span', { 'aria-hidden': true, style: { color, fontSize: '10px' }, children: '◎' }),
        jsx('span', {
          'aria-hidden': true,
          style: {
            background: 'var(--ui-stroke-secondary)',
            borderRadius: '999px',
            height: '4px',
            overflow: 'hidden',
            width: '64px'
          },
          children: jsx('span', {
            style: {
              background: color,
              borderRadius: 'inherit',
              display: 'block',
              height: '100%',
              transition: 'width 220ms ease',
              width: `${percent}%`
            }
          })
        }),
        jsx('span', {
          style: { fontSize: '10px', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
          children: goal ? (goal.total > 0 ? `${goal.used}/${goal.total}` : `${goal.percent}%`) : '—'
        })
      ]
    })
  })
}

function placementButton(label, value, placement, setPlacement) {
  const active = placement === value
  return jsx('button', {
    type: 'button',
    onClick: () => setPlacement(value),
    'aria-pressed': active,
    style: {
      background: active ? 'var(--ui-accent)' : 'transparent',
      border: '1px solid var(--ui-stroke-secondary)',
      borderRadius: '4px',
      color: active ? 'var(--ui-accent-foreground)' : 'var(--ui-text-tertiary)',
      cursor: 'pointer',
      fontSize: '10px',
      height: '22px',
      padding: '0 7px'
    },
    children: label
  })
}

function PlacementControls({ placement, setPlacement }) {
  return jsxs('div', {
    role: 'group',
    'aria-label': 'Goal Progress placement',
    style: { display: 'inline-flex', flexShrink: 0, gap: '4px' },
    children: [
      placementButton('Pane', 'pane', placement, setPlacement),
      placementButton('Left', 'status-left', placement, setPlacement),
      placementButton('Right', 'status-right', placement, setPlacement)
    ]
  })
}

function GoalProgressDetails({ goal }) {
  if (!goal) {
    return jsx('div', { style: { color: 'var(--ui-text-tertiary)', fontSize: '11px' }, children: 'No standing goal in the focused chat.' })
  }

  const color = progressColor(goal.status)
  const subgoalText = goal.subgoals > 0 ? ` · ${goal.subgoals} subgoal${goal.subgoals === 1 ? '' : 's'}` : ''

  const bar = jsx('span', {
    style: {
      background: 'var(--ui-stroke-secondary)',
      borderRadius: '999px',
      height: '4px',
      overflow: 'hidden',
      flex: 1
    },
    children: jsx('span', {
      style: {
        background: color,
        borderRadius: 'inherit',
        display: 'block',
        height: '100%',
        transition: 'width 220ms ease',
        width: `${goal.percent}%`
      }
    })
  })

  return jsxs('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px' }, children: [
    jsx('div', { style: { fontSize: '11px', fontWeight: 600 }, children: goal.title }),
    jsxs('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', fontSize: '10px' }, children: [
      jsx('span', { style: { color }, children: statusLabel(goal.status) }),
      jsxs('span', { children: [`${goal.used}/${goal.total} turns`, subgoalText] }),
    ] }),
    jsxs('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', fontSize: '10px', color: 'var(--ui-text-tertiary)' }, children: [
      bar,
      jsxs('span', { style: { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }, children: [goal.percent, '%'] }),
    ] }),
    jsx('div', { style: { fontSize: '9px', color: 'var(--ui-text-quaternary)' }, children: 'Approximate progress uses the goal turn budget; completion may happen earlier.' })
  ] })
}

function GoalProgressPane({ setPlacement }) {
  const placement = useValue($placement)
  const sessionAtom = host.state.focusedSessionId || host.state.activeSessionId
  const sessionId = useValue(sessionAtom)
  const busy = useValue(host.state.busy)
  const query = useQuery({
    queryKey: [QUERY_ROOT, sessionId],
    queryFn: () => fetchGoal(sessionId),
    enabled: Boolean(sessionId),
    refetchInterval: busy ? 3_000 : POLL_MS,
    staleTime: 1_000,
    retry: false
  })

  useEffect(() => {
    if (sessionId) void query.refetch()
  }, [sessionId])

  const goal = query.data

  return jsxs('div', {
    style: {
      alignItems: 'center',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      height: '100%',
      justifyContent: 'center',
      minWidth: 0,
      padding: '10px',
      width: '100%'
    },
    children: [
      jsx(GoalProgressDetails, { goal }),
      jsx('div', { style: { display: 'flex', justifyContent: 'center' }, children: jsx(PlacementControls, { placement, setPlacement }) })
    ]
  })
}

function GoalProgressStatus({ setPlacement }) {
  const placement = useValue($placement)
  const [open, setOpen] = useState(false)
  const sessionAtom = host.state.focusedSessionId || host.state.activeSessionId
  const sessionId = useValue(sessionAtom)
  const busy = useValue(host.state.busy)
  const query = useQuery({
    queryKey: [QUERY_ROOT, sessionId],
    queryFn: () => fetchGoal(sessionId),
    enabled: Boolean(sessionId),
    refetchInterval: busy ? 3_000 : POLL_MS,
    staleTime: 1_000,
    retry: false
  })

  useEffect(() => {
    if (sessionId) void query.refetch()
  }, [sessionId])

  const goal = query.data

  return jsxs(Fragment, {
    children: [
      jsx(GoalProgressChip, { onActivate: () => setOpen(true) }),
      jsx(Dialog, {
        open,
        onOpenChange: setOpen,
        children: jsx(DialogContent, {
          children: jsxs(Fragment, {
            children: [
              jsx(DialogHeader, { children: jsx(DialogTitle, { children: 'Goal Progress' }) }),
              jsx(GoalProgressDetails, { goal }),
              jsx('div', { style: { display: 'flex', justifyContent: 'center', marginTop: '10px' }, children: jsx(PlacementControls, { placement, setPlacement }) })
            ]
          })
        })
      })
    ]
  })
}

const plugin = {
  id: ID,
  name: 'Goal Progress',
  version: '1.0.0',
  description: 'Compact approximate progress for the focused Hermes standing goal.',
  defaultEnabled: true,
  register(ctx) {
    host.onEvent('status.update', event => {
      if (event?.payload?.kind === 'goal') {
        void queryClient.invalidateQueries({ queryKey: [QUERY_ROOT] })
      }
    })

    const stored = ctx.storage.get('placement', 'pane')
    $placement.set(PLACEMENTS.has(stored) ? stored : 'pane')

    let disposePlacement = () => undefined
    const setPlacement = value => {
      if (!PLACEMENTS.has(value) || value === $placement.get()) return
      ctx.storage.set('placement', value)
      $placement.set(value)
    }
    const mountPlacement = placement => {
      disposePlacement()
      if (placement === 'pane') {
        disposePlacement = ctx.register({
          id: 'pane',
          area: PANES_AREA,
          order: 42,
          title: 'Goal Progress',
          data: {
            placement: 'bottom',
            dock: { pane: 'workspace', pos: 'bottom' },
            width: '220px',
            height: '128px'
          },
          render: () => jsx(GoalProgressPane, { setPlacement })
        })
      } else {
        disposePlacement = ctx.register({
          id: 'status',
          area: placement === 'status-left' ? STATUSBAR_AREAS.left : STATUSBAR_AREAS.right,
          order: 42,
          render: () => jsx(GoalProgressStatus, { setPlacement })
        })
      }
    }

    mountPlacement($placement.get())
    const unsubscribe = $placement.listen(mountPlacement)
    ctx.onDispose(unsubscribe)
    ctx.onDispose(() => disposePlacement())
  }
}

export default plugin
