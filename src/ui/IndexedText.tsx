import { splitSubscripts } from '../lab/subIndex'

/** Podkreślenie przed literą rysuje ją jako indeks dolny. */
export function IndexedText({ text }: { text: string }) {
  const runs = splitSubscripts(text)
  return (
    <>
      {runs.map((run, index) =>
        run.sub ? (
          <sub key={index} className="text-[0.72em]">
            {run.text}
          </sub>
        ) : (
          <span key={index}>{run.text}</span>
        ),
      )}
    </>
  )
}
