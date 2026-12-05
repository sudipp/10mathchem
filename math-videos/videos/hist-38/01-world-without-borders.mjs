// History · Chapter 38 video: A world without borders. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 38). Maps come from the history site (src/geo).
export default {
  id: '01-world-without-borders',
  tag: 'WORLD HISTORY · CHAPTER 38 · A WORLD WITHOUT BORDERS',
  chapters: ['Afghanistan', '1989–1991', 'Global economy', 'Asia', 'Trading blocs', 'Culture & migration', 'Planet & health', 'Terrorism', 'UN & rights', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 38 } },
  scenes: [
    {
      ch: 0, say: 'How did the Cold War end so suddenly? How did trade, technology and migration tie the whole world together after nineteen forty-five? And who gained, and who lost? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 38 · 1945 – PRESENT', title: 'A world', em: 'without borders', sub: 'The end of the Cold War and globalization' },
    },
    {
      ch: 0, say: 'In nineteen seventy-nine, the Soviet army invades Afghanistan. [[1]]For nine years it fights Islamic guerrillas, the mujahideen, [[2]]who get American weapons, including Stinger missiles, through Pakistan. [[3]]Meanwhile President Reagan builds up the U.S. military, and the Soviet economy cannot keep up. The last Soviet troops leave in nineteen eighty-nine.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [0, 2], tagsAt: 3, side: [{ text: 'Soviet invasion, 1979', at: 0 }, { text: 'Mujahideen resist', at: 1 }, { text: 'U.S. arms via Pakistan', at: 2 }, { text: 'Soviets leave, 1989', at: 3, strong: true }] },
    },
    {
      ch: 0, say: 'In nineteen eighty-five, Mikhail Gorbachev takes over the Soviet Union. [[1]]Perestroika means restructuring: he loosens the planned economy. [[2]]Glasnost means openness: people can finally criticize the government. [[3]]And he refuses to use force to hold the Soviet empire together.',
      view: { kind: 'cards', title: 'Gorbachev’s reforms, 1985–1991', cards: [
        { head: 'Perestroika', text: '“restructuring” the planned economy', at: 1 },
        { head: 'Glasnost', text: '“openness”: less censorship', at: 2 },
        { head: 'No tanks', text: 'allies are free to choose', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'In nineteen eighty-nine, eastern Europe breaks free. [[1]]In Poland, the Solidarity trade union wins an election. [[2]]On November ninth, the Berlin Wall opens, and Germany reunites the next year. [[3]]Czechoslovakia’s Velvet Revolution is peaceful, but in Romania the dictator is overthrown and shot.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, tagsAt: 2, side: [{ text: 'Solidarity wins, June 1989', at: 1 }, { text: 'Berlin Wall opens, Nov 9', at: 2, strong: true }, { text: 'Velvet Revolution; Romania', at: 3 }] },
    },
    {
      ch: 1, say: 'Then the Soviet Union itself falls apart. [[1]]Openness lets nationalism grow in the republics; Lithuania declares independence in nineteen ninety. [[2]]In August nineteen ninety-one, hard-liners try a coup. [[3]]Boris Yeltsin and crowds in Moscow defeat it in three days. [[4]]In December, the Soviet Union dissolves into fifteen countries.',
      view: { kind: 'chain', title: 'How the Soviet Union fell', items: [
        { text: 'Nationalism in the republics', at: 1 }, { text: 'Hard-line coup, Aug 1991', at: 2 },
        { text: 'Yeltsin and crowds defeat it', at: 3 }, { text: 'USSR ends: 15 states, Dec 1991', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'After World War Two, the Allies build a new world economy. [[1]]At Bretton Woods in nineteen forty-four, they create the IMF and the World Bank. [[2]]In nineteen forty-seven, twenty-three countries sign GATT to cut tariffs. [[3]]In nineteen ninety-five, the World Trade Organization takes over, and container ships carry goods from Asian factories to the whole world.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 2, citiesAt: 1, routesAt: [3, 3, 3], tagsAt: 3, side: [{ text: 'Bretton Woods: IMF, World Bank', at: 1 }, { text: 'GATT, 1947: 23 countries', at: 2 }, { text: 'WTO, 1995', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'Is globalization good or bad? [[1]]Supporters say free trade makes goods cheaper, [[2]]and lifts hundreds of millions of people out of poverty. [[3]]Critics say rich countries lose factory jobs, [[4]]and the gains are shared unevenly.',
      view: { kind: 'table', title: 'The globalization debate', rows: [
        { left: 'Supporters', right: 'cheaper goods, faster growth', at: 1 },
        { left: 'Supporters', right: 'millions lifted out of poverty', at: 2 },
        { left: 'Critics', right: 'factory jobs lost in rich countries', at: 3 },
        { left: 'Critics', right: 'gains shared unevenly', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'Asia grows fastest. [[1]]Japan becomes the world’s second-largest economy by nineteen sixty-eight. [[2]]The four little tigers, South Korea, Taiwan, Hong Kong and Singapore, copy its export model. [[3]]In nineteen ninety-seven, a financial crisis spreads from Thailand. [[4]]And from nineteen seventy-eight, China opens to markets and becomes the workshop of the world.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, tagsAt: 3, side: [{ text: 'Japan: no. 2 by 1968', at: 1 }, { text: 'Four little tigers', at: 2 }, { text: 'Crisis of 1997', at: 3 }, { text: 'China opens, 1978', at: 4, strong: true }] },
    },
    {
      ch: 4, say: 'Neighbors form trading blocs. [[1]]In nineteen fifty-seven, six countries found the Common Market. [[2]]In nineteen ninety-three it becomes the European Union, and later it adopts a common currency, the euro. [[3]]After the Cold War, former Soviet-bloc countries join. [[4]]And Britain leaves in twenty twenty.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 1, citiesAt: 0, tagsAt: 2, side: [{ text: 'Treaty of Rome, 1957', at: 1 }, { text: 'Maastricht: EU, 1993', at: 2, strong: true }, { text: 'Eastward growth, 2004–2007', at: 3 }, { text: 'Brexit, 2020', at: 4 }] },
    },
    {
      ch: 4, say: 'Other regions follow. [[1]]ASEAN unites Southeast Asia, and NAFTA links the United States, Canada and Mexico. [[2]]Oil producers form OPEC in nineteen sixty. [[3]]In nineteen seventy-three, its Arab members cut off oil to the United States, and prices quadruple.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 1, routesAt: [3], tagsAt: 2, side: [{ text: 'ASEAN 1967; NAFTA 1994', at: 1 }, { text: 'OPEC, 1960', at: 2 }, { text: 'Oil embargo, 1973', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'Culture goes global too. [[1]]Critics fear Americanization: the same fast food, films and brands everywhere. [[2]]But borrowing runs both ways: anime from Japan, films from India, pop music from Korea and reggae from Jamaica. [[3]]And English becomes the world’s second language.',
      view: { kind: 'cards', title: 'Global culture', cards: [
        { head: 'Americanization?', text: 'fast food, films and brands spread', at: 1 },
        { head: 'Both ways', text: 'anime, Indian films, K-pop, reggae', at: 2 },
        { head: 'English', text: 'the world’s second language', at: 3, dark: true },
      ] },
    },
    {
      ch: 5, say: 'People move as well. [[1]]Workers go from Mexico and the Caribbean to the United States, [[2]]from Africa and Turkey to Europe, and from South Asia to the Persian Gulf. [[3]]Refugees flee wars, like Syrians after twenty eleven. [[4]]And villagers crowd into fast-growing megacities.',
      view: { kind: 'histmap', layout: 'map', step: 7, citiesAt: 4, routesAt: [1, 1, 2, 2, 2, 2, 3], tagsAt: 4, side: [{ text: 'To the United States', at: 1 }, { text: 'To Europe and the Gulf', at: 2 }, { text: 'Refugees from war', at: 3 }, { text: 'Megacities', at: 4, strong: true }] },
    },
    {
      ch: 6, say: 'The world shares its problems too. [[1]]Population soars, from two and a half billion in nineteen fifty to eight billion today. [[2]]Greenhouse gases warm the planet, and countries meet at Rio, Kyoto and Paris to cut them. [[3]]A vaccination campaign wipes out smallpox, [[4]]but HIV and AIDS strike sub-Saharan Africa hardest, and COVID spreads worldwide in twenty twenty.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 4, citiesAt: 2, tagsAt: 2, side: [{ text: 'Population: 2.5 → 8 billion', at: 1 }, { text: 'Climate: Rio, Kyoto, Paris', at: 2 }, { text: 'Smallpox eradicated, 1980', at: 3 }, { text: 'HIV/AIDS; COVID-19', at: 4, strong: true }] },
    },
    {
      ch: 6, say: 'And the gains of globalization are uneven. [[1]]Poverty stays concentrated in many former colonies. [[2]]Slavery is outlawed everywhere, but forced labor and child labor continue. [[3]]And disease hits the poorest countries hardest.',
      view: { kind: 'chain', title: 'Uneven gains', items: [
        { text: 'Poverty in former colonies', at: 1 }, { text: 'Forced and child labor', at: 2 }, { text: 'Disease hits the poorest hardest', at: 3 },
      ] },
    },
    {
      ch: 7, say: 'On September eleventh, two thousand one, al-Qaeda terrorists hijack four airliners and kill nearly three thousand people. [[1]]A U.S.-led coalition overthrows the Taliban in Afghanistan. [[2]]In two thousand three, the United States and its allies invade Iraq and topple Saddam Hussein. [[3]]Both wars last for years, and the Taliban return to power in twenty twenty-one.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 1, citiesAt: 0, routesAt: [1, 2], tagsAt: 3, side: [{ text: 'September 11, 2001', at: 0, strong: true }, { text: 'Afghanistan, 2001', at: 1 }, { text: 'Iraq, 2003', at: 2 }, { text: 'Taliban return, 2021', at: 3 }] },
    },
    {
      ch: 8, say: 'The United Nations, founded in nineteen forty-five, is weak at stopping wars, [[1]]but strong in health: it leads the campaign that ends smallpox. [[2]]In nineteen forty-eight, it adopts the Universal Declaration of Human Rights. [[3]]And women win new rights and lead nations, from Indira Gandhi to Margaret Thatcher.',
      view: { kind: 'cards', title: 'The UN and human rights', cards: [
        { head: 'Public health', text: 'the WHO wipes out smallpox', at: 1 },
        { head: 'Human rights', text: 'Universal Declaration, 1948', at: 2 },
        { head: 'Women', text: 'new rights; women lead nations', at: 3, dark: true },
      ] },
    },
    {
      ch: 9, say: 'Exam tip: when AP asks why the Cold War ended, give more than one cause. [[1]]The Soviet economy was stagnant. [[2]]The war in Afghanistan drained it. [[3]]Reagan’s arms buildup raised the cost of competing. [[4]]And Gorbachev chose reform instead of force.',
      view: { kind: 'table', title: 'Why the Cold War ended', rows: [
        { left: 'Economy', right: 'stagnant; huge military spending', at: 1 },
        { left: 'Afghanistan', right: 'a nine-year “bleeding wound”', at: 2 },
        { left: 'Reagan', right: 'arms buildup raises the cost', at: 3 },
        { left: 'Gorbachev', right: 'reform, not force', at: 4 },
      ] },
    },
    {
      ch: 10, say: 'Your turn! Explain one way globalization changed the economies of East Asia after nineteen forty-five. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way globalization changed the economies of East Asia after 1945.', hint: ['Name a country', 'Say what changed', 'Explain why'] },
    },
    {
      ch: 10, say: 'Here is a strong answer. [[1]]From nineteen seventy-eight, China opened Special Economic Zones to foreign investment. [[2]]Its huge supply of cheap labor drew factories from around the world. [[3]]So China became the workshop of the world and, by twenty ten, the second-largest economy.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'China opens to investment, 1978', at: 1 }, { text: 'Cheap labor draws factories', at: 2 }, { text: 'Workshop of the world', at: 3 }] },
    },
    {
      ch: 11, say: 'The whole chapter on one line. [[1]]Bretton Woods, nineteen forty-four. [[2]]The Common Market, nineteen fifty-seven. [[3]]The Soviets invade Afghanistan, nineteen seventy-nine. [[4]]The Berlin Wall opens, nineteen eighty-nine. [[5]]The Soviet Union ends, nineteen ninety-one. [[6]]The World Trade Organization, nineteen ninety-five. [[7]]And the September eleventh attacks, two thousand one.',
      view: { kind: 'timeline', range: [1935, 2015], ticks: [1940, 1960, 1980, 2000], events: [
        { year: 1944, date: '1944', label: 'Bretton Woods', at: 1, color: '#2F4A7A' }, { year: 1957, date: '1957', label: 'Common Market', at: 2, color: '#4E7A55' },
        { year: 1979, date: '1979', label: 'Afghanistan', at: 3, color: '#B5482A' }, { year: 1989, date: '1989', label: 'Wall opens', at: 4, color: '#2F4A7A' },
        { year: 1991, date: '1991', label: 'USSR ends', at: 5, color: '#B5482A' }, { year: 1995, date: '1995', label: 'WTO', at: 6, color: '#4E7A55' },
        { year: 2001, date: '2001', label: 'Sept. 11', at: 7, color: '#B5482A' },
      ] },
    },
    {
      ch: 11, say: 'Recap. [[1]]The Cold War ended as the Soviet economy failed, the Afghan war drained it, and Gorbachev chose reform. [[2]]New institutions and technology built a global economy, led by the growth of Asia. [[3]]Goods, cultures and people crossed borders, but the gains were uneven. [[4]]And shared problems, from climate change to pandemics, pushed nations to work together. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'The Cold War ends, 1989–1991.', at: 1 },
        { text: 'A global economy; Asia rises.', at: 2 },
        { text: 'Goods, cultures and people cross borders, unevenly.', at: 3 },
        { text: 'Shared problems push nations to cooperate.', at: 4 },
      ] },
    },
  ],
}
