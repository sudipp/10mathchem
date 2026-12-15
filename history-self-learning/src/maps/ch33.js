// Chapter 33 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (Europe in 1914, the Western and Eastern Fronts
// 1914–1918, the Ottoman Empire in 1914, the Treaty of Brest-Litovsk 1918, Europe after the peace
// treaties of 1919–1923, and the League of Nations mandates in Southwest Asia).

const CITIES = {
  // Europe
  london: { name: 'London', at: [-0.13, 51.51], big: true, side: 'left' },
  paris: { name: 'Paris', at: [2.35, 48.86], big: true, side: 'left' },
  berlin: { name: 'Berlin', at: [13.4, 52.52], big: true },
  vienna: { name: 'Vienna', at: [16.37, 48.21], big: true, side: 'left' },
  budapest: { name: 'Budapest', at: [19.04, 47.5] },
  rome: { name: 'Rome', at: [12.5, 41.9], side: 'left' },
  belgrade: { name: 'Belgrade', at: [20.46, 44.82] },
  sarajevo: { name: 'Sarajevo', at: [18.41, 43.86], big: true, side: 'left' },
  constantinople: { name: 'Constantinople', at: [28.98, 41.01], big: true },
  istanbul: { name: 'Istanbul', at: [28.98, 41.01], side: 'left' },
  sofia: { name: 'Sofia', at: [23.32, 42.7], side: 'below' },
  bucharest: { name: 'Bucharest', at: [26.1, 44.43] },
  moscow: { name: 'Moscow', at: [37.62, 55.75], big: true },
  petrograd: { name: 'Petrograd', at: [30.32, 59.94], big: true },
  warsaw: { name: 'Warsaw', at: [21.01, 52.23] },
  brussels: { name: 'Brussels', at: [4.35, 50.85], side: 'left' },
  prague: { name: 'Prague', at: [14.42, 50.08] },
  helsinki: { name: 'Helsinki', at: [24.94, 60.17], side: 'below' },
  stockholm: { name: 'Stockholm', at: [18.07, 59.33], side: 'left' },
  zurich: { name: 'Zurich', at: [8.54, 47.37], side: 'left' },
  geneva: { name: 'Geneva (League)', at: [6.14, 46.2], side: 'left' },
  versailles: { name: 'Versailles', at: [2.13, 48.8], big: true, side: 'left' },
  danzig: { name: 'Danzig', at: [18.65, 54.35] },
  // Western Front
  ypres: { name: 'Ypres', at: [2.88, 50.85], side: 'left' },
  liege: { name: 'Liège', at: [5.57, 50.63] },
  verdun: { name: 'Verdun, 1916', at: [5.38, 49.16], big: true },
  amiens: { name: 'Amiens', at: [2.3, 49.9], side: 'left' },
  reims: { name: 'Reims', at: [4.03, 49.25] },
  metz: { name: 'Metz', at: [6.18, 49.12] },
  strasbourg: { name: 'Strasbourg', at: [7.75, 48.58] },
  parisW: { name: 'Paris', at: [2.35, 48.86], big: true, side: 'below' },
  // Eastern and southern fronts
  brestLitovsk: { name: 'Brest-Litovsk', at: [23.7, 52.1], big: true, side: 'below' },
  riga: { name: 'Riga', at: [24.1, 56.95] },
  kiev: { name: 'Kiev', at: [30.52, 50.45] },
  lemberg: { name: 'Lemberg', at: [24.03, 49.84], side: 'left' },
  salonika: { name: 'Salonika', at: [22.94, 40.64], side: 'below' },
  // Southwest Asia and Egypt
  gallipoli: { name: 'Gallipoli', at: [26.4, 40.2], big: true, side: 'left' },
  baghdad: { name: 'Baghdad', at: [44.37, 33.31], big: true },
  basra: { name: 'Basra', at: [47.8, 30.5] },
  kut: { name: 'Kut', at: [45.82, 32.5] },
  jerusalem: { name: 'Jerusalem', at: [35.21, 31.77], side: 'left' },
  damascus: { name: 'Damascus', at: [36.29, 33.51] },
  mecca: { name: 'Mecca', at: [39.83, 21.42], big: true },
  medina: { name: 'Medina', at: [39.61, 24.47] },
  aqaba: { name: 'Aqaba', at: [35.0, 29.53], side: 'left' },
  cairo: { name: 'Cairo', at: [31.24, 30.04], side: 'left' },
  ankara: { name: 'Ankara', at: [32.85, 39.93], big: true },
  beirut: { name: 'Beirut', at: [35.5, 33.89], side: 'left' },
  deirZor: { name: 'Deir ez-Zor', at: [40.14, 35.33] },
  erzurum: { name: 'Erzurum', at: [41.27, 39.9] },
  // The wider world
  bombay: { name: 'Bombay', at: [72.88, 19.08], side: 'left' },
  sydney: { name: 'Sydney', at: [151.2, -33.87], side: 'left' },
  wellington: { name: 'Wellington', at: [174.78, -41.29], side: 'left' },
  halifax: { name: 'Halifax', at: [-63.57, 44.65], side: 'left' },
  dakar: { name: 'Dakar', at: [-17.45, 14.69], side: 'left' },
  qingdao: { name: 'Qingdao', at: [120.38, 36.07], side: 'left' },
  tokyo: { name: 'Tokyo', at: [139.69, 35.69] },
  marseille: { name: 'Marseille', at: [5.37, 43.3], side: 'below' },
  washington: { name: 'Washington', at: [-77.04, 38.9], big: true, side: 'left' },
  newYork: { name: 'New York', at: [-74.0, 40.71] },
  mexicoCity: { name: 'Mexico City', at: [-99.13, 19.43], big: true, side: 'left' },
  brest: { name: 'Brest', at: [-4.49, 48.39], side: 'below' },
  berlinW: { name: 'Berlin', at: [13.4, 52.52], big: true, side: 'left' },
  londonW: { name: 'London', at: [-0.13, 51.51], side: 'below' },
}

// ---------- frontiers of 1914, as shared chains (each is used by both neighbours) ----------
const rev = a => [...a].reverse()
const DE_NL = [[7.2, 53.3], [7.05, 52.65], [7.0, 52.2], [6.0, 51.85], [6.2, 51.4], [6.1, 51.1], [6.02, 50.75]]
const DE_BE = [[6.02, 50.75], [6.1, 50.65], [6.27, 50.5], [6.35, 50.3], [6.13, 50.13]]
const DE_LU = [[6.13, 50.13], [6.5, 49.8], [6.37, 49.47], [6.0, 49.45]]
const DE_FR = [[6.0, 49.45], [5.95, 49.2], [6.1, 48.95], [6.55, 48.75], [7.05, 48.45], [7.15, 48.1], [6.9, 47.8], [7.05, 47.5]]
const DE_CH = [[7.05, 47.5], [7.6, 47.58], [8.6, 47.65], [9.7, 47.55]]
const DE_AT = [[9.7, 47.55], [10.25, 47.3], [10.95, 47.42], [12.2, 47.6], [13.0, 47.5], [12.95, 47.95], [13.45, 48.57], [13.83, 48.77]]
const DE_AH = [[13.83, 48.77], [13.0, 49.3], [12.5, 49.7], [12.1, 50.25], [12.95, 50.45], [13.5, 50.65], [14.3, 50.95], [14.85, 50.9], [15.0, 51.0], [16.3, 50.65], [16.9, 50.45], [17.7, 50.25], [18.0, 50.0], [18.6, 49.95], [19.15, 50.25]]
const DE_RU = [[19.15, 50.25], [18.6, 50.95], [18.1, 51.3], [17.9, 51.8], [18.3, 52.3], [19.0, 52.85], [20.5, 53.2], [22.0, 53.4], [22.8, 54.3], [22.8, 54.9], [21.25, 55.9]]
const AH_RU = [[19.15, 50.25], [20.5, 50.25], [21.75, 50.68], [22.3, 50.55], [23.9, 50.4], [24.9, 50.2], [25.25, 50.1], [26.0, 49.7], [26.2, 49.2], [26.4, 48.6], [26.65, 48.25]]
const AH_CH = [[9.7, 47.55], [9.55, 47.25], [9.6, 47.05], [10.1, 46.85], [10.45, 46.55]]
const AH_IT = [[10.45, 46.55], [10.55, 46.05], [10.85, 45.82], [11.2, 45.75], [11.7, 45.98], [12.1, 46.3], [12.7, 46.62], [13.4, 46.5], [13.55, 46.15], [13.4, 45.75]]
const ADRIATIC_E = [[13.3, 45.6], [13.4, 45.0], [14.2, 44.4], [15.0, 43.6], [16.0, 43.1], [17.3, 42.7], [18.4, 42.3], [19.07, 42.12]]
const AH_MN = [[19.07, 42.12], [18.85, 42.35], [18.6, 42.6], [18.55, 43.0], [18.95, 43.3], [19.3, 43.6]]
const AH_SR = [[19.3, 43.6], [19.5, 44.0], [19.35, 44.4], [19.1, 44.9], [19.9, 44.85], [20.5, 44.82], [21.0, 44.75], [21.5, 44.78], [22.0, 44.6], [22.5, 44.65]]
const AH_RO = [[22.5, 44.65], [23.0, 45.1], [23.8, 45.35], [24.6, 45.4], [25.4, 45.45], [26.35, 45.6], [26.15, 46.3], [25.95, 47.0], [25.3, 47.55], [26.0, 47.9], [26.65, 48.25]]
const RO_RU = [[26.65, 48.25], [27.25, 47.95], [27.6, 47.4], [28.1, 46.8], [28.2, 45.9], [28.2, 45.45], [29.0, 45.35], [29.7, 45.3]]
const SR_BG = [[22.68, 44.22], [22.45, 43.8], [22.7, 43.3], [22.4, 42.85], [22.5, 42.4], [22.9, 42.0], [22.95, 41.35]]
const SR_SOUTH = [[22.95, 41.35], [22.3, 41.15], [21.6, 40.95], [20.95, 40.9], [20.6, 41.1], [20.5, 41.6], [20.55, 42.1], [20.1, 42.5], [20.25, 42.75], [19.95, 43.1], [19.55, 43.4], [19.3, 43.6]]
const BG_RO = [[22.68, 44.22], [23.5, 43.85], [24.5, 43.7], [25.5, 43.65], [26.62, 44.05], [27.3, 43.7], [28.06, 43.33]]
const BG_OT = [[28.0, 41.98], [27.0, 42.05], [26.4, 41.8], [26.35, 41.3], [26.05, 40.7]]
const BG_GR = [[24.6, 40.85], [23.6, 41.35], [22.95, 41.35]]
const FR_BE = [[2.55, 51.09], [2.9, 50.7], [3.25, 50.72], [3.65, 50.45], [4.15, 50.25], [4.2, 49.95], [4.85, 50.15], [4.85, 49.8], [5.4, 49.6], [5.82, 49.55]]
const FR_LU = [[5.82, 49.55], [6.0, 49.45]]
const BE_LU = [[6.13, 50.13], [5.9, 50.05], [5.75, 49.8], [5.82, 49.55]]
const BE_NL = [[3.37, 51.37], [4.25, 51.37], [4.8, 51.5], [5.1, 51.43], [5.5, 51.3], [5.8, 51.15], [5.65, 50.85], [5.7, 50.76], [6.02, 50.75]]
const FR_CH = [[7.05, 47.5], [6.95, 47.4], [6.45, 47.0], [6.1, 46.6], [5.97, 46.2], [6.25, 46.35], [6.8, 46.4], [7.04, 45.92]]
const FR_IT = [[7.04, 45.92], [6.8, 45.65], [7.1, 45.25], [6.65, 45.0], [6.95, 44.65], [6.85, 44.4], [7.7, 44.15], [7.53, 43.78]]
const FR_ES = [[3.17, 42.43], [2.0, 42.4], [1.0, 42.75], [0.0, 42.7], [-1.0, 43.0], [-1.78, 43.37]]
const CH_IT = [[7.04, 45.92], [7.85, 45.92], [8.45, 46.45], [8.9, 45.85], [9.3, 46.5], [10.0, 46.35], [10.45, 46.55]]
const OT_RU = [[41.55, 41.52], [42.3, 41.0], [42.3, 40.4], [42.9, 40.0], [43.7, 39.9], [44.3, 39.7]]
const OT_PERSIA = [[44.3, 39.7], [44.4, 39.4], [44.0, 38.4], [44.3, 37.9], [44.8, 37.2], [45.5, 36.0], [46.0, 35.1], [45.4, 34.0], [46.2, 33.2], [47.5, 32.4], [47.8, 31.4], [48.0, 30.5], [48.6, 29.9]]
const RU_PERSIA = [[44.3, 39.7], [44.8, 39.7], [45.5, 39.0], [46.5, 38.9], [47.9, 39.6], [48.3, 39.0], [48.0, 38.4], [48.9, 38.4]]
const EGYPT_SINAI = [[34.25, 31.3], [34.9, 29.5]]
// ---------- territories, 1914 ----------
const GERMANY = [...DE_NL, ...DE_BE, ...DE_LU, ...DE_FR, ...DE_CH, ...DE_AT, ...DE_AH, ...DE_RU,
  [20.5, 55.3], [19.0, 54.7], [16.0, 54.8], [14.0, 54.5], [12.0, 54.5], [10.9, 54.6], [10.0, 55.0], [9.65, 55.3], [9.15, 55.45], [8.6, 55.45], [8.0, 55.0], [7.8, 54.2], [6.8, 53.7]]
const AUSTRIA_HUNGARY = [...rev(DE_AH), ...rev(DE_AT), ...AH_CH, ...AH_IT, ...ADRIATIC_E, ...AH_MN, ...AH_SR, ...AH_RO, ...rev(AH_RU)]
const FRANCE = [...FR_BE, ...FR_LU, ...rev(DE_FR), ...FR_CH, ...FR_IT, [7.5, 43.4], [5.0, 42.9], [3.3, 42.5], ...FR_ES,
  [-2.0, 44.0], [-1.6, 46.0], [-3.0, 47.0], [-5.5, 48.4], [-3.0, 49.0], [-1.7, 49.85], [0.0, 49.9], [1.4, 50.9]]
const CORSICA = [[8.4, 41.35], [9.7, 41.35], [9.7, 43.1], [8.4, 43.1]]
const BELGIUM = [...BE_NL, ...DE_BE, ...BE_LU, ...rev(FR_BE), [3.0, 51.4]]
const BRITAIN = [[-11.0, 51.0], [-6.0, 49.8], [1.5, 50.6], [2.0, 52.0], [2.0, 59.0], [-8.0, 59.0], [-11.0, 55.0]]
const ITALY = [[7.53, 43.78], ...rev(FR_IT), ...CH_IT, ...AH_IT, [13.0, 45.3], [14.0, 44.2], [16.8, 42.0], [18.8, 40.2], [17.0, 38.5], [16.0, 36.5], [12.0, 36.5], [12.0, 38.3], [11.5, 40.5], [9.8, 43.2], [8.7, 44.0]]
const SARDINIA = [[8.0, 38.8], [10.0, 38.8], [10.0, 41.3], [8.0, 41.3]]
const RUSSIA = [...DE_RU, [21.0, 56.2], [20.6, 57.0], [21.0, 57.9], [19.5, 59.8], [19.8, 61.0], [20.2, 63.0], [23.0, 64.5], [24.15, 65.85], [23.6, 68.0], [21.0, 69.1], [28.9, 69.0], [30.0, 70.5],
  [45.0, 70.0], [62.0, 70.0], [62.0, 36.0], [61.0, 36.5], [54.0, 37.3], [53.5, 38.5], [52.6, 40.5], [51.5, 43.5], [49.8, 45.8], [47.8, 43.5], [49.3, 41.0], [49.3, 38.8], ...rev(RU_PERSIA), ...rev(OT_RU),
  [40.0, 43.5], [37.0, 45.0], [35.0, 44.2], [33.0, 45.0], [31.0, 46.3], [29.7, 45.3], ...rev(RO_RU), ...AH_RU.slice().reverse()]
const SERBIA = [...AH_SR, [22.68, 44.22], ...SR_BG, ...SR_SOUTH]
const ROMANIA = [...AH_RO, ...RO_RU, [29.8, 44.8], [28.9, 44.0], [28.7, 43.6], [28.06, 43.33], ...rev(BG_RO), [22.5, 44.65]]
const BULGARIA = [...BG_RO, [28.7, 42.6], ...BG_OT, [25.2, 40.6], ...BG_GR, ...rev(SR_BG)]
const OTTOMAN = [...rev(BG_OT), [29.5, 41.4], [31.0, 41.6], [33.0, 42.2], [35.0, 42.3], [37.0, 41.4], [39.0, 41.3], [41.0, 41.5], ...OT_RU, ...OT_PERSIA,
  [47.7, 30.1], [46.5, 29.1], [44.0, 29.3], [42.0, 31.0], [39.0, 32.0], [37.8, 29.5], [39.5, 26.5], [41.0, 23.0], [42.5, 20.0], [44.0, 17.5], [45.0, 15.0], [44.8, 13.1], [43.4, 12.6],
  [42.8, 14.5], [41.5, 17.0], [40.0, 19.5], [38.5, 22.0], [37.0, 25.0], [35.2, 28.0], [34.95, 29.4], ...rev(EGYPT_SINAI), [34.2, 32.5], [34.9, 33.5], [35.6, 35.8], [35.9, 36.5],
  [32.0, 36.0], [29.0, 36.0], [27.3, 36.9], [26.9, 37.5], [26.6, 38.6], [26.75, 39.0], [26.0, 39.9]]
const EGYPT = [[25.15, 31.6], [24.7, 30.0], [25.0, 22.0], [36.9, 22.0], [35.0, 27.5], [34.6, 29.0], ...rev(EGYPT_SINAI), [32.0, 31.8], [29.0, 31.3]]
const PERSIA = [...rev(OT_PERSIA), ...RU_PERSIA, [48.95, 38.0], [49.5, 37.5], [50.5, 37.0], [52.0, 36.75], [53.9, 36.9], [54.0, 37.3], [61.0, 36.5], [61.5, 31.0], [61.8, 25.0], [57.0, 25.5], [52.0, 27.0], [50.0, 29.5]]

// ---------- the war overseas ----------
const TOGO = [[-0.15, 11.1], [0.9, 10.95], [1.4, 9.5], [1.65, 6.2], [0.9, 5.9], [0.1, 6.0], [0.6, 7.0], [0.3, 8.5], [-0.5, 9.5]]
const KAMERUN = [[8.6, 4.6], [9.7, 6.5], [11.6, 7.0], [12.4, 8.6], [13.5, 10.2], [14.1, 13.1], [15.6, 10.0], [15.5, 7.5], [17.5, 7.6], [18.6, 4.0], [17.8, 1.5], [16.0, -1.0], [14.0, 0.5], [11.3, 1.0], [9.6, 1.0]]
const GERMAN_SW_AFRICA = [[11.7, -17.3], [20.0, -17.6], [25.2, -17.8], [21.0, -18.3], [20.0, -22.0], [20.0, -24.8], [20.0, -28.4], [16.5, -28.6], [14.0, -27.0], [11.0, -20.0]]
const GERMAN_E_AFRICA = [[29.3, -1.1], [30.5, -1.0], [33.9, -1.0], [37.6, -3.0], [39.2, -4.7], [41.0, -10.5], [38.0, -11.3], [35.5, -11.5], [34.9, -11.4], [33.0, -9.5], [31.0, -8.6], [30.6, -8.0], [29.6, -6.0], [29.1, -3.0]]
const GERMAN_NEW_GUINEA = [[141.0, -2.6], [141.0, -6.0], [144.0, -7.5], [147.5, -8.0], [151.0, -10.5], [155.0, -6.0], [152.0, -2.0], [146.0, -1.5]]
const PROMISED_TO_MEXICO = [[-114.8, 32.5], [-114.6, 35.0], [-114.0, 37.0], [-103.0, 37.0], [-103.0, 36.5], [-100.0, 36.5], [-100.0, 34.56], [-94.5, 33.6], [-94.0, 33.0], [-94.0, 31.0], [-93.6, 29.7],
  [-97.2, 25.9], [-99.5, 27.5], [-101.4, 29.8], [-103.3, 29.0], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-108.2, 31.33], [-111.1, 31.33]]

// ---------- Russia, 1917–1918 ----------
const BL_EAST = [[24.0, 51.6], [25.0, 52.5], [25.8, 53.5], [26.5, 55.0], [26.6, 55.9], [27.8, 56.9], [27.5, 58.0], [28.2, 59.4]]
const LOST_BALTIC_POLAND = [...rev(DE_RU), ...AH_RU.slice(0, 5), ...BL_EAST, [23.0, 59.6], [21.0, 59.2], [21.0, 57.9], [20.6, 57.0], [21.0, 56.2]]
const UKRAINE_1918 = [...AH_RU.slice(4), [27.6, 48.45], [28.5, 47.9], [29.2, 47.4], [29.9, 46.6], [30.2, 46.0], [31.0, 46.3], [33.0, 45.0], [35.0, 44.2], [37.0, 45.0], [38.9, 47.2],
  [40.0, 49.5], [38.0, 50.5], [35.0, 52.0], [32.0, 52.1], [30.5, 51.5], [27.0, 51.8], [24.0, 51.6]]
const FI_RU = [[29.9, 60.15], [31.5, 62.9], [30.1, 64.5], [29.3, 66.0], [30.0, 67.7], [28.9, 69.0], [31.0, 69.7]]
const FINLAND = [[24.15, 65.85], [23.6, 68.0], [21.0, 69.1], [28.0, 70.2], ...rev(FI_RU), [27.0, 60.2], [22.0, 59.7], [19.5, 59.8], [19.8, 61.0], [20.2, 63.0], [23.0, 64.5]]
// ---------- Europe after the peace treaties (frontiers of c. 1923) ----------
const G19_PL = [[13.83, 48.77], [13.0, 49.3], [12.5, 49.7], [12.1, 50.25], [12.95, 50.45], [13.5, 50.65], [14.3, 50.95], [14.85, 50.9], [15.0, 51.0], [16.3, 50.65], [16.9, 50.45], [17.7, 50.25], [18.0, 50.0]]
const G19_EAST = [[18.0, 50.0], [18.6, 50.15], [18.75, 50.35], [18.6, 50.6], [18.3, 50.95], [17.6, 51.4], [16.5, 51.7], [15.9, 52.3], [16.0, 52.9], [17.0, 53.1], [17.3, 53.6], [16.9, 54.1], [17.55, 54.75]]
const EP_PL = [[19.25, 54.3], [19.6, 53.9], [19.6, 53.4], [20.5, 53.2], [21.7, 53.4], [22.8, 54.35]]
const GERMANY_1923 = [...DE_NL, [6.1, 50.65], [6.4, 50.32], [6.13, 50.13], ...DE_LU.slice(0, 3), [6.55, 49.35], [7.0, 49.12], [7.4, 49.17], [8.2, 48.97], [7.8, 48.5], [7.55, 47.95], ...DE_CH.slice(1), ...DE_AT, ...G19_PL, ...G19_EAST,
  [16.0, 54.8], [14.0, 54.5], [12.0, 54.5], [10.9, 54.6], [10.0, 54.85], [9.4, 54.83], [8.6, 54.9], [8.0, 55.0], [7.8, 54.2], [6.8, 53.7]]
const EAST_PRUSSIA = [...EP_PL, [22.85, 55.0], [21.3, 55.25], [20.6, 55.0], [19.6, 54.5]]
const PL_SOV = [[26.7, 55.7], [27.6, 55.1], [27.5, 54.0], [27.5, 53.0], [27.0, 52.5], [27.4, 51.5], [26.8, 50.5], [26.5, 50.2], [26.2, 49.0], [26.0, 48.4]]
const PL_CS = [[22.6, 49.1], [21.0, 49.4], [19.8, 49.2], [18.9, 49.5], [18.6, 49.9], [18.0, 50.0]]
const PL_LT = [[22.8, 54.35], [23.5, 54.2], [24.3, 54.6], [25.0, 55.0], [26.0, 55.6], [26.7, 55.7]]
const POLAND = [...rev(G19_EAST), ...rev(PL_CS), [23.5, 48.9], [24.6, 48.0], [25.2, 47.9], ...rev(PL_SOV), ...rev(PL_LT), ...rev(EP_PL), [18.95, 54.25], [18.5, 54.5]]
const DANZIG = [[18.5, 54.5], [18.95, 54.25], [19.25, 54.3], [19.4, 54.4], [18.9, 54.9]]
const CS_SOUTH = [[24.6, 48.0], [23.5, 47.9], [22.9, 48.0], [22.3, 48.4], [21.5, 48.5], [20.5, 48.3], [19.5, 48.2], [18.8, 47.8], [17.9, 47.75], [17.15, 48.0]]
const AT_CS = [[17.15, 48.0], [16.9, 48.6], [16.0, 48.75], [15.0, 49.0], [14.7, 48.6], [13.83, 48.77]]
const CZECHOSLOVAKIA = [...G19_PL, ...rev(PL_CS), [23.5, 48.9], ...CS_SOUTH, ...AT_CS]
const AT_IT = [[10.45, 46.55], [10.5, 46.85], [11.5, 47.0], [12.1, 47.0], [12.4, 46.7], [13.7, 46.5]]
const AT_YU = [[13.7, 46.5], [14.5, 46.4], [15.6, 46.6], [16.0, 46.7]]
const AT_HU = [[16.0, 46.7], [16.4, 47.0], [16.6, 47.75], [17.15, 48.0]]
const AUSTRIA_1923 = [...rev(DE_AT), ...AH_CH, ...AT_IT, ...AT_YU, ...AT_HU, ...rev(AT_CS)]
const HU_RO = [[22.9, 48.0], [21.9, 47.4], [21.3, 46.6], [20.3, 46.15]]
const HU_YU = [[20.3, 46.15], [19.0, 46.0], [18.8, 45.9], [17.3, 45.9], [16.6, 46.5], [16.0, 46.7]]
const HUNGARY = [...AT_HU, ...rev(CS_SOUTH).slice(0, -2), ...HU_RO, ...HU_YU]
const YU_RO = [[20.3, 46.15], [20.7, 45.75], [21.4, 45.2], [21.5, 44.8], [22.0, 44.6], [22.5, 44.65], [22.68, 44.22]]
const YUGOSLAVIA = [...rev(HU_YU), ...YU_RO, [22.45, 43.8], [22.55, 43.0], [22.4, 42.4], [22.9, 42.0], [22.95, 41.35], [22.3, 41.15], [21.6, 40.95], [20.95, 40.9], [20.6, 41.1], [20.5, 41.6], [20.55, 42.1], [19.7, 42.6], [19.3, 42.1],
  [19.0, 41.85], [18.6, 41.9], [17.5, 42.3], [16.0, 43.0], [15.0, 43.8], [14.5, 44.6], [14.45, 45.35], [14.2, 45.6], [13.9, 46.0], [13.7, 46.45], ...AT_YU.slice(1)]
const ROMANIA_1923 = [...HU_RO, ...YU_RO.slice(1), ...BG_RO.slice(1), [28.7, 43.6], [29.0, 44.3], [29.8, 44.8], [30.0, 45.8], [30.2, 46.0], [29.9, 46.6], [29.2, 47.4], [28.5, 47.9], [27.6, 48.45], [26.6, 48.3], [26.0, 48.4], [25.2, 47.9], [24.6, 48.0], [23.5, 47.9]]
const LT_LV = [[21.05, 56.07], [22.0, 56.4], [24.0, 56.35], [25.5, 56.15], [26.7, 55.7]]
const LITHUANIA = [...LT_LV, ...rev(PL_LT), [22.85, 55.0], [21.3, 55.25], [20.6, 55.6], [20.8, 56.0]]
const LV_EE = [[24.3, 57.9], [25.3, 58.05], [26.5, 57.55], [27.4, 57.6]]
const LATVIA = [...LT_LV, [27.6, 55.8], [28.2, 56.1], [27.8, 57.3], ...rev(LV_EE), [23.5, 57.4], [22.7, 57.85], [21.0, 57.7], [20.6, 57.0]]
const ESTONIA = [...LV_EE, [27.8, 58.0], [27.5, 58.8], [28.0, 59.4], [27.5, 59.8], [23.5, 59.5], [21.5, 59.0], [21.5, 58.0]]

// ---------- Southwest Asia after the war ----------
const TR_SY = [[36.1, 36.7], [36.65, 36.8], [37.2, 36.65], [38.5, 36.8], [40.0, 36.85], [41.0, 37.1], [42.35, 37.1]]
const TR_IQ = [[42.35, 37.1], [43.5, 37.25], [44.25, 37.2], [44.8, 37.2]]
const SY_IQ = [[42.35, 37.1], [41.3, 36.4], [41.2, 34.5], [38.8, 33.37]]
const SY_TJ = [[38.8, 33.37], [36.85, 32.3], [35.95, 32.7], [35.62, 32.7]]
const PAL_EAST = [[35.0, 29.5], [35.4, 30.5], [35.5, 31.5], [35.55, 32.4], [35.62, 32.7]]
const IQ_TJ = [[39.2, 32.15], [38.8, 33.37]]
const TURKEY_1923 = [[26.05, 40.6], [26.35, 41.3], [26.6, 41.7], [27.0, 42.05], [28.0, 41.98], [29.5, 41.4], [31.0, 41.6], [33.0, 42.2], [35.0, 42.3], [37.0, 41.4], [39.0, 41.3], [41.0, 41.5],
  [41.55, 41.52], [42.5, 41.45], [43.4, 41.1], [43.6, 40.6], [43.7, 40.1], [44.3, 39.7], ...OT_PERSIA.slice(1, 5), ...rev(TR_IQ), ...rev(TR_SY), [35.95, 36.65], [32.0, 36.0], [29.0, 36.0], [27.3, 36.9], [26.9, 37.5], [26.6, 38.6], [26.75, 39.0], [26.0, 39.9]]
const SYRIA_LEBANON = [...TR_SY, ...SY_IQ, ...SY_TJ, [35.65, 33.25], [35.1, 33.1], [34.9, 33.5], [35.6, 35.8], [35.9, 36.5]]
const IRAQ = [...TR_IQ, ...OT_PERSIA.slice(5), [47.95, 30.0], [47.7, 30.1], [46.55, 29.1], [44.7, 29.2], [42.1, 31.1], ...IQ_TJ, ...rev(SY_IQ)]
const TRANSJORDAN = [...IQ_TJ, ...SY_TJ, ...rev(PAL_EAST), [36.5, 29.4], [37.5, 30.0], [38.0, 30.5], [37.0, 31.5]]
const PALESTINE = [...EGYPT_SINAI, ...PAL_EAST, [35.65, 33.25], [35.1, 33.1], [34.6, 32.5], [34.0, 31.6]]
const HEJAZ = [[35.0, 29.4], [36.5, 29.4], [37.8, 29.3], [38.5, 27.5], [40.5, 24.0], [41.5, 21.0], [42.0, 19.0], [41.0, 18.5], [38.5, 22.0], [37.0, 25.0], [35.2, 28.0]]
// ---------- routes ----------
const ULTIMATUM = [[16.37, 48.21], [18.2, 46.6], [20.3, 45.0]]
const RUSSIA_MOBILIZES = [[33.0, 53.0], [28.5, 51.6], [25.5, 50.9]]
const INTO_BELGIUM = [[8.0, 51.0], [6.3, 50.75], [4.9, 50.65]]
const BRITAIN_ENTERS = [[0.6, 51.6], [2.0, 51.5], [3.4, 51.2]]
const SCHLIEFFEN_1 = [[6.1, 50.8], [5.57, 50.63], [4.35, 50.85], [3.4, 50.35], [2.9, 49.6], [3.0, 49.05]]
const SCHLIEFFEN_2 = [[6.3, 49.8], [5.4, 49.65], [4.6, 49.35], [3.9, 49.05]]
const PLAN_XVII = [[5.9, 48.55], [6.6, 48.75], [7.2, 48.9]]
const WESTERN_FRONT = [[2.75, 51.13], [2.9, 50.85], [2.95, 50.6], [2.8, 50.3], [2.75, 50.0], [2.95, 49.6], [3.3, 49.4], [4.05, 49.25], [4.95, 49.2], [5.4, 49.2], [5.55, 48.9], [6.05, 48.9], [6.6, 48.55], [7.0, 48.0], [7.1, 47.55]]
const EASTERN_FRONT = [[23.8, 56.95], [26.5, 55.9], [26.6, 54.6], [26.0, 53.1], [26.1, 52.1], [25.3, 50.75], [25.6, 49.55], [25.9, 48.3], [26.5, 47.0], [27.2, 45.8], [28.2, 45.4]]
const BRUSILOV = [[26.8, 50.6], [25.5, 49.6], [24.6, 48.7]]
const ITALIAN_FRONT = [[10.5, 46.4], [11.2, 45.95], [12.0, 46.3], [12.7, 46.55], [13.45, 46.35], [13.6, 45.8]]
const SALONIKA_FRONT = [[19.8, 40.6], [21.0, 40.95], [22.5, 41.15], [23.6, 41.05]]
const GALLIPOLI = [[25.3, 39.85], [25.9, 40.0], [26.25, 40.08]]
const MESOPOTAMIA = [[48.2, 29.9], [47.8, 30.5], [46.5, 31.5], [45.82, 32.5], [44.9, 33.0], [44.4, 33.3]]
const SINAI_PALESTINE = [[32.5, 30.3], [33.8, 31.0], [34.45, 31.5], [35.2, 31.8], [35.6, 32.8], [36.29, 33.51]]
const ARAB_REVOLT = [[39.83, 21.42], [39.2, 24.0], [37.0, 27.0], [35.2, 29.4], [35.9, 31.0], [36.2, 32.6], [36.29, 33.4]]
const DEPORTATIONS = [[41.27, 39.9], [40.0, 38.8], [39.3, 37.5], [40.14, 35.4]]
const RUSSIANS_CAUCASUS = [[43.1, 40.6], [42.2, 40.1], [41.4, 39.9]]
const INDIA_FRANCE = [[72.6, 18.8], [62.0, 15.0], [50.0, 12.2], [43.5, 12.6], [38.0, 20.0], [32.6, 29.8], [32.3, 31.4], [20.0, 35.0], [8.0, 39.0], [5.5, 43.1]]
const INDIA_MESOPOTAMIA = [[72.5, 18.6], [62.0, 23.0], [56.5, 26.3], [50.0, 28.5], [48.4, 29.8]]
const ANZAC = [[174.7, -41.4], [165.0, -38.0], [151.3, -34.0], [150.5, -38.5], [145.0, -40.2], [130.0, -37.0], [115.0, -36.0], [100.0, -15.0], [80.0, 5.0], [60.0, 12.0], [44.5, 12.4], [38.5, 20.5], [32.6, 29.8], [32.3, 31.4], [26.0, 37.5], [26.2, 40.0]]
const CANADA_FRANCE = [[-63.5, 44.5], [-50.0, 46.0], [-30.0, 48.0], [-12.0, 49.0], [-5.0, 49.6], [1.5, 50.2]]
const WEST_AFRICA_FRANCE = [[-17.6, 14.7], [-18.5, 21.0], [-14.0, 30.0], [-9.5, 35.5], [-5.6, 36.0], [0.0, 37.2], [5.3, 43.1]]
const ZIMMERMANN = [[13.4, 52.5], [2.0, 49.5], [-20.0, 44.0], [-50.0, 40.5], [-77.0, 38.9], [-88.0, 30.0], [-99.0, 19.6]]
const AEF = [[-73.8, 40.4], [-60.0, 44.5], [-35.0, 48.5], [-15.0, 49.5], [-4.8, 48.5]]
const LENIN_TRAIN = [[8.54, 47.37], [8.7, 50.1], [13.4, 52.5], [13.6, 54.5], [13.15, 55.4], [18.07, 59.33], [22.0, 64.5], [24.15, 65.85], [25.5, 65.0], [23.8, 61.5], [25.0, 60.3], [30.3, 59.9]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { allies: '#2E6E9A', central: '#B5482A', ottoman: '#C99A3D', italy: '#4E7A55', neutral: '#8A8A8A', britain: '#4E7FA6', front: '#7A3B22', purple: '#6E5A8F', orange: '#E07B39', green: '#4E7A55', gold: '#C99A3D', red: '#B5482A', blue: '#2E6E9A' }
const STEPS = [
  {
    title: 'Europe’s alliances, 1914', chip: 'Alliances', base: 'mediterranean',
    caption: 'Two armed blocs faced each other: the Triple Entente of France, Britain and Russia, and the Central Powers, Germany and Austria-Hungary. After the archduke’s murder in Sarajevo on June 28, 1914, Austria-Hungary declared war on Serbia, Russia mobilized, Germany invaded Belgium, and Britain entered the war.',
    view: [-11, 34, 48, 57],
    lands: [{ label: 'France', color: C.allies, polys: [FRANCE, CORSICA], at: [2.4, 46.6] }, { label: 'Britain', color: C.allies, polys: [BRITAIN], at: [-2.2, 53.0] },
      { label: 'Russia', color: C.allies, polys: [RUSSIA], at: [38.0, 51.5] }, { label: 'Serbia', color: C.allies, polys: [SERBIA], at: [21.3, 43.1] }, { label: '', color: C.allies, polys: [BELGIUM] },
      { label: 'Germany', color: C.central, polys: [GERMANY], at: [10.0, 51.4] }, { label: 'Austria-Hungary', color: C.central, polys: [AUSTRIA_HUNGARY], at: [17.5, 47.6] },
      { label: 'Ottoman Empire', color: C.ottoman, polys: [OTTOMAN], at: [33.5, 38.8] }, { label: 'Bulgaria', color: C.ottoman, polys: [BULGARIA], faint: true, at: [25.3, 42.6] },
      { label: 'Italy', color: C.italy, polys: [ITALY, SARDINIA], at: [10.8, 44.6] }],
    routes: [{ pts: ULTIMATUM, color: C.central, arrow: true, label: 'war on Serbia, July 28', labelAt: [16.8, 40.7] },
      { pts: RUSSIA_MOBILIZES, color: C.allies, arrow: true, label: 'Russia mobilizes', labelAt: [30.5, 53.4] },
      { pts: INTO_BELGIUM, color: C.central, arrow: true, label: 'into Belgium, Aug 4', labelAt: [8.4, 49.6] },
      { pts: BRITAIN_ENTERS, color: C.allies, arrow: true }],
    tags: [{ text: 'Triple Entente (Allies)', at: [-4.5, 44.2] }, { text: 'Central Powers', at: [11.0, 55.8] }, { text: 'Britain enters, Aug 4', at: [-5.0, 48.0] }, { text: 'Italy: Triple Alliance → Allies, 1915', at: [7.5, 38.6] }],
    cities: ['london', 'paris', 'berlin', 'vienna', 'belgrade', 'sarajevo', 'constantinople', 'rome'],
  },
  {
    title: 'The Western Front, 1914–1918', chip: 'Western Front', base: 'mediterranean',
    caption: 'Germany’s Schlieffen Plan sent its armies through Belgium to knock out France quickly. The French and British stopped them at the Marne in September 1914. Both sides dug in, and a line of trenches ran from the English Channel to Switzerland for over three years.',
    view: [-2.5, 46.8, 10.5, 52.6],
    lands: [{ label: 'France', color: C.allies, polys: [FRANCE], at: [1.4, 47.4] }, { label: 'Belgium', color: C.allies, polys: [BELGIUM], faint: true, at: [4.7, 51.25] },
      { label: 'Germany', color: C.central, polys: [GERMANY], at: [8.9, 50.4] }, { label: 'Britain', color: C.allies, polys: [BRITAIN], at: [-0.6, 52.2] }],
    routes: [{ pts: SCHLIEFFEN_1, color: C.central, arrow: true, label: 'Schlieffen Plan, Aug 1914', labelAt: [5.9, 51.55] }, { pts: SCHLIEFFEN_2, color: C.central, arrow: true },
      { pts: PLAN_XVII, color: C.allies, arrow: true, label: 'French Plan XVII', labelAt: [5.4, 48.25] },
      { pts: WESTERN_FRONT, color: C.front, label: 'trench line, 1915–1917', labelAt: [-0.2, 50.0] }],
    tags: [{ text: 'Marne, Sept 1914', at: [3.4, 48.55] }, { text: 'Ypres: gas, 1915', at: [1.0, 51.05] }, { text: 'Somme, 1916', at: [3.7, 50.05] }, { text: 'Alsace-Lorraine (German)', at: [8.6, 48.1] }],
    cities: ['parisW', 'brussels', 'liege', 'ypres', 'amiens', 'reims', 'verdun', 'strasbourg'],
  },
  {
    title: 'The Eastern and southern fronts, 1914–1918', chip: 'Eastern Front', base: 'mediterranean',
    caption: 'In the east the front moved hundreds of miles. Germany crushed a Russian army at Tannenberg in 1914 and pushed Russia out of Poland in 1915; Russia’s Brusilov offensive of 1916 nearly broke Austria-Hungary. Italy joined the Allies in 1915 and fought Austria along the Isonzo, and an Allied army held a front at Salonika.',
    view: [8, 37.5, 44, 57],
    lands: [{ label: 'Germany', color: C.central, polys: [GERMANY], at: [11.5, 52.3] }, { label: 'Austria-Hungary', color: C.central, polys: [AUSTRIA_HUNGARY], at: [19.0, 47.3] },
      { label: 'Russia', color: C.allies, polys: [RUSSIA], at: [35.0, 53.0] }, { label: 'Italy', color: C.italy, polys: [ITALY], at: [12.4, 43.2] },
      { label: 'Romania', color: C.allies, polys: [ROMANIA], faint: true, at: [26.0, 45.0] }, { label: '', color: C.allies, polys: [SERBIA], faint: true },
      { label: 'Bulgaria', color: C.central, polys: [BULGARIA], faint: true, at: [25.4, 42.5] }, { label: '', color: C.ottoman, polys: [OTTOMAN], faint: true }],
    routes: [{ pts: EASTERN_FRONT, color: C.front, label: 'front line, 1915–1917', labelAt: [30.5, 55.6] }, { pts: BRUSILOV, color: C.allies, arrow: true, label: 'Brusilov offensive, 1916', labelAt: [29.8, 48.4] },
      { pts: ITALIAN_FRONT, color: C.front, label: 'Isonzo front', labelAt: [9.8, 44.9] }, { pts: SALONIKA_FRONT, color: C.front, label: 'Salonika front', labelAt: [18.6, 40.0] }],
    tags: [{ text: 'Tannenberg, 1914', at: [19.6, 54.3] }, { text: 'Caporetto, 1917', at: [15.0, 45.4] }, { text: 'Serbia overrun, 1915', at: [20.0, 43.3] }],
    cities: ['berlin', 'vienna', 'warsaw', 'brestLitovsk', 'riga', 'lemberg', 'belgrade', 'salonika', 'bucharest'],
  },
  {
    title: 'The Ottoman fronts, 1914–1918', chip: 'Ottoman fronts',
    caption: 'The Ottoman Empire joined the Central Powers in 1914. Turkish troops threw back the Allied landing at Gallipoli (1915–16). In 1915–16 the government deported and massacred its Armenian subjects. British and Indian troops advanced up Mesopotamia and from Egypt into Palestine, while the Arab Revolt of 1916 rose in the Hejaz.',
    view: [23, 18, 50, 43.5],
    lands: [{ label: 'Ottoman Empire', color: C.ottoman, polys: [OTTOMAN], at: [33.5, 38.6] }, { label: 'Egypt (British)', color: C.britain, polys: [EGYPT], at: [28.8, 26.0] },
      { label: 'Russia', color: C.allies, polys: [RUSSIA], faint: true, at: [47.0, 42.0] }, { label: 'Persia', color: C.neutral, polys: [PERSIA], faint: true, at: [52.5, 31.5] }],
    routes: [{ pts: GALLIPOLI, color: C.allies, arrow: true, label: 'Gallipoli landings, 1915', labelAt: [25.2, 41.6] },
      { pts: MESOPOTAMIA, color: C.britain, arrow: true, label: 'British and Indian troops', labelAt: [47.0, 28.6] },
      { pts: SINAI_PALESTINE, color: C.britain, arrow: true, label: 'Jerusalem taken, Dec 1917', labelAt: [29.6, 33.6] },
      { pts: ARAB_REVOLT, color: C.green, arrow: true, label: 'Arab Revolt, 1916–18', labelAt: [40.0, 27.2] },
      { pts: DEPORTATIONS, color: C.front, dashed: true, arrow: true, label: 'Armenian deportations, 1915–16', labelAt: [44.0, 37.0] },
      { pts: RUSSIANS_CAUCASUS, color: C.allies, arrow: true }],
    tags: [{ text: 'Kut: British surrender, 1916', at: [50.0, 34.6] }],
    cities: ['constantinople', 'gallipoli', 'erzurum', 'deirZor', 'baghdad', 'basra', 'kut', 'jerusalem', 'damascus', 'aqaba', 'medina', 'mecca', 'cairo'],
  },
  {
    title: 'A world war, 1914–1918', chip: 'World war',
    caption: 'Empires brought the whole world into the war. Over a million Indian soldiers served overseas; Australians and New Zealanders fought at Gallipoli; Canadians and West Africans fought in France. Allied forces seized Germany’s colonies in Africa and the Pacific, and Japan took Germany’s base at Qingdao in China.',
    view: [-80, -46, 180, 66],
    lands: [{ label: 'German colonies', color: C.central, polys: [TOGO, KAMERUN, GERMAN_SW_AFRICA, GERMAN_E_AFRICA, GERMAN_NEW_GUINEA], at: [4.0, -8.0] }],
    routes: [{ pts: INDIA_FRANCE, color: C.britain, arrow: true, label: 'Indian troops', labelAt: [56.0, 9.0] }, { pts: INDIA_MESOPOTAMIA, color: C.britain, arrow: true },
      { pts: ANZAC, color: C.allies, arrow: true, label: 'ANZACs', labelAt: [100.0, -24.0] }, { pts: CANADA_FRANCE, color: C.allies, arrow: true, label: 'Canadians', labelAt: [-34.0, 50.5] },
      { pts: WEST_AFRICA_FRANCE, color: C.ottoman, arrow: true, label: 'West African troops', labelAt: [-30.0, 25.0] }],
    tags: [{ text: 'Japan takes Qingdao, 1914', at: [128.0, 44.0] }, { text: 'Twenty-One Demands, 1915', at: [108.0, 26.0] }, { text: 'German Pacific islands seized', at: [146.0, 16.0] }, { text: 'East Africa: fighting until Nov 1918', at: [56.0, -14.0] }],
    cities: ['londonW', 'marseille', 'bombay', 'sydney', 'wellington', 'halifax', 'dakar', 'qingdao', 'tokyo'],
  },
  {
    title: 'The United States enters the war, 1915–1918', chip: 'U.S. enters',
    caption: 'German U-boats tried to starve Britain by sinking ships around the British Isles; the Lusitania went down in 1915 with 128 Americans aboard. In 1917 Germany resumed unrestricted submarine warfare, and the Zimmermann telegram offered Mexico Texas, New Mexico and Arizona. The United States declared war in April 1917, and two million U.S. soldiers reached France.',
    view: [-118, 12, 20, 62],
    lands: [{ label: 'promised to Mexico', color: C.central, polys: [PROMISED_TO_MEXICO], at: [-101.5, 33.2] }, { label: '', color: C.allies, polys: [FRANCE, BRITAIN], faint: true },
      { label: '', color: C.central, polys: [GERMANY], faint: true }],
    routes: [{ pts: ZIMMERMANN, color: C.central, dashed: true, arrow: true, label: 'Zimmermann telegram, Jan 1917', labelAt: [-40.0, 39.2] },
      { pts: AEF, color: C.allies, arrow: true, label: 'U.S. troops, 1917–18', labelAt: [-48.0, 47.6] }],
    tags: [{ text: 'U-boat war zone', at: [-15.0, 57.5] }, { text: 'Lusitania sunk, May 1915', at: [-16.0, 52.6] }, { text: 'U.S. declares war, April 1917', at: [-86.0, 43.5] }],
    cities: ['washington', 'newYork', 'mexicoCity', 'londonW', 'brest', 'berlinW'],
  },
  {
    title: 'Revolution in Russia, 1917–1918', chip: 'Russia',
    caption: 'Food shortages and defeats brought down the tsar in March 1917. Germany let Lenin travel home from Switzerland, and in November 1917 his Bolsheviks seized power in Petrograd. In March 1918, at Brest-Litovsk, they gave up Poland, the Baltic lands, Finland and Ukraine to make peace.',
    view: [6, 43, 48, 68],
    lands: [{ label: 'given up at Brest-Litovsk', color: C.central, polys: [LOST_BALTIC_POLAND, UKRAINE_1918, FINLAND], at: [23.0, 54.2] }, { label: 'Soviet Russia', color: C.allies, polys: [RUSSIA], faint: true, at: [40.0, 58.5] }],
    routes: [{ pts: LENIN_TRAIN, color: C.front, dashed: true, arrow: true, label: 'Lenin’s train, April 1917', labelAt: [12.0, 61.5] }],
    tags: [{ text: 'March 1917: tsar abdicates', at: [36.0, 63.0] }, { text: 'Nov 1917: Bolsheviks seize power', at: [36.0, 61.4] }, { text: 'Ukraine', at: [33.0, 48.6] }, { text: 'Finland', at: [27.0, 63.6] }, { text: 'civil war, 1918–1921', at: [42.0, 53.3] }],
    cities: ['petrograd', 'moscow', 'brestLitovsk', 'kiev', 'warsaw', 'riga', 'helsinki', 'stockholm', 'zurich', 'berlinW'],
  },
  {
    title: 'Europe after the peace, 1919–1923', chip: 'New Europe',
    caption: 'The Treaty of Versailles took Alsace-Lorraine and the Polish Corridor from Germany, demilitarized the Rhineland and took all its colonies. Austria-Hungary broke up into Austria, Hungary, Czechoslovakia and Yugoslavia, with land to Romania, Poland and Italy. Finland, Estonia, Latvia, Lithuania and Poland broke away from Russia.',
    view: [-6, 38, 40, 66],
    lands: [{ label: 'Germany', color: C.neutral, polys: [GERMANY_1923, EAST_PRUSSIA], faint: true, at: [10.6, 50.6] }, { label: 'Poland', color: C.red, polys: [POLAND], at: [19.6, 52.2] },
      { label: 'Czechoslovakia', color: C.purple, polys: [CZECHOSLOVAKIA], at: [17.0, 49.2] }, { label: 'Austria', color: C.gold, polys: [AUSTRIA_1923], at: [13.2, 47.2] },
      { label: 'Hungary', color: C.green, polys: [HUNGARY], at: [18.6, 46.9] }, { label: 'Yugoslavia', color: C.blue, polys: [YUGOSLAVIA], at: [19.0, 44.0] },
      { label: 'Romania', color: C.orange, polys: [ROMANIA_1923], at: [25.0, 45.7] }, { label: 'Finland', color: C.purple, polys: [FINLAND], at: [26.0, 63.5] },
      { label: 'Estonia', color: C.green, polys: [ESTONIA], at: [25.8, 58.8] }, { label: 'Latvia', color: C.gold, polys: [LATVIA], at: [25.6, 57.0] },
      { label: 'Lithuania', color: C.front, polys: [LITHUANIA], at: [23.9, 55.4] }, { label: '', color: C.neutral, polys: [DANZIG], faint: true }],
    tags: [{ text: 'Alsace-Lorraine to France', at: [3.0, 47.6] }, { text: 'Rhineland demilitarized', at: [6.6, 52.9] }, { text: 'Polish Corridor', at: [15.6, 55.4] }, { text: 'Soviet Union (1922)', at: [35.0, 55.0] }, { text: 'South Tyrol, Trieste to Italy', at: [8.5, 43.0] }],
    cities: ['versailles', 'berlin', 'danzig', 'geneva'],
  },
  {
    title: 'Southwest Asia after the war, 1920–1923', chip: 'Mandates',
    caption: 'The League of Nations gave Britain and France “mandates” over the Ottoman Empire’s Arab lands: Syria and Lebanon to France; Iraq, Palestine and Transjordan to Britain. Mustafa Kemal’s nationalists threw out the Treaty of Sèvres, and the Treaty of Lausanne (1923) recognized the Republic of Turkey.',
    view: [24, 18, 52, 43],
    lands: [{ label: 'Republic of Turkey, 1923', color: C.red, polys: [TURKEY_1923], at: [33.0, 38.9] }, { label: 'Syria & Lebanon (French)', color: C.blue, polys: [SYRIA_LEBANON], at: [39.6, 35.4] },
      { label: 'Iraq (British)', color: C.gold, polys: [IRAQ], at: [44.8, 32.2] }, { label: 'Transjordan (British)', color: C.orange, polys: [TRANSJORDAN], at: [39.8, 30.4] },
      { label: 'Palestine (British)', color: C.purple, polys: [PALESTINE], at: [26.5, 33.4] }, { label: 'Kingdom of Hejaz', color: C.green, polys: [HEJAZ], at: [42.0, 24.3] },
      { label: 'Egypt', color: C.neutral, polys: [EGYPT], faint: true, at: [28.8, 26.0] }],
    tags: [{ text: 'mandates under the League of Nations', at: [44.0, 28.2] }, { text: 'Sèvres 1920 → Lausanne 1923', at: [28.0, 43.2] }],
    cities: ['istanbul', 'ankara', 'beirut', 'damascus', 'baghdad', 'jerusalem', 'mecca', 'cairo'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
