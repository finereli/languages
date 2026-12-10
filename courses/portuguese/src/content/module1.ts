import type { Module } from "@kit/content/types";

// Module 1 teaches the sounds of European Portuguese, one per step, as slowly
// as we can: the learner hears a word first, the note names one thing about
// it, and two or more exercises practise it before anything new arrives.
// Each note starts from what an English speaker expects (a word that looks
// Spanish or Italian) and then plays what Portugal says. It is exempt from
// vocabulary gating (see src/language.ts): its words are sound samples.
//
// We don't write pronunciations. [[word]] shows the word in green, and the
// learner taps it to hear it; the voice carries the sound, and the note says
// what to listen for. npm test still reads each word's IPA from Wiktionary
// (src/pronunciation.ts) and fails when a lesson shows a word with a sound
// no note has introduced yet (see scripts/checks.mjs).
export const module1: Module = {
  id: "m1",
  title: "1. Hearing Portuguese",
  blurb:
    "Portuguese words often look like Spanish or Italian ones, but in Portuguese we say them differently. Nine short lessons, one sound at a time, so you can read a word aloud and recognize it when you hear it.",
  lessons: [
    {
      id: "m1l1",
      title: "The *a* at the end",
      subtitle: "Casa doesn't end the way it looks",
      items: [
        {
          type: "note",
          title: "Your ears first",
          body:
            "Portuguese words often look like Spanish or Italian ones, but in Portuguese we say them differently. That's what makes it hard to follow at first.\n\nSo we'll start by listening. Each lesson takes one sound: we listen to it, give it a name, and practise until you can pick it out. Tap Play as often as you like, and use Slow when you need it.",
        },
        {
          type: "note",
          title: "Casa",
          body:
            "**casa** means *house*. It's the same word in Spanish and Italian, so you'd probably expect it to end in a full *ah*.\n\nLet's play it and listen to the last *a*.",
          speak: ["casa"],
        },
        {
          type: "listen",
          answer: "casa",
          hint: "House. Four letters.",
          after: "Casa: house. Did the last *a* sound like the first one?",
        },
        {
          type: "note",
          title: "Two *a*'s",
          body:
            "In English we'd say both *a*'s the same way. In Portuguese we don't: the first *a* in **casa** is a full *ah*, as in *father*, and the last one is short and dull, like the *a* in *about*.\n\nSame letter, two sounds.",
          introduces: ["sound-reduced-a"],
          speak: ["casa"],
        },
        {
          type: "choice",
          prompt: "In **casa**, which a is the short one?",
          options: ["the first *a*", "the last *a*"],
          correct: 1,
          after: "The last one. The first *a* is full, the last one is short.",
          speak: "casa",
          reviews: ["sound-reduced-a"],
        },
        {
          type: "note",
          title: "Tap to hear",
          body:
            "When a word in a note is green, we can tap it to hear it: [[casa]].\n\nYou'll also hear a *z*. In this word we say the *s* as *z*, and we'll come back to that in a later lesson.",
          speak: ["casa"],
        },
        {
          type: "choice",
          prompt: "**batata** means *potato*. Let's listen. Which a is the full one?",
          options: ["the first", "the second", "the third"],
          correct: 1,
          after: "The second: [[batata]]. That's the loud syllable, and the *a*'s on either side of it are short.",
          speak: "batata",
          reviews: ["sound-reduced-a"],
        },
        {
          type: "listen",
          answer: "batata",
          hint: "Potato. Three *a*'s, and only one of them is full.",
          after: "Batata: potato.",
          reviews: ["sound-reduced-a"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **house**.",
          answer: "casa",
          after: "Casa. You write two *a*'s, and you hear one full and one short.",
          reviews: ["sound-reduced-a"],
        },
        {
          type: "note",
          title: "At the end of a word",
          body:
            "At the end of a word we nearly always say the short *a*. Listen to [[mapa]] (*map*) and [[vaca]] (*cow*).",
          speak: ["mapa", "vaca"],
          reviews: ["sound-reduced-a"],
        },
        {
          type: "listen",
          answer: "mapa",
          hint: "Map. The end is short, and we write an *a*.",
          after: "Mapa: map.",
          reviews: ["sound-reduced-a"],
        },
        {
          type: "listen",
          answer: "vaca",
          hint: "Cow.",
          after: "Vaca: cow.",
          reviews: ["sound-reduced-a"],
        },
        {
          type: "note",
          title: "Which *a* is which?",
          body:
            "So we have two *a*'s, full and short, and we write both the same way. To tell them apart, we look at which syllable is loud: the *a* in the loud syllable stays full, and the others go short.\n\nIn the next lesson we'll see how to find the loud syllable just by reading.",
        },
      ],
    },
    {
      id: "m1l2",
      title: "Which syllable is loud",
      subtitle: "You can see it in the spelling",
      items: [
        {
          type: "note",
          title: "Look at the end",
          body:
            "Every Portuguese word has one loud syllable, and we can find it by looking at how the word ends.\n\nIf it ends in a plain *a*, *e* or *o*, with no mark over it, we make the second-to-last syllable loud: [[casa]], [[batata]].",
          introduces: ["stress-rule"],
          speak: ["casa", "batata"],
        },
        {
          type: "choice",
          prompt: "Which syllable is loud in **vaca**?",
          options: ["the first", "the last"],
          correct: 0,
          after: "The first: [[vaca]]. It ends in a plain *a*, so the loud syllable is the second-to-last, which here is the first.",
          speak: "vaca",
          reviews: ["stress-rule"],
        },
        {
          type: "choice",
          prompt: "And in **batata**?",
          options: ["the first", "the second", "the last"],
          correct: 1,
          after: "The second, which is the second-to-last: [[batata]].",
          speak: "batata",
          reviews: ["stress-rule"],
        },
        {
          type: "listen",
          answer: "casa",
          hint: "House.",
          after: "Casa: loud on the first syllable.",
          reviews: ["stress-rule"],
        },
        {
          type: "note",
          title: "An *i* or a *u* at the end",
          body:
            "When a word ends in an *i* or a *u*, we make the last syllable loud. Listen to [[aqui]] (*here*) and [[ali]] (*there*).\n\nMost words that end in a consonant are loud at the end too. We'll hear them in the lessons on those consonants.",
          introduces: ["stress-last"],
          speak: ["aqui", "ali"],
        },
        {
          type: "choice",
          prompt: "Which syllable is loud in **ali**?",
          options: ["the first", "the last"],
          correct: 1,
          after: "The last: [[ali]]. It ends in *i*.",
          speak: "ali",
          reviews: ["stress-last"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **here**.",
          answer: "aqui",
          hint: "It ends in *i*, so it's loud at the end.",
          after: "Aqui: [[aqui]]. The last syllable is loud, so the *a* before it is the short one.",
          reviews: ["stress-last", "sound-reduced-a"],
        },
        {
          type: "note",
          title: "Accent marks",
          body:
            "Some words don't follow these rules, and we mark them with an accent. The loud syllable is wherever the mark is.\n\nListen to [[café]] and [[música]].",
          introduces: ["stress-accent"],
          speak: ["café", "música"],
        },
        {
          type: "choice",
          prompt: "Where's the loud syllable in **música**?",
          options: ["the first, mú", "the second, si", "the third, ca"],
          correct: 0,
          after: "The first: [[música]]. The mark over the *u* decides.",
          speak: "música",
          reviews: ["stress-accent"],
        },
        {
          type: "choice",
          prompt: "And in **táxi**?",
          options: ["the first", "the last"],
          correct: 0,
          after: "The first: [[táxi]]. A word ending in *i* would be loud at the end, but the mark moves it.",
          speak: "táxi",
          reviews: ["stress-accent"],
        },
        {
          type: "listen",
          answer: "café",
          hint: "Coffee. It's loud at the end, so it needs a mark.",
          after: "Café: coffee, and the place you drink it.",
          reviews: ["stress-accent"],
        },
        {
          type: "note",
          title: "Why it matters",
          body:
            "Now you can find the loud syllable in any word you read. We'll need that in the next lessons, because the vowels in the quiet syllables are the ones we barely say.",
        },
      ],
    },
    {
      id: "m1l2b",
      title: "A tight *o* and *e*",
      subtitle: "They don't slide the way English does",
      items: [
        {
          type: "note",
          title: "A tight *o*",
          body:
            "In English, *oh* slides. Say *go* slowly and you'll feel your lips start open and close in toward *oo* at the end.\n\nIn Portuguese we don't slide. We round our lips from the start and hold them still, so to English ears our *o* can sound close to *oo*. Listen to [[sopa]] (*soup*) and [[boa]] (*good*).",
          introduces: ["sound-closed-o"],
          speak: ["sopa", "boa"],
        },
        {
          type: "listen",
          answer: "sopa",
          hint: "Soup. It may sound close to *oo*, but we write an *o*.",
          after: "Sopa: soup.",
          reviews: ["sound-closed-o"],
        },
        {
          type: "listen",
          answer: "boa",
          hint: "Good. A tight *o*, then the short *a*.",
          after: "Boa: good.",
          reviews: ["sound-closed-o"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **soup**.",
          answer: "sopa",
          reviews: ["sound-closed-o"],
        },
        {
          type: "note",
          title: "A tight *e*",
          body:
            "English *ay* slides too. Say *day* slowly and it ends close to *ee*.\n\nWe hold our *e* still and stop before the slide. Listen to [[mesa]] (*table*). The *s* sounds like *z* here, as it did in **casa**; we'll get to why soon.",
          introduces: ["sound-closed-e"],
          speak: ["mesa"],
        },
        {
          type: "listen",
          answer: "mesa",
          hint: "Table.",
          after: "Mesa: table.",
          reviews: ["sound-closed-e"],
        },
        {
          type: "choice",
          prompt: "Does the *e* in **mesa** slide, like the *ay* in *day*?",
          options: ["Yes, it slides toward *ee*", "No, it stays still"],
          correct: 1,
          after: "It stays still: [[mesa]].",
          speak: "mesa",
          reviews: ["sound-closed-e"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **table**.",
          answer: "mesa",
          reviews: ["sound-closed-e"],
        },
        {
          type: "note",
          title: "In the loud syllable",
          body:
            "In every word so far, the tight *o* or *e* was in the loud syllable. In the next lesson we'll hear what happens to an *o* or an *e* when its syllable is quiet.",
        },
      ],
    },
    {
      id: "m1l3",
      title: "The *o* and *e* you barely hear",
      subtitle: "Quiet syllables shrink",
      items: [
        {
          type: "note",
          title: "A quiet *o*",
          body:
            "**bolo** means *cake*. You'd probably expect its two *o*'s to sound the same. Let's listen.\n\nThe first *o* is in the loud syllable, so it's the tight *o* from the last lesson. The last one is quiet, and we shrink it all the way to *oo*, as in *food*: [[bolo]].",
          introduces: ["sound-reduced-o"],
          speak: ["bolo"],
        },
        {
          type: "listen",
          answer: "bolo",
          hint: "Cake. Spell the last vowel as an *o*, even though you hear *oo*.",
          after: "Bolo: cake.",
          reviews: ["sound-reduced-o"],
        },
        {
          type: "choice",
          prompt: "**copo** is a *glass*, the kind you drink from. What does its last *o* sound like?",
          options: ["the *o* in *go*", "the *oo* in *food*"],
          correct: 1,
          after: "Like *oo*: [[o copo]], *the glass*. The last syllable is quiet, so the *o* shrinks.",
          speak: "o copo",
          reviews: ["sound-reduced-o"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **cake**.",
          answer: "bolo",
          after: "Bolo. You hear *oo* at the end, and you write *o*.",
          reviews: ["sound-reduced-o"],
        },
        {
          type: "note",
          title: "A quiet *e*",
          body:
            "We shrink a quiet *e* even more. At the end of a word we often hardly say it at all.\n\nListen to [[sete]] (*seven*) and [[nove]] (*nine*).",
          introduces: ["sound-vanishing-e"],
          speak: ["sete", "nove"],
        },
        {
          type: "listen",
          answer: "sete",
          hint: "Seven. Four letters, ending in *e*.",
          after: "Sete: seven. The *e* is there on paper.",
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "listen",
          answer: "nove",
          hint: "Nine. Four letters, ending in *e*.",
          after: "Nove: nine. You write the *e*, even when you can barely hear it.",
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **seven**.",
          answer: "sete",
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "note",
          title: "In the middle too",
          body:
            "In the middle of a word we shrink a quiet *e* the same way. **telefone** looks like it has four clear syllables, but we say only one clear vowel, the loud *o*: [[telefone]].",
          speak: ["telefone"],
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "listen",
          answer: "telefone",
          hint: "Telephone. Spell all four vowels.",
          after: "Telefone: three e's on paper, and you barely hear any of them.",
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **telephone**.",
          answer: "telefone",
          hint: "The English word, with *f* for *ph* and an *e* at the end.",
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "note",
          title: "Why Portuguese sounds fast",
          body:
            "Put the short *a*, the *oo* and the missing *e* together and whole syllables go quiet. That's why spoken Portuguese sounds so fast. It isn't sloppy speech: everyone in Portugal talks like this, newsreaders included.\n\nWhen you write, spell every vowel. When you listen, expect to hear fewer of them.",
        },
      ],
    },
    {
      id: "m1l4",
      title: "*S* that sounds like *sh*",
      subtitle: "And *s* that sounds like *z*",
      items: [
        {
          type: "note",
          title: "*S* at the end",
          body:
            "We make a plural by adding an *s*, as in English: one **bolo**, two **bolos**. But at the end of a word, we say the *s* like the *sh* in *shoe*: [[bolos]].\n\nThe Spanish word *más* is **mais** (*more*) in Portuguese, and we end it with *sh*: [[mais]].",
          introduces: ["sound-s-sh"],
          speak: ["bolos", "mais"],
        },
        {
          type: "listen",
          answer: "bolos",
          hint: "Cakes. One cake is bolo.",
          after: "Bolos: cakes. You write *s* and hear *sh*.",
          reviews: ["sound-s-sh"],
        },
        {
          type: "choice",
          prompt: "What does the *s* at the end of **copos** (*glasses*) sound like?",
          options: ["the *s* in *sit*", "the *sh* in *shoe*"],
          correct: 1,
          after: "Like *sh*: [[copos]]. The *s* doesn't move the loud syllable: it's still the first, as in **copo**.",
          speak: "copos",
          reviews: ["sound-s-sh"],
        },
        {
          type: "exercise",
          prompt: "How do you say **more**?",
          answer: "mais",
          hint: "Four letters. It ends in an *s* that you hear as *sh*.",
          reviews: ["sound-s-sh"],
        },
        {
          type: "note",
          title: "Before a consonant",
          body:
            "Before most other consonants, we say an *s* as *sh* too. Listen to [[festa]] (*party*) and [[escola]] (*school*). The first *e* of escola is quiet, so the *sh* comes almost first.",
          speak: ["festa", "escola"],
          reviews: ["sound-s-sh"],
        },
        {
          type: "listen",
          answer: "escola",
          hint: "School. It starts with an *e* you barely hear.",
          after: "Escola: school.",
          reviews: ["sound-s-sh", "sound-vanishing-e"],
        },
        {
          type: "listen",
          answer: "festa",
          hint: "Party. The *sh* you hear is an *s*.",
          after: "Festa: party. The *sh* you hear is the *s* before the *t*.",
          reviews: ["sound-s-sh"],
        },
        {
          type: "note",
          title: "Between two vowels",
          body:
            "Between two vowels, we say an *s* as *z*. We've heard it in [[casa]] and [[mesa]].",
          introduces: ["sound-s-z"],
          speak: ["casa", "mesa"],
        },
        {
          type: "choice",
          prompt: "What does the *s* in **mesa** sound like?",
          options: ["the *s* in *sit*", "the *z* in *zoo*", "the *sh* in *shoe*"],
          correct: 1,
          after: "Like *z*: [[mesa]]. It's a single *s* between two vowels.",
          speak: "mesa",
          reviews: ["sound-s-z"],
        },
        {
          type: "listen",
          answer: "mesa",
          hint: "Table.",
          after: "Mesa: table.",
          reviews: ["sound-s-z"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **houses**.",
          answer: "casas",
          hint: "One house is casa.",
          after: "Casas: [[casas]]. The first *s* is between two vowels, so it's a *z*. The last one ends the word, so it's *sh*.",
          reviews: ["sound-s-z", "sound-s-sh"],
        },
        {
          type: "note",
          title: "The sound of Portugal",
          body:
            "The *sh*'s are what people notice first about European Portuguese. Hearing it for the first time, many people guess it's Russian. Brazilians mostly say an *s*, which is a big part of why their Portuguese sounds so different.",
        },
      ],
    },
    {
      id: "m1l5",
      title: "Two kinds of *r*",
      subtitle: "A tap and a growl",
      items: [
        {
          type: "note",
          title: "A tapped *r*",
          body:
            "For a single *r* between two vowels, we give the tongue one quick tap, like the *tt* in *better* the way Americans say it. Listen to [[caro]] (*expensive*) and [[agora]] (*now*).",
          introduces: ["sound-tap-r"],
          speak: ["caro", "agora"],
        },
        {
          type: "listen",
          answer: "caro",
          hint: "Expensive.",
          after: "Caro: expensive.",
          reviews: ["sound-tap-r"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **now**.",
          answer: "agora",
          hint: "Five letters, with a tapped *r*.",
          after: "Agora: [[agora]].",
          reviews: ["sound-tap-r"],
        },
        {
          type: "choice",
          prompt: "What does the *r* in **caro** sound like?",
          options: ["a quick tap, like the *tt* in an American *better*", "the *r* in *red*"],
          correct: 0,
          after: "A quick tap: [[caro]].",
          speak: "caro",
          reviews: ["sound-tap-r"],
        },
        {
          type: "note",
          title: "An *r* in the throat",
          body:
            "An *r* at the start of a word, and a double *rr* anywhere, are different. We say them at the back of the throat, like a French *r*.\n\nListen to [[rua]] (*street*) and [[carro]] (*car*).",
          introduces: ["sound-throat-r"],
          speak: ["rua", "carro"],
        },
        {
          type: "listen",
          answer: "rua",
          hint: "Street. Three letters.",
          after: "Rua: street. An *r* at the start of a word is in the throat.",
          reviews: ["sound-throat-r"],
        },
        {
          type: "choice",
          prompt: "In which word is the *r* in the throat?",
          options: ["caro", "carro"],
          correct: 1,
          after: "Carro, *car*: [[carro]]. Caro, with one *r*, means *expensive*: [[caro]].",
          speak: "carro",
          reviews: ["sound-throat-r", "sound-tap-r"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **car**.",
          answer: "carro",
          hint: "The throat *r* is written *rr*.",
          reviews: ["sound-throat-r"],
        },
        {
          type: "listen",
          answer: "carro",
          hint: "Car. Two r's.",
          after: "Carro: car.",
          reviews: ["sound-throat-r"],
        },
        {
          type: "note",
          title: "One letter apart",
          body:
            "**caro** and **carro** differ by one letter and mean different things. Play them one after the other a few times, and say them along with the audio.",
          speak: ["caro", "carro"],
        },
      ],
    },
    {
      id: "m1l6",
      title: "Through the nose",
      subtitle: "*ão*, and the *c* with a tail",
      items: [
        {
          type: "note",
          title: "*ão*",
          body:
            "**não** means *no* and *not*. You'd probably expect it to sound like the Spanish *no*. Let's listen.\n\nWe say something close to the *ow* in *now*, with the air coming out through the nose. The wavy line over the *a*, called a til, tells us to do that. Listen: [[não]].",
          introduces: ["sound-nasal"],
          speak: ["não"],
        },
        {
          type: "listen",
          answer: "não",
          hint: "No, not. The til goes over the *a*.",
          after: "Não: no, not.",
          reviews: ["sound-nasal"],
        },
        {
          type: "choice",
          prompt: "**pão** means *bread*. Which word rhymes with it?",
          options: ["não", "nove", "mapa"],
          correct: 0,
          after: "Não. [[pão]] and [[não]] end the same way.",
          speak: "pão",
          reviews: ["sound-nasal"],
        },
        {
          type: "exercise",
          prompt: "How do you write **no** in Portuguese?",
          answer: "não",
          after: "Não. The *ã* is on the strip of letters under the answer box.",
          reviews: ["sound-nasal"],
        },
        {
          type: "note",
          title: "More *ão*",
          body:
            "We say the same sound at the end of [[mão]] (*hand*) and [[cão]] (*dog*). Once you know it, you'll hear it everywhere.",
          speak: ["mão", "cão"],
          reviews: ["sound-nasal"],
        },
        {
          type: "listen",
          answer: "pão",
          hint: "Bread.",
          after: "Pão: bread.",
          reviews: ["sound-nasal"],
        },
        {
          type: "note",
          title: "*ç*",
          body:
            "**ç** is a *c* with a tail, called a cedilla. We say it as *s*, every time. Listen to [[praça]] (*town square*).",
          introduces: ["sound-ç"],
          speak: ["praça"],
        },
        {
          type: "choice",
          prompt: "What does the *ç* in **praça** sound like?",
          options: ["s", "k", "the *ch* in *chair*"],
          correct: 0,
          after: "Like *s*: [[praça]].",
          speak: "praça",
          reviews: ["sound-ç"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **square**, as in a town square.",
          answer: "praça",
          hint: "The *c* has a tail.",
          after: "Praça. The *ç* is on the strip under the answer box.",
          reviews: ["sound-ç"],
        },
        {
          type: "note",
          title: "-tion becomes -ção",
          body:
            "Hundreds of English words that end in **-tion** have a Portuguese twin that ends in **-ção**. *Nation* is **nação**, and *information* is **informação**.\n\n*-ção* ends in a sound through the nose, so we make it the loud syllable: [[nação]].",
          introduces: ["cognate-ção"],
          speak: ["nação", "informação"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **information**.",
          answer: "informação",
          hint: "-tion becomes -ção.",
          after: "Informação: [[informação]]. If you missed the tail or the til, it counts as almost, and the app shows you where they go.",
          reviews: ["cognate-ção"],
        },
        {
          type: "choice",
          prompt: "What does **situação** mean?",
          options: ["station", "situation", "citation"],
          correct: 1,
          after: "Situation. Swap -ção for -tion.",
          speak: "situação",
          reviews: ["cognate-ção"],
        },
        {
          type: "listen",
          answer: "nação",
          hint: "Nation.",
          after: "Nação: nation.",
          reviews: ["cognate-ção"],
        },
        {
          type: "exercise",
          prompt: "And **solution**?",
          answer: "solução",
          reviews: ["cognate-ção"],
        },
      ],
    },
    {
      id: "m1l7",
      title: "Portugal and obrigado",
      subtitle: "A dark *l* and a soft *d*",
      items: [
        {
          type: "note",
          title: "The *l* in Portugal",
          body:
            "At the end of a word, we say an *l* with the back of the tongue raised. It's darker than an English *l*, and to English ears it can sound like a *w*. That's why **Portugal** can sound like it ends in *gau*: [[Portugal]].",
          introduces: ["sound-dark-l"],
          speak: ["Portugal"],
        },
        {
          type: "listen",
          answer: "Portugal",
          hint: "The country. Spell it the English way.",
          after: "Portugal. The *l* at the end is dark.",
          reviews: ["sound-dark-l"],
        },
        {
          type: "choice",
          prompt: "Which word ends in a dark *l*?",
          options: ["mal", "mala"],
          correct: 0,
          after: "Mal, *badly*: [[mal]]. In mala, *suitcase*, the *l* starts a syllable, so it's an ordinary *l*: [[mala]].",
          speak: "mal",
          reviews: ["sound-dark-l"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **Brazil**.",
          answer: "Brasil",
          hint: "Like the English word, with an *s*.",
          after: "Brasil: [[Brasil]]. A dark *l* at the end, and the *s* between two vowels is a *z*.",
          reviews: ["sound-dark-l", "sound-s-z"],
        },
        {
          type: "note",
          title: "Obrigado",
          body:
            "*Thank you* is **obrigado**. It means *obliged*. Let's listen.\n\nWe say the first *o* open, like the *aw* in *law*. The last *o* is quiet, so we shrink it to *oo*, as in **bolo**.",
          speak: ["obrigado"],
          reviews: ["sound-reduced-o"],
        },
        {
          type: "listen",
          answer: "obrigado",
          hint: "Thank you. Spell the last vowel as an *o*.",
          after: "Obrigado: thank you.",
          reviews: ["sound-reduced-o"],
        },
        {
          type: "note",
          title: "A soft *d*",
          body:
            "Let's play **obrigado** again and listen to the *d*. It's softer than an English *d*: the tongue barely touches, and it comes out close to the *th* in *this*. Listen again: [[obrigado]].\n\nWe say most *d*'s in the middle or at the end of a word softly like this. At the start of a word the *d* is hard, as in English: [[dia]] (*day*).",
          introduces: ["sound-soft-d"],
          speak: ["obrigado", "dia"],
        },
        {
          type: "choice",
          prompt: "Which *d* is soft?",
          options: ["the *d* in **dia**", "the *d* in **obrigado**"],
          correct: 1,
          after: "The *d* in obrigado. It's in the middle of the word. A *d* that starts a word is hard.",
          speak: "obrigado",
          reviews: ["sound-soft-d"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **thank you**.",
          answer: "obrigado",
          accept: ["obrigada"],
          after: "Obrigado: [[obrigado]].",
          reviews: ["sound-soft-d"],
        },
        {
          type: "note",
          title: "Obrigada",
          body:
            "**obrigado** works like an adjective, so its ending matches the person speaking, not the person we're thanking. A man says **obrigado**. A woman says [[obrigada]].",
          introduces: ["obrigado-gender"],
          speak: ["obrigado", "obrigada"],
        },
        {
          type: "exercise",
          prompt: "Yael thanks the waiter. What does she say?",
          answer: "obrigada",
          after: "Obrigada. The ending follows Yael, not the waiter.",
          reviews: ["obrigado-gender"],
        },
        {
          type: "exercise",
          prompt: "Tom thanks Yael. What does he say?",
          answer: "obrigado",
          after: "Obrigado. Tom is speaking, so it ends in *o*.",
          reviews: ["obrigado-gender"],
        },
      ],
    },
    {
      id: "m1l8",
      title: "Greeting the neighbours",
      subtitle: "Everything so far, in four phrases",
      items: [
        {
          type: "note",
          title: "Olá",
          body: "[[olá]] is *hello*, at any time of day. The mark over the last *a* tells us it's the loud syllable.",
          speak: ["olá"],
          reviews: ["stress-accent"],
        },
        {
          type: "note",
          title: "Bom dia",
          body:
            "We usually add the time of day. Until lunch, we say [[bom dia]], *good morning*.",
          speak: ["bom dia"],
        },
        {
          type: "exercise",
          prompt: "Nine in the morning, at the bakery. Greet the woman behind the counter.",
          answer: "bom dia",
          after: "Bom dia.",
        },
        {
          type: "note",
          title: "The *m* in bom",
          body:
            "Let's listen to **bom** again. We don't say the *m*. An *m* at the end of a syllable works like the til: it tells us to say the vowel before it through the nose.",
          speak: ["bom dia"],
          reviews: ["sound-nasal"],
        },
        {
          type: "listen",
          answer: "bom dia",
          hint: "Good morning. Two words.",
          after: "Bom dia: good morning.",
          reviews: ["sound-nasal"],
        },
        {
          type: "note",
          title: "Boa tarde",
          body:
            "From lunch until dark, we say [[boa tarde]], *good afternoon*.\n\nYou've met every sound in **tarde**: a tapped *r*, a soft *d* after it, and an *e* at the end that almost vanishes.",
          speak: ["boa tarde"],
          reviews: ["sound-soft-d", "sound-vanishing-e"],
        },
        {
          type: "choice",
          prompt: "Three in the afternoon, and you pass a neighbour. What do you say?",
          options: ["bom dia", "boa tarde"],
          correct: 1,
          after: "Boa tarde. From lunch until dark.",
          speak: "boa tarde",
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **good afternoon**.",
          answer: "boa tarde",
          reviews: ["sound-soft-d"],
        },
        {
          type: "note",
          title: "Boa noite",
          body: "After dark, we say [[boa noite]]. It means both *good evening* and *good night*.",
          speak: ["boa noite"],
        },
        {
          type: "listen",
          answer: "boa noite",
          hint: "Two words. What you say after dark.",
          after: "Boa noite: good evening, and good night.",
          reviews: ["sound-vanishing-e"],
        },
        {
          type: "choice",
          prompt: "Eight in the evening, and you arrive at a dinner. What do you say?",
          options: ["boa tarde", "boa noite"],
          correct: 1,
          after: "Boa noite. In Portugal, the evening starts when it gets dark.",
          speak: "boa noite",
        },
        {
          type: "note",
          title: "Até logo",
          body:
            "When we leave, we say [[até logo]], *see you later*.\n\nThe mark over the *e* tells us it's the loud syllable. The last *o* of **logo** is quiet, so we shrink it to *oo*.",
          speak: ["até logo"],
          reviews: ["stress-accent", "sound-reduced-o"],
        },
        {
          type: "exercise",
          prompt: "You're leaving. Say **see you later**.",
          answer: "até logo",
          reviews: ["stress-accent"],
        },
        {
          type: "exercise",
          prompt: "A neighbour hands Tom a bag of lemons from her tree. What does he say?",
          answer: "obrigado",
          after: "Obrigado. In a Portuguese village, this will happen more often than you can use lemons.",
          reviews: ["obrigado-gender"],
        },
        {
          type: "note",
          title: "What you can hear now",
          body:
            "You can now pick out the short *a*, the tight *o* and *e*, the *oo*, the missing *e*, the two kinds of *s*, the two *r*'s, the sound through the nose, the dark *l* and the soft *d*. That's most of what makes Portuguese sound the way it does.\n\nWe'll meet a few more sounds, like the nh in **vinho** (*wine*), later, with the first words that need them. In the next module we start on sentences.",
        },
      ],
    },
  ],
};
