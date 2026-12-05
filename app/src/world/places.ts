// Where each place is along the lane (x, y, z). Kept free of three.js so tests can import it.
export const PLACES: Record<string, [number, number, number]> = {
  home: [-14, 0, 0], souq: [-4, 0, 0], square: [7, 0, 0], masjid: [7, 0, 0], cafe: [17, 0, 0], shop: [24, 0, 0],
};
export const PLACES_XZ: Record<string, [number, number]> = Object.fromEntries(Object.entries(PLACES).filter(([k]) => k !== 'masjid').map(([k, v]) => [k, [v[0], v[2]]]));
