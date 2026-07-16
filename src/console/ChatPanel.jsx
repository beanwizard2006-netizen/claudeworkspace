import { useState, useRef, useEffect } from 'react'
import { STARTER_PROMPTS } from '../data/responses'

// **bold** + newline renderer — no markdown lib needed for seeded content.
function Rich({ text }) {
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, i) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g)
        return (
          <span key={i}>
            {parts.map((p, j) =>
              p.startsWith('**') && p.endsWith('**') ? (
                <strong key={j} className="text-white font-semibold">
                  {p.slice(2, -2)}
                </strong>
              ) : (
                <span key={j}>{p}</span>
              )
            )}
            {i < lines.length - 1 && <br />}
          </span>
        )
      })}
    </>
  )
}

function Spark() {
  return (
    <span className="mt-[3px] shrink-0 w-[22px] h-[22px] rounded-md bg-exl/12 border border-exl/30 flex items-center justify-center">
      <svg viewBox="0 0 12 12" className="w-[11px] h-[11px]">
        <path d="M6 0.5 L7.2 4.8 L11.5 6 L7.2 7.2 L6 11.5 L4.8 7.2 L0.5 6 L4.8 4.8 Z" fill="#F26722" />
      </svg>
    </span>
  )
}

function Message({ msg, onPath }) {
  if (msg.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[70%] px-3.5 py-2 rounded-xl rounded-br-sm bg-raise hairline text-[13.5px] leading-relaxed text-body">
          {msg.text}
        </div>
      </div>
    )
  }
  return (
    <div className="flex gap-2.5">
      <Spark />
      <div className="min-w-0 max-w-[82%]">
        <div
          className={
            'text-[13.5px] leading-[1.65] text-body/95 ' + (msg.streaming ? 'caret' : '')
          }
        >
          <Rich text={msg.text} />
        </div>
        {!msg.streaming && msg.resp && (
          <button
            onClick={() => onPath(msg.resp)}
            className="group mt-2.5 flex items-start gap-2 text-left"
            title="Re-trace this retrieval on the graph"
          >
            <span className="mt-[3px] shrink-0 text-[10px] uppercase tracking-wide2 font-semibold text-exl/90">
              Retrieved via
            </span>
            <span className="text-[11px] leading-[1.6] text-mut group-hover:text-body transition-colors font-mono">
              {msg.resp.pathLabel}
            </span>
          </button>
        )}
      </div>
    </div>
  )
}

export default function ChatPanel({ messages, busy, onSend, onPath }) {
  const [value, setValue] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  const submit = (e) => {
    e?.preventDefault()
    if (!value.trim() || busy) return
    onSend(value)
    setValue('')
  }

  return (
    <section className="flex-1 min-h-0 border-t border-line bg-panel flex flex-col">
      <div className="h-[34px] shrink-0 px-4 flex items-center justify-between border-b border-line">
        <span className="kicker text-dim">Ask the context layer</span>
        <span className="text-[11px] text-dim hidden md:block">
          Every answer is grounded in the live graph above
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-start justify-center max-w-[640px] mx-auto w-full">
            <p className="text-[13.5px] text-mut leading-relaxed mb-3.5">
              Ask about the demo book — claims, fraud, subrogation, underwriting.
              The layer retrieves the exact subgraph behind each answer.
            </p>
            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => onSend(p)}
                  className="px-3 py-1.5 rounded-lg bg-panel2 hairline text-[12.5px] text-body/90 hover:border-exl/50 hover:text-white transition-colors text-left"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => <Message key={i} msg={m} onPath={onPath} />)
        )}
      </div>

      <form onSubmit={submit} className="shrink-0 px-4 pb-4 pt-1">
        <div className="flex items-center gap-2 rounded-xl bg-panel2 hairline focus-within:border-exl/50 transition-colors px-3.5 py-2">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={busy ? 'Retrieving…' : 'Ask across claims, policy, fraud, subrogation…'}
            disabled={busy}
            className="flex-1 bg-transparent outline-none text-[13.5px] text-body placeholder:text-dim disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={busy || !value.trim()}
            className="shrink-0 w-[30px] h-[30px] rounded-lg bg-exl hover:bg-exlBright disabled:bg-raise disabled:text-dim text-white flex items-center justify-center transition-colors"
            aria-label="Send"
          >
            <svg viewBox="0 0 14 14" className="w-[13px] h-[13px]">
              <path d="M2 7h9M8 3.5 11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </form>
    </section>
  )
}
