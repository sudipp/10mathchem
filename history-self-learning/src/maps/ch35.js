// Chapter 35 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (British India and the princely states c. 1930,
// China c. 1920 and 1934, the Japanese empire 1933, German colonies in Africa 1914, the textbook map of
// U.S. interventions in Latin America 1895–1941).

const CITIES = {
  // South Asia
  bombay: { name: 'Bombay', at: [72.88, 19.08], big: true, side: 'left' },
  calcutta: { name: 'Calcutta', at: [88.36, 22.57], big: true, side: 'left' },
  delhi: { name: 'Delhi', at: [77.21, 28.61], big: true },
  madras: { name: 'Madras', at: [80.27, 13.08] },
  lahore: { name: 'Lahore', at: [74.35, 31.55], big: true, side: 'left' },
  amritsar: { name: 'Amritsar, 1919', at: [74.87, 31.63], big: true },
  dhaka: { name: 'Dhaka', at: [90.41, 23.81] },
  karachi: { name: 'Karachi', at: [67.01, 24.86], side: 'left' },
  ahmedabad: { name: 'Sabarmati Ashram', at: [72.58, 23.06], side: 'left' },
  dandi: { name: 'Dandi', at: [72.8, 20.89], side: 'left' },
  champaran: { name: 'Champaran, 1917', at: [84.92, 26.65] },
  chauri: { name: 'Chauri Chaura', at: [83.58, 26.65], side: 'below' },
  hyderabad: { name: 'Hyderabad', at: [78.47, 17.38] },
  srinagar: { name: 'Srinagar', at: [74.8, 34.08] },
  // China
  beijing: { name: 'Beijing', at: [116.4, 39.9], big: true },
  shanghai: { name: 'Shanghai', at: [121.47, 31.23], big: true },
  nanjing: { name: 'Nanjing', at: [118.8, 32.06], big: true, side: 'left' },
  guangzhou: { name: 'Guangzhou', at: [113.26, 23.13], big: true, side: 'left' },
  wuhan: { name: 'Wuchang revolt, 1911', at: [114.31, 30.59], side: 'left' },
  wuhanS: { name: 'Wuhan', at: [114.31, 30.59], side: 'left' },
  changsha: { name: 'Changsha', at: [112.94, 28.23], side: 'left' },
  nanchang: { name: 'Nanchang', at: [115.86, 28.68] },
  ruijin: { name: 'Ruijin (Jiangxi Soviet)', at: [116.03, 25.89], big: true },
  zunyi: { name: 'Zunyi, 1935', at: [106.93, 27.73], side: 'below' },
  luding: { name: 'Luding Bridge', at: [102.23, 29.91], side: 'left' },
  yanan: { name: 'Yan’an', at: [109.49, 36.59], big: true },
  qingdao: { name: 'Qingdao', at: [120.38, 36.07] },
  mukden: { name: 'Mukden: incident, Sept. 1931', at: [123.43, 41.8], big: true },
  changchun: { name: 'Xinjing (Changchun)', at: [125.32, 43.82] },
  harbin: { name: 'Harbin', at: [126.63, 45.75] },
  dalian: { name: 'Port Arthur', at: [121.26, 38.81] },
  tokyo: { name: 'Tokyo', at: [139.69, 35.69], big: true },
  seoul: { name: 'Seoul', at: [126.98, 37.57] },
  taipei: { name: 'Taipei', at: [121.56, 25.03] },
  // Africa
  accra: { name: 'Accra', at: [-0.19, 5.6], side: 'left' },
  lagos: { name: 'Lagos', at: [3.38, 6.52] },
  douala: { name: 'Douala', at: [9.7, 4.05] },
  windhoek: { name: 'Windhoek', at: [17.08, -22.56] },
  capeTown: { name: 'Cape Town', at: [18.42, -33.92], side: 'left' },
  johannesburg: { name: 'Johannesburg', at: [28.05, -26.2] },
  nairobi: { name: 'Nairobi', at: [36.82, -1.29], big: true },
  nairobiL: { name: 'Nairobi', at: [36.82, -1.29], big: true, side: 'left' },
  darEsSalaam: { name: 'Dar es Salaam', at: [39.28, -6.79] },
  addis: { name: 'Addis Ababa', at: [38.76, 9.03] },
  dakar: { name: 'Dakar', at: [-17.45, 14.69], side: 'left' },
  monrovia: { name: 'Monrovia', at: [-10.8, 6.3], side: 'left' },
  durban: { name: 'Durban', at: [31.02, -29.86] },
  // Atlantic world
  newYork: { name: 'New York (Harlem)', at: [-74.0, 40.71], big: true },
  kingston: { name: 'Kingston', at: [-76.79, 17.97], side: 'left' },
  martinique: { name: 'Martinique', at: [-61.07, 14.6] },
  london: { name: 'London', at: [-0.13, 51.51], big: true, side: 'left' },
  paris: { name: 'Paris', at: [2.35, 48.86], big: true },
  // Latin America
  mexicoCity: { name: 'Mexico City', at: [-99.13, 19.43], big: true, side: 'left' },
  veracruz: { name: 'Veracruz', at: [-96.13, 19.19] },
  tampico: { name: 'Tampico', at: [-97.86, 22.25] },
  managua: { name: 'Managua', at: [-86.25, 12.13], big: true, side: 'left' },
  havana: { name: 'Havana', at: [-82.37, 23.13] },
  portAuPrince: { name: 'Port-au-Prince', at: [-72.34, 18.54], side: 'left' },
  santoDomingo: { name: 'Santo Domingo', at: [-69.93, 18.49], side: 'below' },
  sanJuan: { name: 'San Juan', at: [-66.11, 18.47] },
  panama: { name: 'Panama', at: [-79.52, 8.98], side: 'below' },
}

// ---------- territories ----------
const BRITISH_INDIA = [[61.6, 25.0], [62.8, 27.2], [63.2, 28.8], [60.9, 29.85], [62.5, 29.4], [66.4, 29.9], [66.5, 31.0], [69.3, 31.9], [70.0, 33.0], [70.1, 33.9], [71.1, 34.1], [71.6, 35.5], [71.8, 36.5],
  [74.0, 36.9], [75.5, 36.9], [77.8, 35.5], [79.5, 35.5], [80.3, 33.5], [79.0, 32.5], [78.7, 31.0], [80.1, 30.2], [80.1, 28.8], [83.0, 27.4], [85.0, 26.9], [88.1, 26.4], [88.2, 27.4], [89.0, 26.8], [92.0, 26.9],
  [92.0, 27.8], [94.0, 28.6], [96.0, 29.2], [97.3, 28.2], [96.0, 27.0], [95.2, 26.6], [94.6, 25.5], [94.1, 23.8], [93.4, 22.5], [92.6, 21.3], [92.0, 19.5], [82.0, 15.0], [80.6, 12.0], [79.6, 9.6],
  [78.0, 7.5], [76.0, 7.5], [70.0, 15.0], [66.0, 22.0], [61.6, 24.5]]
const KASHMIR = [[73.4, 32.6], [73.6, 34.4], [72.6, 36.0], [74.0, 36.9], [75.5, 36.9], [77.8, 35.5], [79.5, 35.5], [80.3, 33.5], [79.0, 32.5], [76.5, 32.8], [75.0, 32.3]]
const RAJPUTANA = [[69.6, 27.0], [70.8, 29.0], [73.4, 30.0], [75.2, 29.0], [77.6, 27.5], [77.2, 25.5], [75.5, 23.6], [74.0, 23.5], [72.5, 24.3], [71.0, 24.6]]
const CENTRAL_INDIA = [[74.5, 22.0], [76.0, 24.0], [77.2, 25.5], [79.5, 25.2], [81.5, 24.0], [80.0, 22.5], [77.5, 22.0]]
const HYDERABAD = [[74.5, 19.5], [77.0, 21.0], [80.5, 19.8], [81.4, 17.8], [80.0, 16.5], [77.5, 15.8], [76.0, 16.5], [74.8, 17.8]]
const MYSORE = [[74.7, 14.4], [76.5, 14.9], [78.5, 13.6], [78.0, 12.0], [76.4, 11.6], [75.5, 12.5], [74.9, 13.5]]
const KATHIAWAR = [[69.0, 22.6], [70.0, 23.1], [71.9, 22.7], [72.2, 21.2], [70.5, 20.6], [68.8, 21.8]]
const TRAVANCORE = [[76.1, 10.7], [77.2, 10.5], [77.6, 8.1], [76.0, 8.3]]
const ORISSA_STATES = [[81.5, 23.8], [84.5, 22.8], [85.5, 21.5], [83.0, 20.0], [81.5, 21.0]]
const MUSLIM_WEST = [[61.6, 25.0], [62.8, 27.2], [63.2, 28.8], [60.9, 29.85], [62.5, 29.4], [66.4, 29.9], [66.5, 31.0], [69.3, 31.9], [70.0, 33.0], [70.1, 33.9], [71.1, 34.1], [71.6, 35.5], [71.8, 36.5],
  [73.6, 34.4], [73.4, 32.6], [75.0, 32.3], [74.6, 31.0], [73.9, 30.0], [71.8, 28.0], [70.3, 27.6], [70.6, 25.5], [71.1, 24.6], [68.8, 23.6], [66.0, 22.0], [61.6, 24.5]]
const MUSLIM_EAST = [[88.0, 26.3], [89.8, 26.3], [92.3, 25.1], [92.5, 24.1], [91.6, 22.9], [92.6, 21.3], [92.0, 20.5], [88.9, 21.4], [88.9, 22.8], [88.6, 24.3], [88.0, 24.6]]

const CHINA = [[108.0, 21.5], [106.7, 22.8], [104.0, 22.8], [102.0, 22.4], [101.0, 21.5], [99.5, 22.0], [98.7, 24.0], [97.6, 24.9], [98.6, 27.5], [98.7, 28.0], [98.9, 32.0], [96.5, 33.2], [92.5, 34.5],
  [90.0, 36.0], [85.0, 35.8], [79.5, 35.5], [77.8, 35.5], [75.0, 37.0], [73.5, 39.5], [74.5, 40.5], [76.5, 40.4], [80.2, 42.2], [80.5, 45.0], [82.5, 45.5], [83.0, 47.2], [85.5, 47.0], [87.8, 49.2],
  [90.0, 47.9], [91.0, 45.5], [95.5, 44.3], [96.5, 42.8], [101.0, 42.5], [105.0, 41.6], [110.0, 42.6], [111.8, 43.7], [114.5, 44.9], [116.7, 46.4], [119.9, 46.7], [117.4, 47.6], [115.6, 47.9],
  [116.7, 49.8], [119.5, 50.3], [121.5, 53.3], [126.0, 52.9], [127.6, 49.7], [130.6, 48.9], [134.7, 48.3], [133.5, 45.5], [131.2, 44.9], [131.0, 42.9], [130.6, 42.4], [129.9, 43.0],
  [128.0, 42.0], [126.0, 41.0], [124.4, 40.0], [124.0, 38.0], [122.5, 30.5], [121.0, 27.5], [119.9, 25.0], [118.0, 23.0], [114.3, 21.8], [111.5, 20.0], [111.2, 18.0], [108.3, 18.0]]
const MONGOLIA = [[87.8, 49.2], [90.0, 47.9], [91.0, 45.5], [95.5, 44.3], [96.5, 42.8], [101.0, 42.5], [105.0, 41.6], [110.0, 42.6], [111.8, 43.7], [114.5, 44.9], [116.7, 46.4], [119.9, 46.7],
  [117.4, 47.6], [115.6, 47.9], [116.7, 49.8], [114.3, 50.3], [108.1, 49.6], [106.5, 50.35], [102.3, 51.7], [98.2, 52.1], [98.0, 50.5], [94.5, 50.0], [91.0, 50.3]]
const TIBET = [[78.8, 32.5], [79.5, 35.5], [85.0, 35.8], [90.0, 36.0], [92.5, 34.5], [96.5, 33.2], [98.9, 32.0], [98.7, 28.0], [97.3, 28.2], [96.0, 29.2], [94.0, 28.6], [92.0, 27.8], [89.0, 27.3],
  [88.0, 27.9], [86.0, 28.0], [84.0, 28.8], [81.5, 30.1], [80.1, 30.4], [78.8, 31.2]]
const SHANDONG = [[116.9, 36.5], [117.2, 37.1], [120.0, 37.1], [121.0, 36.4], [120.1, 35.8], [118.5, 36.1]]
const NANJING_GOVT = [[108.5, 32.5], [111.0, 34.5], [116.0, 35.0], [119.5, 35.2], [122.5, 32.0], [122.5, 29.0], [120.0, 26.0], [117.0, 24.2], [113.5, 24.6], [110.5, 25.6], [108.6, 28.0]]
const JIANGXI_SOVIET = [[114.4, 25.3], [114.8, 27.3], [116.5, 27.8], [117.3, 26.0], [116.2, 24.9]]
const EYUWAN = [[114.0, 30.8], [114.3, 32.0], [116.2, 31.9], [116.0, 30.6]]
const XIANG_E_XI = [[109.5, 29.2], [110.0, 30.5], [111.6, 30.2], [111.2, 29.0]]
const SHAANXI_SOVIET = [[107.6, 36.2], [108.0, 37.6], [110.0, 37.8], [110.5, 36.4], [109.2, 35.9]]
const JAPAN = [[128.5, 31.0], [131.0, 30.0], [140.0, 33.5], [146.0, 42.5], [146.5, 45.6], [141.6, 45.6], [139.3, 42.0], [133.0, 36.5], [128.8, 34.8]]
const RYUKYU = [[123.0, 24.0], [131.0, 24.0], [131.0, 29.5], [127.0, 29.5]]
const KOREA = [[124.4, 40.0], [126.0, 41.0], [128.0, 42.0], [129.9, 43.0], [130.6, 42.4], [131.5, 40.0], [130.0, 35.0], [126.0, 33.0], [124.0, 37.5]]
const TAIWAN = [[119.3, 21.8], [122.3, 21.8], [122.3, 25.5], [120.8, 25.6], [119.3, 23.5]]
const SAKHALIN = [[141.3, 45.8], [144.0, 45.8], [144.5, 50.0], [141.3, 50.0]]
const KWANTUNG = [[120.8, 38.6], [122.2, 38.6], [122.2, 39.5], [121.4, 39.5]]
const MANCHUKUO = [[120.5, 39.6], [119.6, 39.95], [117.6, 40.4], [116.5, 41.3], [117.0, 42.6], [119.6, 44.4], [119.9, 46.7], [117.4, 47.6], [115.6, 47.9], [116.7, 49.8], [119.5, 50.3],
  [121.5, 53.3], [126.0, 52.9], [127.6, 49.7], [130.6, 48.9], [134.7, 48.3], [133.5, 45.5], [131.2, 44.9], [131.0, 42.9], [130.6, 42.4], [129.9, 43.0], [128.0, 42.0], [126.0, 41.0],
  [124.4, 40.0], [123.0, 39.0], [121.6, 38.6]]

const TOGO = [[-0.3, 5.9], [1.8, 6.2], [1.6, 9.0], [0.9, 11.1], [-0.1, 11.1], [0.5, 8.5], [-0.3, 7.5]]
const KAMERUN = [[8.5, 4.5], [9.6, 6.5], [11.5, 6.7], [13.6, 10.5], [14.9, 12.5], [14.6, 13.1], [15.7, 10.0], [16.5, 7.6], [18.5, 4.0], [17.0, 1.8], [16.0, -1.0], [14.0, -1.0], [11.3, 1.0], [9.4, 2.2], [8.0, 4.0]]
const GERMAN_SW = [[11.0, -17.3], [13.0, -17.0], [18.5, -17.4], [23.4, -17.6], [25.2, -17.8], [21.0, -18.3], [21.0, -22.0], [20.0, -22.0], [20.0, -28.4], [19.0, -28.9], [16.5, -28.6], [11.0, -29.0]]
const GERMAN_EAST = [[29.6, -1.0], [30.6, -1.0], [34.0, -1.0], [37.6, -3.0], [39.2, -4.7], [41.0, -5.0], [41.0, -10.5], [40.4, -10.5], [37.5, -11.6], [34.9, -11.5], [34.6, -11.0], [33.0, -9.5],
  [31.0, -8.6], [30.6, -8.2], [29.4, -6.0], [29.3, -4.5], [29.0, -2.8], [29.6, -1.4]]
const KENYA_HIGHLANDS = [[35.0, -1.5], [35.2, 0.6], [36.4, 1.0], [37.6, 0.2], [37.4, -1.4], [36.4, -1.9]]
const COPPERBELT = [[25.0, -12.5], [26.0, -10.5], [28.5, -11.0], [29.0, -13.0], [27.5, -13.5]]
const RAND = [[26.5, -26.8], [26.7, -25.8], [29.0, -25.8], [29.0, -26.8]]
const GOLD_COAST = [[-3.2, 4.8], [-3.2, 7.5], [-1.5, 8.2], [0.5, 7.0], [1.0, 6.0], [-1.0, 4.8]]
const ETHIOPIA = [[33.0, 8.4], [34.1, 10.5], [35.5, 12.6], [36.5, 14.3], [37.5, 14.3], [38.5, 14.7], [40.3, 14.0], [41.7, 13.0], [43.0, 12.0], [42.7, 11.0], [44.0, 9.0], [47.0, 8.0], [44.9, 5.0],
  [41.9, 4.0], [40.8, 4.2], [39.0, 3.5], [36.0, 4.5], [35.0, 5.5], [34.5, 6.5]]
const LIBERIA = [[-11.5, 6.9], [-10.6, 8.5], [-9.4, 7.4], [-8.5, 7.7], [-8.3, 6.5], [-7.5, 5.1], [-7.5, 4.0], [-11.5, 6.0]]

const CUBA = [[-85.2, 21.7], [-84.0, 23.6], [-80.0, 23.7], [-73.95, 20.6], [-73.95, 19.8], [-77.8, 19.5], [-82.0, 21.3]]
const HAITI = [[-74.8, 17.9], [-74.8, 20.3], [-71.7, 20.2], [-71.75, 19.7], [-71.65, 18.95], [-71.9, 18.6], [-71.7, 18.0], [-71.4, 17.5]]
const DOMINICAN = [[-71.7, 20.2], [-68.2, 20.0], [-68.2, 18.0], [-71.4, 17.5], [-71.7, 18.0], [-71.9, 18.6], [-71.65, 18.95], [-71.75, 19.7]]
const PUERTO_RICO = [[-67.4, 17.8], [-65.2, 17.8], [-65.2, 18.6], [-67.4, 18.6]]
const VIRGIN_IS = [[-65.1, 17.6], [-64.5, 17.6], [-64.5, 18.5], [-65.1, 18.5]]
const NICARAGUA = [[-87.7, 12.9], [-87.3, 13.0], [-86.7, 13.3], [-85.7, 13.9], [-84.9, 14.8], [-83.15, 15.0], [-82.5, 15.0], [-82.5, 10.9], [-83.7, 10.9], [-84.7, 11.08], [-85.7, 11.1],
  [-86.0, 10.8], [-88.0, 12.4]]
const MEXICO = [[-117.1, 32.5], [-114.7, 32.7], [-111.1, 31.33], [-108.2, 31.33], [-108.2, 31.78], [-106.5, 31.78], [-104.5, 29.6], [-103.2, 29.0], [-101.4, 29.8], [-100.3, 28.3], [-99.5, 27.5],
  [-97.2, 25.9], [-96.0, 25.9], [-94.5, 19.0], [-90.8, 21.5], [-86.5, 22.0], [-86.5, 18.5], [-88.3, 18.5], [-89.15, 17.8], [-90.4, 17.8], [-90.4, 16.1], [-91.7, 16.1], [-92.1, 15.1],
  [-92.2, 14.5], [-100.0, 15.0], [-110.0, 22.0], [-117.5, 28.0]]
const CANAL_ZONE = [[-80.1, 8.8], [-79.3, 8.8], [-79.3, 9.5], [-80.1, 9.5]]
const PANAMA = [[-83.0, 8.0], [-82.9, 9.6], [-77.4, 9.0], [-77.2, 7.9], [-77.9, 7.2], [-78.0, 6.5], [-83.0, 7.0]]

// ---------- routes ----------
const FROM_SOUTH_AFRICA = [[31.02, -29.86], [40.0, -20.0], [55.0, 0.0], [66.0, 12.0], [72.6, 18.9]]
const SALT_MARCH = [[72.58, 23.06], [72.7, 22.3], [73.0, 21.7], [72.85, 21.2], [72.8, 20.89]]
const NORTHERN_EXPEDITION = [[113.26, 23.13], [113.0, 25.8], [112.94, 28.23], [114.2, 30.4], [115.86, 28.68], [117.5, 30.5], [118.7, 31.9], [117.2, 34.3], [116.6, 37.0], [116.4, 39.75]]
const LONG_MARCH = [[116.03, 25.89], [114.0, 25.4], [111.5, 25.6], [109.5, 26.3], [106.93, 27.73], [105.6, 27.9], [104.6, 26.3], [103.0, 25.6], [102.6, 26.3], [102.2, 28.0], [102.23, 29.91],
  [102.7, 30.9], [102.9, 33.0], [104.0, 34.3], [106.0, 35.6], [108.2, 36.9]]
const JAPAN_ARMY_1931 = [[123.43, 41.8], [125.3, 43.8], [126.6, 45.7], [127.5, 47.3]]
const JEHOL_1933 = [[121.0, 41.3], [119.0, 41.0], [117.9, 40.9]]
const TO_TOGO = [[-0.19, 5.75], [0.6, 6.3], [1.1, 6.6]]
const TO_KAMERUN = [[3.38, 6.7], [6.5, 6.0], [9.5, 4.3]]
const TO_SW_AFRICA = [[18.42, -33.6], [17.4, -29.5], [17.0, -24.0], [17.0, -22.8]]
const TO_EAST_AFRICA = [[36.82, -1.45], [37.6, -4.0], [38.8, -6.2]]
const LETTOW = [[37.4, -3.4], [37.0, -6.0], [37.8, -9.5], [38.2, -11.6], [37.0, -14.5], [36.5, -16.8], [35.2, -14.0], [34.2, -10.6], [32.6, -9.8], [31.3, -9.0]]
const GARVEY_NY = [[-76.79, 18.2], [-75.5, 28.0], [-74.2, 40.4]]
const BACK_TO_AFRICA = [[-73.0, 40.0], [-50.0, 30.0], [-25.0, 15.0], [-11.2, 6.6]]
const KENYATTA = [[36.82, -1.0], [33.0, 15.0], [25.0, 33.0], [10.0, 44.0], [0.3, 51.2]]
const SENGHOR = [[-17.2, 15.0], [-14.0, 30.0], [-6.0, 44.0], [2.0, 48.5]]
const CESAIRE = [[-60.9, 14.9], [-40.0, 30.0], [-15.0, 44.0], [1.9, 48.7]]
const DU_BOIS = [[-73.5, 40.9], [-40.0, 47.0], [-12.0, 50.0], [1.8, 48.9]]
const PERSHING = [[-106.5, 31.6], [-106.8, 30.0], [-106.4, 28.6]]
const TO_VERACRUZ = [[-93.0, 23.0], [-95.3, 20.6], [-96.0, 19.4]]
const MARINES_OUT = [[-86.0, 12.0], [-84.0, 11.6], [-81.0, 12.0]]
const MARINES_OUT_HAITI = [[-72.34, 18.8], [-73.0, 20.5], [-74.5, 22.5]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { brit: '#B5482A', princes: '#C99A3D', muslim: '#4E7A55', china: '#C99A3D', gmd: '#4E7A55', ccp: '#B5482A', japan: '#6E5A8F', manchukuo: '#7A3B22', mongolia: '#2E6E9A', tibet: '#8C6D46',
  german: '#6E5A8F', allies: '#B5482A', econ: '#C99A3D', indep: '#4E7A55', sea: '#2E6E9A', idea: '#4E7FA6', usPoss: '#4E7A55', usInt: '#C99A3D', gandhi: '#E07B39', mao: '#B5482A' }
const STEPS = [
  {
    title: 'India’s quest for home rule, 1885–1930', chip: 'India',
    caption: 'The Indian National Congress, founded in Bombay in 1885, at first asked for a larger share in British rule. After the Amritsar massacre of 1919, Gandhi turned it into a mass movement: from 1920 Indians boycotted British goods, and in 1930 he marched to the sea at Dandi to make salt in defiance of British law.',
    view: [60, 5, 98, 37],
    lands: [{ label: 'British India', color: C.brit, polys: [BRITISH_INDIA], at: [82.0, 21.2] },
      { label: 'Princely states', color: C.princes, polys: [KASHMIR, RAJPUTANA, CENTRAL_INDIA, HYDERABAD, MYSORE, KATHIAWAR, TRAVANCORE, ORISSA_STATES], at: [80.0, 16.4] }],
    routes: [{ pts: FROM_SOUTH_AFRICA, color: C.sea, dashed: true, arrow: true, label: 'Gandhi returns from South Africa, 1915', labelAt: [66.0, 9.0] },
      { pts: SALT_MARCH, color: C.gandhi, arrow: true, label: 'Salt March, 1930', labelAt: [65.5, 20.0] }],
    tags: [{ text: 'Congress founded, 1885', at: [68.0, 16.4] }, { text: 'Muslim League, 1906', at: [93.6, 22.2] }, { text: 'massacre, April 1919', at: [72.0, 30.0] }],
    cities: ['bombay', 'calcutta', 'delhi', 'madras', 'amritsar', 'dhaka', 'ahmedabad', 'dandi', 'champaran', 'chauri'],
  },
  {
    title: 'Hindus, Muslims and princes, 1935–1940', chip: 'India divided',
    caption: 'The Government of India Act (1935) gave elected Indian legislatures power in the provinces from 1937, but the princes refused to join a federation. Many Muslims feared a Hindu-majority India. In 1940 the Muslim League, led by Jinnah, demanded a separate state, Pakistan, in the Muslim-majority northwest and east.',
    view: [60, 5, 98, 37],
    lands: [{ label: 'Muslim-majority provinces', color: C.muslim, polys: [MUSLIM_WEST, MUSLIM_EAST], at: [64.6, 28.2] },
      { label: 'Princely states', color: C.princes, polys: [KASHMIR, RAJPUTANA, CENTRAL_INDIA, HYDERABAD, MYSORE, KATHIAWAR, TRAVANCORE, ORISSA_STATES], faint: true, at: [77.8, 18.8] },
      { label: '', color: C.brit, polys: [BRITISH_INDIA], faint: true }],
    tags: [{ text: 'Lahore Resolution, 1940', at: [69.0, 33.6] }, { text: 'about 600 princes', at: [77.6, 15.4] }, { text: 'Hindu majority', at: [82.0, 25.0] }, { text: 'East Bengal', at: [94.8, 21.2] }],
    cities: ['lahore', 'karachi', 'delhi', 'bombay', 'calcutta', 'dhaka', 'hyderabad', 'srinagar'],
  },
  {
    title: 'China: revolution and warlords, 1911–1921', chip: 'China 1911',
    caption: 'An army revolt at Wuchang in October 1911 brought down the Qing. Sun Yat-sen proclaimed the Republic of China at Nanjing in 1912, but warlords soon divided the country. When the Paris peace conference gave Germany’s rights in Shandong to Japan, students in Beijing protested on May 4, 1919. In 1921 the Chinese Communist Party was founded in Shanghai.',
    view: [73, 15, 137, 54],
    lands: [{ label: 'Republic of China, 1912', color: C.china, polys: [CHINA], at: [103.0, 26.6] }, { label: 'Outer Mongolia', color: C.mongolia, polys: [MONGOLIA], at: [102.0, 47.0] },
      { label: 'Tibet', color: C.tibet, polys: [TIBET], at: [87.0, 32.0] }, { label: '', color: C.japan, polys: [SHANDONG] }],
    tags: [{ text: 'Shandong: German rights to Japan', at: [130.5, 34.4] }, { text: 'Fengtian warlords', at: [126.4, 47.6] }, { text: 'warlord armies', at: [111.0, 36.0] },
      { text: 'Guomindang base, 1917–', at: [104.6, 21.0] }, { text: 'Xinjiang', at: [85.0, 41.6] },
      { text: 'May Fourth protests, 1919', at: [110.0, 41.4] }, { text: 'CCP founded, 1921', at: [126.6, 29.6] }],
    cities: ['beijing', 'nanjing', 'shanghai', 'wuhan', 'guangzhou', 'qingdao'],
  },
  {
    title: 'Guomindang and communists, 1926–1935', chip: 'Long March',
    caption: 'Jiang Jieshi’s Northern Expedition (1926–1928) reunited much of China under the Guomindang government at Nanjing. In 1927 he turned on the communists. Mao Zedong and others built rural soviets in Jiangxi; surrounded by Guomindang armies, they broke out in 1934 and walked about 6,000 miles to Shaanxi: the Long March.',
    view: [97, 21, 126, 42],
    lands: [{ label: 'Nanjing government', color: C.gmd, polys: [NANJING_GOVT], at: [117.5, 33.5] },
      { label: 'Communist soviets', color: C.ccp, polys: [JIANGXI_SOVIET, EYUWAN, XIANG_E_XI, SHAANXI_SOVIET], at: [118.6, 23.6] }],
    routes: [{ pts: NORTHERN_EXPEDITION, color: C.gmd, arrow: true, label: 'Northern Expedition, 1926–28', labelAt: [121.8, 37.4] },
      { pts: LONG_MARCH, color: C.mao, arrow: true, label: 'Long March, 1934–35', labelAt: [101.0, 33.6] }],
    tags: [{ text: 'Shanghai massacre, 1927', at: [123.3, 30.0] }, { text: 'Snowy Mountains', at: [100.0, 31.4] }],
    cities: ['guangzhou', 'changsha', 'wuhanS', 'nanchang', 'nanjing', 'shanghai', 'beijing', 'ruijin', 'zunyi', 'luding', 'yanan'],
  },
  {
    title: 'Japan’s empire grows, 1895–1933', chip: 'Japan',
    caption: 'Japan took Taiwan (1895), southern Sakhalin and the Kwantung lease (1905), and Korea (1910). In September 1931 Japanese officers blew up a stretch of their own railway near Mukden and blamed China. The army seized Manchuria, made it the puppet state of Manchukuo, and in 1933 added Jehol. When the League of Nations condemned the conquest, Japan left the League.',
    view: [104, 19, 150, 54],
    lands: [{ label: 'Japanese empire', color: C.japan, polys: [JAPAN, RYUKYU, KOREA, TAIWAN, SAKHALIN, KWANTUNG], at: [136.0, 31.0] },
      { label: 'Manchukuo, 1932', color: C.manchukuo, polys: [MANCHUKUO], at: [122.4, 47.8] }, { label: 'China', color: C.china, polys: [CHINA], faint: true, at: [111.0, 33.0] }],
    routes: [{ pts: JAPAN_ARMY_1931, color: C.manchukuo, arrow: true }, { pts: JEHOL_1933, color: C.manchukuo, arrow: true, label: 'Jehol, 1933', labelAt: [115.6, 43.2] }],
    tags: [{ text: 'Korea, 1910', at: [133.0, 39.6] }, { text: 'Taiwan, 1895', at: [126.0, 23.0] }, { text: 'Sakhalin, 1905', at: [147.0, 48.4] }],
    cities: ['tokyo', 'seoul', 'mukden', 'changchun', 'harbin', 'dalian', 'beijing', 'shanghai', 'taipei'],
  },
  {
    title: 'Africa in the Great War and after, 1914–1939', chip: 'Africa',
    caption: 'Allied armies, largely of African soldiers and porters, invaded Germany’s four colonies. In East Africa the German commander Lettow-Vorbeck fought on until November 1918. After the war colonial rulers built mines and plantations, pushed farmers into cash crops and used forced and migrant labor; settlers took Kenya’s best land.',
    view: [-20, -36, 52, 22],
    lands: [{ label: '', color: C.german, polys: [TOGO] }, { label: 'Kamerun, 1914–16', color: C.german, polys: [KAMERUN], at: [17.5, 1.0] },
      { label: 'German SW Africa', color: C.german, polys: [GERMAN_SW], at: [15.5, -27.6] }, { label: 'German East Africa', color: C.german, polys: [GERMAN_EAST], at: [32.8, -4.0] },
      { label: 'Independent', color: C.indep, polys: [ETHIOPIA, LIBERIA], at: [43.6, 6.2] },
      { label: '', color: C.econ, polys: [KENYA_HIGHLANDS, COPPERBELT, RAND, GOLD_COAST] }],
    routes: [{ pts: TO_TOGO, color: C.allies, arrow: true }, { pts: TO_KAMERUN, color: C.allies, arrow: true }, { pts: TO_SW_AFRICA, color: C.allies, arrow: true, label: 'South Africans, 1915', labelAt: [8.0, -31.0] },
      { pts: TO_EAST_AFRICA, color: C.allies, arrow: true }, { pts: LETTOW, color: C.german, dashed: true, arrow: true, label: 'Lettow-Vorbeck, 1916–18', labelAt: [45.0, -17.0] }],
    tags: [{ text: 'settler farms', at: [36.4, 2.4] }, { text: 'copper', at: [23.0, -12.6] }, { text: 'gold mines', at: [32.6, -24.0] }, { text: 'cocoa', at: [-4.0, 9.0] },
      { text: 'Chilembwe rising, 1915', at: [27.0, -17.6] }, { text: 'Togo, 1914', at: [0.8, 13.0] }],
    cities: ['accra', 'lagos', 'douala', 'windhoek', 'capeTown', 'johannesburg', 'nairobi', 'darEsSalaam', 'addis', 'monrovia'],
  },
  {
    title: 'Pan-Africanism and the new elite, 1914–1939', chip: 'Pan-Africanism',
    caption: 'Marcus Garvey founded his Universal Negro Improvement Association in Jamaica in 1914 and moved it to New York, preaching “Africa for the Africans.” W. E. B. Du Bois organized Pan-African congresses in Paris (1919) and London (1921). African students such as Jomo Kenyatta studied in London, and writers from Dakar and Martinique created négritude in Paris.',
    view: [-95, -12, 45, 62],
    routes: [{ pts: GARVEY_NY, color: C.sea, arrow: true, label: 'Garvey, 1916', labelAt: [-83.0, 31.0] },
      { pts: BACK_TO_AFRICA, color: C.allies, dashed: true, arrow: true, label: '“Back to Africa”', labelAt: [-38.0, 18.4] },
      { pts: DU_BOIS, color: C.idea, arrow: true, label: 'Du Bois: Pan-African Congress, 1919', labelAt: [-36.0, 50.8] },
      { pts: KENYATTA, color: C.indep, arrow: true, label: 'Kenyatta to London, 1929', labelAt: [22.0, 28.0] },
      { pts: SENGHOR, color: C.german, arrow: true }, { pts: CESAIRE, color: C.german, arrow: true, label: 'négritude, 1930s', labelAt: [-30.0, 36.0] }],
    tags: [{ text: 'UNIA, 1914', at: [-80.0, 14.6] }, { text: 'Liberia plan, 1920s', at: [-16.0, 2.0] }, { text: 'AFRICA', at: [20.0, 5.0] }],
    cities: ['newYork', 'kingston', 'martinique', 'london', 'paris', 'dakar', 'monrovia', 'nairobiL'],
  },
  {
    title: 'The United States in Latin America, 1898–1934', chip: 'U.S. power',
    caption: 'After 1898 the United States took Puerto Rico, built the Panama Canal and sent troops into Cuba, Haiti, the Dominican Republic, Nicaragua and Mexico. U.S. banks and companies invested heavily, and U.S. officials ran the customs houses of debtor states: “dollar diplomacy” to supporters, “Yankee imperialism” to critics.',
    view: [-112, 2, -60, 34],
    lands: [{ label: 'U.S. possessions', color: C.usPoss, polys: [PUERTO_RICO, VIRGIN_IS, CANAL_ZONE], at: [-67.0, 22.0] },
      { label: 'U.S. troops sent in', color: C.usInt, polys: [CUBA, HAITI, DOMINICAN, NICARAGUA, MEXICO, PANAMA], at: [-104.5, 24.0] }],
    routes: [{ pts: TO_VERACRUZ, color: C.allies, arrow: true }, { pts: PERSHING, color: C.allies, arrow: true }],
    tags: [{ text: 'Cuba: Platt Amendment, 1901–34', at: [-86.6, 25.4] }, { text: 'Haiti, 1915–34', at: [-76.5, 16.2] }, { text: 'Dominican Rep., 1916–24', at: [-67.0, 15.8] },
      { text: 'Nicaragua, 1912–33', at: [-92.0, 11.6] }, { text: 'Veracruz, 1914', at: [-91.6, 17.6] }, { text: 'Pershing, 1916–17', at: [-108.6, 27.2] }, { text: 'Panama Canal, 1914', at: [-79.6, 6.0] }],
    cities: ['mexicoCity', 'veracruz', 'managua', 'havana', 'portAuPrince', 'santoDomingo', 'sanJuan', 'panama'],
  },
  {
    title: 'The Good Neighbor, 1933–1938', chip: 'Good Neighbor',
    caption: 'Franklin Roosevelt promised in 1933 that the United States would no longer intervene with troops. The Marines left Nicaragua in 1933 and Haiti in 1934. In Nicaragua, National Guard chief Anastasio Somoza had the rebel Augusto Sandino killed in 1934 and took power. In 1938 Mexico’s president Lázaro Cárdenas nationalized foreign oil companies, and Roosevelt did not intervene.',
    view: [-108, 8, -68, 32],
    lands: [{ label: 'Mexico', color: C.indep, polys: [MEXICO], at: [-103.0, 24.4] }, { label: 'Nicaragua', color: C.usInt, polys: [NICARAGUA], at: [-84.6, 13.4] }],
    routes: [{ pts: MARINES_OUT, color: C.sea, dashed: true, arrow: true, label: 'Marines leave, 1933', labelAt: [-78.0, 10.6] },
      { pts: MARINES_OUT_HAITI, color: C.sea, dashed: true, arrow: true, label: 'Marines leave, 1934', labelAt: [-70.5, 23.0] }],
    tags: [{ text: 'oil fields nationalized, 1938', at: [-94.0, 24.4] }, { text: 'Sandino killed, 1934', at: [-90.0, 10.6] }, { text: 'Somoza rules, 1936–56', at: [-90.0, 9.4] }],
    cities: ['mexicoCity', 'tampico', 'veracruz', 'managua', 'havana', 'portAuPrince'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
