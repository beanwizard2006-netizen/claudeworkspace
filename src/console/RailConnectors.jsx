import { CONNECTORS } from '../data/knowledge'
import { AGENTS } from '../data/agents'

// Minimal inline glyphs — bespoke, not icon-library defaults.
export const GLYPHS = {
  'con-claims': (
    <path d="M3 4h8l3 3v7H3V4zm8 0v3h3" fill="none" stroke="currentColor" strokeWidth="1.3" />
  ),
  'con-policy': (
    <>
      <rect x="3.5" y="3" width="10" height="12" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M6 6.5h5M6 9h5M6 11.5h3" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  'con-crm': (
    <>
      <circle cx="6" cy="6.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="8.5" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 14.5c.5-2.4 1.9-3.6 3.5-3.6s3 1.2 3.5 3.6M9.8 14.5c.3-1.7 1.1-2.7 2.2-2.7s1.9 1 2.2 2.7" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  'con-email': (
    <>
      <rect x="2.5" y="4.5" width="12" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3 5.5l5.5 4.5L14 5.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  'con-docs': (
    <>
      <path d="M4.5 2.8h6l2.5 2.5v9h-8.5v-11.5z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.8 5v10h7.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </>
  ),
  'con-reg': (
    <>
      <path d="M8.5 2.5v3M4 5.5l9-.01M5.2 5.5L3.5 9.5h3.4L5.2 5.5zM11.8 5.5l-1.7 4h3.4l-1.7-4z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5.5 14.5h6M8.5 5.5v9" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  'con-ml': (
    <>
      <circle cx="5.5" cy="6.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11.5" cy="6.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8.5" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 7.5L8 10.5M10 7.5L9 10.5" stroke="currentColor" strokeWidth="1" />
    </>
  ),
  'con-api': (
    <>
      <rect x="2.5" y="3.5" width="12" height="9.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 8h7M5 10h7" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="4" cy="7" r="0.8" fill="currentColor" />
      <circle cx="4" cy="9.5" r="0.8" fill="currentColor" />
    </>
  ),
  'con-analytics': (
    <>
      <path d="M3 11.5v-4h3v4M7.5 11.5v-6h3v6M12 11.5v-2.5h3v2.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3 11.5h12" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  'con-unstructured': (
    <>
      <path d="M3 5.5h5.5M3 8.5h5.5M3 11.5h5.5M9.5 5.5h3.5M9.5 8.5h3.5M9.5 11.5h3.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2.5 3h12v10h-12v-10z" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </>
  ),
}

function Connector({ con, pulse }) {
  return (
    <div className="relative px-3 py-[9px] rounded-lg hairline bg-panel overflow-hidden">
      <div className="flex items-center gap-2.5">
        <svg
          viewBox="0 0 17 17"
          className={
            'w-[17px] h-[17px] shrink-0 transition-colors duration-300 ' +
            (pulse ? 'text-cyanx' : 'text-dim')
          }
        >
          {GLYPHS[con.id]}
        </svg>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-medium text-body truncate">{con.name}</span>
            <span
              className={
                'w-[6px] h-[6px] rounded-full shrink-0 transition-all duration-300 ' +
                (pulse ? 'bg-cyanx shadow-[0_0_8px_#00D9E0]' : 'bg-[#2c2c3a]')
              }
            />
          </div>
          <div className="text-[10.5px] text-dim truncate leading-snug">
            {pulse ? (
              <span className="text-cyanx/90">↳ {pulse}</span>
            ) : (
              con.system
            )}
          </div>
        </div>
      </div>
      {pulse && (
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] overflow-hidden">
          <div className="sweep-bar h-full w-2/5 bg-gradient-to-r from-transparent via-cyanx to-transparent" />
        </div>
      )}
    </div>
  )
}

const STATUS_META = {
  running: { label: 'running', cls: 'text-mintx', dot: 'bg-mintx' },
  starting: { label: 'starting', cls: 'text-dim', dot: 'bg-[#2c2c3a]' },
  complete: { label: 'complete', cls: 'text-exl', dot: 'bg-exl' },
  idle: { label: 'ready', cls: 'text-dim', dot: 'bg-[#2c2c3a]' },
}

function AgentCard({ agent, state, onTrigger }) {
  const meta = STATUS_META[state.status] || STATUS_META.idle
  const showSteps = state.steps.length > 0
  return (
    <div className="px-3 py-[9px] rounded-lg hairline bg-panel">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[12.5px] font-medium text-body truncate">{agent.name}</div>
          <div className="text-[10.5px] text-dim truncate">{agent.pattern}</div>
        </div>
        {agent.mode === 'trigger' && state.status === 'idle' ? (
          <button
            onClick={() => onTrigger(agent.id)}
            className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-exl/15 text-exl hover:bg-exl/25 transition-colors border border-exl/30"
          >
            Run
          </button>
        ) : (
          <span className={'flex items-center gap-1.5 text-[10.5px] font-medium shrink-0 ' + meta.cls}>
            <span
              className={
                'w-[5px] h-[5px] rounded-full ' +
                meta.dot +
                (state.status === 'running' ? ' dot-live text-mintx' : '')
              }
            />
            {meta.label}
          </span>
        )}
      </div>
      {showSteps && (
        <div className="mt-2 space-y-[3px] border-l border-line pl-2.5">
          {state.steps.map((s, i) => (
            <div
              key={s.id}
              className={
                'text-[11px] leading-[1.45] transition-colors duration-300 ' +
                (i === state.steps.length - 1 && state.status === 'running'
                  ? 'text-body'
                  : 'text-dim')
              }
            >
              {s.text}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function RailConnectors({ connectorPulse, agents, onTrigger }) {
  return (
    <aside className="w-[276px] shrink-0 border-r border-line bg-[#0D0D13] flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        <section>
          <div className="kicker text-dim px-1 mb-2 flex items-center justify-between">
            <span>Sources</span>
            <span className="text-cyanx/80 normal-case tracking-normal font-sans font-medium">
              6 live
            </span>
          </div>
          <div className="space-y-[6px]">
            {CONNECTORS.map((c) => (
              <Connector key={c.id} con={c} pulse={connectorPulse[c.id]} />
            ))}
          </div>
        </section>

        <section>
          <div className="kicker text-dim px-1 mb-2 flex items-center justify-between">
            <span>Expert Agents</span>
            <span className="text-mintx/80 normal-case tracking-normal font-sans font-medium">
              traces live
            </span>
          </div>
          <div className="space-y-[6px]">
            {AGENTS.map((a) => (
              <AgentCard key={a.id} agent={a} state={agents[a.id]} onTrigger={onTrigger} />
            ))}
          </div>
        </section>
      </div>
    </aside>
  )
}
