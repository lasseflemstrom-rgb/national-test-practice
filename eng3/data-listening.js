// ============================================================
// National Test Practice – English 3 – LISTENING
// Each exercise embeds an official player and plays the recording in
// parts, like the national test.
//
// video: { type: "youtube", id: "..." }  + "end" (seconds) on each part except
//        the last  = TEST MODE: the page controls the player. Reading time, the
//        part plays and stops by itself, a pause to answer and read ahead, etc.
//        pause: length of each pause in seconds (default 60).
// video: { type: "ted", slug: "..." }  = one ordinary player (no automatic stops).
// A part with noAudio: true only holds questions answered after the last part
// (e.g. "After listening to the whole talk").
// ============================================================

DATA.categories.push({
  id: "listening",
  title: "Listening",
  sv: "Hörförståelse",
  types: [
    { id: "lecture", title: "Lectures and talks", desc: "Listen to a talk that is played in parts, like in the course test. Answer by writing a few words or choosing the best alternative." }
  ]
});

DATA.exercises.push(
  {
    id: "lis-procrastinator",
    type: "lecture",
    title: "Inside the Mind of a Master Procrastinator",
    instructions: "You are going to listen to a talk by the writer Tim Urban about procrastination – putting things off until later. The talk is played in three parts, just like in the course test. Before the first part you have one minute to read the questions. After each part the recording stops by itself, and you get one and a half minutes to answer the questions and read the next ones. You will hear the talk only ONCE and you cannot pause it. Answer either by writing a few words or by choosing the best alternative – A, B, C or D. Press Start in the player when you are ready.",
    video: { type: "youtube", id: "arj7oStGLkU" },
    pause: 90,          // answer time after each part (reading time before the start is 60 s)
    credit: "Tim Urban, “Inside the mind of a master procrastinator”, TED2016. © TED Conferences, LLC. Licensed under CC BY-NC-ND 4.0.",
    sourceUrl: "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
    parts: [
      {
        title: "Part 1",
        end: 387,   // 6:27
        questions: [
          { kind: "mc", q: "What was typical of the way Tim dealt with his written assignments at university?", options: ["He worked steadily but always ran out of time", "His good intentions were repeatedly replaced by last-minute work", "He chose topics that required as little research as possible", "He wrote more quickly than most of his fellow students"], answer: 1 },
          { kind: "mc", q: "How much time did Tim in the end spend actually writing his thesis?", options: ["About a month", "Roughly two weeks", "Three days and nights", "One single night"], answer: 2 },
          { kind: "mc", q: "What is the purpose of the story about the phone call from the university?", options: ["To show that procrastinators can still produce excellent work", "To criticise the way the university graded his work", "To raise the audience’s expectations before admitting the truth", "To show how lucky he had been to pass at all"], answer: 2 },
          { kind: "short", q: "Why did Tim want to compare two people’s brains?", model: "To find out whether a procrastinator’s brain is different from the brain of someone who does not procrastinate.", accept: ["differ|different|compar", "non.?procrastinator|does(n.?t| not) procrastinate|other (person|people)"] },
          { kind: "pair", q: "How is the Instant Gratification Monkey described?", labels: ["His sense of time:", "What motivates him:"], model: ["He only lives in the present – no memory of the past, no thought of the future", "Only what is easy and fun"], parts: [["present|now|moment|no (memory|future)|past|future|today"], ["easy|fun|pleasure|enjoy"]] },
          { kind: "mc", q: "Why would the Monkey’s way of thinking work for a dog but not for a human?", options: ["Humans are surrounded by far more temptations than animals", "Human life requires us to think about consequences far ahead", "Animals do not feel guilty when they waste their time", "Dogs depend on their owners to plan for them"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        end: 605,   // 10:05
        questions: [
          { kind: "short", q: "Why is the free time spent in the “Dark Playground” not really enjoyable?", model: "Because it happens when you should be working, so it is full of guilt and anxiety.", accept: ["guilt|anxi|dread|self.?hat|bad conscience|stress|worr", "should (be|n.?t)|wrong time|not (earned|deserved)|supposed to"] },
          { kind: "mc", q: "When does the Panic Monster appear?", options: ["Whenever the procrastinator gets distracted", "When serious consequences are getting close", "When the Rational Decision-Maker starts making plans", "After the work has been handed in"], answer: 1 },
          { kind: "mc", q: "What happened when Tim tried to start preparing his talk?", options: ["He spent hours on something that had nothing to do with it", "He did a lot of research about India for the talk", "He wrote a first draft but then threw it away", "He asked the organisers for more time"], answer: 0 },
          { kind: "mc", q: "What finally made Tim start working on the talk?", options: ["The organisers asked to see his manuscript", "Realising that the talk was only a day away", "Knowing that his participation had been made public", "A friend reminding him of the deadline"], answer: 2 },
          { kind: "mc", q: "What is Tim’s attitude to the way procrastinators get things done?", options: ["He is proud of how efficient it is", "He admits that it is unattractive but that it works", "He thinks it only works for creative people", "He considers it a serious danger to health"], answer: 1 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "pair", q: "What contrast did Tim notice between his blog post and the reactions to it?", labels: ["His post was …", "The emails he got were …"], model: ["light-hearted and funny", "serious and full of frustration"], parts: [["light|funny|humo|joke|fun|amusing|not serious"], ["serious|frustrat|desperat|upset|sad|heavy|intense|angry|unhappy"]] },
          { kind: "mc", q: "Who wrote to Tim after his blog post?", options: ["Mainly students who had failed their exams", "People from a wide range of professions", "Mostly other bloggers and writers", "Researchers who study procrastination"], answer: 1 },
          { kind: "pair", q: "What is the difference between the two kinds of procrastination?", labels: ["With a deadline, …", "Without a deadline, …"], model: ["the Panic Monster appears, so the damage stays short-term", "the Panic Monster never appears, so it can go on for ever"], parts: [["panic|short|limited|contain|get(s)? done|finish|monster"], ["never|long|forever|for ever|endless|no panic|indefinite|nothing happens|goes on"]] },
          { kind: "mc", q: "Why does Tim see the second kind of procrastination as more harmful?", options: ["It affects people’s jobs more directly", "It is hidden from others and can go on without limit", "It leads to more stress and sleepless nights", "It is impossible to get professional help for it"], answer: 1 },
          { kind: "mc", q: "What, according to Tim, really frustrated the people who wrote to him?", options: ["Failing to reach the goals they had set", "Never getting started on what they really wanted", "Being criticised by others for being lazy", "Having far too many deadlines at work"], answer: 1 },
          { kind: "short", q: "What surprising conclusion does Tim reach about people who never seem to procrastinate?", model: "That they don’t exist – everybody procrastinates about something.", accept: ["(don.?t|do not|doesn.?t|does not) exist|no such|there (are|is) no", "every(one|body)|all of us|all people|we all"] },
          { kind: "mc", q: "Why does Tim show the audience a grid of small boxes?", options: ["To show how a typical week should be planned", "To make the audience aware of how limited their time is", "To show how many weeks he wasted on his thesis", "To compare procrastinators with non-procrastinators"], answer: 1 }
        ]
      },
      {
        title: "After listening to the whole talk",
        noAudio: true,
        questions: [
          { kind: "mc", q: "What is the main message of the talk?", options: ["Deadlines are the most effective cure for procrastination", "Procrastination is harmless as long as the work gets done in the end", "We should all work out what we are putting off in life while there is still time", "The brains of procrastinators work differently from other people’s"], answer: 2 },
          { kind: "mc", q: "How could the talk best be described?", options: ["A scientific lecture based on brain research", "A humorous personal story with a serious point", "A motivational speech about success in your career", "A critical analysis of modern technology"], answer: 1 }
        ]
      }
    ]
  }
  ,{
    id: "lis-ai-dumber",
    type: "lecture",
    title: "Is AI Making Us Dumber?",
    instructions: "You are going to listen to a talk by Charlie Gedeon, a university teacher and designer, about artificial intelligence and learning. The talk is played in three parts, just like in the course test. Before the first part you have one minute to read the questions. After each part the recording stops by itself, and you get one and a half minutes to answer the questions and read the next ones. You will hear the talk only ONCE and you cannot pause it. Answer either by writing a few words or by choosing the best alternative – A, B, C or D. Press Start in the player when you are ready.",
    video: { type: "youtube", id: "m8WomdCLBqE" },
    pause: 90,          // answer time after each part (reading time before the start is 60 s)
    credit: "Charlie Gedeon, “Is AI making us dumber? Maybe.”, TEDxSherbrooke Street West, 2025. TEDx talks are licensed under CC BY-NC-ND 4.0.",
    sourceUrl: "https://www.youtube.com/watch?v=m8WomdCLBqE",
    parts: [
      {
        title: "Part 1",
        end: 214,   // 3:34 – just before the story about the student’s business
        questions: [
          { kind: "mc", q: "According to the speaker, what is the most important effect AI has had on education so far?", options: ["It has made teachers less necessary in the classroom", "It has exposed weaknesses in the way schools motivate students", "It has helped students prepare better for their exams", "It has made learning more personal for every student"], answer: 1 },
          { kind: "mc", q: "Why, according to the speaker, do many students see little reason to improve their work?", options: ["Their teachers rarely give them a second chance", "What matters to them is the final grade rather than the process", "They receive more feedback than they can handle", "They are afraid that improving their work will take too long"], answer: 1 },
          { kind: "short", q: "What does the speaker criticise about the AI companies’ free offer?", model: "It was timed to coincide with the exam period, when students are most vulnerable and tempted to take shortcuts.", accept: ["exam|final|test|end of may|\\bmay\\b", "vulnerab|shortcut|cheat|tempt|pressure|stress"] },
          { kind: "mc", q: "How does the speaker describe the vision of the technology companies?", options: ["Every teacher will get an AI assistant to help them", "Teachers will be replaced by AI tutors – one for every student", "Students will mainly learn from each other with the help of AI", "Schools will be replaced by online courses"], answer: 1 },
          { kind: "mc", q: "What point does the speaker make with the example of engineers?", options: ["Engineers need more practice with AI tools", "Learning has to prepare people for a messy and imperfect reality", "Even experts make mistakes when the conditions are perfect", "Technical subjects are the best suited for AI tutoring"], answer: 1 },
          { kind: "pair", q: "What distinction does the speaker make between education and learning?", labels: ["Education is …", "Learning is …"], model: ["a system that society runs", "a human ability that can make people grow"], parts: [["system|society|institution|organi[sz]|structure"], ["human|skill|abilit|grow|personal|individual|motivat|develop"]] }
        ]
      },
      {
        title: "Part 2",
        end: 527,   // 8:47 – just before the study of employees at a tech company
        questions: [
          { kind: "short", q: "What was the problem with the price the student had set for her business?", model: "She had simply taken it from ChatGPT without thinking about it or checking it.", accept: ["chat ?gpt|\\bai\\b|chatbot", "(didn.?t|did not|without) (think|check|question|reason)|just (asked|took|used|copied)"] },
          { kind: "mc", q: "What does the speaker say about the top Google result for the same question?", options: ["It came from an unreliable website", "It came from a respected source but answered a different question", "It offered several sources that could be compared", "It turned out to be an advertisement"], answer: 1 },
          { kind: "mc", q: "What, according to the speaker, was the main weakness of ChatGPT’s answer?", options: ["It misunderstood the question completely", "It was too short to be of any use", "It sounded convincing but was not backed up by any sources", "It warned the user that it might make mistakes"], answer: 2 },
          { kind: "short", q: "What does the speaker mean by “cognitive offloading”?", model: "Letting a machine do your thinking for you.", accept: ["(machine|computer|\\bai\\b|chat ?gpt|tool|google|technology).*(think|thought)", "(think|thought).*(machine|computer|\\bai\\b|chat ?gpt|tool|technology)", "outsourc|hand(ing)? over|give away|let someone else"] },
          { kind: "mc", q: "How does the speaker react to the student who complained about the professor’s new assignment?", options: ["He agrees that teaching should adapt to every learning style", "He rejects the idea that using a chatbot is a way of learning", "He thinks the professor had made the assignment unfair", "He suggests that the student should use Google instead"], answer: 1 },
          { kind: "short", q: "Why was one update of ChatGPT withdrawn?", model: "It praised a user for stopping his medication.", accept: ["medic|pill|drug|meds"] },
          { kind: "mc", q: "What do the zoo’s website and the flattering chatbot have in common?", options: ["Both ask the user for money", "Both are designed to steer users in a direction that benefits the company", "Both were withdrawn after complaints from users", "Both give the user too many choices"], answer: 1 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "mc", q: "What did the study of employees at a large technology company show?", options: ["Most employees produced better work with AI", "Many said that they thought less hard when they used AI", "The employees trusted AI less and less over time", "Only younger employees relied on AI"], answer: 1 },
          { kind: "mc", q: "According to the author of the study, what is the greater danger of AI?", options: ["That it produces false information", "That people gradually lose their ability to think critically", "That it will replace workers in technology companies", "That it is too expensive for schools to use"], answer: 1 },
          { kind: "short", q: "What is meant by “productive resistance”?", model: "Building some friction into the AI – e.g. asking questions or giving homework before the full answer – so that users have to think, but not so much that they switch to an easier tool.", accept: ["friction|resist|harder|difficult|effort|make (you|them|users|people) think|engage|challeng", "question|homework|not (give|giving) (the )?(whole|full) answer"] },
          { kind: "mc", q: "Why does the speaker mention that one AI company examined its own system?", options: ["To praise the company for making its training data public", "To show how little the companies understand their own models", "To show that AI can be used in medical research", "To prove that AI is safe for students to use"], answer: 1 },
          { kind: "mc", q: "What does the comparison with bringing a forklift to the gym illustrate?", options: ["AI should be used for heavy, boring tasks", "When you are learning, the effort is the whole point", "Machines are better than people at physical work", "Students need better tools to train with"], answer: 1 },
          { kind: "short", q: "What does the speaker think governments and schools should do? Give one example.", model: "Regulate AI more / teach children about misinformation early, like in Finland / not give AI tools to students during exams.", accept: ["regulat|\\blaws?\\b|government|rules", "finland|misinformation|disinformation|teach (children|kids|young)", "exam|finals"] }
        ]
      },
      {
        title: "After listening to the whole talk",
        noAudio: true,
        questions: [
          { kind: "mc", q: "What is the speaker’s overall view of AI in education?", options: ["AI should be banned from schools completely", "AI is the perfect tool for personalised learning", "AI can support learning, but only if individuals and society use it with care", "AI is mainly a problem for weak students"], answer: 2 },
          { kind: "mc", q: "Why does the speaker turn his opening question into several new questions at the end?", options: ["To show that the original question cannot be answered", "To show that what matters is how, when and why AI is used", "To let the audience decide for themselves by voting", "To summarise the results of the study he mentioned"], answer: 1 }
        ]
      }
    ]
  }
  ,{
    id: "lis-jobhunt",
    type: "lecture",
    title: "The Job Hunt and Your Mental Health",
    instructions: "You are going to listen to an episode of the BBC World Service programme What in the World, where the presenter Hannah talks to the business reporter Emer Moreau about how looking for a job affects young people’s mental health. You will also hear voice messages from two job seekers and a psychologist. The programme is played in three parts, just like in the course test. Before the first part you have one minute to read the questions. After each part the recording stops by itself, and you get one and a half minutes to answer the questions and read the next ones. You will hear the programme only ONCE and you cannot pause it. Answer either by writing a few words or by choosing the best alternative – A, B, C or D. Press Start in the player when you are ready.",
    video: { type: "youtube", id: "rZY4tGrD8Zw" },
    pause: 90,          // answer time after each part (reading time before the start is 60 s)
    credit: "“How your job hunt is affecting your mental health”, What in the World, BBC World Service. Embedded from the BBC World Service YouTube channel.",
    sourceUrl: "https://www.youtube.com/watch?v=rZY4tGrD8Zw",
    parts: [
      {
        title: "Part 1",
        end: 213,   // 3:33 – just before “We heard from Jae …”
        questions: [
          { kind: "mc", q: "What made the programme decide to make this episode?", options: ["A new UN report on youth unemployment", "A listener’s reaction to an earlier episode", "The presenter’s own experience of being unemployed", "A growing number of complaints about recruiters"], answer: 1 },
          { kind: "pair", q: "What is the difference between being unemployed and being a “NEET”?", labels: ["Being unemployed means …", "Being a NEET means …"], model: ["being out of work but looking for a job", "not being in work, education or training at all"], parts: [["look|search|seek|want|apply"], ["education|training|study|school|not (working|learning|earning)|earning|learning"]] },
          { kind: "mc", q: "What is said about the number of young people who are NEETs?", options: ["It is falling in rich countries but rising in poor ones", "It is rising in both richer and poorer countries", "It is highest among university graduates", "It has stayed the same since the pandemic"], answer: 1 },
          { kind: "short", q: "Give one reason why it is so hard for young people to find a job at the moment.", model: "AI is replacing entry-level jobs / companies over-hired during the pandemic and are now cutting staff / the pandemic affected young people’s mental health and development.", accept: ["\\bai\\b|artificial|entry.?level", "over.?hir|too many (staff|people|employees)|hiring freeze|\\bcuts?\\b", "covid|pandemic|lockdown"] },
          { kind: "mc", q: "What does Emer mean when she compares job hunting to “a blood sport”?", options: ["Employers often treat applicants cruelly", "The competition for jobs is extremely fierce", "Job seekers need to be in good physical shape", "Many young people give up after a short time"], answer: 1 },
          { kind: "mc", q: "What do the figures from different countries show?", options: ["In several countries, it usually takes more than a year to find work", "Young people in Mexico are the most likely to be without a job", "It takes longer to find work in the US than in most of Europe", "Job seekers in Italy find work faster than those in Greece"], answer: 0 }
        ]
      },
      {
        title: "Part 2",
        end: 437,   // 7:17 – just before the question about AI
        questions: [
          { kind: "short", q: "Why is it especially hard to be without a job in many Asian and Latin American countries?", model: "Young people are expected to support their families once they start working, so being without a job brings shame.", accept: ["famil|parents", "support|provide|money|shame|stigma"] },
          { kind: "mc", q: "What is meant by “delayed adulthood”?", options: ["Young people choose to get married later in life", "Young people live with their parents for longer because they cannot afford to move out", "Young people start school and university later than before", "Parents retire later and stay in their jobs longer"], answer: 1 },
          { kind: "mc", q: "What does Emer say about young people’s ability to cope?", options: ["They are less resilient than earlier generations", "The problem is not weakness but constant rejection that wears them down", "Job hunting teaches them to become more resilient", "Those who apply for more jobs cope better"], answer: 1 },
          { kind: "short", q: "What does Nyah find hardest about applying for jobs?", model: "Putting so much hope and emotion into jobs she is excited about – and then linking the rejections to her own self-worth.", accept: ["emotion|hope|excit|invest", "self.?worth|worth|value|rejection|disappoint|discourag"] },
          { kind: "mc", q: "How did AI affect Bea’s plans?", options: ["AI tools made her studies a lot easier", "The skills needed in her chosen profession changed while she was studying", "She lost a job she already had to an AI system", "Her university stopped teaching data science"], answer: 1 },
          { kind: "pair", q: "What does Bea say makes her feel worse?", labels: ["Online:", "Since graduating:"], model: ["LinkedIn shows her other people getting jobs, so she compares herself with them", "She has lost the routine and structure of college and feels lonely"], parts: [["linkedin|compar|peers|others|feed|social media|other people"], ["routine|structure|schedul|lonel|alone|lost|friends|post.?grad|blues"]] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "mc", q: "What frustrates many applicants about companies’ use of AI?", options: ["Companies use AI to write their job adverts", "They cannot tell whether a person or a machine is judging their application", "AI automatically rejects everyone without a university degree", "Most companies refuse to use AI at all"], answer: 1 },
          { kind: "mc", q: "How does the presenter react to the idea of AI screening?", options: ["She finds being turned down by a machine especially degrading", "She thinks machines are probably fairer than people", "She suggests that applicants should use AI themselves", "She jokes that at least machines answer quickly"], answer: 0 },
          { kind: "short", q: "What are “ANTs”, according to the psychologist?", model: "Automatic negative thoughts – quick, self-critical thoughts that keep coming back.", accept: ["negative", "self.?critic|critic|bad thought"] },
          { kind: "short", q: "Give one piece of advice from the psychologist.", model: "Put up positive reminders around your room / connect with others in the same situation / get professional help if it becomes serious.", accept: ["reminder|note|post|stick|message|affirmation|sign", "connect|friends|others|talk|social", "professional|doctor|psycholog|therapist|get help|seek help"] },
          { kind: "mc", q: "Why, according to the psychologist, can comparing yourself with others be useful?", options: ["It makes you more competitive", "It can give you new ideas about how to cope and how to search", "It shows you that your own situation is not so bad", "It makes it easier for employers to find you"], answer: 1 },
          { kind: "mc", q: "According to one recruiter, why are “ghost jobs” posted?", options: ["To make the company look bigger than it is", "To build up a list of candidates in case someone leaves later", "To test new AI tools for screening applicants", "To meet legal requirements on advertising jobs"], answer: 1 }
        ]
      },
      {
        title: "After listening to the whole programme",
        noAudio: true,
        questions: [
          { kind: "mc", q: "What is the main purpose of the programme?", options: ["To teach young people how to write better job applications", "To show how a difficult job market affects young people’s wellbeing", "To criticise companies that use AI in recruitment", "To compare unemployment figures in different countries"], answer: 1 },
          { kind: "mc", q: "How do the presenters treat the job seekers’ experiences?", options: ["With understanding – they take them seriously", "With some doubt about whether they are true", "As exaggerated examples of a small problem", "As warnings about poor career planning"], answer: 0 }
        ]
      }
    ]
  }
  ,{
    id: "lis-sleep",
    type: "lecture",
    title: "What Happens When We Sleep?",
    instructions: "You are going to listen to an episode of the BBC World Service programme What in the World, where the presenter Iqra Farooq talks to the science reporter Caroline Steel about sleep. You will also hear a sleep doctor, Jonathan Tam. The programme is played in three parts, just like in the course test. Before the first part you have one minute to read the questions. After each part the recording stops by itself, and you get one and a half minutes to answer the questions and read the next ones. You will hear the programme only ONCE and you cannot pause it. Answer either by writing a few words or by choosing the best alternative – A, B, C or D. Press Start in the player when you are ready.",
    video: { type: "youtube", id: "wv01kkwGzb8" },
    pause: 90,          // answer time after each part (reading time before the start is 60 s)
    credit: "What in the World, BBC World Service (episode on sleep). Embedded from the BBC World Service YouTube channel.",
    sourceUrl: "https://www.youtube.com/watch?v=wv01kkwGzb8",
    parts: [
      {
        title: "Part 1",
        end: 251,   // 4:11 – just before the sleep doctor is introduced
        questions: [
          { kind: "mc", q: "What kind of sleeper is Caroline?", options: ["She falls asleep easily but wakes up too early", "She finds it hard both to fall asleep and to get back to sleep", "She can only sleep well when she is travelling", "She only sleeps badly during the summer"], answer: 1 },
          { kind: "short", q: "Give one thing Caroline uses to help her sleep or wake up.", model: "An eye mask / earplugs / a lamp that imitates the sunrise.", accept: ["mask", "ear ?plug|plugs", "lamp|light|sunrise"] },
          { kind: "mc", q: "What does Caroline mean when she calls sleep “partly a genetic lottery”?", options: ["Some people inherit a special talent for sleeping anywhere", "How easily we fall asleep depends partly on the genes we are born with", "Sleep problems are mainly passed on from our parents", "Scientists have found the one gene that controls sleep"], answer: 1 },
          { kind: "short", q: "How can the way a person grew up affect their sleep as an adult?", model: "If they felt unsafe or were neglected as children, they may have become constantly alert, which makes it hard to fall asleep.", accept: ["unsafe|neglect|not safe|danger|insecure", "alert|awake|watchful|on guard|vigilan|tense"] },
          { kind: "mc", q: "What happens to the brain cells in the hypothalamus at night?", options: ["They become more active to prepare us for dreaming", "They slow down body functions such as heart rate and temperature", "They start producing more adenosine", "They react more strongly to noise from outside"], answer: 1 },
          { kind: "short", q: "What does adenosine do?", model: "It builds up in the brain while we are awake and makes us feel the need to sleep.", accept: ["tired|sleep|pressure|need|drows", "build|accumul|increase|collect"] }
        ]
      },
      {
        title: "Part 2",
        end: 501,   // 8:21 – just before the question about sleep advice
        questions: [
          { kind: "short", q: "Give one consequence of not sleeping enough, according to the sleep doctor.", model: "We cannot process the day or store new memories / our immune system works less well / toxins are not removed from the brain.", accept: ["memor|process", "immun|cold|vaccin|\\bill|sick|infection", "toxin|alzheimer|dementia|waste"] },
          { kind: "mc", q: "Why, according to the sleep doctor, do we feel so exhausted after a bad night?", options: ["The body is punishing us for staying up", "The brain wants to make sure we sleep more next time", "Toxins are still building up in the brain", "The immune system is working much harder"], answer: 1 },
          { kind: "mc", q: "What was the sleep lab like?", options: ["It was kept cool to stop people from sleeping too deeply", "Everything was designed for sleeping, apart from the equipment on her head", "It was noisy because of the other people being tested", "It was part of a large hospital in London"], answer: 1 },
          { kind: "mc", q: "What happened during Caroline’s night in the sleep lab?", options: ["She slept unusually well for once", "She kept drifting off but never really fell asleep", "The electrodes stopped working during the night", "She dreamt that she was being watched"], answer: 1 },
          { kind: "pair", q: "What does the scientist from the University of Oxford suggest about the stages of sleep?", labels: ["How many there are:", "In what order we go through them:"], model: ["perhaps as many as 19", "not necessarily one after the other – there may be many different routes"], parts: [["19|nineteen|more|many"], ["order|random|not.*(one after|in order|sequence)|different (route|way|order)|jump|skip|mix"]] },
          { kind: "mc", q: "Why can waking up sometimes feel so unpleasant?", options: ["Because the alarm is too loud", "Because you are woken up in a deep stage of sleep", "Because you went to bed after three in the morning", "Because you have slept for too long"], answer: 1 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "Give one thing Caroline says you can change about your bedroom to sleep better.", model: "Make it dark (or use an eye mask) / make it quiet (or use earplugs) / keep it at about 19 degrees.", accept: ["dark|mask", "quiet|ear ?plug|noise", "19|nineteen|temperature|cool|\\bfan\\b|window"] },
          { kind: "mc", q: "What does Caroline suggest for people who lie awake with racing thoughts?", options: ["Doing some exercise late in the evening", "Doing something before bed that takes your mind somewhere else", "Writing down all your worries in a list", "Having a warm drink just before bed"], answer: 1 },
          { kind: "short", q: "Why can caffeine stop you from falling asleep?", model: "It blocks the receptors for adenosine – the chemical that makes us feel tired.", accept: ["adenosine", "block|stops? (the )?(chemical|signal|tired)|prevent"] },
          { kind: "mc", q: "What does the sleep doctor advise people who lie awake in bed for a long time?", options: ["Stay in bed and try to relax", "Get up and do something somewhere else until you feel sleepy", "Always go to bed at exactly the same time", "Watch TV in bed until you feel tired"], answer: 1 },
          { kind: "short", q: "When should you see a doctor about your sleep, according to the sleep doctor?", model: "If you have slept badly for more than three months.", accept: ["three months|3 months"] },
          { kind: "mc", q: "Why had Caroline been sleeping so badly?", options: ["She had been drinking too much coffee in general", "She had mixed up her ordinary and her decaffeinated coffee", "She had stopped drinking coffee completely", "She had been working nights on the programme"], answer: 1 }
        ]
      },
      {
        title: "After listening to the whole programme",
        noAudio: true,
        questions: [
          { kind: "mc", q: "What is the main purpose of the programme?", options: ["To recommend products that help people sleep", "To explain why we sleep as we do and how we can sleep better", "To report on a new medicine against sleeplessness", "To warn people against drinking coffee"], answer: 1 },
          { kind: "mc", q: "How could the tone of the programme best be described?", options: ["Light and personal, but still informative", "Strictly scientific and formal", "Critical and alarming", "Sad and serious"], answer: 0 }
        ]
      }
    ]
  }
  ,

  // ---------------------------------------------------------
  {
    id: "lis-southasia",
    type: "lecture",
    title: "South Asia on the Brink",
    instructions: "You are going to listen to an episode of the BBC Global News Podcast in which the presenter talks to the BBC’s global affairs reporter Anbarasan Ethirajan about how climate change and international conflicts are affecting food and fuel in India and the rest of South Asia. The programme is played in three parts, just like in the course test. Before the first part you have one minute to read the questions. After each part the recording stops by itself, and you get one and a half minutes to answer the questions and read the next ones. You will hear the programme only ONCE and you cannot pause it. Answer either by writing a few words or by choosing the best alternative – A, B, C or D. Press Start in the player when you are ready.",
    video: { type: "youtube", id: "NnSLpBHlfFc" },
    pause: 90,          // answer time after each part (reading time before the start is 60 s)
    credit: "Global News Podcast, BBC World Service. Embedded from YouTube.",
    sourceUrl: "https://www.youtube.com/watch?v=NnSLpBHlfFc",
    parts: [
      {
        title: "Part 1",
        end: 256,   // 4:16 – after the forest fires in Indonesia, before the Indian monsoon figures
        questions: [
          { kind: "mc", q: "What is the warning from the head of the UN about?", options: ["Climate-related disasters are damaging people’s lives and economies all over the world", "The wars in Europe and the Middle East will soon lead to climate disasters", "El Niño is likely to destroy most of the world’s harvests this year", "Rising energy costs are slowing down the fight against climate change"], answer: 0 },
          { kind: "short", q: "In which country is the climate summit (COP) being held?", model: "Turkey.", accept: ["turk"] },
          { kind: "mc", q: "What is the main aim of the summit, according to the reporter?", options: ["Agreeing on how much richer countries should pay for climate disasters", "Limiting global warming, partly by changing how energy is produced and used", "Deciding how mountain regions should be protected from flooding", "Making electricity cheaper for developing countries"], answer: 1 },
          { kind: "short", q: "Why do Nepal and Bhutan want mountains to be discussed at the summit?", model: "Global warming is melting Himalayan glaciers, which they link to a devastating flash flood that killed over 1,400 people.", accept: ["glacier|melt|flood|flash|disaster"] },
          { kind: "mc", q: "What makes this year’s El Niño especially worrying, according to the programme?", options: ["It is a new phenomenon that scientists do not yet fully understand", "It now returns every two years instead of every seven", "It is unusually strong and upsets weather patterns such as the monsoon", "It mainly heats up the Pacific Ocean and has little effect on land"], answer: 2 },
          { kind: "short2", q: "When the monsoon pattern changes, what are the consequences? Mention two things.", model: ["Farming / harvests are affected", "Droughts become more intense", "More forest fires (e.g. in Indonesia)"], parts: [["agricult|farm|crop|harvest|food"], ["drought|dry"], ["fire"]] }
        ]
      },
      {
        title: "Part 2",
        end: 513,   // 8:33 – before the presenter turns to the wars
        questions: [
          { kind: "mc", q: "What is said about this year’s monsoon in India?", options: ["It brought more rain than the previous year in most states", "It was among the driest in a decade", "It caused drought in over 80 per cent of the country", "It arrived much later than usual in Karnataka"], answer: 1 },
          { kind: "short", q: "What problem do farmers in the drought-hit states face for the coming season?", model: "There is not enough water for the winter crops.", accept: ["water", "winter"] },
          { kind: "mc", q: "Which of these statements about prices in India is correct?", options: ["General inflation is now higher than food inflation", "Food is becoming more expensive faster than other goods", "Prices only went up during the festival season", "Rice and pulses are expensive, but meat has become cheaper"], answer: 1 },
          { kind: "pair", q: "How are agricultural workers reacting to the lack of work in the countryside, and what is the effect?", labels: ["What they do:", "The effect:"], model: ["They move to the cities to find work", "It puts pressure on the big cities"], parts: [["move|migrat|leav|cit(y|ies)|town|urban"], ["pressure|crowd|strain|burden|problem"]] },
          { kind: "mc", q: "What does the example from Sri Lanka show?", options: ["The monsoon season is becoming several months longer", "Rain increasingly falls in short, extremely heavy bursts", "Melting glaciers have become a threat in Sri Lanka", "Island nations are less affected by El Niño"], answer: 1 },
          { kind: "short", q: "What is the main argument behind the demand for “climate justice”?", model: "The countries that suffer most, like Nepal, have contributed least to the emissions that cause climate change.", accept: ["(less|least|little|small|low|not|hardly).{0,40}(pollut|emission|co2|carbon|contribut|caus|responsib)", "(pollut|emission|co2|carbon|contribut|caus|responsib).{0,40}(less|least|little|small|low)", "(rich|wealth|big|large).{0,30}(pay|help|fund|money)"] },
          { kind: "mc", q: "What is said about Nepal and money?", options: ["It has already received five billion dollars from wealthier countries", "It needs billions of dollars to help communities recover after the flood", "It is asking for hundreds of billions of dollars, just like Africa", "It plans to pay for the relief work by cutting its emissions"], answer: 1 },
          { kind: "mc", q: "What concern do some leaders raise about the summit?", options: ["The US has promised to drill for less oil", "Climate financing has taken over the whole debate", "Wars and fossil fuels are pushing the move towards electricity into the background", "Electric cars are getting too much attention"], answer: 2 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "Why are the wars making fertilizer more expensive? Give one reason.", model: "Natural gas, a key ingredient, comes from the Gulf through the Strait of Hormuz / gas plants are hit / Russia, a big producer, can’t export enough.", accept: ["gas", "russia", "hormuz|gulf|qatar", "(ship|export|transport|deliver).{0,30}(fertili|enough)"] },
          { kind: "mc", q: "Why can’t the Indian government simply raise the price of fertilizer?", options: ["Farmers depend on fertilizer being kept cheap by the state", "India already produces all the fertilizer it needs", "The fertilizer subsidy has recently been cut", "World market prices for fertilizer have actually fallen"], answer: 0 },
          { kind: "short", q: "Apart from fertilizer, how do higher fuel prices hit Indian farmers?", model: "They can hardly afford fuel for their tractors, motors and other farm vehicles.", accept: ["tractor|motor|vehicle|machine|pump|fill"] },
          { kind: "mc", q: "What is the situation so far, according to the reporter?", options: ["Fertilizer deliveries to Asia have stopped completely", "There is no serious shortage yet, but shipping has become more expensive", "Insurance companies now refuse to cover oil tankers", "Freight costs are falling as fuel prices go down"], answer: 1 },
          { kind: "short2", q: "Why are the clothing factory workers in Bangladesh demanding higher pay? Mention two reasons.", model: ["Fuel costs have gone up", "Food prices have risen", "Transport has become more expensive"], parts: [["fuel|petrol|oil|gas"], ["food"], ["transport|travel|bus|commut"]] },
          { kind: "mc", q: "How does the shortage of cooking gas affect households in Pakistan and Bangladesh?", options: ["They have to wait longer and pay more for gas", "They have stopped using gas cylinders altogether", "The central pipeline has been shut down for good", "Gas is only available during the festival season"], answer: 0 }
        ]
      },
      {
        title: "After listening to the whole programme",
        noAudio: true,
        questions: [
          { kind: "mc", q: "What is the main message of the programme?", options: ["El Niño is the single biggest reason why prices are rising in South Asia", "The climate summit has found solutions to Asia’s food and fuel problems", "Climate change and distant wars together are making everyday life harder and more expensive in South Asia", "Western countries are suffering more from the crisis than South Asia"], answer: 2 },
          { kind: "short", q: "Near the end, the reporter says that the crisis is “not simply about what is happening in the Middle East”. What point is he making?", model: "Faraway wars have direct effects on ordinary people’s everyday lives – even what they can cook in their kitchens.", accept: ["kitchen|household|home|everyday|daily|ordinary|families|cooking|cost of living|people.{0,20}(life|lives)"] }
        ]
      }
    ]
  }
);
