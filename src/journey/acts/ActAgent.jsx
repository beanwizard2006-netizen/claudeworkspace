import { useRef } from 'react'
import { ActShell, ActCopy, useScrollTimeline } from '../shared'

const STEPS = [
  'Fetched claim context · CLM-4471',
  'Fraud score 0.87 — threshold exceeded',
  'Compiled indicators: loss pattern, ISO history, treatment lag',
  '§542 notice drafted — statutory clock paused on referral',
  'Referral package → SIU queue (priority)',
  'Reserve action locked pending disposition',
  'Adjuster briefing email drafted for review',
]

const KPIS = [
  { v: '−38%', k: 'cycle time' },
  { v: '+21%', k: 'referral precision' },
  { v: '$125K', k: 'leakage avoided' },
]

export default function ActAgent({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useScrollTimeline(
    ref,
    (tl) => {
      tl.fromTo('.ax-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.05)
        // steps sit as ghost "pending" rows, then execute one by one
        .fromTo('.ax-step', { opacity: 0.16 }, { opacity: 1, stagger: 0.32, duration: 0.28, ease: 'power1.out' }, 0.5)
        .fromTo('.ax-run', { opacity: 1 }, { opacity: 0, duration: 0.15 }, 3.0)
        .fromTo('.ax-done', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 3.05)
        .fromTo('.ax-kpi', { scale: 0.85, opacity: 0, y: 10 }, { scale: 1, opacity: 1, y: 0, stagger: 0.16, duration: 0.3, ease: 'back.out(1.8)' }, 3.2)
        .fromTo('.ax-loop', { strokeDashoffset: (i, el) => el.getAttribute('data-len'), opacity: 0 }, { strokeDashoffset: 0, opacity: 1, stagger: 0.3, duration: 0.7, ease: 'power1.inOut' }, 3.7)
        .fromTo('.ax-loop-label', { opacity: 0 }, { opacity: 1, stagger: 0.25, duration: 0.3 }, 4.2)
    },
    { reduced, end: 'bottom 92%' }
  )

  return (
    <ActShell height="205vh" sectionRef={ref}>
      <div className="w-full grid grid-cols-[1fr_minmax(340px,40%)] items-center gap-[4vw] px-[6.5vw]">
        <div className="relative w-[620px] max-w-full justify-self-center order-1">
          {/* trace card */}
          <div className="ax-card w-[460px] rounded-xl bg-panel hairline overflow-hidden">
            <div className="px-4 py-3 border-b border-line flex items-center justify-between">
              <div>
                <div className="text-[13.5px] font-semibold text-body">SIU Referral Agent</div>
                <div className="text-[11px] text-dim">Executing fingerprint · R. Patel</div>
              </div>
              <span className="relative">
                <span className="ax-run absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-[10.5px] font-semibold text-mintx whitespace-nowrap">
                  <span className="w-[6px] h-[6px] rounded-full bg-mintx dot-live text-mintx" /> RUNNING
                </span>
                <span className="ax-done flex items-center gap-1.5 text-[10.5px] font-semibold text-exl whitespace-nowrap opacity-0">
                  <span className="w-[6px] h-[6px] rounded-full bg-exl" /> COMPLETE
                </span>
              </span>
            </div>
            <ol className="px-4 py-3.5 space-y-[9px]">
              {STEPS.map((s, i) => (
                <li key={i} className="ax-step flex items-start gap-2.5">
                  <span className="mt-[3px] shrink-0 w-[14px] h-[14px] rounded-full border border-mintx/50 flex items-center justify-center">
                    <svg viewBox="0 0 8 8" className="w-[7px] h-[7px]">
                      <path d="M1.5 4.2 L3.2 5.8 L6.5 2.2" fill="none" stroke="#2BD98F" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[12.5px] leading-[1.5] text-body/90">{s}</span>
                  <span className="ml-auto shrink-0 font-mono text-[10px] text-dim mt-[3px]">{(i * 0.8 + 0.4).toFixed(1)}s</span>
                </li>
              ))}
            </ol>
            <div className="px-4 pb-4 flex gap-2">
              {KPIS.map((k) => (
                <div key={k.k} className="ax-kpi flex-1 rounded-lg bg-raise px-3 py-2.5 border border-line">
                  <div className="font-display text-[17px] font-semibold text-exl">{k.v}</div>
                  <div className="text-[10.5px] text-mut leading-tight">{k.k}</div>
                </div>
              ))}
            </div>
          </div>

          {/* feedback loops back into the graphs */}
          <svg className="absolute top-0 -right-2 w-[150px] h-[420px] hidden lg:block" viewBox="0 0 150 420" fill="none">
            <path className="ax-loop" data-len="520" strokeDasharray="520" d="M 6 340 C 120 320, 130 120, 20 60" stroke="#2BD98F" strokeOpacity="0.6" strokeWidth="1.5" markerEnd="url(#axArrow)" />
            <path className="ax-loop" data-len="330" strokeDasharray="330" d="M 6 370 C 100 380, 120 260, 118 200" stroke="#F26722" strokeOpacity="0.6" strokeWidth="1.5" markerEnd="url(#axArrowO)" />
            <defs>
              <marker id="axArrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#2BD98F" fillOpacity="0.8" />
              </marker>
              <marker id="axArrowO" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#F26722" fillOpacity="0.8" />
              </marker>
            </defs>
            <text className="ax-loop-label" x="30" y="42" fill="#2BD98F" fontSize="10.5" fontFamily="Inter, sans-serif" opacity="0">
              reinforces expert
            </text>
            <text className="ax-loop-label" x="30" y="55" fill="#2BD98F" fontSize="10.5" fontFamily="Inter, sans-serif" opacity="0">
              decision patterns ↺
            </text>
            <text className="ax-loop-label" x="52" y="188" fill="#F26722" fontSize="10.5" fontFamily="Inter, sans-serif" opacity="0">
              flags anti-patterns
            </text>
          </svg>
        </div>

        <ActCopy index="07" name="Act" title={<>Agents that work like your best people.</>} className="order-2">
          Expert agents execute the task with full context — every step traceable,
          every action reinforcing proven decision patterns and flagging
          anti-patterns before they spread.
        </ActCopy>
      </div>
    </ActShell>
  )
}
