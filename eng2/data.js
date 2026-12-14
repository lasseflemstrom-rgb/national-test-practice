// ============================================================
// National Test Practice – English 2 – exercise data
// All texts and tasks are original practice material written in the
// style of the national test. To add an exercise: copy a block of the
// same type, give it a new unique id and change the content.
// Longer texts are in data-reading.js, language use in data-usage.js.
// ============================================================

const MINI_INSTR = "Read the texts below and answer the questions that follow by choosing the best alternative – A, B, C or D.";
const CONTEXT_INSTR = "Read the short texts below. A sentence is missing from each text. In the context, which is the best alternative to fit in the gap? Choose A, B, C or D. Read through the whole text before you decide.";
const GAPQ = "Which alternative fits best in the gap?";

const DATA = {
  categories: [
    {
      id: "reading",
      title: "Reading",
      sv: "Läsförståelse",
      types: [
        { id: "mini", title: "Mini-texts", desc: "Read very short texts and choose the best alternative – A, B, C or D." },
        { id: "context", title: "What’s the context?", desc: "A sentence is missing from each short text. Choose the sentence that fits best." },
        { id: "long", title: "Longer texts", desc: "Read longer texts and answer the questions, either by writing a few words or by choosing the best alternative." }
      ]
    },
    {
      id: "usage",
      title: "Language use",
      sv: "Språkanvändning",
      types: [
        { id: "cloze", title: "Text with gaps – write the word", desc: "Read a text with missing words. Write ONE word in each gap." },
        { id: "mccloze", title: "Text with gaps – choose the word", desc: "Read a text with missing words. Choose the best alternative for each gap." },
        { id: "owg", title: "One-word gaps", desc: "Fill each gap in the sentences with ONE word." }
      ]
    }
  ],

  exercises: [

    // ---------------------------------------------------------
    // MINI-TEXTS
    // ---------------------------------------------------------
    {
      id: "mini-a", type: "mini", title: "Mini-texts A", instructions: MINI_INSTR,
      items: [
        { title: "1", text: ["Out of the morning mist, a huge grey shape moves slowly towards the waterhole. Its thick, armour-like skin is caked with mud, and the single horn on its nose catches the light as it lowers its head to drink."], questions: [{ q: "It is clear that the animal is …", options: ["a hippopotamus", "a rhinoceros", "a buffalo", "an elephant"], answer: 1 }] },
        { title: "2", text: ["Ticket inspectors on a regional railway have been told to stop fining passengers who cannot buy tickets because the machines at their stations are out of order. The company admits that more than half of its ticket machines are currently not working."], questions: [{ q: "It is suggested that …", options: ["passengers have been avoiding paying on purpose", "the inspectors have been too strict", "the company’s equipment is unreliable", "the trains are often late"], answer: 2 }] },
        { title: "3", text: ["A pensioner who has completed every crossword in the same newspaper for 52 years has finally been beaten – by a clue about a pop band formed long after he retired."], questions: [{ q: "The text is about …", options: ["a puzzle that defeated an expert", "a newspaper that changed its puzzles", "a pensioner who started a band", "a competition for crossword fans"], answer: 0 }] },
        { title: "4", text: ["Despite a record number of tourists last summer, many hotels on the coast say their profits have fallen, as visitors increasingly choose to rent private flats instead."], questions: [{ q: "We are told that …", options: ["fewer tourists are visiting the coast", "hotels are facing new competition", "private flats are more expensive than hotels", "hotel prices have risen sharply"], answer: 1 }] },
        { title: "5", text: ["Her colleagues describe her as someone who never raises her voice but somehow always gets her way."], questions: [{ q: "It is suggested that she …", options: ["is shy and easily persuaded", "is quiet but very effective", "often argues with her colleagues", "is disliked at work"], answer: 1 }] },
        { title: "6", text: ["Last year the council announced that it would close the town’s last public library to save money. After a campaign by local residents, the library has not only stayed open but extended its opening hours, staffed partly by volunteers."], questions: [{ q: "We are told that …", options: ["the library had to close for a year", "volunteers have replaced all the staff", "public pressure changed the council’s plans", "the council is spending more money on libraries"], answer: 2 }] },
        { title: "7", text: ["Many first-time car buyers spend weeks comparing fuel consumption, safety ratings and insurance costs, only to end up choosing the car whose colour they like best."], questions: [{ q: "What does the text suggest about car buyers?", options: ["They know a lot about technical details", "Their final decision is often based on feelings", "They care most about safety", "They rarely buy new cars"], answer: 1 }] }
      ]
    },
    {
      id: "mini-b", type: "mini", title: "Mini-texts B", instructions: MINI_INSTR,
      items: [
        { title: "1 Cleaner Streets", text: ["From next year, all new buses bought by the city will be electric, and the remaining diesel buses will be replaced by 2030, the city council announced yesterday."], questions: [{ q: "The news is that …", options: ["diesel buses will be banned next year", "the city’s buses will gradually become electric", "bus tickets will be cheaper from next year", "the council has bought 2,030 new buses"], answer: 1 }] },
        { title: "2 Good News?", text: ["House prices rose by six per cent last year, which delighted homeowners but left many young people wondering whether they will ever be able to afford a home of their own."], questions: [{ q: "We are told that …", options: ["rising prices affect people in different ways", "young people are buying more homes", "homeowners are worried about prices", "prices are expected to fall next year"], answer: 0 }] },
        { title: "3 Shortcut", text: ["A new tunnel under the mountains will cut the journey between the two cities from four hours to just over ninety minutes, making it possible for the first time to commute between them every day."], questions: [{ q: "The news is about …", options: ["a dangerous mountain road", "faster travel between two cities", "a new railway in the mountains", "cheaper tickets for commuters"], answer: 1 }] },
        { title: "4 Neighbours at War", text: ["Two families have spent more than £20,000 on lawyers in a dispute over a hedge between their gardens – a hedge which, according to one local gardener, could have been trimmed in an afternoon."], questions: [{ q: "We understand that the dispute …", options: ["concerned a valuable piece of land", "was out of all proportion to its cause", "was settled by a local gardener", "cost one of the families their house"], answer: 1 }] },
        { title: "5 Room to Breathe", text: ["Cinemas across the country are replacing their seats with wider ones, after research showed that the average adult has become both taller and heavier over the past thirty years."], questions: [{ q: "It seems evident that …", options: ["cinemas are losing customers", "seats are being adapted to changes in the population", "fewer people will fit into cinemas", "cinema tickets will become more expensive"], answer: 1 }] },
        { title: "6 Lights Out", text: ["A study of 2,000 teenagers suggests that those who stop using screens an hour before bedtime fall asleep on average twenty minutes earlier and do better in tests the next morning."], questions: [{ q: "The study claims that …", options: ["teenagers sleep less than adults", "screens should be banned in bedrooms", "changing an evening habit may improve performance", "most teenagers use screens late at night"], answer: 2 }] },
        { title: "7 Picasso’s Blue", text: ["During his so-called Blue Period, Picasso painted beggars, blind men and lonely mothers almost entirely in shades of blue and green – colours that reflected the poverty and grief he experienced as a young man in Paris and Barcelona."], questions: [{ q: "We understand that the paintings …", options: ["were very popular at the time", "express his own feelings through colour", "show famous people from Paris", "were painted very quickly"], answer: 1 }] }
      ]
    },
    {
      id: "mini-c", type: "mini", title: "Mini-texts C", instructions: MINI_INSTR,
      items: [
        { title: "1", text: ["Above the thorn trees, a long neck rises slowly against the evening sky. The animal pauses, wraps its dark tongue around a thorny branch and strips off the leaves with ease."], questions: [{ q: "It is clear that the animal is …", options: ["a zebra", "a giraffe", "an antelope", "a camel"], answer: 1 }] },
        { title: "2", text: ["A coffee chain that introduced reusable cups with a deposit says that customers have returned fewer than half of them. Many, it seems, prefer to keep the colourful cups as souvenirs."], questions: [{ q: "It is suggested that …", options: ["the cups are too expensive", "the scheme has not worked as intended", "customers dislike the design", "coffee sales have fallen"], answer: 1 }] },
        { title: "3", text: ["Hardly anyone noticed when the town’s oldest shop, a hardware store founded in 1891, quietly closed its doors last week."], questions: [{ q: "It is suggested that …", options: ["the shop had been popular for many years", "people had stopped paying attention to the shop", "the shop was moving to new premises", "the closure caused protests"], answer: 1 }] },
        { title: "4", text: ["The new mayor came to power promising to cut taxes and improve public services at the same time. Six months later, neither has happened."], questions: [{ q: "We are told that the mayor …", options: ["has kept one of the promises", "has not delivered on the promises", "has raised taxes", "has resigned"], answer: 1 }] },
        { title: "5", text: ["He was always the first to offer advice and the last to take it."], questions: [{ q: "It is suggested that he …", options: ["was very helpful to others", "did not like listening to others", "was often late", "never gave any advice"], answer: 1 }] },
        { title: "6", text: ["A painting that hung for decades in a village hall, and was thought to be a cheap copy, has turned out to be the work of a 17th-century Dutch master. It is expected to fetch more than a million pounds at auction."], questions: [{ q: "We are told that …", options: ["the village bought an expensive painting", "a valuable painting had gone unrecognised", "the painting had been stolen from a museum", "experts had been searching for the painting"], answer: 1 }] },
        { title: "7", text: ["Before booking a city break, many travellers spend hours reading hotel reviews, comparing prices and studying maps – and then end up in exactly the same crowded tourist spots as everybody else."], questions: [{ q: "What does the text suggest?", options: ["Careful planning rarely leads to a different experience", "Hotel reviews are unreliable", "Travellers prefer crowded places", "City breaks are getting more expensive"], answer: 0 }] }
      ]
    },
    {
      id: "mini-d", type: "mini", title: "Mini-texts D", instructions: MINI_INSTR,
      items: [
        { title: "1 Water Warning", text: ["Residents in three southern regions have been asked to stop watering their gardens and washing their cars after the driest spring for fifty years left reservoirs at record low levels."], questions: [{ q: "The news is that …", options: ["a new law forbids washing cars", "people are being asked to save water", "several reservoirs have been closed", "it has rained less than usual for fifty years"], answer: 1 }] },
        { title: "2 Mixed Results", text: ["Although more students than ever passed their final exams this year, universities report that many new students struggle with basic essay writing."], questions: [{ q: "We are told that …", options: ["exam results do not tell the whole story", "universities have lowered their standards", "fewer students apply to university", "essay writing is no longer taught"], answer: 0 }] },
        { title: "3 Quiet Nights", text: ["From October, the city’s airport will no longer allow take-offs or landings between midnight and six in the morning, following years of complaints from people living under the flight path."], questions: [{ q: "The news is about …", options: ["a new airport", "a ban on flights at night", "cheaper night flights", "a new flight path"], answer: 1 }] },
        { title: "4 Lost and Found", text: ["A man who lost his wedding ring on a beach in 1987 has got it back after a metal detectorist found it buried in the sand and traced him through the initials engraved inside it."], questions: [{ q: "We understand that …", options: ["the man had searched the beach for years", "the engraving helped return the ring", "the ring was found by the man’s wife", "the ring was very valuable"], answer: 1 }] },
        { title: "5 Smaller Plates", text: ["Several restaurant chains have started offering smaller portions at lower prices after customers complained that they were throwing away too much food."], questions: [{ q: "It seems evident that …", options: ["restaurants are responding to customers’ wishes to waste less", "customers want larger portions", "food prices have fallen", "restaurants are losing money"], answer: 0 }] },
        { title: "6 Breathe In", text: ["Researchers say that just ten minutes of slow, deep breathing a day can lower blood pressure and reduce feelings of anxiety, and recommend it as a simple addition to medical treatment."], questions: [{ q: "The study claims that …", options: ["breathing exercises can replace medicine", "a simple technique may have health benefits", "most people breathe too fast", "anxiety is caused by high blood pressure"], answer: 1 }] },
        { title: "7 Kahlo’s Self-Portraits", text: ["Frida Kahlo painted more than fifty self-portraits, many of them showing the pain she suffered after a bus accident left her with lifelong injuries. “I paint myself because I am so often alone,” she once explained."], questions: [{ q: "We understand that her self-portraits …", options: ["were painted mainly for money", "reflect her personal experiences", "show her as she wished to look", "were inspired by other painters"], answer: 1 }] }
      ]
    },
    {
      id: "mini-e", type: "mini", title: "Mini-texts E", instructions: MINI_INSTR,
      items: [
        { title: "1", text: ["High above the sea, a small black-and-white bird with a brightly coloured beak stands at the entrance to its burrow in the cliff, a row of tiny silver fish hanging from its mouth."], questions: [{ q: "It is clear that the bird is …", options: ["a penguin", "a puffin", "a seagull", "an eagle"], answer: 1 }] },
        { title: "2", text: ["To cut queues, a supermarket chain introduced self-service checkouts in all its stores. Six months later, it has hired extra staff to help customers who cannot get the machines to work."], questions: [{ q: "It is suggested that …", options: ["the machines have not saved as much work as expected", "customers prefer human cashiers", "the queues have disappeared", "staff have been replaced by machines"], answer: 0 }] },
        { title: "3", text: ["A nine-year-old boy who wrote to a toy company complaining that one of its puzzles was impossible to solve has been invited to help design the company’s next one."], questions: [{ q: "The text is about …", options: ["a complaint with a positive result", "a dangerous toy", "a new puzzle competition", "a boy who works for a company"], answer: 0 }] },
        { title: "4", text: ["Very few people seem to have read the 300-page report, although almost everyone has an opinion about it."], questions: [{ q: "It is suggested that …", options: ["the report is too short", "people form opinions without proper knowledge", "the report has been widely read", "nobody cares about the report"], answer: 1 }] },
        { title: "5", text: ["She earned a good salary but kept buying things she did not need, and by the end of every month there was nothing left in her account."], questions: [{ q: "It is suggested that she …", options: ["was poorly paid", "found it hard to manage her money", "saved most of her salary", "only bought what she needed"], answer: 1 }] },
        { title: "6", text: ["Five years ago, a fisherman promised to stop catching sharks after protests from environmental groups. Last month, he was photographed unloading two large sharks in the harbour, claiming they had been caught “by accident”."], questions: [{ q: "We are told that …", options: ["environmental groups have given up", "the fisherman may not have kept his promise", "sharks are no longer protected", "the fisherman has sold his boat"], answer: 1 }] },
        { title: "7", text: ["Many keen gardeners spend the winter reading seed catalogues, drawing plans and dreaming of the perfect garden – only to discover in May that the slugs have other ideas."], questions: [{ q: "What does the text suggest?", options: ["Gardeners plan too little", "Nature does not always go along with our plans", "Seed catalogues are unreliable", "Gardening is easiest in winter"], answer: 1 }] }
      ]
    },

    // ---------------------------------------------------------
    // WHAT'S THE CONTEXT?
    // ______ in the text marks the missing sentence.
    // ---------------------------------------------------------
    {
      id: "context-a", type: "context", title: "What’s the Context? A", instructions: CONTEXT_INSTR,
      items: [
        { title: "Text 1", text: ["For years, people have been told that they should walk 10,000 steps a day. ______ The figure seems to have come from the name of a step counter sold in Japan in the 1960s. Recent research suggests that important health benefits begin at around 7,000 steps, although walking more is still better than walking less."], questions: [{ q: GAPQ, options: ["Few people know where this number actually comes from.", "Most people easily manage this every day.", "Doctors now recommend running instead.", "The number was set after many years of scientific study."], answer: 0 }] },
        { title: "Text 2", text: ["Many cities are trying to reduce the number of cars in their centres. ______ In Oslo, for example, the city removed hundreds of parking spaces and replaced them with benches, bike lanes and small parks. Shopkeepers who had feared losing customers found that people on foot actually spent more time – and money – in the area."], questions: [{ q: GAPQ, options: ["Car sales have risen sharply in Norway.", "Some have chosen a surprisingly simple method.", "Public transport is free in most of Europe.", "Shopkeepers are the main supporters of these plans."], answer: 1 }] },
        { title: "Text 3", text: ["Teenagers are often criticised for sleeping late. However, scientists say they may not be lazy at all. ______ As a result, a sixteen-year-old who is told to go to bed at ten may simply lie awake. Some schools that have moved their start times later report better attendance and fewer students falling asleep in class."], questions: [{ q: GAPQ, options: ["Most teenagers go to bed far too early.", "During the teenage years, the body clock shifts and makes people tired later in the evening.", "Teenagers need less sleep than adults.", "Schools in many countries start too late."], answer: 1 }] }
      ]
    },
    {
      id: "context-b", type: "context", title: "What’s the Context? B", instructions: CONTEXT_INSTR,
      items: [
        { title: "Text 1", text: ["Bees are essential for growing many of the fruits and vegetables we eat. ______ Pesticides, disease and the loss of wild flowers have all played a part. Some farmers have started planting strips of flowers along the edges of their fields to give the insects food and shelter."], questions: [{ q: GAPQ, options: ["Honey prices have fallen in recent years.", "Unfortunately, bee populations have declined in many parts of the world.", "Most farmers prefer to keep bees in cities.", "Most fruit can grow perfectly well without bees."], answer: 1 }] },
        { title: "Text 2", text: ["Learning a second language has many practical benefits, from better job prospects to easier travel. ______ Studies suggest that bilingual people may be better at switching between tasks and ignoring distractions, and some research indicates that speaking two languages could delay the symptoms of dementia by several years."], questions: [{ q: GAPQ, options: ["It may also be good for the brain itself.", "It is, however, very expensive.", "Most people forget a new language quickly.", "Children learn languages more slowly than adults."], answer: 0 }] },
        { title: "Text 3", text: ["The village library had stood empty for two years when a group of local parents decided to do something about it. ______ Within a few months they had painted the walls, collected thousands of donated books and organised a rota of volunteers. Today the library is open six days a week and hosts reading groups, homework clubs and even a weekly chess tournament."], questions: [{ q: GAPQ, options: ["They asked the council to sell the building.", "They offered to run it themselves.", "They complained to the local newspaper.", "They opened a bookshop next door."], answer: 1 }] }
      ]
    },
    {
      id: "context-c", type: "context", title: "What’s the Context? C", instructions: CONTEXT_INSTR,
      items: [
        { title: "Text 1", text: ["Fast fashion has made clothes cheaper than ever before. ______ Many garments are worn only a handful of times before being thrown away, and much of the clothing ends up in landfill or is burnt. Some campaigners argue that we should buy fewer, better-made clothes and repair them when they wear out."], questions: [{ q: GAPQ, options: ["But this has come at an environmental cost.", "Most people now make their own clothes.", "Clothes have also become much more durable.", "Fashion companies are making smaller profits."], answer: 0 }] },
        { title: "Text 2", text: ["Most people believe that they are good at doing several things at once. ______ When we think we are multitasking, the brain is actually switching rapidly between tasks, and each switch costs time and attention. People who regularly try to do many things at once often perform worse than those who focus on one task at a time."], questions: [{ q: GAPQ, options: ["Research suggests that very few of them are right.", "This skill improves with age.", "Some people are born with this ability.", "Multitasking is now taught in many schools."], answer: 0 }] },
        { title: "Text 3", text: ["When the old ferry was replaced by a bridge, everyone expected the island’s population to grow. ______ Instead of moving to the island, many of its young people now commute to jobs on the mainland every day, and some have moved there permanently. The local shop has closed, and the school has only twelve pupils left."], questions: [{ q: GAPQ, options: ["That is exactly what happened.", "The opposite turned out to be true.", "The bridge took ten years to build.", "Tourists have stopped visiting the island."], answer: 1 }] }
      ]
    },
    {
      id: "context-d", type: "context", title: "What’s the Context? D", instructions: CONTEXT_INSTR,
      items: [
        { title: "Text 1", text: ["Volunteering is usually seen as something we do for others. ______ People who volunteer regularly report higher levels of happiness and lower levels of stress, and some studies have even linked volunteering to a longer life. Experts believe this may be because helping others gives us a sense of purpose and connects us with our community."], questions: [{ q: GAPQ, options: ["However, it may benefit the volunteers just as much.", "Few people have time to volunteer.", "Most volunteers are retired.", "It is required by law in some countries."], answer: 0 }] },
        { title: "Text 2", text: ["Self-driving cars have been promised for years. ______ Cars that can drive themselves perfectly on a sunny motorway still struggle with heavy snow, road works and the unpredictable behaviour of cyclists and pedestrians. Most experts now believe that fully self-driving cars will take much longer to become common than was once expected."], questions: [{ q: GAPQ, options: ["They are already common in most cities.", "The technology, however, has proved harder to perfect than expected.", "Cyclists have welcomed them enthusiastically.", "They have been banned in Europe."], answer: 1 }] },
        { title: "Text 3", text: ["When the museum decided to let visitors touch some of its exhibits, many of the staff were worried. ______ In fact, the number of damaged objects has fallen, visitors stay longer, and school groups in particular say that the experience has made history feel real."], questions: [{ q: GAPQ, options: ["Their fears turned out to be unfounded.", "Several objects were stolen in the first week.", "The visitors were not interested.", "The museum had to close for repairs."], answer: 0 }] }
      ]
    },
    {
      id: "context-e", type: "context", title: "What’s the Context? E", instructions: CONTEXT_INSTR,
      items: [
        { title: "Text 1", text: ["For generations, children were told to finish everything on their plate. ______ They suggest that forcing children to eat when they are full may teach them to ignore their body’s signals, which can lead to overeating later in life."], questions: [{ q: GAPQ, options: ["Some nutrition experts now question this advice.", "This rule has helped millions of children.", "Most children eat too little.", "Parents rarely followed it."], answer: 0 }] },
        { title: "Text 2", text: ["Working from home became common almost overnight in 2020. ______ Many employees enjoy avoiding long commutes and having more time with their families, but others miss the conversations and the sense of belonging that come with sharing an office. As a result, many companies now offer a mix of home and office work."], questions: [{ q: GAPQ, options: ["Opinions about it remain divided.", "Everyone has now returned to the office.", "It was banned soon afterwards.", "Companies found it far too expensive."], answer: 0 }] },
        { title: "Text 3", text: ["Most of us assume that we would notice if something unusual happened right in front of us. ______ In one well-known experiment, people watching a video of students passing a basketball were asked to count the passes. Around half of them failed to notice a person in a gorilla costume walking through the middle of the scene."], questions: [{ q: GAPQ, options: ["Research suggests otherwise.", "This has been proved many times.", "Basketball players notice more than other people.", "Most people dislike taking part in experiments."], answer: 0 }] }
      ]
    }
  ]
};
