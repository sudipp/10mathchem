// World History story video · Act 5: The price of connection (chapters 23, 24, 25).
// Facts come from the chapter review data (chapters11-25.json); maps come from the history site.
export default {
  id: 'act5',
  tag: 'WORLD HISTORY STORY · ACT 5 · THE PRICE OF CONNECTION',
  chapters: ['Europe', 'Colonies', 'Atlantic', 'Act recap'],
  layouts: { m23: { type: 'histmap', chapter: 23 }, m24: { type: 'histmap', chapter: 24 }, m25: { type: 'histmap', chapter: 25 } },
  scenes: [
    // ---------- Act opener ----------
    {
      ch: 0, say: 'Ships now tie the oceans together, but connection sends a bill. Who gained, and who paid?',
      view: { kind: 'title', kicker: 'ACT 5 · c. 1500 – 1800s', title: 'The price', em: 'of connection', sub: 'Chapters 23, 24 and 25' },
    },

    // ---------- Chapter 23: Europe transformed ----------
    {
      ch: 0, say: 'Ocean voyages change Europe, but fights over belief, government and knowledge change it from within.',
      view: { kind: 'title', kicker: 'CHAPTER 23 · c. 1500 – 1700s CE', title: 'Europe', em: 'transformed', sub: 'Faith, power, science and money' },
    },
    {
      ch: 0, say: 'In fifteen seventeen, Martin Luther challenges church practices tied to indulgences, which reduce punishment for sin in Catholic teaching. [[1]]Printing spreads his criticism. [[2]]Calvin builds Reformed teachings in Geneva. [[3]]The Council of Trent answers, but Western Christianity stays divided.',
      view: { kind: 'histmap', layout: 'm23', step: 0, routesAt: [1, 1, 1, 2, 2, 2, 2], tagsAt: 1, citiesAt: 1, side: [
        { text: '1517: Luther and indulgences', at: 0, strong: true }, { text: 'Calvin · Henry VIII breaks with Rome', at: 2 }, { text: 'Trent 1545–1563 · Loyola’s Jesuits', at: 3 },
      ] },
    },
    {
      ch: 0, say: 'The Thirty Years’ War, from sixteen eighteen to sixteen forty-eight, devastates central Europe. [[1]]The Peace of Westphalia strengthens sovereignty: a state’s claim to authority over its own territory.',
      view: { kind: 'histmap', layout: 'm23', step: 4, landsAt: 1, citiesAt: 1, side: [
        { text: 'Thirty Years’ War, 1618–1648', at: 0, strong: true }, { text: '1648: Peace of Westphalia', at: 1, strong: true }, { text: 'Charles V: no lasting dominance', at: 1 },
      ] },
    },
    {
      ch: 0, say: '[[1]]France, under Richelieu and Louis the Fourteenth, shows absolutism: power concentrated in the ruler, though practical limits remained. [[2]]England limits its king through Parliament after sixteen eighty-eight to sixteen eighty-nine. [[3]]Peter the Great reforms Russia, and Catherine expands its empire.',
      view: { kind: 'table', title: 'Absolutism vs constitutionalism', rows: [
        { left: 'France', right: 'Richelieu, Louis XIV: absolutism, divine right', at: 1 },
        { left: 'England · Dutch', right: 'Parliament limits the king, 1688–1689; Dutch republic; participation restricted', at: 2 },
        { left: 'Russia', right: 'Peter builds St. Petersburg; Catherine expands; Pugachev limits serf reform', at: 3 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Copernicus, Kepler, Galileo and Newton explain nature through observation and mathematics. [[2]]The Enlightenment applies reason and criticism to society. [[3]]Locke writes on rights, Montesquieu on divided power, Voltaire on toleration.',
      view: { kind: 'histmap', layout: 'm23', step: 7, tagsAt: 1, citiesAt: 1, side: [
        { text: 'Copernicus to Newton: new models', at: 1, strong: true }, { text: 'Du Châtelet explains Newton', at: 1 }, { text: 'Enlightenment: reason, rights', at: 2 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Capitalism relies on private investment and markets. [[2]]Putting-out and joint-stock firms spread work and risk. [[3]]Old inequalities persist.',
      view: { kind: 'cards', cards: [
        { head: 'Capitalism', text: 'private investment and market exchange', at: 1 },
        { head: 'Putting-out · joint-stock', text: 'merchants supply work; investors share risk', at: 2 },
        { head: 'Old inequalities persist', text: 'women and poorer people; witch hunts', at: 3, dark: true },
      ] },
    },
    {
      ch: 0, say: '[[1]]Print spreads criticism. [[2]]Conflict follows. [[3]]States assert authority. [[4]]Monarchies take different forms. [[5]]Science challenges old ideas.',
      view: { kind: 'chain', title: 'Europe transformed', items: [
        { text: 'Print spreads religious criticism', at: 1 }, { text: 'Reformation and religious conflict', at: 2 }, { text: 'States assert independent authority', at: 3 },
        { text: 'Different forms of monarchy develop', at: 4 }, { text: 'Science and reason challenge old ideas', at: 5 },
      ] },
    },
    {
      ch: 0, say: 'Careful! These four overlap, but are not one event. [[1]]The Renaissance renewed classical learning. [[2]]The Reformation divided and reformed religion. [[3]]Science is not the Enlightenment.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Renaissance = renewed classical learning', at: 1 },
        { head: 'Careful!', text: 'Reformation = religious division and reform', at: 2 },
        { head: 'Careful: science ≠ Enlightenment', text: 'Scientific Revolution: nature; Enlightenment: society', at: 3 },
      ] },
    },
    {
      ch: 0,       say: 'A strong answer says [[1]]printing spread Luther’s criticism quickly. [[2]]Princes saw opportunities to resist outside religious control. [[3]]So Western Christianity became permanently divided.',
      view: { kind: 'chain', title: 'Exam focus: how printing aided the Reformation', items: [
              { text: 'Claim: printing spread Luther’s criticism', at: 1 }, { text: 'Evidence: princes resist outside control', at: 2 }, { text: 'Why it matters: Christianity stays divided', at: 3 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Remember: Europe debates who interprets faith, who rules the state, who defines truth. Now cross the ocean.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'Europe debates: who interprets faith, who rules the state, who defines truth?', at: 1, dark: true }] },
    },

    // ---------- Chapter 24: colonial Americas and Oceania ----------
    {
      ch: 1, say: 'Remember the Americas before the ships came? Now conquest and colonization transform them.',
      view: { kind: 'title', kicker: 'CHAPTER 24 · c. 1492 – 1800 CE', title: 'Colonial Americas', em: 'and Oceania', sub: 'Conquest, labor and new societies' },
    },
    {
      ch: 1, say: 'Spanish demands for gold and labor devastate the Taíno. [[1]]In fifteen twenty-one, Cortés defeats the Aztec state. [[2]]In fifteen thirty-two and thirty-three, Pizarro attacks the Inca. [[3]]Indigenous allies, disease and civil conflict all mattered.',
      view: { kind: 'histmap', layout: 'm24', step: 1, routesAt: [1, 1, 2, 2], tagsAt: 3, side: [
        { text: '1521: Aztec capital falls', at: 1, strong: true }, { text: '1532–1533: Inca center falls', at: 2, strong: true }, { text: 'Resistance did not simply vanish', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Spain sets up viceroys and royal courts called audiencias. [[2]]The Treaty of Tordesillas, fourteen ninety-four, divides Spanish and Portuguese claims without Indigenous consent. [[3]]Silver and sugar drive the economies.',
      view: { kind: 'histmap', layout: 'm24', step: 2, landsAt: 1, citiesAt: 1, routesAt: [2], tagsAt: 3, side: [
        { text: 'Spanish America: viceroys', at: 1, strong: true }, { text: 'Tordesillas 1494 · Brazil: sugar', at: 2, strong: true }, { text: 'North: furs; tobacco, rice, indigo', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]The encomienda grants colonists claims to Indigenous tribute or labor. [[2]]The Spanish adapt an already compulsory Andean labor service into the mita, a colonial draft, especially for mining. [[3]]A hacienda is a large estate. [[4]]African slavery treats people as property.',
      view: { kind: 'table', title: 'Labor systems', rows: [
        { left: 'Encomienda', right: 'claims to Indigenous tribute or labor', at: 1 },
        { left: 'Mita', right: 'coerced labor draft, especially mining', at: 2 },
        { left: 'Hacienda', right: 'large estate; debt peonage ties workers', at: 3 },
        { left: 'Slavery · indenture', right: 'people as property · service for a term', at: 4 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Peninsulares are Iberian-born, creoles American-born of European ancestry, and mestizos of mixed Indigenous and European ancestry. [[2]]The Pueblo Revolt of sixteen eighty expels Spanish colonists for a time.',
      view: { kind: 'cards', cards: [
        { head: 'Peninsulares', text: 'Iberian-born', at: 1 },
        { head: 'Creoles', text: 'American-born, European ancestry', at: 1 },
        { head: 'Mestizos', text: 'mixed Indigenous and European ancestry', at: 1 },
        { head: 'Resistance', text: 'Pueblo Revolt 1680 · Túpac Amaru · petitions', at: 2, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Missionaries spread Christianity, yet traditions blend, as with Guadalupe. [[1]]Cook reaches Botany Bay in seventeen seventy and Hawaii in seventeen seventy-eight. [[2]]British convict settlement in Australia begins in seventeen eighty-eight.',
      view: { kind: 'histmap', layout: 'm24', step: 7, landsAt: 2, tagsAt: 1, routesAt: [1, 1, 2], citiesAt: 1, side: [
        { text: 'Dutch sailors record the coast', at: 0 }, { text: 'Cook: Botany Bay 1770 · Hawaiʻi 1778', at: 1, strong: true }, { text: '1788: British convict settlement', at: 2 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Conquest and disease. [[2]]Government and labor demands. [[3]]Silver, sugar and exports. [[4]]Mixed hierarchies. [[5]]Resistance and adaptation.',
      view: { kind: 'chain', title: 'Colonial Americas', items: [
        { text: 'Conquest and epidemic disease', at: 1 }, { text: 'Colonial government and labor demands', at: 2 }, { text: 'Silver, sugar and other exports', at: 3 },
        { text: 'Hierarchical mixed societies', at: 4 }, { text: 'Resistance and cultural adaptation', at: 5 },
      ] },
    },
    {
      ch: 1, say: 'Careful! [[1]]Encomienda, mita and slavery are related, but not identical. [[2]]And in Spanish America, creole meant an American-born person of European ancestry. The word can also name a language.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Encomienda, mita and slavery are not identical', at: 1 },
        { head: 'Careful!', text: 'In Spanish America: American-born, European ancestry', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'A strong answer: one continuity, one change. [[1]]Compulsory labor continued through the mita. [[2]]But Spanish rule redirected it toward colonial mining, [[3]]serving imperial extraction and silver markets.',
      view: { kind: 'chain', title: 'Exam focus: Andean labor, continuity and change', items: [
        { text: 'Continuity: compulsory labor, the mita', at: 1 }, { text: 'Change: redirected toward colonial mining', at: 2 }, { text: 'Why it matters: served empire and silver', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Remember: conquest, then coerced labor, then export wealth, then unequal societies and resistance.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'Conquest → coerced labor → export wealth → unequal societies and resistance.', at: 1, dark: true }] },
    },

    // ---------- Chapter 25: Africa and the Atlantic world ----------
    {
      ch: 2, say: 'Silver and sugar have a human cost. Follow the Atlantic system from African communities to plantations, and to the people who resist.',
      view: { kind: 'title', kicker: 'CHAPTER 25 · c. 1500 – 1800s CE', title: 'Africa and', em: 'the Atlantic world', sub: 'States, slavery and resistance' },
    },
    {
      ch: 2, say: '[[1]]Sunni Ali expands Songhay, but Moroccan gunpowder forces help defeat it in fifteen ninety-one. [[2]]Timbuktu is an Islamic scholarly center.',
      view: { kind: 'histmap', layout: 'm25', step: 0, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 2, side: [
        { text: 'Sunni Ali expands Songhay', at: 0, strong: true }, { text: '1591: Moroccan gunpowder wins', at: 1 }, { text: 'Timbuktu · Fulani reform', at: 2 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Kongo’s Afonso the First adopts Christianity but protests slave trade abuses. [[2]]Queen Nzinga resists Portuguese expansion. [[3]]Kimpa Vita’s Antonian movement reads Christianity in Kongolese terms.',
      view: { kind: 'histmap', layout: 'm25', step: 2, landsAt: 1, routesAt: [1, 3, 3], tagsAt: 2, citiesAt: 1, side: [
        { text: 'Afonso I: Christian, protests abuses', at: 1, strong: true }, { text: 'Queen Nzinga resists Portugal', at: 2 }, { text: 'Kimpa Vita: Antonian movement', at: 3 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Plantation demand, European shipping and capital, and African supply networks expand forced migration. [[2]]Slavery existed earlier, but now it reaches exceptional scale, with hereditary, racialized bondage. [[3]]Some African regions lose many young adults.',
      view: { kind: 'histmap', layout: 'm25', step: 5, routesAt: [1, 2, 3, 3, 3], tagsAt: 1, citiesAt: 1, side: [
        { text: 'Demand, shipping, supply networks', at: 1, strong: true }, { text: 'Earlier slavery, not this scale', at: 2 }, { text: 'Regions lose young adults', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'The Middle Passage is the forced Atlantic crossing. [[1]]Roughly twelve and a half million people were embarked, and about ten point seven million survived. [[2]]Brazil and the Caribbean received far more than mainland North America. Figures vary with definition.',
      view: { kind: 'cards', title: 'The Middle Passage: the scale', cards: [
        { head: '≈ 12.5 million', text: 'people embarked over the whole trade', at: 1, dark: true },
        { head: '≈ 10.7 million', text: 'survived the crossing', at: 1 },
        { head: 'Brazil + Caribbean', text: 'far more than mainland North America', at: 2 },
        { head: 'Figures vary', text: 'with period and definition', at: 2 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Enslaved people shape a diaspora: a people scattered from their homeland. [[2]]They resist by flight, sabotage and revolt, and form Maroon communities. [[3]]The Haitian Revolution runs from seventeen ninety-one to eighteen oh four. [[4]]Abolition ends trading or slavery, so say which: Britain bans its trade in eighteen oh seven, Brazil ends slavery in eighteen eighty-eight.',
      view: { kind: 'table', title: 'Resistance and abolition', rows: [
        { left: 'Diaspora', right: 'dispersed people and their descendants’ communities', at: 1 },
        { left: 'Maroon', right: 'community of people escaping slavery', at: 2 },
        { left: 'Haiti', right: 'revolution 1791–1804, then independence', at: 3 },
        { left: 'Abolition', right: 'say which: British trade ban 1807; Brazil 1888', at: 4 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Plantation demand rises. [[2]]Forced migration expands. [[3]]Violence and disruption follow. [[4]]Diaspora cultures and resistance grow. [[5]]Revolution and contested abolition.',
      view: { kind: 'chain', title: 'Atlantic slavery', items: [
        { text: 'Plantation demand rises', at: 1 }, { text: 'Capture and forced Atlantic migration expand', at: 2 }, { text: 'Violence and social disruption', at: 3 },
        { text: 'African diaspora cultures and resistance', at: 4 }, { text: 'Revolution and contested abolition', at: 5 },
      ] },
    },
    {
      ch: 2, say: 'Careful! [[1]]Most enslaved Africans did not arrive in what became the United States. [[2]]A trade ban is not emancipation. [[3]]African supply networks do not erase European demand.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Most did NOT arrive in what became the US', at: 1 },
        { head: 'Careful!', text: 'A trade ban is NOT emancipation', at: 2 },
        { head: 'Careful!', text: 'African supply does not erase European demand', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'A strong answer says [[1]]people escaped and formed Maroon communities, [[2]]outside plantation control. [[3]]They challenged owners’ authority and protected family and culture. Resistance was not rare.',
      view: { kind: 'chain', title: 'Exam focus: resistance beyond large revolts', items: [
        { text: 'Claim: escape and form Maroon communities', at: 1 }, { text: 'Evidence: settlements outside owner control', at: 2 }, { text: 'Why it matters: autonomy, family, culture', at: 3 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Remember: Atlantic slavery moves from demand to forced migration, exploitation, resistance and uneven abolition.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'Atlantic slavery: demand → forced migration → exploitation → resistance → uneven abolition.', at: 1, dark: true }] },
    },

    // ---------- Act closer ----------
    {
      ch: 3, say: '[[1]]Fifteen seventeen, Luther. [[2]]Fifteen twenty-one, the Aztec capital. [[3]]Sixteen forty-eight, Westphalia. [[4]]Sixteen eighty-eight, the Glorious Revolution. [[5]]Seventeen ninety-one, Haiti rises. [[6]]Eighteen oh seven, the trade ban. And that is how a world of separate regions became one connected world, with enormous gains for some and terrible costs for others. Now let us pull the whole story together.',
      view: { kind: 'timeline', range: [1490, 1830], ticks: [1500, 1600, 1700], events: [
        { year: 1517, date: '1517', label: 'Luther', at: 1, color: '#2F4A7A' },
        { year: 1521, date: '1521', label: 'Aztec capital', at: 2, color: '#B5482A' },
        { year: 1648, date: '1648', label: 'Westphalia', at: 3, color: '#2F4A7A' },
        { year: 1688, date: '1688–89', label: 'Glorious Rev.', at: 4, color: '#2F4A7A' },
        { year: 1791, date: '1791–1804', label: 'Haiti rises', at: 5, color: '#4E7A55' },
        { year: 1807, date: '1807', label: 'Trade ban', at: 6, color: '#B5482A' },
      ] },
    },
  ],
}
