# Claude Code Prompt — French Learning Web App (A1 + A2)

Build a complete French learning web application covering CEFR levels **A1** and **A2**. All curriculum content is provided below — use it verbatim to populate the app. Do not leave placeholders.

---

## Tech stack

- **React + Vite + TypeScript**
- **Tailwind CSS** for styling
- **React Router** for navigation
- **localStorage** for all progress/state (no backend, no auth)
- Static build deployable to any host (Netlify/Vercel/GitHub Pages)

Scaffold the project, install dependencies, generate all files, and finish with clear instructions to run it locally (`npm install` / `npm run dev`).

---

## Data model

Create a typed `src/data/curriculum.ts` file using this shape:

```ts
type Example = { fr: string; en: string };
type VocabItem = { fr: string; en: string };

type Exercise =
  | { type: "mcq"; question: string; options: string[]; answer: number; explanation?: string }
  | { type: "fill"; prompt: string; answer: string; hint?: string }      // verb conjugation / blanks
  | { type: "flashcard"; fr: string; en: string };

type Lesson = {
  id: string;
  title: string;
  grammarNote: string;          // short explanation (1–3 paragraphs)
  examples: Example[];
  vocab: VocabItem[];
  exercises: Exercise[];
};

type Module = {
  id: string;
  number: number;
  theme: string;                // e.g. "Bonjour le monde !"
  subtitle: string;             // e.g. "Introductions & Basics"
  goals: string;
  grammarFocus: string[];
  vocabFocus: string[];
  tip?: string;                 // pro-tip callout
  lessons: Lesson[];
};

type Level = {
  id: "a1" | "a2";
  title: string;
  objective: string;
  accent: string;               // tailwind color key: "blue" for a1, "green" for a2
  modules: Module[];
};
```

Populate it with **everything in the "Curriculum content" section below.**

---

## Features

1. **Dashboard / Home** — shows both levels (A1 navy/blue, A2 green) with overall progress bars computed from completed modules in localStorage.
2. **Level overview page** — lists the 5 modules with theme, subtitle, goals, and completion badges.
3. **Module page** — renders each lesson: grammar note, example sentences (FR + EN), a vocab table, and the pro-tip callout. Includes interactive exercises.
4. **Exercise types** (all interactive, instant feedback):
   - **MCQ** — multiple choice with explanation on answer.
   - **Fill-in-the-blank** — verb conjugation / sentence completion, case-insensitive, trims accents-tolerant match (accept both accented and unaccented input but show the correct accented form).
   - **Flashcards** — flip FR↔EN, "got it / review" tracking.
5. **Module quiz** — at the end of each module, a short quiz drawn from that module's exercises. On pass (≥70%), mark module complete and persist.
6. **Global vocab review page** — flashcard deck aggregating vocab from all started/completed modules, with a level filter.
7. **Progress persistence** — completed modules, quiz scores, and flashcard status saved to localStorage; a "reset progress" button in settings.

## Design

- Friendly, clean, modern. Generous whitespace, rounded cards, soft shadows.
- **A1 = navy/blue accent**, **A2 = green accent** (mirror the syllabus headers).
- Mobile-responsive (works well on a phone).
- Pro-tips rendered as highlighted callout boxes.
- Show French text in a slightly larger, distinct style from the English gloss.

---

## Curriculum content (use verbatim)

### LEVEL A1 — "A1 French: Foundations for Absolute Beginners"
**Objective:** Understand and use familiar everyday expressions and very basic phrases aimed at satisfying concrete needs.
**Accent:** blue

---

#### A1 · Module 1 — *Bonjour le monde !*
**Subtitle:** Introductions & Basics
**Goals:** Meeting people and giving basic personal details.
**Grammar focus:** Basic sentence structure (SVO); personal pronouns; present tense of *être* and *avoir*.
**Vocab focus:** Greetings & farewells; numbers 1–60; nationalities & professions.
**Pro-tip:** Master the Big Four verbs — *être* (to be), *avoir* (to have), *aller* (to go), *faire* (to do/make). They are the pillars of French.

**Lesson 1.1 — Greetings & personal pronouns**
Grammar note: French sentences follow Subject–Verb–Object order, just like English. The subject pronouns are *je* (I), *tu* (you, informal), *il/elle* (he/she), *nous* (we), *vous* (you, formal/plural), *ils/elles* (they). Use *tu* with friends and family, *vous* to be polite or with groups.
Examples:
- Bonjour, je m'appelle Marie. — Hello, my name is Marie.
- Comment tu t'appelles ? — What's your name? (informal)
- Comment vous appelez-vous ? — What is your name? (formal)
- Enchanté ! — Nice to meet you!
- Au revoir, à bientôt. — Goodbye, see you soon.
- Salut ! — Hi! / Bye! (informal)
Vocab: bonjour=hello; bonsoir=good evening; salut=hi/bye; au revoir=goodbye; à bientôt=see you soon; merci=thank you; s'il vous plaît=please; oui=yes; non=no; je=I; tu=you (informal); vous=you (formal).
Exercises:
- MCQ: Which pronoun is formal "you"? [tu, vous, il, je] → vous. Explanation: *vous* is used for politeness or plural.
- Fill: "Complete: Je ___ Marie." → m'appelle. Hint: reflexive of s'appeler.
- Flashcard: salut / hi-bye; enchanté / nice to meet you; au revoir / goodbye.

**Lesson 1.2 — *Être* and *avoir* in the present**
Grammar note: *Être* (to be): je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont. *Avoir* (to have): j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. These two verbs appear everywhere, including in later compound tenses.
Examples:
- Je suis étudiant. — I am a student.
- Tu es français ? — Are you French?
- Elle est médecin. — She is a doctor.
- Nous sommes amis. — We are friends.
- J'ai vingt ans. — I am twenty (lit. I have twenty years).
- Ils ont une voiture. — They have a car.
Vocab: être=to be; avoir=to have; un étudiant=a student; un ami=a friend; français=French; une voiture=a car; un an=a year.
Exercises:
- Fill: "Je ___ étudiant. (être)" → suis.
- Fill: "Nous ___ une maison. (avoir)" → avons.
- MCQ: "Quel âge as-tu?" expects an answer with which verb? [être, avoir, aller] → avoir. Explanation: age uses *avoir* in French.
- Flashcard: je suis / I am; j'ai / I have; vous êtes / you are.

**Lesson 1.3 — Numbers, nationalities & professions**
Grammar note: Numbers 1–60 are essential for age, prices, and time. Nationalities and professions often agree in gender (e.g. *italien/italienne*, *acteur/actrice*). After "je suis" you usually drop the article for professions: *Je suis professeur.*
Examples:
- Un, deux, trois, quatre, cinq. — One, two, three, four, five.
- J'ai trente ans. — I am thirty.
- Il est espagnol. — He is Spanish.
- Elle est ingénieure. — She is an engineer.
- Je suis professeur. — I am a teacher.
Vocab: un=1; deux=2; trois=3; dix=10; vingt=20; trente=30; quarante=40; cinquante=50; soixante=60; français(e)=French; anglais(e)=English; espagnol(e)=Spanish; un professeur=a teacher; un médecin=a doctor; un ingénieur=an engineer.
Exercises:
- MCQ: How do you say 40? [quatorze, quarante, quatre-vingts] → quarante.
- Fill: "Elle ___ espagnole. (être)" → est.
- Flashcard: vingt / twenty; soixante / sixty; un médecin / a doctor.

---

#### A1 · Module 2 — *Autour de moi*
**Subtitle:** People, Surroundings & Shopping
**Goals:** Describing yourself, your belongings, and shopping.
**Grammar focus:** Articles (definite/indefinite); noun & adjective gender and number; possessive adjectives; demonstrative adjectives (*ce, cette, ces*).
**Vocab focus:** Family members; colors & physical descriptions; clothing & shopping.
**Pro-tip:** Gender is everything. Whenever you learn a noun, memorize its article with it (learn *la pomme*, not just *pomme*).

**Lesson 2.1 — Articles & gender**
Grammar note: Every French noun is masculine or feminine. Definite articles: *le* (m), *la* (f), *l'* (before a vowel), *les* (plural). Indefinite: *un* (m), *une* (f), *des* (plural). Always learn the article with the noun.
Examples:
- le livre, la table, l'ami, les enfants — the book, the table, the friend, the children.
- un chien, une maison, des fleurs — a dog, a house, some flowers.
- C'est une pomme. — It's an apple.
- Les chats sont mignons. — The cats are cute.
Vocab: le/la/les=the; un/une/des=a/some; un livre=a book; une table=a table; une maison=a house; un chien=a dog; un chat=a cat; une fleur=a flower; un enfant=a child.
Exercises:
- MCQ: Which article goes with "maison" (feminine)? [le, la, un] → la.
- Fill: "___ chien est grand. (the)" → Le.
- Flashcard: une maison / a house; les enfants / the children; un livre / a book.

**Lesson 2.2 — Adjectives & physical description**
Grammar note: Adjectives agree in gender and number with the noun. Most add -e for feminine and -s for plural: *petit → petite → petits → petites*. Many color/description adjectives come after the noun: *une robe rouge*.
Examples:
- Il est grand et brun. — He is tall and brown-haired.
- Elle est petite et blonde. — She is short and blonde.
- J'ai les yeux bleus. — I have blue eyes.
- Une voiture rouge. — A red car.
- Des chaussures noires. — Black shoes.
Vocab: grand(e)=tall/big; petit(e)=small; brun(e)=brown-haired; blond(e)=blonde; rouge=red; bleu(e)=blue; vert(e)=green; noir(e)=black; blanc(he)=white; les yeux=eyes; les cheveux=hair.
Exercises:
- Fill: "Elle est ___ . (petit, feminine)" → petite.
- MCQ: "une robe ___" (red) → rouge. [rouge, rouges, rouger] → rouge.
- Flashcard: grand / tall; les yeux / eyes; bleu / blue.

**Lesson 2.3 — Family, possessives & demonstratives**
Grammar note: Possessive adjectives agree with the thing owned: *mon/ma/mes* (my), *ton/ta/tes* (your), *son/sa/ses* (his/her), *notre/nos*, *votre/vos*, *leur/leurs*. Demonstratives: *ce* (m), *cette* (f), *ces* (pl) = this/that/these.
Examples:
- Voici ma mère et mon père. — Here are my mother and my father.
- C'est ta sœur ? — Is that your sister?
- Ses parents habitent à Paris. — His/her parents live in Paris.
- Cette robe est belle. — This dress is beautiful.
- Ces chaussures sont chères. — These shoes are expensive.
Vocab: la mère=mother; le père=father; la sœur=sister; le frère=brother; les parents=parents; mon/ma/mes=my; ton/ta/tes=your; son/sa/ses=his/her; ce/cette/ces=this/these; une robe=a dress; des chaussures=shoes; cher/chère=expensive.
Exercises:
- MCQ: "___ mère" (my, before feminine noun) → ma. [mon, ma, mes] → ma.
- Fill: "___ chaussures sont chères. (these)" → Ces.
- Flashcard: le frère / brother; ma mère / my mother; cher / expensive.

---

#### A1 · Module 3 — *Ma vie quotidienne*
**Subtitle:** Routines, Needs & Health
**Goals:** Talking about routines, hobbies, and physical state.
**Grammar focus:** Present tense of regular -er verbs; present tense of *faire*; negation (*ne... pas*); modal verbs (*vouloir, pouvoir, devoir*).
**Vocab focus:** Hobbies & days of the week; telling time; the body & health (*avoir mal à*).
**Pro-tip:** Leverage modals. *Vouloir, pouvoir, devoir* + an infinitive let you express complex ideas instantly: *Je veux manger* = I want to eat.

**Lesson 3.1 — Regular -er verbs & negation**
Grammar note: Most French verbs end in -er. Drop -er and add: -e, -es, -e, -ons, -ez, -ent. Example *parler*: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Negation wraps the verb: *ne ... pas* (je ne parle pas).
Examples:
- Je parle français. — I speak French.
- Nous mangeons à midi. — We eat at noon.
- Tu écoutes de la musique. — You listen to music.
- Je ne travaille pas le dimanche. — I don't work on Sundays.
- Ils habitent à Lyon. — They live in Lyon.
Vocab: parler=to speak; manger=to eat; écouter=to listen; travailler=to work; habiter=to live; aimer=to like/love; regarder=to watch; le dimanche=Sunday.
Exercises:
- Fill: "Je ___ français. (parler)" → parle.
- Fill: "Nous ___ à midi. (manger)" → mangeons.
- MCQ: Negate "Je travaille": [Je ne travaille pas, Je travaille ne pas, Ne je travaille pas] → Je ne travaille pas.
- Flashcard: parler / to speak; aimer / to like; travailler / to work.

**Lesson 3.2 — *Faire*, hobbies & days of the week**
Grammar note: *Faire* (to do/make): je fais, tu fais, il fait, nous faisons, vous faites, ils font. It's used for many activities and weather. Days of the week are lowercase in French.
Examples:
- Je fais du sport. — I do sports.
- Qu'est-ce que tu fais ? — What are you doing?
- Nous faisons la cuisine. — We cook.
- Le lundi, j'ai cours. — On Mondays, I have class.
- Le week-end, je fais du vélo. — On weekends, I ride a bike.
Vocab: faire=to do/make; faire du sport=to do sports; faire du vélo=to cycle; la cuisine=cooking; lundi=Monday; mardi=Tuesday; mercredi=Wednesday; jeudi=Thursday; vendredi=Friday; samedi=Saturday; dimanche=Sunday.
Exercises:
- Fill: "Nous ___ du sport. (faire)" → faisons.
- MCQ: Which day is "Wednesday"? [mardi, mercredi, jeudi] → mercredi.
- Flashcard: faire / to do; le vélo / bike; samedi / Saturday.

**Lesson 3.3 — Telling time, health & modal verbs**
Grammar note: Telling time: *Il est huit heures* (It's 8 o'clock), *Il est midi* (noon). For health, use *avoir mal à* + body part: *J'ai mal à la tête* (I have a headache). Modals + infinitive: *vouloir* (to want), *pouvoir* (can), *devoir* (must): *Je veux dormir, Je peux venir, Je dois partir.*
Examples:
- Il est quelle heure ? — What time is it?
- Il est trois heures et demie. — It's half past three.
- J'ai mal à la tête. — I have a headache.
- Je veux manger. — I want to eat.
- Tu peux m'aider ? — Can you help me?
- Je dois partir. — I must leave.
Vocab: l'heure=hour/time; midi=noon; minuit=midnight; et demie=half past; avoir mal à=to have pain in; la tête=head; le ventre=stomach; vouloir=to want; pouvoir=can; devoir=must.
Exercises:
- MCQ: "J'ai mal ___ tête." → à la. [à la, au, à les] → à la.
- Fill: "Je ___ manger. (vouloir, je)" → veux.
- Fill: "Tu ___ m'aider? (pouvoir, tu)" → peux.
- Flashcard: la tête / head; vouloir / to want; midi / noon.

---

#### A1 · Module 4 — *Sortir et Explorer*
**Subtitle:** Navigation & Transactions
**Goals:** Going places, giving directions, and ordering food.
**Grammar focus:** Present tense of *aller*; interrogatives (*qui, que, où, quand*); common prepositions; the imperative mood (commands).
**Vocab focus:** Food & weather; places in the city; directions & transport.
**Pro-tip:** *Aller* + à/au/aux tells where you're going: *Je vais au marché* (I go to the market). Memorize *à + le = au*, *à + les = aux*.

**Lesson 4.1 — *Aller* & places in the city**
Grammar note: *Aller* (to go): je vais, tu vas, il va, nous allons, vous allez, ils vont. With places, *à* contracts: *à + le = au*, *à + les = aux*, but *à la* and *à l'* stay. *Je vais au cinéma, à la plage, à l'école.*
Examples:
- Je vais à Paris. — I'm going to Paris.
- Nous allons au restaurant. — We're going to the restaurant.
- Tu vas à la banque ? — Are you going to the bank?
- Ils vont à l'école. — They go to school.
- On va aux magasins. — We're going to the shops.
Vocab: aller=to go; le cinéma=cinema; le restaurant=restaurant; la banque=bank; l'école=school; le marché=market; la gare=train station; la rue=street; la ville=city.
Exercises:
- Fill: "Je ___ au cinéma. (aller)" → vais.
- MCQ: "Je vais ___ restaurant." → au. [à le, au, à la] → au.
- Flashcard: aller / to go; la gare / train station; le marché / market.

**Lesson 4.2 — Questions & directions**
Grammar note: Question words: *qui* (who), *que/qu'est-ce que* (what), *où* (where), *quand* (when), *comment* (how), *pourquoi* (why), *combien* (how much). Directions use prepositions: *à droite* (right), *à gauche* (left), *tout droit* (straight ahead).
Examples:
- Où est la gare ? — Where is the station?
- Qu'est-ce que tu fais ? — What are you doing?
- Quand est-ce qu'on part ? — When do we leave?
- Tournez à droite. — Turn right.
- Continuez tout droit. — Continue straight ahead.
Vocab: qui=who; que=what; où=where; quand=when; comment=how; pourquoi=why; combien=how much; à droite=right; à gauche=left; tout droit=straight ahead.
Exercises:
- MCQ: Which word means "where"? [qui, où, quand] → où.
- Fill: "___ est la gare? (where)" → Où.
- Flashcard: quand / when; à gauche / left; combien / how much.

**Lesson 4.3 — The imperative, food & weather**
Grammar note: The imperative gives commands using tu/nous/vous forms without the pronoun: *Mange !* (Eat!), *Mangeons !* (Let's eat!), *Mangez !* (Eat! formal/plural). -er verbs drop the -s in the tu form. Weather uses *il fait*: *Il fait beau* (It's nice).
Examples:
- Mangez vos légumes ! — Eat your vegetables!
- Écoutons de la musique. — Let's listen to music.
- Je voudrais un café, s'il vous plaît. — I'd like a coffee, please.
- Il fait beau aujourd'hui. — The weather is nice today.
- Il pleut. — It's raining.
Vocab: le café=coffee; le pain=bread; l'eau=water; un légume=a vegetable; il fait beau=it's nice; il fait froid=it's cold; il fait chaud=it's hot; il pleut=it's raining; il neige=it's snowing.
Exercises:
- MCQ: Command form of "manger" (vous): [mangez, mangé, manger] → mangez.
- Fill: "Il ___ beau aujourd'hui. (faire)" → fait.
- Flashcard: le pain / bread; il pleut / it's raining; l'eau / water.

---

#### A1 · Module 5 — *Le Temps Qui Passe*
**Subtitle:** Basic Time Travel
**Goals:** Expressing near future and recent past events.
**Grammar focus:** Le futur proche (*aller* + infinitive); le passé récent (*venir de* + infinitive).
**Vocab focus:** Time markers (*demain, hier, bientôt*, etc.).
**Pro-tip:** You already know *aller*! Add an infinitive and you can talk about the future: *Je vais manger* = I'm going to eat. Add *venir de* + infinitive for the recent past.

**Lesson 5.1 — Le futur proche**
Grammar note: The near future = conjugated *aller* + infinitive. *Je vais partir* (I'm going to leave). Negate by wrapping *aller*: *Je ne vais pas partir.* Use it for plans and intentions.
Examples:
- Je vais voyager en France. — I'm going to travel to France.
- Nous allons manger au restaurant. — We're going to eat at the restaurant.
- Tu vas réussir ! — You're going to succeed!
- Il va pleuvoir demain. — It's going to rain tomorrow.
- Je ne vais pas travailler ce week-end. — I'm not going to work this weekend.
Vocab: demain=tomorrow; bientôt=soon; ce soir=tonight; la semaine prochaine=next week; plus tard=later; voyager=to travel; réussir=to succeed.
Exercises:
- Fill: "Je ___ manger. (aller, near future)" → vais.
- MCQ: "Nous ___ voyager." → allons. [allons, allez, vont] → allons.
- Flashcard: demain / tomorrow; bientôt / soon; ce soir / tonight.

**Lesson 5.2 — Le passé récent & time markers**
Grammar note: The recent past = conjugated *venir de* + infinitive. *Je viens de manger* (I just ate). *Venir*: je viens, tu viens, il vient, nous venons, vous venez, ils viennent. Time markers anchor when things happen.
Examples:
- Je viens de finir mon travail. — I just finished my work.
- Elle vient d'arriver. — She just arrived.
- Nous venons de manger. — We just ate.
- Hier, j'ai parlé avec Marie. — Yesterday I spoke with Marie.
- Il vient de partir. — He just left.
Vocab: hier=yesterday; venir de=to have just; finir=to finish; arriver=to arrive; partir=to leave; tout à l'heure=a moment ago; déjà=already.
Exercises:
- Fill: "Je ___ de manger. (venir, je)" → viens.
- MCQ: "Elle ___ d'arriver." → vient. [viens, vient, venons] → vient.
- Flashcard: hier / yesterday; venir de / to have just; déjà / already.

---

### LEVEL A2 — "DELF A2 French: Mastering Everyday Communication"
**Objective:** Handle simple communication in everyday situations and become confident in basic social contexts.
**Accent:** green

---

#### A2 · Module 1 — *Raconter le Passé*
**Subtitle:** Telling Stories
**Goals:** Recounting past events, weekend recaps, and simple biographies.
**Grammar focus:** The passé composé; auxiliary verbs *avoir* and *être* (Vandertramp verbs); past participle agreement.
**Vocab focus:** Time markers (*hier, la semaine dernière*); life events; connectors (*d'abord, puis, enfin*).
**Pro-tip:** Master the passé composé — it's the heavyweight champion of A2. Knowing which verbs take *être* vs *avoir* is crucial.

**Lesson 1.1 — The passé composé with *avoir***
Grammar note: The passé composé = auxiliary (*avoir*/*être*) + past participle. Most verbs use *avoir*. -er verbs form the participle in -é (parler → parlé), -ir verbs in -i (finir → fini), many -re verbs in -u (vendre → vendu). *J'ai mangé* = I ate / I have eaten.
Examples:
- J'ai mangé une pizza. — I ate a pizza.
- Tu as fini tes devoirs ? — Did you finish your homework?
- Nous avons regardé un film. — We watched a film.
- Ils ont visité Paris. — They visited Paris.
- Elle a parlé avec le médecin. — She spoke with the doctor.
Vocab: hier=yesterday; la semaine dernière=last week; manger→mangé=ate; finir→fini=finished; regarder→regardé=watched; visiter→visité=visited; voir→vu=saw; faire→fait=did.
Exercises:
- Fill: "J'___ mangé. (avoir auxiliary)" → ai.
- MCQ: Past participle of "finir": [fini, finé, finu] → fini.
- Flashcard: la semaine dernière / last week; vu / saw; fait / did.

**Lesson 1.2 — The passé composé with *être* (Vandertramp)**
Grammar note: A set of movement/state-change verbs use *être* as auxiliary (Dr & Mrs Vandertramp: aller, venir, monter, descendre, entrer, sortir, arriver, partir, naître, mourir, rester, tomber, etc.). With *être*, the participle agrees with the subject: *Elle est allée*, *Ils sont allés*.
Examples:
- Je suis allé(e) au cinéma. — I went to the cinema.
- Elle est arrivée à midi. — She arrived at noon.
- Nous sommes partis tôt. — We left early.
- Ils sont nés en France. — They were born in France.
- Tu es resté à la maison ? — Did you stay home?
Vocab: aller→allé=went; venir→venu=came; arriver→arrivé=arrived; partir→parti=left; rester→resté=stayed; naître→né=born; sortir→sorti=went out; tomber→tombé=fell.
Exercises:
- MCQ: "Elle est ___ au cinéma." (agreement) → allée. [allé, allée, allés] → allée.
- Fill: "Nous ___ partis. (être auxiliary, nous)" → sommes.
- Flashcard: allé / went; arrivé / arrived; resté / stayed.

**Lesson 1.3 — Connectors & sequencing a story**
Grammar note: To turn choppy sentences into a narrative, use connectors: *d'abord* (first), *ensuite/puis* (then), *enfin* (finally), *parce que* (because), *donc* (so), *mais* (but). These boost your DELF marks significantly.
Examples:
- D'abord, je me suis levé. — First, I got up.
- Ensuite, j'ai pris le petit-déjeuner. — Then I had breakfast.
- Puis, je suis allé au travail. — Then I went to work.
- Enfin, je suis rentré le soir. — Finally, I came home in the evening.
- Je suis resté parce que j'étais fatigué. — I stayed because I was tired.
Vocab: d'abord=first; ensuite=then/next; puis=then; enfin=finally; parce que=because; donc=so/therefore; mais=but; un événement=an event; la naissance=birth.
Exercises:
- MCQ: Which connector means "finally"? [d'abord, puis, enfin] → enfin.
- Fill: "Je suis resté ___ j'étais fatigué. (because)" → parce que.
- Flashcard: d'abord / first; ensuite / then; mais / but.

---

#### A2 · Module 2 — *Ma Journée Typique*
**Subtitle:** Daily Life & Rules
**Goals:** Describing habits, household chores, and rules.
**Grammar focus:** Reflexive verbs (*les verbes pronominaux*); negation with reflexive verbs; obligations & prohibitions (*Il faut, Il est interdit de*).
**Vocab focus:** Daily routine actions; household chores; adverbs of frequency.
**Pro-tip:** Reflexive verbs describe actions you do to yourself: *Je me lève* (I get up). The reflexive pronoun (me, te, se, nous, vous, se) goes before the verb.

**Lesson 2.1 — Reflexive verbs & daily routine**
Grammar note: Reflexive (pronominal) verbs include a pronoun matching the subject: je me, tu te, il se, nous nous, vous vous, ils se. *Se lever*: je me lève, tu te lèves, il se lève. Used heavily for daily routines.
Examples:
- Je me réveille à sept heures. — I wake up at seven.
- Tu te laves les mains. — You wash your hands.
- Elle s'habille rapidement. — She gets dressed quickly.
- Nous nous couchons tard. — We go to bed late.
- Ils se reposent le dimanche. — They rest on Sundays.
Vocab: se réveiller=to wake up; se lever=to get up; se laver=to wash; s'habiller=to get dressed; se coucher=to go to bed; se reposer=to rest; se brosser les dents=to brush teeth.
Exercises:
- Fill: "Je ___ lève à sept heures. (reflexive pronoun)" → me.
- MCQ: "Nous ___ couchons tard." → nous. [me, nous, se] → nous.
- Flashcard: se réveiller / to wake up; s'habiller / to get dressed; se coucher / to go to bed.

**Lesson 2.2 — Negation with reflexives & frequency**
Grammar note: With reflexives, *ne ... pas* wraps both the pronoun and the verb: *Je ne me lève pas tôt.* Adverbs of frequency: *toujours* (always), *souvent* (often), *parfois* (sometimes), *rarement* (rarely), *jamais* (never, with *ne*).
Examples:
- Je ne me couche pas tard. — I don't go to bed late.
- Il ne se rase jamais. — He never shaves.
- Nous nous levons toujours tôt. — We always get up early.
- Elle se repose souvent. — She rests often.
- Tu te brosses parfois les dents le soir ? — Do you sometimes brush your teeth at night?
Vocab: toujours=always; souvent=often; parfois=sometimes; rarement=rarely; ne...jamais=never; tôt=early; tard=late; se raser=to shave.
Exercises:
- MCQ: "Il ___ se rase jamais." → ne. [ne, pas, jamais] → ne.
- Fill: "Nous nous levons ___ tôt. (always)" → toujours.
- Flashcard: souvent / often; jamais / never; tard / late.

**Lesson 2.3 — Chores, obligations & prohibitions**
Grammar note: Express obligation impersonally with *Il faut* + infinitive (one must) and prohibition with *Il est interdit de* + infinitive (it is forbidden to). *Devoir* + infinitive also expresses obligation personally.
Examples:
- Il faut faire la vaisselle. — One must do the dishes.
- Il faut ranger ta chambre. — You must tidy your room.
- Il est interdit de fumer ici. — Smoking is forbidden here.
- Je dois passer l'aspirateur. — I have to vacuum.
- Il ne faut pas être en retard. — One must not be late.
Vocab: faire la vaisselle=to do dishes; ranger=to tidy; passer l'aspirateur=to vacuum; faire le ménage=to clean; le linge=laundry; il faut=one must; il est interdit de=it's forbidden to.
Exercises:
- MCQ: "___ faire la vaisselle." (one must) → Il faut. [Il faut, Il est, Il a] → Il faut.
- Fill: "Il est ___ de fumer ici. (forbidden)" → interdit.
- Flashcard: ranger / to tidy; le ménage / housework; il faut / one must.

---

#### A2 · Module 3 — *Achats et Santé*
**Subtitle:** Needs & Well-being
**Goals:** Running errands, groceries, and visiting the doctor.
**Grammar focus:** Partitive articles (*du, de la, des*); direct/indirect object pronouns (*le, la, les, lui, leur*); the pronouns *en* and *y*.
**Vocab focus:** Shopping & food; health & doctor visits; broader adjectives/adverbs.
**Pro-tip:** Object pronouns replace nouns to avoid repetition and go before the verb: *Je le vois* (I see it/him). *Lui/leur* replace "to someone."

**Lesson 3.1 — Partitive articles & food shopping**
Grammar note: Partitives express "some/any" of an uncountable thing: *du* (m), *de la* (f), *de l'* (vowel), *des* (pl). After a negative, they all become *de*: *Je ne mange pas de viande.*
Examples:
- Je voudrais du pain. — I'd like some bread.
- Elle achète de la confiture. — She buys some jam.
- Nous prenons de l'eau. — We're having some water.
- Il y a des fruits sur la table. — There is fruit on the table.
- Je ne bois pas de café. — I don't drink coffee.
Vocab: du/de la/des=some; le pain=bread; la confiture=jam; la viande=meat; les fruits=fruit; les légumes=vegetables; le marché=market; acheter=to buy; coûter=to cost.
Exercises:
- MCQ: "Je voudrais ___ pain." → du. [du, de la, des] → du.
- Fill: "Je ne bois pas ___ café. (negative partitive)" → de.
- Flashcard: la viande / meat; acheter / to buy; la confiture / jam.

**Lesson 3.2 — Object pronouns (COD/COI)**
Grammar note: Direct object pronouns (COD): *me, te, le, la, nous, vous, les*. Indirect object pronouns (COI, "to someone"): *me, te, lui, nous, vous, leur*. They go before the conjugated verb: *Je le vois, Je lui parle.*
Examples:
- Tu vois Marie ? Oui, je la vois. — Do you see Marie? Yes, I see her.
- Je téléphone à mes parents. → Je leur téléphone. — I call my parents → I call them.
- Tu aimes ce livre ? Je l'adore. — Do you like this book? I love it.
- Il nous invite à dîner. — He invites us to dinner.
- Je lui donne un cadeau. — I give him/her a gift.
Vocab: le/la/les=him/her/it/them (direct); lui=to him/her; leur=to them; voir=to see; donner=to give; téléphoner à=to call; inviter=to invite; un cadeau=a gift.
Exercises:
- MCQ: "Je ___ parle à mes amis." (to them) → leur. [les, leur, lui] → leur.
- Fill: "Tu vois Marie? Oui, je ___ vois. (her)" → la.
- Flashcard: lui / to him-her; leur / to them; donner / to give.

**Lesson 3.3 — The pronouns *en* and *y*, & the doctor**
Grammar note: *En* replaces "de + thing" or quantities: *J'en veux* (I want some). *Y* replaces "à + place/thing": *J'y vais* (I'm going there). Both go before the verb. Useful at the doctor's and shops.
Examples:
- Tu veux des pommes ? Oui, j'en veux. — Do you want apples? Yes, I want some.
- Tu vas à la pharmacie ? J'y vais maintenant. — Going to the pharmacy? I'm going there now.
- J'ai mal à la gorge. — I have a sore throat.
- Le médecin me donne une ordonnance. — The doctor gives me a prescription.
- Il y en a beaucoup. — There are a lot of them.
Vocab: en=some/of it; y=there; la pharmacie=pharmacy; le médecin=doctor; une ordonnance=prescription; la gorge=throat; être malade=to be sick; un médicament=medicine.
Exercises:
- MCQ: "Tu vas à Paris? J'___ vais." → y. [en, y, le] → y.
- Fill: "Tu veux du café? Oui, j'___ veux. (some)" → en.
- Flashcard: la pharmacie / pharmacy; une ordonnance / prescription; être malade / to be sick.

---

#### A2 · Module 4 — *En Voyage*
**Subtitle:** Travel & Navigation
**Goals:** Planning vacations, booking tickets, and navigating.
**Grammar focus:** Le futur proche for upcoming plans; broader prepositions (cities/countries); relative pronouns (*qui, que, où*).
**Vocab focus:** Transportation; geography; travel accommodations.
**Pro-tip:** Prepositions with places follow gender: *à* + city (*à Paris*), *en* + feminine country (*en France*), *au* + masculine country (*au Japon*), *aux* + plural (*aux États-Unis*).

**Lesson 4.1 — Future plans & prepositions of place**
Grammar note: Use *aller* + infinitive for trip plans. Place prepositions: *à* + city, *en* + feminine/vowel country, *au* + masculine country, *aux* + plural country. *Je vais en Italie, au Canada, aux Pays-Bas.*
Examples:
- Je vais voyager en Espagne. — I'm going to travel to Spain.
- Nous allons visiter le Japon. — We're going to visit Japan.
- Il va à Londres en train. — He's going to London by train.
- Elles vont aux États-Unis. — They're going to the United States.
- On va réserver un hôtel. — We're going to book a hotel.
Vocab: en France=in/to France; au Japon=in/to Japan; aux États-Unis=to the USA; voyager=to travel; réserver=to book; un hôtel=hotel; un billet=ticket; un avion=plane; un train=train.
Exercises:
- MCQ: "Je vais ___ France." → en. [au, en, à] → en.
- Fill: "Nous ___ visiter le Japon. (aller, nous)" → allons.
- Flashcard: réserver / to book; un billet / ticket; un avion / plane.

**Lesson 4.2 — Relative pronouns**
Grammar note: Relative pronouns join two clauses. *Qui* = subject (who/which/that): *l'homme qui parle*. *Que* = object (whom/which/that): *le livre que je lis*. *Où* = where/when: *la ville où j'habite*.
Examples:
- C'est le train qui va à Paris. — It's the train that goes to Paris.
- Voici l'hôtel que j'ai réservé. — Here's the hotel that I booked.
- La ville où je suis né est petite. — The city where I was born is small.
- C'est une personne qui voyage beaucoup. — That's a person who travels a lot.
- Le pays que je préfère, c'est l'Italie. — The country I prefer is Italy.
Vocab: qui=who/that (subject); que=that/whom (object); où=where; un pays=country; une ville=city; une personne=person; préférer=to prefer.
Exercises:
- MCQ: "Le train ___ va à Paris." (subject) → qui. [qui, que, où] → qui.
- Fill: "Voici l'hôtel ___ j'ai réservé. (object)" → que.
- Flashcard: un pays / country; préférer / to prefer; une ville / city.

**Lesson 4.3 — Transport & accommodation vocabulary**
Grammar note: Combine what you know to handle real travel transactions: booking, asking prices, and getting around. Useful phrase: *Je voudrais réserver...* (I'd like to book...).
Examples:
- Je voudrais réserver une chambre. — I'd like to book a room.
- Le train part à quelle heure ? — What time does the train leave?
- C'est combien, un aller-retour ? — How much is a round trip?
- Où est l'arrêt de bus ? — Where is the bus stop?
- Nous prenons l'avion demain. — We're taking the plane tomorrow.
Vocab: une chambre=a room; un aller-retour=round trip; un aller simple=one-way; l'arrêt de bus=bus stop; la gare=station; l'aéroport=airport; la valise=suitcase; le passeport=passport.
Exercises:
- MCQ: What is "un aller-retour"? [one-way, round trip, ticket office] → round trip.
- Fill: "Je voudrais ___ une chambre. (to book)" → réserver.
- Flashcard: la valise / suitcase; l'aéroport / airport; le passeport / passport.

---

#### A2 · Module 5 — *Mon Opinion*
**Subtitle:** Opinions & Requests
**Goals:** Expressing preferences, comparisons, and polite requests.
**Grammar focus:** Comparatives and superlatives; introduction to the imparfait (background context); le conditionnel présent (polite requests: *Je voudrais, Pourriez-vous*).
**Vocab focus:** Entertainment & media; consumer goods; opinion phrases (*À mon avis...*).
**Pro-tip:** Embrace circumlocution. If you forget a word in the speaking exam, describe what it does ("the thing where I put my money" for wallet). Examiners award points for this agility!

**Lesson 5.1 — Comparatives & superlatives**
Grammar note: Comparatives: *plus ... que* (more than), *moins ... que* (less than), *aussi ... que* (as ... as). Superlatives: *le/la plus ...*, *le/la moins ...*. Irregular: *bon → meilleur* (better), *bien → mieux*.
Examples:
- Ce film est plus intéressant que l'autre. — This film is more interesting than the other.
- Elle est aussi grande que moi. — She is as tall as me.
- C'est le meilleur restaurant de la ville. — It's the best restaurant in town.
- Ce livre est moins cher que celui-là. — This book is cheaper than that one.
- Paris est la plus belle ville. — Paris is the most beautiful city.
Vocab: plus...que=more than; moins...que=less than; aussi...que=as...as; meilleur=better; le/la plus=the most; intéressant=interesting; un film=a film; une émission=a show.
Exercises:
- MCQ: "Elle est ___ grande que moi." (as...as) → aussi. [plus, aussi, moins] → aussi.
- Fill: "C'est le ___ restaurant. (best, irregular)" → meilleur.
- Flashcard: plus que / more than; meilleur / better; un film / a film.

**Lesson 5.2 — Introduction to the imparfait**
Grammar note: The imparfait describes background, habits, and ongoing past states. Form: take the *nous* present form, drop -ons, add -ais, -ais, -ait, -ions, -iez, -aient. *Parler → parlais.* *Être* is irregular: j'étais. Used for "was/used to/were ...ing."
Examples:
- Quand j'étais petit, j'habitais à Nice. — When I was little, I lived in Nice.
- Il faisait beau ce jour-là. — The weather was nice that day.
- Nous regardions la télé tous les soirs. — We used to watch TV every evening.
- Elle était fatiguée. — She was tired.
- Avant, je jouais au foot. — Before, I used to play football.
Vocab: l'imparfait=imperfect tense; quand=when; avant=before; tous les jours=every day; j'étais=I was; je faisais=I was doing; il y avait=there was/were.
Exercises:
- Fill: "Quand j'___ petit... (être, imparfait, je)" → étais.
- MCQ: The imparfait is used for: [a single finished action, background/habits, the future] → background/habits.
- Flashcard: avant / before; j'étais / I was; quand / when.

**Lesson 5.3 — Le conditionnel & polite requests**
Grammar note: The present conditional makes requests polite and expresses wishes. Form: infinitive (or future stem) + imparfait endings. Key polite forms: *Je voudrais* (I would like), *Pourriez-vous* (could you), *J'aimerais* (I would like). Opinion phrases: *À mon avis* (in my opinion), *Je pense que* (I think that).
Examples:
- Je voudrais un café, s'il vous plaît. — I would like a coffee, please.
- Pourriez-vous m'aider ? — Could you help me?
- J'aimerais voyager en Asie. — I would like to travel to Asia.
- À mon avis, ce film est excellent. — In my opinion, this film is excellent.
- Je pense que c'est une bonne idée. — I think it's a good idea.
Vocab: je voudrais=I would like; pourriez-vous=could you; j'aimerais=I'd like; à mon avis=in my opinion; je pense que=I think that; je trouve que=I find that; d'accord=agreed.
Exercises:
- MCQ: Most polite way to order: [Je veux, Je voudrais, Donne-moi] → Je voudrais.
- Fill: "___ -vous m'aider? (could, polite)" → Pourriez.
- Flashcard: à mon avis / in my opinion; j'aimerais / I would like; d'accord / agreed.

---

## Final deliverables

- A working Vite dev server (`npm run dev`).
- All 10 modules and their lessons fully populated from the content above.
- Working MCQ, fill-in-the-blank, and flashcard exercises with feedback.
- Module quizzes that mark completion in localStorage.
- A dashboard with progress bars and a global vocab review page.
- A short `README.md` explaining how to run, build, and deploy.

Build it now, then print the run instructions.
