// ============================================================
// National Test Practice – English 1 – exercise data
// To add a new exercise: copy an existing block of the same type,
// give it a new unique id, and change the content.
// ============================================================

const DATA = {
  categories: [
    {
      id: "reading",
      title: "Reading",
      sv: "Läsförståelse",
      types: [
        { id: "news", title: "Short news texts", desc: "Read short news items. Choose the best alternative – A, B, C or D." },
        { id: "long", title: "Longer text", desc: "Read a longer text in two parts. Answer with a few words or choose the best alternative." }
      ]
    },
    {
      id: "usage",
      title: "Language use",
      sv: "Språkanvändning",
      types: [
        { id: "words", title: "Word explanations", desc: "Read explanations of words. Find the word that matches each explanation." },
        { id: "owg", title: "One-word gaps", desc: "Fill each gap in the sentences with ONE word." },
        { id: "cloze", title: "Text with gaps – write the word", desc: "Read a text with missing words. Write ONE word in each gap." },
        { id: "mccloze", title: "Text with gaps – choose the word", desc: "Read a text with missing words. Choose the best alternative for each gap." }
      ]
    }
  ],

  exercises: [

    // ---------------------------------------------------------
    // READING – SHORT NEWS TEXTS
    // ---------------------------------------------------------
    {
      id: "news-a",
      type: "news",
      title: "News in Brief A",
      instructions: "Read the following short texts and then show that you have understood by choosing the best alternative – A, B, C or D.",
      items: [
        {
          title: "Lost and Found",
          text: ["A woman in Norway who lost her wedding ring while gardening in 2009 has finally got it back – thanks to a vegetable. Thirteen years later, her husband pulled up a carrot that had grown straight through the ring. “It fitted the carrot perfectly,” she said, adding that from now on she would keep the ring on a chain rather than on her finger."],
          questions: [
            { q: "The text is about…", options: ["a surprising discovery", "a careless husband", "a successful harvest", "an expensive wedding"], answer: 0 }
          ]
        },
        {
          title: "Slow Post",
          text: ["A postcard sent from a holiday camp in 1959 has finally reached its address in Bristol – 64 years late. The present owners of the house tracked down the daughter of the woman it was addressed to through social media. Royal Mail could not explain the delay but suggested the card may have been stuck behind a machine at a sorting office."],
          questions: [
            { q: "What is said about the postcard?", options: ["It was sent to the wrong address", "Nobody knows for sure why it was late", "It was found on social media", "Its sender has been found"], answer: 1 }
          ]
        },
        {
          title: "Sleepy Students",
          text: ["Researchers at a Swiss university have found that teenagers who start school an hour later do not simply stay up an hour longer at night. Instead, they get on average 45 more minutes of sleep and say they feel more alert during lessons. Several schools in the region are now considering changing their timetables."],
          questions: [
            { q: "What does the research suggest?", options: ["Teenagers waste a lot of time in the morning", "A later start is good for students", "Students prefer lessons in the evening", "The school day should be shorter"], answer: 1 },
            { q: "What is said about schools in the region?", options: ["They have already changed their timetables", "They might introduce later starting times", "They have criticised the researchers", "They want students to go to bed earlier"], answer: 1 }
          ]
        },
        {
          title: "Special Delivery",
          text: ["When delivery driver Tom Hendry stopped outside a house in Leeds last Tuesday, he expected nothing more unusual than a signature. Instead, he noticed smoke coming from an upstairs window and heard a dog barking inside. Finding the front door unlocked, he went in, followed the barking and carried an elderly terrier out to safety minutes before firefighters arrived.", "The owner, who had popped out to the shops, says she will never complain about late deliveries again. Tom, however, insists he did nothing special. “Anyone would have done the same,” he said. “Besides, I still had forty parcels to deliver.”"],
          questions: [
            { q: "Another suitable title for this text would be…", options: ["A Delivery with a Difference", "Firefighters Save Family Pet", "Driver Complains About Workload", "Lost Dog Returns Home"], answer: 0 },
            { q: "What is true about the owner?", options: ["She was hurt in the fire", "She was not at home at the time", "She had complained about Tom", "She called the fire brigade"], answer: 1 },
            { q: "How does Tom react to what happened?", options: ["He is proud of what he did", "He does not think he is a hero", "He wants a reward from the owner", "He is angry about his workload"], answer: 1 }
          ]
        }
      ]
    },

    {
      id: "news-b",
      type: "news",
      title: "News in Brief B",
      instructions: "Read the following short texts and then show that you have understood by choosing the best alternative – A, B, C or D.",
      items: [
        {
          title: "Costly Photo",
          text: ["A tourist in Italy has been fined €500 after climbing a 300-year-old fountain to take a photograph of himself. Local police say that damage to historic monuments caused by visitors looking for the perfect picture has become a growing problem in the city."],
          questions: [
            { q: "The text is about…", options: ["a talented photographer", "a visitor breaking rules", "a newly repaired fountain", "a city attracting tourists"], answer: 1 }
          ]
        },
        {
          title: "Robot Waiters",
          text: ["A restaurant in South Korea that replaced its waiters with robots has quietly hired two of its human staff again. According to the owner, the machines were good at carrying plates, but customers missed being able to ask questions about the menu – and the robots could not cope with children running between the tables."],
          questions: [
            { q: "It is suggested that…", options: ["customers were afraid of the robots", "machines cannot do everything a person can", "children are no longer welcome in the restaurant", "the robots were too expensive to keep"], answer: 1 }
          ]
        },
        {
          title: "Better Late than Never",
          text: ["A library in Ohio has received a book that was borrowed in 1955, together with a letter of apology and a cheque for $100 to cover the fine. The borrower’s son found the book while clearing out his late mother’s attic."],
          questions: [
            { q: "The text is about…", options: ["a library raising its fines", "a book being returned very late", "a rare book worth a fortune", "a family selling old books"], answer: 1 }
          ]
        },
        {
          title: "What’s in a Name?",
          text: ["Researchers who spent years recording wild African elephants in Kenya believe the animals call each other by name. Using a computer program, the team studied hundreds of low rumbling calls and found that each call seemed to be aimed at one particular animal. When the scientists played back a recording of a call meant for a certain elephant, that animal responded eagerly, walking towards the loudspeaker, while the others mostly ignored it.", "Unlike parrots and dolphins, which copy the sounds of the animal they want to contact, elephants appear to use invented names – something that was previously thought to be unique to humans. The researchers now hope to find out whether elephants also have names for places or objects."],
          questions: [
            { q: "How did the researchers test their idea?", options: ["They taught the elephants new sounds", "They played recorded calls to the animals", "They followed one elephant for many years", "They compared elephants with parrots"], answer: 1 },
            { q: "What makes the elephants’ behaviour special?", options: ["They copy the voices of humans", "They react to computer programs", "They use sounds that they have made up", "They communicate over long distances"], answer: 2 }
          ]
        },
        {
          title: "Listen Carefully",
          text: ["Every morning, Priya Shah puts on her headphones and listens to the same ten seconds of sound over and over again. She works as a sound tester for a company that makes electric cars, which are so quiet that they must produce an artificial noise to warn people walking nearby. “My friends think I spend all day listening to music,” she laughs. In reality, the job takes a trained ear: testers must notice tiny differences in sound that most people cannot hear, and the company tests hundreds of applicants for every position."],
          questions: [
            { q: "What is said about Priya’s job?", options: ["It is easy to get", "It requires a special ability", "It involves writing music", "Her friends would like to do it"], answer: 1 }
          ]
        },
        {
          title: "All Thumbs",
          text: ["Teachers in Denmark report that more and more young children starting school are unable to hold a pencil properly or cut with scissors. Many blame the hours spent swiping on tablets instead of drawing, building or playing with clay. “They can open an app in seconds,” said one teacher, “but tying their shoelaces is a different matter.”"],
          questions: [
            { q: "What is said in the text?", options: ["Young children are poor at using technology", "Schools are introducing tablets earlier", "Some basic practical skills seem to be missing", "Parents are worried about the teachers’ methods"], answer: 2 }
          ]
        }
      ]
    },

    // ---------------------------------------------------------
    // READING – LONGER TEXT
    // ---------------------------------------------------------
    {
      id: "long-mull",
      type: "long",
      title: "A Summer on Mull",
      instructions: "Read the following text about a summer job in Scotland. Answer the questions either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the text.",
      parts: [
        {
          title: "Part 1",
          intro: "Emma looks back on the summer when she was eighteen and took a job at a small hotel on a Scottish island.",
          text: [
            "Looking back, I’m not sure what made me answer the advertisement. “Hotel staff wanted for the summer season. Isle of Mull. Accommodation provided.” I was eighteen, had just finished school and had never been further north than Manchester. My mother read the advert over my shoulder and said nothing, which in our family was the same as saying a great deal.",
            "The interview took place over the phone. A woman called Mrs Gilchrist asked whether I could cook, whether I minded early mornings and whether I was “the sort of girl who cries”. I said yes, no and no – the first answer being a lie, the second a guess and the third a hope. She told me to arrive on the first of June and to bring “sensible shoes and a sense of humour”.",
            "The journey took two days, three trains and a ferry. By the time I stepped onto the pier at Tobermory, it was raining in a way I had never seen before – not falling so much as hanging in the air. Nobody was there to meet me. After an hour, a man in a tractor stopped and asked if I was “the new girl for Gilchrist’s”. I climbed up beside him and we drove the last six miles in silence, which, I would later learn, was how most conversations on the island went.",
            "The hotel was smaller than the photograph had suggested and a good deal older. My room was in the attic, with a window that would not close and a bed that would not stop creaking. On the first morning I was woken at half past five by Mrs Gilchrist knocking on the door. “Breakfast for twenty-two,” she announced. “You’re on toast.” It took me most of that first week to realise that being “on toast” was a promotion I had not yet earned. I burnt so much bread that the smoke alarm was eventually switched off – not, I suspect, for my sake, but for the guests’."
          ],
          questions: [
            { kind: "mc", q: "How did Emma’s mother react to the advertisement?", options: ["She encouraged her to apply", "She tried to talk her out of it", "She seemed to have doubts that she kept to herself", "She was not interested in it"], answer: 2 },
            { kind: "short", q: "In the phone interview, which of Emma’s answers did she know was not true?", model: "That she could cook.", accept: ["cook"] },
            { kind: "mc", q: "What do Emma’s answers to Mrs Gilchrist’s questions suggest?", options: ["She was well prepared for the job", "She really wanted to get the job", "She did not take the interview seriously", "She wanted to impress her mother"], answer: 1 },
            { kind: "short", q: "What was strange about the rain when Emma arrived on Mull?", model: "It seemed to hang in the air instead of falling.", accept: ["hang|hung", "\\bair\\b", "n.?t (really )?(fall|falling)|not (really )?(fall|falling)", "float"] },
            { kind: "short", q: "How did Emma get from the pier to the hotel?", model: "A man gave her a lift in his tractor.", accept: ["tractor", "\\blift\\b", "\\bride\\b", "picked (her|me) up", "drove (her|me)"] },
            { kind: "mc", q: "What does Emma say about the people on the island?", options: ["They were unfriendly to newcomers", "They did not talk very much", "They worked hard on their farms", "They were curious about her"], answer: 1 },
            { kind: "short", q: "Give one example that shows that Emma’s room was not very comfortable.", model: "The window would not close / the bed creaked.", accept: ["window", "creak", "\\bbed\\b", "squeak", "noisy"] },
            { kind: "mc", q: "According to Emma, the smoke alarm was switched off mainly to…", options: ["help her learn to cook", "save money on repairs", "avoid disturbing the guests", "let her work faster"], answer: 2 }
          ]
        },
        {
          title: "Part 2",
          text: [
            "Things improved, slowly. Mrs Gilchrist turned out to be strict but fair, and once she had decided I was not going to run home, she began to teach me properly – how to make porridge the way the guests expected, how to fold a napkin into something that looked a little like a bird, and how to say “certainly, madam” in a voice that meant the exact opposite. The other staff were a chef from Glasgow called Davie, who sang opera while he chopped onions, and a Polish student, Kasia, who had worked in hotels all over Europe and could carry four plates on one arm. It was Kasia who taught me the most important rule of the job: never let a guest see you panic.",
            "In the middle of July, that rule was put to the test. Mrs Gilchrist slipped on the kitchen steps and broke her wrist, and on the same evening a coach full of American tourists arrived two days earlier than they had booked. Davie wanted to send them to the hotel in the next village. Kasia refused. Between the three of us we cooked, served and cleared dinner for forty people, with Mrs Gilchrist shouting instructions from a chair in the corridor, her arm in a sling. At one point I dropped an entire tray of desserts and, remembering Kasia’s rule, simply smiled and announced that the chef was preparing something special. Davie, to his credit, produced a cheese board in under four minutes.",
            "When the season ended, Mrs Gilchrist gave me an envelope with my wages and, inside it, a note that said only: “Same time next year?” I went back for three more summers. I never did learn to make proper toast, but I learnt something more useful – that most problems look smaller once you stop trying to hide them and start dealing with them. I still have the note. It is pinned above my desk, next to a photograph of a very wet girl standing on a pier, looking as though she has made a terrible mistake."
          ],
          questions: [
            { kind: "short2", q: "What did Mrs Gilchrist teach Emma? Give two examples.", model: ["How to make porridge", "How to fold a napkin (like a bird)", "How to say “certainly, madam”"], parts: [["porridge"], ["napkin|bird|fold"], ["certainly|madam"]] },
            { kind: "mc", q: "What made Mrs Gilchrist start teaching Emma properly?", options: ["She realised that Emma was going to stay", "She had broken her wrist", "Emma had asked her for help", "The guests had complained"], answer: 0 },
            { kind: "short", q: "What was Kasia’s most important rule?", model: "Never let a guest see you panic.", accept: ["panic"] },
            { kind: "short2", q: "Why was the evening in July so difficult? Give two reasons.", model: ["Mrs Gilchrist broke her wrist", "A coach of tourists arrived two days early"], parts: [["wrist|broke|broken|slipped|fell|injur|hurt"], ["early|coach|tourist|american|unexpected|forty|40"]] },
            { kind: "mc", q: "Davie wanted to…", options: ["refuse to cook for the tourists", "send the guests somewhere else", "call Mrs Gilchrist for help", "make a special dessert"], answer: 1 },
            { kind: "short", q: "What did Emma do when she dropped the desserts?", model: "She smiled and said that the chef was preparing something special.", accept: ["smil", "special", "pretend", "calm"] },
            { kind: "mc", q: "What does the note “Same time next year?” show?", options: ["Mrs Gilchrist was short of staff", "Mrs Gilchrist was happy with Emma’s work", "Emma had asked to come back", "Emma would be paid later"], answer: 1 }
          ]
        },
        {
          title: "After reading the whole text",
          text: [],
          questions: [
            { kind: "short", q: "What does Emma say was the most useful thing she learnt?", model: "That problems look smaller when you stop hiding them and deal with them.", accept: ["problem.*(small|deal|hid|face|solv)", "(deal|face|solv)\\w*.*problem", "stop hiding", "not hid"] },
            { kind: "mc", q: "What would be a suitable alternative title for this text?", options: ["A Recipe for Disaster", "Lessons from an Island Kitchen", "The American Tourists", "Running Away from Home"], answer: 1 }
          ]
        }
      ]
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – WORD EXPLANATIONS
    // ---------------------------------------------------------
    {
      id: "words-a",
      type: "words",
      title: "Can You Find the Word? A",
      instructions: "Below there are twelve explanations of words. Read them and decide which word is explained. Choose the word from the list. There are many more words than explanations, so you cannot use all the words.",
      words: ["apron", "blanket", "chimney", "clue", "debt", "drought", "engine", "fence", "flood", "harbour", "hedge", "jury", "lid", "luggage", "puddle", "rope", "shelf", "sleeve", "thief", "tool", "umbrella", "wage"],
      items: [
        { def: "A long period when there is little or no rain", answer: "drought" },
        { def: "A cover that fits on top of a pot or a box", answer: "lid" },
        { def: "Money that you owe to somebody", answer: "debt" },
        { def: "The part of a piece of clothing that covers your arm", answer: "sleeve" },
        { def: "A piece of cloth you wear over your clothes to keep them clean while cooking", answer: "apron" },
        { def: "A group of people in a court who decide whether somebody is guilty", answer: "jury" },
        { def: "A small pool of water on the ground, especially after rain", answer: "puddle" },
        { def: "A place on the coast where ships can stay safely", answer: "harbour" },
        { def: "A row of bushes growing close together, used as a border around a garden or field", answer: "hedge" },
        { def: "A pipe or passage that takes smoke from a fire up through the roof", answer: "chimney" },
        { def: "A piece of information that helps you solve a mystery or a problem", answer: "clue" },
        { def: "A flat board fixed to a wall, used for putting things on", answer: "shelf" }
      ]
    },
    {
      id: "words-b",
      type: "words",
      title: "Can You Find the Word? B",
      instructions: "Below there are twelve explanations of words. Read them and decide which word is explained. Choose the word from the list. There are many more words than explanations, so you cannot use all the words.",
      words: ["ankle", "bargain", "bucket", "cage", "crowd", "deadline", "envelope", "fare", "fee", "grave", "hint", "journey", "knot", "label", "leak", "mirror", "pillow", "queue", "scar", "stain", "sting", "wrist"],
      items: [
        { def: "The money you pay to travel by bus, train or taxi", answer: "fare" },
        { def: "A line of people waiting for something", answer: "queue" },
        { def: "A mark left on the skin after a wound has healed", answer: "scar" },
        { def: "Something bought for less than its usual price", answer: "bargain" },
        { def: "A structure made of bars in which birds or animals are kept", answer: "cage" },
        { def: "A dirty mark on clothes or furniture that is difficult to remove", answer: "stain" },
        { def: "A small hole through which liquid or gas escapes", answer: "leak" },
        { def: "A paper cover for a letter", answer: "envelope" },
        { def: "The joint between your hand and your arm", answer: "wrist" },
        { def: "A time or date by which something must be finished", answer: "deadline" },
        { def: "A soft cushion on which you rest your head in bed", answer: "pillow" },
        { def: "A place in the ground where a dead person is buried", answer: "grave" }
      ]
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – ONE-WORD GAPS
    // Write ___ where the gap is. List every accepted answer.
    // ---------------------------------------------------------
    {
      id: "owg-a",
      type: "owg",
      title: "One-Word Gaps A",
      instructions: "In the following sentences there are gaps. Fill each gap with ONE word. The word should be grammatically correct and make sense in the context. Remember to check your spelling.",
      items: [
        { text: "I’m not sure I can come to the party, but I’ll do my ___ to be there.", answers: ["best"] },
        { text: "She has lived in London for years, so she is used ___ the traffic by now.", answers: ["to"] },
        { text: "Tom: Can I borrow your bike?\nAnna: Of ___! Just bring it back by six.", answers: ["course"] },
        { text: "The tickets were sold out in ten minutes. We were lucky to get any at ___.", answers: ["all"] },
        { text: "It’s no ___ calling him now. He never answers his phone after nine.", answers: ["use", "point"] },
        { text: "The film was so boring that I fell ___ halfway through.", answers: ["asleep"] },
        { text: "I don’t mind which restaurant we go to. It’s ___ to you.", answers: ["up"] },
        { text: "Sarah: Have you finished your essay?\nMax: Not ___. I still have to write the conclusion.", answers: ["yet", "quite"] },
        { text: "You should take an umbrella just in ___ it rains.", answers: ["case"] },
        { text: "He said he was sorry, but to be honest I couldn’t care ___.", answers: ["less"] }
      ]
    },
    {
      id: "owg-b",
      type: "owg",
      title: "One-Word Gaps B",
      instructions: "In the following sentences there are gaps. Fill each gap with ONE word. The word should be grammatically correct and make sense in the context. Remember to check your spelling.",
      items: [
        { text: "We’ve run ___ of milk, so I’ll have to go to the shop.", answers: ["out"] },
        { text: "It took me almost three weeks to get ___ my cold.", answers: ["over", "rid"] },
        { text: "Jenny: Do you want tea or coffee?\nBen: I don’t mind. Either ___ is fine.", answers: ["one", "way"] },
        { text: "My parents let me stay out late as ___ as I text them.", answers: ["long"] },
        { text: "I knew her name, but at that moment it just slipped my ___.", answers: ["mind"] },
        { text: "The meeting was put ___ until next week because the manager was ill.", answers: ["off", "back"] },
        { text: "You look exhausted. Why don’t you take a ___ for a few minutes?", answers: ["break", "rest", "nap", "breather"] },
        { text: "She speaks French very well, ___ she has never lived in France.", answers: ["although", "though"] },
        { text: "Kim: I’m sorry I broke your cup.\nLee: Never ___. It was an old one anyway.", answers: ["mind"] },
        { text: "I have no idea where my keys are. I must have left them ___ at the café.", answers: ["behind"] }
      ]
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – TEXT WITH GAPS (WRITE THE WORD)
    // [1], [2] ... in the text mark the gaps.
    // ---------------------------------------------------------
    {
      id: "cloze-expert",
      type: "cloze",
      title: "The Local Expert",
      instructions: "Read the following text. There are a number of words missing. Write ONE word in each gap. The word should make sense in the context and fit in grammatically. Remember to check your spelling.",
      text: [
        "Ever since I helped my neighbour Mrs Patel restart her computer, I have had a reputation in our street [1] something of a technology expert. I am not quite sure how it happened. All I did was press the button on the back, but the way she told the story, you [2] think I had saved her from a disaster.",
        "Within a week, people I had never spoken to [3] were knocking on my door. Could I have a look at their printer? Did I know why their phone kept switching itself [4]? Would I mind setting up the new television they had [5] for their grandchildren? At first I tried to explain that I knew no [6] about these things than they did, but nobody wanted to hear it. Mr Jones from number twelve simply laughed and said I was [7] modest.",
        "So I gave [8] trying to explain. Instead, I started reading online guides late at night, and in the morning I would turn up with a confident smile, as [9] I had known the answer all along. Most of the time, switching the machine off and on again was all it [10]. When that did not work, I would frown, shake my head and say that it was an old model and probably not worth [11]. People seemed to find this very comforting.",
        "The problem is that my reputation has now spread [12] beyond our street. Last Saturday a man I had never [13] before stopped me in the supermarket and asked [14] I could take a look at his car. I told him that cars were not really my area. He looked at me [15] if I had refused to save his life. “But Mrs Patel said you could fix anything,” he said.",
        "I have decided that there is only one thing [16] do. I am going to buy a book about engines. After [17], how hard can it be? And if that fails, I can [18] tell him it is an old model."
      ],
      answers: {
        1: ["as"],
        2: ["would", "might", "could", "’d"],
        3: ["before"],
        4: ["off", "on"],
        5: ["bought", "got", "ordered", "purchased", "received"],
        6: ["more"],
        7: ["being", "too", "just", "only"],
        8: ["up"],
        9: ["if", "though"],
        10: ["took", "needed", "required"],
        11: ["repairing", "fixing", "saving", "keeping"],
        12: ["far", "well", "way"],
        13: ["met", "seen"],
        14: ["whether", "if"],
        15: ["as"],
        16: ["to"],
        17: ["all"],
        18: ["always", "still", "just"]
      }
    },

    // ---------------------------------------------------------
    // LANGUAGE USE – TEXT WITH GAPS (CHOOSE THE WORD)
    // ---------------------------------------------------------
    {
      id: "mccloze-library",
      type: "mccloze",
      title: "A Library of Things",
      instructions: "Read the following text. A number of words have been left out. For each gap there are four alternatives. Choose the best alternative – A, B, C or D.",
      text: [
        "Have you ever bought a drill, used it once and then left it in a cupboard for years? If so, you are not alone – and a growing number of communities think they have the [1].",
        "A “Library of Things” works in much the same way as an ordinary library, [2] instead of books, members borrow everyday objects: tools, tents, sewing machines, ladders and even party equipment. Members pay a small yearly fee or simply [3] an item of their own, and can then borrow what they need for a week at a time.",
        "The idea first [4] popular in Germany and Canada, but there are now hundreds of such libraries across Europe. In Sweden, several towns have opened one in [5] with the local council. “Most people only need a drill for about fifteen minutes in its whole [6],” explains Maria Lind, who helps run a library in a small town outside Uppsala. “It makes [7] sense for everybody to own one.”",
        "Supporters say the libraries save money, reduce waste and [8] people together. “Borrowers often stay for a coffee and a chat,” says Lind. “Some of them have become good friends.” Volunteers also [9] repair cafés where broken things can be fixed [10] of thrown away.",
        "There are challenges, [11]. Some items come back damaged or dirty, and a few are never returned at all. “We have to [12] people to bring things back,” Lind admits. “But [13] the most part, people are very careful with things they know others will use after them.”",
        "[14] these libraries can really change the way we shop remains to be seen. But with prices rising and storage space [15], more and more people seem willing to give sharing a try."
      ],
      gaps: {
        1: { options: ["solution", "question", "reason", "problem"], answer: 0 },
        2: { options: ["unless", "except", "but", "whether"], answer: 2 },
        3: { options: ["borrow", "donate", "refuse", "sell"], answer: 1 },
        4: { options: ["became", "made", "went", "turned"], answer: 0 },
        5: { options: ["partnership", "relation", "charge", "favour"], answer: 0 },
        6: { options: ["life", "time", "use", "period"], answer: 0 },
        7: { options: ["few", "little", "small", "short"], answer: 1 },
        8: { options: ["take", "carry", "bring", "hold"], answer: 2 },
        9: { options: ["make", "run", "keep", "spend"], answer: 1 },
        10: { options: ["instead", "rather", "because", "spite"], answer: 0 },
        11: { options: ["although", "however", "therefore", "besides"], answer: 1 },
        12: { options: ["trust", "believe", "rely", "depend"], answer: 0 },
        13: { options: ["in", "at", "for", "on"], answer: 2 },
        14: { options: ["Whether", "If", "That", "What"], answer: 0 },
        15: { options: ["growing", "shrinking", "rising", "widening"], answer: 1 }
      }
    }
  ]
};
