// Chapter 28 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (North America 1775, France 1789, Napoleon's Europe 1812,
// Hispaniola 1790, Latin America 1830, Europe 1815, the unification of Italy and Germany 1859–1871).

const CITIES = {
  // North America
  boston: { name: 'Boston', at: [-71.06, 42.36] },
  newYork: { name: 'New York', at: [-74.0, 40.71] },
  philadelphia: { name: 'Philadelphia', at: [-75.16, 39.95], big: true, side: 'left' },
  saratoga: { name: 'Saratoga, 1777', at: [-73.64, 43.0], side: 'left' },
  yorktown: { name: 'Yorktown, 1781', at: [-76.51, 37.24], big: true },
  charleston: { name: 'Charleston', at: [-79.93, 32.78], side: 'left' },
  savannah: { name: 'Savannah', at: [-81.09, 32.08], side: 'left' },
  quebec: { name: 'Quebec', at: [-71.21, 46.81], side: 'left' },
  montreal: { name: 'Montreal', at: [-73.57, 45.5], side: 'left' },
  newOrleans: { name: 'New Orleans', at: [-90.07, 29.95], side: 'below' },
  // France and Europe
  paris: { name: 'Paris', at: [2.35, 48.86], big: true },
  versailles: { name: 'Versailles', at: [2.13, 48.8], side: 'below' },
  varennes: { name: 'Varennes', at: [5.03, 49.23] },
  lyon: { name: 'Lyon', at: [4.84, 45.76] },
  marseille: { name: 'Marseille', at: [5.37, 43.3], side: 'left' },
  toulon: { name: 'Toulon', at: [5.93, 43.12] },
  nantes: { name: 'Nantes', at: [-1.55, 47.22], side: 'left' },
  bordeaux: { name: 'Bordeaux', at: [-0.58, 44.84], side: 'left' },
  brest: { name: 'Brest', at: [-4.49, 48.39], side: 'left' },
  london: { name: 'London', at: [-0.13, 51.51], side: 'left' },
  lisbon: { name: 'Lisbon', at: [-9.14, 38.72] },
  madrid: { name: 'Madrid', at: [-3.7, 40.42] },
  rome: { name: 'Rome', at: [12.5, 41.9], side: 'left' },
  vienna: { name: 'Vienna', at: [16.37, 48.21], big: true },
  berlin: { name: 'Berlin', at: [13.4, 52.52], big: true },
  warsaw: { name: 'Warsaw', at: [21.01, 52.23] },
  moscow: { name: 'Moscow', at: [37.62, 55.75], big: true, side: 'below' },
  elba: { name: 'Elba, 1814', at: [10.3, 42.78], side: 'left' },
  ajaccio: { name: 'Corsica', at: [8.74, 41.92], side: 'left' },
  frankfurt: { name: 'Frankfurt', at: [8.68, 50.11], side: 'left' },
  milan: { name: 'Milan', at: [9.19, 45.46], side: 'left' },
  budapest: { name: 'Budapest', at: [19.04, 47.5] },
  prague: { name: 'Prague', at: [14.42, 50.08], side: 'left' },
  athens: { name: 'Athens', at: [23.73, 37.98] },
  constantinople: { name: 'Constantinople', at: [28.98, 41.01] },
  turin: { name: 'Turin', at: [7.69, 45.07], side: 'left' },
  genoa: { name: 'Genoa', at: [8.93, 44.41], side: 'below' },
  venice: { name: 'Venice', at: [12.33, 45.44] },
  naples: { name: 'Naples', at: [14.27, 40.85], side: 'below' },
  marsala: { name: 'Marsala', at: [12.44, 37.8], side: 'left' },
  palermo: { name: 'Palermo', at: [13.36, 38.12] },
  basel: { name: 'Basel', at: [7.59, 47.56], side: 'left' },
  kiev: { name: 'Kiev', at: [30.52, 50.45] },
  odessa: { name: 'Odessa', at: [30.73, 46.48] },
  jerusalem: { name: 'Jerusalem', at: [35.21, 31.77], big: true, side: 'left' },
  // the revolts of 1848 and the unification of Italy
  paris48: { name: 'Paris, 1848', at: [2.35, 48.86], big: true },
  frankfurt48: { name: 'Frankfurt, 1848', at: [8.68, 50.11], side: 'left' },
  berlin48: { name: 'Berlin, 1848', at: [13.4, 52.52], big: true },
  vienna48: { name: 'Vienna, 1815 & 1848', at: [16.37, 48.21], big: true },
  prague48: { name: 'Prague, 1848', at: [14.42, 50.08], side: 'left' },
  budapest48: { name: 'Budapest, 1848', at: [19.04, 47.5] },
  milan48: { name: 'Milan, 1848', at: [9.19, 45.46], side: 'left' },
  rome1870: { name: 'Rome, 1870', at: [12.5, 41.9], side: 'left' },
  versailles71: { name: 'Versailles: empire, 1871', at: [2.13, 48.8], side: 'left' },
  // Caribbean and Latin America
  capFrancais: { name: 'Cap-Français', at: [-72.2, 19.76], big: true },
  portAuPrince: { name: 'Port-au-Prince', at: [-72.34, 18.54], side: 'below' },
  gonaives: { name: 'Gonaïves, 1804', at: [-72.69, 19.45], side: 'left' },
  jeremie: { name: 'Jérémie', at: [-74.12, 18.65], side: 'below' },
  santoDomingo: { name: 'Santo Domingo', at: [-69.93, 18.47], side: 'below' },
  mexicoCity: { name: 'Mexico City', at: [-99.13, 19.43] },
  dolores: { name: 'Dolores, 1810', at: [-100.93, 21.16], side: 'left' },
  caracas: { name: 'Caracas', at: [-66.9, 10.48], big: true },
  bogota: { name: 'Bogotá', at: [-74.07, 4.71], side: 'left' },
  quito: { name: 'Quito', at: [-78.47, -0.18], side: 'left' },
  lima: { name: 'Lima', at: [-77.04, -12.05], side: 'left' },
  santiago: { name: 'Santiago', at: [-70.65, -33.45], side: 'left' },
  buenosAires: { name: 'Buenos Aires', at: [-58.38, -34.6], side: 'below' },
  rio: { name: 'Rio de Janeiro', at: [-43.2, -22.9], big: true },
}

// ---------- territories ----------
// North America, 1775
const THIRTEEN = [[-67.8, 47.1], [-69.2, 47.45], [-70.0, 46.4], [-71.5, 45.0], [-74.7, 45.0], [-76.3, 44.2], [-79.0, 43.3], [-79.1, 42.9], [-80.5, 42.1], [-80.5, 40.6], [-82.6, 38.7], [-85.7, 38.3], [-88.0, 37.8], [-89.2, 37.0], [-89.5, 36.0], [-90.1, 35.0], [-91.0, 33.0], [-91.6, 31.0], [-85.0, 31.0], [-84.9, 30.7], [-81.5, 30.7], [-79.0, 30.5], [-70.0, 35.0], [-66.8, 43.0], [-66.9, 44.9], [-67.8, 45.7]]
const QUEBEC = [[-89.2, 37.0], [-88.0, 37.8], [-85.7, 38.3], [-82.6, 38.7], [-80.5, 40.6], [-80.5, 42.1], [-79.1, 42.9], [-79.0, 43.3], [-76.3, 44.2], [-74.7, 45.0], [-71.5, 45.0], [-70.0, 46.4], [-69.2, 47.45], [-67.8, 47.1], [-67.8, 48.0], [-64.3, 48.0], [-63.5, 48.4], [-60.0, 50.0], [-57.1, 51.4], [-64.0, 52.0], [-72.0, 52.0], [-79.0, 51.5], [-85.0, 49.5], [-90.0, 48.8], [-95.2, 49.0], [-95.2, 47.2], [-91.2, 43.0], [-90.5, 41.5], [-91.4, 40.4], [-90.2, 38.6]]
const NOVA_SCOTIA = [[-67.8, 47.1], [-67.8, 48.0], [-64.3, 48.0], [-60.4, 47.3], [-59.5, 45.5], [-66.8, 43.0], [-66.9, 44.9], [-67.8, 45.7]]
const LOUISIANA = [[-95.2, 47.2], [-91.2, 43.0], [-90.5, 41.5], [-91.4, 40.4], [-90.2, 38.6], [-89.2, 37.0], [-89.5, 36.0], [-90.1, 35.0], [-91.0, 33.0], [-91.6, 31.0], [-91.2, 30.5], [-90.5, 30.3], [-89.6, 30.2], [-89.3, 29.0], [-95.0, 28.5], [-104.0, 30.0], [-104.0, 47.2]]
const FLORIDAS = [[-91.6, 31.0], [-85.0, 31.0], [-84.9, 30.7], [-81.5, 30.7], [-79.0, 30.5], [-79.6, 24.6], [-82.5, 24.0], [-88.0, 29.5], [-89.3, 29.0], [-89.6, 30.2], [-90.5, 30.3], [-91.2, 30.5]]
// France, 1789
const FRANCE = [[-1.8, 43.4], [0.7, 42.8], [3.2, 42.4], [4.5, 42.6], [7.3, 43.5], [7.2, 43.65], [6.9, 44.4], [7.0, 45.0], [6.6, 45.1], [5.8, 45.4], [5.9, 46.1], [6.1, 46.6], [6.9, 47.4], [7.6, 47.6], [7.8, 48.6], [8.2, 49.0], [7.0, 49.1], [6.7, 49.3], [6.1, 49.5], [5.0, 49.8], [4.2, 50.0], [3.0, 50.7], [2.5, 51.1], [1.5, 51.2], [-2.0, 50.0], [-5.5, 48.5], [-2.0, 46.0], [-1.8, 43.6]]
const CORSICA = [[8.4, 41.3], [9.7, 41.3], [9.7, 43.1], [8.4, 43.1]]
// Napoleon's Europe, 1812
const EMPIRE_1812 = [[-1.8, 43.4], [0.7, 42.8], [3.2, 42.4], [4.5, 42.6], [7.3, 43.5], [8.5, 44.0], [10.0, 43.9], [11.0, 42.5], [12.5, 41.4], [13.2, 41.2], [13.6, 41.8], [13.4, 42.6], [13.0, 42.6], [12.2, 43.5], [10.6, 44.3], [10.5, 44.9], [9.2, 45.2], [8.7, 45.3], [8.5, 46.2], [7.0, 46.0], [6.1, 46.2], [6.1, 46.6], [6.9, 47.4], [7.6, 47.6], [7.8, 48.6], [8.2, 49.0], [8.4, 49.5], [8.3, 50.0], [7.6, 50.4], [7.0, 50.9], [6.5, 51.5], [6.2, 51.9], [7.0, 52.2], [8.5, 52.4], [9.5, 52.9], [10.6, 53.4], [10.9, 53.95], [10.2, 53.75], [9.0, 53.9], [8.5, 54.1], [7.0, 54.5], [3.0, 53.0], [2.0, 51.2], [-2.0, 50.0], [-5.5, 48.5], [-2.0, 46.0], [-1.8, 43.6]]
const ILLYRIA = [[13.4, 46.5], [14.8, 46.6], [15.9, 45.9], [16.5, 45.2], [15.8, 44.8], [16.2, 44.2], [17.5, 43.4], [18.5, 42.45], [17.0, 42.0], [13.5, 44.5], [13.5, 45.6]]
const SPAIN = [[-1.8, 43.4], [0.7, 42.8], [3.2, 42.4], [4.0, 42.0], [1.0, 38.0], [-2.0, 36.0], [-6.0, 35.6], [-7.5, 37.0], [-7.5, 37.2], [-7.3, 38.2], [-7.0, 38.9], [-7.3, 39.4], [-7.0, 39.6], [-6.9, 40.2], [-6.2, 41.6], [-6.9, 41.9], [-8.9, 41.9], [-9.8, 43.5], [-1.8, 43.6]]
const PORTUGAL = [[-7.5, 37.0], [-7.5, 37.2], [-7.3, 38.2], [-7.0, 38.9], [-7.3, 39.4], [-7.0, 39.6], [-6.9, 40.2], [-6.2, 41.6], [-6.9, 41.9], [-8.9, 41.9], [-10.5, 42.0], [-10.5, 36.8]]
const ITALY_KINGDOM = [[8.7, 45.3], [9.2, 45.2], [10.5, 44.9], [10.6, 44.3], [12.2, 43.5], [13.0, 42.6], [13.4, 42.6], [13.9, 42.9], [14.5, 42.8], [13.0, 44.6], [12.4, 45.3], [13.5, 45.6], [13.4, 46.5], [12.2, 46.6], [11.0, 46.8], [10.4, 46.6], [9.5, 46.4], [9.0, 46.0], [8.6, 45.9]]
const NAPLES = [[13.2, 41.2], [13.6, 41.8], [13.4, 42.6], [13.9, 42.9], [14.5, 42.8], [16.5, 42.2], [19.0, 40.5], [17.0, 38.5], [16.2, 37.5], [15.7, 38.1], [15.55, 38.4], [15.0, 39.5]]
const RHINE_CONFED = [[7.6, 47.6], [7.8, 48.6], [8.2, 49.0], [8.4, 49.5], [8.3, 50.0], [7.6, 50.4], [7.0, 50.9], [6.5, 51.5], [6.2, 51.9], [7.0, 52.2], [8.5, 52.4], [9.5, 52.9], [10.6, 53.4], [10.9, 53.95], [12.5, 54.5], [13.4, 54.0], [12.3, 53.2], [11.9, 52.9], [12.3, 52.2], [13.5, 51.6], [15.0, 51.2], [14.5, 50.9], [12.1, 50.3], [13.8, 48.8], [13.5, 48.5], [13.0, 47.7], [11.0, 47.4], [11.0, 46.8], [10.4, 46.6], [9.5, 47.5], [8.6, 47.7]]
const WARSAW = [[16.0, 52.6], [17.6, 53.2], [19.2, 53.0], [21.0, 53.2], [23.0, 54.2], [23.9, 53.0], [23.6, 52.0], [24.1, 51.0], [23.6, 50.4], [22.6, 49.6], [20.0, 49.9], [19.0, 50.1], [18.0, 51.2], [17.0, 51.6], [16.0, 52.0]]
const AUSTRIA_1812 = [[12.1, 50.3], [14.5, 50.9], [15.0, 51.0], [16.3, 50.6], [17.8, 50.0], [18.9, 49.9], [19.0, 50.1], [20.0, 49.9], [22.6, 49.6], [23.6, 50.4], [24.1, 50.8], [26.5, 49.5], [26.3, 48.3], [25.3, 47.7], [26.0, 46.6], [25.8, 45.6], [24.5, 45.3], [22.5, 45.0], [21.5, 44.6], [20.3, 44.85], [19.2, 44.9], [17.0, 45.1], [16.5, 45.2], [15.9, 45.9], [14.8, 46.6], [13.7, 47.0], [13.0, 47.7], [13.5, 48.5], [13.8, 48.8]]
const PRUSSIA_1812 = [[14.0, 54.2], [13.4, 53.6], [12.3, 53.2], [11.9, 52.9], [12.3, 52.2], [13.5, 51.6], [15.0, 51.2], [15.0, 51.0], [16.3, 50.6], [17.8, 50.0], [18.9, 49.9], [19.0, 50.1], [18.0, 51.2], [17.0, 51.6], [16.0, 52.0], [16.0, 52.6], [17.6, 53.2], [19.2, 53.0], [21.0, 53.2], [23.0, 54.2], [22.8, 54.4], [22.5, 55.0], [21.2, 55.4], [21.1, 55.8], [20.0, 56.0], [15.0, 55.0]]
const BRITAIN = [[-11.0, 51.0], [-6.0, 49.5], [1.6, 51.2], [2.5, 51.6], [2.5, 57.0], [-11.0, 57.0]]
const RUSSIA = [[21.1, 55.8], [21.2, 55.4], [22.5, 55.0], [22.8, 54.4], [23.0, 54.2], [23.9, 53.0], [23.6, 52.0], [24.1, 51.0], [24.1, 50.8], [26.5, 49.5], [26.3, 48.3], [27.0, 48.0], [28.1, 46.9], [28.2, 45.5], [29.8, 45.0], [33.0, 44.2], [37.0, 44.6], [38.0, 44.0], [41.5, 42.0], [41.6, 41.5], [43.5, 41.1], [46.5, 41.0], [48.5, 41.5], [49.5, 40.3], [50.0, 40.0], [50.0, 57.0], [21.0, 57.0]]
// Hispaniola, 1790
const SAINT_DOMINGUE = [[-74.7, 17.6], [-74.7, 18.9], [-73.0, 20.3], [-71.6, 20.3], [-71.65, 19.9], [-71.7, 19.5], [-71.95, 19.0], [-71.75, 18.6], [-71.75, 17.6]]
const SANTO_DOMINGO = [[-71.6, 20.3], [-68.0, 20.0], [-68.0, 17.8], [-71.75, 17.6], [-71.75, 18.6], [-71.95, 19.0], [-71.7, 19.5], [-71.65, 19.9]]
// Latin America, 1830
const MEXICO = [[-124.5, 42.0], [-106.3, 42.0], [-106.3, 38.5], [-100.0, 37.8], [-100.0, 34.6], [-94.0, 33.6], [-94.0, 32.0], [-93.8, 29.7], [-90.0, 26.0], [-86.5, 21.6], [-87.5, 18.5], [-88.3, 18.5], [-89.15, 17.8], [-91.0, 17.8], [-91.0, 17.25], [-91.4, 17.25], [-90.4, 16.1], [-91.7, 16.07], [-92.2, 14.5], [-95.0, 12.0], [-112.0, 18.0], [-118.0, 30.0], [-125.0, 40.0]]
const CENTRAL_AMERICA = [[-89.15, 17.8], [-91.0, 17.8], [-91.0, 17.25], [-91.4, 17.25], [-90.4, 16.1], [-91.7, 16.07], [-92.2, 14.5], [-92.5, 13.0], [-86.0, 10.0], [-83.2, 7.6], [-82.9, 8.0], [-82.6, 9.6], [-82.0, 12.0], [-83.0, 15.8], [-88.9, 15.9], [-89.2, 15.9]]
const GRAN_COLOMBIA = [[-82.9, 8.0], [-82.6, 9.6], [-80.0, 10.5], [-72.0, 13.0], [-63.0, 11.5], [-62.0, 10.9], [-62.0, 10.0], [-60.0, 8.6], [-59.8, 8.3], [-60.7, 5.2], [-62.8, 4.0], [-64.0, 4.0], [-64.8, 2.2], [-66.9, 1.2], [-69.8, 1.1], [-69.4, -1.2], [-69.9, -4.2], [-75.5, -2.5], [-78.4, -4.5], [-80.3, -3.4], [-82.0, -2.0], [-80.0, 2.0], [-79.0, 7.0], [-83.2, 7.6]]
const PERU = [[-80.3, -3.4], [-78.4, -4.5], [-75.5, -2.5], [-69.9, -4.2], [-73.0, -6.0], [-73.8, -7.4], [-72.4, -9.5], [-70.6, -11.0], [-69.6, -11.0], [-69.0, -13.0], [-69.4, -15.5], [-69.0, -16.3], [-69.5, -17.5], [-68.6, -19.0], [-68.5, -21.0], [-70.2, -21.4], [-73.0, -20.0], [-82.0, -6.0], [-81.5, -3.4]]
const BOLIVIA = [[-69.6, -11.0], [-68.6, -11.1], [-66.4, -9.9], [-65.4, -9.8], [-65.3, -11.5], [-64.0, -12.5], [-62.0, -13.4], [-60.4, -13.5], [-60.2, -15.1], [-58.3, -16.3], [-57.6, -17.5], [-57.8, -20.0], [-59.0, -19.3], [-62.3, -20.0], [-62.6, -22.2], [-64.3, -22.8], [-65.8, -22.1], [-67.2, -22.8], [-68.4, -25.0], [-70.5, -25.4], [-71.8, -23.0], [-70.2, -21.4], [-68.5, -21.0], [-68.6, -19.0], [-69.5, -17.5], [-69.0, -16.3], [-69.4, -15.5], [-69.0, -13.0]]
const CHILE = [[-70.5, -25.4], [-68.4, -25.0], [-68.6, -27.0], [-69.8, -30.0], [-70.0, -33.0], [-70.5, -36.0], [-71.0, -39.0], [-71.8, -42.0], [-72.0, -44.0], [-76.0, -44.0], [-75.0, -30.0], [-72.0, -25.4]]
const ARGENTINA = [[-67.2, -22.8], [-65.8, -22.1], [-64.3, -22.8], [-62.6, -22.2], [-59.5, -24.0], [-57.7, -25.3], [-58.6, -27.3], [-55.9, -27.4], [-54.6, -25.6], [-53.8, -25.7], [-53.8, -27.1], [-55.8, -28.4], [-57.6, -30.2], [-57.9, -31.0], [-58.2, -32.5], [-58.4, -33.9], [-57.0, -35.5], [-56.0, -36.5], [-62.0, -40.0], [-62.8, -41.0], [-65.0, -41.0], [-71.8, -42.0], [-71.0, -39.0], [-70.5, -36.0], [-70.0, -33.0], [-69.8, -30.0], [-68.6, -27.0], [-68.4, -25.0]]
const PATAGONIA = [[-62.8, -41.0], [-65.0, -41.0], [-71.8, -42.0], [-72.0, -44.0], [-73.5, -50.0], [-72.0, -55.0], [-64.0, -55.5], [-64.0, -50.0], [-62.0, -42.0]]
const PARAGUAY = [[-57.8, -20.0], [-57.9, -22.0], [-55.8, -22.3], [-55.6, -23.8], [-54.3, -24.1], [-54.6, -25.6], [-55.9, -27.4], [-58.6, -27.3], [-57.7, -25.3], [-59.5, -24.0], [-62.6, -22.2], [-62.3, -20.0], [-59.0, -19.3]]
const URUGUAY = [[-57.6, -30.2], [-56.0, -30.9], [-55.0, -31.3], [-53.4, -33.7], [-53.0, -35.0], [-56.5, -35.2], [-58.4, -33.9], [-58.2, -32.5], [-57.9, -31.0]]
const BRAZIL = [[-51.0, 5.0], [-51.6, 4.2], [-52.9, 2.2], [-54.6, 2.3], [-56.5, 1.9], [-58.0, 1.5], [-59.7, 1.8], [-59.8, 3.9], [-60.7, 5.2], [-62.8, 4.0], [-64.0, 4.0], [-64.8, 2.2], [-66.9, 1.2], [-69.8, 1.1], [-69.4, -1.2], [-69.9, -4.2], [-73.0, -6.0], [-73.8, -7.4], [-72.4, -9.5], [-70.6, -11.0], [-69.6, -11.0], [-68.6, -11.1], [-66.4, -9.9], [-65.4, -9.8], [-65.3, -11.5], [-64.0, -12.5], [-62.0, -13.4], [-60.4, -13.5], [-60.2, -15.1], [-58.3, -16.3], [-57.6, -17.5], [-57.8, -20.0], [-57.9, -22.0], [-55.8, -22.3], [-55.6, -23.8], [-54.3, -24.1], [-54.6, -25.6], [-53.8, -25.7], [-53.8, -27.1], [-55.8, -28.4], [-57.6, -30.2], [-56.0, -30.9], [-55.0, -31.3], [-53.4, -33.7], [-50.0, -35.0], [-35.0, -10.0], [-34.0, -5.0], [-50.0, 2.0]]
// Europe, 1815–1848
const AUSTRIA_1815 = [[9.5, 47.5], [10.2, 47.3], [11.0, 47.4], [12.2, 47.6], [12.9, 47.7], [13.0, 48.2], [13.45, 48.55], [13.8, 48.8], [12.5, 49.6], [12.1, 50.3], [13.0, 50.5], [14.5, 50.9], [15.0, 51.0], [15.5, 50.8], [16.3, 50.6], [16.9, 50.2], [17.8, 50.0], [18.9, 49.9], [19.5, 50.4], [21.5, 50.5], [22.6, 50.3], [23.5, 50.4], [24.1, 50.6], [25.5, 50.3], [26.6, 49.5], [26.3, 48.3], [25.3, 47.7], [26.0, 46.6], [25.8, 45.6], [24.5, 45.3], [22.5, 45.0], [21.5, 44.6], [20.3, 44.85], [19.2, 44.9], [17.0, 45.1], [16.0, 45.2], [15.8, 44.9], [16.2, 44.2], [17.5, 43.4], [18.5, 42.45], [17.0, 42.6], [14.0, 44.0], [12.5, 44.95], [10.6, 45.0], [9.9, 45.05], [9.2, 45.1], [8.7, 45.4], [8.6, 45.9], [9.0, 45.82], [9.3, 46.5], [10.1, 46.6], [10.5, 47.0], [9.6, 47.05]]
const PRUSSIA_EAST = [[12.6, 54.5], [12.6, 54.3], [13.0, 53.7], [12.2, 53.3], [11.4, 53.1], [11.0, 52.8], [10.9, 52.4], [10.6, 52.0], [10.2, 51.6], [10.2, 51.0], [10.5, 50.6], [11.5, 50.6], [12.0, 51.3], [12.3, 51.6], [13.0, 51.6], [14.6, 51.6], [15.0, 51.2], [15.0, 51.0], [15.5, 50.8], [16.3, 50.6], [16.9, 50.2], [17.8, 50.0], [18.9, 49.9], [18.9, 50.3], [18.1, 51.2], [18.7, 52.0], [19.3, 52.8], [20.5, 53.2], [22.3, 53.4], [22.8, 54.4], [22.5, 55.0], [21.2, 55.4], [21.1, 55.8], [20.0, 56.0], [15.0, 55.0]]
const PRUSSIA_WEST = [[6.0, 51.8], [6.8, 52.1], [7.0, 52.3], [7.5, 52.4], [8.5, 52.5], [9.0, 52.1], [9.3, 51.6], [8.6, 51.3], [8.1, 50.9], [7.6, 50.7], [7.6, 50.0], [7.4, 49.6], [6.7, 49.2], [6.4, 49.4], [6.5, 49.8], [6.4, 50.3], [6.0, 50.75], [6.0, 51.0]]
const RUSSIA_1815 = [[21.1, 55.8], [21.2, 55.4], [22.5, 55.0], [22.8, 54.4], [22.3, 53.4], [20.5, 53.2], [19.3, 52.8], [18.7, 52.0], [18.1, 51.2], [18.9, 50.3], [19.5, 50.4], [21.5, 50.5], [22.6, 50.3], [23.5, 50.4], [24.1, 50.6], [25.5, 50.3], [26.6, 49.5], [26.3, 48.3], [27.0, 48.0], [28.1, 46.9], [28.2, 45.5], [29.8, 45.0], [33.0, 44.2], [37.0, 44.6], [38.0, 44.0], [41.5, 42.0], [41.6, 41.5], [43.5, 41.1], [46.5, 41.0], [48.5, 41.5], [49.5, 40.3], [50.0, 40.0], [50.0, 57.0], [21.0, 57.0]]
const OTTOMAN = [[15.8, 44.9], [16.2, 44.2], [17.5, 43.4], [18.5, 42.45], [19.3, 41.8], [19.3, 40.2], [20.4, 39.2], [20.7, 39.05], [21.0, 39.1], [22.0, 39.2], [22.95, 39.35], [23.5, 39.6], [25.0, 39.5], [26.0, 38.2], [26.5, 36.0], [28.0, 35.6], [30.0, 35.8], [33.0, 34.5], [34.2, 31.3], [35.0, 29.5], [40.0, 29.0], [48.5, 30.0], [46.0, 33.0], [44.8, 37.0], [44.5, 39.6], [43.5, 41.1], [41.6, 41.5], [41.5, 42.0], [36.0, 42.2], [32.0, 42.3], [29.5, 41.6], [29.0, 43.5], [29.0, 45.0], [28.2, 45.5], [28.1, 46.9], [27.0, 48.0], [26.3, 48.3], [25.3, 47.7], [26.0, 46.6], [25.8, 45.6], [24.5, 45.3], [22.5, 45.0], [21.5, 44.6], [20.3, 44.85], [19.2, 44.9], [17.0, 45.1], [16.0, 45.2]]
const GREECE_1830 = [[20.9, 38.9], [21.0, 39.1], [22.0, 39.2], [22.95, 39.35], [23.5, 39.6], [24.5, 38.9], [26.0, 37.5], [25.5, 36.0], [22.5, 36.0], [21.0, 36.5], [21.2, 37.6], [21.1, 38.3]]
const CRETE = [[23.4, 34.8], [26.4, 34.8], [26.4, 35.8], [23.4, 35.8]]
// Italy and Germany, 1859–1871
const PIEDMONT = [[7.2, 43.65], [6.9, 44.4], [7.0, 45.0], [6.6, 45.1], [5.8, 45.4], [5.9, 46.1], [6.1, 46.2], [6.8, 46.4], [7.0, 45.9], [7.9, 45.9], [8.4, 46.3], [8.6, 45.95], [8.7, 45.4], [9.2, 45.1], [9.4, 44.7], [9.6, 44.4], [10.0, 44.1], [10.0, 43.8], [7.3, 43.5]]
const SARDINIA = [[8.0, 38.8], [10.0, 38.8], [10.0, 41.3], [8.0, 41.3]]
const LOMBARDY = [[8.6, 45.95], [8.75, 46.1], [9.0, 45.82], [9.1, 46.0], [9.3, 46.5], [9.6, 46.3], [10.1, 46.6], [10.45, 46.55], [10.6, 46.4], [10.5, 45.9], [10.6, 45.7], [10.7, 45.45], [10.75, 45.1], [10.6, 45.0], [9.9, 45.05], [9.2, 45.1], [8.7, 45.4]]
const ANNEXED_1860 = [[10.0, 43.8], [10.0, 44.1], [9.6, 44.4], [9.4, 44.7], [9.2, 45.1], [9.9, 45.05], [10.6, 45.0], [11.4, 45.0], [12.0, 44.95], [12.5, 44.95], [13.0, 44.5], [14.3, 43.3], [16.5, 42.2], [18.6, 40.6], [18.8, 39.8], [17.2, 38.8], [16.6, 38.0], [15.7, 37.85], [15.6, 38.3], [15.5, 38.5], [14.0, 40.5], [13.25, 41.25], [13.5, 41.35], [13.7, 41.7], [13.4, 42.0], [13.2, 42.4], [12.6, 42.5], [11.9, 42.8], [11.55, 42.35], [10.5, 43.0]]
const SICILY = [[12.2, 36.5], [15.8, 36.5], [15.8, 38.4], [12.2, 38.4]]
const VENETIA = [[10.6, 45.0], [10.75, 45.1], [10.7, 45.45], [10.85, 45.85], [11.2, 45.9], [11.7, 46.0], [12.0, 46.4], [12.6, 46.65], [13.4, 46.4], [13.5, 46.0], [13.4, 45.75], [13.2, 45.6], [12.5, 44.95], [12.0, 44.95], [11.4, 45.0]]
const LAZIO = [[11.55, 42.35], [11.9, 42.8], [12.6, 42.5], [13.2, 42.4], [13.4, 42.0], [13.7, 41.7], [13.5, 41.35], [13.25, 41.25], [12.0, 41.2], [11.2, 42.2]]
const NORTH_GERMANY = [[7.2, 53.3], [7.05, 52.6], [6.7, 52.0], [6.0, 51.8], [6.0, 51.0], [6.0, 50.75], [6.4, 50.3], [6.5, 49.8], [6.4, 49.4], [7.4, 49.6], [8.0, 49.9], [8.6, 50.0], [9.5, 50.1], [10.0, 50.4], [10.6, 50.4], [11.5, 50.4], [12.1, 50.3], [13.0, 50.5], [14.5, 50.9], [15.0, 51.0], [15.5, 50.8], [16.3, 50.6], [16.9, 50.2], [17.8, 50.0], [18.9, 49.9], [18.9, 50.3], [18.1, 51.2], [18.7, 52.0], [19.3, 52.8], [20.5, 53.2], [22.3, 53.4], [22.8, 54.4], [22.5, 55.0], [21.2, 55.4], [21.1, 55.8], [20.0, 56.0], [14.0, 55.0], [10.5, 55.0], [9.6, 55.45], [8.6, 55.45], [8.0, 55.45], [7.0, 54.0], [6.5, 53.5]]
const SOUTH_GERMANY = [[6.4, 49.4], [7.4, 49.6], [8.0, 49.9], [8.6, 50.0], [9.5, 50.1], [10.0, 50.4], [10.6, 50.4], [11.5, 50.4], [12.1, 50.3], [12.5, 49.6], [13.8, 48.8], [13.45, 48.55], [13.0, 48.2], [12.9, 47.7], [12.2, 47.6], [11.0, 47.4], [10.2, 47.3], [9.6, 47.5], [8.6, 47.7], [7.6, 47.6], [7.8, 48.6], [8.2, 49.0], [7.0, 49.1], [6.7, 49.2]]
const ALSACE_LORRAINE = [[5.9, 49.5], [6.4, 49.45], [7.0, 49.1], [8.2, 49.0], [7.8, 48.6], [7.6, 47.6], [7.0, 47.5], [7.1, 48.1], [6.9, 48.5], [6.3, 48.7], [5.9, 49.1]]
// Jewish Europe, c. 1900
const PALE = [[18.9, 50.3], [18.1, 51.2], [18.7, 52.0], [19.3, 52.8], [20.5, 53.2], [22.3, 53.4], [22.8, 54.4], [22.5, 55.0], [21.2, 55.4], [21.1, 55.8], [24.0, 56.4], [27.0, 56.0], [30.8, 55.6], [31.0, 54.0], [32.5, 52.5], [33.5, 51.0], [35.5, 50.0], [37.0, 48.5], [36.5, 47.0], [36.8, 45.2], [33.0, 44.2], [29.8, 45.0], [28.2, 45.5], [28.1, 46.9], [27.0, 48.0], [26.3, 48.3], [26.6, 49.5], [25.5, 50.3], [24.1, 50.6], [23.5, 50.4], [22.6, 50.3], [21.5, 50.5], [19.5, 50.4]]
const PALESTINE = [[34.2, 31.3], [34.9, 29.6], [35.6, 31.0], [35.6, 32.7], [35.9, 33.3], [35.1, 33.1], [34.5, 32.5]]

// ---------- routes ----------
const IDEAS = [[-1.0, 49.0], [-30.0, 48.0], [-60.0, 43.0], [-74.0, 40.2]]
const FRENCH_AID = [[-4.6, 48.2], [-30.0, 40.0], [-60.0, 35.0], [-75.6, 37.1]]
const TO_SAINT_DOMINGUE = [[-1.6, 46.0], [-30.0, 32.0], [-55.0, 24.0], [-71.8, 20.2]]
const LISBON_RIO = [[-9.6, 38.6], [-20.0, 25.0], [-30.0, 5.0], [-36.0, -12.0], [-42.8, -23.1]]
const DE_GRASSE = [[-62.0, 30.0], [-70.0, 34.0], [-75.8, 37.0]]
const MARCH_1781 = [[-74.0, 41.0], [-75.0, 40.2], [-76.2, 39.3], [-76.5, 37.4]]
const VARENNES = [[2.35, 48.86], [3.6, 49.1], [5.0, 49.2]]
const INVADERS_1792 = [[8.5, 50.5], [6.5, 49.6], [4.9, 49.15]]
const TO_MOSCOW = [[23.9, 54.9], [27.0, 54.9], [32.0, 54.8], [35.8, 55.5], [37.5, 55.75]]
const RETREAT = [[37.4, 55.55], [34.0, 54.6], [30.0, 54.4], [26.5, 54.4], [23.8, 54.6]]
const TO_ELBA = [[2.7, 48.4], [4.8, 45.7], [7.0, 43.6], [10.2, 42.8]]
const HUNDRED_DAYS = [[10.3, 42.65], [7.1, 43.55], [5.7, 45.2], [2.5, 48.75]]
const LECLERC = [[-68.4, 20.9], [-70.5, 20.4], [-72.1, 19.9]]
const TO_SANTO_DOMINGO = [[-72.4, 19.1], [-71.2, 18.7], [-70.1, 18.55]]
const BOLIVAR = [[-63.5, 8.1], [-68.0, 7.2], [-72.5, 6.0], [-74.0, 4.8], [-76.5, 2.5], [-78.4, -0.3], [-79.6, -4.5], [-77.2, -11.8], [-74.3, -13.1]]
const SAN_MARTIN = [[-68.8, -32.9], [-70.0, -32.8], [-71.6, -33.1], [-75.5, -25.0], [-77.4, -14.0], [-77.1, -12.2]]
const GARIBALDI = [[8.95, 44.35], [9.5, 42.0], [11.0, 38.6], [12.4, 37.85], [13.3, 38.1], [15.6, 38.3], [16.0, 39.6], [14.4, 40.8]]
const TO_PALESTINE = [[30.0, 49.5], [33.0, 44.5], [32.0, 37.0], [34.6, 32.2]]
const TO_AMERICA = [[21.0, 52.4], [13.0, 54.4], [6.0, 53.8], [-5.0, 50.5], [-10.5, 50.5]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { us: '#4E7FA6', brit: '#B5482A', quebec: '#4E7A55', spain: '#C99A3D', france: '#2E6E9A', empire: '#4E7A55', dep: '#8FAF5A', ally: '#E07B39', enemy: '#6E5A8F', revolt: '#B5482A', latin: '#E07B39', brazil: '#4E7A55', austria: '#C99A3D', prussia: '#2E6E9A', russia: '#6E5A8F', ottoman: '#7A3B22', greece: '#4E7FA6', y1859: '#E07B39', y1860: '#8FAF5A', y1866: '#C99A3D', y1870: '#4E7A55', sea: '#2E6E9A', idea: '#6E5A8F', army: '#B5482A', jews: '#6E5A8F' }
const MED = 'mediterranean'
const STEPS = [
  {
    title: 'An Atlantic world of revolutions, 1775–1825', chip: 'Atlantic revolutions',
    caption: 'Enlightenment ideas, soldiers and news crossed the Atlantic. Revolution in North America (1775) helped spark revolution in France (1789), which spread to Saint-Domingue (1791). Napoleon’s invasion of Spain and Portugal (1807–1808) opened the way to independence in Latin America.',
    view: [-110, -40, 30, 62],
    routes: [{ pts: IDEAS, color: C.idea, dashed: true, arrow: true, label: 'Enlightenment ideas', labelAt: [-32.0, 50.5] },
      { pts: FRENCH_AID, color: C.france, arrow: true, label: 'French aid, 1778–1781', labelAt: [-36.0, 36.6] },
      { pts: TO_SAINT_DOMINGUE, color: C.revolt, dashed: true, arrow: true, label: 'news of 1789', labelAt: [-40.0, 25.0] },
      { pts: LISBON_RIO, color: C.brazil, arrow: true, label: 'Portuguese court flees, 1807', labelAt: [-6.0, 10.0] }],
    tags: [{ text: 'American Revolution, 1775–1783', at: [-90.0, 45.5] }, { text: 'French Revolution, 1789–1799', at: [12.0, 53.5] },
      { text: 'Haitian Revolution, 1791–1804', at: [-82.0, 13.5] }, { text: 'Latin American independence, 1810–1825', at: [-62.0, -16.0] }],
    cities: ['philadelphia', 'paris', 'lisbon', 'capFrancais', 'mexicoCity', 'caracas', 'buenosAires', 'rio'],
  },
  {
    title: 'The American Revolution, 1775–1783', chip: 'American Revolution',
    caption: 'Thirteen British colonies rebelled against taxes passed in London. The war began at Lexington and Concord in 1775. The victory at Saratoga in 1777 brought France into the war, and in 1781 American and French forces trapped the British army at Yorktown. Quebec, Nova Scotia and the Floridas stayed British.',
    view: [-96, 25, -58, 50],
    lands: [{ label: 'Thirteen colonies', color: C.us, polys: [THIRTEEN], at: [-80.6, 36.4] }, { label: 'Quebec (British)', color: C.quebec, polys: [QUEBEC], at: [-85.0, 46.6] },
      { label: 'Nova Scotia', color: C.brit, polys: [NOVA_SCOTIA], at: [-63.6, 46.0] }, { label: 'Spanish Louisiana', color: C.spain, polys: [LOUISIANA], at: [-93.0, 36.0] },
      { label: 'British Florida', color: C.brit, polys: [FLORIDAS], at: [-82.0, 28.0] }],
    routes: [{ pts: MARCH_1781, color: C.us, arrow: true, label: 'Washington & Rochambeau, 1781', labelAt: [-68.5, 39.0] },
      { pts: DE_GRASSE, color: C.france, arrow: true, label: 'French fleet, 1781', labelAt: [-65.5, 30.4] }],
    tags: [{ text: 'Lexington & Concord, 1775', at: [-64.5, 41.8] }, { text: 'Boston Tea Party, 1773', at: [-65.6, 43.4] }],
    cities: ['boston', 'newYork', 'philadelphia', 'saratoga', 'yorktown', 'charleston', 'savannah', 'quebec', 'montreal', 'newOrleans'],
  },
  {
    title: 'France in revolution, 1789–1793', chip: 'France 1789',
    caption: 'In 1789 the Estates General met at Versailles, Parisians stormed the Bastille, and women marched on Versailles for bread. In 1791 the king tried to flee and was caught at Varennes. In 1792 Austria and Prussia invaded, France became a republic, and in 1793 the king was executed.',
    base: MED, view: [-5.5, 42, 9.5, 51.5],
    lands: [{ label: 'Kingdom of France', color: C.france, polys: [FRANCE, CORSICA], at: [2.4, 46.6] }],
    routes: [{ pts: VARENNES, color: C.army, arrow: true, label: 'king’s flight, 1791', labelAt: [3.9, 50.0] },
      { pts: INVADERS_1792, color: C.enemy, arrow: true, label: 'Austria & Prussia, 1792', labelAt: [7.3, 50.6] }],
    tags: [{ text: 'Bastille stormed, July 1789', at: [-0.6, 49.5] }, { text: 'march on Versailles, Oct. 1789', at: [-0.4, 48.3] },
      { text: 'Vendée revolt, 1793', at: [-2.2, 46.6] }, { text: 'Valmy, 1792', at: [4.5, 48.6] }],
    cities: ['paris', 'versailles', 'varennes', 'lyon', 'marseille', 'toulon', 'nantes', 'bordeaux'],
  },
  {
    title: 'Napoleon’s Europe, 1812', chip: 'Napoleon',
    caption: 'By 1812 Napoleon ruled an empire from the Netherlands to Rome, controlled Spain, much of Italy, the German states and the Duchy of Warsaw, and forced Austria and Prussia into alliance. Britain, Portugal and Russia fought on. His invasion of Russia in 1812 ended in disaster; he was exiled to Elba in 1814 and defeated at Waterloo in 1815.',
    base: MED, view: [-11, 35, 42, 57],
    lands: [{ label: 'French Empire', color: C.empire, polys: [EMPIRE_1812, ILLYRIA, CORSICA], at: [2.0, 46.6] },
      { label: 'Spain', color: C.dep, polys: [SPAIN, ITALY_KINGDOM, NAPLES, RHINE_CONFED, WARSAW], at: [-3.6, 39.2] },
      { label: 'Austria', color: C.ally, polys: [AUSTRIA_1812], at: [19.6, 47.2] }, { label: 'Prussia', color: C.ally, polys: [PRUSSIA_1812], at: [16.4, 53.6] },
      { label: 'Russia', color: C.enemy, polys: [RUSSIA], at: [31.0, 51.6] }, { label: 'Britain', color: C.enemy, polys: [BRITAIN], at: [-2.0, 53.6] },
      { label: '', color: C.enemy, polys: [PORTUGAL] }],
    routes: [{ pts: TO_MOSCOW, color: C.army, arrow: true, label: 'invasion of Russia, 1812', labelAt: [30.0, 56.0] },
      { pts: RETREAT, color: C.army, dashed: true, arrow: true, label: 'retreat', labelAt: [30.0, 53.4] },
      { pts: TO_ELBA, color: C.sea, dashed: true, arrow: true }, { pts: HUNDRED_DAYS, color: C.army, arrow: true, label: 'Hundred Days, 1815', labelAt: [8.2, 47.1] }],
    tags: [{ text: 'Trafalgar, 1805', at: [-7.6, 35.6] }, { text: 'Austerlitz, 1805', at: [17.4, 49.7] }, { text: 'Waterloo, 1815', at: [3.4, 51.0] },
      { text: 'Duchy of Warsaw', at: [21.0, 51.0] }, { text: 'Confed. of the Rhine', at: [10.4, 50.6] }, { text: 'Kingdom of Italy', at: [11.6, 45.4] }],
    cities: ['paris', 'london', 'lisbon', 'madrid', 'rome', 'vienna', 'berlin', 'warsaw', 'moscow', 'elba'],
  },
  {
    title: 'Revolution in Saint-Domingue, 1791–1804', chip: 'Haiti',
    caption: 'Saint-Domingue, the French western third of Hispaniola, was the richest colony in the Caribbean. The slave revolt began near Cap-Français in August 1791. Toussaint Louverture defeated British and Spanish invaders and took Santo Domingo in 1801; Napoleon’s army landed in 1802; on January 1, 1804, Haiti declared independence at Gonaïves.',
    view: [-75.5, 16.8, -67.5, 21.2],
    lands: [{ label: 'Saint-Domingue (French)', color: C.revolt, polys: [SAINT_DOMINGUE], at: [-73.0, 18.95] },
      { label: 'Santo Domingo (Spanish)', color: C.spain, polys: [SANTO_DOMINGO], at: [-70.2, 19.05] }],
    routes: [{ pts: LECLERC, color: C.france, arrow: true, label: 'Napoleon’s army, 1802', labelAt: [-69.4, 20.95] },
      { pts: TO_SANTO_DOMINGO, color: C.revolt, dashed: true, arrow: true, label: 'Toussaint, 1801', labelAt: [-70.6, 18.1] }],
    tags: [{ text: 'slave revolt begins, Aug. 1791', at: [-72.3, 20.45] }, { text: 'British invade, 1794', at: [-74.4, 17.7] }],
    cities: ['capFrancais', 'portAuPrince', 'gonaives', 'jeremie', 'santoDomingo'],
  },
  {
    title: 'Independent Latin America, 1830', chip: 'Latin America',
    caption: 'Hidalgo’s revolt in Mexico began in 1810. Bolívar and Sucre freed northern South America (1819–1824), while San Martín crossed the Andes to free Chile and Peru. Brazil became an independent empire in 1822. By 1830 only Cuba and Puerto Rico remained Spanish.',
    view: [-118, -56, -30, 33],
    lands: [{ label: 'Mexico, 1821', color: C.latin, polys: [MEXICO], at: [-104.0, 26.5] }, { label: '', color: C.spain, polys: [CENTRAL_AMERICA] },
      { label: 'Gran Colombia', color: C.revolt, polys: [GRAN_COLOMBIA], at: [-66.5, 3.6] }, { label: 'Peru, 1821', color: C.spain, polys: [PERU], at: [-75.0, -8.0] },
      { label: 'Bolivia, 1825', color: C.latin, polys: [BOLIVIA], at: [-64.8, -17.2] }, { label: '', color: C.revolt, polys: [CHILE] },
      { label: 'Argentina, 1816', color: C.spain, polys: [ARGENTINA], at: [-63.8, -30.6] }, { label: '', color: C.revolt, polys: [PARAGUAY] },
      { label: '', color: C.latin, polys: [URUGUAY] }, { label: 'Brazil, 1822', color: C.brazil, polys: [BRAZIL], at: [-50.0, -9.5] },
      { label: '', color: C.spain, polys: [PATAGONIA], faint: true }, { label: '', color: C.revolt, polys: [SAINT_DOMINGUE, SANTO_DOMINGO] }],
    routes: [{ pts: BOLIVAR, color: C.enemy, arrow: true, label: 'Bolívar & Sucre, 1819–24', labelAt: [-95.0, -4.0] },
      { pts: SAN_MARTIN, color: C.sea, arrow: true, label: 'San Martín, 1817–21', labelAt: [-90.0, -22.0] }],
    tags: [{ text: 'Central America, 1823', at: [-89.0, 13.2] }, { text: 'Chile, 1818', at: [-78.0, -36.0] }, { text: 'Paraguay, 1811', at: [-57.6, -22.6] },
      { text: 'Uruguay, 1828', at: [-46.5, -33.5] }, { text: 'Haiti, 1804', at: [-66.0, 21.2] }, { text: 'Ayacucho, 1824', at: [-67.0, -13.8] }, { text: 'Patagonia (disputed)', at: [-67.0, -46.0] }],
    cities: ['dolores', 'mexicoCity', 'caracas', 'bogota', 'quito', 'lima', 'santiago', 'buenosAires', 'rio'],
  },
  {
    title: 'The Congress of Vienna and the revolts of 1848', chip: 'Vienna 1815',
    caption: 'After Napoleon’s fall, the Congress of Vienna (1814–1815) restored kings and a balance of power, and Metternich worked to hold down nationalism in Austria’s many-nation empire. Greeks rebelled against the Ottomans in 1821 and won independence in 1830. In 1848 revolts broke out in Paris, Vienna, Berlin, Milan, Prague and Budapest.',
    base: MED, view: [-6, 34, 36, 57],
    lands: [{ label: 'Austrian Empire', color: C.austria, polys: [AUSTRIA_1815], at: [22.0, 46.0] }, { label: 'Prussia', color: C.prussia, polys: [PRUSSIA_EAST, PRUSSIA_WEST], at: [17.2, 53.8] },
      { label: 'Russia', color: C.russia, polys: [RUSSIA_1815], at: [31.0, 52.4] }, { label: 'Ottoman Empire', color: C.ottoman, polys: [OTTOMAN, CRETE], at: [33.0, 39.2] },
      { label: 'Greece, 1830', color: C.greece, polys: [GREECE_1830], at: [22.0, 37.0] }, { label: '', color: C.france, polys: [FRANCE], faint: true }],
    tags: [{ text: 'Congress of Vienna, 1814–15', at: [16.4, 49.6] }],
    cities: ['paris48', 'frankfurt48', 'berlin48', 'vienna48', 'prague48', 'budapest48', 'milan48', 'athens', 'constantinople'],
  },
  {
    title: 'Unifying Italy and Germany, 1859–1871', chip: 'Unification',
    caption: 'Piedmont-Sardinia, led by Cavour, took Lombardy in 1859; Garibaldi’s Thousand conquered the south in 1860; Venetia followed in 1866 and Rome in 1870. Bismarck’s Prussia won wars against Denmark, Austria (1866) and France (1870–1871), and the German Empire was proclaimed at Versailles in 1871.',
    base: MED, view: [3, 36.5, 22, 55.5],
    lands: [{ label: 'Piedmont-Sardinia', color: C.revolt, polys: [PIEDMONT, SARDINIA], at: [9.0, 40.0] }, { label: '', color: C.y1859, polys: [LOMBARDY] },
      { label: 'annexed 1860', color: C.y1860, polys: [ANNEXED_1860, SICILY], at: [15.9, 41.5] }, { label: '', color: C.y1866, polys: [VENETIA] },
      { label: '', color: C.y1870, polys: [LAZIO] },
      { label: 'North German Confed., 1867', color: C.prussia, polys: [NORTH_GERMANY], at: [11.0, 51.4] },
      { label: 'South German states, 1871', color: C.ally, polys: [SOUTH_GERMANY], at: [10.0, 48.5] }, { label: '', color: C.enemy, polys: [ALSACE_LORRAINE] }],
    routes: [{ pts: GARIBALDI, color: C.army, arrow: true, label: 'Garibaldi’s Thousand, 1860', labelAt: [4.6, 41.2] }],
    tags: [{ text: 'Lombardy, 1859', at: [9.4, 46.3] }, { text: 'Venetia, 1866', at: [12.9, 47.0] }, { text: 'Alsace-Lorraine, 1871', at: [3.6, 47.7] },
      { text: 'Königgrätz, 1866', at: [15.8, 49.8] }, { text: 'Sedan, 1870', at: [4.95, 49.95] }],
    cities: ['versailles71', 'turin', 'milan', 'genoa', 'venice', 'rome1870', 'naples', 'marsala', 'berlin', 'vienna'],
  },
  {
    title: 'Anti-Semitism and Zionism, 1881–1897', chip: 'Zionism',
    caption: 'From 1881 pogroms struck Jewish communities in the Russian Empire, where most Jews had to live in the Pale of Settlement; about two million emigrated, mostly to America. In France the Dreyfus Affair began in 1894. Theodor Herzl, a journalist from Vienna, called for a Jewish state and convened the first Zionist Congress at Basel in 1897.',
    base: MED, view: [-6, 28, 42, 57],
    lands: [{ label: 'Pale of Settlement', color: C.jews, polys: [PALE], at: [28.6, 51.6] }, { label: 'Palestine', color: C.revolt, polys: [PALESTINE], at: [34.6, 29.9] }],
    routes: [{ pts: TO_AMERICA, color: C.sea, arrow: true, label: 'to America', labelAt: [-5.0, 52.4] },
      { pts: TO_PALESTINE, color: C.revolt, dashed: true, arrow: true, label: 'to Palestine', labelAt: [29.0, 38.6] }],
    tags: [{ text: 'pogroms from 1881', at: [33.6, 48.8] }, { text: 'Dreyfus Affair, 1894', at: [1.6, 46.8] }, { text: 'first Zionist Congress, 1897', at: [5.0, 45.0] },
      { text: 'Herzl, The Jewish State, 1896', at: [17.6, 46.4] }],
    cities: ['paris', 'basel', 'vienna', 'warsaw', 'kiev', 'odessa', 'jerusalem'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
