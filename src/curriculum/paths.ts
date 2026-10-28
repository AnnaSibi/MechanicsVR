import type { PathId } from './types'

export const PATHS: { id: PathId; title: string; audience: string; description: string }[] = [
  {
    id: 'A',
    title: 'Ścieżka A',
    audience: 'Młodzież',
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
