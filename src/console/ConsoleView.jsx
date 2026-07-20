import { useState, useEffect, useRef, useCallback } from 'react'
import { useReducedMotion } from '../App'
import { AGENTS } from '../data/agents'
import { CONNECTORS } from '../data/knowledge'
import { resolveQuery, streamText, retrievalDelay } from '../engine/responder'
import RailConnectors from './RailConnectors'
import ContextGraph from './ContextGraph'
import ChatPanel from './ChatPanel'
import ContextPanel from './ContextPanel'
import ClaimExamples from './ClaimExamples'

// ---- agent runtime ----------------------------------------------------------
function useAgents() {
  const [agents, setAgents] = useState(() =>
    Object.fromEntries(
      AGENTS.map((a) => [a.id, { status: a.mode === 'loop' ? 'starting' : 'idle', steps: [] }])
    )
  )
  const aliveRef = useRef(true)
  const runRef = useRef(null)

  useEffect(() => {
    aliveRef.current = true
    const timeouts = new Set()
    const later = (fn, ms) => {
      const t = setTimeout(() => {
        timeouts.delete(t)
        if (aliveRef.current) fn()
      }, ms)
      timeouts.add(t)
    }

    const patch = (id, fn) =>
      setAgents((prev) => ({ ...prev, [id]: fn(prev[id]) }))

    function runScript(agent, scriptIdx) {
      const script = agent.scripts[scriptIdx % agent.scripts.length]
      patch(agent.id, (s) => ({ ...s, status: 'running', steps: [] }))
      let i = 0
      const next = () => {
        const [text, ms] = script[i]
        const stepId = `${agent.id}-${scriptIdx}-${i}`
        patch(agent.id, (s) => ({ ...s, steps: [...s.steps.slice(-2), { text, id: stepId }] }))
        i++
        if (i < script.length) later(next, ms)
        else {
          later(() => {
            patch(agent.id, (s) => ({ ...s, status: 'complete' }))
            if (agent.mode === 'loop') later(() => runScript(agent, scriptIdx + 1), 2800)
            else later(() => patch(agent.id, (s) => ({ ...s, status: 'idle', steps: [] })), 7000)
          }, 700)
        }
      }
      next()
    }
    runRef.current = runScript

    AGENTS.filter((a) => a.mode === 'loop').forEach((a, k) =>
      later(() => runScript(a, 0), 900 + k * 2100)
    )
    return () => {
      aliveRef.current = false
      timeouts.forEach(clearTimeout)
    }
  }, [])

  const trigger = useCallback((id) => {
    const agent = AGENTS.find((a) => a.id === id)
    if (agent && runRef.current) runRef.current(agent, 0)
  }, [])

  return { agents, trigger }
}

// ---- console ------------------------------------------------------------------
export default function ConsoleView() {
  const reducedMotion = useReducedMotion()
  const { agents, trigger } = useAgents()
  const engineRef = useRef(null)
  const [messages, setMessages] = useState([])
  const [busy, setBusy] = useState(false)
  const [connectorPulse, setConnectorPulse] = useState({}) // id -> label | null
  const [lastEvent, setLastEvent] = useState(null)
  const [stats, setStats] = useState({ nodes: 0, edges: 0 })
  const [context, setContext] = useState({ mode: 'idle' }) // idle | retrieving | result
  const [viewMode, setViewMode] = useState('console') // console | claims

  // continuous ingestion — connectors read & process, graph grows
  useEffect(() => {
    let alive = true
    let t
    const tick = () => {
      if (!alive) return
      const con = CONNECTORS[Math.floor(Math.random() * CONNECTORS.length)]
      const label = con.spawnLabels[Math.floor(Math.random() * con.spawnLabels.length)]
      engineRef.current?.ingest(con, label)
      setConnectorPulse((p) => ({ ...p, [con.id]: label }))
      setLastEvent({ connector: con.name, label, at: Date.now() })
      setTimeout(() => {
        if (alive) setConnectorPulse((p) => ({ ...p, [con.id]: null }))
      }, 1700)
      t = setTimeout(tick, 2300 + Math.random() * 1900)
    }
    t = setTimeout(tick, 1200)
    return () => {
      alive = false
      clearTimeout(t)
    }
  }, [])

  const send = useCallback(
    (raw) => {
      const text = raw.trim()
      if (!text || busy) return
      setBusy(true)
      setMessages((m) => [...m, { role: 'user', text }])
      setContext({ mode: 'retrieving', query: text })

      setTimeout(() => {
        const resp = resolveQuery(text)
        engineRef.current?.highlightPath(resp.path)
        setContext({ mode: 'result', query: text, resp })
        setMessages((m) => [
          ...m,
          { role: 'assistant', text: '', resp, streaming: true },
        ])
        const full = (resp.preamble || '') + resp.answer
        streamText(full, {
          reducedMotion,
          onChunk: (chunk) =>
            setMessages((m) => {
              const copy = [...m]
              const last = { ...copy[copy.length - 1] }
              last.text += chunk
              copy[copy.length - 1] = last
              return copy
            }),
          onDone: () => {
            setMessages((m) => {
              const copy = [...m]
              copy[copy.length - 1] = { ...copy[copy.length - 1], streaming: false }
              return copy
            })
            setBusy(false)
          },
        })
      }, reducedMotion ? 120 : retrievalDelay())
    },
    [busy, reducedMotion]
  )

  const rehighlight = useCallback((resp) => {
    engineRef.current?.highlightPath(resp.path)
    setContext({ mode: 'result', query: null, resp })
  }, [])

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* tab switcher */}
      <div className="shrink-0 border-b border-line bg-[#0A0A0F] px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setViewMode('console')}
          className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all ${
            viewMode === 'console'
              ? 'bg-exl text-white'
              : 'text-dim hover:text-body bg-transparent'
          }`}
        >
          Console
        </button>
        <button
          onClick={() => setViewMode('claims')}
          className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-all ${
            viewMode === 'claims'
              ? 'bg-exl text-white'
              : 'text-dim hover:text-body bg-transparent'
          }`}
        >
          Claims Explorer
        </button>
      </div>

      {/* main content */}
      <div className="flex-1 flex min-h-0 min-w-0">
        {viewMode === 'console' ? (
          <>
            <RailConnectors
              connectorPulse={connectorPulse}
              agents={agents}
              onTrigger={trigger}
            />
            <main className="flex-1 flex flex-col min-w-0 min-h-0">
              <ContextGraph
                engineRef={engineRef}
                reducedMotion={reducedMotion}
                lastEvent={lastEvent}
                stats={stats}
                onStats={setStats}
                retrieving={context.mode === 'retrieving'}
              />
              <ChatPanel messages={messages} busy={busy} onSend={send} onPath={rehighlight} />
            </main>
            <ContextPanel context={context} stats={stats} />
          </>
        ) : (
          <ClaimExamples />
        )}
      </div>
    </div>
  )
}
