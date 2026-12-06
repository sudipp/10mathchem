// Chapter 31 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (Ottoman Empire 1800, 1830 and 1914; Russian Empire
// 1801, 1855 and 1914; Qing China and its rebellions 1850–1878; spheres of influence c. 1900; Japan's empire 1910).

const CITIES = {
  // Ottoman Empire and the Black Sea
  istanbul: { name: 'Istanbul', at: [28.98, 41.01], big: true },
  cairo: { name: 'Cairo', at: [31.24, 30.04], big: true, side: 'below' },
  alexandria: { name: 'Alexandria', at: [29.92, 31.2], side: 'left' },
  athens: { name: 'Athens', at: [23.73, 37.98], side: 'left' },
  belgrade: { name: 'Belgrade', at: [20.46, 44.82], side: 'left' },
  bucharest: { name: 'Bucharest', at: [26.1, 44.43] },
  sofia: { name: 'Sofia', at: [23.32, 42.7], side: 'left' },
  sarajevo: { name: 'Sarajevo', at: [18.41, 43.86], side: 'left' },
  algiers: { name: 'Algiers', at: [3.06, 36.75] },
  tunis: { name: 'Tunis', at: [10.17, 36.81] },
  tripoli: { name: 'Tripoli', at: [13.19, 32.89], side: 'below' },
  damascus: { name: 'Damascus', at: [36.29, 33.51] },
  baghdad: { name: 'Baghdad', at: [44.36, 33.31] },
  jerusalem: { name: 'Jerusalem', at: [35.21, 31.77], side: 'left' },
  konya: { name: 'Konya', at: [32.49, 37.87] },
  smyrna: { name: 'Smyrna', at: [27.14, 38.42], side: 'left' },
  toulon: { name: 'Toulon', at: [5.93, 43.12], side: 'below' },
  vienna: { name: 'Vienna', at: [16.37, 48.21] },
  sevastopol: { name: 'Sevastopol', at: [33.52, 44.62], big: true, side: 'left' },
  odessa: { name: 'Odessa', at: [30.73, 46.48] },
  varna: { name: 'Varna', at: [27.91, 43.21], side: 'left' },
  sinop: { name: 'Sinop', at: [35.15, 42.03], side: 'below' },
  kars: { name: 'Kars', at: [43.1, 40.6], side: 'below' },
  tiflis: { name: 'Tiflis', at: [44.79, 41.72] },
  // Russian Empire
  stPetersburg: { name: 'St. Petersburg', at: [30.32, 59.94], big: true },
  moscow: { name: 'Moscow', at: [37.62, 55.76], big: true },
  warsaw: { name: 'Warsaw', at: [21.01, 52.23] },
  kiev: { name: 'Kiev', at: [30.52, 50.45], side: 'below' },
  tashkent: { name: 'Tashkent', at: [69.24, 41.3], side: 'below' },
  omsk: { name: 'Omsk', at: [73.37, 54.98] },
  irkutsk: { name: 'Irkutsk', at: [104.3, 52.29], side: 'below' },
  vladivostok: { name: 'Vladivostok', at: [131.89, 43.12], big: true },
  // China
  beijing: { name: 'Beijing', at: [116.4, 39.9], big: true, side: 'left' },
  tianjin: { name: 'Tianjin', at: [117.2, 39.13] },
  nanjing: { name: 'Nanjing', at: [118.8, 32.06], big: true },
  shanghai: { name: 'Shanghai', at: [121.47, 31.23] },
  ningbo: { name: 'Ningbo', at: [121.55, 29.87] },
  fuzhou: { name: 'Fuzhou', at: [119.3, 26.08] },
  xiamen: { name: 'Xiamen (Amoy)', at: [118.09, 24.48] },
  guangzhou: { name: 'Guangzhou (Canton)', at: [113.26, 23.13], big: true, side: 'left' },
  canton: { name: 'Guangzhou', at: [113.26, 23.13], side: 'left' },
  hongKong: { name: 'Hong Kong, 1842', at: [114.17, 22.28], side: 'below' },
  hongKongW: { name: 'Hong Kong', at: [114.17, 22.28], side: 'below' },
  wuhan: { name: 'Wuhan', at: [114.3, 30.59], side: 'left' },
  changsha: { name: 'Changsha', at: [112.94, 28.23], side: 'left' },
  dali: { name: 'Dali', at: [100.23, 25.6], side: 'left' },
  lanzhou: { name: 'Lanzhou', at: [103.83, 36.06] },
  qingdao: { name: 'Qingdao', at: [120.38, 36.07], side: 'left' },
  weihaiwei: { name: 'Weihaiwei', at: [122.12, 37.51] },
  portArthur: { name: 'Port Arthur', at: [121.26, 38.81] },
  mukden: { name: 'Mukden', at: [123.43, 41.8] },
  calcutta: { name: 'Calcutta', at: [88.36, 22.57], big: true, side: 'left' },
  patna: { name: 'Patna (opium)', at: [85.14, 25.6], side: 'left' },
  singapore: { name: 'Singapore', at: [103.82, 1.35], side: 'below' },
  hanoi: { name: 'Hanoi', at: [105.85, 21.03], side: 'left' },
  seoul: { name: 'Seoul', at: [126.98, 37.57] },
  // Japan
  edo: { name: 'Edo (Tokyo)', at: [139.69, 35.69], big: true },
  tokyo: { name: 'Tokyo', at: [139.69, 35.69], big: true },
  kyoto: { name: 'Kyoto', at: [135.77, 35.01], big: true, side: 'left' },
  nagasaki: { name: 'Nagasaki', at: [129.87, 32.75], side: 'left' },
  shimoda: { name: 'Shimoda', at: [138.94, 34.68], side: 'below' },
  hakodate: { name: 'Hakodate', at: [140.73, 41.77] },
  kagoshima: { name: 'Kagoshima', at: [130.56, 31.6], side: 'left' },
  shimonoseki: { name: 'Shimonoseki', at: [130.94, 33.96] },
  naha: { name: 'Naha (Okinawa)', at: [127.68, 26.21], side: 'left' },
}

// ---------- territories ----------
const OTTOMAN_1800 = [[15.8, 45.2], [19.0, 44.9], [20.5, 44.8], [22.2, 44.6], [23.0, 45.3], [25.5, 45.5], [26.3, 45.9], [26.0, 46.6], [25.3, 47.4], [26.4, 48.3], [28.8, 47.9], [29.6, 46.8], [30.2, 46.2],
  [31.0, 44.5], [33.0, 43.2], [40.5, 42.2], [41.6, 41.6], [42.6, 41.5], [43.5, 41.1], [44.0, 40.0], [44.3, 39.6], [44.8, 37.2], [45.5, 35.6], [46.0, 33.2], [47.6, 31.5], [48.6, 30.0],
  [46.5, 29.2], [43.0, 30.5], [40.0, 32.0], [38.0, 29.5], [39.5, 25.5], [40.5, 22.0], [36.0, 22.0], [25.0, 22.0], [15.0, 23.0], [10.0, 25.0], [9.5, 30.5], [3.0, 30.5], [-1.0, 32.0], [-1.8, 35.0],
  [-1.9, 36.2], [8.0, 38.0], [11.8, 37.2], [14.0, 35.2], [17.0, 37.0], [19.0, 39.8], [19.0, 41.5], [18.5, 42.4], [17.6, 43.0], [16.5, 43.6], [16.0, 44.3]]
const GREECE_1830 = [[20.6, 39.2], [23.2, 39.3], [24.8, 38.6], [24.2, 37.2], [23.5, 36.0], [21.5, 36.5], [20.6, 38.4]]
const SERBIA_1830 = [[19.2, 44.85], [20.5, 44.8], [22.2, 44.6], [22.6, 44.0], [22.2, 43.5], [21.0, 43.2], [20.0, 43.4], [19.3, 44.0]]
const ALGERIA = [[-1.8, 35.0], [-1.6, 32.0], [3.0, 29.0], [8.6, 30.0], [8.3, 33.0], [8.3, 37.2], [-1.9, 36.2]]
const EGYPT = [[25.0, 31.7], [25.0, 22.0], [36.0, 22.0], [34.9, 29.4], [34.2, 31.3], [33.0, 32.2], [28.0, 32.0]]
const RUSSIA_SW = [[21.0, 55.9], [22.8, 54.9], [23.6, 53.9], [23.5, 52.3], [24.1, 50.8], [26.0, 50.0], [26.6, 48.4], [28.2, 46.4], [28.2, 45.5], [29.7, 45.2], [31.0, 44.5], [33.0, 43.6], [36.6, 44.3],
  [38.5, 43.6], [40.0, 43.2], [41.6, 41.6], [42.6, 41.5], [43.5, 41.1], [44.3, 39.6], [46.5, 38.9], [48.9, 38.4], [50.0, 40.0], [52.0, 46.0], [52.0, 57.0], [21.0, 57.0]]
const OTTOMAN_1914 = [[26.05, 40.6], [26.05, 40.75], [26.4, 41.2], [26.55, 41.7], [27.4, 42.0], [28.0, 42.0], [29.0, 42.5], [41.4, 41.9], [41.6, 41.5], [42.5, 41.4], [42.6, 40.8], [43.6, 40.0], [44.3, 39.6],
  [44.8, 37.2], [45.5, 35.6], [46.0, 33.2], [47.6, 31.5], [48.6, 30.0], [47.5, 29.5], [46.5, 29.2], [43.0, 30.5], [40.0, 32.0], [38.0, 29.5], [39.5, 25.5], [40.5, 22.0], [38.5, 22.0], [36.5, 26.0],
  [34.9, 29.4], [34.2, 31.3], [34.3, 32.5], [35.0, 34.0], [35.6, 35.9], [34.0, 36.3], [30.0, 36.0], [28.0, 36.5], [27.0, 37.5], [26.8, 39.0], [26.0, 40.0]]
const BALKAN_STATES = [[19.0, 44.9], [20.5, 44.8], [22.2, 44.6], [23.0, 45.3], [25.5, 45.5], [26.3, 45.9], [26.0, 46.6], [25.3, 47.4], [26.6, 48.2], [28.2, 46.4], [28.2, 45.5], [29.7, 45.2], [29.0, 43.5],
  [28.5, 42.0], [27.4, 42.0], [26.55, 41.7], [26.4, 41.2], [26.05, 40.75], [25.8, 40.4], [25.6, 39.0], [26.5, 36.5], [26.5, 34.5], [22.0, 35.5], [19.5, 39.5], [19.0, 41.5], [18.5, 42.4],
  [19.0, 43.0], [19.4, 43.4], [19.3, 44.0]]
const BOSNIA = [[15.8, 45.2], [19.0, 44.9], [19.3, 44.0], [19.4, 43.4], [19.0, 43.0], [18.5, 42.45], [17.6, 43.0], [16.5, 43.6], [16.0, 44.3]]
const FRENCH_NA = [[-1.8, 35.0], [-1.6, 32.0], [3.0, 29.0], [9.5, 30.2], [11.5, 33.2], [11.5, 35.5], [11.0, 37.6], [-1.9, 36.2]]
const LIBYA = [[11.5, 33.2], [9.5, 30.2], [10.0, 22.0], [25.0, 22.0], [25.0, 31.7], [20.0, 33.5], [12.0, 34.0]]
const CYPRUS = [[32.0, 34.4], [34.8, 34.4], [34.8, 35.8], [32.0, 35.8]]
const RUSSIA_1853 = [[21.0, 55.9], [22.8, 54.9], [23.6, 53.9], [23.5, 52.3], [24.1, 50.8], [26.0, 50.0], [26.6, 48.4], [28.2, 46.4], [28.2, 45.5], [29.7, 45.2], [31.0, 44.5], [33.0, 43.6], [36.6, 44.3],
  [38.5, 43.6], [40.0, 43.2], [41.6, 41.9], [42.6, 41.6], [43.5, 41.1], [44.3, 39.6], [46.5, 38.9], [48.9, 38.4], [50.0, 40.0], [52.0, 46.0], [52.0, 57.0], [21.0, 57.0]]
const OTTOMAN_1853 = [[19.0, 44.9], [20.5, 44.8], [22.2, 44.6], [23.0, 45.3], [25.5, 45.5], [26.3, 45.9], [26.0, 46.6], [25.3, 47.4], [26.6, 48.2], [28.2, 46.4], [28.2, 45.5], [29.7, 45.2], [31.0, 44.5],
  [33.0, 43.2], [40.5, 42.2], [41.6, 41.9], [42.6, 41.6], [43.5, 41.1], [44.3, 39.6], [44.8, 37.2], [45.5, 35.0], [38.0, 35.0], [35.6, 35.9], [34.0, 36.3], [30.0, 36.0], [28.0, 36.5], [24.0, 36.0],
  [24.8, 38.6], [23.2, 39.3], [20.6, 39.2], [19.0, 39.8], [19.0, 41.5], [18.5, 42.4], [17.6, 43.0], [16.5, 43.6], [16.0, 44.3], [15.8, 45.2]]
const PRINCIPALITIES = [[22.2, 44.6], [23.0, 45.3], [25.5, 45.5], [26.3, 45.9], [26.0, 46.6], [25.3, 47.4], [26.6, 48.2], [28.2, 46.4], [28.2, 45.5], [29.7, 45.2], [28.0, 44.2], [26.0, 43.7], [23.0, 43.8]]
const RUSSIA_1801 = [[21.0, 55.9], [22.8, 54.9], [23.6, 53.9], [23.5, 52.3], [24.1, 50.8], [26.0, 50.0], [26.4, 48.5], [28.8, 47.9], [29.6, 46.8], [30.2, 46.2], [31.0, 45.0], [33.0, 44.2], [36.6, 44.8],
  [38.5, 45.1], [41.0, 45.0], [42.5, 44.4], [44.6, 43.6], [47.6, 44.0], [50.0, 46.0], [51.9, 47.1], [51.4, 51.2], [55.1, 51.6], [58.6, 51.0], [61.5, 52.5], [65.0, 54.0], [69.0, 54.6], [73.4, 54.3],
  [76.9, 52.3], [80.2, 50.3], [84.0, 50.0], [87.5, 49.2], [90.0, 50.5], [96.0, 50.6], [102.0, 50.4], [106.4, 50.3], [110.0, 49.3], [114.5, 50.0], [117.0, 49.7], [119.5, 50.5], [121.5, 53.3],
  [124.0, 53.6], [127.0, 55.3], [132.0, 55.3], [135.5, 54.6], [137.5, 54.0], [139.0, 55.0], [152.0, 54.5], [155.0, 50.5], [157.5, 50.5], [165.0, 54.0], [180.0, 62.0], [180.0, 78.0], [30.0, 78.0],
  [31.0, 69.8], [29.5, 67.5], [30.5, 65.0], [30.0, 62.5], [28.5, 61.5], [27.0, 60.5], [26.5, 59.9], [21.5, 59.0], [20.5, 57.0]]
const FINLAND = [[19.5, 60.0], [21.0, 63.0], [24.0, 65.8], [23.6, 67.5], [21.0, 69.0], [25.0, 68.7], [28.5, 69.0], [29.5, 67.5], [30.5, 65.0], [30.0, 62.5], [28.5, 61.5], [27.0, 60.5], [26.5, 59.9], [22.0, 59.5]]
const POLAND = [[17.8, 51.8], [18.4, 52.5], [19.2, 53.1], [20.0, 53.2], [22.0, 53.3], [22.7, 54.3], [22.8, 54.9], [23.6, 53.9], [23.5, 52.3], [24.1, 50.8], [21.9, 50.4], [19.5, 50.4], [18.6, 51.0]]
const BESSARABIA = [[26.6, 48.4], [28.2, 46.4], [28.2, 45.5], [29.7, 45.2], [30.2, 46.2], [29.6, 46.8], [28.8, 47.9], [26.4, 48.5]]
const CAUCASUS = [[36.6, 44.8], [38.5, 45.1], [41.0, 45.0], [42.5, 44.4], [44.6, 43.6], [47.6, 44.0], [49.5, 41.0], [48.9, 38.4], [46.5, 38.9], [44.8, 39.7], [43.6, 40.3], [42.6, 41.5], [41.6, 41.9], [37.0, 44.4]]
const KAZAKH = [[51.9, 47.1], [53.0, 45.0], [55.0, 45.0], [58.5, 45.5], [61.5, 46.0], [65.5, 44.8], [70.0, 45.0], [74.0, 44.5], [77.0, 43.2], [80.5, 44.8], [82.5, 47.0], [85.5, 47.0], [87.5, 49.2], [84.0, 50.0],
  [80.2, 50.3], [76.9, 52.3], [73.4, 54.3], [69.0, 54.6], [65.0, 54.0], [61.5, 52.5], [58.6, 51.0], [55.1, 51.6], [51.4, 51.2]]
const TURKESTAN = [[53.0, 45.0], [55.0, 45.0], [58.5, 45.5], [61.5, 46.0], [65.5, 44.8], [70.0, 45.0], [74.0, 44.5], [77.0, 43.2], [80.5, 44.8], [80.0, 42.2], [78.0, 41.4], [75.5, 40.5], [74.0, 39.5],
  [74.9, 37.4], [72.0, 37.0], [70.0, 37.5], [67.8, 37.2], [64.5, 37.1], [62.3, 35.3], [60.5, 36.6], [57.0, 38.2], [54.0, 37.3], [53.5, 37.5], [52.5, 41.0]]
const AMUR = [[121.5, 53.3], [125.0, 53.0], [127.5, 50.2], [130.5, 48.9], [132.5, 47.7], [135.0, 48.4], [133.5, 46.0], [133.0, 45.0], [131.0, 44.8], [131.0, 43.2], [130.6, 42.4], [131.0, 42.0],
  [137.0, 44.0], [140.3, 48.0], [141.0, 52.3], [139.0, 55.0], [137.5, 54.0], [135.5, 54.6], [132.0, 55.3], [127.0, 55.3], [124.0, 53.6]]
const MANCHURIA = [[119.5, 50.5], [121.5, 53.3], [125.0, 53.0], [127.5, 50.2], [130.5, 48.9], [132.5, 47.7], [135.0, 48.4], [133.5, 46.0], [133.0, 45.0], [131.0, 44.8], [131.0, 43.2], [130.6, 42.4],
  [128.0, 41.8], [124.4, 40.0], [121.2, 38.7], [120.8, 40.5], [119.5, 41.0], [118.5, 42.5], [119.0, 45.5], [117.5, 46.5]]
const BENGAL = [[83.0, 24.0], [83.5, 26.8], [86.0, 27.2], [88.2, 26.5], [89.8, 25.0], [92.0, 22.0], [89.5, 20.5], [87.0, 21.0], [85.0, 22.5]]
const QING_EAST = [[97.5, 28.5], [98.5, 25.0], [97.8, 24.0], [99.5, 22.0], [101.5, 21.2], [104.0, 22.8], [106.0, 22.8], [108.0, 21.5], [111.0, 17.5], [116.0, 20.0], [123.0, 26.0], [123.0, 32.0],
  [124.0, 38.0], [124.4, 40.0], [119.0, 42.5], [112.0, 42.5], [104.0, 42.0], [97.0, 42.5], [94.0, 37.0], [96.0, 33.0]]
const TAIPING = [[114.0, 30.8], [116.5, 31.6], [118.0, 32.6], [119.5, 32.4], [121.0, 31.6], [121.8, 30.5], [120.5, 29.0], [119.0, 28.5], [117.0, 28.8], [115.5, 29.5]]
const NIAN = [[113.5, 33.0], [114.0, 35.2], [116.5, 36.0], [118.8, 34.8], [118.0, 33.0], [116.0, 32.6]]
const YUNNAN = [[98.8, 23.0], [98.6, 26.5], [101.0, 27.5], [104.0, 26.5], [104.5, 23.5], [101.5, 22.3]]
const TUNGAN = [[97.0, 39.0], [102.0, 40.0], [107.0, 38.0], [110.0, 35.5], [108.0, 33.5], [104.0, 34.0], [100.5, 36.0]]
const SPHERE_RUSSIA = MANCHURIA
const SPHERE_GERMANY = [[115.8, 36.2], [116.5, 38.0], [118.5, 38.0], [123.0, 37.5], [120.0, 35.0], [118.6, 34.6], [116.3, 34.6]]
const SPHERE_BRITAIN = [[103.0, 31.0], [106.0, 32.5], [110.0, 32.3], [113.0, 31.8], [116.0, 32.6], [118.6, 33.8], [121.5, 32.5], [122.5, 30.5], [120.5, 28.7], [116.5, 28.3], [113.0, 26.8], [109.0, 27.6], [105.0, 28.2]]
const SPHERE_FRANCE = [[98.0, 24.5], [99.0, 28.0], [101.0, 28.5], [104.5, 27.2], [109.0, 26.0], [111.5, 24.5], [111.5, 20.0], [108.0, 21.5], [106.0, 22.8], [104.0, 22.8], [102.0, 21.5], [101.0, 21.5], [99.5, 22.0]]
const SPHERE_JAPAN = [[116.2, 24.0], [117.5, 23.0], [120.8, 25.5], [120.8, 27.2], [118.5, 28.3], [116.5, 26.5]]
const KOREA = [[124.4, 40.0], [128.0, 41.8], [130.6, 42.4], [131.5, 38.0], [129.5, 34.5], [125.0, 33.5], [124.0, 37.5]]
const TAIWAN = [[119.3, 21.7], [122.6, 21.7], [122.6, 25.6], [119.3, 25.6]]
const INDOCHINA = [[100.0, 20.5], [102.0, 22.5], [104.0, 22.8], [106.0, 22.8], [108.0, 21.5], [110.0, 18.0], [109.5, 11.0], [106.0, 8.0], [102.5, 10.0], [102.5, 12.0], [105.5, 14.3], [105.0, 16.0],
  [104.5, 17.5], [102.5, 18.0], [100.5, 19.5]]
const BURMA = [[92.2, 20.5], [93.5, 24.0], [95.0, 26.5], [97.5, 28.3], [98.5, 25.5], [97.8, 24.0], [99.5, 22.0], [101.0, 21.5], [100.0, 20.0], [98.5, 16.5], [98.5, 13.0], [98.6, 9.5], [96.0, 14.0],
  [94.0, 16.0], [93.0, 19.0]]
const BOXERS = [[114.5, 35.0], [114.5, 40.5], [117.5, 40.5], [118.5, 38.5], [117.5, 36.0], [116.0, 34.8]]
const SATSUMA = [[129.4, 31.0], [129.9, 32.4], [131.3, 32.2], [131.4, 31.2], [130.7, 30.8]]
const CHOSHU = [[130.7, 33.9], [131.4, 34.75], [132.3, 34.6], [132.2, 33.9], [131.2, 33.7]]
const JAPAN_HOME = [[129.0, 31.0], [129.2, 34.6], [131.0, 35.5], [135.5, 36.0], [138.0, 38.5], [139.5, 40.5], [139.7, 42.3], [141.5, 45.7], [145.8, 44.5], [146.0, 42.8], [143.2, 41.8], [142.5, 38.5],
  [141.2, 35.2], [139.5, 34.4], [136.0, 33.3], [132.5, 32.6], [131.8, 31.0], [130.5, 30.6]]
const RYUKYU = [[126.5, 24.0], [128.5, 25.5], [130.5, 28.8], [129.5, 29.5], [127.0, 27.0], [123.5, 24.8]]
const SAKHALIN_S = [[141.0, 46.0], [141.6, 50.0], [144.0, 50.0], [143.9, 46.0], [142.0, 45.8]]
const KWANTUNG = [[120.9, 38.6], [121.0, 39.6], [122.6, 39.6], [122.4, 38.7]]

// ---------- routes ----------
const NAPOLEON = [[5.93, 43.0], [7.5, 40.5], [10.5, 37.8], [14.5, 35.9], [22.0, 33.5], [29.8, 31.4]]
const ALI_ARMY = [[31.2, 30.3], [33.5, 31.0], [35.0, 32.5], [36.3, 33.6], [36.6, 35.5], [36.2, 36.8], [34.5, 37.2], [32.6, 37.8]]
const RUSSIA_DANUBE = [[29.2, 47.2], [27.8, 46.3], [26.6, 45.0], [26.2, 44.6]]
const ALLIED_FLEETS = [[23.0, 36.0], [25.0, 38.3], [26.2, 40.1], [28.8, 41.0], [29.3, 41.4], [28.3, 42.6], [28.2, 43.0]]
const ALLIED_CRIMEA = [[28.3, 43.3], [30.5, 44.2], [32.5, 44.9], [33.4, 45.0]]
const TRANS_SIBERIAN = [[37.62, 55.76], [44.0, 56.3], [49.1, 55.8], [56.2, 58.0], [60.6, 56.84], [65.5, 57.15], [73.37, 54.98], [82.9, 55.0], [92.9, 56.0], [104.3, 52.29], [107.6, 51.8], [113.5, 52.0],
  [119.0, 52.5], [124.5, 53.0], [127.5, 50.3], [135.07, 48.48], [133.2, 45.0], [131.89, 43.12]]
const CHINESE_EASTERN = [[117.5, 49.6], [122.0, 47.5], [126.63, 45.75], [129.5, 44.6], [131.89, 43.12]]
const OPIUM_ROUTE = [[88.2, 21.6], [90.0, 17.0], [94.5, 10.0], [98.5, 6.5], [100.8, 3.0], [103.8, 1.15], [105.5, 3.5], [109.5, 10.5], [112.0, 17.0], [113.8, 22.0]]
const BRITISH_FLEET = [[114.4, 22.0], [118.4, 24.2], [120.0, 26.0], [122.3, 29.8], [122.2, 31.2], [121.0, 31.8], [119.5, 32.25], [118.9, 32.1]]
const TAIPING_MARCH = [[110.1, 23.4], [110.3, 25.3], [111.6, 26.5], [113.0, 28.2], [113.5, 29.5], [114.3, 30.59], [116.0, 29.8], [117.0, 30.6], [118.8, 32.06]]
const NORTHERN_EXPEDITION = [[118.6, 32.3], [117.2, 33.6], [115.5, 34.0], [114.3, 34.8], [114.6, 36.4], [115.6, 37.8], [116.9, 38.8]]
const RELIEF_1900 = [[117.9, 38.98], [117.2, 39.13], [116.5, 39.85]]
const PERRY = [[114.3, 22.1], [117.5, 23.0], [119.6, 24.5], [121.0, 26.0], [124.0, 26.2], [127.5, 26.1], [130.0, 28.0], [133.0, 31.0], [136.5, 33.3], [139.0, 34.3], [139.75, 35.1]]
const PERRY_1854 = [[139.85, 35.0], [140.5, 37.5], [141.6, 40.5], [140.9, 41.6]]
const JAPAN_TO_PORT_ARTHUR = [[129.5, 34.4], [126.0, 35.0], [124.0, 37.0], [122.0, 38.5]]
const BALTIC_FLEET = [[118.0, 18.0], [122.0, 22.5], [125.5, 28.0], [128.0, 31.5], [129.5, 33.9]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { ottoman: '#B5482A', lost: '#6E5A8F', balkan: '#4E7A55', egypt: '#C99A3D', france: '#2E6E9A', britain: '#C99A3D', russia: '#4E7A55', russia2: '#C99A3D', russia3: '#6E5A8F', qing: '#C99A3D', taiping: '#B5482A', nian: '#6E5A8F', muslim: '#4E7A55', japan: '#B5482A', germany: '#4B5563', usa: '#2E6E9A', opium: '#7A3B22', sea: '#2E6E9A', italy: '#4E7A55', austria: '#8A6D3B' }
const STEPS = [
  {
    title: 'The Ottoman Empire loses ground, 1798–1840', chip: 'Ottoman losses', base: 'mediterranean',
    caption: 'In 1800 the Ottoman Empire still stretched from the Danube to the Persian Gulf and across North Africa. Napoleon invaded Egypt in 1798. Serbia won self-rule, Greece independence in 1830, and France took Algeria. Muhammad Ali’s Egypt went its own way, and in 1832 his army beat the sultan’s at Konya.',
    view: [-3, 24, 50, 48],
    lands: [{ label: 'Ottoman Empire, 1800', color: C.ottoman, polys: [OTTOMAN_1800], faint: true, at: [42.0, 36.5] },
      { label: 'Greece, 1830', color: C.lost, polys: [GREECE_1830], at: [18.6, 37.2] }, { label: 'Serbia', color: C.lost, polys: [SERBIA_1830], at: [21.0, 46.3] },
      { label: 'French Algeria, 1830', color: C.france, polys: [ALGERIA], at: [3.5, 31.0] }, { label: 'Muhammad Ali’s Egypt', color: C.egypt, polys: [EGYPT], at: [28.6, 26.6] },
      { label: 'Russia', color: C.russia, polys: [RUSSIA_SW], faint: true, at: [36.0, 47.5] }],
    routes: [{ pts: NAPOLEON, color: C.france, dashed: true, arrow: true, label: 'Napoleon, 1798', labelAt: [15.0, 32.8] },
      { pts: ALI_ARMY, color: C.egypt, arrow: true, label: 'Muhammad Ali’s army, 1832', labelAt: [39.5, 31.2] }],
    tags: [{ text: 'sultan’s army beaten, 1832', at: [31.5, 39.0] }, { text: 'Greek revolt, 1821–30', at: [17.0, 38.9] }],
    cities: ['istanbul', 'cairo', 'alexandria', 'athens', 'belgrade', 'algiers', 'tunis', 'damascus', 'baghdad', 'konya', 'toulon'],
  },
  {
    title: 'The Ottoman Empire shrinks, 1878–1914', chip: 'Ottoman 1914', base: 'mediterranean',
    caption: 'By 1914 the Balkan peoples had won independent states, Austria-Hungary had taken Bosnia, France held Algeria and Tunisia, Britain held Egypt and Cyprus, and Italy took Libya in 1911–1912. The empire kept Anatolia, the Arab lands and a corner of Europe around Istanbul.',
    view: [-3, 24, 50, 48],
    lands: [{ label: 'Ottoman Empire, 1914', color: C.ottoman, polys: [OTTOMAN_1914], at: [33.5, 39.4] }, { label: 'Balkan states, 1878–1913', color: C.balkan, polys: [BALKAN_STATES], at: [26.5, 47.3] },
      { label: 'Austria: Bosnia', color: C.austria, polys: [BOSNIA], at: [11.0, 45.4] }, { label: 'France: 1830, 1881', color: C.france, polys: [FRENCH_NA], at: [3.5, 31.0] },
      { label: 'Italy, 1911–12', color: C.italy, polys: [LIBYA], at: [17.5, 27.5] }, { label: 'Britain: Egypt, 1882', color: C.britain, polys: [EGYPT], at: [29.4, 26.6] }, { label: '', color: C.britain, polys: [CYPRUS] }],
    tags: [{ text: 'Cyprus: Britain, 1878', at: [29.0, 34.0] }, { text: 'Balkan Wars, 1912–13', at: [21.6, 39.9] }, { text: 'Suez Canal, 1869', at: [36.2, 29.0] }, { text: 'Young Turks, 1908', at: [31.0, 41.8] }],
    cities: ['istanbul', 'cairo', 'athens', 'belgrade', 'bucharest', 'sofia', 'sarajevo', 'tunis', 'tripoli', 'damascus', 'baghdad', 'smyrna', 'jerusalem'],
  },
  {
    title: 'The Crimean War, 1853–1856', chip: 'Crimean War', base: 'mediterranean',
    caption: 'Russia occupied the Ottoman principalities on the Danube in 1853 and sank an Ottoman fleet at Sinop. Britain and France joined the Ottomans, gathered at Varna, and landed in the Crimea in 1854. After a year-long siege, Sevastopol fell in 1855. Russia’s defeat led Alexander II to reform.',
    view: [21, 38, 46, 50],
    lands: [{ label: 'Russia', color: C.russia, polys: [RUSSIA_1853], at: [36.5, 48.6] }, { label: 'Ottoman Empire', color: C.ottoman, polys: [OTTOMAN_1853], at: [33.8, 39.3] },
      { label: '', color: C.russia2, polys: [PRINCIPALITIES], faint: true }],
    routes: [{ pts: RUSSIA_DANUBE, color: C.russia, arrow: true, label: 'Russian army, 1853', labelAt: [25.3, 47.6] },
      { pts: ALLIED_FLEETS, color: C.britain, arrow: true, label: 'British and French', labelAt: [24.0, 41.6] },
      { pts: ALLIED_CRIMEA, color: C.britain, arrow: true, label: 'landing, 1854', labelAt: [30.6, 45.1] }],
    tags: [{ text: 'Siege of Sevastopol, 1854–55', at: [35.5, 43.4] }, { text: 'Sinop, 1853', at: [35.2, 41.0] }, { text: 'Danube principalities', at: [25.2, 43.1] }, { text: 'Kars, 1855', at: [43.0, 39.4] }],
    cities: ['sevastopol', 'odessa', 'istanbul', 'varna', 'bucharest', 'sinop', 'kars', 'tiflis'],
  },
  {
    title: 'The Russian Empire, 1801–1914', chip: 'Russian Empire',
    caption: 'Russia grew all through the 1800s: Finland, Poland, Bessarabia and the Caucasus by 1830, the Kazakh steppe by 1855, then central Asia and the Amur lands taken from China. Witte’s Trans-Siberian Railroad (1891–1904) linked Moscow to Vladivostok. Nationalist anger simmered in Poland, the Baltic, Ukraine and Georgia.',
    view: [12, 34, 145, 74],
    lands: [{ label: 'Russia, 1801', color: C.russia, polys: [RUSSIA_1801], at: [92.0, 66.0] },
      { label: 'Gains to 1855', color: C.russia2, polys: [FINLAND, POLAND, BESSARABIA, CAUCASUS, KAZAKH], at: [66.0, 48.5] },
      { label: 'Gains to 1914', color: C.russia3, polys: [TURKESTAN, AMUR], at: [60.0, 37.0] }],
    routes: [{ pts: TRANS_SIBERIAN, color: C.ottoman, label: 'Trans-Siberian Railroad', labelAt: [88.0, 57.5] }, { pts: CHINESE_EASTERN, color: C.ottoman, dashed: true }],
    tags: [{ text: 'Amur lands, 1858–60', at: [130.0, 53.0] }, { text: 'Poland', at: [20.5, 49.3] }, { text: 'Georgia', at: [41.0, 39.2] }, { text: 'Manchuria', at: [124.0, 46.3] }],
    cities: ['stPetersburg', 'moscow', 'warsaw', 'kiev', 'tiflis', 'tashkent', 'omsk', 'irkutsk', 'vladivostok'],
  },
  {
    title: 'Opium and the Opium War, 1839–1842', chip: 'Opium War',
    caption: 'Opium grown in British India was shipped to China and sold for silver, which bought tea. When Lin Zexu destroyed the opium at Canton in 1839, British warships attacked the coast and sailed up the Yangzi to Nanjing. The Treaty of Nanjing (1842) gave Britain Hong Kong and opened five ports.',
    view: [80, 0, 128, 38],
    lands: [{ label: 'British Bengal', color: C.britain, polys: [BENGAL], at: [85.5, 28.4] }, { label: 'Qing China', color: C.qing, polys: [QING_EAST], faint: true, at: [106.0, 33.0] }],
    routes: [{ pts: OPIUM_ROUTE, color: C.opium, arrow: true, label: 'opium', labelAt: [95.0, 6.6] },
      { pts: BRITISH_FLEET, color: C.britain, arrow: true, label: 'British fleet, 1840–42', labelAt: [129.0, 28.6] }],
    tags: [{ text: 'tea, silk → Britain', at: [107.5, 16.0] }, { text: 'treaty ports, 1842', at: [125.5, 23.7] }],
    cities: ['calcutta', 'patna', 'singapore', 'guangzhou', 'hongKong', 'xiamen', 'fuzhou', 'ningbo', 'shanghai', 'nanjing', 'beijing'],
  },
  {
    title: 'Rebellions in China, 1850–1878', chip: 'Rebellions',
    caption: 'Hong Xiuquan’s Taipings marched from Guangxi to Nanjing, their capital from 1853 to 1864, and sent an army north toward Beijing. At the same time the Nian rose in the north, Muslims in Yunnan and the Tungan (Hui) in the northwest. The Taiping war alone killed 20 to 30 million people.',
    view: [94, 20, 126, 42],
    lands: [{ label: 'Taiping', color: C.taiping, polys: [TAIPING], at: [123.6, 29.4] }, { label: 'Nian', color: C.nian, polys: [NIAN], at: [112.0, 34.4] },
      { label: 'Muslim rebellion', color: C.muslim, polys: [YUNNAN], at: [100.5, 21.0] }, { label: 'Tungan rebellion', color: C.muslim, polys: [TUNGAN], at: [101.0, 40.6] }],
    routes: [{ pts: TAIPING_MARCH, color: C.taiping, arrow: true, label: 'Taiping march, 1851–53', labelAt: [109.4, 27.0] },
      { pts: NORTHERN_EXPEDITION, color: C.taiping, dashed: true, arrow: true, label: 'Northern Expedition', labelAt: [111.6, 37.4] }],
    tags: [{ text: 'Heavenly Capital, 1853–64', at: [123.0, 32.8] }, { text: 'turned back, 1855', at: [119.5, 37.7] }],
    cities: ['beijing', 'tianjin', 'nanjing', 'shanghai', 'wuhan', 'changsha', 'canton', 'dali', 'lanzhou'],
  },
  {
    title: 'Spheres of influence and the Boxers, 1885–1901', chip: 'Spheres',
    caption: 'China lost Vietnam to France, Burma to Britain and Korea and Taiwan to Japan. After 1895 the powers divided China into spheres of influence: Russia in Manchuria, Germany in Shandong, Britain in the Yangzi valley, France in the south and Japan in Fujian. In 1900 the Boxers besieged the foreign embassies in Beijing until foreign armies marched in.',
    view: [94, 12, 138, 48],
    lands: [{ label: 'Russia', color: C.russia, polys: [SPHERE_RUSSIA], at: [127.0, 46.5] }, { label: 'Germany', color: C.germany, polys: [SPHERE_GERMANY], at: [125.0, 34.4] },
      { label: 'Britain', color: C.britain, polys: [SPHERE_BRITAIN, BURMA], at: [110.5, 30.0] }, { label: 'France', color: C.france, polys: [SPHERE_FRANCE, INDOCHINA], at: [104.0, 16.0] },
      { label: 'Japan', color: C.japan, polys: [SPHERE_JAPAN, TAIWAN, KOREA], at: [127.5, 27.5] }, { label: 'Boxers', color: '#7A3B22', polys: [BOXERS], faint: true, at: [109.0, 36.6] }],
    routes: [{ pts: RELIEF_1900, color: C.usa, arrow: true }],
    tags: [{ text: 'embassies besieged, 1900', at: [111.5, 41.6] }, { text: 'Burma, 1885', at: [93.5, 14.6] }, { text: 'Korea, 1895–1910', at: [134.0, 40.6] }, { text: 'Taiwan, 1895', at: [126.4, 22.8] }],
    cities: ['beijing', 'portArthur', 'qingdao', 'shanghai', 'hongKongW', 'hanoi', 'seoul'],
  },
  {
    title: 'Perry opens Japan, 1853–1854', chip: 'Perry', base: 'pacific',
    caption: 'Tokugawa Japan let only the Dutch and Chinese trade, at Nagasaki. In 1853 Commodore Perry sailed from Hong Kong by way of Okinawa into Edo Bay. In 1854 Japan opened Shimoda and Hakodate. Samurai from Satsuma and Chōshū turned against the shogun, and in 1868 they restored the emperor.',
    view: [112, 20, 148, 44],
    lands: [{ label: 'Satsuma', color: C.japan, polys: [SATSUMA], at: [128.4, 30.2] }, { label: 'Chōshū', color: C.nian, polys: [CHOSHU], at: [131.0, 36.0] }],
    routes: [{ pts: PERRY, color: C.usa, arrow: true, label: 'Perry, 1853', labelAt: [131.0, 25.9] }, { pts: PERRY_1854, color: C.usa, dashed: true, arrow: true, label: 'to Hakodate, 1854', labelAt: [145.0, 40.6] }],
    tags: [{ text: 'Dutch at Dejima', at: [124.6, 31.6] }, { text: 'black ships, Uraga', at: [144.2, 33.5] }, { text: 'Boshin War, 1868–69', at: [144.2, 37.2] }],
    cities: ['hongKongW', 'naha', 'nagasaki', 'kagoshima', 'shimonoseki', 'kyoto', 'edo', 'shimoda', 'hakodate'],
  },
  {
    title: 'Japan becomes an imperial power, 1879–1910', chip: 'Japan’s empire', base: 'pacific',
    caption: 'Japan annexed the Ryukyu Islands in 1879, took Taiwan from China in 1895, and in 1904–1905 defeated Russia at Port Arthur, Mukden and Tsushima, gaining southern Sakhalin and Russia’s lease on the Liaodong Peninsula. It made Korea a protectorate in 1905 and annexed it in 1910.',
    view: [114, 20, 152, 50],
    lands: [{ label: 'Japan', color: C.japan, polys: [JAPAN_HOME], at: [142.5, 37.0] }, { label: 'Ryukyu, 1879', color: C.japan, polys: [RYUKYU], at: [131.5, 25.4] },
      { label: 'Taiwan, 1895', color: C.japan, polys: [TAIWAN], at: [117.0, 22.4] }, { label: 'Korea, 1910', color: C.japan, polys: [KOREA], at: [129.6, 40.8] },
      { label: 'S. Sakhalin, 1905', color: C.japan, polys: [SAKHALIN_S], at: [147.0, 48.0] }, { label: '', color: C.japan, polys: [KWANTUNG] },
      { label: 'Manchuria', color: C.russia, polys: [MANCHURIA], faint: true, at: [126.5, 46.0] }],
    routes: [{ pts: JAPAN_TO_PORT_ARTHUR, color: C.japan, arrow: true, label: 'Japanese army, 1904', labelAt: [121.5, 35.6] },
      { pts: BALTIC_FLEET, color: C.russia, dashed: true, arrow: true, label: 'Russian fleet, 1905', labelAt: [121.0, 29.0] }],
    tags: [{ text: 'Tsushima, 1905', at: [126.2, 32.4] }, { text: 'siege, 1904–05', at: [118.6, 37.7] }, { text: 'battle, 1905', at: [121.0, 42.9] }],
    cities: ['tokyo', 'kyoto', 'shimonoseki', 'seoul', 'portArthur', 'mukden', 'vladivostok', 'beijing'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
