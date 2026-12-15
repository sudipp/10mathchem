// World History story video · Epilogue: the must-know dates, the six threads, five practice answers and how to answer.
// Facts come from the History semester review (anchors, connections, teacher practice questions, final short answers).
const BLUE = '#2F4A7A', RED = '#B5482A', GREEN = '#4E7A55'
export default {
  id: 'epilogue',
  tag: 'WORLD HISTORY STORY · EPILOGUE · PUTTING IT ALL TOGETHER',
  chapters: ['Dates', 'Threads', 'Exam practice'],
  layouts: {},
  scenes: [
    {
      ch: 0, say: 'The story is told. Now let us lock it in. First the dates, then the six threads that run through every chapter, then six practice answers in the exam style.',
      view: { kind: 'title', kicker: 'EPILOGUE', title: 'Putting', em: 'it all together', sub: 'Dates, threads and exam practice' },
    },
    {
      ch: 0, say: 'Part one of the must-know dates. [[1]]Five oh nine B C E: the Roman republic begins. [[2]]Twenty-seven B C E: Augustus takes his title. [[3]]Two twenty C E: the Han dynasty ends. [[4]]Three thirteen: the Edict of Milan. [[5]]Four seventy-six: the western Roman government ends. [[6]]Six twenty-two: the hijra. [[7]]Seven fifty: the Abbasids replace the Umayyads.',
      view: { kind: 'timeline', range: [-560, 820], ticks: [], events: [
        { year: -509, date: '509 BCE', label: 'Republic', at: 1, color: BLUE }, { year: -27, date: '27 BCE', label: 'Augustus', at: 2, color: BLUE },
        { year: 220, date: '220 CE', label: 'Han ends', at: 3, color: RED }, { year: 313, date: '313', label: 'Edict of Milan', at: 4, color: GREEN },
        { year: 476, date: '476', label: 'West Rome ends', at: 5, color: RED }, { year: 622, date: '622', label: 'Hijra', at: 6, color: GREEN },
        { year: 750, date: '750', label: 'Abbasids rise', at: 7, color: BLUE },
      ] },
    },
    {
      ch: 0, say: 'Part two. [[1]]Eight hundred: Charlemagne is crowned. [[2]]Ten fifty-four: a schism marks a deepening split between eastern and western Christianity. [[3]]Ten ninety-five: Pope Urban the Second calls the First Crusade. [[4]]Twelve oh six: Chinggis Khan rises, and the Delhi Sultanate begins. [[5]]Twelve fifty-eight: Baghdad is sacked. [[6]]Thirteen twenty-four to thirteen twenty-five: Mansa Musa makes his pilgrimage.',
      view: { kind: 'timeline', range: [780, 1340], ticks: [], events: [
        { year: 800, date: '800', label: 'Charlemagne', at: 1, color: BLUE }, { year: 1054, date: '1054', label: 'East–West schism', at: 2, color: GREEN },
        { year: 1095, date: '1095', label: 'First Crusade', at: 3, color: RED }, { year: 1206, date: '1206', label: 'Chinggis Khan', at: 4, color: BLUE },
        { year: 1258, date: '1258', label: 'Baghdad sacked', at: 5, color: RED }, { year: 1324, date: '1324–1325', label: 'Mansa Musa', at: 6, color: GREEN },
      ] },
    },
    {
      ch: 0, say: 'Part three. [[1]]Thirteen forty-seven: the Black Death reaches Mediterranean Europe. [[2]]Thirteen sixty-eight: the Ming replace the Yuan. [[3]]Fourteen oh five to fourteen thirty-three: Zheng He sails. [[4]]Fourteen fifty-three: the Ottomans capture Constantinople. [[5]]Fourteen ninety-two: Columbus reaches the Caribbean. [[6]]Fourteen ninety-eight: da Gama reaches India. [[7]]Fifteen seventeen: Luther makes his challenge.',
      view: { kind: 'timeline', range: [1330, 1530], ticks: [], events: [
        { year: 1347, date: '1347', label: 'Black Death', at: 1, color: RED }, { year: 1368, date: '1368', label: 'Ming begin', at: 2, color: BLUE },
        { year: 1405, date: '1405–1433', label: 'Zheng He sails', at: 3, color: GREEN }, { year: 1453, date: '1453', label: 'Constantinople', at: 4, color: RED },
        { year: 1492, date: '1492', label: 'Columbus', at: 5, color: BLUE }, { year: 1498, date: '1498', label: 'Da Gama', at: 6, color: GREEN },
        { year: 1517, date: '1517', label: 'Luther', at: 7, color: RED },
      ] },
    },
    {
      ch: 0, say: 'Part four. [[1]]Fifteen twenty-one: the Aztec capital falls. [[2]]Fifteen thirty-two to fifteen thirty-three: Spanish forces conquer the Inca center. [[3]]Sixteen forty-eight: the Peace of Westphalia. [[4]]Sixteen eighty-eight to sixteen eighty-nine: the Glorious Revolution. [[5]]Seventeen ninety-one to eighteen oh four: the Haitian Revolution. [[6]]Eighteen oh seven: Britain bans its slave trade.',
      view: { kind: 'timeline', range: [1500, 1830], ticks: [], events: [
        { year: 1521, date: '1521', label: 'Aztecs fall', at: 1, color: RED }, { year: 1532, date: '1532–1533', label: 'Inca center falls', at: 2, color: RED },
        { year: 1648, date: '1648', label: 'Westphalia', at: 3, color: BLUE }, { year: 1688, date: '1688–1689', label: 'Glorious Rev.', at: 4, color: BLUE },
        { year: 1791, date: '1791–1804', label: 'Haiti revolts', at: 5, color: GREEN }, { year: 1807, date: '1807', label: 'Trade ban', at: 6, color: GREEN },
      ] },
    },
    {
      ch: 1, say: 'Now the threads. [[1]]Trade networks: the Silk Roads, the Indian Ocean, the Sahara, and then the Atlantic. In every era trade spread culture and disease. [[2]]Central versus local power: Tang officials, Byzantine emperors, and Inca administrators coordinated from above, while western lords and Indian regional states held local power. [[3]]Religions travel and change: Buddhism, Islam, and Christianity spread, and people adapt them.',
      view: { kind: 'table', title: 'Six threads · 1 to 3', rows: [
        { left: 'Trade networks', right: 'Silk Roads, Indian Ocean, Sahara, then the Atlantic. Trade spreads culture and disease.', at: 1 },
        { left: 'Central vs local power', right: 'Tang, Byzantium and Inca coordinate from above; western lords and Indian regions hold local power.', at: 2 },
        { left: 'Religions travel', right: 'Buddhism, Islam and Christianity spread, and people adapt them (syncretism).', at: 3 },
      ] },
    },
    {
      ch: 1, say: 'The other three. [[1]]Technology and geography: always name the tool and explain its effect, such as a canal that moves rice or monsoons that schedule voyages. [[2]]Two disease stories: plague in the fourteenth century, and smallpox in the Americas after fourteen ninety-two. [[3]]Continuity and change: slavery, serfdom, the mita, indenture, and chattel slavery are not interchangeable.',
      view: { kind: 'table', title: 'Six threads · 4 to 6', rows: [
        { left: 'Technology + geography', right: 'Name the tool AND explain its effect: canal, monsoon, camel, roads, ships.', at: 1 },
        { left: 'Two disease stories', right: 'Plague in the 1300s. Smallpox in the Americas after 1492. Different times and contexts.', at: 2 },
        { left: 'Continuity and change', right: 'Roman slavery, serfdom, mita, indenture and chattel slavery are NOT interchangeable.', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Practice one. Compare how the environment shaped Indian Ocean trade and trans-Saharan trade before fifteen hundred. [[1]]Indian Ocean merchants planned voyages around the monsoon winds that reverse with the seasons. [[2]]Trans-Saharan traders used camels to cross a dry desert. [[3]]Both adapted transport to the environment, but one relied on predictable winds at sea, the other on animals suited to dry land.',
      view: { kind: 'chain', title: 'Practice 1 · Environment and trade', items: [
        { text: 'Indian Ocean: monsoon winds set the voyage schedule', at: 1 }, { text: 'Sahara: camels make desert caravans possible', at: 2 }, { text: 'Same idea: transport adapted to the environment', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Practice two. Explain one way a belief system changed as it spread. [[1]]Buddhism reached China, a society that valued family duty. [[2]]Some Chinese Buddhist teachings explained how a child entering a monastery could benefit the family. [[3]]Local expectations shaped the change, which made a foreign religion easier to accept.',
      view: { kind: 'chain', title: 'Practice 2 · A belief changes', items: [
        { text: 'Buddhism spreads into China', at: 1 }, { text: 'Adapts to family duty: a monk can benefit the family', at: 2 }, { text: 'Local expectations shape the new form', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Practice three. Compare how rulers in China and Mali used trade to strengthen their states. [[1]]Chinese governments used the Grand Canal to move grain north to capitals and armies. [[2]]Mali taxed the trans-Saharan trade in gold and salt. [[3]]Both turned exchange into state resources, one by feeding the state, the other by collecting revenue.',
      view: { kind: 'chain', title: 'Practice 3 · China and Mali', items: [
        { text: 'China: the Grand Canal moves grain north', at: 1 }, { text: 'Mali: taxes on gold and salt caravans', at: 2 }, { text: 'Both turn exchange into state resources', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Practice four. Give one continuity and one change between Inca labor service and the Spanish colonial mita. [[1]]Both required communities to provide labor, so compulsory service continued. [[2]]Spain pointed the system especially toward silver mining for overseas markets. [[3]]So the purpose and the beneficiaries changed.',
      view: { kind: 'chain', title: 'Practice 4 · Inca labor and the mita', items: [
        { text: 'Continuity: both required community labor', at: 1 }, { text: 'Change: Spain aimed it at silver mining', at: 2 }, { text: 'Purpose and beneficiaries changed', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Practice five. Explain how colonial labor systems reinforced hierarchy, and one way people challenged it. [[1]]Atlantic chattel slavery made enslaved people and their descendants legally subordinate, strengthening racial hierarchies. [[2]]People who escaped built Maroon communities. [[3]]That challenged the system by creating life outside plantation control.',
      view: { kind: 'chain', title: 'Practice 5 · Hierarchy and resistance', items: [
        { text: 'Chattel slavery: legally subordinate, racial hierarchy', at: 1 }, { text: 'Resistance: escape and Maroon communities', at: 2 }, { text: 'Life outside plantation control', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Practice six. Explain one cause and one consequence of expanding Atlantic connections after fourteen ninety-two. [[1]]Cause: European states and merchants wanted direct access to Asian trade and overseas wealth. [[2]]Consequence: the Columbian Exchange carried smallpox into the Americas. [[3]]Populations with no prior exposure suffered catastrophic losses, which weakened many communities during conquest.',
      view: { kind: 'chain', title: 'Practice 6 · Cause and consequence after 1492', items: [
        { text: 'Cause: seek Asian trade and overseas wealth', at: 1 }, { text: 'Columbian Exchange carries smallpox', at: 2 }, { text: 'Catastrophic losses weaken communities', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'Every short answer follows the same recipe. [[1]]Make a claim. [[2]]Name a specific example. [[3]]Then explain why the example supports the claim. Trade helped is too vague. Mali taxed gold and salt trade, giving its rulers revenue, earns more.',
      view: { kind: 'chain', title: 'The recipe for every short answer', items: [
        { text: 'Make a claim', at: 1 }, { text: 'Name a specific example', at: 2 }, { text: 'Explain WHY it supports the claim', at: 3 },
      ] },
    },
    {
      ch: 2, say: 'You now have the whole story. [[1]]Trade, from Roman roads to Atlantic ships, connected the world. [[2]]Faiths traveled and changed as they went. [[3]]States rose on trade, tribute, and taxes. [[4]]And connection brought gains for some and terrible costs for others. Retell this story out loud, review each chapter, and you are ready.',
      view: { kind: 'recap', items: [
        { text: 'Trade connected the world: Silk Roads → monsoons → Sahara → Atlantic.', at: 1 },
        { text: 'Faiths traveled and changed: Buddhism, Islam, Christianity.', at: 2 },
        { text: 'States rose on trade, tribute and taxes.', at: 3 },
        { text: 'Connection brought gains for some and terrible costs for others.', at: 4 },
      ] },
    },
  ],
}
