// World History story video · Act 4: Worlds apart, then connected (chapters 20, 21 and 22).
// Facts come from the chapter review data (Bentley & Ziegler, Traditions & Encounters 5e). Maps come from the history site.
export default {
  id: 'act4',
  tag: 'WORLD HISTORY STORY · ACT 4 · WORLDS APART, THEN CONNECTED',
  chapters: ['Americas', 'Horizons', 'Oceans', 'Act recap'],
  layouts: { m20: { type: 'histmap', chapter: 20 }, m21: { type: 'histmap', chapter: 21 }, m22: { type: 'histmap', chapter: 22 } },
  scenes: [
    // ---------- Act opener ----------
    {
      ch: 0, say: 'Imagine whole worlds that have barely met. Then travel, plague and ocean voyages tie them together. Who gains, and who pays?',
      view: { kind: 'title', kicker: 'ACT 4 · c. 900 – 1800 CE', title: 'Worlds apart,', em: 'then connected', sub: 'Chapters 20, 21 and 22' },
    },

    // ---------- Chapter 20: the Americas and Oceania before conquest ----------
    {
      ch: 0, say: 'Cross the oceans before European conquest. These societies have their own governments, cities and histories.',
      view: { kind: 'title', kicker: 'CHAPTER 20 · c. 900 – 1500 CE', title: 'The Americas', em: 'before conquest', sub: 'Aztec, Inca, North America and Oceania' },
    },
    {
      ch: 0, say: '[[1]]From Tenochtitlan, a lake island city, the Mexica lead the Aztec alliance with Texcoco and Tlacopan. [[2]]Conquered towns send tribute, goods and labor, making enemies who later help Spanish forces. [[3]]Warrior elites and priests rank high, calpulli are communal groups, and Huitzilopochtli is the patron god. [[4]]Chinampas, raised farm beds built in lakes, feed the city.',
      view: { kind: 'histmap', layout: 'm20', step: 1, landsAt: 0, citiesAt: 1, tagsAt: 2, side: [{ text: 'Triple Alliance: three cities', at: 1, strong: true }, { text: 'Tribute makes enemies', at: 2 }, { text: 'Calpulli · Huitzilopochtli · chinampas', at: 3 }] },
    },
    {
      ch: 0, say: 'In the Andes, [[1]]from fourteen thirty-eight, Pachacuti expands the Inca empire from Cuzco. [[2]]Roads, storehouses and quipu, knotted cords, hold it together, and the ruler claims a link to the sun. [[3]]Each ayllu, a community organizing land, kinship and labor, serves the state, which collects goods and hands them out: redistribution.',
      view: { kind: 'histmap', layout: 'm20', step: 4, landsAt: 1, citiesAt: 1, routesAt: [2], tagsAt: 2, side: [{ text: 'Pachacuti expands from 1438', at: 1, strong: true }, { text: 'Roads · quipu · sun god Inti', at: 2 }, { text: 'Ayllu labor → redistribution', at: 3 }] },
    },
    {
      ch: 0, say: '[[1]]Pueblo peoples farm and live in adobe and stone homes, and Iroquois live in eastern woodlands. [[2]]Cahokia anchors mound building and river trade. [[3]]In Oceania, New Guinea farms, Aboriginal Australian peoples manage land, and Polynesian islanders form chiefdoms with marae, ceremonial places.',
      view: { kind: 'cards', title: 'Not only two empires', cards: [
        { head: 'Pueblo peoples', text: 'farming, adobe and stone homes', at: 1 },
        { head: 'Iroquois', text: 'eastern woodland communities', at: 1 },
        { head: 'Cahokia', text: 'mound-building society, river trade', at: 2 },
        { head: 'Oceania', text: 'New Guinea, Australia, Polynesian chiefs, marae', at: 3, dark: true },
      ] },
    },
    {
      ch: 0, say: '[[1]]Local environments shape farming, [[2]]surpluses follow, [[3]]cities and organized labor grow, [[4]]empires or chiefdoms form, [[5]]and each region builds its own rule.',
      view: { kind: 'chain', title: 'From environment to rule', items: [
        { text: 'Local environmental adaptations', at: 1 }, { text: 'Agricultural surpluses', at: 2 }, { text: 'Cities and organized labor', at: 3 },
        { text: 'Large empires or chiefdoms', at: 4 }, { text: 'Distinct regional systems of rule', at: 5 },
      ] },
    },
    {
      ch: 0, say: 'Careful! [[1]]Aztec is Mexico, Inca is the Andes. [[2]]Quipu are not an alphabet. [[3]]No alphabet does not mean no complex government.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Aztec = central Mexico · Inca = the Andes', at: 1 },
        { head: 'Careful!', text: 'Quipu are knotted cords, not an alphabet', at: 2 },
        { head: 'Careful!', text: 'No alphabet ≠ no complex government', at: 3 },
      ] },
    },
    {
      ch: 0, say: 'A strong answer says: [[1]]both demand goods or labor. [[2]]Aztec rulers rely on tribute, [[3]]while Inca rulers organize labor and redistribution centrally.',
      view: { kind: 'chain', title: 'Exam focus: Aztec and Inca rule', items: [
        { text: 'Claim: both demand goods or labor', at: 1 }, { text: 'Aztec: tribute from conquered towns', at: 2 },
        { text: 'Inca: centralized labor, redistribution', at: 3 }, { text: 'Roads, quipu, labor show Inca power', at: 3 },
      ] },
    },
    {
      ch: 0, say: 'Remember. [[1]]Aztec, lake city and tribute. Inca, mountain roads and organized labor.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'Aztec: lake city and tribute. Inca: mountain roads and organized labor.', at: 1, dark: true }] },
    },

    // ---------- Chapter 21: expanding horizons ----------
    {
      ch: 1, say: 'Now connect the regional stories. Travel creates opportunity, but also a devastating fourteenth century crisis.',
      view: { kind: 'title', kicker: 'CHAPTER 21 · c. 1300 – 1498 CE', title: 'Expanding horizons:', em: 'networks, plague, recovery', sub: 'Afro-Eurasian networks and the Atlantic' },
    },
    {
      ch: 1, say: 'Silk Roads, Indian Ocean ships and Saharan caravans carry ideas and crops. [[1]]Marco Polo serves the Mongols. [[2]]Ibn Battuta, a Muslim scholar, works as a judge. [[3]]Rabban Sauma is a diplomat, John of Montecorvino a missionary.',
      view: { kind: 'histmap', layout: 'm21', step: 1, landsAt: 0, routesAt: [1, 1, 1, 1, 2], citiesAt: 1, side: [{ text: 'Marco Polo: merchants, Mongols', at: 1 }, { text: 'Ibn Battuta: scholar, judge', at: 2 }, { text: 'Accounts differ; none is unbiased', at: 3, strong: true }] },
    },
    {
      ch: 1, say: '[[1]]The Black Death, a plague pandemic, spreads along those routes. [[2]]It reaches Mediterranean Europe in thirteen forty-seven with enormous losses. [[3]]Labor becomes scarce, so surviving workers may demand better pay, [[4]]but rulers’ attempts to freeze wages can provoke unrest.',
      view: { kind: 'histmap', layout: 'm21', step: 3, landsAt: 1, routesAt: [1], tagsAt: 2, citiesAt: 1, side: [{ text: 'Black Death reaches Europe, 1347', at: 2, strong: true }, { text: 'Labor scarce: pay demands may rise', at: 3 }, { text: 'Wage freezes may spark unrest', at: 4 }] },
    },
    {
      ch: 1, say: '[[1]]In thirteen sixty-eight, Hongwu founds the Ming dynasty, ending Mongol rule, and rebuilds Confucian institutions.       [[2]]Beginning under Yongle, Zheng He leads Indian Ocean voyages from fourteen oh five to fourteen thirty-three. [[3]]Northern priorities and changing court policy help end the expeditions.',
            view: { kind: 'histmap', layout: 'm21', step: 4, landsAt: 1, routesAt: [2], tagsAt: 3, citiesAt: 2, side: [{ text: '1368: Hongwu founds the Ming', at: 1, strong: true }, { text: '1405–1433: Zheng He sails', at: 2 }, { text: 'Northern priorities end voyages', at: 3 }] },
    },
    {
      ch: 1, say: '[[1]]European rulers compete, and Ferdinand and Isabella join dynasties by marriage. [[2]]The Renaissance revives classical learning and arts. [[3]]Humanism studies classical texts and human conduct, often within Christianity.',
      view: { kind: 'cards', title: 'Europe rebuilds', cards: [
        { head: 'Ferdinand + Isabella', text: 'marriage joins dynastic interests', at: 1 },
        { head: 'Renaissance', text: 'revival of classical learning and arts', at: 2 },
        { head: 'Humanism', text: 'classical texts, history, human conduct', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Portugal sails south for gold and direct Asian trade, and Atlantic islands grow sugar using coerced labor. [[1]]Dias rounds Africa in fourteen eighty-eight.',
      view: { kind: 'histmap', layout: 'm21', step: 5, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 0, side: [{ text: 'Portugal sails south for gold', at: 0, strong: true }, { text: 'Atlantic sugar: coerced labor', at: 0 }, { text: '1488: Dias rounds Africa', at: 1, strong: true }] },
    },
    {
      ch: 1, say: '[[1]]Columbus reaches the Caribbean in fourteen ninety-two, [[2]]and da Gama reaches India in fourteen ninety-eight.',
      view: { kind: 'histmap', layout: 'm21', step: 6, landsAt: 0, routesAt: [1, 2, 0, 0], citiesAt: 1, side: [{ text: '1492: Columbus, Caribbean', at: 1 }, { text: '1498: Da Gama reaches India', at: 2, strong: true }] },
    },
    {
      ch: 1, say: '[[1]]Denser connections link Afro-Eurasia, [[2]]plague spreads along them, [[3]]labor shortages and strain follow, [[4]]states rebuild differently, [[5]]and some launch sea voyages.',
      view: { kind: 'chain', title: 'From networks to voyages', items: [
        { text: 'Denser Afro-Eurasian connections', at: 1 }, { text: 'Plague spreads', at: 2 }, { text: 'Labor shortages and social strain', at: 3 },
        { text: 'States rebuild in different ways', at: 4 }, { text: 'Major maritime expeditions', at: 5 },
      ] },
    },
    {
      ch: 1, say: 'Careful! [[1]]Humanism does not automatically mean atheism. [[2]]Zheng He did not discover empty oceans, but sailed among established trading societies.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Humanism does not automatically mean atheism', at: 1 },
        { head: 'Careful!', text: 'Zheng He sailed among established trading societies', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'A strong answer says: [[1]]Zheng He’s fleets projected Ming prestige and diplomatic authority. [[2]]Portuguese expeditions also sought wealth and Christian influence, but especially direct access to Asian trade.',
      view: { kind: 'table', title: 'Exam focus: Ming vs Portuguese voyages', rows: [
        { left: 'Claim', right: 'Ming: state prestige. Portugal: direct Asian trade', at: 1 },
        { left: 'Evidence', right: 'Zheng He, 1405–1433 · Dias 1488 · Da Gama 1498', at: 1 },
        { left: 'Explain', right: 'Both mixed motives: wealth, influence, prestige', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'Remember. [[1]]Networks, then plague, then recovery, then competing choices about exploration.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'Networks → plague → recovery → competing choices about exploration.', at: 1, dark: true }] },
    },

    // ---------- Chapter 22: oceans become global connections ----------
    {
      ch: 2, say: 'Now board an ocean-going ship. The Atlantic crossings connect biological and commercial worlds that grew up apart.',
      view: { kind: 'title', kicker: 'CHAPTER 22 · c. 1450 – 1800 CE', title: 'Oceans become', em: 'global connections', sub: 'Atlantic, Indian and Pacific worlds' },
    },
    {
      ch: 2, say: 'European sailors adapt compasses, rudders and charts borrowed from many societies. [[1]]Lateen sails help steering, and the volta do mar uses Atlantic winds for the trip home. [[2]]Profit, luxury goods and Christian expansion drive Columbus and da Gama. [[3]]Balboa sees the Pacific in fifteen thirteen, and after Magellan dies, Elcano completes the first voyage around the world.',
      view: { kind: 'histmap', layout: 'm22', step: 3, landsAt: 0, routesAt: [3], tagsAt: 3, citiesAt: 1, side: [{ text: 'Lateen sails · volta do mar', at: 1 }, { text: '1492 Columbus · 1498 Da Gama', at: 2, strong: true }, { text: 'Balboa 1513 · Magellan–Elcano', at: 3 }] },
    },
    {
      ch: 2, say: '[[1]]Maize and potatoes travel from the Americas to Afro-Eurasia. [[2]]Horses, pigs, wheat and sugarcane go the other way, [[3]]and so does smallpox, devastating people with no prior exposure. [[4]]This movement of plants, animals, people and germs is the Columbian Exchange, with unequal effects.',
      view: { kind: 'cards', title: 'The Columbian Exchange', cards: [
        { head: 'From the Americas', text: 'maize, potatoes, cassava', at: 1 },
        { head: 'To the Americas', text: 'horses, cattle, pigs, wheat, sugarcane', at: 2 },
        { head: 'Smallpox', text: 'devastates people with no prior exposure', at: 3 },
        { head: 'Unequal effects', text: 'new foods aid growth; Indigenous losses are huge', at: 4, dark: true },
      ] },
    },
    {
      ch: 2, say: '[[1]]American silver crosses the Pacific on Manila galleons, Spanish ships linking Mexico and the Philippines, and buys Asian goods. [[2]]Chinese demand for silver ties American mining labor to distant markets. Forced African migration also reshapes societies.',
      view: { kind: 'histmap', layout: 'm22', step: 4, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 1, side: [{ text: 'Manila galleons, 1565–1815', at: 1, strong: true }, { text: 'Silver → Asia · silk, porcelain ←', at: 1 }, { text: 'China’s silver demand links miners', at: 2 }] },
    },
    {
      ch: 2, say: '[[1]]Portugal holds strategic ports and tolls, a trading-post empire. [[2]]Spain conquers American land and the Philippines, and Russia crosses Siberia for furs. [[3]]The Dutch VOC and English East India Company are each a joint-stock company, owned by investors who share risks and profits.',
      view: { kind: 'histmap', layout: 'm22', step: 5, landsAt: 1, tagsAt: 3, citiesAt: 1, side: [{ text: 'Portugal: trading-post empire', at: 1, strong: true }, { text: 'Spain: Americas · Russia: Siberia', at: 2 }, { text: 'VOC, EIC: joint-stock companies', at: 3 }] },
    },
    {
      ch: 2, say: '[[1]]Sailing knowledge and state support launch voyages, [[2]]the Columbian Exchange follows, [[3]]and silver links the globe. [[4]]Rivalry and environmental damage follow, including the Seven Years’ War.',
      view: { kind: 'chain', title: 'From ships to a global economy', items: [
        { text: 'Maritime knowledge and state support', at: 1 }, { text: 'Interoceanic voyages', at: 1 }, { text: 'Columbian Exchange', at: 2 },
        { text: 'Global silver and commodity networks', at: 3 }, { text: 'Imperial rivalry, Seven Years’ War, 1756–1763', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'Careful! [[1]]Potatoes went from the Americas, horses to the Americas. [[2]]Trade did not give Europeans control of all Asia.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Potatoes came FROM the Americas; horses went TO them', at: 1 },
        { head: 'Careful!', text: 'Global trade ≠ European control of all Asia', at: 2 },
      ] },
    },
    {
      ch: 2, say: 'A strong answer says: [[1]]Spanish American silver crossed the Pacific on Manila galleons. [[2]]It bought Asian goods, because Chinese demand was strong. [[3]]So American miners were linked to Asian markets.',
      view: { kind: 'chain', title: 'Exam focus: American silver and global trade', items: [
        { text: 'Claim: silver linked distant markets', at: 1 }, { text: 'Evidence: Manila galleons crossed the Pacific', at: 1 },
        { text: 'Silver bought Asian goods; China wanted it', at: 2 }, { text: 'American miners tied to Asian consumers', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Remember. [[1]]After fourteen ninety-two, crops, animals, people, germs, and silver, cross oceans.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'After 1492: crops, animals, people, germs—and silver—cross oceans.', at: 1, dark: true }] },
    },

    // ---------- Act closer ----------
    {
      ch: 3, say: '[[1]]Black Death, thirteen forty-seven. [[2]]Ming, thirteen sixty-eight. [[3]]Zheng He, fourteen oh five. [[4]]Inca expansion, fourteen thirty-eight. [[5]]Columbus, fourteen ninety-two. [[6]]Da Gama, fourteen ninety-eight. Over the following centuries, the Atlantic, Indian and Pacific oceans become increasingly connected, and Europe itself is about to be torn apart and rebuilt by new ideas about faith, government and knowledge.',
      view: { kind: 'timeline', range: [1330, 1520], ticks: [1350, 1400, 1450], events: [
        { year: 1347, date: '1347', label: 'Black Death', at: 1, color: '#B5482A' },
        { year: 1368, date: '1368', label: 'Ming founded', at: 2, color: '#2F4A7A' },
        { year: 1405, date: '1405–1433', label: 'Zheng He sails', at: 3, color: '#2F4A7A' },
        { year: 1438, date: '1438', label: 'Inca expand', at: 4, color: '#4E7A55' },
        { year: 1492, date: '1492', label: 'Columbus', at: 5, color: '#B5482A' },
        { year: 1498, date: '1498', label: 'Da Gama', at: 6, color: '#B5482A' },
      ] },
    },
  ],
}
