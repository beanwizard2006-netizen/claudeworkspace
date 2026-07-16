import { RESPONSES, TOPIC_FALLBACKS, UNKNOWN_RESPONSE } from '../data/responses'

// ============================================================================
// Client-side response engine. Keyword matching over the seeded knowledge,
// topic-level fallbacks, and a graceful unknown handler — all grounded in
// the same node ids the live graph renders.
//
// Optional live-model seam: if the host page defines
// window.__EXLPRAXIS_LLM__ = async (query, kb) => string, answers stream
// from it instead (model: claude-sonnet-4-6 behind the host's own proxy).
// No API key is ever required or exposed by this prototype.
// ============================================================================

export function resolveQuery(raw) {
  const q = raw.toLowerCase()

  for (const r of RESPONSES) {
    for (const set of r.match) {
      if (set.every((kw) => q.includes(kw))) return { ...r, preamble: '' }
    }
  }
  for (const t of TOPIC_FALLBACKS) {
    if (t.keywords.some((kw) => q.includes(kw))) {
      const base = RESPONSES.find((r) => r.id === t.responseId)
      if (base) return { ...base, preamble: t.preamble }
    }
  }
  return { ...UNKNOWN_RESPONSE, preamble: '' }
}

// Streams `text` in word-ish chunks. Returns a cancel function.
export function streamText(text, { onChunk, onDone, cps = 950, reducedMotion = false }) {
  if (reducedMotion) {
    onChunk(text)
    onDone?.()
    return () => {}
  }
  const tokens = text.split(/(\s+)/)
  let i = 0
  let cancelled = false
  function step() {
    if (cancelled) return
    // 2–4 tokens per tick keeps a natural cadence
    const n = 2 + Math.floor(Math.random() * 3)
    const chunk = tokens.slice(i, i + n).join('')
    i += n
    if (chunk) onChunk(chunk)
    if (i < tokens.length) {
      setTimeout(step, (chunk.length / cps) * 1000 + 14)
    } else {
      onDone?.()
    }
  }
  setTimeout(step, 260)
  return () => {
    cancelled = true
  }
}

// Simulated retrieval latency before an answer begins.
export function retrievalDelay() {
  return 700 + Math.random() * 500
}
