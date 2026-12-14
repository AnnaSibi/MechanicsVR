import { useSession } from '../store/session'

export function VolumeSlider({ compact = false }: { compact?: boolean }) {
  const volume = useSession((s) => s.volume)
  const setVolume = useSession((s) => s.setVolume)
  return (
    <label className="flex min-h-11 items-center gap-1.5 rounded-xl border border-cyan-100/40 bg-[#0b1220]/90 px-2 py-1 text-[11px] text-cyan-50">
      <span className={compact ? 'sr-only' : ''}>Głośność</span>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={volume}
        aria-label="Głośność narracji"
        onChange={(e) => setVolume(Number(e.target.value))}
        className={`h-1.5 cursor-pointer accent-cyan-300 ${compact ? 'w-16' : 'w-24'}`}
      />
    </label>
  )
}
