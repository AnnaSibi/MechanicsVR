// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Quaternion, Vector3 } from 'three'
import type { Vec3 } from '../lib/vec'

/**
 * Measurement tip in WebXR grip space.
 * Grip origin sits in the handle; −Z points forward. Quest 3 Touch Plus
 * needs a small forward offset so the same physical point can touch a corner.
 */
export const TIP_OFFSET_GRIP: Vec3 = [0, -0.012, -0.058]

const _offset = new Vector3()
const _quat = new Quaternion()

export function tipFromGripPose(
  position: { x: number; y: number; z: number },
  orientation: { x: number; y: number; z: number; w: number },
  offset: Vec3 = TIP_OFFSET_GRIP,
): { position: Vec3; quaternion: [number, number, number, number] } {
  _quat.set(orientation.x, orientation.y, orientation.z, orientation.w)
  _offset.set(offset[0], offset[1], offset[2]).applyQuaternion(_quat)
  return {
    position: [position.x + _offset.x, position.y + _offset.y, position.z + _offset.z],
    quaternion: [orientation.x, orientation.y, orientation.z, orientation.w],
  }
}
