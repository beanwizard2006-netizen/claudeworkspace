import { motion, AnimatePresence } from 'framer-motion'
import { DEFAULT_PANEL, CORE_NODES } from '../data/knowledge'
import { NODE_KIND } from '../design/tokens'

const nodeById = new Map(CORE_NODES.map((n) => [n.id, n]))

function PathSteps({ path }) {
  const steps = path.map((id) => nodeById.get(id)).filter(Boolean)
  return (
    <ol className="relative">
      {steps.map((n, i) => {
        const kind = NODE_KIND[n.kind] || NODE_KIND.info
        return (
          <motion.li
            key={n.id + i}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.14, duration: 0.3 }}
            className="relative flex items-start gap-2.5 pb-2.5 last:pb-0"
          >
            {i < steps.length - 1 && (
              <span className="absolute left-[4.5px] top-[14px] bottom-0 w-px bg-line" />
            )}
            <span
              className="mt-[4px] w-[10px] h-[10px] rounded-full shrink-0 border-2 border-ink"
              style={{ background: kind.color, boxShadow: `0 0 7px ${kind.color}66` }}
            />
            <div className="min-w-0">
              <div className="text-[12px] leading-tight text-body font-medium">{n.label}</div>
              <div className="text-[10px] uppercase tracking-wide2 text-dim mt-[1px]">
                {kind.label}
              </div>
            </div>
          </motion.li>
        )
      })}
    </ol>
  )
}

function SourceCard({ s, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + i * 0.16, duration: 0.32 }}
      className="px-3 py-2.5 rounded-lg hairline bg-panel"
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-[12px] font-medium text-body truncate">{s.name}</span>
        <span className="text-[10px] font-semibold text-exl tabular-nums shrink-0">{s.rel}%</span>
      </div>
      <div className="text-[10px] uppercase tracking-wide2 text-dim mb-1.5">{s.type}</div>
      <p className="text-[11.5px] leading-[1.55] text-mut">{s.snippet}</p>
      <div className="mt-2 h-[3px] rounded-full bg-raise overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${s.rel}%` }}
          transition={{ delay: 0.6 + i * 0.16, duration: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-exl to-exlBright"
        />
      </div>
    </motion.div>
  )
}

function IdleState({ stats }) {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-[13px] text-body font-medium mb-1">{DEFAULT_PANEL.title}</div>
        <p className="text-[12px] leading-relaxed text-mut">{DEFAULT_PANEL.subtitle}</p>
      </div>
      <div className="grid grid-cols-2 gap-[6px]">
        {DEFAULT_PANEL.stats.map((s) => (
          <div key={s.label} className="px-3 py-2.5 rounded-lg hairline bg-panel">
            <div className="font-display text-[16px] font-semibold text-body tabular-nums">
              {s.value}
            </div>
            <div className="text-[10.5px] text-dim leading-tight mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
      <div>
        <div className="kicker text-dim mb-2">How grounding works</div>
        <p className="text-[12px] leading-[1.65] text-mut">
          When you ask a question, the layer traverses the unified graph — organizational
          knowledge fused with expert decision patterns — and retrieves the smallest subgraph
          that fully supports an answer. That path, and its sources, appear here.
        </p>
      </div>
    </div>
  )
}

function RetrievingState({ query }) {
  return (
    <div className="space-y-4">
      <div className="px-3 py-2.5 rounded-lg bg-panel hairline">
        <div className="text-[10px] uppercase tracking-wide2 text-dim mb-1">Query</div>
        <div className="text-[12.5px] text-body leading-snug">"{query}"</div>
      </div>
      <div className="flex items-center gap-2.5 px-1">
        <span className="w-[7px] h-[7px] rounded-full bg-exl dot-live text-exl" />
        <span className="text-[12px] text-mut">Scoring candidate subgraphs…</span>
      </div>
      <div className="space-y-2">
        {[86, 64, 43].map((w, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: [0.25, 0.6, 0.25] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.25 }}
            className="h-[10px] rounded bg-raise"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
    </div>
  )
}

function ResultState({ query, resp }) {
  // calculate overall confidence from source relevance scores
  const confidence =
    resp.sources.length > 0
      ? Math.round(resp.sources.reduce((sum, s) => sum + s.rel, 0) / resp.sources.length)
      : 0

  return (
    <div className="space-y-5">
      {/* confidence score */}
      <div className="px-3 py-3 rounded-lg bg-exl/10 border border-exl/25">
        <div className="text-[10px] uppercase tracking-wide text-exl mb-2">Confidence score</div>
        <div className="flex items-baseline justify-between">
          <div className="text-[24px] font-semibold text-exl tabular-nums">{confidence}%</div>
          <div className="text-[11px] text-dim">based on {resp.sources.length} sources</div>
        </div>
        <div className="mt-2 pt-2 border-t border-exl/15 text-[10.5px] leading-relaxed text-dim">
          Mean relevance of the {resp.sources.length} grounding source
          {resp.sources.length === 1 ? '' : 's'} on the traversal path below.
        </div>
      </div>

      {query && (
        <div className="px-3 py-2.5 rounded-lg bg-panel hairline">
          <div className="text-[10px] uppercase tracking-wide2 text-dim mb-1">Query</div>
          <div className="text-[12.5px] text-body leading-snug">"{query}"</div>
        </div>
      )}
      <div>
        <div className="kicker text-dim mb-2.5">Traversal path</div>
        <PathSteps path={resp.path} />
      </div>
      <div>
        <div className="kicker text-dim mb-2">Grounding sources · {resp.sources.length}</div>
        <div className="space-y-[6px]">
          {resp.sources.map((s, i) => (
            <SourceCard key={s.name} s={s} i={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ContextPanel({ context, stats }) {
  return (
    <aside className="w-[318px] shrink-0 border-l border-line bg-[#0D0D13] flex flex-col min-h-0">
      <div className="h-[34px] shrink-0 px-4 flex items-center justify-between border-b border-line">
        <span className="kicker text-dim">Retrieved context</span>
        {context.mode === 'result' && (
          <span className="text-[10.5px] font-medium text-mintx">grounded</span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto px-3.5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={context.mode + (context.resp?.id || '')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {context.mode === 'idle' && <IdleState stats={stats} />}
            {context.mode === 'retrieving' && <RetrievingState query={context.query} />}
            {context.mode === 'result' && (
              <ResultState query={context.query} resp={context.resp} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  )
}
