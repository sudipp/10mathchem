// Chapter 27 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (Ottoman growth 1300–1566, Safavid Iran c. 1600,
// the Mughal Empire in 1605 and 1707, Vijayanagar c. 1520, the Treaty of Karlowitz 1699).

const CITIES = {
  // Ottoman lands
  sogut: { name: 'Söğüt', at: [30.18, 40.02] },
  bursa: { name: 'Bursa', at: [29.06, 40.19], side: 'left' },
  istanbul: { name: 'Istanbul', at: [28.98, 41.01], big: true },
  constantinople: { name: 'Constantinople', at: [28.98, 41.01], big: true },
  edirne: { name: 'Edirne', at: [26.56, 41.68], side: 'left' },
  gallipoli: { name: 'Gallipoli', at: [26.67, 40.41], side: 'left' },
  ankara: { name: 'Ankara', at: [32.86, 39.93] },
  belgrade: { name: 'Belgrade', at: [20.46, 44.82] },
  buda: { name: 'Buda', at: [19.04, 47.5] },
  vienna: { name: 'Vienna', at: [16.37, 48.21], big: true, side: 'left' },
  otranto: { name: 'Otranto', at: [18.49, 40.15], side: 'left' },
  smyrna: { name: 'Smyrna (Izmir)', at: [27.14, 38.42], side: 'below' },
  cairo: { name: 'Cairo', at: [31.24, 30.04], big: true, side: 'left' },
  aleppo: { name: 'Aleppo', at: [37.16, 36.2] },
  jerusalem: { name: 'Jerusalem', at: [35.21, 31.77], side: 'left' },
  mecca: { name: 'Mecca', at: [39.83, 21.42] },
  medina: { name: 'Medina', at: [39.61, 24.47] },
  baghdad: { name: 'Baghdad', at: [44.36, 33.31], side: 'left' },
  algiers: { name: 'Algiers', at: [3.06, 36.75], side: 'below' },
  tunis: { name: 'Tunis', at: [10.18, 36.81] },
  mocha: { name: 'Mocha (coffee)', at: [43.25, 13.32], side: 'left' },
  diriyah: { name: 'Diriyah', at: [46.57, 24.73] },
  // Safavid lands
  ardabil: { name: 'Ardabil', at: [48.29, 38.25] },
  tabriz: { name: 'Tabriz', at: [46.29, 38.08], big: true, side: 'below' },
  qazvin: { name: 'Qazvin', at: [50.0, 36.27] },
  isfahan: { name: 'Isfahan', at: [51.67, 32.65], big: true },
  mashhad: { name: 'Mashhad', at: [59.6, 36.3] },
  herat: { name: 'Herat', at: [62.2, 34.35], side: 'left' },
  kandahar: { name: 'Kandahar', at: [65.71, 31.61], side: 'below' },
  hormuz: { name: 'Hormuz', at: [56.46, 27.1], side: 'below' },
  bandarAbbas: { name: 'Bandar Abbas', at: [56.27, 27.18], side: 'left' },
  karbala: { name: 'Karbala', at: [44.03, 32.62], side: 'left' },
  // Mughal lands
  andijan: { name: 'Andijan (Ferghana)', at: [72.34, 40.78] },
  samarkand: { name: 'Samarkand', at: [66.96, 39.65] },
  kabul: { name: 'Kabul', at: [69.17, 34.53], big: true, side: 'left' },
  lahore: { name: 'Lahore', at: [74.35, 31.55], side: 'left' },
  amritsar: { name: 'Amritsar (Sikhs)', at: [74.87, 31.63] },
  panipat: { name: 'Panipat, 1526', at: [76.97, 29.39], side: 'left' },
  delhi: { name: 'Delhi', at: [77.21, 28.65], big: true },
  agra: { name: 'Agra', at: [78.01, 27.18], big: true },
  fatehpur: { name: 'Fatehpur Sikri', at: [77.66, 27.09], side: 'left' },
  surat: { name: 'Surat', at: [72.83, 21.17], side: 'left' },
  goa: { name: 'Goa', at: [73.83, 15.5], side: 'left' },
  hampi: { name: 'Vijayanagar', at: [76.46, 15.33] },
  bijapur: { name: 'Bijapur', at: [75.71, 16.83], side: 'left' },
  golconda: { name: 'Golconda', at: [78.4, 17.38] },
  aurangabad: { name: 'Aurangabad', at: [75.34, 19.88] },
  madras: { name: 'Madras', at: [80.27, 13.08] },
  calcutta: { name: 'Calcutta', at: [88.36, 22.57] },
  plassey: { name: 'Plassey, 1757', at: [88.25, 23.8], side: 'left' },
  dhaka: { name: 'Dhaka', at: [90.41, 23.81] },
}

// ---------- territories ----------
const OSMAN_1300 = [[29.3, 40.35], [29.9, 40.6], [30.9, 40.45], [31.1, 39.8], [30.4, 39.4], [29.5, 39.6]]
const OTTOMAN_1451 = [[19.6, 40], [19.5, 41.8], [20.8, 43.2], [22.6, 44.2], [26, 44], [28.6, 44.2], [28.6, 43], [29.8, 41.4], [31.5, 41.3], [34, 42], [36.4, 41.5], [36.4, 39.8], [35, 38.6], [33.2, 37.4], [31.5, 36.7], [29.5, 36.4], [27.6, 36.8], [26.6, 38.4], [26.2, 40], [24.6, 40.6], [23.2, 39.4], [22.4, 38.2], [21.3, 37.6], [20.8, 39]]
const OTTOMAN_1566 = [
  [-1.8, 35.3], [-1.6, 34.0], [2.0, 33.4], [6.0, 32.6], [9.5, 31.2], [11.5, 30.6], [14.0, 30.2], [18.0, 29.5], [20.5, 29.6], [25.0, 29.8],
  [25.2, 22.0], [31.5, 21.8], [33.6, 21.8], [36.0, 19.5], [37.4, 17.0], [38.8, 15.2], [40.2, 15.0],
  [42.6, 12.6], [43.6, 12.4], [45.2, 12.6], [46.6, 13.6], [46.0, 15.2], [44.6, 16.8], [43.4, 18.8], [42.0, 20.6], [40.9, 22.6], [39.9, 25.0], [38.6, 27.4], [37.8, 29.4],
  [38.4, 31.0], [40.0, 32.0], [42.5, 31.2], [45.6, 29.8], [47.6, 29.2], [48.6, 29.9],
  [48.0, 31.0], [47.6, 32.0], [46.0, 33.2], [45.4, 34.5], [45.8, 35.8], [44.8, 37.2], [44.3, 38.4], [44.1, 39.4], [43.6, 40.4], [43.0, 41.2], [42.2, 41.6],
  [41.4, 41.8], [36.0, 42.6], [31.0, 43.6], [30.3, 45.6], [30.0, 46.6], [28.2, 48.2], [26.6, 48.3], [24.5, 47.9], [22.4, 48.1], [20.5, 47.8], [19.0, 47.9], [18.4, 47.6],
  [17.8, 46.9], [17.0, 46.3], [16.2, 45.6], [15.7, 45.0], [15.9, 44.2], [16.4, 43.5], [17.6, 42.9], [18.5, 42.4], [19.3, 41.9], [19.4, 40.6],
  [20.0, 39.2], [21.0, 36.6], [23.5, 36.1], [26.5, 36.6], [28.5, 35.9], [32.0, 36.0], [35.4, 36.2], [35.2, 35.0], [34.2, 33.0], [33.2, 32.0], [31.0, 31.8], [27.0, 31.9],
  [20.0, 33.2], [15.0, 34.6], [11.2, 37.6], [8.0, 37.6], [3.0, 37.2], [-1.8, 35.9],
]
const CRIMEA = [[30.0, 46.6], [31.0, 47.6], [35.0, 47.8], [38.5, 47.4], [39.6, 46.6], [37.5, 45.0], [36.5, 44.6], [33.0, 44.0], [31.0, 45.6]]
const SAFAVID = [
  [48.6, 29.9], [48.0, 31.0], [47.6, 32.0], [46.0, 33.2], [45.4, 34.5], [45.8, 35.8], [44.8, 37.2], [44.3, 38.4], [44.1, 39.4], [43.6, 40.4], [43.0, 41.2], [42.2, 41.6],
  [42.6, 42.6], [44.5, 42.8], [46.5, 42.4], [48.0, 42.2], [49.5, 42.0], [52.4, 40.0], [53.3, 38.4], [54.0, 37.4], [56.0, 38.1], [57.6, 38.1], [59.2, 37.4], [61.0, 36.7],
  [62.6, 35.8], [64.0, 35.0], [65.2, 33.8], [66.8, 32.2], [67.0, 30.6], [66.4, 28.6], [65.0, 27.0], [63.0, 26.4], [61.8, 25.0],
  [58.0, 24.6], [56.6, 26.0], [54.0, 25.8], [50.6, 26.6], [49.5, 28.0],
]
const KABUL_1504 = [[66.6, 32.4], [67.2, 34.8], [68.6, 35.8], [70.8, 36.0], [71.6, 35.0], [71.2, 33.6], [70.0, 33.0], [68.5, 31.8]]
const LODI_1526 = [[71.2, 32.6], [74.6, 32.8], [76.6, 31.6], [78.6, 30.4], [80.5, 28.8], [84.0, 27.2], [85.0, 25.5], [83.5, 24.5], [80.5, 25.0], [78.2, 25.4], [76.5, 26.0], [74.8, 27.4], [72.6, 28.6], [71.0, 30.0]]
const VIJAYANAGARA = [[73.6, 15.8], [75.4, 16.4], [77.2, 16.2], [78.8, 16.1], [80.4, 16.4], [82.0, 16.9], [82.4, 15.6], [80.8, 14.6], [80.6, 12.4], [80.0, 10.4], [79.6, 9.2], [78.6, 8.4], [77.4, 7.8], [76.8, 8.8], [76.4, 10.2], [75.6, 12.2], [74.6, 14.0]]
const MUGHAL_NORTH = [[66.6, 25.2], [66.6, 26.0], [66.4, 28.6], [67.0, 30.6], [66.8, 32.2], [67.0, 34.0], [67.6, 35.4], [69.5, 35.8], [71.2, 35.4], [73.6, 35.0], [75.4, 35.0], [76.4, 34.2], [76.6, 33.0],
  [77.8, 32.0], [78.8, 30.8], [80.2, 29.6], [81.6, 28.6], [83.4, 27.4], [85.0, 27.0], [86.6, 26.6], [88.2, 26.6], [89.6, 26.2], [90.6, 25.6]]
const MUGHAL_WEST_COAST = [[72.4, 20.2], [71.0, 20.6], [69.2, 21.6], [68.6, 22.8], [67.4, 23.8]]
const MUGHAL_1605 = [...MUGHAL_NORTH, [91.0, 24.2], [91.4, 23.0], [91.0, 22.2], [88.5, 21.2], [87.2, 20.4], [86.4, 19.6], [85.4, 19.4],
  [84.2, 19.8], [82.6, 20.4], [81.0, 21.0], [79.6, 21.0], [78.0, 20.6], [76.6, 20.0], [75.6, 19.0], [74.4, 18.8], [73.4, 19.4], ...MUGHAL_WEST_COAST]
const MUGHAL_1707 = [...MUGHAL_NORTH, [91.6, 24.6], [92.2, 24.4], [92.4, 22.6], [92.0, 21.6], [90.5, 21.6], [88.5, 21.2], [87.2, 20.4], [86.0, 19.2], [84.4, 17.6], [82.6, 16.4],
  [81.0, 15.4], [80.6, 13.8], [80.4, 12.0], [79.9, 10.6], [78.8, 10.8], [77.8, 11.6], [77.0, 12.4], [76.2, 13.2], [75.4, 13.8], [74.6, 14.4], [74.0, 15.0], [73.4, 15.8], [72.4, 18.8], ...MUGHAL_WEST_COAST]
const LOST_1699 = [[16.2, 45.6], [17.0, 46.3], [17.8, 46.9], [18.4, 47.6], [19.0, 47.9], [20.5, 47.8], [22.4, 48.1], [24.5, 47.9], [25.5, 47.3], [26.1, 46.4], [25.8, 45.5], [24.0, 45.5],
  [22.6, 45.7], [22.0, 46.1], [20.3, 46.15], [19.6, 45.8], [19.85, 45.2], [19.0, 45.0], [17.5, 45.1], [16.3, 45.3]]

// ---------- routes ----------
const GALLIPOLI = [[27.6, 40.45], [26.9, 40.35], [26.4, 40.6], [26.45, 41.5]]
const TO_CONSTANTINOPLE = [[26.56, 41.68], [27.6, 41.4], [28.6, 41.1]]
const OTRANTO_1480 = [[19.6, 40.6], [19.0, 40.3], [18.7, 40.2]]
const TO_VIENNA_1529 = [[28.98, 41.01], [26.56, 41.68], [23.3, 42.7], [21.0, 43.8], [20.46, 44.82], [18.68, 45.99], [19.04, 47.5], [17.5, 48.0], [16.6, 48.2]]
const TO_EGYPT_1517 = [[28.98, 41.01], [32.5, 39.5], [35.5, 37.0], [37.16, 36.2], [36.29, 33.51], [34.5, 31.2], [32.5, 30.6], [31.4, 30.1]]
const TO_CHALDIRAN = [[28.98, 41.01], [32.0, 40.5], [35.8, 40.6], [39.5, 40.0], [41.3, 39.9], [43.7, 39.2]]
const ISMAIL_RISE = [[48.29, 38.25], [47.3, 38.2], [46.5, 38.1]]
const HORMUZ_1622 = [[60.0, 20.0], [58.0, 24.0], [56.6, 26.8]]
const BABUR_ROUTE = [[72.34, 40.78], [69.5, 40.3], [67.0, 39.7], [67.2, 37.5], [68.5, 35.6], [69.17, 34.6], [71.6, 34.0], [73.5, 32.5], [74.35, 31.6], [76.0, 30.6], [76.9, 29.5]]
const AKBAR_GUJARAT = [[77.66, 27.09], [75.8, 26.0], [74.0, 24.6], [72.8, 23.2]]
const AKBAR_BENGAL = [[78.01, 27.18], [81.0, 25.6], [84.5, 25.4], [87.5, 24.4], [89.6, 24.0]]
const AURANGZEB_DECCAN = [[78.01, 27.18], [77.0, 24.5], [76.0, 21.6], [75.4, 20.1], [75.6, 17.3], [78.0, 17.4]]
const COFFEE = [[43.25, 13.32], [41.5, 17.0], [39.2, 21.5], [36.0, 26.5], [33.0, 29.6], [31.6, 30.2], [30.5, 31.6], [28.0, 35.0], [27.0, 38.0], [28.8, 40.7]]
const SILK = [[51.67, 32.65], [49.0, 34.0], [46.29, 38.08], [42.0, 38.8], [39.0, 38.0], [37.3, 36.4], [33.0, 37.5], [27.3, 38.4]]
const EIC_SURAT = [[62.0, 5.0], [68.0, 13.0], [72.4, 20.6]]
const EIC_GULF = [[62.0, 5.0], [61.0, 18.0], [57.6, 24.6], [56.4, 26.9]]
const EUROPE_BENGAL = [[82.0, 5.0], [86.0, 15.0], [88.1, 21.6]]
const VIENNA_1683 = [[20.46, 44.82], [19.6, 46.4], [19.04, 47.4], [17.6, 47.9], [16.6, 48.15]]
const AFGHANS_1722 = [[65.71, 31.61], [62.0, 31.4], [58.5, 31.0], [55.5, 31.6], [52.0, 32.6]]
const NADER_1739 = [[51.67, 32.65], [56.0, 34.5], [59.6, 36.0], [62.2, 34.2], [65.6, 31.8], [69.0, 34.2], [71.6, 34.0], [74.0, 32.0], [76.98, 29.69], [77.15, 28.8]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { ottoman: '#4E7A55', safavid: '#B5482A', mughal: '#E07B39', early: '#6E5A8F', lodi: '#6E5A8F', vijaya: '#2E6E9A', sea: '#2E6E9A', army: '#7A3B22', trade: '#C99A3D', europe: '#2E6E9A', loss: '#6E5A8F' }
const STEPS = [
  {
    title: 'Three Islamic empires, c. 1600', chip: 'Three empires',
    caption: 'By 1600 three Muslim dynasties ruled from the Danube to the Bay of Bengal: the Sunni Ottomans in Anatolia, the Balkans and the Arab lands, the Shiite Safavids in Iran, and the Mughals in India. All three built their power on gunpowder armies.',
    view: [-12, 5, 98, 52],
    lands: [{ label: 'Ottoman Empire', color: C.ottoman, polys: [OTTOMAN_1566], at: [33.5, 39.0] }, { label: 'Safavid Empire', color: C.safavid, polys: [SAFAVID], at: [58.6, 30.4] },
      { label: 'Mughal Empire', color: C.mughal, polys: [MUGHAL_1605], at: [79.5, 24.8] }],
    tags: [{ text: 'gunpowder empires', at: [58.0, 15.0] }, { text: 'Mediterranean', at: [18.0, 35.4] }],
    cities: ['istanbul', 'cairo', 'mecca', 'baghdad', 'tabriz', 'isfahan', 'kabul', 'delhi', 'agra'],
  },
  {
    title: 'The rise of the Ottomans, 1300–1481', chip: 'Ottoman rise',
    caption: 'Osman’s ghazi warriors began near Söğüt and Bursa around 1300. The Ottomans crossed into Europe at Gallipoli in 1354 and ruled most of the Balkans and Anatolia by 1451. In 1453 Mehmed II took Constantinople; in 1480 his troops landed at Otranto in Italy.',
    view: [12, 34, 40, 47],
    lands: [{ label: 'Ottomans by 1451', color: C.ottoman, polys: [OTTOMAN_1451], at: [33.8, 37.9] }, { label: 'Osman, c. 1300', color: C.early, polys: [OSMAN_1300], at: [30.3, 38.8] }],
    routes: [{ pts: GALLIPOLI, color: C.army, arrow: true, label: 'into Europe, 1354', labelAt: [23.8, 39.0] }, { pts: TO_CONSTANTINOPLE, color: C.army, arrow: true, label: '1453', labelAt: [27.6, 42.2] },
      { pts: OTRANTO_1480, color: C.army, arrow: true, label: 'Otranto, 1480', labelAt: [17.2, 39.0] }],
    tags: [{ text: 'Kosovo, 1389', at: [21.1, 43.2] }, { text: 'devshirme: Balkan boys', at: [22.4, 42.2] }, { text: 'Byzantine capital', at: [30.6, 42.2] }, { text: 'Black Sea', at: [34.0, 43.4] }],
    cities: ['sogut', 'bursa', 'edirne', 'gallipoli', 'constantinople', 'ankara', 'belgrade', 'otranto'],
  },
  {
    title: 'Selim I and Süleyman, 1512–1566', chip: 'Süleyman',
    caption: 'Selim I took Syria and Egypt in 1516–1517, making the Ottomans guardians of Mecca and Medina. Süleyman the Magnificent conquered Hungary at Mohács (1526), besieged Vienna (1529), took Baghdad and built a navy that ruled the eastern Mediterranean.',
    view: [-4, 10, 52, 51],
    lands: [{ label: 'Ottoman Empire, 1566', color: C.ottoman, polys: [OTTOMAN_1566], at: [32.0, 39.0] }, { label: 'Crimean Khanate (vassal)', color: C.ottoman, polys: [CRIMEA], faint: true, at: [36.0, 48.6] }],
    routes: [{ pts: TO_VIENNA_1529, color: C.army, arrow: true, label: 'to Vienna, 1529', labelAt: [10.0, 46.6] }, { pts: TO_EGYPT_1517, color: C.army, arrow: true, label: 'Selim I, 1516–17', labelAt: [41.0, 30.6] }],
    tags: [{ text: 'Mohács, 1526', at: [14.0, 44.6] }, { text: 'Preveza, 1538', at: [19.0, 37.4] }, { text: 'Baghdad, 1534', at: [48.6, 34.4] }, { text: 'Ottoman navy', at: [20.0, 34.6] }],
    cities: ['istanbul', 'vienna', 'buda', 'belgrade', 'algiers', 'tunis', 'cairo', 'aleppo', 'mecca', 'medina', 'baghdad'],
  },
  {
    title: 'The Safavids of Iran, 1501–1629', chip: 'Safavids',
    caption: 'Ismail, leader of the Safavid Sufi order of Ardabil, took Tabriz in 1501, made himself shah and imposed Twelver Shiism. The Ottomans crushed his army at Chaldiran in 1514. Shah Abbas the Great rebuilt the state, moved the capital to Isfahan and took Hormuz in 1622.',
    view: [28, 22, 72, 45],
    lands: [{ label: 'Safavid Empire', color: C.safavid, polys: [SAFAVID], at: [56.0, 33.6] }, { label: 'Ottomans', color: C.ottoman, polys: [OTTOMAN_1566], faint: true, at: [36.0, 39.0] }],
    routes: [{ pts: TO_CHALDIRAN, color: C.army, arrow: true, label: 'Ottoman army, 1514', labelAt: [35.5, 42.0] }, { pts: ISMAIL_RISE, color: C.safavid, arrow: true },
      { pts: HORMUZ_1622, color: C.sea, dashed: true, arrow: true, label: 'English ships, 1622', labelAt: [63.4, 23.8] }],
    tags: [{ text: 'Chaldiran, 1514', at: [41.6, 38.0] }, { text: 'Shiite shrines', at: [40.4, 31.0] }, { text: 'capital from 1598', at: [51.6, 31.4] }, { text: 'Uzbeks', at: [63.0, 39.6] }],
    cities: ['istanbul', 'ardabil', 'tabriz', 'qazvin', 'isfahan', 'mashhad', 'herat', 'kandahar', 'hormuz', 'baghdad', 'karbala'],
  },
  {
    title: 'Babur founds the Mughal dynasty, 1504–1530', chip: 'Babur',
    caption: 'Babur, a Turkish prince descended from Timur and Chinggis Khan, lost his homeland of Ferghana and took Kabul in 1504. He raided India from 1519, and in 1526 his guns and cavalry defeated the much larger army of the Delhi sultan at Panipat.',
    view: [58, 8, 96, 42],
    lands: [{ label: 'Kabul, 1504', color: C.mughal, polys: [KABUL_1504], at: [64.0, 33.2] }, { label: 'Delhi Sultanate (Lodi)', color: C.lodi, polys: [LODI_1526], at: [80.5, 23.8] },
      { label: 'Vijayanagar', color: C.vijaya, polys: [VIJAYANAGARA], faint: true, at: [78.0, 12.0] }],
    routes: [{ pts: BABUR_ROUTE, color: C.army, arrow: true, label: 'Babur', labelAt: [64.0, 38.2] }],
    tags: [{ text: 'Uzbeks', at: [64.0, 41.2] }, { text: 'Rajputs', at: [73.8, 25.8] }, { text: 'Deccan sultanates', at: [76.4, 18.6] }],
    cities: ['andijan', 'samarkand', 'kabul', 'lahore', 'panipat', 'delhi', 'agra', 'hampi'],
  },
  {
    title: 'The Mughals from Akbar to Aurangzeb, 1556–1707', chip: 'Akbar & Aurangzeb',
    caption: 'Akbar conquered Gujarat, Bengal and the north and built Fatehpur Sikri. Further south, an alliance of Deccan sultans destroyed Vijayanagar in 1565. Aurangzeb pushed the empire deep into the Deccan, taking Bijapur and Golconda, but Maratha and Sikh rebels rose against him.',
    view: [62, 6, 96, 38],
    lands: [{ label: 'Mughal Empire, 1605', color: C.mughal, polys: [MUGHAL_1605], at: [82.6, 22.6] }, { label: 'added by 1707', color: C.mughal, polys: [MUGHAL_1707], faint: true, at: [78.4, 11.4] }],
    routes: [{ pts: AKBAR_GUJARAT, color: C.army, arrow: true, label: 'Gujarat, 1573', labelAt: [69.6, 25.0] }, { pts: AKBAR_BENGAL, color: C.army, arrow: true, label: 'Bengal, 1576', labelAt: [88.0, 26.0] },
      { pts: AURANGZEB_DECCAN, color: C.safavid, dashed: true, arrow: true, label: 'Aurangzeb, 1680s', labelAt: [84.6, 18.2] }],
    tags: [{ text: 'Vijayanagar falls, 1565', at: [76.8, 13.9] }, { text: 'Marathas', at: [74.0, 18.5] }, { text: 'Sikhs', at: [72.0, 33.0] }],
    cities: ['kabul', 'lahore', 'delhi', 'agra', 'fatehpur', 'aurangabad', 'bijapur', 'golconda', 'dhaka'],
  },
  {
    title: 'Many peoples, many faiths, c. 1600', chip: 'Faiths',
    caption: 'All three empires ruled many religions. The Ottomans let Christian and Jewish communities (millets) run their own affairs. The Safavids pressed Twelver Shiism on their subjects. The Mughals ruled a Hindu majority, with Jains, Sikhs, Zoroastrians and Christians.',
    view: [-4, 8, 96, 50],
    lands: [{ label: 'Sunni Ottomans', color: C.ottoman, polys: [OTTOMAN_1566], at: [36.0, 38.6] }, { label: 'Shiite Safavids', color: C.safavid, polys: [SAFAVID], at: [57.0, 35.8] },
      { label: 'Mughals: Hindu majority', color: C.mughal, polys: [MUGHAL_1605], at: [81.0, 23.4] }],
    tags: [{ text: 'Orthodox Christians', at: [23.0, 46.8] }, { text: 'Jews from Spain', at: [20.0, 37.6] }, { text: 'Armenians', at: [44.0, 42.6] }, { text: 'Zoroastrians', at: [55.6, 30.4] },
      { text: 'Jains', at: [69.2, 21.6] }, { text: 'Jesuits', at: [76.6, 13.8] }, { text: 'Coptic Christians', at: [28.4, 25.0] }],
    cities: ['istanbul', 'jerusalem', 'mecca', 'karbala', 'isfahan', 'amritsar', 'fatehpur', 'goa'],
  },
  {
    title: 'Capitals and trade, 1550–1750', chip: 'Capitals & trade',
    caption: 'Istanbul, Isfahan and Agra–Delhi were showcase capitals. Coffee from Yemen and Persian silk moved along old overland routes, while English, Dutch and French East India Companies traded at Surat, Bandar Abbas, Madras and Calcutta, but bought and sold on terms set by the emperors.',
    view: [22, 4, 96, 46],
    lands: [{ label: '', color: C.ottoman, polys: [OTTOMAN_1566], faint: true }, { label: '', color: C.safavid, polys: [SAFAVID], faint: true }, { label: '', color: C.mughal, polys: [MUGHAL_1707], faint: true }],
    routes: [{ pts: COFFEE, color: C.trade, arrow: true, label: 'coffee', labelAt: [33.4, 24.4] }, { pts: SILK, color: C.safavid, arrow: true, label: 'Persian silk', labelAt: [42.6, 40.6] },
      { pts: EIC_SURAT, color: C.europe, dashed: true, arrow: true, label: 'English, Dutch, French ships', labelAt: [62.0, 9.4] }, { pts: EIC_GULF, color: C.europe, dashed: true, arrow: true },
      { pts: EUROPE_BENGAL, color: C.europe, dashed: true, arrow: true, label: 'cotton cloth', labelAt: [91.6, 12.0] }],
    tags: [{ text: 'Süleymaniye, Aya Sofya', at: [30.6, 43.2] }, { text: 'Naqsh-e Jahan square', at: [54.2, 34.6] }, { text: 'Taj Mahal', at: [82.8, 26.2] }],
    cities: ['istanbul', 'smyrna', 'cairo', 'mocha', 'aleppo', 'isfahan', 'bandarAbbas', 'agra', 'delhi', 'surat', 'madras', 'calcutta'],
  },
  {
    title: 'Weakening empires, 1683–1757', chip: 'Decline',
    caption: 'The Ottomans failed at Vienna in 1683 and gave up Hungary in 1699. Afghans took Isfahan in 1722, ending Safavid rule. In 1739 Nader Shah of Iran sacked Delhi. Wahhabi reformers rose in Arabia, and by 1757 the British were taking control of Bengal.',
    view: [8, 11, 96, 56],
    lands: [{ label: 'Ottoman losses, 1699', color: C.loss, polys: [LOST_1699], at: [27.0, 50.2] }, { label: '', color: C.ottoman, polys: [OTTOMAN_1566], faint: true },
      { label: '', color: C.safavid, polys: [SAFAVID], faint: true }, { label: '', color: C.mughal, polys: [MUGHAL_1707], faint: true }],
    routes: [{ pts: VIENNA_1683, color: C.army, arrow: true, label: 'Vienna, 1683', labelAt: [14.0, 43.6] }, { pts: AFGHANS_1722, color: C.army, arrow: true, label: 'Afghans, 1722', labelAt: [57.6, 28.6] },
      { pts: NADER_1739, color: C.safavid, arrow: true, label: 'Nader Shah, 1739', labelAt: [66.8, 37.6] }],
    tags: [{ text: 'Wahhabis', at: [45.0, 22.6] }, { text: 'Marathas', at: [74.2, 17.6] }, { text: 'British', at: [91.0, 20.6] }],
    cities: ['vienna', 'istanbul', 'diriyah', 'isfahan', 'kandahar', 'delhi', 'plassey'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
