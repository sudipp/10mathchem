// Chapter 25 · Africa and the Atlantic World (Bentley & Ziegler, Traditions & Encounters, 5th ed.).
// Built from the class chapter notes. Explanations are original; quoted sources are public-domain texts.

// Title, era and big question live in ./index.js; the map is in ../maps/ch25.js.
export default {
  hook: 'In 1526 Afonso I, the Christian king of Kongo, wrote to the king of Portugal that traders were kidnapping his own subjects, even nobles and members of the royal family, and selling them to slave ships. He asked for priests and teachers, not merchants. Nobody stopped the trade. Over the next three centuries more than 12 million Africans were shipped across the Atlantic, and the sugar, tobacco and cotton they grew made fortunes in Europe and the Americas.',
  apNote: 'This chapter covers AP Unit 4 from the African side. Topic 4.4–4.5: the Atlantic slave trade and the triangular trade; Topic 4.6: resistance (Queen Nzinga, maroons); Topic 4.7: changing social hierarchies. Abolition and the Haitian Revolution open Unit 5 (Topics 5.3 and 5.9). Expect stimulus MCQs on slave-trade sources, SAQs on the effects of the trade on Africa, and LEQs comparing slavery in Africa with chattel slavery in the Americas.',
  themes: ['Economic systems', 'Social structures', 'Governance', 'Cultural developments', 'Humans and the environment'],
  // Outside video for step 1: [YouTube id, title, creator]
  video: ['3NXC4Q_4JVg', 'The Atlantic slave trade: What too few textbooks told you - Anthony Hazard', 'TED-Ed'],
  mapSub: 'Press Play all, or step through. Start with Songhay, the Swahili coast and Kongo, follow the Portuguese around Africa, then trace the triangular trade, the Middle Passage and the revolt that created Haiti.',
  // Timeline zoom buttons; the first is the default view.
  zooms: [
    { label: 'Whole chapter', from: 1430, to: 1900 },
    { label: 'African states', from: 1460, to: 1670 },
    { label: 'Slave trade', from: 1440, to: 1810 },
    { label: 'Abolition', from: 1780, to: 1895 },
    { label: 'Long view', from: 1400, to: 1900 },
  ],
  bigIdeas: [
    'Strong African states kept control of their own lands until the 1800s: Europeans traded on the coast, while Songhay fell to Morocco, the Swahili ports to Portuguese guns, and Kongo and Ndongo fought the Portuguese in Angola.',
    'Islam and Christianity both spread in Africa, and both blended with African beliefs, from the scholars of Timbuktu to the Antonian movement in Kongo.',
    'The Atlantic slave trade grew out of older African and Islamic slave trades but became far larger and deadlier: about 12 million captives crossed the Atlantic, and European guns traded for captives made African wars more violent.',
    'Enslaved Africans built the plantation economies of the Americas, resisted in many ways, created new African-American cultures, and finally saw the trade and slavery abolished between 1803 and 1888.',
  ],

  sections: [
    {
      id: 'west-east', title: 'West and East Africa: Songhay and the Swahili coast', when: '1464 – 1591', theme: 'Governance', map: 0,
      lead: 'In 1500 the largest state in West Africa was Songhay, heir to Ghana and Mali. On the east coast, the rich Swahili city-states met a new kind of visitor: Portuguese ships armed with cannon.',
      body: [
        'West African empires had grown rich on the trans-Saharan trade since the eighth century: first Ghana (not related to the modern country), then Mali in the thirteenth century (Chapter 18). In the fifteenth century Songhay, centered on Gao on the Niger River, took over their role.',
        'Sunni Ali (r. 1464–1492) built a strong cavalry army and a fleet of war canoes on the Niger, and conquered Timbuktu and Jenne. Under Askia Muhammad, Songhay controlled the gold and salt trade and supported Muslim scholars. In 1591 a Moroccan army that had crossed the Sahara with muskets defeated Songhay’s much larger army at Tondibi. Songhay broke apart, and smaller city-states and kingdoms, such as the Hausa cities, took local control.',
        'On the east coast, Swahili city-states such as Kilwa, Mombasa and Malindi traded gold, ivory and slaves across the Indian Ocean. Vasco da Gama skirmished with them in 1497–1498. In 1502 he returned and forced Kilwa to pay tribute, and in 1505 a Portuguese fleet sacked Kilwa and Mombasa.',
        'The Portuguese built forts and tried to tax the Indian Ocean trade. They never controlled it, but the Swahili cities declined as trade moved elsewhere.',
      ],
      facts: ['Ghana → Mali → Songhay', 'Sunni Ali: army and Niger fleet', 'Tondibi 1591: Moroccan muskets defeat Songhay', 'Portuguese sack Kilwa and Mombasa, 1505'],
      chain: ['Songhay controls the gold and salt trade', 'Morocco wants the gold', 'Musket army crosses the Sahara, 1591', 'Songhay breaks into smaller states'],
      soWhat: 'Gunpowder weapons decided both stories, as they did for the land empires of Unit 3. This is AP Topic 4.4: European sea power could seize ports but not, yet, the African interior.',
      video: ['uyN-jFvI9vo', 'Sea-Based EMPIRES ESTABLISHED [AP World History Review—Unit 4 Topic 4]', 'Heimler’s History'],
      factCheck: 'Your notes end Sunni Ali’s reign in 1493. He died in late 1492; Askia Muhammad seized the throne from his son in 1493.',
    },
    {
      id: 'kongo', title: 'Kongo, Ndongo and the Portuguese', when: '1483 – 1665', theme: 'Governance', map: 2,
      lead: 'In west-central Africa, two kingdoms tried to use the Portuguese for their own ends. Kongo welcomed them and became Christian. Ndongo’s Queen Nzinga fought them for forty years.',
      body: [
        'Portuguese ships reached the Kingdom of Kongo in 1483. Its king was baptized in 1491, and his son Nzinga Mbemba ruled as King Afonso I (r. 1506–1542). Afonso was a sincere and zealous Catholic who tried to convert all his people, but Christianity was also useful: it brought Portuguese priests, teachers, advisers and weapons.',
        'At first the Portuguese raided for slaves themselves, but they soon found it easier to trade guns and goods for captives supplied by African dealers, and they dealt with many rulers besides the king of Kongo. Afonso and later kings protested and tried to slow the trade, without success. Relations grew worse until a Portuguese army defeated Kongo at the Battle of Mbwila in 1665 and beheaded its king. The slave trade then shifted south, to Angola.',
        'The Kingdom of Ndongo, south of Kongo, first grew rich and independent from Kongo by selling slaves to the Portuguese. From Luanda (founded 1576) the Portuguese then pushed inland. Queen Nzinga (r. 1624–1663) resisted them. To be accepted as a ruler, she took the title of king and sometimes dressed and led armies as a man.',
        'Nzinga allied with the Dutch, who held Luanda from 1641 to 1648, but the alliance failed to drive the Portuguese out. She ruled from Matamba until her death in 1663, after which Ndongo’s power declined.',
      ],
      facts: ['Portuguese reach Kongo, 1483', 'Afonso I (r. 1506–1542): Catholic king', 'Battle of Mbwila, 1665: king beheaded', 'Queen Nzinga (r. 1624–1663) resists Portugal'],
      chain: ['Kongo kings convert and trade with Portugal', 'Portuguese buy captives from many dealers', 'Kongo protests; relations sour', 'Portugal defeats Kongo, 1665', 'Trade shifts south to Angola'],
      soWhat: 'Kongo and Ndongo show African rulers making choices, allying, converting and resisting, not just reacting. Nzinga is AP’s favorite example of resistance to a sea-based empire (Topic 4.6).',
      video: ['bSL0zwBsjQs', 'CHALLENGES to STATE Power, 1450-1750 [AP World History Review—Unit 4 Topic 6]', 'Heimler’s History'],
      factCheck: 'Your notes date Nzinga’s reign from 1623. Most historians date it from 1624, when her brother, King Ngola Mbandi, died.',
    },
    {
      id: 'southern', title: 'Southern Africa and the Cape', when: '1300 – 1750', theme: 'Humans and the environment', map: 3,
      lead: 'Southern Africa’s kingdoms traded gold through the Swahili coast long before Europeans arrived. In 1652 the Dutch built a supply station at the Cape that grew into a settler colony.',
      body: [
        'Chieftains in the southern African interior grew wealthy by trading gold, ivory and copper with the Swahili city-states. Great Zimbabwe, with its huge stone walls, was at its height around 1300–1450; afterward the kingdom of Mutapa controlled the gold trade to the coast at Sofala.',
        'In 1652 the Dutch East India Company (VOC) founded Cape Town as a station where its ships could take on fresh water, meat and vegetables on the long voyage to Asia.',
        'Dutch settlers, later called Boers or Afrikaners, moved inland to farm and herd cattle. They took grazing land from the Khoikhoi, herding peoples whose communities were also devastated by smallpox in 1713, and used enslaved people brought from Asia and other parts of Africa. Britain took over the Cape in the 1790s and 1800s.',
      ],
      facts: ['Great Zimbabwe, c. 1300–1450', 'Mutapa trades gold through Sofala', 'Cape Town founded by the VOC, 1652', 'Settlers displace the Khoikhoi'],
      chain: ['VOC ships need supplies', 'Cape Town founded, 1652', 'Settlers move inland', 'Khoikhoi lose land; smallpox spreads', 'A European settler colony in Africa'],
      soWhat: 'The Cape was the one place in sub-Saharan Africa where Europeans built a settler colony before 1800, much like the colonies of North America in Chapter 24.',
    },
    {
      id: 'faith', title: 'Islam and Christianity in Africa', when: '1500 – 1750', theme: 'Cultural developments', map: 4,
      lead: 'Both Islam and Christianity won African followers, and both changed as they did. African converts blended the new faiths with older beliefs.',
      body: [
        'Most Africans followed their own religions, which honored a creator god, lesser spirits and the ancestors. Islam spread first in commercial centers along the trade routes. By the sixteenth century Timbuktu was a major center of Islamic scholarship, with schools and libraries.',
        'African Muslims kept many older traditions, such as rituals honoring ancestors and spirits, and they did not adopt Arab standards of female modesty: women often went in public without veils and mixed freely with men. In response, the Fulani, a people of West Africa, began military campaigns in the 1680s to impose strict observance of Islamic law (sharia). Their movement spread across West Africa into the 1800s.',
        'Christianity in Kongo also blended with local beliefs. In the early 1700s a young noblewoman, Dona Beatriz (Kimpa Vita), said she was possessed by Saint Anthony of Padua. Her Antonian movement taught that Jesus was a black African, that Kongo was the Holy Land, and that heaven was for Africans.',
        'She urged Kongo’s rival lords to unite under one king. European missionaries persuaded King Pedro IV that she was a heretic, and in 1706 she was burned at the stake. Her ideas lived on among Kongolese Christians, including those carried to the Americas.',
      ],
      facts: ['Timbuktu: center of Islamic learning', 'Fulani campaigns for sharia from the 1680s', 'Antonian movement: Jesus as a black African', 'Dona Beatriz burned, 1706'],
      chain: ['Islam and Christianity reach Africa', 'Converts keep older beliefs', 'Syncretic African faiths', 'Reformers (Fulani) and Europeans push back'],
      soWhat: 'Syncretism, the blending of religions, is a key AP idea (Topic 4.1 and 3.3). Compare the Antonians with the Virgin of Guadalupe in Mexico (Chapter 24).',
    },
    {
      id: 'foundations', title: 'Foundations of the slave trade', when: '1441 – 1800', theme: 'Economic systems', map: 5,
      lead: 'Slavery was old in Africa, and Muslim merchants had long carried African slaves north and east. Europeans joined in the 1400s, and plantation demand turned a trickle into a flood.',
      body: [
        'Slavery in Africa went back to ancient times. Slaves were usually war captives, criminals or people expelled from their clans. Because land was held by communities rather than owned privately, wealth and power came from controlling people and their labor. Slaves could work, marry and sometimes be absorbed into their owners’ families and clans.',
        'Muslim merchants had carried African slaves across the Sahara, the Red Sea and the Indian Ocean for centuries. Raiders captured people in villages, and they were sold at markets such as the Swahili ports. These traders depended on African rulers and dealers to supply captives.',
        'In 1441 Portuguese sailors raided the West African coast and seized twelve people. Africans fought back hard, but Portuguese traders found African dealers ready to sell captives. By 1460 about 500 slaves a year were shipped to work as miners, porters and servants in Portugal and Spain; by 1520, about 2,000 a year went to sugar plantations in the Atlantic islands and the Americas.',
        'The result was the triangular trade. Ships carried European manufactured goods, especially guns and cloth, to Africa; enslaved Africans to the Americas; and cash crops such as sugar, tobacco and cotton back to Europe.',
      ],
      facts: ['African slavery: captives, criminals, outcasts', 'Islamic slave trade across Sahara and Indian Ocean', 'Portuguese raid, 1441', 'Triangular trade: goods → captives → cash crops'],
      chain: ['Slavery already exists in Africa', 'Portuguese trade for captives, 1440s', 'Sugar plantations need labor', 'Demand for captives soars', 'The triangular trade'],
      soWhat: 'AP asks how the Atlantic trade differed from earlier slavery: it was vastly larger, hereditary and based on race, and it fed a global market in plantation crops.',
      video: ['dnV_MTFEGIY', 'The Atlantic Slave Trade: Crash Course World History #24', 'CrashCourse'],
    },
    {
      id: 'middle-passage', title: 'The Middle Passage', when: '1500 – 1867', theme: 'Social structures', map: 7,
      lead: 'The Middle Passage was the second leg of the triangle, the voyage from Africa to the Americas. For millions of people it was the worst part of an ordeal that began with capture.',
      body: [
        'Raiding parties captured people, often far inland, and marched them in chains to the coast. There they were held in pens or forts until a ship arrived. Many died on these marches and in the pens.',
        'On board, captives were packed below deck in chains, with little air, food or water. The crossing took four to six weeks or longer. Disease, despair and violence killed many; some people refused to eat or jumped overboard, and crews put down shipboard revolts with force.',
        'From the 1400s to the 1800s about 12 million Africans were shipped across the Atlantic, and millions more died before they ever boarded. Your notes’ chart shows where the survivors went: about half to the Caribbean, a third to Brazil, about 12 percent to Spanish Central and South America, and only about 5 percent to North America. (Newer counts put Brazil’s share closer to 45 percent.)',
      ],
      facts: ['Capture, forced march, coastal pens', 'Crossing: 4–6 weeks', 'About 12 million shipped', 'Caribbean and Brazil take most; North America about 5%'],
      chain: ['Raids and wars produce captives', 'Forced march to the coast', 'Packed slave ships', 'Disease and despair kill many', 'Survivors sold in the Americas'],
      soWhat: 'Numbers matter on the AP exam, but so does scale: no earlier slave trade moved so many people so far. The Middle Passage is also where AP sources such as Equiano come from.',
      video: ['S72vvfBTQws', 'The Transatlantic Slave Trade: Crash Course Black American History #1', 'CrashCourse'],
      factCheck: 'Your notes say deaths at sea were often over 50 percent at first and that about 4 million of 12 million died before arrival. Ship records (the Slave Voyages database) count about 12.5 million people embarked and 10.7 million landed, so about 1.8 million died at sea. Average deaths on board fell from around 20 percent in the early centuries to under 10 percent by the late 1700s. Millions more died in raids, marches and pens in Africa, which is why totals that include them run higher.',
    },
    {
      id: 'africa-effects', title: 'How the slave trade changed Africa', when: '1500 – 1800', theme: 'Social structures', map: 6,
      lead: 'The slave trade did not affect all of Africa the same way. Some states grew rich and powerful from it; others were emptied by it; and some far from the coast were barely touched.',
      body: [
        'Peoples far from the Atlantic ports, such as Rwanda, Buganda, the Maasai and the Turkana in East Africa, largely avoided the trade. On the west coast, states such as Asante, Dahomey and Oyo profited from it by selling captives taken in war.',
        'Firearms made old conflicts deadlier. Rulers needed guns to stay strong, and the way to buy guns was to sell captives: more weapons meant more slaves, and more slaves meant more weapons. Dahomey built an army, including regiments of women soldiers, that raided its neighbors for captives, and in 1727 it conquered the port of Ouidah.',
        'About two-thirds of the captives were young men between 14 and 35. Societies that lost them were left with more women than men, which encouraged polygamy and pushed women into work that men had done.',
        'Trade with Europeans also brought new goods and new crops from the Americas. Manioc (cassava), maize and peanuts grew well in African soils, and manioc flour became a staple food. The larger food supply let Africa’s total population keep growing, even as the slave trade drained some regions of millions of people.',
      ],
      facts: ['Asante, Dahomey, Oyo profit', 'Rwanda, Buganda, Maasai, Turkana avoid it', 'Guns-for-captives cycle', 'Manioc and maize: population still grows'],
      chain: ['Europeans offer guns for captives', 'Rulers raid neighbors for captives', 'Wars become more violent', 'Young men removed; sex ratios distorted', 'Slave-trading states like Dahomey rise'],
      soWhat: 'AP LEQs often ask about effects of the trade on Africa. Strong answers show variety: profit for some states, devastation for others, and continuity in the interior.',
    },
    {
      id: 'plantations', title: 'Plantation societies and resistance', when: '1516 – 1804', theme: 'Social structures', map: 8,
      lead: 'Most enslaved Africans ended up on plantations in the tropical Americas. They resisted in many ways, and in Saint-Domingue they won.',
      body: [
        'The first sugar plantation in the Americas was set up on Hispaniola in 1516. Plantations spread to Mexico, Brazil, the Caribbean and North America. Sugar was the main crop, later joined by tobacco, rice, indigo, cotton and coffee. Plantations depended on enslaved labor and had a racial division of work: small numbers of European owners and managers over large numbers of enslaved Africans.',
        'In the Caribbean and South America, enslaved populations could not grow naturally. Malaria and yellow fever, brutal work, poor food and sanitation, and having far more men than women meant that deaths outnumbered births, so planters kept importing new captives. In North America there was less tropical disease and a more even balance of men and women, and as prices rose in the 1700s, slave owners encouraged families.',
        'Enslaved people resisted by working slowly, breaking tools, sabotaging crops and running away. Runaways formed maroon communities in mountains and forests, such as Palmares in Brazil and the Maroons of Jamaica.',
        'Revolts were common but were almost always crushed by better-armed colonists. The one complete success was in the French colony of Saint-Domingue. Its revolution began in 1791, led after 1793 by Toussaint Louverture, and in 1804 the colony became independent Haiti.',
        'Enslaved Africans from many peoples built new cultures. Where enough people shared a language they kept it; otherwise they created creole languages that mixed European and African words. They blended Christianity with African traditions in religions such as Vodou in Haiti, Santería in Cuba and Candomblé in Brazil.',
      ],
      facts: ['First Hispaniola sugar plantation, 1516', 'Caribbean and Brazil: constant imports', 'Maroons: Palmares, Jamaica', 'Haiti: the one successful slave revolt'],
      chain: ['Plantations need huge labor forces', 'High death rates in the tropics', 'Constant slave imports', 'Resistance, flight and revolt', 'Haitian Revolution, 1791–1804'],
      soWhat: 'Compare labor systems (Topic 4.5) and look ahead to Unit 5: the Haitian Revolution is the AP example of Enlightenment ideas of liberty turned against slavery itself.',
      video: ['5A_o-nU5s2U', 'Haitian Revolutions: Crash Course World History #30', 'CrashCourse'],
      factCheck: 'Your notes date the Saint-Domingue revolt to 1793. The uprising began in August 1791; French officials abolished slavery in the colony in 1793; and Haiti declared independence on January 1, 1804.',
    },
    {
      id: 'abolition', title: 'Abolition', when: '1789 – 1888', theme: 'Economic systems',
      lead: 'By the late 1700s, moral arguments and changing economics turned against the slave trade. It took about a century to end the trade and then slavery itself.',
      body: [
        'Former slaves made some of the strongest arguments. Olaudah Equiano (1745–1797) published a best-selling autobiography in 1789 that described his capture and the Middle Passage and attacked the institution of slavery. Christian reformers, including former slave-ship captain John Newton, joined the campaign.',
        'Slavery was also becoming more expensive. Colonies paid for soldiers to prevent rebellions. In the 1700s the price of sugar fell while the price of slaves rose. Wage labor was more efficient, and wage earners could spend their pay on the manufactured goods that industrializing Britain wanted to sell.',
        'Denmark banned the slave trade in 1803, followed by Great Britain (1807), the United States (1808) and other countries. Owning slaves remained legal, and an illegal trade continued until about 1867.',
        'Emancipation (freeing the slaves) came later: British colonies in 1833, French colonies in 1848, the United States in 1865 and Brazil, the last country in the Americas, in 1888. In a few places slavery and forced labor lasted much longer: Saudi Arabia abolished slavery only in 1962, and Portugal’s forced-labor system in Angola ended in the early 1960s.',
      ],
      facts: ['Equiano’s Narrative, 1789', 'Sugar prices fall, slave prices rise', 'Trade banned: Denmark 1803, Britain 1807, U.S. 1808', 'Emancipation: Britain 1833 … Brazil 1888'],
      chain: ['Former slaves and reformers attack slavery', 'Slavery grows costlier; wage labor more efficient', 'Slave trade banned, 1803–1820s', 'Illegal trade continues', 'Emancipation, 1833–1888'],
      soWhat: 'Abolition is AP Topic 5.9 (reform). Note the two steps: ending the trade first, then freeing the people already enslaved.',
      factCheck: 'Your notes give 1814 for France, 1817 for the Netherlands and 1845 for Spain. Each passed several laws, so dates vary: the Netherlands banned the trade in 1814, France in 1815–1818 (enforced only from 1831), and Spain agreed to end it by 1820 but kept shipping captives to Cuba until the 1860s.',
    },
  ],

  // Timeline: year < 0 means BCE. end makes a span. track: politics | war | society | religion | world
  timeline: [
    { year: 1441, label: 'Portuguese seize African captives', track: 'society', detail: 'A raid on the West African coast takes twelve people; soon the Portuguese buy captives from African dealers instead.' },
    { year: 1464, end: 1492, label: 'Sunni Ali builds Songhay', track: 'politics', detail: 'Conquers Timbuktu and Jenne with cavalry and a Niger River fleet.' },
    { year: 1483, label: 'Portuguese reach Kongo', track: 'politics', detail: 'Diogo Cão arrives at the mouth of the Congo River.' },
    { year: 1491, label: 'King of Kongo baptized', track: 'religion', detail: 'Nzinga a Nkuwu becomes João I; his son will rule as Afonso I.' },
    { year: 1505, label: 'Portuguese sack Kilwa and Mombasa', track: 'war', detail: 'After Kilwa was forced to pay tribute in 1502, Francisco de Almeida’s fleet attacks the Swahili coast.' },
    { year: 1506, end: 1542, label: 'Afonso I rules Kongo', track: 'politics', detail: 'A zealous Catholic king; in 1526 he protests to Portugal about kidnappings by slave traders.' },
    { year: 1516, label: 'First sugar plantation on Hispaniola', track: 'society', detail: 'The start of plantation slavery in the Americas.' },
    { year: 1576, label: 'Portuguese found Luanda', track: 'politics', detail: 'Base for the conquest of Angola and the slave trade to Brazil.' },
    { year: 1591, label: 'Morocco defeats Songhay at Tondibi', track: 'war', detail: 'A musket army that crossed the Sahara breaks the Songhay empire.' },
    { year: 1624, end: 1663, label: 'Queen Nzinga rules Ndongo', track: 'politics', detail: 'Fights the Portuguese for forty years, later from Matamba.' },
    { year: 1641, end: 1648, label: 'Dutch hold Luanda', track: 'war', detail: 'Nzinga allies with the Dutch, but the Portuguese retake the port.' },
    { year: 1652, label: 'Dutch found Cape Town', track: 'politics', detail: 'A VOC supply station that grows into a settler colony.' },
    { year: 1665, label: 'Battle of Mbwila', track: 'war', detail: 'A Portuguese army defeats Kongo and beheads King António I.' },
    { year: 1680, label: 'Fulani campaigns for sharia', track: 'religion', detail: 'Military campaigns to enforce strict Islamic law spread across West Africa.' },
    { year: 1701, label: 'Asante kingdom rises', track: 'politics', detail: 'Osei Tutu unites the Asante, who grow rich on gold and the slave trade.' },
    { year: 1704, end: 1706, label: 'Antonian movement in Kongo', track: 'religion', detail: 'Dona Beatriz teaches an African Christianity; she is burned at the stake in 1706.' },
    { year: 1727, label: 'Dahomey conquers Ouidah', track: 'war', detail: 'Dahomey takes control of a major slave-trading port.' },
    { year: 1700, end: 1800, label: 'Peak century of the slave trade', track: 'society', detail: 'More than half of all the captives shipped across the Atlantic were carried in the 1700s.' },
    { year: 1789, label: 'Equiano’s Interesting Narrative', track: 'society', detail: 'A former slave’s best-selling attack on the slave trade.' },
    { year: 1791, end: 1804, label: 'Haitian Revolution', track: 'war', detail: 'Enslaved people in Saint-Domingue rise up and found independent Haiti.' },
    { year: 1807, label: 'Britain bans the slave trade', track: 'politics', detail: 'After Denmark (1803); the United States follows in 1808.' },
    { year: 1833, label: 'Slavery abolished in British colonies', track: 'society', detail: 'France follows in 1848 and the United States in 1865.' },
    { year: 1888, label: 'Brazil abolishes slavery', track: 'society', detail: 'The last country in the Americas to free its slaves.' },
    { year: 1492, label: 'Columbus crosses the Atlantic', track: 'world', detail: 'Opens the Americas to European conquest (Chapters 22 and 24).' },
    { year: 1545, label: 'Silver found at Potosí', track: 'world', detail: 'American silver links the Americas to Europe and China (Chapter 24).' },
    { year: 1644, label: 'Qing dynasty takes power in China', track: 'world', detail: 'Manchu rulers replace the Ming.' },
    { year: 1776, label: 'U.S. Declaration of Independence', track: 'world', detail: 'Ideas of liberty that enslaved people in Haiti would also claim.' },
    { year: 1789, label: 'French Revolution begins', track: 'world', detail: 'Its Declaration of the Rights of Man inspires Saint-Domingue’s revolt.' },
  ],

  terms: [
    ['Songhay', 'West African empire on the Niger River, c. 1464–1591, centered on Gao.', 'Last of the great Sahel empires after Ghana and Mali.'],
    ['Sunni Ali', 'Songhay ruler (r. 1464–1492) who built its army and Niger fleet.', 'Turned Songhay into an empire.'],
    ['Battle of Tondibi', '1591 battle where a Moroccan musket army defeated Songhay.', 'Shows the power of gunpowder weapons.'],
    ['Swahili city-states', 'Muslim trading cities on the East African coast, such as Kilwa and Mombasa.', 'Declined after Portuguese attacks from 1502.'],
    ['Kingdom of Kongo', 'Central African kingdom whose rulers became Catholic after 1491.', 'Example of an African state allying with, then fighting, Portugal.'],
    ['Afonso I', 'Catholic king of Kongo (r. 1506–1542).', 'Spread Christianity but protested the slave trade.'],
    ['Ndongo', 'Kingdom south of Kongo, in modern Angola.', 'Grew rich on the slave trade, then resisted Portugal.'],
    ['Queen Nzinga', 'Ruler of Ndongo and Matamba (r. 1624–1663) who fought the Portuguese.', 'AP example of resistance to European expansion.'],
    ['Great Zimbabwe', 'Stone-walled capital of a southern African kingdom, at its height c. 1300–1450.', 'Grew rich on gold traded through the Swahili coast.'],
    ['Cape Town', 'Dutch East India Company supply station founded in 1652.', 'Became Africa’s first European settler colony.'],
    ['Khoikhoi', 'Herding peoples of southern Africa.', 'Lost land to Dutch settlers and suffered smallpox.'],
    ['Timbuktu', 'Niger River trading city and center of Islamic scholarship.', 'Shows Islam spreading through commercial centers.'],
    ['Fulani', 'West African people whose campaigns from the 1680s enforced strict Islamic law.', 'Islamic reform against blended practices.'],
    ['Syncretism', 'The blending of different religious traditions.', 'How Africans adapted Islam and Christianity.'],
    ['Antonian movement', 'Kongo Christian movement led by Dona Beatriz, early 1700s.', 'Taught that Jesus was African; she was burned in 1706.'],
    ['Manioc (cassava)', 'American root crop that became a staple food in Africa.', 'Columbian Exchange crop that helped Africa’s population grow.'],
    ['Triangular trade', 'Atlantic trade: manufactured goods to Africa, captives to the Americas, cash crops to Europe.', 'Tied three continents into one economy.'],
    ['Middle Passage', 'The voyage of captives from Africa to the Americas.', 'Killed huge numbers in terrible conditions.'],
    ['Asante, Dahomey, Oyo', 'West African states that profited from the slave trade.', 'Show that some African rulers gained power from the trade.'],
    ['Maroons', 'Communities of escaped slaves in mountains and forests.', 'A major form of resistance, e.g. Palmares in Brazil.'],
    ['Saint-Domingue', 'French Caribbean sugar colony, today Haiti.', 'Site of the only fully successful slave revolution.'],
    ['Creole languages', 'New languages mixing European and African elements.', 'Part of new African-American cultures.'],
    ['Olaudah Equiano', 'Former slave whose 1789 autobiography attacked the slave trade.', 'Key abolitionist voice and AP source.'],
    ['Abolition vs emancipation', 'Abolition of the trade ended shipping captives; emancipation freed people already enslaved.', 'The trade ended first (1803–1820s); emancipation took until 1888.'],
  ],

  compare: [
    {
      title: 'Slavery in Africa vs slavery in the Americas',
      head: ['', 'Slavery in Africa (before 1500)', 'Chattel slavery in the Americas'],
      rows: [
        ['Who was enslaved', 'War captives, criminals, people expelled from clans', 'Africans and their descendants'],
        ['Why slaves mattered', 'Land was held in common, so wealth meant controlling people', 'Labor for export crops and mines; profit in a world market'],
        ['Status', 'Could marry, own goods, and be absorbed into the owner’s clan', 'Property for life; status passed to children'],
        ['Race', 'Not based on race', 'Based on race; laws tied blackness to slavery'],
        ['Scale', 'Thousands a year, many kept locally', 'About 12 million shipped across the Atlantic'],
      ],
    },
    {
      title: 'Effects of the Atlantic slave trade',
      head: ['', 'On Africa', 'On the Americas', 'On Europe'],
      rows: [
        ['Population', 'Millions lost; sex ratios distorted; but new crops let totals grow', 'Millions of Africans; in many colonies the majority', 'Little direct change'],
        ['Economy', 'Some states and merchants grow rich; guns and cloth imported', 'Plantation economies of sugar, tobacco, cotton', 'Profits for merchants, shippers and refiners'],
        ['Politics', 'More wars; slave-trading states like Dahomey and Asante rise', 'Revolts, maroons, the Haitian Revolution', 'Abolition movements by the late 1700s'],
        ['Culture', 'American crops; Christianity in Kongo', 'Creole languages; Vodou, Santería, Candomblé', 'Debates about liberty and race'],
      ],
    },
    {
      title: 'Caribbean and Brazil vs North America',
      head: ['', 'Caribbean and Brazil', 'North America'],
      rows: [
        ['Share of captives', 'About 80 percent', 'About 5 percent'],
        ['Disease', 'Malaria and yellow fever', 'Less tropical disease'],
        ['Men and women', 'Far more men than women', 'More even balance'],
        ['Population', 'Deaths outnumber births; constant imports', 'Grows naturally; owners encourage families after prices rise'],
      ],
    },
  ],

  // ---------- practice ----------
  mcq: [
    {
      source: { kind: 'text', title: 'Filippo Pigafetta, an Italian scholar, retelling what the Portuguese merchant Duarte Lopes, who lived in Kongo from 1578 to 1583, told him about the conversion of Kongo’s royal family in the 1490s. The book was published in Rome in 1591.', text: 'Now the enemy of the Christian faith still pursuing his wicked efforts to impede the spread of Christianity… put it into the mind of the second son of the king not to agree to the new religion which his father, mother, brother and many of the nobles had embraced… being opposed to the Gospel command, now begun to be preached, that a man shall have but one wife; which law to these people, accustomed to take as many wives as they pleased, was more difficult to accept than any other. Thus the two brothers were separated, each maintaining his own cause. The eldest, Dom Affonso, defended the Christian faith with great zeal, sweeping away all the idols from his province… All these, together with Pango, gave the king to understand that Affonso favoured the Christian religion in order to usurp his place.', cite: 'Filippo Pigafetta, A Report of the Kingdom of Congo, from the account of Duarte Lopes (1591), Book 2, trans. M. Hutchinson (1881), pp. 76–77' },
      questions: [
        { q: 'According to the passage, one reason some Kongo nobles resisted Christianity was that', options: ['the Portuguese demanded tribute in gold', 'Christian teaching allowed a man only one wife', 'the king of Kongo had banned all foreign religions', 'Islam was already the religion of the court'], correct: 1, why: 'The passage says the rule of one wife was “more difficult to accept than any other” for nobles used to having many wives.' },
        { q: 'The way Pigafetta describes Afonso’s opponents, as moved by “the enemy of the Christian faith,” shows that the account', options: ['was written by a Kongo noble who opposed Afonso', 'reflects a Catholic European point of view that treated opposition to Christianity as the devil’s work', 'is neutral between the two brothers', 'was meant to discourage missionaries from going to Kongo'], correct: 1, why: 'Point of view: Pigafetta, writing in Rome, presents Afonso as a hero of the faith and his rivals as tools of the devil.' },
        { q: 'Which later development most strained Kongo’s relationship with Portugal?', options: ['Portuguese traders’ growing demand for slaves, which Kongo kings tried to limit', 'Kongo’s conversion to Islam', 'Portugal’s withdrawal from Africa after 1500', 'A Kongo invasion of Brazil'], correct: 0, why: 'Afonso protested in 1526 that traders were kidnapping his subjects. Relations soured until Portugal defeated Kongo at Mbwila in 1665.' },
      ],
    },
    {
      source: { kind: 'text', title: 'Willem Bosman, a senior merchant of the Dutch West India Company on the Gold Coast, describing how slaves were bought at Fida (Ouidah, in modern Benin) in the 1690s. His letters were published in Dutch in 1704 and in English in 1705.', text: 'Not a few in our Country fondly imagine that Parents here sell their Children, Men their Wives, and one Brother the other: But those who think so deceive themselves; for this never happens on any other account but that of Necessity, or some great Crime: But most of the Slaves that are offered to us are Prisoners of War, which are sold by the Victors as their Booty. When these Slaves come to Fida, they are put in Prison all together, and when we treat concerning buying them, they are all brought out together in a large Plain; where, by our Chirurgeons, whose Province it is, they are thoroughly examined… Those which are approved as good are set on one side; and the lame or faulty are set by as Invalides…', cite: 'Willem Bosman, A New and Accurate Description of the Coast of Guinea, Letter 19 (English translation, London, 1705), p. 364 (“Chirurgeons” = surgeons)' },
      questions: [
        { q: 'According to Bosman, most people sold to European traders at Ouidah were', options: ['criminals sentenced by Dutch courts', 'prisoners of war sold by the Africans who captured them', 'children sold by their parents', 'European servants who owed debts'], correct: 1, why: 'African states and dealers supplied the captives, most of them taken in war; Europeans bought them on the coast.' },
        { q: 'The buying process Bosman describes best illustrates which feature of the Atlantic slave trade?', options: ['Captives were treated as goods to be inspected, sorted and priced', 'Europeans paid captives wages for their labor', 'Enslaved people were chosen mainly for their education', 'African rulers refused to trade with Europeans'], correct: 0, why: 'Surgeons inspected captives like merchandise and rejected the “faulty”: the trade turned people into commodities.' },
        { q: 'Which development of the 1700s is most directly connected to the trade Bosman describes?', options: ['Dahomey’s conquest of Ouidah in 1727 and its use of war to take captives for sale', 'The spread of Buddhism in West Africa', 'The end of the Atlantic slave trade in the 1720s', 'Morocco’s conquest of the Gold Coast'], correct: 0, why: 'Dahomey grew powerful by capturing and selling people, and took Ouidah to control the trade directly.' },
      ],
    },
    {
      source: { kind: 'text', title: 'John Newton, a former captain of English slave ships who became an Anglican minister (he wrote the hymn “Amazing Grace”), in a pamphlet published in London in 1788, as Parliament began to debate the slave trade', text: 'I judge, the principal source of the Slave Trade, is, the wars which prevail among the Natives… Supposing, therefore, they wish for European goods, may not they wish to purchase them from a ship just arrived? Of course, they must wish for Slaves to go to market with; and if they have not Slaves, and think themselves strong enough to invade their neighbours, they will probably wish for war… I verily believe, that the far greater part the wars, in Africa, would cease; if the Europeans would cease to tempt them, by offering goods for Slaves. And though they do not bring legions into the field, their wars are bloody. I believe, the captives reserved for sale, are fewer than the slain.', cite: 'John Newton, Thoughts upon the African Slave Trade (London, 1788), pp. 29–30' },
      questions: [
        { q: 'Newton’s argument best supports which claim about the effects of the slave trade in Africa?', options: ['European demand for slaves encouraged wars among African states', 'The slave trade made African states more peaceful', 'Africans fought mainly to spread Christianity', 'Europeans had conquered most of West Africa by 1788'], correct: 0, why: 'Newton says rulers who wanted European goods needed captives to pay for them, and so went to war.' },
        { q: 'Which development made the cycle Newton describes even more violent?', options: ['African states trading captives for European firearms', 'The spread of manioc as a food crop', 'Muslim scholarship in Timbuktu', 'Dutch settlement at Cape Town'], correct: 0, why: 'More weapons meant more captives, and more captives bought more weapons.' },
        { q: 'Newton’s purpose in publishing this pamphlet in 1788 was most likely to', options: ['recruit sailors for slave ships', 'persuade Parliament and the public to end the British slave trade', 'defend African rulers against European critics', 'advertise his shipping business'], correct: 1, why: 'Purpose: he wrote as the abolition campaign began, and his experience as a slave-ship captain made his testimony powerful. Britain banned the trade in 1807.' },
      ],
    },
    {
      source: { kind: 'text', title: 'Olaudah Equiano, who wrote that he was kidnapped as a boy in what is now southern Nigeria, describing the voyage across the Atlantic in his autobiography (London, 1789). Equiano later bought his freedom and campaigned against the slave trade.', text: 'The stench of the hold while we were on the coast was so intolerably loathsome, that it was dangerous to remain there for any time… The closeness of the place, and the heat of the climate, added to the number in the ship, which was so crowded that each had scarcely room to turn himself, almost suffocated us. This produced copious perspirations, so that the air soon became unfit for respiration, from a variety of loathsome smells, and brought on a sickness among the slaves, of which many died, thus falling victims to the improvident avarice, as I may call it, of their purchasers. This wretched situation was again aggravated by the galling of the chains, now become insupportable… The shrieks of the women, and the groans of the dying, rendered the whole a scene of horror almost inconceivable.', cite: 'Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano, vol. 1, ch. 2 (London, 1789), pp. 78–79 (“improvident avarice” = short-sighted greed)' },
      questions: [
        { q: 'The conditions Equiano describes help explain why', options: ['death rates on slave ships were high', 'most captives were sent to North America', 'slave ships rarely carried women or children', 'ship crews supported abolition'], correct: 0, why: 'Crowding, heat, foul air and disease killed many captives on every voyage.' },
        { q: 'Equiano’s phrase “improvident avarice” blames the deaths on', options: ['disease brought aboard by the captives', 'the short-sighted greed of traders who packed the ships too tightly', 'bad weather at sea', 'African rulers who sold the captives'], correct: 1, why: 'Traders crammed in as many people as possible for profit, even though many then died.' },
        { q: 'Some historians question part of Equiano’s account because', options: ['he never learned to write English', 'a baptism record and a ship’s muster roll give his birthplace as South Carolina, not Africa', 'he wrote to support the slave trade', 'it was published after slavery was abolished'], correct: 1, why: 'Sourcing: records found by the historian Vincent Carretta raise doubts about his African birth. His description of the voyage still matches many other accounts, and he wrote to persuade readers to end the trade.' },
      ],
    },
    {
      source: { kind: 'text', title: 'Olaudah Equiano, near the end of his autobiography (London, 1789), addressing British readers while Parliament was considering the slave trade', text: 'As the inhuman traffic of slavery is to be taken into the consideration of the British legislature, I doubt not, if a system of commerce was established in Africa, the demand for manufactures would most rapidly augment… The wear and tear of a continent, nearly twice as large as Europe, and rich in vegetable and mineral productions, is much easier conceived than calculated… It is trading upon safe grounds. A commercial intercourse with Africa opens an inexhaustible source of wealth to the manufacturing interests of Great Britain, and to all which the slave trade is an objection… The abolition of slavery would be in reality an universal good.', cite: 'Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano, vol. 2, ch. 12 (London, 1789), pp. 249–252' },
      questions: [
        { q: 'Equiano’s main argument in this passage is that', options: ['ending the slave trade would hurt British manufacturers', 'trading goods with Africa would be more profitable for Britain than the slave trade', 'Africans did not want European goods', 'Britain should conquer Africa'], correct: 1, why: 'He argues that free Africans would buy huge amounts of British manufactured goods, and that the slave trade stands in the way.' },
        { q: 'Equiano most likely made an economic argument, not only a moral one, because', options: ['many members of Parliament and merchants feared abolition would cost Britain money', 'he had never seen slavery himself', 'moral arguments were banned in Britain', 'he owned a plantation'], correct: 0, why: 'Audience and purpose: to win over people who profited from the trade, he showed that abolition could pay.' },
        { q: 'Which other change helped end the Atlantic slave trade in the early 1800s?', options: ['Rising slave prices, falling sugar prices and the growth of wage labor', 'A sudden end to European demand for sugar', 'The discovery of gold in Kongo', 'The conversion of Dahomey to Christianity'], correct: 0, why: 'Slavery grew more costly while wage labor in industrializing economies was more efficient and created consumers.' },
      ],
    },
  ],

  saq: [
    {
      prompt: 'Answer all parts.',
      parts: [
        'Identify ONE way the Atlantic slave trade affected African societies between 1450 and 1750.',
        'Explain ONE way some African states benefited from the Atlantic slave trade.',
        'Explain ONE difference between slavery in Africa before 1500 and slavery in the Americas.',
      ],
      guide: [
        'Accept: millions of people (mostly young men) removed; distorted sex ratios and more polygamy; more violent wars because of firearms; rise of slave-trading states; American crops such as manioc increased food supply.',
        'Accept with explanation: Asante, Dahomey or Oyo sold war captives for guns, cloth and other goods, which strengthened their armies and rulers; Dahomey conquered Ouidah (1727) to control the trade.',
        'Accept with explanation: African slaves were war captives or criminals who could be absorbed into the owner’s clan, while American slavery was hereditary, race-based and for life; American slavery produced export crops on a far larger scale.',
      ],
      model: [
        'The slave trade removed millions of young men from West and Central Africa, leaving societies with far more women than men.',
        'Dahomey sold captives taken in war to European traders in exchange for firearms, which made its army stronger and let it conquer the port of Ouidah in 1727.',
        'In Africa, slaves were often war captives who could become members of their owner’s clan, but in the Americas slavery was based on race and passed down to children, so it lasted for life and for generations.',
      ],
    },
    {
      prompt: 'Answer all parts.',
      parts: [
        'Identify ONE way enslaved Africans resisted slavery in the Americas.',
        'Explain ONE reason enslaved populations in the Caribbean and Brazil depended on constant new imports from Africa.',
        'Explain ONE economic reason the Atlantic slave trade was abolished in the early 1800s.',
      ],
      guide: [
        'Accept: slow work, sabotage, running away to maroon communities (Palmares, Jamaica), revolts, the Haitian Revolution, keeping African languages and religions.',
        'Accept with explanation: malaria and yellow fever; brutal work, poor food and sanitation; far more men than women, so few children were born; deaths outnumbered births.',
        'Accept with explanation: sugar prices fell while slave prices rose; soldiers to prevent rebellions were expensive; wage labor was more efficient; free workers could buy manufactured goods (Equiano’s argument).',
      ],
      model: [
        'Some enslaved people escaped and formed maroon communities, such as Palmares in Brazil, where they lived free for decades.',
        'On Caribbean sugar plantations, brutal work and tropical diseases killed people faster than children were born, especially since most captives were men, so planters kept buying new captives.',
        'In the 1700s the price of sugar fell while the price of slaves rose, so slavery became less profitable, and industrial Britain wanted wage earners who could buy its manufactured goods.',
      ],
    },
  ],

  leq: {
    prompt: 'Evaluate the extent to which the Atlantic slave trade changed African societies in the period 1450–1750.',
    theses: [
      { text: 'The Atlantic slave trade was very bad for Africa.', ok: false, why: 'Too general. It gives no line of reasoning and does not weigh change against continuity.' },
      { text: 'In 1441 the Portuguese took twelve captives from the West African coast.', ok: false, why: 'A true fact, but not a claim about how much African societies changed.' },
      { text: 'The Atlantic slave trade greatly changed coastal African societies by fueling wars, building slave-trading states such as Dahomey and distorting sex ratios, although slavery already existed in Africa and inland states far from the ports, such as Buganda and Rwanda, kept their older ways of life.', ok: true, why: 'A defensible claim that answers “to what extent,” names specific changes, and sets up continuity.' },
    ],
    contextHint: 'What were slavery and long-distance trade like in Africa before the Portuguese arrived?',
    contextStart: 'Before 1450, African states already…',
    context: 'Before 1450, African states already held war captives as slaves, and Muslim merchants carried enslaved Africans across the Sahara and the Indian Ocean. Strong states such as Mali and Songhay grew rich on gold, salt and the trans-Saharan trade. In the 1440s Portuguese ships began trading on the Atlantic coast, and plantation demand in the Americas soon created a much larger market for captives.',
    evidence: [
      { text: 'Guns-for-captives trade made wars more frequent and deadly.', side: 'change' },
      { text: 'Dahomey and Asante rose as slave-trading states.', side: 'change' },
      { text: 'Two-thirds of captives were young men, distorting sex ratios and encouraging polygamy.', side: 'change' },
      { text: 'Kongo was weakened and defeated by Portugal at Mbwila (1665).', side: 'change' },
      { text: 'American crops such as manioc and maize became African staples.', side: 'change' },
      { text: 'Slavery of war captives and criminals existed in Africa long before 1450.', side: 'continuity' },
      { text: 'The Islamic slave trade across the Sahara and Indian Ocean continued.', side: 'continuity' },
      { text: 'Rwanda, Buganda and the Maasai, far from the ports, were little affected.', side: 'continuity' },
      { text: 'Islam kept spreading through trade centers like Timbuktu.', side: 'continuity' },
    ],
    complexity: 'Show complexity by explaining that the effects were uneven: African rulers and merchants controlled the supply of captives and profited, so the trade strengthened some states while it devastated others; and while new American crops let Africa’s total population grow, the regions that supplied the most captives lost population for generations.',
  },

  recall: [
    { q: 'Which army defeated Songhay at Tondibi in 1591?', a: 'A Moroccan army armed with muskets' },
    { q: 'Which queen of Ndongo resisted the Portuguese for forty years?', a: 'Queen Nzinga (r. 1624–1663)' },
    { q: 'What were the three legs of the triangular trade?', a: 'Manufactured goods to Africa, captives to the Americas, cash crops to Europe' },
    { q: 'Where was the only fully successful slave revolution?', a: 'Saint-Domingue, which became Haiti in 1804' },
    { q: 'What is the difference between abolition of the slave trade and emancipation?', a: 'Abolition ended the trade in captives; emancipation freed people already enslaved' },
  ],
}
