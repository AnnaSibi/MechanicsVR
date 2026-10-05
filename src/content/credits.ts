export const APP_NAME = 'MechanicsVR'

export const AUTHOR = 'dr inż. Anna Sibilska'
export const CONSULTANT = 'Maria Bogusz'

/** Konsultacja dotyczy wyłącznie modułów 1–5: wektor w 2D, wektor w 3D, iloczyn skalarny, wektorowy i mieszany. */
export const CONSULTED_MODULE_IDS = [1, 2, 3, 4, 5] as const

export function moduleAttribution(moduleId: number): string {
  const author = `Autorka: ${AUTHOR}`
  return (CONSULTED_MODULE_IDS as readonly number[]).includes(moduleId)
    ? `${author} · Konsultacja: ${CONSULTANT}`
    : author
}

export const ATTRIBUTION = `Autorka: ${AUTHOR}. Konsultacja modułów 1–5: ${CONSULTANT}.`

export const ANNOTATION = `Opracowanie powstało przy użyciu narzędzia AI (Grok, xAI) jako pomocy redakcyjnej. Treść merytoryczna, dobór argumentów i odpowiedzialność za dokument spoczywają na autorce.

Zastrzegam prawa, w tym do text and data mining w rozumieniu art. 4 ust. 3 dyrektywy (UE) 2019/790. Nie wyrażam zgody na użycie tego opracowania do trenowania modeli AI innych niż narzędzia, których sama użyłam przy jego powstaniu, ani na tworzenie opracowań pochodnych bez mojej zgody — z wyjątkiem przypadków przewidzianych bezwzględnie obowiązującym prawem.

Niniejsza nota nie stanowi oświadczenia, że dokument podlega obowiązkowi oznaczenia z art. 50 rozporządzenia (UE) 2024/1689.`
