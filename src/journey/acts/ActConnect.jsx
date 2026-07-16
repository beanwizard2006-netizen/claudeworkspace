import { useRef } from 'react'
import { ActShell, ActCopy, useScrollTimeline } from '../shared'
import { CONNECTORS } from '../../data/knowledge'
import { GLYPHS } from '../../console/RailConnectors'

// Card layout inside the 600×540 visual stage.
const POS = [
  { x: 12, y: 22 },
  { x: 322, y: 22 },
  { x: 12, y: 138 },
  { x: 322, y: 138 },
  { x: 12, y: 254 },
  { x: 322, y: 254 },
]
const JUNCTION = { x: 300, y: 486 }

const FRAGMENTS = [
  { t: 'FNOL #5521', x: 118, y: 372 },
  { t: 'endorsement.pdf', x: 402, y: 356 },
  { t: 'attorney letter', x: 196, y: 420 },
  { t: 'TX DOI bulletin', x: 412, y: 428 },
]

function streamPath(i) {
  const sx = POS[i].x + 133
  const sy = POS[i].y + 74
  return `M ${sx} ${sy} C ${sx} ${sy + 110}, ${JUNCTION.x} ${JUNCTION.y - 130}, ${JUNCTION.x} ${JUNCTION.y - 10}`
}

export default function ActConnect({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      tl.fromTo('.cx-card', { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.34, ease: 'power2.out' }, 0.02)
        .fromTo('.cx-stream', { opacity: 0 }, { opacity: 1, stagger: 0.05, duration: 0.3 }, 0.24)
        .fromTo('.cx-junction', { scale: 0, transformOrigin: 'center' }, { scale: 1, duration: 0.2, ease: 'back.out(2)' }, 0.4)
        .fromTo('.cx-frag', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.22 }, 0.5)
        .fromTo('.cx-junction-label', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.62)
    },
    { reduced, end: 'bottom 90%' }
  )

  return (
    <ActShell height="175vh" sectionRef={ref}>
      <div className="w-full grid grid-cols-[minmax(340px,42%)_1fr] items-center gap-[4vw] px-[6.5vw]">
        <ActCopy index="01" name="Connect" title={<>Six insurance systems.<br />One continuous stream.</>}>
          Connectors ingest claims, policies, CRM touchpoints, email, documents and
          regulatory feeds as they happen — structured and unstructured together,
          with nothing waiting for a batch window.
        </ActCopy>

        <div className="relative w-[600px] h-[540px] max-w-full justify-self-center">
          {/* streams */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 540" fill="none">
            {CONNECTORS.map((c, i) => (
              <path
                key={c.id}
                d={streamPath(i)}
                className="cx-stream"
                stroke="#00D9E0"
                strokeOpacity="0.5"
                strokeWidth="1.4"
                strokeDasharray="3 10"
                style={reduced ? {} : { animation: `cxflow 1.6s linear infinite`, animationDelay: `${i * 0.22}s` }}
              />
            ))}
            <g className="cx-junction">
              <circle cx={JUNCTION.x} cy={JUNCTION.y} r="22" fill="#F26722" opacity="0.14" />
              <circle cx={JUNCTION.x} cy={JUNCTION.y} r="8" fill="#F26722" />
              <circle cx={JUNCTION.x} cy={JUNCTION.y} r="3" fill="#fff" opacity="0.9" />
            </g>
            <style>{`@keyframes cxflow { to { stroke-dashoffset: -13; } }`}</style>
          </svg>

          {/* connector cards */}
          {CONNECTORS.map((c, i) => (
            <div
              key={c.id}
              className="cx-card absolute w-[266px] px-4 py-3 rounded-xl bg-panel hairline flex items-center gap-3"
              style={{ left: POS[i].x, top: POS[i].y }}
            >
              <span className="w-[34px] h-[34px] rounded-lg bg-cyanx/10 border border-cyanx/25 flex items-center justify-center text-cyanx">
                <svg viewBox="0 0 17 17" className="w-[17px] h-[17px]">
                  {GLYPHS[c.id]}
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-medium text-body leading-tight">{c.name}</span>
                <span className="block text-[11px] text-dim truncate">{c.system}</span>
              </span>
            </div>
          ))}

          {/* raw data fragments drifting toward the junction */}
          {FRAGMENTS.map((f) => (
            <span
              key={f.t}
              className="cx-frag absolute font-mono text-[11px] text-cyanx/80 bg-ink/70 px-1.5 py-0.5 rounded"
              style={{ left: f.x, top: f.y }}
            >
              {f.t}
            </span>
          ))}

          <span
            className="cx-junction-label absolute text-[11px] uppercase tracking-wide2 text-mut whitespace-nowrap"
            style={{ left: JUNCTION.x, top: JUNCTION.y + 20, transform: 'translateX(-50%)' }}
          >
            into the data context layer ↓
          </span>
        </div>
      </div>
    </ActShell>
  )
}
