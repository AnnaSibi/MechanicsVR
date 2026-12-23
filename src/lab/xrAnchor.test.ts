// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it, vi } from 'vitest'
import { createFrameAnchor, deleteAnchor, readAnchorPose } from './xrAnchor'

describe('kotwica XR z fallbackiem', () => {
  it('usuwa poprzednią kotwicę przy restarcie', () => {
    const del = vi.fn()
    deleteAnchor({
      anchor: { delete: del } as unknown as XRAnchor,
      fallback: { position: [0, 0, 0], quaternion: [0, 0, 0, 1] },
    })
    expect(del).toHaveBeenCalledTimes(1)
  })

  it('wraca do statycznej pozy gdy createAnchor nie istnieje', async () => {
    const frame = {} as XRFrame
    const space = {} as XRReferenceSpace
    const anchor = await createFrameAnchor(frame, space, {
      position: [0.1, 1, -0.2],
      quaternion: [0, 0, 0, 1],
    })
    expect(anchor).toBeNull()
  })

  it('czyta pozę z kotwicy, a przy braku zostawia fallback', () => {
    const fallback = { position: [1, 2, 3] as [number, number, number], quaternion: [0, 0, 0, 1] as [number, number, number, number] }
    const frame = {
      getPose: () => ({
        transform: {
          position: { x: 4, y: 5, z: 6 },
          orientation: { x: 0, y: 0, z: 0, w: 1 },
        },
      }),
    } as unknown as XRFrame
    const pose = readAnchorPose(
      frame,
      { anchor: { anchorSpace: {} } as XRAnchor, fallback: { ...fallback, position: [...fallback.position], quaternion: [...fallback.quaternion] } },
      {} as XRReferenceSpace,
    )
    expect(pose.position).toEqual([4, 5, 6])

    const kept = readAnchorPose({} as XRFrame, { anchor: null, fallback }, {} as XRReferenceSpace)
    expect(kept.position).toEqual([1, 2, 3])
  })
})
