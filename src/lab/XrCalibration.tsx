// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useFrame } from '@react-three/fiber'
import { useXR, useXRInputSourceState, type XRControllerState } from '@react-three/xr'
import { useEffect, useRef, type ReactNode } from 'react'
import { Group, Object3D, Quaternion, Vector3 } from 'three'
import type { Vec3 } from '../lib/vec'
import {
  confirmCalibrationPoint,
  isCalibrating,
  startCalibration,
  updatePreview,
  type CalibrationState,
} from './calibrationMachine'
import { calibrationLocksPointers, useCalibration } from './calibrationStore'
import { CalibrationAxes, MeasureTip } from './CalibrationAxes'
import { tipFromGripPose } from './controllerTip'
import {
  consumeRisingEdge,
  createEdgeDetector,
  leftXPressed,
  triggerPressed,
} from './xrButtons'
import { CONTROLLER_CONFIG, xrStore } from './xr'
import {
  createFrameAnchor,
  deleteAnchor,
  poseFromFrame,
  readAnchorPose,
  type AnchorHandle,
  type AnchorPose,
} from './xrAnchor'

type HandId = 'left' | 'right'

type TipSample = {
  refPos: Vec3
  refQuat: [number, number, number, number]
  worldPos: Vec3
  worldQuat: [number, number, number, number]
}

const _pos = new Vector3()
const _quat = new Quaternion()
const _originQuat = new Quaternion()
const _worldPos = new Vector3()

function sampleTip(
  frame: XRFrame,
  controller: XRControllerState | undefined,
  referenceSpace: XRReferenceSpace,
  origin: Object3D | undefined,
): TipSample | null {
  const grip = controller?.inputSource.gripSpace ?? controller?.inputSource.targetRaySpace
  if (!grip) return null
  const pose = frame.getPose(grip, referenceSpace)
  if (!pose) return null
  const tip = tipFromGripPose(pose.transform.position, pose.transform.orientation)
  _pos.set(tip.position[0], tip.position[1], tip.position[2])
  _quat.set(tip.quaternion[0], tip.quaternion[1], tip.quaternion[2], tip.quaternion[3])
  if (origin) {
    origin.updateWorldMatrix(true, false)
    _worldPos.copy(_pos)
    origin.localToWorld(_worldPos)
    origin.getWorldQuaternion(_originQuat)
    _quat.premultiply(_originQuat)
    return {
      refPos: tip.position,
      refQuat: tip.quaternion,
      worldPos: [_worldPos.x, _worldPos.y, _worldPos.z],
      worldQuat: [_quat.x, _quat.y, _quat.z, _quat.w],
    }
  }
  return {
    refPos: tip.position,
    refQuat: tip.quaternion,
    worldPos: tip.position,
    worldQuat: tip.quaternion,
  }
}

function refPoseToWorld(origin: Object3D | undefined, pose: AnchorPose): AnchorPose {
  if (!origin) return pose
  origin.updateWorldMatrix(true, false)
  _worldPos.set(pose.position[0], pose.position[1], pose.position[2])
  origin.localToWorld(_worldPos)
  origin.getWorldQuaternion(_originQuat)
  _quat.set(pose.quaternion[0], pose.quaternion[1], pose.quaternion[2], pose.quaternion[3])
  _quat.premultiply(_originQuat)
  return {
    position: [_worldPos.x, _worldPos.y, _worldPos.z],
    quaternion: [_quat.x, _quat.y, _quat.z, _quat.w],
  }
}

function mappedPressed(controller: XRControllerState | undefined, id: 'x-button' | 'xr-standard-trigger'): boolean {
  return controller?.gamepad[id]?.state === 'pressed'
}

export function XrCalibration() {
  const session = useXR((s) => s.session)
  const referenceSpace = useXR((s) => s.originReferenceSpace)
  const origin = useXR((s) => s.origin)
  const left = useXRInputSourceState('controller', 'left')
  const right = useXRInputSourceState('controller', 'right')
  const machine = useRef<CalibrationState>(useCalibration.getState().state)
  const anchor = useRef<AnchorHandle | null>(null)
  const pendingAnchor = useRef(false)
  const activeHand = useRef<HandId>('left')
  const xEdge = useRef(createEdgeDetector())
  const leftTrigger = useRef(createEdgeDetector())
  const rightTrigger = useRef(createEdgeDetector())
  const leftTip = useRef<Group>(null)
  const rightTip = useRef<Group>(null)
  const preview = useRef<Group>(null)
  const locked = useRef<Group>(null)

  useEffect(() => {
    if (session) return
    deleteAnchor(anchor.current)
    anchor.current = null
    pendingAnchor.current = false
    useCalibration.getState().resetRuntime()
    machine.current = useCalibration.getState().state
    xrStore.setController(CONTROLLER_CONFIG)
  }, [session])

  useEffect(() => {
    return () => {
      deleteAnchor(anchor.current)
      xrStore.setController(CONTROLLER_CONFIG)
    }
  }, [])

  useFrame((_, __, frame) => {
    if (!session || !frame || !referenceSpace) return
    const now = performance.now()
    const leftSample = sampleTip(frame, left, referenceSpace, origin)
    const rightSample = sampleTip(frame, right, referenceSpace, origin)

    const placeTip = (group: Group | null, sample: TipSample | null, visible: boolean) => {
      if (!group) return
      group.visible = Boolean(visible && sample)
      if (!sample) return
      group.position.set(...sample.worldPos)
      group.quaternion.set(...sample.worldQuat)
    }

    const xPressed = leftXPressed(left?.inputSource.handedness, left?.inputSource.gamepad, mappedPressed(left, 'x-button'))
    if (consumeRisingEdge(xEdge.current, xPressed, now)) {
      deleteAnchor(anchor.current)
      anchor.current = null
      pendingAnchor.current = false
      machine.current = startCalibration()
      useCalibration.getState().setOrbitFrozen(true)
      useCalibration.getState().setWorldPose(null)
      activeHand.current = 'left'
    }

    const leftTrig = triggerPressed(left?.inputSource.gamepad, mappedPressed(left, 'xr-standard-trigger'))
    const rightTrig = triggerPressed(right?.inputSource.gamepad, mappedPressed(right, 'xr-standard-trigger'))
    const leftFire = consumeRisingEdge(leftTrigger.current, leftTrig, now, 180)
    const rightFire = consumeRisingEdge(rightTrigger.current, rightTrig, now, 180)
    if (leftFire) activeHand.current = 'left'
    if (rightFire) activeHand.current = 'right'

    const calibrating = isCalibrating(machine.current.phase)
    if (calibrating && (leftFire || rightFire)) {
      const sample = (leftFire ? leftSample : rightSample) ?? leftSample ?? rightSample
      if (sample) {
        const before = machine.current.phase
        machine.current = confirmCalibrationPoint(machine.current, sample.refPos)
        if (before === 'axis-y' && machine.current.phase === 'done' && machine.current.frame) {
          pendingAnchor.current = true
          useCalibration.getState().setOrbitFrozen(true)
        }
      }
    }

    const tipForPreview =
      (activeHand.current === 'right' ? rightSample : leftSample) ?? leftSample ?? rightSample
    if (tipForPreview && isCalibrating(machine.current.phase)) {
      machine.current = updatePreview(machine.current, tipForPreview.refPos, tipForPreview.refQuat)
    }

    if (pendingAnchor.current && machine.current.frame) {
      pendingAnchor.current = false
      const pose = poseFromFrame(machine.current.frame)
      anchor.current = { anchor: null, fallback: pose }
      void createFrameAnchor(frame, referenceSpace, pose).then((created) => {
        if (machine.current.phase !== 'done') {
          created?.delete()
          return
        }
        if (anchor.current) anchor.current.anchor = created
      })
    }

    if (machine.current.phase === 'done' && anchor.current) {
      const refPose = readAnchorPose(frame, anchor.current, referenceSpace)
      useCalibration.getState().setWorldPose(refPoseToWorld(origin, refPose))
    }

    const showTips = isCalibrating(machine.current.phase)
    placeTip(leftTip.current, leftSample, showTips)
    placeTip(rightTip.current, rightSample, showTips)

    const previewPose = machine.current.preview
    if (preview.current) {
      const showPreview = isCalibrating(machine.current.phase) && previewPose != null
      preview.current.visible = showPreview
      if (showPreview && previewPose) {
        const world = refPoseToWorld(origin, poseFromFrame(previewPose))
        preview.current.position.set(...world.position)
        preview.current.quaternion.set(...world.quaternion)
      }
    }
    if (locked.current) {
      const worldPose = useCalibration.getState().worldPose
      locked.current.visible = machine.current.phase === 'done' && worldPose != null
      if (worldPose) {
        locked.current.position.set(...worldPose.position)
        locked.current.quaternion.set(...worldPose.quaternion)
      }
    }

    const pointersLocked = calibrationLocksPointers(machine.current)
    const current = xrStore.getState().controller
    const rayOff = current && typeof current === 'object' && 'rayPointer' in current && current.rayPointer === false
    if (pointersLocked && !rayOff) {
      xrStore.setController({ ...CONTROLLER_CONFIG, rayPointer: false, grabPointer: false })
    } else if (!pointersLocked && rayOff) {
      xrStore.setController(CONTROLLER_CONFIG)
    }

    const published = useCalibration.getState().state
    if (
      published.phase !== machine.current.phase ||
      published.message !== machine.current.message ||
      published.warning !== machine.current.warning
    ) {
      useCalibration.getState().setState(machine.current)
    }
  })

  return (
    <group>
      <group ref={leftTip} visible={false}>
        <MeasureTip />
      </group>
      <group ref={rightTip} visible={false}>
        <MeasureTip />
      </group>
      <group ref={preview} visible={false}>
        <CalibrationAxes />
      </group>
      <group ref={locked} visible={false}>
        <CalibrationAxes length={0.34} />
      </group>
    </group>
  )
}

export function CalibratedRoot({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null)
  useFrame(() => {
    const g = group.current
    if (!g) return
    const worldPose = useCalibration.getState().worldPose
    if (!worldPose) {
      g.position.set(0, 0, 0)
      g.quaternion.identity()
      return
    }
    g.position.set(...worldPose.position)
    g.quaternion.set(...worldPose.quaternion)
  })
  return <group ref={group}>{children}</group>
}
