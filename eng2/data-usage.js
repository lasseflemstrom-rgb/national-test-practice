// ============================================================
// National Test Practice – English 2 – LANGUAGE USE exercises
// ============================================================

const CLOZE2_INSTR = "Read the following text where a number of words are missing. Write ONE word in each gap. The word should make sense in the context and fit in grammatically. Remember to check your spelling.";
const MCCLOZE2_INSTR = "Read the following text. A number of words have been left out. For each gap there are four alternatives. Choose the best alternative – A, B, C or D.";
const OWG2_INSTR = "In the following sentences there are gaps. Each gap should be filled with ONE word. The word should make sense in the context and fit in grammatically. Remember to check your spelling.";

DATA.exercises.push(

  // ---------------------------------------------------------
  // TEXT WITH GAPS – WRITE THE WORD
  // ---------------------------------------------------------
  {
    id: "cloze-vasa", type: "cloze", title: "The Sinking of the Vasa", instructions: CLOZE2_INSTR,
    text: [
      "On 10 August 1628, a crowd gathered in Stockholm to watch the warship Vasa set sail on her first voyage. She was the pride of the Swedish navy – one of the most powerful warships of her [1], decorated with hundreds of carved sculptures and armed with 64 guns. Less [2] an hour later, she was lying at the bottom of the harbour.",
      "The ship had sailed only about 1,300 metres when a strong gust of wind [3] her sails. She leaned over, water poured in through the open gun ports, and within minutes she [4] sunk. Around thirty people lost [5] lives.",
      "An inquiry was held to find out [6] was to blame. The captain insisted that the guns had been properly secured and that none of the crew [7] been drunk. In the end, nobody was punished. The real problem, [8] turned out, was the design: the ship was too narrow and too heavy at the top, and there was not [9] weight at the bottom to keep her stable. The king had approved the design himself, [10] may explain why nobody wanted to look too closely at the question of responsibility.",
      "For more than three centuries, the Vasa lay forgotten in the mud. Then, in the 1950s, an amateur researcher named Anders Franzén began searching [11] her, convinced that the cold, brackish water of the Baltic would have kept the wood in good [12]. He was right. The shipworms that destroy wooden wrecks in salt water cannot survive in the Baltic, and in 1961 the ship was raised almost [13] intact.",
      "Today the Vasa is the centrepiece of one of Scandinavia’s most popular museums, visited [14] more than a million people every year. It is a strange kind of fame. Few ships in history have been [15] admired for having failed so completely – and so [16]."
    ],
    answers: {
      1: ["time", "day", "era", "age", "generation"],
      2: ["than"],
      3: ["caught", "hit", "struck", "filled"],
      4: ["had"],
      5: ["their"],
      6: ["who", "what"],
      7: ["had"],
      8: ["it"],
      9: ["enough", "sufficient"],
      10: ["which"],
      11: ["for"],
      12: ["condition", "shape", "order"],
      13: ["completely", "entirely", "fully", "perfectly", "totally"],
      14: ["by"],
      15: ["so"],
      16: ["quickly", "fast", "soon", "spectacularly"]
    }
  },
  {
    id: "cloze-bear", type: "cloze", title: "A Visitor in the Garden", instructions: CLOZE2_INSTR,
    text: [
      "When Lisa Holm looked out of her kitchen window early on Tuesday morning, she expected to see the usual birds at the feeder. Instead, she found [1] staring at a brown bear. “At first I thought I was still [2],” she says. “Then it looked straight at me and I realised it was very [3] awake.”",
      "The bear, a young male, had apparently been attracted [4] the smell of the rubbish bins behind the house. It spent around twenty minutes in the garden, knocking [5] the bins and eating whatever it could find, [6] Lisa and her two children watched from behind the curtains. “We kept completely [7],” she says. “The children wanted to take photos, but I told them not to go anywhere [8] the windows.”",
      "Local wildlife officials say that sightings like this are becoming more common. Bears normally avoid people, but young males, which have [9] chased away by their mothers, often wander long distances in search of [10] and can end up close to towns. “The most important thing is not to [11],” says ranger Erik Dahl. “Bears are not usually aggressive unless they feel threatened or are surprised at close [12].”",
      "Dahl advises people living in areas [13] bears have been seen to keep their rubbish inside until collection day and never to leave pet food outdoors. “A bear that learns that houses mean easy food will keep coming [14],” he warns. “And that is when problems start.”",
      "As for Lisa, she has [15] bought a new, bear-proof bin. “I’m glad we saw it,” she says. “But I would be [16] happy if it never came back.”"
    ],
    answers: {
      1: ["herself"],
      2: ["asleep", "dreaming"],
      3: ["much"],
      4: ["by"],
      5: ["over"],
      6: ["while", "as", "whilst"],
      7: ["quiet", "still", "silent"],
      8: ["near"],
      9: ["been"],
      10: ["food", "territory", "mates", "company"],
      11: ["panic"],
      12: ["range", "quarters"],
      13: ["where"],
      14: ["back"],
      15: ["already", "now", "since"],
      16: ["quite", "very", "perfectly", "really", "just", "more"]
    }
  },
  {
    id: "cloze-bicycle", type: "cloze", title: "The Bicycle", instructions: CLOZE2_INSTR,
    text: [
      "Few inventions have changed everyday life as [1] as the bicycle, yet its early history was surprisingly slow and full of false starts.",
      "The first machine that resembled a bicycle was built in 1817 by Karl Drais, a German inventor. It had two wheels and a seat, but no pedals: riders pushed themselves [2] with their feet. Drais’s “running machine” briefly became fashionable among wealthy young men, but it was soon [3] in several cities because riders kept knocking over people on the pavements.",
      "Pedals were added in the 1860s, but they were attached directly to the front wheel. To go faster, makers simply made the front wheel bigger, [4] led to the famous “penny-farthing”, with a front wheel that could be more [5] 1.5 metres high. Riding one required courage as [6] as skill. If the rider hit a stone, he could easily be thrown over the handlebars, head [7].",
      "The breakthrough came in the 1880s with the “safety bicycle”, which had two wheels of the [8] size and a chain that drove the back wheel. Soon afterwards, rubber tyres filled with air made riding far more [9]. The result was a machine that almost anyone could [10], and it caused a sensation.",
      "For the first time, ordinary people could travel [11] kilometres in a short time without owning a horse. Young people from different villages could meet, [12], it has been claimed, increased the variety of the gene pool. The bicycle also played an important part in the [13] for women’s rights. Women who cycled needed more practical clothes [14] the long, heavy skirts of the time, and many enjoyed a freedom of movement they had never [15] before. The American campaigner Susan B. Anthony famously said that the bicycle had done more to free women [16] anything else in the world."
    ],
    answers: {
      1: ["much"],
      2: ["along", "forward", "forwards"],
      3: ["banned", "forbidden", "prohibited", "outlawed"],
      4: ["which"],
      5: ["than"],
      6: ["well"],
      7: ["first"],
      8: ["same"],
      9: ["comfortable", "pleasant", "enjoyable", "popular"],
      10: ["ride", "use", "handle", "manage", "afford"],
      11: ["several", "many", "long"],
      12: ["which"],
      13: ["struggle", "fight", "movement", "campaign", "battle"],
      14: ["than"],
      15: ["had", "known", "experienced", "enjoyed", "felt"],
      16: ["than"]
    }
  },
  {
    id: "cloze-holiday", type: "cloze", title: "Our Worst Holiday", instructions: CLOZE2_INSTR,
    text: [
      "Every family has one holiday that nobody is allowed to [1]. Ours took place the summer I turned fifteen, when my father decided that we would spend two weeks camping in the mountains [2] of going to the beach as usual.",
      "“It’ll be character-building,” he said. My mother looked doubtful. My little sister cried. I said nothing, [3] my father took as agreement.",
      "The problems began before we had even left the motorway. Dad had insisted on packing the car [4], and somewhere between the tent, the cooking equipment and three enormous bags of food, he had managed to leave [5] the tent poles. We discovered this at nine o’clock in the evening, in the rain, at a campsite [6] was thirty kilometres from the nearest shop.",
      "We spent the first night in the car. It was, [7] doubt, the longest night of my life. My sister snored, my father kept apologising, and my mother said nothing at [8], which was far worse.",
      "The next morning, things began to [9]. A Dutch family in the next tent lent us some spare poles, and their two teenage sons turned out to be [10] good company. We spent the days swimming in an ice-cold lake and the evenings playing cards by the light of a gas lamp. Even my mother, who had sworn she would never [11] my father, was seen laughing.",
      "By the end of the fortnight none of us wanted to go home. We had been bitten by mosquitoes, soaked by rain and [12] up by thunderstorms, but we had also talked to each other more than we had [13] for years.",
      "Dad still calls it “the best holiday we ever had”. We let him believe that, [14] we know the truth: it was a disaster from start to finish. It just happened to be the kind of disaster you look [15] on with a smile."
    ],
    answers: {
      1: ["forget"],
      2: ["instead"],
      3: ["which"],
      4: ["himself"],
      5: ["behind"],
      6: ["that", "which"],
      7: ["without", "beyond"],
      8: ["all"],
      9: ["improve", "change"],
      10: ["surprisingly", "quite", "very", "really", "pretty", "rather"],
      11: ["forgive"],
      12: ["woken", "kept"],
      13: ["done", "talked"],
      14: ["although", "though", "but"],
      15: ["back"]
    }
  },
  {
    id: "cloze-chocolate", type: "cloze", title: "The Story of Chocolate", instructions: CLOZE2_INSTR,
    text: [
      "For most of its long history, chocolate was not something you ate. It was something you [1]. The Maya and the Aztecs of Central America made a bitter, frothy drink from roasted cocoa beans, often flavoured [2] chilli. Cocoa beans were so valuable that they were even used [3] money.",
      "When the Spanish arrived in the 16th century, they were not impressed by the taste at [4]. However, once sugar had been [5], hot chocolate became fashionable among the Spanish nobility, and from Spain it spread to the rest of Europe. For a long [6], it remained a luxury that only the rich could [7].",
      "Solid chocolate as we know it is a surprisingly modern invention. In 1828, a Dutch chemist invented a press [8] separated cocoa butter from the beans, making it possible to produce a fine powder. Some twenty years [9], a British company produced the first chocolate bar. Milk chocolate followed in 1875, [10] a Swiss chocolate maker had the idea of adding milk.",
      "As factories grew [11] and prices fell, chocolate became something that almost anyone could enjoy. Today the world eats millions of tonnes of it every year. [12] the story has a darker side. Most of the world’s cocoa is grown on small farms in West Africa, where many farmers earn [13] little that they live in poverty, and child labour remains a serious problem.",
      "Some companies now promise to pay farmers a fairer price, and consumers can choose products with labels showing that they have been produced [14] better conditions. It is a reminder that even the [15] innocent pleasures can have a hidden cost."
    ],
    answers: {
      1: ["drank"],
      2: ["with"],
      3: ["as"],
      4: ["first"],
      5: ["added", "included", "introduced"],
      6: ["time", "while", "period"],
      7: ["afford", "enjoy"],
      8: ["that", "which"],
      9: ["later"],
      10: ["when"],
      11: ["larger", "bigger"],
      12: ["yet", "but", "however"],
      13: ["so"],
      14: ["under", "in", "with"],
      15: ["most"]
    }
  },

  // ---------------------------------------------------------
  // TEXT WITH GAPS – CHOOSE THE WORD
  // ---------------------------------------------------------
  {
    id: "mccloze-walking", type: "mccloze", title: "Why I Walk", instructions: MCCLOZE2_INSTR,
    text: [
      "I did not choose walking as a hobby; it chose me. When my car broke down three years ago, I could not [1] to repair it, so for a few weeks I walked the four kilometres to work. What began as a [2] turned into something I would now find it hard to live without.",
      "Walking, I have discovered, changes the way you see a place. From a car, a town is a [3] of traffic lights and parking spaces. On foot, you notice the old woman who [4] her geraniums every morning, the bakery that opens at six, the cat that sits on the same wall at the same [5] each day. You become, in a small way, part of the neighbourhood rather than someone who simply passes [6] it.",
      "There are practical benefits too. I am fitter than I have been for years, I sleep better, and I have saved a [7] amount of money on petrol. But the real reward is something harder to put into [8]. Walking gives my thoughts room to wander. Problems that seemed impossible at my desk often [9] themselves somewhere between the bridge and the bus station.",
      "My car was repaired long ago. It spends most of its time in the garage, and I have begun to wonder whether I need it at [10]."
    ],
    gaps: {
      1: { options: ["pay", "spend", "afford", "allow"], answer: 2 },
      2: { options: ["hobby", "necessity", "mistake", "luxury"], answer: 1 },
      3: { options: ["crowd", "pair", "family", "series"], answer: 3 },
      4: { options: ["waters", "grows", "drinks", "washes"], answer: 0 },
      5: { options: ["time", "date", "period", "season"], answer: 0 },
      6: { options: ["through", "over", "off", "into"], answer: 0 },
      7: { options: ["heavy", "wide", "considerable", "strong"], answer: 2 },
      8: { options: ["words", "letters", "names", "sounds"], answer: 0 },
      9: { options: ["find", "solve", "answer", "leave"], answer: 1 },
      10: { options: ["all", "least", "once", "last"], answer: 0 }
    }
  },
  {
    id: "mccloze-light", type: "mccloze", title: "Where Have All the Stars Gone?", instructions: MCCLOZE2_INSTR,
    text: [
      "Most people living in cities today have never seen the Milky Way. The [1] of street lights, shop windows and advertising boards is now so strong that it hides all but the brightest stars. Scientists call this “light pollution”, and its [2] go far beyond spoiling the view.",
      "Many animals depend on darkness. Birds that migrate at night use the stars to [3] their way, and bright cities can confuse them, sometimes with fatal [4]. Baby turtles, which hatch on beaches and head for the brightest horizon, may crawl towards a road [5] of the sea. Even humans are affected: our bodies need darkness to produce the hormone that helps us sleep.",
      "The good news is that, unlike many other forms of pollution, light pollution is easy to [6]. Street lights can be pointed downwards instead of up into the sky, and lights in empty office buildings can simply be [7] off at night. Several towns have already [8] such measures, and some have been recognised as “dark sky places”, where the night sky can be seen in all its [9].",
      "As one astronomer put it, “Every child should have the [10] to look up and see the stars. It costs us almost nothing to give that back to them.”"
    ],
    gaps: {
      1: { options: ["glow", "shadow", "colour", "warmth"], answer: 0 },
      2: { options: ["reasons", "causes", "origins", "effects"], answer: 3 },
      3: { options: ["lose", "take", "follow", "find"], answer: 3 },
      4: { options: ["consequences", "decisions", "reasons", "purposes"], answer: 0 },
      5: { options: ["because", "instead", "out", "ahead"], answer: 1 },
      6: { options: ["reduce", "increase", "produce", "notice"], answer: 0 },
      7: { options: ["taken", "given", "brought", "switched"], answer: 3 },
      8: { options: ["introduced", "invented", "produced", "refused"], answer: 0 },
      9: { options: ["glory", "size", "length", "weight"], answer: 0 },
      10: { options: ["habit", "chance", "fear", "duty"], answer: 1 }
    }
  },
  {
    id: "mccloze-mistakes", type: "mccloze", title: "In Praise of Mistakes", instructions: MCCLOZE2_INSTR,
    text: [
      "We are taught from an early age that failure is something to be [1]. Mistakes are marked in red, and good grades are [2] with praise. It is hardly surprising, then, that many of us grow up afraid of getting things wrong.",
      "Yet history is full of discoveries that were made by [3]. Penicillin was found when a scientist noticed that mould had [4] the bacteria in a dish he had forgotten to clean. The microwave oven was invented after an engineer working with radar equipment realised that the chocolate bar in his pocket had [5]. In both cases, what mattered was not the mistake itself but the curiosity to [6] what had happened.",
      "Psychologists who study learning say that mistakes are not just [7] but necessary. When we get something wrong and then [8] it, we tend to remember the right answer far better than if we had simply been told it. The problem is not failure, they argue, but the fear of failure, which [9] people from trying new things at all.",
      "Perhaps, then, we should be a little kinder to ourselves when things go wrong. A mistake, after all, is often just the first [10] towards getting something right."
    ],
    gaps: {
      1: { options: ["avoided", "enjoyed", "repeated", "remembered"], answer: 0 },
      2: { options: ["paid", "given", "bought", "rewarded"], answer: 3 },
      3: { options: ["accident", "purpose", "force", "heart"], answer: 0 },
      4: { options: ["fed", "killed", "grown", "painted"], answer: 1 },
      5: { options: ["melted", "frozen", "broken", "exploded"], answer: 0 },
      6: { options: ["ignore", "investigate", "hide", "forget"], answer: 1 },
      7: { options: ["unusual", "unknown", "unavoidable", "unfair"], answer: 2 },
      8: { options: ["forget", "hide", "repeat", "correct"], answer: 3 },
      9: { options: ["protects", "prevents", "prepares", "persuades"], answer: 1 },
      10: { options: ["step", "stair", "foot", "walk"], answer: 0 }
    }
  },
  {
    id: "mccloze-morning", type: "mccloze", title: "Not a Morning Person", instructions: MCCLOZE2_INSTR,
    text: [
      "For years I believed that I was simply not a morning [1]. My alarm would ring at seven, I would press the snooze button four times, and I would arrive at work late, [2] and in a bad temper. Then a friend challenged me to get up at six every day for a month, and – mostly out of [3] – I agreed.",
      "The first week was terrible. I went to bed at ten, lay awake until midnight, and then [4] through the next day like a zombie. By the second week, however, something had changed. I began to fall asleep [5] and to wake up a few minutes before the alarm.",
      "What surprised me most was not the extra time but how [6] it was. Between six and eight o’clock nobody sends emails, the phone does not ring and the streets are almost empty. I used the time to read, to go for short runs and, occasionally, simply to sit with a cup of coffee and [7] the sun come up.",
      "I would not claim that I have been completely [8]. On dark winter mornings I still sometimes long for my old snooze button. But the month became a year, and I have no [9] of going back. It turns out that I was never a night person after all – I had just never given the morning a fair [10]."
    ],
    gaps: {
      1: { options: ["hour", "day", "person", "minute"], answer: 2 },
      2: { options: ["rested", "tired", "calm", "early"], answer: 1 },
      3: { options: ["pride", "fear", "hope", "love"], answer: 0 },
      4: { options: ["ran", "stumbled", "flew", "danced"], answer: 1 },
      5: { options: ["later", "louder", "earlier", "harder"], answer: 2 },
      6: { options: ["peaceful", "noisy", "crowded", "busy"], answer: 0 },
      7: { options: ["watch", "look", "stare", "view"], answer: 0 },
      8: { options: ["converted", "confused", "concerned", "connected"], answer: 0 },
      9: { options: ["interest", "intention", "attention", "tension"], answer: 1 },
      10: { options: ["price", "game", "share", "chance"], answer: 3 }
    }
  },
  {
    id: "mccloze-animals", type: "mccloze", title: "Do Animals Have Feelings?", instructions: MCCLOZE2_INSTR,
    text: [
      "For centuries, many scientists [1] the idea that animals have feelings. Animals, they argued, were little more than machines that reacted to the world without [2] anything. Today, that view has largely been [3].",
      "Research has shown that many animals display behaviour that is very hard to explain without [4] to emotion. Elephants return to the bones of dead family members and touch them gently with their trunks. Rats that are tickled make high-pitched sounds that researchers [5] to laughter, and they come back to the hand that tickled them. Dogs show clear signs of stress when they are [6] from their owners.",
      "Of course, we must be careful not to [7] too much. We cannot know exactly what an animal feels, and it is easy to see human emotions in behaviour that may have other explanations. But most researchers now agree that the [8] question is not whether animals have emotions, but which emotions they have and how strong they are.",
      "The answer matters. If animals can suffer, then the way we keep them on farms, in zoos and in laboratories raises important [9] questions. As one researcher put it: “The more we learn about animals, the harder it becomes to [10] that their feelings do not count.”"
    ],
    gaps: {
      1: { options: ["accepted", "invented", "proved", "rejected"], answer: 3 },
      2: { options: ["moving", "eating", "feeling", "seeing"], answer: 2 },
      3: { options: ["confirmed", "repeated", "celebrated", "abandoned"], answer: 3 },
      4: { options: ["returning", "reacting", "relying", "referring"], answer: 3 },
      5: { options: ["reply", "listen", "compare", "answer"], answer: 2 },
      6: { options: ["divided", "escaped", "separated", "hidden"], answer: 2 },
      7: { options: ["learn", "assume", "eat", "give"], answer: 1 },
      8: { options: ["wrong", "real", "easy", "old"], answer: 1 },
      9: { options: ["musical", "ethical", "physical", "chemical"], answer: 1 },
      10: { options: ["argue", "notice", "hope", "wish"], answer: 0 }
    }
  },

  // ---------------------------------------------------------
  // ONE-WORD GAPS
  // ---------------------------------------------------------
  {
    id: "owg2-a", type: "owg", title: "One-Word Gaps A", instructions: OWG2_INSTR,
    items: [
      { text: "She has a lot on her ___ at the moment, with exams and a part-time job.", answers: ["plate", "mind"] },
      { text: "I didn’t mean to say that. It was just a slip of the ___.", answers: ["tongue"] },
      { text: "We will have to cut ___ on our expenses if we want to afford the trip.", answers: ["down", "back"] },
      { text: "He has been working day and ___ to finish the project on time.", answers: ["night"] },
      { text: "The new rules will apply to everyone, without ___.", answers: ["exception"] },
      { text: "She was fired because she kept turning ___ late for work.", answers: ["up"] },
      { text: "I can’t put up ___ this noise any longer!", answers: ["with"] },
      { text: "The meeting has been brought ___ from Friday to Wednesday.", answers: ["forward"] },
      { text: "It’s been ages since we last met. We must get ___ for a coffee soon.", answers: ["together"] },
      { text: "Prices have gone up so much that many families are struggling to make ends ___.", answers: ["meet"] }
    ]
  },
  {
    id: "owg2-b", type: "owg", title: "One-Word Gaps B", instructions: OWG2_INSTR,
    items: [
      { text: "He was so nervous that he could hardly get a word ___.", answers: ["out"] },
      { text: "I’m not very good at making small ___ at parties.", answers: ["talk"] },
      { text: "The special offer is only valid for a limited ___.", answers: ["time", "period"] },
      { text: "Their marriage broke ___ after only two years.", answers: ["down", "up"] },
      { text: "As it was his first offence, he was let ___ with a warning.", answers: ["off"] },
      { text: "I’d rather not discuss it now. Can we talk about it some other ___?", answers: ["time", "day"] },
      { text: "Don’t worry about the mistake. These things ___ to everyone.", answers: ["happen"] },
      { text: "The concert was sold ___ within ten minutes.", answers: ["out"] },
      { text: "Our team lost the match by three goals ___ nil.", answers: ["to"] },
      { text: "Please fill ___ the application form and return it by Friday.", answers: ["in", "out"] }
    ]
  },
  {
    id: "owg2-c", type: "owg", title: "One-Word Gaps C", instructions: OWG2_INSTR,
    items: [
      { text: "In my ___, the film was far too long.", answers: ["opinion", "view"] },
      { text: "We had to run to catch the train and only just made ___.", answers: ["it"] },
      { text: "Could you give me a ___ with these heavy bags?", answers: ["hand"] },
      { text: "I wouldn’t go out in this weather if I were ___.", answers: ["you"] },
      { text: "The company went ___ last year and three hundred people lost their jobs.", answers: ["bankrupt", "bust", "under"] },
      { text: "He comes from a rich family and has never had to work for a ___.", answers: ["living"] },
      { text: "The two brothers don’t get ___ very well and hardly ever speak.", answers: ["on", "along"] },
      { text: "I’m ___ of hearing your excuses!", answers: ["tired", "sick"] },
      { text: "Come in and make yourself at ___.", answers: ["home"] },
      { text: "If you have any questions, don’t hesitate to ___ us.", answers: ["contact", "call", "ask", "email", "phone", "ring"] }
    ]
  },
  {
    id: "owg2-d", type: "owg", title: "One-Word Gaps D", instructions: OWG2_INSTR,
    items: [
      { text: "The witness said she had seen the accident with her own ___.", answers: ["eyes"] },
      { text: "You can’t have your ___ and eat it.", answers: ["cake"] },
      { text: "He doesn’t mind hard work; he is ___ to it after growing up on a farm.", answers: ["used", "accustomed"] },
      { text: "I’m sorry, but I don’t see the ___ of doing it all over again.", answers: ["point"] },
      { text: "We are running ___ of time, so let’s hurry up.", answers: ["out", "short"] },
      { text: "He lost his ___ and started shouting at the referee.", answers: ["temper"] },
      { text: "The fire was caused ___ a cigarette that had not been put out properly.", answers: ["by"] },
      { text: "There is no ___ crying over spilt milk.", answers: ["use", "point", "sense"] },
      { text: "The doctor advised him to give ___ smoking.", answers: ["up"] },
      { text: "Thank you for a lovely evening – the food was absolutely ___.", answers: ["delicious", "wonderful", "lovely", "excellent", "fantastic", "perfect", "amazing", "superb", "marvellous", "great", "brilliant"] }
    ]
  },
  {
    id: "owg2-e", type: "owg", title: "One-Word Gaps E", instructions: OWG2_INSTR,
    items: [
      { text: "As a ___ of fact, I have never been to London.", answers: ["matter"] },
      { text: "I can’t afford a new phone at the moment. I’m short of ___.", answers: ["money", "cash", "funds"] },
      { text: "The film is based ___ a true story.", answers: ["on", "upon"] },
      { text: "He promised to pay the money back, but he never kept his ___.", answers: ["word", "promise"] },
      { text: "It took me a long time to get ___ to living in a big city.", answers: ["used", "accustomed"] },
      { text: "You should take your teacher’s ___ and start revising early.", answers: ["advice"] },
      { text: "The students were told to pay ___ to the instructions.", answers: ["attention"] },
      { text: "Nobody could ___ out how the thief had got into the building.", answers: ["work", "figure", "find"] },
      { text: "Smoking is not allowed on the premises under any ___.", answers: ["circumstances"] },
      { text: "Many people complained, ___ the council refused to change its decision.", answers: ["but", "yet"] }
    ]
  }
);
