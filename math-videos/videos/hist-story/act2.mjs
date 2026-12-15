// World History story video · Act 2: Rebuilding the east and the seas (chapters 14, 15 and 16).
// Facts come only from the chapter data of the review (Bentley & Ziegler, Traditions & Encounters 5e).
export default {
  id: 'act2',
  tag: 'WORLD HISTORY STORY · ACT 2 · REBUILDING THE EAST AND THE SEAS',
  chapters: ['East Asia', 'Indian Ocean', 'Christendom', 'Act recap'],
  layouts: { m14: { type: 'histmap', chapter: 14 }, m15: { type: 'histmap', chapter: 15 }, m16: { type: 'histmap', chapter: 16 } },
  scenes: [
    // ───────────── Act opener ─────────────
    {
      ch: 0, say: 'From five hundred to fifteen hundred C E, three stories unfold. China rebuilds with canals and rice. Monsoon winds link the Indian Ocean. And the eastern and western parts of the former Roman world follow different paths.',
      view: { kind: 'title', kicker: 'ACT 2 · c. 500 – 1500 CE', title: 'Rebuilding the east', em: 'and the seas', sub: 'Chapters 14, 15 and 16' },
    },

    // ───────────── Chapter 14: East Asia ─────────────
    {
      ch: 0, say: 'China reunifies, then becomes a great engine of production, as Islam connects western Eurasia.',
      view: { kind: 'title', kicker: 'CHAPTER 14 · 589 – 1279 CE', title: 'East Asia:', em: 'China rebuilds', sub: 'Empire Returns in East Asia' },
    },
    {
      ch: 0, say: 'The Sui reunify China in five eighty-nine C E, [[1]]expanding the Grand Canal, which links north and south. [[2]]But forced labor and failed wars bring anger, and they fall in six eighteen.',
      view: { kind: 'histmap', layout: 'm14', step: 0, landsAt: 0, routesAt: [1, 1, 1, 2], tagsAt: 1, citiesAt: 0, side: [
        { text: 'Sui reunify China, 589', at: 0, strong: true }, { text: 'Grand Canal: rice goes north', at: 1 }, { text: 'Sui fall, 618; canal survives', at: 2 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Tang Taizong strengthens the state, and the equal-field system shares land so families farm and pay taxes. [[2]]The An Lushan rebellion, in seven fifty-five, weakens central control.',
      view: { kind: 'histmap', layout: 'm14', step: 1, landsAt: 0, routesAt: [1], tagsAt: 0, citiesAt: 0, side: [
        { text: 'Tang, 618–907', at: 0, strong: true }, { text: 'Equal-field system', at: 1 }, { text: 'An Lushan rebellion, 755', at: 2 },
      ] },
    },
    {
      ch: 0, say: '[[1]]A bureaucracy is officials who carry out government decisions. [[2]]A meritocracy picks people by ability, though rich families keep an edge. [[3]]Neo Confucianism renews Confucian ideas, answering Buddhism. [[4]]A shogun is Japan’s military ruler.',
      view: { kind: 'cards', title: 'Key terms', cards: [
        { head: 'Bureaucracy', text: 'officials who carry out government decisions', at: 1 },
        { head: 'Meritocracy', text: 'chosen by ability, though access is unequal', at: 2 },
        { head: 'Neo-Confucianism', text: 'Zhu Xi renews Confucian ethics', at: 3 },
        { head: 'Shogun', text: 'Japan’s military ruler; emperor remains', at: 4, dark: true },
      ] },
    },
    {
      ch: 0, say: '[[1]]Under the Song, fast-ripening rice from Vietnam brings bigger harvests. [[2]]Canals move the surplus, so Hangzhou and other cities grow. [[3]]Printing spreads, and paper money and letters of credit ease big deals, but depend on trust.',
      view: { kind: 'histmap', layout: 'm14', step: 5, landsAt: 1, routesAt: [1, 2, 3, 3, 3], tagsAt: 3, citiesAt: 2, side: [
        { text: 'Song, 960–1279', at: 0, strong: true }, { text: 'Champa rice: bigger harvests', at: 1 }, { text: 'Paper money needs trust', at: 3 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Silla in Korea shows Chinese influence. [[2]]Vietnam resists Chinese political control. [[3]]Japan’s Nara and Heian courts borrow writing and Buddhism but keep Shinto. Murasaki Shikibu writes The Tale of Genji.',
      view: { kind: 'histmap', layout: 'm14', step: 7, landsAt: 0, routesAt: [3, 1, 2], tagsAt: 3, citiesAt: 0, side: [
        { text: 'Selective borrowing; resistance', at: 0, strong: true }, { text: 'Vietnam resisted political control', at: 2 }, { text: 'Japan kept Shinto', at: 3 },
      ] },
    },
    {
      ch: 0, say: '[[1]]Political unity and the canal connect regions. [[2]]Fast-ripening rice and improved farming increase output. [[3]]Cities grow, [[4]]industry and trade innovate, [[5]]and Chinese influence spreads.',
      view: { kind: 'chain', title: 'Why China booms', items: [
        { text: 'Canal and political unity', at: 1 }, { text: 'Rice and farming improve', at: 2 }, { text: 'Population and cities grow', at: 3 },
        { text: 'Industry and commercial innovation', at: 4 }, { text: 'Wide regional cultural influence', at: 5 },
      ] },
    },
    {
      ch: 0, say: 'Careful! [[1]]A rich economy is not military strength. The Jurchen force the wealthy Song south. [[2]]And influence is not conquest. Japan borrowed without being conquered.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Rich is not invincible: Jurchen force Song south', at: 1 },
        { head: 'Careful!', text: 'Chinese influence is not Chinese conquest', at: 2 },
      ] },
    },
    {
      ch: 0, say: 'A strong answer says [[1]]Japan borrowed from China selectively. [[2]]It adopted Chinese writing and Buddhism, but kept Shinto and its own emperor. [[3]]That is selective borrowing, not replacement.',
      view: { kind: 'chain', title: 'Exam focus: China’s influence on a neighbor', items: [
        { text: 'Claim: Japan borrowed from China selectively', at: 1 },
        { text: 'Evidence: writing, Buddhism, yet Shinto kept', at: 2 },
        { text: 'Why: selective borrowing, not replacement', at: 3 },
      ] },
    },
    {
      ch: 0, say: 'Remember this. [[1]]Sui connects, Tang expands, Song produces and innovates.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'Sui connects; Tang expands; Song produces and innovates.', at: 1, dark: true }] },
    },

    // ───────────── Chapter 15: India and the Indian Ocean ─────────────
    {
      ch: 1, say: 'China’s ships lead us into the Indian Ocean, where regular winds connect societies without one ruler in charge.',
      view: { kind: 'title', kicker: 'CHAPTER 15 · c. 600 – 1500 CE', title: 'India and', em: 'the Indian Ocean', sub: 'India, Southeast Asia and the Indian Ocean' },
    },
    {
      ch: 1, say: '[[1]]Monsoon winds reverse with the seasons, [[2]]so merchants schedule voyages out and back. [[3]]Dhows and Chinese junks carry pepper, cotton and steel to an emporium, a big trading center.',
      view: { kind: 'histmap', layout: 'm15', step: 5, landsAt: 0, routesAt: [3], tagsAt: 1, citiesAt: 3, side: [
        { text: 'Monsoon winds reverse', at: 0, strong: true }, { text: 'Predictable voyages', at: 2 }, { text: 'Emporium: big trading center', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'India stays divided. [[1]]Harsha briefly unifies much of the north. [[2]]The Chola build temple cities with reservoirs and irrigation. [[3]]Vijayanagara comes later, a Hindu kingdom.',
      view: { kind: 'histmap', layout: 'm15', step: 3, landsAt: 2, routesAt: [2], tagsAt: 2, citiesAt: 2, side: [
        { text: 'Harsha: short-lived northern unity', at: 1 }, { text: 'Chola, c. 1030: southern sea power', at: 2, strong: true }, { text: 'Later: Vijayanagara (Hindu)', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Arabs conquer Sind in seven eleven. [[2]]In twelve oh six, the Delhi Sultanate begins, a state ruled by a Muslim sultan. [[3]]Most people do not convert just because a dynasty rules.',
      view: { kind: 'histmap', layout: 'm15', step: 2, landsAt: 2, routesAt: [3], tagsAt: 3, citiesAt: 0, side: [
        { text: 'Arabs conquer Sind, 711', at: 1 }, { text: 'Sultanate begins 1206 (map c. 1330)', at: 2, strong: true }, { text: 'Rule is not conversion', at: 3 },
      ] },
    },
    {
      ch: 1, say: '[[1]]Jati are hereditary social groups, often associated with an occupation, and converts often keep old social ties. [[2]]Bhakti is personal devotion to a deity, with Vishnu and Shiva popular. [[3]]Sufis spread devotional Islam. [[4]]Kabir criticizes rigid divisions, but Hinduism and Islam do not merge.',
      view: { kind: 'cards', title: 'Beliefs and caste', cards: [
        { head: 'Jati', text: 'hereditary group, often tied to an occupation', at: 1 },
        { head: 'Bhakti', text: 'personal devotion to a deity', at: 2 },
        { head: 'Sufis', text: 'spread devotional Islam', at: 3 },
        { head: 'Kabir', text: 'criticized rigid religious divisions', at: 4, dark: true },
      ] },
    },
    {
      ch: 1,       say: 'Southeast Asian rulers borrow Indian ideas selectively. [[1]]Srivijaya grows rich from sea routes. [[2]]Angkor in Cambodia builds religious complexes. [[3]]Melaka becomes an Islamic trading center. [[4]]Earlier, Axum in Africa also benefited from Indian Ocean trade.',
      view: { kind: 'cards', title: 'Ocean trade and cultural exchange', cards: [
        { head: 'Srivijaya', text: 'prospered through sea routes', at: 1 },
        { head: 'Angkor', text: 'religious complexes in Cambodia', at: 2 },
        { head: 'Melaka', text: 'an Islamic trading center', at: 3 },
        { head: 'Axum', text: 'earlier African trading state', at: 4, dark: true },
      ] },
    },
    {
      ch: 1, say: '[[1]]Seasonal monsoon winds make [[2]]voyages predictable, [[3]]so ports and merchants grow wealthy. [[4]]Hindu, Buddhist and Islamic ideas travel along, [[5]]and each place adapts them.',
      view: { kind: 'chain', title: 'How the monsoon connects', items: [
        { text: 'Seasonal monsoon winds', at: 1 }, { text: 'Predictable voyages', at: 2 }, { text: 'Wealthy ports and merchant communities', at: 3 },
        { text: 'Spread of Hindu, Buddhist and Islamic ideas', at: 4 }, { text: 'Local cultural adaptations', at: 5 },
      ] },
    },
    {
      ch: 1, say: 'Careful! [[1]]A monsoon is a seasonal wind, not merely a storm. [[2]]Islam spread through trade and Sufis, not only conquest. [[3]]And Southeast Asia is not India.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Monsoons are seasonal winds, not merely storms', at: 1 },
        { head: 'Careful!', text: 'Islam spread by trade and Sufis, not only conquest', at: 2 },
        { head: 'Careful!', text: 'Southeast Asia is not the same place as India', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'A strong answer says [[1]]a temple could own land and coordinate irrigation. [[2]]That helped farmers harvest reliably, and temples also offered financial services. [[3]]So influence reached beyond worship.',
      view: { kind: 'chain', title: 'Exam focus: a temple’s economic role', items: [
        { text: 'Claim: temples held land and ran irrigation', at: 1 },
        { text: 'Evidence: steady harvests and finance', at: 2 },
        { text: 'Why it matters: power reached beyond worship', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'Remember this. [[1]]India’s ocean. Seasonal winds, trade, ports, shared but adapted ideas.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'India’s ocean: seasonal winds → trade → ports → shared but adapted ideas.', at: 1, dark: true }] },
    },

    // ───────────── Chapter 16: Two worlds of Christendom ─────────────
    {
      ch: 2, say: 'Return to the former Roman world, whose eastern and western halves take different paths while sharing Christian roots.',
      view: { kind: 'title', kicker: 'CHAPTER 16 · c. 500 – 1054 CE', title: 'Two worlds', em: 'of Christendom', sub: 'Byzantium and western Europe' },
    },
    {
      ch: 2, say: 'Byzantium is Rome continuing in the east, with its capital at Constantinople. [[1]]Justinian organizes Roman laws and builds Hagia Sophia. [[2]]Across Byzantine history, walls and Greek fire help defense, while silk and the gold bezant coin support trade. [[3]]Emperors exert strong influence over church affairs, a pattern called caesaropapism.',
      view: { kind: 'histmap', layout: 'm16', step: 1, landsAt: 0, routesAt: [1, 1], tagsAt: 1, citiesAt: 0, side: [
        { text: 'Byzantium: Rome in the east', at: 0, strong: true }, { text: 'Justinian, 527–565: laws', at: 1 }, { text: 'Caesaropapism: ruler steers church', at: 3 },
      ] },
    },
    {
      ch: 2, say: '[[1]]In the west, Charles Martel beats a Muslim army at Tours in seven thirty-two. [[2]]Charlemagne expands his kingdom and the pope crowns him emperor in eight hundred. [[3]]His heirs divide the realm in eight forty-three.',
      view: { kind: 'histmap', layout: 'm16', step: 3, landsAt: 0, tagsAt: 2, citiesAt: 0, side: [
        { text: 'Charles Martel, Tours, 732', at: 1 }, { text: 'Charlemagne crowned, 800', at: 2, strong: true }, { text: 'Realm divided, 843', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Vikings, Magyars and Muslim raiders attack, so local defense matters. [[1]]Lords give land to armed followers in feudal ties. [[2]]Peasants often become serfs, tied to estates and owing work or dues.',
      view: { kind: 'histmap', layout: 'm16', step: 5, landsAt: 0, routesAt: [0], tagsAt: 0, citiesAt: 0, side: [
        { text: 'Vikings, Magyars, Muslim raiders', at: 0, strong: true }, { text: 'Lords + armed followers', at: 1 }, { text: 'Serfs: tied to estates', at: 2 },
      ] },
    },
    {
      ch: 2, say: '[[1]]Monasticism is religious life in disciplined communities. [[2]]Monasteries preserve books, house travelers and feed people in need. [[3]]Basil in the east and Benedict in the west shape monastic rules.',
      view: { kind: 'cards', title: 'Church institutions', cards: [
        { head: 'Monasticism', text: 'disciplined religious communities', at: 1 },
        { head: 'Monasteries', text: 'preserve books, house travelers, feed the poor', at: 2 },
        { head: 'Basil · Benedict', text: 'rules: poverty, chastity, obedience', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: '[[1]]Icons, holy images, and papal authority divide east and west. [[2]]Cyril and Methodius promote Slavic Christian learning, and their tradition helps shape Cyrillic writing. [[3]]Prince Vladimir connects Kiev to Byzantine Christianity. [[4]]In ten fifty-four, the schism, a formal split, marks the deepening division between Eastern Orthodox and Roman Catholic Christianity.',
      view: { kind: 'histmap', layout: 'm16', step: 7, landsAt: 1, routesAt: [2, 3, 3], tagsAt: 4, citiesAt: 0, side: [
        { text: 'Cyril and Methodius, 863', at: 2 }, { text: 'Vladimir: Kiev turns Byzantine', at: 3 }, { text: 'Schism, 1054', at: 4, strong: true },
      ] },
    },
    {
      ch: 2, say: '[[1]]Western Roman government ends, [[2]]so local rulers and the church gain importance. [[3]]Charlemagne’s unity proves temporary, [[4]]so regional lordship expands. [[5]]East and west traditions diverge.',
      view: { kind: 'chain', title: 'From Rome to two worlds', items: [
        { text: 'Western Roman government ends', at: 1 }, { text: 'Local rulers and church gain importance', at: 2 }, { text: 'Carolingian unity proves temporary', at: 3 },
        { text: 'Regional lordship expands', at: 4 }, { text: 'East and west Christian traditions diverge', at: 5 },
      ] },
    },
    {
      ch: 2, say: 'Careful! [[1]]Byzantium is Rome continuing in the east, not a new country in four seventy-six. [[2]]And serfs are not identical to slaves, though both lack freedoms.',
      view: { kind: 'cards', title: 'Careful!', cards: [
        { head: 'Careful!', text: 'Byzantium is Rome in the east, not new in 476', at: 1 },
        { head: 'Careful!', text: 'Serfs are not identical to slaves', at: 2 },
      ] },
    },
    {
      ch: 2, say: 'A strong answer says [[1]]monasteries mattered when kings were weak. [[2]]They gave education, preserved manuscripts, and helped travelers and the poor. [[3]]That connected communities and kept learning alive.',
      view: { kind: 'chain', title: 'Exam focus: the church when kings were weak', items: [
        { text: 'Claim: monasteries mattered amid weak kings', at: 1 },
        { text: 'Evidence: education, manuscripts, poor relief', at: 2 },
        { text: 'Why: linked communities, kept learning', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Remember this. [[1]]One Roman heritage, two paths. Eastern empire and western local lordship.',
      view: { kind: 'cards', title: 'Remember', cards: [{ head: 'Remember', text: 'One Roman heritage, two paths: eastern empire and western local lordship.', at: 1, dark: true }] },
    },

    // ───────────── Act closer ─────────────
    {
      ch: 3, say: '[[1]]Five eighty-nine, the Sui reunify China. [[2]]Eight hundred, Charlemagne is crowned. [[3]]Nine sixty, the Song begin. [[4]]Ten fifty-four, the churches split. [[5]]Twelve oh six, the Delhi Sultanate. Beyond and between these settled empires lived the riders of the steppe, whose movements and conquests also transformed Eurasia.',
      view: { kind: 'timeline', range: [550, 1250], ticks: [600, 700, 800, 900, 1000, 1100, 1200], events: [
        { year: 589, date: '589 CE', label: 'Sui reunify', at: 1, color: '#2F4A7A' },
        { year: 800, date: '800 CE', label: 'Charlemagne', at: 2, color: '#B5482A' },
        { year: 960, date: '960 CE', label: 'Song begin', at: 3, color: '#2F4A7A' },
        { year: 1054, date: '1054 CE', label: 'Schism', at: 4, color: '#B5482A' },
        { year: 1206, date: '1206 CE', label: 'Delhi Sultanate', at: 5, color: '#4E7A55' },
      ] },
    },
  ],
}
