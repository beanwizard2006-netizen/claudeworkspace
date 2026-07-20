import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EXAMPLE_CLAIMS } from '../data/claims'

const riskColor = {
  critical: '#FF3B30',
  'high-risk': '#FF6B35',
  'medium-risk': '#FFA500',
  'low-risk': '#2BD98F',
}

const statusColor = {
  'SIU Referral Pending': '#F26722',
  'Coverage Review': '#7A63FF',
  'Investigation + Legal Hold': '#FF3B30',
  'Claims Processing': '#2BD98F',
  'Third-Party Negotiation': '#FFA500',
}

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

function ClaimDetail({ claim }) {
  return (
    <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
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
        <div className="space-y-2">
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
                  style={{ background: riskColor[ent.risk] || '#9C9CAF' }}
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
