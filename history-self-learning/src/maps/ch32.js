// Chapter 32 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (British India and Russian Central Asia c. 1900,
// Southeast Asia c. 1914, Africa c. 1914, South Africa c. 1899, Oceania c. 1914, Japan's empire 1910).
// The Pacific base map counts longitudes east of 180° on (lon + 360), so Honolulu is about 202.

const CITIES = {
  // Sea lanes, canals and cables
  london: { name: 'London', at: [-0.13, 51.51], big: true },
  gibraltar: { name: 'Gibraltar', at: [-5.35, 36.14], side: 'below' },
  malta: { name: 'Malta', at: [14.51, 35.9] },
  portSaid: { name: 'Port Said', at: [32.3, 31.26] },
  aden: { name: 'Aden', at: [45.03, 12.8], side: 'below' },
  bombay: { name: 'Bombay', at: [72.88, 19.08], big: true, side: 'left' },
  capeTown: { name: 'Cape Town', at: [18.42, -33.92], side: 'left' },
  singapore: { name: 'Singapore', at: [103.82, 1.35], big: true, side: 'below' },
  hongKong: { name: 'Hong Kong', at: [114.17, 22.3], side: 'left' },
  newYork: { name: 'New York', at: [-74.0, 40.71], side: 'left' },
  panama: { name: 'Panama', at: [-79.52, 8.98], side: 'left' },
  sanFrancisco: { name: 'San Francisco', at: [-122.42, 37.77] },
  // India and Central Asia
  delhi: { name: 'Delhi', at: [77.21, 28.61], big: true, side: 'left' },
  meerut: { name: 'Meerut', at: [77.7, 28.98] },
  lucknow: { name: 'Lucknow', at: [80.95, 26.85] },
  calcutta: { name: 'Calcutta', at: [88.36, 22.57], big: true },
  madras: { name: 'Madras', at: [80.27, 13.08] },
  kabul: { name: 'Kabul', at: [69.17, 34.53] },
  tashkent: { name: 'Tashkent, 1865', at: [69.24, 41.31] },
  samarkand: { name: 'Samarkand, 1868', at: [66.97, 39.65], side: 'below' },
  bukhara: { name: 'Bukhara, 1868', at: [64.42, 39.77], side: 'left' },
  merv: { name: 'Merv, 1884', at: [61.83, 37.6], side: 'left' },
  rangoon: { name: 'Rangoon', at: [96.2, 16.8], side: 'below' },
  // Southeast Asia
  mandalay: { name: 'Mandalay', at: [96.08, 21.97], side: 'left' },
  bangkok: { name: 'Bangkok', at: [100.5, 13.75], side: 'left' },
  saigon: { name: 'Saigon, 1859', at: [106.66, 10.76] },
  hanoi: { name: 'Hanoi', at: [105.85, 21.03] },
  singapore1819: { name: 'Singapore, 1819', at: [103.82, 1.35], big: true, side: 'below' },
  batavia: { name: 'Batavia', at: [106.85, -6.2], side: 'below' },
  manila: { name: 'Manila', at: [120.98, 14.6] },
  // Africa
  cairo: { name: 'Cairo', at: [31.24, 30.04] },
  khartoum: { name: 'Khartoum', at: [32.53, 15.6] },
  addis: { name: 'Addis Ababa', at: [38.75, 9.03] },
  adwa: { name: 'Adwa', at: [38.9, 14.17] },
  leopoldville: { name: 'Léopoldville', at: [15.31, -4.32], side: 'left' },
  monrovia: { name: 'Liberia', at: [-10.8, 6.3], side: 'below' },
  dakar: { name: 'Dakar', at: [-17.45, 14.69], side: 'left' },
  lagos: { name: 'Lagos', at: [3.38, 6.52], side: 'below' },
  darEsSalaam: { name: 'Dar es Salaam', at: [39.27, -6.79] },
  // Southern Africa
  capeTownS: { name: 'Cape Town', at: [18.42, -33.92], big: true, side: 'left' },
  durban: { name: 'Durban', at: [31.02, -29.86] },
  johannesburg: { name: 'Johannesburg', at: [28.05, -26.2], big: true, side: 'left' },
  pretoria: { name: 'Pretoria', at: [28.19, -25.75] },
  bloemfontein: { name: 'Bloemfontein', at: [26.22, -29.12] },
  kimberley: { name: 'Kimberley', at: [24.76, -28.73], side: 'left' },
  bulawayo: { name: 'Bulawayo', at: [28.58, -20.15] },
  // Oceania (Pacific base: lon + 360 east of 180)
  sydney: { name: 'Sydney, 1788', at: [151.21, -33.87], big: true },
  melbourne: { name: 'Melbourne', at: [144.96, -37.81], side: 'below' },
  ballarat: { name: 'Ballarat (gold)', at: [143.85, -37.56], side: 'left' },
  waitangi: { name: 'Waitangi, 1840', at: [174.08, -35.27] },
  wellington: { name: 'Wellington', at: [174.78, -41.29] },
  suva: { name: 'Fiji', at: [178.44, -18.14] },
  tonga: { name: 'Tonga', at: [184.8, -21.14] },
  apia: { name: 'Samoa', at: [188.24, -13.83] },
  noumea: { name: 'New Caledonia', at: [166.46, -22.27], side: 'left' },
  tahiti: { name: 'Tahiti', at: [210.43, -17.53] },
  honolulu: { name: 'Honolulu', at: [202.14, 21.31] },
  // The United States (Pacific base)
  manilaP: { name: 'Manila', at: [120.98, 14.6], side: 'left' },
  guam: { name: 'Guam, 1898', at: [144.79, 13.44] },
  honoluluP: { name: 'Honolulu', at: [202.14, 21.31], big: true },
  washington: { name: 'Washington', at: [282.96, 38.9], side: 'left' },
  sanFranciscoP: { name: 'San Francisco', at: [237.58, 37.77], side: 'left' },
  havana: { name: 'Havana', at: [277.62, 23.13], side: 'left' },
  sanJuan: { name: 'San Juan', at: [293.9, 18.47], side: 'below' },
  panamaP: { name: 'Panama', at: [280.48, 8.98], side: 'left' },
  hongKongP: { name: 'Hong Kong', at: [114.17, 22.3], side: 'left' },
  // Japan
  tokyo: { name: 'Tokyo', at: [139.69, 35.69], big: true },
  seoul: { name: 'Seoul', at: [126.98, 37.57], side: 'left' },
  portArthur: { name: 'Port Arthur', at: [121.25, 38.81], side: 'left' },
  mukden: { name: 'Mukden', at: [123.43, 41.8] },
  vladivostok: { name: 'Vladivostok', at: [131.89, 43.12] },
  beijing: { name: 'Beijing', at: [116.4, 39.9], side: 'left' },
  taipei: { name: 'Taipei', at: [121.56, 25.04] },
  naha: { name: 'Naha', at: [127.68, 26.21] },
  // Migration
  liverpool: { name: 'Liverpool', at: [-2.98, 53.41] },
  naples: { name: 'Naples', at: [14.27, 40.85], side: 'below' },
  buenosAires: { name: 'Buenos Aires', at: [-58.38, -34.6], side: 'left' },
  calcuttaM: { name: 'Calcutta', at: [88.36, 22.57] },
  madrasM: { name: 'Madras', at: [80.27, 13.08], side: 'left' },
  canton: { name: 'Canton', at: [113.26, 23.13] },
  portOfSpain: { name: 'Trinidad', at: [-61.5, 10.65] },
  durbanM: { name: 'Natal', at: [31.02, -29.86] },
  mauritius: { name: 'Mauritius', at: [57.5, -20.16] },
  fiji: { name: 'Fiji', at: [178.44, -18.14], side: 'left' },
  sydneyM: { name: 'Sydney', at: [151.21, -33.87] },
  honoluluM: { name: 'Hawaiʻi', at: [-157.86, 21.31] },
  lima: { name: 'Peru', at: [-77.04, -12.05], side: 'left' },
  sanFranciscoM: { name: 'California', at: [-122.42, 37.77], side: 'left' },
}

// ---------- territories ----------
// British India (direct rule) and the princely states, c. 1900
const BRITISH_INDIA = [[61.6, 25.0], [62.8, 27.2], [62.0, 29.5], [66.5, 29.9], [66.8, 31.3], [69.3, 31.9], [70.6, 33.9], [71.2, 36.0], [74.5, 37.0],
  [77.8, 35.5], [79.5, 32.5], [80.2, 30.5], [80.0, 28.8], [81.5, 27.3], [84.0, 27.4], [86.0, 26.5], [88.1, 26.4], [88.2, 27.9], [89.0, 26.9],
  [92.0, 26.8], [92.0, 27.8], [97.3, 28.0], [95.0, 26.0], [94.2, 23.8], [93.3, 22.8], [92.3, 21.0], [91.0, 18.0], [82.0, 4.0], [70.0, 6.0], [60.0, 22.0]]
const HYDERABAD = [[74.0, 19.5], [76.0, 20.8], [78.5, 21.0], [80.5, 19.5], [80.8, 17.0], [79.5, 15.9], [77.3, 15.6], [75.5, 16.5], [74.5, 18.0]]
const MYSORE = [[74.8, 14.5], [77.6, 13.9], [78.5, 12.6], [77.2, 11.6], [76.0, 11.6], [74.9, 13.0]]
const RAJPUTANA = [[69.5, 26.9], [71.0, 30.0], [73.5, 30.0], [76.0, 28.3], [77.3, 26.9], [76.5, 24.5], [74.5, 23.4], [72.0, 24.5], [70.5, 25.0]]
const CENTRAL_INDIA = [[74.5, 23.4], [76.5, 24.5], [78.5, 25.5], [81.0, 24.6], [80.5, 23.2], [77.5, 22.4], [75.0, 22.2]]
const KASHMIR = [[73.5, 33.0], [74.5, 37.0], [77.8, 35.5], [79.5, 32.5], [76.5, 32.5], [75.0, 32.4]]
const BURMA = [[92.3, 21.0], [93.3, 22.8], [94.2, 23.8], [95.0, 26.0], [97.3, 28.0], [98.6, 27.0], [98.7, 25.0], [97.7, 23.9], [99.5, 22.1], [101.1, 21.6],
  [100.1, 20.4], [98.0, 18.0], [97.6, 16.5], [98.6, 15.0], [99.0, 13.0], [99.2, 10.0], [98.6, 9.9], [97.5, 9.0], [93.0, 15.0], [91.5, 19.5]]
const AFGHANISTAN = [[61.2, 35.6], [62.5, 35.3], [64.5, 36.3], [66.5, 37.4], [69.0, 37.2], [71.5, 37.9], [74.9, 37.2], [74.5, 37.0], [71.2, 36.0],
  [70.6, 33.9], [69.3, 31.9], [66.8, 31.3], [66.5, 29.9], [62.0, 29.5], [60.9, 29.9], [61.6, 31.4], [60.9, 33.5]]
const RUSSIA_ASIA = [[41.5, 41.5], [43.4, 40.0], [44.8, 39.7], [46.5, 38.9], [48.9, 38.4], [53.9, 37.3], [57.0, 38.2], [60.5, 36.6], [61.2, 35.6],
  [62.5, 35.3], [64.5, 36.3], [66.5, 37.4], [69.0, 37.2], [71.5, 37.9], [74.9, 37.2], [74.5, 39.5], [75.5, 40.6], [78.0, 41.2], [80.2, 42.2],
  [80.5, 45.0], [82.5, 47.0], [85.5, 49.0], [87.5, 49.2], [87.5, 56.0], [41.5, 56.0]]

// Southeast Asia, c. 1914
const MALAYA = [[100.1, 6.4], [101.1, 6.5], [102.1, 6.2], [104.5, 4.5], [104.5, 1.0], [103.3, 1.0], [100.0, 3.5], [99.5, 6.5]]
const BRITISH_BORNEO = [[109.6, 1.8], [111.0, 1.0], [112.5, 1.5], [114.5, 1.4], [115.6, 3.9], [117.5, 4.2], [119.5, 5.0], [119.5, 8.0], [116.5, 8.0], [109.0, 3.0]]
const INDOCHINA = [[102.1, 22.4], [103.5, 22.7], [105.3, 23.3], [106.7, 22.8], [108.0, 21.6], [107.5, 19.5], [107.5, 17.5], [110.0, 15.0], [110.0, 8.0],
  [102.5, 8.5], [102.9, 11.7], [102.6, 13.6], [103.0, 14.3], [105.2, 14.3], [105.5, 15.0], [105.0, 16.0], [104.7, 17.4], [103.5, 18.4], [102.1, 18.0],
  [101.1, 17.5], [101.0, 19.6], [100.5, 20.2], [101.2, 21.2], [101.8, 21.2]]
const SIAM = [[100.1, 20.4], [100.5, 20.2], [101.0, 19.6], [101.1, 17.5], [102.1, 18.0], [103.5, 18.4], [104.7, 17.4], [105.0, 16.0], [105.5, 15.0],
  [105.2, 14.3], [103.0, 14.3], [102.6, 13.6], [102.9, 11.7], [101.5, 10.0], [101.1, 6.5], [100.1, 6.4], [98.0, 7.5], [98.0, 9.0], [98.6, 9.9],
  [99.2, 10.0], [99.0, 13.0], [98.6, 15.0], [97.6, 16.5], [98.0, 18.0]]
const DUTCH_INDIES = [[95.0, 6.0], [100.0, 3.0], [103.3, 1.0], [104.5, 1.0], [105.0, 2.0], [109.0, 2.0], [109.6, 1.8], [111.0, 1.0], [112.5, 1.5],
  [114.5, 1.4], [115.6, 3.9], [117.5, 4.2], [118.5, 4.0], [120.0, 3.0], [127.0, 4.5], [131.0, 2.0], [141.0, -2.6], [141.0, -9.2], [141.0, -10.5],
  [125.1, -10.5], [105.0, -8.5], [95.0, -5.0], [94.0, 3.0]]
const PHILIPPINES = [[117.0, 8.3], [118.6, 6.2], [119.8, 4.6], [122.0, 4.5], [127.0, 5.5], [127.0, 19.0], [120.0, 21.0], [116.5, 13.0]]

// Africa, c. 1914
const EGYPT = [[24.9, 32.5], [24.9, 22.0], [37.5, 22.0], [34.9, 29.5], [34.2, 31.3], [33.0, 32.5]]
const SUDAN = [[24.9, 22.0], [37.5, 22.0], [38.6, 18.0], [37.0, 17.0], [36.5, 14.3], [36.4, 13.2], [35.7, 12.6], [34.9, 10.9], [34.3, 10.6], [34.1, 9.5],
  [34.0, 8.6], [33.2, 8.4], [33.0, 7.8], [34.0, 7.2], [35.0, 5.5], [35.9, 4.6], [34.4, 4.6], [34.0, 4.2], [33.0, 3.8], [31.2, 3.8], [30.8, 3.5],
  [29.6, 4.6], [27.4, 5.1], [26.0, 6.5], [24.2, 8.7], [23.5, 8.8], [22.9, 10.9], [22.4, 12.7], [22.0, 13.0], [22.6, 14.0], [22.5, 15.2], [24.0, 15.7], [24.0, 20.0], [25.0, 20.0]]
const ERITREA = [[36.5, 14.3], [37.0, 17.0], [38.6, 18.0], [40.5, 17.5], [43.3, 13.0], [43.1, 12.7], [42.4, 12.5], [41.7, 13.2], [40.1, 14.4], [39.0, 14.6], [38.4, 14.4], [37.5, 14.2]]
const FR_SOMALI = [[43.1, 12.7], [42.4, 12.5], [41.8, 11.6], [42.8, 10.98], [43.25, 11.5], [44.0, 12.0]]
const BR_SOMALI = [[42.8, 10.98], [44.0, 9.0], [47.9, 8.0], [48.9, 9.4], [48.95, 11.2], [49.5, 12.5], [43.5, 12.5], [43.25, 11.5]]
const IT_SOMALI = [[48.95, 11.2], [48.9, 9.4], [47.9, 8.0], [45.0, 5.0], [44.0, 4.9], [42.8, 4.3], [42.0, 4.0], [42.5, 0.0], [42.6, -0.4], [52.0, -1.0], [52.0, 12.5], [49.5, 12.5]]
const ETHIOPIA = [[36.5, 14.3], [37.5, 14.2], [38.4, 14.4], [39.0, 14.6], [40.1, 14.4], [41.7, 13.2], [42.4, 12.5], [41.8, 11.6], [42.8, 10.98], [44.0, 9.0],
  [47.9, 8.0], [45.0, 5.0], [44.0, 4.9], [42.8, 4.3], [41.9, 3.9], [40.8, 4.3], [39.8, 3.5], [38.1, 3.6], [36.0, 4.5], [35.9, 4.6], [35.0, 5.5],
  [34.0, 7.2], [33.0, 7.8], [33.2, 8.4], [34.0, 8.6], [34.1, 9.5], [34.3, 10.6], [34.9, 10.9], [35.7, 12.6], [36.4, 13.2]]
const BR_EAST_AFRICA = [[41.9, 3.9], [40.8, 4.3], [39.8, 3.5], [38.1, 3.6], [36.0, 4.5], [35.9, 4.6], [34.4, 4.6], [34.0, 4.2], [33.0, 3.8], [31.2, 3.8],
  [30.8, 3.5], [30.0, 2.4], [29.6, 0.5], [29.7, -1.4], [30.5, -1.0], [33.9, -1.0], [37.6, -3.0], [39.2, -4.7], [42.0, -4.7], [42.6, -0.4], [42.5, 0.0], [42.0, 4.0]]
const GER_EAST_AFRICA = [[29.7, -1.4], [30.5, -1.0], [33.9, -1.0], [37.6, -3.0], [39.2, -4.7], [41.0, -6.0], [40.4, -10.5], [38.0, -11.3], [35.8, -11.5],
  [34.9, -11.5], [34.6, -10.0], [33.9, -9.6], [33.0, -9.4], [31.0, -8.6], [30.7, -8.3], [30.2, -7.0], [29.5, -6.0], [29.2, -4.4], [29.0, -2.8], [29.3, -1.6]]
const CONGO = [[12.2, -6.0], [13.0, -5.9], [16.5, -5.9], [16.9, -7.2], [17.6, -8.1], [19.4, -8.0], [19.5, -7.0], [20.6, -6.9], [21.8, -7.3], [21.8, -9.5],
  [22.3, -11.0], [23.9, -10.9], [24.0, -11.4], [25.3, -11.2], [26.9, -11.8], [28.4, -12.6], [29.1, -13.4], [29.8, -13.4], [29.8, -12.2], [28.7, -10.5],
  [28.6, -9.0], [30.7, -8.3], [30.2, -7.0], [29.5, -6.0], [29.2, -4.4], [29.0, -2.8], [29.3, -1.6], [29.7, -1.4], [29.6, 0.5], [30.0, 2.4], [30.8, 3.5],
  [29.6, 4.6], [27.4, 5.1], [25.0, 5.0], [22.9, 4.8], [22.4, 4.1], [20.5, 4.4], [19.4, 5.1], [18.6, 4.3], [18.6, 3.5], [17.8, 0.5], [17.0, -0.7],
  [16.0, -2.0], [15.3, -4.3], [14.0, -4.6], [13.1, -4.6], [12.8, -5.0], [12.2, -5.8]]
const ANGOLA = [[12.2, -6.0], [13.0, -5.9], [16.5, -5.9], [16.9, -7.2], [17.6, -8.1], [19.4, -8.0], [19.5, -7.0], [20.6, -6.9], [21.8, -7.3], [21.8, -9.5],
  [22.3, -11.0], [23.9, -10.9], [24.0, -13.0], [22.0, -13.0], [22.0, -16.2], [23.4, -17.6], [20.8, -18.0], [18.4, -17.4], [13.9, -17.4], [11.7, -17.3], [10.0, -17.0], [10.0, -6.0]]
const N_RHODESIA = [[24.0, -13.0], [24.0, -11.4], [25.3, -11.2], [26.9, -11.8], [28.4, -12.6], [29.1, -13.4], [29.8, -13.4], [29.8, -12.2], [28.7, -10.5],
  [28.6, -9.0], [30.7, -8.3], [31.0, -8.6], [33.0, -9.4], [33.3, -10.8], [33.3, -12.4], [32.7, -13.6], [33.2, -14.0], [30.2, -14.9], [30.4, -15.6],
  [29.0, -15.9], [27.0, -17.9], [25.3, -17.8], [23.4, -17.6], [22.0, -16.2], [22.0, -13.0]]
const NYASALAND = [[33.0, -9.4], [33.9, -9.6], [34.6, -11.5], [34.6, -13.5], [35.9, -14.9], [35.8, -16.1], [35.3, -17.1], [34.4, -16.2], [34.5, -15.0],
  [33.2, -14.0], [32.7, -13.6], [33.3, -12.4], [33.3, -10.8]]
const MOZAMBIQUE = [[40.4, -10.5], [38.0, -11.3], [35.8, -11.5], [34.6, -11.5], [34.6, -13.5], [35.9, -14.9], [35.8, -16.1], [35.3, -17.1], [34.4, -16.2],
  [34.5, -15.0], [33.2, -14.0], [30.2, -14.9], [30.4, -15.6], [32.9, -16.7], [32.9, -18.6], [32.7, -20.5], [31.3, -22.4], [32.0, -24.4], [32.0, -25.8],
  [32.9, -26.9], [36.0, -27.0], [45.0, -15.0], [42.0, -10.0]]
const S_RHODESIA = [[27.0, -17.9], [29.0, -15.9], [30.4, -15.6], [32.9, -16.7], [32.9, -18.6], [32.7, -20.5], [31.3, -22.4], [29.4, -22.2], [28.0, -21.5],
  [27.7, -20.5], [26.2, -19.5], [25.3, -17.8]]
const BECHUANALAND = [[20.0, -22.0], [20.9, -18.3], [23.3, -18.0], [25.3, -17.8], [26.2, -19.5], [27.7, -20.5], [28.0, -21.5], [29.4, -22.2], [27.0, -24.0],
  [25.6, -25.5], [23.0, -25.3], [20.0, -24.8]]
const GER_SW_AFRICA = [[11.7, -17.3], [13.9, -17.4], [18.4, -17.4], [20.8, -18.0], [23.4, -17.6], [25.3, -17.8], [23.3, -18.0], [20.9, -18.3], [20.0, -22.0],
  [20.0, -24.8], [20.0, -28.4], [17.0, -28.6], [16.4, -28.6], [10.0, -28.0], [10.0, -17.0]]
const SOUTH_AFRICA = [[16.4, -28.6], [17.0, -28.6], [20.0, -28.4], [20.0, -24.8], [23.0, -25.3], [25.6, -25.5], [27.0, -24.0], [29.4, -22.2], [31.3, -22.4],
  [32.0, -24.4], [32.0, -25.8], [32.9, -26.9], [33.0, -36.0], [15.0, -36.0]]
const NIGERIA = [[2.7, 6.3], [2.7, 9.0], [3.6, 10.3], [3.6, 11.7], [4.1, 13.5], [5.5, 13.9], [6.9, 13.0], [8.5, 13.1], [10.0, 13.3], [12.0, 13.3], [13.6, 13.7],
  [14.2, 12.5], [14.6, 11.5], [13.6, 10.0], [12.8, 8.7], [11.9, 7.0], [11.0, 6.5], [9.8, 6.0], [8.8, 4.6], [8.8, 3.0], [2.7, 3.0]]
const KAMERUN = [[8.8, 4.6], [9.8, 6.0], [11.0, 6.5], [11.9, 7.0], [12.8, 8.7], [13.6, 10.0], [14.6, 11.5], [14.2, 12.5], [14.6, 12.6], [15.1, 10.8],
  [15.6, 10.0], [14.4, 9.3], [15.5, 7.5], [14.6, 5.5], [16.2, 2.2], [13.3, 2.2], [11.3, 2.2], [9.8, 2.3], [9.0, 3.0]]
const RIO_MUNI = [[9.8, 2.3], [11.3, 2.2], [11.3, 1.0], [9.4, 1.0], [8.5, 1.6]]
const FR_EQUATORIAL = [[9.4, 1.0], [11.3, 1.0], [11.3, 2.2], [13.3, 2.2], [16.2, 2.2], [14.6, 5.5], [15.5, 7.5], [14.4, 9.3], [15.6, 10.0], [15.1, 10.8],
  [14.6, 12.6], [13.6, 13.7], [13.5, 14.0], [15.5, 17.0], [15.6, 20.0], [15.0, 21.5], [15.9, 23.4], [24.0, 19.5], [24.0, 15.7], [22.5, 15.2], [22.6, 14.0],
  [22.0, 13.0], [22.4, 12.7], [22.9, 10.9], [23.5, 8.8], [24.2, 8.7], [26.0, 6.5], [27.4, 5.1], [25.0, 5.0], [22.9, 4.8], [22.4, 4.1], [20.5, 4.4],
  [19.4, 5.1], [18.6, 4.3], [18.6, 3.5], [17.8, 0.5], [17.0, -0.7], [16.0, -2.0], [15.3, -4.3], [14.0, -4.6], [13.1, -4.6], [12.8, -4.4], [11.8, -4.4], [8.0, -2.0], [8.0, 1.0]]
const FR_WEST_AFRICA = [[-17.1, 21.0], [-13.0, 21.3], [-13.0, 23.0], [-12.0, 23.5], [-12.0, 26.0], [-8.7, 27.3], [-4.8, 25.0], [1.2, 21.0], [4.2, 19.2],
  [5.8, 19.4], [7.5, 20.9], [12.0, 23.5], [13.6, 23.0], [15.9, 23.4], [15.0, 21.5], [15.6, 20.0], [15.5, 17.0], [13.5, 14.0], [13.6, 13.7], [12.0, 13.3],
  [10.0, 13.3], [8.5, 13.1], [6.9, 13.0], [5.5, 13.9], [4.1, 13.5], [3.6, 11.7], [3.6, 10.3], [2.7, 9.0], [2.7, 6.3], [2.0, 4.0], [1.6, 6.2], [1.6, 9.0],
  [0.9, 11.0], [0.0, 11.1], [-2.8, 11.0], [-2.8, 9.6], [-3.2, 6.2], [-3.1, 5.1], [-5.0, 3.5], [-7.5, 4.4], [-8.6, 6.5], [-8.5, 7.6], [-9.5, 8.5], [-10.3, 8.5],
  [-10.7, 9.1], [-11.3, 10.0], [-12.5, 9.9], [-13.3, 9.0], [-14.0, 9.5], [-15.0, 10.9], [-13.7, 11.7], [-13.7, 12.6], [-15.0, 12.7], [-16.7, 12.4], [-18.5, 14.0], [-18.0, 21.0]]
const GOLD_COAST = [[-3.1, 5.1], [-3.2, 6.2], [-2.8, 9.6], [-2.8, 11.0], [0.0, 11.1], [-0.2, 10.0], [0.0, 8.0], [0.4, 5.8], [0.0, 4.0], [-3.0, 4.0]]
const TOGOLAND = [[0.4, 5.8], [1.6, 6.2], [1.6, 9.0], [0.9, 11.0], [0.0, 11.1], [-0.2, 10.0], [0.0, 8.0]]
const LIBERIA = [[-7.5, 4.4], [-8.6, 6.5], [-8.5, 7.6], [-9.5, 8.5], [-10.3, 8.5], [-11.5, 6.9], [-9.0, 4.0]]
const SIERRA_LEONE = [[-10.3, 8.5], [-10.7, 9.1], [-11.3, 10.0], [-12.5, 9.9], [-13.3, 9.0], [-13.0, 7.0], [-11.5, 6.9]]
const GAMBIA = [[-16.9, 13.6], [-15.0, 13.65], [-13.8, 13.55], [-13.8, 13.25], [-15.0, 13.3], [-16.9, 13.1]]
const PORT_GUINEA = [[-16.7, 12.4], [-15.0, 12.7], [-13.7, 12.6], [-13.7, 11.7], [-15.0, 10.9], [-17.0, 11.0]]
const RIO_DE_ORO = [[-17.1, 21.0], [-13.0, 21.3], [-13.0, 23.0], [-12.0, 23.5], [-12.0, 26.0], [-8.7, 27.3], [-8.7, 27.7], [-13.2, 27.7], [-18.0, 27.0], [-18.0, 21.0]]
const MOROCCO = [[-13.2, 27.7], [-8.7, 27.7], [-8.7, 28.3], [-5.0, 29.8], [-3.6, 30.6], [-2.2, 31.6], [-1.2, 32.3], [-1.7, 33.0], [-1.7, 34.8], [-2.2, 35.1],
  [-3.3, 34.9], [-5.0, 34.9], [-6.3, 35.0], [-7.5, 34.5], [-11.0, 31.0]]
const SP_MOROCCO = [[-6.3, 35.0], [-5.0, 34.9], [-3.3, 34.9], [-2.2, 35.1], [-2.3, 36.5], [-6.5, 36.5]]
const ALGERIA = [[-8.7, 27.3], [-4.8, 25.0], [1.2, 21.0], [4.2, 19.2], [5.8, 19.4], [7.5, 20.9], [12.0, 23.5], [11.5, 24.3], [10.0, 24.8], [9.4, 26.2],
  [9.9, 27.0], [9.5, 30.2], [9.0, 32.1], [7.5, 33.2], [8.3, 34.6], [8.6, 36.9], [5.0, 37.5], [-2.2, 35.6], [-2.2, 35.1], [-1.7, 34.8], [-1.7, 33.0],
  [-1.2, 32.3], [-2.2, 31.6], [-3.6, 30.6], [-5.0, 29.8], [-8.7, 28.3]]
const TUNISIA = [[8.6, 36.9], [8.3, 34.6], [7.5, 33.2], [9.0, 32.1], [9.5, 30.2], [10.2, 30.9], [11.5, 33.1], [12.0, 37.5]]
const LIBYA = [[11.5, 33.1], [10.2, 30.9], [9.5, 30.2], [9.9, 27.0], [9.4, 26.2], [10.0, 24.8], [11.5, 24.3], [12.0, 23.5], [13.6, 23.0], [15.9, 23.4],
  [24.0, 19.5], [24.0, 20.0], [25.0, 20.0], [24.9, 22.0], [24.9, 32.5], [20.0, 33.5], [12.0, 34.0]]
const MADAGASCAR = [[42.5, -11.0], [51.5, -11.0], [51.5, -26.5], [42.5, -26.5]]

// South Africa, c. 1899
const ORANGE_FS = [[24.4, -29.1], [25.4, -28.0], [26.5, -27.3], [27.8, -26.6], [29.0, -27.0], [29.4, -27.6], [28.9, -28.7], [27.9, -28.8], [27.0, -29.6],
  [26.5, -30.2], [25.8, -30.6], [25.0, -30.0], [24.3, -29.6]]
const TRANSVAAL = [[25.0, -25.7], [25.6, -25.5], [27.0, -24.0], [29.4, -22.2], [31.3, -22.4], [32.0, -24.4], [31.9, -25.4], [31.0, -25.7], [30.8, -26.3],
  [31.0, -27.2], [30.1, -27.3], [29.4, -27.6], [29.0, -27.0], [27.8, -26.6], [26.5, -27.3], [25.4, -28.0], [24.8, -27.0]]
const NATAL = [[29.4, -27.6], [30.1, -27.3], [31.0, -27.2], [31.9, -27.3], [32.9, -26.9], [33.5, -31.0], [30.2, -31.1], [29.2, -30.0], [29.4, -29.3], [28.9, -28.7]]
const BASUTOLAND = [[27.0, -29.6], [27.4, -30.3], [28.1, -30.6], [29.2, -30.0], [29.4, -29.3], [28.9, -28.7], [27.9, -28.8]]
const CAPE_COLONY = [[16.4, -28.6], [20.0, -28.4], [20.0, -24.8], [23.0, -25.3], [25.0, -25.7], [24.8, -27.0], [25.4, -28.0], [24.4, -29.1], [24.3, -29.6],
  [25.0, -30.0], [25.8, -30.6], [26.5, -30.2], [27.0, -29.6], [27.4, -30.3], [28.1, -30.6], [29.2, -30.0], [30.2, -31.1], [30.5, -35.0], [16.0, -35.0]]

// Oceania, c. 1914 (Pacific base)
const AUSTRALIA = [[112.0, -11.0], [154.5, -11.0], [154.5, -44.5], [112.0, -44.5]]
const PAPUA = [[141.0, -6.0], [144.5, -7.0], [147.9, -8.0], [152.0, -11.0], [141.0, -11.0], [141.0, -9.2]]
const GER_NEW_GUINEA = [[141.0, -2.6], [141.0, -6.0], [144.5, -7.0], [147.9, -8.0], [150.0, -8.0], [156.5, -7.0], [156.5, -1.0], [141.0, -1.0]]
const DUTCH_NEW_GUINEA = [[130.0, -1.0], [141.0, -1.0], [141.0, -9.2], [137.0, -9.0], [130.0, -4.0]]
const NEW_ZEALAND = [[165.0, -48.0], [179.5, -48.0], [179.5, -34.0], [171.0, -33.5], [165.0, -40.0]]
const FIJI = [[176.8, -15.6], [180.6, -15.6], [180.6, -19.4], [176.8, -19.4]]
const NEW_CALEDONIA = [[163.5, -19.5], [168.2, -19.5], [168.2, -22.8], [163.5, -22.8]]
const HAWAII = [[199.5, 18.7], [205.3, 18.7], [205.3, 22.4], [199.5, 22.4]]

// The United States, 1867–1914 (Pacific base)
const ALASKA = [[185.0, 50.0], [185.0, 72.0], [219.0, 72.0], [219.0, 60.3], [223.0, 59.9], [226.0, 58.8], [228.0, 57.0], [230.0, 55.6], [230.0, 54.7], [219.0, 54.0], [200.0, 50.0]]
const PHILIPPINES_P = PHILIPPINES
const PUERTO_RICO = [[292.6, 17.8], [294.8, 17.8], [294.8, 18.6], [292.6, 18.6]]
const CUBA = [[275.0, 19.6], [286.0, 19.6], [286.0, 23.4], [275.0, 23.4]]
const CANAL_ZONE = [[279.9, 8.8], [280.4, 8.8], [280.4, 9.5], [279.9, 9.5]]

// Japan's empire, 1872–1910
const JAPAN = [[128.8, 30.5], [132.0, 30.5], [142.0, 33.0], [146.2, 42.8], [145.0, 45.9], [141.0, 45.7], [139.0, 43.0], [135.0, 37.0], [130.5, 36.0], [128.8, 34.0]]
const KURILS = [[145.4, 43.3], [147.0, 43.0], [157.0, 50.5], [156.0, 51.0], [150.0, 47.5], [145.2, 44.0]]
const RYUKYU = [[123.0, 24.0], [126.5, 23.8], [131.5, 28.0], [130.5, 30.0], [128.0, 29.5], [123.0, 25.5]]
const TAIWAN = [[119.2, 21.8], [122.3, 21.8], [122.3, 25.6], [119.2, 25.6]]
const KOREA = [[124.2, 39.8], [125.5, 40.7], [126.9, 41.8], [128.1, 42.0], [129.7, 42.4], [130.7, 42.3], [131.0, 38.0], [130.0, 34.0], [126.0, 33.0], [124.0, 34.0], [123.8, 38.0]]
const KARAFUTO = [[141.3, 45.8], [145.0, 45.8], [145.0, 50.0], [141.3, 50.0]]
const KWANTUNG = [[120.9, 38.5], [122.5, 38.5], [122.5, 39.4], [121.6, 39.5], [120.9, 39.0]]

// ---------- routes ----------
const ROUTE_CAPE = [[-1.0, 50.0], [-8.0, 45.0], [-16.0, 30.0], [-21.0, 12.0], [-8.0, -5.0], [5.0, -20.0], [18.0, -36.5], [30.0, -35.0], [45.0, -25.0], [55.0, -8.0], [63.0, 8.0], [72.4, 18.8]]
const ROUTE_SUEZ = [[-1.0, 50.3], [-6.0, 46.5], [-10.0, 38.5], [-5.6, 35.95], [3.0, 37.5], [14.5, 35.6], [25.0, 33.6], [32.3, 31.4], [32.55, 29.9], [34.5, 26.0],
  [41.0, 15.0], [43.6, 12.4], [52.0, 13.6], [72.4, 19.0]]
const ROUTE_EAST = [[72.6, 18.6], [75.0, 10.0], [80.0, 5.4], [95.0, 6.0], [103.6, 1.2], [109.0, 10.0], [114.0, 22.0]]
const ROUTE_PANAMA = [[-74.0, 40.4], [-74.0, 30.0], [-76.0, 20.0], [-79.9, 9.5], [-79.5, 8.8], [-86.0, 10.0], [-105.0, 19.0], [-122.4, 37.6]]
const SEPOY_REVOLT = [[77.7, 28.98], [77.25, 28.65]]
const RUSSIAN_ADVANCE = [[59.0, 49.0], [64.0, 45.5], [68.5, 42.4], [69.1, 41.5]]
const RUSSIAN_SOUTH = [[69.1, 41.2], [67.2, 39.8], [64.6, 39.6], [62.0, 37.9]]
const BRITISH_AFGHAN = [[71.6, 33.9], [70.2, 34.3], [69.3, 34.5]]
const GREAT_TREK = [[26.5, -33.2], [26.0, -31.0], [26.6, -29.6], [27.7, -28.6], [28.0, -26.9], [28.2, -25.2]]
const TREK_NATAL = [[27.2, -28.4], [29.0, -28.6], [30.3, -29.5]]
const FIRST_FLEET = [[118.0, -44.0], [140.0, -45.5], [152.5, -38.0], [151.4, -34.2]]
const DEWEY = [[114.2, 22.1], [117.5, 18.0], [120.5, 14.7]]
const PANAMA_LINK = [[280.0, 9.6], [279.8, 8.6]]
const JAPAN_KOREA = [[133.5, 33.8], [130.0, 34.6], [127.5, 36.2]]
const JAPAN_TAIWAN = [[130.8, 31.0], [127.0, 27.5], [122.5, 24.8]]
const JAPAN_PORT_ARTHUR = [[129.8, 34.0], [125.0, 36.5], [121.6, 38.7]]
const EUR_US = [[-3.0, 51.0], [-20.0, 49.0], [-45.0, 45.0], [-73.8, 40.5]]
const EUR_ARG = [[13.0, 40.0], [-6.5, 36.0], [-20.0, 15.0], [-35.0, -15.0], [-57.8, -34.8]]
const EUR_AUS = [[-6.0, 36.5], [-12.0, 20.0], [-5.0, -20.0], [18.0, -38.5], [60.0, -42.0], [110.0, -40.0], [150.8, -34.2]]
const INDIA_CARIB = [[80.5, 12.5], [70.0, 0.0], [45.0, -28.0], [20.0, -37.0], [-5.0, -15.0], [-35.0, 5.0], [-61.3, 10.3]]
const INDIA_NATAL = [[80.5, 12.8], [62.0, -5.0], [40.0, -25.0], [31.4, -29.8]]
const INDIA_MAURITIUS = [[80.3, 12.5], [67.0, -8.0], [57.7, -19.8]]
const INDIA_FIJI = [[88.0, 21.0], [92.0, 10.0], [104.0, 1.0], [118.0, -10.0], [150.0, -25.0], [177.8, -18.4]]
const CHINA_SEASIA = [[113.0, 22.5], [109.0, 12.0], [104.5, 1.6]]
const CHINA_CALIF = [[114.5, 22.5], [130.0, 28.0], [179.9, 38.0]]
const CHINA_CALIF_E = [[-179.9, 38.0], [-150.0, 38.5], [-123.0, 37.8]]
const CHINA_PERU = [[-179.9, 5.0], [-120.0, -8.0], [-77.6, -12.0]]
const JAPAN_HAWAII = [[140.0, 34.5], [160.0, 28.0], [179.9, 24.0]]
const JAPAN_HAWAII_E = [[-179.9, 24.0], [-158.2, 21.6]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { brit: '#B5482A', fr: '#2E6E9A', ger: '#5C6670', bel: '#C99A3D', port: '#4E7A55', ital: '#E07B39', sp: '#6E5A8F', free: '#D9C27A',
  rus: '#4E7A55', princely: '#C99A3D', dutch: '#E07B39', us: '#2F4A7A', jp: '#B03A6A', sea: '#2E6E9A', old: '#7A6A55', boer: '#E07B39',
  eur: '#6E5A8F', ind: '#4E7A55', chn: '#B5482A', jpm: '#C99A3D' }
const STEPS = [
  {
    title: 'Footholds, canals and cables, 1869–1914', chip: 'Sea lanes',
    caption: 'Steamships needed coaling stations, and empires wanted footholds on the great waterways. The Suez Canal (1869) cut the voyage from Britain to India from months to weeks, and by the 1870s an undersea telegraph carried a message in about five hours. The Panama Canal opened in 1914.',
    view: [-125, -40, 125, 62],
    routes: [{ pts: ROUTE_CAPE, color: C.old, dashed: true, arrow: true, label: 'Around Africa, before 1869', labelAt: [-12.0, -24.0] },
      { pts: ROUTE_SUEZ, color: C.brit, arrow: true, label: 'Suez route and telegraph', labelAt: [52.0, 24.0] },
      { pts: ROUTE_EAST, color: C.brit, dashed: true, arrow: true },
      { pts: ROUTE_PANAMA, color: C.us, arrow: true, label: 'Panama Canal, 1914', labelAt: [-104.0, 0.0] }],
    tags: [{ text: 'Suez Canal, 1869', at: [40.5, 27.0] }, { text: 'coaling stations', at: [-32.0, 30.0] }, { text: '1830: two years for a reply', at: [78.0, -18.0] }, { text: '1870s: five hours by cable', at: [78.0, -24.0] }],
    cities: ['london', 'gibraltar', 'malta', 'portSaid', 'aden', 'bombay', 'capeTown', 'singapore', 'hongKong', 'newYork', 'panama', 'sanFrancisco'],
  },
  {
    title: 'British India and the Great Game, 1857–1907', chip: 'India',
    caption: 'After the Sepoy Revolt of 1857 the British Crown ruled most of India directly; princely states kept their rulers under British control. To the north, Russia conquered Tashkent, Samarkand and Bukhara and pushed toward Afghanistan, the buffer in the Great Game.',
    view: [44, 5, 100, 47],
    lands: [{ label: 'British India', color: C.brit, polys: [BRITISH_INDIA], at: [81.5, 20.8] }, { label: 'princely states', color: C.princely, polys: [HYDERABAD, MYSORE, RAJPUTANA, CENTRAL_INDIA, KASHMIR], at: [70.6, 25.6] },
      { label: 'Burma, 1885', color: C.brit, polys: [BURMA], at: [97.6, 19.0] }, { label: 'Afghanistan', color: C.free, polys: [AFGHANISTAN], at: [65.6, 33.2] },
      { label: 'Russian Empire', color: C.rus, polys: [RUSSIA_ASIA], at: [77.0, 44.4] }],
    routes: [{ pts: SEPOY_REVOLT, color: C.brit, arrow: true }, { pts: RUSSIAN_ADVANCE, color: C.rus, arrow: true, label: 'Russian advance', labelAt: [58.0, 44.2] }, { pts: RUSSIAN_SOUTH, color: C.rus, arrow: true },
      { pts: BRITISH_AFGHAN, color: C.brit, arrow: true, label: 'British wars, 1839, 1878', labelAt: [76.5, 36.5] }],
    tags: [{ text: 'Sepoy Revolt, 1857', at: [84.5, 30.5] }, { text: 'tea', at: [93.0, 26.2] }, { text: 'cotton', at: [76.0, 17.6] }, { text: 'opium', at: [84.5, 25.0] }, { text: 'Persia', at: [55.0, 32.0] }],
    cities: ['delhi', 'meerut', 'lucknow', 'calcutta', 'bombay', 'madras', 'kabul', 'tashkent', 'samarkand', 'bukhara', 'merv'],
  },
  {
    title: 'Southeast Asia, 1819–1914', chip: 'Southeast Asia',
    caption: 'Britain took Burma in three wars (1824–1885), founded Singapore in 1819 and ruled Malaya from the 1870s. France conquered Vietnam, Cambodia and Laos (1859–1893). The Dutch held the East Indies, and Spain the Philippines until the United States took them in 1898. Siam stayed independent.',
    view: [90, -11, 142, 26],
    lands: [{ label: 'British', color: C.brit, polys: [BURMA, MALAYA, BRITISH_BORNEO], at: [95.0, 23.6] }, { label: 'French Indochina', color: C.fr, polys: [INDOCHINA], at: [112.5, 15.6] },
      { label: 'Siam', color: C.free, polys: [SIAM], at: [101.9, 16.6] }, { label: 'Dutch East Indies', color: C.dutch, polys: [DUTCH_INDIES], at: [118.0, -9.6] },
      { label: 'Philippines', color: C.us, polys: [PHILIPPINES], at: [129.6, 11.0] }],
    tags: [{ text: 'Spanish → U.S., 1898', at: [130.0, 9.0] }, { text: 'Strait of Melaka', at: [96.5, 3.4] }, { text: 'Malaya: tin, rubber', at: [102.0, 4.6] }, { text: 'British Borneo', at: [114.0, 2.8] }],
    cities: ['rangoon', 'mandalay', 'bangkok', 'saigon', 'hanoi', 'singapore1819', 'batavia', 'manila'],
  },
  {
    title: 'The scramble for Africa: Africa in 1914', chip: 'Africa 1914',
    caption: 'Between 1875 and 1900 European states claimed almost all of Africa, following rules set at the Berlin Conference (1884–1885). By 1914 only Ethiopia, which defeated Italy at Adwa in 1896, and Liberia were independent.',
    view: [-20, -36, 54, 38],
    lands: [{ label: 'British', color: C.brit, polys: [EGYPT, SUDAN, BR_EAST_AFRICA, N_RHODESIA, S_RHODESIA, NYASALAND, BECHUANALAND, SOUTH_AFRICA, NIGERIA, GOLD_COAST, SIERRA_LEONE, GAMBIA, BR_SOMALI], at: [32.0, 18.0] },
      { label: 'French', color: C.fr, polys: [FR_WEST_AFRICA, FR_EQUATORIAL, ALGERIA, TUNISIA, MOROCCO, MADAGASCAR, FR_SOMALI], at: [0.0, 17.0] },
      { label: 'German', color: C.ger, polys: [GER_EAST_AFRICA, GER_SW_AFRICA, KAMERUN, TOGOLAND], at: [34.6, -3.4] },
      { label: 'Belgian Congo', color: C.bel, polys: [CONGO], at: [21.5, -1.0] }, { label: 'Portuguese', color: C.port, polys: [ANGOLA, MOZAMBIQUE, PORT_GUINEA], at: [17.0, -13.0] },
      { label: 'Italian', color: C.ital, polys: [LIBYA, ERITREA, IT_SOMALI], at: [18.0, 27.0] }, { label: 'Spanish', color: C.sp, polys: [RIO_DE_ORO, SP_MOROCCO, RIO_MUNI], at: [-14.0, 25.0] },
      { label: 'Independent', color: C.free, polys: [ETHIOPIA, LIBERIA], at: [39.4, 5.6] }],
    tags: [{ text: 'Adwa, 1896', at: [42.0, 12.6] }, { text: 'Omdurman, 1898', at: [24.0, 13.0] }, { text: 'Egypt, 1882', at: [29.5, 24.5] },
      { text: 'Maji Maji, 1905–06', at: [41.0, -12.5] }, { text: 'Congo Free State → 1908', at: [23.0, -6.8] }],
    cities: ['cairo', 'khartoum', 'addis', 'leopoldville', 'monrovia', 'dakar', 'lagos', 'darEsSalaam', 'capeTown'],
  },
  {
    title: 'South Africa and the Boer War, 1835–1910', chip: 'South Africa',
    caption: 'Afrikaner (Boer) farmers left British rule in the Great Trek of the 1830s and 1840s, defeated the Ndebele and Zulu, and founded the Orange Free State and Transvaal. Diamonds (1867) and gold (1886) drew Britain in; the South African War (1899–1902) ended in the Union of South Africa (1910).',
    view: [12, -36, 37, -17],
    lands: [{ label: 'Cape Colony', color: C.brit, polys: [CAPE_COLONY], at: [21.0, -32.4] }, { label: 'Natal', color: C.brit, polys: [NATAL], at: [32.6, -28.6] },
      { label: 'Orange Free State', color: C.boer, polys: [ORANGE_FS], at: [25.9, -27.95] }, { label: 'Transvaal', color: C.boer, polys: [TRANSVAAL], at: [29.8, -23.6] },
      { label: '', color: C.brit, polys: [BASUTOLAND, BECHUANALAND], faint: true }, { label: 'Rhodesia', color: C.brit, polys: [S_RHODESIA], faint: true, at: [30.6, -18.5] },
      { label: '', color: C.ger, polys: [GER_SW_AFRICA], faint: true }, { label: '', color: C.port, polys: [MOZAMBIQUE], faint: true }],
    routes: [{ pts: GREAT_TREK, color: C.boer, arrow: true, label: 'Great Trek, 1835–40s', labelAt: [18.0, -26.0] }, { pts: TREK_NATAL, color: C.boer, arrow: true }],
    tags: [{ text: 'gold, 1886', at: [26.2, -25.0] }, { text: 'diamonds, 1867', at: [22.8, -30.0] }, { text: 'Zulu', at: [32.0, -27.2] }, { text: 'Ndebele', at: [27.0, -19.6] },
      { text: 'Xhosa', at: [28.0, -32.4] }, { text: 'Basutoland', at: [28.3, -30.1] }],
    cities: ['capeTownS', 'durban', 'johannesburg', 'pretoria', 'bloemfontein', 'kimberley', 'bulawayo'],
  },
  {
    title: 'Oceania, 1788–1914', chip: 'Oceania', base: 'pacific',
    caption: 'Britain founded a convict colony at Sydney in 1788 and took New Zealand by the Treaty of Waitangi (1840). Gold (1851) brought a flood of settlers to Australia. Later Britain, France, Germany and the United States divided the Pacific islands; only Tonga kept its independence.',
    view: [105, -48, 235, 24],
    lands: [{ label: 'Australia', color: C.brit, polys: [AUSTRALIA, PAPUA], at: [134.0, -25.0] }, { label: 'New Zealand', color: C.brit, polys: [NEW_ZEALAND], at: [164.0, -44.5] },
      { label: '', color: C.brit, polys: [FIJI] }, { label: '', color: C.fr, polys: [NEW_CALEDONIA] }, { label: 'German New Guinea', color: C.ger, polys: [GER_NEW_GUINEA], at: [150.0, 1.5] },
      { label: '', color: C.dutch, polys: [DUTCH_NEW_GUINEA], faint: true }, { label: 'Hawaiʻi (U.S.)', color: C.us, polys: [HAWAII], at: [204.5, 16.0] }],
    routes: [{ pts: FIRST_FLEET, color: C.brit, arrow: true, label: 'First Fleet, 1788', labelAt: [128.0, -42.0] }],
    tags: [{ text: 'terra nullius', at: [130.0, -30.0] }, { text: 'whalers, sandalwood, sea slugs', at: [200.0, -5.0] }, { text: 'missionaries', at: [200.0, -24.0] }, { text: 'Marshall and Caroline Is. (German)', at: [160.0, 12.0] }],
    cities: ['sydney', 'ballarat', 'waitangi', 'wellington', 'suva', 'tonga', 'apia', 'noumea', 'tahiti', 'honolulu'],
  },
  {
    title: 'The United States in the Pacific and the Caribbean, 1867–1914', chip: 'United States', base: 'pacific',
    caption: 'The United States bought Alaska in 1867 and annexed Hawaiʻi in 1898. War with Spain in 1898 brought Puerto Rico, Guam and the Philippines and made Cuba a protectorate. In 1903 the U.S. backed Panama’s break from Colombia and took the Canal Zone.',
    view: null,
    lands: [{ label: 'Alaska, 1867', color: C.us, polys: [ALASKA], at: [205.0, 57.0] }, { label: 'Hawaiʻi, 1898', color: C.us, polys: [HAWAII], at: [202.5, 26.0] },
      { label: 'Philippines, 1898', color: C.us, polys: [PHILIPPINES_P], at: [134.0, 9.0] }, { label: 'Puerto Rico', color: C.us, polys: [PUERTO_RICO], at: [281.5, 14.8] },
      { label: 'Cuba', color: C.us, polys: [CUBA], faint: true, at: [272.0, 27.5] }, { label: '', color: C.us, polys: [CANAL_ZONE] }],
    routes: [{ pts: DEWEY, color: C.us, arrow: true, label: 'Dewey, 1898', labelAt: [127.0, 24.5] }, { pts: PANAMA_LINK, color: C.us }],
    tags: [{ text: 'UNITED STATES', at: [258.0, 40.0] }, { text: 'Canal Zone, 1903', at: [272.0, 4.0] },     { text: 'Samoa, 1899', at: [192.0, -17.0] }],
    cities: ['manilaP', 'guam', 'honoluluP', 'sanFranciscoP', 'washington', 'havana', 'panamaP', 'hongKongP'],
  },
  {
    title: 'Japan builds an empire, 1872–1910', chip: 'Japan',
    caption: 'Japan settled Hokkaido and took the Kuril Islands (1875) and the Ryukyu Islands (1879). It beat China in 1894–1895 and won Taiwan, then beat Russia in 1904–1905 and won southern Sakhalin and Port Arthur. Korea became a protectorate in 1905 and a colony in 1910.',
    view: [114, 20, 154, 52],
    lands: [{ label: 'Japan', color: C.jp, polys: [JAPAN], at: [139.0, 38.6] }, { label: 'Korea, 1910', color: C.jp, polys: [KOREA], at: [127.8, 40.3] },
      { label: 'Taiwan, 1895', color: C.jp, polys: [TAIWAN], at: [117.8, 23.4] }, { label: '', color: C.jp, polys: [RYUKYU, KURILS, KARAFUTO, KWANTUNG] }],
    routes: [{ pts: JAPAN_KOREA, color: C.jp, arrow: true }, { pts: JAPAN_TAIWAN, color: C.jp, arrow: true }, { pts: JAPAN_PORT_ARTHUR, color: C.jp, arrow: true }],
    tags: [{ text: 'Ryukyu Is., 1879', at: [130.6, 25.0] }, { text: 'Kuril Is., 1875', at: [151.0, 44.6] }, { text: 'Karafuto, 1905', at: [148.6, 48.5] }, { text: 'Hokkaido, 1870s', at: [143.0, 43.4] },
      { text: 'Port Arthur, 1905', at: [118.0, 37.0] }, { text: 'Tsushima, 1905', at: [131.0, 32.6] }, { text: 'MANCHURIA', at: [124.5, 45.0] }, { text: 'RUSSIA', at: [136.0, 48.5] }, { text: 'CHINA', at: [116.5, 33.0] }],
    cities: ['tokyo', 'seoul', 'portArthur', 'mukden', 'vladivostok', 'beijing', 'taipei', 'naha'],
  },
  {
    title: 'Migration in the age of empire, 1820–1914', chip: 'Migration',
    caption: 'About 32 million Europeans moved to the United States between 1800 and 1914, and millions more to Argentina, Canada, Australia and South Africa. About 2.5 million indentured laborers from India, China, Japan, Africa and the Pacific went to plantations in the tropics.',
    view: [-166, -46, 180, 62],
    routes: [{ pts: EUR_US, color: C.eur, arrow: true, label: '32 million to the U.S.', labelAt: [-38.0, 47.5] }, { pts: EUR_ARG, color: C.eur, arrow: true },
      { pts: EUR_AUS, color: C.eur, arrow: true }, { pts: INDIA_CARIB, color: C.ind, arrow: true, label: 'Indian indentured labor', labelAt: [-22.0, -22.0] },
      { pts: INDIA_NATAL, color: C.ind, arrow: true }, { pts: INDIA_MAURITIUS, color: C.ind, arrow: true }, { pts: INDIA_FIJI, color: C.ind, arrow: true },
      { pts: CHINA_SEASIA, color: C.chn, arrow: true }, { pts: CHINA_CALIF, color: C.chn, label: 'Chinese migrants', labelAt: [148.0, 44.0] }, { pts: CHINA_CALIF_E, color: C.chn, arrow: true },
      { pts: CHINA_PERU, color: C.chn, arrow: true }, { pts: JAPAN_HAWAII, color: C.jpm, label: 'Japanese', labelAt: [158.0, 26.5] }, { pts: JAPAN_HAWAII_E, color: C.jpm, arrow: true }],
    tags: [{ text: 'Europeans to temperate lands', at: [-45.0, 30.0] }, { text: 'Asians to tropical plantations', at: [92.0, -30.0] }],
    cities: ['liverpool', 'naples', 'newYork', 'buenosAires', 'calcuttaM', 'madrasM', 'canton', 'portOfSpain', 'durbanM', 'mauritius', 'fiji', 'sydneyM', 'honoluluM', 'lima', 'sanFranciscoM'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
