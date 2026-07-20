import { useRef } from 'react'
import { ActShell, useScrollTimeline } from '../shared'

// ============================================================================
// Absorption: a new claim spins up its own dynamic graph, which is then
// absorbed into the main *static* Enterprise Context Graph.
//   • right cluster  — the persistent static context graph (mesh)
//   • left cluster   — the dynamic per-claim graph (uniform cyan)
//   • on scroll      — the dynamic graph glides in and stitches into the mesh
// Coordinates live in a 660×460 viewBox.
// ============================================================================

// -- static Enterprise Context Graph (right) ---------------------------------
const SM = [
  { id: 'h1', x: 472, y: 230, c: '#F26722', r: 9 }, // Claims hub
  { id: 'h2', x: 356, y: 238, c: '#F26722', r: 7 }, // Fraud hub
  { id: 'n1', x: 400, y: 150, c: '#00D9E0', r: 6 },
  { id: 'n2', x: 556, y: 166, c: '#7A63FF', r: 6 },
  { id: 'n3', x: 410, y: 316, c: '#2BD98F', r: 6 },
  { id: 'n4', x: 566, y: 300, c: '#00D9E0', r: 6 },
  { id: 'n5', x: 504, y: 118, c: '#7A63FF', r: 6 },
  { id: 'n6', x: 604, y: 236, c: '#2BD98F', r: 6 },
]
const SM_BY = Object.fromEntries(SM.map((n) => [n.id, n]))
const SM_E = [
  ['h1', 'n1'], ['h1', 'n2'], ['h1', 'n3'], ['h1', 'n4'], ['h1', 'h2'],
  ['h1', 'n6'], ['n1', 'n5'], ['n2', 'n5'], ['n2', 'n6'], ['h2', 'n1'],
  ['h2', 'n3'], ['n4', 'n6'],
]

// -- dynamic per-claim graph (left) ------------------------------------------
const DC_CLAIM = { x: 150, y: 235 }
const DC = [
  { id: 'e1', x: 80, y: 160, tag: 'Claimant' },
  { id: 'e2', x: 220, y: 160, tag: 'Provider' },
  { id: 'e3', x: 80, y: 312, tag: 'Location' },
  { id: 'e4', x: 220, y: 312, tag: 'History' },
]
const DC_BY = { claim: DC_CLAIM, ...Object.fromEntries(DC.map((n) => [n.id, n])) }
const DC_E = [
  ['claim', 'e1'], ['claim', 'e2'], ['claim', 'e3'], ['claim', 'e4'],
  ['e1', 'e2'], ['e3', 'e1'],
]

// -- absorb links: claim lands at (400,230) after the group transform --------
const ABSORBED_CLAIM = { x: 400, y: 230 }
const ABS = [
  [ABSORBED_CLAIM, SM_BY.h1],
  [ABSORBED_CLAIM, SM_BY.n1],
  [ABSORBED_CLAIM, SM_BY.n3],
]

const len = (a, b) => Math.ceil(Math.hypot(b.x - a.x, b.y - a.y))

const STEPS = [
  { n: '1', k: 'adc-stepA', t: 'A claim arrives — a dynamic graph forms', d: 'Its parties, providers and history are wired together on the fly.' },
  { n: '2', k: 'adc-stepB', t: 'Screened in real time — risk scored', d: 'Patterns are checked the moment the graph exists, not in a nightly batch.' },
  { n: '3', k: 'adc-stepC', t: 'Absorbed into the static context graph', d: 'The claim becomes part of the permanent graph every future query reads from.' },
]

export default function ActDynamicClaim({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      // -- static context graph settles in and stays -------------------------
      tl.fromTo('.adc-sm-edge', { opacity: 0 }, { opacity: 0.5, stagger: 0.02, duration: 0.14 }, 0)
        .fromTo('.adc-sm-node', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 0.9, stagger: 0.03, duration: 0.2, ease: 'back.out(2)' }, 0.02)
        .fromTo('.adc-sm-title', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.12)

        // -- step 1: the dynamic claim graph forms ---------------------------
        .fromTo('.adc-stepA', { opacity: 0.25 }, { opacity: 1, duration: 0.12 }, 0.16)
        .fromTo('.adc-dyn-title', { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.2)
        .fromTo('.adc-dyn-claim', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, duration: 0.22, ease: 'back.out(2)' }, 0.22)
        .fromTo('.adc-dyn-edge', { strokeDashoffset: (i, el) => el.getAttribute('data-len'), opacity: 0 }, { strokeDashoffset: 0, opacity: 0.6, stagger: 0.04, duration: 0.18 }, 0.28)
        .fromTo('.adc-dyn-node', { scale: 0, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 1, stagger: 0.04, duration: 0.18, ease: 'back.out(2)' }, 0.32)

        // -- step 2: live screening + risk score -----------------------------
        .fromTo('.adc-stepB', { opacity: 0.25 }, { opacity: 1, duration: 0.12 }, 0.42)
        .fromTo('.adc-screen', { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: 0.03, duration: 0.12 }, 0.44)
        .fromTo('.adc-risk', { opacity: 0, scale: 0.5, transformOrigin: 'center' }, { opacity: 1, scale: 1, duration: 0.14, ease: 'back.out(2)' }, 0.5)

        // -- step 3: absorption (fade-outs come AFTER all fade-ins finish) ----
        .fromTo('.adc-stepC', { opacity: 0.25 }, { opacity: 1, duration: 0.12 }, 0.66)
        .to('.adc-screen', { opacity: 0, duration: 0.12 }, 0.68)
        .to('.adc-risk', { opacity: 0, duration: 0.12 }, 0.68)
        .to('.adc-dyn-text', { opacity: 0, duration: 0.12 }, 0.68)
        .to('.adc-dyn-title', { opacity: 0, duration: 0.12 }, 0.68)
        .to('.adc-dyn', { x: 250, y: -5, scale: 0.68, transformOrigin: '150px 235px', duration: 0.22, ease: 'power2.inOut' }, 0.7)
        .fromTo('.adc-absorb', { strokeDashoffset: (i, el) => el.getAttribute('data-len'), opacity: 0 }, { strokeDashoffset: 0, opacity: 0.75, stagger: 0.06, duration: 0.2 }, 0.86)
        .fromTo('.adc-glow', { scale: 0.3, opacity: 0, transformOrigin: 'center' }, { scale: 1, opacity: 0.85, duration: 0.22, ease: 'power2.out' }, 0.86)
        .to('.adc-glow', { scale: 1.9, opacity: 0, duration: 0.28, ease: 'power2.out' }, 0.96)
        .fromTo('.adc-absorbed', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.18 }, 0.96)
        .fromTo('.adc-count', { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0.98)
    },
    { reduced, end: 'bottom 88%' }
  )

  return (
    <ActShell height="220vh" sectionRef={ref}>
      <div className="w-full grid grid-cols-[1fr_minmax(340px,38%)] items-center gap-[4vw] px-[6.5vw]">
        {/* visual */}
        <div className="relative w-[680px] max-w-full justify-self-center order-1">
          <svg viewBox="0 0 660 460" className="w-full" fill="none">
            {/* merge glow at the junction */}
            <circle className="adc-glow" cx="436" cy="230" r="90" fill="url(#adcGlow)" opacity="0" />
            <defs>
              <radialGradient id="adcGlow">
                <stop offset="0%" stopColor="#F26722" stopOpacity="0.5" />
                <stop offset="60%" stopColor="#F26722" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#F26722" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* ---- static Enterprise Context Graph ---- */}
            {SM_E.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                className="adc-sm-edge"
                x1={SM_BY[a].x}
                y1={SM_BY[a].y}
                x2={SM_BY[b].x}
                y2={SM_BY[b].y}
                stroke="#9E9EBE"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            ))}
            {SM.map((n) => (
              <g key={n.id} className="adc-sm-node">
                <circle cx={n.x} cy={n.y} r={n.r * 2.1} fill={n.c} opacity="0.12" />
                <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} />
                <circle cx={n.x} cy={n.y} r={n.r * 0.35} fill="#fff" opacity="0.9" />
              </g>
            ))}
            <g className="adc-sm-title" opacity="0">
              <text x="480" y="392" textAnchor="middle" fill="#EDEDF2" fontSize="13" fontWeight="600" fontFamily="'Space Grotesk', sans-serif">
                Enterprise Context Graph
              </text>
              <text x="480" y="408" textAnchor="middle" fill="#63637A" fontSize="10" letterSpacing="1.2" fontFamily="Inter, sans-serif">
                STATIC · PERMANENT
              </text>
            </g>

            {/* absorb links (drawn during merge) */}
            {ABS.map(([a, b], i) => {
              const l = len(a, b)
              return (
                <line
                  key={i}
                  className="adc-absorb"
                  data-len={l}
                  strokeDasharray={l}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="#F26722"
                  strokeOpacity="0.7"
                  strokeWidth="1.3"
                />
              )
            })}

            {/* absorbed confirmation */}
            <g className="adc-absorbed" opacity="0">
              <circle cx="436" cy="180" r="10" fill="#2BD98F" opacity="0.16" />
              <path d="M431 180 l3.3 3.3 l6.2 -6.6" stroke="#2BD98F" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="436" y="205" textAnchor="middle" fill="#2BD98F" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
                Absorbed
              </text>
            </g>
            <text className="adc-count" x="480" y="426" textAnchor="middle" fill="#9C9CAF" fontSize="10.5" fontFamily="Inter, sans-serif" opacity="0">
              +5 entities · +6 relationships from CLM-10447
            </text>

            {/* ---- dynamic per-claim graph (moves as one group) ---- */}
            <g className="adc-dyn">
              {DC_E.map(([a, b]) => {
                const p = DC_BY[a]
                const q = DC_BY[b]
                const l = len(p, q)
                return (
                  <line
                    key={`${a}-${b}`}
                    className="adc-dyn-edge"
                    data-len={l}
                    strokeDasharray={l}
                    x1={p.x}
                    y1={p.y}
                    x2={q.x}
                    y2={q.y}
                    stroke="#00D9E0"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                )
              })}

              {/* claim node */}
              <g className="adc-dyn-claim">
                <circle cx={DC_CLAIM.x} cy={DC_CLAIM.y} r="24" fill="#00D9E0" opacity="0.1" />
                <circle cx={DC_CLAIM.x} cy={DC_CLAIM.y} r="15" fill="none" stroke="#00D9E0" strokeOpacity="0.5" strokeWidth="1" />
                <circle cx={DC_CLAIM.x} cy={DC_CLAIM.y} r="10" fill="#00D9E0" />
                <circle cx={DC_CLAIM.x} cy={DC_CLAIM.y} r="3.4" fill="#fff" opacity="0.92" />
                <text className="adc-dyn-text" x={DC_CLAIM.x} y={DC_CLAIM.y + 30} textAnchor="middle" fill="#EDEDF2" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
                  CLM-10447
                </text>
              </g>

              {/* entity nodes */}
              {DC.map((n) => {
                const below = n.y >= DC_CLAIM.y - 6
                return (
                  <g key={n.id} className="adc-dyn-node">
                    <circle cx={n.x} cy={n.y} r="13" fill="#00D9E0" opacity="0.13" />
                    <circle cx={n.x} cy={n.y} r="6" fill="#00D9E0" />
                    <circle cx={n.x} cy={n.y} r="2.2" fill="#fff" opacity="0.9" />
                    <text className="adc-dyn-text" x={n.x} y={below ? n.y + 22 : n.y - 14} textAnchor="middle" fill="#C9C9DA" fontSize="10.5" fontFamily="Inter, sans-serif" letterSpacing="0.6">
                      {n.tag}
                    </text>
                  </g>
                )
              })}
            </g>

            {/* dynamic graph title */}
            <g className="adc-dyn-title" opacity="0">
              <text x="150" y="60" textAnchor="middle" fill="#00D9E0" fontSize="13" fontWeight="600" fontFamily="'Space Grotesk', sans-serif">
                Dynamic claim graph
              </text>
              <text x="150" y="76" textAnchor="middle" fill="#63637A" fontSize="10" letterSpacing="1.2" fontFamily="Inter, sans-serif">
                BUILT PER CLAIM
              </text>
            </g>

            {/* live-screening chips */}
            <text className="adc-screen" x="250" y="108" fill="#63637A" fontSize="9" letterSpacing="1.4" fontFamily="Inter, sans-serif" opacity="0">
              REAL-TIME SCREENING
            </text>
            <g className="adc-screen" opacity="0">
              <ScreenChip x={250} y={118} c="#FF6B35" t="⚠ Duplicate pattern" />
            </g>
            <g className="adc-screen" opacity="0">
              <ScreenChip x={250} y={152} c="#FFA500" t="⚠ Provider link" />
            </g>
            <g className="adc-screen" opacity="0">
              <ScreenChip x={250} y={186} c="#2BD98F" t="✓ Docs verified" />
            </g>

            {/* risk badge */}
            <g className="adc-risk" opacity="0">
              <rect x="108" y="322" width="84" height="30" rx="15" fill="#F26722" fillOpacity="0.12" stroke="#F26722" strokeOpacity="0.4" />
              <text x="150" y="338" textAnchor="middle" fill="#FF8A4C" fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">
                0.68
              </text>
              <text x="150" y="348" textAnchor="middle" fill="#9C9CAF" fontSize="7.5" letterSpacing="1" fontFamily="Inter, sans-serif">
                RISK SCORE
              </text>
            </g>
          </svg>
        </div>

        {/* copy + step tracker */}
        <div className="act-copy max-w-[440px] order-2">
          <div className="kicker text-exl mb-4 flex items-center gap-2.5">
            <span className="inline-block w-6 h-px bg-exl/70" />
            06 · Absorption
          </div>
          <h2 className="font-display font-semibold text-body tracking-tightest leading-[1.06] text-[clamp(26px,3vw,40px)] mb-4">
            Every claim builds its own graph — then merges into the whole.
          </h2>
          <p className="text-[14.5px] leading-[1.7] text-mut mb-7">
            When a claim is filed, the layer spins up a small graph just for it — the parties,
            providers and history, wired together. It is screened the moment it forms, then
            absorbed into the main static context graph, so every future question is grounded in it.
          </p>

          <ol className="space-y-3.5">
            {STEPS.map((s) => (
              <li key={s.n} className={`${s.k} flex items-start gap-3`}>
                <span className="mt-[1px] w-6 h-6 rounded-full border border-exl/40 bg-exl/10 text-exl text-[12px] font-semibold flex items-center justify-center shrink-0">
                  {s.n}
                </span>
                <div>
                  <div className="text-[13.5px] font-medium text-body leading-snug">{s.t}</div>
                  <div className="text-[12px] text-mut leading-snug mt-0.5">{s.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ActShell>
  )
}

// small SVG chip helper for the live-screening tags
function ScreenChip({ x, y, c, t }) {
  return (
    <>
      <rect x={x} y={y} width="140" height="24" rx="12" fill="#101017" stroke={c} strokeOpacity="0.4" />
      <text x={x + 12} y={y + 16} fill={c} fontSize="10.5" fontFamily="Inter, sans-serif">
        {t}
      </text>
    </>
  )
}
