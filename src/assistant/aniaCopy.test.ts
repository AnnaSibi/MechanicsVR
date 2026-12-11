import { describe, expect, it, vi } from 'vitest'
import {
  ANIA_CONNECT_FAILED,
  ANIA_MIC_BLOCKED,
  aniaContextText,
  aniaErrorMessage,
  aniaVariables,
  applyAniaStepChange,
} from './aniaCopy'

describe('zmienne Ani', () => {
  it('przekazuje moduł, lekcję, krok, cel, ścieżkę i tekst', () => {
    const vars = aniaVariables({
      modul: 'I. Preliminaria matematyczne',
      lekcja: 'Iloczyn wektorowy',
      krok: '4.3.04',
      cel: 'Przeczytaj i idź dalej.',
      sciezka: 'B',
      tekst: 'Składowa y bierze kolumny Z i X.',
    })
    expect(vars).toEqual({
      modul: 'I. Preliminaria matematyczne',
      lekcja: 'Iloczyn wektorowy',
      krok: '4.3.04',
      cel_kroku: 'Przeczytaj i idź dalej.',
      sciezka: 'B',
      tekst_kroku: 'Składowa y bierze kolumny Z i X.',
    })
    expect(aniaContextText(vars)).toContain('4.3.04')
    expect(aniaContextText(vars)).toContain('kolumny Z i X')
  })

  it('rozróżnia zablokowany mikrofon i przerwane połączenie', () => {
    expect(aniaErrorMessage(new DOMException('Permission denied', 'NotAllowedError'))).toBe(ANIA_MIC_BLOCKED)
    expect(aniaErrorMessage(new Error('network down'))).toBe(ANIA_CONNECT_FAILED)
  })

  it('przy zmianie kroku wysyła kontekst albo kończy rozmowę bez nowego startu', () => {
    const update = vi.fn()
    const end = vi.fn()
    expect(applyAniaStepChange({ sendContextualUpdate: update, end }, 'krok 4.3.05')).toBe('update')
    expect(update).toHaveBeenCalledWith('krok 4.3.05')
    expect(end).not.toHaveBeenCalled()
    expect(applyAniaStepChange({ end }, 'krok 4.3.05')).toBe('end')
    expect(end).toHaveBeenCalledOnce()
    expect(applyAniaStepChange(null, 'krok')).toBe('idle')
  })
})
