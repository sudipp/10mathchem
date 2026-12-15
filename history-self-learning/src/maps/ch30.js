// Chapter 30 map layers (longitude, latitude). Territory outlines are drawn loosely over
// the sea: the map clips every territory to the coastline, so only land frontiers need care.
// Sources for frontiers: standard historical atlases (U.S. territorial growth 1783–1853, Indian removal routes,
// the Union and the Confederacy 1861, Canada 1867–1873, Latin America c. 1830, Mexico 1855–1920, migration c. 1900).

const CITIES = {
  // United States
  washington: { name: 'Washington', at: [-77.04, 38.9], big: true, side: 'below' },
  newYork: { name: 'New York', at: [-74.01, 40.71], big: true },
  stLouis: { name: 'St. Louis', at: [-90.2, 38.63], big: true, side: 'below' },
  newOrleans: { name: 'New Orleans', at: [-90.07, 29.95], side: 'below' },
  fortClatsop: { name: 'Fort Clatsop, 1805', at: [-123.88, 46.13] },
  fortMandan: { name: 'Fort Mandan', at: [-101.27, 47.3] },
  sanAntonio: { name: 'San Antonio (Alamo)', at: [-98.49, 29.42], side: 'below' },
  sanFrancisco: { name: 'San Francisco', at: [-122.42, 37.77], big: true, side: 'left' },
  sutter: { name: 'Sutter’s Mill: gold, 1848', at: [-120.89, 38.8] },
  saltLake: { name: 'Salt Lake City', at: [-111.89, 40.76] },
  newEchota: { name: 'New Echota', at: [-84.91, 34.54], big: true, side: 'below' },
  tahlequah: { name: 'Tahlequah', at: [-94.97, 35.91], big: true, side: 'left' },
  nashville: { name: 'Nashville', at: [-86.78, 36.16] },
  memphis: { name: 'Memphis', at: [-90.05, 35.15], side: 'left' },
  littleRock: { name: 'Little Rock', at: [-92.29, 34.75], side: 'below' },
  tampa: { name: 'Tampa', at: [-82.46, 27.95], side: 'left' },
  littleBighorn: { name: 'Little Bighorn, 1876', at: [-107.43, 45.57], big: true },
  woundedKnee: { name: 'Wounded Knee, 1890', at: [-102.16, 43.14], big: true, side: 'below' },
  omaha: { name: 'Omaha', at: [-95.94, 41.26] },
  promontory: { name: 'Promontory, 1869', at: [-112.55, 41.62], side: 'below' },
  sacramento: { name: 'Sacramento', at: [-121.49, 38.58], side: 'left' },
  richmond: { name: 'Richmond', at: [-77.44, 37.54], big: true, side: 'below' },
  gettysburg: { name: 'Gettysburg, 1863', at: [-77.23, 39.83], side: 'left' },
  charleston: { name: 'Fort Sumter, 1861', at: [-79.87, 32.75], side: 'left' },
  vicksburg: { name: 'Vicksburg, 1863', at: [-90.88, 32.35], side: 'left' },
  atlanta: { name: 'Atlanta, 1864', at: [-84.39, 33.75], side: 'left' },
  appomattox: { name: 'Appomattox, 1865', at: [-78.83, 37.35], side: 'left' },
  chicago: { name: 'Chicago', at: [-87.63, 41.88] },
  // Canada
  ottawa: { name: 'Ottawa', at: [-75.7, 45.42], big: true, side: 'left' },
  quebec: { name: 'Quebec', at: [-71.21, 46.81] },
  toronto: { name: 'Toronto', at: [-79.38, 43.65], side: 'below' },
  halifax: { name: 'Halifax', at: [-63.57, 44.65], side: 'below' },
  montreal: { name: 'Montreal', at: [-73.57, 45.5] },
  winnipeg: { name: 'Winnipeg (Red River)', at: [-97.14, 49.9], side: 'below' },
  batoche: { name: 'Batoche, 1885', at: [-106.1, 52.75] },
  vancouver: { name: 'Vancouver', at: [-123.1, 49.28], side: 'left' },
  // Latin America
  mexicoCity: { name: 'Mexico City', at: [-99.13, 19.43], big: true, side: 'left' },
  veracruz: { name: 'Veracruz', at: [-96.13, 19.19] },
  puebla: { name: 'Puebla, 1862', at: [-98.2, 19.04], side: 'below' },
  oaxaca: { name: 'Oaxaca', at: [-96.73, 17.06], side: 'below' },
  queretaro: { name: 'Querétaro', at: [-100.39, 20.59] },
  chihuahua: { name: 'Chihuahua', at: [-106.09, 28.63], side: 'left' },
  ciudadJuarez: { name: 'Ciudad Juárez', at: [-106.44, 31.69], side: 'left' },
  cuernavaca: { name: 'Cuernavaca', at: [-99.23, 18.92], side: 'left' },
  torreon: { name: 'Torreón', at: [-103.42, 25.54] },
  guatemala: { name: 'Guatemala City', at: [-90.51, 14.63], side: 'left' },
  bogota: { name: 'Bogotá', at: [-74.07, 4.71], side: 'left' },
  caracas: { name: 'Caracas', at: [-66.9, 10.48] },
  lima: { name: 'Lima', at: [-77.04, -12.05], big: true, side: 'left' },
  santiago: { name: 'Santiago', at: [-70.65, -33.45], side: 'left' },
  valparaiso: { name: 'Valparaíso', at: [-71.62, -33.05], side: 'left' },
  buenosAires: { name: 'Buenos Aires', at: [-58.38, -34.6], big: true },
  asuncion: { name: 'Asunción', at: [-57.58, -25.26] },
  rio: { name: 'Rio de Janeiro', at: [-43.2, -22.9], big: true },
  santos: { name: 'Santos', at: [-46.33, -23.96], side: 'below' },
  // Europe
  london: { name: 'London', at: [-0.13, 51.5], big: true },
  naples: { name: 'Naples', at: [14.27, 40.85], side: 'below' },
  hamburg: { name: 'Hamburg', at: [9.99, 53.55] },
}

// ---------- territories ----------
const US_1783 = [[-67.0, 44.9], [-67.8, 45.7], [-67.8, 47.1], [-69.2, 47.45], [-71.5, 45.0], [-74.7, 45.0], [-76.8, 43.6], [-79.2, 43.4], [-79.0, 42.5], [-83.1, 42.0], [-82.5, 45.3], [-84.5, 46.5], [-89.5, 48.0], [-95.15, 49.0], [-95.2, 47.2], [-93.1, 45.0], [-91.2, 43.0], [-91.0, 40.6], [-90.2, 38.6], [-89.2, 37.0], [-90.1, 35.1], [-91.2, 32.3], [-91.6, 31.0], [-85.0, 31.0], [-82.0, 30.6], [-81.4, 30.7], [-79.0, 31.0], [-74.0, 36.0], [-70.0, 40.5], [-66.5, 43.5]]
const LOUISIANA = [[-89.6, 30.2], [-91.6, 31.0], [-91.2, 32.3], [-90.1, 35.1], [-89.2, 37.0], [-90.2, 38.6], [-91.0, 40.6], [-91.2, 43.0], [-93.1, 45.0], [-95.2, 47.2], [-95.15, 49.0], [-114.0, 49.0], [-112.5, 46.0], [-111.0, 44.5], [-109.5, 43.0], [-106.5, 42.0], [-106.3, 39.2], [-106.3, 38.0], [-100.0, 37.8], [-100.0, 34.56], [-96.0, 33.8], [-94.0, 33.6], [-94.05, 32.0], [-93.7, 29.7], [-92.0, 28.6], [-89.0, 28.6]]
const OREGON = [[-126.0, 49.0], [-114.0, 49.0], [-112.5, 46.0], [-111.0, 44.5], [-111.0, 42.0], [-126.0, 42.0]]
const FLORIDA = [[-91.6, 31.0], [-85.0, 31.0], [-82.0, 30.6], [-81.4, 30.7], [-79.9, 28.0], [-79.9, 24.5], [-82.5, 24.2], [-85.0, 28.8], [-87.6, 29.8], [-89.6, 30.2]]
const TEXAS = [[-93.7, 29.7], [-94.05, 32.0], [-94.0, 33.6], [-96.0, 33.8], [-100.0, 34.56], [-100.0, 37.8], [-106.3, 38.0], [-107.0, 37.8], [-106.6, 35.1], [-106.9, 33.0], [-106.5, 31.78], [-104.5, 29.6], [-103.0, 29.0], [-101.4, 29.8], [-100.5, 28.7], [-99.5, 27.5], [-97.4, 25.9], [-96.5, 26.0], [-96.5, 28.5]]
const CESSION = [[-124.6, 42.0], [-111.0, 42.0], [-106.5, 42.0], [-106.3, 39.2], [-106.3, 38.0], [-107.0, 37.8], [-106.6, 35.1], [-106.9, 33.0], [-106.6, 32.6], [-109.3, 33.0], [-110.8, 32.95], [-112.5, 33.1], [-114.6, 32.73], [-117.1, 32.53], [-118.5, 32.4], [-126.0, 38.0], [-126.0, 42.0]]
const GADSDEN = [[-106.6, 32.6], [-109.3, 33.0], [-110.8, 32.95], [-112.5, 33.1], [-114.6, 32.73], [-114.8, 32.5], [-111.07, 31.33], [-108.2, 31.33], [-108.2, 31.78], [-106.5, 31.78]]
const MEXICO_1853 = [[-117.1, 32.53], [-114.7, 32.72], [-111.07, 31.33], [-108.2, 31.33], [-108.2, 31.78], [-106.5, 31.78], [-104.5, 29.6], [-103.0, 29.0], [-101.4, 29.8], [-100.5, 28.7], [-99.5, 27.5], [-97.4, 25.9], [-96.0, 25.9], [-94.5, 20.0], [-90.5, 22.5], [-86.3, 21.5], [-88.3, 18.5], [-89.15, 17.8], [-90.4, 17.25], [-90.4, 16.07], [-91.7, 16.07], [-92.2, 15.3], [-92.2, 14.3], [-100.0, 14.0], [-110.0, 20.0], [-118.5, 28.0], [-118.5, 32.4]]
const MEXICO_1824 = [[-93.7, 29.7], [-94.05, 32.0], [-94.0, 33.6], [-96.0, 33.8], [-100.0, 34.56], [-100.0, 37.8], [-106.3, 38.0], [-106.3, 39.2], [-106.5, 42.0], [-124.6, 42.0], [-126.0, 42.0], [-126.0, 38.0], [-118.5, 28.0], [-110.0, 20.0], [-100.0, 14.0], [-92.2, 14.3], [-92.2, 15.3], [-91.7, 16.07], [-90.4, 16.07], [-90.4, 17.25], [-89.15, 17.8], [-88.3, 18.5], [-86.3, 21.5], [-90.5, 22.5], [-94.5, 20.0], [-96.0, 25.9], [-96.5, 28.5]]
// Indian removal, 1830s
const INDIAN_TERRITORY = [[-94.62, 37.0], [-100.0, 37.0], [-100.0, 34.56], [-96.0, 33.8], [-94.48, 33.64]]
const CHEROKEE = [[-86.0, 34.2], [-85.5, 35.0], [-84.3, 35.6], [-83.3, 35.3], [-83.6, 34.6], [-84.5, 33.9], [-85.5, 33.9]]
const CREEK = [[-87.0, 32.3], [-86.8, 33.6], [-85.5, 33.9], [-84.5, 33.4], [-84.8, 32.3], [-85.0, 31.4], [-86.5, 31.4]]
const CHOCTAW = [[-91.0, 31.5], [-90.8, 33.5], [-89.2, 33.6], [-88.3, 33.0], [-88.2, 31.5], [-89.8, 31.2]]
const CHICKASAW = [[-90.2, 34.0], [-89.9, 35.0], [-88.2, 35.0], [-87.8, 34.4], [-88.2, 33.6], [-89.2, 33.6]]
const SEMINOLE = [[-83.2, 30.0], [-81.6, 30.0], [-80.2, 27.0], [-80.6, 25.3], [-81.6, 25.4], [-82.8, 27.6]]
// The Plains
const SIOUX_1868 = [[-104.05, 43.0], [-104.05, 45.94], [-100.6, 45.94], [-100.4, 44.4], [-99.3, 43.4], [-98.5, 43.0]]
// Civil War, 1861–1865
const CSA = [[-75.24, 38.03], [-76.3, 38.0], [-77.0, 38.8], [-77.5, 39.2], [-77.8, 39.3], [-78.5, 39.0], [-79.0, 38.5], [-79.6, 38.2], [-80.3, 37.5], [-81.0, 37.3], [-81.9, 37.5], [-82.6, 37.2], [-83.7, 36.6], [-89.5, 36.5], [-90.1, 36.0], [-90.4, 36.5], [-94.62, 36.5], [-94.48, 33.64], [-96.0, 33.8], [-100.0, 34.56], [-100.0, 36.5], [-103.0, 36.5], [-103.0, 32.0], [-106.6, 32.0], [-106.5, 31.78], [-104.5, 29.6], [-103.0, 29.0], [-101.4, 29.8], [-100.5, 28.7], [-99.5, 27.5], [-97.4, 25.9], [-96.0, 25.5], [-90.0, 27.5], [-84.0, 24.0], [-79.9, 24.5], [-79.9, 28.0], [-77.5, 32.0], [-75.0, 34.5], [-75.0, 37.5]]
const UNION = [[-67.0, 44.9], [-67.8, 45.7], [-67.8, 47.1], [-69.2, 47.45], [-71.5, 45.0], [-74.7, 45.0], [-76.8, 43.6], [-79.2, 43.4], [-79.0, 42.5], [-83.1, 42.0], [-82.5, 45.3], [-84.5, 46.5], [-89.5, 48.0], [-95.15, 49.0], [-123.0, 49.0], [-125.5, 48.5], [-126.0, 40.0], [-118.5, 32.4], [-117.1, 32.53], [-114.7, 32.72], [-111.07, 31.33], [-108.2, 31.33], [-108.2, 31.78], [-106.5, 31.78], [-106.6, 32.0], [-103.0, 32.0], [-103.0, 37.0], [-94.62, 37.0], [-94.62, 36.5], [-90.4, 36.5], [-90.1, 36.0], [-89.5, 36.5], [-83.7, 36.6], [-82.6, 37.2], [-81.9, 37.5], [-81.0, 37.3], [-80.3, 37.5], [-79.6, 38.2], [-79.0, 38.5], [-78.5, 39.0], [-77.8, 39.3], [-77.5, 39.2], [-77.0, 38.8], [-76.3, 38.0], [-75.24, 38.03], [-74.0, 38.0], [-69.0, 41.0], [-66.0, 44.0]]
const KENTUCKY = [[-89.5, 36.5], [-83.7, 36.6], [-82.6, 37.2], [-82.6, 38.4], [-84.5, 39.1], [-85.8, 38.3], [-87.6, 37.9], [-88.1, 37.5], [-89.1, 37.0]]
const MISSOURI = [[-89.5, 36.5], [-90.1, 36.0], [-90.4, 36.5], [-94.62, 36.5], [-94.62, 39.1], [-95.3, 40.0], [-95.8, 40.6], [-91.4, 40.6], [-91.0, 39.8], [-90.2, 38.6], [-89.5, 37.3], [-89.1, 37.0]]
const MARYLAND = [[-79.48, 39.72], [-75.79, 39.72], [-75.4, 39.8], [-75.05, 38.45], [-75.24, 38.03], [-76.3, 38.0], [-77.0, 38.8], [-77.5, 39.2], [-77.8, 39.3], [-78.3, 39.6], [-79.48, 39.2]]
const W_VIRGINIA = [[-77.8, 39.3], [-78.3, 39.6], [-79.48, 39.2], [-79.48, 39.72], [-80.52, 39.72], [-80.52, 40.64], [-80.6, 40.0], [-81.7, 39.2], [-82.6, 38.4], [-82.6, 37.2], [-81.9, 37.5], [-81.0, 37.3], [-80.3, 37.5], [-79.6, 38.2], [-79.0, 38.5], [-78.5, 39.0]]
// Canada
const CANADA_1867 = [[-67.0, 44.9], [-67.8, 45.7], [-67.8, 47.1], [-69.2, 47.45], [-71.5, 45.0], [-74.7, 45.0], [-76.8, 43.6], [-79.2, 43.4], [-79.0, 42.5], [-83.1, 42.0], [-82.5, 45.3], [-84.5, 46.5], [-89.5, 48.0], [-90.0, 48.2], [-90.0, 50.5], [-84.0, 51.0], [-79.5, 51.5], [-72.0, 52.0], [-63.5, 52.0], [-57.1, 51.4], [-58.0, 51.0], [-60.0, 49.0], [-60.0, 47.3], [-59.5, 46.0], [-59.5, 45.6], [-63.0, 43.2], [-66.5, 43.4]]
const NWT_1870 = [[-95.15, 49.0], [-114.06, 49.0], [-115.0, 50.5], [-118.0, 52.5], [-120.0, 53.8], [-120.0, 60.0], [-139.0, 60.0], [-141.0, 60.3], [-141.0, 74.0], [-80.0, 74.0], [-75.0, 73.0], [-62.0, 67.0], [-61.0, 63.0], [-64.5, 60.3], [-67.0, 55.0], [-63.5, 52.0], [-72.0, 52.0], [-79.5, 51.5], [-84.0, 51.0], [-90.0, 50.5], [-90.0, 48.2], [-91.4, 48.1], [-93.2, 48.6]]
const BC_1871 = [[-114.06, 49.0], [-123.3, 49.0], [-123.1, 48.6], [-123.3, 48.28], [-124.8, 48.5], [-126.0, 48.3], [-134.0, 51.5], [-133.5, 54.6], [-130.0, 54.7], [-130.0, 56.0], [-131.8, 56.6], [-133.4, 58.4], [-135.5, 59.8], [-137.5, 59.2], [-139.0, 60.0], [-120.0, 60.0], [-120.0, 53.8], [-118.0, 52.5], [-115.0, 50.5]]
const PEI = [[-64.5, 46.0], [-64.5, 47.2], [-61.8, 47.2], [-61.8, 45.9]]
const ALASKA = [[-141.0, 60.3], [-139.0, 60.0], [-137.5, 59.2], [-135.5, 59.8], [-133.4, 58.4], [-131.8, 56.6], [-130.0, 56.0], [-130.0, 54.7], [-133.0, 54.0], [-140.0, 58.5], [-155.0, 55.0], [-170.0, 51.5], [-179.0, 51.0], [-179.0, 60.0], [-170.0, 66.0], [-169.0, 71.5], [-141.0, 70.5]]
const NEWFOUNDLAND = [[-59.6, 47.5], [-57.0, 51.8], [-55.0, 52.2], [-52.4, 48.0], [-52.4, 46.5], [-56.0, 46.6]]
const LABRADOR = [[-64.5, 60.3], [-67.0, 55.0], [-63.5, 52.0], [-57.1, 51.4], [-55.5, 52.5], [-59.0, 55.5], [-62.5, 58.5]]
// Latin America, c. 1830
const CENTRAL_AMERICA = [[-92.2, 14.3], [-92.2, 15.3], [-91.7, 16.07], [-90.4, 16.07], [-90.4, 17.25], [-89.15, 17.8], [-89.2, 15.9], [-88.6, 15.9], [-85.0, 16.5], [-83.0, 15.5], [-83.0, 11.0], [-82.6, 9.6], [-82.9, 8.0], [-86.0, 9.5]]
const GRAN_COLOMBIA = [[-82.9, 8.0], [-82.6, 9.6], [-81.0, 10.0], [-77.0, 13.0], [-72.0, 12.6], [-70.8, 12.0], [-69.5, 11.9], [-68.3, 11.6], [-63.0, 11.4], [-62.2, 10.75], [-61.9, 9.9], [-61.0, 9.6], [-59.8, 8.6], [-60.0, 8.5], [-60.7, 5.2], [-62.0, 4.2], [-64.0, 4.0], [-64.5, 2.0], [-66.9, 1.2], [-69.8, 1.0], [-69.4, -1.0], [-69.9, -4.2], [-72.5, -2.4], [-75.2, -1.0], [-78.3, -5.0], [-80.3, -3.4], [-82.0, -3.0], [-81.0, 1.0], [-80.0, 5.0]]
const PERU = [[-80.3, -3.4], [-78.3, -5.0], [-75.2, -1.0], [-72.5, -2.4], [-69.9, -4.2], [-73.0, -7.3], [-72.4, -9.5], [-70.6, -9.5], [-70.6, -11.0], [-69.6, -10.95], [-68.7, -12.6], [-69.0, -14.3], [-69.4, -15.3], [-69.2, -16.2], [-69.6, -17.3], [-68.7, -19.0], [-68.5, -21.0], [-70.05, -21.4], [-73.0, -18.0], [-79.0, -12.0], [-82.0, -5.0]]
const BOLIVIA = [[-69.6, -10.95], [-68.6, -11.1], [-66.0, -9.8], [-65.3, -10.9], [-64.0, -12.5], [-61.8, -13.5], [-60.3, -15.0], [-58.2, -16.3], [-57.7, -18.0], [-58.1, -19.8], [-59.1, -19.3], [-61.7, -19.6], [-62.6, -22.2], [-64.3, -22.8], [-65.0, -22.1], [-66.2, -21.8], [-67.2, -22.8], [-68.3, -24.5], [-68.4, -25.4], [-70.5, -25.4], [-72.0, -23.0], [-71.5, -21.4], [-70.05, -21.4], [-68.5, -21.0], [-68.7, -19.0], [-69.6, -17.3], [-69.2, -16.2], [-69.4, -15.3], [-69.0, -14.3], [-68.7, -12.6]]
const CHILE = [[-70.5, -25.4], [-68.4, -25.4], [-68.3, -27.0], [-69.6, -30.0], [-70.0, -33.0], [-70.6, -36.0], [-71.3, -37.5], [-74.5, -37.5], [-73.0, -30.0], [-72.0, -25.4]]
const ARGENTINA = [[-62.6, -22.2], [-60.5, -23.5], [-57.6, -25.3], [-58.6, -27.3], [-55.7, -27.4], [-54.6, -25.6], [-53.8, -27.1], [-55.8, -28.0], [-57.6, -30.2], [-58.4, -33.9], [-56.5, -35.2], [-57.0, -37.5], [-61.0, -36.0], [-65.0, -35.5], [-68.5, -35.0], [-70.3, -35.5], [-70.0, -33.0], [-69.6, -30.0], [-68.3, -27.0], [-68.4, -25.4], [-68.3, -24.5], [-67.2, -22.8], [-66.2, -21.8], [-65.0, -22.1], [-64.3, -22.8]]
const PARAGUAY = [[-57.6, -25.3], [-57.9, -22.1], [-56.0, -22.2], [-55.6, -22.6], [-54.4, -24.0], [-54.6, -25.6], [-55.7, -27.4], [-58.6, -27.3]]
const URUGUAY = [[-58.4, -33.9], [-57.6, -30.2], [-56.0, -30.1], [-53.4, -33.7], [-53.0, -34.6], [-54.0, -35.5], [-56.5, -35.2]]
const BRAZIL = [[-51.6, 4.4], [-52.5, 2.3], [-54.0, 2.2], [-56.0, 1.9], [-58.0, 1.5], [-59.7, 1.8], [-60.1, 5.2], [-60.7, 5.2], [-62.0, 4.2], [-64.0, 4.0], [-64.5, 2.0], [-66.9, 1.2], [-69.8, 1.0], [-69.4, -1.0], [-69.9, -4.2], [-73.0, -7.3], [-72.4, -9.5], [-70.6, -9.5], [-70.6, -11.0], [-69.6, -10.95], [-68.6, -11.1], [-66.0, -9.8], [-65.3, -10.9], [-64.0, -12.5], [-61.8, -13.5], [-60.3, -15.0], [-58.2, -16.3], [-57.7, -18.0], [-58.1, -19.8], [-57.9, -22.1], [-56.0, -22.2], [-55.6, -22.6], [-54.4, -24.0], [-54.6, -25.6], [-53.8, -27.1], [-55.8, -28.0], [-57.6, -30.2], [-56.0, -30.1], [-53.4, -33.7], [-52.0, -34.0], [-47.0, -26.0], [-38.0, -14.0], [-34.0, -7.0], [-49.0, 1.0]]
// Mexico, 1855–1920
const MORELOS = [[-99.5, 18.4], [-99.5, 19.1], [-98.6, 19.1], [-98.6, 18.4]]

// ---------- routes ----------
const LEWIS_CLARK = [[-90.2, 38.63], [-94.6, 39.1], [-95.9, 41.3], [-96.4, 42.5], [-100.4, 44.4], [-101.3, 47.3], [-104.0, 48.0], [-109.0, 47.8], [-111.3, 47.5], [-111.5, 45.9], [-113.4, 45.0], [-114.4, 46.6], [-116.5, 46.4], [-119.0, 46.2], [-121.2, 45.6], [-122.8, 45.9], [-123.88, 46.13]]
const TAYLOR = [[-97.5, 27.8], [-97.5, 25.9], [-100.3, 25.7]]
const SCOTT = [[-96.13, 19.19], [-97.1, 19.5], [-98.2, 19.04], [-99.13, 19.43]]
const KEARNY = [[-94.6, 39.1], [-100.0, 37.8], [-104.0, 37.0], [-105.94, 35.69], [-110.0, 33.0], [-114.6, 32.73], [-117.16, 32.72]]
const TRAIL_LAND = [[-84.8, 35.3], [-86.78, 36.16], [-87.5, 36.9], [-88.5, 37.4], [-89.5, 37.3], [-93.3, 37.2], [-94.2, 36.1], [-94.97, 35.91]]
const TRAIL_WATER = [[-85.3, 35.05], [-86.5, 34.6], [-88.2, 35.2], [-88.2, 37.0], [-89.2, 37.0], [-90.05, 35.15], [-91.1, 33.8], [-92.29, 34.75], [-94.4, 35.4], [-95.2, 35.8]]
const SEMINOLE_ROUTE = [[-82.6, 27.8], [-83.5, 27.0], [-87.0, 28.2], [-89.4, 28.9], [-90.07, 29.95], [-91.2, 31.5], [-91.1, 33.8], [-92.29, 34.75], [-94.4, 35.4], [-95.2, 35.75]]
const REMOVAL_WEST = [[-89.5, 32.5], [-90.9, 32.35], [-92.29, 34.75]]
const RAIL_1869 = [[-95.94, 41.26], [-98.0, 40.8], [-100.8, 41.13], [-104.8, 41.14], [-107.2, 41.8], [-110.0, 41.6], [-112.55, 41.62], [-114.5, 41.0], [-117.7, 40.97], [-119.8, 39.5], [-121.49, 38.58]]
const MISSOURI_LINE = [[-94.62, 36.5], [-103.0, 36.5]]
const SHERMAN = [[-84.39, 33.75], [-83.0, 32.8], [-81.1, 32.08]]
const CPR = [[-73.57, 45.5], [-75.7, 45.42], [-79.46, 46.31], [-80.99, 46.49], [-84.0, 48.0], [-86.5, 48.7], [-89.25, 48.38], [-92.0, 49.6], [-94.5, 49.77], [-97.14, 49.9], [-104.6, 50.45], [-114.07, 51.05], [-116.4, 51.4], [-117.5, 51.3], [-118.2, 51.0], [-120.3, 50.7], [-121.4, 49.4], [-123.1, 49.28]]
const LOYALISTS = [[-74.0, 41.0], [-75.5, 43.0], [-76.5, 44.2]]
const FRENCH_ARMY = [[-96.13, 19.19], [-97.1, 19.5], [-98.2, 19.04], [-99.13, 19.43]]
const VILLA = [[-106.09, 28.63], [-105.0, 27.0], [-103.42, 25.54], [-102.57, 22.77], [-101.0, 21.0], [-99.4, 19.6]]
const ZAPATA = [[-99.0, 18.75], [-99.1, 19.2]]
const EUROPE_NY = [[14.27, 40.85], [8.0, 38.5], [-5.6, 36.0], [-20.0, 38.0], [-50.0, 41.0], [-73.8, 40.5]]
const IRELAND_NY = [[-9.0, 52.0], [-30.0, 50.0], [-55.0, 44.0], [-73.8, 40.6]]
const HAMBURG_NY = [[9.99, 53.55], [7.0, 54.5], [3.0, 52.0], [-5.0, 50.0], [-30.0, 46.0], [-60.0, 41.0], [-73.8, 40.7]]
const ITALY_BA = [[14.27, 40.85], [8.0, 38.5], [-5.6, 36.0], [-20.0, 20.0], [-32.0, 0.0], [-40.0, -22.0], [-55.0, -35.5], [-58.0, -34.7]]
const BEEF = [[-57.5, -35.2], [-45.0, -30.0], [-30.0, -10.0], [-22.0, 12.0], [-18.0, 30.0], [-12.0, 45.0], [-5.0, 49.6], [0.5, 51.2]]
const NITRATES = [[-71.8, -33.0], [-76.0, -40.0], [-76.0, -50.0], [-68.0, -56.0], [-60.0, -50.0], [-48.0, -36.0], [-32.0, -20.0]]
const COFFEE = [[-46.3, -24.2], [-38.0, -20.0], [-34.0, -6.0], [-45.0, 10.0], [-62.0, 25.0], [-73.0, 39.5]]
const CHINA_SF = [[-179.0, 32.0], [-150.0, 35.0], [-123.0, 37.6]]
const US_RAIL = [[-74.01, 40.71], [-80.0, 41.2], [-87.63, 41.88], [-95.94, 41.26], [-104.8, 41.14], [-112.55, 41.62], [-121.49, 38.58], [-122.3, 37.8]]

// ---------- map steps (the animated map) ----------
// view: [lonMin, latMin, lonMax, latMax] to zoom in, or null for the whole map.
const C = { us: '#2E6E9A', louisiana: '#C99A3D', oregon: '#4E7A55', spain: '#B5482A', mexico: '#6E5A8F', texas: '#E07B39', cession: '#B5482A', gadsden: '#4E7A55', native: '#7A3B22', it: '#C99A3D', union: '#2E6E9A', csa: '#B5482A', border: '#C99A3D', canada: '#B5482A', canada2: '#E07B39', brit: '#4E7FA6', sea: '#2E6E9A', red: '#B5482A', army: '#24303F', migrants: '#6E5A8F', goods: '#4E7A55', capital: '#C99A3D' }
const STEPS = [
  {
    title: 'The Louisiana Purchase, 1803', chip: 'Louisiana',
    caption: 'In 1783 the United States ended at the Mississippi River. In 1803 Napoleon sold the Louisiana Territory for about $15 million, doubling the country’s size. From 1804 to 1806 Lewis and Clark mapped it, crossed the Rockies and reached the Pacific.',
    view: [-128, 22, -64, 52],
    lands: [{ label: 'United States, 1783', color: C.us, polys: [US_1783], at: [-80.5, 41.2] }, { label: 'Louisiana Purchase, 1803', color: C.louisiana, polys: [LOUISIANA], at: [-100.5, 41.0] },
      { label: 'Oregon (disputed)', color: C.oregon, polys: [OREGON], faint: true, at: [-119.0, 43.2] }, { label: 'Spanish', color: C.spain, polys: [MEXICO_1824, FLORIDA], faint: true, at: [-113.0, 33.0] }],
    routes: [{ pts: LEWIS_CLARK, color: C.red, arrow: true, label: 'Lewis and Clark, 1804–06', labelAt: [-103.0, 49.4] }],
    tags: [{ text: 'Rocky Mountains', at: [-108.0, 44.8] }, { text: 'Mississippi River', at: [-87.0, 33.6] }, { text: 'bought for $15 million', at: [-100.0, 38.4] }],
    cities: ['washington', 'stLouis', 'newOrleans', 'fortMandan', 'fortClatsop'],
  },
  {
    title: 'Manifest destiny: coast to coast, 1836–1853', chip: 'Manifest destiny',
    caption: 'Texas broke away from Mexico in 1836 and was annexed in 1845. Britain agreed to divide Oregon in 1846. After the Mexican-American War (1846–1848), Mexico ceded about half its land; the Gadsden Purchase (1853) completed the southern border.',
    view: [-128, 14, -78, 50],
    lands: [{ label: '', color: C.us, polys: [US_1783, LOUISIANA, FLORIDA], faint: true }, { label: 'Texas, 1845', color: C.texas, polys: [TEXAS], at: [-100.6, 32.6] },
      { label: 'Oregon, 1846', color: C.oregon, polys: [OREGON], at: [-119.5, 45.4] }, { label: 'Mexican Cession, 1848', color: C.cession, polys: [CESSION], at: [-113.0, 37.6] },
      { label: 'Gadsden, 1853', color: C.gadsden, polys: [GADSDEN], at: [-113.5, 30.9] }, { label: 'Mexico', color: C.mexico, polys: [MEXICO_1853], faint: true, at: [-102.0, 23.5] }],
    routes: [{ pts: KEARNY, color: C.army, dashed: true, arrow: true, label: 'Kearny, 1846', labelAt: [-99.0, 35.4] }, { pts: TAYLOR, color: C.army, arrow: true, label: 'Taylor, 1846', labelAt: [-102.6, 26.6] },
      { pts: SCOTT, color: C.army, arrow: true, label: 'Scott takes Mexico City, 1847', labelAt: [-95.0, 16.4] }],
    tags: [{ text: 'Texas independence, 1836', at: [-97.0, 30.5] }, { text: 'U.S. pays Mexico $15 million', at: [-115.0, 35.7] }],
    cities: ['sanAntonio', 'mexicoCity', 'veracruz', 'sanFrancisco', 'sutter', 'stLouis'],
  },
  {
    title: 'Indian removal and the Trail of Tears, 1830–1842', chip: 'Removal',
    caption: 'The Indian Removal Act (1830) forced the Choctaw, Chickasaw, Creek, Cherokee and Seminole peoples to Indian Territory (Oklahoma). In 1838–1839 about 16,000 Cherokee were marched west by land and river; as many as 4,000 died. Most Seminoles were shipped west after a long war.',
    view: [-100, 24, -78, 40],
    lands: [{ label: 'Indian Territory', color: C.it, polys: [INDIAN_TERRITORY], at: [-97.6, 34.5] }, { label: 'Cherokee', color: C.native, polys: [CHEROKEE], at: [-82.4, 35.0] },
      { label: 'Creek', color: C.native, polys: [CREEK], at: [-85.7, 32.6] }, { label: 'Choctaw', color: C.native, polys: [CHOCTAW], at: [-89.7, 32.4] },
      { label: 'Chickasaw', color: C.native, polys: [CHICKASAW], at: [-89.0, 34.3] }, { label: 'Seminole', color: C.native, polys: [SEMINOLE], at: [-81.0, 26.4] }],
    routes: [{ pts: TRAIL_LAND, color: C.red, arrow: true, label: 'Trail of Tears, 1838–39', labelAt: [-91.0, 38.0] }, { pts: TRAIL_WATER, color: C.red, dashed: true, arrow: true },
      { pts: SEMINOLE_ROUTE, color: C.sea, dashed: true, arrow: true, label: 'Seminoles by ship', labelAt: [-86.0, 27.2] }, { pts: REMOVAL_WEST, color: C.red, dashed: true, arrow: true, label: 'Choctaw, 1831–33', labelAt: [-94.2, 31.0] }],
    tags: [{ text: 'Second Seminole War, 1835–42', at: [-82.2, 29.0] }, { text: 'Georgia', at: [-83.3, 32.4] }],
    cities: ['newEchota', 'tahlequah', 'nashville', 'memphis', 'littleRock', 'newOrleans', 'tampa'],
  },
  {
    title: 'The Plains wars, 1862–1890', chip: 'Plains wars',
    caption: 'Settlers, miners and the first transcontinental railroad (1869) pushed onto the Great Plains. The Lakota, Cheyenne, Comanche, Pawnee and Apache resisted. The Lakota destroyed Custer’s force at Little Bighorn (1876), but army firepower, railroads and the slaughter of the buffalo won. In 1890 cavalry massacred Lakota at Wounded Knee.',
    view: [-126, 27, -88, 50],
    lands: [{ label: 'Great Sioux Reservation, 1868', color: C.native, polys: [SIOUX_1868], at: [-101.0, 47.2] }, { label: 'Indian Territory', color: C.it, polys: [INDIAN_TERRITORY], faint: true, at: [-97.5, 35.2] }],
    routes: [{ pts: RAIL_1869, color: C.army, arrow: false, label: 'First transcontinental railroad, 1869', labelAt: [-103.0, 40.0] }],
    tags: [{ text: 'Black Hills: gold, 1874', at: [-103.6, 43.9] }, { text: 'Lakota', at: [-105.6, 48.4] }, { text: 'Cheyenne', at: [-105.5, 37.8] }, { text: 'Pawnee', at: [-99.0, 41.9] },
      { text: 'Comanche', at: [-101.5, 32.6] }, { text: 'Apache', at: [-109.5, 32.2] }, { text: 'Geronimo surrenders, 1886', at: [-112.0, 30.0] }, { text: 'buffalo herds wiped out', at: [-96.5, 38.6] }],
    cities: ['littleBighorn', 'woundedKnee', 'omaha', 'promontory', 'sacramento'],
  },
  {
    title: 'The Union and the Confederacy, 1861–1865', chip: 'Civil War',
    caption: 'Eleven southern states left the Union in 1860–1861 to protect slavery. Four slave states, and West Virginia, stayed with the Union. After two inconclusive years, the Union won at Gettysburg and Vicksburg (1863), Sherman took Atlanta (1864), and Lee surrendered at Appomattox in April 1865.',
    view: [-104, 24, -66, 46],
    lands: [{ label: 'Union', color: C.union, polys: [UNION], at: [-98.0, 42.4] }, { label: 'Confederacy, 1861', color: C.csa, polys: [CSA], at: [-99.0, 31.2] },
      { label: 'Border slave states', color: C.border, polys: [KENTUCKY, MISSOURI, MARYLAND, W_VIRGINIA], at: [-92.6, 39.2] }, { label: '', color: C.it, polys: [INDIAN_TERRITORY], faint: true }],
    routes: [{ pts: MISSOURI_LINE, color: '#24303F', dashed: true, label: '36°30′ line, 1820', labelAt: [-99.0, 37.6] }, { pts: SHERMAN, color: C.union, arrow: true, label: 'Sherman, 1864', labelAt: [-83.0, 31.3] }],
    tags: [{ text: 'cotton and slavery', at: [-87.2, 32.2] }, { text: 'factories and wage labor', at: [-84.0, 43.6] }],
    cities: ['washington', 'richmond', 'gettysburg', 'charleston', 'vicksburg', 'atlanta', 'appomattox', 'chicago'],
  },
  {
    title: 'The Dominion of Canada, 1867–1885', chip: 'Canada',
    caption: 'The British North America Act (1867) joined Quebec, Ontario, Nova Scotia and New Brunswick as the Dominion of Canada. The Dominion bought the Hudson’s Bay Company lands (1870), added British Columbia (1871) and finished the Canadian Pacific Railway (1885). Louis Riel led Métis risings in 1869–1870 and 1885.',
    view: [-142, 38, -50, 72],
    lands: [{ label: 'Dominion of Canada, 1867', color: C.canada, polys: [CANADA_1867], at: [-80.0, 51.2] }, { label: 'Joined 1870–1873', color: C.canada2, polys: [NWT_1870, BC_1871, PEI], at: [-105.0, 62.0] },
      { label: 'Newfoundland', color: C.brit, polys: [NEWFOUNDLAND, LABRADOR], faint: true, at: [-62.0, 54.0] }, { label: 'Alaska (U.S., 1867)', color: C.us, polys: [ALASKA], faint: true, at: [-152.0, 64.0] }],
    routes: [{ pts: CPR, color: C.army, label: 'Canadian Pacific Railway, 1885', labelAt: [-114.0, 47.6] }, { pts: LOYALISTS, color: C.brit, dashed: true, arrow: true, label: 'Loyalists, 1783', labelAt: [-66.0, 41.8] }],
    tags: [{ text: 'Red River Resistance, 1869–70', at: [-97.5, 44.8] }, { text: 'North-West Rebellion, 1885', at: [-108.0, 55.0] }, { text: 'French Canada', at: [-71.0, 48.3] }, { text: 'Hudson Bay', at: [-86.0, 59.5] }],
    cities: ['ottawa', 'quebec', 'toronto', 'halifax', 'winnipeg', 'batoche', 'vancouver'],
  },
  {
    title: 'Latin America after independence, c. 1830', chip: 'Latin America',
    caption: 'Creole elites created new republics, and Brazil became an empire. Gran Colombia split apart in 1830 and Central America by 1840. Caudillos such as Rosas in Buenos Aires (1829–1852) ruled by force. Later Argentina and Chile conquered indigenous lands in the pampas, Patagonia and the Mapuche south.',
    view: [-118, -56, -30, 34],
    lands: [{ label: 'Mexico', color: C.mexico, polys: [MEXICO_1824], at: [-106.0, 27.5] }, { label: 'Central America', color: C.gadsden, polys: [CENTRAL_AMERICA], at: [-97.0, 10.6] },
      { label: 'Gran Colombia', color: C.louisiana, polys: [GRAN_COLOMBIA], at: [-62.0, 6.6] }, { label: 'Peru', color: C.gadsden, polys: [PERU], at: [-75.0, -6.4] },
      { label: 'Bolivia', color: C.texas, polys: [BOLIVIA], at: [-64.0, -16.6] }, { label: 'Chile', color: C.mexico, polys: [CHILE], at: [-81.0, -31.0] },
      { label: 'Argentina', color: C.spain, polys: [ARGENTINA], at: [-64.0, -28.4] }, { label: '', color: C.oregon, polys: [PARAGUAY, URUGUAY] },
      { label: 'Brazil (empire)', color: C.us, polys: [BRAZIL], at: [-50.0, -8.0] }],
    tags: [{ text: 'Rosas, 1829–1852', at: [-62.5, -37.4] }, { text: 'gauchos', at: [-62.5, -32.2] }, { text: 'Conquest of the Desert, 1879', at: [-67.5, -42.5] },
      { text: 'Mapuche', at: [-71.2, -39.6] }, { text: 'splits, 1830', at: [-62.0, 3.6] }, { text: 'splits, 1838–40', at: [-97.0, 8.4] }],
    cities: ['mexicoCity', 'guatemala', 'bogota', 'caracas', 'lima', 'santiago', 'buenosAires', 'asuncion', 'rio'],
  },
  {
    title: 'Mexico: reform, invasion and revolution, 1855–1920', chip: 'Mexico',
    caption: 'Benito Juárez’s liberal Reforma set off a civil war (1858–1861), during which he governed from Veracruz. French troops landed in 1862, lost at Puebla, then crowned Maximilian, who was shot at Querétaro in 1867. After Díaz’s long rule, the Revolution of 1910 brought Villa’s northern army and Zapata’s peasants of Morelos to Mexico City.',
    view: [-117, 13, -84, 34],
    lands: [{ label: 'Mexico', color: C.mexico, polys: [MEXICO_1853], faint: true, at: [-100.6, 28.4] }, { label: '', color: C.native, polys: [MORELOS] }],
    routes: [{ pts: FRENCH_ARMY, color: C.sea, arrow: true, label: 'French army, 1862–63', labelAt: [-90.0, 20.3] }, { pts: VILLA, color: C.red, arrow: true, label: 'Villa, 1914', labelAt: [-108.5, 25.0] },
      { pts: ZAPATA, color: C.native, arrow: true }],
    tags: [{ text: 'Zapata (Morelos): “Land and Liberty”', at: [-102.2, 17.6] }, { text: 'Juárez governs from Veracruz, 1858–61', at: [-91.5, 23.4] }, { text: 'Maximilian shot, 1867', at: [-105.5, 20.4] },
      { text: 'Madero’s revolt begins, 1910–11', at: [-108.0, 30.6] }, { text: 'Díaz, 1876–1911', at: [-105.0, 23.4] }],
    cities: ['mexicoCity', 'veracruz', 'puebla', 'oaxaca', 'queretaro', 'chihuahua', 'ciudadJuarez', 'torreon'],
  },
  {
    title: 'Capital, migrants and exports, c. 1900', chip: 'Economy',
    caption: 'Millions of Europeans crossed the Atlantic to the United States, Argentina and Brazil, and Chinese workers crossed the Pacific. British capital built railroads across the Americas. The United States and Canada industrialized, while Latin America exported beef, nitrates, coffee and other raw materials to Europe and North America.',
    view: [-135, -56, 30, 66],
    routes: [{ pts: IRELAND_NY, color: C.migrants, arrow: true }, { pts: HAMBURG_NY, color: C.migrants, arrow: true, label: 'migrants', labelAt: [-38.0, 49.4] },
      { pts: EUROPE_NY, color: C.migrants, arrow: true }, { pts: ITALY_BA, color: C.migrants, arrow: true, label: 'Italians to Argentina', labelAt: [-20.0, 6.0] },
      { pts: CHINA_SF, color: C.migrants, arrow: true, label: 'from China', labelAt: [-134.0, 31.5] }, { pts: BEEF, color: C.goods, dashed: true, arrow: true, label: 'beef, wheat', labelAt: [-27.0, 23.0] },
      { pts: NITRATES, color: C.goods, dashed: true, arrow: true, label: 'nitrates, copper', labelAt: [-86.0, -42.0] }, { pts: COFFEE, color: C.goods, dashed: true, arrow: true, label: 'coffee', labelAt: [-52.0, 16.0] },
      { pts: US_RAIL, color: C.army, label: 'U.S. railroads: 200,000 miles', labelAt: [-100.0, 46.5] }],
    tags: [{ text: 'British capital', at: [-14.0, 57.0] }, { text: 'gold, 1848', at: [-114.0, 33.0] }, { text: 'Klondike gold, 1896', at: [-130.0, 59.0] }, { text: 'rubber', at: [-62.0, -6.0] }],
    cities: ['london', 'naples', 'hamburg', 'newYork', 'sanFrancisco', 'buenosAires', 'valparaiso', 'santos'],
  },
]

// base: the base map in src/geo; aspect: height / width of the map frame.
export default { base: 'world', aspect: 0.62, cities: CITIES, steps: STEPS }
