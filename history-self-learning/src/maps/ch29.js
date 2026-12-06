// Chapter 29 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (British coalfields, canals and railways c. 1780–1850,
// industrial Europe c. 1850, U.S. industrial regions and railroads c. 1870–1900, European emigration
// 1840–1914, world trade c. 1900).

const CITIES = {
  // Britain
  london: { name: 'London', at: [-0.13, 51.51], big: true },
  manchester: { name: 'Manchester', at: [-2.24, 53.48], big: true },
  cottonopolis: { name: 'Manchester (“Cottonopolis”)', at: [-2.24, 53.48], big: true },
  liverpool: { name: 'Liverpool', at: [-2.98, 53.41], big: true, side: 'left' },
  birmingham: { name: 'Birmingham', at: [-1.9, 52.49] },
  leeds: { name: 'Leeds', at: [-1.55, 53.8] },
  glasgow: { name: 'Glasgow', at: [-4.25, 55.86], side: 'left' },
  edinburgh: { name: 'Edinburgh', at: [-3.19, 55.95] },
  newcastle: { name: 'Newcastle', at: [-1.61, 54.98] },
  coalbrookdale: { name: 'Coalbrookdale', at: [-2.49, 52.64], side: 'left' },
  darlington: { name: 'Darlington', at: [-1.55, 54.52], side: 'left' },
  bristol: { name: 'Bristol', at: [-2.59, 51.45], side: 'left' },
  sheffield: { name: 'Sheffield', at: [-1.47, 53.38] },
  nottingham: { name: 'Nottingham', at: [-1.15, 52.95] },
  dewsbury: { name: 'Dewsbury', at: [-1.63, 53.69] },
  huddersfield: { name: 'Huddersfield', at: [-1.78, 53.65], side: 'left' },
  york: { name: 'York', at: [-1.08, 53.96] },
  newLanark: { name: 'New Lanark', at: [-3.78, 55.66], side: 'left' },
  // Continental Europe
  paris: { name: 'Paris', at: [2.35, 48.86], big: true },
  brussels: { name: 'Brussels', at: [4.35, 50.85] },
  essen: { name: 'Essen', at: [7.01, 51.46] },
  berlin: { name: 'Berlin', at: [13.4, 52.52], big: true },
  leipzig: { name: 'Leipzig', at: [12.37, 51.34], side: 'left' },
  breslau: { name: 'Breslau', at: [17.04, 51.11] },
  lyon: { name: 'Lyon', at: [4.83, 45.76] },
  trier: { name: 'Trier', at: [6.64, 49.75], side: 'below' },
  // World map
  liverpoolW: { name: 'Liverpool', at: [-2.98, 53.41], big: true },
  liverpoolL: { name: 'Liverpool', at: [-2.98, 53.41], big: true, side: 'left' },
  hamburgW: { name: 'Hamburg', at: [9.99, 53.55] },
  naples: { name: 'Naples', at: [14.27, 40.85], side: 'below' },
  newYork: { name: 'New York', at: [-74.0, 40.71], big: true },
  lowell: { name: 'Lowell', at: [-71.32, 42.64], side: 'left' },
  pittsburgh: { name: 'Pittsburgh', at: [-80.0, 40.44], big: true, side: 'left' },
  detroit: { name: 'Detroit', at: [-83.05, 42.33], side: 'left' },
  chicago: { name: 'Chicago', at: [-87.63, 41.88], big: true, side: 'left' },
  birminghamAL: { name: 'Birmingham, Ala.', at: [-86.8, 33.52], side: 'below' },
  newOrleans: { name: 'New Orleans', at: [-90.07, 29.95], side: 'below' },
  sanFrancisco: { name: 'San Francisco', at: [-122.42, 37.77], side: 'below' },
  promontory: { name: 'Promontory, 1869', at: [-112.55, 41.62] },
  montreal: { name: 'Montreal', at: [-73.57, 45.5] },
  vancouver: { name: 'Vancouver', at: [-123.1, 49.28], side: 'below' },
  buenosAires: { name: 'Buenos Aires', at: [-58.38, -34.6], side: 'below' },
  rio: { name: 'Rio de Janeiro', at: [-43.2, -22.9], side: 'below' },
  bombay: { name: 'Bombay', at: [72.88, 19.08], side: 'left' },
  calcutta: { name: 'Calcutta', at: [88.36, 22.57], side: 'left' },
}

// ---------- territories ----------
// British coalfields (simplified)
const COAL_SCOT = [[-4.9, 55.6], [-4.9, 56.1], [-3.0, 56.2], [-2.9, 55.8], [-3.6, 55.6]]
const COAL_NE = [[-1.95, 54.5], [-1.95, 55.3], [-1.3, 55.3], [-1.1, 54.6]]
const COAL_LANCS = [[-2.85, 53.38], [-2.85, 53.75], [-2.05, 53.75], [-2.0, 53.38]]
const COAL_YORKS = [[-1.85, 52.95], [-1.8, 53.9], [-1.3, 53.9], [-1.05, 52.95]]
const COAL_MIDLANDS = [[-2.2, 52.4], [-2.2, 52.75], [-1.85, 52.75], [-1.85, 52.4]]
const COAL_SHROPS = [[-2.6, 52.55], [-2.6, 52.72], [-2.38, 52.72], [-2.38, 52.55]]
const COAL_WALES = [[-4.4, 51.6], [-4.3, 51.85], [-3.0, 51.85], [-3.1, 51.5]]
const COALFIELDS = [COAL_SCOT, COAL_NE, COAL_LANCS, COAL_YORKS, COAL_MIDLANDS, COAL_SHROPS, COAL_WALES]
// Great Britain (Irish Sea points kept between Britain and Ireland)
const BRITAIN = [[-5.8, 49.9], [-5.4, 51.9], [-4.9, 53.3], [-3.6, 54.2], [-5.2, 54.7], [-5.9, 55.3], [-6.3, 56.4], [-6.0, 57.0], [-1.5, 57.0], [2.0, 53.0], [2.0, 50.8], [0.0, 50.5]]
// Textile districts of northern England
const LANCS_COTTON = [[-3.1, 53.35], [-3.05, 54.02], [-2.05, 54.02], [-1.98, 53.42], [-2.5, 53.3]]
const YORKS_WOOL = [[-1.98, 53.5], [-2.05, 54.02], [-1.3, 54.02], [-1.25, 53.55]]
const NOTTS_HOSIERY = [[-1.6, 52.8], [-1.6, 53.2], [-0.9, 53.2], [-0.9, 52.8]]
// Industrial Europe c. 1850
const BELGIUM = [[2.55, 51.09], [3.37, 51.37], [4.24, 51.37], [5.04, 51.48], [5.85, 51.15], [5.64, 50.83], [6.03, 50.73], [6.4, 50.32], [6.03, 50.13], [5.75, 49.54], [5.0, 49.8], [4.84, 50.15], [4.15, 49.98], [4.03, 50.36], [3.15, 50.79]]
const NORD = [[2.0, 50.2], [2.0, 50.95], [2.55, 51.09], [3.15, 50.79], [4.03, 50.36], [3.5, 50.1]]
const RUHR = [[6.5, 51.25], [6.5, 51.7], [7.9, 51.7], [7.9, 51.25]]
const SAXONY = [[12.0, 50.3], [12.2, 51.4], [13.6, 51.4], [14.8, 51.0], [14.0, 50.6], [12.6, 50.2]]
const SILESIA = [[17.9, 50.0], [18.1, 50.7], [19.4, 50.6], [19.2, 49.95]]
// North America
const NEW_ENGLAND = [[-73.6, 41.0], [-73.4, 43.6], [-71.0, 44.0], [-69.8, 43.6], [-69.8, 41.3], [-71.8, 41.2]]
const PENNSYLVANIA = [[-80.52, 39.72], [-80.52, 42.27], [-79.76, 42.27], [-79.76, 42.0], [-75.36, 42.0], [-74.7, 41.35], [-75.1, 40.0], [-75.8, 39.72]]
const GREAT_LAKES = [[-88.2, 41.4], [-88.2, 42.6], [-83.0, 42.6], [-81.0, 41.9], [-80.52, 41.6], [-80.52, 40.6], [-84.5, 41.0]]
const ALABAMA = [[-87.6, 33.0], [-87.6, 34.2], [-86.2, 34.2], [-86.2, 33.0]]
const COTTON_SOUTH = [[-97.5, 29.0], [-97.0, 33.5], [-94.0, 35.0], [-90.0, 35.5], [-85.0, 35.0], [-81.0, 35.3], [-77.5, 36.5], [-76.0, 35.0], [-81.0, 31.0], [-82.0, 29.5], [-85.0, 29.5], [-89.0, 29.0], [-94.0, 29.0]]
// Industrial core c. 1900
const EUROPE_CORE = [[-5.8, 49.9], [-6.0, 56.0], [-2.0, 58.7], [2.0, 56.0], [8.0, 55.0], [15.0, 54.5], [19.0, 54.4], [19.5, 49.5], [13.0, 48.5], [8.0, 47.6], [6.0, 46.5], [2.0, 47.0], [-1.5, 47.5], [-5.0, 48.3]]
const US_CORE = [[-95.0, 37.0], [-95.0, 47.0], [-84.0, 46.5], [-76.0, 44.0], [-67.0, 45.0], [-70.0, 41.0], [-76.0, 37.0]]

// ---------- routes ----------
const BRIDGEWATER = [[-2.38, 53.5], [-2.24, 53.48], [-2.5, 53.38], [-2.73, 53.34]]
const TRENT_MERSEY = [[-2.73, 53.34], [-2.5, 53.25], [-2.18, 53.0], [-1.9, 52.85], [-1.4, 52.85]]
const LEEDS_LIVERPOOL = [[-2.98, 53.41], [-2.63, 53.55], [-2.24, 53.79], [-2.02, 53.96], [-1.55, 53.8]]
const RAW_COTTON = [[-89.5, 29.0], [-85.0, 25.0], [-80.0, 25.0], [-75.0, 32.0], [-60.0, 40.0], [-35.0, 48.0], [-15.0, 51.0], [-6.5, 51.5], [-4.0, 53.3]]
const CLOTH_INDIA = [[-6.0, 50.5], [-12.0, 44.0], [-18.0, 30.0], [-22.0, 8.0], [-8.0, -18.0], [12.0, -36.0], [30.0, -37.0], [48.0, -24.0], [62.0, 0.0], [70.5, 17.0]]
const CLOTH_BRAZIL = [[-11.0, 44.0], [-28.0, 30.0], [-34.0, 10.0], [-37.0, -12.0], [-41.5, -22.0]]
const S_AND_D = [[-1.32, 54.57], [-1.55, 54.52], [-1.75, 54.62]]
const L_AND_M = [[-2.98, 53.41], [-2.62, 53.45], [-2.24, 53.48]]
const LONDON_BIRMINGHAM = [[-0.13, 51.53], [-0.4, 51.75], [-0.76, 52.04], [-1.1, 52.24], [-1.52, 52.41], [-1.9, 52.49]]
const GRAND_JUNCTION = [[-1.9, 52.49], [-2.13, 52.59], [-2.11, 52.81], [-2.44, 53.1], [-2.59, 53.39]]
const GWR = [[-0.13, 51.52], [-0.97, 51.45], [-1.78, 51.56], [-2.36, 51.38], [-2.59, 51.45]]
const EAST_COAST = [[-0.12, 51.53], [-0.24, 52.57], [-0.8, 53.1], [-1.13, 53.52], [-1.08, 53.96], [-1.55, 54.52], [-1.61, 54.97], [-2.0, 55.77], [-3.19, 55.95]]
const WEST_COAST = [[-2.59, 53.39], [-2.7, 53.76], [-2.8, 54.05], [-2.93, 54.89], [-3.6, 55.3], [-4.25, 55.86]]
const MIDLAND = [[-1.9, 52.49], [-1.47, 52.92], [-1.47, 53.38], [-1.55, 53.8]]
const LEEDS_MANCHESTER = [[-2.24, 53.48], [-2.1, 53.65], [-1.78, 53.65], [-1.55, 53.8]]
const RAIL_PARIS_COLOGNE = [[2.35, 48.86], [2.8, 49.9], [3.06, 50.63], [4.35, 50.85], [5.57, 50.63], [6.96, 50.94]]
const RAIL_COLOGNE_BERLIN = [[6.96, 50.94], [7.47, 51.51], [8.8, 52.1], [9.73, 52.37], [11.6, 52.1], [13.4, 52.52]]
const RAIL_BERLIN_BRESLAU = [[13.4, 52.52], [14.55, 52.34], [15.5, 51.5], [17.04, 51.11]]
const RAIL_LEIPZIG_DRESDEN = [[12.37, 51.34], [13.74, 51.05]]
const RAIL_PARIS_LYON = [[2.35, 48.86], [3.57, 47.8], [4.84, 46.78], [4.83, 45.76]]
const TRANSCONTINENTAL = [[-95.94, 41.26], [-104.8, 41.14], [-112.55, 41.62], [-119.8, 39.5], [-121.49, 38.58], [-122.3, 37.8]]
const CANADIAN_PACIFIC = [[-73.57, 45.5], [-75.7, 45.4], [-81.0, 46.5], [-89.2, 48.4], [-97.1, 49.9], [-104.6, 50.45], [-114.07, 51.05], [-123.1, 49.28]]
const IRISH = [[-8.47, 51.7], [-20.0, 49.5], [-45.0, 45.5], [-62.0, 42.5], [-73.5, 40.9]]
const BRITONS = [[-3.4, 53.4], [-6.0, 55.5], [-25.0, 56.0], [-50.0, 50.0], [-71.0, 46.6]]
const GERMANS = [[9.0, 53.9], [4.0, 52.5], [1.5, 50.6], [-6.0, 49.0], [-30.0, 40.0], [-55.0, 37.5], [-73.0, 40.0]]
const JEWS = [[27.5, 53.9], [21.0, 52.2], [16.9, 52.4], [13.4, 52.5], [10.5, 53.5]]
const ITALIANS = [[14.0, 40.6], [8.0, 38.5], [-5.6, 36.0], [-20.0, 20.0], [-32.0, 0.0], [-45.0, -25.0], [-57.5, -35.0]]
const MARX_EXILE = [[6.64, 49.75], [6.96, 50.94], [2.35, 48.86], [4.35, 50.85], [-0.13, 51.51]]
const BEEF_TO_EUROPE = [[-58.0, -35.5], [-45.0, -28.0], [-32.0, -5.0], [-22.0, 20.0], [-14.0, 40.0], [-6.0, 48.0]]
const INDIA_TO_EUROPE = [[72.0, 18.5], [60.0, 14.0], [50.0, 12.5], [43.0, 12.5], [38.0, 20.0], [33.5, 27.5], [32.5, 31.0], [20.0, 34.5], [5.0, 37.5], [-6.0, 36.0], [-11.0, 41.0], [-7.0, 48.0]]
const AFRICA_TO_EUROPE = [[3.0, 5.0], [-10.0, 6.0], [-19.0, 16.0], [-16.0, 30.0], [-11.0, 42.0]]
const GOODS_OUT = [[-4.0, 48.0], [-15.0, 30.0], [-15.0, 10.0], [-5.0, -15.0], [10.0, -36.0], [30.0, -37.0], [55.0, -10.0], [90.0, 2.0], [104.0, 2.0]]
const GOODS_LATAM = [[-9.0, 44.0], [-30.0, 30.0], [-60.0, 15.0], [-78.0, 10.0]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { coal: '#5A4A42', canal: '#2E6E9A', cotton: '#B5482A', cloth: '#6E5A8F', wool: '#C99A3D', rail: '#7A3B22', core: '#B5482A', belgium: '#C99A3D', emerging: '#E07B39', steel: '#5A4A42', newEng: '#2E6E9A', migrants: '#2E6E9A', irish: '#4E7A55', jews: '#6E5A8F', italians: '#B5482A', marx: '#B5482A', raw: '#4E7A55', goods: '#6E5A8F' }
const STEPS = [
  {
    title: 'Britain: coal, iron and water, c. 1780', chip: 'Britain', base: 'mediterranean',
    caption: 'Britain had coal and iron ore close together, rivers and new canals for cheap transport, and no place far from the sea. The agricultural revolution freed workers and fed a growing population. At Coalbrookdale, Abraham Darby first smelted iron with coke in 1709.',
    view: [-7.5, 50.0, 2.5, 56.4],
    lands: [{ label: 'coalfields', color: C.coal, polys: COALFIELDS, at: [-3.7, 52.12] }],
    routes: [{ pts: BRIDGEWATER, color: C.canal }, { pts: TRENT_MERSEY, color: C.canal, label: 'canals', labelAt: [-1.2, 52.7] }, { pts: LEEDS_LIVERPOOL, color: C.canal }],
    tags: [{ text: 'iron smelted with coke, 1709', at: [-4.6, 52.9] }, { text: 'farms: enclosure, new crops', at: [0.0, 52.3] }, { text: 'banks, markets, port', at: [0.5, 51.1] }, { text: 'coal by sea', at: [0.8, 54.6] }],
    cities: ['london', 'manchester', 'liverpool', 'birmingham', 'leeds', 'glasgow', 'newcastle', 'coalbrookdale'],
  },
  {
    title: 'The cotton web, c. 1830', chip: 'Cotton',
    caption: 'Enslaved people in the American South grew the raw cotton. Ships carried it to Liverpool for the mills of Lancashire, and cheap machine-made cloth went back out to Latin America, Africa and India, where hand weavers lost their markets.',
    view: [-100, -40, 100, 60],
    lands: [{ label: 'Cotton South', color: C.cotton, polys: [COTTON_SOUTH], at: [-84.0, 38.6] }],
    routes: [{ pts: RAW_COTTON, color: C.cotton, arrow: true, label: 'raw cotton', labelAt: [-50.0, 47.5] },
      { pts: CLOTH_INDIA, color: C.cloth, arrow: true, label: 'cotton cloth to India', labelAt: [-1.0, -27.0] },
      { pts: CLOTH_BRAZIL, color: C.cloth, dashed: true, arrow: true, label: 'cloth to Latin America', labelAt: [-46.0, 14.0] }],
    tags: [{ text: 'slave-grown cotton', at: [-84.0, 33.2] }, { text: 'Lancashire mills', at: [10.0, 57.0] }, { text: 'hand weavers lose markets', at: [72.0, 33.0] }],
    cities: ['newOrleans', 'liverpoolW', 'rio', 'bombay', 'calcutta'],
  },
  {
    title: 'Railways in Britain, 1825–1850', chip: 'Railways', base: 'mediterranean',
    caption: 'The Stockton and Darlington Railway (1825) hauled coal with steam locomotives; Stephenson’s Rocket won the trials for the Liverpool and Manchester Railway, opened in 1830. By 1850 main lines linked London to the industrial north and Scotland; 13,000 miles of track were laid between 1830 and 1870.',
    view: [-7.5, 50.0, 2.5, 56.4],
    routes: [{ pts: S_AND_D, color: C.cotton, label: 'Stockton–Darlington, 1825', labelAt: [0.1, 54.6] }, { pts: L_AND_M, color: C.cotton, label: 'Liverpool–Manchester, 1830', labelAt: [-4.2, 53.75] },
      { pts: LONDON_BIRMINGHAM, color: C.rail }, { pts: GRAND_JUNCTION, color: C.rail }, { pts: GWR, color: C.rail }, { pts: EAST_COAST, color: C.rail }, { pts: WEST_COAST, color: C.rail },
      { pts: MIDLAND, color: C.rail }, { pts: LEEDS_MANCHESTER, color: C.rail }],
    tags: [{ text: 'main lines by 1850', at: [0.9, 52.1] }, { text: 'Rocket, 1829: 28 mph', at: [-4.6, 53.1] }, { text: 'Bessemer steel, Sheffield', at: [-0.3, 52.95] }],
    cities: ['london', 'manchester', 'liverpool', 'birmingham', 'leeds', 'newcastle', 'darlington', 'glasgow', 'edinburgh', 'bristol'],
  },
  {
    title: 'Factory towns and Luddites, 1811–1832', chip: 'Factory towns', base: 'mediterranean',
    caption: 'Cotton mills crowded around Manchester, woolen mills around Leeds, and knitting frames around Nottingham. From 1811 to 1816 masked Luddites smashed frames and power looms; fourteen were hanged at York in 1813. In 1832 Sadler’s committee heard mill workers such as Matthew Crabtree of Dewsbury.',
    view: [-3.7, 52.6, -0.4, 54.2],
    lands: [{ label: 'Lancashire: cotton', color: C.cotton, polys: [LANCS_COTTON], at: [-2.45, 53.92] }, { label: 'Yorkshire: wool', color: C.wool, polys: [YORKS_WOOL], at: [-1.65, 53.93] },
      { label: 'Nottingham: knitting', color: C.cloth, polys: [NOTTS_HOSIERY], at: [-1.25, 52.86] }],
    tags: [{ text: 'Luddites break frames, 1811', at: [-1.25, 53.12] }, { text: 'Westhoughton mill burned, 1812', at: [-2.6, 53.63] },
      { text: 'Luddites hanged, 1813', at: [-0.75, 53.92] }, { text: 'Crabtree’s mill', at: [-1.45, 53.6] }],
    cities: ['cottonopolis', 'liverpool', 'leeds', 'huddersfield', 'dewsbury', 'nottingham', 'york', 'sheffield'],
  },
  {
    title: 'Industrial Europe, c. 1850', chip: 'Europe', base: 'mediterranean',
    caption: 'Britain was still far ahead. Belgium, with coal and British-trained mechanics, industrialized next, followed by northern France and the German coal and textile regions: the Ruhr, Saxony and Silesia. Railways and the German customs union (Zollverein, 1834) linked them.',
    view: [-10, 43, 22, 57],
    lands: [{ label: 'Britain', color: C.core, polys: [BRITAIN], at: [-1.6, 52.7] }, { label: 'Belgium', color: C.belgium, polys: [BELGIUM], at: [4.6, 50.25] },
      { label: '', color: C.emerging, polys: [NORD, RUHR, SAXONY, SILESIA] }],
    routes: [{ pts: RAIL_PARIS_COLOGNE, color: C.rail, label: 'railways, c. 1850', labelAt: [5.9, 47.4] }, { pts: RAIL_COLOGNE_BERLIN, color: C.rail }, { pts: RAIL_BERLIN_BRESLAU, color: C.rail },
      { pts: RAIL_LEIPZIG_DRESDEN, color: C.rail }, { pts: RAIL_PARIS_LYON, color: C.rail }],
    tags: [{ text: 'Ruhr: coal', at: [8.6, 51.9] }, { text: 'Saxony', at: [14.4, 50.2] }, { text: 'Silesia', at: [19.6, 49.6] }, { text: 'Nord: coal, textiles', at: [1.0, 49.6] },
      { text: 'Zollverein, 1834', at: [10.5, 50.6] }, { text: 'guilds abolished, 1791', at: [1.0, 47.0] }],
    cities: ['london', 'manchester', 'brussels', 'paris', 'essen', 'berlin', 'leipzig', 'breslau', 'lyon'],
  },
  {
    title: 'North America industrializes, 1820–1913', chip: 'North America',
    caption: 'Cotton mills rose in New England in the 1820s. From the 1870s iron and steel grew in Pennsylvania and Alabama, and oil refining and steel around the Great Lakes. Railroads crossed the continent in 1869 and 1885. In 1913 Henry Ford’s Detroit-area plant introduced the moving assembly line.',
    view: [-126, 25, -64, 53],
    lands: [{ label: 'New England', color: C.newEng, polys: [NEW_ENGLAND], at: [-69.0, 47.9] }, { label: 'Pennsylvania: steel', color: C.steel, polys: [PENNSYLVANIA], at: [-77.5, 37.4] },
      { label: '', color: C.steel, polys: [GREAT_LAKES, ALABAMA] }],
    routes: [{ pts: TRANSCONTINENTAL, color: C.rail, label: 'Transcontinental railroad, 1869', labelAt: [-107.0, 43.0] }, { pts: CANADIAN_PACIFIC, color: C.cotton, label: 'Canadian Pacific, 1885', labelAt: [-100.0, 51.6] }],
    tags: [{ text: 'Ford’s assembly line, 1913', at: [-88.5, 44.6] }, { text: 'Standard Oil, Cleveland', at: [-79.0, 43.6] }, { text: 'Alabama iron and steel', at: [-89.5, 31.6] }, { text: 'Carnegie steel', at: [-82.8, 39.0] }],
    cities: ['lowell', 'newYork', 'pittsburgh', 'detroit', 'chicago', 'birminghamAL', 'sanFrancisco', 'promontory', 'montreal', 'vancouver'],
  },
  {
    title: 'The great migration, 1840–1914', chip: 'Migration',
    caption: 'About 50 million Europeans crossed the Atlantic. Britons left crowded slums, the Irish fled the potato famines of the 1840s, Germans and Italians sought land and work, and Jews fled persecution in the Russian Empire. Most went to the United States; others to Canada, Argentina and Brazil.',
    view: [-100, -40, 40, 62],
    routes: [{ pts: IRISH, color: C.irish, arrow: true, label: 'Irish: famine, 1845–49', labelAt: [-24.0, 43.3] },
      { pts: BRITONS, color: C.migrants, arrow: true, label: 'Britons', labelAt: [-36.0, 56.5] },
      { pts: GERMANS, color: C.goods, arrow: true, label: 'Germans, Jews', labelAt: [-38.0, 35.0] },
      { pts: JEWS, color: C.jews, dashed: true, arrow: true, label: 'Jews leave Russia', labelAt: [24.0, 56.5] },
      { pts: ITALIANS, color: C.italians, arrow: true, label: 'Italians, Spaniards', labelAt: [-15.0, 8.0] }],
    tags: [{ text: '50 million cross the Atlantic', at: [-42.0, 24.0] }, { text: 'USA: favored destination', at: [-92.0, 37.0] }, { text: 'Argentina, Brazil', at: [-62.0, -24.0] }],
    cities: ['liverpoolL', 'hamburgW', 'naples', 'newYork', 'montreal', 'buenosAires'],
  },
  {
    title: 'Socialists and reformers, 1800–1890', chip: 'Socialists', base: 'mediterranean',
    caption: 'Robert Owen ran model mills at New Lanark; Charles Fourier planned cooperative communities in France. Marx, exiled from Germany, moved through Paris and Brussels, where he and Engels wrote the Manifesto, to London. Engels studied Manchester’s workers. In the 1880s Bismarck answered socialism with social insurance.',
    view: [-7, 46, 16, 57],
    routes: [{ pts: MARX_EXILE, color: C.marx, dashed: true, arrow: true, label: 'Marx in exile, 1843–49', labelAt: [-1.2, 49.2] }],
    tags: [{ text: 'Owen’s model mills', at: [-3.3, 55.3] }, { text: 'Engels, 1842–44', at: [-4.6, 53.0] }, { text: 'Capital, 1867', at: [0.2, 52.3] },
      { text: 'Fourier', at: [2.4, 47.9] }, { text: 'Manifesto, 1848', at: [5.6, 51.9] }, { text: 'Marx born, 1818', at: [8.6, 49.2] }, { text: 'social insurance, 1883–89', at: [13.4, 53.6] }],
    cities: ['newLanark', 'manchester', 'london', 'paris', 'brussels', 'trier', 'berlin'],
  },
  {
    title: 'A global division of labor, c. 1900', chip: 'Global',
    caption: 'An industrial core in western Europe and the northeastern United States made manufactured goods. Much of the rest of the world exported raw materials and food: Argentine beef, Chilean nitrates, Brazilian coffee, West African palm oil, Egyptian and Indian cotton, Malayan rubber and tin.',
    view: [-125, -45, 125, 65],
    lands: [{ label: 'industrial core', color: C.core, polys: [EUROPE_CORE], at: [7.0, 61.0] }, { label: '', color: C.core, polys: [US_CORE] }],
    routes: [{ pts: BEEF_TO_EUROPE, color: C.raw, arrow: true, label: 'raw materials, food', labelAt: [-19.0, -21.0] }, { pts: INDIA_TO_EUROPE, color: C.raw, arrow: true },
      { pts: AFRICA_TO_EUROPE, color: C.raw, arrow: true }, { pts: GOODS_OUT, color: C.goods, dashed: true, arrow: true, label: 'manufactured goods', labelAt: [60.0, -18.0] },
      { pts: GOODS_LATAM, color: C.goods, dashed: true, arrow: true }],
    tags: [{ text: 'beef, wheat', at: [-62.0, -28.5] }, { text: 'nitrates, copper', at: [-76.0, -22.0] }, { text: 'coffee, rubber', at: [-54.0, -12.0] }, { text: 'palm oil, cocoa', at: [-3.0, 12.0] },
      { text: 'cotton', at: [30.0, 24.0] }, { text: 'cotton, jute, tea', at: [79.0, 26.0] }, { text: 'rubber, tin', at: [103.0, 10.0] }, { text: 'gold, diamonds', at: [25.0, -27.0] }],
    cities: ['newYork', 'buenosAires', 'bombay'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
