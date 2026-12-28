import { Headphones, VolumeX } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { APP_NAME, ANNOTATION, ATTRIBUTION, AUTHOR, ENHANCE_LOGO, ENHANCE_LOGO_ALT } from '../content/credits'
import { MODULES, PATHS } from '../curriculum'
import { modulesByChapter, START_CHAPTER_ID } from '../curriculum/chapters'
import { EXAM_DIFFICULTY, EXAM_LENGTH } from '../exam/difficulty'
import { primeVoices } from '../lib/speech'
import { publicUrl } from '../lib/publicUrl'
import { VR_ENVS } from '../lab/vrEnv'
import { useSession } from '../store/session'
import { Button } from './Button'
import { PhoneControls } from './PhoneControls'
import { usePhoneView } from './usePhoneView'
import { VolumeSlider } from './VolumeSlider'

const PreviewCanvas = lazy(() => import('../lab/PreviewCanvas').then((m) => ({ default: m.PreviewCanvas })))

const CHAPTERS = modulesByChapter(MODULES)

export function Home() {
  const path = useSession((s) => s.path)
  const setPath = useSession((s) => s.setPath)
  const enterLab = useSession((s) => s.enterLab)
  const enterPractice = useSession((s) => s.enterPractice)
  const enterExam = useSession((s) => s.enterExam)
  const enterElectro = useSession((s) => s.enterElectro)
  const muted = useSession((s) => s.muted)
  const setMuted = useSession((s) => s.setMuted)
  const vrEnv = useSession((s) => s.vrEnv)
  const setVrEnv = useSession((s) => s.setVrEnv)
  const viewChoice = useSession((s) => s.viewChoice)
  const setViewChoice = useSession((s) => s.setViewChoice)
  const phone = usePhoneView()
  const [questUrls, setQuestUrls] = useState<string[]>([])
  const [previewReady, setPreviewReady] = useState(false)
  const [chapterId, setChapterId] = useState(
    CHAPTERS.find((item) => item.id === START_CHAPTER_ID)?.id ?? CHAPTERS[0]?.id ?? '',
  )
  const chapter = CHAPTERS.find((item) => item.id === chapterId) ?? CHAPTERS[0]

  useEffect(() => {
    const id = window.setTimeout(() => setPreviewReady(true), 160)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    let cancelled = false
    void fetch(publicUrl('__dev-hosts'))
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { protocol?: string; port?: number; ips?: string[] } | null) => {
        if (cancelled || !data?.ips?.length) return
        const protocol = data.protocol ?? 'https'
        const port = data.port ?? 43141
        setQuestUrls(data.ips.map((ip) => `${protocol}://${ip}:${port}`))
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="relative h-dvh overflow-hidden bg-[#070b14] text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        {phone || !previewReady ? (
          <div className="h-full w-full bg-[#070b14]" />
        ) : (
          <Suspense fallback={<div className="h-full w-full bg-[#070b14]" />}>
            <PreviewCanvas />
          </Suspense>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/88 to-[#070b14]/35" />
      <div className="relative z-10 flex h-full flex-col overflow-y-auto px-5 py-6 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-[12rem] flex-1">
            <h1 className="truncate font-serif text-3xl tracking-tight text-white sm:text-5xl">{APP_NAME}</h1>
            <p className="mt-1 truncate text-sm text-slate-100 sm:text-base">Autor: {AUTHOR}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <img
              src={publicUrl('wydzial-mechatroniki.png')}
              alt="Wydział Mechatroniki Politechniki Warszawskiej"
              className="h-9 w-auto max-w-[38vw] sm:h-14 sm:max-w-[220px]"
            />
            <VolumeSlider />
            <Button variant="ghost" size="icon" onClick={() => setMuted(!muted)} aria-label="Narracja">
              {muted ? <VolumeX size={18} /> : <Headphones size={18} />}
            </Button>
          </div>
        </header>

        <section className="mt-5 max-w-xl">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">Widok</h2>
          <p className="mt-2 text-sm text-slate-400">
            Na telefonie obrót i pochylenie ekranu obracają scenę, jak okno na salę. Pulpit i Quest zostają przy
            dotychczasowym sterowaniu.
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Widok">
            {(
              [
                ['auto', 'Automatycznie'],
                ['desktop', 'Pulpit'],
                ['phone', 'Telefon'],
              ] as const
            ).map(([id, label]) => {
              const active = viewChoice === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewChoice(id)}
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm transition ${
                    active
                      ? 'border-cyan-300/70 bg-cyan-300/15 text-white'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                  }`}
                  aria-pressed={active}
                >
                  {label}
                </button>
              )
            })}
          </div>
          {phone && <PhoneControls className="mt-3" />}
        </section>

        <nav className="mt-5 flex max-w-3xl flex-wrap gap-2" aria-label="Działy kursu">
          {CHAPTERS.map((item) => {
            const active = item.id === chapter?.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setChapterId(item.id)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active
                    ? 'border-cyan-300/70 bg-cyan-300/15 text-white'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                }`}
              >
                {item.short}
                <span className="ml-2 text-xs text-slate-400">{item.modules.length}</span>
              </button>
            )
          })}
        </nav>

        <section className="mt-6">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">{chapter?.id ?? 'Lekcje'}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {(chapter?.modules ?? []).map((m) => (
              <article
                key={m.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1422]/80 p-5 backdrop-blur"
              >
                <div className="text-xs" style={{ color: m.color }}>
                  {m.dzial ? `${m.dzial} · ` : ''}
                  {m.title} · {m.steps.length} kroków
                </div>
                <h3 className="mt-1 font-serif text-2xl text-white">{m.subtitle}</h3>
                <p className="mt-2 text-sm text-slate-400">{m.blurb}</p>
                {m.konsultacjeStudenckie.length > 0 && (
                  <div className="mt-3 flex-1 border-t border-white/10 pt-3">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Konsultacje studenckie</p>
                      <img
                        src={publicUrl(ENHANCE_LOGO)}
                        alt={ENHANCE_LOGO_ALT}
                        className="enhance-logo h-5 w-auto max-w-[6.25rem] shrink-0 sm:h-6 sm:max-w-[7.25rem]"
                      />
                    </div>
                    <ul className="mt-1 space-y-1.5">
                      {m.konsultacjeStudenckie.map((osoba) => (
                        <li key={`${osoba.imie}-${osoba.notatka ?? ''}`}>
                          <p className="text-sm text-slate-100">{osoba.imie}</p>
                          {osoba.notatka ? <p className="text-xs leading-snug text-slate-400">{osoba.notatka}</p> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {m.konsultacjeStudenckie.length === 0 && <div className="flex-1" />}
                <div className={`mt-4 grid gap-2 ${m.hasPractice === false ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  <Button className="w-full" onClick={() => enterLab(m.id)}>
                    Start lekcji
                  </Button>
                  {m.hasPractice !== false && (
                    <Button variant="outline" className="w-full" onClick={() => enterPractice(m.id)}>
                      Ćwiczenia
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 max-w-3xl">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">Moduł dodatkowy</h2>
          <article className="mt-3 rounded-2xl border border-rose-300/25 bg-rose-300/8 p-5">
            <div className="text-xs text-rose-200">Elektrostatyka · laboratorium 3D / WebXR</div>
            <h3 className="mt-1 font-serif text-2xl text-white">Siła Coulomba i pole elektryczne</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Przesuwaj ładunki punktowe, odczytuj F = k |q₁ q₂| / r², oglądaj linie pola, siatkę natężenia E
              i ładunek próbny q₀. Działa na pulpicie i w goglach VR.
            </p>
            <p className="mt-2 text-sm text-slate-400">Autor: {AUTHOR}</p>
            <Button className="mt-4" onClick={() => enterElectro()}>
              Otwórz laboratorium
            </Button>
          </article>
        </section>

        <aside className="mt-8 max-w-xl rounded-2xl border border-cyan-300/25 bg-cyan-300/8 px-4 py-3 text-sm leading-relaxed text-slate-200">
          <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-200/90">Quest 3 · HTTPS</p>
          {questUrls.length > 0 ? (
            <p className="mt-1">
              Ta sama sieć co komputer. W Meta Browser otwórz adres HTTPS, zaakceptuj certyfikat, wejdź do
              lekcji i naciśnij <strong className="text-white">Wejdź do VR</strong>.
            </p>
          ) : (
            <p className="mt-1">
              Ten adres jest już na HTTPS. W Meta Browser otwórz go i naciśnij{' '}
              <strong className="text-white">Wejdź do VR</strong>. Lokalny serwer nie jest potrzebny.
            </p>
          )}
          <p className="mt-2 font-mono text-xs text-cyan-100 sm:text-sm">
            {(questUrls.length > 0
              ? questUrls
              : [`${window.location.origin}${import.meta.env.BASE_URL}`]
            ).join('  ·  ')}
          </p>
        </aside>

        <section className="mt-8 max-w-xl">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">Otoczenie sceny</h2>
          <p className="mt-2 text-sm text-slate-400">
            Czarne, AR albo bajka. Wybór zostaje na lekcję i nie zasłania widoku.
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Otoczenie sceny">
            {VR_ENVS.map((item) => {
              const label = item.id === 'passthrough' ? 'AR' : item.id === 'story' ? 'Bajka' : 'Czarne'
              const active = vrEnv === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setVrEnv(item.id)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    active
                      ? 'border-cyan-300/70 bg-cyan-300/15 text-white'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                  }`}
                  aria-pressed={active}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </section>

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

        <section className="mt-8 max-w-xl">
          <h2 className="text-xs uppercase tracking-[0.2em] text-slate-400">Egzamin</h2>
          <article className="mt-3 rounded-2xl border border-amber-300/30 bg-amber-300/8 p-5">
            <h3 className="font-serif text-2xl text-white">{EXAM_LENGTH} pytań z całego kursu</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Wynik i raport błędów dopiero na końcu. Trudność zależy od ścieżki:{' '}
              <strong className="text-amber-100">{EXAM_DIFFICULTY[path].label}</strong> — {EXAM_DIFFICULTY[path].blurb}
            </p>
            <Button className="mt-4" onClick={() => enterExam()}>
              Rozpocznij egzamin
            </Button>
          </article>
        </section>

        <footer className="mt-8 max-w-3xl space-y-3 pb-10 text-xs leading-relaxed text-slate-500">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <img
                src={publicUrl(ENHANCE_LOGO)}
                alt={ENHANCE_LOGO_ALT}
                className="enhance-logo mt-0.5 h-7 w-auto max-w-[9.5rem] shrink-0 self-start sm:h-8 sm:max-w-[11rem]"
              />
              <p className="text-slate-400">{ATTRIBUTION}</p>
            </div>
            <p className="whitespace-pre-line">{ANNOTATION}</p>
            <p>
              Na pulpicie: kliknięcie = dotknięcie, przeciąganie = chwyt. Na goglach Quest otwórz ten adres
              w Meta Browser i naciśnij <strong className="text-slate-300">Wejdź do VR</strong>. Na stronie
              opublikowanej certyfikat jest już zaufany. Przy lokalnym serwerze deweloperskim zaakceptuj
              ostrzeżenie o certyfikacie. Lasery kontrolerów, chwyt wektorów i panel lekcji A/B/C są w scenie
              3D. Panel chwytasz za górną krawędź. Otoczenie wybierasz na tym ekranie: Czarne, AR albo Bajka.
            </p>
            {questUrls.length > 0 && (
              <p className="text-cyan-200/90">
                Quest w tej sieci:{' '}
                {questUrls.map((url, i) => (
                  <span key={url}>
                    {i > 0 ? ' · ' : ''}
                    <span className="font-mono text-cyan-100">{url}</span>
                  </span>
                ))}
              </p>
            )}
        </footer>
      </div>
    </div>
  )
}
