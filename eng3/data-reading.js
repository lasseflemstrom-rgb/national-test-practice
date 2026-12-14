// ============================================================
// National Test Practice – English 3 – extra READING articles
// Loaded after data.js. Add new articles here.
// ============================================================

const ART_INSTR = "Read the article and answer the questions, either by writing a few words or by choosing the best alternative – A, B, C or D. Base your answers on information in the text.";

DATA.exercises.push(

  {
    id: "art-tipping",
    type: "articles",
    title: "The Trouble with Tipping",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "In some countries leaving a tip is a duty; in others it is almost an insult. Is it time to abolish the custom altogether?",
        text: [
          "Few social customs cause as much quiet anxiety as the tip. Tourists arriving in the United States are routinely warned that failing to leave 18 or 20 per cent on top of a restaurant bill is not merely rude but, in effect, a refusal to pay the waiter’s wages. Cross the Pacific and the rules change completely: in Japan, an attempt to leave money on the table may well result in a waiter running down the street after you to return it.",
          "The origins of the custom are disputed, but many historians trace it to the private households of 17th-century England, where guests would hand small sums to their host’s servants. By the late 19th century the practice had crossed the Atlantic, where it was at first widely condemned as aristocratic and un-American. Several states even passed laws banning it. The bans did not last. Employers, quick to recognise that customers could be persuaded to cover part of their staff costs, embraced the system, and in many American restaurants today the basic hourly wage for serving staff remains a fraction of the general minimum, on the assumption that tips will make up the difference.",
          "Defenders of tipping argue that it rewards good service and gives customers a measure of control. “If I am paying for an experience, I want a say in how it went,” says one restaurant owner in Chicago. “Tipping is the most direct form of feedback there is.” Many servers agree, at least in part: in a busy restaurant, a skilled waiter can earn considerably more through tips than a fixed salary would ever offer.",
          "The research, however, paints a less flattering picture. Studies of restaurant tipping have repeatedly found that the size of a tip has surprisingly little to do with the quality of the service. Far more important are factors such as the weather, the size of the bill, whether the server introduces themselves by name – and, more troublingly, the server’s appearance, gender and ethnicity. “If tipping were really a reward for good service, we would expect a strong link between the two,” says Dr Sofia Marchetti, an economist who studies wage systems. “What we actually find is a very weak link – and a great deal of room for prejudice.”"
        ],
        questions: [
          { kind: "mc", q: "What does the text say about tipping in Japan?", options: ["It is expected only in expensive restaurants", "It may be considered inappropriate", "It is included in the bill", "It is becoming more common among tourists"], answer: 1 },
          { kind: "mc", q: "How was tipping first received in the United States?", options: ["It was welcomed as a sign of generosity", "It was criticised as a foreign, upper-class habit", "It was immediately made compulsory", "It was only practised in private homes"], answer: 1 },
          { kind: "short", q: "Why did employers come to support tipping?", model: "Because customers would pay part of the staff’s wages, so employers could pay their staff less.", accept: ["(pay|paid|paying) (them |staff |workers |servers )?(less|lower)", "wage|salar|staff cost|labou?r cost", "save money|cheaper|costs?\\b"] },
          { kind: "pair", q: "What advantages of tipping do its defenders mention?", labels: ["For customers:", "For servers:"], model: ["It lets them reward good service and gives them some control / a way to give feedback", "Skilled waiters can earn more than a fixed salary would give them"], parts: [["reward|control|feedback|\\bsay\\b|influence|decide"], ["earn|more money|income|salary|wage|\\bpay|rich"]] },
          { kind: "mc", q: "What do studies show about the size of tips?", options: ["It depends mainly on the quality of the service", "It is affected by many factors that have nothing to do with the service", "It is highest in large restaurants", "It has risen steadily in recent years"], answer: 1 },
          { kind: "mc", q: "What does Dr Marchetti mean by “a great deal of room for prejudice”?", options: ["Customers often complain about servers", "Tips can be influenced by unfair attitudes towards certain groups", "Servers treat some customers better than others", "Economists disagree about how to interpret the research"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        text: [
          "Concerns like these have prompted a number of restaurants to experiment with alternatives. Some have replaced tips with a fixed service charge, typically around 20 per cent, which is shared among all staff – including the cooks and dishwashers, who traditionally receive nothing. Others have simply raised their prices and paid their staff a proper wage. The results have been mixed. One well-known New York restaurant group that abolished tipping across all its restaurants quietly reintroduced it a few years later, after losing experienced waiters to competitors where tips made the job better paid.",
          "Part of the problem is psychological. Customers tend to judge restaurants by the prices on the menu, and a dish that costs 25 dollars “all included” looks more expensive than one priced at 20 dollars plus a tip, even if the final bill is exactly the same. “Restaurants that go tip-free are punished for being honest,” says Marchetti. “Unless everyone changes at the same time, the ones that change first are at a disadvantage.”",
          "Meanwhile, the custom is spreading in new directions. Digital payment screens now invite customers to add a tip for buying a coffee, a sandwich or even a bottle of water at a self-service counter – a trend critics have nicknamed “tip creep”. Many customers report feeling pressured by the screens, especially when the person behind the counter is watching. Surveys suggest that a growing number of people have begun to resent being asked to tip for services that, until recently, nobody would have thought of as deserving one.",
          "For Marchetti, the solution lies not with individual restaurants but in legislation. In much of Europe, she points out, servers receive at least the national minimum wage, and a tip is a small, optional extra rather than the foundation of a worker’s income. “Nobody tips the dentist or the bus driver,” she says. “We simply expect their employers to pay them fairly. I don’t see why restaurant workers should be any different.”"
        ],
        questions: [
          { kind: "mc", q: "What happened at the New York restaurant group?", options: ["Its customers refused to pay higher prices", "It went back to tipping after losing experienced staff", "It began sharing tips among all employees", "It closed several of its restaurants"], answer: 1 },
          { kind: "short", q: "Why are restaurants that abolish tipping “punished for being honest”?", model: "Their menu prices look higher, so customers think they are more expensive – even if the final bill is the same.", accept: ["(look|seem|appear)s? (more )?expensive", "higher prices?|prices? (look|seem|are|appear) higher", "menu", "think.*expensive|more expensive"] },
          { kind: "short", q: "Explain the expression “tip creep”.", model: "Tipping gradually spreading to more and more situations where it was not expected before.", accept: ["spread", "more and more", "new (places|situations|areas|services)", "everywhere", "gradual|slowly|increas|creep", "self.?service|coffee|counter|screen"] },
          { kind: "mc", q: "What is Marchetti’s view?", options: ["Customers should decide how much servers earn", "Servers’ pay should be guaranteed by law", "Tipping should be banned throughout Europe", "Restaurants should raise their prices"], answer: 1 }
        ]
      }
    ]
  },

  {
    id: "art-fakenews",
    type: "articles",
    title: "Why We Fall for Fake News",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "Misinformation spreads faster than ever. Psychologists are beginning to understand why – and what might slow it down.",
        text: [
          "It is tempting to believe that people who share false stories online are either gullible or doing so on purpose. The truth, according to a growing body of research, is both more forgiving and more worrying. Most people who pass on misinformation are neither foolish nor malicious. They are, quite simply, not paying attention.",
          "That is the conclusion of a series of experiments carried out by the cognitive scientist Dr Rafael Moreno and his colleagues. In one study, participants were shown a mixture of true and false news headlines and asked two different questions: whether they thought each headline was accurate, and whether they would consider sharing it. When asked directly, most people were reasonably good at telling true from false. But when asked whether they would share the headlines, their judgement seemed to collapse: false stories that they had themselves recognised as doubtful were shared almost as readily as true ones.",
          "“Social media is not designed to make us think about accuracy,” Moreno explains. “It is designed to make us think about how others will react – whether a post will make us look clever, funny or loyal to our group. In that environment, truth simply drops down the list of priorities.”",
          "Speed plays a part too. Content that provokes strong emotions – outrage, fear, amusement – is shared faster and further than content that does not, and false stories have a natural advantage here, since they are not limited by what actually happened. One large analysis of millions of posts found that false news reached people considerably faster than accurate reports, and that it was ordinary users rather than automated accounts that were mainly responsible.",
          "None of this is entirely new. Rumours, forgeries and propaganda are as old as communication itself. What has changed is the scale. A false claim that once might have circulated in a single town can now reach millions of people before anyone has had time to check it – and, as the old saying goes, a lie can travel halfway around the world while the truth is still putting on its shoes."
        ],
        questions: [
          { kind: "mc", q: "According to the research, why do most people share misinformation?", options: ["They want to mislead others", "They lack basic education", "They do not stop to consider whether it is true", "They trust automated accounts"], answer: 2 },
          { kind: "short", q: "What surprising result did Moreno’s study show?", model: "People recognised false headlines as doubtful but were still willing to share them.", accept: ["(still|would|willing|also|anyway|nevertheless).*shar", "shar.*(anyway|still|false|doubt|fake)", "(knew|know|recogni|identif|realis|realiz|could tell).*(false|doubt|untrue|fake)"] },
          { kind: "mc", q: "According to Moreno, what does social media encourage us to think about?", options: ["How accurate a story is", "How other people will see us", "How quickly we can respond", "How much information we can find"], answer: 1 },
          { kind: "mc", q: "Why do false stories spread so easily, according to the text?", options: ["They are mainly shared by automated accounts", "They are usually shorter than true reports", "They can be made more emotional since they need not match reality", "They are promoted by advertisers"], answer: 2 },
          { kind: "short", q: "What does the old saying at the end of Part 1 mean?", model: "Lies spread much faster than the truth (or corrections) can follow.", accept: ["(lie|lies|false|fake|untru|misinformation).*(fast|quick|spread)", "truth.*(slow|behind|later|catch)", "faster than (the )?truth"] }
        ]
      },
      {
        title: "Part 2",
        text: [
          "If inattention is the problem, the solution may be surprisingly simple. In follow-up experiments, Moreno’s team found that a gentle nudge – asking people to rate the accuracy of a single, unrelated headline before they began scrolling – noticeably improved the quality of what they went on to share. “We did not lecture anyone or tell them what to believe,” he says. “We just reminded them, briefly, that accuracy matters. It turns out that most people do care about the truth. They simply need to be reminded to think about it.”",
          "Another promising approach is known as “prebunking”. Rather than correcting false claims after they have spread – a process researchers compare to trying to put toothpaste back into the tube – prebunking aims to make people resistant to misinformation in advance, much as a vaccine prepares the body for a virus. Participants are shown, in a harmless form, the techniques commonly used to mislead: emotionally loaded language, fake experts, the presentation of only two options when there are many more. Having seen the tricks, people become noticeably better at spotting them in new material.",
          "Not everyone is convinced that such individual measures go far enough. Critics argue that focusing on users’ behaviour lets the technology companies off the hook. “You cannot nudge your way out of a business model,” says the media researcher Clara Hoffmann. “As long as platforms earn money by keeping us angry and scrolling, they have little reason to slow down the stories that do exactly that.” She would like to see stricter regulation, forcing companies to be open about how their algorithms decide what we see.",
          "Moreno does not entirely disagree. “Nudges are not a substitute for regulation,” he says. “But regulation takes years, and people are sharing things right now. If a ten-second reminder can make a difference today, I don’t see why we shouldn’t use it.”"
        ],
        questions: [
          { kind: "mc", q: "What is said about the “nudge” in Moreno’s follow-up experiments?", options: ["It involved a course in media literacy", "It was a short reminder that made people share more carefully", "It made people stop using social media", "It only worked for well-educated participants"], answer: 1 },
          { kind: "short", q: "Why do researchers compare correcting false claims to “trying to put toothpaste back into the tube”?", model: "Because once misinformation has spread, it is very difficult or impossible to undo.", accept: ["difficult|hard|impossible|can.?t|cannot|not possible|almost never", "undo|take back|reverse|too late|already (spread|out)"] },
          { kind: "pair", q: "How does prebunking work?", labels: ["What people are shown:", "The result:"], model: ["The common tricks used to mislead people, in a harmless form", "They become better at spotting misinformation"], parts: [["trick|technique|method|how|example|manipulat|mislead|strateg"], ["better|spot|recogni|resist|notice|identify|detect|immune"]] },
          { kind: "mc", q: "What does the comparison with a vaccine suggest about prebunking?", options: ["It has unpleasant side effects", "It protects people before they meet the danger", "It must be repeated every year", "It works best on young people"], answer: 1 },
          { kind: "mc", q: "What is the meaning of “lets the technology companies off the hook” in this context?", options: ["frees them from responsibility", "makes them lose money", "forces them to change", "connects them with their users"], answer: 0 },
          { kind: "mc", q: "What is Clara Hoffmann’s main point?", options: ["Users are mainly to blame", "Nudges are too expensive to use widely", "The platforms profit from the problem and must be regulated", "Algorithms should be banned"], answer: 2 }
        ]
      }
    ]
  },

  {
    id: "art-cities",
    type: "articles",
    title: "Cities for Children",
    instructions: ART_INSTR,
    parts: [
      {
        title: "Part 1",
        intro: "Most cities are designed for adults in cars. A growing movement of planners asks what would happen if we designed them for eight-year-olds instead.",
        text: [
          "In 1971, roughly eight out of ten British seven- and eight-year-olds went to school without an adult. Today the figure is closer to one in ten. Similar declines have been recorded across much of Europe and North America. Children’s freedom to move around their own neighbourhoods – to visit a friend, buy a loaf of bread or simply wander – has shrunk to a degree that would have astonished their grandparents.",
          "The usual explanation is fear: of traffic, of strangers, of what other parents might think. Some of that fear is justified. Traffic is far heavier than it was half a century ago, and in many places the streets genuinely are dangerous for a child on foot. But the danger posed by strangers, researchers point out, has not risen at all; if anything, crimes against children by people they do not know have become rarer. “We have a perception problem as much as a safety problem,” says Dr Lena Brandt, an urban planner who advises cities on child-friendly design. “Parents read about the rare terrible case and decide that the street is no place for a child. The result is that streets become emptier, which makes them feel – and sometimes actually be – less safe.”",
          "Brandt believes the consequences are serious. Children who are driven everywhere get less exercise, have fewer chances to make decisions on their own and, according to a number of studies, develop a weaker sense of direction. “Independence is learnt in small steps,” she says. “You cross a quiet street alone at eight, you take the bus at eleven, you travel across the city at fourteen. If you skip all the steps, you arrive at adulthood without the skills.”",
          "Her argument rests on a simple idea, sometimes summed up as “the eight-year-old test”: if a city is safe and pleasant enough for an eight-year-old to move around on their own, it will be safe and pleasant for everyone. “Design for the most vulnerable,” she says, “and you design for all.”"
        ],
        questions: [
          { kind: "mc", q: "What does the text say about children’s independence?", options: ["It has increased since the 1970s", "It has decreased sharply in many countries", "It is greater in Britain than elsewhere", "It depends mainly on family income"], answer: 1 },
          { kind: "short", q: "Which fear is described as not being supported by the facts?", model: "The fear of strangers.", accept: ["stranger"] },
          { kind: "mc", q: "What does Brandt mean by “a perception problem”?", options: ["Parents cannot see dangers clearly", "Parents believe the streets are more dangerous than they really are", "Children do not notice the traffic", "Planners misunderstand what parents want"], answer: 1 },
          { kind: "short", q: "According to Brandt, what happens when streets become emptier?", model: "They feel – and sometimes really are – less safe.", accept: ["less safe|more dangerous|unsafe|dangerous|not safe"] },
          { kind: "short", q: "Give one consequence for children who are driven everywhere.", model: "Less exercise / fewer chances to make their own decisions / a weaker sense of direction.", accept: ["exercise|active|physical|fit", "decision|independen", "sense of direction|direction|find (their|the) way|navigat"] },
          { kind: "mc", q: "What is “the eight-year-old test”?", options: ["A test of traffic rules for eight-year-olds", "The idea that a city that works for a child on their own works for everyone", "A rule that children should help plan cities", "A rule that children under eight should not be outside alone"], answer: 1 }
        ]
      },
      {
        title: "Part 2",
        text: [
          "A handful of cities have taken the idea seriously. In Pontevedra, a medium-sized city in north-western Spain, the authorities banned most private cars from the historic centre at the end of the 1990s and reduced the speed limit elsewhere to 30 kilometres per hour. Streets that had been clogged with traffic were handed over to pedestrians, and children now often walk to school in groups without adults. The number of people living in the centre has grown, and local shops, which had feared ruin, have on the whole done well.",
          "Other cities have started smaller. In several European countries, “school streets” close the road outside a school to cars for half an hour at the start and end of the day. The measure costs little, and studies suggest that it not only reduces air pollution at the school gate but also encourages more families to walk or cycle. In Rotterdam and elsewhere, planners have created “play routes” – networks of pavements, small squares and green spaces that link schools, parks and homes, allowing children to move between them without crossing busy roads.",
          "Such schemes are not without critics. Shop owners often fear that fewer cars will mean fewer customers, and residents who depend on their cars – including many elderly and disabled people – worry about being shut out of their own neighbourhoods. “Child-friendly cannot mean adult-hostile,” says the transport economist Jonas Weber, who has studied a number of car-free schemes. “The cities that succeed are the ones that take the time to consult people and find solutions for those who genuinely need to drive. The ones that fail are those that try to change everything overnight.”",
          "Brandt agrees that patience is essential. “You cannot simply open the door and tell children to go out,” she says. “Parents have to trust the street again, and that takes years. But every time a parent sees other children walking safely to school, it becomes a little easier to let their own child do the same. Freedom, in that sense, is contagious.”"
        ],
        questions: [
          { kind: "mc", q: "What happened in Pontevedra?", options: ["Shops in the centre had to close", "People moved away from the centre", "The centre became more attractive to live and shop in", "Children were forbidden to walk alone"], answer: 2 },
          { kind: "pair", q: "What are the benefits of “school streets”?", labels: ["For the environment:", "For families’ habits:"], model: ["Less air pollution at the school gate", "More families walk or cycle"], parts: [["pollut|air|emission|clean"], ["walk|cycl|bike|bicycle|on foot"]] },
          { kind: "short", q: "What is the purpose of “play routes”?", model: "To let children move safely between schools, parks and homes without crossing busy roads.", accept: ["busy road|cross|traffic", "safe", "between|link|connect"] },
          { kind: "mc", q: "What does Jonas Weber mean by “Child-friendly cannot mean adult-hostile”?", options: ["Adults should be kept out of play areas", "Changes for children must not ignore adults who need their cars", "Cities should mainly be designed for adults", "Children and adults should use different streets"], answer: 1 },
          { kind: "short", q: "Explain what Brandt means by “Freedom, in that sense, is contagious.”", model: "When parents see other children walking safely on their own, they become more willing to let their own children do the same – it spreads.", accept: ["spread", "other (children|parents|families|kids)", "\\bsee|seeing|\\bsaw\\b", "more (likely|willing)|easier", "example|copy|follow"] }
        ]
      }
    ]
  }
);
