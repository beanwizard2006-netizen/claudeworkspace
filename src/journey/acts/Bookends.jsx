import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '../shared'

export function Opening({ sectionRef }) {
  return (
    <section ref={sectionRef} className="relative h-[96vh] flex items-center justify-center">
      <div className="relative z-10 text-center px-6 max-w-[760px] -mt-10">
        <div className="kicker text-exl mb-5 flex items-center justify-center gap-3">
          <span className="inline-block w-7 h-px bg-exl/70" />
          How it works · the backend journey
          <span className="inline-block w-7 h-px bg-exl/70" />
        </div>
        <h1 className="font-display font-bold tracking-tightest leading-[1.02] text-body text-[clamp(38px,4.6vw,62px)] mb-6">
          From raw signal<br />to grounded action.
        </h1>
        <p className="text-[16px] leading-[1.7] text-mut max-w-[540px] mx-auto">
          One continuous pipeline turns enterprise exhaust into trusted context — and
          context into expert action. Travel it end to end, exactly as it runs under
          the Console.
        </p>
        <div className="mt-12 flex flex-col items-center gap-2 text-dim">
          <span className="text-[11px] uppercase tracking-wide2">Scroll</span>
          <svg viewBox="0 0 14 8" className="w-[14px] h-[8px] animate-bounce">
            <path d="M1 1 L7 7 L13 1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}

const PHASES = [
  { n: 'Phase 1', t: 'Context Foundation', d: 'Connectors · lineage · context graph' },
  { n: 'Phase 2', t: 'Context Intelligence', d: 'Ranking · relevance · synthesis' },
  { n: 'Phase 3', t: 'Engineering & Delivery', d: 'EXLData.ai · Code Harbor · agents' },
]

export function Finale({ sectionRef, reduced }) {
  const ref = sectionRef || useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline(
        reduced
          ? { paused: true }
          : {
              scrollTrigger: { trigger: ref.current, start: 'top 65%', end: 'top 20%', scrub: 0.4 },
            }
      )
      tl.fromTo('.fx-item', { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 0.5, ease: 'power2.out' })
      if (reduced) tl.progress(1)
    }, ref)
    return () => ctx.revert()
  }, [reduced]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section ref={ref} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 46% 38% at 50% 52%, rgba(242,103,34,0.09), transparent 70%)' }}
      />
      <div className="relative z-10 text-center px-6 pb-10 max-w-[860px]">
        <div className="fx-item flex items-baseline justify-center gap-[4px] mb-7">
          <span className="font-display font-bold text-[30px] tracking-tightest text-exl">EXL</span>
          <span className="font-display font-semibold text-[30px] tracking-tightest text-body">
            Praxis<span className="text-mut">.ai</span>
          </span>
        </div>
        <h2 className="fx-item font-display font-bold tracking-tightest leading-[1.04] text-body text-[clamp(32px,3.8vw,54px)] mb-6">
          Reason with context.<br />Act like your best people.
        </h2>
        <p className="fx-item text-[15.5px] leading-[1.7] text-mut max-w-[560px] mx-auto mb-12">
          The Enterprise Context Layer above EXLData.ai and Code Harbor — so every AI
          interaction and autonomous agent works with trusted business context, like an
          employee, not isolated data.
        </p>
        <div className="fx-item flex flex-wrap justify-center gap-2.5">
          {PHASES.map((p, i) => (
            <div key={p.n} className="flex items-center gap-2.5">
              <div className="px-4 py-2.5 rounded-lg bg-panel hairline text-left">
                <div className="text-[10px] uppercase tracking-wide2 text-exl font-semibold mb-0.5">{p.n}</div>
                <div className="text-[13px] font-medium text-body leading-tight">{p.t}</div>
                <div className="text-[10.5px] text-dim mt-0.5">{p.d}</div>
              </div>
              {i < PHASES.length - 1 && <span className="text-dim text-[13px] hidden md:inline">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
