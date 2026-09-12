import { Check, X } from 'lucide-react'
import { useSession } from '../store/session'

export function VerdictToast() {
  const verdict = useSession((s) => s.verdict)
  if (!verdict) return null
  const ok = verdict === 'ok'
  return (
    <div className="pointer-events-none absolute right-3 top-[4.75rem] z-40 sm:right-5 sm:top-[5.25rem]">
      <div
        className={`verdict-toast flex h-16 w-16 items-center justify-center rounded-full shadow-[0_0_28px_rgba(0,0,0,0.45)] sm:h-[4.5rem] sm:w-[4.5rem] ${
          ok ? 'bg-emerald-400 text-emerald-950' : 'bg-rose-500 text-white'
        }`}
        role="status"
        aria-live="polite"
        aria-label={ok ? 'Dobrze' : 'Błąd'}
      >
        {ok ? <Check size={36} strokeWidth={3} /> : <X size={36} strokeWidth={3} />}
      </div>
    </div>
  )
}
