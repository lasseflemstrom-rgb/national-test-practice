// ============================================================
// National Test Practice – English 2 – LISTENING
// Old course tests in English 6 (VT 2013, VT 2014, VT 2015). The secrecy periods have ended.
// Each test was one recording; it has been split into one file per task.
// The audio files have the pauses built in: the student only presses Start.
// The matching tasks start at "Number one" (the spoken instructions and example are cut).
// Answers follow the official assessment instructions (bedömningsanvisningar).
// ============================================================

DATA.categories.push({
  id: "listening",
  title: "Listening",
  sv: "Hörförståelse",
  types: [
    { id: "match", title: "Matching tasks", desc: "Listen to short pieces of information. Choose the topic that matches each speaker." },
    { id: "audio", title: "Radio programmes", desc: "Listen to a radio programme in parts. Answer by writing a few words or choosing the best alternative." }
  ]
});

const LIS2_CREDIT = y => `From the course test in English 6, spring ${y} © Skolverket / Göteborgs universitet.`;
const MATCH_START = " Read through the list before you press Start – the first speaker starts straight away. The pauses are in the recording.";

DATA.exercises.push(

  // =========================================================
  // VT 2013
  // =========================================================
  {
    id: "lis2-weekend",
    type: "audio",
    title: "The History of the Weekend",
    audio: "audio/history-of-weekend.mp3",
    credit: LIS2_CREDIT(2013),
    instructions: "You are going to listen to three parts of a programme about how the weekend, as we now know it, came into being. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative – A, B, C or D. You will hear the programme TWICE, the second time without any pauses. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "What does Ricardo Levins Morales do for a living?", model: "He is an artist (he makes bumper stickers / is a labour activist).", accept: ["artist|bumper|sticker|activist"] },
          { kind: "mc", q: "What is said about the unions in the 1980s?", options: ["They were active in one US state", "Their popularity was in decline", "They were criticised by historians", "Their ideas confused most people"], answer: 1 },
          { kind: "short", q: "When was the word “weekend” introduced into the English language?", model: "In the 1870s, during the industrial revolution.", accept: ["1870|industrial revolution"] },
          { kind: "mc", q: "What is said about factory workers in the 19th century?", options: ["They had flexible working hours", "They often worked at their own pace", "They had to work by a strict schedule", "They all worked at least 60 hours a week"], answer: 2 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "What were the labour unions insisting on?", model: "Shorter working hours / time off – “time for what we will”.", accept: ["short(er)? (working )?(hours|days|week)|fewer hours|less (working )?hours|time off|time for what we will|free time"] },
          { kind: "short", q: "What happened to some of the protesters?", model: "Some lost their lives – they were hanged or shot.", accept: ["died|dead|killed|hang|hung|shot|gunned|lost their lives|executed|murder"] },
          { kind: "short2", q: "What would the workers want to do if given time off? Mention two things only.", model: ["Be with their families", "Study / get an education", "Go to the zoo", "Go to church"], parts: [["famil"], ["stud|educat|school|learn"], ["zoo"], ["church|worship"]] },
          { kind: "mc", q: "What could have affected the introduction of the weekend?", options: ["Some workers preferred Wednesday", "Workers worried about losing money", "There were conflicting interests", "There was a risk of further unemployment"], answer: 2 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "How did Henry Ford feel about labour unions?", model: "He hated them.", accept: ["hate|did ?n.?t like|dislike|against|opposed|negative"] },
          { kind: "short", q: "How did Henry Ford promote the weekend? Give one example only.", model: "He invented weekend road trips / advertised in newspapers / gave his workers two days off.", accept: ["road trip|weekend trip|trips|newspaper|advertis|editorial|days off|free weekend|gave (his )?(workers|people|them)"] },
          { kind: "short", q: "What reason did he have for promoting the weekend?", model: "He wanted people to have time to buy his products – his Model T.", accept: ["buy|sell|product|model t|\\bcars?\\b|consum"] },
          { kind: "short2", q: "What groups of people helped bring us the weekend? Mention two only.", model: ["The labour movement", "Management / factory owners", "Jews", "Gentiles"], parts: [["labou?r|activist|union|part(y|ies)|workers"], ["management|manager|owner|employer|boss"], ["\\bjew"], ["gentile"]] }
        ]
      }
    ]
  },

  {
    id: "lis2-rugby",
    type: "audio",
    title: "Crash Tackling Stereotypes",
    audio: "audio/crash-tackling.mp3",
    credit: LIS2_CREDIT(2013),
    instructions: "You are going to listen to four parts of a programme in which you will hear some people talking about women playing rugby in Australia. After each part there will be a pause to give you time to answer the questions. Answer all the questions either by writing a few words or by choosing the best alternative: A, B, C or D. You can make notes while listening. You will hear the programme only ONCE.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "What is Nicky Wicket’s profession?", model: "She is a rugby coach.", accept: ["coach|trainer"] },
          { kind: "short", q: "How long has Nicky been involved in the game of rugby?", model: "(About) ten years.", accept: ["\\b(10|ten)\\b"] },
          { kind: "mc", q: "What do we learn about Nicky? She…", options: ["is happy to have finished playing rugby in time", "stopped playing rugby because of an injury", "wanted to play in the World Cup this year", "was not able to join the school rugby club"], answer: 0 },
          { kind: "short", q: "Why didn’t Nicky play rugby at school?", model: "She went to a private girls’ school with no rugby team.", accept: ["girls.? school|private|no (rugby )?team|did ?n.?t have (rugby|a rugby|a team)|(not|wasn.?t) (an )?option|opportunit|on her mind|no rugby"] },
          { kind: "short", q: "How do some people react when seeing Nicky’s photo at her mum’s workplace?", model: "They are surprised – she doesn’t look like a rugby player.", accept: ["surpris|(doesn.?t|does not|don.?t|not) look like"] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "According to Nicky, why is it that men like to coach women?", model: "Women are coachable – they listen and try to do what the coach says.", accept: ["^(?!.*listen\\w* (more |better )?to (men|male)).*(coachable|listen|do what|know everything|try to do)"] },
          { kind: "short", q: "Apart from people’s attitudes, what difficulties does a women’s rugby coach face?", model: "Beginners and elite players are in the same team – a mix of ages and abilities.", accept: ["beginner|\\bpros?\\b|elite|\\bmix|abilit|\\bage|one division|same team"] },
          { kind: "mc", q: "What does Nicky say about her experiences with the team? She…", options: ["has lots of absolute beginners every year", "has a lot of confidence in her coaching ability", "expects the team to have a hard season", "is unsure whether enough progress is being made"], answer: 1 },
          { kind: "short", q: "Why did Chris Ross never come across the game of rugby when growing up?", model: "She is American – rugby isn’t played in the USA.", accept: ["americ|\\busa?\\b|united states|the states|not (played|a sport)|(wasn.?t|isn.?t) played"] },
          { kind: "short", q: "What did Chris have to think about when first starting out playing rugby?", model: "That it’s OK to be physical – to hit and tackle hard.", accept: ["physical|\\bhit|attack|tackl|hurt|aggress|\\bbody|attitude|rough"] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "Why do some people feel that women are not suited to a sport such as rugby?", model: "They think women are not strong / tough enough.", accept: ["strong|tough|bod(y|ies)|weak|fragile"] },
          { kind: "mc", q: "How does Chris react to other people’s prejudices against women playing rugby? She…", options: ["agrees that the majority of players do not look very feminine", "asks herself how one could describe a typical rugby player", "thinks the prejudices are affecting the status of women players", "discusses the problems of prejudice with her closest friends"], answer: 1 },
          { kind: "short", q: "What are some people unaware of concerning the regulations for women’s rugby?", model: "That women play by the same rules as men.", accept: ["same rules|rules as men|(don.?t|do not|not) play (against|with) men|play against (other )?women"] },
          { kind: "short", q: "What do we learn from Nicky Wicket about harmful influences in women’s sport?", model: "Society/the media has a stereotypical image of what a female athlete should look like.", accept: ["stereotyp|look (like|a certain)|blond|skinny|pretty|image|portray"] }
        ]
      },
      {
        title: "Part 4",
        questions: [
          { kind: "mc", q: "What changes does Chris Ross see in how women regard themselves? They…", options: ["now have a more positive image of themselves", "want to be more respected by the public in general", "want much more recognition from male sportsmen", "think fashion is now very important for their image"], answer: 0 },
          { kind: "short2", q: "What disadvantages do elite female players face compared to male players? Mention two things only.", model: ["They are not paid / not professionals", "They don’t have the same privileges as men", "Some also take care of homes and children"], parts: [["paid|\\bpay|money|professional|salar|amateur"], ["privilege"], ["home|children|kids|famil|household"]] },
          { kind: "mc", q: "Why does Nicky love being involved in rugby? She enjoys…", options: ["proving that the game attracts many spectators", "showing men that it is not a sport just for them", "the stimulation that this sport provides", "the physical challenges in the matches"], answer: 2 }
        ]
      }
    ]
  },

  {
    id: "lis2-topic13",
    type: "match",
    title: "What’s the Topic? (2013)",
    audio: "audio/whats-the-topic-2013.mp3",
    credit: LIS2_CREDIT(2013),
    instructions: "You are going to hear ten speakers, each one talking about a different topic. After each item there will be a short pause for you to choose from the list which topic you think is being MAINLY talked about. You can only use each letter ONCE. The items will be read ONCE only." + MATCH_START,
    listTitle: "Topics",
    topics: {
      A: "Commercial TV", B: "Crime Prevention", C: "Cultural Differences", D: "Dream Patterns",
      E: "Endangered Languages", F: "Environmental Law", G: "Evolutionary Theories", H: "Gardening",
      I: "Generation Gaps", K: "Household Devices", L: "Language Varieties", M: "Legal Issues",
      N: "Lexical Resources", O: "Life Expectancy", P: "Poetic Language", R: "Psychology",
      S: "Reward Systems", T: "Spare Time", V: "Technological Concerns", X: "Young Enterprise"
    },
    items: ["E", "M", "S", "O", "V", "X", "T", "H", "G", "L"]
  },

  // =========================================================
  // VT 2014
  // =========================================================
  {
    id: "lis2-app",
    type: "match",
    title: "What’s the App?",
    audio: "audio/whats-the-app.mp3",
    credit: LIS2_CREDIT(2014),
    instructions: "You are going to listen to information about ten different smartphone applications. After each piece of information there will be a short pause for you to choose from the list what the application can be used for. You can only use each letter ONCE. You will hear the information ONCE only, so listen carefully." + MATCH_START,
    listTitle: "What can the application be used for?",
    topics: {
      A: "Airport Security", B: "Animal Training", C: "Budget Dining", D: "Calculating Taxes",
      E: "Diary Entries", F: "Dictionary Support", G: "Distance Education", H: "Downloading Software",
      I: "Getting Acquainted", K: "Literature Access", L: "Making Payments", M: "Mobile Security",
      N: "Online Storage", O: "Poetic Guidance", P: "Restaurant Reservations", R: "Signal Testing",
      S: "Special Effects", T: "Translation Service", V: "Travel Support", X: "Weather Information"
    },
    items: ["L", "N", "O", "K", "S", "I", "C", "F", "V", "B"]
  },

  {
    id: "lis2-impact",
    type: "audio",
    title: "Making an Impact",
    audio: "audio/making-an-impact.mp3",
    credit: LIS2_CREDIT(2014),
    instructions: "You are going to listen to three parts of a programme in which Lucy Mathen talks about her life and her work in Afghanistan and India. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative A, B or C. You will hear the programme only ONCE. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "What was Lucy Mathen’s job before taking up medicine?", model: "She was a journalist / news reporter and presenter.", accept: ["journalis|reporter|presenter|\\bnews"] },
          { kind: "mc", q: "Why does she have maps of Bihar, in North India, on the wall?", options: ["Because of her interest in multicultural issues", "Because she dreams of working there", "Because of her involvement in that area"], answer: 2 },
          { kind: "short", q: "What evidence in her office reveals her medical background? Mention one thing only.", model: "A skull from medical school.", accept: ["skull"] },
          { kind: "mc", q: "Why did the Afghan doctor want to talk off the record?", options: ["He thought his views would not be appreciated", "He did not want his background made public", "He feared being asked to give evidence"], answer: 0 },
          { kind: "short", q: "What did the Afghan doctor expect from his interview with Lucy Mathen?", model: "He hoped it might change things / that the world would know.", accept: ["change|better|\\bhelp|medicine|world (to |would )?know|supplies"] },
          { kind: "short", q: "Why did the interview with the doctor make Lucy Mathen feel dishonest?", model: "She knew it wouldn’t change anything – she couldn’t do anything to help.", accept: ["(wouldn.?t|would not|couldn.?t|could not|can.?t|cannot|won.?t|not) (change|do|help|make a difference)|change nothing|nothing would change|no difference"] },
          { kind: "short", q: "What is the goal of the Vision 20/20 initiative?", model: "To eradicate all reversible blindness worldwide by the year 2020.", accept: ["(eradicat|cure|remov|revers|get rid|\\bend|eliminat|fight|decreas|reduc|stop|deadline).{0,40}blind", "blind\\w*.{0,40}(2020|eradicat|cured|gone)"] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "mc", q: "What was Lucy Mathen’s first reaction to Vision 20/20?", options: ["Enthusiasm", "Pessimism", "Disinterest"], answer: 1 },
          { kind: "short", q: "What is special about the location in North India where Lucy Mathen’s charity operates?", model: "It’s the worst place in the world for blindness.", accept: ["worst.{0,30}blindness", "(lot|lots|many|most) (of )?blind"] },
          { kind: "short", q: "What is special about the football in her room?", model: "It was signed by her former colleagues at the hospital.", accept: ["sign"] },
          { kind: "mc", q: "What is true about the manager of the hospital?", options: ["He and Lucy share an interest", "He seems to be in good shape", "He used to live in Britain"], answer: 0 },
          { kind: "short", q: "How did Lucy Mathen find out about the Muslim girls’ team?", model: "The hospital manager told her.", accept: ["^(?!.*hotel).*(manager|man (who|that) runs|from the hospital|doctor|driver|jeep|boss)"] },
          { kind: "short", q: "How many girls were in the team that day?", model: "Six – half a dozen.", accept: ["\\b(six|6)\\b|half a (dozen|team)"] },
          { kind: "mc", q: "What does Lucy Mathen say about that first game?", options: ["It was inspiring", "She was nervous", "There was a delay"], answer: 0 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "What surprised Lucy Mathen when she got back to the hospital?", model: "There were no female employees – he only had male employees.", accept: ["(no|n.?t|not any|weren.?t any|without|zero) (female|wom[ae]n|girl)s? ?(employee|worker|staff|doctor|work)", "only (had )?(male|men)"] },
          { kind: "mc", q: "What had the hospital manager realised when he said “…but that’s no excuse, is it?”", options: ["There was little that could be done", "Educational standards must improve", "The situation had to be changed"], answer: 2 },
          { kind: "short2", count: 3, q: "What is provided for the girls at the Football Academy, apart from football training? Give three examples only.", model: ["School fees / education", "A place to live", "Food", "Clothing", "English classes", "IT classes"], parts: [["fee|fund|school|educat"], ["place to live|home|housing|hostel|live (there|at)"], ["food"], ["cloth"], ["english (class|lesson)"], ["\\bit (class|lesson)|computer"]] },
          { kind: "short", q: "What changes in the girls can be seen since the scheme started?", model: "They are sturdier, healthier and more confident.", accept: ["sturd|confiden|health|weight|strong|not (so )?skinny|thigh"] },
          { kind: "short", q: "What is Lucy Mathen referring to when she says “the contrast is still with me”?", model: "There are still skinny, anaemic girls who are not in the scheme / she remembers what the girls looked like before.", accept: ["skinny|anaemic|anemic|not (in|part of) the scheme|still (girls|exist|some)|previous|before|used to|life now|still a lot"] }
        ]
      }
    ]
  },

  {
    id: "lis2-ravens",
    type: "audio",
    title: "Alaska’s Oil Field Ravens",
    audio: "audio/oil-field-ravens.mp3",
    credit: LIS2_CREDIT(2014),
    instructions: "You are going to listen to two parts of a radio programme about ravens in Alaska’s oil fields. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative A, B or C. You can make notes while listening. You will hear the programme TWICE, the second time without any pauses.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "What in the northern Alaskan landscape makes it difficult for ravens to breed there?", model: "It’s treeless – there are no trees.", accept: ["tree"] },
          { kind: "short", q: "Where do ravens prefer to breed?", model: "High above the ground (towers, trees, high buildings).", accept: ["high|tower|tall|trees|above"] },
          { kind: "mc", q: "What does Stacia Backensto think are the best nesting sites for the birds?", options: ["Fire escapes", "Drill-site pads", "Heated pipes"], answer: 2 },
          { kind: "short", q: "In what other locations, apart from those within the oil fields, do ravens breed? Mention one.", model: "(Alaskan Native) villages / (abandoned) military sites.", accept: ["village|military|army|\\bbase"] },
          { kind: "short2", q: "What do these locations offer which enables the ravens to remain in Alaska? Mention two things.", model: ["Food", "Shelter / places to nest"], parts: [["food|\\beat"], ["shelter|nest|breed"]] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "mc", q: "Why do the ravens abandon the landfill during the warmer months?", options: ["The place becomes infested", "Alternative food sources attract", "Sites become waterlogged"], answer: 1 },
          { kind: "short", q: "How do the ravens manage to catch lemmings?", model: "They poke their heads into the lemming tunnels in the ground.", accept: ["head|poke|tunnel|hole|\\bdig"] },
          { kind: "short", q: "Why is the ravens’ “random walk” likely to have a positive outcome?", model: "There are so many nesting birds that they are bound to find food.", accept: ["many (nesting )?birds|lots of (birds|nests)|density|food|catch|lemming|eggs|chick|many nests"] },
          { kind: "mc", q: "How long has Backensto been carrying out her research?", options: ["Three years", "One year", "Two years"], answer: 1 },
          { kind: "short", q: "How will Backensto increase her knowledge of the ravens’ movements?", model: "By attaching transmitters / tracking devices to them.", accept: ["transmit|track|\\bgps|\\btag|radio|monitor|device|attach"] },
          { kind: "mc", q: "What specific information does Backensto hope to find about ravens?", options: ["Their nesting preferences", "Reasons for migrating", "Their flight path"], answer: 2 }
        ]
      }
    ]
  },

  // =========================================================
  // VT 2015
  // =========================================================
  {
    id: "lis2-topic15",
    type: "match",
    title: "What’s the Topic? (2015)",
    audio: "audio/whats-the-topic-2015.mp3",
    credit: LIS2_CREDIT(2015),
    instructions: "You are going to hear ten speakers, each one talking about a different topic. After each item there will be a short pause for you to choose from the list which topic you think is MAINLY being talked about. You can only use each letter ONCE. The items will be read ONCE only." + MATCH_START,
    listTitle: "Topics",
    topics: {
      A: "Alternative Transport", B: "Animal Rescue", C: "Birds", D: "Camping",
      E: "Changing Habits", F: "Computers", G: "Economy", H: "Education",
      I: "Future Technology", K: "Health Scares", L: "Imperfect Evolution", M: "Job Opportunity",
      N: "Leadership", O: "Nutrition", P: "Portrait", R: "Recycling",
      S: "Revived Message", T: "Seasons", V: "Sports Event", X: "Traditions"
    },
    items: ["C", "S", "I", "X", "N", "R", "M", "V", "L", "E"]
  },

  {
    id: "lis2-austen",
    type: "audio",
    title: "The Real Jane Austen",
    audio: "audio/real-jane-austen.mp3",
    credit: LIS2_CREDIT(2015),
    instructions: "You are going to listen to three parts of a programme in which Paula Byrne is interviewed about her biography called The Real Jane Austen – A Life in Small Things. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative – A, B or C. You will hear the programme only ONCE. You can make notes while listening.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "mc", q: "What did Paula Byrne want to avoid when writing the biography?", options: ["Writing an extensive factual account", "Recording events in the correct order", "Having a contemporary setting"], answer: 1 },
          { kind: "mc", q: "Which of the following best describes Henry Austen?", options: ["Lively", "Smart", "Strict"], answer: 0 },
          { kind: "short", q: "What do we learn about Jane Austen’s relationship with her brother Henry?", model: "She adored him – he was her favourite brother and had a huge influence on her.", accept: ["ador|love|favou?rite|close|look(ed)? up|influence|admir|idoli|good"] },
          { kind: "short", q: "What occupation did Jane Austen’s brother Henry have?", model: "He was a soldier (in the Oxford militia).", accept: ["soldier|military|army|militia"] },
          { kind: "short", q: "What can be associated with the object “a cocked hat”?", model: "The military – being a soldier, a man of action.", accept: ["military|soldier|army|uniform|henry|brother|action"] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "Why was Jane Austen’s aunt sent to prison?", model: "For shoplifting – she stole a card of lace.", accept: ["shoplift|stole|steal|theft|thief|klepto|lace"] },
          { kind: "short2", q: "What forms of punishment, apart from prison, were possible for her at the time? Mention two.", model: ["Being sent to Australia (deportation)", "Being hanged"], parts: [["australia|deport|transport"], ["hang|execut|death"]] },
          { kind: "mc", q: "What was the aunt’s reaction to an offer made by Jane Austen’s mother?", options: ["She criticised the prison facilities", "She thought the proposal was inappropriate", "She thought some visitors were too young"], answer: 1 },
          { kind: "short", q: "How do we know her aunt’s character didn’t improve with time?", model: "She stole a plant a few years later – she continued to steal.", accept: ["^(?!.*in prison).*(stole|steal|plant|again|continued|kept)"] },
          { kind: "mc", q: "What is a common misconception about Jane Austen as a person?", options: ["She was only interested in getting rich", "She was against the idea of marriage", "She was very conservative by nature"], answer: 2 },
          { kind: "short2", q: "Apart from war, what important events were taking place at this time? Give two examples only.", model: ["The Industrial Revolution", "The French Revolution", "The Agrarian Revolution"], parts: [["industrial"], ["french"], ["agrarian|agricultur"]] },
          { kind: "mc", q: "What comes across in Jane Austen’s early works?", options: ["Her sense of humour", "Her religious beliefs", "Her Victorian background"], answer: 0 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "Who was responsible for a false portrayal of Jane Austen?", model: "Her family.", accept: ["famil|relatives"] },
          { kind: "mc", q: "Why was there a need for a false portrayal?", options: ["To protect the family’s cultural interests", "To contradict earlier negative publicity", "To conform to the expectations of the time"], answer: 2 },
          { kind: "short", q: "What did Austen think about the slave trade?", model: "She was against it.", accept: ["oppos|against|hate|did ?n.?t like|dislike|abolition"] },
          { kind: "short", q: "What social constraints were placed on women when it came to matters of the heart?", model: "They couldn’t make the first move – the man had to take the initiative.", accept: ["initiative|first move|propose|man (had|has) to|(couldn.?t|could not|can.?t|cannot|not) (ask|make)"] },
          { kind: "short", q: "What power did women possess when being offered marriage?", model: "They could refuse – say no.", accept: ["^(?!.*(couldn.?t|could not|can.?t|cannot|not) (really )?(say no|refuse)).*(refus|say no|said no|decline|reject)"] },
          { kind: "mc", q: "Why does Paula Byrne think Austen never wed?", options: ["She never received a proper proposal", "She wasn’t particularly romantic", "She was dedicated to her profession"], answer: 2 },
          { kind: "short", q: "Why did Austen have negative feelings towards France?", model: "Her cousin’s (Eliza’s) husband was guillotined during the revolution.", accept: ["(cousin|eliza)\\W{0,3}s?\\W{0,12}(eliza\\W{0,3}s?\\W{0,3})?husband|\\b(a |her )?(relative|family member)|someone she knew|member of her family"] },
          { kind: "short", q: "According to Paula Byrne, why didn’t Austen emphasise the ongoing political conflicts in her novels?", model: "She expected her readers to know about them already.", accept: ["(expect|assum|thought|knew|know)\\w*.{0,40}(know|aware|familiar)", "already (knew|know)"] }
        ]
      }
    ]
  },

  {
    id: "lis2-krakatoa",
    type: "audio",
    title: "The Day the World Exploded",
    audio: "audio/krakatoa.mp3",
    credit: LIS2_CREDIT(2015),
    instructions: "You are going to listen to two parts of a programme about the violent eruption of the Krakatoa volcano in Indonesia. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative – A, B, C or D. You will hear the programme TWICE, the second time without any pauses. You can make notes while listening.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "When was the original island of Krakatoa destroyed?", model: "In 1883 (130 years ago).", accept: ["1883|130 years"] },
          { kind: "short", q: "What effect did the explosion have on the island itself?", model: "The island disappeared – it was vaporised.", accept: ["^(?!.*for a while).*(disappear|vapou?ri|destroy|vanish|gone|wiped)"] },
          { kind: "mc", q: "What was one factor, which resulted in a number of tsunamis?", options: ["The unusually high sea levels", "The reaction of water with heat", "The atmospheric disturbance", "The nearby coastal explosions"], answer: 1 },
          { kind: "short", q: "What technical advancement enabled communication about the disaster?", model: "Telegraph cables under water – the undersea telegraph.", accept: ["(under|sea|water|ocean).{0,20}(cable|telegraph)", "(cable|telegraph).{0,25}(under|sea|water|ocean)"] },
          { kind: "short", q: "What happened after the Krakatoa eruption that can be related to the present-day term “The Global Village”?", model: "People all over the world got the news at the same time – it spread very quickly.", accept: ["same (time|day)|quick|fast|instant|immediately|simultaneous"] },
          { kind: "short", q: "Where had the strength of the tsunami weakened?", model: "In the Atlantic.", accept: ["atlantic"] },
          { kind: "mc", q: "What misconception did some people have about the sound of the explosion?", options: ["It originated in an army camp", "It started in northern Australia", "It was heard throughout India", "It signalled a threatened invasion"], answer: 0 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "From where did Sidney Baker witness the explosions on Krakatoa?", model: "From his father’s ship.", accept: ["ship|boat"] },
          { kind: "short", q: "What explanation is given for the existence of the spectacular sunsets?", model: "Dust in the atmosphere / stratosphere.", accept: ["dust"] },
          { kind: "mc", q: "How did a Londoner react when he saw what was happening?", options: ["By taking a series of photographs", "By painting to record the event", "By noting how long the event lasted", "By transmitting colourful data"], answer: 1 },
          { kind: "short", q: "What mistake about the spectacle of the sunsets was made in the state of New York?", model: "People / the fire brigade thought there was a fire.", accept: ["fire"] },
          { kind: "short", q: "What, in the famous painting by Munch, indicates that he may have been inspired by Krakatoa?", model: "The colours of the sky in the background – like the sunsets after Krakatoa.", accept: ["^(?!.*saw (the )?sunset).*(sky|background|sunset)"] },
          { kind: "short", q: "What conclusion could be drawn after the Krakatoa disaster?", model: "That the world is governed by global forces – the jet stream was discovered.", accept: ["govern\\w* by global|jet ?stream"] }
        ]
      }
    ]
  }
);
