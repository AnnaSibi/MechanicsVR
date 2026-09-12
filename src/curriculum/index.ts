import { module1Steps } from './module1'
import { module2Steps } from './module2'
import { module3Steps } from './module3'
import { module4Steps } from './module4'
import { module5Steps } from './module5'
import type { ModuleDef, ModuleId, PathId } from './types'

export const PATHS: { id: PathId; title: string; audience: string; description: string }[] = [
  {
    id: 'A',
    title: 'Ścieżka A',
    audience: 'Dzieci',
    description:
      'Jeden obraz na krok, drugie zdanie to polecenie gestu. Bez wzorów i żargonu: plansza, strzałka, klocek, pudełko.',
  },
  {
    id: 'B',
    title: 'Ścieżka B',
    audience: 'Student',
    description:
      'TTS ze scenariusza v4.0 słowo w słowo. W module 3 tabela dziewięciu iloczynów — bez słowa „tensor”.',
  },
  {
    id: 'C',
    title: 'Ścieżka C',
    audience: 'Student+',
    description:
      'Język tomu: wersory, a⊗b i ślad, biwektor a∧b, Sarrus, iloczyn mieszany i orientacja trójki.',
  },
]

export const MODULES: ModuleDef[] = [
  {
    id: 1,
    title: 'Moduł 1',
    subtitle: 'Wektory w R²',
    color: '#66f0ff',
    steps: module1Steps,
  },
  {
    id: 2,
    title: 'Moduł 2',
    subtitle: 'Wektory w R³ i wersory',
    color: '#ffd166',
    steps: module2Steps,
  },
  {
    id: 3,
    title: 'Moduł 3',
    subtitle: 'Iloczyn skalarny',
    color: '#ff8ad4',
    steps: module3Steps,
  },
  {
    id: 4,
    title: 'Moduł 4',
    subtitle: 'Iloczyn wektorowy',
    color: '#5dff8a',
    steps: module4Steps,
  },
  {
    id: 5,
    title: 'Moduł 5',
    subtitle: 'Iloczyn mieszany',
    color: '#5aa7ff',
    steps: module5Steps,
  },
]

export function getModule(id: ModuleId): ModuleDef {
  const found = MODULES.find((m) => m.id === id)
  if (!found) throw new Error(`Brak modułu ${id}`)
  return found
}

export type { ModuleDef, ModuleId, PathId, Step } from './types'
