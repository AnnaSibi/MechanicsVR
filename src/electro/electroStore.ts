// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { create } from 'zustand'
import { add, length, scale, type Vec3 } from '../lib/vec'
import {
  MAX_CHARGES,
  MIN_CHARGES,
  clampChargeMicro,
  clampToLab,
  microToCoulomb,
  netForces,
  type PointCharge,
} from './coulomb'
import { chargesFromPreset, presetById, type PresetId } from './presets'

export type GridMode = 'off' | 'plane' | 'space'

export type ProbeCharge = {
  q: number
  position: Vec3
}

type Snapshot = {
  charges: PointCharge[]
  probe: ProbeCharge
}

type ElectroState = {
  presetId: PresetId
  charges: PointCharge[]
  selectedId: string
  pairA: string
  pairB: string
  showForces: boolean
  showFieldLines: boolean
  gridMode: GridMode
  probeOn: boolean
  probe: ProbeCharge
  simulating: boolean
  velocities: Record<string, Vec3>
  snapshot: Snapshot
  applyPreset: (id: PresetId) => void
  selectCharge: (id: string) => void
  setPair: (a: string, b: string) => void
  setChargeMicro: (id: string, qMicro: number) => void
  setChargePosition: (id: string, position: Vec3) => void
  addCharge: () => void
  removeCharge: (id?: string) => void
  setShowForces: (v: boolean) => void
  setShowFieldLines: (v: boolean) => void
  setGridMode: (mode: GridMode) => void
  setProbeOn: (v: boolean) => void
  setProbeMicro: (qMicro: number) => void
  setProbePosition: (position: Vec3) => void
  startSim: () => void
  pauseSim: () => void
  resetSim: () => void
  stepSim: (dt: number) => void
  resetAll: () => void
}

const PROBE_DEFAULT: ProbeCharge = { q: microToCoulomb(0.4), position: [0, 1.15, 0.35] }
const MASS = 0.012
const MAX_SPEED = 3.4

function cloneCharges(charges: PointCharge[]): PointCharge[] {
  return charges.map((c) => ({ id: c.id, q: c.q, position: [...c.position] as Vec3 }))
}

function cloneProbe(probe: ProbeCharge): ProbeCharge {
  return { q: probe.q, position: [...probe.position] as Vec3 }
}

function nextChargeId(charges: PointCharge[]): string {
  for (let i = 1; i <= MAX_CHARGES + 2; i += 1) {
    const id = `q${i}`
    if (!charges.some((c) => c.id === id)) return id
  }
  return `q${charges.length + 1}`
}

function spawnPosition(charges: PointCharge[]): Vec3 {
  const slots: Vec3[] = [
    [0, 1.4, 0],
    [0, -1.2, 0.8],
    [0, 0.2, 1.6],
    [0, 0.2, -1.6],
    [1.8, 1.1, 0.4],
    [-1.8, 1.1, -0.4],
  ]
  for (const slot of slots) {
    if (charges.every((c) => length([c.position[0] - slot[0], c.position[1] - slot[1], c.position[2] - slot[2]]) > 0.7)) {
      return slot
    }
  }
  return [0, 1.6, 0.6]
}

function fromPreset(id: PresetId): Pick<
  ElectroState,
  | 'presetId'
  | 'charges'
  | 'selectedId'
  | 'pairA'
  | 'pairB'
  | 'showFieldLines'
  | 'gridMode'
  | 'probeOn'
  | 'probe'
  | 'simulating'
  | 'velocities'
  | 'snapshot'
  | 'showForces'
> {
  const preset = presetById(id)
  const charges = chargesFromPreset(preset)
  const probe = cloneProbe(PROBE_DEFAULT)
  return {
    presetId: id,
    charges,
    selectedId: charges[0]?.id ?? 'q1',
    pairA: charges[0]?.id ?? 'q1',
    pairB: charges[1]?.id ?? charges[0]?.id ?? 'q1',
    showForces: true,
    showFieldLines: preset.showFieldLines,
    gridMode: preset.gridMode,
    probeOn: preset.testChargeOn,
    probe,
    simulating: false,
    velocities: {},
    snapshot: { charges: cloneCharges(charges), probe: cloneProbe(probe) },
  }
}

const INITIAL = fromPreset('coulomb')

export const useElectro = create<ElectroState>((set, get) => ({
  ...INITIAL,

  applyPreset: (id) => set(fromPreset(id)),

  selectCharge: (id) => {
    if (!get().charges.some((c) => c.id === id)) return
    set({ selectedId: id })
  },

  setPair: (pairA, pairB) => set({ pairA, pairB }),

  setChargeMicro: (id, qMicro) => {
    const q = microToCoulomb(clampChargeMicro(qMicro))
    set({
      charges: get().charges.map((c) => (c.id === id ? { ...c, q } : c)),
    })
  },

  setChargePosition: (id, position) => {
    set({
      charges: get().charges.map((c) => (c.id === id ? { ...c, position: clampToLab(position) } : c)),
    })
  },

  addCharge: () => {
    const { charges } = get()
    if (charges.length >= MAX_CHARGES) return
    const id = nextChargeId(charges)
    const next = [...charges, { id, q: microToCoulomb(1), position: spawnPosition(charges) }]
    set({
      charges: next,
      selectedId: id,
      pairB: next.length > 1 ? next[1].id : id,
      snapshot: { charges: cloneCharges(next), probe: cloneProbe(get().probe) },
    })
  },

  removeCharge: (id) => {
    const { charges, selectedId, pairA, pairB } = get()
    if (charges.length <= MIN_CHARGES) return
    const removeId = id ?? selectedId
    const next = charges.filter((c) => c.id !== removeId)
    if (next.length === charges.length) return
    const selected = next.some((c) => c.id === selectedId) ? selectedId : next[0].id
    set({
      charges: next,
      selectedId: selected,
      pairA: next.some((c) => c.id === pairA) ? pairA : next[0].id,
      pairB: next.some((c) => c.id === pairB) ? pairB : (next[1]?.id ?? next[0].id),
      snapshot: { charges: cloneCharges(next), probe: cloneProbe(get().probe) },
    })
  },

  setShowForces: (showForces) => set({ showForces }),
  setShowFieldLines: (showFieldLines) => set({ showFieldLines }),
  setGridMode: (gridMode) => set({ gridMode }),
  setProbeOn: (probeOn) => set({ probeOn }),

  setProbeMicro: (qMicro) => set({ probe: { ...get().probe, q: microToCoulomb(clampChargeMicro(qMicro)) } }),

  setProbePosition: (position) => set({ probe: { ...get().probe, position: clampToLab(position) } }),

  startSim: () => set({ simulating: true }),
  pauseSim: () => set({ simulating: false }),

  resetSim: () => {
    const { snapshot } = get()
    set({
      charges: cloneCharges(snapshot.charges),
      probe: cloneProbe(snapshot.probe),
      simulating: false,
      velocities: {},
    })
  },

  stepSim: (dt) => {
    const { simulating, charges, velocities } = get()
    if (!simulating) return
    const step = Math.min(0.033, Math.max(0.001, dt))
    const forces = netForces(charges)
    const nextVel: Record<string, Vec3> = {}
    const nextCharges = charges.map((charge) => {
      const force = forces[charge.id] ?? [0, 0, 0]
      const acc = scale(force, 1 / MASS)
      let vel = add(velocities[charge.id] ?? [0, 0, 0], scale(acc, step))
      const speed = length(vel)
      if (speed > MAX_SPEED) vel = scale(vel, MAX_SPEED / speed)
      let position = add(charge.position, scale(vel, step))
      const clamped = clampToLab(position, 4)
      if (clamped[0] !== position[0]) vel = [vel[0] * -0.35, vel[1], vel[2]]
      if (clamped[1] !== position[1]) vel = [vel[0], vel[1] * -0.35, vel[2]]
      if (clamped[2] !== position[2]) vel = [vel[0], vel[1], vel[2] * -0.35]
      position = clamped
      nextVel[charge.id] = vel
      return { ...charge, position }
    })
    set({ charges: nextCharges, velocities: nextVel })
  },

  resetAll: () => set(fromPreset('coulomb')),
}))
