import { LabCanvas } from './lab/LabCanvas'
import { useXrImmersed } from './lab/xr'
import { primeVoices } from './lib/speech'
import { useSession } from './store/session'
import { Home } from './ui/Home'
import { LessonHUD } from './ui/LessonHUD'
import { ExamReport } from './ui/ExamReport'
import { VerdictToast } from './ui/VerdictToast'
import { useEffect } from 'react'

export default function App() {
  const screen = useSession((s) => s.screen)
  const immersed = useXrImmersed()
  useEffect(() => {
    primeVoices()
  }, [])

  if (screen === 'home') return <Home />
  if (screen === 'report') return <ExamReport />

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#070b14]">
      <LabCanvas />
      {!immersed && <LessonHUD />}
      <VerdictToast />
    </div>
  )
}
