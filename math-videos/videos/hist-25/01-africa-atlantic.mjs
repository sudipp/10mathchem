// History · Chapter 25 video: Africa and the Atlantic world. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 25). Maps come from the history site (src/geo).
export default {
  id: '01-africa-atlantic',
  tag: 'WORLD HISTORY · CHAPTER 25 · AFRICA AND THE ATLANTIC',
  chapters: ['African states', 'Kongo & Ndongo', 'Faith', 'Slave trade', 'Middle Passage', 'Effects on Africa', 'The Americas', 'Abolition', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 25 } },
  scenes: [
    {
      ch: 0, say: 'How did Africa’s kingdoms deal with the Portuguese? How did an old slave trade become the largest forced migration in history? And how did enslaved Africans fight back? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 25 · c. 1450 – 1888 CE', title: 'Africa and', em: 'the Atlantic world', sub: 'States, slavery and resistance' },
    },
    {
      ch: 0, say: 'In fifteen hundred, the biggest state in West Africa is Songhay, centered on Gao on the Niger River. [[1]]It controls the gold and salt trade. [[2]]But in fifteen ninety-one, a Moroccan army armed with muskets crosses the Sahara, [[3]]and defeats Songhay at Tondibi. The empire breaks apart into smaller states.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [2], tagsAt: 3, side: [{ text: 'Songhay: gold and salt', at: 1, strong: true }, { text: 'Moroccan muskets, 1591', at: 2 }, { text: 'Tondibi: Songhay falls', at: 3 }] },
    },
    {
      ch: 0, say: 'On the east coast, the Swahili cities grow rich from Indian Ocean trade. [[1]]Vasco da Gama sails past in fourteen ninety-eight. [[2]]In fifteen oh two he forces Kilwa to pay tribute, [[3]]and in fifteen oh five a Portuguese fleet sacks Kilwa and Mombasa. Ships with cannon can seize ports, but not the African interior.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, routesAt: [1, 3], tagsAt: 3, side: [{ text: 'Da Gama, 1498', at: 1 }, { text: 'Kilwa pays tribute, 1502', at: 2 }, { text: 'Kilwa and Mombasa sacked, 1505', at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'In central Africa, the Portuguese reach the Kingdom of Kongo in fourteen eighty-three. [[1]]King Afonso the First becomes a devoted Catholic and tries to convert his people. [[2]]But Portuguese traders buy captives everywhere, and Afonso’s protests fail. [[3]]In sixteen sixty-five, a Portuguese army defeats Kongo at Mbwila and beheads its king.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [0, 2, 2], tagsAt: 3, side: [{ text: 'Afonso I: Catholic king', at: 1, strong: true }, { text: 'Traders buy captives', at: 2 }, { text: 'Mbwila, 1665', at: 3 }] },
    },
    {
      ch: 1, say: 'South of Kongo is Ndongo, ruled from sixteen twenty-four by Queen Nzinga. [[1]]She takes the title of king and leads her armies herself. [[2]]She allies with the Dutch, who hold Luanda from sixteen forty-one to sixteen forty-eight. [[3]]She never drives the Portuguese out, but she resists them for forty years.',
      view: { kind: 'cards', title: 'Queen Nzinga of Ndongo, 1624–1663', cards: [
        { head: 'Ruler', text: 'takes the title of king; leads her armies', at: 1 },
        { head: 'Ally', text: 'the Dutch, who hold Luanda 1641–1648', at: 2 },
        { head: 'Resistance', text: 'forty years against Portugal', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Farther south, the kingdom of Mutapa trades gold through Sofala. [[1]]In sixteen fifty-two the Dutch found Cape Town, to supply their ships sailing to Asia. [[2]]Settlers move inland and take grazing land from the Khoikhoi herders.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [0, 1], tagsAt: 2, side: [{ text: 'Mutapa gold → Sofala', at: 0 }, { text: 'Cape Town, 1652', at: 1, strong: true }, { text: 'Khoikhoi lose land', at: 2 }] },
    },
    {
      ch: 2, say: 'Islam spreads through Africa’s trading cities. [[1]]Timbuktu becomes a great center of Muslim scholarship. [[2]]African Muslims keep many older customs, so from the sixteen eighties the Fulani fight to impose strict Islamic law. [[3]]In Kongo, Dona Beatriz teaches that Jesus was African and Kongo is the Holy Land. She is burned at the stake in seventeen oh six.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 1, tagsAt: 2, side: [{ text: 'Timbuktu: Islamic learning', at: 1, strong: true }, { text: 'Fulani: strict sharia', at: 2 }, { text: 'Antonians: African Christianity', at: 3 }] },
    },
    {
      ch: 3, say: 'Slavery is old in Africa. [[1]]Slaves are usually war captives or criminals, and they can join their owner’s clan. [[2]]Muslim merchants carry slaves across the Sahara and the Indian Ocean. [[3]]In fourteen forty-one, the Portuguese begin taking captives on the Atlantic coast. [[4]]Then sugar plantations in the Americas turn a trickle into a flood.',
      view: { kind: 'chain', title: 'How the Atlantic slave trade grew', items: [
        { text: 'Slavery of war captives in Africa', at: 1 }, { text: 'Islamic slave trade', at: 2 },
        { text: 'Portuguese take captives, 1441', at: 3 }, { text: 'Plantations: huge demand', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'The result is the triangular trade. [[1]]Ships carry guns, cloth and iron from Europe to Africa. [[2]]Then enslaved Africans across the Atlantic: the Middle Passage. [[3]]Then sugar, tobacco and cotton back to Europe. [[4]]In the South Atlantic, ships also sail straight between Angola and Brazil.',
      view: { kind: 'histmap', layout: 'map', step: 5, citiesAt: 0, routesAt: [1, 2, 3, 4, 4], tagsAt: 0, side: [{ text: 'Europe → Africa: guns, cloth', at: 1 }, { text: 'Africa → Americas: captives', at: 2, strong: true }, { text: 'Americas → Europe: cash crops', at: 3 }] },
    },
    {
      ch: 4, say: 'For captives, the ordeal begins with a raid, [[1]]then a forced march in chains to the coast, where they wait in pens for a ship. [[2]]On board, people are packed below deck for four to six weeks or more, with little air, food or water. [[3]]About twelve million Africans are shipped across the Atlantic, and many die on the way.',
      view: { kind: 'cards', title: 'The Middle Passage', cards: [
        { head: 'Capture', text: 'raids, forced march, coastal pens', at: 1 },
        { head: 'The crossing', text: 'packed below deck for 4–6 weeks', at: 2 },
        { head: 'The toll', text: 'about 12 million shipped; many die', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'Where do the survivors go? [[1]]About half go to the Caribbean, [[2]]a third to Brazil, [[3]]about twelve percent to Spanish America, [[4]]and only about five percent to North America.',
      view: { kind: 'histmap', layout: 'map', step: 7, citiesAt: 0, routesAt: [1, 2, 3, 4], tagsAt: 4, side: [{ text: 'Caribbean ≈ 50%', at: 1, strong: true }, { text: 'Brazil ≈ 33%', at: 2 }, { text: 'Spanish America ≈ 12%', at: 3 }, { text: 'North America ≈ 5%', at: 4 }] },
    },
    {
      ch: 5, say: 'Inside Africa, the effects are uneven. [[1]]Asante, Dahomey and Oyo grow powerful by selling war captives. [[2]]Guns bought with captives make wars deadlier: more weapons, more slaves; more slaves, more weapons. [[3]]Peoples far from the ports, like Rwanda and Buganda, largely avoid the trade.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 1, citiesAt: 1, tagsAt: 2, side: [{ text: 'Asante, Dahomey, Oyo profit', at: 1, strong: true }, { text: 'Guns-for-captives cycle', at: 2 }, { text: 'Interior: little affected', at: 3 }] },
    },
    {
      ch: 5, say: 'About two-thirds of the captives are young men. [[1]]So many communities are left with far more women than men, which encourages polygamy and pushes women into men’s work. [[2]]Meanwhile manioc and maize from the Americas become staple foods, [[3]]so Africa’s total population keeps growing, even as some regions lose millions.',
      view: { kind: 'cards', title: 'African societies change', cards: [
        { head: 'Sex ratios', text: 'more women than men → polygamy', at: 1 },
        { head: 'New crops', text: 'manioc and maize from the Americas', at: 2 },
        { head: 'Population', text: 'grows overall; some regions drained', at: 3, dark: true },
      ] },
    },
    {
      ch: 6, say: 'In the Caribbean and Brazil, disease and brutal work kill people faster than children are born, so planters keep buying more captives. [[1]]Enslaved people resist: they work slowly, break tools and run away to maroon communities, like Palmares in Brazil. [[2]]And in seventeen ninety-one, the enslaved people of Saint-Domingue rise up. [[3]]In eighteen oh four they win independence, as Haiti.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 2, citiesAt: 0, tagsAt: 1, side: [{ text: 'Slow work, sabotage, flight', at: 1 }, { text: 'Saint-Domingue revolt, 1791', at: 2 }, { text: 'Haiti independent, 1804', at: 3, strong: true }] },
    },
    {
      ch: 6, say: 'Africans from many different peoples build new cultures in the Americas. [[1]]They create creole languages that mix African and European words. [[2]]And they blend Christianity with African traditions, in religions like Vodou, Santería and Candomblé.',
      view: { kind: 'cards', title: 'African-American cultures', cards: [
        { head: 'Creole languages', text: 'African and European words mixed', at: 1 },
        { head: 'Blended faiths', text: 'Vodou, Santería, Candomblé', at: 2, dark: true },
      ] },
    },
    {
      ch: 7, say: 'By the late seventeen hundreds, slavery is under attack. [[1]]Olaudah Equiano, a former slave, publishes his life story in seventeen eighty-nine. [[2]]Slavery also gets more expensive: sugar prices fall while slave prices rise. [[3]]Britain bans the slave trade in eighteen oh seven. [[4]]Emancipation follows, ending with Brazil in eighteen eighty-eight.',
      view: { kind: 'chain', title: 'The road to abolition', items: [
        { text: 'Equiano’s Narrative, 1789', at: 1 }, { text: 'Slavery grows costly', at: 2 },
        { text: 'Britain bans the trade, 1807', at: 3 }, { text: 'Emancipation, 1833–1888', at: 4 },
      ] },
    },
    {
      ch: 8, say: 'Exam tip: AP loves to compare slavery in Africa with slavery in the Americas. [[1]]In Africa, slaves were mostly war captives or criminals, [[2]]and they could marry and even join their owner’s clan. [[3]]In the Americas, slavery was based on race, [[4]]and it was for life, passed down to children.',
      view: { kind: 'table', title: 'Slavery in Africa vs the Americas', rows: [
        { left: 'Africa: who', right: 'war captives, criminals', at: 1 },
        { left: 'Africa: status', right: 'could marry, join the owner’s clan', at: 2 },
        { left: 'Americas: who', right: 'Africans, based on race', at: 3 },
        { left: 'Americas: status', right: 'property for life, passed to children', at: 4 },
      ] },
    },
    {
      ch: 9, say: 'Your turn! Explain one way the Atlantic slave trade affected African societies. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way the Atlantic slave trade affected African societies.', hint: ['Name a state or region', 'Say what changed', 'Explain why'] },
    },
    {
      ch: 9, say: 'Here is a strong answer. [[1]]European traders offered guns for captives. [[2]]So states like Dahomey raided their neighbors to take captives to sell. [[3]]That made wars more frequent and deadlier, and drained whole regions of young men.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Europeans trade guns for captives', at: 1 }, { text: 'Dahomey raids neighbors', at: 2 }, { text: 'Deadlier wars; young men lost', at: 3 }] },
    },
    {
      ch: 10, say: 'The whole chapter on one line. [[1]]The Portuguese reach Kongo, fourteen eighty-three. [[2]]Songhay falls, fifteen ninety-one. [[3]]Nzinga takes power, sixteen twenty-four. [[4]]Mbwila, sixteen sixty-five. [[5]]The Haitian Revolution begins, seventeen ninety-one. [[6]]Britain bans the trade, eighteen oh seven. [[7]]And Brazil ends slavery, eighteen eighty-eight.',
      view: { kind: 'timeline', range: [1450, 1940], ticks: [1500, 1600, 1700, 1800, 1900], events: [
        { year: 1483, date: '1483', label: 'Kongo', at: 1, color: '#2F4A7A' }, { year: 1591, date: '1591', label: 'Songhay falls', at: 2, color: '#B5482A' },
        { year: 1624, date: '1624', label: 'Nzinga', at: 3, color: '#4E7A55' }, { year: 1665, date: '1665', label: 'Mbwila', at: 4, color: '#B5482A' },
        { year: 1791, date: '1791', label: 'Haiti revolt', at: 5, color: '#B5482A' }, { year: 1807, date: '1807', label: 'Trade banned', at: 6, color: '#2F4A7A' },
        { year: 1888, date: '1888', label: 'Brazil frees slaves', at: 7, color: '#4E7A55' },
      ] },
    },
    {
      ch: 10, say: 'Recap. [[1]]Strong African states traded with, allied with and fought the Portuguese. [[2]]Islam and Christianity spread and blended with African beliefs. [[3]]About twelve million Africans were shipped across the Atlantic, and guns for captives made African wars deadlier. [[4]]Enslaved Africans built the Americas, resisted, won Haiti, and saw slavery abolished by eighteen eighty-eight. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'African states trade with, ally with and fight Portugal.', at: 1 },
        { text: 'Islam and Christianity blend with African beliefs.', at: 2 },
        { text: '12 million shipped; guns for captives fuel wars.', at: 3 },
        { text: 'Resistance, Haiti, and abolition by 1888.', at: 4 },
      ] },
    },
  ],
}
