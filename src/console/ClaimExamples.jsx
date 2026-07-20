import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EXAMPLE_CLAIMS } from '../data/claims'

// fraud-level colors (claim-level) --------------------------------------------
const riskColor = {
  critical: '#FF3B30',
  'high-risk': '#FF6B35',
  'medium-risk': '#FFA500',
  'low-risk': '#2BD98F',
}

// entity-level risk colors (per-node) -----------------------------------------
const entRisk = {
  critical: '#FF3B30',
  high: '#FF6B35',
  medium: '#FFA500',
  low: '#2BD98F',
}

const statusColor = {
  'SIU Referral Pending': '#F26722',
  'Coverage Review': '#7A63FF',
  'Investigation + Legal Hold': '#FF3B30',
  'Claims Processing': '#2BD98F',
  'Third-Party Negotiation': '#FFA500',
}

const CLAIM_COLOR = '#F26722'

function ClaimCard({ claim, isSelected, onSelect }) {
  const riskBg = riskColor[claim.fraudLevel] || '#9C9CAF'

  return (
    <motion.button
      onClick={() => onSelect(claim.id)}
      className="relative w-full text-left"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div
        className={`p-4 rounded-xl border-2 transition-all ${
          isSelected ? 'bg-panel border-exl' : 'bg-raise border-line hover:border-mut'
        }`}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="text-[13px] font-semibold text-body">{claim.id}</div>
            <div className="text-[11px] text-dim mt-0.5">{claim.claimant}</div>
          </div>
          <div
            className="px-2 py-1 rounded-md text-[10px] font-semibold text-white"
            style={{ background: riskBg }}
          >
            {(claim.fraudScore * 100).toFixed(0)}%
          </div>
        </div>

        <div className="text-[12px] text-mut mb-2 line-clamp-2">{claim.summary}</div>

        <div className="flex items-center justify-between">
          <span className="text-[10.5px] uppercase tracking-wide text-dim">{claim.type}</span>
          <span className="text-[11px] text-mut font-medium">{claim.claimAmount}</span>
        </div>
      </div>
    </motion.button>
  )
}

// ---------------------------------------------------------------------------
// Per-claim dynamic graph: claim node at the center, entities on a ring, and
// the relationships between them drawn as labeled edges.
// ---------------------------------------------------------------------------
function ClaimGraph({ claim }) {
  const W = 520
  const H = 360
  const cx = W / 2
  const cy = H / 2 + 4
  const R = 116

  const ents = claim.keyEntities
  const pos = { claim: { x: cx, y: cy } }
  ents.forEach((e, i) => {
    const ang = (i / ents.length) * Math.PI * 2 - Math.PI / 2
    pos[e.id] = { x: cx + Math.cos(ang) * R, y: cy + Math.sin(ang) * R }
  })

  const edges = claim.relationships.filter((r) => pos[r.from] && pos[r.to])
  const trunc = (s, n = 16) => (s.length > n ? s.slice(0, n - 1) + '…' : s)

  return (
    <div>
      <div className="flex items-center justify-between mb-2.5">
        <div className="kicker text-dim">Claim relationship graph</div>
        <div className="text-[10.5px] text-dim">
          {ents.length + 1} entities · {edges.length} relationships
        </div>
      </div>

      <motion.div
        key={claim.id}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="rounded-xl bg-[#0A0A0F] border border-line overflow-hidden"
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
          {/* edges — claim spokes run straight; entity-to-entity edges arc
              outward so they never cross the central claim node */}
          {edges.map((r, i) => {
            const a = pos[r.from]
            const b = pos[r.to]
            const involvesClaim = r.from === 'claim' || r.to === 'claim'
            let d
            let lx
            let ly
            if (involvesClaim) {
              d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`
              const from = r.from === 'claim' ? a : b
              const to = r.from === 'claim' ? b : a
              lx = from.x + (to.x - from.x) * 0.63
              ly = from.y + (to.y - from.y) * 0.63
            } else {
              const mx = (a.x + b.x) / 2
              const my = (a.y + b.y) / 2
              let nx = -(b.y - a.y)
              let ny = b.x - a.x
              const nl = Math.hypot(nx, ny) || 1
              nx /= nl
              ny /= nl
              const tox = mx - cx
              const toy = my - cy
              if (Math.hypot(tox, toy) < 10) {
                nx = 0
                ny = -1
              } else if (nx * tox + ny * toy < 0) {
                nx = -nx
                ny = -ny
              }
              const bow = 30
              d = `M ${a.x} ${a.y} Q ${mx + nx * bow} ${my + ny * bow} ${b.x} ${b.y}`
              lx = mx + nx * (bow + 5)
              ly = my + ny * (bow + 5)
            }
            return (
              <g key={`${r.from}-${r.to}`}>
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#9E9EBE"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.34 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.4, ease: 'easeInOut' }}
                />
                <motion.text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill="#7C7C93"
                  fontSize="8.5"
                  fontFamily="Inter, sans-serif"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.3 }}
                >
                  {r.label}
                </motion.text>
              </g>
            )
          })}

          {/* claim node (center) */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          >
            <circle cx={cx} cy={cy} r="26" fill={CLAIM_COLOR} opacity="0.14" />
            <circle cx={cx} cy={cy} r="12" fill={CLAIM_COLOR} />
            <circle cx={cx} cy={cy} r="4" fill="#fff" opacity="0.92" />
            <text
              x={cx}
              y={cy + 34}
              textAnchor="middle"
              fill="#EDEDF2"
              fontSize="12"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {claim.id}
            </text>
            <text
              x={cx}
              y={cy + 48}
              textAnchor="middle"
              fill="#63637A"
              fontSize="9"
              letterSpacing="1"
              fontFamily="Inter, sans-serif"
            >
              CLAIM
            </text>
          </motion.g>

          {/* entity nodes */}
          {ents.map((e, i) => {
            const p = pos[e.id]
            const c = entRisk[e.risk] || '#9C9CAF'
            const below = p.y >= cy - 6
            return (
              <motion.g
                key={e.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 + i * 0.08, duration: 0.3 }}
              >
                <circle cx={p.x} cy={p.y} r="15" fill={c} opacity="0.15" />
                <circle cx={p.x} cy={p.y} r="7" fill={c} />
                <circle cx={p.x} cy={p.y} r="2.4" fill="#fff" opacity="0.92" />
                <text
                  x={p.x}
                  y={below ? p.y + 24 : p.y - 16}
                  textAnchor="middle"
                  fill="#EDEDF2"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {trunc(e.value)}
                </text>
                <text
                  x={p.x}
                  y={below ? p.y + 37 : p.y - 29}
                  textAnchor="middle"
                  fill="#63637A"
                  fontSize="9"
                  letterSpacing="0.8"
                  fontFamily="Inter, sans-serif"
                >
                  {e.type.toUpperCase()}
                </text>
              </motion.g>
            )
          })}
        </svg>

        {/* risk legend */}
        <div className="flex items-center justify-center gap-4 px-4 py-2.5 border-t border-line">
          {[
            ['low', 'Low'],
            ['medium', 'Medium'],
            ['high', 'High'],
            ['critical', 'Critical'],
          ].map(([k, label]) => (
            <span key={k} className="flex items-center gap-1.5">
              <span className="w-[7px] h-[7px] rounded-full" style={{ background: entRisk[k] }} />
              <span className="text-[10px] text-dim">{label} risk</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Fraud-score derivation: base rate + weighted factors that sum to the score,
// each with the source it came from. Shows how the number is reached.
// ---------------------------------------------------------------------------
function ScoreBreakdown({ claim }) {
  const { base, factors } = claim.scoreBreakdown
  const scorePct = (claim.fraudScore * 100).toFixed(0)
  const levelColor = riskColor[claim.fraudLevel] || '#F26722'
  const maxAbs = Math.max(base, ...factors.map((f) => Math.abs(f.points)), 0.01)

  const rows = [
    { label: 'Base rate', points: base, source: 'Portfolio prior probability', kind: 'base' },
    ...factors.map((f) => ({ ...f, kind: 'factor' })),
  ]

  const colorFor = (pts, kind) => {
    if (kind === 'base') return '#9C9CAF'
    if (pts > 0) return '#FF6B35'
    if (pts < 0) return '#2BD98F'
    return '#63637A'
  }

  const sign = (pts) => (pts > 0 ? '+' : pts < 0 ? '−' : '') + Math.abs(pts).toFixed(2)

  return (
    <div className="rounded-xl bg-panel border border-line p-4 space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="kicker text-dim">How this score is derived</div>
        <div className="text-[10px] uppercase tracking-wide text-dim">weighted factors</div>
      </div>

      {/* headline meter */}
      <div>
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-[20px] font-semibold tabular-nums" style={{ color: levelColor }}>
            {scorePct}%
          </span>
          <span className="text-[11px] text-dim">fraud risk score</span>
        </div>
        <div className="h-2 rounded-full bg-raise overflow-hidden">
          <motion.div
            key={claim.id}
            initial={{ width: 0 }}
            animate={{ width: `${scorePct}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, #F26722, ${levelColor})` }}
          />
        </div>
      </div>

      {/* contributing factors */}
      <div className="space-y-2.5 pt-1">
        <div className="text-[10px] uppercase tracking-wide text-dim">Contributing factors</div>
        {rows.map((r, i) => {
          const c = colorFor(r.points, r.kind)
          return (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11.5px] text-body">{r.label}</span>
                <span
                  className="text-[11px] font-semibold tabular-nums shrink-0"
                  style={{ color: c }}
                >
                  {sign(r.points)}
                </span>
              </div>
              <div className="h-[5px] rounded-full bg-raise overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(Math.abs(r.points) / maxAbs) * 100}%` }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: c, opacity: r.points === 0 ? 0.35 : 0.9 }}
                />
              </div>
              <div className="text-[10px] text-dim mt-1">
                {r.source}
                {r.note ? ` · ${r.note}` : ''}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* total */}
      <div className="pt-2.5 border-t border-line flex items-center justify-between">
        <span className="text-[11px] text-mut">Model total</span>
        <span className="text-[13px] font-semibold tabular-nums" style={{ color: levelColor }}>
          {scorePct}%
        </span>
      </div>

      <p className="text-[10.5px] leading-relaxed text-dim">
        Ensemble fraud model · factor weights calibrated on historical claim dispositions.
        Scores at or above 70% route to SIU review.
      </p>
    </div>
  )
}

function ClaimDetail({ claim }) {
  return (
    <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 max-w-[720px]">
      {/* header */}
      <div>
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <div>
            <div className="text-[15px] font-semibold text-body">{claim.id}</div>
            <div className="text-[12px] text-dim">{claim.claimant}</div>
          </div>
          <div className="text-right">
            <div
              className="text-[18px] font-semibold tabular-nums"
              style={{ color: riskColor[claim.fraudLevel] }}
            >
              {(claim.fraudScore * 100).toFixed(0)}%
            </div>
            <div className="text-[10px] uppercase tracking-wide text-dim">fraud risk</div>
          </div>
        </div>
        <div className="text-[12.5px] leading-relaxed text-mut">{claim.summary}</div>
      </div>

      {/* meta */}
      <div className="grid grid-cols-2 gap-3">
        <div className="px-3 py-2.5 rounded-lg bg-raise">
          <div className="text-[10px] uppercase tracking-wide text-dim mb-1">Filed</div>
          <div className="text-[12px] text-body">{claim.filedDate}</div>
        </div>
        <div className="px-3 py-2.5 rounded-lg bg-raise">
          <div className="text-[10px] uppercase tracking-wide text-dim mb-1">Amount</div>
          <div className="text-[12px] text-body font-semibold">{claim.claimAmount}</div>
        </div>
        <div className="px-3 py-2.5 rounded-lg bg-raise col-span-2">
          <div className="text-[10px] uppercase tracking-wide text-dim mb-1">Status</div>
          <div
            className="text-[12px] font-medium"
            style={{ color: statusColor[claim.status] || '#EDEDF2' }}
          >
            {claim.status}
          </div>
        </div>
      </div>

      {/* dynamic claim graph */}
      <ClaimGraph claim={claim} />

      {/* score derivation */}
      <ScoreBreakdown claim={claim} />

      {/* initial screening results */}
      <div>
        <div className="kicker text-dim mb-3">Initial Screening Results</div>
        <div className="space-y-2">
          {claim.screeningResults.map((sr, i) => {
            const colors = {
              critical: '#FF3B30',
              flagged: '#FF6B35',
              alert: '#FFA500',
              clear: '#2BD98F',
            }
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="px-3 py-2.5 rounded-lg bg-raise border border-line"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-[12px] text-body font-medium">{sr.check}</span>
                  <span
                    className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-opacity-20"
                    style={{
                      color: colors[sr.status],
                      background: colors[sr.status] + '30',
                    }}
                  >
                    {sr.status}
                  </span>
                </div>
                <p className="text-[11px] text-dim">{sr.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* key entities */}
      <div>
        <div className="kicker text-dim mb-3">Key Entities & Risk</div>
        <div className="grid grid-cols-2 gap-2">
          {claim.keyEntities.map((ent, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="px-3 py-2.5 rounded-lg bg-panel border border-line"
            >
              <div className="flex items-start justify-between gap-2 mb-0.5">
                <span className="text-[10px] uppercase tracking-wide text-dim">{ent.type}</span>
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                  style={{ background: entRisk[ent.risk] || '#9C9CAF' }}
                />
              </div>
              <div className="text-[12px] text-body">{ent.value}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* next steps */}
      <div className="px-3 py-2.5 rounded-lg bg-exl/10 border border-exl/25">
        <div className="text-[10px] uppercase tracking-wide text-exl mb-1.5">Next Steps</div>
        <p className="text-[12px] leading-relaxed text-body">{claim.nextSteps}</p>
      </div>
    </motion.div>
  )
}

export default function ClaimExamples() {
  const [selectedId, setSelectedId] = useState(EXAMPLE_CLAIMS[0].id)
  const selected = EXAMPLE_CLAIMS.find((c) => c.id === selectedId)

  return (
    <div className="absolute inset-0 flex bg-[#0A0A0F]">
      {/* claims list */}
      <div className="w-[340px] shrink-0 border-r border-line p-4 overflow-y-auto space-y-2 bg-gradient-to-b from-[#0D0D13] to-[#0A0A0F]">
        <div className="sticky top-0 mb-3 pb-2 border-b border-line">
          <div className="kicker text-dim">Example Claims</div>
          <p className="text-[11px] text-mut mt-1">5 representative cases from current portfolio</p>
        </div>
        {EXAMPLE_CLAIMS.map((claim) => (
          <ClaimCard
            key={claim.id}
            claim={claim}
            isSelected={selectedId === claim.id}
            onSelect={setSelectedId}
          />
        ))}
      </div>

      {/* details */}
      <div className="flex-1 overflow-y-auto p-6">
        <AnimatePresence mode="wait">{selected && <ClaimDetail key={selected.id} claim={selected} />}</AnimatePresence>
      </div>
    </div>
  )
}
