// History · Chapter 32 video: The building of global empires. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 32). Maps come from the history site (src/geo).
export default {
  id: '01-global-empires',
  tag: 'WORLD HISTORY · CHAPTER 32 · THE BUILDING OF GLOBAL EMPIRES',
  chapters: ['Motives', 'Tools', 'India', 'Asia', 'Africa', 'Colonial rule', 'Pacific', 'U.S. & Japan', 'Legacies', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 32 } },
  scenes: [
    {
      ch: 0, say: 'Why did a handful of industrial nations rush to conquer Africa, Asia and the Pacific? How could a few thousand soldiers defeat whole kingdoms? And how did colonized peoples fight back? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 32 · c. 1750 – 1914 CE', title: 'The building of', em: 'global empires', sub: 'Motives, tools, conquest and resistance' },
    },
    {
      ch: 0, say: 'After about eighteen seventy, empire building speeds up: historians call it the new imperialism. Why? [[1]]Industry needs raw materials and markets. [[2]]Steamships need coaling stations, and rivals grab footholds first. [[3]]Missionaries want converts. [[4]]And leaders hope that glory overseas will keep workers loyal at home.',
      view: { kind: 'chain', title: 'Motives for the new imperialism', items: [
        { text: 'Raw materials and markets', at: 1 }, { text: 'Footholds and rivalry', at: 2 },
        { text: 'Converts for missionaries', at: 3 }, { text: 'Loyalty at home', at: 4 },
      ] },
    },
    {
      ch: 0, say: 'Imperialists also tell themselves a story of duty. [[1]]Rudyard Kipling calls on white nations to take up the white man’s burden. [[2]]The French speak of their civilizing mission. [[3]]And social Darwinists twist Darwin’s ideas to claim that the strongest races deserve to rule.',
      view: { kind: 'cards', title: 'Justifying empire', cards: [
        { head: 'White man’s burden', text: 'Kipling, 1899: a “duty” to rule', at: 1 },
        { head: 'Civilizing mission', text: 'spread French language and culture', at: 2 },
        { head: 'Social Darwinism', text: 'a racist ranking of peoples', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Industry also supplies the tools. [[1]]Before eighteen sixty-nine, ships sail around Africa to reach India. [[2]]The Suez Canal cuts the trip from months to weeks, and soon an undersea telegraph carries a message in five hours. [[3]]In nineteen fourteen, the Panama Canal opens.',
      view: { kind: 'histmap', layout: 'map', step: 0, citiesAt: 0, routesAt: [1, 2, 2, 3], tagsAt: 2, side: [{ text: 'Around Africa: months', at: 1 }, { text: 'Suez, 1869: weeks', at: 2, strong: true }, { text: 'Panama, 1914', at: 3 }] },
    },
    {
      ch: 1, say: 'Weapons change fastest of all. [[1]]Breech-loading rifles reload much faster than muskets. [[2]]The Maxim gun fires about eleven bullets a second. [[3]]At Omdurman in Sudan, in eighteen ninety-eight, British machine guns kill about ten thousand Sudanese in five hours.',
      view: { kind: 'cards', title: 'The firepower gap', cards: [
        { head: 'Rifles', text: 'breech-loading: fast reloads', at: 1 },
        { head: 'Maxim gun', text: 'about 11 rounds a second', at: 2 },
        { head: 'Omdurman, 1898', text: 'thousands of Sudanese killed in five hours', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: 'Britain’s richest colony is India. [[1]]A trading company, the East India Company, conquers state after state as Mughal power fades. [[2]]Under the doctrine of lapse, it even takes states whose rulers die without a natural son. [[3]]Anger builds, even in its own army.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 1, citiesAt: 1, routesAt: [3, 3, 3, 3], tagsAt: 3, side: [{ text: 'Company conquers India', at: 1, strong: true }, { text: 'Doctrine of lapse', at: 2 }, { text: 'Anger in the army', at: 3 }] },
    },
    {
      ch: 2, say: 'In eighteen fifty-seven, Indian soldiers called sepoys get rifle cartridges greased with animal fat. [[1]]That offends both Hindus and Muslims. [[2]]A mutiny at Meerut spreads across northern India. [[3]]The British crush it, [[4]]and from eighteen fifty-eight the British government rules India directly.',
      view: { kind: 'chain', title: 'The Sepoy Revolt, 1857', items: [
        { text: 'Greased cartridges offend Hindus and Muslims', at: 1 }, { text: 'Mutiny spreads across the north', at: 2 },
        { text: 'British crush the revolt', at: 3 }, { text: 'Crown rules India, 1858', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'Meanwhile Russia pushes south into Central Asia. [[1]]It takes Tashkent in eighteen sixty-five and Samarkand in eighteen sixty-eight. [[2]]Britain fears for India, and the two empires compete for Afghanistan in what is called the Great Game. [[3]]Afghanistan survives as a buffer between them.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 1, routesAt: [0, 1, 1, 2], tagsAt: 0, side: [{ text: 'Russia takes Central Asia', at: 1 }, { text: 'The Great Game', at: 2, strong: true }, { text: 'Afghanistan: a buffer', at: 3 }] },
    },
    {
      ch: 3, say: 'In Southeast Asia, [[1]]Britain takes Burma, Singapore and Malaya. [[2]]France builds French Indochina. [[3]]The Dutch hold the East Indies, and Spain the Philippines. [[4]]Only Siam stays independent.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 1, tagsAt: 3, side: [{ text: 'British Burma, Malaya', at: 1 }, { text: 'French Indochina', at: 2 }, { text: 'Dutch and Spanish islands', at: 3 }, { text: 'Siam independent', at: 4, strong: true }] },
    },
    {
      ch: 4, say: 'In eighteen seventy-five, Europeans hold only footholds in Africa. [[1]]At the Berlin Conference of eighteen eighty-four, they set rules for claiming African land, with no Africans present. [[2]]By nineteen fourteen, seven European powers have divided the continent. [[3]]Only Ethiopia, which beats Italy at Adwa, and Liberia stay free.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 2, citiesAt: 3, tagsAt: 3, side: [{ text: 'Berlin, 1884–85: no Africans', at: 1 }, { text: 'Africa divided by 1914', at: 2, strong: true }, { text: 'Ethiopia and Liberia free', at: 3 }] },
    },
    {
      ch: 4, say: 'The worst abuses are in the Congo. [[1]]King Leopold the Second of Belgium runs it as his private business. [[2]]His agents force Africans to gather rubber, using hostages, whips and mutilation. [[3]]After an outcry, Belgium takes it from him in nineteen oh eight.',
      view: { kind: 'cards', title: 'Leopold’s Congo, 1885–1908', cards: [
        { head: 'Private colony', text: 'Leopold II’s own business', at: 1 },
        { head: 'Forced labor', text: 'rubber and ivory, by terror', at: 2 },
        { head: 'Outcry', text: 'Belgium takes over, 1908', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'In South Africa, [[1]]Afrikaner farmers trek inland to escape British rule and found their own republics. [[2]]Then diamonds and gold are found. [[3]]After the Boer War, the lands become the Union of South Africa in nineteen ten, ruled by its white minority.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 1, routesAt: [1, 1], tagsAt: 2, side: [{ text: 'Great Trek, 1830s–40s', at: 1 }, { text: 'Diamonds and gold', at: 2 }, { text: 'Boer War → Union, 1910', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'How do so few Europeans rule so many Africans? [[1]]France uses direct rule by French officials. [[2]]In French West Africa, about thirty-six hundred Europeans rule nine million people. [[3]]Britain often rules indirectly, through chiefs and emirs. [[4]]Where there are no chiefs, it invents them.',
      view: { kind: 'table', title: 'Direct vs indirect rule', rows: [
        { left: 'France: direct', right: 'French officials; “civilizing mission”', at: 1 },
        { left: 'France: problem', right: '3,600 Europeans rule 9 million', at: 2 },
        { left: 'Britain: indirect', right: 'rule through chiefs and emirs', at: 3 },
        { left: 'Britain: problem', right: 'invented “tribes,” arbitrary borders', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'Africans resist again and again. [[1]]In German East Africa, the Maji Maji rebels trust sacred water to stop bullets. [[2]]Machine guns and famine kill at least seventy-five thousand. [[3]]Only Ethiopia, with modern rifles, wins.',
      view: { kind: 'cards', title: 'Resisting colonial rule', cards: [
        { head: 'Maji Maji, 1905', text: 'sacred water against German rule', at: 1 },
        { head: 'Crushed', text: '75,000 or more dead, many from famine', at: 2 },
        { head: 'Adwa, 1896', text: 'Ethiopia beats Italy', at: 3, dark: true },
      ] },
    },
    {
      ch: 6, say: 'In seventeen eighty-eight Britain sends convicts to Sydney. [[1]]Settlers and gold seekers follow, and the land is called terra nullius, belonging to no one. [[2]]In eighteen forty, the Treaty of Waitangi puts New Zealand under British protection. [[3]]By nineteen hundred, disease and land loss have cut the native population by more than four fifths, [[4]]and the powers divide the Pacific islands.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 1, routesAt: [0], tagsAt: 4, side: [{ text: 'Convicts, gold, settlers', at: 1 }, { text: 'Waitangi, 1840', at: 2 }, { text: 'Native peoples: 850,000 → 135,000', at: 3, strong: true }, { text: 'Islands divided', at: 4 }] },
    },
    {
      ch: 7, say: 'Now the United States joins in. [[1]]It buys Alaska in eighteen sixty-seven. [[2]]In eighteen ninety-eight it annexes Hawaii and, after a war with Spain, takes Puerto Rico, Guam and the Philippines. [[3]]In nineteen oh three it gets the Panama Canal Zone, and soon claims a right to police the hemisphere.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 1, citiesAt: 0, routesAt: [2, 3], tagsAt: 3, side: [{ text: 'Alaska, 1867', at: 1 }, { text: '1898: Hawaiʻi, Philippines', at: 2, strong: true }, { text: 'Panama, 1903', at: 3 }] },
    },
    {
      ch: 7, say: 'Japan, angry about unequal treaties, builds an empire too. [[1]]It takes Hokkaido, the Kurils and the Ryukyu Islands. [[2]]In eighteen ninety-five it beats China and wins Taiwan. [[3]]In nineteen oh five it beats Russia, [[4]]and in nineteen ten it annexes Korea.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 0, citiesAt: 0, routesAt: [4, 2, 3], tagsAt: 1, side: [{ text: 'Hokkaido, Kurils, Ryukyu', at: 1 }, { text: 'Beats China, 1895', at: 2 }, { text: 'Beats Russia, 1905', at: 3, strong: true }, { text: 'Annexes Korea, 1910', at: 4 }] },
    },
    {
      ch: 8, say: 'Empire also moves people. [[1]]About thirty-two million Europeans go to the United States. [[2]]About two and a half million indentured laborers, mostly Asians, go to tropical plantations, [[3]]replacing enslaved workers after abolition.',
      view: { kind: 'histmap', layout: 'map', step: 8, citiesAt: 0, routesAt: [1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3], tagsAt: 3, side: [{ text: '32 million Europeans to the U.S.', at: 1 }, { text: 'Indentured: 2.5 million', at: 2, strong: true }, { text: 'Plantations after abolition', at: 3 }] },
    },
    {
      ch: 8, say: 'Colonies become export economies. [[1]]Indian cotton goes to British mills and returns as cloth. [[2]]New cash crops spread, like tea in Ceylon. [[3]]And Western-educated Indians found the Indian National Congress in eighteen eighty-five to seek self-rule.',
      view: { kind: 'cards', title: 'Legacies of empire', cards: [
        { head: 'Dependency', text: 'raw cotton out, British cloth in', at: 1 },
        { head: 'Cash crops', text: 'tea in Ceylon, rubber in Malaya', at: 2 },
        { head: 'Nationalism', text: 'Indian National Congress, 1885', at: 3, dark: true },
      ] },
    },
    {
      ch: 9, say: 'Exam tip: AP wants you to separate motives from justifications. [[1]]Motives are what imperialists wanted, like raw materials and markets, [[2]]or strategic footholds and prestige. [[3]]Justifications are how they defended it, like the white man’s burden, [[4]]or social Darwinism.',
      view: { kind: 'table', title: 'Motives vs justifications', rows: [
        { left: 'Motive: economic', right: 'raw materials, markets, labor', at: 1 },
        { left: 'Motive: strategic', right: 'footholds, coaling stations, rivalry', at: 2 },
        { left: 'Justification', right: '“white man’s burden,” civilizing mission', at: 3 },
        { left: 'Justification', right: 'social Darwinism, “scientific” racism', at: 4 },
      ] },
    },
    {
      ch: 10, say: 'Your turn! Explain one way industrialization made imperialism possible. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way industrialization made imperialism possible.', hint: ['Name a technology', 'Say what it did', 'Give an example'] },
    },
    {
      ch: 10, say: 'Here is a strong answer. [[1]]Industrial factories made machine guns like the Maxim gun. [[2]]They let small European armies destroy much larger forces. [[3]]At Omdurman in eighteen ninety-eight, the British killed about ten thousand Sudanese and lost only a few dozen men.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Factories make machine guns', at: 1 }, { text: 'Small armies beat large ones', at: 2 }, { text: 'Omdurman, 1898', at: 3 }] },
    },
    {
      ch: 11, say: 'The whole chapter on one line. [[1]]The Sepoy Revolt, eighteen fifty-seven. [[2]]The Suez Canal opens, eighteen sixty-nine. [[3]]The Berlin Conference, eighteen eighty-four. [[4]]Ethiopia wins at Adwa, eighteen ninety-six. [[5]]The war with Spain, eighteen ninety-eight. [[6]]Japan defeats Russia, nineteen oh five. [[7]]And Japan annexes Korea, nineteen ten.',
      view: { kind: 'timeline', range: [1850, 1915], ticks: [1850, 1860, 1870, 1880, 1890, 1900, 1910], events: [
        { year: 1857, date: '1857', label: 'Sepoy Revolt', at: 1, color: '#B5482A' }, { year: 1869, date: '1869', label: 'Suez Canal', at: 2, color: '#2F4A7A' },
        { year: 1884, date: '1884', label: 'Berlin Conference', at: 3, color: '#2F4A7A' }, { year: 1896, date: '1896', label: 'Adwa', at: 4, color: '#4E7A55' },
        { year: 1898, date: '1898', label: 'War with Spain', at: 5, color: '#B5482A' }, { year: 1905, date: '1905', label: 'Japan beats Russia', at: 6, color: '#B5482A' },
        { year: 1910, date: '1910', label: 'Korea annexed', at: 7, color: '#2F4A7A' },
      ] },
    },
    {
      ch: 11, say: 'Recap. [[1]]Industry gave the motives and the tools for empire, and racist ideas made conquest look like a duty. [[2]]The powers divided India, Asia and Africa. [[3]]The United States and Japan built empires too. [[4]]And empire moved millions of people and bred the nationalists who would one day end it. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Industry gives motives and tools; racism gives excuses.', at: 1 },
        { text: 'India, Asia and Africa divided by 1914.', at: 2 },
        { text: 'The U.S. and Japan build empires too.', at: 3 },
        { text: 'Migration, export economies, nationalism.', at: 4 },
      ] },
    },
  ],
}
