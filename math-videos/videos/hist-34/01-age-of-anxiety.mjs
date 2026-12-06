// History · Chapter 34 video: An Age of Anxiety. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 34). Maps come from the history site (src/geo).
export default {
  id: '01-age-of-anxiety',
  tag: 'WORLD HISTORY · CHAPTER 34 · AN AGE OF ANXIETY',
  chapters: ['Postwar', 'Debts', 'Depression', 'Responses', 'Lenin', 'Stalin', 'Italy', 'Hitler', 'Nazi state', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 34 } },
  scenes: [
    {
      ch: 0, say: 'Why did so many people lose faith in progress after World War One? How did a stock market crash in New York become a worldwide depression? And how did Stalin, Mussolini and Hitler take total power? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 34 · 1917 – 1939 CE', title: 'An Age', em: 'of Anxiety', sub: 'Depression, communism and fascism' },
    },
    {
      ch: 0, say: 'World War One killed about ten million soldiers and broke up four empires. [[1]]New states appeared between Germany and Soviet Russia. [[2]]Germany lost land and had to pay reparations. [[3]]And Italy, one of the winners, felt cheated of the land it had been promised.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, tagsAt: 1, side: [{ text: 'New states in the east', at: 1 }, { text: 'Germany: reparations', at: 2, strong: true }, { text: 'Italy feels cheated', at: 3 }] },
    },
    {
      ch: 0, say: 'Many survivors stopped believing in progress. [[1]]Gertrude Stein called them the lost generation, and Oswald Spengler predicted the decline of the West. [[2]]Einstein and Heisenberg showed that even time, space and measurement are not absolute. [[3]]Freud said we are driven by an unconscious mind. [[4]]And artists like Picasso turned from copying the world to abstraction.',
      view: { kind: 'cards', title: 'An age of uncertainty', cards: [
        { head: 'Pessimism', text: 'the lost generation; Spengler', at: 1 },
        { head: 'Physics', text: 'Einstein’s relativity; Heisenberg’s uncertainty', at: 2 },
        { head: 'Psychology', text: 'Freud: the unconscious mind', at: 3 },
        { head: 'Art', text: 'Picasso, the fauves, the Bauhaus', at: 4, dark: true },
      ] },
    },
    {
      ch: 1, say: 'The world economy of the twenties ran on borrowed money. [[1]]American banks lent to Germany and Austria. [[2]]They paid reparations to Britain and France. [[3]]They used it to repay their war debts to the United States. [[4]]When American investors pulled out in nineteen twenty-eight, the circle began to break.',
      view: { kind: 'histmap', layout: 'map', step: 1, citiesAt: 0, routesAt: [1, 2, 2, 3], tagsAt: 4, side: [{ text: 'U.S. loans → Germany', at: 1 }, { text: 'Reparations → Britain, France', at: 2 }, { text: 'War debts → U.S.', at: 3 }, { text: 'Investors pull out, 1928', at: 4, strong: true }] },
    },
    {
      ch: 1, say: 'Other cracks were spreading. [[1]]Reclaimed rubber and synthetic nitrates ruined countries that lived on one export. [[2]]Record harvests drove wheat to its lowest price in four hundred years. [[3]]Farmers stopped buying manufactured goods, [[4]]so unsold goods piled up in warehouses.',
      view: { kind: 'chain', title: 'Cracks in the 1920s economy', items: [
        { text: 'New technology hurts one-export countries', at: 1 }, { text: 'Record harvests; wheat at a 400-year low', at: 2 },
        { text: 'Farmers buy less', at: 3 }, { text: 'Unsold goods pile up', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'Meanwhile, millions of Americans bought stocks on margin, with borrowed money. [[1]]On Black Thursday, October twenty-fourth, nineteen twenty-nine, panic selling began. [[2]]Businesses laid off workers, so people bought less, and more businesses failed. [[3]]Thousands of banks collapsed, taking families’ savings with them. [[4]]By nineteen thirty-two, American industry had shrunk by half.',
      view: { kind: 'chain', title: 'From crash to depression', items: [
        { text: 'Black Thursday, Oct 24, 1929', at: 1 }, { text: 'Layoffs cut demand', at: 2 },
        { text: 'Banks fail; savings lost', at: 3 }, { text: '1932: industry at half of 1929', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'The Depression went global. [[1]]American lenders called in their loans, and German unemployment passed six million. [[2]]Japan’s silk exports collapsed. [[3]]And countries that lived on one export, like coffee-growing Brazil, were hit hardest of all.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, tagsAt: 1, side: [{ text: 'Loans recalled; Germany: 6 million jobless', at: 1 }, { text: 'Japan: silk collapses', at: 2 }, { text: 'Coffee, wheat, rubber crash', at: 3, strong: true }] },
    },
    {
      ch: 3, say: 'Governments struggled to respond. [[1]]At first they waited, or destroyed crops and livestock to raise prices: planned scarcity. [[2]]The economist John Maynard Keynes said governments should spend to create demand and jobs. [[3]]Franklin Roosevelt’s New Deal hired millions for public works. [[4]]But full recovery came only with the spending of World War Two.',
      view: { kind: 'cards', title: 'Responses to the Depression', cards: [
        { head: 'Planned scarcity', text: 'crops and livestock destroyed', at: 1 },
        { head: 'Keynes', text: 'governments should spend to create demand', at: 2 },
        { head: 'New Deal', text: 'public works, bank insurance, Social Security', at: 3 },
        { head: 'World War II', text: 'war spending ends the Depression', at: 4, dark: true },
      ] },
    },
    {
      ch: 4, say: 'In Russia, Lenin’s Bolsheviks seized power in nineteen seventeen. [[1]]From nineteen eighteen to nineteen twenty they fought a civil war against the Whites, who attacked from every side. [[2]]The Red Army held the heartland around Moscow, and won. [[3]]In nineteen eighteen the Bolsheviks shot the tsar and his family.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 2, citiesAt: 0, routesAt: [1, 1, 1, 1], tagsAt: 3, side: [{ text: 'Civil war, 1918–1920', at: 1 }, { text: 'Red Army wins', at: 2, strong: true }, { text: 'Tsar’s family shot, 1918', at: 3 }] },
    },
    {
      ch: 4, say: 'Under War Communism, the Bolsheviks seized grain and banned private trade. [[1]]Industry collapsed, and famine struck. [[2]]In nineteen twenty-one Lenin retreated to the New Economic Policy, [[3]]letting peasants sell their surplus at market prices. [[4]]Lenin died in nineteen twenty-four, and a struggle for power began.',
      view: { kind: 'chain', title: 'From War Communism to the NEP', items: [
        { text: 'Famine and revolt', at: 1 }, { text: 'NEP, 1921', at: 2 },
        { text: 'Peasants sell their surplus', at: 3 }, { text: 'Lenin dies, 1924', at: 4 },
      ] },
    },
    {
      ch: 5, say: 'Joseph Stalin won that struggle, and by nineteen twenty-eight he led the Soviet Union. [[1]]His five-year plans built steel mills, dams and whole new cities like Magnitogorsk. [[2]]He forced peasants onto collective farms and seized their grain. [[3]]In nineteen thirty-two and nineteen thirty-three, famine killed millions, above all in Ukraine and Kazakhstan.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 3, citiesAt: 1, routesAt: [2], tagsAt: 1, side: [{ text: 'Five-year plans, 1928', at: 1 }, { text: 'Forced collectivization', at: 2 }, { text: 'Famine, 1932–33', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'Then Stalin turned on his own party. [[1]]In the Great Purge, old Bolshevik leaders confessed to invented crimes in show trials and were shot. [[2]]About two-thirds of the Central Committee and half of the army’s top officers were removed. [[3]]Millions were sent to the Gulag labor camps.',
      view: { kind: 'cards', title: 'The Great Purge, 1936–1938', cards: [
        { head: 'Show trials', text: 'old Bolsheviks confess and are shot', at: 1 },
        { head: 'The “cleansing”', text: '2/3 of the Central Committee; half the top officers', at: 2 },
        { head: 'The Gulag', text: 'millions in labor camps', at: 3, dark: true },
      ] },
    },
    {
      ch: 6, say: 'Fascism began in Italy. Its name comes from the fasces, a bundle of rods around an axe, an ancient Roman symbol of authority. [[1]]Fascists put the state above the individual, [[2]]and they followed a strong leader. [[3]]They were militaristic, ethnocentric and hostile to foreigners, [[4]]and they hated communism.',
      view: { kind: 'cards', title: 'Fascism: common elements', cards: [
        { head: 'State first', text: 'the nation above the individual', at: 1 },
        { head: 'One leader', text: 'devotion to a strong leader', at: 2 },
        { head: 'Nation and war', text: 'militaristic, ethnocentric, xenophobic', at: 3 },
        { head: 'Anti-communist', text: 'crush the left', at: 4, dark: true },
      ] },
    },
    {
      ch: 6, say: 'Italy won the war but felt cheated by the peace, and strikes swept the country. [[1]]Benito Mussolini’s Blackshirts attacked socialists and strikers. [[2]]In October nineteen twenty-two they gathered for a March on Rome, and the king made Mussolini prime minister. [[3]]By nineteen twenty-six he ruled as dictator: Il Duce, the leader.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 2], tagsAt: 1, side: [{ text: 'Blackshirt violence', at: 1 }, { text: 'March on Rome, 1922', at: 2, strong: true }, { text: 'Il Duce by 1926', at: 3 }] },
    },
    {
      ch: 7, say: 'In Germany, money became worthless in the hyperinflation of nineteen twenty-three. [[1]]That year, Adolf Hitler’s Beer Hall Putsch in Munich failed. [[2]]Then the Depression threw six million Germans out of work. [[3]]The Nazi vote jumped from under three percent to thirty-seven percent, [[4]]and in January nineteen thirty-three President Hindenburg made Hitler chancellor.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 0, citiesAt: 0, routesAt: [0], tagsAt: 1, side: [{ text: 'Beer Hall Putsch, 1923', at: 1 }, { text: '6 million unemployed', at: 2 }, { text: 'Nazi vote: 2.6% → 37%', at: 3 }, { text: 'Chancellor, Jan 1933', at: 4, strong: true }] },
    },
    {
      ch: 7, say: 'Hitler destroyed democracy from the inside. [[1]]The Enabling Act let him make laws without parliament. [[2]]He destroyed the trade unions, [[3]]and purged the courts and civil service. [[4]]By July nineteen thirty-three, the Nazis were the only legal party.',
      view: { kind: 'chain', title: 'A dictatorship in months', items: [
        { text: 'Enabling Act, March 1933', at: 1 }, { text: 'Trade unions destroyed', at: 2 },
        { text: 'Courts and civil service purged', at: 3 }, { text: 'One legal party, July 1933', at: 4 },
      ] },
    },
    {
      ch: 8, say: 'The Nazis built a racial state, based on false theories of racial superiority. [[1]]They forcibly sterilized people they called unfit, and later murdered about two hundred thousand disabled people. [[2]]The Nuremberg Laws of nineteen thirty-five took away Jews’ citizenship and banned their marriage to other Germans. [[3]]And on November ninth and tenth, nineteen thirty-eight, the Kristallnacht pogrom burned synagogues and smashed Jewish shops across Germany and Austria.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 0, citiesAt: 0, tagsAt: 2, side: [{ text: 'Eugenics: sterilization', at: 1 }, { text: 'Nuremberg Laws, 1935', at: 2, strong: true }, { text: 'Kristallnacht, Nov 1938', at: 3 }] },
    },
    {
      ch: 9, say: 'Exam tip: AP loves to compare Stalin’s communism with fascism. [[1]]Both had one party and one all-powerful leader, [[2]]and both used secret police, terror and camps. [[3]]But Stalin’s state owned the whole economy, while fascists kept private business under state control. [[4]]And the Nazis named their enemies by race, while Stalin named his by class.',
      view: { kind: 'table', title: 'Stalin vs fascism', rows: [
        { left: 'Both: rule', right: 'one party, one all-powerful leader', at: 1 },
        { left: 'Both: methods', right: 'secret police, terror, camps', at: 2 },
        { left: 'Economy', right: 'USSR: state owns all · fascists: private business under the state', at: 3 },
        { left: 'Enemies', right: 'Nazis: by race · Stalin: by class', at: 4 },
      ] },
    },
    {
      ch: 10, say: 'Your turn! Explain one reason fascism gained support in Germany after World War One. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE reason fascism gained support in Germany after World War I.', hint: ['Name a cause', 'Give a specific example', 'Connect it to Nazi votes'] },
    },
    {
      ch: 10, say: 'Here is a strong answer. [[1]]The Depression threw six million Germans out of work. [[2]]Hitler promised jobs, and blamed the Treaty of Versailles and the Jews. [[3]]So the Nazi vote rose from under three percent in nineteen twenty-eight to thirty-seven percent in nineteen thirty-two.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Depression: 6 million jobless', at: 1 }, { text: 'Hitler promises jobs, blames others', at: 2 }, { text: 'Nazi vote: 2.6% → 37%', at: 3 }] },
    },
    {
      ch: 11, say: 'The whole chapter on one line. [[1]]The Bolsheviks seize power, nineteen seventeen. [[2]]Lenin’s New Economic Policy, nineteen twenty-one. [[3]]The March on Rome, nineteen twenty-two. [[4]]Stalin’s first Five-Year Plan, nineteen twenty-eight. [[5]]The crash, nineteen twenty-nine. [[6]]Hitler becomes chancellor, nineteen thirty-three. [[7]]And Kristallnacht, nineteen thirty-eight.',
      view: { kind: 'timeline', range: [1914, 1942], ticks: [1915, 1920, 1925, 1930, 1935, 1940], events: [
        { year: 1917, date: '1917', label: 'Bolsheviks', at: 1, color: '#B5482A' }, { year: 1921, date: '1921', label: 'NEP', at: 2, color: '#B5482A' },
        { year: 1922, date: '1922', label: 'March on Rome', at: 3, color: '#2F4A7A' }, { year: 1928, date: '1928', label: 'Five-Year Plan', at: 4, color: '#B5482A' },
        { year: 1929, date: '1929', label: 'Crash', at: 5, color: '#4E7A55' }, { year: 1933, date: '1933', label: 'Hitler chancellor', at: 6, color: '#2F4A7A' },
        { year: 1938, date: '1938', label: 'Kristallnacht', at: 7, color: '#2F4A7A' },
      ] },
    },
    {
      ch: 11, say: 'Recap. [[1]]World War One shattered faith in progress. [[2]]The crash of nineteen twenty-nine became a global depression, and governments began spending to fight it. [[3]]Stalin industrialized the Soviet Union by force, through five-year plans, famine and terror. [[4]]And fascists took power in Italy and Germany, where the Nazis built a racial state. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'The war shatters faith in progress.', at: 1 },
        { text: 'The crash becomes a global depression.', at: 2 },
        { text: 'Stalin: five-year plans, famine, terror.', at: 3 },
        { text: 'Fascism in Italy; a racial state in Germany.', at: 4 },
      ] },
    },
  ],
}
