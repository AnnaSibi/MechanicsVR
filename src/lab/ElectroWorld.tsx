// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Line } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import { DoubleSide } from 'three'
import { DragSpaceCatcher } from './Interactives'
import { Atmosphere, envGridTone } from './Atmosphere'
import { ElectroArrow } from './ElectroArrow'
import { WorldLabel } from './WorldLabel'
import { AXIS, lookAlong, v3 } from './math3'
import { useChargeDrag } from '../electro/useChargeDrag'
import {
  chargeLabel,
  electricFieldAt,
  fieldColor,
  forceOnProbe,
  netForces,
  forceArrowLength,
  pairInteraction,
  visualArrowLength,
  type PointCharge,
} from '../electro/coulomb'
import { arrowSites, buildFieldLines } from '../electro/fieldLines'
import { useElectro } from '../electro/electroStore'
import { length, type Vec3 } from '../lib/vec'
import { useSession } from '../store/session'

const PLUS = '#ff5a6a'
const MINUS = '#4da3ff'
const PROBE = '#ffd166'
const FORCE = '#f6c453'
const NET = '#fb7185'
const FIELD = '#67e8f9'

function chargeColor(q: number): string {
  if (q > 0) return PLUS
  if (q < 0) return MINUS
  return '#cbd5e1'
}

function ElectroAxes() {
  const vrEnv = useSession((s) => s.vrEnv)
  const gridTone = envGridTone(vrEnv)
  return (
    <group>
      {gridTone !== 'none' && (
        <gridHelper
          args={[10, 20, gridTone === 'story' ? '#7fbf8f' : '#1e3a5f', gridTone === 'story' ? '#cfe8d4' : '#132033']}
          position={[0, -0.02, 0]}
        />
      )}
      {(
        [
          ['X', AXIS.x, [4.6, 0, 0], [5.05, 0, 0]],
          ['Y', AXIS.y, [0, 4.6, 0], [0, 5.05, 0]],
          ['Z', AXIS.z, [0, 0, 4.6], [0, 0, 5.05]],
        ] as const
      ).map(([label, color, shaftEnd, labelPos]) => (
        <group key={label}>
          <Line points={[[0, 0, 0], shaftEnd]} color={color} lineWidth={1.6} />
          <mesh position={shaftEnd}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
          <WorldLabel position={[labelPos[0], labelPos[1], labelPos[2]]} color={color} fontSize={0.22}>
            {label}
          </WorldLabel>
        </group>
      ))}
      <mesh>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={AXIS.origin} emissive={AXIS.origin} emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function ChargeBody({
  charge,
  index,
  selected,
  onSelect,
  onMove,
}: {
  charge: PointCharge
  index: number
  selected: boolean
  onSelect: () => void
  onMove: (next: Vec3) => void
}) {
  const color = chargeColor(charge.q)
  const { drag, pointerId, handlers, setGrabHover } = useChargeDrag(charge.position, onMove)
  const sign = charge.q > 0 ? '+' : charge.q < 0 ? '−' : '0'
  return (
    <group>
      {drag && pointerId != null && <DragSpaceCatcher handlers={handlers} pointerId={pointerId} />}
      <mesh
        position={charge.position}
        pointerEventsType={{ deny: 'grab' }}
        {...handlers}
        onClick={(e) => {
          e.stopPropagation()
          onSelect()
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'grab'
          setGrabHover(true)
        }}
        onPointerOut={() => {
          if (!drag) document.body.style.cursor = 'default'
          setGrabHover(false)
        }}
      >
        <sphereGeometry args={[selected ? 0.22 : 0.18, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={selected ? 0.85 : 0.45} />
      </mesh>
      <WorldLabel position={[charge.position[0], charge.position[1] + 0.48, charge.position[2]]} color={color} fontSize={0.18}>
        {`${chargeLabel(index + 1)} ${sign}`}
      </WorldLabel>
    </group>
  )
}

function ProbeBody() {
  const probe = useElectro((s) => s.probe)
  const setProbePosition = useElectro((s) => s.setProbePosition)
  const { drag, pointerId, handlers, setGrabHover } = useChargeDrag(probe.position, setProbePosition)
  const sign = probe.q > 0 ? '+' : probe.q < 0 ? '−' : '0'
  return (
    <group>
      {drag && pointerId != null && <DragSpaceCatcher handlers={handlers} pointerId={pointerId} />}
      <mesh
        position={probe.position}
        pointerEventsType={{ deny: 'grab' }}
        {...handlers}
        onPointerOver={() => {
          document.body.style.cursor = 'grab'
          setGrabHover(true)
        }}
        onPointerOut={() => {
          if (!drag) document.body.style.cursor = 'default'
          setGrabHover(false)
        }}
      >
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial color={PROBE} emissive={PROBE} emissiveIntensity={0.7} />
      </mesh>
      <WorldLabel position={[probe.position[0], probe.position[1] + 0.42, probe.position[2]]} color={PROBE} fontSize={0.16}>
        {`q₀ ${sign}`}
      </WorldLabel>
    </group>
  )
}

function ForceVectors() {
  const charges = useElectro((s) => s.charges)
  const showForces = useElectro((s) => s.showForces)
  const pairA = useElectro((s) => s.pairA)
  const pairB = useElectro((s) => s.pairB)
  const nets = useMemo(() => netForces(charges), [charges])
  if (!showForces) return null
  const a = charges.find((c) => c.id === pairA)
  const b = charges.find((c) => c.id === pairB)
  const pair = a && b && a.id !== b.id ? pairInteraction(a, b) : null
  const ref = Math.max(pair?.magnitude ?? 0, ...Object.values(nets).map((v) => length(v)), 1e-6)
  return (
    <group>
      {pair && a && b && (
        <>
          <ElectroArrow
            origin={a.position}
            direction={pair.forceOnA}
            length={forceArrowLength(pair.magnitude, ref)}
            color={FORCE}
            label="F₁₂"
            startOffset={0.24}
            shift={[0, 0.11, 0]}
          />
          <ElectroArrow
            origin={b.position}
            direction={pair.forceOnB}
            length={forceArrowLength(pair.magnitude, ref)}
            color={FORCE}
            label="F₂₁"
            startOffset={0.24}
            shift={[0, -0.11, 0]}
          />
        </>
      )}
      {charges.length > 2 &&
        charges.map((charge, index) => {
          const force = nets[charge.id] ?? [0, 0, 0]
          return (
            <ElectroArrow
              key={`net-${charge.id}`}
              origin={charge.position}
              direction={force}
              length={forceArrowLength(length(force), ref)}
              color={NET}
              label={`Fw${chargeLabel(index + 1).slice(1)}`}
              startOffset={0.24}
            />
          )
        })}
    </group>
  )
}

function ArrowHead({ position, direction }: { position: Vec3; direction: Vec3 }) {
  const quat = useMemo(() => lookAlong(v3(direction)), [direction])
  return (
    <group position={position} quaternion={quat}>
      <mesh position={[0, 0.05, 0]} raycast={() => null}>
        <coneGeometry args={[0.035, 0.1, 8]} />
        <meshStandardMaterial color="#e0f2fe" emissive="#7dd3fc" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function FieldLineSet() {
  const charges = useElectro((s) => s.charges)
  const show = useElectro((s) => s.showFieldLines)
  const lines = useMemo(() => (show ? buildFieldLines(charges) : []), [charges, show])
  if (!show) return null
  return (
    <group>
      {lines.map((line, i) => (
        <group key={`fl-${i}`}>
          <Line
            points={line.points}
            color={line.fromPositive ? '#7dd3fc' : '#fda4af'}
            lineWidth={1.35}
            transparent
            opacity={0.9}
          />
          {arrowSites(line.points, 12).map((site, k) => (
            <ArrowHead key={`arr-${i}-${k}`} position={site.position} direction={site.direction} />
          ))}
        </group>
      ))}
    </group>
  )
}

function sampleGrid(mode: 'off' | 'plane' | 'space'): Vec3[] {
  if (mode === 'off') return []
  const pts: Vec3[] = []
  if (mode === 'plane') {
    for (let x = -3; x <= 3; x += 0.75) {
      for (let z = -3; z <= 3; z += 0.75) pts.push([x, 0.02, z])
    }
    return pts
  }
  for (let x = -2.4; x <= 2.4; x += 1.2) {
    for (let y = -1.2; y <= 2.4; y += 1.2) {
      for (let z = -2.4; z <= 2.4; z += 1.2) pts.push([x, y, z])
    }
  }
  return pts
}

function FieldGrid() {
  const charges = useElectro((s) => s.charges)
  const mode = useElectro((s) => s.gridMode)
  const samples = useMemo(() => sampleGrid(mode), [mode])
  const fields = useMemo(() => samples.map((p) => ({ p, e: electricFieldAt(charges, p) })), [charges, samples])
  if (mode === 'off') return null
  const ref = Math.max(...fields.map((item) => length(item.e)), 1)
  return (
    <group>
      {fields.map((item, i) => {
        const mag = length(item.e)
        if (mag < 1e-8) return null
        if (charges.some((c) => length([item.p[0] - c.position[0], item.p[1] - c.position[1], item.p[2] - c.position[2]]) < 0.48)) {
          return null
        }
        return (
          <ElectroArrow
            key={`g-${i}`}
            origin={item.p}
            direction={item.e}
            length={visualArrowLength(mag, ref, 0.16, 0.62)}
            color={fieldColor(mag, ref)}
          />
        )
      })}
    </group>
  )
}

function ProbeVectors() {
  const charges = useElectro((s) => s.charges)
  const probeOn = useElectro((s) => s.probeOn)
  const probe = useElectro((s) => s.probe)
  if (!probeOn) return null
  const field = electricFieldAt(charges, probe.position)
  const force = forceOnProbe(probe.q, field)
  const eMag = length(field)
  const fMag = length(force)
  return (
    <group>
      <ElectroArrow
        origin={probe.position}
        direction={field}
        length={forceArrowLength(eMag, Math.max(eMag, 1))}
        color={FIELD}
        label="E"
        startOffset={0.16}
      />
      <ElectroArrow
        origin={probe.position}
        direction={force}
        length={forceArrowLength(fMag, Math.max(fMag, 1e-9))}
        color={FORCE}
        label="F"
        startOffset={0.16}
        shift={[0, -0.16, 0.08]}
      />
    </group>
  )
}

function SimTicker() {
  const simulating = useElectro((s) => s.simulating)
  const dragging = useSession((s) => s.dragging)
  const stepSim = useElectro((s) => s.stepSim)
  useFrame((_, dt) => {
    if (!simulating || dragging) return
    stepSim(dt)
  })
  return null
}

export function ElectroWorld() {
  const charges = useElectro((s) => s.charges)
  const selectedId = useElectro((s) => s.selectedId)
  const probeOn = useElectro((s) => s.probeOn)
  const selectCharge = useElectro((s) => s.selectCharge)
  const setChargePosition = useElectro((s) => s.setChargePosition)
  const pauseSim = useElectro((s) => s.pauseSim)

  return (
    <>
      <Atmosphere />
      <ElectroAxes />
      <SimTicker />
      <FieldLineSet />
      <FieldGrid />
      <ForceVectors />
      {charges.map((charge, index) => (
        <ChargeBody
          key={charge.id}
          charge={charge}
          index={index}
          selected={charge.id === selectedId}
          onSelect={() => selectCharge(charge.id)}
          onMove={(next) => {
            pauseSim()
            setChargePosition(charge.id, next)
          }}
        />
      ))}
      {probeOn && <ProbeBody />}
      <ProbeVectors />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} raycast={() => null}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#071018" transparent opacity={0.18} side={DoubleSide} />
      </mesh>
    </>
  )
}
