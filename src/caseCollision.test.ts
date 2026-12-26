// SPDX-FileCopyrightText: 2026 Politechnika Warszawska
// SPDX-License-Identifier: CC-BY-SA-4.0

import { describe, expect, it } from 'vitest'

const modules = import.meta.glob('./**/*.{ts,tsx}')

function moduleStem(fileName: string): string {
  if (fileName.endsWith('.tsx')) return fileName.slice(0, -4)
  if (fileName.endsWith('.ts')) return fileName.slice(0, -3)
  return fileName
}

describe('nazwy plików w src/', () => {
  it('nie ma kolizji nazw bazowych .ts/.tsx różniących się tylko wielkością liter', () => {
    const paths = Object.keys(modules)
    expect(paths.length).toBeGreaterThan(0)

    const groups = new Map<string, string[]>()
    for (const modulePath of paths) {
      const slash = modulePath.lastIndexOf('/')
      const dir = slash === -1 ? '.' : modulePath.slice(0, slash)
      const fileName = slash === -1 ? modulePath : modulePath.slice(slash + 1)
      const key = `${dir}/${moduleStem(fileName).toLowerCase()}`
      const list = groups.get(key) ?? []
      list.push(fileName)
      groups.set(key, list)
    }

    const collisions = [...groups.entries()]
      .filter(([, files]) => new Set(files.map(moduleStem)).size > 1)
      .map(([key, files]) => `${key}: ${files.join(', ')}`)

    expect(collisions).toEqual([])
  })
})
