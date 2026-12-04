import { Check, X } from 'lucide-react'
import { DESKTOP_VERDICT_PX } from '../lab/hudLayout'
import { useSession } from '../store/session'

/** Mały znaczek w rzędzie celu. Nie jest nakładką na kartę. */
export function VerdictMark() {
  const verdict = useSession((s) => s.verdict)
  if (!verdict) return null
  const ok = verdict === 'ok'
  const icon = Math.round(DESKTOP_VERDICT_PX * 0.55)
  return (
    <div
      className={`verdict-toast flex shrink-0 items-center justify-center rounded-full ${
        ok ? 'bg-emerald-400 text-emerald-950' : 'bg-rose-500 text-white'
      }`}
      style={{ width: DESKTOP_VERDICT_PX, height: DESKTOP_VERDICT_PX }}
      role="status"
      aria-live="polite"
      aria-label={ok ? 'Dobrze' : 'Błąd'}
    >
      {ok ? <Check size={icon} strokeWidth={3} /> : <X size={icon} strokeWidth={3} />}
    </div>
  )
}
