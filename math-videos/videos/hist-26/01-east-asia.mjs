// History · Chapter 26 video: Tradition and change in East Asia. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 26). Maps come from the history site (src/geo).
export default {
  id: '01-east-asia',
  tag: 'WORLD HISTORY · CHAPTER 26 · TRADITION AND CHANGE IN EAST ASIA',
  chapters: ['Ming China', 'Ming to Qing', 'Qing empire', 'Society', 'Trade', 'Missions', 'Tokugawa Japan', 'Closed country', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 26 } },
  scenes: [
    {
      ch: 0, say: 'How did China and Japan keep their traditions strong, while silver, new crops and missionaries poured in from the outside world? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 26 · 1368 – 1800 CE', title: 'Tradition and change', em: 'in East Asia', sub: 'Ming, Qing and Tokugawa Japan' },
    },
    {
      ch: 0, say: 'In thirteen sixty-eight, rebels drive the Mongols out of China, and a former peasant founds the Ming dynasty as Emperor Hongwu. [[1]]He rules through officials called mandarins, and through palace eunuchs. [[2]]The Ming bring back the Confucian exams and Chinese customs. [[3]]His son Yongle moves the capital north to Beijing, to guard against the Mongols, and later emperors rebuild the Great Wall.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [3, 3], tagsAt: 3, side: [{ text: 'Hongwu: mandarins and eunuchs', at: 1, strong: true }, { text: 'Confucian exams restored', at: 2 }, { text: 'Capital to Beijing, 1421', at: 3 }] },
    },
    {
      ch: 0, say: 'Yongle also sends the admiral Zheng He on seven huge voyages, [[1]]through Southeast Asia to India and the Persian Gulf, [[2]]and on to Arabia and East Africa. [[3]]Then, in fourteen thirty-three, the voyages stop. The real danger is the Mongols in the north.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 1, routesAt: [1, 2, 2], tagsAt: 2, side: [{ text: 'Treasure fleets, 1405–1433', at: 1 }, { text: 'As far as East Africa', at: 2 }, { text: 'Then the voyages stop', at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'By the late fifteen hundreds, the Ming are in trouble. [[1]]Pirates raid the coast, and Emperor Wanli leaves the government to corrupt eunuchs. [[2]]Famine sets off peasant revolts, and in sixteen forty-four the rebel Li Zicheng takes Beijing. [[3]]A Ming general opens Shanhai Pass to the Manchus, who drive out the rebels and found their own dynasty, the Qing.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [0, 2, 3, 1], tagsAt: 1, side: [{ text: 'Pirates and absent emperors', at: 1 }, { text: 'Rebels take Beijing, 1644', at: 2 }, { text: 'Manchus found the Qing', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'The Manchus are a small minority ruling millions of Chinese. [[1]]They keep the Confucian exams and Chinese officials. [[2]]But they ban intermarriage, and every Chinese man must wear the Manchu queue, a shaved forehead and a long braid, as a sign of loyalty. [[3]]Under the emperors Kangxi and Qianlong, the Qing reach their height.',
      view: { kind: 'cards', title: 'Manchu rule over China', cards: [
        { head: 'Keep', text: 'Confucian exams and Chinese officials', at: 1 },
        { head: 'Control', text: 'no intermarriage; the queue for loyalty', at: 2 },
        { head: 'Height', text: 'Kangxi and Qianlong, 1661–1795', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: 'From their homeland in Manchuria, [[1]]the Manchus win Mongolia, and Korea’s submission, before sixteen forty-four. [[2]]Then they take China, and Taiwan in sixteen eighty-three. [[3]]Kangxi and his grandson Qianlong push into Mongolia, Tibet and Xinjiang. The Qing become the largest Chinese empire ever.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [0], tagsAt: 3, side: [{ text: 'Manchuria and Mongolia', at: 1 }, { text: 'China and Taiwan, 1644–1683', at: 2 }, { text: 'Tibet and Xinjiang, to 1759', at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'Who actually runs China? Scholar-bureaucrats. [[1]]Young men study the Confucian classics for years. [[2]]They take exams at the district, provincial and metropolitan levels, locked in tiny cells for three days at a time. [[3]]Only about three hundred pass the top exam in each round. [[4]]The winners get government posts, and their families rise in society.',
      view: { kind: 'chain', title: 'The road to office', items: [
        { text: 'Years of Confucian study', at: 1 }, { text: 'District, provincial, metropolitan exams', at: 2 },
        { text: 'About 300 pass the top level', at: 3 }, { text: 'Office, status, family rises', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'Confucian values shape the family too. [[1]]Filial piety, obedience to parents, mirrors obedience to the emperor. [[2]]Sons are favored, widows are urged never to remarry, and many girls have their feet bound to keep them small. [[3]]And society is ranked: scholar-gentry on top, then peasants, artisans and merchants, with soldiers, beggars and slaves at the bottom.',
      view: { kind: 'cards', title: 'A Confucian society', cards: [
        { head: 'Family', text: 'filial piety; the eldest son favored', at: 1 },
        { head: 'Women', text: 'chaste widows; foot binding', at: 2 },
        { head: 'Class', text: 'gentry, peasants, artisans, merchants', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'China’s economy booms. [[1]]American crops like maize and sweet potatoes help the population soar, to about two hundred twenty-five million by seventeen fifty. [[2]]The world wants Chinese silk, porcelain and tea, and pays in silver, from the Americas through Manila, and from Japan. [[3]]From seventeen fifty-seven, European traders may use just one port: Canton.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 2, 3], tagsAt: 2, side: [{ text: 'Maize, sweet potatoes: about 225 million', at: 1 }, { text: 'Silver for silk, tea, porcelain', at: 2, strong: true }, { text: 'Canton only, 1757', at: 3 }] },
    },
    {
      ch: 4, say: 'By seventeen fifty, the Qing rule a vast empire, and Korea and Vietnam send tribute to Beijing. [[1]]In seventeen ninety-three, a British mission under Lord Macartney asks for more trade. [[2]]Emperor Qianlong refuses: China, he says, has no use for British manufactures. [[3]]Yet China is falling behind in technology. The government distrusts change, and it even buys European cannons.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 0, citiesAt: 0, routesAt: [1], tagsAt: 0, side: [{ text: 'Macartney mission, 1793', at: 1 }, { text: '“We possess all things”', at: 2, strong: true }, { text: 'Technology falls behind', at: 3 }] },
    },
    {
      ch: 5, say: 'Christian missionaries arrive too. [[1]]The Jesuit Francis Xavier reaches Japan in fifteen forty-nine. [[2]]Matteo Ricci reaches Beijing in sixteen oh one, dressed as a Confucian scholar, bringing clocks and maps. [[3]]Japan wins hundreds of thousands of converts. China wins very few.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 0, routesAt: [1, 2], tagsAt: 3, side: [{ text: 'Xavier in Japan, 1549', at: 1 }, { text: 'Ricci in Beijing, 1601', at: 2 }, { text: 'Many converts in Japan; few in China', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'Then both governments push back. [[1]]In China, rival missionaries say the Jesuits allow ancestor rites, the pope agrees, and Emperor Kangxi bans Christian preaching. [[2]]But the court keeps Jesuits as astronomers. [[3]]In Japan, the shoguns fear that Christian lords might side with Europeans. [[4]]They expel the missionaries and execute Christians, from fifteen eighty-seven to sixteen thirty-nine.',
      view: { kind: 'table', title: 'Christianity in China and Japan', rows: [
        { left: 'China: Rites Controversy', right: 'Kangxi bans preaching', at: 1 },
        { left: 'China: science', right: 'Jesuits kept as astronomers', at: 2 },
        { left: 'Japan: fear', right: 'Christian daimyo might join Europeans', at: 3 },
        { left: 'Japan: response', right: 'missionaries expelled; Christians killed', at: 4 },
      ] },
    },
    {
      ch: 6, say: 'Japan has been at war with itself for a century. [[1]]In sixteen hundred, Tokugawa Ieyasu wins the Battle of Sekigahara, and soon rules as shogun from Edo. [[2]]To control about two hundred sixty great lords, the daimyo, the shoguns require alternate attendance: [[3]]every other year in Edo, with their families left behind as hostages.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 0, citiesAt: 1, routesAt: [2, 2], tagsAt: 2, side: [{ text: 'Sekigahara, 1600', at: 1 }, { text: 'About 260 daimyo', at: 2 }, { text: 'Alternate attendance', at: 3, strong: true }] },
    },
    {
      ch: 7, say: 'From the sixteen thirties, Japan closes its doors. [[1]]Japanese may not travel abroad, and the Portuguese are expelled in sixteen thirty-nine. [[2]]Only Dutch and Chinese ships may trade, at Nagasaki. [[3]]Japan still deals with Korea, Ryukyu and the Ainu, through three other gates.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 0, citiesAt: 0, routesAt: [2, 3, 3, 3], tagsAt: 1, side: [{ text: 'Portuguese expelled, 1639', at: 1 }, { text: 'Dutch and Chinese at Nagasaki', at: 2, strong: true }, { text: 'Korea, Ryukyu, Ainu', at: 3 }] },
    },
    {
      ch: 7, say: 'Closed, but not frozen. [[1]]Peace makes merchants rich, while many samurai sink into poverty. [[2]]The cities enjoy their floating worlds: kabuki theater, puppet plays and popular stories. [[3]]And through the Dutch, Japanese scholars study European science and medicine. It is called Dutch learning.',
      view: { kind: 'cards', title: 'Tokugawa society changes', cards: [
        { head: 'Merchants', text: 'rich cities; many samurai grow poor', at: 1 },
        { head: 'Floating worlds', text: 'kabuki, bunraku, Saikaku', at: 2 },
        { head: 'Dutch learning', text: 'European science via Nagasaki', at: 3, dark: true },
      ] },
    },
    {
      ch: 8, say: 'Exam tip: AP loves to compare how China and Japan controlled their elites. [[1]]China chose its officials by examination, [[2]]so the elite owed its rank to the state. [[3]]Japan’s shoguns used alternate attendance, [[4]]draining the daimyo’s wealth and keeping their families in Edo.',
      view: { kind: 'table', title: 'Controlling the elite', rows: [
        { left: 'China: how', right: 'civil service examinations', at: 1 },
        { left: 'China: effect', right: 'officials owe rank to the state', at: 2 },
        { left: 'Japan: how', right: 'alternate attendance', at: 3 },
        { left: 'Japan: effect', right: 'daimyo drained; families in Edo', at: 4 },
      ] },
    },
    {
      ch: 9, say: 'Your turn! Explain one reason Tokugawa Japan restricted contact with Europeans. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE reason Tokugawa Japan restricted contact with Europeans.', hint: ['Name a group or event', 'Say what the shoguns feared', 'Explain what they did'] },
    },
    {
      ch: 9, say: 'Here is a strong answer. [[1]]Christian missionaries won many converts, including powerful daimyo. [[2]]The shoguns feared those lords might ally with Europeans against them. [[3]]So they banned Christianity, and expelled the Portuguese in sixteen thirty-nine.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Missionaries convert daimyo', at: 1 }, { text: 'Shoguns fear a European alliance', at: 2 }, { text: 'Christianity banned; Portuguese out, 1639', at: 3 }] },
    },
    {
      ch: 10, say: 'The whole chapter on one line. [[1]]The Ming are founded, thirteen sixty-eight. [[2]]Zheng He sets sail, fourteen oh five. [[3]]Xavier reaches Japan, fifteen forty-nine. [[4]]Japan expels the Portuguese, sixteen thirty-nine. [[5]]The Qing take Beijing, sixteen forty-four. [[6]]The Canton system begins, seventeen fifty-seven. [[7]]And Qianlong turns away Lord Macartney, seventeen ninety-three.',
      view: { kind: 'timeline', range: [1340, 1820], ticks: [1400, 1500, 1600, 1700], events: [
        { year: 1368, date: '1368', label: 'Ming founded', at: 1, color: '#2F4A7A' }, { year: 1405, date: '1405', label: 'Zheng He', at: 2, color: '#4E7A55' },
        { year: 1549, date: '1549', label: 'Xavier in Japan', at: 3, color: '#6E5A8F' }, { year: 1639, date: '1639', label: 'Japan closed', at: 4, color: '#B5482A' },
        { year: 1644, date: '1644', label: 'Qing take Beijing', at: 5, color: '#2F4A7A' }, { year: 1757, date: '1757', label: 'Canton system', at: 6, color: '#4E7A55' },
        { year: 1793, date: '1793', label: 'Macartney', at: 7, color: '#2F4A7A' },
      ] },
    },
    {
      ch: 10, say: 'Recap. [[1]]The Ming restored Chinese rule and Confucian government, then fell to rebels and the Manchus. [[2]]The Manchu Qing kept Chinese traditions, enforced loyalty, and built the largest Chinese empire. [[3]]American crops and silver made China richer and larger, while Christian missions won few lasting converts. [[4]]And Tokugawa Japan controlled its lords and closed its doors, yet kept changing inside. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Ming: Confucian revival, then collapse in 1644.', at: 1 },
        { text: 'Qing: Manchu rule, the largest Chinese empire.', at: 2 },
        { text: 'Silver and crops in; few Christian converts.', at: 3 },
        { text: 'Tokugawa Japan: control, closure, change.', at: 4 },
      ] },
    },
  ],
}
