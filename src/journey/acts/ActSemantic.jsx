import { useRef } from 'react'
import { ActShell, ActCopy, useScrollTimeline } from '../shared'

// Entities crystallizing out of the raw note. Beam start-Y values match the
// document card's fixed line grid (top 60 + padding + 20px line height).
const DOC = { x: 0, y: 60, w: 300 }
const LINES = [
  { text: 'FNOL received for claim CLM-4471, insured', mark: null },
  { text: 'v. third party, loss occurred 02:40 AM on', mark: '02:40 AM' },
  { text: 'the I-35 frontage road. No witnesses on', mark: 'No witnesses' },
  { text: 'scene per PD. Claimant reports neck and', mark: null },
  { text: 'back pain, treating at Lone Star Chiro-', mark: 'Lone Star Chiro' },
  { text: 'practic since 06/14. ISO returned two', mark: null },
  { text: 'prior BI claims for claimant, same', mark: 'prior BI claims' },
  { text: 'provider. Policy POL-88291 active, 100/300.', mark: 'POL-88291' },
]
const LINE_H = 20
const lineY = (i) => DOC.y + 48 + i * LINE_H + 10

const ENTITIES = [
  { id: 'claim', label: 'CLM-4471', tag: 'Claim', x: 425, y: 96, c: '#00D9E0', from: lineY(1) },
  { id: 'loss', label: 'Loss Event · 02:40', tag: 'Event', x: 552, y: 178, c: '#00D9E0', from: lineY(1) },
  { id: 'prov', label: 'Lone Star Chiro', tag: 'Provider', x: 448, y: 268, c: '#7A63FF', from: lineY(4) },
  { id: 'hist', label: 'Prior BI × 2', tag: 'ISO History', x: 568, y: 352, c: '#7A63FF', from: lineY(6) },
  { id: 'pol', label: 'POL-88291', tag: 'Policy', x: 430, y: 420, c: '#00D9E0', from: lineY(7) },
]
const EDGES = [
  ['claim', 'loss'],
  ['claim', 'prov'],
  ['prov', 'hist'],
  ['claim', 'hist'],
  ['claim', 'pol'],
]
const byId = Object.fromEntries(ENTITIES.map((e) => [e.id, e]))

const TAXONOMY = ['LOB · Personal Auto', 'Coverage · Bodily Injury', 'Jurisdiction · Texas', 'Severity · High']

export default function ActSemantic({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      tl.fromTo('.sx-doc', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }, 0.02)
        .fromTo('.sx-mark', { backgroundSize: '0% 82%' }, { backgroundSize: '100% 82%', stagger: 0.09, duration: 0.16 }, 0.2)
        .fromTo('.sx-beam', { strokeDashoffset: (i, el) => el.getAttribute('data-len'), opacity: 0.7 }, { strokeDashoffset: 0, stagger: 0.07, duration: 0.22 }, 0.32)
        .fromTo('.sx-node', { scale: 0, transformOrigin: 'center', opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.07, duration: 0.2, ease: 'back.out(2.2)' }, 0.38)
        .fromTo('.sx-edge', { opacity: 0 }, { opacity: 1, stagger: 0.05, duration: 0.18 }, 0.58)
        .fromTo('.sx-lineage', { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0.66)
        .fromTo('.sx-chip', { y: 14, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, stagger: 0.07, duration: 0.2, ease: 'back.out(1.8)' }, 0.72)
    },
    { reduced, end: 'bottom 90%' }
  )

  return (
    <ActShell height="195vh" sectionRef={ref}>
      <div className="w-full grid grid-cols-[1fr_minmax(340px,40%)] items-center gap-[4vw] px-[6.5vw]">
        <div className="relative w-[640px] h-[540px] max-w-full justify-self-center order-1">
          {/* raw document */}
          <div className="sx-doc absolute rounded-xl bg-panel hairline p-4" style={{ left: DOC.x, top: DOC.y, width: DOC.w }}>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] uppercase tracking-wide2 text-dim font-semibold">Adjuster note</span>
              <span className="font-mono text-[10.5px] text-dim">ClaimCenter</span>
            </div>
            {LINES.map((l, i) => (
              <p key={i} className="text-[12px] leading-[20px] text-mut whitespace-nowrap font-mono">
                {l.mark ? (
                  <>
                    {l.text.split(l.mark)[0]}
                    <span
                      className="sx-mark text-white rounded-[2px] px-[1px]"
                      style={{
                        backgroundImage: 'linear-gradient(rgba(242,103,34,0.42), rgba(242,103,34,0.42))',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: '0 60%',
                        backgroundSize: '0% 82%',
                      }}
                    >
                      {l.mark}
                    </span>
                    {l.text.split(l.mark)[1]}
                  </>
                ) : (
                  l.text
                )}
              </p>
            ))}
          </div>
          <span className="sx-lineage absolute font-mono text-[10.5px] text-dim" style={{ left: DOC.x + 4, top: DOC.y + 262 }}>
            lineage captured · OnBase → ClaimCenter → context layer
          </span>

          {/* extraction beams + crystallized entities */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 540" fill="none">
            {ENTITIES.map((e) => {
              const len = Math.hypot(e.x - 12 - DOC.w, e.from - e.y) * 1.2
              return (
                <path
                  key={e.id}
                  className="sx-beam"
                  data-len={Math.ceil(len)}
                  strokeDasharray={Math.ceil(len)}
                  d={`M ${DOC.w + 6} ${e.from} C ${DOC.w + 70} ${e.from}, ${e.x - 80} ${e.y}, ${e.x - 12} ${e.y}`}
                  stroke="#00D9E0"
                  strokeOpacity="0.38"
                  strokeWidth="1.2"
                />
              )
            })}
            {EDGES.map(([a, b]) => (
              <line
                key={a + b}
                className="sx-edge"
                x1={byId[a].x}
                y1={byId[a].y}
                x2={byId[b].x}
                y2={byId[b].y}
                stroke="#9E9EBE"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
            ))}
            {ENTITIES.map((e) => (
              <g key={e.id} className="sx-node">
                <circle cx={e.x} cy={e.y} r="15" fill={e.c} opacity="0.15" />
                <circle cx={e.x} cy={e.y} r="6.5" fill={e.c} />
                <circle cx={e.x} cy={e.y} r="2.2" fill="#fff" opacity="0.9" />
                <text x={e.x} y={e.y + 26} textAnchor="middle" fill="#EDEDF2" fontSize="12.5" fontWeight="600" fontFamily="Inter, sans-serif">
                  {e.label}
                </text>
                <text x={e.x} y={e.y + 41} textAnchor="middle" fill="#63637A" fontSize="10.5" fontFamily="Inter, sans-serif" letterSpacing="1">
                  {e.tag.toUpperCase()}
                </text>
              </g>
            ))}
          </svg>

          {/* taxonomy chips */}
          <div className="absolute left-0 right-0 flex flex-wrap gap-2 justify-center" style={{ top: 492 }}>
            {TAXONOMY.map((t) => (
              <span key={t} className="sx-chip px-3 py-1.5 rounded-md bg-violetx/12 border border-violetx/35 text-[12px] font-medium text-[#C9BFFF]">
                {t}
              </span>
            ))}
          </div>
        </div>

        <ActCopy index="02" name="Understand" title={<>Raw data becomes business meaning.</>} className="order-2">
          The semantic layer parses every record against an insurance taxonomy —
          extracting entities, relationships and definitions, and capturing lineage
          so every fact stays traceable to its source.
        </ActCopy>
      </div>
    </ActShell>
  )
}
