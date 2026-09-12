import { Headphones, VolumeX } from 'lucide-react'
import { ANNOTATION, ATTRIBUTION } from '../content/credits'
import { MODULES, PATHS } from '../curriculum'
import { PreviewCanvas } from '../lab/LabCanvas'
import { primeVoices } from '../lib/speech'
import { useSession } from '../store/session'
import { Button } from './Button'

export function Home() {
  const path = useSession((s) => s.path)
  const setPath = useSession((s) => s.setPath)
  const enterLab = useSession((s) => s.enterLab)
  const enterPractice = useSession((s) => s.enterPractice)
  const muted = useSession((s) => s.muted)
  const setMuted = useSession((s) => s.setMuted)

  return (
    <div className="relative h-dvh overflow-hidden bg-[#070b14] text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <PreviewCanvas />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/88 to-[#070b14]/35" />
      <div className="relative z-10 flex h-full flex-col overflow-y-auto px-5 py-6 sm:px-10">
        <header className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300/80">laboratorium</p>
            <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">algebraVR</h1>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setMuted(!muted)} aria-label="Narracja">
            {muted ? <VolumeX size={18} /> : <Headphones size={18} />}
          </Button>
        </header>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Wejdź do wirtualnego laboratorium algebry wektorowej. Chwytaj osie, ślizgaj wektory po linii działania,
          składaj wersory, odczytuj a·b ze śladu a⊗b, buduj a×b z biwektora i licz objętość iloczynem mieszanym.
        </p>

        <section className="mt-8">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">Wybierz ścieżkę narracji</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {PATHS.map((p) => {
              const active = path === p.id
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    primeVoices()
                    setPath(p.id)
                  }}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-cyan-300/70 bg-cyan-300/10 shadow-[0_0_24px_rgba(102,240,255,0.12)]'
                      : 'border-white/10 bg-white/5 hover:border-white/25'
                  }`}
                >
                  <div className="text-xs text-cyan-200">{p.title}</div>
                  <div className="mt-1 font-medium text-white">{p.audience}</div>
                  <p className="mt-2 text-sm leading-snug text-slate-400">{p.description}</p>
                </button>
              )
            })}
          </div>
        </section>

        <section className="mt-8 pb-10">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">Wejdź do modułu</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {MODULES.map((m) => (
              <article
                key={m.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1422]/80 p-5 backdrop-blur"
              >
                <div className="text-xs" style={{ color: m.color }}>
                  {m.title} · {m.steps.length} kroków
                </div>
                <h3 className="mt-1 font-serif text-2xl text-white">{m.subtitle}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-400">
                  {m.id === 1 && 'Układ R², wektor zaczepiony / ślizgowy / swobodny, skalowanie λ, metoda trójkąta.'}
                  {m.id === 2 && 'R³ prawoskrętny, więzy swobody, wersory i, j, k, normalizacja â = a/|a|.'}
                  {m.id === 3 && 'Intensywność, iloczyn tensorowy, norma Frobeniusa, ślad i kąt między wektorami.'}
                  {m.id === 4 && 'Antysymetria a∧b, pole równoległoboku, trzy cienie i a×b z reguły Sarrusa.'}
                  {m.id === 5 && 'Iloczyn mieszany (a×b)·c, objętość równoległościanu, czworościan 1/6 i det 3×3.'}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button className="w-full" onClick={() => enterLab(m.id)}>
                    Start lekcji
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => enterPractice(m.id)}>
                    Ćwiczenia
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <footer className="mt-6 max-w-3xl space-y-3 pb-4 text-xs leading-relaxed text-slate-500">
            <p className="text-slate-400">{ATTRIBUTION}</p>
            <p className="whitespace-pre-line">{ANNOTATION}</p>
            <p>
              Na podstawie dokumentacji dydaktycznej (moduły 1–5) oraz banku ćwiczeń. Pulpit: kliknięcie =
              dotknięcie, przeciąganie = chwyt. Na goglach: przycisk „Wejdź do VR” (WebXR).
            </p>
          </footer>
        </section>
      </div>
    </div>
  )
}
