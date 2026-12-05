// History · Chapter 35 video: Nationalism and political identities in Asia, Africa and Latin America. Follows the
// class chapter notes (Bentley & Ziegler, Traditions & Encounters 5e, ch. 35). Maps come from the history site (src/geo).
export default {
  id: '01-nationalism',
  tag: 'WORLD HISTORY · CHAPTER 35 · NATIONALISM WORLDWIDE',
  chapters: ['India', 'Gandhi', 'China', 'Japan', 'Africa', 'Latin America', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 35 } },
  scenes: [
    {
      ch: 0, say: 'Between the two world wars, people in India, China, Africa and Latin America pushed back against foreign power. How did a lawyer in a homespun shawl shake the British Empire? Why did China’s revolution end in civil war? And how did Latin Americans stand up to the United States? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 35 · c. 1910 – 1940 CE', title: 'Nationalism', em: 'worldwide', sub: 'India, China, Africa and Latin America between the wars' },
    },
    {
      ch: 0, say: 'In eighteen eighty-five, educated Indians found the Indian National Congress in Bombay. [[1]]At first they ask politely for a bigger role in British rule. [[2]]Then more than a million Indians fight for Britain in World War One, expecting self-rule. [[3]]Instead, in nineteen nineteen, troops at Amritsar fire into an unarmed crowd. The Congress turns against British rule.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [3, 3], tagsAt: 1, side: [{ text: 'Congress founded, 1885', at: 1 }, { text: 'WWI: 1 million+ Indians serve', at: 2 }, { text: 'Amritsar massacre, 1919', at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'The Congress finds its leader in Mohandas Gandhi, a lawyer who fought discrimination in South Africa and came home in nineteen fifteen. [[1]]His weapon is ahimsa, nonviolence. [[2]]And satyagraha, truth and firmness: break an unjust law openly, and accept the punishment. [[3]]Spin your own cloth, and boycott British goods.',
      view: { kind: 'cards', title: 'Gandhi’s method', cards: [
        { head: 'Ahimsa', text: 'nonviolence toward all living things', at: 1 },
        { head: 'Satyagraha', text: 'break unjust laws; accept punishment', at: 2 },
        { head: 'Boycott', text: 'homespun cloth, no British goods', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Gandhi returns from South Africa. [[1]]From nineteen twenty, millions join his Non-Cooperation Movement. [[2]]Then, in nineteen thirty, he walks two hundred forty miles to the sea at Dandi, and makes salt, breaking the British salt law. [[3]]Tens of thousands follow him to jail, and Britain is forced to negotiate.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [0, 2], tagsAt: 3, side: [{ text: 'Non-Cooperation, 1920–22', at: 1 }, { text: 'Salt March, 1930', at: 2, strong: true }, { text: 'Mass arrests; Britain talks', at: 3 }] },
    },
    {
      ch: 1, say: 'In nineteen thirty-five, Britain gives Indians elected governments in the provinces. [[1]]But many Muslims fear rule by the Hindu majority. [[2]]Muhammad Ali Jinnah’s Muslim League argues that Hindus and Muslims are two nations. [[3]]In nineteen forty it demands a separate Muslim state: Pakistan.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 1, citiesAt: 0, tagsAt: 3, side: [{ text: 'Government of India Act, 1935', at: 0 }, { text: 'Muslim fears of Hindu rule', at: 1 }, { text: 'Jinnah: two nations', at: 2 }, { text: 'Lahore Resolution, 1940', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'In China, a revolt in nineteen eleven brings down the Qing dynasty. [[1]]Sun Yat-sen proclaims a republic in nineteen twelve, but warlords soon carve up the country. [[2]]In nineteen nineteen, the peace conference gives Shandong to Japan, and Beijing’s students protest: the May Fourth Movement. [[3]]Two years later, the Chinese Communist Party is founded in Shanghai.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, tagsAt: 2, side: [{ text: 'Qing falls, 1911–12', at: 0 }, { text: 'Republic, then warlords', at: 1 }, { text: 'May Fourth, 1919', at: 2, strong: true }, { text: 'Communist Party, 1921', at: 3 }] },
    },
    {
      ch: 2, say: 'Sun’s Nationalist Party, the Guomindang, takes Soviet help and lets communists join. [[1]]After Sun dies, Jiang Jieshi marches north to defeat the warlords. [[2]]But in nineteen twenty-seven he turns on the communists and massacres them in Shanghai. [[3]]In nineteen thirty-four, surrounded in Jiangxi, the communists break out on the Long March, thousands of miles to the northwest.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [1, 3], tagsAt: 2, side: [{ text: 'Guomindang + communists', at: 0 }, { text: 'Northern Expedition, 1926', at: 1 }, { text: 'Shanghai massacre, 1927', at: 2 }, { text: 'Long March, 1934–35', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'Fewer than one in ten marchers survive. [[1]]But on the way, Mao Zedong takes control of the party. [[2]]His idea: in China, revolution must come from peasants, not factory workers. [[3]]From his base at Yan’an, he builds a peasant army that fights as guerrillas.',
      view: { kind: 'cards', title: 'Mao Zedong’s communism', cards: [
        { head: 'Leader', text: 'takes control during the Long March, 1935', at: 1 },
        { head: 'Peasants', text: 'not factory workers, lead the revolution', at: 2 },
        { head: 'Guerrilla war', text: 'from the base at Yan’an', at: 3, dark: true },
      ] },
    },
    {
      ch: 3, say: 'Japan already rules Korea and Taiwan. [[1]]When the Depression ruins its silk exports, militarists say Japan needs more land and resources. [[2]]In September nineteen thirty-one, army officers blow up their own railway near Mukden and blame China. [[3]]The army seizes Manchuria and makes it a puppet state, Manchukuo.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 2, routesAt: [3, 3], tagsAt: 0, side: [{ text: 'Depression hits Japan', at: 1 }, { text: 'Mukden Incident, 1931', at: 2, strong: true }, { text: 'Manchukuo, 1932', at: 3 }] },
    },
    {
      ch: 3, say: 'How does the world respond? [[1]]The League of Nations investigates, [[2]]and condemns Japan. [[3]]Japan simply walks out of the League in nineteen thirty-three. [[4]]The League has no army, and the United States only refuses to recognize the conquest.',
      view: { kind: 'chain', title: 'Manchuria tests the League', items: [
        { text: 'League sends the Lytton Commission', at: 1 }, { text: 'League condemns Japan', at: 2 },
        { text: 'Japan leaves the League, 1933', at: 3 }, { text: 'No one enforces the ruling', at: 4 },
      ] },
    },
    {
      ch: 4, say: 'World War One reaches Africa too. [[1]]Allied armies invade Germany’s four colonies. [[2]]More than a million Africans serve as soldiers and porters, and in East Africa the fighting lasts until nineteen eighteen. [[3]]Africans who were sent to fight white soldiers no longer believe Europeans are unbeatable.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 0, routesAt: [1, 1, 1, 1, 2], tagsAt: 3, side: [{ text: 'Allies invade German colonies', at: 1 }, { text: '1 million+ soldiers and porters', at: 2 }, { text: 'Myth of European power fades', at: 3, strong: true }] },
    },
    {
      ch: 4, say: 'After the war, colonial rulers try to make Africa pay. [[1]]Mines dig copper, gold and diamonds. [[2]]Farmers are pushed to grow cash crops like cocoa and peanuts for export. [[3]]Cash taxes and forced labor drive men to work far from home. [[4]]And in Kenya, white settlers take the best land.',
      view: { kind: 'cards', title: 'The colonial economy', cards: [
        { head: 'Mines', text: 'copper, gold and diamonds', at: 1 },
        { head: 'Cash crops', text: 'cocoa, peanuts, cotton, coffee', at: 2 },
        { head: 'Labor', text: 'taxes, migrant and forced labor', at: 3 },
        { head: 'Settlers', text: 'Kenya’s White Highlands', at: 4, dark: true },
      ] },
    },
    {
      ch: 4, say: 'A new African elite, educated in mission schools and abroad, begins to imagine African nations. [[1]]Marcus Garvey, from Jamaica, builds a mass movement in New York: Africa for the Africans. [[2]]W. E. B. Du Bois organizes Pan-African congresses in Paris and London. [[3]]Jomo Kenyatta goes to London to defend Kikuyu land, and later leads Kenya to independence.',
      view: { kind: 'histmap', layout: 'map', step: 6, citiesAt: 0, routesAt: [1, 1, 2, 3, 3, 3], tagsAt: 1, side: [{ text: 'Garvey: Africa for the Africans', at: 1, strong: true }, { text: 'Du Bois: Pan-African Congress', at: 2 }, { text: 'Kenyatta in London', at: 3 }] },
    },
    {
      ch: 5, say: 'Latin America is independent, but after World War One, American money pours in. [[1]]President Taft calls it dollar diplomacy: U.S. loans, and U.S. officials running other countries’ customs houses. [[2]]When trouble threatens U.S. interests, the Marines land: in Nicaragua, Haiti, the Dominican Republic and Mexico. [[3]]Latin Americans call it Yankee imperialism.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 2, citiesAt: 0, routesAt: [2, 2], tagsAt: 2, side: [{ text: 'U.S. investment floods in', at: 0 }, { text: 'Dollar diplomacy', at: 1 }, { text: 'Marines intervene', at: 2 }, { text: '“Yankee imperialism”', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'Who fights back? [[1]]University students protest, and many turn to Marxism. [[2]]In Peru, José Carlos Mariátegui roots socialism in Indigenous traditions. [[3]]And in Mexico, Diego Rivera paints murals that celebrate workers and attack foreign capitalists.',
      view: { kind: 'cards', title: 'Resisting “Yankee imperialism”', cards: [
        { head: 'Students', text: 'protests and Marxism', at: 1 },
        { head: 'Mariátegui', text: 'Peruvian Marxist, Seven Essays, 1928', at: 2 },
        { head: 'Diego Rivera', text: 'murals for workers and Indigenous Mexicans', at: 3, dark: true },
      ] },
    },
    {
      ch: 5, say: 'In nineteen thirty-three, Franklin Roosevelt announces the Good Neighbor Policy: no more armed intervention. [[1]]The Marines leave Nicaragua and Haiti. [[2]]But in Nicaragua, the Marine-trained guard of Anastasio Somoza kills the rebel Sandino, and Somoza becomes a friendly dictator. [[3]]And in nineteen thirty-eight, when Mexico nationalizes its oil, Roosevelt accepts compensation instead of sending troops.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 0, citiesAt: 0, routesAt: [1, 1], tagsAt: 2, side: [{ text: 'Good Neighbor Policy, 1933', at: 0, strong: true }, { text: 'Marines leave', at: 1 }, { text: 'Somoza kills Sandino, 1934', at: 2 }, { text: 'Mexico takes its oil, 1938', at: 3 }] },
    },
    {
      ch: 6, say: 'Exam tip: AP loves to compare Gandhi and Mao. [[1]]Gandhi’s base was the whole Indian nation, peasants included, [[2]]and his method was nonviolent civil disobedience. [[3]]Mao’s base was the peasants, [[4]]and his method was armed guerrilla war. Both turned elite movements into mass movements.',
      view: { kind: 'table', title: 'Gandhi vs Mao', rows: [
        { left: 'Gandhi: base', right: 'all Indians, from elites to peasants', at: 1 },
        { left: 'Gandhi: method', right: 'nonviolence, boycotts, civil disobedience', at: 2 },
        { left: 'Mao: base', right: 'peasants in rural soviets', at: 3 },
        { left: 'Mao: method', right: 'armed guerrilla war', at: 4 },
      ] },
    },
    {
      ch: 7, say: 'Your turn! Explain one way World War One encouraged nationalist movements in Asia or Africa. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way World War I encouraged nationalist movements in Asia or Africa.', hint: ['Name a place', 'Say what the war changed', 'Explain the result'] },
    },
    {
      ch: 7, say: 'Here is a strong answer. [[1]]More than a million Indians fought for Britain, expecting self-rule. [[2]]Instead, Britain passed harsh laws, and troops massacred protesters at Amritsar. [[3]]So the Congress turned against British rule and, under Gandhi, became a mass movement.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Indians serve Britain in WWI', at: 1 }, { text: 'Harsh laws and Amritsar, 1919', at: 2 }, { text: 'Congress becomes a mass movement', at: 3 }] },
    },
    {
      ch: 8, say: 'The whole chapter on one line. [[1]]Revolution in China, nineteen eleven. [[2]]Amritsar and May Fourth, nineteen nineteen. [[3]]The Salt March, nineteen thirty. [[4]]The Mukden Incident, nineteen thirty-one. [[5]]The Good Neighbor Policy, nineteen thirty-three. [[6]]The Long March, nineteen thirty-four. [[7]]And Mexico’s oil, nineteen thirty-eight.',
      view: { kind: 'timeline', range: [1905, 1945], ticks: [1910, 1920, 1930, 1940], events: [
        { year: 1911, date: '1911', label: 'China revolt', at: 1, color: '#B5482A' }, { year: 1919, date: '1919', label: 'Amritsar; May 4th', at: 2, color: '#2F4A7A' },
        { year: 1930, date: '1930', label: 'Salt March', at: 3, color: '#4E7A55' }, { year: 1931, date: '1931', label: 'Mukden', at: 4, color: '#B5482A' },
        { year: 1933, date: '1933', label: 'Good Neighbor', at: 5, color: '#2F4A7A' }, { year: 1934, date: '1934', label: 'Long March', at: 6, color: '#B5482A' },
        { year: 1938, date: '1938', label: 'Mexico’s oil', at: 7, color: '#4E7A55' },
      ] },
    },
    {
      ch: 8, say: 'Recap. [[1]]World War One weakened Europe’s empires and raised colonial hopes. [[2]]Gandhi made Indian nationalism a nonviolent mass movement, but Muslims demanded Pakistan. [[3]]China split between Nationalists and communists, while Japan seized Manchuria. [[4]]Africans and Latin Americans built new identities against foreign power. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'World War I weakens empires and raises hopes.', at: 1 },
        { text: 'Gandhi’s nonviolence; Jinnah demands Pakistan.', at: 2 },
        { text: 'China: Guomindang vs communists; Japan takes Manchuria.', at: 3 },
        { text: 'Pan-Africanism; Latin America vs “Yankee imperialism.”', at: 4 },
      ] },
    },
  ],
}
