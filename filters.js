// Filter diproses terus pada piksel (ctx.filter tak boleh diharap di Safari/iPhone).
const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;

// Ubah saturasi (s), kontras (k) dan kecerahan (add).
function tone(r, g, b, s, k, add) {
  const l = lum(r, g, b);
  return [r, g, b].map((v) => (l + (v - l) * s - 128) * k + 128 + add);
}

const FILTERS = [
  { id: 'none', name: 'Original' },
  { id: 'vintage', name: 'Vintage', grain: 22, vignette: 0.45,
    fn: (r, g, b) => { const [x, y, z] = tone(r, g, b, 0.7, 0.88, 10); return [x + 18, y + 6, z - 18]; } },
  { id: 'film', name: 'Film', grain: 16, vignette: 0.25,
    fn: (r, g, b) => {
      const [x, y, z] = tone(r, g, b, 1.08, 1.08, 2);
      const shadow = 1 - lum(r, g, b) / 255; // bayang kehijauan, highlight hangat
      return [x + 14 - 14 * shadow, y + 4 + 4 * shadow, z - 10 + 8 * shadow];
    } },
  { id: 'bw', name: 'B&W', grain: 10,
    fn: (r, g, b) => tone(r, g, b, 0, 1.15, 4) },
  { id: 'sepia', name: 'Sepia', vignette: 0.25,
    fn: (r, g, b) => { const l = lum(r, g, b); return [l * 1.07 + 24, l * 0.95 + 10, l * 0.74]; } },
  { id: 'fade', name: 'Fade',
    fn: (r, g, b) => tone(r, g, b, 0.8, 0.75, 24) },
  { id: 'warm', name: 'Warm',
    fn: (r, g, b) => { const [x, y, z] = tone(r, g, b, 1.1, 1.02, 4); return [x + 22, y + 6, z - 20]; } },
  { id: 'pink', name: 'Pink',
    fn: (r, g, b) => { const [x, y, z] = tone(r, g, b, 0.92, 0.9, 20); return [x + 16, y - 6, z + 8]; } },
];

// Ubah data RGBA di tempat. strength: 0..1.
function applyFilter(data, width, height, filter, strength) {
  if (!filter.fn || strength <= 0) return data;
  const cx = width / 2, cy = height / 2, max = cx * cx + cy * cy;
  let seed = 1;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      let [nr, ng, nb] = filter.fn(r, g, b);
      if (filter.grain) {
        seed = (seed * 16807) % 2147483647; // grain tetap, tak berkelip bila slider digerakkan
        const n = (seed / 2147483647 - 0.5) * filter.grain;
        nr += n; ng += n; nb += n;
      }
      if (filter.vignette) {
        const v = 1 - filter.vignette * (((x - cx) ** 2 + (y - cy) ** 2) / max);
        nr *= v; ng *= v; nb *= v;
      }
      data[i] = r + (nr - r) * strength;
      data[i + 1] = g + (ng - g) * strength;
      data[i + 2] = b + (nb - b) * strength;
    }
  }
  return data;
}

if (typeof module !== 'undefined') module.exports = { FILTERS, applyFilter };
