/** Przeciąganie słucha tylko wskaźnika, który je rozpoczął. */
export function sameDragPointer(owner: number | null, pointerId: number): boolean {
  return owner != null && owner === pointerId
}
