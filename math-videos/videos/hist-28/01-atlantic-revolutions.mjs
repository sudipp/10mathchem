// History · Chapter 28 video: Revolutions and national states in the Atlantic world. Follows the class chapter notes
// (Bentley & Ziegler, Traditions & Encounters 5e, ch. 28). Maps come from the history site (src/geo).
export default {
  id: '01-atlantic-revolutions',
  tag: 'WORLD HISTORY · CHAPTER 28 · ATLANTIC REVOLUTIONS',
  chapters: ['Enlightenment', 'America', 'France', 'Napoleon', 'Haiti', 'Latin America', 'Reform', 'Vienna', 'Nationalism', 'Exam tip', 'Your turn', 'Recap'],
  layouts: { map: { type: 'histmap', chapter: 28 } },
  scenes: [
    {
      ch: 0, say: 'Why did revolutions sweep around the Atlantic after seventeen seventy-five? Why did some change everything, and others very little? And how did a new idea, the nation, redraw the map of Europe? Let’s find out.',
      view: { kind: 'title', kicker: 'CHAPTER 28 · 1750 – 1900 CE', title: 'Revolutions and', em: 'national states', sub: 'The Atlantic world and Europe' },
    },
    {
      ch: 0, say: 'For centuries, kings said their power came from God. [[1]]Then John Locke argued that government rests on the consent of the governed. [[2]]Voltaire attacked the power of the church. [[3]]And Rousseau said the whole people is sovereign. That idea, popular sovereignty, drives every revolution in this chapter.',
      view: { kind: 'cards', title: 'Enlightenment ideas about power', cards: [
        { head: 'Locke, 1690', text: 'consent of the governed; natural rights', at: 1 },
        { head: 'Voltaire', text: 'attacks church power and intolerance', at: 2 },
        { head: 'Rousseau, 1762', text: 'the people are sovereign', at: 3, dark: true },
      ] },
    },
    {
      ch: 1, say: 'Start in North America. [[1]]Britain wins the Seven Years’ War, but it is deep in debt. [[2]]So Parliament taxes the colonies. [[3]]Colonists protest: no taxation without representation! [[4]]And on July fourth, seventeen seventy-six, they declare independence, in words borrowed from Locke.',
      view: { kind: 'chain', title: 'Why the colonies rebelled', items: [
        { text: 'Seven Years’ War debt', at: 1 }, { text: 'Parliament taxes the colonies', at: 2 },
        { text: '“No taxation without representation”', at: 3 }, { text: 'Declaration of Independence, 1776', at: 4 },
      ] },
    },
    {
      ch: 1, say: 'Britain has the stronger army and navy. [[1]]But the colonists fight at home, led by George Washington. [[2]]After an American victory at Saratoga, France joins the war. [[3]]In seventeen eighty-one, American and French forces trap a British army at Yorktown, and Britain gives up.',
      view: { kind: 'histmap', layout: 'map', step: 1, landsAt: 0, citiesAt: 0, routesAt: [3, 3], tagsAt: 1, side: [{ text: 'Washington leads', at: 1 }, { text: 'Saratoga: France joins', at: 2 }, { text: 'Yorktown, 1781', at: 3, strong: true }] },
    },
    {
      ch: 2, say: 'France helped the Americans, and went bankrupt. [[1]]Its society has three estates: the clergy, about a hundred thousand people. [[2]]The nobles, about four hundred thousand. [[3]]And everyone else, about twenty-four million. [[4]]But each estate gets one vote, so the privileged few outvote the many.',
      view: { kind: 'table', title: 'The three estates of France', rows: [
        { left: 'First Estate', right: 'clergy · about 100,000', at: 1 },
        { left: 'Second Estate', right: 'nobles · about 400,000', at: 2 },
        { left: 'Third Estate', right: 'everyone else · about 24 million', at: 3 },
        { left: 'Voting', right: 'one vote per estate', at: 4 },
      ] },
    },
    {
      ch: 2, say: 'In seventeen eighty-nine the king calls the Estates General. [[1]]The Third Estate breaks away as the National Assembly, and a Paris crowd storms the Bastille. [[2]]The Assembly declares the Rights of Man: men are born free and equal. [[3]]Then Austria and Prussia invade, France becomes a republic, and the king is guillotined.',
      view: { kind: 'histmap', layout: 'map', step: 2, landsAt: 0, citiesAt: 0, routesAt: [3, 3], tagsAt: 1, side: [{ text: 'National Assembly; Bastille', at: 1 }, { text: 'Rights of Man, Aug. 1789', at: 2, strong: true }, { text: 'War; republic; king executed', at: 3 }] },
    },
    {
      ch: 3, say: 'Now the revolution turns radical. [[1]]Robespierre runs the Reign of Terror, and thousands are guillotined. [[2]]Then Robespierre himself is executed, and a weak Directory takes over. [[3]]In seventeen ninety-nine, General Napoleon Bonaparte seizes power. [[4]]His code of laws gives men legal equality, but he rules as a dictator.',
      view: { kind: 'chain', title: 'From terror to emperor', items: [
        { text: 'Reign of Terror, 1793–1794', at: 1 }, { text: 'The Directory, 1795–1799', at: 2 },
        { text: 'Napoleon seizes power, 1799', at: 3 }, { text: 'Napoleonic Code, 1804', at: 4 },
      ] },
    },
    {
      ch: 3, say: 'By eighteen twelve, Napoleon controls most of Europe, [[1]]and Austria and Prussia are forced to be his allies. [[2]]Then he invades Russia. He reaches Moscow, but the Russian winter destroys his army. [[3]]He is exiled to Elba, escapes, and is finally beaten at Waterloo in eighteen fifteen.',
      view: { kind: 'histmap', layout: 'map', step: 3, landsAt: 0, citiesAt: 0, routesAt: [2, 2, 3, 3], tagsAt: 3, side: [{ text: 'Empire and forced allies', at: 1 }, { text: 'Russia, 1812: disaster', at: 2, strong: true }, { text: 'Elba; Waterloo, 1815', at: 3 }] },
    },
    {
      ch: 4, say: 'Saint-Domingue is France’s richest colony: forty thousand whites, twenty-eight thousand free people of color, and half a million slaves. [[1]]In seventeen ninety-one, after the news from France, the enslaved rise up. [[2]]Toussaint Louverture builds an army of twenty thousand. [[3]]Napoleon’s army captures him, but it is beaten, and in eighteen oh four Haiti declares independence.',
      view: { kind: 'histmap', layout: 'map', step: 4, landsAt: 0, citiesAt: 0, routesAt: [3, 2], tagsAt: 1, side: [{ text: '500,000 enslaved', at: 0 }, { text: 'Slave revolt, 1791', at: 1 }, { text: 'Toussaint’s army of 20,000', at: 2 }, { text: 'Haiti independent, 1804', at: 3, strong: true }] },
    },
    {
      ch: 5, say: 'In Spanish America, rich creoles, born in America, resent the officials sent from Spain. When Napoleon topples the Spanish king, they act. [[1]]Mexico is independent by eighteen twenty-one. [[2]]Bolívar and San Martín drive Spain out of South America. [[3]]And Brazil becomes an empire under Pedro the First. But the old social order stays.',
      view: { kind: 'histmap', layout: 'map', step: 5, landsAt: 0, citiesAt: 1, routesAt: [2, 2], tagsAt: 3, side: [{ text: 'Creoles vs peninsulares', at: 0 }, { text: 'Mexico: Hidalgo, 1810', at: 1 }, { text: 'Bolívar and San Martín', at: 2, strong: true }, { text: 'Brazil: Pedro I, 1822', at: 3 }] },
    },
    {
      ch: 6, say: 'The revolutions promise liberty to all men. Who actually gets it? [[1]]Abolitionists like Equiano and Wilberforce attack the slave trade. [[2]]Britain bans it in eighteen oh seven, [[3]]and abolishes slavery in eighteen thirty-three. [[4]]But freed people get freedom without equality.',
      view: { kind: 'chain', title: 'The end of slavery', items: [
        { text: 'Equiano and Wilberforce', at: 1 }, { text: 'Slave trade banned, 1807', at: 2 },
        { text: 'Britain abolishes slavery, 1833', at: 3 }, { text: 'Freedom without equality', at: 4 },
      ] },
    },
    {
      ch: 6, say: 'And women? [[1]]Parisian women march on Versailles to demand bread. [[2]]Olympe de Gouges and Mary Wollstonecraft demand equal rights and education. [[3]]Women win divorce and property rights, but not the vote.',
      view: { kind: 'cards', title: 'Women and the revolutions', cards: [
        { head: 'March on Versailles', text: 'women demand bread, 1789', at: 1 },
        { head: 'De Gouges, Wollstonecraft', text: 'rights and education for women', at: 2 },
        { head: 'Results', text: 'divorce and property, but no vote', at: 3, dark: true },
      ] },
    },
    {
      ch: 7, say: 'After Napoleon, the great powers meet at the Congress of Vienna. [[1]]Austria’s Metternich restores kings and fights nationalism. [[2]]But the Greeks win independence from the Ottomans. [[3]]And in eighteen forty-eight, revolts sweep Europe. They are crushed, but their ideas survive.',
      view: { kind: 'histmap', layout: 'map', step: 6, landsAt: 0, citiesAt: 3, tagsAt: 1, side: [{ text: 'Metternich: kings and balance', at: 1, strong: true }, { text: 'Greece independent, 1830', at: 2 }, { text: 'Revolts of 1848', at: 3 }] },
    },
    {
      ch: 8, say: 'The big idea of the century is nationalism. [[1]]A nation shares a language, customs and history, and nationalists say it needs its own state. [[2]]Herder celebrates each people’s folk culture. [[3]]Mazzini’s Young Italy wants one free Italian nation.',
      view: { kind: 'cards', title: 'Nationalism', cards: [
        { head: 'The nation', text: 'shared language, customs, history', at: 1 },
        { head: 'Cultural: Herder', text: 'folklore and the Volksgeist', at: 2 },
        { head: 'Political: Mazzini', text: 'a united, independent nation', at: 3, dark: true },
      ] },
    },
    {
      ch: 8, say: 'Nationalism builds two new great powers. [[1]]In Italy, Cavour’s Piedmont and Garibaldi’s volunteers unite the peninsula. [[2]]In Germany, Bismarck uses Realpolitik: three short wars. [[3]]And in eighteen seventy-one the German Empire is proclaimed.',
      view: { kind: 'histmap', layout: 'map', step: 7, landsAt: 0, citiesAt: 0, routesAt: [1], tagsAt: 2, side: [{ text: 'Cavour and Garibaldi', at: 1 }, { text: 'Bismarck’s three wars', at: 2 }, { text: 'German Empire, 1871', at: 3, strong: true }] },
    },
    {
      ch: 8, say: 'But nationalism can also exclude. [[1]]Pogroms strike Jewish communities in Russia. [[2]]In France, the Jewish officer Alfred Dreyfus is framed for treason. [[3]]So Theodor Herzl decides that Jews need a state of their own, and founds the Zionist movement.',
      view: { kind: 'histmap', layout: 'map', step: 8, landsAt: 0, citiesAt: 0, routesAt: [1, 3], tagsAt: 2, side: [{ text: 'Pogroms from 1881', at: 1 }, { text: 'Dreyfus Affair, 1894', at: 2 }, { text: 'Herzl: Zionism, 1897', at: 3, strong: true }] },
    },
    {
      ch: 9, say: 'Exam tip: when you compare the Atlantic revolutions, ask how much society changed. [[1]]In America, slavery stayed. [[2]]In France, the old privileges were abolished. [[3]]In Haiti, the enslaved freed themselves. [[4]]In Latin America, creoles took over, but the hierarchy stayed.',
      view: { kind: 'table', title: 'How much did society change?', rows: [
        { left: 'American', right: 'colonial elites lead; slavery stays', at: 1 },
        { left: 'French', right: 'privileges of clergy and nobles abolished', at: 2 },
        { left: 'Haitian', right: 'the enslaved free themselves', at: 3 },
        { left: 'Latin American', right: 'creoles replace peninsulares', at: 4 },
      ] },
    },
    {
      ch: 10, say: 'Your turn! Explain one difference between the Haitian Revolution and the Latin American wars of independence.',
      countdown: 12,
      view: { kind: 'try', text: 'Explain ONE difference between the Haitian Revolution and the Latin American wars of independence.', hint: ['Who led each one?', 'Who gained freedom?', 'What stayed the same?'] },
    },
    {
      ch: 10, say: 'Here is a strong answer. [[1]]In Haiti, enslaved Africans led the revolution. [[2]]They abolished slavery and overturned the whole social order. [[3]]In Latin America, creole elites led, and they kept the old hierarchy, including slavery in Brazil.',
      view: { kind: 'chain', title: 'A full-credit answer', items: [{ text: 'Haiti: the enslaved lead', at: 1 }, { text: 'Slavery abolished', at: 2 }, { text: 'Latin America: creoles keep the hierarchy', at: 3 }] },
    },
    {
      ch: 11, say: 'The whole chapter on one line. [[1]]Independence, seventeen seventy-six. [[2]]The Bastille, seventeen eighty-nine. [[3]]Haiti, eighteen oh four. [[4]]Vienna, eighteen fifteen. [[5]]Spain out of South America, eighteen twenty-five. [[6]]Revolts, eighteen forty-eight. [[7]]Germany, eighteen seventy-one. [[8]]And Zionism, eighteen ninety-seven.',
      view: { kind: 'timeline', range: [1760, 1910], ticks: [1770, 1800, 1830, 1860, 1890], events: [
        { year: 1776, date: '1776', label: 'Independence', at: 1, color: '#2F4A7A' }, { year: 1789, date: '1789', label: 'Bastille', at: 2, color: '#B5482A' },
        { year: 1804, date: '1804', label: 'Haiti free', at: 3, color: '#B5482A' }, { year: 1815, date: '1815', label: 'Vienna', at: 4, color: '#2F4A7A' },
        { year: 1825, date: '1825', label: 'Spain out', at: 5, color: '#4E7A55' }, { year: 1848, date: '1848', label: 'Revolts', at: 6, color: '#B5482A' },
        { year: 1871, date: '1871', label: 'Germany', at: 7, color: '#2F4A7A' }, { year: 1897, date: '1897', label: 'Zionism', at: 8, color: '#4E7A55' },
      ] },
    },
    {
      ch: 11, say: 'Recap. [[1]]Enlightenment thinkers said power comes from the people. [[2]]That idea fueled four revolutions, but only Haiti overturned the social order. [[3]]Abolitionists and women used the revolutions’ own words to demand their rights. [[4]]And nationalism united Italy and Germany, but turned against minorities. Now try the practice questions on the site!',
      view: { kind: 'recap', items: [
        { text: 'Power comes from the people: popular sovereignty.', at: 1 },
        { text: 'Four revolutions; only Haiti overturns society.', at: 2 },
        { text: 'Abolition and women’s rights: who is free?', at: 3 },
        { text: 'Nationalism unites Italy and Germany, and excludes.', at: 4 },
      ] },
    },
  ],
}
