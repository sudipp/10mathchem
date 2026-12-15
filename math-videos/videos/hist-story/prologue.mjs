// World History story video · Prologue: the big question, the clock, the key words, the five lenses and the five acts.
// Facts come from the History semester review (foundations, teacher themes) and the chapter 12 map.
export default {
  id: 'prologue',
  tag: 'WORLD HISTORY STORY · PROLOGUE',
  chapters: ['The question', 'Your toolkit', 'The plan'],
  layouts: { m12: { type: 'histmap', chapter: 12 } },
  scenes: [
    {
      ch: 0, say: 'Welcome. This is one story in five acts. It begins with a single city beside a river, and it ends with oceans that tie the whole world together. As we go, keep one big question in mind: how did separate worlds become one connected world?',
      view: { kind: 'title', kicker: 'WORLD HISTORY · CHAPTERS 11 TO 25', title: 'The story of', em: 'a connecting world', sub: 'From the Roman Republic to the Atlantic slave trade' },
    },
    {
      ch: 0, say: 'Keep three questions in your pocket. [[1]]How did separate worlds become one connected world? [[2]]Who gained, such as merchants, rulers, and people who received new ideas and new foods? [[3]]And who paid, such as conquered peoples, enslaved people, and communities struck by disease?',
      view: { kind: 'cards', title: 'Three questions for the whole story', cards: [
        { head: 'How?', text: 'Separate worlds become one connected world', at: 1 },
        { head: 'Who gained?', text: 'Merchants, rulers, new ideas, new foods', at: 2 },
        { head: 'Who paid?', text: 'Conquered and enslaved peoples, disease victims', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'A quick tool before we start: the calendar. [[1]]B C E counts down toward the year one, so five hundred B C E happened before one hundred B C E. [[2]]C E counts up, so five hundred C E comes after one hundred C E. There is no year zero. [[3]]A century is one hundred years, so the fourteen hundreds are the fifteenth century.',
      view: { kind: 'cards', title: 'Read the clock', cards: [
        { head: 'BCE counts DOWN', text: '500 BCE is BEFORE 100 BCE', at: 1 },
        { head: 'CE counts UP', text: '500 CE is AFTER 100 CE', at: 2 },
        { head: 'Century = 100 years', text: 'The 1400s are the 15th century', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Four words will come up again and again. [[1]]An empire rules many peoples or territories. [[2]]A dynasty is a line of rulers from one family. [[3]]A bureaucracy is a system of government workers. [[4]]And an elite is a powerful upper group.',
      view: { kind: 'cards', title: 'Four words you will hear again and again', cards: [
        { head: 'Empire', text: 'rules many peoples or territories', at: 1 },
        { head: 'Dynasty', text: 'a line of rulers from one family', at: 2 },
        { head: 'Bureaucracy', text: 'a system of government workers', at: 3 },
        { head: 'Elite', text: 'a powerful upper group', at: 4 },
      ] },
    },
    {
      ch: 1, say: 'Now the starting picture. Around the year one hundred C E, [[1]]four great powers stretch across the continents: the Roman Empire, Parthia, the Kushan realm, and Han China. [[2]]A shopper in a Mediterranean market can buy silk, but the seller has probably never visited China. Traders pass the goods along, hand to hand. That chain of traders is where our story really begins.',
      view: { kind: 'histmap', layout: 'm12', step: 0, landsAt: 1, citiesAt: 1, tagsAt: 2, side: [{ text: 'Four great powers, c. 100 CE', at: 1, strong: true }, { text: 'Goods pass from hand to hand', at: 2 }] },
    },
    {
      ch: 1, say: 'As you watch, look through five lenses. [[1]]The environment: how geography, technology, and disease shape people. [[2]]Culture: why beliefs and ideas spread, and how they change. [[3]]States: how rulers gain, justify, and lose power. [[4]]The economy and labor: who benefits when trade and work change. [[5]]And society: how class, gender, and belief organize people.',
      view: { kind: 'table', title: 'Five lenses for every chapter', rows: [
        { left: 'Environment', right: 'How geography, technology and disease shape people', at: 1 },
        { left: 'Culture', right: 'Why beliefs and ideas spread and change', at: 2 },
        { left: 'States', right: 'How rulers gain, justify and lose power', at: 3 },
        { left: 'Economy', right: 'Who benefits when trade and labor change', at: 4 },
        { left: 'Society', right: 'How class, gender and belief organize people', at: 5 },
      ] },
    },
    {
      ch: 2, say: 'Here is the map of our journey. [[1]]Act one: empires, roads, and a new faith. [[2]]Act two: the east and the seas are rebuilt. [[3]]Act three: riders, kingdoms, and crusaders. [[4]]Act four: worlds apart, then connected. [[5]]Act five: the price of connection. Every chapter ends with a warning about a common mistake, an exam question, and one line to remember. Let us begin beside a river in Italy.',
      view: { kind: 'chain', title: 'Five acts, fifteen chapters', items: [
        { text: 'Act 1 · Empires, roads and a new faith', at: 1 },
        { text: 'Act 2 · Rebuilding the east and the seas', at: 2 },
        { text: 'Act 3 · Riders, kingdoms and crusaders', at: 3 },
        { text: 'Act 4 · Worlds apart, then connected', at: 4 },
        { text: 'Act 5 · The price of connection', at: 5 },
      ] },
    },
  ],
}
