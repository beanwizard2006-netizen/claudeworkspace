import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from './shared'
import { COLORS } from '../design/tokens'

// The persistent data-current that threads every act together.
// One SVG path spans the whole journey; a fixed canvas renders particles
// flowing along it, culled to the viewport.
export default function Spine({ geometry, reduced }) {
  const pathRef = useRef(null)
  const glowRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!geometry || !pathRef.current) return
    const path = pathRef.current
    const L = path.getTotalLength()
    if (!L) return

    // sample the path once for cheap particle positioning
    const SAMPLES = 900
    const pts = new Float32Array(SAMPLES * 2)
    for (let i = 0; i < SAMPLES; i++) {
      const p = path.getPointAtLength((i / (SAMPLES - 1)) * L)
      pts[i * 2] = p.x
      pts[i * 2 + 1] = p.y
    }

    const reveal = { len: reduced ? L : 0 }
    path.style.strokeDasharray = `${L}`
    glowRef.current.style.strokeDasharray = `${L}`
    const setDash = () => {
      path.style.strokeDashoffset = `${L - reveal.len}`
      glowRef.current.style.strokeDashoffset = `${L - reveal.len}`
    }
    setDash()

    let trigger
    if (!reduced) {
      trigger = ScrollTrigger.create({
        start: 0,
        end: () => document.documentElement.scrollHeight - window.innerHeight,
        onUpdate: (self) => {
          reveal.len = Math.min(L * self.progress * 1.12 + window.innerHeight * 0.55, L)
          setDash()
        },
      })
      reveal.len = Math.min(window.innerHeight * 0.55, L)
      setDash()
    }

    // ---- particles -----------------------------------------------------------
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let vw = window.innerWidth
    let vh = window.innerHeight
    const sizeCanvas = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      canvas.width = vw * dpr
      canvas.height = vh * dpr
    }
    sizeCanvas()
    window.addEventListener('resize', sizeCanvas)

    const N = 30
    const particles = Array.from({ length: N }, (_, i) => ({
      t: i / N,
      speed: 0.00018 + Math.random() * 0.00028,
      r: 1.4 + Math.random() * 1.6,
      c: Math.random() < 0.72 ? COLORS.exl : Math.random() < 0.5 ? COLORS.cyan : COLORS.violet,
    }))

    let raf
    let alive = true
    const frame = () => {
      if (!alive) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, vw, vh)
      if (!reduced) {
        const scrollY = window.scrollY
        const maxT = reveal.len / L
        for (const p of particles) {
          p.t += p.speed
          if (p.t > maxT) p.t = Math.random() * maxT * 0.9
          const idx = Math.floor(p.t * (SAMPLES - 1)) * 2
          const x = pts[idx]
          const y = pts[idx + 1] - scrollY
          if (y < -24 || y > vh + 24) continue
          ctx.globalAlpha = 0.75
          ctx.fillStyle = p.c
          ctx.beginPath()
          ctx.arc(x, y, p.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = 0.16
          ctx.beginPath()
          ctx.arc(x, y, p.r * 3.4, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      trigger?.kill()
      window.removeEventListener('resize', sizeCanvas)
    }
  }, [geometry, reduced])

  if (!geometry) return null
  const { d, height } = geometry

  return (
    <>
      <svg
        className="absolute top-0 left-0 w-full pointer-events-none"
        style={{ height, zIndex: 1 }}
        aria-hidden="true"
      >
        <path
          ref={glowRef}
          d={d}
          fill="none"
          stroke={COLORS.exl}
          strokeOpacity="0.1"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          ref={pathRef}
          d={d}
          fill="none"
          stroke={COLORS.exl}
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 2 }}
        aria-hidden="true"
      />
    </>
  )
}
