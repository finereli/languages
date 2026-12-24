// A Russian yes or no question. The words are the same as the statement's,
// and only the voice asks: it jumps on the stressed syllable of the word
// being asked about, then drops (Это ко́фе? is high on ко, low on фе). So
// the end goes up only when the stress is there (Это кафе́?). Azure's
// Russian voices barely do it (December 2026: Это кофе? fell from 208 to
// 143 Hz on ко, where a Russian goes up), so we draw the jump ourselves.
//
// The tutor puts the word in stars, with its stress marked: [[Ты *лю́бишь*
// чай?]]. Without stars we take есть, можно and the like, or the last word.
// A question with где or что falls, as the voice already says it, and so
// does anything whose stress we can't tell: those stay plain.

const VOWEL = /[аеёиоуыэюя]/i
const MARK = /\u0301/g
const WH = /^(что|кто|где|куда|откуда|когда|как|какой|какая|какое|какие|почему|зачем|сколько|чей|чья|чьё|чьи|кого|кому|чего|чему|чем|кем|который|которая|которое|которые)$/i
const ASKED = /^(есть|можно|надо|нужно|нравится|нравятся)$/i
const WORD = /[\p{L}\u0301-]+/gu

const xml = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!)
const plain = (s: string) => xml(s.replace(MARK, '').replace(/\*/g, ''))

type Points = Array<[number, number]> // percent of the way through, percent of the pitch
const drawn = (points: Points, text: string) => `<prosody contour="${points.map(([x, y]) => `(${x}%,${y < 0 ? '' : '+'}${y}%)`).join(' ')}">${text}</prosody>`

// Where in the question the asked word is: [start, end).
function asked(q: string): [number, number] | null {
  const star = /\*([^*]+)\*/.exec(q)
  if (star) return [star.index, star.index + star[0].length]
  const words = [...q.matchAll(WORD)].map((m) => ({ w: m[0].replace(MARK, ''), at: [m.index, m.index + m[0].length] as [number, number] }))
  if (!words.length || words[0].w.toLowerCase() === 'а' || words.some(({ w }) => WH.test(w))) return null
  return (words.find(({ w }) => ASKED.test(w)) ?? words[words.length - 1]).at
}

// The jump, by where the stress falls. Azure runs a little behind the
// points on a short stretch, so these were set by measuring the pitch.
function jump(word: string, first: boolean, ends: boolean): Points | null {
  const letters = word.replace(MARK, '')
  const vowels = [...letters].flatMap((c, i) => (VOWEL.test(c) ? [i] : []))
  const mark = word.indexOf('\u0301') - 1
  const at = mark >= 0 ? mark : vowels.length === 1 ? vowels[0] : letters.search(/ё/i)
  if (at < 0) return null
  // Stress on the very end (кафе́): it goes up and stays up.
  if (ends && at === letters.length - 1) return [[0, 0], [45, 0], [60, 60], [100, 80]]
  // A short word mid-sentence (есть) is over before a curve can show.
  if (vowels.length === 1 && !ends) return [[0, first ? 25 : 50], [100, first ? 25 : 50]]
  const top = first ? 45 : 50 // the start of a sentence is already high
  // At the end of the question Azure runs about a quarter of the word behind.
  if (ends) {
    const from = Math.max(Math.round((100 * at) / letters.length) - 25, 0)
    const to = Math.max(Math.round((100 * (at + 1)) / letters.length) - 25, from + 8)
    const points: Points = [[from, top], [to, top + 10], [to + 15, 0], [100, -15]]
    return from >= 12 ? [[0, 0], [from - 10, 0], ...points] : from > 0 ? [[0, 0], ...points] : points
  }
  // Mid-sentence, three points: with more, Azure often drops them all.
  // It still does now and then, and then the voice is just the plain one.
  return [[0, 0], [Math.min(Math.round((100 * at) / letters.length) + 15, 90), top], [100, -10]]
}

function question(q: string): string {
  const at = asked(q)
  if (!at) return plain(q)
  const word = q.slice(...at).replace(/\*/g, '')
  const after = q.slice(at[1])
  const ends = !/\p{L}/u.test(after)
  const points = jump(word, !/\p{L}/u.test(q.slice(0, at[0])), ends)
  if (!points) return plain(q)
  // The question mark stays with the word when nothing else follows, and
  // whatever does follow stays low.
  if (ends) return plain(q.slice(0, at[0])) + drawn(points, plain(word + after))
  return plain(q.slice(0, at[0])) + drawn(points, plain(word)) + drawn([[0, 0], [60, 0], [100, -25]], plain(after))
}

// The text as SSML, each question with its jump.
export const askInRussian = (text: string) => (text.match(/[^.!?]+[.!?]*\s*/g) ?? [text]).map((s) => (s.includes('?') ? question(s) : plain(s))).join('')
