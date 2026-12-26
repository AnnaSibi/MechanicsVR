// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import type { SceneSpec } from '../curriculum/types'
import { useSession } from '../store/session'
import { isolatedElement, useDynamics } from '../lab/dynamicsStore'
import { ELEMENT_EQUATIONS, type DynamicsParams, type UnknownName } from '../lab/dynamicsSystem'

const SLIDERS: { key: keyof DynamicsParams; label: string; min: number; max: number; step: number; deg?: boolean }[] = [
  { key: 'alpha', label: 'α', min: 15, max: 55, step: 1, deg: true },
  { key: 'mu', label: 'μ', min: 0.05, max: 0.9, step: 0.01 },
  { key: 'f', label: 'f', min: 0, max: 0.02, step: 0.001 },
  { key: 'm1', label: 'm1', min: 0.4, max: 4, step: 0.1 },
  { key: 'm5', label: 'm5', min: 0.4, max: 6, step: 0.1 },
  { key: 'm9', label: 'm9', min: 0.2, max: 4, step: 0.1 },
  { key: 'm10', label: 'm10', min: 1, max: 16, step: 0.2 },
]

export function DynamicsPanel({ spec }: { spec: NonNullable<SceneSpec['dynamicsLab']> }) {
  const params = useDynamics((s) => s.params)
  const result = useDynamics((s) => s.result)
  const selected = useDynamics((s) => s.selected)
  const selectionPinned = useDynamics((s) => s.selectionPinned)
  const highlight = useDynamics((s) => s.highlight)
  const setParam = useDynamics((s) => s.setParam)
  const setSelected = useDynamics((s) => s.setSelected)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const touch = useSession((s) => s.touch)
  const element = isolatedElement(selected, selectionPinned, spec.focus)
  const lines = element == null ? [] : (ELEMENT_EQUATIONS[element] ?? [])
  const q = result.solution

  return (
    <div className="mt-2 space-y-2 text-sm text-slate-100">
      <div className="flex flex-wrap gap-1">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={element === id}
            onClick={() => {
              const next = element === id ? null : id
              setSelected(next)
              if (next != null) touch(`body-${next}`)
            }}
            className={`min-w-8 rounded-md border px-2 py-1 text-xs font-semibold transition ${
              element === id
                ? 'border-amber-300 bg-amber-300 text-slate-950 shadow-[0_0_14px_rgba(252,211,77,0.85)]'
                : 'border-white/15 bg-white/5 text-slate-100 hover:border-white/35'
            }`}
          >
            {id}
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-300">
        Stan: {result.status === 'moving' ? 'ruch' : result.status === 'slack' ? 'luz nici' : result.status === 'slip' ? 'poślizg walca' : 'zatrzymanie'}
        {result.slackThreads.length ? ` · luz: ${result.slackThreads.map((k) => `S${k}`).join(', ')}` : ''}
      </p>
      {lines.length > 0 && (
        <div className="rounded-lg border border-cyan-200/30 bg-cyan-300/5 p-2 font-mono text-[12px] leading-relaxed">
          {lines.map((line) => (
            <button
              key={line}
              type="button"
              className="block w-full text-left"
              onClick={() => {
                const symbol = line.split(/[^A-Za-z0-9]+/).find((part) => part.length > 0) ?? null
                setHighlight(symbol)
              }}
            >
              {line.split(/([A-Za-z][A-Za-z0-9]*)/).map((part, i) => (
                <span key={`${line}-${i}`} className={highlight && part === highlight ? 'bg-amber-300/40 text-white' : undefined}>
                  {part}
                </span>
              ))}
            </button>
          ))}
        </div>
      )}
      {spec.sliders && (
        <div className="space-y-1">
          {SLIDERS.map((slider) => {
            const raw = params[slider.key]
            const shown = slider.deg ? (raw * 180) / Math.PI : raw
            return (
              <label key={slider.key} className="block text-xs">
                <span className="text-slate-300">
                  {slider.label} = {shown.toFixed(slider.deg ? 0 : 3)}
                </span>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={shown}
                  onChange={(e) => {
                    const value = Number(e.target.value)
                    setParam(slider.key, slider.deg ? (value * Math.PI) / 180 : value)
                  }}
                  className="w-full accent-cyan-300"
                />
              </label>
            )
          })}
          <p className="font-mono text-[11px] leading-snug text-cyan-100">
            {(['a1', 'a5', 'a7', 'a9', 'a10', 'S1', 'S6', 'S11'] as UnknownName[])
              .map((name) => `${name}=${q[name].toFixed(2)}`)
              .join('  ')}
          </p>
        </div>
      )}
    </div>
  )
}
