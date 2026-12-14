// ============================================================
// National Test Practice – English 1 – extra LANGUAGE USE exercises
// Loaded after data.js. Add new language use exercises here.
// ============================================================

const WORDS_INSTR = "Below there are twelve explanations of words. Read them and decide which word is explained. Choose the word from the list. There are many more words than explanations, so you cannot use all the words.";
const OWG_INSTR = "In the following sentences there are gaps. Fill each gap with ONE word. The word should be grammatically correct and make sense in the context. Remember to check your spelling.";
const CLOZE_INSTR = "Read the following text. There are a number of words missing. Write ONE word in each gap. The word should make sense in the context and fit in grammatically. Remember to check your spelling.";
const MCCLOZE_INSTR = "Read the following text. A number of words have been left out. For each gap there are four alternatives. Choose the best alternative – A, B, C or D.";

DATA.exercises.push(

  // ---------------------------------------------------------
  // WORD EXPLANATIONS
  // ---------------------------------------------------------
  {
    id: "words-c",
    type: "words",
    title: "Can You Find the Word? C",
    instructions: WORDS_INSTR,
    words: ["anchor", "attic", "axe", "beard", "bin", "brick", "cliff", "cushion", "dentist", "desert", "fountain", "gate", "glove", "helmet", "hive", "kettle", "nest", "oar", "plumber", "saddle", "tap", "wheelbarrow"],
    items: [
      { def: "A heavy metal object dropped from a boat into the water to stop it from moving", answer: "anchor" },
      { def: "A room at the top of a house, just under the roof", answer: "attic" },
      { def: "Hair that grows on the chin and cheeks of a man", answer: "beard" },
      { def: "A hard block of baked clay used for building walls", answer: "brick" },
      { def: "A high, steep area of rock, often next to the sea", answer: "cliff" },
      { def: "A large area of land with very little rain and few plants", answer: "desert" },
      { def: "A piece of clothing that covers your hand, with a separate part for each finger", answer: "glove" },
      { def: "A hard hat that protects your head", answer: "helmet" },
      { def: "A structure where bees live", answer: "hive" },
      { def: "A container used for boiling water", answer: "kettle" },
      { def: "A person whose job is to fit and repair water pipes", answer: "plumber" },
      { def: "A seat on a horse or a bicycle", answer: "saddle" }
    ]
  },
  {
    id: "words-d",
    type: "words",
    title: "Can You Find the Word? D",
    instructions: WORDS_INSTR,
    words: ["advice", "alarm", "apology", "audience", "bet", "crime", "delay", "fault", "guest", "habit", "harvest", "heir", "loan", "nephew", "rumour", "shelter", "strike", "survey", "tide", "trap", "volunteer", "warning"],
    items: [
      { def: "Something you do regularly, often without thinking about it", answer: "habit" },
      { def: "A period of time when you have to wait longer than expected", answer: "delay" },
      { def: "A person who offers to do a job without being paid", answer: "volunteer" },
      { def: "The son of your brother or sister", answer: "nephew" },
      { def: "Money that you borrow and must pay back", answer: "loan" },
      { def: "A story that is passed from person to person but may not be true", answer: "rumour" },
      { def: "The people who watch or listen to a concert, film or play", answer: "audience" },
      { def: "A time when workers refuse to work, usually to get better pay", answer: "strike" },
      { def: "The time when crops are gathered from the fields", answer: "harvest" },
      { def: "A place that protects you from bad weather or danger", answer: "shelter" },
      { def: "Words saying that you are sorry for something you have done", answer: "apology" },
      { def: "The regular rise and fall of the level of the sea", answer: "tide" }
    ]
  },
  {
    id: "words-e",
    type: "words",
    title: "Can You Find the Word? E",
    instructions: WORDS_INSTR,
    words: ["bruise", "cash", "chef", "coach", "crew", "flag", "frame", "hammer", "landlord", "lock", "needle", "net", "path", "pupil", "saw", "screen", "shore", "stamp", "tent", "thread", "waiter", "wallet"],
    items: [
      { def: "A dark mark on the skin caused by a hit or a fall", answer: "bruise" },
      { def: "All the people who work on a ship or a plane", answer: "crew" },
      { def: "A piece of cloth with a pattern that represents a country", answer: "flag" },
      { def: "The border of wood or metal around a picture", answer: "frame" },
      { def: "A tool with a heavy metal head, used for hitting nails", answer: "hammer" },
      { def: "A person who owns a house or flat and rents it to others", answer: "landlord" },
      { def: "A narrow way for walking through a park or a forest", answer: "path" },
      { def: "A tool with a sharp edge of metal teeth, used for cutting wood", answer: "saw" },
      { def: "The land along the edge of the sea or a lake", answer: "shore" },
      { def: "A small flat case for carrying money and cards", answer: "wallet" },
      { def: "A long thin piece of cotton used for sewing", answer: "thread" },
      { def: "A small piece of paper you stick on a letter to show that you have paid to send it", answer: "stamp" }
    ]
  },

  // ---------------------------------------------------------
  // ONE-WORD GAPS
  // ---------------------------------------------------------
  {
    id: "owg-c",
    type: "owg",
    title: "One-Word Gaps C",
    instructions: OWG_INSTR,
    items: [
      { text: "Hurry up! The bus leaves in five minutes and we can’t afford to ___ it.", answers: ["miss"] },
      { text: "I’ve been looking ___ my glasses all morning. Have you seen them?", answers: ["for"] },
      { text: "Ella: How was the exam?\nJosh: Not bad. It was much easier ___ I had expected.", answers: ["than"] },
      { text: "He’s very good ___ maths, but he finds languages difficult.", answers: ["at"] },
      { text: "It’s getting late. I think it’s ___ we went home.", answers: ["time"] },
      { text: "She didn’t want to go to the party, but in the ___ she had a great time.", answers: ["end"] },
      { text: "Could you keep an ___ on my bag while I go to the toilet?", answers: ["eye"] },
      { text: "Mia: Shall we order pizza?\nLeo: Good ___! I’m starving.", answers: ["idea", "thinking", "plan"] },
      { text: "My little brother takes ___ my dad – they both love fishing and hate shopping.", answers: ["after"] },
      { text: "I’m sorry, I didn’t do it ___ purpose. It was an accident.", answers: ["on"] }
    ]
  },
  {
    id: "owg-d",
    type: "owg",
    title: "One-Word Gaps D",
    instructions: OWG_INSTR,
    items: [
      { text: "The weather was terrible, so the match was called ___.", answers: ["off"] },
      { text: "Don’t worry about the money. You can pay me ___ next week.", answers: ["back"] },
      { text: "Sam: Did you enjoy the concert?\nLisa: Yes, it was ___ worth the long wait.", answers: ["well", "definitely", "totally", "really", "absolutely", "certainly", "so", "completely"] },
      { text: "I’d rather walk ___ take the bus on a sunny day like this.", answers: ["than"] },
      { text: "Nobody knows for ___ what happened that night.", answers: ["sure", "certain"] },
      { text: "You can borrow my laptop as long as you take good ___ of it.", answers: ["care"] },
      { text: "We were so tired that we could hardly keep our eyes ___.", answers: ["open"] },
      { text: "I can’t make up my ___ whether to study in Lund or Uppsala.", answers: ["mind"] },
      { text: "He has a part-time job as ___ as going to school.", answers: ["well"] },
      { text: "Teacher: That’s the third time you’ve been late this week, Anna. Don’t let it happen ___.", answers: ["again"] }
    ]
  },
  {
    id: "owg-e",
    type: "owg",
    title: "One-Word Gaps E",
    instructions: OWG_INSTR,
    items: [
      { text: "My grandmother is 90, but she is still in very good ___.", answers: ["health", "shape", "condition"] },
      { text: "Tom: Is the shop open on Sundays?\nKate: I’m not sure. I’ll find ___.", answers: ["out"] },
      { text: "I’m really looking ___ to the summer holidays.", answers: ["forward"] },
      { text: "You can’t smoke here. It’s ___ the rules.", answers: ["against"] },
      { text: "She was born in Kenya but grew ___ in Sweden.", answers: ["up"] },
      { text: "The twins look so alike that I can never tell them ___.", answers: ["apart"] },
      { text: "I don’t have any cash ___ me. Can I pay by card?", answers: ["on", "with"] },
      { text: "Jake: Have you heard from Emma lately?\nRuby: No, we lost ___ after she moved to Spain.", answers: ["touch", "contact"] },
      { text: "It’s no good shouting at him. He won’t change his mind ___ matter what you say.", answers: ["no"] },
      { text: "I’ve told you a hundred times – take your shoes ___ before you come in!", answers: ["off"] }
    ]
  },

  // ---------------------------------------------------------
  // TEXT WITH GAPS – WRITE THE WORD
  // ---------------------------------------------------------
  {
    id: "cloze-interview",
    type: "cloze",
    title: "My First Job Interview",
    instructions: CLOZE_INSTR,
    text: [
      "I will never forget my first job interview. I was sixteen and had applied [1] a summer job at a garden centre near our house. My mother had made me practise answering questions [2] whole evening before, and I had ironed a shirt for the first time in my [3].",
      "The next morning I set [4] in plenty of time, but I had not counted on the rain. By the time I arrived, I was [5] wet that the receptionist offered me a towel. I was still drying my hair [6] the manager, a tall woman with very short grey hair, came out to meet me. She looked at me for a moment and then asked if I had walked [7] the way.",
      "The interview went quite well at first. I told her I was hard-working and good [8] following instructions. Then she asked me [9] my favourite plant was. I had prepared answers to many questions, but not to that [10]. I panicked and said “trees”, [11] was not, it turned out, the answer she was looking for. There was a long silence. Then she began to laugh, and I laughed too, mostly [12] I did not know what else to do.",
      "To my great surprise, I got the job. On my first day I asked the manager [13] she had chosen me. She said that anybody [14] was willing to walk two miles in the rain for a job at a garden centre must really want [15]. Besides, she added, most people who came for interviews tried [16] hard to impress her. “You were the first one [17] make me laugh.”",
      "I worked there for three summers. I learnt a great [18] about plants – and I still think trees are a perfectly good answer."
    ],
    answers: {
      1: ["for"],
      2: ["the", "all"],
      3: ["life"],
      4: ["off", "out"],
      5: ["so"],
      6: ["when", "as"],
      7: ["all"],
      8: ["at"],
      9: ["what", "which"],
      10: ["one"],
      11: ["which"],
      12: ["because", "since", "as"],
      13: ["why"],
      14: ["who", "that"],
      15: ["it"],
      16: ["too", "so", "very", "really"],
      17: ["to"],
      18: ["deal"]
    }
  },
  {
    id: "cloze-phones",
    type: "cloze",
    title: "A Week Without Phones",
    instructions: CLOZE_INSTR,
    text: [
      "Last month our class took part in an experiment. For one week, we were not allowed to use our phones [1] all after six o’clock in the evening. Our teacher said she wanted to find [2] how much time we really spent on social media. Most of us thought it would be easy. We [3] wrong.",
      "On the first evening I picked up my phone at least twenty times [4] remembering that I was not supposed to use it. My hand seemed to reach for it on its [5]. I did not know what to do with [6]. In the end I did something I had not done for years: I read a whole book from beginning to [7].",
      "By Wednesday, things had [8] easier. My friend Jonas, [9] usually spends hours playing games online, started going for runs [10] his dad. Another classmate, Leila, said she had slept better than she had done [11] months. Not everybody enjoyed it, [12]. Several students complained that they felt left [13] because they did not know what their friends were talking about.",
      "At the end of the week, we wrote down what we had learnt. Most of us agreed that the phone itself was not the problem. The problem was [14] we used it without thinking. Some people decided to switch [15] their notifications, while others moved their phones out of the bedroom at night.",
      "I am not going to pretend that I have given [16] my phone. I still use it every day. But I have noticed that I am [17] better at leaving it alone than I used to [18]."
    ],
    answers: {
      1: ["at"],
      2: ["out"],
      3: ["were"],
      4: ["before"],
      5: ["own"],
      6: ["myself"],
      7: ["end"],
      8: ["become", "got", "gotten", "grown"],
      9: ["who"],
      10: ["with"],
      11: ["in", "for"],
      12: ["though", "however"],
      13: ["out"],
      14: ["that", "how"],
      15: ["off"],
      16: ["up"],
      17: ["much", "far", "way", "even"],
      18: ["be"]
    }
  },
  {
    id: "cloze-cat",
    type: "cloze",
    title: "The Cat Who Went on Holiday",
    instructions: CLOZE_INSTR,
    text: [
      "Our cat, Biscuit, has never been [1] adventurous. She spends most of the day asleep on the sofa and only gets up [2] eat. So when she did not come home one evening in March, we knew something was [3].",
      "We searched the whole neighbourhood. My brother put up posters on every lamppost, and my mum posted a photo [4] a local website. Lots of people replied, but none of them had actually [5] her. After four days, my dad said gently that we should prepare [6] for the worst. I refused to listen.",
      "On the fifth evening, our neighbour Mr Berg knocked [7] the door. He looked a little embarrassed. He had just come back from a week at his summer house, he explained, and when he opened the boot of his car to take [8] his bags, Biscuit had jumped out, looking very pleased with [9]. She must have climbed into the car [10] he was packing and fallen asleep among the bags.",
      "Mr Berg told us that he [11] heard strange noises from the back of the car during the drive, but he had thought it [12] just the luggage moving. At the summer house, Biscuit had found her own way in and out, and had been living very well [13] the fish he caught.",
      "Since then, Mr Berg always checks his car before he goes anywhere. Biscuit, [14] the other hand, has started sitting next to his car every Friday afternoon, as [15] she is waiting for her next holiday. I have to admit that I can’t [16] her."
    ],
    answers: {
      1: ["very", "particularly", "especially", "that", "really", "remotely"],
      2: ["to"],
      3: ["wrong"],
      4: ["on"],
      5: ["seen"],
      6: ["ourselves"],
      7: ["on", "at"],
      8: ["out"],
      9: ["herself"],
      10: ["while", "when", "as"],
      11: ["had"],
      12: ["was"],
      13: ["on", "off"],
      14: ["on"],
      15: ["if", "though"],
      16: ["blame"]
    }
  },
  {
    id: "cloze-yawn",
    type: "cloze",
    title: "Why Do We Yawn?",
    instructions: CLOZE_INSTR,
    text: [
      "Everyone yawns, but scientists still do not [1] understand why. For a long time people believed that we yawn [2] our bodies need more oxygen. However, experiments have shown that breathing extra oxygen does not make people yawn [3].",
      "One popular idea today is that yawning helps to cool [4] the brain. When we yawn, we take in a large amount of air, [5] may lower the temperature of the blood going to the head. This could explain [6] people yawn more in warm rooms [7] outside on a cold day.",
      "Perhaps the [8] interesting thing about yawning is that it is contagious. If you see someone yawn, there is a good chance that you will do the [9] within a few minutes. Some people even start yawning [10] they read about yawning – you may have done so already while reading [11] text.",
      "Researchers have found that we are more likely to “catch” a yawn from people we know well, [12] as family members and close friends, than from strangers. This has led some scientists to suggest that contagious yawning [13] connected to empathy – our ability to understand [14] other people feel. Interestingly, children do not usually start catching yawns [15] they are about four or five years old.",
      "Dogs, too, can catch yawns from their owners. [16] next time your dog yawns while you are talking to it, do not take it personally. It might [17] be bored at all – it might simply care about you."
    ],
    answers: {
      1: ["fully", "really", "completely", "quite", "entirely", "totally"],
      2: ["because", "since", "as"],
      3: ["less"],
      4: ["down"],
      5: ["which"],
      6: ["why"],
      7: ["than"],
      8: ["most"],
      9: ["same"],
      10: ["when", "if", "as", "while"],
      11: ["this"],
      12: ["such"],
      13: ["is"],
      14: ["how", "what"],
      15: ["until", "till"],
      16: ["so"],
      17: ["not"]
    }
  },

  // ---------------------------------------------------------
  // TEXT WITH GAPS – CHOOSE THE WORD
  // ---------------------------------------------------------
  {
    id: "mccloze-fourday",
    type: "mccloze",
    title: "The Four-Day Week",
    instructions: MCCLOZE_INSTR,
    text: [
      "In 2019, a company in New Zealand made headlines around the world when it [1] its staff a four-day working week – with no cut in pay. Many people expected the experiment to [2], but the results surprised even the company’s owner.",
      "Workers reported feeling less stressed and more [3] with their jobs. More importantly for the business, they got just as much work done in four days as they had previously done in five. “People stopped wasting time,” the owner explained. “Meetings got shorter, and nobody spent an hour [4] the internet.”",
      "Since then, similar trials have [5] place in several countries, including Britain, Spain and Iceland. In Britain, over 60 companies took part in a six-month trial, and at the end of it, [6] of them decided to keep the shorter week.",
      "[7], not everyone is convinced. Critics point out that a four-day week is much easier to introduce in an office than in a hospital, a school or a shop, [8] staff need to be present every day. Some workers also say that they feel [9] to squeeze five days of work into four, which can make the days long and tiring.",
      "Supporters of the idea, on the other [10], argue that the way we work has hardly changed in a hundred years, [11] technology has transformed almost everything else. “The five-day week was an invention,” says one researcher, “and inventions can be [12].”",
      "Whether the four-day week will really [13] on remains to be seen. But more and more employers are [14] the idea seriously – especially as it becomes harder to [15] skilled staff."
    ],
    gaps: {
      1: { options: ["paid", "let", "offered", "made"], answer: 2 },
      2: { options: ["fail", "lose", "break", "fall"], answer: 0 },
      3: { options: ["bored", "worried", "careful", "satisfied"], answer: 3 },
      4: { options: ["swimming", "surfing", "sailing", "running"], answer: 1 },
      5: { options: ["made", "had", "taken", "given"], answer: 2 },
      6: { options: ["much", "every", "lot", "most"], answer: 3 },
      7: { options: ["However", "Although", "Despite", "Because"], answer: 0 },
      8: { options: ["which", "where", "what", "who"], answer: 1 },
      9: { options: ["relaxed", "lucky", "free", "forced"], answer: 3 },
      10: { options: ["side", "way", "hand", "part"], answer: 2 },
      11: { options: ["even though", "because", "unless", "so that"], answer: 0 },
      12: { options: ["repeated", "changed", "forgotten", "owned"], answer: 1 },
      13: { options: ["take", "hold", "get", "catch"], answer: 3 },
      14: { options: ["making", "putting", "taking", "giving"], answer: 2 },
      15: { options: ["search", "attract", "look", "apply"], answer: 1 }
    }
  },
  {
    id: "mccloze-foxes",
    type: "mccloze",
    title: "City Foxes",
    instructions: MCCLOZE_INSTR,
    text: [
      "Anyone who has lived in London for a while will probably have [1] a fox. They trot across gardens at night, sleep on garage roofs and [2] rubbish bins in search of food. Some people love them; others see them as a [3] nuisance.",
      "Foxes first moved into British cities in the 1930s, when new suburbs with large gardens [4] them plenty of places to hide and plenty to eat. Today it is [5] that there are around 150,000 city foxes in Britain.",
      "Living in the city has [6] the animals in interesting ways. Scientists have discovered that city foxes have slightly shorter and wider noses than their country cousins, possibly [7] they no longer need to hunt small animals and [8] eat food that people throw away. They are also much less [9] of humans.",
      "[10] their bad reputation, foxes rarely cause serious problems. Attacks on people are extremely rare, and most foxes will run away if [11] by a person. Their biggest crime is usually [12] noise: during the mating season in winter, their screams can sound [13] like a child crying.",
      "Some people feed the foxes in their gardens, but experts advise against it. “They are wild animals,” says one wildlife officer. “If you feed them, they [14] to depend on you and lose their fear of people – and that’s when problems start.” The best thing to do, she says, is simply to [15] them alone."
    ],
    gaps: {
      1: { options: ["looked", "seen", "viewed", "shown"], answer: 1 },
      2: { options: ["rob", "raid", "steal", "burgle"], answer: 1 },
      3: { options: ["wonderful", "pleasant", "terrible", "harmless"], answer: 2 },
      4: { options: ["made", "let", "took", "offered"], answer: 3 },
      5: { options: ["counted", "estimated", "measured", "numbered"], answer: 1 },
      6: { options: ["moved", "grown", "changed", "become"], answer: 2 },
      7: { options: ["although", "unless", "despite", "because"], answer: 3 },
      8: { options: ["instead", "unless", "however", "still"], answer: 0 },
      9: { options: ["fond", "afraid", "proud", "tired"], answer: 1 },
      10: { options: ["Thanks to", "Because of", "Despite", "Although"], answer: 2 },
      11: { options: ["arrived", "approached", "reached", "come"], answer: 1 },
      12: { options: ["doing", "taking", "giving", "making"], answer: 3 },
      13: { options: ["frightened", "frighteningly", "frightening", "fright"], answer: 1 },
      14: { options: ["teach", "know", "learn", "understand"], answer: 2 },
      15: { options: ["let", "keep", "stay", "leave"], answer: 3 }
    }
  },
  {
    id: "mccloze-sandwich",
    type: "mccloze",
    title: "The Story of the Sandwich",
    instructions: MCCLOZE_INSTR,
    text: [
      "Few foods are as [1] as the sandwich. Every day, millions of people around the world eat one for lunch without giving it a second thought. But where does the name come [2]?",
      "According to a popular story, it goes back to John Montagu, the fourth Earl of Sandwich, who lived in England in the 18th century. The Earl was [3] to be so fond of playing cards that he refused to leave the table even to eat. [4], he asked his servants to bring him slices of meat between two pieces of bread, so that he could eat with one hand and [5] his cards in the other. His friends soon began to ask for “the same as Sandwich”, and the name [6].",
      "Whether the story is true or not is [7] to say. Some historians believe that the Earl was actually a hard-working politician who ate at his desk [8] than at the card table. Either [9], people had of course been putting food between pieces of bread long [10] he was born.",
      "Today the sandwich is big business. In Britain [11], people buy several billion ready-made sandwiches a year, and the most popular [12] is a simple one: chicken. Supermarkets constantly [13] new combinations, but many customers seem to prefer what they know.",
      "Not everyone is a [14], however. Food experts warn that many ready-made sandwiches contain surprisingly large amounts of salt and fat. Making your own, they say, is not only healthier but also much [15]."
    ],
    gaps: {
      1: { options: ["expensive", "popular", "difficult", "rare"], answer: 1 },
      2: { options: ["of", "out", "from", "off"], answer: 2 },
      3: { options: ["told", "spoken", "talked", "said"], answer: 3 },
      4: { options: ["Instead", "Although", "Unless", "Despite"], answer: 0 },
      5: { options: ["wear", "hold", "spend", "cut"], answer: 1 },
      6: { options: ["held", "kept", "stuck", "fixed"], answer: 2 },
      7: { options: ["heavy", "strong", "solid", "hard"], answer: 3 },
      8: { options: ["instead", "rather", "more", "better"], answer: 1 },
      9: { options: ["side", "case", "way", "time"], answer: 2 },
      10: { options: ["since", "after", "until", "before"], answer: 3 },
      11: { options: ["alone", "single", "lonely", "only"], answer: 0 },
      12: { options: ["bread", "filling", "meal", "plate"], answer: 1 },
      13: { options: ["argue", "complain", "introduce", "refuse"], answer: 2 },
      14: { options: ["friend", "member", "follower", "fan"], answer: 3 },
      15: { options: ["cheaper", "dearer", "richer", "wider"], answer: 0 }
    }
  },
  {
    id: "mccloze-language",
    type: "mccloze",
    title: "Too Old to Learn?",
    instructions: MCCLOZE_INSTR,
    text: [
      "Many people believe that if you do not learn a foreign language as a child, it is too late. It is certainly true that young children often [1] up new languages with surprising ease. But recent research suggests that adults may have some [2] of their own.",
      "[3] children, adults can use what they already know. They understand grammar rules, they can [4] a new language with their own, and they are usually better at planning how to study. In one study, adult beginners actually made faster [5] than children during the first months of learning.",
      "Where children clearly do better is in [6]. People who start learning a language after the age of about twelve rarely [7] to sound exactly like native speakers. [8], experts point out that this hardly matters. “The goal is to communicate, not to [9] people that you were born in Madrid,” says one language teacher.",
      "So what is the best way for an adult to learn? Most experts agree that regular practice is more important [10] long study sessions. Fifteen minutes a day is better than two hours once a week. It also [11] to find something you enjoy – films, music or books – in the language you are learning.",
      "Perhaps the biggest obstacle for adults, however, is not the brain but [12]. Many adults are afraid of making mistakes and looking silly, so they [13] speaking. Children, on the other hand, simply try. “If you want to learn like a child,” says the teacher, “you have to be [14] to sound like one for a while.” In other words: do not be afraid to [15] mistakes."
    ],
    gaps: {
      1: { options: ["catch", "pick", "bring", "make"], answer: 1 },
      2: { options: ["problems", "questions", "advantages", "reasons"], answer: 2 },
      3: { options: ["Like", "Unlike", "As", "Despite"], answer: 1 },
      4: { options: ["borrow", "repeat", "translate", "compare"], answer: 3 },
      5: { options: ["progress", "success", "speed", "movement"], answer: 0 },
      6: { options: ["vocabulary", "grammar", "pronunciation", "writing"], answer: 2 },
      7: { options: ["succeed", "manage", "reach", "achieve"], answer: 1 },
      8: { options: ["Therefore", "Moreover", "Otherwise", "However"], answer: 3 },
      9: { options: ["tell", "convince", "believe", "explain"], answer: 1 },
      10: { options: ["as", "then", "than", "that"], answer: 2 },
      11: { options: ["makes", "does", "gives", "helps"], answer: 3 },
      12: { options: ["fear", "age", "memory", "talent"], answer: 0 },
      13: { options: ["deny", "avoid", "miss", "prevent"], answer: 1 },
      14: { options: ["pleased", "proud", "lucky", "prepared"], answer: 3 },
      15: { options: ["do", "take", "make", "have"], answer: 2 }
    }
  }
);
