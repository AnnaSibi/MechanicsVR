// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AUTHOR } from '../content/credits'
import { enterWithEnv } from '../lab/vrEnv'
import { Button } from './Button'
import { usePhoneView } from './usePhoneView'
import { useSession } from '../store/session'
import { PRESETS } from '../electro/presets'
import { useElectro } from '../electro/electroStore'
import {
  K_COULOMB,
  chargeLabel,
  coulombToMicro,
  electricFieldAt,
  forceOnProbe,
  formatSi,
  interactionLabel,
  netForceOn,
  pairInteraction,
} from '../electro/coulomb'
import { length } from '../lib/vec'

const HUD_PANEL = 'border border-cyan-100/50 bg-[#0b1220]/[0.97] shadow-[0_12px_32px_rgba(0,0,0,0.55)]'

export function ElectroHUD() {
  const exitLab = useSession((s) => s.exitLab)
  const vrEnv = useSession((s) => s.vrEnv)
  const phone = usePhoneView()
  const [open, setOpen] = useState(() => (typeof window === 'undefined' ? true : window.matchMedia('(min-width: 768px)').matches))
  const [vrError, setVrError] = useState<string | null>(null)

  const charges = useElectro((s) => s.charges)
  const selectedId = useElectro((s) => s.selectedId)
  const pairA = useElectro((s) => s.pairA)
  const pairB = useElectro((s) => s.pairB)
  const presetId = useElectro((s) => s.presetId)
  const showForces = useElectro((s) => s.showForces)
  const showFieldLines = useElectro((s) => s.showFieldLines)
  const gridMode = useElectro((s) => s.gridMode)
  const probeOn = useElectro((s) => s.probeOn)
  const probe = useElectro((s) => s.probe)
  const simulating = useElectro((s) => s.simulating)
  const applyPreset = useElectro((s) => s.applyPreset)
  const selectCharge = useElectro((s) => s.selectCharge)
  const setPair = useElectro((s) => s.setPair)
  const setChargeMicro = useElectro((s) => s.setChargeMicro)
  const addCharge = useElectro((s) => s.addCharge)
  const removeCharge = useElectro((s) => s.removeCharge)
  const setShowForces = useElectro((s) => s.setShowForces)
  const setShowFieldLines = useElectro((s) => s.setShowFieldLines)
  const setGridMode = useElectro((s) => s.setGridMode)
  const setProbeOn = useElectro((s) => s.setProbeOn)
  const setProbeMicro = useElectro((s) => s.setProbeMicro)
  const startSim = useElectro((s) => s.startSim)
  const pauseSim = useElectro((s) => s.pauseSim)
  const resetSim = useElectro((s) => s.resetSim)

  const selected = charges.find((c) => c.id === selectedId) ?? charges[0]
  const a = charges.find((c) => c.id === pairA) ?? charges[0]
  const b = charges.find((c) => c.id === pairB) ?? charges[1] ?? charges[0]
  const pair = a && b && a.id !== b.id ? pairInteraction(a, b) : null
  const field = probeOn ? electricFieldAt(charges, probe.position) : null
  const probeForce = field ? forceOnProbe(probe.q, field) : null
  const net = selected ? netForceOn(selected, charges) : null

  const pairIndexA = Math.max(0, charges.findIndex((c) => c.id === a?.id))
  const pairIndexB = Math.max(0, charges.findIndex((c) => c.id === b?.id))

  const readout = useMemo(() => {
    if (!pair) return null
    return {
      r: pair.r,
      f: pair.magnitude,
      kind: interactionLabel(pair.kind),
      f12: length(pair.forceOnA),
      f21: length(pair.forceOnB),
    }
  }, [pair])

  return (
    <div className={`pointer-events-none absolute inset-0 z-10 ${phone ? 'p-2 pt-[max(0.5rem,env(safe-area-inset-top))]' : 'p-3 sm:p-4'}`}>
      <header className={`pointer-events-auto relative z-40 flex gap-2 ${phone ? 'flex-col' : 'items-center justify-between'}`}>
        <div className={`flex min-w-0 items-center gap-2 rounded-2xl px-3 py-2 ${HUD_PANEL}`}>
          <button type="button" onClick={exitLab} className="rounded-lg p-1 text-slate-100 hover:bg-white/10" aria-label="Wyjście">
            <X size={16} />
          </button>
          <div className="min-w-0">
            <div className="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100">
              Elektrostatyka · Siła Coulomba i pole elektryczne
            </div>
            <p className="truncate text-sm text-slate-100">Autor: {AUTHOR}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setVrError(null)
              void enterWithEnv(vrEnv).catch(() => {
                setVrError(
                  vrEnv === 'passthrough'
                    ? 'Passthrough wymaga immersive-ar na Quescie. Otwórz HTTPS w Meta Browser.'
                    : 'WebXR niedostępne na tym urządzeniu. Otwórz HTTPS na goglach Quest.',
                )
              })
            }}
          >
            {phone ? 'VR' : 'Wejdź do VR'}
          </Button>
          {vrError && <p className="max-w-[16rem] text-right text-[11px] leading-snug text-amber-200">{vrError}</p>}
        </div>
      </header>

      <div
        className={
          phone
            ? 'pointer-events-none absolute inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-20 flex flex-col items-end gap-2'
            : 'pointer-events-none absolute right-3 top-[4.85rem] z-20 flex flex-col items-end gap-2 sm:right-4'
        }
      >
        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`pointer-events-auto w-full max-w-[22rem] rounded-2xl px-3 py-2 text-left ${HUD_PANEL}`}
          >
            <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100">Panel elektrostatyki</span>
            <span className="block truncate font-serif text-base text-white">Ładunki, siły i pole</span>
          </button>
        ) : (
          <article
            className={`pointer-events-auto flex w-full flex-col overflow-hidden rounded-2xl p-3 ${HUD_PANEL}`}
            style={{
                      width: phone ? 'min(28rem, 100%)' : 380,
              maxWidth: 'calc(100vw - 1.5rem)',
              maxHeight: phone ? 'min(52dvh, 26rem)' : 'calc(100dvh - 6.5rem)',
            }}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100">Laboratorium</p>
              <button type="button" className="text-xs text-slate-300 hover:text-white" onClick={() => setOpen(false)}>
                zwiń
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 text-sm text-slate-200">
              <section>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Presety</p>
                <div className="mt-1.5 grid gap-1.5">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs leading-snug ${
                        presetId === preset.id
                          ? 'border-cyan-300/70 bg-cyan-300/15 text-white'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <span className="block font-medium text-white">{preset.title}</span>
                      <span className="text-slate-400">{preset.blurb}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Ładunki ({charges.length}/6)</p>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" disabled={charges.length >= 6} onClick={addCharge}>
                      Dodaj
                    </Button>
                    <Button size="sm" variant="ghost" disabled={charges.length <= 1} onClick={() => removeCharge()}>
                      Usuń
                    </Button>
                  </div>
                </div>
                <div className="mt-2 space-y-2">
                  {charges.map((charge, index) => {
                    const qMicro = coulombToMicro(charge.q)
                    const active = charge.id === selected?.id
                    return (
                      <label
                        key={charge.id}
                        className={`block rounded-xl border px-3 py-2 ${active ? 'border-cyan-300/50 bg-cyan-300/10' : 'border-white/10 bg-white/5'}`}
                      >
                        <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => selectCharge(charge.id)}>
                          <span className={charge.q >= 0 ? 'text-rose-300' : 'text-sky-300'}>
                            {chargeLabel(index + 1)} · {qMicro >= 0 ? '+' : ''}
                            {qMicro.toFixed(1)} μC
                          </span>
                          <span className="text-[11px] text-slate-400">przeciągnij w scenie</span>
                        </button>
                        <input
                          className="mt-2 w-full accent-cyan-300"
                          type="range"
                          min={-5}
                          max={5}
                          step={0.1}
                          value={qMicro}
                          onChange={(e) => setChargeMicro(charge.id, Number(e.target.value))}
                        />
                      </label>
                    )
                  })}
                </div>
              </section>

              {charges.length >= 2 && (
                <section className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Para do prawa Coulomba</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <select
                      className="rounded-lg border border-white/15 bg-[#0b1220] px-2 py-1 text-xs"
                      value={pairA}
                      onChange={(e) => setPair(e.target.value, pairB)}
                    >
                      {charges.map((c, i) => (
                        <option key={c.id} value={c.id}>
                          {chargeLabel(i + 1)}
                        </option>
                      ))}
                    </select>
                    <select
                      className="rounded-lg border border-white/15 bg-[#0b1220] px-2 py-1 text-xs"
                      value={pairB}
                      onChange={(e) => setPair(pairA, e.target.value)}
                    >
                      {charges.map((c, i) => (
                        <option key={c.id} value={c.id}>
                          {chargeLabel(i + 1)}
                        </option>
                      ))}
                    </select>
                  </div>
                  {readout && (
                    <div className="mt-2 space-y-1 font-mono text-[12px] leading-relaxed text-cyan-50">
                      <p>F = k · |q₁ · q₂| / r²</p>
                      <p>k ≈ {K_COULOMB.toExponential(5)} N·m²/C²</p>
                      <p>
                        {chargeLabel(pairIndexA + 1)}, {chargeLabel(pairIndexB + 1)}: r = {readout.r.toFixed(3)} m
                      </p>
                      <p>
                        |F₁₂| = |F₂₁| = {formatSi(readout.f, 'N')} · {readout.kind}
                      </p>
                      <p>F₁₂ = −F₂₁ (III zasada dynamiki)</p>
                    </div>
                  )}
                  {net && selected && charges.length > 2 && (
                    <p className="mt-2 text-xs text-rose-100">
                      Wypadkowa na {chargeLabel(charges.findIndex((c) => c.id === selected.id) + 1)}: {formatSi(length(net), 'N')}
                    </p>
                  )}
                </section>
              )}

              <section>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Pole elektryczne</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Button size="sm" variant={showForces ? 'default' : 'outline'} onClick={() => setShowForces(!showForces)}>
                    Wektory sił
                  </Button>
                  <Button size="sm" variant={showFieldLines ? 'default' : 'outline'} onClick={() => setShowFieldLines(!showFieldLines)}>
                    Linie pola
                  </Button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(
                    [
                      ['off', 'Siatka wył.'],
                      ['plane', 'Płaszczyzna'],
                      ['space', 'Przestrzeń 3D'],
                    ] as const
                  ).map(([id, label]) => (
                    <Button key={id} size="sm" variant={gridMode === id ? 'default' : 'outline'} onClick={() => setGridMode(id)}>
                      {label}
                    </Button>
                  ))}
                </div>
              </section>

              <section className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Ładunek próbny q₀</p>
                  <Button size="sm" variant={probeOn ? 'default' : 'outline'} onClick={() => setProbeOn(!probeOn)}>
                    {probeOn ? 'Włączony' : 'Wyłączony'}
                  </Button>
                </div>
                {probeOn && (
                  <>
                    <input
                      className="mt-2 w-full accent-amber-300"
                      type="range"
                      min={-5}
                      max={5}
                      step={0.1}
                      value={coulombToMicro(probe.q)}
                      onChange={(e) => setProbeMicro(Number(e.target.value))}
                    />
                    <p className="mt-1 text-xs text-amber-100">q₀ = {coulombToMicro(probe.q).toFixed(1)} μC · przeciągnij złotą kulkę</p>
                    {field && probeForce && (
                      <p className="mt-1 font-mono text-[12px] text-cyan-50">
                        |E| = {formatSi(length(field), 'N/C')} · |F| = {formatSi(length(probeForce), 'N')}
                      </p>
                    )}
                  </>
                )}
              </section>

              <section>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">Ruch pod wpływem sił Coulomba</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Button size="sm" onClick={startSim} disabled={simulating}>
                    Start
                  </Button>
                  <Button size="sm" variant="outline" onClick={pauseSim}>
                    Pauza
                  </Button>
                  <Button size="sm" variant="ghost" onClick={resetSim}>
                    Reset
                  </Button>
                </div>
                <p className="mt-1 text-[11px] text-slate-400">
                  {simulating ? 'Symulacja trwa. Przeciągnięcie ładunku wstrzymuje ruch.' : 'Tryb statyczny: badaj wektory, potem uruchom ruch.'}
                </p>
              </section>
            </div>
          </article>
        )}
      </div>
    </div>
  )
}
