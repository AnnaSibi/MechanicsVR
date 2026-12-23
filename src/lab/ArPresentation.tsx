// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useThree } from '@react-three/fiber'
import { useXR } from '@react-three/xr'
import { useLayoutEffect } from 'react'

/** Makes the page and canvas transparent while an immersive-ar session is running. */
export function ArPresentation() {
  const mode = useXR((s) => s.mode)
  const gl = useThree((s) => s.gl)

  useLayoutEffect(() => {
    const root = document.documentElement
    const body = document.body
    const mount = document.getElementById('root')
    if (mode === 'immersive-ar') {
      root.classList.add('xr-passthrough')
      body.classList.add('xr-passthrough')
      mount?.classList.add('xr-passthrough')
      gl.setClearColor(0x000000, 0)
      return () => {
        root.classList.remove('xr-passthrough')
        body.classList.remove('xr-passthrough')
        mount?.classList.remove('xr-passthrough')
      }
    }
    root.classList.remove('xr-passthrough')
    body.classList.remove('xr-passthrough')
    mount?.classList.remove('xr-passthrough')
    return undefined
  }, [gl, mode])

  return null
}
