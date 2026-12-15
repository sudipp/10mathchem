// Chapter 26 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (Ming China c. 1600 and the Ming Great Wall, Zheng He's
// voyages, Qing expansion 1616–1760, the Treaty of Nerchinsk 1689, Tokugawa Japan and its "four gates").
// Shared frontiers are written once and reused, so neighboring territories meet without gaps or overlaps.

const CITIES = {
  // China
  beijing: { name: 'Beijing', at: [116.4, 39.9], big: true },
  beijingL: { name: 'Beijing', at: [116.4, 39.9], big: true, side: 'left' },
  nanjing: { name: 'Nanjing', at: [118.8, 32.06], big: true },
  hangzhou: { name: 'Hangzhou', at: [120.16, 30.27] },
  guangzhou: { name: 'Guangzhou (Canton)', at: [113.26, 23.13], big: true, side: 'left' },
  canton: { name: 'Canton', at: [113.26, 23.13], side: 'left' },
  macau: { name: 'Macau', at: [113.55, 22.2], side: 'below' },
  xian: { name: 'Xi’an', at: [108.94, 34.27], side: 'left' },
  mukden: { name: 'Mukden (Shenyang)', at: [123.43, 41.8] },
  shanhai: { name: 'Shanhai Pass', at: [119.75, 40.0], side: 'below' },
  zhangzhou: { name: 'Zhangzhou', at: [117.65, 24.51], side: 'left' },
  zhaoqing: { name: 'Zhaoqing', at: [112.47, 23.05], side: 'left' },
  nanchang: { name: 'Nanchang', at: [115.86, 28.68], side: 'left' },
  lhasa: { name: 'Lhasa', at: [91.1, 29.65] },
  kashgar: { name: 'Kashgar', at: [75.99, 39.47] },
  urga: { name: 'Urga', at: [106.9, 47.9] },
  nerchinsk: { name: 'Nerchinsk', at: [116.6, 51.98] },
  // Korea and Japan
  seoul: { name: 'Seoul', at: [126.98, 37.57], side: 'left' },
  busan: { name: 'Busan', at: [129.04, 35.1], side: 'left' },
  edo: { name: 'Edo (Tokyo)', at: [139.69, 35.69], big: true },
  kyoto: { name: 'Kyoto', at: [135.77, 35.01], side: 'left' },
  osaka: { name: 'Osaka', at: [135.5, 34.69], side: 'below' },
  sekigahara: { name: 'Sekigahara, 1600', at: [136.47, 35.37] },
  nagasaki: { name: 'Nagasaki', at: [129.87, 32.75], side: 'left' },
  dejima: { name: 'Nagasaki (Dejima)', at: [129.87, 32.75], big: true, side: 'left' },
  kagoshima: { name: 'Kagoshima', at: [130.56, 31.6], side: 'left' },
  kagoshimaR: { name: 'Kagoshima', at: [130.56, 31.6] },
  tsushima: { name: 'Tsushima', at: [129.29, 34.4], side: 'left' },
  matsumae: { name: 'Matsumae', at: [140.1, 41.43], side: 'left' },
  shuri: { name: 'Shuri (Ryukyu)', at: [127.72, 26.21], side: 'left' },
  // Southeast Asia and the Indian Ocean
  manila: { name: 'Manila', at: [120.98, 14.6], big: true },
  batavia: { name: 'Batavia', at: [106.85, -6.2], side: 'below' },
  malacca: { name: 'Malacca', at: [102.25, 2.19], side: 'left' },
  calicut: { name: 'Calicut', at: [75.78, 11.25], side: 'left' },
  goa: { name: 'Goa', at: [73.83, 15.5], side: 'left' },
  hormuz: { name: 'Hormuz', at: [56.46, 27.1] },
  aden: { name: 'Aden', at: [45.03, 12.8], side: 'below' },
  mogadishu: { name: 'Mogadishu', at: [45.34, 2.04], side: 'left' },
  malindi: { name: 'Malindi', at: [40.12, -3.22], side: 'left' },
}

// ---------- shared frontiers ----------
// Ming Great Wall, west (Jiayu Pass) to east (Shanhai Pass); index 5 is Yinchuan.
const WALL = [[98.2, 39.8], [100.4, 38.9], [102.6, 37.9], [103.8, 36.8], [105.2, 37.6], [106.2, 38.5], [107.5, 37.8], [109.7, 38.3], [110.5, 38.9], [111.5, 39.4], [113.3, 40.1], [114.9, 40.8], [116.0, 40.4], [117.25, 40.68], [118.3, 40.4], [119.75, 40.0]]
// Western edge of China proper, south (Yunnan) to north (Jiayu Pass).
const CHINA_W = [[98.6, 27.6], [100.0, 28.6], [101.8, 30.2], [102.5, 33.0], [101.5, 35.0], [100.6, 36.4], [99.5, 38.0], [98.2, 39.8]]
// Burma, Laos and Vietnam frontier, west to east (ends on the Gulf of Tonkin).
const SOUTH_W = [[98.6, 27.6], [98.6, 25.8], [97.6, 24.8], [97.8, 23.9], [99.2, 22.1], [100.2, 21.5], [101.2, 21.2], [102.1, 22.4], [103.0, 22.6], [104.5, 22.8], [105.8, 23.0], [106.7, 22.3], [107.4, 21.7], [108.0, 21.55]]
// Korea's Tumen and Yalu frontier, east (Tumen mouth) to west (Yalu mouth).
const KOREA_LINE = [[130.7, 42.3], [129.9, 43.0], [129.0, 42.4], [128.1, 42.0], [126.9, 41.8], [126.0, 41.3], [125.2, 40.6], [124.35, 39.85]]
// Inner Mongolia's western and northern edge, from Yinchuan to the Argun River.
const INNER_N = [[106.2, 38.5], [106.0, 39.6], [106.6, 41.0], [107.0, 42.3], [110.0, 42.8], [112.0, 43.8], [114.5, 44.8], [116.5, 45.5], [118.5, 46.6], [119.9, 46.7], [118.0, 47.8], [115.6, 47.9], [116.7, 49.8]]
// Treaty of Nerchinsk (1689): the Argun River and the Stanovoy Mountains to the Sea of Okhotsk.
const NERCHINSK = [[116.7, 49.8], [117.9, 49.6], [119.3, 50.4], [120.5, 52.0], [121.5, 53.3], [124.0, 54.0], [127.0, 54.6], [130.0, 55.0], [133.0, 55.3], [135.5, 55.0], [137.5, 54.6], [141.0, 54.0]]
// Qing frontier with Russia and Central Asia, east (Argun) to the Himalaya (ends at CHINA_W's first point).
const RUSSIA_W = [[116.7, 49.8], [114.5, 50.2], [111.0, 49.4], [108.0, 49.4], [106.5, 50.3], [104.0, 50.4], [102.0, 51.3], [99.5, 52.0], [97.0, 53.0], [94.0, 52.5], [91.5, 51.5], [89.5, 50.4], [87.8, 49.2], [85.5, 48.5]]
const WEST_FRONT = [[83.0, 47.8], [79.0, 46.6], [76.0, 45.0], [75.0, 42.8], [73.6, 40.0], [74.8, 37.2], [77.8, 35.6], [79.3, 35.0], [79.0, 32.6], [79.4, 31.0], [80.8, 30.2], [81.6, 30.3], [83.4, 29.4], [85.8, 28.4], [88.2, 27.9], [88.9, 27.4], [90.5, 28.1], [92.0, 27.8], [94.5, 29.1], [96.2, 29.3], [97.4, 28.3], [98.6, 27.6]]

// ---------- territories ----------
const CHINA_PROPER = [...WALL, [120.0, 39.3], [121.0, 38.3], [123.5, 37.5], [123.0, 33.0], [122.6, 30.0], [121.0, 26.5], [118.5, 23.0], [114.0, 21.2], [111.5, 17.8], [108.0, 17.8], [108.1, 20.6], ...[...SOUTH_W].reverse(), ...CHINA_W.slice(1)]
const LIAODONG = [[119.75, 40.0], [120.9, 41.3], [122.3, 42.3], [124.0, 42.7], [124.8, 41.6], [124.35, 39.85], [123.3, 39.2], [121.0, 38.3], [120.0, 39.3]]
const MANCHU = [...INNER_N, ...NERCHINSK.slice(1), [141.0, 53.4], [140.7, 50.0], [139.0, 46.0], [135.5, 42.5], [131.4, 41.8], ...KOREA_LINE, [123.3, 39.2], [121.0, 38.3], [120.0, 39.3], ...WALL.slice(5).reverse()]
const MANCHU_1636 = [...INNER_N.slice(0, 10), [121.0, 47.5], [125.0, 47.5], [129.0, 46.0], [131.4, 44.5], [131.4, 41.8], ...KOREA_LINE, [123.3, 39.2], [121.0, 38.3], [120.0, 39.3], ...WALL.slice(5).reverse()]
const HOMELAND = [[124.0, 41.4], [123.6, 42.6], [125.0, 43.6], [127.2, 43.9], [128.4, 42.9], [127.5, 42.2], [126.2, 41.6], [125.0, 41.1]]
const WEST_1760 = [...RUSSIA_W, ...WEST_FRONT, ...CHINA_W.slice(1), ...WALL.slice(1, 6), ...INNER_N.slice(1)]
const TAIWAN = [[120.0, 21.7], [120.0, 25.0], [121.0, 25.6], [122.3, 25.4], [122.3, 21.7]]
const KOREA = [...KOREA_LINE, [123.8, 38.5], [124.3, 36.0], [125.5, 33.0], [127.5, 32.8], [128.6, 34.6], [129.7, 35.6], [130.0, 37.5], [130.5, 40.5], [131.2, 41.8]]
const RUSSIA = [...[...RUSSIA_W].reverse(), ...NERCHINSK.slice(1), [150.0, 58.0], [150.0, 72.0], [60.0, 72.0], [60.0, 55.0], [78.0, 54.0]]
const VIETNAM = [[108.0, 21.55], ...[...SOUTH_W].reverse().slice(1, 7), [102.9, 21.3], [104.0, 20.3], [104.6, 19.3], [105.6, 18.4], [106.4, 17.3], [107.0, 16.3], [107.6, 15.2], [107.5, 12.5], [106.0, 11.0], [104.5, 10.5], [104.0, 8.3], [107.0, 8.0], [109.8, 11.5], [110.0, 17.0], [108.1, 20.6]]
const JAPAN = [[128.8, 34.0], [129.6, 35.2], [132.0, 36.6], [135.5, 36.4], [138.0, 38.5], [139.2, 40.8], [140.0, 41.65], [141.5, 41.6], [142.3, 40.0], [141.5, 37.0], [141.0, 35.0], [139.0, 33.8], [135.5, 32.8], [133.0, 32.0], [131.5, 30.8], [130.2, 30.8], [129.0, 32.0]]
const MATSUMAE = [[139.8, 41.3], [139.8, 42.0], [140.6, 42.0], [140.9, 41.6], [140.6, 41.3]]
const RYUKYU = [[122.8, 23.9], [124.8, 27.0], [127.0, 27.2], [128.6, 27.0], [128.6, 25.8], [125.5, 23.9]]

// ---------- routes ----------
const CANAL = [[120.16, 30.27], [120.62, 31.3], [119.45, 32.2], [119.42, 32.39], [119.0, 33.5], [117.2, 34.26], [116.58, 35.41], [115.7, 36.84], [116.3, 37.45], [117.2, 39.1], [116.4, 39.9]]
const ZHENG_HE = [[118.8, 32.06], [121.2, 31.7], [123.0, 29.0], [120.0, 25.6], [116.0, 22.0], [111.0, 17.0], [109.6, 13.8], [107.0, 9.0], [104.6, 1.4], [102.25, 2.19], [98.0, 5.8], [92.0, 6.5], [81.0, 5.6], [77.0, 7.6], [75.78, 11.25], [68.0, 18.0], [60.5, 23.5], [57.7, 25.6], [56.46, 27.1]]
const ZHENG_HE_AFRICA = [[80.5, 5.5], [73.5, 3.0], [60.0, 2.0], [45.8, 1.8], [42.0, -1.2], [40.2, -3.1]]
const ZHENG_HE_ADEN = [[75.78, 11.25], [62.0, 13.0], [52.0, 12.4], [45.03, 12.79]]
const LI_ZICHENG = [[108.94, 34.27], [110.5, 35.6], [112.55, 37.87], [113.3, 40.0], [115.0, 40.35], [116.3, 39.95]]
const MANCHU_MARCH = [[123.43, 41.8], [121.6, 41.1], [119.9, 40.1], [118.0, 39.75], [116.55, 39.9]]
const HIDEYOSHI = [[129.9, 33.5], [129.1, 35.0], [128.3, 36.3], [127.0, 37.5], [125.8, 39.0]]
const GALLEONS = [[146.0, 13.4], [135.0, 13.0], [125.0, 12.8], [121.3, 14.4]]
const MANILA_CHINA = [[120.6, 15.0], [119.6, 18.5], [118.6, 22.6], [117.9, 24.2]]
const JAPAN_MACAU = [[129.7, 32.6], [126.5, 29.0], [123.2, 25.8], [122.4, 21.2], [118.0, 20.8], [113.8, 22.0]]
const VOC = [[106.8, -5.9], [108.5, -2.0], [107.5, 4.0], [110.5, 12.0], [113.0, 20.5], [113.45, 22.6]]
const XAVIER = [[73.83, 15.5], [76.0, 8.0], [80.0, 5.5], [94.0, 6.2], [98.5, 5.0], [100.0, 3.6], [102.25, 2.19], [104.5, 1.5], [109.0, 10.0], [114.5, 20.5], [119.8, 24.8], [125.0, 29.5], [130.4, 31.4]]
const RICCI = [[113.55, 22.2], [112.47, 23.05], [113.6, 24.8], [115.86, 28.68], [118.8, 32.06], [117.4, 36.0], [116.4, 39.8]]
const TOKAIDO = [[135.77, 35.01], [136.9, 35.1], [137.7, 34.7], [138.4, 35.0], [139.1, 35.25], [139.69, 35.69]]
const SANYODO = [[130.4, 33.6], [131.0, 34.0], [132.5, 34.4], [134.5, 34.8], [135.5, 34.69]]
const SHIPS_NAGASAKI = [[119.0, 22.3], [121.0, 26.5], [125.0, 30.0], [128.5, 32.2], [129.75, 32.7]]
const KOREA_TSUSHIMA = [[129.04, 35.1], [129.29, 34.5]]
const RYUKYU_SATSUMA = [[127.8, 26.4], [129.5, 28.5], [130.5, 31.3]]
const AINU_MATSUMAE = [[143.0, 43.3], [141.5, 42.4], [140.3, 41.6]]
const MACARTNEY = [[114.0, 19.0], [120.5, 25.5], [123.0, 31.0], [122.5, 36.5], [119.5, 38.6], [117.7, 39.0]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { ming: '#C99A3D', wall: '#7A3B22', canal: '#2E6E9A', sea: '#2E6E9A', home: '#5B3F7A', manchu: '#C07AA8', china: '#7FA35A', west: '#D9A441', japan: '#B5482A', korea: '#4E7A55', russia: '#8C8C8C', viet: '#4E7A55', silver: '#6E6E6E', goods: '#B5482A', jesuit: '#6E5A8F', rebel: '#B5482A' }
const QING_ALL = [MANCHU, CHINA_PROPER, WEST_1760, TAIWAN]
const STEPS = [
  {
    title: 'Ming China, 1368–1644', chip: 'Ming China',
    caption: 'The Ming drove out the Mongols in 1368 and ruled from Nanjing. In 1421 Yongle moved the capital north to Beijing to guard against the Mongols. The Grand Canal carried rice north, and in the 1400s–1500s the Ming rebuilt the Great Wall in stone and brick.',
    view: [92, 17, 132, 46],
    lands: [{ label: 'Ming China', color: C.ming, polys: [CHINA_PROPER, LIAODONG], at: [110.0, 29.5] }],
    routes: [{ pts: WALL, color: C.wall, label: 'Great Wall', labelAt: [104.0, 39.2] }, { pts: CANAL, color: C.canal, label: 'Grand Canal', labelAt: [114.6, 35.6] }],
    tags: [{ text: 'MONGOLS', at: [110.0, 43.5] }, { text: 'TIBET', at: [95.0, 33.0] }, { text: 'capital from 1421', at: [116.4, 41.6] }, { text: 'capital, 1368–1421', at: [122.8, 33.4] }, { text: 'Korea', at: [127.6, 39.6] }],
    cities: ['beijing', 'nanjing', 'hangzhou', 'xian', 'guangzhou'],
  },
  {
    title: 'Zheng He’s voyages, 1405–1433', chip: 'Zheng He',
    caption: 'Emperor Yongle sent the admiral Zheng He on seven voyages with fleets of huge treasure ships. They sailed through Southeast Asia to India, the Persian Gulf, Arabia and East Africa, displaying Ming power and collecting tribute. Then the voyages stopped.',
    view: [36, -12, 128, 42],
    lands: [{ label: 'Ming China', color: C.ming, polys: [CHINA_PROPER, LIAODONG], at: [108.0, 30.0] }],
    routes: [{ pts: ZHENG_HE, color: C.sea, arrow: true, label: 'treasure fleets', labelAt: [88.0, 8.2] }, { pts: ZHENG_HE_AFRICA, color: C.sea, dashed: true, arrow: true, label: 'to East Africa', labelAt: [58.0, 4.2] },
      { pts: ZHENG_HE_ADEN, color: C.sea, dashed: true, arrow: true }],
    tags: [{ text: 'giraffe sent to Beijing', at: [52.0, -6.0] }, { text: 'tribute and trade', at: [118.0, 12.0] }],
    cities: ['nanjing', 'malacca', 'calicut', 'hormuz', 'aden', 'mogadishu', 'malindi'],
  },
  {
    title: 'The fall of the Ming, 1550–1644', chip: 'Ming collapse',
    caption: 'Pirates raided the coast, Japan invaded Korea (1592–1598), and famine set off peasant revolts. In 1644 Li Zicheng’s rebels took Beijing. A Ming general opened Shanhai Pass to the Manchus, who drove out the rebels and founded the Qing.',
    view: [100, 24, 136, 47],
    lands: [{ label: 'Ming China', color: C.ming, polys: [CHINA_PROPER], faint: true, at: [111.0, 29.0] }, { label: 'Manchu state, 1636', color: C.manchu, polys: [MANCHU_1636], at: [125.0, 45.4] }],
    routes: [{ pts: WALL, color: C.wall }, { pts: LI_ZICHENG, color: C.rebel, arrow: true, label: 'Li Zicheng, 1644', labelAt: [114.0, 36.2] },
      { pts: MANCHU_MARCH, color: C.home, arrow: true, label: 'Manchus, 1644', labelAt: [118.0, 42.0] }, { pts: HIDEYOSHI, color: C.japan, dashed: true, arrow: true, label: 'Japan invades, 1592', labelAt: [130.5, 36.6] }],
    tags: [{ text: 'pirates raid the coast', at: [126.0, 28.0] }, { text: 'famine and revolts', at: [110.5, 33.0] }],
    cities: ['beijing', 'xian', 'mukden', 'shanhai', 'nanjing', 'seoul'],
  },
  {
    title: 'The Qing empire, 1616–1760', chip: 'Qing expansion',
    caption: 'From their homeland in Manchuria the Manchus took Mongolia and Korea’s submission before 1644, then China. Kangxi conquered Taiwan (1683) and pushed into Mongolia and Tibet; Qianlong conquered Xinjiang (1759). The Qing became the largest Chinese empire ever.',
    view: [68, 14, 146, 57],
    lands: [{ label: 'Qing expansion to 1644', color: C.manchu, polys: [MANCHU], at: [126.5, 50.3] }, { label: 'Manchu homeland', color: C.home, polys: [HOMELAND], at: [126.0, 44.9] },
      { label: '1644–1690', color: C.china, polys: [CHINA_PROPER, TAIWAN], at: [111.0, 28.5] }, { label: 'Qing expansion, 1690–1760', color: C.west, polys: [WEST_1760], at: [92.0, 41.0] }],
    routes: [{ pts: WALL, color: C.wall }],
    tags: [{ text: 'Taiwan, 1683', at: [126.0, 23.0] }, { text: 'Tibet, 1720', at: [88.0, 32.0] }, { text: 'Xinjiang, 1759', at: [82.0, 43.5] }, { text: 'Outer Mongolia, 1691', at: [102.0, 47.0] }, { text: 'RUSSIA', at: [100.0, 55.5] }, { text: 'Korea', at: [127.8, 37.0] }],
    cities: ['beijing', 'mukden', 'lhasa', 'kashgar', 'urga'],
  },
  {
    title: 'Silver for silk: China’s trade, 1550–1800', chip: 'Silver & silk',
    caption: 'The world wanted Chinese silk, porcelain and tea, and paid in silver. Spanish galleons brought American silver to Manila; Portuguese ships at Macau carried Japanese silver; the Dutch traded from Batavia. From 1757 European trade was confined to Canton.',
    view: [96, -9, 146, 40],
    lands: [{ label: 'Qing China', color: C.china, polys: [CHINA_PROPER, TAIWAN], at: [108.0, 31.0] }],
    routes: [{ pts: GALLEONS, color: C.silver, arrow: true, label: 'silver from Acapulco', labelAt: [137.5, 14.6] },
      { pts: MANILA_CHINA, color: C.silver, arrow: true },
      { pts: JAPAN_MACAU, color: C.silver, arrow: true, label: 'Japanese silver', labelAt: [125.2, 26.0] },
      { pts: VOC, color: C.sea, dashed: true, arrow: true, label: 'Dutch VOC', labelAt: [109.0, 6.5] }],
    tags: [{ text: 'silk, porcelain, tea', at: [107.0, 27.0] }, { text: 'Canton system, 1757', at: [116.0, 12.5] }],
    cities: ['canton', 'macau', 'zhangzhou', 'hangzhou', 'manila', 'batavia', 'nagasaki'],
  },
  {
    title: 'Jesuits in East Asia, 1549–1610', chip: 'Missions',
    caption: 'Francis Xavier sailed from Goa by way of Malacca and reached Japan in 1549. Matteo Ricci arrived at Macau in 1582, worked his way north dressed as a Confucian scholar, and reached Beijing in 1601. Japan won many converts; China very few.',
    view: [70, -2, 144, 44],
    lands: [{ label: 'Ming China', color: C.ming, polys: [CHINA_PROPER, LIAODONG], faint: true, at: [103.5, 31.0] }, { label: 'Japan', color: C.japan, polys: [JAPAN], faint: true, at: [139.5, 39.6] }],
    routes: [{ pts: XAVIER, color: C.jesuit, arrow: true, label: 'Xavier, 1549', labelAt: [88.0, 7.4] }, { pts: RICCI, color: C.jesuit, arrow: true, label: 'Ricci, 1582–1601', labelAt: [113.5, 34.0] }],
    tags: [{ text: 'about 300,000 Christians by 1600', at: [137.0, 27.5] }, { text: 'about 200,000 by 1750', at: [104.5, 26.0] }],
    cities: ['goa', 'malacca', 'macau', 'nanchang', 'nanjing', 'beijing', 'kagoshimaR'],
  },
  {
    title: 'Tokugawa Japan, 1600–1867', chip: 'Tokugawa Japan',
    caption: 'Tokugawa Ieyasu won the Battle of Sekigahara in 1600 and ruled as shogun from Edo. About 260 daimyo held their own domains, but alternate attendance made each of them travel to Edo every other year and leave his family there.',
    view: [127, 30, 147, 44],
    lands: [{ label: 'Tokugawa Japan', color: C.japan, polys: [JAPAN, MATSUMAE], at: [139.9, 37.0] }],
    routes: [{ pts: TOKAIDO, color: C.sea, arrow: true, label: 'Tokaido road', labelAt: [138.4, 34.4] }, { pts: SANYODO, color: C.sea, dashed: true, arrow: true, label: 'daimyo processions', labelAt: [130.8, 35.6] }],
    tags: [{ text: 'about 260 daimyo', at: [141.0, 39.5] }, { text: 'Ezo: Ainu lands', at: [143.0, 43.4] }, { text: 'KOREA', at: [128.0, 37.5] }],
    cities: ['edo', 'kyoto', 'osaka', 'sekigahara', 'nagasaki'],
  },
  {
    title: 'The closed country, 1639–1853', chip: 'Closed country',
    caption: 'After 1639 Japanese could not travel abroad and Europeans were shut out, except the Dutch, who traded with Chinese merchants at Nagasaki. Japan still dealt with Korea through Tsushima, with Ryukyu through Satsuma, and with the Ainu through Matsumae.',
    view: [118, 22, 148, 46],
    lands: [{ label: 'Japan', color: C.japan, polys: [JAPAN, MATSUMAE], at: [140.0, 37.0] }, { label: '', color: C.korea, polys: [RYUKYU], faint: true }],
    routes: [{ pts: SHIPS_NAGASAKI, color: C.sea, arrow: true, label: 'Dutch and Chinese ships', labelAt: [125.0, 27.6] }, { pts: KOREA_TSUSHIMA, color: C.korea, arrow: true },
      { pts: RYUKYU_SATSUMA, color: C.korea, arrow: true }, { pts: AINU_MATSUMAE, color: C.korea, arrow: true }],
    tags: [{ text: 'Shimabara revolt, 1637–38', at: [131.5, 30.4] }, { text: 'Ainu', at: [143.2, 43.9] }, { text: 'Korea', at: [127.6, 37.0] }],
    cities: ['dejima', 'tsushima', 'busan', 'kagoshima', 'shuri', 'matsumae', 'edo'],
  },
  {
    title: 'East Asia in 1750', chip: 'East Asia 1750',
    caption: 'In 1750 the Qing ruled the largest empire in Chinese history, bordered by Russia under the Treaty of Nerchinsk (1689). Korea and Vietnam sent tribute to Beijing. Japan kept to itself. Europeans traded only at Canton and Nagasaki.',
    view: [68, 8, 150, 60],
    lands: [{ label: 'Qing empire', color: C.china, polys: QING_ALL, at: [102.0, 37.5] }, { label: 'Russia', color: C.russia, polys: [RUSSIA], faint: true, at: [110.0, 57.0] },
      { label: 'Korea', color: C.korea, polys: [KOREA], at: [127.5, 39.5] }, { label: 'Japan', color: C.japan, polys: [JAPAN, MATSUMAE], at: [140.5, 38.5] }, { label: 'Vietnam', color: C.viet, polys: [VIETNAM], at: [107.0, 14.0] }],
    routes: [{ pts: MACARTNEY, color: C.sea, dashed: true, arrow: true, label: 'Macartney, 1793', labelAt: [126.5, 27.0] }],
    tags: [{ text: 'Treaty of Nerchinsk, 1689', at: [129.0, 56.5] }, { text: 'tribute to Beijing', at: [107.5, 12.2] }, { text: 'Canton only, 1757', at: [114.0, 17.5] }],
    cities: ['beijingL', 'canton', 'lhasa', 'kashgar', 'nerchinsk'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
