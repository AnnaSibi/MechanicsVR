export type ExamAnswer = {
  index: number
  id: string
  title: string
  prompt: string
  ok: boolean
  expected?: string
  chosen?: string
  note?: string
}
