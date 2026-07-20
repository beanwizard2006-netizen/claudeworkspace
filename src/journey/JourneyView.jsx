import { useRef, useState, useLayoutEffect, useEffect } from 'react'
import { useReducedMotion } from '../App'
import { ScrollTrigger } from './shared'
import Spine from './Spine'
import { Opening, Finale } from './acts/Bookends'
import ActConnect from './acts/ActConnect'
import ActSemantic from './acts/ActSemantic'
import ActDynamicClaim from './acts/ActDynamicClaim'
import MergeStage from './acts/MergeStage'
import ActQuery from './acts/ActQuery'
import ActAgent from './acts/ActAgent'

export default function JourneyView() {
  const reduced = useReducedMotion()
  const rootRef = useRef(null)
  const refs = {
    opening: useRef(null),
    connect: useRef(null),
    semantic: useRef(null),
    dynamicClaim: useRef(null),
    stage: useRef(null),
    ask: useRef(null),
    act: useRef(null),
    finale: useRef(null),
  }
  const [geometry, setGeometry] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useLayoutEffect(() => {
    const measure = () => {
      const root = rootRef.current
      if (!root) return
      const w = root.clientWidth
      const at = (ref, fx, fy) => {
        const el = ref.current
        return { x: fx * w, y: el.offsetTop + fy * el.offsetHeight }
      }
      const anchors = [
        at(refs.opening, 0.5, 0.86),
        at(refs.connect, 0.665, 0.28),
        at(refs.connect, 0.665, 0.62),
        at(refs.semantic, 0.35, 0.45),
        at(refs.dynamicClaim, 0.65, 0.5),
        at(refs.stage, 0.5, 0.06),
        at(refs.stage, 0.5, 0.96),
        at(refs.ask, 0.67, 0.4),
        at(refs.act, 0.37, 0.42),
        at(refs.finale, 0.5, 0.3),
      ]
      let d = `M ${anchors[0].x.toFixed(1)} ${anchors[0].y.toFixed(1)}`
      for (let i = 1; i < anchors.length; i++) {
        const a = anchors[i - 1]
        const b = anchors[i]
        const dy = b.y - a.y
        d += ` C ${a.x.toFixed(1)} ${(a.y + dy * 0.42).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - dy * 0.42).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      }
      setGeometry({ d, height: root.scrollHeight })
    }
    measure()
    document.fonts?.ready?.then(() => {
      measure()
      ScrollTrigger.refresh()
    })
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={rootRef} className="journey-root relative">
      <Spine geometry={geometry} reduced={reduced} />
      <div className="relative" style={{ zIndex: 10 }}>
        <Opening sectionRef={refs.opening} />
        <ActConnect sectionRef={refs.connect} reduced={reduced} />
        <ActSemantic sectionRef={refs.semantic} reduced={reduced} />
        <ActDynamicClaim sectionRef={refs.dynamicClaim} reduced={reduced} />
        <MergeStage sectionRef={refs.stage} reduced={reduced} />
        <ActQuery sectionRef={refs.ask} reduced={reduced} />
        <ActAgent sectionRef={refs.act} reduced={reduced} />
        <Finale sectionRef={refs.finale} reduced={reduced} />
      </div>
    </div>
  )
}
