import { useRef } from 'react'
import { ActShell, ActCopy, useScrollTimeline } from '../shared'

// Mini unified graph — the retrieval path lights up hop by hop.
const NODES = [
  { id: 'q-clm', label: 'CLM-4471', c: '#00D9E0', x: 78, y: 150, path: true },
  { id: 'q-fraud', label: 'Fraud Assessment', c: '#2BD98F', x: 220, y: 76, path: true },
  { id: 'q-siu', label: 'SIU Fingerprint · R. Patel', c: '#7A63FF', x: 388, y: 120, path: true },
  { id: 'q-res', label: 'Reserve Determination', c: '#2BD98F', x: 452, y: 216, path: true },
  { id: 'q-opt', label: 'Optimal Reserve', c: '#FF7E38', x: 566, y: 130, path: true },
  // ambient non-path nodes for depth
  { id: 'a1', label: 'POL-88291', c: '#00D9E0', x: 150, y: 232, path: false },
  { id: 'a2', label: 'TX §542', c: '#00D9E0', x: 300, y: 210, path: false },
  { id: 'a3', label: 'M. Chen Pattern', c: '#7A63FF', x: 330, y: 24, path: false },
  { id: 'a4', label: 'Liability Evaluation', c: '#2BD98F', x: 490, y: 40, path: false },
]
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]))
const PATH = ['q-clm', 'q-fraud', 'q-siu', 'q-res', 'q-opt']
const AMBIENT_EDGES = [
  ['q-clm', 'a1'], ['a1', 'a2'], ['q-fraud', 'a3'], ['a2', 'q-res'], ['a3', 'q-siu'], ['a4', 'q-opt'], ['q-siu', 'a4'],
]

export default function ActQuery({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      tl.fromTo('.qx-bubble', { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.1)
        .fromTo('.qx-graph', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.5)
        .fromTo('.qx-hop', { strokeDashoffset: (i, el) => el.getAttribute('data-len'), opacity: 1 }, { strokeDashoffset: 0, stagger: 0.42, duration: 0.4, ease: 'none' }, 1.1)
        .fromTo('.qx-pathnode', { opacity: 0.35 }, { opacity: 1, stagger: 0.42, duration: 0.25 }, 1.05)
        .fromTo('.qx-ring', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, stagger: 0.42, duration: 0.3, ease: 'back.out(2)' }, 1.05)
        .fromTo('.qx-readout', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 3.1)
        .fromTo('.qx-answer', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 3.5)
        .fromTo('.qx-sent', { opacity: 0 }, { opacity: 1, stagger: 0.35, duration: 0.5 }, 3.9)
        .fromTo('.qx-src', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.18, duration: 0.3 }, 4.9)
    },
    { reduced, end: 'bottom 92%' }
  )

  const hopLen = (a, b) => Math.ceil(Math.hypot(byId[b].x - byId[a].x, byId[b].y - byId[a].y) * 1.1)

  return (
    <ActShell height="230vh" sectionRef={ref}>
      <div className="w-full grid grid-cols-[minmax(340px,40%)_1fr] items-center gap-[4vw] px-[6.5vw]">
        <ActCopy index="07" name="Ask" title={<>Ask like a colleague. Retrieve like a machine.</>}>
          A question traverses the unified graph along the lowest-latency path and
          returns an answer grounded in the exact policies, regulations and
          expertise it touched — explainable end to end.
        </ActCopy>

        <div className="relative w-[640px] max-w-full justify-self-center">
          {/* query bubble */}
          <div className="qx-bubble flex justify-end mb-5">
            <div className="max-w-[380px] px-4 py-2.5 rounded-xl rounded-br-sm bg-raise hairline text-[13.5px] text-body leading-relaxed">
              What reserve should we set for claim CLM-4471?
            </div>
          </div>

          {/* traversal graph */}
          <svg viewBox="0 0 640 260" className="qx-graph w-full" fill="none">
            {AMBIENT_EDGES.map(([a, b]) => (
              <line key={a + b} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} stroke="#9E9EBE" strokeOpacity="0.16" strokeWidth="1" />
            ))}
            {PATH.slice(0, -1).map((id, i) => {
              const a = byId[id]
              const b = byId[PATH[i + 1]]
              const len = hopLen(id, PATH[i + 1])
              return (
                <path
                  key={id}
                  className="qx-hop"
                  data-len={len}
                  strokeDasharray={len}
                  d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2 + (b.y - a.y) * 0.18} ${(a.y + b.y) / 2 - (b.x - a.x) * 0.18} ${b.x} ${b.y}`}
                  stroke="#F26722"
                  strokeWidth="2"
                />
              )
            })}
            {NODES.map((n) => (
              <g key={n.id} className={n.path ? 'qx-pathnode' : ''} opacity={n.path ? undefined : 0.4}>
                {n.path && <circle className="qx-ring" cx={n.x} cy={n.y} r="13" stroke="#fff" strokeOpacity="0.5" strokeWidth="1" />}
                <circle cx={n.x} cy={n.y} r={n.path ? 15 : 10} fill={n.c} opacity="0.14" />
                <circle cx={n.x} cy={n.y} r={n.path ? 6.5 : 4.5} fill={n.c} />
                {n.path && <circle cx={n.x} cy={n.y} r="2.2" fill="#fff" opacity="0.9" />}
                <text x={n.x} y={n.y + (n.path ? 28 : 22)} textAnchor="middle" fill={n.path ? '#EDEDF2' : '#63637A'} fontSize={n.path ? 12 : 10.5} fontWeight={n.path ? 600 : 400} fontFamily="Inter, sans-serif">
                  {n.label}
                </text>
              </g>
            ))}
          </svg>

          {/* retrieval readout */}
          <div className="qx-readout flex justify-center my-4">
            <span className="font-mono text-[11.5px] text-mut px-3 py-1.5 rounded-md bg-panel hairline">
              <span className="text-exl">⌁</span> subgraph retrieved · 4 hops · <span className="text-body">122 ms</span>
            </span>
          </div>

          {/* grounded answer */}
          <div className="qx-answer rounded-xl bg-panel hairline p-4 flex gap-3">
            <span className="mt-[2px] shrink-0 w-[22px] h-[22px] rounded-md bg-exl/12 border border-exl/30 flex items-center justify-center">
              <svg viewBox="0 0 12 12" className="w-[11px] h-[11px]">
                <path d="M6 0.5 L7.2 4.8 L11.5 6 L7.2 7.2 L6 11.5 L4.8 7.2 L0.5 6 L4.8 4.8 Z" fill="#F26722" />
              </svg>
            </span>
            <div>
              <p className="text-[13px] leading-[1.65] text-body/95">
                <span className="qx-sent">
                  Hold the indemnity reserve at <strong className="text-white">$185K</strong> pending SIU disposition.{' '}
                </span>
                <span className="qx-sent">
                  The 0.87 fraud score subordinates reserve action to the fraud assessment — comparable
                  staged-indicator files settle 42% below model midpoint.
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {['Reserve model', 'POL-88291 · 100/300', 'Fingerprint · M. Chen', 'TX Ins. Code §542'].map((s) => (
                  <span key={s} className="qx-src px-2 py-1 rounded bg-raise text-[10.5px] font-medium text-mut border border-line">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ActShell>
  )
}
