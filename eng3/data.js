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
