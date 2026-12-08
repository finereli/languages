import type { Module } from "@kit/content/types";

export const module4: Module = {
  id: "m4",
  title: "5. People",
  blurb:
    "Introduce yourself, ask where someone lives, and pick up the tiny pronouns that make conversations personal - me, you, mine, yours.",
  lessons: [
    {
      id: "m4l1",
      title: "What's your name?",
      subtitle: "казвам се, как, Приятно ми е",
      items: [
        {
          type: "note",
          title: "Warm-up",
          body: "Before we learn to introduce ourselves, let's make sure everything from the last module is still running. No new words here - just three sentences from things you already own.",
        },
        {
          type: "exercise",
          prompt: "**The new car is good.**",
          answer: "Новата кола е добра",
          hint: "новата (article rides the adjective) + кола + е + добра (feminine).",
          after: "Adjective agreement, article on the adjective, feminine forms. All working together.",
          reviews: ["adj-definite", "adj-agreement", "нов", "кола", "добър", "съм"],
        },
        {
          type: "exercise",
          prompt: "**He must work today.**",
          answer: "Той трябва да работи днес",
          accept: ["трябва да работи днес"],
          hint: "трябва (frozen) + да + работи (и-family, he-form) + днес.",
          reviews: ["трябва-да", "verb-и-family", "pronoun-subject", "работя", "днес"],
        },
        {
          type: "exercise",
          prompt: "**Can I have the coffee, please?**",
          answer: "Може ли кафето, моля?",
          hint: "Може ли + кафето (neuter article) + моля.",
          after: "Three for three. You're ready for new ground.",
          reviews: ["може-ли-polite", "definite-neuter", "моля"],
        },
        {
          type: "note",
          title: "How Bulgarian actually sounds",
          body: "You've been hearing the TTS voice for a while now. You may have noticed that some words don't sound quite the way you'd expect from the spelling. Two rules explain almost everything:\n\n**Final devoicing**: voiced consonants go quiet at the end of a word. Д sounds like Т, Б like П, Г like К. So **град** (city) sounds like 'грат'. But add a suffix - **градът** - and the Д comes back, because it's no longer final.\n\n**Vowel reduction**: unstressed vowels drift. Unstressed О sounds closer to У. Unstressed А drifts toward Ъ. So **добра** (stressed on -бра) sounds like 'дубра'.\n\nThe spelling is consistent - it shows the 'real' sound. The pronunciation just has these two shortcuts.",
          speak: ["град", "градът", "добра"],
          he: "Hebrew doesn't do either of these. But Russian does both - final devoicing (друг sounds like друк) and vowel reduction (молоко sounds like малако). If you know Russian, you already have the instinct.",
          ru: "You already know both rules from Russian. Final devoicing: друг → друк, хлеб → хлеп. Vowel reduction: молоко → малако. Bulgarian does the same thing, just less dramatically.",
          introduces: ["final-devoicing", "vowel-reduction"],
        },
        {
          type: "exercise",
          prompt: "Listen to **хляб** (bread). The final letter is Б, but what sound do you actually hear?",
          answer: "п",
          accept: ["p", "П"],
          speak: "хляб",
          after: "**Хляб** sounds like 'хляп'. The Б devoices to П at the end. But **хлябът** (the bread) - the Б is back.",
          reviews: ["хляб", "final-devoicing"],
        },
        {
          type: "exercise",
          prompt: "You hear someone say what sounds like 'грат'. Write the correct spelling.",
          answer: "град",
          speak: "град",
          after: "The spelling keeps the Д because that's the real consonant - it shows up in **градът**, **градове**.",
          reviews: ["град", "final-devoicing"],
        },
        {
          type: "note",
          title: "Calling yourself",
          body: "**Казвам** = *I say / I call* - a regular а-family verb, so you already know the endings: казвам, казваш, казва...\n\n**Се** = *oneself*. Put them together:\n\n**Казвам се** = literally 'I call myself' = *my name is*.\n\nAnd one more new word: **как** = *how*. That's all you need.",
          speak: ["Казвам се.", "Как?"],
          introduces: ["reflexive-се", "как-how"],
          he: "**Се** is like Hebrew's reflexive hitpa'el - except it's a separate word rather than a verb-internal pattern.",
          ru: "**Казвам се** maps almost perfectly to Russian 'меня зовут' (or the reflexive 'называюсь'). Same logic, nearly the same word.",
        },
        {
          type: "exercise",
          prompt: "Say: **You call yourself Maria.** (conjugate казвам to the ти-form)",
          answer: "Казваш се Мария",
          accept: ["ти се казваш Мария"],
          hint: "казвам → казваш (you-form, а-family). се stays after the verb.",
          speak: "Казваш се Мария.",
          after: "Just a conjugation change. **Казвам се** → **казваш се**. The се stays right where it was.",
        },
        {
          type: "note",
          title: "Clitics in questions",
          body: "Now you want to ask 'How do you call yourself?' But watch what happens to **се**.\n\nYou already know **ли** and **съм** can't start a sentence - they're small unstressed words that lean on whatever comes before them. **Се** is the same kind of word.\n\nWhen a question word like **как** opens the sentence, **се** slides right after it:\n\n- Казваш се Мария. → **Как се казваш?**\n\nSame instinct as **студент ли си** or **доктор съм** - the little words settle into second position.",
          speak: ["Как се казваш?"],
          he: "Hebrew reflexives are baked into the verb form (hitpa'el), so there's nothing to move around. This is a new concept - a reflexive particle that floats.",
        },
        {
          type: "exercise",
          prompt: "Ask: **What's your name?** (literally: 'How do you call yourself?')",
          answer: "Как се казваш?",
          hint: "как opens the question, се slides to second position, then казваш.",
          speak: "Как се казваш?",
          after: "**Как се казваш?** - your first question that can start a real conversation.",
        },
        {
          type: "exercise",
          prompt: "Same pattern with ли. Ask: **Is the coffee here?**",
          answer: "Кафето тук ли е?",
          accept: ["тук ли е кафето"],
          hint: "тук (here) is the question focus. ли goes right after it, then е.",
          after: "**Тук ли е?** - ли after the questioned word, е (clitic) settles after ли. Same second-position instinct.",
          reviews: ["ли-question", "definite-neuter", "clitic-rule", "тук"],
        },
        {
          type: "exercise",
          prompt: "And with съм. Say: **I am a doctor** (no pronoun).",
          answer: "Доктор съм",
          hint: "съм can't start the sentence. Lead with доктор.",
          after: "Three clitics, one rule: **се**, **ли**, **съм** - none of them wants to go first.",
          reviews: ["съм-present", "pronoun-drop", "clitic-rule"],
        },
        {
          type: "exercise",
          prompt: "Answer: **My name is Maria.**",
          answer: "Казвам се Мария",
          hint: "Казвам се + the name.",
          speak: "Казвам се Мария.",
        },
        {
          type: "exercise",
          prompt: "**Her name is Maria. She is a student.**",
          answer: "Казва се Мария. Тя е студентка.",
          hint: "казва се = her name is. студентка = student (female, -ка ending).",
          reviews: ["pronoun-subject", "съм", "feminine-ка"]
        },
        {
          type: "note",
          title: "Nice to meet you",
          body: "**Приятно ми е.** = *Nice to meet you.* Literally something like 'pleasant to-me it-is.'\n\nLearn it as a chunk for now. That little **ми** inside it will make full sense in a couple of lessons.",
          speak: ["Приятно ми е."],
        },
        {
          type: "exercise",
          prompt: "Someone says: Казвам се Петър. Respond with: **Nice to meet you.**",
          answer: "Приятно ми е",
          hint: "The set phrase: Приятно ми е.",
          speak: "Приятно ми е.",
          after: "You just introduced yourself in Bulgarian. Say it out loud a few times - it sticks faster that way.",
        },
        {
          type: "exercise",
          prompt: "Respond: **Nice to meet you, Maria.**",
          answer: "Приятно ми е, Мария",
          hint: "The set phrase + a name.",
        },
        {
          type: "exercise",
          prompt: "Introduce yourself: **My name is Peter. Nice to meet you.**",
          answer: "Казвам се Петър. Приятно ми е.",
          hint: "Казвам се + name. Then Приятно ми е.",
        },
        {
          type: "note",
          title: "The question you'll use every day",
          body: "Point at anything and ask:\n\n**Как се казва това на български?**\n*What is this called in Bulgarian?*\n\n- **това** = this/that\n- **на български** = in Bulgarian\n\nBulgarians love being asked this. Use it shamelessly - it turns every interaction into a free lesson.",
          speak: ["Как се казва това на български?"],
          introduces: ["това-this"],
        },
        {
          type: "exercise",
          prompt: "Ask: **What is this called in Bulgarian?**",
          answer: "Как се казва това на български?",
          accept: ["как се казва това на български"],
          hint: "Как се казва + това + на български?",
          after: "Memorize this one sentence and you have a skeleton key to learning outside this course.",
          reviews: ["български"]
        },
        {
          type: "exercise",
          prompt: "Ask: **What is her name?**",
          answer: "Как се казва?",
          accept: ["Как се казва тя?"],
          hint: "Как + се + казва (he/she form of казвам).",
        },
        {
          type: "exercise",
          prompt: "Greet someone informally and introduce yourself: **Hello! My name is Peter.**",
          answer: "Здравей! Казвам се Петър.",
          accept: ["здравей, казвам се Петър"],
          hint: "здравей = hello (informal). Казвам се + name.",
          reviews: ["здравей", "казвам", "reflexive-се", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "Someone asks: Как се казваш? Answer: **My name is Peter. I am from Canada.**",
          answer: "Казвам се Петър. Аз съм от Канада.",
          accept: ["Казвам се Петър. От Канада съм."],
          hint: "Казвам се + name. Аз + съм + от + country.",
          reviews: ["pronoun-subject", "съм", "от-from"]
        },
      ],
    },
    {
      id: "m4l2",
      title: "Where I live",
      subtitle: "живея в София, къде, Как си?",
      items: [
        {
          type: "note",
          title: "A new verb family - same skeleton",
          body: "**Живея** = *I live*. This is an е-family verb, like мога - but tidier:\n\n- **живея** - I live\n- **живееш** - you live\n- **живее** - he/she lives\n\nPlural: живеем, живеете, живеят.\n\nSame person markers you already know (-м/-ш/bare, -ме/-те/-ят). Only the linking vowel changed: а-family has а, и-family has и, е-family has е. Same skeleton, different shirt.",
          speak: ["живея", "живееш", "живее"],
        },
        {
          type: "note",
          title: "In",
          body: "**В** = *in*. One letter, one job:\n\n- **Живея в София.** - I live in Sofia.\n- **Живея в Канада.** - I live in Canada.\n\nBefore words starting with в or ф, it becomes **във** for ease of pronunciation. The same thing happens with с/със later.",
          speak: ["Живея в София.", "Живея в Канада."],
          introduces: ["в-in"],
        },
        {
          type: "exercise",
          prompt: "**I live in Sofia.**",
          answer: "Живея в София",
          accept: ["аз живея в София"],
          hint: "живея + в + София.",
          reviews: ["pronoun-drop", "verb-е-family"]
        },
        {
          type: "exercise",
          prompt: "**She lives in Canada.**",
          answer: "Тя живее в Канада",
          accept: ["живее в Канада"],
          hint: "тя + живее (she-form) + в + Канада.",
          reviews: ["pronoun-subject", "verb-е-family"]
        },
        {
          type: "exercise",
          prompt: "**We live in a big city.**",
          answer: "Живеем в голям град",
          accept: ["ние живеем в голям град"],
          hint: "живеем (we-form) + в + голям (big, masculine) + град (city).",
          after: "голям stays in its bare form because град is masculine. The adjective agreement from last module keeps paying rent.",
          reviews: ["verb-е-family", "noun-gender", "pronoun-drop", "голям", "adj-agreement", "град"],
        },
        {
          type: "exercise",
          prompt: "**We are from Canada, but we live in Sofia.**",
          answer: "Ние сме от Канада, но живеем в София",
          accept: ["сме от Канада, но живеем в София"],
          hint: "сме (we are) + от + но (but) + живеем (we live).",
          reviews: ["pronoun-subject", "съм", "съм-present", "от-from", "но-but", "verb-е-family"]
        },
        {
          type: "note",
          title: "Where?",
          body: "**Къде** = *where*. It usually leads the sentence:\n\n- **Къде живееш?** - Where do you live?\n- **Къде е хотелът?** - Where is the hotel?\n\nYou've had **тук** (here), **там** (there), and **от** (from). Now you can ask the question that completes the set.",
          speak: ["Къде живееш?", "Къде е хотелът?"],
          reviews: ["къде-where"],
        },
        {
          type: "exercise",
          prompt: "Ask: **Where do you live?**",
          answer: "Къде живееш?",
          hint: "Къде + живееш?",
          after: "**Къде живееш?** followed by **Живея в...** - you now own the most universal small-talk exchange.",
          reviews: ["pronoun-drop", "verb-е-family"]
        },
        {
          type: "exercise",
          prompt: "Ask: **Where is the restaurant?**",
          answer: "Къде е ресторантът?",
          accept: ["къде е ресторанта"],
          hint: "Къде + е + ресторантът (masculine article).",
          reviews: ["definite-masc", "съм", "съм-present"],
        },
        {
          type: "exercise",
          prompt: "Ask: **Where does she live?**",
          answer: "Къде живее?",
          accept: ["Къде живее тя?", "Къде тя живее?"],
          hint: "Къде + живее (he/she form of живея).",
          reviews: ["pronoun-drop", "verb-е-family"]
        },
        {
          type: "exercise",
          prompt: "**Where is the bank?**",
          answer: "Къде е банката?",
          hint: "банка + -та = банката.",
          reviews: ["банка", "definite-fem", "съм-present"]
        },
        {
          type: "note",
          title: "How are you?",
          body: "Remember **как** from last lesson? Combine it with **си**:\n\n**Как си?** = *How are you?*\n\nAnswers you can already build: **Добре съм.** (I'm well.) **Добре, благодаря.** (Well, thanks.)\n\nAnd one new reflexive verb: **чувствам се** = *I feel* (а-family, same **се** as казвам се).\n\n**Чувствам се добре.** - I feel well.",
          speak: ["Как си?", "Добре съм.", "Чувствам се добре."],
        },
        {
          type: "exercise",
          prompt: "Ask: **How are you?**",
          answer: "Как си?",
          hint: "как + си.",
          speak: "Как си?",
          reviews: ["съм", "съм-present", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I feel well.**",
          answer: "Чувствам се добре",
          hint: "чувствам + се + добре.",
          after: "Two reflexive verbs now - казвам се and чувствам се. Same **се**, same behavior.",
          reviews: ["reflexive-се", "verb-а-family", "pronoun-drop", "добре"]
        },
        {
          type: "exercise",
          prompt: "Say: **I'm well, thanks.**",
          answer: "Добре съм, благодаря",
          accept: ["Добре, благодаря"],
          hint: "Добре + съм (I am) + благодаря (thanks).",
          reviews: ["добре", "съм", "съм-present", "pronoun-drop", "благодаря"]
        },
      ],
    },
    {
      id: "m4l3",
      title: "Me, you, him, her",
      subtitle: "Виждам те. Не те разбирам.",
      items: [
        {
          type: "note",
          title: "The other side of the verb",
          body: "So far you've been the one doing things - *I* want, *you* speak, *she* lives. Now: what about the person on the receiving end?\n\n**Виждам** = *I see* (а-family, predictable). To say *who* you see, stick a tiny pronoun right after the verb. The first one:\n\n- **ме** - me\n\n**Виждаш ме.** - You see me.",
          speak: ["Виждаш ме."],
          introduces: ["object-pronoun-sg"],
        },
        {
          type: "exercise",
          prompt: "**You see me.**",
          answer: "Виждаш ме",
          hint: "You see = виждаш (а-family, ти-form). Then me = ме.",
          reviews: ["виждам", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "note",
          title: "You",
          body: "The other side of ме:\n\n- **те** - you (as an object)\n\n**Виждам те.** - I see you.\n\nSame position - right after the verb.",
          speak: ["Виждам те."],
        },
        {
          type: "exercise",
          prompt: "**I see you.**",
          answer: "Виждам те",
          hint: "Verb first, then the pronoun: виждам + те.",
          reviews: ["виждам", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "note",
          title: "Him",
          body: "Third person masculine:\n\n- **го** - him / it (masculine or neuter)\n\n**Виждам го.** - I see him.",
          speak: ["Виждам го."],
        },
        {
          type: "exercise",
          prompt: "**I see him.**",
          answer: "Виждам го",
          hint: "Виждам + го.",
          reviews: ["виждам", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "note",
          title: "Her",
          body: "Third person feminine:\n\n- **я** - her / it (feminine)\n\n**Виждам я.** - I see her.",
          speak: ["Виждам я."],
          ru: "Watch out: Bulgarian **я** means *her* - not 'I' like in Russian (I = аз). This will be confusing at first.",
        },
        {
          type: "exercise",
          prompt: "**I see her.**",
          answer: "Виждам я",
          hint: "her = я, right after the verb.",
          reviews: ["виждам", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "note",
          title: "Clitic placement",
          body: "These small words (ме, те, го, я) are clitics - like съм's family, they **never come first** in the sentence and they hug the verb. When something leads (не, a subject pronoun), they slide in front of the verb:\n\n**Не го виждам.** - I don't see him.\n**Аз те виждам.** - I see you.",
          speak: ["Не го виждам.", "Аз те виждам."],
          introduces: ["clitic-placement"],
        },
        {
          type: "exercise",
          prompt: "**I don't see him.**",
          answer: "Не го виждам",
          hint: "Не leads, so го slides in before the verb.",
          after: "Same clitic dance as съм. Не pushes everything forward.",
          reviews: ["виждам", "verb-а-family", "не-negation", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**She doesn't see him.**",
          answer: "Тя не го вижда",
          accept: ["не го вижда"],
          hint: "тя leads, не pushes го before вижда.",
          reviews: ["виждам", "verb-а-family", "не-negation", "pronoun-subject"]
        },
        {
          type: "note",
          title: "A second verb - and no 'for'",
          body: "**Чакам** = *I wait for* (а-family). Bulgarian swallows the 'for' - you wait *someone* directly:\n\n**Чакам те.** - I'm waiting for you.",
          speak: ["Чакам те."],
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for you.**",
          answer: "Чакам те",
          hint: "чакам + те. No word for 'for'.",
          reviews: ["verb-а-family", "чакам", "pronoun-drop"],
        },
        {
          type: "exercise",
          prompt: "Ask: **Do you see me?**",
          answer: "Виждаш ли ме?",
          hint: "Виждаш ли... then me (ме).",
          after: "Notice how ли and ме coexist: ли follows the verb, then ме tags along at the end.",
          reviews: ["виждам", "verb-а-family", "ли-question", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**She doesn't see me.**",
          answer: "Тя не ме вижда",
          accept: ["не ме вижда"],
          hint: "тя leads, не pushes ме before the verb: тя не ме вижда.",
          after: "Не + clitic + verb. The clitic stays glued to the verb even with не in front.",
          reviews: ["clitic-placement", "object-pronoun-sg", "виждам", "verb-а-family", "не-negation", "pronoun-subject"],
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for her.**",
          answer: "Чакам я",
          hint: "чакам + я (her).",
          reviews: ["чакам", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I don't see her.**",
          answer: "Не я виждам",
          hint: "Не leads, я goes before виждам.",
          reviews: ["виждам", "verb-а-family", "не-negation", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I love you.**",
          answer: "Обичам те",
          hint: "Обичам + те.",
          after: "**Обичам те.** Two words. No decoration needed.",
          reviews: ["обичам", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I'm not waiting for him.**",
          answer: "Не го чакам",
          hint: "Не leads, го goes before чакам.",
          reviews: ["чакам", "verb-а-family", "не-negation", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I see the woman.**",
          answer: "Виждам жената",
          hint: "жена + -та = жената.",
          reviews: ["виждам", "verb-а-family", "жена", "definite-fem", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for the man.**",
          answer: "Чакам мъжа",
          hint: "мъж + -а = мъжа (short definite form).",
          reviews: ["чакам", "verb-а-family", "мъж", "definite-masc", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**The table is there.** (маса = table)",
          answer: "Масата е там",
          hint: "маса + -та = масата.",
          reviews: ["маса", "definite-fem", "съм-present", "там"]
        },
        {
          type: "exercise",
          prompt: "**I see the sea.**",
          answer: "Виждам морето",
          hint: "Where does 'the' go on a neuter noun?",
          reviews: ["виждам", "verb-а-family", "море", "definite-neuter", "pronoun-drop"]
        },
        {
          type: "note",
          title: "Four small words",
          body: "ме, те, го, я - four tiny words that never lead a sentence and always stay near the verb. Their placement will start to *feel* right long before you can explain it.\n\nNext: the plural set.",
        },
      ],
    },
    {
      id: "m4l4",
      title: "Us, you all, them",
      subtitle: "ни, ви, ги",
      items: [
        {
          type: "note",
          title: "Warm-up",
          body: "Before the plural pronouns, let's make sure the singular ones are running.",
        },
        {
          type: "exercise",
          prompt: "**I see him.**",
          answer: "Виждам го",
          hint: "Виждам + го.",
          reviews: ["виждам", "object-pronoun-sg", "pronoun-drop", "clitic-rule"]
        },
        {
          type: "exercise",
          prompt: "**I don't see her.**",
          answer: "Не я виждам",
          hint: "Не leads, so я slides in before the verb.",
          after: "Good. Same clitic dance. Now the plural set.",
          reviews: ["не-negation", "object-pronoun-sg", "виждам", "pronoun-drop", "clitic-placement"]
        },
        {
          type: "note",
          title: "Us",
          body: "The plural pronouns work exactly like the singular ones. Same positions, same rules. First:\n\n- **ни** - us\n\n**Виждаш ли ни?** - Do you see us?",
          speak: ["Виждаш ли ни?"],
          introduces: ["object-pronoun-pl"],
        },
        {
          type: "exercise",
          prompt: "**She sees us.**",
          answer: "Тя ни вижда",
          accept: ["вижда ни"],
          hint: "With тя up front, ни slips in before the verb: тя + ни + вижда.",
          reviews: ["pronoun-subject", "виждам", "clitic-placement"]
        },
        {
          type: "exercise",
          prompt: "**He doesn't see us.**",
          answer: "Той не ни вижда",
          accept: ["не ни вижда"],
          hint: "Не leads, so ни goes before вижда.",
          after: "Same clitic placement as the singular: не + pronoun + verb.",
          reviews: ["pronoun-subject", "не-negation", "виждам", "clitic-placement"]
        },
        {
          type: "exercise",
          prompt: "**He is waiting for us.**",
          answer: "Чака ни",
          accept: ["той ни чака"],
          hint: "чака (he/she-form of чакам) + ни.",
          reviews: ["чакам", "pronoun-drop", "clitic-rule"]
        },
        {
          type: "note",
          title: "You all",
          body: "- **ви** - you all (plural/formal object)\n\n**Чакам ви.** - I'm waiting for you (all).",
          speak: ["Чакам ви."],
        },
        {
          type: "exercise",
          prompt: "**I don't understand you (all).**",
          answer: "Не ви разбирам",
          hint: "Не leads, so ви goes before разбирам.",
          reviews: ["не-negation", "разбирам", "pronoun-drop", "clitic-placement"]
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for you (all).**",
          answer: "Чакам ви",
          hint: "чакам + ви. Same position as те.",
          reviews: ["чакам", "pronoun-drop", "clitic-rule"]
        },
        {
          type: "exercise",
          prompt: "**She sees you (all).**",
          answer: "Тя ви вижда",
          accept: ["вижда ви"],
          hint: "тя leads, ви goes before вижда.",
          reviews: ["pronoun-subject", "виждам", "clitic-placement"]
        },
        {
          type: "note",
          title: "Them",
          body: "- **ги** - them\n\n**Виждам ги.** - I see them.\n\nThat completes the set: ме, те, го, я, ни, ви, ги. Seven tiny words, same rules for all of them.",
          speak: ["Виждам ги."],
        },
        {
          type: "exercise",
          prompt: "**I don't understand them.**",
          answer: "Не ги разбирам",
          hint: "Не leads, so ги goes before разбирам.",
          reviews: ["не-negation", "разбирам", "pronoun-drop", "clitic-placement"]
        },
        {
          type: "exercise",
          prompt: "**She sees them.**",
          answer: "Тя ги вижда",
          accept: ["вижда ги"],
          hint: "тя leads, ги goes before вижда.",
          after: "Same pattern as тя ни вижда. The plural pronouns behave identically to the singular ones.",
          reviews: ["pronoun-subject", "виждам", "clitic-placement"]
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for them.**",
          answer: "Чакам ги",
          hint: "чакам + ги.",
          reviews: ["чакам", "pronoun-drop", "clitic-rule"]
        },
        {
          type: "exercise",
          prompt: "**I don't understand you.** (singular)",
          answer: "Не те разбирам",
          hint: "Singular you = те. Не goes first, so те comes before разбирам.",
          after: "Say it kindly. Bulgarians will slow down and love you for trying.",
          reviews: ["не-negation", "object-pronoun-sg", "разбирам", "pronoun-drop", "clitic-placement"]
        },
        {
          type: "exercise",
          prompt: "**She understands me.**",
          answer: "Тя ме разбира",
          accept: ["разбира ме"],
          hint: "With тя up front, ме slips in before the verb.",
          reviews: ["pronoun-subject", "object-pronoun-sg", "разбирам", "clitic-placement"]
        },
        {
          type: "note",
          title: "Seven small words, strict habits",
          body: "ме, те, го, я, ни, ви, ги - seven small words that never lead a sentence and always stay near the verb. Their placement will start to *feel* right long before you can explain it. That's normal. It's how natives run it too.",
        },
      ],
    },
    {
      id: "m4l5",
      title: "Mine and yours",
      subtitle: "колата ми, майка ми, кафе с мляко",
      items: [
        {
          type: "note",
          title: "Warm-up",
          body: "Let's make sure those object pronouns are settling in before we move on.",
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for her.**",
          answer: "Чакам я",
          hint: "чакам + я (her).",
          reviews: ["чакам", "object-pronoun-sg", "pronoun-drop", "verb-а-family"]
        },
        {
          type: "exercise",
          prompt: "**I don't understand them.**",
          answer: "Не ги разбирам",
          hint: "Не leads, so ги goes before разбирам.",
          after: "Good. Those pronouns are working. Now - ownership.",
          reviews: ["разбирам", "не-negation", "object-pronoun-pl", "clitic-placement", "pronoun-drop", "verb-а-family"]
        },
        {
          type: "note",
          title: "'s and 'of' - both are на",
          body: "When one noun owns another, **на** does all the work:\n\n**колата на Мария** - Maria's car (literally 'the-car of Maria')\n\nNo apostrophe-s, no cases. Just на + the owner.",
          speak: ["колата на Мария"],
          he: "Same word order as של: האוטו **של מריה** = колата **на Мария**. Noun first, owner after.",
          ru: "This replaced the entire Russian genitive case: машина Марии -> колата на Мария. Preposition + unchanged noun. One less declension to carry.",
          introduces: ["на-possession"],
        },
        {
          type: "exercise",
          prompt: "**Peter's car** (Peter = Петър)",
          answer: "колата на Петър",
          hint: "the-car + на + the name.",
          reviews: ["кола", "definite-fem", "на-possession"]
        },
        {
          type: "exercise",
          prompt: "**Maria's house**",
          answer: "къщата на Мария",
          hint: "the-house + на + the name.",
          reviews: ["къща", "definite-fem", "на-possession"]
        },
        {
          type: "exercise",
          prompt: "**The coffee is Peter's.**",
          answer: "Кафето е на Петър",
          hint: "кафето (neuter article) + е + на + the name.",
          reviews: ["definite-neuter", "съм", "на-possession"]
        },
        {
          type: "note",
          title: "My",
          body: "For *your own* stuff, even shorter - a tiny word after the definite noun:\n\n- **ми** - my\n\n**колата ми** - my car (literally 'the-car to-me')",
          speak: ["колата ми"],
          introduces: ["dative-ми"],
        },
        {
          type: "exercise",
          prompt: "**my car**",
          answer: "колата ми",
          hint: "Definite noun + ми: колата + ми.",
          reviews: ["кола", "definite-fem"]
        },
        {
          type: "exercise",
          prompt: "**my house**",
          answer: "къщата ми",
          hint: "the-house + ми.",
          reviews: ["къща", "definite-fem"]
        },
        {
          type: "exercise",
          prompt: "**My coffee is good.**",
          answer: "Кафето ми е добро",
          hint: "кафето (neuter article) + ми + е + добро (neuter).",
          reviews: ["съм-present", "noun-gender", "definite-neuter", "съм", "добър", "adj-agreement"],
        },
        {
          type: "note",
          title: "Your",
          body: "Same pattern, different person:\n\n- **ти** - your\n\n**къщата ти** - your house",
          speak: ["къщата ти"],
          he: "Same word order as של: הבית **שלך** = къщата **ти**. Noun first, owner after.",
        },
        {
          type: "exercise",
          prompt: "**your house**",
          answer: "къщата ти",
          hint: "Definite noun + ти: къщата + ти.",
          reviews: ["къща", "definite-fem"]
        },
        {
          type: "exercise",
          prompt: "**Your car is new.**",
          answer: "Колата ти е нова",
          hint: "колата + ти + е + нова (feminine).",
          reviews: ["adj-agreement", "съм-present", "кола", "definite-fem", "съм", "нов"],
        },
        {
          type: "note",
          title: "His",
          body: "One more possessive:\n\n- **му** - his\n\n**къщата му** - his house",
          speak: ["къщата му"],
          introduces: ["dative-му-ѝ"],
        },
        {
          type: "exercise",
          prompt: "**his house**",
          answer: "къщата му",
          hint: "the-house + му.",
          reviews: ["къща", "definite-fem", "dative-му-ѝ"]
        },
        {
          type: "exercise",
          prompt: "**His car is good.**",
          answer: "Колата му е добра",
          hint: "колата + му + е + добра (feminine).",
          reviews: ["кола", "definite-fem", "съм", "добър", "adj-agreement", "dative-му-ѝ"]
        },
        {
          type: "note",
          title: "Her (possessive)",
          body: "- **ѝ** - her (that accent mark just separates it from и 'and' in writing - typing plain и is fine)\n\n**колата ѝ** - her car",
          speak: ["колата ѝ"],
        },
        {
          type: "exercise",
          prompt: "**her car**",
          answer: "колата ѝ",
          accept: ["колата и"],
          hint: "the-car + ѝ.",
          reviews: ["кола", "definite-fem", "dative-му-ѝ"]
        },
        {
          type: "exercise",
          prompt: "**Her house is big.**",
          answer: "Къщата ѝ е голяма",
          reviews: ["adj-agreement", "къща", "definite-fem", "съм", "голям", "dative-му-ѝ"],
          accept: ["Къщата и е голяма"],
          hint: "къщата + ѝ + е + голяма (feminine of голям).",
        },
        {
          type: "note",
          title: "Family drops the article",
          body: "With close family, the article drops away. One new noun to show this:\n\n**Майка** = *mother* (feminine).\n\n- **майка ми** - my mother (not *майката ми*)\n\nThis is a special rule - only close family words skip 'the' before the possessive.",
          speak: ["майка ми"],
          ru: "**Майка** = *mother* in Bulgarian. In Russian, майка is an undershirt. Possibly the most important false friend in the language.",
          introduces: ["family-article-drop"],
        },
        {
          type: "exercise",
          prompt: "**my mother**",
          answer: "майка ми",
          hint: "Close family drops 'the' - just майка + ми.",
          reviews: ["майка", "family-article-drop"]
        },
        {
          type: "exercise",
          prompt: "**your mother**",
          answer: "майка ти",
          hint: "Close family drops 'the' - just майка + ти.",
          reviews: ["майка", "family-article-drop"]
        },
        {
          type: "note",
          title: "Father",
          body: "One more family noun: **баща** = *father*.\n\n**Баща** ends in -а but is masculine - same kind of exception you've seen before.\n\n**баща ми** - my father (again, no article with close family).",
          speak: ["баща ми"],
        },
        {
          type: "exercise",
          prompt: "**My father lives in Sofia.**",
          answer: "Баща ми живее в София",
          hint: "баща ми (no article) + живее + в + София.",
          after: "No article on баща, живее from last lesson, в from this module. Everything connecting.",
          reviews: ["баща", "живея", "в-in", "verb-е-family", "pronoun-drop", "family-article-drop"]
        },
        {
          type: "exercise",
          prompt: "**His father is a student.**",
          answer: "Баща му е студент",
          hint: "баща му (no article, family) + е + студент.",
          reviews: ["баща", "съм", "family-article-drop", "dative-му-ѝ"]
        },
        {
          type: "note",
          title: "With",
          body: "**С** = *with*. Another one-letter preposition:\n\n- **кафе с мляко** - coffee with milk\n- **чай с мляко** - tea with milk\n\nBefore consonant clusters it becomes **със** - same pattern as в/във.",
          speak: ["кафе с мляко"],
          introduces: ["с-with"],
        },
        {
          type: "exercise",
          prompt: "**I want coffee with milk, please.**",
          answer: "Искам кафе с мляко, моля",
          hint: "Искам + кафе с мляко + моля.",
          after: "You can order coffee exactly how you want it now.",
          reviews: ["искам", "мляко", "моля", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I want tea with milk, please.**",
          answer: "Искам чай с мляко, моля",
          hint: "Искам + чай с мляко + моля.",
          reviews: ["искам", "чай", "мляко", "моля", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I live with my mother.**",
          answer: "Живея с майка ми",
          accept: ["аз живея с майка ми"],
          hint: "живея + с + майка ми (no article for family).",
          reviews: ["живея", "майка", "verb-е-family", "pronoun-drop", "family-article-drop"]
        },
        {
          type: "exercise",
          prompt: "**My mother is from Germany.** (Germany = Германия)",
          answer: "Майка ми е от Германия",
          hint: "майка ми (no article) + е + от + Германия.",
          after: "на for someone else's things, ми/ти/му/ѝ after the noun for yours, family without 'the', с for company. Four small patterns, and people start belonging to each other.",
          reviews: ["майка", "съм", "от-from", "family-article-drop"]
        },
        {
          type: "exercise",
          prompt: "**I see your car.**",
          answer: "Виждам колата ти",
          hint: "колата + ти (your). Not те - that would mean 'I see you'.",
          reviews: ["виждам", "кола", "definite-fem", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "Ask: **Do you see my car?**",
          answer: "Виждаш ли колата ми?",
          hint: "колата + ми = my car.",
          reviews: ["виждам", "ли-question", "кола", "definite-fem", "verb-а-family", "pronoun-drop"]
        },
        {
          type: "exercise",
          prompt: "**I'm waiting for your mother.**",
          answer: "Чакам майка ти",
          hint: "чакам + майка ти - family drops 'the'.",
          reviews: ["чакам", "майка", "verb-а-family", "pronoun-drop"]
        },
      ],
    },
  ],
};
