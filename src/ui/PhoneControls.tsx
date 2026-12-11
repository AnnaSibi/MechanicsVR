import { useSession } from '../store/session'
import { useOrientationAccess, usePhoneView } from './usePhoneView'

function recenter() {
  useSession.getState().bumpPhoneRecenter()
  window.dispatchEvent(new Event('mechanicsvr-recenter-orbit'))
}

/** Przyciski czujników i środkowania. Na pulpicie nic nie rysują. */
export function PhoneControls({ className = '' }: { className?: string }) {
  const phone = usePhoneView()
  const { status, allow } = useOrientationAccess(phone)
  if (!phone) return null
  const hint =
    status === 'denied'
      ? 'Brak zgody na czujniki. Przeciągnij palcem.'
      : status === 'unsupported' || status === 'absent'
        ? 'Przeciągnij palcem, żeby obracać widok.'
        : null
  return (
    <div className={`flex flex-wrap items-center gap-1 ${className}`}>
      {status === 'need-gesture' && (
        <button
          type="button"
          onClick={() => void allow()}
          className="min-h-11 rounded-full border border-cyan-300/70 bg-cyan-300/15 px-3 py-2 text-xs text-white"
        >
          Włącz czujniki
        </button>
      )}
      <button
        type="button"
        onClick={recenter}
        className="min-h-11 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs text-slate-100"
      >
        Wyśrodkuj widok
      </button>
      {hint && <span className="max-w-[14rem] text-[11px] leading-snug text-slate-300">{hint}</span>}
    </div>
  )
}
