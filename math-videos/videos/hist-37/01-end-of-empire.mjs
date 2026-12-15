// History · Chapter 37 video: The End of Empire. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 37). Maps come from the history site (src/geo).
export default {
  id: '01-end-of-empire',
  tag: 'WORLD HISTORY · CHAPTER 37 · THE END OF EMPIRE',
  chapters: ['India', 'Southeast Asia', 'Israel', 'Suez', 'Africa', 'Wars of liberation', 'Apartheid', 'New nations', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 37 } },
  scenes: [
    {
      ch: 0, say: 'How did the peoples of Asia, Africa and the Middle East win their independence? Why did some colonies negotiate while others fought? And what problems did the new nations face? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 37 · 1945 – 1990s CE', title: 'The end', em: 'of empire', sub: 'Decolonization in Asia, the Middle East and Africa' },
    },
    {
      ch: 0, say: 'After World War Two, Britain is too weak to hold India. [[1]]But Jinnah’s Muslim League demands a separate Muslim state: Pakistan. [[2]]In August nineteen forty-seven, British India is split into India and a two-part Pakistan. [[3]]Millions flee across the new borders, and hundreds of thousands are killed.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 2, citiesAt: 0, routesAt: [3, 3, 3, 3], tagsAt: 1, side: [{ text: 'Muslim League: Pakistan', at: 1 }, { text: 'Partition, August 1947', at: 2, strong: true }, { text: 'Millions flee; mass killing', at: 3 }] },
    },
    {
      ch: 0, say: 'Partition leaves deep wounds. [[1]]India and Pakistan fight over Kashmir. [[2]]A Hindu nationalist kills Gandhi in nineteen forty-eight. [[3]]And Nehru keeps India out of both Cold War blocs: a third path called nonalignment.',
      view: { kind: 'cards', title: 'After partition', cards: [
        { head: 'Kashmir', text: 'war in 1947–48; still disputed', at: 1 },
        { head: 'Gandhi', text: 'assassinated, January 1948', at: 2 },
        { head: 'Nonalignment', text: 'Nehru’s “third path” in the Cold War', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'In Southeast Asia, the colonial powers return after Japan’s defeat, but not for long. [[1]]The Philippines go free in nineteen forty-six, [[2]]Burma in nineteen forty-eight, [[3]]and Indonesia in nineteen forty-nine, after four years of war with the Dutch.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, tagsAt: 3, side: [{ text: 'Philippines, 1946', at: 1 }, { text: 'Burma, 1948', at: 2 }, { text: 'Indonesia, 1949', at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'In Vietnam, Ho Chi Minh, a communist and a nationalist, [[1]]defeats the French at Dien Bien Phu in nineteen fifty-four. [[2]]Vietnam is split at the seventeenth parallel. [[3]]The North sends fighters down the Ho Chi Minh Trail, and the United States sends troops to defend the South. [[4]]In nineteen seventy-five, Saigon falls, and Vietnam is reunited.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 2, citiesAt: 0, routesAt: [3, 2, 3], tagsAt: 4, side: [{ text: 'Dien Bien Phu, 1954', at: 1 }, { text: 'Split at the 17th parallel', at: 2 }, { text: 'U.S. troops, 1965–73', at: 3 }, { text: 'Saigon falls, 1975', at: 4, strong: true }] },
    },
    {
      ch: 1, say: 'Why does America fight? [[1]]It fears the spread of communism. [[2]]In nineteen fifty-four, Eisenhower warns that if Indochina falls, its neighbors will fall like dominoes. [[3]]So the United States backs South Vietnam with money and advisers, [[4]]and in nineteen sixty-five it sends combat troops.',
      view: { kind: 'chain', title: 'Why the U.S. fought in Vietnam', items: [
        { text: 'Cold War fear of communism', at: 1 }, { text: 'Domino theory, 1954', at: 2 },
        { text: 'Aid and advisers for the South', at: 3 }, { text: 'Combat troops, 1965', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'Now Palestine. In nineteen seventeen, Britain promises a Jewish national home there, while protecting the rights of the Arab majority. [[1]]In nineteen forty-seven, the United Nations votes to divide Palestine into Jewish and Arab states. [[2]]In nineteen forty-eight Israel declares independence; its Arab neighbors invade, and Israel wins. [[3]]About seven hundred thousand Palestinians flee or are driven out. [[4]]In nineteen sixty-seven, Israel takes the West Bank, Gaza, Sinai and the Golan.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 2, citiesAt: 0, routesAt: [3, 3, 3], tagsAt: 4, side: [{ text: 'UN partition plan, 1947', at: 1 }, { text: 'Israel founded, 1948', at: 2, strong: true }, { text: '≈700,000 Palestinian refugees', at: 3 }, { text: 'Six-Day War, 1967', at: 4 }] },
    },
    {
      ch: 3, say: 'In Egypt, Gamal Abdel Nasser becomes the hero of Arab nationalism. [[1]]When the United States and Britain cancel their help for his Aswan Dam, he nationalizes the Suez Canal, in nineteen fifty-six. [[2]]Israel, Britain and France invade. [[3]]But both superpowers demand a ceasefire, and the invaders pull out. Nasser keeps the canal; the old empires are humbled.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 0], tagsAt: 1, side: [{ text: 'Canal nationalized, 1956', at: 1 }, { text: 'Israel, Britain, France invade', at: 2 }, { text: 'U.S. and USSR: withdraw!', at: 3, strong: true }] },
    },
    {
      ch: 4, say: 'In Africa, the new nations inherit a heavy legacy. [[1]]Borders drawn by Europeans lump together many peoples, languages and religions. [[2]]Négritude writers celebrate African culture against claims of European superiority. [[3]]And many nationalists look to socialism, which brings in the Cold War.',
      view: { kind: 'cards', title: 'Africa’s colonial inheritance', cards: [
        { head: 'Borders', text: 'drawn by Europeans across peoples', at: 1 },
        { head: 'Négritude', text: 'pride in African culture', at: 2 },
        { head: 'Socialism', text: 'brings in the Cold War', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'Then the dam breaks. [[1]]In nineteen fifty-seven, Ghana, led by Kwame Nkrumah, becomes the first colony south of the Sahara to win independence. [[2]]In nineteen sixty, the Year of Africa, seventeen nations go free. [[3]]Britain’s East African colonies follow in the early sixties, [[4]]and Portugal’s colonies only after nineteen seventy-four.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 1, tagsAt: 1, side: [{ text: '1950s: Ghana, 1957', at: 1 }, { text: '1960: the Year of Africa', at: 2, strong: true }, { text: '1961–68: East Africa', at: 3 }, { text: 'After 1974: Portugal’s colonies', at: 4 }] },
    },
    {
      ch: 5, say: 'Where many European settlers live, freedom means war. [[1]]In Algeria, home to a million settlers, the FLN starts a guerrilla war in nineteen fifty-four, and France sends half a million troops. [[2]]Algeria wins in nineteen sixty-two, and the settlers leave. [[3]]In Kenya, Britain crushes the Mau Mau revolt, but still leaves in nineteen sixty-three.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 0, citiesAt: 0, routesAt: [1, 2], tagsAt: 3, side: [{ text: 'FLN war, 1954–62', at: 1 }, { text: 'Algeria free, 1962', at: 2, strong: true }, { text: 'Kenya: Mau Mau; free in 1963', at: 3 }] },
    },
    {
      ch: 6, say: 'South Africa is independent, but only whites can vote. [[1]]From nineteen forty-eight, apartheid gives whites eighty-seven percent of the land, [[2]]and assigns black Africans to poor homelands. [[3]]The African National Congress resists, and Nelson Mandela is jailed for life. [[4]]Under world pressure, Mandela is freed in nineteen ninety, and elected president in nineteen ninety-four.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 1, citiesAt: 3, tagsAt: 2, side: [{ text: 'Apartheid, 1948', at: 1 }, { text: 'Ten “homelands”', at: 2 }, { text: 'ANC; Mandela jailed, 1964', at: 3 }, { text: 'Mandela president, 1994', at: 4, strong: true }] },
    },
    {
      ch: 7, say: 'Asia’s giants choose different roads. In China, Mao’s Great Leap Forward [[1]]causes a famine that kills tens of millions. [[2]]His Cultural Revolution persecutes millions more. [[3]]Deng Xiaoping later opens China to markets, but in nineteen eighty-nine he crushes the protests in Tiananmen Square.',
      view: { kind: 'cards', title: 'Communist China, 1949–1989', cards: [
        { head: 'Great Leap Forward', text: '1958–61: famine kills tens of millions', at: 1 },
        { head: 'Cultural Revolution', text: '1966–76: millions persecuted', at: 2 },
        { head: 'Deng Xiaoping', text: 'markets, but Tiananmen, 1989', at: 3, dark: true },
      ] },
    },
    {
      ch: 7, say: 'In the Middle East, Islamism rises. [[1]]In nineteen seventy-nine, Ayatollah Khomeini’s revolution overthrows the U.S.-backed shah of Iran. [[2]]In nineteen eighty, Saddam Hussein’s Iraq invades Iran; the war ends in stalemate. [[3]]In nineteen ninety, Iraq seizes Kuwait, [[4]]and in nineteen ninety-one a U.S.-led coalition drives it out.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 0, citiesAt: 0, routesAt: [2, 3, 4], tagsAt: 1, side: [{ text: 'Iranian Revolution, 1979', at: 1, strong: true }, { text: 'Iran–Iraq War, 1980–88', at: 2 }, { text: 'Iraq seizes Kuwait, 1990', at: 3 }, { text: 'Gulf War, 1991', at: 4 }] },
    },
    {
      ch: 7, say: 'Independence does not end poverty. [[1]]The Organization of African Unity, founded in nineteen sixty-three, keeps the colonial borders. [[2]]Ethnic wars and coups follow; even Nkrumah is overthrown. [[3]]Countries that export a few raw materials suffer when prices fall, [[4]]and dependency theory blames the world economy.',
      view: { kind: 'chain', title: 'After independence', items: [
        { text: 'OAU keeps colonial borders, 1963', at: 1 }, { text: 'Ethnic wars and coups', at: 2 },
        { text: 'Falling export prices; debt', at: 3 }, { text: 'Dependency theory', at: 4 },
      ] },
    },
    {
      ch: 8, say: 'Exam tip: AP loves to compare paths to independence. [[1]]India wins by mass protest and negotiation. [[2]]Ghana, with few settlers, negotiates its way to freedom. [[3]]Algeria, with a million settlers, must fight an eight-year war. [[4]]And Kenya’s revolt is crushed, but it convinces Britain to leave.',
      view: { kind: 'table', title: 'Negotiation or war?', rows: [
        { left: 'India, 1947', right: 'mass protest, then negotiation', at: 1 },
        { left: 'Ghana, 1957', right: 'few settlers: elections and strikes', at: 2 },
        { left: 'Algeria, 1962', right: 'a million settlers: eight-year war', at: 3 },
        { left: 'Kenya, 1963', right: 'revolt crushed, then talks', at: 4 },
      ] },
    },
    {
      ch: 9, say: 'Your turn! Explain one reason some colonies negotiated their independence, while others fought for it. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE reason some colonies negotiated independence while others fought for it.', hint: ['Name a colony', 'Negotiation or war?', 'Explain why'] },
    },
    {
      ch: 9, say: 'Here is a strong answer. [[1]]Algeria had about a million European settlers. [[2]]They, and France, refused to share power or to leave. [[3]]So the FLN turned to guerrilla war, while Ghana, with few settlers, could negotiate.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Algeria: a million settlers', at: 1 }, { text: 'Settlers and France refuse to leave', at: 2 }, { text: 'FLN war; Ghana negotiates', at: 3 }] },
    },
    {
      ch: 10, say: 'On one line: [[1]]Partition, nineteen forty-seven. [[2]]Israel, nineteen forty-eight. [[3]]Dien Bien Phu, nineteen fifty-four. [[4]]Ghana, nineteen fifty-seven. [[5]]Algeria, nineteen sixty-two. [[6]]Iran’s revolution, nineteen seventy-nine. [[7]]And Mandela becomes president, nineteen ninety-four.',
      view: { kind: 'timeline', range: [1940, 2000], ticks: [1950, 1960, 1970, 1980, 1990], events: [
        { year: 1947, date: '1947', label: 'Partition', at: 1, color: '#2F4A7A' }, { year: 1948, date: '1948', label: 'Israel', at: 2, color: '#4E7A55' },
        { year: 1954, date: '1954', label: 'Dien Bien Phu', at: 3, color: '#B5482A' }, { year: 1957, date: '1957', label: 'Ghana', at: 4, color: '#2F4A7A' },
        { year: 1962, date: '1962', label: 'Algeria', at: 5, color: '#B5482A' },
        { year: 1979, date: '1979', label: 'Iran', at: 6, color: '#4E7A55' }, { year: 1994, date: '1994', label: 'Mandela', at: 7, color: '#2F4A7A' },
      ] },
    },
    {
      ch: 10, say: 'Recap. [[1]]A weakened Europe gave up its empires, starting with India in nineteen forty-seven. [[2]]Partitions in India and Palestine created millions of refugees. [[3]]The Cold War shaped Vietnam and the Suez Crisis. [[4]]Africa won freedom by talks or by war, but faced colonial borders, poverty and, in South Africa, apartheid until nineteen ninety-four. Now try the practice questions!',
      view: { kind: 'recap', items: [
        { text: 'A weakened Europe gives up its empires.', at: 1 },
        { text: 'Partitions: India 1947, Palestine 1948.', at: 2 },
        { text: 'Cold War: Vietnam and Suez.', at: 3 },
        { text: 'Africa free; borders, poverty, apartheid.', at: 4 },
      ] },
    },
  ],
}
