// Latin letters typed into Cyrillic as you go, for languages with a
// translit spec (worker/languages.ts). Ported from the course kit's
// kit/src/app/check.ts: a run of Latin letters converts as soon as it
// can't grow into a longer pattern (g might become gj, so it waits), and
// everything converts on send.
//
// A pattern can depend on the letter before it, for Russian, where y is ы
// after a consonant (my, ty) and й after a vowel (moy), and an e at the
// start of a word is э (eto):
// - start: nothing, or something that isn't a letter, comes before it
// - vowel: not after a consonant (the start of a word, a vowel, ь or ъ)
// - consonant: after a consonant
// - letter: after any letter (an apostrophe is ь only inside a word)
export type Context = 'start' | 'vowel' | 'consonant' | 'letter'

export interface Translit {
  multi: Array<[string, string] | [string, string, Context]> // longest first
  single: Record<string, string>
  keys?: string // the keys, for Settings
}

const LETTER = /\p{L}/u
const CONSONANT = /[бвгджзклмнпрстфхцчшщѓќљњџѕј]/i

function fits(ctx: Context | undefined, prev: string) {
  if (!ctx) return true
  const letter = LETTER.test(prev)
  if (ctx === 'start') return !letter
  if (ctx === 'letter') return letter
  const consonant = CONSONANT.test(prev)
  return ctx === 'consonant' ? consonant : !consonant
}

export function translit(spec: Translit) {
  const pending = new Set<string>()
  for (const [pat] of spec.multi) for (let i = 1; i < pat.length; i++) pending.add(pat.slice(0, i))
  // The characters a run can hold: Latin letters, and whatever else the
  // spec turns into a letter (an apostrophe for ь).
  const extra = [...new Set([...spec.multi.map(([p]) => p), ...Object.keys(spec.single)].join(''))].filter((c) => !/[a-z]/i.test(c))
  const runs = new RegExp(`[a-zA-Z${extra.map((c) => c.replace(/[\\\]^-]/g, '\\$&')).join('')}]+`, 'g')
  const matchCase = (out: string, src: string) => (src === src.toUpperCase() && /[a-z]/i.test(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out)
  function run(s: string, final: boolean, before: string) {
    let out = ''
    let i = 0
    while (i < s.length) {
      const low = s.slice(i).toLowerCase()
      // The end of what they've typed may still grow into a longer pattern.
      if (!final && pending.has(low)) {
        out += s.slice(i)
        break
      }
      const prev = out ? out[out.length - 1] : before
      const multi = spec.multi.find(([p, , ctx]) => low.startsWith(p) && fits(ctx, prev))
      if (multi) {
        out += matchCase(multi[1], s[i])
        i += multi[0].length
        continue
      }
      const one = spec.single[s[i].toLowerCase()]
      out += one ? matchCase(one, s[i]) : s[i]
      i++
    }
    return out
  }
  return {
    // While typing: the run at the end may still be growing.
    live: (v: string) => v.replace(runs, (r, at: number) => run(r, at + r.length !== v.length, v[at - 1] ?? '')),
    final: (v: string) => v.replace(runs, (r, at: number) => run(r, true, v[at - 1] ?? '')),
  }
}
