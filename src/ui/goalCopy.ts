import type { Goal } from '../curriculum/types'
import { fmt } from '../lib/vec'

export function goalCaption(goal: Goal, areaPhase: 0 | 1 = 0): string {
  switch (goal.type) {
    case 'touch':
      return 'dotknij wskazany obiekt'
    case 'touch-any':
      return 'wybierz właściwy punkt'
    case 'touch-all':
      return 'dotknij wszystkie wskazane obiekty'
    case 'snap':
      return 'przeciągnij do świecącego pierścienia'
    case 'lambda':
      return `ustaw λ ≈ ${fmt(goal.value, 2)}`
    case 'place':
      return 'przenieś punkt do celu'
    case 'quiz':
      return 'wybierz odpowiedź'
    case 'dot-zero':
      return 'obróć b aż a·b ≈ 0'
    case 'angle':
      return `ustaw kąt ≈ ${goal.value}°`
    case 'product-xx': {
      const mark = ['ₓ', 'ᵧ', '_z']
      const row = goal.row ?? 0
      const col = goal.col ?? 0
      return `uzyskaj a${mark[row]}b${mark[col]} = ${goal.value}`
    }
    case 'orientation':
      return 'ustaw wektory prostopadle'
    case 'continue':
      return 'przeczytaj i idź dalej'
    case 'none':
      return 'automatycznie'
    case 'toggle-antisym':
      return 'włącz antysymetrię'
    case 'toggle-normalize':
      return 'włącz normalizację tabeli'
    case 'moved-both':
      return 'porusz grotami a i b'
    case 'moved-any':
      return 'zmień położenie dowolnego wektora'
    case 'area-extrema':
      return areaPhase === 0
        ? 'ustaw maksymalne pole, potem minimalne'
        : 'teraz zgaś pole (wektory prawie równoległe)'
    case 'swap-cross':
      return 'włącz b×a'
    case 'triple-volume':
      if (goal.mode === 'band') {
        if (goal.closed) return `ustaw objętość od ${goal.min ?? 0} do ${goal.max ?? 0}`
        return `ustaw ${goal.min ?? 0} < V < ${goal.max ?? 0}`
      }
      if (goal.mode === 'max') return 'obróć c aż cosinus wynosi 1'
      if (goal.mode === 'half') return 'obróć c aż V ≈ Vmax/2'
      if (goal.mode === 'zero') return 'ustaw S ≈ 0 (koplanarność)'
      if (goal.mode === 'abs') return `ustaw |[a, b, c]| ≈ ${goal.value ?? 0}`
      return 'obróć c aż S < 0'
    case 'permutation':
      return `wypróbuj ${goal.count} kolejności`
    case 'length':
      return `ustaw |v| ≈ ${goal.value}`
    case 'components':
      return 'ustaw składowe wektora'
    case 'dot-value':
      return `ustaw a · b ≈ ${goal.value}`
    case 'area-value':
      return `ustaw |a × b| ≈ ${goal.value}`
    case 'menu':
      return 'wybierz: jeszcze raz, następne lub sala'
    case 'play-motion':
      return 'naciśnij Start'
    default:
      return ''
  }
}
