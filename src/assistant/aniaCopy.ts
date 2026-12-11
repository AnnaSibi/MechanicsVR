import type { PathId } from '../curriculum/types'

export const ANIA_AGENT_ID = 'agent_1101m9kma8k1fk9bh2es4h80mrz4'

/** Wyłączone, żeby lekcja nie otwierała sesji i nie zużywała tokenów. Miejsce w interfejsie zostaje. Włączenie: ustaw true. */
export const ANIA_ENABLED = false

export const ANIA_PAUSED = 'Ania jest na razie wyłączona.'

export const ANIA_DISCLAIMER =
  'Rozmawiasz z asystentem AI mówiącym głosem dr Anny Sibilskiej. Rozmowa nie jest nagrywana, zapis tekstowy jest przechowywany przez 7 dni.'

export const ANIA_MIC_BLOCKED =
  'Mikrofon jest zablokowany. Zezwól na mikrofon w przeglądarce i spróbuj ponownie.'

export const ANIA_CONNECT_FAILED = 'Nie udało się połączyć z Anią. Spróbuj jeszcze raz.'

export const ANIA_OFF_TOPIC = 'Ania odpowiada tylko na pytania z matematyki i STEM.'

const MATH_OR_STEM =
  /wektor|macierz|iloczyn|skalar|wyznacznik|minor|osi[aeę]|kąt|sinus|kosinus|pochodn|całk|funkcj|równan|liczb|geometr|algebr|fizyk|mechanik|sił[aęy]|moment|prędko|przyspiesz|energi|rzut|norm[ayę]|permutac|tensor|współrzęd|płaszczyzn|prostopad|równoleg|długoś|objętoś|wersor|układ|laplace|epsilon|levi|gradient|divergen|statyk|kinematyk|dynamik|wymiar|przestrze|składow|zwrot|kierunek|prawoskręt|radian|stopni|trygonometr|tangens|logarytm|potęg|pierwiast|niewiadom|liniow|pochodn|całkow|różniczk|wektorow|tensor|mechatron|algorytm|informat|chem(?:ia|iczn)|electron|atom|cząsteczk|masa|gęstoś|ciśnien|temperatu|jednostk|współczynnik|kombinacj|odwzorow|przekształc|transpozycj|antysymetr|symetr|ślad|frobenius|sarrus|cramer|biwektor|lambda|vector|matrix|equation|deriv|integr|force|velocity|physics|math/i

const MATH_SYMBOL = /[\d=+\-−×·^√∫∑πλ<>≤≥°]|[A-Za-z]\s*[*×·]\s*[A-Za-z]/

const OFF_TOPIC =
  /pogod|przepis|gotow|film|serial|mecz|piłk|polity|prezydent|wybor|żart|kawał|miłoś|randk|horoskop|plotk|celebryt|piosenk|netflix|stolic|kuchni|restaurac|podróż|wakac|zwierzę|hobby|ubran/i

/** Puste i wyraźnie niematematyczne pytania nie idą do agenta. */
export function isMathOrStemQuestion(text: string): boolean {
  const question = text.trim()
  if (question.length < 2) return false
  const mathWord = MATH_OR_STEM.test(question)
  if (OFF_TOPIC.test(question) && !mathWord) return false
  return mathWord || MATH_SYMBOL.test(question)
}

export function aniaUserQuestion(question: string): string {
  return `Odpowiedz po polsku głosem tutora. Tylko matematyka i STEM. Jeśli pytanie wychodzi poza matematykę i STEM, odmów jednym zdaniem i nie rozwijaj tematu. Pytanie ucznia: ${question.trim()}`
}

const TEXT_LIMIT = 6000

export type AniaVariables = {
  modul: string
  lekcja: string
  krok: string
  cel_kroku: string
  sciezka: PathId
  tekst_kroku: string
}

export function aniaVariables(input: {
  modul: string
  lekcja: string
  krok: string
  cel: string
  sciezka: PathId
  tekst: string
}): AniaVariables {
  return {
    modul: input.modul.trim(),
    lekcja: input.lekcja.trim(),
    krok: input.krok.trim(),
    cel_kroku: input.cel.trim(),
    sciezka: input.sciezka,
    tekst_kroku: input.tekst.trim().slice(0, TEXT_LIMIT),
  }
}

export function aniaContextText(vars: AniaVariables): string {
  return [
    `Uczeń jest teraz w module „${vars.modul}”.`,
    `Lekcja: ${vars.lekcja}.`,
    `Krok: ${vars.krok}.`,
    `Ścieżka: ${vars.sciezka}.`,
    `Cel kroku: ${vars.cel_kroku}`,
    `Tekst kroku: ${vars.tekst_kroku}`,
  ].join(' ')
}

export function aniaErrorMessage(error: unknown): string {
  const name = error instanceof DOMException ? error.name : ''
  const message = error instanceof Error ? error.message : String(error ?? '')
  if (/NotAllowed|Permission|denied|mikrofon|NotFound|DevicesNotFound/i.test(`${name} ${message}`)) {
    return ANIA_MIC_BLOCKED
  }
  return ANIA_CONNECT_FAILED
}

export type AniaStepHandle = {
  sendContextualUpdate?: (text: string) => void
  end: () => void
}

/** Nowy krok w trakcie rozmowy. Bez metody kontekstu rozmowa się kończy i czeka na ponowne kliknięcie. */
export function applyAniaStepChange(handle: AniaStepHandle | null, text: string): 'idle' | 'update' | 'end' {
  if (!handle) return 'idle'
  if (typeof handle.sendContextualUpdate === 'function') {
    handle.sendContextualUpdate(text)
    return 'update'
  }
  handle.end()
  return 'end'
}
