// ============================================================
// National Test Practice – English 2 – LONGER TEXTS
// Question kinds: "mc", "short", "short2" (two answers, 2 points),
// "pair" (two lines, 1 point, both needed)
// ============================================================

const LONG_INSTR = "Answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on the information in the text.";

DATA.exercises.push(

  {
    id: "long-emigrants",
    type: "long",
    title: "Leaving Sweden (two texts)",
    instructions: "Read the following two texts about Swedish emigration to America. " + LONG_INSTR,
    parts: [
      {
        title: "Text 1 – Letters from Minnesota",
        intro: "An American writer discovers the letters of her great-great-grandmother, who left Sweden in 1888.",
        text: [
          "My great-great-grandmother, Karolina Persdotter, left Sweden in the spring of 1888 with two children, a wooden trunk and a ticket her husband had sent her from America. That much I had always known. In our family she was a kind of legend – the brave farmer’s wife who crossed an ocean on her own – but nobody seemed to know much more about her than that. Her name appeared in the family Bible, and there was a single photograph of her, stern and unsmiling in a black dress, which hung in my grandmother’s hallway and frightened me as a child.",
          "Then, three years ago, my aunt died and left me a cardboard box labelled “old papers”. Inside, tied with a faded ribbon, were forty-three letters written in Swedish. Most were from Karolina to her sister Johanna, who had stayed behind in Småland. After Johanna’s death, somebody had sent the letters back across the Atlantic, and they had lain in a box in Minnesota ever since.",
          "I do not speak Swedish, so I paid a translator in Stockholm to help me. As her translations arrived, one letter at a time, the stern woman in the photograph slowly disappeared. In her place came someone funny, impatient and often deeply homesick. In her first letter, written a week after her arrival, she complains that the Americans “eat bread as soft as cake and talk as if they are always in a hurry”. In another she describes her first winter on the prairie, when the snow reached the windows and she did not see another woman for three months. “Sometimes I talk to the cow,” she writes, “because she at least does not answer back in English.”",
          "The letters also explained something that had always puzzled me: why Karolina, who according to family legend “never looked back”, had insisted on being buried with a handful of soil in her coffin. In a letter from 1901, she asks Johanna to send her “a little earth from the field behind the church, so that I may lie in Swedish ground after all”. Johanna, it seems, did as she was asked.",
          "Reading the letters changed the way I thought about my family’s story. We had always told it as a tale of courage and success – and it was that. But it was also a story of loss. Karolina never saw her sister again. Her mother died while she was crossing the Atlantic, and she only learnt the news two months later. For every proud photograph of a new farmhouse, there was a letter full of longing for a place she could never return to.",
          "Last summer I travelled to Småland for the first time. With the help of a local historian I found the church, and behind it, still a field, the place Karolina had written about. I stood there for a long time. Then, feeling slightly foolish, I filled a small jar with soil and took it home to Minnesota."
        ],
        questions: [
          { kind: "mc", q: "What did the family know about Karolina before the letters were found?", options: ["Very little apart from the basic facts of her journey", "A great deal about her life in Sweden", "Only the name of her husband", "That she had written many letters"], answer: 0 },
          { kind: "short", q: "How did the writer feel about the photograph of Karolina as a child?", model: "It frightened her.", accept: ["frighten|scar|afraid|fear|creepy"] },
          { kind: "short", q: "How had the letters ended up in Minnesota?", model: "Someone sent them back from Sweden after Johanna died.", accept: ["sent (them )?back|returned|came back|were sent", "johanna.*(die|death|dead)|after.*death|sister died"] },
          { kind: "mc", q: "What effect did the letters have on the writer’s picture of Karolina?", options: ["They confirmed the family’s view of her", "They revealed a more human side of her", "They made her seem even more distant", "They showed that she was mainly interested in farming"], answer: 1 },
          { kind: "pair", q: "What did Karolina find strange and difficult in America?", labels: ["Something she found strange:", "Something she found difficult:"], model: ["The soft bread / the Americans always being in a hurry", "The long winter on the prairie / loneliness"], parts: [["bread|hurry|soft|fast|talk|cake"], ["winter|snow|lonel|alone|no (other )?wom|homesick|isolat|cow"]] },
          { kind: "mc", q: "What does the remark about the cow show?", options: ["She preferred animals to people", "She was lonely but had kept her sense of humour", "She had not learnt any English", "She was unhappy with her husband"], answer: 1 },
          { kind: "short", q: "Why did Karolina want soil from Sweden?", model: "So that she could be buried in Swedish ground.", accept: ["buried|bury|grave|coffin|lie in", "swedish (ground|soil|earth)|home|sweden"] },
          { kind: "mc", q: "How did the writer’s view of the family story change?", options: ["She realised it was mostly invented", "She saw it as a story of both success and loss", "She found it less exciting than before", "She realised it was mainly about Johanna"], answer: 1 },
          { kind: "short", q: "When did Karolina find out that her mother had died?", model: "Two months later, after she had arrived in America.", accept: ["two months|2 months|later|after (she|arriving|her arrival)|letter"] },
          { kind: "mc", q: "Why did the writer feel “slightly foolish” in Småland?", options: ["She had got lost on the way", "She was doing something sentimental, just like her ancestor", "She had forgotten to bring a jar", "The historian laughed at her"], answer: 1 }
        ]
      },
      {
        title: "Text 2 – Swedish Emigration to America",
        text: [
          "Between 1850 and 1930, around 1.3 million Swedes – roughly a fifth of the population – left their country for North America. Only Ireland and Norway lost a larger share of their populations to emigration during the same period.",
          "Causes. The main causes were economic. Sweden’s population grew rapidly during the 19th century, while most people still made their living from farming. Farms were divided into smaller and smaller plots, and many young people had no chance of getting land of their own. A series of disastrous harvests in the late 1860s led to famine in parts of the country, and in the years that followed, more than 100,000 people left. At the same time, the United States was offering land almost for free: under the Homestead Act of 1862, anyone who farmed a plot of 160 acres for five years could claim it as their own.",
          "Religion and politics also played a part. Some emigrants belonged to religious groups that were not tolerated by the Swedish state church, and others wished to escape military service or a society in which social class largely decided a person’s future.",
          "Letters and tickets. Once emigration had begun, it fed itself. Emigrants wrote home describing the opportunities in America – sometimes truthfully, sometimes with a good deal of exaggeration – and often sent prepaid tickets to relatives and friends. In some periods, around half of all Swedish emigrants are thought to have travelled on tickets paid for by someone already in America.",
          "Where they settled. Most Swedish emigrants settled in the Midwest, especially in Minnesota, Illinois and Wisconsin, where the climate and landscape reminded them of home. By the early 20th century, Chicago had so many Swedish residents that it was sometimes called the second-largest Swedish city in the world, after Stockholm.",
          "Legacy. Emigration slowed down in the 1920s as Sweden became industrialised and the United States introduced strict limits on immigration. Today, around four million Americans claim Swedish ancestry. In Sweden, the story of emigration is perhaps best known through Vilhelm Moberg’s series of novels about the farmer Karl Oskar and his wife Kristina, who leave Småland for Minnesota in the middle of the 19th century."
        ],
        questions: [
          { kind: "mc", q: "What is said about Swedish emigration compared with other countries?", options: ["Sweden lost a bigger share of its people than any other country", "Only two countries lost a larger share of their population", "Most emigrants to America came from Sweden", "More people left Norway than Sweden in total"], answer: 1 },
          { kind: "short", q: "Why did many young Swedes have no land of their own?", model: "The population grew and farms were divided into smaller and smaller plots.", accept: ["divided|split|smaller", "population|too many people|grew|growing"] },
          { kind: "short", q: "What made America attractive to people who wanted to farm?", model: "The Homestead Act – land was almost free if you farmed it for five years.", accept: ["free|almost free|cheap|for nothing", "homestead", "160"] },
          { kind: "short", q: "Apart from economic reasons, give one other reason why people emigrated.", model: "Religious freedom / to avoid military service / to escape the class society.", accept: ["relig|church|faith", "military|army|service", "class|social"] },
          { kind: "mc", q: "What is meant by “it fed itself”?", options: ["Emigrants grew their own food on the journey", "Earlier emigrants encouraged and paid for others to follow", "The government paid for the tickets", "Shipping companies lowered their prices"], answer: 1 },
          { kind: "short", q: "Why did many Swedes settle in the Midwest?", model: "The climate and landscape reminded them of home.", accept: ["climate|weather|landscape|nature|similar|remind|like sweden|home"] },
          { kind: "mc", q: "After reading the whole text, how could the style of Text 2 be described?", options: ["Personal", "Persuasive", "Factual", "Humorous"], answer: 2 }
        ]
      },
      {
        title: "After reading both texts",
        text: [],
        questions: [
          { kind: "short", q: "Karolina travelled on a ticket her husband had sent from America. Which development described in Text 2 does this illustrate?", model: "Prepaid tickets sent by emigrants who were already in America.", accept: ["ticket|prepaid|paid for|sent"] },
          { kind: "pair", q: "How do the two texts differ in the way they describe emigration?", labels: ["Text 1 describes …", "Text 2 describes …"], model: ["one person’s feelings and experiences", "the facts, numbers and causes in general"], parts: [["person|personal|feeling|one (woman|family)|individual|experience|emotion|private|own"], ["fact|number|statistic|cause|general|history|histori|whole|overall|many people"]] }
        ]
      }
    ]
  },

  {
    id: "long-review",
    type: "long",
    title: "Book Review: The Lighthouse at Vik",
    instructions: "Read the following review. Answer the questions that follow, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on the information in the text.",
    parts: [
      {
        title: "The Lighthouse at Vik by Elin Marsh",
        text: [
          "Elin Marsh’s first novel, The Quiet Year, was praised for its delicate portrait of a family in grief and became an unexpected bestseller. Her second, The Lighthouse at Vik, is more ambitious and – for the most part – even better.",
          "The novel opens in 1962, when eighteen-year-old Ingrid, “having failed her exams in a manner so spectacular that her father did not speak to her for a week”, is sent to spend the summer with her uncle, the keeper of a remote lighthouse on the Norwegian coast. Ingrid is restless, sharp-tongued and convinced that real life is happening somewhere else; her uncle Halvard is a man of few words who has lived alone for twenty years and seems to want nothing more than routine. Their slow, prickly friendship is the heart of the book.",
          "The arrival of a young English ornithologist, who rents the keeper’s spare room to study the seabirds, upsets this fragile balance. Ingrid is fascinated by him; Halvard distrusts him from the start, for reasons that only become clear in the novel’s final chapters.",
          "Marsh moves skilfully between Ingrid’s summer and a second story, set in the present day, in which Ingrid, now an old woman, returns to the abandoned lighthouse for the last time. The switches between the two timelines are handled with great care, and the gradual revelation of what really happened that summer keeps the reader turning the pages.",
          "What makes the novel special, though, is the setting. Marsh’s descriptions of the sea – grey and gentle one day, violent the next – of the endless light of the northern summer and the constant cries of the birds are so vivid that one can almost taste the salt. If the book has a weakness, it is that the ornithologist himself never quite comes to life; he remains more of a plot device than a person. But this is a small complaint about a novel that is, above all, a moving study of loneliness and of the unexpected ways in which people can rescue one another."
        ],
        questions: [
          { kind: "mc", q: "What is true of The Lighthouse at Vik?", options: ["It is Marsh’s first novel", "The reviewer prefers Marsh’s first novel", "The reviewer has a largely positive attitude", "It has sold poorly"], answer: 2 },
          { kind: "short", q: "Why was Ingrid sent to the lighthouse?", model: "Because she had failed her exams.", accept: ["fail|exam"] },
          { kind: "short", q: "In what way are Ingrid and her uncle different?", model: "Ingrid is restless and sharp-tongued, while Halvard is quiet and likes routine.", accept: ["restless|sharp|talk|impatient|excitement|somewhere else", "quiet|few words|routine|alone|silent|calm"] },
          { kind: "mc", q: "What can be said about the ornithologist?", options: ["He becomes Halvard’s closest friend", "He disturbs the relationship between Ingrid and Halvard", "He tells the story of the novel", "He owns the lighthouse"], answer: 1 },
          { kind: "short", q: "What word or phrase in the review tells us that the relationship between Ingrid and Halvard is the most important part of the book?", model: "“the heart of the book”", accept: ["heart"] },
          { kind: "short", q: "What keeps the reader interested, according to the reviewer?", model: "The gradual revelation of what really happened that summer, told in two timelines.", accept: ["revelat|reveal|secret|what (really )?happened|mystery", "timeline|two stories|switch|present day"] },
          { kind: "short", q: "What, according to the reviewer, is the novel’s weakness?", model: "The ornithologist is not a convincing character – he is more of a plot device than a person.", accept: ["ornithologist|englishman|english man|bird", "plot device|not (real|believable|convinc|alive)|flat|come to life|comes to life"] },
          { kind: "mc", q: "What, according to the reviewer, is the novel mainly about?", options: ["Love and betrayal", "Protecting the environment", "Loneliness and how people can help each other", "Conflicts within a family"], answer: 2 }
        ]
      }
    ]
  },

  {
    id: "long-antarctica",
    type: "long",
    title: "Winter at the End of the World",
    instructions: "Read the following text about a doctor who spent a winter in Antarctica. " + LONG_INSTR,
    parts: [
      {
        title: "Part 1",
        text: [
          "When the last plane left at the end of February, Dr Sarah Lindqvist watched it disappear over the ice and realised that, for the next eight months, the twenty-three people around her would be the only humans she would see. “That was the moment it became real,” she says. “Until then it had felt like an adventure. Suddenly it felt like a responsibility.”",
          "Lindqvist, a 34-year-old doctor from Gothenburg, spent last winter as the medical officer at a research station in Antarctica. During the long polar winter, aircraft cannot land: it is too dark, too cold and the weather is too unpredictable. Anyone who falls seriously ill must be treated on the spot, by whoever happens to be there. “I was the hospital,” she says simply. “Doctor, dentist, nurse, sometimes psychologist. I did a two-week course in dentistry before I left. I had never imagined that I would one day fill a glaciologist’s tooth by the light of a head torch.”",
          "The station’s other residents were mostly scientists and technicians: meteorologists measuring the atmosphere, engineers keeping the generators running, a chef, and a small team studying the ice beneath the station. For four months of the year the sun did not rise at all. Temperatures outside fell below minus 70 degrees – cold enough to freeze exposed skin in less than a minute.",
          "The physical challenges, Lindqvist says, were easier to deal with than the psychological ones. “You know exactly how to protect yourself from the cold. It’s much harder to protect yourself from each other.” Small irritations – the way someone ate their breakfast, a song played too often in the gym – could grow out of all proportion when there was nowhere to escape. Several times she found herself acting as a referee in arguments that, in any other setting, would have been forgotten in an hour."
        ],
        questions: [
          { kind: "mc", q: "What did Lindqvist realise when the last plane left?", options: ["That the trip would be a great adventure", "That she was now responsible for the people around her", "That she had forgotten important equipment", "That she would be the only woman at the station"], answer: 1 },
          { kind: "short", q: "Why can planes not land during the winter? Give one reason.", model: "It is too dark / too cold / the weather is too unpredictable.", accept: ["dark", "cold", "weather|storm|unpredictable"] },
          { kind: "mc", q: "What does Lindqvist mean by “I was the hospital”?", options: ["She worked in the station’s hospital building", "She alone had to deal with all medical problems", "She was ill for most of the winter", "She built a hospital at the station"], answer: 1 },
          { kind: "short", q: "What unusual task did she have to carry out?", model: "She had to fill a tooth – work as a dentist.", accept: ["tooth|teeth|dentist|filling"] },
          { kind: "short", q: "How cold could it get outside?", model: "Below minus 70 degrees – cold enough to freeze skin in less than a minute.", accept: ["70|seventy", "freeze|frozen"] },
          { kind: "mc", q: "What does Lindqvist mean by “It’s much harder to protect yourself from each other”?", options: ["Some of the residents were dangerous", "Living so close together caused tension", "Nobody wanted to share a room", "People did not trust the doctor"], answer: 1 },
          { kind: "short", q: "Give one example of a small irritation that could become a big problem.", model: "The way someone ate their breakfast / a song played too often in the gym.", accept: ["breakfast|ate|eating|eat", "song|music|gym"] }
        ]
      },
      {
        title: "Part 2",
        text: [
          "To keep spirits up, the station followed a strict routine. Everyone ate dinner together at seven, Saturdays were film nights, and the middle of winter – 21 June, the darkest day – was celebrated with an elaborate dinner and an exchange of handmade gifts. “People underestimate how important traditions are,” she says. “When every day looks the same outside, you need something to mark the passing of time.”",
          "Lindqvist also discovered things about herself. At home, she admits, she had always been impatient, always rushing between shifts and appointments. “In Antarctica you cannot rush anything. If there’s a storm, you wait. If the part you need for the generator is in Australia, you wait until spring. At first that drove me crazy. Later it became a kind of freedom.”",
          "The return of the sun in August was, she says, one of the most emotional moments of her life. The whole station gathered outside, wrapped in layers of clothing, to watch a thin line of orange appear on the horizon for just a few minutes. “People were crying,” she says. “Tough engineers who had spent thirty years on oil platforms, crying at a sunrise.”",
          "She has been home for six months now, and getting used to normal life again has not been as easy as she expected. Supermarkets feel overwhelming, and she finds the constant noise of the city exhausting. Would she go back? She laughs. “Ask me again in a year. But probably, yes.”"
        ],
        questions: [
          { kind: "short", q: "Why were traditions so important at the station?", model: "When every day looked the same, they helped to mark the passing of time.", accept: ["time|days? (look|looked|seem)|same|mark|pass|spirits|mood"] },
          { kind: "short", q: "Give one example of a tradition at the station.", model: "Dinner together at seven / film nights on Saturdays / a big dinner and gifts in midwinter.", accept: ["dinner|seven|\\b7\\b", "film|movie|saturday", "midwinter|june|gift|present|darkest"] },
          { kind: "pair", q: "How did Lindqvist change during her time in Antarctica?", labels: ["Before, she was …", "In Antarctica she learnt …"], model: ["impatient – always rushing", "to wait and accept that things take time, which felt like freedom"], parts: [["impatien|rush|stress|hurry|busy"], ["wait|patien|slow|accept|freedom|calm|relax|time"]] },
          { kind: "mc", q: "What does the description of the engineers crying show?", options: ["The engineers were exhausted", "The return of the sun was deeply moving for everyone", "The engineers disliked the cold", "Many people wanted to go home"], answer: 1 },
          { kind: "short", q: "What has she found difficult since returning home?", model: "Supermarkets feel overwhelming and the city noise is exhausting.", accept: ["supermarket|shop", "noise|loud|city"] },
          { kind: "mc", q: "What is her attitude to going back?", options: ["She would never go back", "She has already booked her next trip", "She would probably like to return", "She has not thought about it"], answer: 2 }
        ]
      }
    ]
  },

  {
    id: "long-scared",
    type: "long",
    title: "Why Do We Enjoy Being Scared?",
    instructions: "Read the following text. " + LONG_INSTR,
    parts: [
      {
        title: "Part 1",
        text: [
          "Every autumn, millions of people pay good money to be frightened. They queue for haunted houses, sit through horror films with their hands over their eyes and scream their way around roller coasters. On the face of it, this makes very little sense. Fear is supposed to be unpleasant – it is the body’s alarm system, designed to keep us away from danger. So why do so many of us go looking for it?",
          "Part of the answer lies in what happens in the body. When we are frightened, the brain releases a rush of chemicals, including adrenaline, that prepare us to fight or run away. Our hearts beat faster, our breathing quickens and our senses sharpen. In a genuinely dangerous situation, this is anything but enjoyable. But when we know, deep down, that we are safe – because we are in a cinema, or strapped into a seat – the same reaction can feel thrilling rather than terrifying. “The key is control,” says Dr Mathias Holm, a psychologist who studies fear. “You get all the excitement of danger without the danger itself.”",
          "Researchers have also noticed that many people feel unusually calm and happy after a good scare. In one study, visitors to a “haunted house” attraction filled in a questionnaire before and after their visit. Many reported that their mood had improved and that they felt less stressed afterwards. Holm compares the effect to that of a hard workout: “You push your body into an extreme state, and when it is over, you feel relaxed and rather pleased with yourself.”",
          "There is a social side to fear as well. People rarely go to haunted houses alone. Screaming together, grabbing each other’s arms and laughing afterwards about how frightened you were can bring people closer. Some researchers believe this is one reason why horror films are so popular on first dates."
        ],
        questions: [
          { kind: "mc", q: "What does the writer find puzzling?", options: ["That horror films are so expensive", "That people go looking for something unpleasant", "That haunted houses only open in autumn", "That roller coasters are dangerous"], answer: 1 },
          { kind: "short", q: "What is the purpose of fear, according to the text?", model: "It is an alarm system that keeps us away from danger.", accept: ["danger|alarm|warn|protect|safe"] },
          { kind: "short2", q: "Give two things that happen in the body when we are frightened.", model: ["The heart beats faster", "Breathing quickens", "The senses sharpen", "The brain releases adrenaline"], parts: [["heart"], ["breath"], ["sense|sharp"], ["adrenaline|chemical"]] },
          { kind: "mc", q: "Why can fear feel thrilling instead of terrifying?", options: ["Because we are tired", "Because we know that we are actually safe", "Because different chemicals are released", "Because we are with friends"], answer: 1 },
          { kind: "short", q: "What did the study of visitors to a haunted house show?", model: "Many felt happier and less stressed afterwards.", accept: ["happ|mood|improv|better", "stress|calm|relax"] },
          { kind: "mc", q: "Why does Holm compare a good scare to a hard workout?", options: ["Both can be physically dangerous", "Both leave you relaxed and satisfied afterwards", "Both are most popular in autumn", "Both require a lot of training"], answer: 1 },
          { kind: "short", q: "Why might horror films be popular on first dates?", model: "Being scared together can bring people closer.", accept: ["closer|bond|together|hold|grab|connect"] }
        ]
      },
      {
        title: "Part 2",
        text: [
          "Not everyone, of course, enjoys being scared. Some people find horror films genuinely upsetting and avoid them completely, while others cannot get enough of them. Holm believes these differences are partly biological – some people’s brains simply react more strongly to frightening things – but also depend on experience. “If you have lived through something truly terrifying, a horror film is not entertainment. It is a reminder.”",
          "There may even be a practical benefit. A small study carried out during the pandemic suggested that fans of horror films coped slightly better with the anxiety of lockdown than other people. One theory is that frightening fiction works as a kind of rehearsal: by experiencing fear in a safe setting, we learn how to manage our emotions when something real goes wrong. “Horror films,” says Holm, “are a gym for the emotions.”"
        ],
        questions: [
          { kind: "pair", q: "According to Holm, why do some people dislike being scared?", labels: ["A biological reason:", "A reason based on experience:"], model: ["Their brains react more strongly to frightening things", "They have lived through something truly terrifying"], parts: [["brain|react|biolog|strong|sensitiv"], ["experience|lived through|real|trauma|happened|remind|terrif"]] },
          { kind: "mc", q: "What does “It is a reminder” refer to?", options: ["Films remind us of our childhood", "The film brings back a real frightening experience", "Horror films remind people to be careful", "Films are more exciting than real life"], answer: 1 },
          { kind: "short", q: "What did the study carried out during the pandemic suggest?", model: "Horror fans coped better with the anxiety of lockdown.", accept: ["cope|coped|handle|deal|resilien|better", "anxi|lockdown|stress|pandemic"] },
          { kind: "mc", q: "What does Holm mean by “a gym for the emotions”?", options: ["Horror films can replace exercise", "Horror films help us practise handling fear", "Horror films make people aggressive", "Watching films is tiring"], answer: 1 }
        ]
      }
    ]
  },

  {
    id: "long-weekend",
    type: "long",
    title: "How the Weekend Was Invented",
    instructions: "Read the following text. " + LONG_INSTR,
    parts: [
      {
        title: "Part 1",
        text: [
          "It is hard to imagine life without the weekend. Yet for most of human history, the idea of two consecutive days off every week would have seemed absurd. Farmers worked when there was work to be done, which was most of the time, and religious traditions usually set aside a single day of rest – Sunday for Christians, Saturday for Jews, Friday for Muslims.",
          "The weekend as we know it is largely a product of the Industrial Revolution. In the factories of 19th-century Britain, men, women and children often worked twelve or more hours a day, six days a week. Many workers, however, had their own unofficial solution to exhaustion: they simply did not turn up on Monday. The habit was so widespread that it became known as “Saint Monday”. Employers complained bitterly, but in many trades there was little they could do. Skilled workers were hard to replace, and absence on Mondays was so common that some workshops hardly bothered to open.",
          "Gradually, a compromise emerged. Employers agreed to give workers Saturday afternoon off, in return for a promise that they would come in on Monday morning, sober and ready to work. By the 1870s the “Saturday half-holiday” had become common in British industry. It had unexpected consequences. With free time on Saturday afternoons, working people needed things to do, and new forms of entertainment sprang up to meet the demand. Football matches, for example, began to be played on Saturday afternoons – a tradition that survives to this day."
        ],
        questions: [
          { kind: "mc", q: "What is said about days of rest before the Industrial Revolution?", options: ["Most people had two days off", "People usually rested one day a week for religious reasons", "Farmers only worked in summer", "All religions rested on the same day"], answer: 1 },
          { kind: "short", q: "Explain the word consecutive.", model: "Following one after the other / in a row.", accept: ["in a row", "after (each other|another|the other)|one after", "follow", "next to each other|together|straight|continuous|back to back"] },
          { kind: "short", q: "What was “Saint Monday”?", model: "The workers’ habit of not turning up for work on Mondays.", accept: ["absen", "(not|n.?t|never) (go|come|turn|show|work)", "skip", "stay(ed)? (at )?home", "day off", "took (the day|monday) off"] },
          { kind: "short", q: "Why could employers do little about it?", model: "Skilled workers were hard to replace.", accept: ["replace|skilled|hard to find|needed them|need them"] },
          { kind: "pair", q: "What was the compromise between employers and workers?", labels: ["Workers got …", "In return they promised …"], model: ["Saturday afternoon off", "to come to work on Monday morning, sober and ready to work"], parts: [["saturday|afternoon|half"], ["monday|sober|come|turn up|show up"]] },
          { kind: "mc", q: "What unexpected consequence did the Saturday half-holiday have?", options: ["Factories closed on Saturdays", "New forms of entertainment developed", "Workers had to work longer on Mondays", "Football was banned on Sundays"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        text: [
          "The full two-day weekend arrived later, and it came largely from the United States. In 1908 a cotton mill in New England introduced a five-day week so that its Jewish workers could rest on Saturday while its Christian workers rested on Sunday. The idea spread slowly, but the decisive step was taken by the car manufacturer Henry Ford, who in 1926 gave his factory workers both Saturday and Sunday off – without reducing their pay. Ford was not motivated purely by kindness. He believed that rested workers would be more productive, and that people with free time would spend more money – including on cars.",
          "By the middle of the 20th century, the five-day working week had become standard in most industrialised countries. Today, some people argue that the time has come to go one step further. Several companies and even some governments have experimented with a four-day week, and supporters point out that the arguments used against it – that productivity will fall and businesses will collapse – are almost exactly the same as those once used against the Saturday half-holiday.",
          "Whether the three-day weekend will ever become normal is impossible to say. But history suggests that the shape of our week is not fixed by nature. It is the result of choices and compromises – and, occasionally, of workers who simply refused to show up on a Monday."
        ],
        questions: [
          { kind: "short", q: "Why did a cotton mill introduce a five-day week in 1908?", model: "So that Jewish workers could rest on Saturday and Christian workers on Sunday.", accept: ["jew|sabbath|relig"] },
          { kind: "short2", q: "Why did Henry Ford give his workers the weekend off? Give two reasons.", model: ["Rested workers would be more productive", "People with free time would spend more money, e.g. on cars"], parts: [["productiv|work (better|harder)|rested|efficient"], ["spend|buy|money|car|consum"]] },
          { kind: "mc", q: "What does “Ford was not motivated purely by kindness” suggest?", options: ["Ford was a cruel employer", "Ford also expected to benefit himself", "Ford’s workers forced him to do it", "Ford secretly reduced wages"], answer: 1 },
          { kind: "mc", q: "What point do supporters of a four-day week make?", options: ["It has already been successful everywhere", "The arguments against it are the same as old arguments against shorter weeks", "Productivity always rises when people work less", "Governments should decide working hours"], answer: 1 },
          { kind: "mc", q: "After reading the whole text, what is the writer’s main conclusion?", options: ["The four-day week will soon become normal", "The weekend has always existed in some form", "The way we organise our week can change", "Workers should stay at home on Mondays"], answer: 2 }
        ]
      }
    ]
  }
);
