import {
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCollide,
  forceX,
  forceY,
} from 'd3-force'
import { NODE_KIND, COLORS } from '../design/tokens'
import { CORE_NODES, CORE_LINKS } from '../data/knowledge'

// Cluster anchors as fractions of canvas size — echoes the charter's
// left→right reading: information → decisions → expertise → outcomes,
// with the domain hubs holding the center.
const ANCHORS = {
  hub: { x: 0.43, y: 0.38 },
  info: { x: 0.15, y: 0.56 },
  decision: { x: 0.58, y: 0.72 },
  expertise: { x: 0.79, y: 0.26 },
  outcome: { x: 0.9, y: 0.62 },
}

const RADII = { 3: 10, 2: 7, 1: 5 }
const EPHEMERAL_CAP = 26
const MAX_FLOW_PARTICLES = 46

function nodeRadius(n) {
  return n.ephemeral ? 4 : RADII[n.size] || 5
}

// Pre-rendered radial glow sprites, one per color — cheap to stamp each frame.
const spriteCache = new Map()
function glowSprite(color) {
  if (spriteCache.has(color)) return spriteCache.get(color)
  const s = document.createElement('canvas')
  s.width = s.height = 64
  const g = s.getContext('2d')
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 32)
  grad.addColorStop(0, color + 'cc')
  grad.addColorStop(0.35, color + '55')
  grad.addColorStop(1, color + '00')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  spriteCache.set(color, s)
  return s
}

export class ContextGraphEngine {
  constructor(canvas, { reducedMotion = false, onStats = null } = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.reducedMotion = reducedMotion
    this.onStats = onStats
    this.w = 800
    this.h = 500
    this.dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.time = 0
    this.flowParticles = []
    this.ingestTrails = []
    this.highlight = null
    this.hoverNode = null
    this.destroyed = false

    this.nodes = CORE_NODES.map((n, i) => ({
      ...n,
      phase: (i * 2.399) % (Math.PI * 2), // golden-angle spread of breathing phases
      breathe: 0.55 + ((i * 7919) % 100) / 250,
      born: -10,
    }))
    this.links = CORE_LINKS.map(([a, b]) => ({ source: a, target: b }))
    this.byId = new Map(this.nodes.map((n) => [n.id, n]))
    this.ephemerals = []

    this.sim = forceSimulation(this.nodes)
      .force(
        'link',
        forceLink(this.links)
          .id((d) => d.id)
          .distance((l) => (l.source.kind === 'hub' && l.target.kind === 'hub' ? 150 : 85))
          .strength(0.22)
      )
      .force('charge', forceManyBody().strength((d) => (d.kind === 'hub' ? -270 : -115)))
      .force('collide', forceCollide().radius((d) => nodeRadius(d) + 19))
      .force('ax', forceX((d) => this.ax(d)).strength(0.055))
      .force('ay', forceY((d) => this.ay(d)).strength(0.075))
      .alphaDecay(0.015)
      .alphaTarget(reducedMotion ? 0 : 0.015)

    this._resize = this._resize.bind(this)
    this._frame = this._frame.bind(this)
    this._pointer = this._pointer.bind(this)
    this.ro = new ResizeObserver(this._resize)
    this.ro.observe(canvas.parentElement)
    canvas.addEventListener('pointermove', this._pointer)
    this._resize()

    if (reducedMotion) this.sim.tick(300) // settle instantly, render static
    this.raf = requestAnimationFrame(this._frame)
  }

  ax(d) {
    return (ANCHORS[d.kind] || ANCHORS.info).x * this.w
  }
  ay(d) {
    return (ANCHORS[d.kind] || ANCHORS.info).y * this.h
  }

  _resize() {
    const parent = this.canvas.parentElement
    if (!parent) return
    const { width, height } = parent.getBoundingClientRect()
    if (width < 10 || height < 10) return
    this.w = width
    this.h = height
    this.canvas.width = width * this.dpr
    this.canvas.height = height * this.dpr
    this.canvas.style.width = width + 'px'
    this.canvas.style.height = height + 'px'
    this.sim.alpha(0.5).restart()
    if (this.reducedMotion) this.sim.tick(200)
  }

  _pointer(e) {
    const rect = this.canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    let best = null
    let bestD = 18
    for (const n of this.nodes) {
      const d = Math.hypot(n.x - x, n.y - y)
      if (d < bestD) {
        bestD = d
        best = n
      }
    }
    this.hoverNode = best
  }

  // ---- streaming ingestion --------------------------------------------------
  ingest(connector, label) {
    const targets = connector.feeds
      .map((id) => this.byId.get(id))
      .filter(Boolean)
    if (!targets.length) return
    const target = targets[Math.floor(Math.random() * targets.length)]
    const side = Math.random() < 0.7 ? 'left' : 'bottom'
    const sx = side === 'left' ? -12 : Math.random() * this.w * 0.5
    const sy = side === 'left' ? this.h * (0.15 + Math.random() * 0.7) : this.h + 12

    const node = {
      id: `eph-${Date.now()}-${Math.floor(Math.random() * 1e4)}`,
      label,
      kind: 'info',
      size: 1,
      ephemeral: true,
      born: this.time,
      x: sx,
      y: sy,
      vx: 0,
      vy: 0,
      phase: Math.random() * Math.PI * 2,
      breathe: 0.7,
    }
    this.nodes.push(node)
    this.byId.set(node.id, node)
    this.ephemerals.push(node)
    this.links.push({ source: node, target })
    this.ingestTrails.push({ x: sx, y: sy, node, t0: this.time })
    this.spawnFlow(node, target, COLORS.cyan)

    // retire the oldest ephemeral beyond the cap
    if (this.ephemerals.length > EPHEMERAL_CAP) {
      const old = this.ephemerals.shift()
      old.dying = this.time
      setTimeout(() => this._remove(old), 900)
    }

    this.sim.nodes(this.nodes)
    this.sim.force('link').links(this.links)
    if (!this.reducedMotion) this.sim.alpha(0.35).restart()
    else this.sim.tick(60)
    this._emitStats()
  }

  _remove(node) {
    this.nodes = this.nodes.filter((n) => n !== node)
    this.links = this.links.filter((l) => l.source !== node && l.target !== node)
    this.byId.delete(node.id)
    this.sim.nodes(this.nodes)
    this.sim.force('link').links(this.links)
    this._emitStats()
  }

  _emitStats() {
    if (this.onStats) this.onStats({ nodes: this.nodes.length, edges: this.links.length })
  }

  spawnFlow(a, b, color) {
    if (this.flowParticles.length > MAX_FLOW_PARTICLES) return
    this.flowParticles.push({ a, b, t: 0, speed: 0.5 + Math.random() * 0.5, color })
  }

  // ---- traversal highlight ----------------------------------------------------
  highlightPath(ids) {
    const nodes = ids.map((id) => this.byId.get(id)).filter(Boolean)
    if (nodes.length < 2) return
    this.highlight = {
      nodes,
      t0: this.time,
      stepMs: 340,
      holdMs: 4200,
      fadeMs: 900,
    }
  }

  clearHighlight() {
    this.highlight = null
  }

  // ---- render loop -------------------------------------------------------------
  _frame(ts) {
    if (this.destroyed) return
    this.time = ts
    const ctx = this.ctx
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    ctx.clearRect(0, 0, this.w, this.h)

    // keep every node (and its label) inside the frame
    const mx = 46
    for (const n of this.nodes) {
      if (n.x == null) continue
      if (n.x < mx) n.x = mx
      else if (n.x > this.w - mx) n.x = this.w - mx
      if (n.y < 30) n.y = 30
      else if (n.y > this.h - 48) n.y = this.h - 48
    }

    const hl = this.highlight
    let hlState = null
    if (hl) {
      const el = ts - hl.t0
      const total = hl.stepMs * (hl.nodes.length - 1)
      if (el > total + hl.holdMs + hl.fadeMs) {
        this.highlight = null
      } else {
        const progress = Math.min(el / hl.stepMs, hl.nodes.length - 1)
        const fading = el > total + hl.holdMs
        const fade = fading ? 1 - (el - total - hl.holdMs) / hl.fadeMs : 1
        hlState = { progress, fade, set: new Set(hl.nodes.slice(0, Math.floor(progress) + 1)) }
      }
    }
    const dimmed = hlState ? 0.16 + 0.84 * (1 - hlState.fade) : 1

    // structural edges
    ctx.lineWidth = 1
    for (const l of this.links) {
      const { source: s, target: t } = l
      if (s.x == null || t.x == null) continue
      const inPath = hlState && hlState.set.has(s) && hlState.set.has(t)
      const a = inPath ? 0.35 : 0.13 * dimmed
      ctx.strokeStyle = `rgba(158,158,190,${a})`
      ctx.beginPath()
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(t.x, t.y)
      ctx.stroke()
    }

    // ambient flow particles along random edges
    if (!this.reducedMotion) {
      if (Math.random() < 0.09 && this.links.length && this.flowParticles.length < MAX_FLOW_PARTICLES) {
        const l = this.links[Math.floor(Math.random() * this.links.length)]
        const c = l.source.kind === 'expertise' || l.target.kind === 'expertise' ? COLORS.violet : COLORS.cyan
        this.spawnFlow(l.source, l.target, c)
      }
      this.flowParticles = this.flowParticles.filter((p) => {
        p.t += 0.016 * p.speed
        if (p.t >= 1 || p.a?.x == null) return false
        const x = p.a.x + (p.b.x - p.a.x) * p.t
        const y = p.a.y + (p.b.y - p.a.y) * p.t
        ctx.globalAlpha = Math.sin(p.t * Math.PI) * 0.8 * dimmed
        ctx.drawImage(glowSprite(p.color), x - 5, y - 5, 10, 10)
        ctx.globalAlpha = 1
        return true
      })

      // ingestion trails — streak from spawn point to the flying node
      this.ingestTrails = this.ingestTrails.filter((tr) => {
        const age = (ts - tr.t0) / 1200
        if (age >= 1 || tr.node.x == null) return false
        ctx.strokeStyle = `rgba(0,217,224,${0.4 * (1 - age)})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(tr.x, tr.y)
        ctx.lineTo(tr.node.x, tr.node.y)
        ctx.stroke()
        return true
      })
      ctx.lineWidth = 1
    }

    // retrieval path overlay — a luminous thread stitched across the graph
    if (hlState) {
      const { nodes } = hl
      const pathAlpha = hlState.fade
      ctx.lineWidth = 1.8
      for (let i = 0; i < Math.floor(hlState.progress); i++) {
        const a = nodes[i]
        const b = nodes[i + 1]
        if (a.x == null || b.x == null) continue
        const mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.12
        const my = (a.y + b.y) / 2 - (b.x - a.x) * 0.12
        ctx.strokeStyle = `rgba(242,103,34,${0.85 * pathAlpha})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.quadraticCurveTo(mx, my, b.x, b.y)
        ctx.stroke()
      }
      // traveling pulse on the active segment
      const seg = Math.floor(hlState.progress)
      if (seg < nodes.length - 1) {
        const f = hlState.progress - seg
        const a = nodes[seg]
        const b = nodes[seg + 1]
        if (a.x != null && b.x != null) {
          const mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.12
          const my = (a.y + b.y) / 2 - (b.x - a.x) * 0.12
          const x = (1 - f) * (1 - f) * a.x + 2 * (1 - f) * f * mx + f * f * b.x
          const y = (1 - f) * (1 - f) * a.y + 2 * (1 - f) * f * my + f * f * b.y
          ctx.drawImage(glowSprite(COLORS.exlBright), x - 12, y - 12, 24, 24)
        }
      }
      ctx.lineWidth = 1
    }

    // nodes
    const t = ts / 1000
    for (const n of this.nodes) {
      if (n.x == null) continue
      const kind = NODE_KIND[n.kind] || NODE_KIND.info
      const inPath = hlState && hlState.set.has(n)
      const baseR = nodeRadius(n)
      const breathe = this.reducedMotion ? 0 : Math.sin(t * n.breathe * 2 + n.phase) * 0.12
      let r = baseR * (1 + breathe)
      let alpha = inPath ? 1 : dimmed

      // birth pop / death fade for ephemerals
      if (n.ephemeral) {
        const age = (ts - n.born) / 600
        if (age < 1) r *= 0.3 + 0.7 * Math.min(age, 1)
        if (n.dying) alpha *= Math.max(0, 1 - (ts - n.dying) / 800)
      }

      const glowSize = inPath ? r * 7 : r * (n.kind === 'hub' ? 5.4 : 4.6)
      ctx.globalAlpha = alpha * (0.5 + breathe * 1.6 + (inPath ? 0.5 : 0))
      ctx.drawImage(glowSprite(kind.color), n.x - glowSize / 2, n.y - glowSize / 2, glowSize, glowSize)
      ctx.globalAlpha = alpha
      ctx.fillStyle = kind.color
      ctx.beginPath()
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
      ctx.fill()
      // crisp white core
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.beginPath()
      ctx.arc(n.x, n.y, Math.max(r * 0.32, 1.2), 0, Math.PI * 2)
      ctx.fill()

      if (inPath) {
        ctx.strokeStyle = `rgba(255,255,255,${0.7 * hlState.fade})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    // labels — priority-sorted with collision culling so text never overlaps
    // only show domain function (hub) labels by default; others appear on hover or in traversal path
    ctx.textAlign = 'center'
    const candidates = []
    for (const n of this.nodes) {
      if (n.x == null) continue
      const inPath = hlState && hlState.set.has(n)
      const isHover = this.hoverNode === n
      let show = n.kind === 'hub' || isHover || inPath
      let labelAlpha = inPath ? 1 : n.kind === 'hub' ? 0.92 * dimmed : 0.62 * dimmed
      if (n.ephemeral && !isHover) {
        const age = (ts - n.born) / 1000
        show = age < 4.5
        labelAlpha = age < 3.5 ? 0.75 : 0.75 * (1 - (age - 3.5))
        if (n.dying) labelAlpha = 0
      }
      if (!show || labelAlpha <= 0.02) continue
      const priority = inPath || isHover ? 0 : n.kind === 'hub' ? 1 : n.kind !== 'info' ? 2 : n.ephemeral ? 4 : 3
      candidates.push({ n, inPath, isHover, labelAlpha, priority })
    }
    candidates.sort((a, b) => a.priority - b.priority)
    const placed = []
    for (const c of candidates) {
      const { n } = c
      const hub = n.kind === 'hub'
      ctx.font = hub ? '600 11.5px "Space Grotesk", sans-serif' : '500 10.5px Inter, sans-serif'
      const y = n.y + nodeRadius(n) + (hub ? 16 : 13)
      const wText = ctx.measureText(n.label).width
      const rect = { x: n.x - wText / 2 - 5, y: y - 10, w: wText + 10, h: 15 }
      let collides = false
      for (const r of placed) {
        if (rect.x < r.x + r.w && rect.x + rect.w > r.x && rect.y < r.y + r.h && rect.y + rect.h > r.y) {
          collides = true
          break
        }
      }
      if (collides) continue
      placed.push(rect)
      ctx.fillStyle = `rgba(11,11,15,${c.labelAlpha * 0.85})`
      ctx.fillRect(n.x - wText / 2 - 4, y - 9, wText + 8, 13)
      ctx.fillStyle =
        c.isHover || c.inPath
          ? `rgba(255,255,255,${c.labelAlpha})`
          : `rgba(216,216,232,${c.labelAlpha})`
      ctx.fillText(n.label, n.x, y + 1)
    }

    if (!this.reducedMotion || this.highlight) this.raf = requestAnimationFrame(this._frame)
    else this.raf = requestAnimationFrame(this._frame) // keep loop for hover/ingest redraws (cheap at idle)
  }

  destroy() {
    this.destroyed = true
    cancelAnimationFrame(this.raf)
    this.ro.disconnect()
    this.canvas.removeEventListener('pointermove', this._pointer)
    this.sim.stop()
  }
}
