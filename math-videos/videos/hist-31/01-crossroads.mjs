// History · Chapter 31 video: Societies at crossroads. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 31). Maps come from the history site (src/geo).
export default {
  id: '01-crossroads',
  tag: 'WORLD HISTORY · CHAPTER 31 · SOCIETIES AT CROSSROADS',
  chapters: ['Ottoman decline', 'Ottoman reform', 'Russia', 'Opium War', 'Rebellion', 'Qing collapse', 'Japan opens', 'Meiji Japan', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 31 } },
  scenes: [
    {
      ch: 0, say: 'In the eighteen hundreds, four old empires met the industrial powers: the Ottomans, Russia, China and Japan. All four were in danger. Why did only Japan come out stronger? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 31 · 1800 – 1914 CE', title: 'Societies at', em: 'crossroads', sub: 'The Ottomans, Russia, China and Japan' },
    },
    {
      ch: 0, say: 'In eighteen hundred, the Ottoman Empire still stretches from the Danube to the Persian Gulf. [[1]]But Napoleon invades Egypt in seventeen ninety-eight, and Muhammad Ali takes power there. His army even beats the sultan’s. [[2]]Greece wins independence in eighteen thirty, [[3]]and France seizes Algeria.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [1, 1], tagsAt: 2, side: [{ text: 'Muhammad Ali’s Egypt', at: 1, strong: true }, { text: 'Greece independent, 1830', at: 2 }, { text: 'France takes Algeria', at: 3 }] },
    },
    {
      ch: 0, say: 'The economy suffers too. [[1]]Cheap British factory goods ruin local craftsmen. [[2]]The government borrows from European banks, and by the eighteen eighties Europeans are collecting its debts. [[3]]And under the capitulations, Europeans in the empire answer only to their own courts.',
      view: { kind: 'cards', title: 'The “sick man of Europe”', cards: [
        { head: 'Imports', text: 'cheap goods ruin artisans', at: 1 },
        { head: 'Debt', text: 'Europeans run debt collection, 1881–82', at: 2 },
        { head: 'Capitulations', text: 'extraterritoriality for Europeans', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Sultans try to reform. [[1]]Mahmud the Second destroys the rebellious Janissaries in eighteen twenty-six. [[2]]The Tanzimat brings new law codes and secular schools, angering conservatives. [[3]]A constitution comes in eighteen seventy-six, but it is suspended two years later. [[4]]In nineteen oh eight the Young Turks take power.',
      view: { kind: 'chain', title: 'Ottoman reform', items: [
        { text: 'Janissaries destroyed, 1826', at: 1 }, { text: 'Tanzimat, 1839–1876', at: 2 },
        { text: 'Constitution, 1876', at: 3 }, { text: 'Young Turks, 1908', at: 4 },
      ] },
    },
    {
      ch: 1, say: 'But reform cannot stop the losses. [[1]]Balkan peoples win their own states. [[2]]Austria takes Bosnia, and France takes Tunisia. [[3]]Britain occupies Egypt in eighteen eighty-two, and Italy takes Libya in nineteen eleven. By nineteen fourteen, the empire is mostly Anatolia and the Arab lands.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 1, tagsAt: 3, side: [{ text: 'Balkan states', at: 1 }, { text: 'Bosnia, Tunisia lost', at: 2 }, { text: 'Egypt, Libya lost', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'Russia is huge, ruled by an autocrat and worked by serfs. [[1]]In eighteen fifty-three it pushes into Ottoman lands. [[2]]Britain and France land in the Crimea, [[3]]and after a long siege, Sevastopol falls. The defeat shows how far Russia has fallen behind.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [1, 2, 2], tagsAt: 3, side: [{ text: 'Russia invades, 1853', at: 1 }, { text: 'Allies land, 1854', at: 2 }, { text: 'Sevastopol falls, 1855', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'Tsar Alexander the Second answers with reform. [[1]]In eighteen sixty-one he frees the serfs, but they must pay for their land and stay poor. [[2]]Elected local assemblies, the zemstvos, run roads and schools. [[3]]Later, Count Witte builds factories and railroads with state money.',
      view: { kind: 'cards', title: 'Russia’s reforms', cards: [
        { head: 'Emancipation, 1861', text: 'serfs freed, but must pay for land', at: 1 },
        { head: 'Zemstvos, 1864', text: 'elected local assemblies', at: 2 },
        { head: 'Witte, 1892–1903', text: 'state-led industry and railroads', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: 'Russia keeps growing, into central Asia and down the Amur River to the Pacific. [[1]]Witte’s Trans-Siberian Railroad links Moscow to Vladivostok. [[2]]But Poles, Georgians and others resent Russian rule.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [1, 1], tagsAt: 2, side: [{ text: 'Central Asia, the Amur', at: 0 }, { text: 'Trans-Siberian, 1891–1904', at: 1, strong: true }, { text: 'Nationalist anger', at: 2 }] },
    },
    {
      ch: 2, say: 'Reform raises hopes it cannot meet. [[1]]Radicals turn to terror, and in eighteen eighty-one they assassinate Alexander. [[2]]The government answers with secret police, and mobs attack Jews in pogroms. [[3]]Then Russia loses a war to Japan, [[4]]and in nineteen oh five revolution forces the tsar to grant a parliament, the Duma.',
      view: { kind: 'chain', title: 'Russia toward revolution', items: [
        { text: 'Alexander II assassinated, 1881', at: 1 }, { text: 'Repression and pogroms', at: 2 },
        { text: 'Defeat by Japan, 1905', at: 3 }, { text: 'Revolution of 1905 → Duma', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'China lets Europeans trade only at Canton, and they must pay in silver. [[1]]So the British sell opium from India to buy Chinese tea. [[2]]In eighteen thirty-nine, Lin Zexu destroys more than twenty thousand chests of opium. [[3]]British warships answer, sailing all the way up the Yangzi to Nanjing.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 0, routesAt: [1, 3], tagsAt: 3, side: [{ text: 'Opium for silver', at: 1 }, { text: 'Lin Zexu, 1839', at: 2 }, { text: 'Opium War, 1839–1842', at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'The Treaty of Nanjing is the first of the unequal treaties. [[1]]Britain gets Hong Kong. [[2]]Five ports open to British traders, and China pays for the war. [[3]]Soon British subjects in China answer only to British courts, and other powers demand the same terms.',
      view: { kind: 'cards', title: 'Treaty of Nanjing, 1842', cards: [
        { head: 'Hong Kong', text: 'ceded to Britain', at: 1 },
        { head: 'Five ports', text: 'open to trade; China pays an indemnity', at: 2 },
        { head: 'Extraterritoriality', text: 'foreigners judged by their own courts', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'Inside China, the population outgrows its farmland. [[1]]Hong Xiuquan, a failed exam candidate who believes he is Jesus’ younger brother, leads his Taipings to Nanjing. [[2]]The Nian, and Muslims in the west, rise up too. [[3]]By eighteen sixty-four, the Taiping war has killed twenty to thirty million people.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 1, citiesAt: 0, routesAt: [1, 1], tagsAt: 3, side: [{ text: 'Taiping capital: Nanjing', at: 1, strong: true }, { text: 'Nian and Muslim revolts', at: 2 }, { text: '20–30 million dead', at: 3 }] },
    },
    {
      ch: 5, say: 'Qing officials try self-strengthening: [[1]]“Chinese learning at the base, Western learning for use.” They build arsenals and shipyards, but little else changes. [[2]]In eighteen ninety-five Japan defeats China. [[3]]Reformers try again in eighteen ninety-eight, but the Empress Dowager Cixi stops them. [[4]]And in nineteen twelve the last emperor abdicates.',
      view: { kind: 'chain', title: 'The end of the Qing', items: [
        { text: 'Self-Strengthening, 1860–1895', at: 1 }, { text: 'Defeat by Japan, 1895', at: 2 },
        { text: 'Reforms cancelled, 1898', at: 3 }, { text: 'Puyi abdicates, 1912', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'After eighteen ninety-five, the powers carve China into spheres of influence: [[1]]Russia in Manchuria, Germany in Shandong, [[2]]Britain in the Yangzi valley, France in the south, and Japan in Fujian. [[3]]In nineteen hundred the anti-foreign Boxers besiege the embassies in Beijing, until foreign armies crush them.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 1, citiesAt: 0, routesAt: [3], tagsAt: 3, side: [{ text: 'Russia, Germany', at: 1 }, { text: 'Britain, France, Japan', at: 2 }, { text: 'Boxers, 1900', at: 3, strong: true }] },
    },
    {
      ch: 6, say: 'Japan, too, is in crisis, and it lets only the Dutch trade, at Nagasaki. [[1]]Then, in eighteen fifty-three, Commodore Perry steams into Edo Bay with American warships. [[2]]A year later Japan opens its ports. [[3]]Angry samurai rally around the emperor against the shogun.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 3, citiesAt: 0, routesAt: [1, 2], tagsAt: 1, side: [{ text: 'Perry’s warships, 1853', at: 1, strong: true }, { text: 'Ports open, 1854', at: 2 }, { text: 'Satsuma and Chōshū', at: 3 }] },
    },
    {
      ch: 6, say: 'In eighteen sixty-eight, after a short civil war, the samurai restore the emperor: the Meiji Restoration. [[1]]In the Charter Oath the emperor promises that old customs will be abolished, [[2]]and that knowledge will be sought throughout the world. [[3]]Japan will learn from the West instead of fighting it.',
      view: { kind: 'cards', title: 'The Meiji Restoration, 1868', cards: [
        { head: 'Old customs', text: '“base customs … shall be abolished”', at: 1 },
        { head: 'New knowledge', text: '“sought for throughout the world”', at: 2 },
        { head: 'The choice', text: 'learn from the West', at: 3, dark: true },
      ] },
    },
    {
      ch: 7, say: 'The goal: a rich country with a strong army. [[1]]The samurai lose their privileges, and a conscript army of commoners replaces them. [[2]]A constitution comes in eighteen eighty-nine, though only about five percent of men can vote. [[3]]The state builds railroads and factories, then sells them to private companies, the zaibatsu.',
      view: { kind: 'cards', title: 'Meiji reforms', cards: [
        { head: 'Army', text: 'samurai out; conscripts in, 1873', at: 1 },
        { head: 'Constitution', text: '1889; about 5% of men vote', at: 2 },
        { head: 'Industry', text: 'state-built, sold to zaibatsu', at: 3, dark: true },
      ] },
    },
    {
      ch: 7, say: 'Now Japan becomes an empire itself. [[1]]It takes Taiwan from China in eighteen ninety-five. [[2]]In nineteen oh five it defeats Russia at Port Arthur and destroys a Russian fleet at Tsushima. [[3]]And in nineteen ten it annexes Korea.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 0, citiesAt: 0, routesAt: [2, 2], tagsAt: 2, side: [{ text: 'Taiwan, 1895', at: 1 }, { text: 'Defeats Russia, 1905', at: 2, strong: true }, { text: 'Korea annexed, 1910', at: 3 }] },
    },
    {
      ch: 8, say: 'Exam tip: AP loves to compare China and Japan. [[1]]Both copied Western weapons and machines. [[2]]But China kept its old Confucian system, [[3]]while Japan swept away the samurai and rebuilt its government. [[4]]So Japan defeated China and Russia, while the Qing fell.',
      view: { kind: 'table', title: 'Self-Strengthening vs Meiji', rows: [
        { left: 'Both', right: 'copied Western weapons and machines', at: 1 },
        { left: 'China', right: 'kept the Confucian order', at: 2 },
        { left: 'Japan', right: 'ended the samurai; new government', at: 3 },
        { left: 'Result', right: 'Japan rises; the Qing fall', at: 4 },
      ] },
    },
    {
      ch: 9, say: 'Your turn! Explain one reason Japan was more successful than China at resisting Western imperialism. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE reason Japan resisted Western imperialism more successfully than China.', hint: ['Name a reform or event', 'Compare with China', 'Explain the result'] },
    },
    {
      ch: 9, say: 'Here is a strong answer. [[1]]The Meiji government abolished the samurai class and built a conscript army and state-run industry. [[2]]China’s Self-Strengthening only added weapons to the old system. [[3]]So by nineteen oh five, Japan could defeat Russia, while China was carved into spheres of influence.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Meiji: new army and industry', at: 1 }, { text: 'China: weapons only', at: 2 }, { text: 'Japan beats Russia; China carved up', at: 3 }] },
    },
    {
      ch: 10, say: 'The whole chapter on one line. [[1]]The Opium War, eighteen thirty-nine. [[2]]Perry, eighteen fifty-three. [[3]]Russia frees the serfs, eighteen sixty-one. [[4]]The Meiji Restoration, eighteen sixty-eight. [[5]]An Ottoman constitution, eighteen seventy-six. [[6]]Japan defeats China, eighteen ninety-five. [[7]]Japan defeats Russia, nineteen oh five. [[8]]And the Qing fall, nineteen twelve.',
      view: { kind: 'timeline', range: [1830, 1920], ticks: [1840, 1860, 1880, 1900, 1920], events: [
        { year: 1839, date: '1839', label: 'Opium War', at: 1, color: '#7A3B22' }, { year: 1853, date: '1853', label: 'Perry', at: 2, color: '#2E6E9A' },
        { year: 1861, date: '1861', label: 'Serfs freed', at: 3, color: '#4E7A55' }, { year: 1868, date: '1868', label: 'Meiji', at: 4, color: '#B5482A' },
        { year: 1876, date: '1876', label: 'Ottoman constitution', at: 5, color: '#2F4A7A' }, { year: 1895, date: '1895', label: 'Japan beats China', at: 6, color: '#B5482A' },
        { year: 1905, date: '1905', label: 'Japan beats Russia', at: 7, color: '#2E6E9A' }, { year: 1912, date: '1912', label: 'Qing fall', at: 8, color: '#4E7A55' },
      ] },
    },
    {
      ch: 10, say: 'Recap. [[1]]Defeats exposed the weakness of four old empires. [[2]]The Ottomans, Russia and China reformed, but too slowly, against conservatives, debt and foreign pressure. [[3]]Rebellions and revolutions shook them from below. [[4]]Only Japan swept away its old order and became a great power. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Defeats expose four old empires.', at: 1 },
        { text: 'Ottoman, Russian, Qing reforms fall short.', at: 2 },
        { text: 'Rebellion and revolution from below.', at: 3 },
        { text: 'Meiji Japan rises as a great power.', at: 4 },
      ] },
    },
  ],
}
