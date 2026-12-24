// Notes on other languages a learner of Russian may know, by concept, in
// the shape of languages/mk/cross-language.ts. The tutor sees a note only
// once the learner has said they know the language, and we can't tell how
// well, so each one is offered as a question ("does this ring a bell?"),
// not assumed.
//
// he = Hebrew, mk = Macedonian, bg = Bulgarian, pt = European Portuguese.

export type Relation = "shared" | "false-friend" | "divergent" | "absent";

export interface LangParallel {
  relation: Relation;
  note: string;
}

export type CrossLanguageMap = Record<string, Partial<Record<"he" | "mk" | "bg" | "pt", LangParallel>>>;

export const crossLanguage: CrossLanguageMap = {
  "cyrillic-reading": {
    mk: { relation: "divergent", note: "Same alphabet family. Russian has й, ь, ъ, ы, э, ю, я, щ, ё, which Macedonian lacks, and none of ј, љ, њ, ќ, ѓ, ѕ, џ. Ask whether they want to compare: я is Macedonian ја, ю is ју." },
    bg: { relation: "shared", note: "Nearly the same letters. Russian adds ы, э, ё, and ъ is a rare separator, not a vowel as in Bulgarian. Does щ still read as sht for them? In Russian it's a long soft sh." },
    he: { relation: "absent", note: "A new alphabet, but like Hebrew it has letters that look like Latin ones and mean something else. Do they want to compare: х is the ח/כ sound of חלה?" },
  },
  "sound-akanye": {
    pt: { relation: "shared", note: "European Portuguese swallows its unstressed vowels too (an unstressed o sounds like u). Does молоко remind them of how Portuguese o changes when it loses the stress?" },
    mk: { relation: "divergent", note: "Macedonian says every vowel as written; Russian doesn't. A Macedonian ear expects молоко with three clear o's." },
    bg: { relation: "divergent", note: "Bulgarian reduces unstressed vowels too, but differently: а towards ъ, о towards у. Russian о goes towards а. Worth asking whether they hear the difference." },
  },
  "sound-stress": {
    mk: { relation: "divergent", note: "Macedonian stress sits on the third syllable from the end; Russian stress can fall anywhere and moves (рука, руку). Ask whether they expect a rule, and say there isn't one." },
    bg: { relation: "shared", note: "Free, moving stress, as in Bulgarian, and often on the same syllable in shared words. Do they want to guess from Bulgarian and check with the voice?" },
  },
  "sound-soft": {
    he: { relation: "absent", note: "Hebrew has no soft consonants. Think of the y-glide in English few: мать ends in a t with that glide built in." },
  },
  "no-be-present": {
    he: { relation: "shared", note: "Hebrew drops is in the present too: אני סטודנט, Я студент. Does that ring a bell?" },
    mk: { relation: "divergent", note: "Macedonian needs сум (Јас сум студент); Russian leaves it out: Я студент." },
    bg: { relation: "divergent", note: "Bulgarian needs съм (Аз съм студент); Russian leaves it out: Я студент." },
    pt: { relation: "divergent", note: "Portuguese needs sou or estou; Russian says nothing at all in the present." },
  },
  "это-this": {
    he: { relation: "shared", note: "Это works like זה: Это метро, זה המטרו, with no is." },
  },
  "sound-question": {
    mk: { relation: "divergent", note: "Macedonian often marks a question with дали or ли; spoken Russian usually just raises the voice (Это такси?). Russian has ли too, but it sounds bookish in a simple question." },
    bg: { relation: "divergent", note: "Bulgarian puts ли in most yes/no questions; spoken Russian mostly uses the voice alone." },
    he: { relation: "shared", note: "As in spoken Hebrew, a statement becomes a question with the voice alone." },
  },
  "noun-gender": {
    he: { relation: "shared", note: "Hebrew nouns have gender too, and the ending often shows it (ה- for feminine, like Russian а). Russian adds a third, neuter, for words in о or е." },
    mk: { relation: "shared", note: "The same three genders, mostly by the same endings: consonant, а, о or е." },
    pt: { relation: "divergent", note: "Like Portuguese o and a words, plus a neuter for words in о or е. There's no article to carry it, so the ending does." },
  },
  "verb-1st-conj": {
    mk: { relation: "divergent", note: "Macedonian's I-form ends in -м (знам); Russian's in -ю or -у (знаю). The you-form -ш and the they-form are close relatives (знаеш, знаат; знаешь, знают)." },
    bg: { relation: "divergent", note: "Bulgarian знам, знаеш, знае; Russian знаю, знаешь, знает. Same skeleton, different first person." },
  },
  "pronoun-subject": {
    pt: { relation: "divergent", note: "Portuguese drops the pronoun because the verb says who; Russian keeps it (Я знаю), except in short answers (Знаю.)." },
    mk: { relation: "divergent", note: "Macedonian drops the pronoun easily (Сакам кафе); Russian keeps it (Я хочу кофе)." },
    he: { relation: "divergent", note: "Hebrew drops the pronoun in the past (הלכתי); Russian keeps it, and the past doesn't say who at all, only the gender." },
  },
  "ты-вы": {
    pt: { relation: "divergent", note: "Like tu and o senhor, but simpler: вы is just the plural you, used politely for one person." },
    mk: { relation: "shared", note: "ти and Вие work exactly like ты and вы." },
    bg: { relation: "shared", note: "ти and Вие work exactly like ты and вы." },
    he: { relation: "absent", note: "Hebrew has no polite you; Russian needs a choice every time. Does it feel strange to them?" },
  },
  "acc-case": {
    he: { relation: "divergent", note: "Hebrew marks a definite object with את; Russian changes the noun's ending instead (воду), with no word in front. Does את come to mind?" },
    mk: { relation: "absent", note: "Macedonian lost its case endings; Russian kept them. Where Macedonian says сакам вода, Russian says хочу воду." },
    bg: { relation: "absent", note: "Bulgarian lost its case endings except in pronouns (мен, теб); Russian kept them on every noun." },
  },
  "prep-location": {
    mk: { relation: "divergent", note: "Macedonian во Скопје, Russian в Москве: the same preposition, but Russian changes the noun's ending too." },
  },
  "у-меня-есть": {
    he: { relation: "shared", note: "Hebrew says יש לי, there is to me; Russian says у меня есть, at me there is. Does the shape ring a bell?" },
    mk: { relation: "divergent", note: "Macedonian has a verb, имам; Russian usually says у меня есть instead." },
    pt: { relation: "divergent", note: "Portuguese has tenho; Russian says it the other way round: at me there is." },
  },
  "нет-genitive": {
    he: { relation: "shared", note: "Like אין לי, the negative of יש לי: у меня нет is the negative of у меня есть. Russian also changes the thing that's missing (нет воды)." },
  },
  "мне-нравится": {
    pt: { relation: "divergent", note: "Portuguese gosto de says I like; Russian мне нравится says it pleases me, like Spanish me gusta." },
    mk: { relation: "shared", note: "Like ми се допаѓа: мне нравится, it pleases me." },
    he: { relation: "divergent", note: "Hebrew אני אוהב puts the liker first, like Russian я люблю; мне нравится turns it round: it pleases me." },
  },
  "past-tense": {
    he: { relation: "divergent", note: "The Hebrew past shows the person (הלכתי, הלכת); the Russian past shows only gender and number (я шёл, ты шёл), so Russian keeps the pronoun." },
    mk: { relation: "divergent", note: "The Macedonian past changes by person (имав, имаше); the Russian past only by gender (я знал, она знала)." },
    bg: { relation: "divergent", note: "Bulgarian's -л form (писал, писала) is the Russian past itself; in Bulgarian it needs съм, in Russian it stands alone (я писал)." },
  },
  "aspect-past": {
    mk: { relation: "shared", note: "Macedonian has the same pairs (прави, направи), and they work the same way. Do they want to map Russian pairs onto ones they know?" },
    bg: { relation: "shared", note: "The same pairs as Bulgarian (правя, направя), often with the same prefixes." },
    pt: { relation: "divergent", note: "Portuguese splits the past into falava and falei, which is close to the Russian split; Russian makes it in the verb itself, for every tense." },
    he: { relation: "absent", note: "Hebrew has nothing like it; this one is new. Expect it to take time." },
  },
  "future-буду": {
    mk: { relation: "divergent", note: "Macedonian ќе + present works for every verb; Russian uses буду with an infinitive for the ongoing future only." },
  },
  "motion-идти-ехать": {
    he: { relation: "divergent", note: "Hebrew הולך is any going on foot, נוסע by vehicle: close to идти and ехать. Does that help?" },
    mk: { relation: "divergent", note: "Macedonian одам covers both; Russian makes you choose: иду on foot, еду by transport." },
  },
};
