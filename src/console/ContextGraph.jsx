import { useEffect, useRef } from 'react'
import { ContextGraphEngine } from '../engine/forceGraph'
import { NODE_KIND } from '../design/tokens'

const BASELINE = { entities: 48211, relationships: 312940 }

export default function ContextGraph({
  engineRef,
  reducedMotion,
  lastEvent,
  stats,
  onStats,
  retrieving,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const engine = new ContextGraphEngine(canvasRef.current, {
      reducedMotion,
      onStats,
    })
    engineRef.current = engine
    return () => {
      engine.destroy()
      engineRef.current = null
    }
  }, [reducedMotion]) // eslint-disable-line react-hooks/exhaustive-deps

  const entities = (BASELINE.entities + stats.nodes).toLocaleString()
  const relationships = (BASELINE.relationships + stats.edges).toLocaleString()

  return (
    <div className="relative flex-[1.12] min-h-0 bg-[#0A0A0F]">
      {/* faint radial ground glow behind the graph */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 46% 44%, rgba(242,103,34,0.05), transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* HUD — top left: identity + live counters with overlay */}
      <div className="absolute top-3 left-4 pointer-events-none select-none">
        <div className="px-3.5 py-3 rounded-lg bg-panel/85 hairline backdrop-blur-sm">
          <div className="kicker text-mut mb-2">Unified Use-Case Context Graph</div>
          <div className="flex items-baseline gap-5 font-display">
            <div>
              <span className="text-[18px] font-semibold text-exl tabular-nums">{entities}</span>
              <span className="ml-1.5 text-[10px] uppercase tracking-wide2 text-dim">entities</span>
            </div>
            <div>
              <span className="text-[18px] font-semibold text-exl tabular-nums">{relationships}</span>
              <span className="ml-1.5 text-[10px] uppercase tracking-wide2 text-dim">relationships</span>
            </div>
          </div>
        </div>
      </div>

      {/* HUD — top right: last ingestion event */}
      <div className="absolute top-3 right-4 pointer-events-none select-none text-right">
        {lastEvent && (
          <div
            key={lastEvent.at}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-panel/80 hairline backdrop-blur-sm"
          >
            <span className="w-[6px] h-[6px] rounded-full bg-cyanx shadow-[0_0_8px_#00D9E0]" />
            <span className="text-[11px] text-mut">
              {lastEvent.connector} <span className="text-dim">→</span>{' '}
              <span className="text-cyanx/90">{lastEvent.label}</span>
            </span>
          </div>
        )}
      </div>

      {/* HUD — retrieval state */}
      {retrieving && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-exl/10 border border-exl/35 backdrop-blur-sm">
            <span className="w-[6px] h-[6px] rounded-full bg-exl dot-live text-exl" />
            <span className="text-[11.5px] font-medium text-exl">
              Traversing subgraph — lowest-latency path
            </span>
          </div>
        </div>
      )}

      {/* HUD — legend, bottom right */}
      <div className="absolute bottom-3 right-4 pointer-events-none select-none flex items-center gap-3.5 px-3 py-1.5 rounded-md bg-panel/70 hairline backdrop-blur-sm">
        {Object.entries(NODE_KIND).map(([k, v]) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="w-[7px] h-[7px] rounded-full" style={{ background: v.color }} />
            <span className="text-[10.5px] text-mut">{v.label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
