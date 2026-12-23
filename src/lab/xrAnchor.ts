// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Quaternion, Vector3 } from 'three'
import type { Vec3 } from '../lib/vec'
import type { CalibratedFrame, Quat } from './threePointFrame'

export type AnchorPose = {
  position: Vec3
  quaternion: Quat
}

export type AnchorHandle = {
  anchor: XRAnchor | null
  fallback: AnchorPose
}

export function poseFromFrame(frame: CalibratedFrame): AnchorPose {
  return { position: [...frame.origin], quaternion: [...frame.quaternion] }
}

export function deleteAnchor(handle: AnchorHandle | null): void {
  try {
    handle?.anchor?.delete()
  } catch {
    /* already gone with the session */
  }
}

export async function createFrameAnchor(
  frame: XRFrame,
  referenceSpace: XRReferenceSpace,
  pose: AnchorPose,
): Promise<XRAnchor | null> {
  if (typeof frame.createAnchor !== 'function') return null
  try {
    const transform = new XRRigidTransform(
      { x: pose.position[0], y: pose.position[1], z: pose.position[2], w: 1 },
      { x: pose.quaternion[0], y: pose.quaternion[1], z: pose.quaternion[2], w: pose.quaternion[3] },
    )
    const anchor = await frame.createAnchor(transform, referenceSpace)
    return anchor ?? null
  } catch {
    return null
  }
}

export function readAnchorPose(
  frame: XRFrame,
  handle: AnchorHandle,
  referenceSpace: XRReferenceSpace,
): AnchorPose {
  if (!handle.anchor) return handle.fallback
  try {
    const pose = frame.getPose(handle.anchor.anchorSpace, referenceSpace)
    if (!pose) return handle.fallback
    const p = pose.transform.position
    const q = pose.transform.orientation
    handle.fallback = {
      position: [p.x, p.y, p.z],
      quaternion: [q.x, q.y, q.z, q.w],
    }
    return handle.fallback
  } catch {
    return handle.fallback
  }
}

export function applyPoseToObject(
  object: { position: Vector3; quaternion: Quaternion },
  pose: AnchorPose,
): void {
  object.position.set(pose.position[0], pose.position[1], pose.position[2])
  object.quaternion.set(pose.quaternion[0], pose.quaternion[1], pose.quaternion[2], pose.quaternion[3])
}
