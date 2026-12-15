// History · Chapter 27 video: The Islamic empires. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 27). Maps come from the history site (src/geo).
export default {
  id: '01-islamic-empires',
  tag: 'WORLD HISTORY · CHAPTER 27 · THE ISLAMIC EMPIRES',
  chapters: ['Ottomans', 'Ottoman peak', 'Safavids', 'Mughals', 'Aurangzeb', 'Ruling', 'Faiths', 'Decline', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 27 } },
  scenes: [
    {
      ch: 0, say: 'How did three Muslim dynasties use gunpowder, religion and trade to rule huge, diverse empires? And why had all three weakened by the seventeen hundreds? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 27 · c. 1300 – 1800 CE', title: 'The Islamic', em: 'empires', sub: 'Ottomans, Safavids and Mughals' },
    },
    {
      ch: 0, say: 'By sixteen hundred, three Muslim empires stretch from the Danube to the Bay of Bengal. [[1]]The Sunni Ottomans rule Anatolia, the Balkans and the Arab lands. [[2]]The Shiite Safavids rule Iran. [[3]]And the Mughals rule most of India. All three are gunpowder empires, built by armies with guns and cannon.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, tagsAt: 3, side: [{ text: 'Ottomans: Sunni', at: 1 }, { text: 'Safavids: Shiite', at: 2 }, { text: 'Mughals: India', at: 3 }, { text: 'Gunpowder empires', at: 3, strong: true }] },
    },
    {
      ch: 0, say: 'It starts around thirteen hundred, when a Turkish leader named Osman leads ghazis, Muslim holy warriors, on the Byzantine frontier. [[1]]His successors cross into Europe in thirteen fifty-four. [[2]]In the Balkans they take Christian boys in the devshirme, and train them as loyal Janissary soldiers. [[3]]And in fourteen fifty-three, Mehmed the Second’s cannon smash the walls of Constantinople. It becomes Istanbul, the Ottoman capital.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, routesAt: [1, 3, 3], tagsAt: 2, side: [{ text: 'Osman’s ghazis, c. 1300', at: 0 }, { text: 'Into Europe, 1354', at: 1 }, { text: 'Devshirme → Janissaries', at: 2 }, { text: 'Constantinople falls, 1453', at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'Selim the First conquers Syria and Egypt in fifteen sixteen and fifteen seventeen, [[1]]making the Ottomans guardians of Mecca and Medina. [[2]]Then Süleyman the Magnificent crushes Hungary at Mohács, and in fifteen twenty-nine he besieges Vienna. [[3]]The siege fails, but Süleyman’s navy rules the eastern Mediterranean.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [2, 0], tagsAt: 3, side: [{ text: 'Selim I takes Egypt, 1517', at: 0 }, { text: 'Guardians of Mecca and Medina', at: 1 }, { text: 'Mohács 1526; Vienna 1529', at: 2, strong: true }, { text: 'Navy rules the sea', at: 3 }] },
    },
    {
      ch: 2, say: 'In Iran, a Sufi order from Ardabil becomes a Shiite army, the qizilbash, or red heads. [[1]]In fifteen oh one their teenage leader Ismail takes Tabriz, makes himself shah, and declares Twelver Shiism the official religion. [[2]]The Sunni Ottomans call him a heretic, and in fifteen fourteen, at Chaldiran, Ottoman guns destroy his cavalry. [[3]]Later, Shah Abbas the Great rebuilds the army and moves the capital to Isfahan. [[4]]With English ships, he takes Hormuz from the Portuguese in sixteen twenty-two.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [2, 1, 4], tagsAt: 2, side: [{ text: 'Ismail shah, 1501', at: 1 }, { text: 'Chaldiran, 1514', at: 2, strong: true }, { text: 'Shah Abbas: Isfahan', at: 3 }, { text: 'Hormuz, 1622', at: 4 }] },
    },
    {
      ch: 2, say: 'What do Twelver Shiites believe? [[1]]They honor twelve imams descended from Ali, Muhammad’s cousin and son-in-law. [[2]]They believe the twelfth imam is in hiding, and will return to rule. [[3]]The Safavids make Iran the Shiite country it still is today.',
      view: { kind: 'cards', title: 'Twelver Shiism', cards: [
        { head: 'Twelve imams', text: 'descendants of Ali, without error', at: 1 },
        { head: 'The hidden imam', text: 'the twelfth will return to rule', at: 2 },
        { head: 'Shiite Iran', text: 'the Safavids’ lasting legacy', at: 3, dark: true },
      ] },
    },
    {
      ch: 3, say: 'Meanwhile Babur, a Turkish prince descended from Timur and Chinggis Khan, loses his homeland in Central Asia. [[1]]He takes Kabul in fifteen oh four and raids northern India. [[2]]In fifteen twenty-six, at Panipat, his musketeers and cannon fire from behind a wall of carts, [[3]]and destroy the much larger army of the sultan of Delhi. The Mughal dynasty begins.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 0, routesAt: [1], tagsAt: 3, side: [{ text: 'Babur takes Kabul, 1504', at: 1 }, { text: 'Guns behind carts', at: 2 }, { text: 'Panipat, 1526', at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'Babur’s grandson Akbar becomes emperor at thirteen. [[1]]He builds a centralized state, with provinces, ranked officials and fairer land taxes. [[2]]He conquers Gujarat, Bengal and most of the north. [[3]]And he rules with tolerance: he ends the jizya tax on non-Muslims, gives Hindu nobles high posts, and invites every faith to debate at his court.',
      view: { kind: 'cards', title: 'Akbar, 1556–1605', cards: [
        { head: 'Government', text: 'provinces, ranked officials, fair taxes', at: 1 },
        { head: 'Conquest', text: 'Gujarat, Bengal, the north', at: 2 },
        { head: 'Tolerance', text: 'no jizya; Hindu nobles; “divine faith”', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'Akbar’s successors grow rich, and Shah Jahan builds the Taj Mahal. [[1]]Then Aurangzeb pushes the empire deep into the south, to its greatest size. [[2]]But he reverses Akbar’s tolerance: he destroys Hindu temples and brings back the jizya in sixteen seventy-nine. [[3]]Marathas, Rajputs and Sikhs rebel, and endless wars drain the treasury.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 0, routesAt: [0, 0, 1], tagsAt: 3, side: [{ text: 'Taj Mahal, 1632–1653', at: 0 }, { text: 'Aurangzeb: largest empire', at: 1 }, { text: 'Jizya back, 1679', at: 2, strong: true }, { text: 'Revolts and costly wars', at: 3 }] },
    },
    {
      ch: 5, say: 'All three empires keep the traditions of the Turkish steppe. [[1]]A ruler’s prestige depends on his piety and his victories. [[2]]But there is no fixed rule for who inherits the throne, so brothers fight. [[3]]In fifteen ninety-five, Sultan Mehmed the Third has his nineteen brothers strangled. [[4]]Later, princes are locked away in the palace instead, and grow up with no experience of ruling.',
      view: { kind: 'chain', title: 'Succession, steppe style', items: [
        { text: 'Prestige from piety and victory', at: 1 }, { text: 'No fixed succession: brothers fight', at: 2 },
        { text: '1595: nineteen brothers killed', at: 3 }, { text: 'Princes confined; weak sultans', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'Women are officially banned from politics. [[1]]But the steppe tradition honors royal mothers and wives. [[2]]Süleyman’s wife, Hürrem Sultan, a Ukrainian captive, has great influence; rumor says she helps get his eldest son executed so that her own son can rule. [[3]]And in India, Jahangir’s wife Nur Jahan issues coins in her own name.',
      view: { kind: 'cards', title: 'Women and power', cards: [
        { head: 'The rule', text: 'women banned from politics', at: 0 },
        { head: 'The tradition', text: 'royal mothers and wives honored', at: 1 },
        { head: 'Hürrem Sultan', text: 'Süleyman’s wife and adviser', at: 2 },
        { head: 'Nur Jahan', text: 'coins in her own name', at: 3, dark: true },
      ] },
    },
    {
      ch: 6, say: 'These empires rule many faiths. [[1]]Christians and Jews are dhimmi, protected people: they pay a special tax, the jizya, and keep their worship, property and courts. [[2]]The Ottomans organize them into millets, communities that run their own affairs. [[3]]The Safavids press Shiism on their subjects. [[4]]And the Mughals, Muslim rulers of a Hindu majority, must work with Hindus.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 0, citiesAt: 0, tagsAt: 2, side: [{ text: 'Dhimmi pay the jizya', at: 1 }, { text: 'Ottoman millets', at: 2, strong: true }, { text: 'Safavids: Shiism pressed', at: 3 }, { text: 'Mughals: Hindu majority', at: 4 }] },
    },
    {
      ch: 6, say: 'The emperors pour their wealth into great capitals: [[1]]Istanbul, with its mosques; Isfahan, rebuilt by Shah Abbas; and Agra, home of the Taj Mahal. [[2]]Coffee from Yemen and Persian silk travel the old routes. [[3]]English, Dutch and French companies come to trade, but only on the emperors’ terms.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 3, 3, 3], tagsAt: 1, side: [{ text: 'Istanbul, Isfahan, Agra', at: 1, strong: true }, { text: 'Coffee and silk', at: 2 }, { text: 'European companies trade', at: 3 }] },
    },
    {
      ch: 7, say: 'So why do the empires weaken? [[1]]Ottoman princes, raised in the palace, make weak sultans, like Ibrahim the Crazy. [[2]]Armies are expensive: in fifteen eighty-nine the Janissaries revolt when they are paid in debased coins. [[3]]European weapons improve faster than the Ottomans can buy them. [[4]]And conservatism slows new ideas: no book is printed in Turkish until seventeen twenty-nine.',
      view: { kind: 'chain', title: 'Why the empires weakened', items: [
        { text: 'Weak sultans raised in the palace', at: 1 }, { text: 'Costly armies; revolt over bad coins, 1589', at: 2 },
        { text: 'Europe’s weapons pull ahead', at: 3 }, { text: 'Turkish printing only from 1729', at: 4 },
      ] },
    },
    {
      ch: 7, say: 'The losses pile up. [[1]]The Ottomans fail at Vienna in sixteen eighty-three, and give up Hungary in sixteen ninety-nine. [[2]]Afghans take Isfahan in seventeen twenty-two, ending Safavid power. [[3]]And in seventeen thirty-nine, Nader Shah of Iran sacks Delhi.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 1, citiesAt: 0, routesAt: [1, 2, 3], tagsAt: 3, side: [{ text: 'Vienna 1683; Hungary lost 1699', at: 1, strong: true }, { text: 'Afghans take Isfahan, 1722', at: 2 }, { text: 'Nader Shah sacks Delhi, 1739', at: 3 }] },
    },
    {
      ch: 8, say: 'Exam tip: AP loves to compare Akbar and Aurangzeb. [[1]]Akbar abolished the jizya, [[2]]and won over Hindu nobles with tolerance and his divine faith. [[3]]Aurangzeb brought the jizya back, [[4]]destroyed temples, and faced revolts that weakened the empire.',
      view: { kind: 'table', title: 'Akbar vs Aurangzeb', rows: [
        { left: 'Akbar: jizya', right: 'abolished, 1564', at: 1 },
        { left: 'Akbar: Hindus', right: 'Rajput nobles, tolerance, “divine faith”', at: 2 },
        { left: 'Aurangzeb: jizya', right: 'restored, 1679', at: 3 },
        { left: 'Aurangzeb: Hindus', right: 'temples destroyed; revolts', at: 4 },
      ] },
    },
    {
      ch: 9, say: 'Your turn! Explain one way the Ottomans or the Mughals governed people of many religions. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way the Ottomans or the Mughals governed people of many religions.', hint: ['Name the empire or ruler', 'Name the policy', 'Explain how it helped them rule'] },
    },
    {
      ch: 9, say: 'Here is a strong answer. [[1]]The Ottomans treated Christians and Jews as protected dhimmi, who paid the jizya. [[2]]They organized them into millets, which ran their own courts, schools and taxes. [[3]]That kept the minorities loyal and the taxes flowing.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Dhimmi pay the jizya', at: 1 }, { text: 'Millets run their own affairs', at: 2 }, { text: 'Loyal minorities, steady taxes', at: 3 }] },
    },
    {
      ch: 10, say: 'The whole chapter on one line. [[1]]Constantinople falls, fourteen fifty-three. [[2]]Ismail founds Safavid Iran, fifteen oh one. [[3]]Panipat, fifteen twenty-six. [[4]]Akbar takes the throne, fifteen fifty-six. [[5]]Shah Abbas takes power, fifteen eighty-eight. [[6]]The Ottomans fail at Vienna, sixteen eighty-three. [[7]]And Nader Shah sacks Delhi, seventeen thirty-nine.',
      view: { kind: 'timeline', range: [1430, 1760], ticks: [1450, 1500, 1550, 1600, 1650, 1700, 1750], events: [
        { year: 1453, date: '1453', label: 'Constantinople', at: 1, color: '#4E7A55' }, { year: 1501, date: '1501', label: 'Safavid Iran', at: 2, color: '#B5482A' },
        { year: 1526, date: '1526', label: 'Panipat', at: 3, color: '#E07B39' }, { year: 1556, date: '1556', label: 'Akbar', at: 4, color: '#E07B39' },
        { year: 1588, date: '1588', label: 'Shah Abbas', at: 5, color: '#B5482A' }, { year: 1683, date: '1683', label: 'Vienna fails', at: 6, color: '#4E7A55' },
        { year: 1739, date: '1739', label: 'Delhi sacked', at: 7, color: '#2F4A7A' },
      ] },
    },
    {
      ch: 10, say: 'Recap. [[1]]Gunpowder armies built the Ottoman, Safavid and Mughal empires. [[2]]Rulers blended steppe traditions, Islamic law and Persian culture, but fought over succession. [[3]]They ruled many faiths, through millets and Akbar’s tolerance, while the Safavids imposed Shiism and Aurangzeb turned strict. [[4]]By seventeen hundred, weak rulers, costly wars and a stronger Europe had weakened all three. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Gunpowder armies build three empires.', at: 1 },
        { text: 'Steppe traditions; fights over succession.', at: 2 },
        { text: 'Many faiths: millets, Akbar, Aurangzeb.', at: 3 },
        { text: 'Weak rulers, costly wars, rising Europe.', at: 4 },
      ] },
    },
  ],
}
