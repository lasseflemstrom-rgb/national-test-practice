// ============================================================
// National Test Practice – English 3 – exercise data
// All texts and tasks are original practice material written in the
// style of the national test. To add an exercise: copy a block of the
// same type, give it a new unique id and change the content.
// ============================================================

const DATA = {
  categories: [
    {
      id: "reading",
      title: "Reading",
      sv: "Läsförståelse",
      types: [
        { id: "articles", title: "Articles", desc: "Read longer articles and answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D." }
      ]
    },
    {
      id: "usage",
      title: "Language use",
      sv: "Språkanvändning",
      types: [
        { id: "cloze", title: "Text with gaps", desc: "Write ONE word in each gap. The word must fit grammatically and stylistically." },
        { id: "rephrase", title: "Rephrase", desc: "Rewrite sentences so that they mean the same, using a given word and 3–5 words in each gap." },
        { id: "owg", title: "Find the right word", desc: "Fill each gap in the sentences with ONE word." }
      ]
    }
  ],

  exercises: [

    // ---------------------------------------------------------
    // READING – ARTICLES
    // Question kinds: "mc", "short", "pair" (two lines, 1 point, both needed)
    // ---------------------------------------------------------
    {
      id: "art-boredom",
      type: "articles",
      title: "In Praise of Boredom",
      instructions: "Read the article and answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the text.",
      parts: [
        {
          title: "Part 1",
          intro: "We have never had more ways to escape boredom. But some psychologists believe that boredom has something important to teach us.",
          text: [
            "Ask almost anyone under thirty when they were last truly bored, and you are likely to be met with a blank stare. Boredom – that restless, slightly itchy feeling of having nothing to do – has been all but eliminated from modern life, or so it would seem. A queue at the supermarket, a delayed train, the ninety seconds it takes for the kettle to boil: every one of these small voids can now be filled instantly by the device in our pocket. We have, in effect, engineered boredom out of existence.",
            "Few people mourn its passing. Boredom has a poor reputation, and not without reason. It has been linked to overeating, reckless driving and, among teenagers, to drinking and experimenting with drugs. In one widely reported experiment, a majority of the men and about a quarter of the women taking part chose to give themselves a mild electric shock rather than sit alone with their thoughts for a few minutes. If that is how much we dislike our own company, it is hardly surprising that we reach for our phones at the first hint of tedium.",
            "Yet a growing number of psychologists argue that in our eagerness to escape boredom, we may be throwing away something valuable. “Boredom is not a malfunction,” says Dr Helen Okoro, a researcher in cognitive psychology who has spent a decade studying the subject. “It is a signal. It tells us that what we are doing is not meeting our needs and prompts us to look for something more meaningful. If we silence that signal every time it appears, we never get to find out where it might have led us.”",
            "Okoro compares boredom to physical pain. Nobody enjoys it, but a person who could not feel pain would be in constant danger, unable to tell when to pull a hand away from a hot stove. In the same way, she suggests, a person who never experiences boredom loses an important source of information about their own life. “We have become very good at numbing the feeling,” she says, “and very bad at listening to it.”",
            "There is also evidence that boredom can make us more creative. In a series of studies, participants who were first given a deliberately dull task – copying numbers out of a telephone directory, for example – later came up with more original ideas when asked to think of uses for everyday objects such as a paper cup. The explanation, researchers believe, is that a bored mind begins to wander, and mind-wandering allows the brain to make unexpected connections between ideas that would not normally meet."
          ],
          questions: [
            { kind: "mc", q: "What is said about boredom in the first paragraph?", options: ["It has become more common among young people", "Technology allows us to avoid it almost completely", "It is most often experienced while travelling", "People under thirty find it hard to describe"], answer: 1 },
            { kind: "mc", q: "What does the experiment with electric shocks suggest?", options: ["Men are less sensitive to pain than women", "Many people find being alone with their thoughts unpleasant", "Boredom causes people to take unnecessary risks", "Most people overestimate their ability to concentrate"], answer: 1 },
            { kind: "short", q: "What does Dr Okoro mean when she says that boredom is “a signal”?", model: "It tells us that what we are doing is not satisfying our needs and that we should look for something more meaningful.", accept: ["not (meeting|satisf|enough|meaningful|fulfil|giving)", "something (more |else|new|better|different)", "meaning", "\\bneeds?\\b", "change", "warn"] },
            { kind: "mc", q: "Why does Okoro compare boredom to physical pain?", options: ["Both can be treated with simple remedies", "Both are unpleasant but serve a useful purpose", "Both become worse if they are ignored", "Both are felt more strongly by some people than by others"], answer: 1 },
            { kind: "short", q: "How do researchers explain the link between boredom and creativity?", model: "A bored mind starts to wander, which lets the brain connect ideas in unexpected ways.", accept: ["wander", "connect|connection|link|combin"] }
          ]
        },
        {
          title: "Part 2",
          text: [
            "None of this means that boredom is good for us in unlimited quantities. Okoro is careful to distinguish between what she calls “situational” boredom – the brief, passing kind we feel in a waiting room – and “chronic” boredom, a long-lasting sense that life itself is empty and without purpose. The latter is closely associated with depression and deserves to be taken seriously. “I am not suggesting that we should all go and stare at a wall,” she says. “The point is not to seek out boredom for its own sake, but to stop treating every moment of it as an emergency.”",
            "Critics of the “boredom is good for you” movement argue that it romanticises a feeling that, for many people, is simply unpleasant and unproductive. The novelist Daniel Reyes has dismissed it as “a luxury opinion” – the kind of view held mainly by well-off professionals whose lives are full of interesting work. “If you spend eight hours a day packing boxes in a warehouse,” he wrote in a recent essay, “nobody needs to tell you about the creative potential of tedium. What you need is a more interesting job, or at least a shorter shift.”",
            "Okoro accepts that the criticism has some force, but argues that it misses her main point. The problem, she says, is not boredom at work but the disappearance of unstructured time in general – especially for children. Where previous generations spent long summer afternoons with little to do, many children today move from school to organised activities to screens without ever being left to their own devices. “Children who are never bored never have to learn how to entertain themselves,” she says. “And that is a skill they will need for the rest of their lives.”",
            "So what should we do? Okoro’s advice is modest. She does not recommend throwing away our phones, which she admits she would find as difficult as anyone. Instead, she suggests building small pockets of “empty time” into the day: walking to work without headphones, waiting for a bus without reaching for a screen, or simply sitting for ten minutes after a meal before turning to the next task. “At first it feels uncomfortable,” she says. “That discomfort is exactly what you are trying to get used to. After a while, you may find that your mind has rather a lot to say.”"
          ],
          questions: [
            { kind: "pair", q: "What distinction does Okoro make between two kinds of boredom?", labels: ["Situational boredom is …", "Chronic boredom is …"], model: ["brief and passing, e.g. in a waiting room", "a long-lasting feeling that life is empty and meaningless"], parts: [["brief|short|passing|temporar|waiting|moment|quick"], ["long|empty|purpose|meaning|depress|constant|permanent|lasting"]] },
            { kind: "mc", q: "What is Daniel Reyes’s main objection?", options: ["Boredom is too complex to be studied scientifically", "The positive view of boredom ignores many people’s working lives", "Creative people rarely experience boredom", "Warehouse workers should be paid more"], answer: 1 },
            { kind: "short", q: "What does Okoro see as the real problem?", model: "That people – especially children – no longer have any unstructured free time.", accept: ["unstructured", "free time", "(empty|spare) time", "never (left|bored|alone)", "organi[sz]ed", "entertain themselves", "own devices", "always busy"] },
            { kind: "mc", q: "What does the expression “left to their own devices” mean in this context?", options: ["given their own phones or tablets", "allowed to decide for themselves how to spend their time", "forced to look after themselves", "left at home without adults"], answer: 1 },
            { kind: "mc", q: "What is typical of Okoro’s advice?", options: ["It requires people to give up technology", "It is mainly aimed at parents", "It consists of small, realistic changes", "It promises quick results"], answer: 2 }
          ]
        }
      ]
    },

    {
      id: "art-mammoth",
      type: "articles",
      title: "Bringing Back the Mammoth",
      instructions: "Read the article and answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the text.",
      parts: [
        {
          title: "Part 1",
          intro: "Scientists say they may soon be able to bring a version of the woolly mammoth back to life. Should they?",
          text: [
            "For roughly four thousand years, the woolly mammoth has existed only as bones, frozen remains and cave paintings. If a small but well-funded group of scientists has its way, that may be about to change. Using gene-editing techniques, researchers say they hope to produce, within the next decade, an elephant calf carrying enough mammoth DNA to survive in the Arctic cold: hairy, insulated by fat and, to all intents and purposes, a mammoth.",
            "Strictly speaking, what they are proposing is not resurrection but reconstruction. No complete mammoth genome survives, and cloning – the technique used to create Dolly the sheep in the 1990s – requires a living cell. Instead, scientists plan to take cells from the mammoth’s closest living relative, the Asian elephant, and edit dozens of genes associated with traits such as thick hair, small ears and the ability to store fat. The resulting animal would be, in the words of one geneticist, “a cold-resistant elephant with a mammoth makeover”.",
            "Supporters of the project – which goes under the broader name of “de-extinction” – make two main arguments. The first is scientific. Developing the tools needed to edit an elephant genome, they say, will produce techniques that could help save species that are endangered today, for instance by making animals resistant to diseases that are wiping them out. The second argument is ecological, and more ambitious. Large grazing animals, the theory goes, once kept the Arctic covered in grassland by trampling snow, knocking down trees and fertilising the soil. Since the mammoths disappeared, much of that grassland has turned into moss and forest, which absorb more of the sun’s heat. Herds of mammoth-like animals could, in principle, help restore the grassland and slow the thawing of the permafrost – the frozen ground that stores vast quantities of carbon.",
            "“We are not doing this because it is cool,” says Dr Anna Kerrigan, a biologist involved in one of the projects. “We are doing it because the Arctic is in trouble and we think we have a tool that might help.”"
          ],
          questions: [
            { kind: "mc", q: "What is said about the planned “mammoth”?", options: ["It will be an exact copy of an extinct animal", "It will be a modified version of a living species", "It will be created from frozen mammoth cells", "It will be born within a year"], answer: 1 },
            { kind: "short", q: "Why is cloning not possible in this case?", model: "Cloning requires a living cell, and there are no living mammoth cells / no complete mammoth genome.", accept: ["living cell|live cell|living cells", "(no|not|isn.?t|aren.?t).*(complete|whole|intact|living|alive)", "genome", "extinct|dead"] },
            { kind: "mc", q: "What does the phrase “a mammoth makeover” suggest about the new animal?", options: ["It will basically be an elephant with some mammoth features", "It will be bigger than any living elephant", "It will need special care to survive", "It will be used mainly for entertainment"], answer: 0 },
            { kind: "pair", q: "What two main arguments do supporters of de-extinction put forward?", labels: ["The scientific argument:", "The ecological argument:"], model: ["The new techniques could help save species that are endangered today", "Mammoth-like animals could restore Arctic grassland and slow the thawing of the permafrost"], parts: [["endanger|save|protect|disease|other species|technique|tool|rescue"], ["grass|permafrost|arctic|climate|carbon|thaw|warming|heat|ecolog"]] },
            { kind: "mc", q: "How could large grazing animals affect the Arctic, according to the theory?", options: ["By eating the moss that absorbs heat", "By keeping the landscape open and grassy", "By digging up the frozen soil", "By spreading seeds from distant forests"], answer: 1 }
          ]
        },
        {
          title: "Part 2",
          text: [
            "Not everyone is convinced. The most common objection is practical. Elephants have the longest pregnancy of any land mammal – around twenty-two months – and Asian elephants are themselves endangered. Using them as surrogate mothers raises obvious ethical problems, which is why some teams are working on artificial wombs, a technology that is still, at best, years away. And even if a healthy calf were born, a single animal would achieve nothing. To have any effect on the Arctic landscape, you would need tens of thousands of them, spread over an area larger than most European countries.",
            "Then there are the animal welfare concerns. Elephants are intensely social creatures that learn how to behave from older members of their herd. A mammoth calf born in a laboratory would have no herd and no one to teach it. “We would be creating an animal whose entire way of life has been lost,” says the zoologist Marcus Feld. “It would be a mammoth in body but not in mind. I find it hard to see how that is fair to the animal.”",
            "A third group of critics worries less about the mammoths themselves than about the message the project sends. If extinction can be reversed, they argue, governments and companies may feel less pressure to prevent it in the first place. Why spend money protecting a rare frog today if scientists can simply bring it back tomorrow? Supporters dismiss this as far-fetched – nobody, they say, would seriously argue that the existence of hospitals encourages people to get ill – but the concern is shared by a number of conservation organisations, who point out that the money spent on de-extinction could protect a great many living species.",
            "Perhaps the most honest assessment comes from those who see the project as neither salvation nor disaster. “Will a few hairy elephants save the Arctic? Almost certainly not,” says the ecologist Priya Lindgren. “But the research is going to happen anyway, and some of what comes out of it will be useful. The real question is not whether we can bring back the mammoth. It is whether, having learnt how, we will look after the animals that are still here.”"
          ],
          questions: [
            { kind: "mc", q: "What is said about using elephants as surrogate mothers?", options: ["It has already been tested successfully", "It is problematic because the species is itself threatened", "It is cheaper than using artificial wombs", "It would shorten the pregnancy"], answer: 1 },
            { kind: "short", q: "Why would a single mammoth calf “achieve nothing”?", model: "Because you would need tens of thousands of animals over a huge area to change the landscape.", accept: ["thousands|many (more |animals|of them)|herds?|large numbers?|lots of|a lot of|more animals", "huge area|large area|big area"] },
            { kind: "mc", q: "What is Marcus Feld’s main concern?", options: ["The calf would be physically weak", "The calf would grow up without the social learning elephants need", "The calf would be dangerous to humans", "The calf would have to live in a zoo"], answer: 1 },
            { kind: "mc", q: "What point are supporters making with the comparison to hospitals?", options: ["Medical research also involves testing on animals", "Being able to repair damage does not make people cause it", "Conservation should be treated as a form of medicine", "Prevention is always cheaper than treatment"], answer: 1 },
            { kind: "short", q: "Explain the word far-fetched in this context.", model: "Very unlikely / exaggerated / hard to believe.", accept: ["unlikely", "unrealistic", "exaggerat", "(hard|difficult) to believe|not believable|implausible|improbable|unbelievable", "not (realistic|likely|probable|reasonable)", "absurd|ridiculous|far from"] },
            { kind: "mc", q: "What is Priya Lindgren’s view of the project?", options: ["It will solve the Arctic’s problems", "It should be stopped immediately", "It has some value, but should not distract us from protecting existing species", "It is mainly a waste of money"], answer: 2 }
          ]
        }
      ]
    },

    {
      id: "art-languages",
      type: "articles",
      title: "The Last Speakers",
      instructions: "Read the article and answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the text.",
      parts: [
        {
          title: "Part 1",
          intro: "Thousands of the world’s languages are at risk of disappearing. A linguist explains what we lose – and what can still be saved.",
          text: [
            "Somewhere in the world, every few months, a language dies. It rarely makes the news. There is no funeral, no obituary, often not even a recording. One day there are two elderly people who can still hold a conversation in the language their grandparents spoke; then one of them passes away, and the other is left with a language that no one else can answer.",
            "Of the roughly 7,000 languages spoken today, linguists estimate that around 40 per cent are endangered, and many of these have only a handful of speakers left. The causes are rarely dramatic. Languages tend not to be killed off so much as quietly abandoned. When a smaller community comes into contact with a larger, more powerful one, parents often decide – for perfectly understandable reasons – that their children’s future lies in the dominant language: the language of schools, jobs and the internet. Within two or three generations, the old language has become something the grandparents speak to each other when they don’t want the children to understand.",
            "Dr Tomas Ekholm, a linguist who has spent much of his career working with small language communities in northern Scandinavia and Siberia, is wary of describing this process in purely tragic terms. “It is easy for outsiders to become sentimental,” he says. “But people have every right to choose the language that gives their children the best chances in life. Nobody has the right to tell a family that they must stay poor in order to preserve something for the benefit of academics.”",
            "Even so, Ekholm believes the loss is real, and much greater than most people imagine. Every language, he argues, is a unique way of organising human experience. Some languages have no words for “left” and “right” and describe everything by compass direction instead – so that a speaker might tell you there is an ant on your south-west leg. Others make a grammatical distinction between things the speaker has seen with their own eyes and things they have only heard about. “When a language disappears,” he says, “we do not just lose a list of words. We lose an entire set of answers to the question of what is worth noticing.”"
          ],
          questions: [
            { kind: "mc", q: "What is said about the death of languages in the first paragraph?", options: ["It usually happens suddenly", "It tends to go unnoticed", "It is carefully documented", "It mainly affects written languages"], answer: 1 },
            { kind: "mc", q: "How do languages usually disappear, according to the text?", options: ["They are banned by governments", "Speakers gradually stop passing them on", "They are replaced by new dialects", "Their speakers are forced to move away"], answer: 1 },
            { kind: "short", q: "Why do parents often choose the dominant language for their children?", model: "They believe it will give their children better opportunities – in school, work and life.", accept: ["future", "job|work|career|employ", "school|education", "chance|opportunit|success|better life"] },
            { kind: "mc", q: "What does the text suggest about the role of the old language in the end?", options: ["It becomes a kind of private code for the older generation", "It is used to teach the children family traditions", "It is only spoken on special occasions", "It survives mainly in written form"], answer: 0 },
            { kind: "mc", q: "What warning does Ekholm give?", options: ["Linguists should not interfere with each other’s research", "Outsiders should not judge families’ language choices", "Endangered languages cannot be saved", "Academics care too little about poverty"], answer: 1 },
            { kind: "short", q: "According to Ekholm, what is really lost when a language disappears?", model: "A unique way of seeing and organising the world – of deciding what is worth noticing.", accept: ["way of (seeing|thinking|organi|understanding|looking|describing)", "world ?view|perspective|outlook", "experience", "notic", "culture|knowledge|understanding of the world"] }
          ]
        },
        {
          title: "Part 2",
          text: [
            "Not all the news is bad. Over the past few decades, a number of communities have managed not only to slow the decline of their languages but to reverse it. The best-known example is Hebrew, which for centuries was used mainly in religious texts and became the everyday language of millions within a few generations. More recent success stories are smaller in scale but no less striking. In New Zealand, Māori “language nests” – pre-schools where young children are cared for entirely in Māori by fluent elders – have helped create a generation of young speakers. In Wales, the share of children who can speak Welsh has grown since the language was given equal status with English in public life.",
            "What these cases have in common, Ekholm says, is that they did not rely on enthusiasm alone. “Goodwill is not enough. A language survives when people need it – when it is the language of the playground, the shop, the football team. A language that is only spoken in the classroom becomes a school subject, and nobody ever dreamt in a school subject.”",
            "Technology, often blamed for speeding up the decline of small languages, may also turn out to be part of the solution. Young speakers of minority languages now produce podcasts, music and social media content in languages that a generation ago had almost no presence outside the home. Some communities are working with software developers to create keyboards, spell-checkers and even voice assistants in their own language. “Twenty years ago, a teenager who wanted to be modern had to switch to the majority language,” says Ekholm. “Now they can be modern in their grandmother’s language. That changes everything.”",
            "He remains cautious, however. For the languages with only a few elderly speakers left, there is often little to be done except record as much as possible before it is too late. Ekholm has spent many evenings in small kitchens with a microphone, listening to people tell stories that no one else alive can understand. “Sometimes they ask me who will listen to the recordings,” he says. “I tell them the truth: I don’t know. Perhaps nobody. Perhaps one day a young person will find them and decide to learn. That possibility is worth a great deal.”"
          ],
          questions: [
            { kind: "mc", q: "What does the example of Hebrew show?", options: ["Religious languages are the hardest to revive", "A language can return to everyday use", "Small communities protect their languages better", "Languages survive mainly in written form"], answer: 1 },
            { kind: "pair", q: "What measures have helped languages recover in New Zealand and Wales?", labels: ["In New Zealand:", "In Wales:"], model: ["“Language nests” – pre-schools where children are cared for in Māori by fluent elders", "Welsh was given equal status with English in public life"], parts: [["nest|pre.?school|kindergarten|elder|day ?care"], ["equal|status|official|public life|same as english"]] },
            { kind: "mc", q: "What does Ekholm mean by “nobody ever dreamt in a school subject”?", options: ["Students find language lessons boring", "A language must be part of everyday life to really live", "Children learn languages best while sleeping", "Schools should not teach minority languages"], answer: 1 },
            { kind: "short", q: "How has technology changed things for young speakers of minority languages?", model: "They can now use their language in modern media – they can be modern in it (podcasts, music, social media).", accept: ["modern", "podcast|music|social media|online|internet|keyboard|app|spell|voice assistant|content"] },
            { kind: "mc", q: "What is Ekholm’s attitude to his recordings?", options: ["He thinks they are mostly useless", "He is sure they will save the languages", "He sees value in them even though their future use is uncertain", "He regrets not having started earlier"], answer: 2 }
          ]
        }
      ]
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – TEXT WITH GAPS
    // ---------------------------------------------------------
    {
      id: "cloze-judge",
      type: "cloze",
      title: "From Courtroom to Kitchen",
      instructions: "Read the following article about a judge who became a chef. In the text, there are a number of words missing. Write ONE word in each gap. The word should fit in grammatically and stylistically. Contractions (e.g. it’s, can’t) count as two words.",
      text: [
        "When Margaret Owusu announced that she was stepping down as a High Court judge to open a restaurant, her colleagues assumed she was joking. After all, she had spent nearly three decades building a reputation as one of the sharpest legal minds of her [1], and was widely tipped for an even more senior position. At fifty-six, she seemed to have little to gain and a great [2] to lose.",
        "“People kept asking me whether I was having some kind of crisis,” she says, laughing. “I wasn’t. I had simply realised that if I didn’t do it now, I never [3].”",
        "Cooking, she explains, had always been her refuge. As a young barrister working eighty-hour weeks, she would come home late at night and cook elaborate meals [4] scratch, simply to clear her head. Friends began [5] ask for her recipes, then for dinner invitations, and eventually for advice on [6] restaurants of their own.",
        "The transition was not as smooth as she had hoped. Within three months of opening, the restaurant had been [7] by a burst water pipe, a staff shortage and a scathing review in a national newspaper [8] described the food as “competent but cautious”. “That one hurt,” she admits. “Mainly because it was [9].”",
        "Rather than [10] up, she closed the restaurant for a fortnight, rewrote the menu and, [11] the first time in her life, allowed herself to take risks. “In court, caution is a virtue. You cannot afford to be wrong. In a kitchen, playing it safe is the [12] way to be forgotten.”",
        "Today the restaurant is fully booked [13] in advance, and the same newspaper has since published a second, considerably [14] enthusiastic review. Owusu, now sixty, shows no sign of [15] down. Asked whether she ever misses the law, she pauses. “Sometimes. But I have yet to meet a lawyer who was as happy at the end of a working day as a chef who has just fed a hundred people well.”"
      ],
      answers: {
        1: ["generation"],
        2: ["deal"],
        3: ["would"],
        4: ["from"],
        5: ["to"],
        6: ["opening", "starting", "running", "launching"],
        7: ["hit", "struck", "plagued", "affected", "damaged"],
        8: ["which", "that"],
        9: ["true", "right", "fair", "accurate", "justified", "deserved"],
        10: ["giving"],
        11: ["for"],
        12: ["surest", "quickest", "fastest", "best", "easiest", "simplest"],
        13: ["weeks", "months"],
        14: ["more"],
        15: ["slowing"]
      }
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – REPHRASE
    // before + [gap] + after. "answers" lists all accepted gap texts.
    // Contractions count as two words.
    // ---------------------------------------------------------
    {
      id: "reph-a",
      type: "rephrase",
      title: "Rephrase A",
      instructions: "Change the sentences so that the meaning becomes as close as possible to the original, using the word given in bold. You must use between three and five words in each gap, including the word given. Contractions (e.g. it’s, can’t) count as two words. Do not change the word given.",
      examples: [
        { sentence: "He realised that a window had been left open.", key: "someone", before: "He realised that", after: "a window open.", answer: "someone had left" }
      ],
      items: [
        { sentence: "It wasn’t necessary for you to book a table; the restaurant was almost empty.", key: "need", before: "You", after: "a table; the restaurant was almost empty.", answers: ["needn't have booked", "need not have booked", "did not need to book", "didn't need to book"] },
        { sentence: "I regret not studying harder for the exam.", key: "wish", before: "I", after: "harder for the exam.", answers: ["wish I had studied", "wish I'd studied", "wish that I had studied", "wish that I'd studied"] },
        { sentence: "People say that the company is planning to close several factories.", key: "said", before: "The company", after: "planning to close several factories.", answers: ["is said to be"] },
        { sentence: "It is possible that the minister did not know about the scandal.", key: "unaware", before: "The minister", after: "the scandal.", answers: ["may have been unaware of", "might have been unaware of", "could have been unaware of", "was possibly unaware of", "was perhaps unaware of"] },
        { sentence: "Despite the bad weather, thousands of people came to the festival.", key: "spite", before: "Thousands of people came to the festival", after: "weather.", answers: ["in spite of the bad"] },
        { sentence: "The film was so good that we watched it twice.", key: "such", before: "It was", after: "film that we watched it twice.", answers: ["such a good"] },
        { sentence: "Nobody had told me about the change of plan.", key: "informed", before: "I", after: "about the change of plan.", answers: ["had not been informed", "hadn't been informed", "was not informed", "wasn't informed", "had never been informed"] },
        { sentence: "She didn’t tell anyone about her decision until the very last minute.", key: "kept", before: "She", after: "until the very last minute.", answers: ["kept her decision secret", "kept her decision a secret", "kept her decision to herself", "kept quiet about her decision", "kept it to herself", "kept it a secret"] }
      ]
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – FIND THE RIGHT WORD
    // ---------------------------------------------------------
    {
      id: "frw-a",
      type: "owg",
      title: "Find the Right Word A",
      instructions: "In the following sentences there are gaps. Each gap should be filled with ONE word. The word must fit in grammatically and stylistically. There should be no contractions (e.g. it’s, can’t).",
      items: [
        { text: "The new evidence casts serious ___ on the witness’s version of events.", answers: ["doubt", "doubts"] },
        { text: "The proposal was rejected out of ___ by the committee, without any real discussion.", answers: ["hand"] },
        { text: "She was ___ aware that her decision would be unpopular, but she went ahead anyway.", answers: ["well", "fully", "acutely", "perfectly", "painfully", "keenly", "very", "quite"] },
        { text: "The government has come ___ heavy criticism for its handling of the crisis.", answers: ["under"] },
        { text: "In ___ of the new evidence, the court decided to reopen the case.", answers: ["light", "view"] },
        { text: "The director took full ___ for the mistake and offered to resign.", answers: ["responsibility", "blame"] },
        { text: "Unfortunately, the concert had to be cancelled due to circumstances beyond our ___.", answers: ["control"] },
        { text: "There is no ___ in arguing with him; he never changes his mind.", answers: ["point", "use", "sense"] },
        { text: "Few scientists would ___ that climate change is one of the greatest challenges of our time.", answers: ["deny", "dispute", "question"] },
        { text: "The report ___ attention to the poor working conditions in the factories.", answers: ["drew", "draws", "called", "calls"] }
      ]
    }
  ]
};
