// ============================================================
// National Test Practice – English 3 – READING: ARTICLES
// All six long articles live here (loaded after data.js).
// Question kinds: "mc", "short", "pair" (two lines, 1 point, both needed)
// Correct options are paraphrased; wrong options twist details from the text.
// ============================================================

const ART_INSTR = "Read the article and answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the text.";

DATA.exercises.push(

  // ---------------------------------------------------------
  {
    id: "art-boredom",
    type: "articles",
    title: "In Praise of Boredom",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "We have never had more ways to escape boredom. But some psychologists believe that boredom has something important to teach us.",
        text: [
          "Ask almost anyone under thirty when they were last genuinely bored, and you are likely to be met with a blank stare. Boredom – that restless, faintly irritable sense of having nothing worthwhile to do – has, it would seem, been all but eradicated from modern life. A queue at the supermarket, a delayed train, the ninety seconds it takes for the kettle to boil: each of these small voids can now be filled instantly by the device in our pocket. We have, in effect, engineered boredom out of existence.",
          "Few people mourn its passing. Boredom has an unenviable reputation, and not without reason. It has been associated with overeating, reckless driving and, among adolescents, with drinking and experimenting with drugs. In one widely reported experiment, a majority of the men and roughly a quarter of the women taking part opted to administer a mild electric shock to themselves rather than sit alone with their thoughts for fifteen minutes. If that is the extent of our aversion to our own company, it is hardly surprising that we reach for our phones at the first hint of tedium.",
          "Yet a growing number of psychologists contend that, in our eagerness to escape boredom, we may be discarding something of value. “Boredom is not a malfunction,” says Dr Helen Okoro, a cognitive psychologist who has spent a decade studying the phenomenon. “It is a signal. It indicates that whatever we are doing is failing to meet our needs, and it prompts us to seek out something more meaningful. If we silence that signal every time it appears, we never discover where it might have led us.”",
          "Okoro likens boredom to physical pain. Nobody relishes it, but a person incapable of feeling pain would be in perpetual danger, unable to tell when to withdraw a hand from a hot stove. By the same token, she suggests, someone who never experiences boredom is deprived of an important source of information about their own life. “We have become remarkably adept at numbing the feeling,” she says, “and remarkably poor at listening to it.”",
          "There is also evidence that boredom can foster creativity. In a series of studies, participants who were first assigned a deliberately monotonous task – copying numbers out of a telephone directory, for instance – subsequently generated more original ideas when asked to think of uses for everyday objects such as a paper cup. The prevailing explanation is that a bored mind begins to wander, and that mind-wandering enables the brain to forge unexpected connections between ideas that would not ordinarily meet."
        ],
        questions: [
          { kind: "mc", q: "What point is made in the first paragraph?", options: ["Young adults have become more prone to boredom than earlier generations", "Short periods of waiting no longer need to be endured without distraction", "Boredom is experienced mainly in connection with travel", "Modern technology has made everyday chores less time-consuming"], answer: 1 },
          { kind: "mc", q: "What does the electric-shock experiment appear to show?", options: ["Women are better at tolerating pain than men", "Many people find it hard to be left alone with their own minds", "Boredom leads directly to reckless and risky behaviour", "Most people underestimate how unpleasant a mild shock will be"], answer: 1 },
          { kind: "mc", q: "What is the meaning of “aversion” in paragraph 2?", options: ["a strong dislike", "a long-standing habit", "a tendency to exaggerate", "a lack of awareness"], answer: 0 },
          { kind: "short", q: "What, according to Dr Okoro, is the function of boredom?", model: "It tells us that what we are doing is not satisfying our needs and pushes us to look for something more meaningful.", accept: ["not (meeting|satisf|enough|meaningful|fulfil|giving)", "something (more |else|new|better|different)", "meaning", "\\bneeds?\\b", "change", "warn", "signal|tell|inform|show"] },
          { kind: "mc", q: "What is the point of Okoro’s comparison with physical pain?", options: ["Both can be relieved quickly with the right treatment", "Both are disagreeable but alert us to something we ought to know", "Both grow more intense the longer they are ignored", "Both are felt more strongly by people who rarely experience them"], answer: 1 },
          { kind: "short", q: "How do researchers account for the link between boredom and creativity?", model: "A bored mind starts to wander, which lets the brain connect ideas in unexpected ways.", accept: ["wander", "connect|connection|link|combin"] }
        ]
      },
      {
        title: "Part 2",
        text: [
          "None of this implies that boredom is beneficial in unlimited quantities. Okoro is careful to distinguish between what she terms “situational” boredom – the brief, transient kind we feel in a waiting room – and “chronic” boredom, a persistent sense that life itself is empty and devoid of purpose. The latter is closely associated with depression and warrants serious attention. “I am not suggesting that we should all go and stare at a wall,” she says. “The point is not to seek out boredom for its own sake, but to stop treating every moment of it as an emergency.”",
          "Critics of the “boredom is good for you” movement argue that it romanticises a feeling which, for many people, is simply unpleasant and unproductive. The novelist Daniel Reyes has dismissed it as “a luxury opinion” – the kind of view held predominantly by affluent professionals whose working lives are full of stimulating tasks. “If you spend eight hours a day packing boxes in a warehouse,” he wrote in a recent essay, “nobody needs to lecture you on the creative potential of tedium. What you need is a more interesting job, or at least a shorter shift.”",
          "Okoro concedes that the criticism has some force, but maintains that it misses her central point. The problem, she argues, is not boredom at work but the gradual disappearance of unstructured time in general – particularly for children. Whereas previous generations spent long summer afternoons with little to do, many children today move from school to organised activities to screens without ever being left to their own devices. “Children who are never bored never have to learn how to occupy themselves,” she says. “And that is a skill they will need for the rest of their lives.”",
          "What, then, should we do? Okoro’s recommendations are modest. She does not advocate throwing away our phones, which she admits she would find as difficult as anyone. Instead, she proposes building small pockets of “empty time” into the day: walking to work without headphones, waiting for a bus without reaching for a screen, or simply sitting for ten minutes after a meal before moving on to the next task. “Initially it feels uncomfortable,” she says. “That discomfort is precisely what you are trying to become accustomed to. After a while, you may find that your mind has rather a lot to say.”"
        ],
        questions: [
          { kind: "pair", q: "What distinction does Okoro make between two kinds of boredom?", labels: ["Situational boredom is …", "Chronic boredom is …"], model: ["brief and passing, e.g. in a waiting room", "a long-lasting feeling that life is empty and meaningless"], parts: [["brief|short|passing|transient|temporar|waiting|moment|quick"], ["long|empty|purpose|meaning|depress|constant|permanent|lasting|persist"]] },
          { kind: "mc", q: "What is Daniel Reyes’s main objection?", options: ["Research on boredom has been carried out mainly among professionals", "Praising boredom ignores people whose work is monotonous out of necessity", "Only people with stimulating jobs are capable of real creativity", "Warehouse work ought to be organised in shorter shifts"], answer: 1 },
          { kind: "mc", q: "How does Okoro respond to Reyes’s criticism?", options: ["She rejects it as irrelevant to her research", "She accepts part of it but says it overlooks what she is really concerned about", "She agrees that boredom at work is the most urgent problem", "She argues that warehouse workers are in fact rarely bored"], answer: 1 },
          { kind: "short", q: "What does Okoro see as the real problem?", model: "That people – especially children – no longer have any unstructured free time.", accept: ["unstructured", "free time", "(empty|spare) time", "never (left|bored|alone)", "organi[sz]ed", "occupy themselves|entertain themselves", "own devices", "always busy"] },
          { kind: "mc", q: "What does the expression “left to their own devices” mean in this context?", options: ["given their own phones or tablets", "allowed to decide for themselves how to spend their time", "expected to take care of practical matters alone", "left at home without adult supervision"], answer: 1 },
          { kind: "mc", q: "What characterises Okoro’s advice?", options: ["It involves giving up smartphones for set periods of the day", "It is directed primarily at the parents of young children", "It asks people to accept short, deliberate gaps in their routines", "It promises that the initial discomfort will soon disappear"], answer: 2 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "art-mammoth",
    type: "articles",
    title: "Bringing Back the Mammoth",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "Scientists say they may soon be able to bring a version of the woolly mammoth back to life. Should they?",
        text: [
          "For roughly four thousand years, the woolly mammoth has existed only as bones, frozen remains and cave paintings. If a small but well-funded group of scientists has its way, that may be about to change. Using gene-editing techniques, researchers hope to produce, within the next decade, an elephant calf carrying enough mammoth DNA to survive the Arctic cold: shaggy, insulated by a thick layer of fat and, to all intents and purposes, a mammoth.",
          "Strictly speaking, what is being proposed is not resurrection but reconstruction. No complete mammoth genome has survived, and cloning – the technique used to create Dolly the sheep in the 1990s – requires a living cell. Instead, scientists intend to take cells from the mammoth’s closest living relative, the Asian elephant, and modify dozens of genes associated with traits such as dense hair, small ears and the capacity to store fat. The resulting animal would be, in the words of one geneticist, “a cold-resistant elephant with a mammoth makeover”.",
          "Proponents of the project – which falls under the broader heading of “de-extinction” – advance two principal arguments. The first is scientific. Developing the tools required to edit an elephant genome, they maintain, will yield techniques that could help safeguard species that are endangered today, for instance by making animals resistant to diseases that are currently decimating them. The second argument is ecological, and considerably more ambitious. Large grazing animals, the theory goes, once kept the Arctic covered in grassland by trampling snow, toppling trees and fertilising the soil. Since the mammoths vanished, much of that grassland has given way to moss and forest, which absorb more of the sun’s heat. Herds of mammoth-like animals could, in principle, help restore the grassland and slow the thawing of the permafrost – the frozen ground that stores vast quantities of carbon.",
          "“We are not doing this because it is cool,” says Dr Anna Kerrigan, a biologist involved in one of the projects. “We are doing it because the Arctic is in trouble and we believe we have a tool that might help.”"
        ],
        questions: [
          { kind: "mc", q: "What is said about the planned “mammoth”?", options: ["It will be the first animal created by cloning since Dolly the sheep", "It will be an existing species altered to resemble an extinct one", "It will be grown from cells found in frozen mammoth remains", "It will be released into the Arctic within a few years"], answer: 1 },
          { kind: "short", q: "Why is cloning not an option in this case?", model: "Cloning requires a living cell, and there are no living mammoth cells / no complete mammoth genome.", accept: ["living cell|live cell|living cells", "(no|not|isn.?t|aren.?t).*(complete|whole|intact|living|alive)", "genome", "extinct|dead"] },
          { kind: "mc", q: "What does the phrase “a mammoth makeover” suggest about the new animal?", options: ["It would essentially remain an elephant, only with a few mammoth traits", "It would be considerably larger than any elephant alive today", "It would need to be modified repeatedly in order to survive", "It would be designed mainly to attract public attention"], answer: 0 },
          { kind: "pair", q: "What two main arguments do supporters of de-extinction put forward?", labels: ["The scientific argument:", "The ecological argument:"], model: ["The new techniques could help save species that are endangered today", "Mammoth-like animals could restore Arctic grassland and slow the thawing of the permafrost"], parts: [["endanger|save|protect|disease|other species|technique|tool|rescue|safeguard"], ["grass|permafrost|arctic|climate|carbon|thaw|warming|heat|ecolog"]] },
          { kind: "mc", q: "According to the theory, how did large grazing animals once affect the Arctic?", options: ["They fed on the moss that now absorbs the sun’s heat", "They prevented the landscape from becoming overgrown", "They stopped the frozen ground from storing carbon", "They spread the seeds that later grew into forests"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        text: [
          "Not everyone is persuaded. The most common objection is practical. Elephants have the longest gestation period of any land mammal – around twenty-two months – and Asian elephants are themselves endangered. Using them as surrogate mothers raises obvious ethical problems, which is why some teams are developing artificial wombs, a technology that remains, at best, years away. And even if a healthy calf were born, a single animal would achieve nothing. To have any measurable effect on the Arctic landscape, tens of thousands would be required, dispersed over an area larger than most European countries.",
          "Then there are concerns about animal welfare. Elephants are intensely social creatures that acquire much of their behaviour from older members of their herd. A mammoth calf born in a laboratory would have no herd and no one to learn from. “We would be creating an animal whose entire way of life has been lost,” says the zoologist Marcus Feld. “It would be a mammoth in body but not in mind. I find it hard to see how that is fair to the animal.”",
          "A third group of critics is less preoccupied with the mammoths themselves than with the message the project conveys. If extinction can be reversed, they argue, governments and corporations may feel less pressure to prevent it in the first place. Why invest in protecting a rare frog today if scientists can simply bring it back tomorrow? Supporters dismiss this as far-fetched – nobody, they point out, would seriously claim that the existence of hospitals encourages people to fall ill – but the concern is shared by several conservation organisations, which note that the funds devoted to de-extinction could protect a great many living species.",
          "Perhaps the most candid assessment comes from those who regard the project as neither salvation nor catastrophe. “Will a few hairy elephants save the Arctic? Almost certainly not,” says the ecologist Priya Lindgren. “But the research is going to happen regardless, and some of what emerges from it will be useful. The real question is not whether we can bring back the mammoth. It is whether, having learnt how, we will look after the animals that are still here.”"
        ],
        questions: [
          { kind: "mc", q: "What problem is mentioned concerning surrogate mothers?", options: ["Artificial wombs have so far proved unreliable in tests", "The animals needed are themselves at risk of dying out", "Elephant pregnancies are too long for the project’s timetable", "Several surrogate pregnancies have already failed"], answer: 1 },
          { kind: "short", q: "Why would a single mammoth calf “achieve nothing”?", model: "Because tens of thousands of animals spread over a huge area would be needed to change the landscape.", accept: ["thousands|many (more |animals|of them)|herds?|large numbers?|lots of|a lot of|more animals", "huge area|large area|big area"] },
          { kind: "mc", q: "What worries Marcus Feld?", options: ["The calf might be physically too weak to survive the cold", "The calf would lack the guidance elephants normally receive from others", "The calf might eventually pose a danger to the scientists", "The calf would spend its whole life in a laboratory"], answer: 1 },
          { kind: "mc", q: "What point are supporters making with the comparison to hospitals?", options: ["Medical research also depends on experiments with animals", "Being able to repair damage does not make people more careless", "Conservation should be funded in the same way as healthcare", "Preventing extinction is cheaper than reversing it"], answer: 1 },
          { kind: "short", q: "Explain the word far-fetched in this context.", model: "Very unlikely / exaggerated / hard to believe.", accept: ["unlikely", "unrealistic", "exaggerat", "(hard|difficult) to believe|not believable|implausible|improbable|unbelievable", "not (realistic|likely|probable|reasonable)", "absurd|ridiculous|far from"] },
          { kind: "mc", q: "What is Priya Lindgren’s view of the project?", options: ["It may well slow down the changes taking place in the Arctic", "It should be halted until its ethical problems are solved", "It may yield useful knowledge, but existing species matter more", "It diverts money that ought to go to conservation groups"], answer: 2 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "art-languages",
    type: "articles",
    title: "The Last Speakers",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "Thousands of the world’s languages are at risk of disappearing. A linguist explains what we lose – and what can still be saved.",
        text: [
          "Somewhere in the world, every few months, a language dies. It seldom makes the news. There is no funeral, no obituary, frequently not even a recording. One day there are two elderly people who can still converse in the language their grandparents spoke; then one of them passes away, and the other is left with a language that no one else can answer.",
          "Of the roughly 7,000 languages spoken today, linguists estimate that around 40 per cent are endangered, and many of these have only a handful of speakers left. The causes are rarely dramatic. Languages tend not to be eradicated so much as quietly abandoned. When a smaller community comes into contact with a larger, more powerful one, parents frequently conclude – for perfectly understandable reasons – that their children’s prospects lie in the dominant language: the language of schools, employment and the internet. Within two or three generations, the old language has been reduced to something the grandparents speak to each other when they would rather the children did not understand.",
          "Dr Tomas Ekholm, a linguist who has devoted much of his career to small language communities in northern Scandinavia and Siberia, is wary of portraying this process in purely tragic terms. “It is easy for outsiders to become sentimental,” he says. “But people are fully entitled to choose the language that gives their children the best opportunities in life. Nobody has the right to tell a family that they must remain poor in order to preserve something for the benefit of academics.”",
          "Even so, Ekholm maintains that the loss is real, and considerably greater than most people imagine. Every language, he argues, constitutes a unique way of organising human experience. Some languages have no words for “left” and “right” and describe everything in terms of compass directions instead – so that a speaker might inform you that there is an ant on your south-west leg. Others make a grammatical distinction between events the speaker has witnessed first-hand and those they have merely heard about. “When a language disappears,” he says, “we do not simply lose a list of words. We lose an entire set of answers to the question of what is worth noticing.”"
        ],
        questions: [
          { kind: "mc", q: "What is suggested about the death of a language in the first paragraph?", options: ["It usually occurs when the last two speakers die at the same time", "It generally passes without attracting public attention", "It is normally recorded by linguists before it happens", "It tends to affect languages spoken by older people"], answer: 1 },
          { kind: "mc", q: "How do languages usually disappear, according to the text?", options: ["More powerful communities forbid their use", "Families gradually stop handing them down", "They merge with the language of a neighbouring group", "Their speakers move away to find employment"], answer: 1 },
          { kind: "short", q: "Why do parents often choose the dominant language for their children?", model: "They believe it will give their children better opportunities – in school, work and life.", accept: ["future", "prospect", "job|work|career|employ", "school|education", "chance|opportunit|success|better life"] },
          { kind: "mc", q: "What does the text suggest about the role the old language eventually plays?", options: ["It becomes a means for older people to talk privately", "It is used to pass family traditions on to the children", "It survives only in connection with special occasions", "It is preserved mainly by academics and outsiders"], answer: 0 },
          { kind: "mc", q: "What warning does Ekholm give?", options: ["Linguists tend to exaggerate the number of endangered languages", "Outsiders should not condemn families’ choice of language", "Little can be done to save languages that are in decline", "Academics are too often indifferent to poverty"], answer: 1 },
          { kind: "short", q: "According to Ekholm, what is really lost when a language disappears?", model: "A unique way of seeing and organising the world – of deciding what is worth noticing.", accept: ["way of (seeing|thinking|organi|understanding|looking|describing)", "world ?view|perspective|outlook", "experience", "notic", "culture|knowledge|understanding of the world"] }
        ]
      },
      {
        title: "Part 2",
        text: [
          "Not all the news is bleak. Over the past few decades, a number of communities have succeeded not only in slowing the decline of their languages but in reversing it. The best-known example is Hebrew, which for centuries was confined largely to religious texts and became the everyday language of millions within a few generations. More recent success stories are more modest in scale but no less striking. In New Zealand, Māori “language nests” – pre-schools where young children are cared for entirely in Māori by fluent elders – have helped produce a generation of young speakers. In Wales, the proportion of children who speak Welsh has grown since the language was granted equal status with English in public life.",
          "What these cases have in common, Ekholm says, is that they did not rely on enthusiasm alone. “Goodwill is not enough. A language survives when people need it – when it is the language of the playground, the shop, the football team. A language that is spoken only in the classroom becomes a school subject, and nobody ever dreamt in a school subject.”",
          "Technology, often held responsible for accelerating the decline of small languages, may also prove to be part of the solution. Young speakers of minority languages now produce podcasts, music and social media content in languages that a generation ago had virtually no presence outside the home. Some communities are collaborating with software developers to create keyboards, spell-checkers and even voice assistants in their own language. “Twenty years ago, a teenager who wanted to be modern had to switch to the majority language,” says Ekholm. “Now they can be modern in their grandmother’s language. That changes everything.”",
          "He remains cautious, however. For languages with only a few elderly speakers left, there is often little to be done except document as much as possible before it is too late. Ekholm has spent countless evenings in small kitchens with a microphone, listening to people tell stories that no one else alive can understand. “Sometimes they ask me who will listen to the recordings,” he says. “I tell them the truth: I don’t know. Perhaps nobody. Perhaps one day a young person will find them and decide to learn. That possibility is worth a great deal.”"
        ],
        questions: [
          { kind: "mc", q: "What does the example of Hebrew demonstrate?", options: ["Languages tied to religion are the most difficult to revive", "A language can be restored to ordinary daily use", "Revival is more successful in small communities", "Written texts are the key to keeping a language alive"], answer: 1 },
          { kind: "pair", q: "What measures have helped languages recover in New Zealand and Wales?", labels: ["In New Zealand:", "In Wales:"], model: ["“Language nests” – pre-schools where children are cared for in Māori by fluent elders", "Welsh was given equal status with English in public life"], parts: [["nest|pre.?school|kindergarten|elder|day ?care"], ["equal|status|official|public life|same as english"]] },
          { kind: "mc", q: "What does Ekholm mean by “nobody ever dreamt in a school subject”?", options: ["Students rarely find language lessons inspiring", "A language must be woven into everyday life to truly survive", "Children absorb languages most easily at an early age", "Minority languages should be taught outside school"], answer: 1 },
          { kind: "short", q: "How has technology changed things for young speakers of minority languages?", model: "They can now use their language in modern media – they can be modern in it (podcasts, music, social media).", accept: ["modern", "podcast|music|social media|online|internet|keyboard|app|spell|voice assistant|content"] },
          { kind: "mc", q: "What is Ekholm’s attitude to his recordings?", options: ["He doubts that they will ever be of any real use", "He is confident that they will help revive the languages", "He values them even though he cannot say how they will be used", "He regrets that he did not begin recording much earlier"], answer: 2 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "art-tipping",
    type: "articles",
    title: "The Trouble with Tipping",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "In some countries leaving a tip is a duty; in others it is almost an insult. Is it time to abolish the custom altogether?",
        text: [
          "Few social customs generate as much quiet anxiety as the tip. Tourists arriving in the United States are routinely warned that failing to leave 18 or 20 per cent on top of a restaurant bill is not merely impolite but, in effect, a refusal to pay the waiter’s wages. Cross the Pacific and the conventions change entirely: in Japan, an attempt to leave money on the table may well result in a waiter pursuing you down the street to return it.",
          "The origins of the custom are disputed, but many historians trace it to the private households of 17th-century England, where guests would hand small sums to their host’s servants. By the late 19th century the practice had crossed the Atlantic, where it was initially widely condemned as aristocratic and un-American. Several states even passed legislation prohibiting it. The bans proved short-lived. Employers, swift to recognise that customers could be persuaded to cover part of their staff costs, embraced the system, and in many American restaurants today the basic hourly wage for serving staff remains a fraction of the general minimum, on the assumption that tips will make up the difference.",
          "Defenders of tipping argue that it rewards good service and gives customers a degree of control. “If I am paying for an experience, I want a say in how it went,” says one restaurant owner in Chicago. “Tipping is the most direct form of feedback there is.” Many servers concur, at least in part: in a busy restaurant, a skilled waiter can earn considerably more through tips than a fixed salary would ever provide.",
          "The research, however, paints a less flattering picture. Studies of restaurant tipping have repeatedly found that the size of a tip bears surprisingly little relation to the quality of the service. Far more influential are factors such as the weather, the size of the bill, whether the server introduces themselves by name – and, more troublingly, the server’s appearance, gender and ethnicity. “If tipping were genuinely a reward for good service, we would expect a strong correlation between the two,” says Dr Sofia Marchetti, an economist who studies wage systems. “What we actually find is a very weak one – and a great deal of room for prejudice.”"
        ],
        questions: [
          { kind: "mc", q: "What does the text say about tipping in Japan?", options: ["Waiters are expected to share their tips with colleagues", "Leaving money for the waiter may be seen as out of place", "Tips are normally added to the bill automatically", "Tourists are warned to tip generously in restaurants"], answer: 1 },
          { kind: "mc", q: "How was tipping first received in the United States?", options: ["It was welcomed as a sign of English good manners", "It was criticised as being at odds with American values", "It was quickly made compulsory in several states", "It was practised mainly by servants in private homes"], answer: 1 },
          { kind: "short", q: "Why did employers come to support tipping?", model: "Because customers would pay part of the staff’s wages, so employers could pay their staff less.", accept: ["(pay|paid|paying) (them |staff |workers |servers )?(less|lower)", "wage|salar|staff cost|labou?r cost", "save money|cheaper|costs?\\b"] },
          { kind: "pair", q: "What advantages of tipping do its defenders mention?", labels: ["For customers:", "For servers:"], model: ["It lets them reward good service and gives them some control / a way to give feedback", "Skilled waiters can earn more than a fixed salary would give them"], parts: [["reward|control|feedback|\\bsay\\b|influence|decide"], ["earn|more money|income|salary|wage|\\bpay|rich"]] },
          { kind: "mc", q: "What do studies reveal about the size of tips?", options: ["Servers who introduce themselves by name are rewarded for good service", "They are shaped largely by circumstances unrelated to the waiter’s performance", "They are higher in good weather because customers are more satisfied", "They have become more closely linked to service quality in recent years"], answer: 1 },
          { kind: "mc", q: "What does Dr Marchetti mean by “a great deal of room for prejudice”?", options: ["Customers often complain unfairly about servers", "What servers earn may partly depend on biased attitudes", "Servers tend to treat some customers better than others", "Economists interpret the research in different ways"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        text: [
          "Concerns of this kind have prompted a number of restaurants to experiment with alternatives. Some have replaced tips with a fixed service charge, typically around 20 per cent, which is distributed among all staff – including the cooks and dishwashers, who have traditionally received nothing. Others have simply raised their prices and paid their employees a proper wage. The results have been mixed. One well-known New York restaurant group that abolished tipping across all its premises quietly reintroduced it a few years later, having lost experienced waiters to competitors where tips made the job more lucrative.",
          "Part of the difficulty is psychological. Customers tend to judge restaurants by the prices on the menu, and a dish that costs 25 dollars “all included” appears more expensive than one priced at 20 dollars plus a tip, even if the final bill is identical. “Restaurants that go tip-free are penalised for their honesty,” says Marchetti. “Unless everyone changes simultaneously, the ones that change first are at a disadvantage.”",
          "Meanwhile, the custom is spreading in new directions. Digital payment screens now invite customers to add a tip when buying a coffee, a sandwich or even a bottle of water at a self-service counter – a trend critics have nicknamed “tip creep”. Many customers report feeling pressured by the screens, particularly when the person behind the counter is watching. Surveys suggest that a growing number of people have come to resent being asked to tip for services that, until recently, nobody would have considered deserving of one.",
          "For Marchetti, the solution lies not with individual restaurants but with legislation. In much of Europe, she points out, servers receive at least the national minimum wage, and a tip is a small, optional extra rather than the foundation of a worker’s income. “Nobody tips the dentist or the bus driver,” she says. “We simply expect their employers to pay them fairly. I fail to see why restaurant workers should be any different.”"
        ],
        questions: [
          { kind: "mc", q: "What happened at the New York restaurant group?", options: ["Customers refused to accept the higher menu prices", "It returned to tipping after skilled staff left for better-paid jobs", "It started sharing the service charge with its kitchen staff", "It was forced to close several of its restaurants"], answer: 1 },
          { kind: "short", q: "Why are restaurants that abolish tipping “penalised for their honesty”?", model: "Their menu prices look higher, so customers think they are more expensive – even if the final bill is the same.", accept: ["(look|seem|appear)s? (more )?expensive", "higher prices?|prices? (look|seem|are|appear) higher", "menu", "think.*expensive|more expensive"] },
          { kind: "short", q: "Explain the expression “tip creep”.", model: "Tipping gradually spreading to more and more situations where it was not expected before.", accept: ["spread", "more and more", "new (places|situations|areas|services)", "everywhere", "gradual|slowly|increas|creep", "self.?service|coffee|counter|screen"] },
          { kind: "mc", q: "What is Marchetti’s view?", options: ["Customers should have more influence over what servers earn", "Fair pay for servers should be secured through the law", "Tipping should be abolished throughout Europe", "Restaurants should all raise their prices at the same time"], answer: 1 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "art-fakenews",
    type: "articles",
    title: "Why We Fall for Fake News",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "Misinformation spreads faster than ever. Psychologists are beginning to understand why – and what might slow it down.",
        text: [
          "It is tempting to assume that people who share false stories online are either gullible or acting deliberately. The truth, according to a growing body of research, is both more forgiving and more disquieting. Most people who pass on misinformation are neither foolish nor malicious. They are, quite simply, not paying attention.",
          "That is the conclusion of a series of experiments conducted by the cognitive scientist Dr Rafael Moreno and his colleagues. In one study, participants were shown a mixture of true and false news headlines and asked two separate questions: whether they considered each headline accurate, and whether they would consider sharing it. When asked directly, most people proved reasonably adept at distinguishing true from false. But when asked whether they would share the headlines, their judgement appeared to collapse: false stories that they themselves had identified as dubious were shared almost as readily as genuine ones.",
          "“Social media is not designed to make us reflect on accuracy,” Moreno explains. “It is designed to make us think about how others will react – whether a post will make us appear clever, witty or loyal to our group. In that environment, truth simply slips down the list of priorities.”",
          "Speed plays a part as well. Content that provokes strong emotions – outrage, fear, amusement – is disseminated faster and further than content that does not, and false stories enjoy a natural advantage here, since they are not constrained by what actually happened. One large-scale analysis of millions of posts found that false news reached people considerably faster than accurate reports, and that ordinary users rather than automated accounts were primarily responsible.",
          "None of this is entirely new. Rumours, forgeries and propaganda are as old as communication itself. What has changed is the scale. A false claim that might once have circulated in a single town can now reach millions before anyone has had time to verify it – and, as the old saying goes, a lie can travel halfway around the world while the truth is still putting on its shoes."
        ],
        questions: [
          { kind: "mc", q: "According to the research, why do most people share misinformation?", options: ["They deliberately set out to deceive others", "They are unable to tell true stories from false ones", "They fail to stop and consider whether it is accurate", "They rely too heavily on automated accounts"], answer: 2 },
          { kind: "short", q: "What surprising result did Moreno’s study show?", model: "People recognised false headlines as doubtful but were still willing to share them.", accept: ["(still|would|willing|also|anyway|nevertheless).*shar", "shar.*(anyway|still|false|doubt|dubious|fake)", "(knew|know|recogni|identif|realis|realiz|could tell).*(false|doubt|dubious|untrue|fake)"] },
          { kind: "mc", q: "According to Moreno, what does social media encourage us to focus on?", options: ["Whether a story is likely to be accurate", "The impression we make on other people", "How quickly we are able to respond", "Which group a story is aimed at"], answer: 1 },
          { kind: "mc", q: "Why do false stories spread so easily, according to the text?", options: ["They are mostly circulated by automated accounts", "They tend to be shorter and simpler than true reports", "They can be made more sensational as they need not stick to the facts", "They are deliberately promoted by the platforms"], answer: 2 },
          { kind: "mc", q: "What point is made in the last paragraph?", options: ["Misinformation is a modern phenomenon created by the internet", "The problem is old, but its reach has grown enormously", "Rumours used to be more harmful than fake news is today", "False claims can now be verified much more quickly"], answer: 1 },
          { kind: "short", q: "What does the old saying at the end of Part 1 mean?", model: "Lies spread much faster than the truth (or corrections) can follow.", accept: ["(lie|lies|false|fake|untru|misinformation).*(fast|quick|spread)", "truth.*(slow|behind|later|catch)", "faster than (the )?truth"] }
        ]
      },
      {
        title: "Part 2",
        text: [
          "If inattention is the problem, the remedy may be surprisingly straightforward. In follow-up experiments, Moreno’s team found that a gentle nudge – asking people to rate the accuracy of a single, unrelated headline before they began scrolling – noticeably improved the quality of what they subsequently shared. “We did not lecture anyone or tell them what to believe,” he says. “We merely reminded them, briefly, that accuracy matters. It turns out that most people do care about the truth. They simply need to be prompted to think about it.”",
          "Another promising approach is known as “prebunking”. Rather than correcting false claims after they have spread – a process researchers liken to trying to put toothpaste back into the tube – prebunking aims to make people resistant to misinformation in advance, much as a vaccine prepares the body for a virus. Participants are exposed, in a harmless form, to the techniques commonly used to mislead: emotionally loaded language, bogus experts, the presentation of only two options when there are in fact many more. Having seen the tricks, people become noticeably better at detecting them in new material.",
          "Not everyone is convinced that such individual measures go far enough. Critics contend that focusing on users’ behaviour lets the technology companies off the hook. “You cannot nudge your way out of a business model,” says the media researcher Clara Hoffmann. “As long as platforms profit from keeping us angry and scrolling, they have little incentive to slow down the stories that do precisely that.” She would like to see stricter regulation, compelling companies to be transparent about how their algorithms determine what we see.",
          "Moreno does not entirely disagree. “Nudges are no substitute for regulation,” he says. “But regulation takes years, and people are sharing things right now. If a ten-second reminder can make a difference today, I see no reason not to use it.”"
        ],
        questions: [
          { kind: "mc", q: "What is said about the “nudge” in Moreno’s follow-up experiments?", options: ["It taught participants which headlines were unreliable", "A brief prompt made people more careful about what they passed on", "It made participants spend less time scrolling", "It worked only after it had been repeated several times"], answer: 1 },
          { kind: "short", q: "Why do researchers compare correcting false claims to “trying to put toothpaste back into the tube”?", model: "Because once misinformation has spread, it is very difficult or impossible to undo.", accept: ["difficult|hard|impossible|can.?t|cannot|not possible|almost never", "undo|take back|reverse|too late|already (spread|out)"] },
          { kind: "pair", q: "How does prebunking work?", labels: ["What people are shown:", "The result:"], model: ["The common tricks used to mislead people, in a harmless form", "They become better at spotting misinformation"], parts: [["trick|technique|method|how|example|manipulat|mislead|strateg"], ["better|spot|recogni|resist|notice|identify|detect|immune"]] },
          { kind: "mc", q: "What does the comparison with a vaccine suggest about prebunking?", options: ["It may have unwanted side effects", "It builds up resistance before people encounter the danger", "It needs to be repeated regularly to be effective", "It is most effective when introduced at a young age"], answer: 1 },
          { kind: "mc", q: "What is the meaning of “lets the technology companies off the hook” in this context?", options: ["frees them from responsibility", "makes them lose income", "forces them to change their algorithms", "brings them closer to their users"], answer: 0 },
          { kind: "mc", q: "What is Clara Hoffmann’s main point?", options: ["Users must take more responsibility for what they share", "Nudges are too costly to be introduced on a large scale", "The platforms benefit from the problem and need to be controlled by law", "Algorithms that spread anger should be banned outright"], answer: 2 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "art-cities",
    type: "articles",
    title: "Cities for Children",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "Most cities are designed for adults in cars. A growing movement of planners asks what would happen if we designed them for eight-year-olds instead.",
        text: [
          "In 1971, roughly eight out of ten British seven- and eight-year-olds travelled to school without an adult. Today the figure is closer to one in ten. Comparable declines have been recorded across much of Europe and North America. Children’s freedom to move around their own neighbourhoods – to visit a friend, buy a loaf of bread or simply wander – has contracted to a degree that would have astonished their grandparents.",
          "The conventional explanation is fear: of traffic, of strangers, of what other parents might think. Some of that fear is justified. Traffic is far heavier than it was half a century ago, and in many places the streets genuinely are hazardous for a child on foot. But the danger posed by strangers, researchers point out, has not increased at all; if anything, crimes against children by people unknown to them have become rarer. “We have a perception problem as much as a safety problem,” says Dr Lena Brandt, an urban planner who advises cities on child-friendly design. “Parents read about the rare terrible case and conclude that the street is no place for a child. The result is that streets become emptier, which makes them feel – and sometimes actually be – less safe.”",
          "Brandt believes the consequences are far-reaching. Children who are driven everywhere get less exercise, have fewer opportunities to make decisions on their own and, according to a number of studies, develop a weaker sense of direction. “Independence is acquired in small steps,” she says. “You cross a quiet street alone at eight, you take the bus at eleven, you travel across the city at fourteen. If you skip all the steps, you arrive at adulthood without the skills.”",
          "Her argument rests on a simple premise, sometimes summed up as “the eight-year-old test”: if a city is safe and pleasant enough for an eight-year-old to navigate unaccompanied, it will be safe and pleasant for everyone. “Design for the most vulnerable,” she says, “and you design for all.”"
        ],
        questions: [
          { kind: "mc", q: "What does the text say about children’s independence?", options: ["British children have less freedom than children elsewhere", "Children are far less free to move about on their own than in the past", "Children today walk to school in larger groups than before", "Grandparents are more worried about traffic than parents are"], answer: 1 },
          { kind: "short", q: "Which fear is described as not being supported by the facts?", model: "The fear of strangers.", accept: ["stranger", "people (they|children) (do not|don.?t) know|unknown"] },
          { kind: "mc", q: "What does Brandt mean by “a perception problem”?", options: ["Parents fail to notice the real dangers of heavy traffic", "Parents’ sense of the risks is out of proportion to the facts", "Children are unaware of the dangers around them", "Planners have misunderstood what parents want"], answer: 1 },
          { kind: "short", q: "According to Brandt, what happens when streets become emptier?", model: "They feel – and sometimes really are – less safe.", accept: ["less safe|more dangerous|unsafe|dangerous|not safe|hazardous"] },
          { kind: "short", q: "Give one consequence for children who are driven everywhere.", model: "Less exercise / fewer chances to make their own decisions / a weaker sense of direction.", accept: ["exercise|active|physical|fit", "decision|independen", "sense of direction|direction|find (their|the) way|navigat"] },
          { kind: "mc", q: "What is “the eight-year-old test”?", options: ["A way of checking whether children know the traffic rules", "The idea that a city that suits a child on their own will suit everyone", "A rule that children should be consulted when cities are planned", "An age limit for when children may travel without an adult"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        text: [
          "A handful of cities have taken the idea seriously. In Pontevedra, a medium-sized city in north-western Spain, the authorities banned most private cars from the historic centre at the end of the 1990s and reduced the speed limit elsewhere to 30 kilometres per hour. Streets that had been congested with traffic were handed over to pedestrians, and children now frequently walk to school in groups without adults. The number of people living in the centre has risen, and local shops, which had feared ruin, have on the whole prospered.",
          "Other cities have begun on a smaller scale. In several European countries, “school streets” close the road outside a school to cars for half an hour at the start and end of the day. The measure is inexpensive, and studies suggest that it not only reduces air pollution at the school gate but also encourages more families to walk or cycle. In Rotterdam and elsewhere, planners have created “play routes” – networks of pavements, small squares and green spaces that link schools, parks and homes, enabling children to move between them without crossing busy roads.",
          "Such schemes are not without their critics. Shop owners often fear that fewer cars will mean fewer customers, and residents who depend on their cars – including many elderly and disabled people – worry about being excluded from their own neighbourhoods. “Child-friendly cannot mean adult-hostile,” says the transport economist Jonas Weber, who has studied a number of car-free schemes. “The cities that succeed are those that take the time to consult people and find solutions for those who genuinely need to drive. The ones that fail are those that attempt to change everything overnight.”",
          "Brandt agrees that patience is essential. “You cannot simply open the door and tell children to go out,” she says. “Parents have to learn to trust the street again, and that takes years. But every time a parent sees other children walking safely to school, it becomes a little easier to let their own child do the same. Freedom, in that sense, is contagious.”"
        ],
        questions: [
          { kind: "mc", q: "What happened in Pontevedra?", options: ["Shops in the centre lost customers when cars were banned", "Children were required to walk to school in supervised groups", "The centre became a more attractive place to live and do business", "Speed limits were lowered throughout the historic centre"], answer: 2 },
          { kind: "pair", q: "What are the benefits of “school streets”?", labels: ["For the environment:", "For families’ habits:"], model: ["Less air pollution at the school gate", "More families walk or cycle"], parts: [["pollut|air|emission|clean"], ["walk|cycl|bike|bicycle|on foot"]] },
          { kind: "short", q: "What is the purpose of “play routes”?", model: "To let children move safely between schools, parks and homes without crossing busy roads.", accept: ["busy road|cross|traffic", "safe", "between|link|connect"] },
          { kind: "mc", q: "What does Jonas Weber mean by “Child-friendly cannot mean adult-hostile”?", options: ["Adults should not be allowed into areas designed for play", "Reforms for children must not neglect adults who rely on cars", "Cities should continue to be designed mainly for adults", "Children and adults ought to use separate streets"], answer: 1 },
          { kind: "mc", q: "According to Weber, what distinguishes successful car-free schemes?", options: ["They are introduced quickly, before opposition can grow", "They involve local residents and make room for those who must drive", "They begin with small measures such as school streets", "They are supported by local shop owners from the start"], answer: 1 },
          { kind: "short", q: "Explain what Brandt means by “Freedom, in that sense, is contagious.”", model: "When parents see other children walking safely on their own, they become more willing to let their own children do the same – it spreads.", accept: ["spread", "other (children|parents|families|kids)", "\\bsee|seeing|\\bsaw\\b", "more (likely|willing)|easier", "example|copy|follow"] }
        ]
      }
    ]
  }
);
