import { useEffect } from 'react'
import { LabCanvas } from './lab/LabCanvas'
import { primeVoices } from './lib/speech'
import { useSession } from './store/session'
import { Home } from './ui/Home'
import { LessonHUD } from './ui/LessonHUD'

export default function App() {
  const screen = useSession((s) => s.screen)
  useEffect(() => {
    primeVoices()
  }, [])

  if (screen === 'home') return <Home />

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#070b14]">
      <LabCanvas />
      <LessonHUD />
    </div>
  )
}
