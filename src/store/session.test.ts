import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getModule } from '../curriculum'
import { FINISH_MS, SUCCEED_MS, useSession } from './session'

vi.mock('../lib/speech', () => ({
  speakNarration: vi.fn((_text: string, _clip: string | null, onEnd?: () => void) => {
    onEnd?.()
  }),
  stopSpeech: vi.fn(),
  setSpeechVolume: vi.fn(),
}))

vi.mock('../lab/xr', () => ({
  exitVR: vi.fn(),
}))

describe('sesja: zakończ, sala, skok, werdykt', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    useSession.setState({
      screen: 'home',
      track: 'lesson',
      moduleId: 1,
      steps: getModule(1).steps,
      stepIndex: 0,
      exerciseStarts: [],
      verdict: null,
      feedback: null,
      celebrate: false,
      examLog: [],
    })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('Zakończ na ostatnim kroku wraca do sali', () => {
    const steps = getModule(1).steps
    useSession.getState().enterLab(1)
    vi.runOnlyPendingTimers()
    useSession.getState().gotoStep(steps.length - 1)
    expect(useSession.getState().screen).toBe('lab')
    useSession.getState().next()
    expect(useSession.getState().verdict).toBe('ok')
    expect(useSession.getState().screen).toBe('lab')
    vi.advanceTimersByTime(FINISH_MS + 100)
    expect(useSession.getState().screen).toBe('home')
  })

  it('Sala po ćwiczeniach wraca do domu i nie zostawia pending next', () => {
    useSession.getState().enterPractice(1)
    const { steps, exerciseStarts } = useSession.getState()
    const menu = steps.findIndex((s) => s.goal.type === 'menu')
    expect(menu).toBeGreaterThan(0)
    useSession.getState().gotoStep(menu)
    useSession.getState().chooseMenu('sala')
    vi.advanceTimersByTime(120)
    expect(useSession.getState().screen).toBe('home')
    const after = useSession.getState().stepIndex
    vi.advanceTimersByTime(SUCCEED_MS + 500)
    expect(useSession.getState().screen).toBe('home')
    expect(useSession.getState().stepIndex).toBe(after)
    expect(exerciseStarts.length).toBeGreaterThan(0)
  })

  it('gotoStep skacze do wybranego kroku lekcji', () => {
    useSession.getState().enterLab(1)
    vi.runOnlyPendingTimers()
    useSession.getState().gotoStep(5)
    expect(useSession.getState().stepIndex).toBe(5)
    expect(useSession.getState().steps[5]?.id).toBe(getModule(1).steps[5].id)
  })

  it('quiz: błąd daje verdict err, trafienie ok zostawia krok', () => {
    useSession.getState().enterPractice(1)
    const quizIndex = useSession.getState().steps.findIndex((s) => s.goal.type === 'quiz')
    if (quizIndex < 0) {
      useSession.getState().enterPractice(3)
    }
    const idx = useSession.getState().steps.findIndex((s) => s.goal.type === 'quiz')
    expect(idx).toBeGreaterThanOrEqual(0)
    useSession.getState().gotoStep(idx)
    const goal = useSession.getState().steps[idx].goal
    if (goal.type !== 'quiz') throw new Error('oczekiwano quizu')
    const wrong = goal.correct === 0 ? 1 : 0
    useSession.getState().answerQuiz(wrong)
    expect(useSession.getState().verdict).toBe('err')
    useSession.getState().answerQuiz(goal.correct)
    expect(useSession.getState().verdict).toBe('ok')
    const before = useSession.getState().stepIndex
    vi.advanceTimersByTime(SUCCEED_MS + 20)
    expect(useSession.getState().stepIndex).toBe(before)
    useSession.getState().next()
    expect(useSession.getState().stepIndex).toBeGreaterThan(before)
  })

  it('egzamin: pomyłka idzie dalej, na końcu raport błędów', () => {
    useSession.setState({ path: 'A' })
    useSession.getState().enterExam()
    expect(useSession.getState().track).toBe('exam')
    expect(useSession.getState().steps).toHaveLength(10)
    for (let i = 0; i < 10; i++) {
      useSession.getState().skipExamQuestion()
      vi.advanceTimersByTime(SUCCEED_MS + 5)
    }
    vi.advanceTimersByTime(SUCCEED_MS + 5)
    expect(useSession.getState().screen).toBe('report')
    expect(useSession.getState().examLog).toHaveLength(10)
    expect(useSession.getState().examLog.every((e) => !e.ok)).toBe(true)
  })

  it('setPath w trakcie lekcji aktualizuje kroki, cele i restartuje narrację', () => {
    useSession.setState({ path: 'A' })
    useSession.getState().enterLab(35)
    vi.runOnlyPendingTimers()
    expect(useSession.getState().path).toBe('A')
    expect(useSession.getState().steps.some((s) => s.id === '28.4.01')).toBe(false)

    useSession.getState().setPath('B')
    expect(useSession.getState().path).toBe('B')
    expect(useSession.getState().steps.some((s) => s.id === '28.4.01')).toBe(true)
  })

  it('pokrętło głośności trzyma się zakresu, a zero wycisza', () => {
    useSession.getState().setVolume(0.66)
    expect(useSession.getState().volume).toBe(0.65)
    expect(useSession.getState().muted).toBe(false)
    useSession.getState().setVolume(2)
    expect(useSession.getState().volume).toBe(1)
    useSession.getState().setVolume(0)
    expect(useSession.getState().volume).toBe(0)
    expect(useSession.getState().muted).toBe(true)
    useSession.getState().setMuted(false)
    expect(useSession.getState().muted).toBe(false)
    expect(useSession.getState().volume).toBe(0.8)
  })
})
