// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: AGPL-3.0-only

import { useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Ray, Raycaster, Vector2 } from 'three'
import { DragPlane } from '../lab/dragPlane'
import { sameDragPointer } from '../lab/dragPointer'
import { add, type Vec3 } from '../lib/vec'
import { useSession } from '../store/session'

export function useChargeDrag(position: Vec3, onMove: (next: Vec3) => void) {
  const setDragging = useSession((s) => s.setDragging)
  const setGrabHover = useSession((s) => s.setGrabHover)
  const { camera, gl } = useThree()
  const [drag, setDrag] = useState(false)
  const dragRef = useRef(false)
  const pointerIdRef = useRef<number | null>(null)
  const [pointerId, setPointerId] = useState<number | null>(null)
  const posRef = useRef<Vec3>(position)
  const offsetRef = useRef<Vec3>([0, 0, 0])
  const plane = useMemo(() => new DragPlane(), [])
  const raycaster = useMemo(() => new Raycaster(), [])
  const ndc = useMemo(() => new Vector2(), [])
  const onMoveRef = useRef(onMove)

  useEffect(() => {
    onMoveRef.current = onMove
  }, [onMove])

  useEffect(() => {
    posRef.current = position
  }, [position])

  function applyRay(ray: Ray) {
    const hit = plane.intersect(ray)
    if (!hit) return
    const next = add(hit, offsetRef.current)
    posRef.current = next
    onMoveRef.current(next)
  }

  function stop(e?: ThreeEvent<PointerEvent>) {
    if (!dragRef.current) return
    if (e && !sameDragPointer(pointerIdRef.current, e.pointerId)) return
    if (e) {
      try {
        e.object.releasePointerCapture(e.pointerId)
      } catch {
        /* already released */
      }
      if (e.ray) applyRay(e.ray)
    }
    dragRef.current = false
    pointerIdRef.current = null
    setPointerId(null)
    setDrag(false)
    setDragging(false)
    document.body.style.cursor = 'default'
  }

  useEffect(() => {
    if (!drag) return
    const move = (ev: PointerEvent) => {
      if (!sameDragPointer(pointerIdRef.current, ev.pointerId)) return
      if (ev.pointerType !== 'mouse' && ev.pointerType !== 'touch' && ev.pointerType !== 'pen') return
      ev.preventDefault()
      const ray = plane.aimFromClient(ev, gl.domElement, camera, raycaster, ndc)
      applyRay(ray)
    }
    const up = (ev: PointerEvent) => {
      if (!sameDragPointer(pointerIdRef.current, ev.pointerId)) return
      stop()
    }
    window.addEventListener('pointermove', move, { passive: false })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [drag, camera, gl])

  return {
    drag,
    pointerId,
    setGrabHover,
    handlers: {
      onPointerDown: (e: ThreeEvent<PointerEvent>) => {
        if (pointerIdRef.current != null && !sameDragPointer(pointerIdRef.current, e.pointerId)) return
        e.stopPropagation()
        e.object.setPointerCapture(e.pointerId)
        const current = posRef.current
        if (e.ray) {
          plane.capture(e.ray, 3, current)
          const hit = plane.intersect(e.ray)
          offsetRef.current = hit ? [current[0] - hit[0], current[1] - hit[1], current[2] - hit[2]] : [0, 0, 0]
        } else {
          offsetRef.current = [0, 0, 0]
        }
        pointerIdRef.current = e.pointerId
        setPointerId(e.pointerId)
        dragRef.current = true
        setDrag(true)
        setDragging(true)
      },
      onPointerMove: (e: ThreeEvent<PointerEvent>) => {
        if (!sameDragPointer(pointerIdRef.current, e.pointerId)) return
        e.stopPropagation()
        if (e.ray) applyRay(e.ray)
      },
      onPointerUp: (e: ThreeEvent<PointerEvent>) => stop(e),
      onPointerCancel: (e: ThreeEvent<PointerEvent>) => stop(e),
    },
  }
}
