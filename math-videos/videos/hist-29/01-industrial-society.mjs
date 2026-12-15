// History · Chapter 29 video: The making of industrial society. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 29). Maps come from the history site (src/geo).
export default {
  id: '01-industrial-society',
  tag: 'WORLD HISTORY · CHAPTER 29 · INDUSTRY',
  chapters: ['Origins', 'Cotton', 'Steam', 'Factories', 'Spread', 'Business', 'Society', 'Socialism', 'World', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 29 } },
  scenes: [
    {
      ch: 0, say: 'How did coal and steam remake the world? Why did it start in Britain? And what did it mean for workers, and for the rest of the world? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 29 · c. 1700 – 1914 CE', title: 'The making of', em: 'industrial society', sub: 'Coal, steam, factories and their critics' },
    },
    {
      ch: 0, say: 'In the seventeen eighties, coal and steam began to drive machines in Britain. Why there? [[1]]An agricultural revolution grew more food with fewer workers, so the population grew and farmhands moved to the towns. [[2]]Britain had coal and iron ore close together, [[3]]and rivers and canals made transport cheap. [[4]]Its colonies supplied raw materials and bought its goods.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 2, citiesAt: 0, routesAt: [3, 3, 3], tagsAt: 1, side: [{ text: 'Agricultural revolution', at: 1 }, { text: 'Coal and iron ore', at: 2, strong: true }, { text: 'Rivers and canals', at: 3 }, { text: 'Colonial markets', at: 4 }] },
    },
    {
      ch: 1, say: 'Cotton came first, and each invention created the need for the next. [[1]]In seventeen thirty-three, John Kay’s flying shuttle sped up weaving, so weavers ran short of thread. [[2]]Spinning machines answered, like Samuel Crompton’s mule in seventeen seventy-nine, which spun a hundred times as much thread as a hand wheel. [[3]]Then Edmund Cartwright’s power loom, in seventeen eighty-five, let weaving catch up. [[4]]By the eighteen twenties, hand weavers were being pushed out.',
      view: { kind: 'chain', title: 'One invention leads to the next', items: [
        { text: 'Flying shuttle, 1733', at: 1 }, { text: 'Spinning mule, 1779', at: 2 },
        { text: 'Power loom, 1785', at: 3 }, { text: 'Hand weavers pushed out', at: 4 },
      ] },
    },
    {
      ch: 1, say: 'Where did the cotton come from? [[1]]After Eli Whitney’s cotton gin in seventeen ninety-three, enslaved people in the American South grew most of it. [[2]]Ships carried it to Liverpool, for the mills of Lancashire. [[3]]Then cheap cloth went back out, to Latin America, Africa and India, where hand weavers lost their markets.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 1, citiesAt: 0, routesAt: [2, 3, 3], tagsAt: 3, side: [{ text: 'Slave-grown cotton', at: 1 }, { text: 'Lancashire mills', at: 2 }, { text: 'Cheap cloth floods the world', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'The power came from coal. [[1]]James Watt’s steam engine burned coal efficiently and could turn wheels, so mills no longer had to sit beside rivers. [[2]]Iron makers had smelted with coke, made from coal, since seventeen oh nine. [[3]]And in eighteen fifty-six, Henry Bessemer found a fast, cheap way to make steel.',
      view: { kind: 'cards', title: 'Coal, steam and iron', cards: [
        { head: 'Watt’s steam engine', text: 'efficient, coal-fired, turns wheels', at: 1 },
        { head: 'Coke iron, 1709', text: 'coal replaces scarce charcoal', at: 2 },
        { head: 'Bessemer steel, 1856', text: 'strong steel, fast and cheap', at: 3, dark: true },
      ] },
    },
    {
      ch: 2, say: 'Steam also moved people and goods. [[1]]In eighteen twenty-five, the Stockton and Darlington Railway hauled coal with steam locomotives. [[2]]In eighteen twenty-nine, Stephenson’s Rocket reached twenty-eight miles an hour on the new Liverpool and Manchester line. [[3]]By eighteen seventy, Britain had laid thirteen thousand miles of track.',
      view: { kind: 'histmap', layout: 'map', step: 2, citiesAt: 0, routesAt: [1, 2, 3, 3, 3, 3, 3, 3, 3], tagsAt: 3, side: [{ text: 'Stockton–Darlington, 1825', at: 1 }, { text: 'Rocket, 1829: 28 mph', at: 2 }, { text: '13,000 miles of track', at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'Factories gathered machines, power and workers under one roof. [[1]]Cotton mills crowded around Manchester, woolen mills around Leeds. [[2]]Workers kept the factory’s clock: often fourteen hours a day, six days a week. [[3]]From eighteen eleven to eighteen sixteen, masked Luddites smashed the machines they blamed for low wages.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 1, citiesAt: 0, tagsAt: 3, side: [{ text: 'Mill towns of the north', at: 1 }, { text: '14 hours, 6 days a week', at: 2 }, { text: 'Luddites, 1811–1816', at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'In eighteen thirty-two, a committee of Parliament heard from mill workers. [[1]]Matthew Crabtree, twenty-two, said he had started work at the age of eight, [[2]]from six in the morning to eight at night, and longer when trade was brisk. [[3]]Tired children who fell behind the machines were beaten to spur them on. [[4]]The report helped pass the Factory Act of eighteen thirty-three.',
      view: { kind: 'cards', title: 'The Sadler Committee, 1832', cards: [
        { head: 'Started at eight', text: 'Matthew Crabtree, blanket maker', at: 1 },
        { head: '14–16 hours a day', text: 'beaten when he fell behind', at: 2 },
        { head: 'Factory Act, 1833', text: 'limits on child labor; inspectors', at: 4, dark: true },
      ] },
    },
    {
      ch: 4, say: 'Britain tried to keep its machines secret, but they spread. [[1]]Belgium came next, then northern France and the German coalfields. [[2]]The French Revolution had swept away the guilds, and a German customs union in eighteen thirty-four created a big free-trade area. [[3]]After eighteen seventy-one, Bismarck’s Germany industrialized fast.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 1, citiesAt: 0, routesAt: [2, 2, 2, 2, 2], tagsAt: 2, side: [{ text: 'Belgium, France, Germany', at: 1 }, { text: 'No guilds; Zollverein, 1834', at: 2 }, { text: 'Bismarck’s Germany', at: 3, strong: true }] },
    },
    {
      ch: 4, say: 'In North America, [[1]]cotton mills rose in New England in the eighteen twenties. [[2]]From the eighteen seventies, iron and steel grew in Pennsylvania and Alabama, [[3]]and railroads crossed the continent, in eighteen sixty-nine and eighteen eighty-five. [[4]]By nineteen hundred, the United States was the world’s largest industrial economy.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 1, citiesAt: 0, routesAt: [3, 3], tagsAt: 4, side: [{ text: 'New England textiles, 1820s', at: 1 }, { text: 'Steel: Pennsylvania, Alabama', at: 2 }, { text: 'Transcontinental railroads', at: 3 }, { text: 'U.S.: No. 1 by 1900', at: 4, strong: true }] },
    },
    {
      ch: 5, say: 'Business changed too. [[1]]Machine-made, interchangeable parts made mass production possible. [[2]]In nineteen thirteen, Henry Ford’s moving assembly line cut the time to build a car chassis from seven hundred twenty-eight minutes to ninety-three. [[3]]Corporations sold shares to raise capital. [[4]]And some, like Rockefeller’s Standard Oil, grew into near monopolies.',
      view: { kind: 'chain', title: 'Industrial capitalism', items: [
        { text: 'Interchangeable parts', at: 1 }, { text: 'Assembly line, 1913', at: 2 },
        { text: 'Corporations sell shares', at: 3 }, { text: 'Trusts and monopolies', at: 4 },
      ] },
    },
    {
      ch: 6, say: 'Industrial societies grew fast. [[1]]Europe’s population went from about one hundred eighty million in eighteen hundred to three hundred ninety million in nineteen hundred. [[2]]First death rates fell, thanks to better food and vaccines; later, birth rates fell too. That is the demographic transition. [[3]]By nineteen hundred, three quarters of Britons lived in towns, many in crowded, polluted slums.',
      view: { kind: 'cards', title: 'People and cities', cards: [
        { head: 'Population boom', text: 'Europe: 180 → 390 million, 1800–1900', at: 1 },
        { head: 'Demographic transition', text: 'deaths fall, then births fall', at: 2 },
        { head: 'Urbanization', text: 'Britain 75% urban by 1900', at: 3, dark: true },
      ] },
    },
    {
      ch: 6, say: 'And millions left. [[1]]About fifty million Europeans crossed the Atlantic. [[2]]The Irish fled the potato famine of the eighteen forties, [[3]]Jews fled persecution in the Russian Empire, [[4]]and Italians sailed for the United States and Argentina.',
      view: { kind: 'histmap', layout: 'map', step: 6, citiesAt: 0, routesAt: [2, 1, 3, 3, 4], tagsAt: 1, side: [{ text: '50 million cross the Atlantic', at: 1, strong: true }, { text: 'Irish famine, 1845–49', at: 2 }, { text: 'Jews flee Russia', at: 3 }, { text: 'Italians to the Americas', at: 4 }] },
    },
    {
      ch: 6, say: 'Industry created new classes. [[1]]A wealthy middle class of factory owners, bankers and professionals, [[2]]and a large working class that lived on wages. [[3]]The middle-class ideal was separate spheres: men at work, women at home. [[4]]But working-class women needed wages too, and carried a double burden of paid work and housework. Children worked too, until laws began to limit child labor.',
      view: { kind: 'table', title: 'Industrial society', rows: [
        { left: 'Middle class', right: 'owners, bankers, professionals', at: 1 },
        { left: 'Working class', right: 'factory workers, miners, laborers', at: 2 },
        { left: 'The ideal', right: 'separate spheres: women at home', at: 3 },
        { left: 'The reality', right: 'double burden: wages plus housework', at: 4 },
      ] },
    },
    {
      ch: 7, say: 'Why did so much new wealth leave so many workers poor? [[1]]Utopian socialists like Robert Owen built model communities, such as New Lanark. [[2]]In the Communist Manifesto of eighteen forty-eight, Karl Marx and Friedrich Engels said society was splitting into owners and workers, and that the workers would overthrow capitalism. [[3]]Instead, change came mostly through unions, strikes and reforms, like Bismarck’s social insurance.',
      view: { kind: 'histmap', layout: 'map', step: 7, citiesAt: 0, routesAt: [2], tagsAt: 1, side: [{ text: 'Owen: model communities', at: 1 }, { text: 'Marx: class struggle, 1848', at: 2, strong: true }, { text: 'Unions and reforms', at: 3 }] },
    },
    {
      ch: 8, say: 'Finally, industry divided the world. [[1]]An industrial core in western Europe and the United States made manufactured goods. [[2]]Much of the rest of the world exported raw materials and food: Argentine beef, Chilean nitrates, Indian cotton, Malayan rubber. [[3]]Factory goods flowed back, and these economies came to depend on one or two exports.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 1, citiesAt: 0, routesAt: [2, 2, 2, 3, 3], tagsAt: 2, side: [{ text: 'Industrial core', at: 1, strong: true }, { text: 'Raw materials and food', at: 2 }, { text: 'Export dependency', at: 3 }] },
    },
    {
      ch: 9, say: 'Exam tip: AP loves the question, why Britain first? Give several causes, not just one. [[1]]Natural resources: coal and iron ore. [[2]]Geography: rivers, canals and the sea. [[3]]People: the agricultural revolution fed a growing population and freed workers. [[4]]Money and markets: capital to invest, and colonies to buy the goods.',
      view: { kind: 'table', title: 'Why Britain first?', rows: [
        { left: 'Resources', right: 'coal and iron ore, close together', at: 1 },
        { left: 'Geography', right: 'rivers, canals, never far from the sea', at: 2 },
        { left: 'People', right: 'more food, more people, free labor', at: 3 },
        { left: 'Money and markets', right: 'capital, banks, colonial buyers', at: 4 },
      ] },
    },
    {
      ch: 10, say: 'Your turn! Explain one way workers responded to industrial working conditions. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way workers responded to industrial working conditions.', hint: ['Name a group or movement', 'Say what they did', 'Explain the result'] },
    },
    {
      ch: 10, say: 'Here is a strong answer. [[1]]Factory workers faced long hours, low pay and dangerous machines. [[2]]So they formed trade unions to bargain together with employers, and went on strike when talks failed. [[3]]Over time, unions won higher wages and shorter hours, and governments passed reforms.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Long hours, low pay, danger', at: 1 }, { text: 'Unions bargain and strike', at: 2 }, { text: 'Better wages; reform laws', at: 3 }] },
    },
    {
      ch: 11, say: 'The whole chapter on one line. [[1]]Crompton’s mule, seventeen seventy-nine. [[2]]The Luddites, eighteen eleven. [[3]]The Rocket, eighteen twenty-nine. [[4]]The Factory Act, eighteen thirty-three. [[5]]The Communist Manifesto, eighteen forty-eight. [[6]]Bessemer steel, eighteen fifty-six. [[7]]And Ford’s assembly line, nineteen thirteen.',
      view: { kind: 'timeline', range: [1760, 1930], ticks: [1800, 1850, 1900], events: [
        { year: 1779, date: '1779', label: 'Mule', at: 1, color: '#4E7A55' }, { year: 1811, date: '1811', label: 'Luddites', at: 2, color: '#B5482A' },
        { year: 1829, date: '1829', label: 'Rocket', at: 3, color: '#2F4A7A' }, { year: 1833, date: '1833', label: 'Factory Act', at: 4, color: '#B5482A' },
        { year: 1848, date: '1848', label: 'Manifesto', at: 5, color: '#6E5A8F' }, { year: 1856, date: '1856', label: 'Bessemer steel', at: 6, color: '#2F4A7A' },
        { year: 1913, date: '1913', label: 'Assembly line', at: 7, color: '#4E7A55' },
      ] },
    },
    {
      ch: 11, say: 'Recap. [[1]]Coal, steam and machines moved work from homes into factories, starting with British cotton. [[2]]Industry spread to Europe and North America, and big business and mass production followed. [[3]]Populations boomed, cities swelled, millions migrated, and new classes and gender roles took shape. [[4]]Socialists, unions and reformers pushed back, and the wider world supplied raw materials. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Coal and steam: factories, starting with cotton.', at: 1 },
        { text: 'Industry spreads; big business and mass production.', at: 2 },
        { text: 'Booming cities, migration, new classes.', at: 3 },
        { text: 'Socialism and reform; a divided world.', at: 4 },
      ] },
    },
  ],
}
