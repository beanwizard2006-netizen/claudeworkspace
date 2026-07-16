import { useState, useEffect } from 'react'
import ConsoleView from './console/ConsoleView'
import JourneyView from './journey/JourneyView'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fn = (e) => setReduced(e.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return reduced
}

function Lockup() {
  return (
    <div className="flex items-baseline gap-[3px] select-none">
      <span className="font-display font-700 text-[19px] leading-none tracking-tightest text-exl font-bold">
        EXL
      </span>
      <span className="font-display text-[19px] leading-none tracking-tightest text-body font-semibold">
        Praxis<span className="text-mut">.ai</span>
      </span>
      <span className="ml-3 hidden lg:inline-block text-[10px] font-medium uppercase tracking-wide2 text-dim border border-line rounded px-1.5 py-0.5">
        Enterprise Context Layer
      </span>
    </div>
  )
}

function Switcher({ view, setView }) {
  const opts = [
    { id: 'console', label: 'The Console' },
    { id: 'journey', label: 'How it works' },
  ]
  return (
    <div className="flex items-center rounded-lg bg-panel2 hairline p-[3px] gap-[2px]">
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => setView(o.id)}
          className={
            'relative px-4 py-1.5 rounded-md text-[13px] font-medium transition-colors duration-200 ' +
            (view === o.id
              ? 'text-white bg-raise shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09),0_1px_6px_rgba(0,0,0,0.5)]'
              : 'text-mut hover:text-body')
          }
        >
          {view === o.id && (
            <span className="absolute left-1/2 -translate-x-1/2 -bottom-[4px] h-[2px] w-5 rounded-full bg-exl" />
          )}
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function App() {
  const [view, setView] = useState('console')

  return (
    <div className="grain min-h-full flex flex-col bg-ink">
      <header className="fixed top-0 inset-x-0 z-50 h-[52px] flex items-center justify-between px-5 border-b border-line bg-ink/85 backdrop-blur-md">
        <Lockup />
        <div className="absolute left-1/2 -translate-x-1/2">
          <Switcher view={view} setView={setView} />
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-[12px] text-mut">
            <span className="dot-live inline-block w-[7px] h-[7px] rounded-full bg-mintx text-mintx" />
            Context layer&nbsp;<span className="text-body font-medium">live</span>
          </div>
          <div className="hidden xl:block text-[11px] uppercase tracking-wide2 text-dim font-medium">
            Insurance · Demo book
          </div>
        </div>
      </header>

      <div className="pt-[52px] flex-1 flex flex-col min-h-0">
        {view === 'console' ? <ConsoleView /> : <JourneyView />}
      </div>
    </div>
  )
}
