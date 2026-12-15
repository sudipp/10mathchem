// World History story video · ACT 3: chapters 17 (nomadic empires), 18 (Sub-Saharan Africa), 19 (Europe's growing influence).
// Facts come from the chapters 11-25 review data; maps come from the history site (src/maps).
export default {
  id: 'act3',
  tag: 'WORLD HISTORY STORY · ACT 3 · RIDERS, KINGDOMS AND CRUSADERS',
  chapters: ['Mongols', 'Africa', 'Europe', 'Act recap'],
  layouts: { m17: { type: 'histmap', chapter: 17 }, m18: { type: 'histmap', chapter: 18 }, m19: { type: 'histmap', chapter: 19 } },
  scenes: [
    // ───────────── ACT OPENER ─────────────
    {
      ch: 0, say: 'Look between the settled empires. On grasslands, deserts and coasts, people are about to reshape the world. Riders sweep Eurasia, African kingdoms grow rich, and Europe marches east on crusade.',
      view: { kind: 'title', kicker: 'ACT 3 · c. 800 – 1500 CE', title: 'Riders, kingdoms', em: 'and crusaders', sub: 'Chapters 17, 18 and 19' },
    },

    // ───────────── CHAPTER 17 · NOMADIC EMPIRES ─────────────
    {
      ch: 0, say: 'People between settled empires are not empty space. Their mobility can transform the whole map. Ride onto the steppe.',
      view: { kind: 'title', kicker: 'CHAPTER 17 · c. 1000 – 1453 CE', title: 'Nomadic empires:', em: 'the Turks and the Mongols', sub: 'Nomadic Empires Connect Eurasia' },
    },
    {
      ch: 0, say: '[[1]]Pastoral nomadism means herding animals across the steppe grasslands, moving to fresh grazing land. [[2]]Clans matter, and women sometimes hold real influence.',
      view: { kind: 'histmap', layout: 'm17', step: 0, landsAt: 0, tagsAt: 1, routesAt: [2], citiesAt: 2, side: [
        { text: 'The steppe: herds and horses', at: 1, strong: true }, { text: 'Clans · women with real influence', at: 2 }, { text: 'Trade: horses for grain, silk', at: 2 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Turkish peoples join Islamic armies, and Seljuk sultans come to dominate Abbasid politics. [[2]]In ten seventy-one they beat Byzantium at Manzikert. [[3]]Mahmud of Ghazni raids India. Turks and Mongols are different peoples.',
      view: { kind: 'histmap', layout: 'm17', step: 1, landsAt: 1, routesAt: [1, 2, 2, 3], citiesAt: 1, side: [
              { text: 'Seljuk sultans dominate Abbasids', at: 1, strong: true }, { text: 'Manzikert, 1071: Anatolia opens', at: 2 }, { text: 'Mahmud raids India; Delhi later', at: 3 },
      ] },
    },
    {
      ch: 0, say: '[[1]]In twelve oh six, Temujin unites the Mongol groups and becomes Chinggis Khan. [[2]]His armies conquer vast lands, often with terrible destruction.',
      view: { kind: 'histmap', layout: 'm17', step: 2,       landsAt: 2, tagsAt: 1, routesAt: [2], citiesAt: 2, side: [
              { text: '1206: Temujin becomes Chinggis Khan', at: 1, strong: true }, { text: 'Loyalty and ability rewarded', at: 1 }, { text: 'Conquest, often with destruction', at: 2 },
      ] },
    },
    {
      ch: 0, say: '[[1]]The empire divides into khanates, lands ruled by khans. Khubilai Khan founds the Yuan in China. [[2]]The Ilkhanate rules Persia and sacks Baghdad in twelve fifty-eight. [[3]]The Golden Horde takes tribute, payments of submission, from Russia.',
      view: { kind: 'histmap', layout: 'm17', step: 4, landsAt: 1, citiesAt: 2, side: [
        { text: 'Yuan: China (Khubilai Khan)', at: 1, strong: true }, { text: 'Ilkhanate: Persia · Baghdad, 1258', at: 2 }, { text: 'Golden Horde: tribute from Russia', at: 3 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Timur builds another empire from Samarkand, but it fragments. [[2]]The Ottomans, followers of Osman, take Constantinople in fourteen fifty-three.',
      view: { kind: 'histmap', layout: 'm17', step: 7,       landsAt: 1, routesAt: [1], tagsAt: 2, citiesAt: 1, side: [
              { text: 'Timur rules from Samarkand', at: 1 }, { text: 'Empire fragments after his death', at: 1 }, { text: 'Ottomans take Constantinople, 1453', at: 2, strong: true },
      ] },
    },
    {
      ch: 0, say: '[[1]]Mobile herders [[2]]unite into one military force and [[3]]conquer across Eurasia. [[4]]Protected routes bring exchange, the Pax Mongolica, though not peace for everyone. [[5]]Then disease and fragmentation follow.',
      view: { kind: 'chain', title: 'Why the nomads mattered', items: [
        { text: 'Mobile herding societies', at: 1 }, { text: 'United military confederation', at: 2 }, { text: 'Conquest across Eurasia', at: 3 },
        { text: 'Protected trade and cultural exchange', at: 4 }, { text: 'Disease, fiscal stress, fragmentation', at: 5 },
      ] },
    },
    {
      ch: 0, say: 'Careful! [[1]]Chinggis Khan did not conquer all of China himself. Khubilai and later campaigns finished the job. [[2]]And trade benefits do not cancel the devastation of conquest.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Not Chinggis alone: Khubilai finished China', at: 1 },
        { head: 'Careful!', text: 'Trade gains do not cancel the destruction', at: 2 },
      ] },
    },
    {
      ch: 0, say: 'A strong answer says this. [[1]]Claim: mounted archers moved fast and shot from afar. [[2]]Evidence: disciplined, coordinated units, with leaders promoted by merit.       [[3]]So Mongol armies could defeat forces drawn from larger populations.',
      view: { kind: 'chain', title: 'Exam focus: why Mongols beat larger populations', items: [
              { text: 'Claim: fast mounted archers', at: 1 }, { text: 'Evidence: discipline, coordination, merit', at: 2 }, { text: 'So: tactics overcome population limits', at: 3 },
      ] },
    },
    {
      ch: 0, say: 'Remember this. [[1]]Mongols conquer brutally, connect widely, govern differently, then fragment.',
      view: { kind: 'cards', title: 'Remember', cards: [
        { head: 'Remember', text: 'Mongols: conquer brutally, connect widely, govern differently, then fragment.', at: 1, dark: true },
      ] },
    },

    // ───────────── CHAPTER 18 · SUB-SAHARAN AFRICA ─────────────
    {
      ch: 1, say: 'Turn south. Africa has many political systems, and it connects to both the Sahara and the Indian Ocean.',
      view: { kind: 'title', kicker: 'CHAPTER 18 · c. 800 – 1500 CE', title: 'Sub-Saharan Africa:', em: 'many states, two seas', sub: 'States of Sub-Saharan Africa' },
    },
    {
      ch: 1, say: '[[1]]Kinship, meaning family ties, organizes land and duties. [[2]]Gender roles vary, and women farm and trade. [[3]]Ife, Benin and Kongo show other kinds of state.',
      view: { kind: 'cards', title: 'Many ways to rule', cards: [
        { head: 'Kinship villages', text: 'family ties organize land and duties', at: 1 },
        { head: 'Gender roles vary', text: 'women farm and trade; men often lead politics', at: 2 },
        { head: 'Ife, Benin, Kongo', text: 'other kinds of state, one centralized', at: 3 },
        { head: 'Not one Africa', text: 'no single model of rule', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: '[[1]]Camels make trans-Saharan trade, across the desert, practical. [[2]]Ghana, capital Koumbi-Saleh, grows rich taxing gold and salt. [[3]]It is not the modern country.',
      view: { kind: 'histmap', layout: 'm18', step: 1, landsAt: 2, routesAt: [1], tagsAt: 2, citiesAt: 2, side: [
        { text: 'Camel caravans cross the Sahara', at: 1 }, { text: 'Ghana taxes gold and salt trade', at: 2, strong: true }, { text: 'Not the modern country of Ghana', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Sundiata builds Mali. [[2]]Mansa Musa’s pilgrimage, from thirteen twenty-four to twenty-five, shows its wealth and Islamic links. [[3]]Islam often blends with local practices, which is syncretism. Christianity develops in Axum and Ethiopia.',
      view: { kind: 'histmap', layout: 'm18', step: 3, landsAt: 1, routesAt: [2], tagsAt: 2, citiesAt: 1, side: [
        { text: 'Sundiata builds Mali', at: 1 }, { text: 'Mansa Musa’s pilgrimage, 1324–1325', at: 2, strong: true }, { text: 'Syncretism: Islam + local practices', at: 3 },
      ] },
    },
    {
      ch: 1, say: '      [[1]]Sail to Kilwa, a Swahili port on the Indian Ocean. [[2]]Swahili is a Bantu-based language and sea-shaped coastal culture. [[3]]Inland, Great Zimbabwe’s stone buildings show local state-building.',
      view: { kind: 'histmap', layout: 'm18', step: 5, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 0, side: [
              { text: 'Kilwa: Swahili port, Indian Ocean', at: 1, strong: true }, { text: 'Swahili: Bantu roots + the sea', at: 2 }, { text: 'Great Zimbabwe: stone, inland trade', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Enslavement already exists, and the Saharan and Indian Ocean trades raise demand. [[2]]The Zanj, exploited laborers, rebel in Abbasid Iraq in eight sixty-nine. [[3]]All this comes before the Atlantic system.',
      view: { kind: 'histmap', layout: 'm18', step: 7, landsAt: 0, routesAt: [1, 1, 2], tagsAt: 2, citiesAt: 0, side: [
        { text: 'Enslavement existed already', at: 1, strong: true }, { text: 'Zanj revolt, 869, Abbasid Iraq', at: 2 }, { text: 'Before the Atlantic system', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Farming and population grow, [[2]]political systems grow more complex, [[3]]trade routes bring wealth, [[4]]rulers tax and protect exchange, [[5]]and Islamic and cultural connections deepen.',
      view: { kind: 'chain', title: 'How African states grew', items: [
        { text: 'Farming and population growth', at: 1 }, { text: 'More complex political systems', at: 2 }, { text: 'Trade routes bring wealth', at: 3 },
        { text: 'Rulers tax and protect exchange', at: 4 }, { text: 'Islamic and cultural connections deepen', at: 5 },
      ] },
    },
    {
      ch: 1, say: 'Careful! [[1]]Mali is a land-based West African empire, while Kilwa is an East African port. [[2]]Islam often spread through merchants, not overnight conversion.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Mali: land empire. Kilwa: East African port.', at: 1 },
        { head: 'Careful!', text: 'Islam spread slowly, not by overnight conversion', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'A strong answer says this. [[1]]Both gained trading wealth. [[2]]Mali taxed caravans of gold and salt. [[3]]Kilwa linked inland goods to Indian Ocean ships. [[4]]One used desert routes, one sea routes.',
      view: { kind: 'chain', title: 'Exam focus: how Mali and Kilwa used geography', items: [
        { text: 'Claim: both gained trading wealth', at: 1 }, { text: 'Mali: taxed gold and salt caravans', at: 2 },
        { text: 'Kilwa: port linking inland goods to ships', at: 3 }, { text: 'Difference: desert routes vs sea routes', at: 4 },
      ] },
    },
    {
      ch: 1, say: 'Remember this. [[1]]West, gold and salt by camel. East, Swahili ports by ship.',
      view: { kind: 'cards', title: 'Remember', cards: [
        { head: 'Remember', text: 'West: gold and salt by camel. East: Swahili ports by ship.', at: 1, dark: true },
      ] },
    },

    // ───────────── CHAPTER 19 · EUROPE'S GROWING INFLUENCE ─────────────
    {
      ch: 2, say: 'Europe’s west now grows wealthier, while Byzantium faces pressure from both east and west. Let’s see why.',
      view: { kind: 'title', kicker: 'CHAPTER 19 · c. 1000 – 1300 CE', title: 'Europe:', em: 'growing wealth and influence', sub: 'Europe’s Growing Influence' },
    },
    {
      ch: 2, say: 'Horse collars and crop rotation raise food production. [[1]]More people can then work as merchants and artisans, so towns grow. [[2]]Guilds, associations regulating a craft, set training, quality and prices.',
      view: { kind: 'histmap', layout: 'm19', step: 2, landsAt: 0, routesAt: [2], tagsAt: 2, citiesAt: 1, side: [
        { text: 'More food → towns and trade', at: 1, strong: true }, { text: 'Guilds: craft rules and support', at: 2 }, { text: 'Hanseatic League · Italian cities', at: 2 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Lay investiture means rulers appointing church officials, and the Investiture Contest pits Henry the Fourth against Pope Gregory the Seventh. [[2]]Meanwhile the Capetians grow from Paris, and William conquers England in ten sixty-six.',
      view: { kind: 'histmap', layout: 'm19', step: 1, landsAt: 0, routesAt: [2], citiesAt: 2, side: [
        { text: 'Lay investiture: rulers pick bishops', at: 0 }, { text: 'Henry IV vs Pope Gregory VII', at: 1, strong: true }, { text: 'William conquers England, 1066', at: 2 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Scholasticism means using structured reasoning to explore faith. [[2]]Aquinas uses Aristotle, whose works reached Europe through Byzantine, Muslim and Jewish scholars. [[3]]Franciscans and Dominicans preach poverty, and Cathars are persecuted.',
      view: { kind: 'cards', title: 'Learning and faith', cards: [
        { head: 'Universities', text: 'cathedral schools grow into universities', at: 0 },
        { head: 'Scholasticism', text: 'structured reasoning to explore faith', at: 1 },
        { head: 'Aquinas + Aristotle', text: 'Aristotle came via Byzantine, Muslim, Jewish scholars', at: 2 },
        { head: 'Friars and heresy', text: 'Franciscans, Dominicans · Cathars persecuted', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: '[[1]]In ten ninety-five, Pope Urban the Second calls the First Crusade. Crusades are religiously authorized military campaigns. [[2]]Saladin retakes Jerusalem in eleven eighty-seven. [[3]]In twelve oh four, the Fourth Crusade sacks Christian Constantinople, weakening Byzantium.',
      view: { kind: 'histmap', layout: 'm19', step: 5, landsAt: 0, routesAt: [1, 3], tagsAt: 2, citiesAt: 1, side: [
        { text: '1095: Urban II calls First Crusade', at: 1, strong: true }, { text: 'Saladin retakes Jerusalem, 1187', at: 2 }, { text: '1204: Constantinople sacked', at: 3 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Norse voyagers reach Iceland, Greenland and Newfoundland. [[2]]The Reconquista expands Christian rule in Iberia, and the Crusades fail to hold the Holy Land.',
      view: { kind: 'histmap', layout: 'm19', step: 3,       landsAt: 1, routesAt: [1], tagsAt: 2, citiesAt: 1, side: [
              { text: 'Norse reach Newfoundland', at: 1 }, { text: 'Reconquista: Christian rule in Iberia', at: 2, strong: true }, { text: 'Crusades fail to hold the Holy Land', at: 2 },
      ] },
    },
    {
      ch: 2, say: '[[1]]More productive farming [[2]]grows population and towns. [[3]]Trade, guilds and universities expand, [[4]]rulers and church compete, [[5]]and Crusades deepen conflict and exchange.',
      view: { kind: 'chain', title: 'How Europe grew', items: [
        { text: 'More productive farming', at: 1 }, { text: 'Population and towns grow', at: 2 }, { text: 'Trade, guilds and universities expand', at: 3 },
        { text: 'Rulers and church compete', at: 4 }, { text: 'Crusades deepen conflict and exchange', at: 5 },
      ] },
    },
    {
      ch: 2, say: 'Careful! [[1]]The Holy Roman Empire is not ancient Rome or Byzantium. [[2]]The Fourth Crusade attacked a Christian city. [[3]]Chivalry does not prove knights protected everyone.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'The Holy Roman Empire is not ancient Rome.', at: 1 },
        { head: 'Careful!', text: 'The Fourth Crusade attacked a Christian city.', at: 2 },
        { head: 'Careful!', text: 'Chivalry did not mean knights always protected people', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'A strong answer says this. [[1]]Claim: better farming made food surpluses. [[2]]Evidence: crop rotation and horse collars. [[3]]So more people became artisans and merchants, and towns grew.',
      view: { kind: 'chain', title: 'Exam focus: how farming change grew medieval towns', items: [
        { text: 'Claim: new farming raised food surpluses', at: 1 }, { text: 'Evidence: crop rotation and horse collars', at: 2 }, { text: 'So: more artisans, merchants, bigger towns', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Remember this. [[1]]More food, more towns, more trade and learning. Church and rulers compete.',
      view: { kind: 'cards', title: 'Remember', cards: [
        { head: 'Remember', text: 'More food → more towns → more trade and learning; church and rulers compete.', at: 1, dark: true },
      ] },
    },

    // ───────────── ACT CLOSER ─────────────
    {
      ch: 3, say: '[[1]]Manzikert, ten seventy-one. [[2]]First Crusade, ten ninety-five. [[3]]Chinggis Khan, twelve oh six. [[4]]Baghdad, twelve fifty-eight. [[5]]Mansa Musa, thirteen twenty-four. [[6]]Constantinople, fourteen fifty-three. Now cross two oceans. The Americas are full of cities, roads and kingdoms of their own, and most of those societies have had little sustained contact with Afro-Eurasia.',
      view: { kind: 'timeline', range: [1040, 1480], ticks: [1200, 1300, 1400], events: [
        { year: 1071, date: '1071', label: 'Manzikert', at: 1, color: '#B5482A' },
        { year: 1095, date: '1095', label: 'First Crusade', at: 2, color: '#2F4A7A' },
        { year: 1206, date: '1206', label: 'Chinggis Khan', at: 3, color: '#2F4A7A' },
        { year: 1258, date: '1258', label: 'Baghdad sacked', at: 4, color: '#B5482A' },
        { year: 1324, date: '1324–25', label: 'Mansa Musa', at: 5, color: '#4E7A55' },
        { year: 1453, date: '1453', label: 'Constantinople', at: 6, color: '#B5482A' },
      ] },
    },
  ],
}
