export const PERMUTATIONS = [
  { id: 'abc', label: '(a×b)·c', even: true },
  { id: 'bca', label: '(b×c)·a', even: true },
  { id: 'cab', label: '(c×a)·b', even: true },
  { id: 'acb', label: '(a×c)·b', even: false },
  { id: 'cba', label: '(c×b)·a', even: false },
  { id: 'bac', label: '(b×a)·c', even: false },
] as const

export type PermutationId = (typeof PERMUTATIONS)[number]['id']

export function permuteTriple<T>(perm: string, a: T, b: T, c: T): { u: T; v: T; w: T; label: string } {
  switch (perm) {
    case 'bca':
      return { u: b, v: c, w: a, label: '(b×c)·a' }
    case 'cab':
      return { u: c, v: a, w: b, label: '(c×a)·b' }
    case 'acb':
      return { u: a, v: c, w: b, label: '(a×c)·b' }
    case 'cba':
      return { u: c, v: b, w: a, label: '(c×b)·a' }
    case 'bac':
      return { u: b, v: a, w: c, label: '(b×a)·c' }
    default:
      return { u: a, v: b, w: c, label: '(a×b)·c' }
  }
}
