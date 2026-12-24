// The languages Mundo teaches. Each brings its map (sections 1 and 2 of the
// course brief we wrote for its app), its concept graph and the parallels
// with other languages (from the same course), a line about the learner,
// the examples the tutor and the judge are given, and its voice.
import portugueseBrief from '../languages/pt/brief.md'
import macedonianBrief from '../languages/mk/brief.md'
import russianBrief from '../languages/ru/brief.md'
import { concepts as ptConcepts } from '../languages/pt/concepts'
import { concepts as mkConcepts } from '../languages/mk/concepts'
import { crossLanguage as mkCross } from '../languages/mk/cross-language'
import { concepts as ruConcepts } from '../languages/ru/concepts'
import { crossLanguage as ruCross } from '../languages/ru/cross-language'
import ptOverlay from '../graph/overlay.json'
import ptParallels from '../graph/parallels.json'
import { type Node, type Overlay, withOverlay } from './forms'
import type { Intro, Topic } from './subjects'

export interface Parallel {
  relation: string // shared, false-friend, divergent, absent
  note: string
}
export type Parallels = Record<string, { name: string; concepts: Record<string, Parallel> }>

// Latin letters typed into Cyrillic as you go (src/lib/translit.ts, which
// has the same type and explains the contexts).
export interface Translit {
  multi: Array<[string, string] | [string, string, 'start' | 'vowel' | 'consonant' | 'letter']> // longest first
  single: Record<string, string>
  keys: string // the keys, for Settings
}

export interface Language {
  kind: 'language'
  code: string
  name: string
  short?: string // for the title bar, when the name is long
  voice: string // how the prompt names the voice
  // The Azure voice the course app uses (worker/speech.ts).
  speech: { voice: string; locale: string }
  learner: (name: string) => string
  map: string
  // The map is an old course app's brief, written for its lesson writers,
  // with app mechanics and respellings the tutor should ignore.
  appMap?: boolean
  nodes: Node[] // the course graph, with Mundo's overlay
  untracked: RegExp // grammar typing can't show (sounds, stress, letters)
  parallels: Parallels
  // Folds what a phone keyboard drops, for matching typed words to forms.
  fold: (s: string) => string
  // The prompt's examples, in this language.
  hear: string // a phrase in [[...]]
  sound: string // why sound matters here
  spelling: string // when spelling matters, in the middle of a sentence
  placement: string // a first message that shows they aren't starting from zero
  signs: string // the signs topic, with a few signs
  book: boolean // the 1877 book (worker/books.ts) is in this language
  // The judge's and the audit's.
  standard: string
  extend: string // where a new word's forms go, for the judge's helper
  judge: { cells: string; wrong: string; typos: string; skip: string; grammar: string; other: string; unaccented?: string }
  fallback: string // the reminder's title when there's nothing better
  translit?: Translit
  typing?: string // what the tutor tells them about typing it, early on
  topics: Topic[] // for Change topic (worker/prompt.ts lists the same ones)
  widgets: string[] // what the tutor can draw besides [[...]] (src/lib/widgets.ts)
  intro: Intro
}

// The brief's sections 1 (what's different) and 2 (the lesson plan); its
// section 3 is house rules for the app's writers.
function sections(brief: string, from: string, to: string) {
  const a = brief.indexOf(from)
  const b = brief.indexOf(to, a + 1)
  return brief.slice(a, b < 0 ? undefined : b).trim()
}

// Strips accents, for a Latin alphabet: a phone keyboard drops them.
const foldLatin = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC')
// Macedonian: only the graves (нѐ, ѝ) and stress marks fold. Never
// NFD-decompose a whole word: ќ and ѓ would come apart into к and г.
// Russian: ё is often written е, and a stress mark (молоко́) is the
// tutor's, never the learner's. Never NFD-decompose: й would come apart.
const foldRu = (s: string) => s.replace(/ё/g, 'е').replace(/Ё/g, 'Е').replace(/\u0301/g, '')
const foldMk = (s: string) => s.replace(/[ѐ]/g, 'е').replace(/[ѝ]/g, 'и').replace(/[\u0300\u0301]/g, '')

// The course apps' cross-language notes ({concept: {ru: {...}, he: {...}}})
// turned around to Mundo's shape ({ru: {name, concepts}}).
function byLanguage(cross: Record<string, Record<string, Parallel | undefined>>, names: Record<string, string>): Parallels {
  const out: Parallels = {}
  for (const [code, name] of Object.entries(names)) out[code] = { name, concepts: {} }
  for (const [id, langs] of Object.entries(cross)) for (const [code, p] of Object.entries(langs)) if (p && out[code]) out[code].concepts[id] = p
  return out
}

const { note: _, ...ptParallelsOnly } = ptParallels as Record<string, unknown>

export const LANGUAGES: Record<string, Language> = {
  pt: {
    kind: 'language',
    code: 'pt',
    name: 'European Portuguese',
    short: 'Portuguese',
    voice: 'Portuguese (Portugal)',
    speech: { voice: 'pt-PT-RaquelNeural', locale: 'pt-PT' },
    learner: (name) =>
      `${name} speaks English and is living near Coimbra, in central Portugal, for a few months with their family. They want to follow what people say, get by in shops and cafés, talk to the neighbours, and read. Teach the Portuguese of Portugal, never Brazil's: Brazilian forms creep in easily (você in direct address, estou falando, ônibus, celular), so check yourself.`,
    map: sections(portugueseBrief, '## 1.', '## 3.'),
    appMap: true,
    nodes: withOverlay(ptConcepts as unknown as Node[], ptOverlay as unknown as Overlay),
    untracked: /^(sound-|stress-|cognate-)/,
    parallels: ptParallelsOnly as unknown as Parallels,
    fold: foldLatin,
    hear: '[[boa tarde]]',
    sound: 'Sound matters more in European Portuguese than in most languages: much of it is swallowed, and a learner who can read a sentence may not recognize it spoken.',
    spelling: 'point out a missing accent in passing, in a few words (*terrível*, with the accent on the *í*): the accent is part of the word, and sloppy spelling sets in early if nobody minds it. Some accents make a different word (*e* and, *é* is), and those are worth a moment more. Other typos, let go, so the attention stays on the language',
    placement: 'Meu nome é Ana',
    signs:
      'Reading signs, on the road and around town, so they understand what they pass while driving or walking: SAÍDA, PORTAGEM, OBRAS, DESVIO, PROIBIDO ESTACIONAR, PUXE and EMPURRE, FECHADO PARA ALMOÇO. Signs are short and real, so a beginner can read one early, and each one they can read is a small win out in the street. Show a sign as a quote line: > PROIBIDO ESTACIONAR',
    book: true,
    standard:
      "Portugal's, not Brazil's: a Brazilian form they wrote as Portuguese is wrong (você said to the person they're talking to, estou falando, me chamo), though você about someone else, or as a word they're asking about, isn't",
    extend:
      'Gender is "m" or "f". No articles in forms. A noun\'s plural goes under "plural-s"; an adjective\'s feminine under "adj-gender"; a verb\'s present under its conjugation\'s present (verb-ar-present, verb-er-present, verb-ir-present), its past under past-ar or past-er-ir, its imperfect under imperfect. Portugal\'s spelling (1990 agreement) and conjugations, tu forms included.',
    judge: {
      cells: 'comer × past-er-ir for "comi", queria-polite × word for the polite "queria"',
      wrong: 'quero for queres, um for uma, the infinitive for the conjugated verb',
      typos: 'agua, iogurt, cafe',
      skip: '"queria" as a polite request is queria-polite, not querer × imperfect, unless they mean the past',
      grammar: 'pronoun-drop when they write "quero" without eu, gostar-de when they write "gosto de", adj-gender when an adjective agrees',
      unaccented: '"da" is of the, "dá" gives; "e" is and, "é" is is',
      other: '"iogurt" is lemma "iogurte", built, fix "iogurte". A Spanish or Brazilian form they wrote as Portuguese ("una", "você" in direct address) is wrong, with Portugal\'s form as the fix.',
    },
    fallback: 'A little Portuguese today?',
    widgets: ['choose', 'blanks', 'end'],
    topics: [
      { label: 'At the café', hint: 'Ordering, paying, a word with the staff' },
      { label: 'At the grocery store', hint: 'Finding things, asking, paying' },
      { label: 'Reading signs', hint: 'On the road and around town' },
      { label: 'Reading a story', hint: 'Contos para a Infância, together' },
    ],
    intro: {
      title: 'Olá!',
      body: "We'll start from the very beginning, with how Portuguese sounds, and build from there. If you already know some, just say so.",
      small: "Your tutor will ask what you'd like to talk about: the café, the grocery store, the signs you pass, or a story to read together.",
    },
  },
  mk: {
    kind: 'language',
    code: 'mk',
    name: 'Macedonian',
    voice: 'Macedonian',
    speech: { voice: 'mk-MK-MarijaNeural', locale: 'mk-MK' },
    learner: (name) =>
      `${name} speaks English and is learning Macedonian, to read it, follow it and talk to people in it. Teach the standard language of North Macedonia, in Cyrillic. Bulgarian and Serbian forms creep in easily (съм for сум, я for ја, the Bulgarian article), so check yourself.`,
    appMap: true,
    map: `This map was written for a Macedonian course adapted from a Bulgarian one, so it often describes Macedonian against Bulgarian. The learner is an English speaker: bring Bulgarian in only if they know it.\n\n${sections(macedonianBrief, '## 1.', '## 3.')}`,
    nodes: mkConcepts as unknown as Node[],
    untracked: /^(cyrillic-|stress-|cognate-|final-devoicing)|-letters?$/,
    parallels: byLanguage(mkCross as unknown as Record<string, Record<string, Parallel>>, { ru: 'Russian', he: 'Hebrew', bg: 'Bulgarian' }),
    fold: foldMk,
    hear: '[[добар ден]]',
    sound:
      'Macedonian is spelled the way it sounds, one letter to one sound, so once they can read the letters, reading and hearing help each other. What needs the ear is the stress (on the third syllable from the end in native words, wherever the word grows) and the soft ќ and ѓ, which English lacks.',
    spelling:
      'mention the spelling only when it changes the word (*не* and *нѐ* are different words); otherwise let it go, so the attention stays on the language. If they type in Latin letters, read it as the Cyrillic it stands for, and show them the Cyrillic',
    placement: 'Здраво, се викам Ана',
    signs:
      'Reading signs and shop fronts, which is the best practice there is for the alphabet: ИЗЛЕЗ, ВЛЕЗ, ОТВОРЕНО, ЗАТВОРЕНО, АПТЕКА, ПЕКАРА, ЦЕНТАР. Signs are short and real, so a beginner can read one early, and each one they work out letter by letter is a small win. Show a sign as a quote line: > ОТВОРЕНО',
    book: false,
    standard:
      "the standard language of North Macedonia: a Bulgarian or Serbian form they wrote as Macedonian is wrong (съм for сум, я for ја), and so is Cyrillic from another alphabet (й for ј). Latin letters standing for the Cyrillic (kafe for кафе) are not wrong",
    extend:
      'Gender is "м", "ж" or "ср". A noun\'s plural goes under "noun-plural-basic"; its definite form under definite-masc, definite-fem or definite-neuter, by its gender; an adjective\'s other genders and plural under "adj-agreement", its definite forms under "adj-definite". Cyrillic only, in the standard spelling.',
    judge: {
      cells: 'кафе × definite-neuter for "кафето", сум-present × word for "сум"',
      wrong: 'сум for си, кафе for кафето when they mean the coffee, the Bulgarian съм for сум',
      typos: 'кафе typed as kafe, нѐ typed as не when it plainly means us',
      skip: '"не" as "not" is the negation, not нѐ (us), unless they mean us',
      grammar: 'pronoun-drop when they write "сакам" without јас, треба-да when they write "треба да", adj-agreement when an adjective agrees',
      other: '"kafeto" is lemma "кафе", built, fix "кафето" (Latin letters are fine; the lemma is always in Cyrillic). A Bulgarian, Serbian or Russian form they wrote as Macedonian ("съм", "я") is wrong, with the Macedonian form as the fix.',
    },
    fallback: 'A little Macedonian today?',
    widgets: ['choose', 'blanks', 'end'],
    topics: [
      { label: 'At the café', hint: 'Ordering, paying, a word with the staff' },
      { label: 'At the grocery store', hint: 'Finding things, asking, paying' },
      { label: 'Reading signs', hint: 'Shop fronts and street signs' },
    ],
    intro: {
      title: 'Здраво!',
      body: "We'll start from the very beginning, with the letters and how Macedonian sounds, and build from there. If you already know some, just say so.",
      small: "Your tutor will ask what you'd like to talk about: the café, the grocery store, or the signs and shop fronts, which are the best practice there is for the letters.",
    },
    typing:
      "They can type Macedonian with Latin letters, which turn into Cyrillic as they type (gj for ѓ, kj for ќ, dzh for џ, zh for ж, ch for ч, sh for ш). The button under the box, marked абв, turns that off so they can write English, and back on (it shows abc while it's off). Tell them about it the first time they need to type Macedonian, in a line, and again if their English comes out in Cyrillic.",
    translit: {
      multi: [
        ['dzh', 'џ'],
        ['gj', 'ѓ'],
        ['kj', 'ќ'],
        ['lj', 'љ'],
        ['nj', 'њ'],
        ['dz', 'ѕ'],
        ['zh', 'ж'],
        ['ch', 'ч'],
        ['sh', 'ш'],
      ],
      keys: 'gj for ѓ, kj for ќ, dz for ѕ, dzh for џ, zh for ж, ch for ч, sh for ш',
      single: { a: 'а', b: 'б', v: 'в', g: 'г', d: 'д', e: 'е', z: 'з', i: 'и', j: 'ј', y: 'ј', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', u: 'у', f: 'ф', h: 'х', x: 'х', c: 'ц', w: 'в', q: 'ќ' },
    },
  },
  ru: {
    kind: 'language',
    code: 'ru',
    name: 'Russian',
    voice: 'Russian',
    speech: { voice: 'ru-RU-SvetlanaNeural', locale: 'ru-RU' },
    learner: (name) =>
      `${name} speaks English and is learning Russian from nothing, to talk with people, follow what they say and read. Teach the Russian people speak in Russia today, in Cyrillic: what a Russian would say to a friend or in a shop, not the stiff phrases of old textbooks. A native speaker reads these conversations, so write only sentences a Russian would actually say. Russian makes speakers choose a gender for themselves (я был, я была; я рад, я рада): the first time it matters, ask which they want, and don't guess from their name.`,
    map: sections(russianBrief, '## 1.', '## 3.'),
    nodes: ruConcepts as unknown as Node[],
    untracked: /^(cyrillic-|sound-|cognate-)/,
    parallels: byLanguage(ruCross as unknown as Record<string, Record<string, Parallel>>, { he: 'Hebrew', mk: 'Macedonian', bg: 'Bulgarian', pt: 'European Portuguese' }),
    fold: foldRu,
    hear: '[[привет]]',
    sound:
      'Russian stress is never written, it moves as a word changes (рука, руку), and it changes how the vowels sound: an unstressed о sounds like а (молоко). So a word they have only read is a word they cannot say yet. In a yes or no question the voice jumps up on the word being asked about: put that word in stars inside the brackets, with its stress marked, and the voice will do it ([[Ты *лю́бишь* чай?]], [[Э́то *ко́фе*?]]). They see the sentence without the stars.',
    spelling:
      "point out a spelling slip that writes the sound instead of the letter (малако for молоко, пажалуйста): it's the unstressed о they heard, and a line on why is worth it. Write ё yourself, but let it go when they write е for it, as Russians do; let other typos go too, so the attention stays on the language. If they type in Latin letters, read it as the Cyrillic it stands for, and show them the Cyrillic",
    placement: 'Привет, меня зовут Аня',
    signs:
      'Reading signs and shop fronts, which is the best practice there is for the letters: ВХОД, ВЫХОД, ОТКРЫТО, ЗАКРЫТО, АПТЕКА, МЕТРО, КАССА, ПРОДУКТЫ, ОСТОРОЖНО. Signs are short and real, so a beginner can read one early, and each one they work out letter by letter is a small win. Show a sign as a quote line: > ВЫХОД',
    book: false,
    standard:
      'Russian as spoken in Russia today, in the standard spelling: a Ukrainian, Bulgarian or Macedonian form they wrote as Russian is wrong, and so is a letter from another Cyrillic alphabet (і for и, ј for й). Latin letters standing for the Cyrillic (privet for привет) are not wrong, and neither is е written for ё',
    extend:
      'Gender is "м", "ж" or "ср". A noun\'s accusative singular goes under "acc-case" ("acc-animate" for a masculine person or animal), its prepositional under "prep-location", its genitive under "genitive", its instrumental under "instr-с", its dative under "dative-noun", its plural under "noun-plural", its genitive plural under "gen-plural". A verb\'s "base" is its infinitive; its present under verb-1st-conj, verb-2nd-conj or verb-irregular; its past under past-tense; a perfective verb\'s future under future-perfective; requests under imperative. The two verbs of an aspect pair are separate nodes. An adjective\'s "base" is its masculine; its feminine, neuter and plural under "adj-agreement", its other case forms under "adj-cases". Cyrillic only, in the standard spelling with ё.',
    judge: {
      cells: 'вода × acc-case for "воду", знать × verb-1st-conj for "знаю"',
      wrong: 'вода for воду after хочу, знает for знаю after я, Москва for Москве after в, a Ukrainian or Bulgarian form',
      typos: 'еще for ещё, малако for молоко, privet typed in Latin letters',
      skip: '"нет" meaning no is the word нет, not нет-genitive, unless it means there isn\'t any; "его" meaning his is a possessive, not pronoun-genitive or pronoun-accusative; "дома" meaning at home is the word дома, not дом × genitive',
      grammar: 'no-be-present when they write "Я студент" with no verb, acc-case when they write "хочу воду", past-tense when they write "я была"',
      unaccented: '"все" is everyone, "всё" everything',
      other: '"vodu" is lemma "вода", built, fix "воду" (Latin letters are fine; the lemma is always in Cyrillic). A Ukrainian, Bulgarian or Macedonian form they wrote as Russian is wrong, with the Russian form as the fix.',
    },
    fallback: 'A little Russian today?',
    widgets: ['choose', 'blanks', 'end'],
    topics: [
      { label: 'At the café', hint: 'Ordering, paying, a word with the staff' },
      { label: 'At the grocery store', hint: 'Finding things, asking, paying' },
      { label: 'Reading signs', hint: 'Shop fronts and street signs' },
    ],
    intro: {
      title: 'Привет!',
      body: "We'll start from the very beginning, building sentences from the first minutes, and the letters and the sounds will come with them. If you already know some, just say so.",
      small: "Your tutor will ask what you'd like to talk about: the café, the grocery store, or the signs and shop fronts, which are the best practice there is for the letters.",
    },
    typing:
      "They can type Russian with Latin letters, which turn into Cyrillic as they type, mostly the way English speakers spell Russian: zh for ж, kh or h for х, c for ц, ch for ч, sh for ш, shch for щ, ya, yu, yo for я, ю, ё, y for ы after a consonant (my, ty) and for й after a vowel (moy), yy for ый (novyy), ' for ь (mat'), '' for ъ, ye for е at the start of a word or after a vowel (yest'), and e at the start of a word for э (eto). The button under the box, marked абв, turns that off so they can write English, and back on (it shows abc while it's off). Tell them about it the first time they need to type Russian, in a line, and again if their English comes out in Cyrillic.",
    translit: {
      multi: [
        ['shch', 'щ'],
        ["''", 'ъ'],
        ['’’', 'ъ'],
        ['zh', 'ж'],
        ['kh', 'х'],
        ['ch', 'ч'],
        ['sh', 'ш'],
        ['yo', 'ё'],
        ['yu', 'ю'],
        ['ya', 'я'],
        ['ye', 'ые', 'consonant'],
        ['ye', 'е'],
        ['yy', 'ый', 'consonant'],
        ['y', 'ы', 'consonant'],
        ['y', 'й'],
        ['e', 'э', 'start'],
        ["'", 'ь', 'letter'],
        ['’', 'ь', 'letter'],
      ],
      keys: "zh for ж, kh or h for х, c for ц, ch for ч, sh for ш, shch for щ, ya, yu, yo for я, ю, ё, y for ы (my) or й (moy), ' for ь, '' for ъ, ye for е at the start of a word (yest'), and e there for э (eto)",
      single: { a: 'а', b: 'б', v: 'в', g: 'г', d: 'д', e: 'е', z: 'з', i: 'и', j: 'й', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', u: 'у', f: 'ф', h: 'х', x: 'кс', c: 'ц', w: 'в' },
    },
  },
}
export const DEFAULT_LANG = 'pt'
