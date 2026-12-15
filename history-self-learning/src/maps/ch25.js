// Chapter 25 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (Songhay c. 1500, Swahili coast c. 1500,
// Kongo and Ndongo c. 1600, Mutapa and the Cape Colony, West African states c. 1750, Atlantic slave-trade routes).

const CITIES = {
  // West Africa and Morocco
  marrakesh: { name: 'Marrakesh', at: [-7.99, 31.63], big: true },
  fez: { name: 'Fez', at: [-5.0, 34.03] },
  taghaza: { name: 'Taghaza (salt)', at: [-4.98, 23.63] },
  timbuktu: { name: 'Timbuktu', at: [-3.0, 16.77], big: true, side: 'left' },
  gao: { name: 'Gao', at: [-0.04, 16.27], big: true, side: 'below' },
  jenne: { name: 'Jenne', at: [-4.55, 13.9], side: 'left' },
  kano: { name: 'Kano', at: [8.52, 12.0] },
  agadez: { name: 'Agadez', at: [7.99, 16.97] },
  // East and southern Africa
  mogadishu: { name: 'Mogadishu', at: [45.34, 2.04] },
  malindi: { name: 'Malindi', at: [40.12, -3.22] },
  mombasa: { name: 'Mombasa', at: [39.67, -4.04], side: 'left' },
  zanzibar: { name: 'Zanzibar', at: [39.19, -6.16], side: 'left' },
  kilwa: { name: 'Kilwa', at: [39.51, -8.96], big: true, side: 'left' },
  mozambique: { name: 'Mozambique', at: [40.73, -15.03] },
  sofala: { name: 'Sofala', at: [34.8, -20.2] },
  zimbabwe: { name: 'Great Zimbabwe', at: [30.93, -20.27], big: true, side: 'left' },
  capeTown: { name: 'Cape Town, 1652', at: [18.42, -33.92], big: true, side: 'left' },
  gondar: { name: 'Gondar', at: [37.47, 12.6] },
  // West-central Africa
  saoTome: { name: 'São Tomé', at: [6.73, 0.34] },
  mpinda: { name: 'Mpinda (Soyo)', at: [12.35, -6.1], side: 'left' },
  mbanza: { name: 'Mbanza Kongo', at: [14.24, -6.27], big: true },
  luanda: { name: 'Luanda, 1576', at: [13.23, -8.84], big: true, side: 'left' },
  luandaW: { name: 'Luanda', at: [13.23, -8.84], side: 'left' },
  // Slave-trading coast
  elmina: { name: 'Elmina', at: [-1.35, 5.08], side: 'below' },
  kumasi: { name: 'Kumasi', at: [-1.62, 6.69], big: true, side: 'left' },
  ouidah: { name: 'Ouidah', at: [2.08, 6.36], big: true, side: 'below' },
  abomey: { name: 'Abomey', at: [1.99, 7.18] },
  oyo: { name: 'Oyo', at: [4.2, 8.9] },
  bonny: { name: 'Bonny', at: [7.17, 4.45], side: 'below' },
  // Europe
  liverpool: { name: 'Liverpool', at: [-2.98, 53.41], big: true },
  nantes: { name: 'Nantes', at: [-1.55, 47.22] },
  lisbon: { name: 'Lisbon', at: [-9.14, 38.72], side: 'left' },
  // Americas
  kingston: { name: 'Kingston', at: [-76.79, 17.97], side: 'below' },
  capFrancais: { name: 'Cap-Français', at: [-72.2, 19.76] },
  portAuPrince: { name: 'Port-au-Prince', at: [-72.34, 18.54], side: 'below' },
  havana: { name: 'Havana', at: [-82.37, 23.13] },
  barbados: { name: 'Barbados', at: [-59.6, 13.1] },
  cartagena: { name: 'Cartagena', at: [-75.51, 10.39], side: 'below' },
  veracruz: { name: 'Veracruz', at: [-96.13, 19.19], side: 'left' },
  charleston: { name: 'Charleston', at: [-79.93, 32.78], side: 'left' },
  salvador: { name: 'Salvador (Bahia)', at: [-38.5, -12.97], big: true, side: 'left' },
  recife: { name: 'Recife', at: [-34.88, -8.05] },
  rio: { name: 'Rio de Janeiro', at: [-43.2, -22.9], side: 'below' },
  paramaribo: { name: 'Paramaribo', at: [-55.2, 5.85] },
}

// ---------- territories ----------
const SONGHAY = [[-12.2, 14.4], [-12.0, 16.8], [-8.0, 19.0], [-5.6, 23.9], [-1.0, 24.0], [3.0, 21.0], [8.0, 19.2], [9.6, 17.0], [9.2, 14.6], [5.0, 13.2], [3.0, 11.6], [0.0, 12.0], [-3.0, 12.6], [-5.2, 12.0], [-8.0, 13.0], [-11.0, 13.6]]
const MOROCCO = [[-13.5, 27.5], [-8.7, 27.7], [-5.0, 29.5], [-2.0, 31.0], [-1.7, 33.0], [-1.9, 35.3], [-6.0, 36.2], [-10.5, 34.0], [-13.5, 29.5]]
const HAUSA = [[6.8, 10.6], [6.8, 13.6], [10.0, 13.8], [11.2, 12.0], [10.2, 10.4], [8.2, 10.2]]
const SWAHILI = [[47.5, 4.0], [45.0, -1.0], [42.5, -4.0], [41.5, -8.0], [42.5, -12.0], [42.0, -16.0], [38.0, -20.0], [36.5, -22.5], [34.3, -21.0], [35.0, -17.5], [38.6, -15.0], [38.6, -10.0], [38.4, -6.0], [39.2, -4.0], [40.4, -2.0], [42.5, 0.0], [45.2, 2.8], [46.5, 4.6]]
const KONGO = [[11.0, -4.9], [12.2, -5.6], [13.0, -4.7], [15.3, -4.3], [17.0, -4.8], [17.4, -6.5], [16.4, -8.2], [13.8, -8.4], [12.5, -8.2], [11.0, -8.0]]
const NDONGO = [[13.8, -8.4], [16.4, -8.2], [17.0, -9.5], [16.0, -10.6], [14.2, -10.2], [14.2, -9.4]]
const MATAMBA = [[16.4, -8.2], [17.4, -6.5], [18.6, -7.2], [18.8, -9.6], [17.0, -9.5]]
const PORT_ANGOLA = [[11.5, -8.2], [13.8, -8.4], [14.2, -9.4], [14.2, -10.2], [13.0, -10.6], [11.5, -10.0]]
const MUTAPA = [[28.4, -15.6], [31.5, -15.2], [33.8, -15.5], [35.2, -17.5], [34.4, -19.6], [32.5, -19.8], [30.5, -19.0], [28.8, -18.0]]
const CAPE_1750 = [[15.5, -29.5], [20.5, -30.5], [24.5, -32.0], [25.5, -33.5], [25.5, -36.0], [15.5, -36.0]]
const MUSLIM_SAHEL = [[-18.0, 12.5], [-18.0, 21.0], [16.0, 21.0], [24.0, 16.0], [24.0, 11.5], [16.0, 9.8], [2.0, 10.4], [-10.0, 12.0]]
const ETHIOPIA = [[35.5, 9.0], [36.5, 14.5], [38.5, 15.0], [40.0, 13.5], [40.0, 9.5], [38.0, 7.8]]
const FUTA_TORO = [[-15.8, 15.4], [-14.0, 16.8], [-12.2, 15.6], [-13.4, 14.6]]
const FUTA_JALLON = [[-13.6, 10.6], [-12.4, 12.2], [-10.9, 11.9], [-11.0, 10.2], [-12.8, 10.0]]
const ASANTE = [[-3.3, 5.0], [-3.2, 8.6], [-2.2, 9.9], [0.4, 9.2], [0.6, 6.2], [-0.8, 5.2]]
const DAHOMEY = [[1.6, 6.0], [1.5, 8.2], [2.7, 8.2], [2.75, 6.1]]
const OYO = [[2.75, 7.0], [2.6, 10.0], [4.6, 10.3], [6.2, 9.0], [5.5, 7.3], [3.8, 6.9]]
const SAINT_DOMINGUE = [[-74.7, 17.6], [-74.7, 19.4], [-73.6, 20.2], [-71.7, 20.0], [-71.7, 17.6]]
const JAMAICA = [[-78.6, 17.6], [-78.6, 18.7], [-76.0, 18.7], [-76.0, 17.6]]

// ---------- routes ----------
const MOROCCO_ARMY = [[-7.99, 31.63], [-6.8, 29.5], [-5.5, 26.5], [-4.98, 23.63], [-3.5, 20.5], [-1.5, 18.0], [-0.15, 16.7]]
const DA_GAMA = [[18.5, -36.5], [27.0, -35.0], [33.0, -30.0], [36.5, -25.0], [40.5, -17.0], [40.73, -15.03], [41.0, -10.0], [40.3, -5.0], [40.12, -3.22], [48.0, 3.0], [56.0, 9.0], [61.0, 11.0]]
const ALMEIDA = [[34.0, -32.0], [38.0, -26.0], [41.5, -18.0], [41.5, -12.0], [39.9, -9.0], [40.5, -6.5], [39.8, -4.1]]
const PORTUGUESE_KONGO = [[6.73, 0.34], [9.0, -3.0], [11.9, -6.0]]
const CAPTIVES_LUANDA = [[18.2, -8.6], [16.5, -9.0], [15.0, -9.2], [13.6, -8.95]]
const LUANDA_BRAZIL = [[13.1, -8.85], [9.0, -9.5], [4.0, -10.5]]
const GOLD_SOFALA = [[30.93, -20.27], [32.5, -20.0], [34.8, -20.2]]
const VOC_ROUTE = [[6.0, -28.0], [12.0, -33.5], [18.3, -35.0], [25.0, -36.0], [35.0, -35.0], [43.0, -30.0]]
const EUROPE_AFRICA = [[-2.98, 53.41], [-6.0, 51.0], [-10.0, 46.0], [-14.0, 38.0], [-18.0, 28.0], [-19.0, 18.0], [-15.0, 9.0], [-5.0, 4.0], [2.08, 6.0]]
const MIDDLE_PASSAGE = [[2.08, 6.0], [-10.0, 3.5], [-30.0, 7.0], [-50.0, 12.5], [-65.0, 15.5], [-76.5, 17.7]]
const RETURN_LEG = [[-76.5, 18.2], [-80.0, 23.0], [-78.0, 30.0], [-70.0, 36.0], [-50.0, 43.0], [-25.0, 49.0], [-8.0, 52.0], [-3.2, 53.3]]
const ANGOLA_BRAZIL = [[13.1, -8.85], [0.0, -11.0], [-20.0, -13.0], [-38.3, -13.0]]
const BRAZIL_ANGOLA = [[-38.3, -12.6], [-20.0, -9.3], [0.0, -7.8], [13.1, -8.6]]
const TO_CARIBBEAN = [[1.0, 4.0], [-20.0, 9.0], [-45.0, 13.5], [-61.0, 14.5]]
const TO_BRAZIL = [[8.0, -5.0], [-10.0, -8.0], [-30.0, -10.5], [-38.3, -12.9]]
const TO_SPANISH = [[-1.0, 3.6], [-25.0, 3.5], [-55.0, 8.5], [-75.3, 10.3]]
const TO_NORTH_AMERICA = [[-12.0, 9.0], [-30.0, 18.0], [-55.0, 28.0], [-79.8, 32.7]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { songhay: '#C99A3D', morocco: '#B5482A', swahili: '#4E7A55', port: '#B5482A', kongo: '#6E5A8F', ndongo: '#4E7A55', matamba: '#2E6E9A', mutapa: '#C99A3D', dutch: '#E07B39', islam: '#4E7A55', christ: '#6E5A8F', fulani: '#B5482A', sea: '#2E6E9A', goods: '#4E7FA6', slave: '#7A3B22', crops: '#4E7A55', revolt: '#B5482A' }
const STEPS = [
  {
    title: 'West Africa: Songhay and Morocco, 1464–1591', chip: 'Songhay',
    caption: 'Songhay, centered on Gao, controlled the Niger River and the gold and salt trade. In 1591 a Moroccan army with muskets crossed the Sahara and defeated Songhay at Tondibi. Smaller states such as the Hausa cities took over.',
    view: [-20, 5, 16, 36],
    lands: [{ label: 'Songhay', color: C.songhay, polys: [SONGHAY], at: [-6.5, 18.6] }, { label: 'Morocco', color: C.morocco, polys: [MOROCCO], at: [-7.6, 32.8] },
      { label: 'Hausa cities', color: C.swahili, polys: [HAUSA], at: [11.5, 10.0] }],
    routes: [{ pts: MOROCCO_ARMY, color: C.morocco, arrow: true, label: 'Moroccan army, 1590–91', labelAt: [-1.0, 27.0] }],
    tags: [{ text: 'Tondibi, 1591', at: [1.2, 17.4] }, { text: 'gold', at: [-8.5, 10.6] }, { text: 'salt', at: [-3.6, 22.8] }, { text: 'Niger River fleet', at: [-1.4, 14.3] }],
    cities: ['marrakesh', 'fez', 'taghaza', 'timbuktu', 'gao', 'jenne', 'kano', 'agadez'],
  },
  {
    title: 'The Swahili coast and the Portuguese, 1498–1505', chip: 'Swahili coast',
    caption: 'Vasco da Gama skirmished with the Swahili cities on his way to India in 1498. In 1502 he forced Kilwa to pay tribute, and in 1505 a Portuguese fleet sacked Kilwa and Mombasa. The Swahili cities declined.',
    view: [22, -28, 62, 8],
    lands: [{ label: 'Swahili city-states', color: C.swahili, polys: [SWAHILI], at: [32.0, -2.0] }],
    routes: [{ pts: DA_GAMA, color: C.sea, dashed: true, arrow: true, label: 'Da Gama, 1498', labelAt: [55.0, 4.5] },
      { pts: ALMEIDA, color: C.port, arrow: true, label: 'Portuguese fleet, 1505', labelAt: [49.5, -14.5] }],
    tags: [{ text: 'Kilwa: tribute 1502, sacked 1505', at: [47.0, -9.9] }, { text: 'Mombasa burned, 1505', at: [46.0, -5.4] }, { text: 'gold, ivory', at: [29.0, -16.5] }, { text: 'to India', at: [56.5, 12.5] }],
    cities: ['mogadishu', 'malindi', 'mombasa', 'zanzibar', 'kilwa', 'mozambique', 'sofala'],
  },
  {
    title: 'Kongo, Ndongo and Portuguese Angola, 1483–1665', chip: 'Kongo & Ndongo',
    caption: 'The Portuguese reached Kongo in 1483, and its kings became Catholic. Portuguese traders bought captives across the region and founded Luanda in 1576. Queen Nzinga of Ndongo and Matamba fought them for forty years. In 1665 the Portuguese defeated Kongo at Mbwila.',
    view: [2, -16, 26, 2],
    lands: [{ label: 'Kongo', color: C.kongo, polys: [KONGO], at: [15.3, -5.3] }, { label: 'Ndongo', color: C.ndongo, polys: [NDONGO], at: [16.6, -11.9] },
      { label: 'Matamba', color: C.matamba, polys: [MATAMBA], at: [20.6, -8.0] }, { label: 'Portuguese Angola', color: C.port, polys: [PORT_ANGOLA], at: [8.4, -12.4] }],
    routes: [{ pts: PORTUGUESE_KONGO, color: C.sea, dashed: true, arrow: true, label: 'Portuguese, 1483', labelAt: [6.0, -2.4] },
      { pts: CAPTIVES_LUANDA, color: C.slave, arrow: true, label: 'captives', labelAt: [17.2, -10.6] }, { pts: LUANDA_BRAZIL, color: C.slave, dashed: true, arrow: true, label: 'to Brazil', labelAt: [5.5, -11.8] }],
    tags: [{ text: 'Mbwila, 1665', at: [15.6, -7.3] }, { text: 'Dutch hold Luanda, 1641–48', at: [7.5, -7.6] }, { text: 'Nzinga, r. 1624–1663', at: [19.8, -10.8] }],
    cities: ['saoTome', 'mpinda', 'mbanza', 'luanda'],
  },
  {
    title: 'Southern Africa, 1300–1750', chip: 'Southern Africa',
    caption: 'Great Zimbabwe and later the kingdom of Mutapa traded gold through Sofala on the Swahili coast. In 1652 the Dutch East India Company founded Cape Town to supply its ships. Settlers moved inland, taking land from the Khoikhoi.',
    view: [8, -37, 44, -12],
    lands: [{ label: 'Mutapa', color: C.mutapa, polys: [MUTAPA], at: [30.6, -14.4] }, { label: 'Dutch Cape Colony, c. 1750', color: C.dutch, polys: [CAPE_1750], at: [20.0, -32.2] }],
    routes: [{ pts: GOLD_SOFALA, color: C.songhay, arrow: true }, { pts: VOC_ROUTE, color: C.sea, dashed: true, arrow: true, label: 'VOC ships to Asia', labelAt: [33.0, -36.2] }],
    tags: [{ text: 'gold to Sofala', at: [33.6, -22.0] }, { text: 'Khoikhoi herders', at: [21.0, -27.6] }, { text: 'Xhosa', at: [28.4, -31.2] }, { text: 'smallpox, 1713', at: [21.5, -35.6] }],
    cities: ['zimbabwe', 'sofala', 'mozambique', 'capeTown'],
  },
  {
    title: 'Faith in Africa, 1500–1750', chip: 'Faith',
    caption: 'Islam spread through the trading cities of West Africa and the Swahili coast; Timbuktu was a great center of learning. From the 1680s the Fulani fought to enforce strict Islamic law. Christianity took root in Kongo and Ethiopia, and in 1704 Dona Beatriz founded the Antonian movement.',
    view: [-20, -22, 52, 30],
    lands: [{ label: 'Muslim West Africa', color: C.islam, polys: [MUSLIM_SAHEL], at: [0.0, 23.0] }, { label: 'Muslim Swahili coast', color: C.swahili, polys: [SWAHILI], faint: true, at: [44.0, -18.5] },
      { label: 'Fulani states', color: C.fulani, polys: [FUTA_TORO, FUTA_JALLON], at: [-16.0, 8.0] }, { label: 'Christian Ethiopia', color: C.christ, polys: [ETHIOPIA], at: [41.0, 17.0] },
      { label: 'Christian Kongo', color: C.kongo, polys: [KONGO], at: [16.0, -11.0] }],
    tags: [{ text: 'Fulani campaigns, 1680s', at: [-14.0, 6.0] }, { text: 'Antonians, 1704–06', at: [20.0, -4.0] }, { text: 'African religions: ancestors, spirits', at: [26.0, 2.5] }],
    cities: ['timbuktu', 'jenne', 'kano', 'gondar', 'mbanza', 'kilwa'],
  },
  {
    title: 'The triangular trade, c. 1700', chip: 'Triangular trade',
    caption: 'Ships carried guns, cloth and metal goods from Europe to Africa, enslaved Africans across the Atlantic (the Middle Passage), and sugar, tobacco and cotton back to Europe. In the South Atlantic, ships sailed straight between Angola and Brazil.',
    view: [-100, -38, 30, 60],
    routes: [{ pts: EUROPE_AFRICA, color: C.goods, arrow: true, label: 'guns, cloth, iron', labelAt: [-28.0, 33.0] },
      { pts: MIDDLE_PASSAGE, color: C.slave, arrow: true, label: 'Middle Passage: captives', labelAt: [-36.0, 2.0] },
      { pts: RETURN_LEG, color: C.crops, arrow: true, label: 'sugar, tobacco, cotton', labelAt: [-52.0, 47.5] },
      { pts: ANGOLA_BRAZIL, color: C.slave, arrow: true, label: 'Angola → Brazil', labelAt: [-14.0, -17.5] }, { pts: BRAZIL_ANGOLA, color: C.crops, dashed: true, arrow: true, label: 'tobacco, rum', labelAt: [-14.0, -5.0] }],
    tags: [{ text: 'EUROPE', at: [14.0, 51.0] }, { text: 'AFRICA', at: [18.0, 12.0] }, { text: 'AMERICAS', at: [-100.0, 41.0] }, { text: 'plantations', at: [-70.0, 8.0] }],
    cities: ['liverpool', 'nantes', 'lisbon', 'elmina', 'ouidah', 'luandaW', 'kingston', 'salvador', 'charleston'],
  },
  {
    title: 'The slave trade inside Africa, c. 1750', chip: 'African states',
    caption: 'On the west coast, Asante, Dahomey and Oyo grew powerful by selling war captives for guns and goods; Dahomey took the port of Ouidah in 1727. Peoples far from the slave ports, such as Rwanda, Buganda, the Maasai and the Turkana, largely avoided the trade.',
    view: [-20, -12, 45, 22],
    lands: [{ label: 'Asante', color: C.songhay, polys: [ASANTE], at: [-6.5, 9.6] }, { label: 'Dahomey', color: C.revolt, polys: [DAHOMEY], at: [-0.5, 11.8] },
      { label: 'Oyo', color: C.kongo, polys: [OYO], at: [6.8, 11.4] }, { label: '', color: C.kongo, polys: [KONGO], faint: true }],
    tags: [{ text: 'Gold Coast', at: [-3.2, 2.6] }, { text: 'Slave Coast', at: [2.6, 2.4] }, { text: 'Bight of Biafra', at: [8.8, 1.0] }, { text: 'West Central Africa', at: [7.0, -7.0] },
      { text: 'guns in, captives out', at: [-11.0, 0.2] }, { text: 'Rwanda', at: [28.4, -2.4] }, { text: 'Buganda', at: [31.6, 1.4] }, { text: 'Maasai', at: [36.0, -3.6] }, { text: 'Turkana', at: [35.0, 4.2] },
      { text: 'far from the slave ports', at: [30.0, -7.0] }],
    cities: ['elmina', 'kumasi', 'ouidah', 'abomey', 'oyo', 'bonny', 'mbanza', 'luandaW'],
  },
  {
    title: 'Where the captives went, 1500–1867', chip: 'Destinations',
    caption: 'About 12 million Africans were shipped across the Atlantic. By your notes’ figures, about half went to the Caribbean, a third to Brazil, about 12 percent to Spanish Central and South America, and only about 5 percent to North America.',
    view: [-105, -38, 25, 42],
    routes: [{ pts: TO_CARIBBEAN, color: C.slave, arrow: true, label: 'Caribbean ≈ 50%', labelAt: [-50.0, 16.8] },
      { pts: TO_BRAZIL, color: C.slave, arrow: true, label: 'Brazil ≈ 33%', labelAt: [-16.0, -13.0] },
      { pts: TO_SPANISH, color: C.port, arrow: true, label: 'Spanish America ≈ 12%', labelAt: [-50.0, 3.5] },
      { pts: TO_NORTH_AMERICA, color: C.sea, arrow: true, label: 'North America ≈ 5%', labelAt: [-48.0, 31.0] }],
    tags: [{ text: 'sugar', at: [-66.0, 20.5] }, { text: 'sugar, gold', at: [-50.0, -16.0] }, { text: 'silver, sugar', at: [-90.0, 12.0] }, { text: 'tobacco, rice, cotton', at: [-96.0, 36.0] }, { text: '4–6 weeks at sea', at: [-25.0, -2.0] }],
    cities: ['kingston', 'barbados', 'havana', 'cartagena', 'veracruz', 'charleston', 'salvador', 'recife', 'rio', 'ouidah', 'luandaW'],
  },
  {
    title: 'Resistance and revolution, 1600–1804', chip: 'Resistance',
    caption: 'Runaways built maroon communities, such as Palmares in Brazil and the Maroons of Jamaica and Suriname. In 1791 the enslaved people of Saint-Domingue rose up; in 1804 the colony became independent Haiti, the only fully successful slave revolution.',
    view: [-88, -16, -30, 26],
    lands: [{ label: 'Saint-Domingue → Haiti, 1804', color: C.revolt, polys: [SAINT_DOMINGUE], at: [-62.5, 23.2] }, { label: '', color: C.crops, polys: [JAMAICA] }],
    tags: [{ text: 'revolt begins, 1791', at: [-61.5, 18.6] }, { text: 'Jamaican Maroons', at: [-84.5, 16.2] }, { text: 'Suriname maroons', at: [-58.0, 2.4] }, { text: 'Palmares, c. 1605–1694', at: [-40.0, -9.6] }],
    cities: ['capFrancais', 'portAuPrince', 'kingston', 'havana', 'barbados', 'paramaribo', 'recife', 'salvador'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
