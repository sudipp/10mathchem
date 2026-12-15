// History · Chapter 33 video: The Great War, the world in upheaval. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 33). Maps come from the history site (src/geo).
export default {
  id: '01-great-war',
  tag: 'WORLD HISTORY · CHAPTER 33 · THE GREAT WAR',
  chapters: ['Causes', 'Sarajevo', 'The fronts', 'Total war', 'World war', '1917', 'The peace', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 33 } },
  scenes: [
    {
      ch: 0, say: 'How did one murder in Sarajevo start a war that killed fifteen million people? Why did the fighting freeze in the trenches? And how did the war, and the peace that followed, remake the map of the world? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 33 · 1914 – 1923 CE', title: 'The Great War:', em: 'the world in upheaval', sub: 'Causes, total war and a troubled peace' },
    },
    {
      ch: 0, say: 'Historians sum up the long causes of the war in one word: MAIN. [[1]]Militarism: generals plan for war, and Britain and Germany race to build giant battleships. [[2]]Alliances: Europe splits into two armed camps. [[3]]Imperialism: rival empires compete for colonies and trade. [[4]]And nationalism: peoples like the South Slavs inside Austria-Hungary want states of their own.',
      view: { kind: 'cards', title: 'The long causes: MAIN', cards: [
        { head: 'Militarism', text: 'war plans; the dreadnought race', at: 1 },
        { head: 'Alliances', text: 'two armed camps', at: 2 },
        { head: 'Imperialism', text: 'rival empires, Britain vs Germany', at: 3 },
        { head: 'Nationalism', text: 'South Slavs want their own state', at: 4, dark: true },
      ] },
    },
    {
      ch: 0, say: 'By nineteen fourteen, Europe is split in two. [[1]]On one side, the Triple Entente: France, Britain and Russia. [[2]]On the other, the Central Powers: Germany and Austria-Hungary, later joined by the Ottoman Empire and Bulgaria. [[3]]Italy starts out on Germany’s side, but switches to the Allies in nineteen fifteen. [[4]]Now one spark could set off a chain reaction.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 0, citiesAt: 0, routesAt: [4, 4, 4, 4], tagsAt: 1, side: [{ text: 'Entente: France, Britain, Russia', at: 1, strong: true }, { text: 'Central Powers: Germany, Austria-Hungary', at: 2 }, { text: 'Italy switches sides, 1915', at: 3 }, { text: 'A chain reaction', at: 4 }] },
    },
    {
      ch: 1, say: 'On June twenty-eighth, nineteen fourteen, Archduke Francis Ferdinand, heir to the throne of Austria-Hungary, visits Sarajevo. [[1]]Seven young conspirators wait along his route, and a bomb misses. [[2]]Then his driver takes a wrong turn, and Gavrilo Princip, a nineteen-year-old Bosnian Serb, shoots the archduke and his wife. [[3]]Princip wanted Bosnia joined to Serbia.',
      view: { kind: 'cards', title: 'Sarajevo, June 28, 1914', cards: [
        { head: 'The plot', text: 'seven conspirators; a bomb misses', at: 1 },
        { head: 'The shots', text: 'Princip kills the archduke and his wife', at: 2 },
        { head: 'The motive', text: 'Bosnia for the South Slavs', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Then the alliances drag everyone in. [[1]]July twenty-eighth: Austria-Hungary declares war on Serbia. [[2]]Russia mobilizes to defend Serbia. [[3]]Germany, Austria’s ally, declares war on Russia and on France. [[4]]August fourth: Germany invades neutral Belgium, and Britain declares war. In six weeks, a murder has become a European war.',
      view: { kind: 'chain', title: 'Six weeks to war', items: [
        { text: 'Austria-Hungary attacks Serbia', at: 1 }, { text: 'Russia mobilizes', at: 2 },
        { text: 'Germany declares war on Russia and France', at: 3 }, { text: 'Belgium invaded; Britain enters', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'Germany’s Schlieffen Plan sends its armies through Belgium to knock out France fast. [[1]]But in September nineteen fourteen, the French and British stop them at the Marne. [[2]]Both sides dig in, and a line of trenches runs from the English Channel to Switzerland. [[3]]For three years, it barely moves.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, routesAt: [0, 0, 0, 2], tagsAt: 3, side: [{ text: 'Schlieffen Plan: through Belgium', at: 0 }, { text: 'Stopped at the Marne, 1914', at: 1, strong: true }, { text: 'Trenches: Channel to Switzerland', at: 2 }, { text: 'Three years of stalemate', at: 3 }] },
    },
    {
      ch: 2, say: 'Why can’t anyone break through? [[1]]Machine guns and barbed wire cut down soldiers who leave the trenches. [[2]]Poison gas, first used on a large scale by Germany in nineteen fifteen, chokes and blinds. [[3]]Tanks and airplanes are new, but too few and too unreliable to win. [[4]]At Verdun and the Somme in nineteen sixteen, hundreds of thousands die for a few miles of mud.',
      view: { kind: 'cards', title: 'A war of attrition', cards: [
        { head: 'Defense wins', text: 'machine guns and barbed wire', at: 1 },
        { head: 'Poison gas', text: 'from 1915', at: 2 },
        { head: 'New machines', text: 'tanks, planes, U-boats', at: 3 },
        { head: 'Verdun and the Somme', text: 'huge losses, little ground', at: 4, dark: true },
      ] },
    },
    {
      ch: 2, say: 'In the east, the front moves much more. [[1]]Germany crushes a Russian army at Tannenberg, and drives Russia out of Poland. [[2]]Russia’s Brusilov offensive in nineteen sixteen nearly breaks Austria-Hungary. [[3]]And in the south, Italy fights Austria in the Alps, while Serbia is overrun.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [1, 2, 3, 3], tagsAt: 1, side: [{ text: 'Tannenberg, 1914', at: 1 }, { text: 'Brusilov offensive, 1916', at: 2, strong: true }, { text: 'Italian and Balkan fronts', at: 3 }] },
    },
    {
      ch: 3, say: 'This is total war: a war of whole societies. [[1]]Governments take control of their economies. They ration food and tell factories what to make. [[2]]With the men at the front, women take over jobs in factories and offices, including dangerous work with explosives. [[3]]And propaganda posters show the enemy as monsters, to keep the public behind the war.',
      view: { kind: 'cards', title: 'Total war on the home front', cards: [
        { head: 'Economy', text: 'rationing, state control of factories', at: 1 },
        { head: 'Women', text: 'munitions plants and offices', at: 2 },
        { head: 'Propaganda', text: 'the enemy as a monster', at: 3, dark: true },
      ] },
    },
    {
      ch: 4, say: 'It is also a world war, because the powers are empires. [[1]]Over a million Indian soldiers serve overseas, and Africans and Canadians fight in France. [[2]]Australians and New Zealanders fight at Gallipoli. [[3]]The Allies seize Germany’s colonies in Africa and the Pacific. [[4]]And Japan grabs Germany’s base in China, then presses China with the Twenty-One Demands.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 3, citiesAt: 0, routesAt: [1, 1, 2, 1, 1], tagsAt: 4, side: [{ text: 'Indian, African, Canadian troops', at: 1 }, { text: 'ANZACs at Gallipoli', at: 2 }, { text: 'German colonies seized', at: 3, strong: true }, { text: 'Japan expands in China', at: 4 }] },
    },
    {
      ch: 4, say: 'The Ottoman Empire joins the Central Powers. [[1]]Turkish troops hold Gallipoli, and the Allies pull out in nineteen sixteen. [[2]]In nineteen fifteen, the government deports and massacres its Armenian subjects: the Armenian genocide. [[3]]And Britain backs an Arab Revolt, led by Sharif Hussein of Mecca, while British and Indian armies push into Mesopotamia and Palestine.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [1, 3, 3, 3, 2, 1], tagsAt: 2, side: [{ text: 'Gallipoli held, 1915–16', at: 1 }, { text: 'Armenian genocide, 1915–16', at: 2, strong: true }, { text: 'Arab Revolt, 1916', at: 3 }] },
    },
    {
      ch: 5, say: 'Nineteen seventeen is the turning point. [[1]]In March, hungry crowds and mutinous soldiers bring down the tsar of Russia. [[2]]Germany lets Lenin travel home from Switzerland, and in November his Bolsheviks seize power. [[3]]In March nineteen eighteen, at Brest-Litovsk, they give up Poland, the Baltic lands, Finland and Ukraine to make peace.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 3, citiesAt: 0, routesAt: [2], tagsAt: 1, side: [{ text: 'March 1917: the tsar falls', at: 1 }, { text: 'November 1917: Bolsheviks seize power', at: 2, strong: true }, { text: 'Brest-Litovsk, March 1918', at: 3 }] },
    },
    {
      ch: 5, say: 'Meanwhile, German U-boats are sinking ships around Britain. [[1]]In nineteen fifteen they sink the Lusitania, killing a hundred and twenty-eight Americans. [[2]]In January nineteen seventeen, Germany secretly offers Mexico Texas, New Mexico and Arizona, if it will fight the United States. [[3]]In April, the United States declares war, and two million American soldiers reach France.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 2, citiesAt: 0, routesAt: [2, 3], tagsAt: 1, side: [{ text: 'U-boats sink the Lusitania, 1915', at: 1 }, { text: 'Zimmermann telegram, 1917', at: 2 }, { text: 'U.S. declares war, April 1917', at: 3, strong: true }] },
    },
    {
      ch: 6, say: 'Exhausted, the Central Powers give up one by one. [[1]]An armistice ends the fighting on November eleventh, nineteen eighteen. [[2]]In Paris, the winners write the peace without the losers. [[3]]The Treaty of Versailles makes Germany accept the blame for the war, [[4]]pay reparations, and give up land, all its colonies and most of its army.',
      view: { kind: 'chain', title: 'From armistice to Versailles', items: [
        { text: 'Armistice, Nov. 11, 1918', at: 1 }, { text: 'Paris: no losers at the table', at: 2 },
        { text: 'Article 231: war guilt', at: 3 }, { text: 'Reparations, lost land and colonies', at: 4 },
      ] },
    },
    {
      ch: 6, say: 'The map of Europe is redrawn. [[1]]Austria-Hungary breaks into Austria, Hungary, Czechoslovakia and Yugoslavia. [[2]]Poland is reborn, and Finland, Estonia, Latvia and Lithuania break away from Russia. [[3]]And Wilson’s League of Nations is founded to keep the peace, but the United States never joins.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 1, citiesAt: 3, tagsAt: 2, side: [{ text: 'Austria-Hungary breaks apart', at: 1 }, { text: 'Nine new states', at: 2, strong: true }, { text: 'League of Nations, without the U.S.', at: 3 }] },
    },
    {
      ch: 6, say: 'The Ottoman Empire is carved up. [[1]]Its Arab lands become mandates: Syria and Lebanon go to France, and Iraq, Palestine and Transjordan to Britain. [[2]]Arab leaders who fought the Ottomans feel betrayed. [[3]]And in Anatolia, Mustafa Kemal builds a secular Republic of Turkey, recognized in nineteen twenty-three.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 1, citiesAt: 0, tagsAt: 2, side: [{ text: 'Mandates for Britain and France', at: 1, strong: true }, { text: 'Arab hopes betrayed', at: 2 }, { text: 'Republic of Turkey, 1923', at: 3 }] },
    },
    {
      ch: 7, say: 'Exam tip: AP loves to ask how much the war really changed. [[1]]Change: four empires collapse, [[2]]and nine new states appear in Europe. [[3]]Continuity: Britain and France keep their empires, and even add the mandates, [[4]]and colonized peoples are still denied self-determination.',
      view: { kind: 'table', title: 'How much did the war change?', rows: [
        { left: 'Change', right: 'four empires collapse', at: 1 },
        { left: 'Change', right: 'nine new states in Europe', at: 2 },
        { left: 'Continuity', right: 'British and French empires grow', at: 3 },
        { left: 'Continuity', right: 'no self-determination for colonies', at: 4 },
      ] },
    },
    {
      ch: 8, say: 'Your turn! Explain one way World War One was a total war. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE way World War I was a total war.', hint: ['Name a country or group', 'Say what changed at home', 'Explain why'] },
    },
    {
      ch: 8, say: 'Here is a strong answer. [[1]]Industrial war used up shells and food faster than anyone expected. [[2]]So governments took control of their economies, rationing food and telling factories what to make. [[3]]And with the men at the front, British women went to work in munitions factories.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'War uses up shells and food', at: 1 }, { text: 'Governments run the economy', at: 2 }, { text: 'Women work in munitions plants', at: 3 }] },
    },
    {
      ch: 9, say: 'The whole chapter on one line. [[1]]Sarajevo, nineteen fourteen. [[2]]Verdun and the Somme, nineteen sixteen. [[3]]Russia’s revolutions and America’s entry, nineteen seventeen. [[4]]The armistice, nineteen eighteen. [[5]]The Treaty of Versailles, nineteen nineteen. [[6]]And the Republic of Turkey, nineteen twenty-three.',
      view: { kind: 'timeline', range: [1913, 1924], ticks: [1915, 1920], events: [
        { year: 1914, date: '1914', label: 'Sarajevo', at: 1, color: '#B5482A' }, { year: 1916, date: '1916', label: 'Verdun, Somme', at: 2, color: '#7A3B22' },
        { year: 1917, date: '1917', label: 'Russia out, U.S. in', at: 3, color: '#2F4A7A' }, { year: 1918, date: '1918', label: 'Armistice', at: 4, color: '#4E7A55' },
        { year: 1919, date: '1919', label: 'Versailles', at: 5, color: '#2F4A7A' }, { year: 1923, date: '1923', label: 'Republic of Turkey', at: 6, color: '#B5482A' },
      ] },
    },
    {
      ch: 9, say: 'Recap. [[1]]Militarism, alliances, imperialism and nationalism turned a murder in Sarajevo into a world war. [[2]]Machine guns and trenches made the Western Front a deadly stalemate. [[3]]Total war mobilized whole societies and whole empires, and in nineteen seventeen Russia dropped out as America came in. [[4]]The peace broke up four empires, created new states and mandates, and left tensions that led to another war. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'MAIN causes turn Sarajevo into a world war.', at: 1 },
        { text: 'Trenches and machine guns: a stalemate.', at: 2 },
        { text: 'Total war; 1917: Russia out, U.S. in.', at: 3 },
        { text: 'Four empires fall; new states and mandates.', at: 4 },
      ] },
    },
  ],
}
