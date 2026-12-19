import { ChevronDown, List } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useSession } from '../store/session'
import { buildJumpGroups } from './jumpGroups.ts'

export function JumpList() {
  const steps = useSession((s) => s.steps)
  const stepIndex = useSession((s) => s.stepIndex)
  const track = useSession((s) => s.track)
  const exerciseStarts = useSession((s) => s.exerciseStarts)
  const gotoStep = useSession((s) => s.gotoStep)
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const groups = buildJumpGroups(steps, track, exerciseStarts)
  const current = steps[stepIndex]
  const summary =
    track === 'practice'
      ? (current?.section ?? 'Ćwiczenie')
      : `Krok ${stepIndex + 1} / ${steps.length}`

  useEffect(() => {
    if (!open) return
    function onDoc(e: MouseEvent) {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex max-w-[14rem] items-center gap-1.5 rounded-lg px-2 py-1 text-left text-slate-200 hover:bg-white/10 sm:max-w-[18rem]"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <List size={14} className="shrink-0 text-cyan-200" />
        <span className="min-w-0 truncate text-sm">{summary}</span>
        <ChevronDown size={14} className={`shrink-0 text-slate-400 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-1 max-h-[min(24rem,70vh)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-white/15 bg-[#0b1524]/97 p-2 shadow-xl hud-scroll"
          role="listbox"
        >
          {groups.map((group) => (
            <div key={`${group.title}-${group.items[0]?.index ?? 0}`} className="mb-2 last:mb-0">
              <div className="sticky top-0 bg-[#0b1524] px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-cyan-200/80">
                {group.title}
              </div>
              {group.items.map((item) => {
                const active = item.index === stepIndex
                return (
                  <button
                    key={`${item.index}-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      gotoStep(item.index)
                      setOpen(false)
                    }}
                    className={`block w-full rounded-lg px-2 py-1.5 text-left text-xs leading-snug ${
                      active ? 'bg-cyan-400/20 text-white' : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
