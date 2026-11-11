import { Plane, Ray, Raycaster, Vector2, Vector3, type Camera } from 'three'
import { closestOnLine, closestOnLineToRay, type Vec3 } from '../lib/vec'
import { toVec3, v3 } from './math3'

export class DragPlane {
  readonly plane = new Plane()
  private readonly hit = new Vector3()

  capture(ray: Ray, dim: 2 | 3, point: Vec3) {
    if (dim === 2) this.plane.set(new Vector3(0, 0, 1), -point[2])
    else this.plane.setFromNormalAndCoplanarPoint(ray.direction.clone().normalize(), v3(point))
  }

  /** Płaszczyzna przez cel, ustawiona przodem do kamery, żeby grot dało się wprowadzić w okrąg. */
  captureFacing(point: Vec3, normal: Vector3) {
    const n = normal.clone()
    if (n.lengthSq() < 1e-8) n.set(0, 0, 1)
    else n.normalize()
    this.plane.setFromNormalAndCoplanarPoint(n, v3(point))
  }

  intersect(ray: Ray): Vec3 | null {
    if (!ray.intersectPlane(this.plane, this.hit)) return null
    return toVec3(this.hit)
  }

  aimFromClient(
    ev: PointerEvent,
    canvas: HTMLCanvasElement,
    camera: Camera,
    raycaster: Raycaster,
    ndc: Vector2,
  ): Ray {
    const rect = canvas.getBoundingClientRect()
    ndc.set(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    return raycaster.ray
  }

  fromClient(
    ev: PointerEvent,
    canvas: HTMLCanvasElement,
    camera: Camera,
    raycaster: Raycaster,
    ndc: Vector2,
  ): Vec3 | null {
    return this.intersect(this.aimFromClient(ev, canvas, camera, raycaster, ndc))
  }
}

export function slideOnAxis(world: Vec3, origin: Vec3, axis: Vec3): Vec3 {
  return closestOnLine(world, origin, axis)
}

export function slideRayOnAxis(ray: Ray, origin: Vec3, axis: Vec3): Vec3 {
  return closestOnLineToRay(origin, axis, toVec3(ray.origin), toVec3(ray.direction))
}
