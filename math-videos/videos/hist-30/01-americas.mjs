// History · Chapter 30 video: The Americas in the age of independence. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 30). Maps come from the history site (src/geo).
export default {
  id: '01-americas',
  tag: 'WORLD HISTORY · CHAPTER 30 · THE AMERICAS',
  chapters: ['Westward', 'Native peoples', 'Civil War', 'Canada', 'Latin America', 'Mexico', 'Economies', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 30 } },
  scenes: [
    {
      ch: 0, say: 'How did the United States grow from the Mississippi to the Pacific? Why did Canada win self-rule without a war, while Latin America fell to strongmen? And who was left out of independence? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 30 · 1783 – 1920 CE', title: 'The Americas in', em: 'the age of independence', sub: 'Expansion, division and dependence' },
    },
    {
      ch: 0, say: 'In seventeen eighty-three, the United States ends at the Mississippi River. [[1]]In eighteen oh three, Napoleon sells the huge Louisiana Territory for about fifteen million dollars, and the country doubles in size. [[2]]From eighteen oh four to eighteen oh six, Lewis and Clark map it, cross the Rockies, and reach the Pacific.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [2], tagsAt: 1, side: [{ text: 'United States, 1783', at: 0 }, { text: 'Louisiana Purchase, 1803', at: 1, strong: true }, { text: 'Lewis and Clark, 1804–06', at: 2 }] },
    },
    {
      ch: 0, say: 'Americans believe in manifest destiny: a God-given right to spread from coast to coast. [[1]]Texas breaks away from Mexico in eighteen thirty-six, and is annexed in eighteen forty-five. [[2]]After a war, Mexico gives up about half its land in eighteen forty-eight. [[3]]The United States now reaches the Pacific.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 2], tagsAt: 1, side: [{ text: 'Texas, 1836–1845', at: 1 }, { text: 'Mexican Cession, 1848', at: 2, strong: true }, { text: 'Coast to coast, 1853', at: 3 }] },
    },
    {
      ch: 1, say: 'For native peoples, expansion means losing their land. The Cherokee farm, write a constitution, and even win in the Supreme Court. [[1]]But in eighteen thirty, Congress passes the Indian Removal Act. [[2]]In eighteen thirty-eight, the army forces about sixteen thousand Cherokee west to Indian Territory. As many as four thousand die on the Trail of Tears.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 2, 1], tagsAt: 1, side: [{ text: 'Cherokee: farms, constitution, court case', at: 0 }, { text: 'Indian Removal Act, 1830', at: 1 }, { text: 'Trail of Tears, 1838–39', at: 2, strong: true }] },
    },
    {
      ch: 1, say: 'Next, settlers, miners and railroads push onto the Great Plains. [[1]]The Lakota, Comanche, Apache and others fight back. In eighteen seventy-six, the Lakota destroy Custer’s force at Little Bighorn. [[2]]But the army has cannons and Gatling guns, and hunters wipe out the buffalo. [[3]]In eighteen ninety, cavalry massacre more than two hundred fifty Lakota at Wounded Knee.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 1, routesAt: [0], tagsAt: 1, side: [{ text: 'Little Bighorn, 1876', at: 1 }, { text: 'Gatling guns; buffalo destroyed', at: 2 }, { text: 'Wounded Knee, 1890', at: 3, strong: true }] },
    },
    {
      ch: 1, say: 'Then the government turns to forced assimilation. [[1]]The Dawes Act of eighteen eighty-seven breaks reservations into family plots, and sells the rest to settlers. [[2]]Native children are sent to boarding schools, where they may not speak their own languages. [[3]]By nineteen thirty-four, native lands have shrunk by about two-thirds.',
      view: { kind: 'cards', title: 'Forced assimilation', cards: [
        { head: 'Dawes Act, 1887', text: 'reservations broken into family plots', at: 1 },
        { head: 'Boarding schools', text: 'children taken from their families', at: 2 },
        { head: 'The result', text: 'native lands shrink by two-thirds', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: 'Every new territory raises one question: will it allow slavery? [[1]]The cotton boom makes slavery more profitable than ever. [[2]]The Missouri Compromise of eighteen twenty tries to balance slave and free states. [[3]]But in eighteen sixty, Abraham Lincoln, who opposes the spread of slavery, is elected president. [[4]]Eleven southern states secede.',
      view: { kind: 'chain', title: 'The road to civil war', items: [
        { text: 'Cotton boom: more slaves', at: 1 }, { text: 'Missouri Compromise, 1820', at: 2 },
        { text: 'Lincoln elected, 1860', at: 3 }, { text: 'Eleven states secede', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'The South grows cotton with enslaved labor; the North is building factories and relies on wage earners. [[1]]In eighteen sixty-three, Lincoln’s Emancipation Proclamation makes ending slavery a goal of the war. [[2]]That summer, the Union wins at Gettysburg. [[3]]In eighteen sixty-five, the South surrenders, and the Thirteenth Amendment abolishes slavery.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 1, routesAt: [0, 3], tagsAt: 0, side: [{ text: 'Emancipation Proclamation, 1863', at: 1 }, { text: 'Gettysburg, 1863', at: 2 }, { text: 'Slavery abolished, 1865', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'Freedom does not bring equality. [[1]]During Reconstruction, Union troops protect freed people, who vote and elect Black officials. [[2]]But a violent backlash follows, and after the troops leave in eighteen seventy-seven, Jim Crow laws segregate the South. [[3]]Without land, most freed people become sharecroppers, trapped in debt.',
      view: { kind: 'cards', title: 'After slavery', cards: [
        { head: 'Reconstruction', text: 'troops protect new rights, 1865–1877', at: 1 },
        { head: 'Backlash', text: 'Klan violence; Jim Crow laws', at: 2 },
        { head: 'Sharecropping', text: 'no land, and deeper in debt', at: 3, dark: true },
      ] },
    },
    {
      ch: 3, say: 'Canada takes a different path. Its people are divided between British and French Canadians, [[1]]joined after seventeen eighty-three by Loyalists fleeing the American Revolution. [[2]]In the War of eighteen twelve, British and Canadian forces drive back an American invasion. [[3]]After rebellions in eighteen thirty-seven, Lord Durham’s report recommends home rule, [[4]]and Britain grants it step by step.',
      view: { kind: 'chain', title: 'Independence without war', items: [
        { text: 'Loyalists settle Ontario', at: 1 }, { text: 'War of 1812', at: 2 },
        { text: 'Durham Report, 1839', at: 3 }, { text: 'Home rule, 1840–1867', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'In eighteen sixty-seven, the British North America Act creates the Dominion of Canada, which runs its own domestic affairs. [[1]]Canada buys the Hudson’s Bay Company lands and adds British Columbia. [[2]]The Canadian Pacific Railway reaches the Pacific in eighteen eighty-five. [[3]]That same year, Louis Riel, leader of the Métis, is hanged after a second rebellion.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 0, routesAt: [2, 0], tagsAt: 3, side: [{ text: 'Dominion of Canada, 1867', at: 0, strong: true }, { text: 'West joins, 1870–1871', at: 1 }, { text: 'Railway, 1885', at: 2 }, { text: 'Riel hanged, 1885', at: 3 }] },
    },
    {
      ch: 4, say: 'In Latin America, creole elites write constitutions for new republics. [[1]]But under Spain and Portugal they had little experience of self-rule, and they keep most people out of politics. [[2]]Gran Colombia and Central America break apart. [[3]]Caudillos, military strongmen with private armies, take power. Juan Manuel de Rosas rules Buenos Aires by terror for over twenty years.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 0, citiesAt: 0, tagsAt: 2, side: [{ text: 'Little experience of self-rule', at: 1 }, { text: 'New states split apart', at: 2 }, { text: 'Caudillos: Rosas, 1829–1852', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'Mexico tries liberal reform under Benito Juárez. [[1]]Conservatives fight back, and France invades, making Maximilian emperor until eighteen sixty-seven. [[2]]Then Porfirio Díaz rules as a dictator for thirty-five years, while land falls into fewer and fewer hands. [[3]]In nineteen ten, revolution breaks out, and Zapata and Villa lead armies of landless peasants.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 0, citiesAt: 0, routesAt: [1, 3, 3], tagsAt: 2, side: [{ text: 'Juárez and La Reforma', at: 0 }, { text: 'French intervention, 1862–67', at: 1 }, { text: 'Díaz, 1876–1911', at: 2 }, { text: 'Revolution, 1910', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'The fighting kills about a million people. But in nineteen seventeen it produces a new constitution. [[1]]It lets the government take land from huge estates and give it to villages. [[2]]It protects workers’ rights. [[3]]And it limits the power of the church.',
      view: { kind: 'cards', title: 'Mexico’s Constitution of 1917', cards: [
        { head: 'Land', text: 'estates broken up for villages', at: 1 },
        { head: 'Workers', text: 'labor rights protected', at: 2 },
        { head: 'Church', text: 'its power limited', at: 3, dark: true },
      ] },
    },
    {
      ch: 6, say: 'Meanwhile the economies boom. [[1]]Gold rushes and factory jobs draw millions of migrants from Europe and Asia. [[2]]British money helps build American railroads: two hundred thousand miles by nineteen hundred. [[3]]And Latin America exports beef, nitrates, coffee and rubber to Europe and the United States.',
      view: { kind: 'histmap', layout: 'map', step: 8, citiesAt: 0, routesAt: [1, 1, 1, 1, 1, 3, 3, 3, 2], tagsAt: 2, side: [{ text: 'Mass migration', at: 1 }, { text: 'Railroads: 200,000 miles', at: 2 }, { text: 'Latin American exports', at: 3, strong: true }] },
    },
    {
      ch: 6, say: 'Why does Latin America depend on others? [[1]]Its markets are small, so investors want only raw materials. [[2]]Railroads and ports are built to carry exports to the coast. [[3]]Corruption blocks most attempts to build industry. [[4]]So economies grow, but rise and fall with prices set by foreign buyers.',
      view: { kind: 'chain', title: 'Growth without industry', items: [
        { text: 'Small markets', at: 1 }, { text: 'Investors want raw materials', at: 2 },
        { text: 'Little industry', at: 3 }, { text: 'Dependence on foreign buyers', at: 4 },
      ] },
    },
    {
      ch: 7, say: 'Exam tip: AP loves to compare the United States with Latin America. [[1]]The United States had a long tradition of self-government; [[2]]Latin America had little, so caudillos ruled. [[3]]The United States built factories; [[4]]Latin America exported raw materials. But both seized indigenous lands.',
      view: { kind: 'table', title: 'United States vs Latin America', rows: [
        { left: 'U.S. politics', right: 'long tradition of self-rule', at: 1 },
        { left: 'Latin America', right: 'creole elites and caudillos', at: 2 },
        { left: 'U.S. economy', right: 'industry and railroads', at: 3 },
        { left: 'Latin America', right: 'raw-material exports', at: 4 },
      ] },
    },
    {
      ch: 8, say: 'Your turn! Explain one way U.S. government policy toward native peoples changed between eighteen thirty and eighteen ninety. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way U.S. policy toward native peoples changed, 1830–1890.', hint: ['Start: the policy in 1830', 'End: the policy by 1887', 'Name a law'] },
    },
    {
      ch: 8, say: 'Here is a strong answer. [[1]]In eighteen thirty, the Indian Removal Act tried to move native peoples west, to Indian Territory. [[2]]After the Plains wars, they were confined to reservations. [[3]]By eighteen eighty-seven, the Dawes Act aimed to assimilate them, breaking up reservations and selling the land to settlers.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Removal west, 1830', at: 1 }, { text: 'Reservations after the Plains wars', at: 2 }, { text: 'Assimilation: Dawes Act, 1887', at: 3 }] },
    },
    {
      ch: 9, say: 'The whole chapter on one line. [[1]]The Louisiana Purchase, eighteen oh three. [[2]]The Trail of Tears, eighteen thirty-eight. [[3]]Mexico cedes half its land, eighteen forty-eight. [[4]]The Civil War begins, eighteen sixty-one. [[5]]The Dominion of Canada, eighteen sixty-seven. [[6]]Wounded Knee, eighteen ninety. [[7]]And the Mexican Revolution, nineteen ten.',
      view: { kind: 'timeline', range: [1790, 1930], ticks: [1800, 1825, 1850, 1875, 1900, 1925], events: [
        { year: 1803, date: '1803', label: 'Louisiana', at: 1, color: '#2F4A7A' }, { year: 1838, date: '1838', label: 'Trail of Tears', at: 2, color: '#B5482A' },
        { year: 1848, date: '1848', label: 'Mexican Cession', at: 3, color: '#4E7A55' }, { year: 1861, date: '1861', label: 'Civil War', at: 4, color: '#B5482A' },
        { year: 1867, date: '1867', label: 'Dominion of Canada', at: 5, color: '#2F4A7A' }, { year: 1890, date: '1890', label: 'Wounded Knee', at: 6, color: '#B5482A' },
        { year: 1910, date: '1910', label: 'Mexican Revolution', at: 7, color: '#4E7A55' },
      ] },
    },
    {
      ch: 9, say: 'Recap. [[1]]The United States expanded to the Pacific and pushed native peoples off their lands. [[2]]The fight over slavery in the West led to civil war; slavery ended, but discrimination did not. [[3]]Canada won self-rule step by step, without a war. [[4]]Latin America fell to caudillos and depended on exports, and Mexico’s inequality exploded in revolution. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'U.S. expands west; native peoples lose their lands.', at: 1 },
        { text: 'Civil War ends slavery, not discrimination.', at: 2 },
        { text: 'Canada: self-rule without war.', at: 3 },
        { text: 'Latin America: caudillos, exports, revolution.', at: 4 },
      ] },
    },
  ],
}
