import { useRef } from 'react'
import { ActShell, useScrollTimeline } from '../shared'

// ============================================================================
// Acts 03–05 share one pinned stage: the Enterprise Context Graph forms,
// the Domain Expertise Graph forms beside it, then the two converge into
// the Use-Case Context Graph — the charter's "Abstracted Traces" merge.
// Stage coordinates live in a 680×520 viewBox.
// ============================================================================

// -- Enterprise Context Graph: 9 org functions on an organic ring ------------
const ECG_FUNCS = [
  'Claims\nManagement',
  'Underwriting\nSupport',
  'Fraud\nManagement',
  'Subrogation\n& Recovery',
  'Premium\nAudit',
  'Compliance &\nRegulatory',
  'Customer\nAcquisition',
  'Policy\nServicing',
  'Analytics &\nReporting',
]
const ECG_C = { x: 200, y: 252 }
const ECG_NODES = ECG_FUNCS.map((label, i) => {
  const a = (i / 9) * Math.PI * 2 - Math.PI / 2
  return { label, x: ECG_C.x + Math.cos(a) * 108, y: ECG_C.y + Math.sin(a) * 128 }
})
const ECG_EDGES = [
  [0, 2], [0, 3], [0, 1], [0, 7], [1, 5], [2, 5], [3, 5], [7, 1], [4, 1], [6, 7], [8, 0], [8, 1], [4, 5], [6, 8],
]

// -- Domain Expertise Graph: expert core + four facets ------------------------
const DEG_C = { x: 486, y: 252 }
const DEG_FACETS = [
  { label: 'Decision\nPatterns', c: '#F26722', dx: -92, dy: -86 },
  { label: 'Information\nSources', c: '#00D9E0', dx: 92, dy: -86 },
  { label: 'Domain\nExpertise', c: '#7A63FF', dx: 92, dy: 92 },
  { label: 'Outcomes\nImpact', c: '#2BD98F', dx: -92, dy: 92 },
]

// -- Unified Use-Case Context Graph -------------------------------------------
const U_COLS = [
  { name: 'Information', c: '#00D9E0', x: 96, nodes: ['Policy Document', 'State Regulation', 'Medical Report'] },
  { name: 'Decisions', c: '#2BD98F', x: 262, nodes: ['Coverage Assessment', 'Liability Evaluation', 'Fraud Assessment', 'Reserve Determination'] },
  { name: 'Expertise', c: '#7A63FF', x: 428, nodes: ['Claims Expertise', 'Fraud Expertise', 'Negotiation Expertise'] },
  { name: 'Outcomes', c: '#FF7E38', x: 588, nodes: ['Optimal Reserve', 'Favorable Settlement', 'Recovery Achieved'] },
]
const colY = (count, i) => 150 + i * (250 / Math.max(count - 1, 1))
const U_NODES = U_COLS.flatMap((col, ci) =>
  col.nodes.map((label, i) => ({ id: `${ci}-${i}`, label, c: col.c, x: col.x, y: colY(col.nodes.length, i) }))
)
const U_EDGES = [
  ['0-0', '1-0'], ['0-0', '1-1'], ['0-1', '1-0'], ['0-1', '1-2'], ['0-2', '1-2'], ['0-2', '1-3'], ['0-1', '1-3'],
  ['1-0', '2-0'], ['1-1', '2-0'], ['1-1', '2-2'], ['1-2', '2-1'], ['1-3', '2-0'], ['1-3', '2-2'],
  ['2-0', '3-0'], ['2-0', '3-1'], ['2-1', '3-1'], ['2-2', '3-1'], ['2-2', '3-2'], ['2-1', '3-2'],
]
const uById = Object.fromEntries(U_NODES.map((n) => [n.id, n]))

const COPY = [
  {
    id: 'A',
    index: '03',
    name: 'Form',
    title: 'The organization’s collective knowledge, assembled.',
    body: 'Business functions, rules and entities connect into an Enterprise Context Graph — a living map of how the company actually works, from claims to compliance.',
  },
  {
    id: 'B',
    index: '04',
    name: 'Fingerprint',
    title: 'In parallel, every expert leaves a fingerprint.',
    body: 'The system learns how your best people decide — their evaluation logic, escalation triggers, trusted sources, and the outcomes they reliably achieve.',
  },
  {
    id: 'C',
    index: '05',
    name: 'Merge',
    title: 'Two graphs become one mind.',
    body: 'Abstracted traces fuse organizational knowledge with expert judgment into a Use-Case Context Graph — connecting information to decisions, expertise and outcomes.',
  },
]

function MultilineText({ x, y, text, size = 11.5, fill = '#D8D8E8', weight = 500, anchor = 'middle', lh = 13 }) {
  const lines = text.split('\n')
  return (
    <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size} fontWeight={weight} fontFamily="Inter, sans-serif">
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

export default function MergeStage({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      tl
        // -- phase A: enterprise context graph ---------------------------------
        .fromTo('.mg-copy-A', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.4 }, 0.2)
        .fromTo('.mg-ecg-node', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, stagger: 0.55, duration: 1.4, ease: 'back.out(2)' }, 1)
        .fromTo('.mg-ecg-edge', { opacity: 0 }, { opacity: 1, stagger: 0.3, duration: 1 }, 4)
        .fromTo('.mg-ecg-title', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 7)
        .to('.mg-copy-A', { opacity: 0, y: -10, duration: 1.6 }, 13)

        // -- phase B: domain expertise graph ------------------------------------
        .fromTo('.mg-copy-B', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 2 }, 14.6)
        .fromTo('.mg-deg-core', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(2)' }, 15.6)
        .fromTo('.mg-deg-facet', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, stagger: 0.8, duration: 1.4, ease: 'back.out(1.8)' }, 16.6)
        .fromTo('.mg-deg-leaf', { opacity: 0 }, { opacity: 1, stagger: 0.18, duration: 0.7 }, 18.4)
        .fromTo('.mg-deg-title', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 21)
        .to('.mg-copy-B', { opacity: 0, y: -10, duration: 1.6 }, 26)

        // -- phase C: the merge ---------------------------------------------------
        .fromTo('.mg-trace-beam', { opacity: 0 }, { opacity: 1, duration: 1.4 }, 27.4)
        .fromTo('.mg-trace-label', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 27.8)
        .to('.mg-ecg', { x: 118, scale: 0.62, opacity: 0.14, transformOrigin: '200px 252px', duration: 4, ease: 'power2.inOut' }, 29)
        .to('.mg-deg', { x: -144, scale: 0.62, opacity: 0.14, transformOrigin: '486px 252px', duration: 4, ease: 'power2.inOut' }, 29)
        .to('.mg-ecg-title, .mg-deg-title, .mg-trace-beam, .mg-trace-label', { opacity: 0, duration: 1.6 }, 30.4)
        .fromTo('.mg-burst', { scale: 0.2, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 0.9, duration: 1.6, ease: 'power2.out' }, 32)
        .to('.mg-burst', { scale: 1.9, opacity: 0, duration: 2.4, ease: 'power2.out' }, 33.6)
        .fromTo('.mg-copy-C', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 2 }, 34)
        .fromTo('.mg-u-header', { opacity: 0 }, { opacity: 1, stagger: 0.4, duration: 1 }, 33.6)
        .fromTo('.mg-u-node', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, stagger: 0.22, duration: 1, ease: 'back.out(2)' }, 34.2)
        .fromTo('.mg-u-edge', { opacity: 0 }, { opacity: 1, stagger: 0.09, duration: 0.6 }, 37)
        .fromTo('.mg-u-claim', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, duration: 1, ease: 'back.out(2)' }, 39)
        .fromTo('.mg-u-title', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 40)
        .to({}, { duration: 1.5 }) // settle
    },
    { reduced }
  )

  return (
    <ActShell height="430vh" sectionRef={ref}>
      <div className="w-full h-full flex flex-col items-center pt-[3vh]">
        {/* copy slot — phases swap in place */}
        <div className="relative h-[128px] w-full max-w-[620px] text-center shrink-0">
          {COPY.map((c) => (
            <div key={c.id} className={`mg-copy-${c.id} absolute inset-x-0 top-0 opacity-0`}>
              <div className="kicker text-exl mb-2.5 flex items-center justify-center gap-2.5">
                <span className="inline-block w-6 h-px bg-exl/70" />
                {c.index} · {c.name}
                <span className="inline-block w-6 h-px bg-exl/70" />
              </div>
              <h2 className="font-display font-semibold text-body tracking-tightest leading-[1.08] text-[clamp(24px,2.4vw,32px)] mb-2">
                {c.title}
              </h2>
              <p className="text-[13.5px] leading-[1.6] text-mut max-w-[560px] mx-auto">{c.body}</p>
            </div>
          ))}
        </div>

        {/* stage */}
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <svg viewBox="0 0 680 520" className="h-full max-h-[560px] w-auto max-w-[94vw]" fill="none">
            {/* merge burst */}
            <circle className="mg-burst" cx="340" cy="252" r="130" fill="url(#mgBurst)" opacity="0" />
            <defs>
              <radialGradient id="mgBurst">
                <stop offset="0%" stopColor="#F26722" stopOpacity="0.55" />
                <stop offset="60%" stopColor="#F26722" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#F26722" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* abstracted-trace beams */}
            <g className="mg-trace-beam" opacity="0">
              <path d="M 258 252 C 300 252, 310 252, 328 252" stroke="#F26722" strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="4 6" />
              <path d="M 422 252 C 390 252, 372 252, 352 252" stroke="#F26722" strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="4 6" />
            </g>
            <text className="mg-trace-label" x="340" y="234" textAnchor="middle" fill="#9C9CAF" fontSize="10.5" letterSpacing="1.6" fontFamily="Inter, sans-serif" opacity="0">
              ABSTRACTED TRACES
            </text>

            {/* ---- Enterprise Context Graph ---- */}
            <g className="mg-ecg">
              {ECG_EDGES.map(([a, b]) => (
                <line
                  key={`${a}-${b}`}
                  className="mg-ecg-edge"
                  x1={ECG_NODES[a].x}
                  y1={ECG_NODES[a].y}
                  x2={ECG_NODES[b].x}
                  y2={ECG_NODES[b].y}
                  stroke="#00D9E0"
                  strokeOpacity="0.24"
                  strokeWidth="1"
                />
              ))}
              {ECG_NODES.map((n, i) => (
                <g key={i} className="mg-ecg-node">
                  <circle cx={n.x} cy={n.y} r="14" fill="#F26722" opacity="0.13" />
                  <circle cx={n.x} cy={n.y} r="6" fill="#F26722" />
                  <circle cx={n.x} cy={n.y} r="2" fill="#fff" opacity="0.9" />
                  <MultilineText x={n.x} y={n.y + 24} text={n.label} size={10.5} lh={12} fill="#C9C9DA" />
                </g>
              ))}
            </g>
            <g className="mg-ecg-title" opacity="0">
              <text x={ECG_C.x} y="478" textAnchor="middle" fill="#EDEDF2" fontSize="14" fontWeight="600" fontFamily="'Space Grotesk', sans-serif">
                Enterprise Context Graph
              </text>
              <text x={ECG_C.x} y="495" textAnchor="middle" fill="#63637A" fontSize="10.5" letterSpacing="1.2" fontFamily="Inter, sans-serif">
                COLLECTIVE ORGANIZATIONAL KNOWLEDGE
              </text>
            </g>

            {/* ---- Domain Expertise Graph ---- */}
            <g className="mg-deg">
              {DEG_FACETS.map((f, i) => (
                <line key={i} className="mg-deg-facet" x1={DEG_C.x} y1={DEG_C.y} x2={DEG_C.x + f.dx} y2={DEG_C.y + f.dy} stroke={f.c} strokeOpacity="0.35" strokeWidth="1.2" />
              ))}
              <g className="mg-deg-core">
                <circle cx={DEG_C.x} cy={DEG_C.y} r="24" fill="#7A63FF" opacity="0.16" />
                <circle cx={DEG_C.x} cy={DEG_C.y} r="13" fill="#7A63FF" />
                {/* person mark */}
                <circle cx={DEG_C.x} cy={DEG_C.y - 3.4} r="3.4" fill="#fff" />
                <path d={`M ${DEG_C.x - 5.6} ${DEG_C.y + 7.4} a 5.6 5.6 0 0 1 11.2 0 z`} fill="#fff" />
                <MultilineText x={DEG_C.x} y={DEG_C.y + 40} text={'Expert\nAgent'} size={11} fill="#EDEDF2" weight={600} lh={12.5} />
              </g>
              {DEG_FACETS.map((f, i) => {
                const fx = DEG_C.x + f.dx
                const fy = DEG_C.y + f.dy
                const leafDir = f.dy < 0 ? -1 : 1
                const sideDir = f.dx < 0 ? -1 : 1
                const anchor = sideDir < 0 ? 'end' : 'start'
                return (
                  <g key={i}>
                    <g className="mg-deg-facet">
                      <circle cx={fx} cy={fy} r="12" fill={f.c} opacity="0.15" />
                      <circle cx={fx} cy={fy} r="5.5" fill={f.c} />
                      <MultilineText x={fx + sideDir * 16} y={fy - 2} text={f.label} size={10.5} lh={12} fill="#C9C9DA" anchor={anchor} />
                    </g>
                    {[-20, 0, 20].map((off) => (
                      <g key={off} className="mg-deg-leaf">
                        <line x1={fx} y1={fy} x2={fx + off * 0.9} y2={fy + leafDir * 32} stroke={f.c} strokeOpacity="0.3" strokeWidth="0.9" />
                        <circle cx={fx + off * 0.9} cy={fy + leafDir * 32} r="2.6" fill={f.c} opacity="0.85" />
                      </g>
                    ))}
                  </g>
                )
              })}
            </g>
            <g className="mg-deg-title" opacity="0">
              <text x={DEG_C.x} y="478" textAnchor="middle" fill="#EDEDF2" fontSize="14" fontWeight="600" fontFamily="'Space Grotesk', sans-serif">
                Domain Expertise Graph
              </text>
              <text x={DEG_C.x} y="495" textAnchor="middle" fill="#63637A" fontSize="10.5" letterSpacing="1.2" fontFamily="Inter, sans-serif">
                INDIVIDUAL EXPERTISE FINGERPRINT
              </text>
            </g>

            {/* ---- Unified Use-Case Context Graph ---- */}
            <g>
              {U_COLS.map((col) => (
                <text key={col.name} className="mg-u-header" x={col.x} y="108" textAnchor="middle" fill={col.c} fontSize="11" fontWeight="600" letterSpacing="1.6" fontFamily="Inter, sans-serif" opacity="0">
                  {col.name.toUpperCase()}
                </text>
              ))}
              {U_EDGES.map(([a, b]) => (
                <line key={a + b} className="mg-u-edge" x1={uById[a].x} y1={uById[a].y} x2={uById[b].x} y2={uById[b].y} stroke="#9E9EBE" strokeOpacity="0.22" strokeWidth="1" />
              ))}
              {U_NODES.map((n) => (
                <g key={n.id} className="mg-u-node">
                  <circle cx={n.x} cy={n.y} r="13" fill={n.c} opacity="0.14" />
                  <circle cx={n.x} cy={n.y} r="6" fill={n.c} />
                  <circle cx={n.x} cy={n.y} r="2" fill="#fff" opacity="0.9" />
                  <text x={n.x} y={n.y + 22} textAnchor="middle" fill="#D8D8E8" fontSize="10.5" fontWeight="500" fontFamily="Inter, sans-serif">
                    {n.label}
                  </text>
                </g>
              ))}
              <g className="mg-u-claim">
                <line x1="340" y1="452" x2="262" y2="400" className="" stroke="#F26722" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="340" cy="452" r="10" fill="#F26722" opacity="0.16" />
                <circle cx="340" cy="452" r="5.5" fill="#F26722" />
                <text x="340" y="474" textAnchor="middle" fill="#D8D8E8" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
                  Claim
                </text>
              </g>
              <text className="mg-u-title" x="340" y="510" textAnchor="middle" fill="#EDEDF2" fontSize="14" fontWeight="600" fontFamily="'Space Grotesk', sans-serif" opacity="0">
                Use-Case Context Graph
              </text>
            </g>
          </svg>
        </div>
      </div>
    </ActShell>
  )
}
