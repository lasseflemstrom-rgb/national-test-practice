// ============================================================
// National Test Practice – English 3 – extra LANGUAGE USE exercises
// Loaded after data.js. Add new language use exercises here.
// ============================================================

const CLOZE3_INSTR = "Read the following text. In the text, there are a number of words missing. Write ONE word in each gap. The word should fit in grammatically and stylistically. Contractions (e.g. it’s, can’t) count as two words.";
const REPH_INSTR = "Change the sentences so that the meaning becomes as close as possible to the original, using the word given in bold. You must use between three and five words in each gap, including the word given. Contractions (e.g. it’s, can’t) count as two words. Do not change the word given.";
const REPH_EXAMPLE = [{ sentence: "He realised that a window had been left open.", key: "someone", before: "He realised that", after: "a window open.", answer: "someone had left" }];
const FRW_INSTR = "In the following sentences there are gaps. Each gap should be filled with ONE word. The word must fit in grammatically and stylistically. There should be no contractions (e.g. it’s, can’t).";

DATA.exercises.push(

  // ---------------------------------------------------------
  // TEXT WITH GAPS
  // ---------------------------------------------------------
  {
    id: "cloze-bestseller",
    type: "cloze",
    title: "The Accidental Bestseller",
    instructions: CLOZE3_INSTR,
    text: [
      "For years, Rebecca Hale’s novel sat in a drawer, rejected by no [1] than twenty-three publishers. “Some of the letters were kind,” she recalls. “Most simply said that there was no market for a book [2] mine – a slow, quiet story about two elderly sisters running a bookshop in a seaside town. Eventually I stopped sending it [3].”",
      "It was her teenage daughter who persuaded her to publish it online [4]. Rebecca expected to sell a few dozen copies to friends and family. Instead, after a well-known reviewer posted an enthusiastic review, sales began to climb, slowly at [5] and then with astonishing speed. Within six months the book had sold more than 200,000 copies, and several of the publishers [6] had turned it down were competing for the rights.",
      "“There was a certain satisfaction in that,” she admits, “though I tried not to let it go to my [7].” She eventually signed with a small independent publisher, mainly [8] its editor was the only one who had not asked her to change the ending.",
      "Success has not changed her daily routine [9]. She still works three days a week in a care home, a job she has no intention of [10] up, and writes in the early morning [11] her shift begins. “People assume that once you have had a hit, the next book must be easy,” she says. “In fact, it is the [12]. Before, nobody was waiting for it. Now, if it is not as good as the first, everyone will [13].”",
      "Asked [14] advice she would give to other writers, she hesitates. “I suppose it would be this: a rejection tells you what one person thinks on one particular day. It does not tell you whether the book is [15] good.”"
    ],
    answers: {
      1: ["fewer", "less"],
      2: ["like"],
      3: ["out", "off", "anywhere"],
      4: ["herself"],
      5: ["first"],
      6: ["who", "that", "which"],
      7: ["head"],
      8: ["because", "since", "as"],
      9: ["much", "significantly", "greatly", "dramatically", "noticeably"],
      10: ["giving"],
      11: ["before", "until"],
      12: ["opposite", "reverse", "other"],
      13: ["know", "notice", "see", "say"],
      14: ["what"],
      15: ["any"]
    }
  },
  {
    id: "cloze-forest",
    type: "cloze",
    title: "The Man Who Planted a Forest",
    instructions: CLOZE3_INSTR,
    text: [
      "When Alan Fraser retired from teaching at the age of sixty-five, his family expected him to take [1] golf. Instead, he bought a few hundred tree seedlings and began planting them on a bare hillside above the village [2] he had grown up. “It had been covered in forest once,” he says. “My grandfather used to tell me so. I simply thought it was a [3] that nobody had put it back.”",
      "That was eighteen years [4]. Today the hillside is home [5] more than forty thousand trees – oak, birch, rowan and pine – and to a growing population of birds, insects and deer that had not been seen in the area for generations. Fraser, now eighty-three, still walks up the hill most mornings, [6] his knees, he admits, are not what they [7] to be.",
      "At first, his neighbours regarded the project with a mixture of amusement and suspicion. Some farmers worried that the trees would [8] deer onto their land; others simply thought he had lost his mind. “I don’t [9] them,” he says. “An old man digging holes in the rain for no obvious reason – I would have [10] the same.”",
      "What changed their minds was not argument but results. As the trees grew, they began to [11] back rainwater that had previously flooded the village every few winters. Flooding has not been a serious problem [12], and several of the same farmers have now planted woods of [13] own.",
      "Fraser is modest about his achievement. He points [14] that he will never see most of the trees reach their full size. “That was never the [15]. You don’t plant a forest for yourself. You plant it for people you will never meet.”"
    ],
    answers: {
      1: ["up"],
      2: ["where"],
      3: ["shame", "pity"],
      4: ["ago"],
      5: ["to"],
      6: ["though", "although", "while", "but"],
      7: ["used"],
      8: ["attract", "bring", "draw", "lure"],
      9: ["blame"],
      10: ["thought", "said", "felt", "done"],
      11: ["hold"],
      12: ["since"],
      13: ["their"],
      14: ["out"],
      15: ["point", "idea", "aim", "purpose", "intention", "plan"]
    }
  },
  {
    id: "cloze-handwriting",
    type: "cloze",
    title: "In Defence of Handwriting",
    instructions: CLOZE3_INSTR,
    text: [
      "In an age of keyboards and touchscreens, handwriting can [1] like a relic of the past. Many schools have reduced the time spent [2] teaching it, and some have stopped teaching joined-up writing altogether. Why, the argument goes, should children spend hours practising a skill [3] they will hardly ever use?",
      "The answer, according to a growing number of researchers, is that writing by hand does more [4] simply put words on paper. Studies [5] which students took notes either by hand or on a laptop have found that those who wrote by hand tended to remember the material better, even [6] they wrote less. Typing, it seems, makes it easy to copy down what a lecturer says word for word without really thinking [7] it. Writing by hand is slower, [8] forces the writer to choose, summarise and rephrase – and it is precisely this effort that helps the information to stick.",
      "There is also evidence that forming letters by hand helps young children learn to read. When children write a letter, they have to pay [9] to its shape, which in turn makes it easier for them to recognise it [10] on the page. Pressing a key, by [11], involves the same movement whatever the letter.",
      "None of this means that we should abandon our keyboards. [12] many tasks – long essays, emails, anything that needs to be edited – typing is clearly more efficient. But it would be a [13] to let handwriting disappear simply because it is old-fashioned. As one teacher put it, a pen is not a [14] keyboard; it is a different tool [15] a different purpose."
    ],
    answers: {
      1: ["seem", "look", "appear"],
      2: ["on"],
      3: ["that", "which"],
      4: ["than"],
      5: ["in"],
      6: ["though", "if"],
      7: ["about"],
      8: ["which", "and"],
      9: ["attention"],
      10: ["later", "again", "afterwards"],
      11: ["contrast", "comparison"],
      12: ["for", "in"],
      13: ["mistake", "shame", "pity", "loss"],
      14: ["worse", "slower", "poorer", "lesser", "inferior", "primitive", "outdated", "bad"],
      15: ["with", "for"]
    }
  },
  {
    id: "cloze-vinyl",
    type: "cloze",
    title: "The Return of Vinyl",
    instructions: CLOZE3_INSTR,
    text: [
      "Twenty years ago, the vinyl record seemed to be on its [1] out. Music fans had long since switched to CDs, and the arrival of digital downloads and, later, streaming appeared [2] finish off physical formats once and for all. Record shops closed by the hundred, and factories that had once pressed millions of discs [3] year shut their doors.",
      "And yet, against all expectations, vinyl has made a remarkable comeback. Sales have risen almost [4] year for well over a decade, and in some countries more money is now spent on records than on CDs. [5] is most surprising is who is buying them. Far [6] being middle-aged collectors trying to relive their youth, a large proportion of buyers are in their teens and twenties – people [7] grew up with music on their phones.",
      "Why would anyone pay thirty euros for an album they can stream for free? Fans give a number of reasons. Some insist that records simply sound better, [8] sound engineers are divided on the question. Others talk about the pleasure of owning something [9] – a large sleeve with artwork you can hold, notes you can read, a disc you have to turn over [10] through. “Streaming is like a radio that never stops,” says one young collector. “With a record, you have to make a decision. You sit down and actually [11].”",
      "Not everyone is delighted by the boom. Pressing plants are struggling to keep [12] with demand, which has led to long delays for smaller artists, [13] records are often pushed to the back of the queue behind major releases. And vinyl is hardly an environmentally friendly product: records are made of plastic and are often shipped [14] the way around the world.",
      "Still, for many musicians the revival has been a [15] surprise. In an industry where streaming pays artists a tiny fraction of a cent per play, a fan who buys a record is worth more than a thousand who simply press “play”."
    ],
    answers: {
      1: ["way"],
      2: ["to"],
      3: ["a", "per", "each", "every"],
      4: ["every", "each"],
      5: ["what"],
      6: ["from"],
      7: ["who", "that"],
      8: ["although", "though", "while", "but", "yet", "whereas"],
      9: ["physical", "real", "tangible", "concrete", "solid"],
      10: ["halfway", "midway", "partway"],
      11: ["listen"],
      12: ["up"],
      13: ["whose"],
      14: ["all", "half"],
      15: ["welcome", "pleasant", "nice", "happy", "great", "wonderful", "positive", "lovely"]
    }
  },

  // ---------------------------------------------------------
  // REPHRASE
  // ---------------------------------------------------------
  {
    id: "reph-b",
    type: "rephrase",
    title: "Rephrase B",
    instructions: REPH_INSTR,
    examples: REPH_EXAMPLE,
    items: [
      { sentence: "I’m sure he didn’t steal the money; he was abroad at the time.", key: "have", before: "He", after: "the money; he was abroad at the time.", answers: ["can't have stolen", "cannot have stolen", "couldn't have stolen", "could not have stolen"] },
      { sentence: "It’s a long time since I last met my cousins.", key: "seen", before: "I", after: "my cousins for a long time.", answers: ["haven't seen", "have not seen", "have never seen"] },
      { sentence: "The teacher made us rewrite the essay.", key: "were", before: "We", after: "the essay.", answers: ["were made to rewrite", "were forced to rewrite", "were told to rewrite", "were asked to rewrite"] },
      { sentence: "It was only when I got home that I realised I had lost my keys.", key: "until", before: "Not", after: "did I realise that I had lost my keys.", answers: ["until I got home", "until I came home", "until I arrived home", "until I reached home", "until I was home", "until I got back"] },
      { sentence: "He finds it hard to get up early in the morning.", key: "used", before: "He isn’t", after: "early in the morning.", answers: ["used to getting up", "used to waking up"] },
      { sentence: "Could you please turn the music down?", key: "mind", before: "Would you", after: "down, please?", answers: ["mind turning the music", "mind turning it"] },
      { sentence: "People think that the fire was started deliberately.", key: "thought", before: "The fire", after: "started deliberately.", answers: ["is thought to have been", "was thought to have been"] },
      { sentence: "The last time I went to the cinema was in May.", key: "been", before: "I", after: "the cinema since May.", answers: ["haven't been to", "have not been to", "haven't been at", "have not been at"] }
    ]
  },
  {
    id: "reph-c",
    type: "rephrase",
    title: "Rephrase C",
    instructions: REPH_INSTR,
    examples: REPH_EXAMPLE,
    items: [
      { sentence: "It’s possible that she missed the train.", key: "might", before: "She", after: "the train.", answers: ["might have missed", "might well have missed"] },
      { sentence: "We stayed in because it was raining so heavily.", key: "due", before: "We stayed in", after: "heavy rain.", answers: ["due to the"] },
      { sentence: "I have never seen such a beautiful sunset.", key: "most", before: "It is", after: "sunset I have ever seen.", answers: ["the most beautiful"] },
      { sentence: "You really should apologise to her.", key: "better", before: "You", after: "to her.", answers: ["had better apologise", "had better apologize", "had better say sorry"] },
      { sentence: "It’s not worth arguing with him.", key: "point", before: "There is", after: "with him.", answers: ["no point in arguing", "no point arguing", "little point in arguing", "little point arguing"] },
      { sentence: "My brother is too young to drive.", key: "enough", before: "My brother is", after: "to drive.", answers: ["not old enough"] },
      { sentence: "They are going to build a new hospital in the town next year.", key: "built", before: "A new hospital", after: "in the town next year.", answers: ["is going to be built", "will be built", "is to be built"] },
      { sentence: "I didn’t know her phone number, so I couldn’t call her.", key: "known", before: "If I", after: ", I could have called her.", answers: ["had known her number", "had known her phone number"] }
    ]
  },
  {
    id: "reph-d",
    type: "rephrase",
    title: "Rephrase D",
    instructions: REPH_INSTR,
    examples: REPH_EXAMPLE,
    items: [
      { sentence: "She started working here three years ago.", key: "for", before: "She", after: "three years.", answers: ["has worked here for", "has been working here for", "has been here for", "has worked for us for"] },
      { sentence: "“Don’t touch the paintings,” the guide said to us.", key: "told", before: "The guide", after: "the paintings.", answers: ["told us not to touch"] },
      { sentence: "It’s a pity I can’t come to your party.", key: "wish", before: "I", after: "to your party.", answers: ["wish I could come", "wish that I could come"] },
      { sentence: "Somebody stole my bike last night.", key: "had", before: "I", after: "last night.", answers: ["had my bike stolen", "had my bicycle stolen"] },
      { sentence: "Although he was injured, he finished the race.", key: "despite", before: "He finished the race", after: ".", answers: ["despite being injured", "despite his injury", "despite the injury", "despite having been injured", "despite having an injury"] },
      { sentence: "Take this money – perhaps you will need it.", key: "case", before: "Take this money", after: "it.", answers: ["in case you need", "just in case you need", "in case you will need"] },
      { sentence: "I’ve decided not to buy a new phone after all.", key: "against", before: "I have", after: "a new phone after all.", answers: ["decided against buying", "decided against getting"] },
      { sentence: "The concert was so popular that all the tickets sold out in an hour.", key: "such", before: "It was", after: "that all the tickets sold out in an hour.", answers: ["such a popular concert"] }
    ]
  },
  {
    id: "reph-e",
    type: "rephrase",
    title: "Rephrase E",
    instructions: REPH_INSTR,
    examples: REPH_EXAMPLE,
    items: [
      { sentence: "As soon as I had arrived, it started raining.", key: "sooner", before: "No", after: "than it started raining.", answers: ["sooner had I arrived"] },
      { sentence: "I don’t intend to apologise.", key: "intention", before: "I have", after: "apologising.", answers: ["no intention of", "no intention whatsoever of"] },
      { sentence: "He very rarely loses his temper.", key: "seldom", before: "Very", after: "his temper.", answers: ["seldom does he lose"] },
      { sentence: "The minister’s resignation surprised everyone.", key: "came", before: "The minister’s resignation", after: "everyone.", answers: ["came as a surprise to", "came as a shock to"] },
      { sentence: "They have postponed the meeting until next week.", key: "put", before: "The meeting", after: "until next week.", answers: ["has been put off", "has been put back", "was put off", "was put back"] },
      { sentence: "It was wrong of you to read my diary.", key: "should", before: "You", after: "my diary.", answers: ["shouldn't have read", "should not have read", "should never have read"] },
      { sentence: "People expect the new law to be introduced next year.", key: "expected", before: "The new law", after: "introduced next year.", answers: ["is expected to be"] },
      { sentence: "I’d prefer you not to smoke in here.", key: "rather", before: "I", after: "smoke in here.", answers: ["would rather you didn't", "would rather you did not"] }
    ]
  },

  // ---------------------------------------------------------
  // FIND THE RIGHT WORD
  // ---------------------------------------------------------
  {
    id: "frw-b",
    type: "owg",
    title: "Find the Right Word B",
    instructions: FRW_INSTR,
    items: [
      { text: "The negotiations broke ___ after the two sides failed to agree on wages.", answers: ["down"] },
      { text: "His explanation simply does not make ___.", answers: ["sense"] },
      { text: "He was found guilty and sentenced ___ five years in prison.", answers: ["to"] },
      { text: "The company is on the ___ of bankruptcy.", answers: ["verge", "brink", "edge"] },
      { text: "We need to take ___ account the needs of elderly residents.", answers: ["into"] },
      { text: "It goes without ___ that all applications will be treated confidentially.", answers: ["saying"] },
      { text: "The match was postponed owing ___ bad weather.", answers: ["to"] },
      { text: "I am afraid the decision is out of my ___.", answers: ["hands"] },
      { text: "She has been feeling under the ___ all week, so she stayed at home.", answers: ["weather"] },
      { text: "The two companies have joined ___ to develop a new electric car.", answers: ["forces"] }
    ]
  },
  {
    id: "frw-c",
    type: "owg",
    title: "Find the Right Word C",
    instructions: FRW_INSTR,
    items: [
      { text: "The plan was abandoned because it was too costly to carry ___.", answers: ["out"] },
      { text: "He is widely ___ as one of the best goalkeepers in the world.", answers: ["regarded", "considered", "seen", "recognised", "recognized", "viewed", "acknowledged"] },
      { text: "The new rules will come into ___ on 1 January.", answers: ["force", "effect"] },
      { text: "We had no ___ but to cancel the trip.", answers: ["choice", "option", "alternative"] },
      { text: "She burst ___ tears when she heard the news.", answers: ["into"] },
      { text: "Because of the high entrance fee, the museum is out of ___ for many families.", answers: ["reach"] },
      { text: "I will lend you the money on ___ that you pay me back next month.", answers: ["condition"] },
      { text: "The minister refused to comment ___ the rumours.", answers: ["on", "upon"] },
      { text: "The police are looking ___ the cause of the accident.", answers: ["into"] },
      { text: "His sudden departure took everyone by ___.", answers: ["surprise"] }
    ]
  },
  {
    id: "frw-d",
    type: "owg",
    title: "Find the Right Word D",
    instructions: FRW_INSTR,
    items: [
      { text: "The government has promised to cut carbon emissions by half ___ 2035.", answers: ["by", "before"] },
      { text: "The report was highly ___ of the way the hospital was run.", answers: ["critical"] },
      { text: "Several people were injured when a fight broke ___ outside the stadium.", answers: ["out"] },
      { text: "Her parents were pleased with her results, to say the ___.", answers: ["least"] },
      { text: "It is too early to ___ whether the new policy will work.", answers: ["say", "tell", "know", "judge"] },
      { text: "The singer cancelled the rest of the tour on ___ advice.", answers: ["medical"] },
      { text: "You should never judge a book by its ___.", answers: ["cover"] },
      { text: "As far as I am ___, the matter is closed.", answers: ["concerned"] },
      { text: "The whole project turned out to be a complete ___ of time and money.", answers: ["waste"] },
      { text: "The festival is held every summer and attracts visitors from all ___ the world.", answers: ["over", "around", "across"] }
    ]
  },
  {
    id: "frw-e",
    type: "owg",
    title: "Find the Right Word E",
    instructions: FRW_INSTR,
    items: [
      { text: "The new law has given ___ to a great deal of controversy.", answers: ["rise"] },
      { text: "The two leaders met behind closed ___.", answers: ["doors"] },
      { text: "She lost her job through no ___ of her own.", answers: ["fault"] },
      { text: "He apologised in the hope of putting an ___ to the argument.", answers: ["end"] },
      { text: "The decision was taken in the best ___ of the children.", answers: ["interests", "interest"] },
      { text: "It remains to be ___ whether the reforms will succeed.", answers: ["seen"] },
      { text: "The company was accused of turning a blind ___ to the problem.", answers: ["eye"] },
      { text: "There are signs that the economy is on the ___ to recovery.", answers: ["road", "way", "path"] },
      { text: "Much ___ his parents’ disappointment, he dropped out of university.", answers: ["to"] },
      { text: "Nobody knows for ___ how many people attended the demonstration.", answers: ["sure", "certain"] }
    ]
  }
);
