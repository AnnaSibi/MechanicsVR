import { LabCanvas } from '../lab/LabCanvas'
import { useXrImmersed } from '../lab/xr'
import { LessonHUD } from './LessonHUD'

export default function LabApp() {
  const immersed = useXrImmersed()
  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#070b14]">
      <LabCanvas />
      {!immersed && <LessonHUD />}
    </div>
  )
}
