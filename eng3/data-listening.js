// ============================================================
// National Test Practice – English 3 – LISTENING
// Each exercise embeds an official player (TED or YouTube) and
// splits the recording into parts with questions after each part.
//
// video: { type: "ted", slug: "..." }           – one player, students pause at each cue
//        { type: "youtube", id: "..." }          – each part gets its own player that
//                                                   starts at "start" (seconds) and, if
//                                                   "end" is given, stops automatically
// ============================================================

DATA.categories.splice(1, 0, {
  id: "listening",
  title: "Listening",
  sv: "Hörförståelse",
  types: [
    { id: "lecture", title: "Lectures and talks", desc: "Listen to a talk in parts. After each part, answer the questions by writing a few words or choosing the best alternative." }
  ]
});

DATA.exercises.push(
  {
    id: "lis-procrastinator",
    type: "lecture",
    title: "Inside the Mind of a Master Procrastinator",
    instructions: "You are going to listen to a talk by the writer Tim Urban about procrastination – putting things off until later. The talk is played in three parts, just like in the national test. Before each part you get time to read the questions. The recording then plays ONCE and stops by itself, and you get time to answer. You cannot pause the recording. Answer either by writing a few words or by choosing the best alternative – A, B, C or D. At the end you have one minute to check your answers. Press Start in the player when you are ready.",
    video: { type: "youtube", id: "arj7oStGLkU" },
    credit: "Tim Urban, “Inside the mind of a master procrastinator”, TED2016. © TED Conferences, LLC. Licensed under CC BY-NC-ND 4.0.",
    sourceUrl: "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
    parts: [
      {
        title: "Part 1",
        end: 387,   // 6:27
        read: 60,
        answer: 75,
        cue: "Play the talk from the beginning. Pause when Tim has explained when the Rational Decision-Maker and the Monkey agree and disagree – just before he starts talking about the “Dark Playground”.",
        questions: [
          { kind: "mc", q: "How did Tim plan to write his senior thesis?", options: ["By writing the same amount every week", "By starting gently and working harder and harder towards the end", "By asking his classmates for help", "By finishing it a month before the deadline"], answer: 1 },
          { kind: "short", q: "How did he actually complete the thesis?", model: "He wrote all 90 pages in 72 hours, pulling two all-nighters.", accept: ["72|seventy.two|three days|3 days|all.?nighter|last minute|night|deadline", "\\b90\\b|ninety"] },
          { kind: "mc", q: "What does the story about the phone call from the school show?", options: ["Tim was proud of his thesis", "Tim likes to surprise his audience with a joke", "Tim received an award for his thesis", "Tim regretted his choice of subject"], answer: 1 },
          { kind: "short", q: "What did Tim want to find out with the MRI scans?", model: "Whether the brain of a procrastinator is different from the brain of a non-procrastinator.", accept: ["differ|different|compar", "non.?procrastinator"] },
          { kind: "pair", q: "What characterises the Instant Gratification Monkey?", labels: ["He only lives in …", "He only cares about …"], model: ["the present – he has no memory of the past and no idea about the future", "what is easy and fun"], parts: [["present|now|moment|no (memory|future)|past|future|today"], ["easy|fun|pleasure|enjoy"]] },
          { kind: "mc", q: "Why is the Monkey a problem for humans but not for a dog?", options: ["Dogs are easier to train", "Humans live in an advanced civilisation that requires long-term planning", "Humans are more easily distracted", "Dogs live much shorter lives"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        end: 605,   // 10:05
        read: 60,
        answer: 75,
        cue: "Continue playing. Pause when Tim says that the procrastinator’s system is not pretty but works – just before he talks about the emails he got from his readers.",
        questions: [
          { kind: "short", q: "What is the “Dark Playground”?", model: "A place where you do fun, relaxing things at a time when you should be working – so it is full of guilt and anxiety.", accept: ["leisure|fun|relax|play|enjoy", "wrong time|should (be|n.?t)|guilt|dread|anxi|self.?hat|not supposed|instead of"] },
          { kind: "short", q: "What is the only thing the Monkey is afraid of?", model: "The Panic Monster.", accept: ["panic"] },
          { kind: "mc", q: "What does the example with Google Earth illustrate?", options: ["Tim’s interest in travelling to India", "How the Monkey distracts him from important work", "The research method behind his talk", "That he needed a proper break"], answer: 1 },
          { kind: "mc", q: "What finally woke up the Panic Monster when Tim was preparing his talk?", options: ["A phone call from the organisers", "Seeing himself presented as a speaker on the TED website", "A colleague asking about his progress", "Realising that he only had one day left"], answer: 1 },
          { kind: "mc", q: "How does Tim describe the procrastinator’s system?", options: ["It is efficient and reliable", "It is not pretty, but it gets results", "It only works for writers", "It causes serious health problems"], answer: 1 }
        ]
      },
      {
        title: "Part 3",
        read: 70,
        answer: 75,
        cue: "Continue playing until the end of the talk.",
        questions: [
          { kind: "short", q: "What surprised Tim about the emails he got from readers?", model: "How serious and frustrated they were about what procrastination had done to their lives – very different from the light tone of his post.", accept: ["frustrat|serious|upset|unhapp|desperat|intense|heavy|anger|angry|sad|depress"] },
          { kind: "pair", q: "What is the difference between the two kinds of procrastination?", labels: ["When there is a deadline, …", "When there is no deadline, …"], model: ["the Panic Monster appears, so the damage stays short-term", "the Panic Monster never appears, so the procrastination can go on for ever"], parts: [["panic|short|limited|contain|get(s)? done|finish|monster"], ["never|long|forever|for ever|endless|no panic|indefinite|nothing happens|goes on"]] },
          { kind: "short", q: "Give one example of something people may put off when there is no deadline.", model: "Starting a creative career / their own business / spending time with family / taking care of their health / working on a relationship.", accept: ["creative|art|career|business|entrepreneur|dream", "family|parents|children", "health|exercise|gym|doctor", "relationship|partner|love"] },
          { kind: "mc", q: "According to Tim, what was the readers’ real frustration?", options: ["They had failed to reach their dreams", "They had never even started working towards their dreams", "They had lost their jobs", "Their families criticised them"], answer: 1 },
          { kind: "short", q: "What conclusion does Tim come to about non-procrastinators?", model: "They don’t exist – everyone procrastinates about something.", accept: ["(don.?t|do not|doesn.?t|does not) exist|no such", "every(one|body)|all of us|all people|we all"] },
          { kind: "mc", q: "What is the purpose of the Life Calendar that Tim shows?", options: ["To help people plan their weeks", "To remind us that our time is limited", "To show how long he worked on his thesis", "To show how many talks he has given"], answer: 1 }
        ]
      },
      {
        title: "After listening to the whole talk",
        noAudio: true,
        cue: "",
        questions: [
          { kind: "mc", q: "How does Tim end his talk?", options: ["With a serious warning about health", "With a joke showing that he is still a procrastinator himself", "With a story from his childhood", "With advice on how to set deadlines"], answer: 1 }
        ]
      }
    ]
  }
);
