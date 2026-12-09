import type { Module } from "@kit/content/types";

// Module 1 teaches sounds, one rule per lesson, with words the learner can
// already read. It is exempt from vocabulary gating (see src/language.ts).
//
// Never write a pronunciation by hand. [[word]] shows the respelling the app
// generates from Wiktionary's IPA (src/pronunciation.ts), and [[word@2]]
// shows it with the stress moved to syllable 2, for stress quizzes. To
// compare a sound with English, name an English word in italics: *shoe*.
// npm test fails on anything that looks like a hand-written respelling.
export const module1: Module = {
  id: "m1",
  title: "1. Hearing Portuguese",
  blurb:
    "Portuguese is written more clearly than it's spoken. Four short lessons on the sounds, so you can read a word aloud and recognize it when you hear it.",
  lessons: [
    {
      id: "m1l1",
      title: "The nasal ão",
      subtitle: "The sound you hear in every other word",
      items: [
        {
          type: "note",
          title: "Read one way, heard another",
          body:
            "Once you know a few rules, you can say almost any Portuguese word you see written. The other direction is harder: you hear a word and have no idea how to spell it, because people in Portugal swallow half their vowels.\n\nSo this course trains your ear as well as your hands. Some exercises play a word and ask you to type it. Tap Play as often as you like, and use Slow when you need it.",
        },
        {
          type: "note",
          title: "How the course writes sounds",
          body:
            "When the course shows how a word sounds, it spells it out in green, like this: [[Portugal]]. The capitals are the stressed syllable.\n\nThe spellings follow a fixed key, and you'll meet it a piece at a time. The first piece: **oo** as in *food*, **ah** as in *father*, **uh** as in *about*. The **ł** at the end of [[Portugal]] is a dark l, said with the back of your tongue. It can sound like a w, which is why many people hear *gau*.",
          speak: ["Portugal"],
        },
        {
          type: "note",
          title: "ão",
          body:
            "The sound you'll hear most is **ão**. Say the *ow* of *now* through your nose. The wavy line over the a, the til, means the vowel is nasal.\n\nIn the course's spelling, a small **ⁿ** after a vowel means the same thing: say it through your nose, and don't say an n. **não** means *no* and *not*: [[não]]. **pão** means *bread*: [[pão]].",
          introduces: ["sound-nasal"],
          speak: ["não", "pão"],
        },
        {
          type: "listen",
          answer: "não",
          hint: "No, not. The til goes over the a.",
          after: "Não: no, not. You'll say it a lot.",
          reviews: ["sound-nasal"],
        },
        {
          type: "note",
          title: "-tion becomes -ção",
          body:
            "Hundreds of English words that end in **-tion** have a Portuguese twin that ends in **-ção**: *information* is **informação**, *situation* is **situação**.\n\nThe **ç** is a c with a tail. It always says s. So **informação** is [[informação]].",
          introduces: ["cognate-ção"],
          speak: ["informação", "situação"],
        },
        {
          type: "choice",
          prompt: "What does **situação** mean?",
          options: ["station", "situation", "citation"],
          correct: 1,
          after: "Situação: situation. Swap -tion for -ção and you have it.",
          speak: "situação",
          reviews: ["cognate-ção"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **information**.",
          answer: "informação",
          hint: "-tion becomes -ção. The ç is on the helper strip.",
          after: "Informação. If you left off the tail or the til, that's normal on day one: the app shows you where they go.",
          reviews: ["cognate-ção"],
        },
        {
          type: "exercise",
          prompt: "And **nation**?",
          answer: "nação",
          hint: "The same swap.",
          reviews: ["cognate-ção", "sound-nasal"],
        },
        {
          type: "listen",
          answer: "situação",
          hint: "A word you met a minute ago. It ends in -ção.",
          after: "Situação: situation.",
          reviews: ["cognate-ção"],
        },
        {
          type: "exercise",
          prompt: "And **tradition**?",
          answer: "tradição",
          reviews: ["cognate-ção"],
        },
        {
          type: "note",
          title: "Two of them",
          body:
            "For the plural, ão turns into **ões** and an s goes on the end: **informações**, [[informações]].\n\nThat final s sounds like the *sh* in *shoe*. Lesson 3 explains why.",
          introduces: ["plural-ções"],
          speak: ["informações", "nações"],
        },
        {
          type: "exercise",
          prompt: "One **situação**, two...?",
          answer: "situações",
          hint: "ão becomes õe, then add s.",
          reviews: ["plural-ções"],
        },
        {
          type: "choice",
          prompt: "Which is the plural of **tradição**?",
          options: ["tradiçãos", "tradições", "tradiçãoes"],
          correct: 1,
          after: "Tradições. Every -ção word works the same way.",
          speak: "tradições",
          reviews: ["plural-ções"],
        },
        {
          type: "note",
          title: "Not only -ção",
          body:
            "ão turns up well beyond -ção words. You already know **não** and **pão**. The same sound ends *hand*, **mão** [[mão]], and *dog*, **cão** [[cão]]. Once your ear is tuned to it, you'll hear it everywhere.",
          speak: ["mão", "cão"],
        },
        {
          type: "listen",
          answer: "pão",
          after: "Pão: bread. Same nasal as não.",
          reviews: ["sound-nasal"],
        },
        {
          type: "exercise",
          prompt: "How do you write **no** in Portuguese?",
          answer: "não",
          after: "Não. You can now say no to bread: **não**, **pão**.",
          reviews: ["sound-nasal"],
        },
      ],
    },
    {
      id: "m1l2",
      title: "Where the stress falls",
      subtitle: "And the vowels that vanish",
      items: [
        {
          type: "note",
          title: "A rule that works",
          body:
            "You can tell which syllable is stressed just by looking at how a word ends.\n\nIf it ends in a plain **a**, **e** or **o**, with no mark over it, stress the second-to-last syllable: **casa** [[casa]]. An s after the letter doesn't change anything: **casas**.\n\nWith any other ending, stress the last syllable: an l or an r, an i or a u, or a letter with a til, like the ã in **ão**. So **Portugal** is [[Portugal]], and **informação** is [[informação]].",
          introduces: ["stress-rule"],
          speak: ["casa", "Portugal", "informação"],
        },
        {
          type: "choice",
          prompt: "Where's the stress in **Portugal**?",
          options: ["[[Portugal@1]]", "[[Portugal@2]]", "[[Portugal@3]]"],
          correct: 2,
          after: "[[Portugal]]. It ends in l, not a plain a, e or o, so the stress goes on the last syllable.",
          speak: "Portugal",
          reviews: ["stress-rule"],
        },
        {
          type: "choice",
          prompt: "And in **importante**?",
          options: ["[[importante@2]]", "[[importante@3]]", "[[importante@4]]"],
          correct: 1,
          after: "[[importante]]. It ends in a plain e, so the stress goes on the second-to-last.",
          speak: "importante",
          reviews: ["stress-rule"],
        },
        {
          type: "note",
          title: "Accents overrule",
          body:
            "When a word breaks the rule, it carries an accent mark to say so. The stress goes wherever the accent is: **café** [[café]], **música** [[música]], **táxi** [[táxi]].\n\nThat's the main job of an accent in Portuguese: it tells you where to lean.",
          reviews: ["stress-rule"],
          speak: ["café", "música", "táxi"],
        },
        {
          type: "choice",
          prompt: "Where's the stress in **música**?",
          options: ["[[música@1]]", "[[música@2]]", "[[música@3]]"],
          correct: 0,
          after: "[[música]]. The accent wins over the rule.",
          speak: "música",
          reviews: ["stress-rule"],
        },
        {
          type: "listen",
          answer: "café",
          hint: "A drink. The stress is on the last syllable, so it needs an accent.",
          after: "Café: coffee, and the place you drink it.",
          reviews: ["stress-rule"],
        },
        {
          type: "note",
          title: "The vowels that vanish",
          body:
            "Now the strange part. In Portugal, vowels that aren't stressed shrink.\n\nAn unstressed **o** usually becomes **oo**. An unstressed **e** almost disappears, and at the end of a word it usually does. The course writes that barely-there vowel as an apostrophe: **importante** is [[importante]], **restaurante** is [[restaurante]].\n\nThis is the main reason European Portuguese is hard to follow at first. Everyone talks like this; it isn't sloppy speech.",
          introduces: ["vowel-reduction"],
          speak: ["importante", "restaurante", "diferente", "presidente"],
        },
        {
          type: "choice",
          prompt: "You hear [[diferente]]. How is it spelled?",
          options: ["diferente", "diferent", "difrente"],
          correct: 0,
          after: "Diferente. The spelling keeps every vowel, even the two you can barely hear.",
          speak: "diferente",
          reviews: ["vowel-reduction"],
        },
        {
          type: "listen",
          answer: "importante",
          hint: "Important. Spell every vowel, even the ones you can't hear.",
          after: "Importante. The final e is written and barely said.",
          reviews: ["vowel-reduction"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **president**.",
          answer: "presidente",
          hint: "English -ent gets an e on the end.",
          after: "Presidente. The final e is written but barely said.",
          reviews: ["vowel-reduction"],
        },
        {
          type: "note",
          title: "Obrigado",
          body:
            "*Thank you* is **obrigado**: literally *obliged*. It sounds like [[obrigado]].\n\nThe first o is open, the **aw** of *law*. The last o isn't stressed, so it shrinks to **oo**.",
          speak: ["obrigado"],
          reviews: ["vowel-reduction"],
        },
        {
          type: "listen",
          answer: "obrigado",
          hint: "Thank you. Spell the last vowel as an o, even though you hear oo.",
          after: "Obrigado: thank you.",
          reviews: ["vowel-reduction"],
        },
        {
          type: "note",
          title: "A soft d",
          body:
            "Play **obrigado** again and listen to the d. It's softer than an English d: your tongue barely touches, and it comes out close to the *th* in *this*. The course writes that sound **dh**.\n\nYou hear a soft d after a vowel. At the start of a word the d is hard, as in English: **dia** (*day*) is [[dia]].",
          speak: ["obrigado", "dia"],
        },
        {
          type: "note",
          title: "Obrigada",
          body:
            "**obrigado** is an adjective, so its ending matches the person speaking, not the person you thank. A man says **obrigado**. A woman says **obrigada** [[obrigada]].",
          introduces: ["obrigado-gender"],
          speak: ["obrigado", "obrigada"],
        },
        {
          type: "exercise",
          prompt: "Yael thanks the waiter. What does she say?",
          answer: "obrigada",
          after: "Obrigada. The ending follows the speaker, not the waiter.",
          reviews: ["obrigado-gender"],
        },
        {
          type: "exercise",
          prompt: "Tom thanks Yael. What does he say?",
          answer: "obrigado",
          after: "Obrigado. Tom is speaking, so it ends in o.",
          reviews: ["obrigado-gender", "vowel-reduction"],
        },
        {
          type: "listen",
          answer: "música",
          hint: "Stressed on the first syllable, which needs an accent.",
          after: "Música: music.",
          reviews: ["stress-rule"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **restaurant**.",
          answer: "restaurante",
          after: "Restaurante: [[restaurante]]. The next lesson explains the **sh**.",
          reviews: ["vowel-reduction"],
        },
      ],
    },
    {
      id: "m1l3",
      title: "S says sh",
      subtitle: "Why Portuguese sounds like it does",
      items: [
        {
          type: "note",
          title: "The hissing language",
          body:
            "At the end of a word, **s** sounds like the *sh* in *shoe*: **mais** (*more*) is [[mais]]. Before most consonants it does too: **turistas** is [[turistas]].\n\n**escola** (*school*) loses its first e as well, so it comes out [[escola]].",
          introduces: ["sound-s"],
          speak: ["mais", "turistas", "escola"],
        },
        {
          type: "listen",
          answer: "mais",
          hint: "More. Four letters.",
          after: "Mais: more.",
          reviews: ["sound-s"],
        },
        {
          type: "choice",
          prompt: "What does the final s of **turistas** sound like?",
          options: ["the *s* in *sit*", "the *sh* in *shoe*", "the *z* in *zoo*"],
          correct: 1,
          after: "Sh: [[turistas]]. Both s's in turistas say sh.",
          speak: "turistas",
          reviews: ["sound-s"],
        },
        {
          type: "note",
          title: "Between two vowels, z",
          body:
            "Between two vowels, s says z: **casa** (*house, home*) is [[casa]].\n\nBefore a soft consonant like b, d or m, it says **zh**, the s in *pleasure*: **Lisboa** is [[Lisboa]].",
          reviews: ["sound-s"],
          speak: ["casa", "Lisboa"],
        },
        {
          type: "choice",
          prompt: "What does the s in **casa** sound like?",
          options: ["the *s* in *sit*", "the *z* in *zoo*", "the *sh* in *shoe*"],
          correct: 1,
          after: "Z: [[casa]]. One s between two vowels says z.",
          speak: "casa",
          reviews: ["sound-s"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **tourist**.",
          answer: "turista",
          after: "Turista is one; turistas is two, and you hear the difference as a final sh.",
          reviews: ["sound-s"],
        },
        {
          type: "listen",
          answer: "escola",
          hint: "School. The first vowel is written but not said.",
          after: "Escola: school. You heard [[escola]] and wrote e-s-c-o-l-a.",
          reviews: ["sound-s", "vowel-reduction"],
        },
        {
          type: "note",
          title: "-ty becomes -dade",
          body:
            "Many English words that end in **-ty** end in **-dade** in Portuguese. *City* is **cidade**, and *university* is **universidade**.\n\nListen for the soft d from lesson 2. **cidade** has two of them: [[cidade]].",
          introduces: ["cognate-dade"],
          speak: ["cidade", "universidade"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **university**.",
          answer: "universidade",
          reviews: ["cognate-dade"],
        },
        {
          type: "exercise",
          prompt: "And **city**?",
          answer: "cidade",
          hint: "Starts with c, not s.",
          reviews: ["cognate-dade"],
        },
        {
          type: "choice",
          prompt: "Two cities?",
          options: ["cidades", "cidadas", "cidadis"],
          correct: 0,
          after: "Cidades: [[cidades]]. You add an s for two, and you hear it as sh.",
          speak: "cidades",
          reviews: ["cognate-dade", "sound-s"],
        },
        {
          type: "listen",
          answer: "turistas",
          after: "Turistas: tourists. Two s's, two sh's.",
          reviews: ["sound-s"],
        },
        {
          type: "exercise",
          prompt: "How do you say **more** in Portuguese?",
          answer: "mais",
          reviews: ["sound-s"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **home**.",
          answer: "casa",
          hint: "It has one s, said like a z.",
          after: "Casa is house and home both.",
          reviews: ["sound-s"],
        },
        {
          type: "note",
          title: "Why it sounds Slavic",
          body:
            "Put the sh's together with the vanishing vowels and you get the sound of European Portuguese. People hearing it for the first time often guess it's Russian. Brazilians mostly keep their vowels and their s's, which is why they're easier to follow, and why this course doesn't teach their way of talking.",
        },
      ],
    },
    {
      id: "m1l4",
      title: "New letter pairs",
      subtitle: "lh, nh, ch, j, and two kinds of r",
      items: [
        {
          type: "note",
          title: "lh and nh",
          body:
            "**nh** sounds like the ny in *canyon*: **vinho** (*wine*) is [[vinho]], **Espanha** (*Spain*) is [[Espanha]].\n\n**lh** sounds like the lli in *million*: **trabalho** (*work*) is [[trabalho]].",
          introduces: ["sound-letter-pairs"],
          speak: ["vinho", "Espanha", "trabalho"],
        },
        {
          type: "choice",
          prompt: "What's **vinho**?",
          options: ["vine", "vinegar", "wine"],
          correct: 2,
          after: "Vinho: wine.",
          speak: "vinho",
          reviews: ["sound-letter-pairs"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **wine**.",
          answer: "vinho",
          hint: "The ny sound is written nh.",
          reviews: ["sound-letter-pairs"],
        },
        {
          type: "note",
          title: "ch and j",
          body:
            "**ch** always sounds like the *sh* in *shoe*: **chá** (*tea*) is [[chá]], **chocolate** is [[chocolate]].\n\n**j** sounds like the s in *pleasure*, which the course writes **zh**: **já** (*already, now*) is [[já]]. So does **g** before e or i.",
          reviews: ["sound-letter-pairs"],
          speak: ["chá", "chocolate", "já"],
        },
        {
          type: "listen",
          answer: "chá",
          hint: "Tea. One syllable, with an accent.",
          after: "Chá: tea. ch is always sh.",
          reviews: ["sound-letter-pairs"],
        },
        {
          type: "choice",
          prompt: "How do you say the ch in **chocolate**?",
          options: ["the *ch* in *chair*", "the *sh* in *shoe*", "the *k* in *kite*"],
          correct: 1,
          after: "Sh: [[chocolate]]. ch says sh, both o's shrink to oo, and the final e vanishes. Three rules in one word.",
          speak: "chocolate",
          reviews: ["sound-letter-pairs", "vowel-reduction"],
        },
        {
          type: "note",
          title: "Two kinds of r",
          body:
            "An r at the start of a word, and a double rr anywhere, is said at the back of the throat, like a French r. The course writes it **rr**: **rua** (*street*) is [[rua]], **carro** (*car*) is [[carro]].\n\nA single r between vowels is a quick tap of the tongue, as in Spanish, and the course writes it **r**: **caro** (*expensive*) is [[caro]]. So **carro** and **caro** are different words.",
          reviews: ["sound-letter-pairs"],
          speak: ["rua", "carro", "caro"],
        },
        {
          type: "choice",
          prompt: "In which word is the r said at the back of the throat?",
          options: ["caro", "carro"],
          correct: 1,
          after: "Carro, car. The rr is throaty. Caro, with one r, means expensive.",
          speak: "carro",
          reviews: ["sound-letter-pairs"],
        },
        {
          type: "exercise",
          prompt: "Type the Portuguese for **car**.",
          answer: "carro",
          hint: "The throaty r is written rr.",
          reviews: ["sound-letter-pairs"],
        },
        {
          type: "listen",
          answer: "rua",
          hint: "Street. Three letters.",
          after: "Rua: street. An r at the start of a word is throaty too.",
          reviews: ["sound-letter-pairs"],
        },
        {
          type: "note",
          title: "Greeting the neighbours",
          body:
            "**olá** is *hello*. Most people add the time of day:\n\n**bom dia** [[bom dia]]: good morning, until lunch.\n**boa tarde** [[boa tarde]]: good afternoon, until dark.\n**boa noite** [[boa noite]]: good evening, and good night.\n\nWhen you leave, **até logo** [[até logo]]: *see you later*. The m of **bom** isn't said: it only makes the o nasal.",
          speak: ["olá", "bom dia", "boa tarde", "boa noite", "até logo"],
        },
        {
          type: "choice",
          prompt: "It's three in the afternoon and you pass a neighbour. What do you say?",
          options: ["bom dia", "boa tarde", "boa noite"],
          correct: 1,
          after: "Boa tarde. From lunch until dark.",
          speak: "boa tarde",
        },
        {
          type: "exercise",
          prompt: "Nine in the morning, at the bakery. Greet the woman behind the counter.",
          answer: "bom dia",
          after: "Bom dia.",
        },
        {
          type: "listen",
          answer: "boa noite",
          hint: "Two words. What you say after dark.",
          after: "Boa noite: good evening, and good night.",
        },
        {
          type: "exercise",
          prompt: "You're leaving. Say **see you later**.",
          answer: "até logo",
          after: "Até logo: [[até logo]]. The final o shrinks to oo.",
          reviews: ["vowel-reduction"],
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
          title: "Every sound",
          body:
            "You've now met every sound Portuguese has that English doesn't. You can read any word aloud and be roughly right, and you know why the words you hear sound shorter than the words you read.\n\nThe full key for the course's respellings is on the Method page. Next module: sentences.",
        },
      ],
    },
  ],
};
