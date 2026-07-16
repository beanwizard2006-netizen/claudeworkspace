import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Scrub-linked timeline helper. With reduced motion the timeline is simply
// jumped to its end state — the story still reads, statically.
export function useScrollTimeline(sectionRef, build, options = {}) {
  const { start = 'top top', end = 'bottom bottom', scrub = 0.5, reduced = false } = options
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline(
        reduced
          ? { paused: true }
          : {
              scrollTrigger: {
                trigger: sectionRef.current,
                start,
                end,
                scrub,
              },
            }
      )
      build(tl)
      if (reduced) tl.progress(1)
    }, sectionRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])
}

// Copy block used beside each act's visual.
export function ActCopy({ index, name, title, children, className = '' }) {
  return (
    <div className={'act-copy max-w-[420px] ' + className}>
      <div className="kicker text-exl mb-4 flex items-center gap-2.5">
        <span className="inline-block w-6 h-px bg-exl/70" />
        {index} · {name}
      </div>
      <h2 className="font-display font-semibold text-body tracking-tightest leading-[1.06] text-[clamp(28px,3.1vw,42px)] mb-4">
        {title}
      </h2>
      <p className="text-[15px] leading-[1.7] text-mut">{children}</p>
    </div>
  )
}

// Outer act shell: tall section + sticky full-viewport frame.
export function ActShell({ height, sectionRef, children, z = 10 }) {
  return (
    <section ref={sectionRef} style={{ height }} className="relative" >
      <div
        className="sticky top-[52px] h-[calc(100vh-52px)] overflow-hidden flex items-center"
        style={{ zIndex: z }}
      >
        {children}
      </div>
    </section>
  )
}

export { gsap, ScrollTrigger }
