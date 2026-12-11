import type { PathId } from '../curriculum/types'

export const ANIA_AGENT_ID = 'agent_1101m9kma8k1fk9bh2es4h80mrz4'

export const ANIA_DISCLAIMER =
  'Rozmawiasz z asystentem AI mówiącym głosem dr Anny Sibilskiej. Rozmowa nie jest nagrywana, zapis tekstowy jest przechowywany przez 7 dni.'

export const ANIA_MIC_BLOCKED =
  'Mikrofon jest zablokowany. Zezwól na mikrofon w przeglądarce i spróbuj ponownie.'

export const ANIA_CONNECT_FAILED = 'Nie udało się połączyć z Anią. Spróbuj jeszcze raz.'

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
