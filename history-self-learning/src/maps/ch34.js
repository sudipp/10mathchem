// Chapter 34 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (Europe after the peace treaties, 1919–1923;
// the Russian Civil War, 1919; the USSR, 1928–1937; Fascist Italy; Weimar and Nazi Germany, 1919–1939;
// Japan and Manchukuo, 1932). Shared borders reuse the same point lists so neighbours meet cleanly.

const CITIES = {
  // Western Europe and the Americas
  london: { name: 'London', at: [-0.13, 51.51], big: true, side: 'left' },
  paris: { name: 'Paris', at: [2.35, 48.86], big: true, side: 'left' },
  newYork: { name: 'New York', at: [-74.0, 40.71], big: true, side: 'left' },
  newYorkW: { name: 'New York', at: [-74.0, 40.71], big: true },
  washington: { name: 'Washington', at: [-77.04, 38.9], side: 'left' },
  rio: { name: 'Rio de Janeiro', at: [-43.2, -22.9], side: 'below' },
  buenosAires: { name: 'Buenos Aires', at: [-58.38, -34.6] },
  santiago: { name: 'Santiago', at: [-70.65, -33.45], side: 'left' },
  // Germany and central Europe
  berlin: { name: 'Berlin', at: [13.4, 52.52], big: true },
  berlinW: { name: 'Berlin', at: [13.4, 52.52], big: true, side: 'left' },
  munich: { name: 'Munich', at: [11.58, 48.14], big: true },
  nuremberg: { name: 'Nuremberg', at: [11.08, 49.45], side: 'left' },
  weimar: { name: 'Weimar', at: [11.33, 50.98], side: 'left' },
  hamburg: { name: 'Hamburg', at: [9.99, 53.55], side: 'left' },
  dachau: { name: 'Dachau camp, 1933', at: [11.43, 48.26], side: 'left' },
  buchenwald: { name: 'Buchenwald', at: [11.25, 51.02] },
  sachsenhausen: { name: 'Sachsenhausen', at: [13.26, 52.77], side: 'left' },
  vienna: { name: 'Vienna', at: [16.37, 48.21], big: true },
  prague: { name: 'Prague', at: [14.42, 50.08] },
  warsaw: { name: 'Warsaw', at: [21.01, 52.23] },
  danzig: { name: 'Danzig', at: [18.65, 54.35], side: 'left' },
  // Italy and its empire
  rome: { name: 'Rome', at: [12.5, 41.9], big: true, side: 'left' },
  romeW: { name: 'Rome', at: [12.5, 41.9], big: true },
  milan: { name: 'Milan', at: [9.19, 45.46], big: true, side: 'left' },
  turin: { name: 'Turin', at: [7.69, 45.07], side: 'left' },
  naples: { name: 'Naples', at: [14.27, 40.85], side: 'below' },
  perugia: { name: 'Perugia', at: [12.39, 43.11] },
  fiume: { name: 'Fiume', at: [14.44, 45.33] },
  tripoli: { name: 'Tripoli', at: [13.19, 32.89] },
  addis: { name: 'Addis Ababa', at: [38.75, 9.03] },
  // Russia and the Soviet Union
  petrograd: { name: 'Petrograd', at: [30.31, 59.94], big: true },
  leningrad: { name: 'Leningrad', at: [30.31, 59.94], side: 'left' },
  moscow: { name: 'Moscow', at: [37.62, 55.76], big: true },
  moscowL: { name: 'Moscow', at: [37.62, 55.76], big: true, side: 'left' },
  ekaterinburg: { name: 'Ekaterinburg', at: [60.6, 56.84] },
  omsk: { name: 'Omsk', at: [73.37, 54.99], side: 'below' },
  tsaritsyn: { name: 'Tsaritsyn', at: [44.51, 48.71] },
  kiev: { name: 'Kiev', at: [30.52, 50.45], side: 'left' },
  odessa: { name: 'Odessa', at: [30.73, 46.48], side: 'left' },
  arkhangelsk: { name: 'Arkhangelsk', at: [40.54, 64.54] },
  ekaterinodar: { name: 'Ekaterinodar', at: [38.98, 45.04], side: 'below' },
  stalingrad: { name: 'Stalingrad', at: [44.51, 48.71] },
  kharkov: { name: 'Kharkov', at: [36.23, 49.99], side: 'left' },
  zaporozhye: { name: 'Dnieper dam', at: [35.14, 47.84], side: 'below' },
  magnitogorsk: { name: 'Magnitogorsk', at: [58.98, 53.41], big: true },
  gorky: { name: 'Gorky', at: [44.0, 56.33] },
  kuznetsk: { name: 'Kuznetsk', at: [87.12, 53.76], side: 'below' },
  karaganda: { name: 'Karaganda', at: [73.1, 49.8], side: 'below' },
  vorkuta: { name: 'Vorkuta', at: [64.0, 67.5] },
  // Asia
  tokyo: { name: 'Tokyo', at: [139.69, 35.69], big: true },
  mukden: { name: 'Mukden', at: [123.43, 41.8], side: 'left' },
  singapore: { name: 'Singapore', at: [103.82, 1.35], side: 'below' },
  colombo: { name: 'Colombo', at: [79.86, 6.93], side: 'left' },
  batavia: { name: 'Batavia', at: [106.85, -6.2], side: 'below' },
}

// ---------- shared frontiers ----------
const B_DE_W = [[7.6, 47.58], [7.55, 47.95], [7.8, 48.5], [8.2, 48.97], [7.6, 49.07], [7.1, 49.15], [6.7, 49.2], [6.37, 49.47], [6.5, 49.8], [6.1, 50.15], [6.4, 50.3], [6.05, 50.7], [5.95, 50.95], [6.2, 51.4], [6.0, 51.85], [6.7, 52.05], [6.7, 52.5], [7.05, 52.65], [7.2, 53.25], [6.9, 53.8]]
const B_DE_CH = [[9.6, 47.55], [9.2, 47.65], [8.6, 47.65], [8.2, 47.6], [7.6, 47.58]]
const B_DE_AT = [[9.6, 47.55], [10.2, 47.35], [10.5, 47.5], [11.2, 47.4], [12.2, 47.6], [13.0, 47.5], [12.9, 47.95], [12.75, 48.1], [13.0, 48.25], [13.45, 48.55], [13.8, 48.75]]
const B_DE_CZ = [[13.8, 48.75], [13.5, 48.95], [12.6, 49.45], [12.4, 49.75], [12.1, 50.25], [12.6, 50.4], [13.5, 50.65], [14.3, 50.88], [14.8, 50.85], [15.3, 50.95], [16.2, 50.65], [16.4, 50.4], [16.5, 50.15], [16.9, 50.2], [17.4, 50.25], [17.7, 50.2], [18.05, 50.05], [18.4, 50.0]]
const B_DE_PL = [[18.4, 50.0], [18.6, 50.2], [18.95, 50.3], [18.9, 50.5], [18.5, 50.8], [18.1, 51.1], [17.6, 51.3], [17.0, 51.6], [16.4, 51.75], [16.0, 52.1], [15.8, 52.5], [16.2, 52.9], [16.9, 53.1], [17.4, 53.3], [17.4, 53.8], [17.7, 54.3], [18.0, 54.83]]
const B_PL_EP = [[19.4, 54.4], [18.9, 53.75], [19.6, 53.4], [20.2, 53.15], [21.0, 53.25], [21.6, 53.45], [22.7, 53.85], [22.8, 54.35]]
const B_EP_LT = [[22.8, 54.35], [22.6, 54.9], [22.1, 55.05], [21.3, 55.3], [21.0, 55.5]]
const B_PL_LT = [[22.8, 54.35], [23.5, 54.25], [24.2, 54.5], [24.6, 55.0], [25.6, 55.5], [26.6, 55.7], [27.6, 55.8]]
const B_PL_SU = [[27.6, 55.8], [27.0, 54.7], [26.9, 53.9], [26.7, 53.0], [27.0, 52.3], [27.1, 51.6], [27.0, 50.9], [26.9, 50.5], [26.4, 50.0], [26.2, 49.6], [26.4, 48.55]]
const B_PL_RO = [[26.4, 48.55], [25.6, 48.3], [25.0, 47.9], [24.6, 47.95]]
const B_PL_CS = [[24.6, 47.95], [23.4, 48.95], [22.6, 49.1], [21.0, 49.4], [20.0, 49.2], [19.4, 49.5], [18.85, 49.5], [18.6, 49.9], [18.4, 50.0]]
const B_RO_SU = [[26.4, 48.55], [27.4, 48.45], [28.2, 48.0], [29.2, 47.3], [29.8, 46.5], [30.2, 46.2], [30.6, 45.9]]
const B_LV_SU = [[27.8, 57.3], [28.2, 56.8], [28.2, 56.2], [27.6, 55.8]]
const B_EE_SU = [[28.2, 59.7], [28.4, 59.4], [28.0, 59.0], [27.6, 58.9], [27.6, 58.0], [27.9, 57.6], [27.8, 57.3]]
const B_FI_SU = [[29.95, 60.15], [30.7, 60.4], [31.2, 60.7], [32.8, 61.3], [31.6, 62.5], [30.0, 63.5], [30.5, 64.5], [29.6, 65.5], [30.0, 66.5], [29.2, 67.5], [28.6, 68.4], [28.9, 69.05]]
const B_AT_CS = [[13.8, 48.75], [14.7, 48.6], [15.0, 49.0], [16.0, 48.75], [16.95, 48.6], [17.0, 48.1]]
const B_AT_HU = [[17.0, 48.1], [16.95, 47.7], [16.6, 47.45], [16.5, 47.0], [16.1, 46.85]]
const B_AT_YU = [[16.1, 46.85], [15.6, 46.7], [14.6, 46.4], [13.7, 46.52]]
const B_AT_IT = [[13.7, 46.52], [12.4, 46.7], [12.15, 47.08], [11.5, 47.0], [10.45, 46.85]]
const B_HU_CS = [[17.0, 48.1], [17.9, 47.75], [18.8, 47.8], [19.8, 48.2], [20.5, 48.5], [21.5, 48.55], [22.1, 48.4], [22.9, 48.0]]
const B_HU_RO = [[22.9, 48.0], [22.0, 47.5], [21.6, 46.8], [21.2, 46.2], [20.26, 46.12]]
const B_HU_YU = [[20.26, 46.12], [19.6, 46.15], [18.9, 45.95], [17.6, 45.9], [16.6, 46.5], [16.1, 46.85]]
const B_IT_YU = [[14.45, 45.33], [14.6, 45.6], [14.3, 45.95], [13.95, 46.3], [13.7, 46.52]]
const rev = a => [...a].reverse()

// ---------- territories ----------
const GERMANY = [...B_DE_W, [8.3, 55.05], [8.6, 54.92], [9.4, 54.83], [9.9, 54.85], [10.2, 54.65], [11.0, 54.6], [12.0, 54.45], [13.4, 54.75], [14.5, 54.3], [16.0, 54.6], [17.5, 54.95], ...rev(B_DE_PL), ...rev(B_DE_CZ).slice(1), ...rev(B_DE_AT).slice(1), ...B_DE_CH.slice(1)]
const EAST_PRUSSIA = [[19.0, 54.8], ...B_PL_EP, ...B_EP_LT.slice(1), [20.0, 55.3]]
const SAAR = [[6.37, 49.47], [6.6, 49.6], [7.0, 49.65], [7.4, 49.4], [7.3, 49.15], [7.1, 49.15], [6.7, 49.2]]
const RHINELAND = [[6.0, 51.85], [7.2, 51.9], [7.7, 51.3], [8.3, 50.6], [8.7, 50.1], [8.9, 49.5], [8.6, 48.9], [8.2, 48.2], [8.0, 47.6], [7.6, 47.58], [7.55, 47.95], [7.8, 48.5], [8.2, 48.97], [7.6, 49.07], [7.1, 49.15], [6.7, 49.2], [6.37, 49.47], [6.5, 49.8], [6.1, 50.15], [6.4, 50.3], [6.05, 50.7], [5.95, 50.95], [6.2, 51.4]]
const RUHR = [[6.6, 51.25], [6.6, 51.7], [7.4, 51.75], [7.9, 51.5], [7.6, 51.2], [7.0, 51.15]]
const POLAND = [...B_DE_PL, [18.9, 54.75], ...B_PL_EP, ...B_PL_LT.slice(1), ...B_PL_SU.slice(1), ...B_PL_RO.slice(1), ...B_PL_CS.slice(1, -1)]
const CZECHOSLOVAKIA = [...B_DE_CZ, ...rev(B_PL_CS).slice(1), [23.9, 47.95], ...rev(B_HU_CS), ...rev(B_AT_CS).slice(1, -1)]
const CZECH_LANDS = [...B_DE_CZ, [18.6, 49.9], [18.85, 49.5], [18.3, 49.25], [18.1, 49.0], [17.6, 48.8], [17.2, 48.65], ...rev(B_AT_CS).slice(1, -1)]
const AUSTRIA = [...B_DE_AT, ...B_AT_CS.slice(1), ...B_AT_HU.slice(1), ...B_AT_YU.slice(1), ...B_AT_IT.slice(1), [9.6, 47.05]]
const HUNGARY = [...B_HU_CS, ...B_HU_RO.slice(1), ...B_HU_YU.slice(1), ...rev(B_AT_HU).slice(1, -1)]
const YUGOSLAVIA = [...rev(B_AT_YU), ...rev(B_HU_YU).slice(1), [20.7, 45.75], [21.4, 45.2], [21.4, 44.75], [22.5, 44.6], [22.7, 44.2], [22.4, 43.6], [23.0, 43.1], [22.5, 42.4], [22.9, 41.33], [22.4, 41.15], [21.6, 40.9], [20.98, 40.85], [20.7, 41.1], [20.6, 41.9], [20.1, 42.6], [19.6, 42.6], [19.37, 41.87], [18.5, 42.0], [16.5, 43.0], [14.8, 44.4], ...B_IT_YU.slice(0, -1)]
const FINLAND = [[20.5, 59.9], [23.0, 59.75], [26.5, 60.0], [28.0, 60.3], ...B_FI_SU, [28.6, 69.7], [27.9, 70.05], [26.4, 69.9], [25.0, 68.9], [22.4, 68.7], [20.55, 69.06], [23.6, 67.9], [23.6, 66.5], [24.15, 65.8], [23.0, 65.0], [21.0, 63.5], [20.6, 61.5], [20.0, 60.3]]
const BALTICS = [...rev(B_EP_LT), ...B_PL_LT.slice(1), ...rev(B_LV_SU).slice(1), ...rev(B_EE_SU).slice(1), [24.0, 59.7], [21.5, 59.3], [21.2, 58.8], [20.8, 57.5], [20.6, 56.3], [20.8, 55.6]]
const ITALY = [[7.53, 43.78], [7.6, 44.15], [6.95, 44.25], [6.65, 45.1], [7.0, 45.5], [6.87, 45.83], [7.85, 45.92], [8.45, 46.45], [9.03, 45.83], [9.5, 46.3], [10.1, 46.25], [10.45, 46.55], ...rev(B_AT_IT), ...rev(B_IT_YU).slice(1), [14.3, 43.8], [15.6, 42.6], [17.5, 41.6], [18.8, 40.3], [18.8, 39.6], [17.5, 38.6], [15.6, 36.3], [14.0, 36.45], [12.2, 36.6], [12.0, 38.3], [8.0, 38.6], [7.9, 41.3], [9.75, 41.3], [9.8, 43.2], [8.0, 43.75]]
const ALBANIA = [[19.37, 41.87], [19.6, 42.6], [20.1, 42.6], [20.6, 41.9], [20.7, 41.1], [20.98, 40.85], [20.6, 40.1], [20.0, 39.65], [19.3, 39.9], [19.0, 41.0]]
const LIBYA = [[11.5, 33.2], [10.2, 30.5], [9.9, 26.0], [10.3, 24.5], [11.6, 23.5], [14.0, 22.6], [15.0, 23.0], [19.0, 21.5], [24.0, 20.0], [25.0, 22.0], [25.0, 30.0], [25.15, 31.6], [25.5, 33.5], [11.8, 34.0]]
const ERITREA = [[36.4, 14.3], [36.6, 15.0], [36.9, 16.5], [38.6, 18.0], [40.5, 17.0], [43.4, 12.6], [42.3, 12.5], [41.6, 13.5], [40.0, 14.4], [38.5, 14.5], [37.9, 14.9]]
const ETHIOPIA = [[36.4, 14.3], [37.9, 14.9], [38.5, 14.5], [40.0, 14.4], [41.6, 13.5], [42.3, 12.5], [42.8, 11.0], [43.0, 10.3], [44.0, 9.0], [47.9, 8.0], [44.0, 4.9], [41.9, 3.95], [39.8, 3.5], [36.0, 4.5], [35.0, 5.5], [34.0, 7.5], [33.0, 8.4], [34.1, 10.8], [35.5, 12.7]]
const IT_SOMALIA = [[41.0, -1.7], [41.0, 2.8], [41.9, 3.95], [44.0, 4.9], [47.9, 8.0], [48.9, 9.4], [49.1, 11.3], [51.5, 12.5], [52.0, 10.0], [45.0, -2.0]]
const USSR = [[31.2, 70.3], [30.9, 69.6], [29.4, 69.2], ...rev(B_FI_SU), [29.0, 59.95], ...B_EE_SU, ...B_LV_SU.slice(1), ...B_PL_SU.slice(1), ...B_RO_SU.slice(1), [31.0, 45.0], [33.0, 44.2], [37.0, 44.3], [39.5, 43.3], [41.0, 42.0], [41.55, 41.5],
  [42.5, 41.4], [43.5, 41.1], [43.7, 40.6], [43.6, 40.1], [44.8, 39.7], [45.5, 39.3], [46.5, 38.9], [47.9, 39.3], [48.3, 38.6], [48.9, 38.4], [50.0, 40.0], [53.9, 37.3],
  [56.0, 38.1], [57.5, 37.9], [59.5, 37.1], [61.2, 36.6], [62.5, 35.3], [64.8, 37.1], [66.5, 37.4], [68.0, 37.0], [70.0, 37.5], [71.5, 37.0], [74.9, 37.2], [74.0, 39.5], [75.5, 40.6], [78.0, 41.0], [80.2, 42.1], [80.5, 45.0],
  [82.5, 45.5], [83.0, 47.2], [85.5, 47.0], [87.5, 49.1], [90.0, 50.4], [94.0, 50.5], [98.0, 52.0], [102.0, 51.5], [106.0, 50.3], [108.0, 49.4], [112.0, 49.5], [116.0, 50.0], [117.8, 49.5], [119.5, 53.3], [121.5, 53.4],
  [125.5, 53.0], [127.5, 49.8], [130.5, 48.9], [132.5, 47.7], [134.7, 48.3], [133.1, 45.0], [131.0, 44.9], [131.3, 43.0], [130.6, 42.4], [134.0, 41.5], [138.0, 46.0], [141.0, 50.0], [145.5, 50.0], [158.5, 50.5], [180.0, 62.0], [180.0, 78.0], [31.2, 78.0]]
const UKRAINE = [[27.1, 51.5], ...B_PL_SU.slice(6), ...B_RO_SU.slice(1), [31.0, 46.0], [33.0, 46.05], [33.7, 46.2], [34.6, 46.1], [35.2, 46.3], [36.0, 46.6], [38.2, 47.05], [39.8, 47.8], [40.1, 49.6], [38.2, 50.1], [37.5, 50.3], [35.6, 50.4], [34.4, 51.7], [33.6, 52.3], [31.8, 52.1], [30.6, 51.4]]
const KAZAKH = [[46.7, 47.7], [46.5, 48.5], [50.0, 51.5], [55.0, 50.7], [61.0, 50.8], [61.5, 54.0], [69.0, 55.4], [76.5, 54.0], [77.0, 51.5], [83.0, 51.0], [87.3, 49.1], [85.5, 47.0], [83.0, 47.2], [82.5, 45.5], [80.5, 45.0], [80.2, 42.1], [74.5, 43.0], [71.0, 42.5], [68.5, 40.6], [66.0, 42.9], [61.0, 44.4], [56.0, 45.0], [53.0, 42.0], [52.5, 41.8], [49.0, 46.4]]
const RED_1919 = [[28.0, 58.0], [27.8, 59.4], [30.5, 60.5], [33.0, 61.5], [36.0, 62.0], [42.0, 61.0], [48.0, 59.5], [51.5, 58.0], [52.0, 55.5], [50.5, 53.0], [47.0, 50.5], [45.5, 48.5], [43.5, 48.8], [41.0, 50.5], [38.0, 52.0], [36.0, 53.0], [33.0, 52.5], [31.0, 52.0], [30.0, 53.5], [28.5, 55.5]]
const MANCHUKUO = [[119.8, 39.9], [118.0, 40.3], [116.5, 41.2], [117.0, 42.8], [119.0, 44.0], [119.8, 46.7], [116.0, 47.8], [115.8, 48.0], [117.8, 49.5], [119.5, 53.3], [121.5, 53.4], [125.5, 53.0], [127.5, 49.8], [130.5, 48.9], [132.5, 47.7], [134.7, 48.3], [133.1, 45.0], [131.0, 44.9], [131.3, 43.0], [130.6, 42.4], [129.5, 42.5], [128.0, 42.0], [126.0, 41.5], [124.3, 40.0], [122.0, 39.0], [121.5, 40.5]]
const KOREA = [[124.3, 40.0], [126.0, 41.5], [128.0, 42.0], [129.5, 42.5], [130.6, 42.4], [131.0, 41.0], [130.0, 35.0], [126.0, 33.0], [124.0, 37.5]]
const JAPAN = [[127.5, 26.0], [129.0, 31.0], [129.2, 34.0], [130.5, 34.8], [135.0, 36.5], [139.5, 40.0], [139.5, 42.0], [141.0, 45.6], [141.6, 46.0], [141.8, 50.0], [144.5, 50.0], [146.0, 43.5], [142.0, 39.0], [141.0, 35.0], [137.0, 33.5], [132.0, 32.0], [131.0, 30.0], [128.0, 26.0]]
const TAIWAN = [[119.5, 21.8], [119.5, 25.5], [122.5, 25.5], [122.5, 21.8]]
const USA = [[-123.3, 49.0], [-95.15, 49.0], [-95.15, 49.4], [-89.6, 48.0], [-84.5, 46.5], [-82.4, 45.3], [-82.5, 42.0], [-79.0, 43.3], [-76.0, 44.2], [-74.7, 45.0], [-71.5, 45.0], [-70.0, 46.7], [-69.2, 47.45], [-67.8, 47.1], [-67.0, 45.0], [-66.5, 44.5],
  [-75.0, 35.0], [-80.0, 25.0], [-81.0, 24.0], [-90.0, 28.8], [-97.15, 25.95], [-99.2, 26.6], [-100.3, 28.0], [-101.4, 29.8], [-102.4, 29.8], [-103.2, 29.0], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-108.2, 31.33], [-111.1, 31.33], [-114.8, 32.5], [-117.1, 32.53], [-118.0, 32.0], [-125.0, 40.0], [-125.0, 48.5]]
const DUST_BOWL = [[-104.5, 36.0], [-104.5, 39.0], [-99.5, 39.0], [-99.0, 35.0], [-102.5, 33.5], [-104.5, 34.5]]
const BRAZIL = [[-51.6, 4.2], [-54.0, 2.3], [-56.5, 1.9], [-58.8, 1.2], [-60.0, 4.5], [-62.0, 4.0], [-64.0, 3.7], [-66.8, 1.2], [-69.5, 1.0], [-69.9, -4.2], [-73.0, -7.3], [-72.8, -9.5], [-70.6, -11.0], [-69.5, -11.0], [-66.5, -9.8], [-65.3, -10.9], [-62.0, -13.0], [-60.5, -13.8], [-60.2, -16.3], [-58.3, -16.3], [-57.6, -19.0], [-58.1, -20.2], [-55.8, -22.3], [-54.3, -24.0], [-54.6, -25.6], [-53.8, -27.2], [-57.6, -30.2], [-53.4, -33.7], [-50.0, -34.0], [-38.0, -15.0], [-34.0, -7.0], [-50.0, 2.0]]
const ARGENTINA = [[-57.6, -30.2], [-53.8, -27.2], [-54.6, -25.6], [-58.0, -24.0], [-62.6, -22.2], [-64.3, -22.8], [-65.7, -22.1], [-67.0, -22.8], [-68.2, -24.4], [-68.5, -27.0], [-69.8, -30.0], [-70.0, -33.0], [-71.0, -36.0], [-71.4, -40.0], [-71.8, -44.0], [-71.7, -46.0], [-72.8, -49.5], [-73.4, -50.5], [-72.0, -51.9], [-68.6, -52.3], [-68.6, -55.0], [-64.0, -56.0], [-60.0, -40.0], [-56.0, -36.0], [-58.4, -33.9], [-58.4, -33.5], [-58.1, -32.0]]
const CHILE = [[-70.4, -18.35], [-69.5, -17.6], [-69.0, -19.0], [-68.0, -21.0], [-67.0, -22.8], [-68.2, -24.4], [-68.5, -27.0], [-69.8, -30.0], [-70.0, -33.0], [-71.0, -36.0], [-71.4, -40.0], [-71.8, -44.0], [-71.7, -46.0], [-72.8, -49.5], [-73.4, -50.5], [-72.0, -51.9], [-68.6, -52.3], [-68.6, -55.0], [-75.0, -56.0], [-76.0, -30.0], [-71.0, -18.0]]
const MALAYA = [[99.5, 6.5], [100.2, 6.45], [101.1, 5.7], [102.1, 6.25], [104.5, 2.0], [104.0, 1.0], [102.0, 1.5], [100.0, 4.0]]
const CEYLON = [[79.3, 10.0], [82.2, 10.0], [82.2, 5.7], [79.3, 5.7]]
const SUMATRA_JAVA = [[94.8, 6.0], [97.8, 5.0], [99.8, 3.0], [103.0, 1.2], [104.5, 0.8], [106.0, -2.0], [109.0, -5.0], [115.0, -7.0], [119.0, -8.0], [125.0, -8.0], [125.0, -11.0], [105.0, -9.0], [100.0, -4.0], [95.0, 2.0]]
const DUTCH_BORNEO = [[108.8, 2.0], [109.6, 1.9], [112.0, 1.5], [114.5, 1.4], [115.5, 3.5], [117.6, 4.2], [119.0, 4.0], [119.5, 0.0], [117.0, -4.5], [110.0, -4.0], [108.5, -2.0]]
const CELEBES = [[119.0, 1.5], [125.5, 2.0], [125.5, -6.0], [119.0, -6.0]]

// ---------- routes ----------
const US_LOANS = [[-73.6, 40.9], [-50.0, 47.0], [-25.0, 50.5], [-6.0, 50.2], [4.0, 51.6], [12.9, 52.4]]
const REP_FRANCE = [[13.0, 52.3], [8.0, 50.6], [2.9, 48.95]]
const REP_BRITAIN = [[13.0, 52.7], [6.0, 53.3], [0.4, 51.65]]
const WAR_DEBTS = [[-0.6, 51.2], [-12.0, 46.0], [-35.0, 41.0], [-55.0, 38.0], [-73.4, 40.3]]
const KOLCHAK = [[73.0, 55.1], [65.5, 56.0], [60.6, 56.6], [56.0, 54.8], [51.5, 54.0]]
const DENIKIN = [[39.0, 45.3], [38.0, 47.5], [36.6, 49.6], [36.2, 51.5], [36.1, 52.7]]
const YUDENICH = [[26.8, 58.9], [28.6, 59.4], [29.8, 59.75]]
const ALLIES_NORTH = [[33.5, 72.0], [38.5, 68.5], [40.3, 64.8]]
const MILAN_ROME = [[9.3, 45.3], [10.4, 44.4], [11.3, 43.6], [12.2, 42.4], [12.45, 42.0]]
const PERUGIA_ROME = [[12.39, 43.0], [12.6, 42.5], [12.55, 42.05]]
const NAPLES_ROME = [[14.2, 40.95], [13.6, 41.4], [12.65, 41.85]]
const RUHR_INVASION = [[4.0, 49.6], [5.8, 50.6], [6.7, 51.35]]
const ITALY_ETHIOPIA = [[14.0, 40.0], [25.0, 34.0], [32.4, 31.3], [33.0, 28.0], [38.0, 18.5], [38.7, 10.0]]
const JAPAN_MANCHURIA = [[139.5, 35.6], [133.0, 34.5], [128.0, 36.5], [124.0, 40.5], [123.6, 41.7]]
const SOVIET_GRAIN = [[33.0, 48.5], [35.5, 52.5], [37.4, 55.5]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { germany: '#5A5A5A', soviet: '#B5482A', newStates: '#4E7A55', italy: '#2E6E9A', fascist: '#3a3a3a', japan: '#C99A3D', usa: '#2E6E9A', export: '#C99A3D', rubber: '#4E7A55', famine: '#7A3B22', red: '#B5482A', white: '#6E5A8F', loans: '#2E6E9A', reparations: '#B5482A', debts: '#4E7A55', faint: '#8A8A8A', nazi: '#7A3B22', austria: '#C99A3D', czech: '#6E5A8F', france: '#2E6E9A' }
const STEPS = [
  {
    title: 'Europe after the peace, 1919–1923', chip: 'After the war',
    caption: 'The war killed about ten million soldiers and broke up four empires. New states appeared between Germany and Soviet Russia; Germany lost land and had to pay reparations; and Italy, though on the winning side, felt cheated of the land it had been promised.',
    view: [-10, 36, 46, 66],
    lands: [{ label: 'Weimar Germany', color: C.germany, polys: [GERMANY, EAST_PRUSSIA], at: [10.0, 50.6] }, { label: 'Soviet Russia', color: C.soviet, polys: [USSR], at: [40.0, 57.0] },
      { label: 'New states', color: C.newStates, polys: [POLAND, CZECHOSLOVAKIA, AUSTRIA, HUNGARY, YUGOSLAVIA, FINLAND, BALTICS], at: [26.5, 62.5] }, { label: 'Italy', color: C.italy, polys: [ITALY], at: [12.4, 43.6] }],
    tags: [{ text: 'Poland', at: [20.0, 52.2] }, { text: 'Czechoslovakia', at: [17.0, 49.4] }, { text: 'Austria', at: [14.6, 47.3] }, { text: 'Hungary', at: [19.2, 46.9] }, { text: 'Yugoslavia', at: [19.0, 44.2] },
      { text: 'Baltic states', at: [24.6, 57.3] }, { text: 'Fiume: Italy wants it', at: [17.5, 45.4] }, { text: 'reparations, war guilt', at: [10.2, 48.9] }],
    cities: ['london', 'paris', 'berlin', 'vienna', 'rome', 'moscow', 'petrograd'],
  },
  {
    title: 'A circle of debts, 1924–1929', chip: 'Debts',
    caption: 'American banks lent money to Germany and Austria. They paid reparations to Britain and France, who used the money to repay their war debts to the United States. When American investors pulled their money out in 1928, the circle broke.',
    view: [-88, 28, 26, 62],
    routes: [{ pts: US_LOANS, color: C.loans, arrow: true, label: 'U.S. loans', labelAt: [-38.0, 49.4] },
      { pts: REP_FRANCE, color: C.reparations, arrow: true, label: 'reparations', labelAt: [9.0, 47.5] }, { pts: REP_BRITAIN, color: C.reparations, arrow: true },
      { pts: WAR_DEBTS, color: C.debts, arrow: true, label: 'war-debt payments', labelAt: [-30.0, 39.0] }],
    tags: [{ text: 'UNITED STATES', at: [-80.0, 35.5] }, { text: 'GERMANY, AUSTRIA', at: [16.0, 55.6] }, { text: 'BRITAIN, FRANCE', at: [-2.0, 44.5] }, { text: 'investors pull out, 1928', at: [-40.0, 53.6] }],
    cities: ['newYork', 'london', 'paris', 'berlin', 'vienna'],
  },
  {
    title: 'The Depression goes global, 1929–1933', chip: 'Depression',
    caption: 'After the crash of 1929, U.S. lenders called in their loans and world trade collapsed. Industrial countries like the United States and Germany saw output fall and unemployment soar. Countries that lived on one export, from Brazil’s coffee to Malaya’s rubber, were hit hardest.',
    view: [-130, -48, 160, 62],
    lands: [{ label: 'Factories idle', color: C.usa, polys: [USA, GERMANY, EAST_PRUSSIA], at: [-92.0, 56.0] }, { label: '', color: C.famine, polys: [DUST_BOWL] },
      { label: 'Single exports collapse', color: C.export, polys: [BRAZIL, ARGENTINA, CHILE], at: [-25.0, -46.0] },
      { label: 'Japan: silk', color: C.japan, polys: [JAPAN], at: [138.0, 47.5] },
      { label: 'Rubber', color: C.rubber, polys: [MALAYA, CEYLON, SUMATRA_JAVA, DUTCH_BORNEO, CELEBES], at: [118.0, -16.0] }],
    tags: [{ text: 'U.S. output halved by 1932', at: [-96.0, 25.0] }, { text: 'Dust Bowl', at: [-111.0, 36.0] }, { text: 'Germany: 6 million jobless', at: [11.0, 59.0] },
      { text: 'coffee', at: [-48.0, -12.0] }, { text: 'wheat, beef', at: [-64.0, -40.0] }, { text: 'nitrates', at: [-82.0, -24.0] }, { text: 'USSR: cut off, little hit', at: [80.0, 56.0] }],
    cities: ['newYork', 'berlin', 'tokyo', 'rio', 'buenosAires', 'santiago', 'singapore', 'colombo', 'batavia'],
  },
  {
    title: 'Revolution and civil war, 1917–1921', chip: 'Civil war',
    caption: 'The Bolsheviks seized power in Petrograd in November 1917 and moved the capital to Moscow. In 1919, White armies attacked from Siberia, the south and the Baltic, and Allied troops landed in the north. The Red Army held the center and won by 1920.',
    view: [18, 42, 80, 68],
    lands: [{ label: 'Red heartland, 1919', color: C.red, polys: [RED_1919], at: [45.5, 58.2] }],
    routes: [{ pts: KOLCHAK, color: C.white, arrow: true, label: 'Kolchak, 1919', labelAt: [68.0, 53.4] },
      { pts: DENIKIN, color: C.white, arrow: true, label: 'Denikin, 1919', labelAt: [41.0, 47.6] },
      { pts: YUDENICH, color: C.white, arrow: true, label: 'Yudenich', labelAt: [25.5, 57.8] },
      { pts: ALLIES_NORTH, color: C.faint, dashed: true, arrow: true, label: 'Allied troops', labelAt: [45.0, 69.5] }],
    tags: [{ text: 'Tsar’s family shot, July 1918', at: [61.0, 58.4] }, { text: 'WHITES', at: [72.0, 60.5] }, { text: 'WHITES', at: [43.0, 46.0] }, { text: 'Trotsky’s Red Army', at: [42.0, 54.0] }],
    cities: ['petrograd', 'moscow', 'ekaterinburg', 'omsk', 'tsaritsyn', 'kiev', 'odessa', 'arkhangelsk', 'ekaterinodar'],
  },
  {
    title: 'Stalin’s revolution from above, 1928–1938', chip: 'Five-year plans',
    caption: 'Stalin’s five-year plans built steel mills, dams and tractor factories, often in new cities such as Magnitogorsk. Forced collectivization took grain from the countryside, and in 1932–1933 famine killed millions, above all in Ukraine and Kazakhstan. Prisoners in the Gulag labor camps dug canals and mines.',
    view: [22, 38, 92, 70],
    lands: [{ label: 'Soviet Union', color: C.faint, polys: [USSR], faint: true, at: [55.0, 63.0] }, { label: 'Famine, 1932–33', color: C.famine, polys: [UKRAINE, KAZAKH], at: [70.0, 46.4] }],
    routes: [{ pts: SOVIET_GRAIN, color: C.famine, arrow: true, label: 'grain seized', labelAt: [30.5, 53.6] }],
    tags: [{ text: 'Ukraine', at: [31.0, 48.9] }, { text: 'Gulag camps', at: [64.5, 66.0] }, { text: 'White Sea Canal, 1933', at: [37.0, 64.6] }, { text: 'steel', at: [58.5, 51.8] }, { text: 'coal, steel', at: [87.0, 55.6] }, { text: 'tractors', at: [44.5, 50.2] }],
    cities: ['moscowL', 'leningrad', 'gorky', 'stalingrad', 'kharkov', 'zaporozhye', 'magnitogorsk', 'kuznetsk', 'karaganda', 'vorkuta'],
  },
  {
    title: 'Mussolini’s Italy, 1919–1936', chip: 'Fascist Italy',
    caption: 'Italy was disappointed by the peace and torn by strikes. In October 1922 Fascist Blackshirts gathered for a March on Rome, and the king invited Mussolini to be prime minister. By 1926 he ruled as dictator, Il Duce.',
    base: 'mediterranean', view: [3, 30.5, 23, 47.5],
    lands: [{ label: 'Kingdom of Italy', color: C.italy, polys: [ITALY], at: [16.5, 39.0] }, { label: 'Italian Libya', color: C.italy, polys: [LIBYA], faint: true, at: [12.5, 31.2] }],
    routes: [{ pts: MILAN_ROME, color: C.fascist, dashed: true, arrow: true, label: 'Mussolini by train', labelAt: [8.8, 43.0] },
      { pts: PERUGIA_ROME, color: C.fascist, arrow: true }, { pts: NAPLES_ROME, color: C.fascist, arrow: true, label: 'Blackshirts', labelAt: [15.0, 41.4] }],
    tags: [{ text: 'March on Rome, Oct 1922', at: [9.0, 40.7] }, { text: 'strikes, 1919–20', at: [8.0, 44.0] }, { text: 'Fiume, annexed 1924', at: [17.0, 44.6] }, { text: 'Matteotti killed, 1924', at: [9.0, 39.6] }],
    cities: ['rome', 'milan', 'turin', 'naples', 'perugia', 'fiume', 'tripoli'],
  },
  {
    title: 'Weimar Germany and the Nazi rise, 1919–1933', chip: 'Weimar',
    caption: 'Germany’s new Weimar Republic faced reparations, French occupation of the Ruhr and the hyperinflation of 1923. Hitler’s Beer Hall Putsch in Munich failed that year. After the Depression struck, the Nazi vote rose from 2.6 percent in 1928 to 37 percent in July 1932.',
    base: 'mediterranean', view: [3, 46.5, 24, 56],
    lands: [{ label: 'Weimar Germany', color: C.germany, polys: [GERMANY, EAST_PRUSSIA], at: [10.5, 51.7] }, { label: 'Ruhr, 1923', color: C.france, polys: [RUHR], at: [5.4, 52.5] },
      { label: 'Saar (League)', color: C.faint, polys: [SAAR], at: [5.6, 49.0] }, { label: '', color: C.faint, polys: [RHINELAND], faint: true }],
    routes: [{ pts: RUHR_INVASION, color: C.france, arrow: true }],
    tags: [{ text: 'Beer Hall Putsch, 1923', at: [10.6, 47.4] }, { text: 'Polish Corridor', at: [18.0, 53.2] }, { text: 'hyperinflation, 1923', at: [14.0, 53.7] }, { text: 'Nazi vote: 2.6% → 37%', at: [17.2, 51.2] }, { text: 'demilitarized Rhineland', at: [5.9, 50.4] }],
    cities: ['berlin', 'hamburg', 'weimar', 'nuremberg', 'munich', 'danzig'],
  },
  {
    title: 'The Nazi racial state, 1933–1938', chip: 'Racial state',
    caption: 'Once in power, the Nazis banned other parties and sent opponents to camps such as Dachau. The Nuremberg Laws of 1935 stripped Jews of citizenship. After Germany annexed Austria in 1938, the Kristallnacht pogrom of November 9–10 struck Jews across both countries.',
    base: 'mediterranean', view: [4, 45.8, 22, 55.6],
    lands: [{ label: 'Nazi Germany', color: C.nazi, polys: [GERMANY, EAST_PRUSSIA, SAAR], at: [9.4, 52.4] }, { label: 'Austria, annexed 1938', color: C.austria, polys: [AUSTRIA], at: [15.6, 46.6] }],
    tags: [{ text: 'Nuremberg Laws, 1935', at: [8.4, 50.0] }, { text: 'Kristallnacht, Nov 1938', at: [16.0, 53.5] }, { text: 'Rhineland remilitarized, 1936', at: [6.0, 50.8] }, { text: 'synagogues burned', at: [16.8, 50.9] }],
    cities: ['berlin', 'sachsenhausen', 'buchenwald', 'nuremberg', 'munich', 'dachau', 'vienna'],
  },
  {
    title: 'The aggressors, 1931–1939', chip: 'Aggression',
    caption: 'Japan seized Manchuria in 1931 and made it the puppet state of Manchukuo. Mussolini conquered Ethiopia in 1935–1936 and Albania in 1939. Hitler annexed Austria in 1938 and took the Czech lands by March 1939. Each step tested a world still struggling with the Depression.',
    view: [-12, -4, 150, 62],
    lands: [{ label: 'Germany, 1939', color: C.nazi, polys: [GERMANY, EAST_PRUSSIA, AUSTRIA, CZECH_LANDS], at: [4.0, 56.5] }, { label: 'Italy’s empire', color: C.italy, polys: [ITALY, LIBYA, ALBANIA, ERITREA, ETHIOPIA, IT_SOMALIA], at: [16.0, 18.0] },
      { label: 'Japan’s empire', color: C.japan, polys: [JAPAN, KOREA, TAIWAN, MANCHUKUO], at: [127.0, 57.0] }, { label: 'USSR', color: C.faint, polys: [USSR], faint: true, at: [85.0, 60.0] }],
    routes: [{ pts: ITALY_ETHIOPIA, color: C.italy, arrow: true, label: 'Ethiopia, 1935', labelAt: [42.0, 22.0] }, { pts: JAPAN_MANCHURIA, color: C.japan, arrow: true, label: 'Manchuria, 1931', labelAt: [118.0, 33.0] }],
    tags: [{ text: 'Austria 1938, Czech lands 1939', at: [22.0, 59.5] }, { text: 'Manchukuo', at: [126.0, 46.0] }],
    cities: ['berlinW', 'romeW', 'addis', 'tokyo', 'mukden'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
