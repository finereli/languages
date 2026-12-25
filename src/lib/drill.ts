// The drill (Drill.svelte): a minute of quick questions the tutor starts from
// the lesson, {{drill: 17 × 14 | 13 × 18}}. The app works out the answers
// itself, since a model can get a product wrong, and times each one. What
// happened goes back to the tutor as the same marker, filled in:
// {{drill: 17 × 14: 238, right, 2.1 s | 13 × 18: 224, wrong, 5.0 s; again: 234, right, 3.2 s}}

export interface Question {
  ask: string // "17 × 14"
  answer: string // "238"
}

// One try at a question. No answer means they didn't know it; no time means
// they left the app in the middle, so the clock says nothing.
export interface Try {
  said: string | null
  right: boolean
  seconds: number | null
}

// Products of whole numbers, for now. A question is read however the tutor
// writes its times sign, and an answer it added is left out.
export function questions(body: string): Question[] {
  const out: Question[] = []
  for (const raw of body.split('|')) {
    const m = raw.replace(/\\times/g, '×').replace(/\\[()]/g, '').match(/^\s*(\d{1,4})\s*[×x*·]\s*(\d{1,4})\s*(?:=.*)?$/i)
    if (!m) continue
    const ask = `${Number(m[1])} × ${Number(m[2])}`
    if (!out.some((q) => q.ask === ask)) out.push({ ask, answer: String(Number(m[1]) * Number(m[2])) })
  }
  return out
}

const written = (t: Try) =>
  [t.said ?? "didn't know", ...(t.said === null ? [] : [t.right ? 'right' : 'wrong']), t.seconds === null ? 'not timed' : `${t.seconds.toFixed(1)} s`].join(', ')

// The message to the tutor. A question they stopped before has no tries.
export function results(asked: Question[], tries: Map<string, Try[]>): string {
  const lines = asked.map((q) => {
    const t = tries.get(q.ask) ?? []
    return `${q.ask}: ${t.length ? t.map(written).join('; again: ') : 'not reached'}`
  })
  return `{{drill: ${lines.join(' | ')}}}`
}

// The drills in a message, without their braces.
export const answered = (text: string) => [...text.matchAll(/^\{\{\s*drill:\s*([^}]*)\}\}\s*$/gm)].map((m) => m[1])

// Their bubble, from the message.
export interface Line {
  ask: string
  answer: string
  state: 'right' | 'wrong' | 'unknown' | 'left'
  said: string // what they answered, when it was wrong
  time: string
}
export function lines(body: string): Line[] {
  return body.split('|').flatMap((raw): Line[] => {
    const i = raw.indexOf(':')
    const [q] = questions(raw.slice(0, i))
    if (i < 0 || !q) return []
    const first = raw.slice(i + 1).split(';')[0].trim()
    const state = first === 'not reached' ? 'left' : first.startsWith("didn't know") ? 'unknown' : /, right\b/.test(first) ? 'right' : 'wrong'
    return [{ ...q, state, said: state === 'wrong' ? first.split(',')[0] : '', time: first.match(/[\d.]+ s$/)?.[0] ?? '' }]
  })
}
