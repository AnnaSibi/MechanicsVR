import { LabCanvas } from '../lab/LabCanvas'
import { useXrImmersed, useXrSessionMode } from '../lab/xr'
import { LessonHUD } from './LessonHUD'

export default function LabApp() {
  const immersed = useXrImmersed()
  const mode = useXrSessionMode()
  const passthrough = mode === 'immersive-ar'
  return (
    <div className={`relative h-dvh w-full overflow-hidden ${passthrough ? 'bg-transparent' : 'bg-[#070b14]'}`}>
      <LabCanvas />
      {!immersed && <LessonHUD />}
    </div>
  )
}
