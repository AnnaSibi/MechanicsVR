// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { ElectroCanvas } from '../lab/ElectroCanvas'
import { useXrImmersed, useXrSessionMode } from '../lab/xr'
import { ElectroHUD } from './ElectroHUD'

export default function ElectroApp() {
  const immersed = useXrImmersed()
  const mode = useXrSessionMode()
  const passthrough = mode === 'immersive-ar'
  return (
    <div className={`relative h-dvh w-full overflow-hidden ${passthrough ? 'bg-transparent' : 'bg-[#070b14]'}`}>
      <ElectroCanvas />
      {!immersed && <ElectroHUD />}
    </div>
  )
}
