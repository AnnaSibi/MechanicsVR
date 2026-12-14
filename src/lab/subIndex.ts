export type IndexRun = { text: string; sub: boolean }

export function hasAxisSubscript(text: string): boolean {
  return /_[A-Za-z]/.test(text)
}

export type PlacedRun = IndexRun & { center: number; size: number }

/** `a_z`, `a_x` i `ε_ijk` na indeks dolny, bez podkreślenia. */
export function splitSubscripts(text: string): IndexRun[] {
  const runs: IndexRun[] = []
  const re = /_([A-Za-z]+)/g
  let last = 0
  for (const match of text.matchAll(re)) {
    const index = match.index ?? 0
    if (index > last) runs.push({ text: text.slice(last, index), sub: false })
    runs.push({ text: match[1] ?? '', sub: true })
    last = index + match[0].length
  }
  if (last < text.length) runs.push({ text: text.slice(last), sub: false })
  if (!runs.length) runs.push({ text, sub: false })
  return runs
}

/** Poziomy układ napisu. Indeks jest mniejszy i opuszczony. */
export function layoutSubscripts(text: string, fontSize: number): PlacedRun[] {
  const runs = splitSubscripts(text)
  const widths = runs.map((run) => run.text.length * fontSize * (run.sub ? 0.42 : 0.55))
  const total = widths.reduce((sum, width) => sum + width, 0)
  const placed: PlacedRun[] = []
  let left = -total / 2
  for (let index = 0; index < runs.length; index += 1) {
    const run = runs[index]
    const width = widths[index] ?? 0
    if (!run) continue
    placed.push({
      ...run,
      center: left + width / 2,
      size: run.sub ? fontSize * 0.62 : fontSize,
    })
    left += width
  }
  return placed
}
