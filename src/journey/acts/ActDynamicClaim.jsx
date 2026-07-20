import { useRef } from 'react'
import { ActShell, ActCopy, useScrollTimeline } from '../shared'

export default function ActDynamicClaim({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      // title
      tl.fromTo('.adc-title', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0)

      // claim event
      .fromTo('.adc-claim-box', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.5)' }, 0.3)

      // arrows flowing from claim
      .fromTo('.adc-arrow', { strokeDashoffset: (i, el) => el.getAttribute('data-len'), opacity: 0 },
        { strokeDashoffset: 0, opacity: 0.7, stagger: 0.2, duration: 0.6, ease: 'power1.inOut' }, 0.65)

      // dynamic graph cards
      .fromTo('.adc-entity', { opacity: 0, x: -10, y: 10 },
        { opacity: 1, x: 0, y: 0, stagger: 0.12, duration: 0.35, ease: 'back.out(1.3)' }, 0.9)

      // screening results appear
      .fromTo('.adc-check', { opacity: 0, x: 8 },
        { opacity: 1, x: 0, stagger: 0.08, duration: 0.28, ease: 'power1.out' }, 1.4)

      // fraud score badge
      .fromTo('.adc-score', { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.75)' }, 1.7)

      // absorption animation — dynamic graph flows into main graph
      .fromTo('.adc-dynamic', { opacity: 1 }, { opacity: 0, duration: 0.4 }, 2.8)
      .fromTo('.adc-merge-pulse', { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 2.65)

      // final state: merged
      .fromTo('.adc-integrated', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 3.1)
    },
    { reduced, end: 'bottom 92%' }
  )

  return (
    <ActShell height="160vh" sectionRef={ref}>
      <div className="w-full grid grid-cols-[1fr_minmax(320px,38%)] items-center gap-[6vw] px-[6.5vw]">
        {/* visualization */}
        <div className="relative justify-self-center">
          {/* title */}
          <div className="adc-title mb-8">
            <h3 className="text-[24px] font-semibold text-body mb-2">Per-Claim Dynamic Graphs</h3>
            <p className="text-[13px] leading-relaxed text-mut max-w-md">
              As new claims arrive, the system instantly creates a specialized subgraph for each one. Initial screening detects risk patterns in real time, then integrates the findings into the unified context.
            </p>
          </div>

          {/* incoming claim */}
          <div className="adc-claim-box w-full max-w-sm px-4 py-3.5 rounded-xl bg-panel hairline border-l-2 border-cyanx mb-6">
            <div className="text-[10px] uppercase tracking-wide text-cyanx font-semibold mb-2">Incoming claim</div>
            <div className="text-[13.5px] font-semibold text-body mb-1">CLM-10447</div>
            <div className="text-[11.5px] text-mut">Water damage · Commercial property · $125K</div>
          </div>

          {/* flow diagram */}
          <div className="relative w-full h-64 mb-8">
            <svg viewBox="0 0 400 240" className="w-full" preserveAspectRatio="xMidYMid meet">
              {/* arrows */}
              <path
                className="adc-arrow"
                data-len="60"
                strokeDasharray="60"
                d="M 200 60 L 200 90"
                stroke="#00D9E0"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#arrow-cyan)"
              />
              <path
                className="adc-arrow"
                data-len="90"
                strokeDasharray="90"
                d="M 200 90 Q 80 120, 40 150"
                stroke="#7A63FF"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#arrow-violet)"
              />
              <path
                className="adc-arrow"
                data-len="90"
                strokeDasharray="90"
                d="M 200 90 Q 320 120, 360 150"
                stroke="#2BD98F"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#arrow-mint)"
              />

              {/* dynamic graph entities */}
              <g className="adc-entity">
                <circle cx="40" cy="150" r="8" fill="#7A63FF" opacity="0.9" />
                <text x="40" y="175" textAnchor="middle" fontSize="10" fill="#9C9CAF" fontFamily="Inter">
                  Entities
                </text>
              </g>
              <g className="adc-entity">
                <circle cx="200" cy="150" r="8" fill="#2BD98F" opacity="0.9" />
                <text x="200" y="175" textAnchor="middle" fontSize="10" fill="#9C9CAF" fontFamily="Inter">
                  Relationships
                </text>
              </g>
              <g className="adc-entity">
                <circle cx="360" cy="150" r="8" fill="#00D9E0" opacity="0.9" />
                <text x="360" y="175" textAnchor="middle" fontSize="10" fill="#9C9CAF" fontFamily="Inter">
                  Patterns
                </text>
              </g>

              <defs>
                <marker id="arrow-cyan" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <path d="M0 0 L6 3 L0 6 Z" fill="#00D9E0" />
                </marker>
                <marker id="arrow-violet" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <path d="M0 0 L6 3 L0 6 Z" fill="#7A63FF" />
                </marker>
                <marker id="arrow-mint" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                  <path d="M0 0 L6 3 L0 6 Z" fill="#2BD98F" />
                </marker>
              </defs>
            </svg>
          </div>

          {/* screening results */}
          <div className="space-y-2 mb-6">
            <div className="text-[11px] uppercase tracking-wide text-dim font-semibold mb-2.5">Initial screening</div>
            <div className="adc-check px-3 py-2 rounded-lg bg-raise border border-line/50">
              <span className="text-[11px] text-body">✓ Property on file</span>
            </div>
            <div className="adc-check px-3 py-2 rounded-lg bg-raise border border-line/50">
              <span className="text-[11px] text-cyanx">⚠ Scope unclear · 40% variance</span>
            </div>
            <div className="adc-check px-3 py-2 rounded-lg bg-raise border border-line/50">
              <span className="text-[11px] text-cyanx">⚠ Limited documentation</span>
            </div>
          </div>

          {/* fraud score */}
          <div className="adc-score w-20 h-20 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/30 flex items-center justify-center">
            <div className="text-center">
              <div className="text-[22px] font-semibold text-orange-400">0.68</div>
              <div className="text-[8px] uppercase tracking-wide text-dim">risk</div>
            </div>
          </div>
        </div>

        {/* text */}
        <ActCopy index="08" name="Dynamic Graphs" title={<>Dynamic analysis, real-time integration.</>} className="">
          <div className="space-y-4 text-[13px] leading-relaxed text-mut">
            <p>
              The moment a claim arrives, a <span className="text-body font-medium">specialized subgraph forms</span> automatically.
            </p>
            <p>
              Initial screening <span className="text-body font-medium">detects fraud signals</span> in seconds: duplicate patterns, treatment provider links, medical-injury mismatch, timeline gaps.
            </p>
            <p>
              Each screening result feeds <span className="text-body font-medium">risk scoring</span> instantly visible to adjusters.
            </p>
            <p>
              Once analyzed, the claim's graph <span className="text-body font-medium">integrates seamlessly</span> into the unified context graph. Its risk profile, entities, and decision patterns now inform all future queries and agent reasoning on that claim.
            </p>
            <p className="text-[12px] text-dim pt-2">
              No latency. No manual routing. The claim is grounded the moment it's filed.
            </p>
          </div>
        </ActCopy>

        {/* absorption phase (hidden until animation triggers) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center adc-dynamic opacity-0">
          <div className="adc-merge-pulse absolute w-32 h-32 rounded-full border-2 border-exl" />
        </div>

        {/* integrated state (shown after merge) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center adc-integrated opacity-0">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-exl/20 border border-exl/50 flex items-center justify-center">
              <svg className="w-6 h-6 text-exl" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="text-[12px] font-semibold text-body">Integrated</div>
            <div className="text-[10px] text-dim mt-1">Graph updated</div>
          </div>
        </div>
      </div>
    </ActShell>
  )
}
