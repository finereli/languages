// Writes the record (worker/record.ts) for lessons that happened before the
// tutor kept one: a model reads a day of a conversation at a time and logs
// ideas the way the tutor would have. Prints the rows, or SQL to insert.
//
//   npx wrangler d1 execute mundo-db --remote --json --command "SELECT user_sub AS sub, lang, seq, role, content, created_at, tz FROM messages ORDER BY user_sub, lang, seq" > messages.json
//   npx esbuild scripts/replay/record.mts --bundle --platform=node --format=esm --outfile=/tmp/record.mjs --loader:.md=text --external:cloudflare:email
//   OR_KEY=... node /tmp/record.mjs messages.json out.json [model] [lang] [from day]
//
// Days already in out.json are skipped, so run it again to finish.
// messages.json and out.json have people's conversations: never commit them.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { COURSES } from '../../worker/courses'
import { LOG, parseEntries, localDay } from '../../worker/record'

const [file, outFile, model = 'anthropic/claude-sonnet-5.6', only = '', from = ''] = process.argv.slice(2)
type Msg = { sub: string; lang: string; seq: number; role: string; content: string; created_at: number; tz: string | null }
const msgs = JSON.parse(readFileSync(file, 'utf8'))[0].results as Msg[]
const groups = new Map<string, Msg[]>()
for (const m of msgs) {
  const day = localDay(m.created_at, m.tz ?? 'UTC')
  if ((only && m.lang !== only) || day < from) continue
  const k = `${m.sub}\t${m.lang}\t${day}`
  groups.set(k, [...(groups.get(k) ?? []), m])
}
const what = LOG.function.parameters as { properties: { entries: { items: { properties: { what: { description: string } } } } } }
const rows: Array<Record<string, unknown>> = existsSync(outFile) ? JSON.parse(readFileSync(outFile, 'utf8')) : []
const done = new Set(rows.map((r) => `${r.user_sub}\t${r.lang}\t${r.day}`))
let cost = 0
const work = [...groups].filter(([k]) => !done.has(k))
// OpenRouter sets aside max_tokens' worth of credit for each call in
// flight, so many at once can run into a key's limit.
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let g = work.shift(); g; g = work.shift()) {
      const [key, list] = g
      const [sub, lang, day] = key.split('\t')
      const c = COURSES[lang]
      const system = `You're a tutor of ${c.name}, going back over a day of your own lessons with a learner to write up your record of them, which you'll plan from in the weeks ahead: which ideas they've met, which they understand, which they can use, and what got in the way. You weren't keeping one that day.\n\nEach entry is about one idea after one of their messages. ${what.properties.entries.items.properties.what.description} A note says what a count can't, in a line, when there is something: what confused them, what they said about it, how they worked it out. Keep close to what's there: write down what a message shows, and leave out what it only might. The map shows the size of an idea here; one that isn't on it can go in under an id of your own, in the same style.\n\nTHE MAP:\n\n${c.map}\n\nReply with JSON only: [{"message": 12, "idea": "id", "what": "met", "note": "only when there is something to say"}]`
      const user = list.map((m) => `[${m.role === 'user' ? `message ${m.seq}, learner` : 'you'}] ${m.content}`).join('\n\n')
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.OR_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, max_tokens: 8000, reasoning: { effort: 'low' }, usage: { include: true }, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }),
      })
      const d = (await res.json()) as { choices?: Array<{ message?: { content?: string } }>; usage?: { cost?: number }; error?: { message?: string } }
      cost += d.usage?.cost ?? 0
      const text = d.choices?.[0]?.message?.content ?? ''
      let raw: Array<{ message: number }>
      try {
        raw = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1))
      } catch {
        console.error('failed', lang, day, d.error?.message ?? text.slice(0, 200))
        continue
      }
      const at = new Map(list.map((m) => [m.seq, m.created_at]))
      for (const r of raw) {
        const [e] = parseEntries([r])
        if (e && at.has(Number(r.message))) rows.push({ user_sub: sub, lang, seq: Number(r.message), ...e, day, created_at: at.get(Number(r.message)) })
      }
      console.log(lang, day, raw.length)
    }
  })
)
rows.sort((a, b) => Number(a.created_at) - Number(b.created_at))
writeFileSync(outFile, JSON.stringify(rows, null, 1))
const q = (v: unknown) => (v == null ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`)
writeFileSync(outFile.replace(/\.json$/, '.sql'), rows.map((r) => `INSERT INTO record (user_sub, lang, seq, idea, what, note, day, created_at) VALUES (${[r.user_sub, r.lang, r.seq, r.idea, r.what, r.note, r.day, r.created_at].map(q).join(', ')});`).join('\n') + '\n')
console.log(rows.length, 'entries, $' + cost.toFixed(3))
