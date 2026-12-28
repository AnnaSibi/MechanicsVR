// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { Group, Quaternion, Vector3 } from 'three'
import { AUTHOR } from '../content/credits'
import { FONT } from './font'
import { yawTowardXZ } from './math3'
import { DEFAULT_HUD_POS } from './vrEnv'
import { exitVR } from './xr'
import { PRESETS } from '../electro/presets'
import { useElectro } from '../electro/electroStore'
import { coulombToMicro } from '../electro/coulomb'
import { useSession } from '../store/session'

const _camWorld = new Vector3()
const _camLocal = new Vector3()
const _toQ = new Quaternion()
const _yAxis = new Vector3(0, 1, 0)

function XrBtn({
  position,
  w,
  h,
  label,
  onClick,
  active = false,
  disabled = false,
}: {
  position: [number, number, number]
  w: number
  h: number
  label: string
  onClick: () => void
  active?: boolean
  disabled?: boolean
}) {
  const [hov, setHov] = useState(false)
  const color = disabled ? '#1e293b' : active ? '#0e7490' : hov ? '#1e4976' : '#1e293b'
  const rim = disabled ? '#334155' : active ? '#67e8f9' : '#94a3b8'
  return (
    <group position={position}>
      <mesh position={[0, 0, -0.008]}>
        <boxGeometry args={[w + 0.014, h + 0.014, 0.02]} />
        <meshBasicMaterial color={rim} toneMapped={false} />
      </mesh>
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          if (disabled) return
          onClick()
        }}
        onPointerDown={(e) => e.stopPropagation()}
        pointerEventsType={{ deny: 'grab' }}
        onPointerOver={() => setHov(true)}
        onPointerOut={() => setHov(false)}
      >
        <boxGeometry args={[w, h, 0.035]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <Text
        position={[0, 0, 0.02]}
        font={FONT}
        fontSize={Math.min(0.034, w / Math.max(label.length * 0.52, 4))}
        color={disabled ? '#cbd5e1' : '#ffffff'}
        anchorX="center"
        anchorY="middle"
        maxWidth={w - 0.04}
        overflowWrap="break-word"
      >
        {label}
      </Text>
    </group>
  )
}

export function ElectroXrHud() {
  const group = useRef<Group>(null)
  const charges = useElectro((s) => s.charges)
  const selectedId = useElectro((s) => s.selectedId)
  const presetId = useElectro((s) => s.presetId)
  const showFieldLines = useElectro((s) => s.showFieldLines)
  const gridMode = useElectro((s) => s.gridMode)
  const probeOn = useElectro((s) => s.probeOn)
  const simulating = useElectro((s) => s.simulating)
  const applyPreset = useElectro((s) => s.applyPreset)
  const addCharge = useElectro((s) => s.addCharge)
  const removeCharge = useElectro((s) => s.removeCharge)
  const setChargeMicro = useElectro((s) => s.setChargeMicro)
  const setShowFieldLines = useElectro((s) => s.setShowFieldLines)
  const setGridMode = useElectro((s) => s.setGridMode)
  const setProbeOn = useElectro((s) => s.setProbeOn)
  const startSim = useElectro((s) => s.startSim)
  const pauseSim = useElectro((s) => s.pauseSim)
  const resetSim = useElectro((s) => s.resetSim)
  const exitLab = useSession((s) => s.exitLab)
  const selected = charges.find((c) => c.id === selectedId) ?? charges[0]
  const qMicro = selected ? coulombToMicro(selected.q) : 0

  useFrame(({ camera }) => {
    const g = group.current
    const parent = g?.parent
    if (!g || !parent) return
    camera.getWorldPosition(_camWorld)
    if (!Number.isFinite(_camWorld.x) || !Number.isFinite(_camWorld.z)) return
    _camLocal.copy(_camWorld)
    parent.worldToLocal(_camLocal)
    const yaw = yawTowardXZ(g.position.x, g.position.z, _camLocal.x, _camLocal.z)
    if (yaw == null) return
    _toQ.setFromAxisAngle(_yAxis, yaw)
    g.quaternion.slerp(_toQ, 0.1)
  })

  return (
    <group ref={group} position={DEFAULT_HUD_POS} scale={0.78}>
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[1.28, 2.05, 0.03]} />
        <meshBasicMaterial color="#0b1220" toneMapped={false} />
      </mesh>
      <Text position={[0, 0.9, 0.02]} font={FONT} fontSize={0.055} color="#ecfeff" anchorX="center" maxWidth={1.16}>
        Elektrostatyka
      </Text>
      <Text position={[0, 0.82, 0.02]} font={FONT} fontSize={0.032} color="#cbd5e1" anchorX="center" maxWidth={1.16}>
        {`Autor: ${AUTHOR}`}
      </Text>
      {PRESETS.map((preset, i) => (
        <XrBtn
          key={preset.id}
          position={[0, 0.68 - i * 0.12, 0.02]}
          w={1.12}
          h={0.1}
          label={preset.title}
          active={presetId === preset.id}
          onClick={() => applyPreset(preset.id)}
        />
      ))}
      <XrBtn position={[-0.3, 0.04, 0.02]} w={0.52} h={0.1} label="Linie pola" active={showFieldLines} onClick={() => setShowFieldLines(!showFieldLines)} />
      <XrBtn
        position={[0.3, 0.04, 0.02]}
        w={0.52}
        h={0.1}
        label={gridMode === 'off' ? 'Siatka: wył.' : gridMode === 'plane' ? 'Siatka: płaszcz.' : 'Siatka: 3D'}
        active={gridMode !== 'off'}
        onClick={() => setGridMode(gridMode === 'off' ? 'plane' : gridMode === 'plane' ? 'space' : 'off')}
      />
      <XrBtn position={[-0.3, -0.1, 0.02]} w={0.52} h={0.1} label={probeOn ? 'q₀: wł.' : 'q₀: wył.'} active={probeOn} onClick={() => setProbeOn(!probeOn)} />
      <Text position={[0.3, -0.1, 0.03]} font={FONT} fontSize={0.034} color="#fde68a" anchorX="center">
        {`q = ${qMicro.toFixed(1)} μC`}
      </Text>
      <XrBtn position={[-0.42, -0.24, 0.02]} w={0.22} h={0.1} label="q−" onClick={() => selected && setChargeMicro(selected.id, qMicro - 0.5)} />
      <XrBtn position={[-0.16, -0.24, 0.02]} w={0.22} h={0.1} label="q+" onClick={() => selected && setChargeMicro(selected.id, qMicro + 0.5)} />
      <XrBtn position={[0.16, -0.24, 0.02]} w={0.28} h={0.1} label="Dodaj" disabled={charges.length >= 6} onClick={addCharge} />
      <XrBtn position={[0.46, -0.24, 0.02]} w={0.28} h={0.1} label="Usuń" disabled={charges.length <= 1} onClick={() => removeCharge()} />
      <XrBtn position={[-0.38, -0.4, 0.02]} w={0.32} h={0.1} label="Start" active={simulating} onClick={startSim} />
      <XrBtn position={[0, -0.4, 0.02]} w={0.32} h={0.1} label="Pauza" onClick={pauseSim} />
      <XrBtn position={[0.38, -0.4, 0.02]} w={0.32} h={0.1} label="Reset" onClick={resetSim} />
      <XrBtn position={[-0.28, -0.58, 0.02]} w={0.5} h={0.1} label="Wyjdź z VR" onClick={() => exitVR()} />
      <XrBtn position={[0.28, -0.58, 0.02]} w={0.5} h={0.1} label="Menu" onClick={exitLab} />
      <Text position={[0, -0.78, 0.02]} font={FONT} fontSize={0.03} color="#94a3b8" anchorX="center" maxWidth={1.16}>
        Laser + spust: przesuń ładunek. Drążki: orbit wokół O.
      </Text>
    </group>
  )
}
