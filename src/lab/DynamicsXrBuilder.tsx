// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { Text } from '@react-three/drei'
import { useState } from 'react'
import { useSession } from '../store/session'
import {
  EQUATIONS_BY_BODY,
  TERMS,
  canonicalFormula,
  formatSide,
  isBodyComplete,
  nextOpenEquation,
  shufflePalette,
  solvedCount,
  termHighlight,
} from './dynamicsEquationBuilder'
import { equationKindForStage, isolatedElement, useDynamics } from './dynamicsStore'
import { FONT } from './font'

function Tile({
  position,
  w,
  h,
  label,
  active,
  onClick,
  onHover,
}: {
  position: [number, number, number]
  w: number
  h: number
  label: string
  active?: boolean
  onClick: () => void
  onHover?: () => void
}) {
  const [hov, setHov] = useState(false)
  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          onClick()
        }}
        onPointerDown={(e) => e.stopPropagation()}
        pointerEventsType={{ deny: 'grab' }}
        onPointerOver={() => {
          setHov(true)
          onHover?.()
        }}
        onPointerOut={() => setHov(false)}
      >
        <boxGeometry args={[w, h, 0.03]} />
        <meshBasicMaterial color={active ? '#0e7490' : hov ? '#1e4976' : '#1e293b'} toneMapped={false} />
      </mesh>
      <Text
        position={[0, 0, 0.02]}
        font={FONT}
        fontSize={Math.min(0.034, w / Math.max(label.length * 0.42, 3.2))}
        color="#f8fafc"
        anchorX="center"
        anchorY="middle"
        maxWidth={w - 0.03}
      >
        {label}
      </Text>
    </group>
  )
}

export function DynamicsXrBuilder({ focus, stage }: { focus?: number; stage?: number }) {
  const selected = useDynamics((s) => s.selected)
  const selectionPinned = useDynamics((s) => s.selectionPinned)
  const progress = useDynamics((s) => s.progress)
  const draft = useDynamics((s) => s.draft)
  const setSelected = useDynamics((s) => s.setSelected)
  const setHighlight = useDynamics((s) => s.setHighlight)
  const setDraftSide = useDynamics((s) => s.setDraftSide)
  const setDraftSign = useDynamics((s) => s.setDraftSign)
  const addDraftTerm = useDynamics((s) => s.addDraftTerm)
  const checkDraft = useDynamics((s) => s.checkDraft)
  const showHint = useDynamics((s) => s.showHint)
  const revealFormula = useDynamics((s) => s.revealFormula)
  const clearDraft = useDynamics((s) => s.clearDraft)
  const resetBuilder = useDynamics((s) => s.resetBuilder)
  const touch = useSession((s) => s.touch)
  const element = isolatedElement(selected, selectionPinned, focus)
  const kind = equationKindForStage(stage)
  const open = element == null ? null : nextOpenEquation(progress, element, kind)
  const palette = open ? shufflePalette(open.palette, open.body * 17 + open.indexOnBody) : []
  const done = solvedCount(progress, kind)

  return (
    <group position={[-1.62, 1.18, -1.28]} rotation={[0, 0.42, 0]}>
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[1.18, 1.52, 0.04]} />
        <meshBasicMaterial color="#0b1220" toneMapped={false} />
      </mesh>
      <Text position={[0, 0.7, 0.01]} font={FONT} fontSize={0.038} color="#67e8f9" anchorX="center" anchorY="middle">
        {`Ułożone równania: ${done} / 31`}
      </Text>
      {Array.from({ length: 9 }, (_, i) => i + 1).map((id) => (
        <Tile
          key={id}
          position={[-0.5 + ((id - 1) % 5) * 0.25, 0.58 - Math.floor((id - 1) / 5) * 0.1, 0]}
          w={0.22}
          h={0.08}
          label={isBodyComplete(progress, id) ? `${id} ✓` : String(id)}
          active={element === id}
          onClick={() => {
            setSelected(id)
            touch(`body-${id}`)
          }}
        />
      ))}
      {open && (
        <>
          <Text position={[0, 0.34, 0.01]} font={FONT} fontSize={0.028} color="#e2e8f0" maxWidth={1.08} anchorX="center" anchorY="middle">
            {open.prompt}
          </Text>
          <Tile position={[-0.28, 0.22, 0]} w={0.5} h={0.08} label={`L: ${formatSide(draft.left)}`} active={draft.side === 'left'} onClick={() => setDraftSide('left')} />
          <Tile position={[0.28, 0.22, 0]} w={0.5} h={0.08} label={`P: ${formatSide(draft.right)}`} active={draft.side === 'right'} onClick={() => setDraftSide('right')} />
          <Tile position={[-0.42, 0.1, 0]} w={0.16} h={0.08} label="+" active={draft.sign > 0} onClick={() => setDraftSign(1)} />
          <Tile position={[-0.22, 0.1, 0]} w={0.16} h={0.08} label="−" active={draft.sign < 0} onClick={() => setDraftSign(-1)} />
          <Tile position={[0.02, 0.1, 0]} w={0.24} h={0.08} label="Wyczyść" onClick={clearDraft} />
          <Tile position={[0.34, 0.1, 0]} w={0.28} h={0.08} label="Sprawdź" onClick={() => checkDraft()} />
          {palette.map((id, index) => {
            const col = index % 3
            const row = Math.floor(index / 3)
            return (
              <Tile
                key={id}
                position={[-0.36 + col * 0.36, -0.04 - row * 0.1, 0]}
                w={0.33}
                h={0.085}
                label={TERMS[id]?.label ?? id}
                onClick={() => addDraftTerm(id)}
                onHover={() => setHighlight(termHighlight(id))}
              />
            )
          })}
          <Tile position={[-0.28, -0.66, 0]} w={0.4} h={0.07} label="Podpowiedź" onClick={showHint} />
          {draft.failed && <Tile position={[0.22, -0.66, 0]} w={0.4} h={0.07} label="Pokaż wzór" onClick={revealFormula} />}
        </>
      )}
      {draft.hint && open && (
        <Text position={[0, -0.56, 0.01]} font={FONT} fontSize={0.024} color="#fde68a" maxWidth={1.08} anchorX="center">
          {open.hint}
        </Text>
      )}
      {draft.reveal && open && (
        <Text position={[0, -0.48, 0.01]} font={FONT} fontSize={0.024} color="#e2e8f0" maxWidth={1.08} anchorX="center">
          {canonicalFormula(open)}
        </Text>
      )}
      {draft.feedback && (
        <Text position={[0, 0.42, 0.01]} font={FONT} fontSize={0.024} color={draft.feedback.ok ? '#86efac' : '#fda4af'} maxWidth={1.08} anchorX="center">
          {draft.feedback.message}
        </Text>
      )}
      {element != null && !open && (
        <Text position={[0, 0.2, 0.01]} font={FONT} fontSize={0.03} color="#86efac" maxWidth={1.08} anchorX="center">
          {`Bryła ${element}: ${(EQUATIONS_BY_BODY[element] ?? []).length} równań ułożonych.`}
        </Text>
      )}
      <Tile position={[0, -0.72, 0]} w={0.7} h={0.06} label="Wyzeruj postęp" onClick={resetBuilder} />
    </group>
  )
}
