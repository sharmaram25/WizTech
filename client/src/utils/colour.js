const BLACK = '#0b0b0c';
const WHITE = '#ffffff';
const READABLE = 7;

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const luminance = (hex) => {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a, b) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

const mix = (from, to, amount) => {
  const target = channels(to);
  return `#${channels(from)
    .map((value, i) => Math.round(value + (target[i] - value) * amount).toString(16).padStart(2, '0'))
    .join('')}`;
};

export const inkOn = (hex) => (contrast(hex, BLACK) >= contrast(hex, WHITE) ? BLACK : WHITE);

const rooms = new Map();

// Turns a product's tone into a background and a text colour that are always readable
// together. Mid-tones are nudged lighter or darker until they are.
export const toRoom = (tone) => {
  if (!tone) return { fill: '#ececee', ink: BLACK };
  if (rooms.has(tone)) return rooms.get(tone);

  const ink = inkOn(tone);
  let fill = tone;
  for (let step = 1; contrast(fill, ink) < READABLE && step <= 25; step++) {
    fill = mix(tone, ink === BLACK ? WHITE : BLACK, step / 25);
  }

  const room = { fill, ink };
  rooms.set(tone, room);
  return room;
};

export const roomStyle = (tone) => {
  const { fill, ink } = toRoom(tone);
  return { '--room': fill, '--room-ink': ink };
};

// How colourful a tone is, from 0 for greys, black and white to 1.
export const vividness = (tone) => {
  if (!tone) return 0;
  const values = channels(tone);
  return (Math.max(...values) - Math.min(...values)) / 255;
};

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The photo could not be read. Pick the colour by hand.'));
    image.src = src;
  });

// Finds the background colour of a photo: the most common colour along its bottom and
// sides, where the storefront fades it into the page.
export const sampleTone = async (src) => {
  const image = await loadImage(src);
  const width = 80;
  const height = 100;
  const context = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d');
  const scale = Math.max(width / image.width, height / image.height);
  const [w, h] = [image.width * scale, image.height * scale];
  context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);

  const { data } = context.getImageData(0, 0, width, height);
  const groups = new Map();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const weight = y > 74 ? 3 : x < 8 || x > 71 ? 1 : 0;
      if (!weight) continue;
      const i = (y * width + x) * 4;
      const key = [data[i], data[i + 1], data[i + 2]].map((value) => Math.round(value / 24)).join();
      const group = groups.get(key) ?? [0, 0, 0, 0];
      group[0] += weight;
      for (let c = 0; c < 3; c++) group[c + 1] += data[i + c] * weight;
      groups.set(key, group);
    }
  }

  const [total, ...sums] = [...groups.values()].sort((a, b) => b[0] - a[0])[0];
  return `#${sums.map((sum) => Math.round(sum / total).toString(16).padStart(2, '0')).join('')}`;
};
