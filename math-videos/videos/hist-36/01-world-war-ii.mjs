// History · Chapter 36 video: World War II and the Cold War. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 36). Maps come from the history site (src/geo).
export default {
  id: '01-world-war-ii',
  tag: 'WORLD HISTORY · CHAPTER 36 · WORLD WAR II AND THE COLD WAR',
  chapters: ['Japan in China', 'Road to war', 'Blitzkrieg', 'Pacific War', 'Allied victory', 'The Holocaust', 'Total war', 'Cold War Europe', 'Cold War Asia', 'Cuba & détente', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 36 } },
  scenes: [
    {
      ch: 0, say: 'How did a war that began in Manchuria become a world war that killed sixty million people? Why did the Allies win? And how did the winners become enemies in a Cold War? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 36 · 1931 – 1972 CE', title: 'World War II and', em: 'the Cold War', sub: 'Aggression, total war, genocide and a divided world' },
    },
    {
      ch: 0, say: 'For China, the war begins in nineteen thirty-one. [[1]]Japan seizes Manchuria and makes it a puppet state. [[2]]In nineteen thirty-seven Japan invades China, taking Beijing, Shanghai and Nanjing. [[3]]At Nanjing, Japanese soldiers massacre prisoners and civilians. [[4]]But China fights on, and ties down half of Japan’s army.',
      view: { kind: 'histmap', layout: 'map', step: 0, landsAt: 1, citiesAt: 0, routesAt: [2, 2, 4], tagsAt: 3, side: [{ text: 'Manchukuo, 1932', at: 1 }, { text: 'Invasion of China, 1937', at: 2, strong: true }, { text: 'Nanjing massacre', at: 3 }, { text: 'China resists', at: 4 }] },
    },
    {
      ch: 1, say: 'In Europe, the fascist powers want to undo the peace of World War One. [[1]]Italy invades Ethiopia in nineteen thirty-five. [[2]]Hitler rearms, and in nineteen thirty-eight he annexes Austria. [[3]]At Munich, Britain and France hand him the Sudetenland. [[4]]And in August nineteen thirty-nine, he signs a pact with Stalin.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, routesAt: [1, 2, 2, 1], tagsAt: 3, side: [{ text: 'Italy invades Ethiopia, 1935', at: 1 }, { text: 'Rhineland, Austria', at: 2 }, { text: 'Munich, 1938', at: 3, strong: true }, { text: 'Nazi-Soviet Pact, 1939', at: 4 }] },
    },
    {
      ch: 1, say: 'Why doesn’t anyone stop Hitler? [[1]]Britain and France dread another world war. [[2]]So they give in to his demands. This is appeasement. [[3]]But each success makes Hitler bolder, [[4]]and on September first, nineteen thirty-nine, he invades Poland.',
      view: { kind: 'chain', title: 'Why appeasement failed', items: [
        { text: 'Britain and France fear another war', at: 1 }, { text: 'They give in: Munich, 1938', at: 2 },
        { text: 'Hitler grows bolder', at: 3 }, { text: 'Poland invaded, Sept 1, 1939', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'Germany fights a new kind of war: blitzkrieg, or lightning war. [[1]]Bombers strike, tanks race through, and Poland falls in a month. [[2]]In nineteen forty, France falls. [[3]]But Britain’s air force wins the Battle of Britain. [[4]]So in June nineteen forty-one, Hitler invades the Soviet Union.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 2, citiesAt: 0, routesAt: [1, 2, 4, 4, 4], tagsAt: 3, side: [{ text: 'Poland, 1939', at: 1 }, { text: 'France falls, 1940', at: 2 }, { text: 'Battle of Britain', at: 3 }, { text: 'Barbarossa, 1941', at: 4, strong: true }] },
    },
    {
      ch: 2, say: 'Hitler wants living space in the east. [[1]]His armies reach Moscow, but winter and long supply lines stop them. [[2]]In nineteen forty-two they drive toward Stalingrad. [[3]]There the Red Army traps a whole German army, which surrenders in February nineteen forty-three. It’s the turning point in Europe.',
      view: { kind: 'cards', title: 'The Eastern Front, 1941–1943', cards: [
        { head: 'Moscow, 1941', text: 'stopped by winter and supply lines', at: 1 },
        { head: 'Drive south, 1942', text: 'toward oil and Stalingrad', at: 2 },
        { head: 'Stalingrad', text: 'a German army surrenders, Feb 1943', at: 3, dark: true },
      ] },
    },
    {
      ch: 3, say: 'Meanwhile, the United States cuts off oil to Japan. [[1]]So on December seventh, nineteen forty-one, Japan strikes Pearl Harbor, and America enters the war. [[2]]Japan conquers Southeast Asia. [[3]]But at Midway in June nineteen forty-two, American planes sink four Japanese carriers.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 2, citiesAt: 0, routesAt: [1, 3, 3, 3], tagsAt: 3, side: [{ text: 'U.S. oil embargo', at: 0 }, { text: 'Pearl Harbor, Dec 7, 1941', at: 1, strong: true }, { text: 'Co-Prosperity Sphere', at: 2 }, { text: 'Midway, June 1942', at: 3 }] },
    },
    {
      ch: 4, say: 'From Stalingrad, the Red Army pushes west. [[1]]British and American troops win in North Africa and invade Italy. [[2]]On D-Day, June sixth, nineteen forty-four, the Allies land in France. [[3]]Bombers pound German cities. [[4]]Hitler kills himself, and on May eighth, nineteen forty-five, Germany surrenders.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 0, routesAt: [1, 1, 1, 2, 0], tagsAt: 3, side: [{ text: 'Red Army moves west', at: 0 }, { text: 'North Africa, Italy', at: 1 }, { text: 'D-Day, June 6, 1944', at: 2, strong: true }, { text: 'Germany surrenders, May 8, 1945', at: 4 }] },
    },
    {
      ch: 4, say: 'In the Pacific, the Americans hop from island to island toward Japan. [[1]]Kamikaze pilots crash their planes into American ships. [[2]]Firebombs burn Tokyo. [[3]]In August nineteen forty-five, atomic bombs destroy Hiroshima and Nagasaki, [[4]]and Japan surrenders.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [0, 0, 0, 3], tagsAt: 1, side: [{ text: 'Island hopping', at: 0 }, { text: 'Kamikazes: Okinawa', at: 1 }, { text: 'Tokyo firebombed', at: 2 }, { text: 'Hiroshima, Nagasaki', at: 3, strong: true }, { text: 'Japan surrenders, 1945', at: 4 }] },
    },
    {
      ch: 5, say: 'The war also hid the worst crime in history: the Holocaust. [[1]]The Nazis stripped Jews of their rights. [[2]]In the Soviet Union, mobile killing squads shot Jewish men, women and children. [[3]]From nineteen forty-two, trains carried Jews from across Europe to six death camps in occupied Poland. [[4]]About six million Jews were murdered, along with Roma, disabled people and others.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 3, routesAt: [3, 3, 3, 2], tagsAt: 3, side: [{ text: 'Rights taken away, 1933–38', at: 1 }, { text: 'Killing squads, 1941', at: 2 }, { text: 'Death camps, 1942–45', at: 3 }, { text: 'About 6 million Jews murdered', at: 4, strong: true }] },
    },
    {
      ch: 6, say: 'This was total war, and it reached everyone. [[1]]Under occupation, some people collaborate, while others resist. [[2]]Women take over factory jobs, and Soviet and Chinese women fight in combat. [[3]]And Japan’s army forces tens of thousands of women, most of them Korean, into sexual slavery as so-called comfort women.',
      view: { kind: 'cards', title: 'Total war', cards: [
        { head: 'Occupation', text: 'collaboration or resistance', at: 1 },
        { head: 'Women', text: 'factories, resistance, Soviet and Chinese combat units', at: 2 },
        { head: '“Comfort women”', text: 'forced into sexual slavery by Japan’s army', at: 3, dark: true },
      ] },
    },
    {
      ch: 7, say: 'After the war, the winners fall out. [[1]]Stalin installs communist governments in eastern Europe. [[2]]The United States answers with containment: the Truman Doctrine and the Marshall Plan. [[3]]When Stalin blockades West Berlin, Western planes fly in supplies. [[4]]Europe splits into NATO and the Warsaw Pact, and in nineteen sixty-one the Berlin Wall goes up.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 4, citiesAt: 0, routesAt: [1, 3, 3], tagsAt: 2, side: [{ text: 'Communists take eastern Europe', at: 1 }, { text: 'Containment, 1947', at: 2, strong: true }, { text: 'Berlin Airlift, 1948–49', at: 3 }, { text: 'NATO vs Warsaw Pact', at: 4 }, { text: 'Berlin Wall, 1961', at: 4 }] },
    },
    {
      ch: 8, say: 'In Asia, the Cold War turns hot. [[1]]In nineteen forty-nine, Mao’s Communists win China’s civil war. [[2]]In nineteen fifty, North Korea invades the South. [[3]]American-led United Nations forces push north, [[4]]until China sends in its army. The war ends in nineteen fifty-three, near the thirty-eighth parallel.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 1, citiesAt: 0, routesAt: [1, 2, 3, 3, 4, 4], tagsAt: 1, side: [{ text: 'China: Mao wins, 1949', at: 1, strong: true }, { text: 'North invades, 1950', at: 2 }, { text: 'Inchon landing', at: 3 }, { text: 'China enters; ceasefire, 1953', at: 4 }] },
    },
    {
      ch: 9, say: 'The rivalry spreads worldwide. [[1]]Soviet tanks crush Hungary in nineteen fifty-six and Czechoslovakia in nineteen sixty-eight. [[2]]Cuba’s Fidel Castro sides with the Soviets, and an American-backed invasion at the Bay of Pigs fails. [[3]]In nineteen sixty-two, Soviet missiles in Cuba bring the world to the edge of nuclear war. [[4]]And China splits from the Soviet Union.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 0, citiesAt: 0, routesAt: [3], tagsAt: 1, side: [{ text: 'Hungary 1956, Prague 1968', at: 1 }, { text: 'Bay of Pigs, 1961', at: 2 }, { text: 'Cuban missile crisis, 1962', at: 3, strong: true }, { text: 'Sino-Soviet split', at: 4 }] },
    },
    {
      ch: 9, say: 'President Kennedy orders a naval quarantine of Cuba. [[1]]After thirteen tense days, the Soviets remove their missiles, [[2]]and the United States promises not to invade Cuba. [[3]]Both sides set up a hotline, [[4]]and by nineteen seventy-two, détente brings arms limits and Nixon’s visit to China.',
      view: { kind: 'chain', title: 'From crisis to détente', items: [
        { text: 'Soviets remove the missiles', at: 1 }, { text: 'U.S. promises not to invade Cuba', at: 2 },
        { text: 'A hotline, 1963', at: 3 }, { text: 'Détente: SALT, Nixon in China, 1972', at: 4 },
      ] },
    },
    {
      ch: 10, say: 'Exam tip: when AP asks why the Allies won, don’t just list battles. [[1]]Give a cause: more people and far more industry. [[2]]Name the turning point in Europe, Stalingrad, [[3]]and in the Pacific, Midway. [[4]]And remember that the Soviet Union did most of the fighting against Germany.',
      view: { kind: 'table', title: 'Why the Allies won', rows: [
        { left: 'Cause', right: 'more people, far more industry', at: 1 },
        { left: 'Europe', right: 'Stalingrad, 1942–43', at: 2 },
        { left: 'Pacific', right: 'Midway, 1942', at: 3 },
        { left: 'Key fact', right: 'most German losses on the Eastern Front', at: 4 },
      ] },
    },
    {
      ch: 11, say: 'Your turn! Explain one reason the United States adopted a policy of containment after World War Two. Use a specific example.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE reason the United States adopted the policy of containment after 1945.', hint: ['Name an event in Europe', 'Say what the U.S. feared', 'Name a U.S. policy'] },
    },
    {
      ch: 11, say: 'Here is a strong answer. [[1]]After the war, Soviet-backed communists took power across eastern Europe. [[2]]American leaders feared communism would spread to poor, war-torn countries like Greece. [[3]]So in nineteen forty-seven the Truman Doctrine sent aid to Greece and Turkey, and the Marshall Plan rebuilt western Europe.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Communists take eastern Europe', at: 1 }, { text: 'U.S. fears communism will spread', at: 2 }, { text: 'Truman Doctrine and Marshall Plan, 1947', at: 3 }] },
    },
    {
      ch: 12, say: 'The whole chapter on one line. [[1]]Manchuria, nineteen thirty-one. [[2]]Munich, nineteen thirty-eight. [[3]]Poland, nineteen thirty-nine. [[4]]Pearl Harbor, nineteen forty-one. [[5]]Victory, nineteen forty-five. [[6]]NATO and Communist China, nineteen forty-nine. [[7]]Korea, nineteen fifty. [[8]]And Cuba, nineteen sixty-two.',
      view: { kind: 'timeline', range: [1926, 1968], ticks: [1935, 1955], events: [
        { year: 1931, date: '1931', label: 'Manchuria', at: 1, color: '#6E5A8F' }, { year: 1938, date: '1938', label: 'Munich', at: 2, color: '#2F4A7A' },
        { year: 1939, date: '1939', label: 'Poland', at: 3, color: '#B5482A' }, { year: 1941, date: '1941', label: 'Pearl Harbor', at: 4, color: '#B5482A' },
        { year: 1945, date: '1945', label: 'Victory', at: 5, color: '#4E7A55' }, { year: 1949, date: '1949', label: 'NATO; PRC', at: 6, color: '#2F4A7A' },
        { year: 1950, date: '1950', label: 'Korean War', at: 7, color: '#B5482A' }, { year: 1962, date: '1962', label: 'Cuba crisis', at: 8, color: '#B5482A' },
      ] },
    },
    {
      ch: 12, say: 'Recap. [[1]]Aggression by Japan, Italy and Germany, met by appeasement, led to a second world war. [[2]]The Allies won with more people and more industry, turning the tide at Stalingrad and Midway. [[3]]Civilians suffered as never before, above all in the Holocaust. [[4]]Then the United States and the Soviet Union split the world into Cold War blocs. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Aggression and appeasement lead to war.', at: 1 },
        { text: 'People and industry win it: Stalingrad, Midway.', at: 2 },
        { text: 'Total war on civilians; the Holocaust.', at: 3 },
        { text: 'Cold War blocs: containment, Korea, Cuba.', at: 4 },
      ] },
    },
  ],
}
