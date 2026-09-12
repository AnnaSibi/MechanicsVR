import { Check, RotateCcw, X } from 'lucide-react'
import { PATHS } from '../curriculum'
import { EXAM_DIFFICULTY, EXAM_LENGTH } from '../exam/difficulty'
import { useSession } from '../store/session'
import { Button } from './Button'

export function ExamReport() {
  const path = useSession((s) => s.path)
  const log = useSession((s) => s.examLog)
  const exitLab = useSession((s) => s.exitLab)
  const enterExam = useSession((s) => s.enterExam)
  const pathMeta = PATHS.find((p) => p.id === path)
  const diff = EXAM_DIFFICULTY[path]
  const score = log.filter((e) => e.ok).length
  const mistakes = log.filter((e) => !e.ok)
  const pct = Math.round((score / Math.max(log.length, 1)) * 100)
  const tone = score >= 8 ? 'emerald' : score >= 5 ? 'amber' : 'rose'

  return (
    <div className="h-dvh overflow-y-auto bg-[#070b14] px-5 py-8 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-300/80">egzamin · raport</p>
        <h1 className="mt-2 font-serif text-4xl text-white">Twój wynik</h1>
        <p className="mt-2 text-slate-400">
          {pathMeta?.title} · {pathMeta?.audience} · trudność {diff.label}
        </p>
        <p className="text-sm text-slate-500">{diff.blurb}</p>

        <div
          className={`mt-6 rounded-3xl border px-6 py-5 ${
            tone === 'emerald'
              ? 'border-emerald-400/30 bg-emerald-400/10'
              : tone === 'amber'
                ? 'border-amber-300/30 bg-amber-300/10'
                : 'border-rose-400/30 bg-rose-500/10'
          }`}
        >
          <div className="font-serif text-5xl text-white">
            {score} <span className="text-2xl text-slate-400">/ {log.length || EXAM_LENGTH}</span>
          </div>
          <p className="mt-1 text-sm text-slate-300">{pct}% · {mistakes.length === 0 ? 'Bez błędów.' : `${mistakes.length} ${mistakes.length === 1 ? 'błąd' : 'błędów'}`}</p>
        </div>

        <ol className="mt-8 space-y-2">
          {log.map((item) => (
            <li
              key={item.id}
              className={`flex gap-3 rounded-2xl border px-4 py-3 ${
                item.ok ? 'border-white/10 bg-white/5' : 'border-rose-400/25 bg-rose-500/8'
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  item.ok ? 'bg-emerald-400 text-emerald-950' : 'bg-rose-500 text-white'
                }`}
              >
                {item.ok ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}
              </span>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Pytanie {item.index + 1} · {item.title}
                </div>
                <p className="mt-1 text-sm text-slate-200">{item.prompt}</p>
                {!item.ok && (
                  <div className="mt-2 space-y-1 text-sm">
                    {item.chosen && (
                      <p className="text-rose-200">
                        Twoja odpowiedź: <span className="text-white">{item.chosen}</span>
                      </p>
                    )}
                    {item.expected && (
                      <p className="text-emerald-200">
                        Poprawnie: <span className="text-white">{item.expected}</span>
                      </p>
                    )}
                    {item.note && <p className="text-slate-400">{item.note}</p>}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        {mistakes.length > 0 && (
          <section className="mt-8 rounded-2xl border border-white/10 bg-[#0c1422] p-5">
            <h2 className="font-serif text-2xl text-white">Co poszło nie tak</h2>
            <p className="mt-1 text-sm text-slate-400">
              Powtórz te tematy w lekcji albo ćwiczeniach, potem spróbuj egzaminu jeszcze raz.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-200">
              {mistakes.map((m) => (
                <li key={`m-${m.id}`}>
                  <span className="text-cyan-200">Pytanie {m.index + 1}.</span> {m.note ?? m.prompt}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-8 flex flex-wrap gap-3 pb-10">
          <Button onClick={() => enterExam()}>
            <RotateCcw size={16} /> Jeszcze raz
          </Button>
          <Button variant="ghost" onClick={() => exitLab()}>
            Sala
          </Button>
        </div>
      </div>
    </div>
  )
}
