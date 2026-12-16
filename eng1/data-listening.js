// ============================================================
// National Test Practice – English 1 – LISTENING
// Old test (Engelska 5, HT 2011) – the secrecy period has ended.
// The audio files have the pauses built in: the student only presses Start.
// Answers follow the official assessment instructions (bedömningsanvisningar).
// ============================================================

DATA.categories.push({
  id: "listening",
  title: "Listening",
  sv: "Hörförståelse",
  types: [
    { id: "match", title: "Matching tasks", desc: "Listen to short pieces of information. Choose the subject that matches each speaker." },
    { id: "audio", title: "Radio programmes", desc: "Listen to a radio programme in parts. Answer by writing a few words or choosing the best alternative." }
  ]
});

const LIS_CREDIT = "From the course test in English 5, autumn 2011 © Skolverket / Göteborgs universitet.";

DATA.exercises.push(

  // ---------------------------------------------------------
  {
    id: "lis1-jobs",
    type: "match",
    title: "What Are Their Jobs?",
    audio: "audio/whats-their-jobs.mp3",
    credit: LIS_CREDIT,
    instructions: "You are going to listen to ten people describing jobs. Below there is a list. In the pause that follows each description, you can choose the letter that matches each job. There are more jobs than descriptions, so you can’t use them all. Each job should be used only ONCE. You will hear the descriptions ONCE only. Read through the list of jobs before you press Start – the first speaker starts straight away. The pauses are in the recording.",
    listTitle: "Jobs",
    topics: {
      A: "air traffic controller", B: "airline steward", C: "artist", D: "bakery assistant",
      E: "bus driver", F: "clothing department manager", G: "community care worker", H: "cook",
      I: "firefighter", K: "mail-order specialist", L: "office assistant", M: "parcel delivery driver",
      N: "professional golfer", P: "teacher", R: "train driver", S: "waiter"
    },
    items: ["S", "I", "G", "E", "N", "D", "P", "F", "R", "K"]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-alcatraz",
    type: "audio",
    title: "Kids on the Rock",
    audio: "audio/kids-on-the-rock.mp3",
    credit: LIS_CREDIT + " Programme: Weekend America © 2008 National Public Radio.",
    instructions: "Listen to this radio programme in four parts from Weekend America and answer all the questions that follow each part, either by writing a few words or by choosing the best alternative A, B, C or D. There will be a pause after each part when you can answer the questions. You may take notes while you listen. You will hear the programme only ONCE so listen carefully. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short2", q: "What had those prisoners done who were transferred to Alcatraz? Mention two things only.", model: ["They had killed a guard", "They had killed another prisoner", "They had tried to escape from other prisons"], parts: [["guard"], ["inmate|prisoner|convict"], ["escap|break out|broke out|run away|ran away"]] },
          { kind: "short", q: "Some famous prisoners spent time on Alcatraz. Mention one person only.", model: "Al Capone / Machine Gun Kelly / Robert Stroud (“The Birdman”)", accept: ["capone", "machine ?gun|kelly", "stroud|bird ?man"] },
          { kind: "mc", q: "What happens to the prisoner in the film when he arrives at Alcatraz?", options: ["His clothes are taken", "His head is shaved", "His clothes are searched", "His picture is taken"], answer: 0 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "What job did Ernie Loggeson’s father have?", model: "He was a prison guard.", accept: ["guard|warden|wardern|prison officer|correctional officer"] },
          { kind: "short", q: "Why did many workers decide to live on the island?", model: "Because of the cheap rent / cheap housing.", accept: ["cheap|low rent|inexpensive|affordable|didn.?t cost much|did not cost much|rent"] },
          { kind: "short", q: "What did Chuck Stucker really enjoy when he was young?", model: "Catching fish (capasone) / fishing.", accept: ["fish|capasone"] },
          { kind: "short", q: "Why does Chuck return to Alcatraz on a regular basis?", model: "He tells tourists stories about family life on the island / his childhood.", accept: ["tell|stor(y|ies)|anecdote|share|guide|show|tour|photo"] },
          { kind: "short", q: "What had Chuck and a friend done which led to an inquiry?", model: "They had set off fireworks.", accept: ["firework|fire work"] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "What did Chuck compare a boat trip to?", model: "A Disney ride / a rollercoaster ride.", accept: ["disney( ?land| ?world)? ride|roller ?coaster"] },
          { kind: "mc", q: "How was the boat used?", options: ["To collect newspapers from the island", "To take students on trips to the island", "To transport children to and from school", "To bring all the mail from San Francisco"], answer: 2 },
          { kind: "mc", q: "What did some people think about Jolene Babiac living on the island?", options: ["She might take after the prisoners", "She would get into trouble with the police", "Her ride to school would be unsafe", "Her parents must have been crazy to take her"], answer: 3 },
          { kind: "short", q: "How did the escaping prisoners trick the guards into thinking that they were in their beds?", model: "They put papier-mâché heads / paper heads in their beds.", accept: ["(paper|papier|fake|newspaper|mache|maché|mâché).{0,25}(head|doll)", "(head|doll)s?.{0,15}(paper|papier|mache|maché|mâché)", "dumm(y|ies)"] },
          { kind: "short2", q: "What was the routine on the island when alarms went off? Mention two things.", model: ["The families had to lock the doors of their houses", "They helped search for the escaped prisoners"], parts: [["lock"], ["search|look(ed|ing)? for|hunt|find|track"]] }
        ]
      },
      {
        title: "Part 4",
        questions: [
          { kind: "mc", q: "How did Jolene and her mother react to the alarm?", options: ["By seeking safety below the ground", "By escaping under the cover of darkness", "By running to the weapon storage area", "By searching for evidence of fighting"], answer: 0 },
          { kind: "short2", q: "What kind of work did the prisoners do? Mention two things.", model: ["They swept the streets", "They picked up the garbage"], parts: [["swe(e)?p|street"], ["garbage|trash|rubbish|litter|waste|bins?\\b"]] },
          { kind: "short", q: "What happened to Ernie’s dad in 1946?", model: "He was taken hostage and shot.", accept: ["hostage", "shot|shoot"] },
          { kind: "mc", q: "How did the children feel about the prisoners being around?", options: ["Excited", "Unafraid", "Insecure", "Scared"], answer: 1 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-thanksgiving",
    type: "audio",
    title: "Thanksgiving",
    audio: "audio/thanksgiving.mp3",
    credit: LIS_CREDIT + " Programme: “Debunking Pilgrim Myths: The First Thanksgiving” by Nathaniel Philbrick, All Things Considered © 2006 National Public Radio.",
    instructions: "You are going to listen to three parts of a programme about the first celebration of Thanksgiving. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions, either by writing a few words or by choosing the best alternative: A, B, C or D. You will hear the programme TWICE, the second time without any pauses. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "Where do most Americans learn about the Pilgrims’ Thanksgiving?", model: "At (elementary) school.", accept: ["school"] },
          { kind: "short2", q: "What is the traditional picture of what food was on the table? Mention two things.", model: ["A (brown) turkey", "Pumpkin pie", "Cranberry sauce"], parts: [["turkey"], ["pumpkin"], ["cranberr"]] },
          { kind: "short", q: "According to this picture, who watched when the Pilgrims ate?", model: "(Some) Indians / Native Americans.", accept: ["indian|native"] },
          { kind: "mc", q: "What does Nathaniel Philbrick say about the first Thanksgiving as he imagined it?", options: ["It seemed inartistic", "It was not well known", "It seemed unrealistic", "It was not religious"], answer: 2 },
          { kind: "short", q: "From where do we have information about the first Thanksgiving?", model: "From a letter written by a pilgrim, Edward Winslow.", accept: ["letter", "winslow", "\\ba pilgrim\\b|one (of the )?pilgrims?"] },
          { kind: "short", q: "What is not mentioned in the Pilgrim’s description, according to Nathaniel Philbrick? Mention one thing.", model: "Turkeys / he doesn’t call it a Thanksgiving.", accept: ["turkey", "thanksgiving"] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "What were the Pilgrims celebrating?", model: "The harvest.", accept: ["harvest", "crop"] },
          { kind: "short", q: "What did some Pilgrims bring back from the fowling trip? (Mention both.)", model: "Ducks and geese.", accept: ["duck.*(goose|geese|gees)|(goose|geese|gees).*duck"] },
          { kind: "short", q: "What did the Indians bring with them?", model: "(Five freshly killed) deer.", accept: ["deer"] },
          { kind: "short", q: "Where was the first Thanksgiving actually held?", model: "Outdoors / outside (in Plymouth).", accept: ["outdoor|outside|open air|in the open|plymouth"] },
          { kind: "short", q: "Why were there fires at this festival?", model: "To cook / grill the deer and birds.", accept: ["cook|grill|barbe(c|q)ue|bbq|roast|prepar|heat|make (the )?food|fry|spit"] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "mc", q: "In what way was the autumn in New England different from that in Britain?", options: ["Trees shed their leaves much earlier", "Everything looked more colourful", "Temperatures often fell below zero", "Rainfalls were much more frequent"], answer: 1 },
          { kind: "mc", q: "When it comes to the Thanksgiving festivities, what does Nathaniel Philbrick prefer?", options: ["Relations", "Facts", "Religion", "Fiction"], answer: 1 },
          { kind: "short", q: "To what specific event does Philbrick compare the Plymouth harvest festival of 1621?", model: "(The) Woodstock (festival).", accept: ["woodstock"] },
          { kind: "mc", q: "How does Philbrick describe the festival of 1621?", options: ["It did not seem to have been planned", "It attracted hostile Indians", "It was less important than the dinner", "It was set up to unite relatives"], answer: 0 }
        ]
      }
    ]
  }
);

// ============================================================
// Second test: Engelska 5, VT 2012 (one recording, split into three files)
// ============================================================
const LIS_CREDIT_12 = "From the course test in English 5, spring 2012 © Skolverket / Göteborgs universitet.";

DATA.exercises.push(

  // ---------------------------------------------------------
  {
    id: "lis1-tourist",
    type: "match",
    title: "Tourist and Travel Information",
    audio: "audio/tourist-information.mp3",
    credit: LIS_CREDIT_12,
    instructions: "You are going to listen to ten short pieces of information. Decide what the information is mainly about. In the pause that follows each piece of information, you can choose the letter that matches each subject. There are more subjects than pieces of information, so you can’t use them all. Each subject should be used only once. You will only hear the information ONCE so listen very carefully. Read through the list of subjects before you press Start – the first speaker starts straight away. The pauses are in the recording.",
    listTitle: "Subjects",
    topics: {
      A: "Amusement Park", B: "Arena Concert", C: "Beach Safety", D: "Bed and Breakfast",
      E: "Budget Sightseeing", F: "Camping Vacancies", G: "Car Rental", H: "Coach Travel",
      I: "Ferry Crossings", K: "Flatshare Offers", L: "Golfing Holiday", M: "International Exchange",
      N: "Public Baths", P: "Rest Areas", R: "Road Accident", S: "Road Works",
      T: "Sports Event", V: "Travel Agencies", X: "Weather Conditions", Y: "Youth Hostels"
    },
    items: ["B", "A", "Y", "D", "E", "C", "S", "M", "I", "F"]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-logistician",
    type: "audio",
    title: "Working as a Logistician",
    audio: "audio/logistician.mp3",
    credit: LIS_CREDIT_12 + " Programme: Life Matters, reproduced by permission of the Australian Broadcasting Corporation and ABC Online © 2009 ABC.",
    instructions: "You are going to listen to three parts of a programme in which Damien Maloney is interviewed about his job as a logistician. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative A, B or C. You will hear the programme only ONCE so listen carefully. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "How long has Damien Maloney been working for Médecins Sans Frontières?", model: "(For about) two years.", accept: ["\\b(two|2)\\b"] },
          { kind: "mc", q: "What was the last job Damien had before applying to Médecins Sans Frontières?", options: ["He was a computer programmer", "He was a medical incident officer", "He was in the construction industry"], answer: 1 },
          { kind: "short2", q: "What practical experiences did Damien already have that were asked for on the website? Give two examples.", model: ["He could build things", "He could put in wiring", "He could do plumbing", "He could do computers"], parts: [["build|construct"], ["wir(e|ing)|electric"], ["plumb"], ["computer"]] },
          { kind: "mc", q: "What does Damien feel is particularly useful in his job?", options: ["Adapting to a harsh climate", "Speaking different languages", "Communicating with people"], answer: 2 },
          { kind: "short", q: "How are the people who live and work at the camp affected by the conditions there?", model: "They are under intense strain / a great deal of pressure.", accept: ["pressure|strain|stress|hard|harsh|tough|difficult"] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "mc", q: "What is part of a normal day for Damien Maloney?", options: ["Providing transportation", "Organising education", "Training mechanics"], answer: 0 },
          { kind: "short2", q: "Apart from the size of the camp – why are cars needed? Give two examples.", model: ["For security / safety reasons", "They are used as ambulances, for sick or wounded people and women in labour"], parts: [["secur|safe|protect|danger"], ["ambulance|sick|wound|injur|labou?r|emergenc|ill\\b|pregnan|birth"]] },
          { kind: "short2", q: "What does Damien do when it comes to security? Give two different examples.", model: ["He has the cars ready", "He gets a helicopter or a plane", "He has emergency plans ready", "He knows where to get people / who to call", "He talks to people and is visible on the block"], parts: [["(cars?|transport\\w*|vehicles?).{0,15}ready|(has|have|keeps?|gets?) (all )?(the )?(cars?|vehicles?|transport)"], ["helicopter|plane"], ["plan|under control|everything ready"], ["where to get|who to call|calls?\\b|phone"], ["talk|inform|visible|on the block|speak"]] },
          { kind: "short", q: "How does he describe the camp area?", model: "It is a desert (surrounded by towns).", accept: ["desert"] },
          { kind: "short2", q: "What examples does Damien use to show that people in the camp “have nothing”? Give two different examples.", model: ["They rely on handouts for food", "They have no shelter – they live under plastic sheets or with relatives", "They live on three to five litres of water a day"], parts: [["handout|little food|not much food|no food|rely on|aid\\b|ration"], ["no shelter|no (house|home)|plastic|sheet|with (friends|relatives|family)|stick"], ["(three|four|five|3|4|5).{0,8}lit|little water|not much water|little to drink|enough (water|to drink)|litre|liter"]] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "How do the refugees know beforehand what to expect at the camp?", model: "Everyone has a cell phone / they have friends and relatives there who have told them.", accept: ["phone|mobile|friend|relative|family|told"] },
          { kind: "short", q: "Why, at the age of 38, is Damien seen as an “old man”?", model: "People in the camp die young / don’t get very old.", accept: ["die young|(don.?t|do not|never) (get|live|become|grow) (that |very |so )?old|short(er)? (life|lives)|life ?span|younger|children|young people|compared"] },
          { kind: "mc", q: "What is said to be unique about the camp?", options: ["It has been in existence the longest", "It has the highest number of children", "It has many more men than women"], answer: 0 },
          { kind: "mc", q: "What does Damien say about his job?", options: ["He thinks it is quite a normal job to do", "He considers it his patriotic duty", "He sometimes feels he is not doing enough"], answer: 2 },
          { kind: "short", q: "What situations make his job worthwhile, according to Damien?", model: "Moments when people say thank you / appreciate what he is doing.", accept: ["thank|grateful|appreciat|kiss"] },
          { kind: "short", q: "What are Damien’s plans for the future?", model: "He wants to keep doing this job until he retires.", accept: ["(continue|keep|go on|stay).{0,25}(this|the|same|his) (job|work)|until (he|i) retire|forever|rest of (his|my) life|(keep|continue) (on )?doing (it|this)|stay (on|with|at|in)|doctors without borders|msf|logistician"] }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-tea",
    type: "audio",
    title: "The Drink That Built an Empire",
    audio: "audio/tea-empire.mp3",
    credit: LIS_CREDIT_12 + " Programme © 2010 National Public Radio.",
    instructions: "You are going to listen to two parts of a programme about the history of tea. After each part there will be a pause to give you time to answer the questions that follow each part. Answer the questions either by writing a few words or by choosing the best alternative A, B, C or D. You will hear the programme TWICE, the second time without any pauses. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "What country dominated the tea industry around 1800?", model: "China.", accept: ["china|chinese"] },
          { kind: "short2", q: "Because of that domination, what could Britain not influence? Mention two things.", model: ["The quality", "The price"], parts: [["quality"], ["price|cost"]] },
          { kind: "short", q: "What did the British plan to build up, in order to solve this problem?", model: "Their own tea industry (in India, a place they could control).", accept: ["tea industry|(own|their) industry|grow(ing)? tea|tea (plantation|garden|production|farm)|produc\\w* tea|india"] },
          { kind: "short2", q: "What useful skills did Robert Fortune have to help Britain? Mention two. (He was a good …)", model: ["plant hunter", "gardener / botanist", "thief", "spy"], parts: [["hunt"], ["garden|botan"], ["thief|steal"], ["spy"]] },
          { kind: "mc", q: "What was Fortune’s speciality?", options: ["Education", "Botany", "Literature", "Medicine"], answer: 1 },
          { kind: "short", q: "Where was Fortune from?", model: "(He was from) Scotland.", accept: ["scot|brit"] },
          { kind: "mc", q: "How did he learn his profession? Through …", options: ["practical experience", "extensive reading", "scientific studies", "careful observation"], answer: 0 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "How long did his first expedition to China take?", model: "(It took) two years.", accept: ["\\b(two|2)\\b"] },
          { kind: "mc", q: "In what way was that an adventurous experience?", options: ["He caught a deadly disease", "He was captured by outlaws", "He almost drowned in a storm", "He had to work undercover"], answer: 3 },
          { kind: "mc", q: "What did the East India Company want Robert Fortune to do?", options: ["Investigate the stock market", "Translate during negotiations", "Search for first-class supplies", "Train students to be gardeners"], answer: 2 },
          { kind: "short", q: "India passed China as a tea producer. What was surprising about the way this happened?", model: "It happened very fast / in a short time.", accept: ["fast|quick|short|rapid|soon|little time"] },
          { kind: "short", q: "As a result, what happened to the tea industry in China?", model: "It has never really come back / recovered.", accept: ["never (really )?(came|come|got) back|never (really )?recover|(not|n.?t) (really )?recover|smaller|shr[iu]nk|declin|lost (its|their)|weaker|never (became|was) (as )?(big|great)"] },
          { kind: "short", q: "Why might Fortune not have felt guilty about his work?", model: "He didn’t think he was stealing – he thought plants belonged to everybody.", accept: ["(not|n.?t|never) (think|thought|see|saw|feel|felt|believe).{0,40}steal|belong\\w* to every|everybody|everyone|all people|(wasn.?t|was not|not) stealing"] }
        ]
      }
    ]
  }
);

// ============================================================
// Third test: Engelska 5, VT 2013 (one recording, split into three files)
// ============================================================
const LIS_CREDIT_13 = "From the course test in English 5, spring 2013 © Skolverket / Göteborgs universitet.";

DATA.exercises.push(

  // ---------------------------------------------------------
  {
    id: "lis1-cities",
    type: "audio",
    title: "Attractive Cities",
    audio: "audio/attractive-cities.mp3",
    credit: LIS_CREDIT_13,
    instructions: "Listen to the following speakers talking about different cities. After each speaker there will be a pause to give you time to answer the questions by choosing the best alternative – A, B or C. You will hear the information only ONCE, so listen carefully.",
    parts: [
      { title: "Edinburgh", questions: [
        { kind: "mc", q: "The speaker from Edinburgh talks about…", options: ["expensive sightseeing", "getting good deals", "family gatherings"], answer: 1 } ] },
      { title: "Liverpool", questions: [
        { kind: "mc", q: "What is said about Liverpool?", options: ["It is best known for pop festivals", "It profits from sporting activities", "Its history has been quite stormy"], answer: 1 } ] },
      { title: "Dublin", questions: [
        { kind: "mc", q: "According to the speaker, Dublin…", options: ["gets less crowded on weekends", "is not big enough for festivals", "weather is not always reliable"], answer: 2 } ] },
      { title: "Manchester", questions: [
        { kind: "mc", q: "From the speaker we learn that Manchester…", options: ["has become a fashion centre", "has two new football stadiums", "has been renovated recently"], answer: 0 } ] },
      { title: "Oxford", questions: [
        { kind: "mc", q: "Oxford…", options: ["has a big motoring industry", "is of great cultural interest", "organises historical trips"], answer: 1 },
        { kind: "mc", q: "What specific amusement does the speaker recommend?", options: ["A high-speed race", "A mystery tour", "A boating trip"], answer: 2 } ] },
      { title: "Brighton", questions: [
        { kind: "mc", q: "What does the speaker really like about Brighton?", options: ["The magnificent shoreline", "The charming antique shops", "The beautiful sandy beaches"], answer: 0 },
        { kind: "mc", q: "Brighton…", options: ["has a lot of green parks", "is an inexpensive place", "is a city of romance"], answer: 2 } ] },
      { title: "Glasgow", questions: [
        { kind: "mc", q: "According to the speaker, Glasgow…", options: ["has many annual celebrations", "has been through some hardships", "has attracted a famous scientist"], answer: 1 },
        { kind: "mc", q: "Glasgow…", options: ["combines the old with the new", "provides daily mystery tours", "offers good weather conditions"], answer: 0 } ] }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-jackson",
    type: "audio",
    title: "Michael Jackson’s Irish Hideaway",
    audio: "audio/jackson-hideaway.mp3",
    credit: LIS_CREDIT_13 + " Programme © Guardian News and Media Ltd 2010, reproduced with permission.",
    instructions: "You are going to listen to four parts of a programme where Paddy Dunning, owner of Grouse Lodge in Ireland, tells the story about when Michael Jackson came to stay there with his children. After each part there will be a pause to give you time to answer the questions that follow each part. Answer the questions either by writing a few words or by choosing the best alternative – A, B, C or D. You will hear the programme TWICE, the second time without any pauses. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "mc", q: "How was Michael Jackson’s stay in Ireland prepared for?", options: ["The place was inspected", "Transport was organised", "A garden was planted", "A teacher was employed"], answer: 0 },
          { kind: "short", q: "How long did it take before Jackson arrived in Ireland?", model: "(It took) two days.", accept: ["\\b(two|2)\\b|couple"] },
          { kind: "short", q: "What did Jackson’s children do when they arrived at Grouse Lodge?", model: "They played with Dunning’s children / the other kids.", accept: ["play"] },
          { kind: "short2", q: "What two things about Ireland particularly interested Jackson?", model: ["(Irish) music", "The history (of the area / Ireland)"], parts: [["music"], ["histor"]] },
          { kind: "mc", q: "How does the owner, Paddy Dunning, describe Jackson? He liked to…", options: ["imitate Elvis Presley", "make people laugh", "surprise people", "take long walks"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "What had the shed been used for before? For …", model: "(For) cows – it was a cowshed.", accept: ["\\bcow"] },
          { kind: "short2", q: "What tells us that Grouse Lodge was a close and safe place for the Jacksons? Give two different examples.", model: ["It was contained / secluded", "There were not many people around looking at them", "There was a garden close by where the kids could play"], parts: [["contain|seclud|closed|private|hidden|isolat|remote"], ["no ?(one|body|people)|not many people|gawk|disturb|stare|no (paparazzi|fans|media|press)"], ["garden|play outside|outside|walk out|(kids|children) (were|are) (all )?(ok|fine|safe)|check on"]] },
          { kind: "mc", q: "What did Jackson think the strange noise was?", options: ["A pair of dogs growling", "A tree being cut down", "A storm building up", "A mythical creature"], answer: 3 },
          { kind: "mc", q: "What is true about the balloons?", options: ["One after the other shifted colour", "They arrived at the appointed time", "The baskets were overcrowded", "They made an impressive appearance"], answer: 3 },
          { kind: "short", q: "How did the group show their excitement about the balloons?", model: "They were running around, waving and shouting.", accept: ["\\brun|\\bran\\b|wav|shout|scream|cheer|yell"] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "mc", q: "How did the song Billie Jean get to be played?", options: ["Jackson started playing the rhythm", "Dunning began singing the lyrics", "A relative introduced the melody", "They all agreed on it beforehand"], answer: 2 },
          { kind: "mc", q: "How did Jackson surprise the Dubliners?", options: ["He was singing in the car", "He came with a famous Beatle", "He drove through a red light", "He joked with them in the street"], answer: 3 },
          { kind: "short", q: "How did people protect Jackson from the media?", model: "They sent the paparazzi in the wrong direction / said he was 30 miles away.", accept: ["\\b(wrong|opposite) (direction|way)|\\bthe other direction|sent (them|the|reporters|paparazzi|media)|miles (off|away)|30 miles|\\blie|\\blied|did ?n.?t (say|tell)|did not (say|tell)|fool|trick|mislead|misled"] },
          { kind: "short", q: "What did Jackson say was unique about his stay in Ireland?", model: "He had never been in a house with no security – he didn’t need security or an entourage.", accept: ["secur|protect|guard|entourage"] }
        ]
      },
      {
        title: "Part 4",
        questions: [
          { kind: "mc", q: "What made the Jackson family move to Coolatore House?", options: ["There was a better restaurant", "The hotel had higher standards", "People were looking for them", "They could take longer walks"], answer: 2 },
          { kind: "short", q: "How did the stay in Ireland improve Jackson’s physical health? Give one example.", model: "He was stronger / fit / eating well.", accept: ["strong|\\bfit|eat(ing)? (well|better|properly)|ate (well|better)|healthier food|gain(ed)? weight"] },
          { kind: "short2", q: "What did Jackson intend to do after his stay in Ireland? Give two examples.", model: ["Start making / recording music", "Meet and interact with musicians", "Return to the world stage / give concerts"], parts: [["music|record|song"], ["musician|artist"], ["stage|concert|tour|perform|come ?back|return"]] }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-doggie",
    type: "audio",
    title: "Monika’s Doggie Rescue",
    audio: "audio/doggie-rescue.mp3",
    credit: LIS_CREDIT_13 + " Programme: Life Matters, reproduced by permission of the Australian Broadcasting Corporation and ABC Online © 2009 ABC.",
    instructions: "You are going to listen to three parts of a programme where Monika Biernacki, the founder of Monika’s Doggie Rescue, talks about the hobby that took over her life. After each part there will be a pause to give you time to answer the questions that follow each part. Answer the questions either by writing a few words or by choosing the best alternative – A, B or C. You will hear the programme only ONCE, so listen carefully. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "mc", q: "When did Monika’s Doggie Rescue start?", options: ["Just under two years ago", "Just over ten years ago", "Just under twenty years ago"], answer: 2 },
          { kind: "mc", q: "What was Monika Biernacki’s reason for setting up her project?", options: ["She was interested in animal rights", "Her assistance was needed", "Her dogs were causing problems"], answer: 1 },
          { kind: "short", q: "At first, how was Monika’s Doggie Rescue financed?", model: "From her own personal funds – she paid for it herself.", accept: ["personal|\\bown\\b|private|herself|she paid|her (money|savings)|pocket"] },
          { kind: "mc", q: "Where does Monika live?", options: ["On the coast", "Near the woods", "In the city centre"], answer: 0 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "mc", q: "What does Monika say about finding a suitable location for the dogs?", options: ["People are not very encouraging", "Buildings must be soundproofed", "Transporting them is a problem"], answer: 0 },
          { kind: "mc", q: "What limits the number of boarding kennels?", options: ["Health concerns", "Official restrictions", "Increasing costs"], answer: 1 },
          { kind: "short", q: "Who owns the property where Monika’s Doggie Rescue is now located?", model: "The state government.", accept: ["state|government"] },
          { kind: "short", q: "Which dogs get to stay two weeks in a council pound?", model: "Microchipped dogs.", accept: ["^(?!.*(n.?t\\b|\\bnot\\b|\\bno\\b|without).{0,12}chip).*(chip|mark)"] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short2", q: "What kinds of dogs does Monika take care of herself? Mention two.", model: ["Blind dogs", "Elderly / old dogs"], parts: [["blind"], ["\\bold|elder|senior|aged"]] },
          { kind: "mc", q: "In the daytime, the dogs at the centre…", options: ["get disciplinary training", "take regular indoor naps", "interact with each other"], answer: 2 },
          { kind: "short", q: "Who puts the meals together at the centre?", model: "The volunteers.", accept: ["volunteer|people (who|that) work|staff|workers|employees"] },
          { kind: "mc", q: "Nowadays, Monika’s Doggie Rescue gets its resources mainly from…", options: ["private companies", "charity organisations", "individual contributions"], answer: 2 },
          { kind: "short", q: "How long do most dogs usually stay at Monika’s Doggie Rescue?", model: "Up to three months – most find homes within a three-month period.", accept: ["\\b(three|3)\\b.{0,3}month"] },
          { kind: "short", q: "Monika gives a reason for continuing her work in the future. What does she say?", model: "She couldn’t leave the dogs (“I couldn’t leave the doggies”).", accept: ["(can.?t|couldn.?t|cannot|could not|not able to|unable to|never) (leave|abandon|give up|stop)|leave the dog"] }
        ]
      }
    ]
  }
);

// ============================================================
// Fourth test: Engelska 5, VT 2014 (one recording, split into three files)
// ============================================================
const LIS_CREDIT_14 = "From the course test in English 5, spring 2014 © Skolverket / Göteborgs universitet.";

DATA.exercises.push(

  // ---------------------------------------------------------
  {
    id: "lis1-youth",
    type: "match",
    title: "Youth Matters",
    audio: "audio/youth-matters.mp3",
    credit: LIS_CREDIT_14,
    instructions: "You are going to listen to ten short pieces of information about youth matters. Decide what the information is mainly about. In the pause that follows each piece of information, you can choose the letter that matches each subject. There are more subjects than pieces of information, so you can’t use them all. Each subject should be used only once. You will only hear the information ONCE so listen very carefully. Read through the list of subjects before you press Start – the first speaker starts straight away. The pauses are in the recording.",
    listTitle: "Subjects",
    topics: {
      A: "Backpacking", B: "Computer-based Tests", C: "Creative Writing", D: "Driving a Car",
      E: "Global Warming", F: "Graffiti Painting", G: "Interview Technique", H: "Modern Technology",
      I: "Moving Out", K: "Nightclubbing", L: "Protective Parents", M: "Protest Art",
      N: "Role Models", P: "Saving Money", R: "School Outdoors", S: "Virtual Learning",
      T: "Volunteering", V: "Working Life"
    },
    items: ["R", "D", "M", "I", "V", "T", "B", "P", "S", "N"]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-sanfrancisco",
    type: "audio",
    title: "San Francisco",
    audio: "audio/san-francisco.mp3",
    credit: LIS_CREDIT_14,
    instructions: "You are going to listen to four parts of a programme about San Francisco. There will be a pause after each part when you can answer the questions. Answer the questions either by writing a few words or by choosing the best alternative – A, B, C or D. You will hear the programme TWICE, the second time without any pauses. You can make notes while listening. At the end you will have one minute to check all your answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "short", q: "How many Californian cities are bigger than San Francisco?", model: "Three.", accept: ["\\b(three|3)\\b"] },
          { kind: "mc", q: "San Francisco…", options: ["looks like an east coast city", "is divided into two districts", "has been named after a song", "is situated on different heights"], answer: 3 },
          { kind: "mc", q: "The “painted ladies” are…", options: ["decorated cable cars", "historical monuments", "eye-catching buildings", "spectacular bridges"], answer: 2 },
          { kind: "short2", q: "What two kinds of stage performances can be seen in San Francisco?", model: ["Theatre", "Ballet"], parts: [["theat"], ["ballet"]] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "mc", q: "What does the speaker say about the climate?", options: ["Winters are getting warmer", "A famous writer praised it", "Summers can be fairly chilly", "Locals enjoy the winter sports"], answer: 2 },
          { kind: "short", q: "What is unique about Chinatown?", model: "It is the largest Asian community / Chinatown outside Asia.", accept: ["outside (of )?asia"] },
          { kind: "mc", q: "What is said about Lombard Street?", options: ["There is a lot of crime", "It has many turns", "There are decorations", "It is extremely long"], answer: 1 },
          { kind: "mc", q: "People go to Haight-Ashbury to…", options: ["re-live a certain period", "tour a famous prison", "find vintage clothes", "visit a summer festival"], answer: 0 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "mc", q: "What makes the street cars popular with tourists?", options: ["The roller coaster feeling downhill", "You can get on and off anywhere", "Most are open-air double-deckers", "There are 30 guided tours per day"], answer: 1 },
          { kind: "short", q: "What power was used to pull the old street cars?", model: "Horses.", accept: ["horse"] },
          { kind: "short", q: "Mr. Halladie planned to put the moving cables out of sight. Where?", model: "Below the ground / underground, in a trench.", accept: ["under ?ground|below (the )?ground|in (the |a )?ground|trench|bur(y|ied)"] },
          { kind: "short", q: "Why did the operator get off the test car?", model: "He got scared / he saw that the hill was steep.", accept: ["scare|afraid|frighten|fear|steep|terrified|nervous"] }
        ]
      },
      {
        title: "Part 4",
        questions: [
          { kind: "mc", q: "What is said about the cables they use? The cables…", options: ["often need to be replaced", "make a humming noise", "cause problems for cars", "run mainly in the centre"], answer: 1 },
          { kind: "short", q: "What is the power from the little generator used for?", model: "It runs their headlights / lamps.", accept: ["light|lamp|bulb"] },
          { kind: "mc", q: "The gripman releases the cable in order to…", options: ["slow down", "let cars pass", "speed up", "change gear"], answer: 0 },
          { kind: "short", q: "Which other American cities used to have cable car systems? Name two.", model: "Two of: Los Angeles, Chicago, Washington D.C.", accept: ["(los angeles|\\bla\\b|l a\\b)[\\s\\S]*(chicago|washington|\\bdc\\b|d c\\b)", "chicago[\\s\\S]*(los angeles|\\bla\\b|l a\\b|washington|\\bdc\\b|d c\\b)", "(washington|\\bdc\\b|d c\\b)[\\s\\S]*(los angeles|\\bla\\b|l a\\b|chicago)"] },
          { kind: "mc", q: "San Francisco has to keep the cable cars in the future because…", options: ["they are popular with tourists", "passengers enjoy the slow pace", "it has been officially decided", "the city has invested in them"], answer: 2 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-fixthings",
    type: "audio",
    title: "Fix Things and Make Them Last",
    audio: "audio/fix-things.mp3",
    credit: LIS_CREDIT_14,
    instructions: "You are going to listen to three parts of a programme from Australia in which Ali Benton talks to her father Scott about repairing things. After each part there will be a pause to give you time to answer the questions that follow each part. Answer all the questions either by writing a few words or by choosing the best alternative – A, B, C or D. You will hear the programme only ONCE so listen carefully. You can make notes while listening. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "mc", q: "Why did Scott Benton give his daughter a screwdriver kit?", options: ["She was having a birthday party", "She had moved to a new place", "She was building a chicken shed", "She needed to carry out repairs"], answer: 1 },
          { kind: "short", q: "What did Ali realise after receiving the present?", model: "How useless she was around the house / how handy her father was.", accept: ["useless", "(handy|good|skilled|clever|capable).{0,25}(father|dad)", "(father|dad).{0,25}(handy|good|skilled|clever|capable)"] },
          { kind: "mc", q: "How did Mr. Benton’s wife react to his working on the roof?", options: ["She said he was not competent enough", "She felt he had the wrong priorities", "She suggested he was not fit enough", "She thought the job was unnecessary"], answer: 2 },
          { kind: "short2", q: "What other kinds of fixing jobs has Mr. Benton done himself? Mention two.", model: ["Brick-laying", "Carpentry", "Electrical jobs"], parts: [["brick"], ["carpent|wood ?work"], ["electric|wiring"]] }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "What sentimental reason made Mr. Benton build his own chicken shed?", model: "He used to do it as a child / he grew up on his father’s farm.", accept: ["child|\\bkid|young|\\bboy|grew up|growing up|farm|(his )?(father|dad)"] },
          { kind: "mc", q: "In what way is fixing things different today, according to Mr. Benton?", options: ["Most jobs take much more time", "Technology is more advanced", "Young people are more competent", "Workers are more professional"], answer: 1 },
          { kind: "short", q: "When first married, where did Mr. Benton find help to fix things?", model: "In a (handyman) book – Reader’s Digest.", accept: ["book|reader.?s digest|manual"] },
          { kind: "mc", q: "Ali doesn’t know how to fix things. What reason does Mr. Benton give for this?", options: ["Times are different now", "His way of bringing her up", "Her growing up in town", "There was no need to learn"], answer: 0 },
          { kind: "short2", q: "Mention two things that Mr. Benton used to fix with his dad.", model: ["Tractors", "Milking machines", "Ploughs", "The chicken shed", "The dairy"], parts: [["tractor"], ["milking"], ["plough|plow"], ["chook|chicken"], ["dairy"]] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short2", q: "What does Mr. Benton think everyone should be able to fix in the house? Mention two things.", model: ["Change light bulbs", "Put up shelves"], parts: [["light|bulb|lamp"], ["shel(f|ves)"]] },
          { kind: "mc", q: "As a follow-up, what will tomorrow’s programme focus on?", options: ["Economic problems", "High-tech society", "Living standards", "Practical know-how"], answer: 3 },
          { kind: "short", q: "Why might people start repairing things again, according to the presenter? Give one reason.", model: "The recession – it’s cheaper / the environment / to keep the know-how.", accept: ["recession|econom|cheap|save money|money|environment|know.?how|skill"] },
          { kind: "short", q: "What other, possibly old-fashioned, skill is the final e-mail about?", model: "Map reading.", accept: ["map"] }
        ]
      }
    ]
  }
);

// ============================================================
// Fifth test: Engelska 5, VT 2015 (Attractive Cities was reused from 2013,
// so only the two new tasks are included here)
// ============================================================
const LIS_CREDIT_15 = "From the course test in English 5, spring 2015 © Skolverket / Göteborgs universitet.";

DATA.exercises.push(

  // ---------------------------------------------------------
  {
    id: "lis1-canadians",
    type: "audio",
    title: "Two Famous Canadians",
    audio: "audio/famous-canadians.mp3",
    credit: LIS_CREDIT_15,
    instructions: "You are going to listen to four parts of an interview with Carolyn Cook, a museum curator in Canada. She talks about an exhibition called Double Take focusing on famous Canadians. Answer all the questions that follow each part either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the programme. There will be a pause after each part when you can answer the questions. You will hear the programme TWICE, the second time without any pauses. At the end you will have one minute to check all the answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "mc", q: "Above all, the exhibition Double Take wants to show that people are…", options: ["connected", "complicated", "imaginative", "independent"], answer: 1 },
          { kind: "short", q: "People’s views about others depend on different factors. Give one example.", model: "Time / the community, where people come from / who is looking.", accept: ["\\btime", "communit", "where (they|people|you|someone|we) (come|live|are)", "who (is|.?s) looking|who looks"] },
          { kind: "short", q: "What do many people already know about Joni Mitchell as a musician?", model: "That she is a folk singer.", accept: ["folk|singer|sing"] },
          { kind: "short", q: "What was Mitchell very interested in, besides music?", model: "Art / painting.", accept: ["\\bart\\b|paint|drawing"] },
          { kind: "mc", q: "According to Carolyn Cook, Mitchell’s fame comes from…", options: ["music festivals", "spectacular shows", "creative paintings", "popular hits"], answer: 3 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "short", q: "What effect did a disease have on Mitchell?", model: "Her (left) arm became weak – she lost strength in her arm.", accept: ["(weak|strength|strong|power).{0,30}\\barm", "\\barm.{0,30}(weak|strength|strong|power)"] },
          { kind: "mc", q: "To be able to play the guitar, she…", options: ["had to invent a different technique", "held the guitar the other way around", "had to avoid complicated lyrics", "used a specially designed guitar"], answer: 0 },
          { kind: "mc", q: "What is said about Mitchell’s career?", options: ["She played traditional folk music", "Her music was often controversial", "Her music combined different genres", "She produced her own albums"], answer: 2 },
          { kind: "short", q: "What advice did Georgia O’Keeffe give her?", model: "That she had to choose between art and music – she couldn’t do both.", accept: ["choose|choice|decide|decision|pick", "(can.?t|couldn.?t|cannot|could not|not) (do|be) both", "artist or (a )?(musician|singer)|(musician|singer) or (an )?(artist|painter)"] },
          { kind: "mc", q: "How did Mitchell react to O’Keeffe’s advice? She…", options: ["found it disrespectful", "thought it was worth trying", "was enthusiastic about it", "ignored it completely"], answer: 3 }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "mc", q: "Why does Carolyn Cook choose to retell the next story about a famous Canadian? She thinks it is mostly…", options: ["sentimental", "exciting", "romantic", "uplifting"], answer: 3 },
          { kind: "short2", q: "Gilles Villeneuve died in a car crash. When and in what competition? (He died … years ago in the … Grand Prix.)", labels: ["How many years ago?", "Which Grand Prix?"], model: ["30 years ago", "the Belgian Grand Prix"], parts: [["\\b30\\b|thirty"], ["belgi"]] },
          { kind: "short", q: "As a young mechanic, how did Villeneuve get his tools?", model: "He stole them.", accept: ["stole|steal|borrow"] },
          { kind: "mc", q: "What is said about Villeneuve after his breakthrough?", options: ["He started his own business", "He became world champion", "He returned what he owed", "He had a difficult career"], answer: 2 },
          { kind: "mc", q: "The newspaper column with his name…", options: ["was written mainly by himself", "was a way to promote a firm", "made him a media celebrity", "earned him a lot of money"], answer: 1 }
        ]
      },
      {
        title: "Part 4",
        questions: [
          { kind: "short", q: "What kind of advertising did Villeneuve have on his helmet? Give one example.", model: "Cigarette / brewery / alcohol companies.", accept: ["cigarette|tobacco|brewer|beer|alcohol|smok"] },
          { kind: "short2", q: "What is said about his personal habits? Give two examples.", model: ["He never drank", "He never smoked"], parts: [["drink|drank|alcohol|sober"], ["smok"]] },
          { kind: "mc", q: "Cook says that Villeneuve was both…", options: ["forceful and honourable", "humorous and loyal", "brave and handsome", "forgiving and honest"], answer: 0 },
          { kind: "mc", q: "The radio host, Angèle Alain, explains that this programme is part of a series about…", options: ["historic landmarks", "literary role-models", "cultural heritage", "social relationships"], answer: 2 }
        ]
      }
    ]
  },

  // ---------------------------------------------------------
  {
    id: "lis1-gaming",
    type: "audio",
    title: "A Gaming Revolution",
    audio: "audio/gaming-revolution.mp3",
    credit: LIS_CREDIT_15,
    instructions: "You are going to listen to three parts of an interview with Nolan Bushnell, the creator of Pong, a video game which started a gaming revolution in the early 1970s. There will be a pause after each part when you can answer the questions. Answer all the questions either by writing a few words or by choosing the best alternative – A, B or C. Base your answers on the information in the programme. You will hear the programme only ONCE, so listen carefully. You can make notes while listening. At the end you will have one minute to check all your answers.",
    parts: [
      {
        title: "Part 1",
        questions: [
          { kind: "pair", q: "In what year and in which state was the video game Pong created by Nolan Bushnell?", labels: ["In what year?", "In which state?"], model: ["1972", "California"], parts: [["1972|\\b72\\b"], ["californ|\\bcal\\b"]] },
          { kind: "mc", q: "In the beginning, Pong was…", options: ["meant for education", "like other video games", "used for physical exercise"], answer: 0 },
          { kind: "short", q: "What type of video game was Bushnell’s company supposed to build for Bally Manufacturing?", model: "A driving / car game.", accept: ["driv|\\bcars?\\b|racing|race"] },
          { kind: "mc", q: "Bushnell’s company had a contract with Bally, but decided to…", options: ["say no to their offer", "produce it on their own", "avoid credit card payments"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        questions: [
          { kind: "mc", q: "What is said about the Pong game? It was…", options: ["making up to 20 dollars per day", "attractive because you used coins", "earning more than similar games"], answer: 2 },
          { kind: "short", q: "What change in Pong started a revolution?", model: "A home version – it could be played at home on a TV.", accept: ["home|\\btv\\b|television"] },
          { kind: "mc", q: "What reason does Bushnell give for Pong’s success?", options: ["Women played more than before", "It was difficult to stop playing", "Men liked the physical challenge"], answer: 1 },
          { kind: "short2", q: "In Bushnell’s company, they were young and inexperienced. What other things made it difficult for them to produce enough Pong games? Give two examples.", model: ["They had no factory", "They had no process", "They had no systems", "They had more orders than they could fulfil"], parts: [["factor(y|ies)"], ["process"], ["system"], ["order"]] }
        ]
      },
      {
        title: "Part 3",
        questions: [
          { kind: "short", q: "Where did Nolan Bushnell’s company, Atari, move to?", model: "To a converted roller-skating rink.", accept: ["rink|skat"] },
          { kind: "mc", q: "When Bushnell was coming to work one day, he realised that…", options: ["workers paid for their cars", "the game gave people jobs", "production costs were high"], answer: 1 },
          { kind: "short", q: "Bushnell was a role model for people like Steve Jobs because he showed that…", model: "you can be young (in your 20s) and still be successful / start a big company.", accept: ["(young|20s|twenties).{0,50}(success|ceo|compan|business|make it|great|rich|big|start)", "(success|ceo|compan|business|make it|great things|rich).{0,50}(young|20s|twenties)"] },
          { kind: "mc", q: "At first, Bushnell’s mother…", options: ["worried a lot about him", "advised him to give up", "told him to get another job"], answer: 0 },
          { kind: "mc", q: "What is said about Bushnell?", options: ["He became world famous", "He was good at video games", "He helped start an industry"], answer: 2 },
          { kind: "short", q: "What was said to have made it difficult to play Pong in the early days?", model: "There was a shortage of coins / quarters.", accept: ["coin|quarter"] }
        ]
      }
    ]
  }
);
