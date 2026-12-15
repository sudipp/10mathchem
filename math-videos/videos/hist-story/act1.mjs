// World History story video · ACT 1: Empires, roads and a new faith (chapters 11 Rome, 12 Silk Roads, 13 Islam).
// Facts come only from the chapter review data (Bentley & Ziegler, Traditions & Encounters 5e).
export default {
  id: 'act1',
  tag: 'WORLD HISTORY STORY · ACT 1 · EMPIRES, ROADS AND A NEW FAITH',
  chapters: ['Rome', 'Silk Roads', 'Islam', 'Act recap'],
  layouts: { m11: { type: 'histmap', chapter: 11 }, m12: { type: 'histmap', chapter: 12 }, m13: { type: 'histmap', chapter: 13 } },
  scenes: [
    // ---------------- ACT OPENER ----------------
    {
      ch: 0, say: 'Imagine a stone road crowded with soldiers, merchants and preachers. Empires build such roads, and the roads carry goods, faiths and diseases.',
      view: { kind: 'title', kicker: 'ACT 1 · 509 BCE – 1258 CE', title: 'Empires, roads', em: 'and a new faith', sub: 'Chapters 11, 12 and 13' },
    },

    // ---------------- CHAPTER 11 · ROME ----------------
    {
      ch: 0, say: 'Greek ideas travel west, and one city turns the Mediterranean into a larger political system. Meet Rome.',
      view: { kind: 'title', kicker: 'CHAPTER 11 · 509 BCE – EARLY CENTURIES CE', title: 'Rome:', em: 'republic to empire', sub: 'Mediterranean Society, the Roman Phase' },
    },
    {
      ch: 0, say: 'In five oh nine B C E, Rome ends kingship and builds a republic, government as a public matter. [[1]]Consuls lead, and wealthy patricians dominate. [[2]]Plebeians fight for tribunes. [[3]]Twelve Tables write laws down.',
      view: { kind: 'cards', title: '509 BCE: the republic', cards: [
        { head: 'Republic, 509 BCE', text: 'public rule, but only some take part', at: 0 },
        { head: 'Consuls · patricians', text: 'two leaders; the wealthy dominate', at: 1 },
        { head: 'Plebeians', text: 'ordinary people fight for tribunes', at: 2 },
        { head: 'Twelve Tables', text: 'written law, 449 BCE', at: 3, dark: true },
      ] },
    },
    {
      ch: 0, say: 'Rome wins the Punic Wars and rules much of the Mediterranean. [[1]]Wealth pours in, and latifundia, large estates often worked by enslaved people, squeeze small farmers. [[2]]Generals gain armies, civil wars follow, and Caesar is assassinated in forty-four B C E.',
      view: { kind: 'histmap', layout: 'm11', step: 3, landsAt: 0, citiesAt: 1, side: [
        { text: 'Punic Wars, 264–146 BCE', at: 0, strong: true }, { text: 'Latifundia: slave-worked estates', at: 1 }, { text: 'Caesar killed, 44 BCE', at: 2 },
      ] },
    },
    {
      ch: 0, say: 'His heir Octavian becomes Augustus in twenty-seven B C E, with republican titles but decisive power. [[1]]The Pax Romana follows: relative stability, not an end to all wars. [[2]]Roads, ports and law bind the empire.',
      view: { kind: 'histmap', layout: 'm11', step: 5, landsAt: 0, routesAt: [2], tagsAt: 2, citiesAt: 0, side: [
        { text: 'Augustus, 27 BCE', at: 0, strong: true }, { text: 'Pax Romana: relative stability', at: 1 }, { text: 'Roads · ports · aqueducts · law', at: 2 },
      ] },
    },
    {
      ch: 0, say: '[[1]]A paterfamilias is the male household head. [[2]]Spartacus leads a slave revolt in seventy-three B C E. [[3]]Bread and circuses calm city crowds. [[4]]Jews hold to monotheism, belief in one God, and refuse state gods.',
      view: { kind: 'cards', title: 'Society and beliefs', cards: [
        { head: 'Paterfamilias', text: 'the male head of the household', at: 1 },
        { head: 'Spartacus, 73 BCE', text: 'major rebellion of enslaved people', at: 2 },
        { head: 'Bread and circuses', text: 'food and shows calm crowds; poverty stays', at: 3 },
        { head: 'Beliefs', text: 'Greek gods, Stoic Cicero, Mithraism, Isis; monotheism', at: 4, dark: true },
      ] },
    },
    {
      ch: 0, say: 'Jesus, a Jewish teacher, is executed under Roman authority, and followers call him Christ, the anointed one. [[1]]Paul of Tarsus carries the faith along Roman roads and sea lanes. [[2]]Bishops organize congregations, and the New Testament records the teachings.',
      view: { kind: 'histmap', layout: 'm11', step: 6, landsAt: 0, routesAt: [1], citiesAt: 0, side: [
        { text: 'Jesus: Christ means anointed one', at: 0 }, { text: 'Paul reaches non-Jewish towns', at: 1, strong: true }, { text: 'Bishops · New Testament', at: 2 },
      ] },
    },
    {
      ch: 0, say: 'The chain. [[1]]Conquests bring wealth. [[2]]Inequality grows. [[3]]Generals gain armies. [[4]]Civil wars weaken the republic. [[5]]Augustus takes power.',
      view: { kind: 'chain', title: 'How Rome became an empire', items: [
        { text: 'Conquests bring wealth and captives', at: 1 }, { text: 'Large estates and inequality grow', at: 2 }, { text: 'Generals gain personal armies', at: 3 },
        { text: 'Civil wars weaken the republic', at: 4 }, { text: 'Augustus concentrates power', at: 5 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Careful! Caesar was not Augustus. Caesar was assassinated first. [[2]]And Christianity began in the Roman world, not medieval Europe.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful: Caesar ≠ Augustus', text: 'Caesar died 44 BCE; Augustus took power 27 BCE', at: 1 },
        { head: 'Careful: Christian origins', text: 'Born in the Roman world, not medieval Europe', at: 2 },
      ] },
    },
    {
      ch: 0, say: 'A strong answer says this. [[1]]Conquest brought enslaved workers to large estates. [[2]]Displaced farmers needed generals. [[3]]Personal armies and civil wars weakened the republic.',
      view: { kind: 'chain', title: 'Exam focus: how expansion hurt the republic', items: [
        { text: 'Claim: conquest weakened the republic', at: 1 }, { text: 'Evidence: latifundia pushed farmers off land', at: 2 }, { text: 'Why it matters: soldiers followed generals', at: 3 },
      ] },
    },
    {
      ch: 0, say: 'Remember this line. [[1]]Rome goes from republic, to conquest, to inequality and civil war, to emperor.',
      view: { kind: 'cards', title: 'Remember', cards: [
        { head: 'Remember', text: 'Rome: republic → conquest → inequality and civil war → emperor.', at: 1, dark: true },
      ] },
    },

    // ---------------- CHAPTER 12 · SILK ROADS ----------------
    {
      ch: 1, say: 'Step outside Rome. You buy silk in a Mediterranean market, but the seller has probably never seen China. Rome is one link in a chain.',
      view: { kind: 'title', kicker: 'CHAPTER 12 · c. 200 BCE – 500 CE', title: 'The Silk Roads:', em: 'goods, ideas and germs', sub: 'Exchanges on the Silk Roads' },
    },
    {
      ch: 1, say: 'The Silk Roads are many connected routes, not one highway. [[1]]Merchants pass goods along in stages, and empires guard the roads. [[2]]At sea, sailors ride the monsoon, a seasonal wind pattern that sets sailing times.',
      view: { kind: 'histmap', layout: 'm12', step: 1, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 1, side: [
        { text: 'Many routes, not one highway', at: 0, strong: true }, { text: 'Goods pass along in stages', at: 1 }, { text: 'Monsoon winds set sailing times', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'Buddhist monasteries shelter merchants. [[1]]Merchants and missionaries carry Buddhism from India into China, and with Hinduism by sea to Southeast Asia. [[2]]This is cultural diffusion, ideas spreading between societies.',
      view: { kind: 'histmap', layout: 'm12', step: 3, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 0, side: [
        { text: 'Monasteries shelter merchants', at: 0, strong: true }, { text: 'Buddhism: India to China by land', at: 1 }, { text: 'Cultural diffusion: ideas spread', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'Nestorian Christian communities grow east of Rome. [[1]]Mani blends several faiths into Manichaeism, which rulers persecute. [[2]]Sinicization is adopting Chinese ways. [[3]]An epidemic is a large outbreak of disease.',
      view: { kind: 'cards', title: 'Faiths, terms and germs', cards: [
        { head: 'Nestorian Christians', text: 'communities east of Rome', at: 0 },
        { head: 'Manichaeism', text: 'Mani: Zoroastrian, Christian, Buddhist ideas', at: 1 },
        { head: 'Sinicization', text: 'adopting Chinese language, dress, institutions', at: 2 },
        { head: 'Epidemic', text: 'a large outbreak of disease', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Epidemics cut populations and tax revenue. Han China ends in two twenty C E after land inequality, private armies and the Yellow Turban rebellion. [[1]]Buddhism and Daoism gain appeal.',
      view: { kind: 'histmap', layout: 'm12', step: 6, landsAt: 0, routesAt: [1], tagsAt: 1, citiesAt: 0, side: [
        { text: 'Han ends, 220 CE', at: 0, strong: true }, { text: 'Yellow Turban rebellion, 184', at: 0 }, { text: 'Buddhism, Daoism gain appeal', at: 1 },
      ] },
    },
    {
      ch: 1, say: 'Diocletian divides governing duties after third century power struggles. [[1]]Constantine tolerates Christianity in three thirteen, and Theodosius makes it official in three eighty. [[2]]Rome is sacked in four ten, and western rule ends in four seventy-six.',
      view: { kind: 'histmap', layout: 'm12', step: 7, landsAt: 0, routesAt: [2], tagsAt: 2, citiesAt: 0, side: [
        { text: '313: Edict of Milan', at: 1, strong: true }, { text: '380: Nicene Christianity official', at: 1 }, { text: '476: western Rome ends', at: 2, strong: true },
      ] },
    },
    {
      ch: 1, say: 'The chain. [[1]]Safer routes. [[2]]More trade. [[3]]Religions and disease spread. [[4]]Population and revenues fall. [[5]]Crises intensify.',
      view: { kind: 'chain', title: 'Trade, faith and crisis', items: [
        { text: 'Safer imperial routes', at: 1 }, { text: 'More travel and trade', at: 2 }, { text: 'Religions and disease spread', at: 3 },
        { text: 'Population and revenues fall', at: 4 }, { text: 'Existing political crises intensify', at: 5 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Careful! Four seventy-six does not end the eastern Roman empire. [[2]]And collapse never had only one cause.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful: 476 is not the end', text: 'Western Rome ended; the eastern empire went on', at: 1 },
        { head: 'Careful: not one cause', text: 'Han and Rome fell from many causes together', at: 2 },
      ] },
    },
    {
      ch: 1, say: 'A strong answer says this. [[1]]Trade brings taxes for government and roads. [[2]]But the same routes carry epidemic disease. [[3]]That shrinks population and taxes.',
      view: { kind: 'chain', title: 'Exam focus: trade helps and hurts empires', items: [
        { text: 'Claim: trade strengthens and weakens empires', at: 1 }, { text: 'Evidence: taxes fund roads, germs travel too', at: 2 }, { text: 'Why: fewer people, fewer taxes, instability', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'Remember this line. [[1]]Silk Roads carry three things: goods, ideas and germs.',
      view: { kind: 'cards', title: 'Remember', cards: [
        { head: 'Remember', text: 'Silk Roads carry three things: goods, ideas and germs.', at: 1, dark: true },
      ] },
    },

    // ---------------- CHAPTER 13 · ISLAM ----------------
    {
      ch: 2, say: 'As older empires weaken, a new religious and political community emerges in Arabia, beginning in Mecca, a trading and pilgrimage city.',
      view: { kind: 'title', kicker: 'CHAPTER 13 · c. 570 – 1258 CE', title: 'Islam:', em: 'a new community', sub: 'The Expansive Realm of Islam' },
    },
    {
      ch: 2, say: 'Muhammad teaches one God, Allah, but Meccan leaders oppose him. [[1]]In six twenty-two he migrates to Medina, the hijra, the start of the Islamic calendar. [[2]]There the umma, the Muslim community, becomes political too.',
      view: { kind: 'histmap', layout: 'm13', step: 1, landsAt: 0, routesAt: [1], citiesAt: 0, side: [
        { text: 'One God, Allah: Muhammad teaches', at: 0 }, { text: '622: the hijra to Medina', at: 1, strong: true }, { text: 'Umma: the Muslim community', at: 2 },
      ] },
    },
    {
      ch: 2, say: 'The Five Pillars are faith in one God and in Muhammad as his prophet, prayer, charity, Ramadan fasting, and pilgrimage to Mecca if able. [[1]]The Quran holds the revelations. [[2]]Sharia is Islamic law, and ulama are learned scholars.',
      view: { kind: 'cards', title: 'Faith, text and law', cards: [
        { head: 'Five Pillars', text: 'faith · prayer · charity · Ramadan · pilgrimage', at: 0 },
        { head: 'Quran', text: 'the revelations; Muhammad is the final prophet', at: 1 },
        { head: 'Hadith · sharia', text: 'Muhammad’s words and deeds · Islamic law', at: 2 },
        { head: 'Ulama', text: 'learned scholars (qadis judge, madrasas teach)', at: 2, dark: true },
      ] },
    },
    {
      ch: 2, say: 'After Muhammad dies, [[1]]caliphs, successors as leaders, guide the community, and [[2]]disputes over Ali’s claim help divide Sunni and Shia. [[3]]The Umayyads rule from Damascus and favor an Arab elite. [[4]]The Abbasids replace them in seven fifty, ruling from Baghdad with Persian traditions.',
      view: { kind: 'table', title: 'Caliphs and dynasties', rows: [
        { left: 'Caliphs', right: 'community leaders, not prophets; Abu Bakr first', at: 1 },
        { left: 'Sunni–Shia', right: 'leadership disputes, Ali’s claim', at: 2 },
        { left: 'Umayyads, 661–750', right: 'Damascus · Arab privilege · expansion', at: 3 },
        { left: 'Abbasids, 750–1258', right: 'Baghdad · Persian influence · Harun al-Rashid', at: 4 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Camel caravans and ships link regions, and sakk are written payment orders. [[2]]Al-Andalus, Muslim-ruled Iberia, stays connected. [[3]]Later, provincial rulers and Seljuk sultans weaken the Abbasids.',
      view: { kind: 'histmap', layout: 'm13', step: 5, landsAt: 0, routesAt: [1], tagsAt: 3, citiesAt: 0, side: [
        { text: 'Camels, ships, sakk (payment orders)', at: 1 }, { text: 'Al-Andalus: Muslim-ruled Iberia', at: 2 }, { text: 'Saljuqs weaken Abbasid control', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Women gain some property protections, though patriarchy remains. [[1]]Certain non-Muslims pay jizya, a special tax. [[2]]Sufism, closeness to God through spiritual discipline, spreads Islam locally. [[3]]Ibn Rushd draws on Indian mathematics and Greek philosophy.',
      view: { kind: 'cards', title: 'Society and ideas', cards: [
        { head: 'Women', text: 'some property and marriage protections', at: 0 },
        { head: 'Jizya', text: 'a tax on certain non-Muslim subjects', at: 1 },
        { head: 'Sufism', text: 'spiritual discipline; al-Ghazali was influential', at: 2 },
        { head: 'Ibn Rushd', text: 'Indian mathematics + Greek philosophy', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: 'The chain. [[1]]Muhammad’s teaching. [[2]]Hijra and Medina. [[3]]Caliphal expansion. [[4]]Umayyad then Abbasid rule. [[5]]Trade and learning link a diverse world.',
      view: { kind: 'chain', title: 'How Islam linked a world', items: [
        { text: 'Muhammad’s teaching', at: 1 }, { text: 'Hijra and community at Medina', at: 2 }, { text: 'Caliphal expansion', at: 3 },
        { text: 'Umayyad then Abbasid rule', at: 4 }, { text: 'Trade and learning link a diverse world', at: 5 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Careful! Arab and Muslim are not the same. [[2]]And jihad means struggle, not only warfare.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful: Arab ≠ Muslim', text: 'Most Muslims today are not Arab', at: 1 },
        { head: 'Careful: jihad', text: 'It means struggle, not only warfare', at: 2 },
      ] },
    },
    {
      ch: 2, say: 'A strong answer says this. [[1]]Sufi teachers and merchants spread Islam. [[2]]Sufis built local ties, and merchants founded Muslim port communities. [[3]]So Islam spread through daily contact, not conquest alone.',
      view: { kind: 'chain', title: 'Exam focus: a nonmilitary way Islam spread', items: [
        { text: 'Claim: Sufis and merchants spread Islam', at: 1 }, { text: 'Evidence: local ties, Muslim port communities', at: 2 }, { text: 'Why it matters: spread beyond conquest', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Remember this line. [[1]]Islam goes from Mecca, to Medina in six twenty-two, to caliphates, to a connected trading world.',
      view: { kind: 'cards', title: 'Remember', cards: [
        { head: 'Remember', text: 'Islam: Mecca → Medina in 622 → caliphates → connected trading world.', at: 1, dark: true },
      ] },
    },

    // ---------------- ACT CLOSER ----------------
    {
      ch: 3, say: '[[1]]Republic, five oh nine B C E.       [[2]]Augustus, twenty-seven B C E. [[3]]Han China ends, two twenty C E. [[4]]Edict of Milan, three thirteen. [[5]]Western Rome ends, four seventy-six. [[6]]The hijra, six twenty-two. [[7]]The Abbasids, seven fifty. While Islam links the western half of Eurasia, China has already reunited, and it is becoming a great engine of production the world has never seen.',
            view: { kind: 'timeline', range: [-560, 800], ticks: [-500, -250, 250, 500, 750], events: [
        { year: -509, date: '509 BCE', label: 'Republic', at: 1, color: '#2F4A7A' },
        { year: -27, date: '27 BCE', label: 'Augustus', at: 2, color: '#2F4A7A' },
        { year: 220, date: '220 CE', label: 'Han ends', at: 3, color: '#B5482A' },
        { year: 313, date: '313 CE', label: 'Edict of Milan', at: 4, color: '#4E7A55' },
        { year: 476, date: '476 CE', label: 'West Rome ends', at: 5, color: '#B5482A' },
        { year: 622, date: '622 CE', label: 'Hijra', at: 6, color: '#4E7A55' },
        { year: 750, date: '750 CE', label: 'Abbasids', at: 7, color: '#2F4A7A' },
      ] },
    },
  ],
}
