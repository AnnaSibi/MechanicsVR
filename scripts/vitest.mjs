// Uruchamia vitest z literą dysku zamienioną na wielką (Windows).
// Vitest 5 ładuje się dwa razy, gdy cwd zaczyna się od "c:\" zamiast "C:\"
// (np. folder otwarty w VS Code), i każdy plik testowy pada z
// "Cannot read properties of undefined (reading 'config')".
// Argumenty są przekazywane do vitest bez zmian, np. `npm test -- src/lib`.
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const upperDrive = (p) => p.replace(/^[a-z]:/, (d) => d.toUpperCase())
const cwd = upperDrive(process.cwd())

const require = createRequire(import.meta.url)
const cli = upperDrive(join(dirname(require.resolve('vitest/package.json')), 'vitest.mjs'))
const { status } = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  cwd,
  stdio: 'inherit',
})
process.exit(status ?? 1)
