import { GalleryPhoto, MemoryToken } from '../types';

type GalleryTheme = 'sunset' | 'celebration' | 'stars' | 'blessings';

function renderThemeIllustration(theme: GalleryTheme): string {
  switch (theme) {
    case 'sunset':
      return `
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="42%" r="38%">
            <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.95" />
            <stop offset="40%" stop-color="#ffd055" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#ff8c42" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="145" r="105" fill="url(#sunGlow)" />
        <circle cx="300" cy="145" r="36" fill="#fff3c4" opacity="0.95" />
        <!-- Palace Silhouette Arches -->
        <path d="M120 225 L120 125 Q160 80 200 125 L200 225 M240 225 L240 105 Q300 50 360 105 L360 225 M400 225 L400 125 Q440 80 480 125 L480 225" fill="none" stroke="#ffd055" stroke-width="2.5" opacity="0.9" />
        <!-- Golden Reflection Walkway -->
        <path d="M265 225 L335 225 L385 265 L215 265 Z" fill="#ffd055" opacity="0.16" />
        <line x1="110" y1="225" x2="490" y2="225" stroke="#ffd055" stroke-width="1.5" opacity="0.7" />
      `;
    case 'celebration':
      return `
        <defs>
          <radialGradient id="lanternHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff7cc" stop-opacity="0.85" />
            <stop offset="100%" stop-color="#ffd055" stop-opacity="0" />
          </radialGradient>
        </defs>
        <!-- Floral Garland Swags -->
        <path d="M80 45 Q190 95 300 48 Q410 95 520 45" fill="none" stroke="#ffd055" stroke-width="2" opacity="0.75" />
        <circle cx="150" cy="68" r="5" fill="#ff758f" /><circle cx="195" cy="73" r="4" fill="#ffd055" />
        <circle cx="405" cy="73" r="4" fill="#ffd055" /><circle cx="450" cy="68" r="5" fill="#ff758f" />
        <!-- Three Hanging Moroccan Lanterns -->
        <line x1="190" y1="68" x2="190" y2="122" stroke="#ffd055" stroke-width="2" />
        <circle cx="190" cy="148" r="34" fill="url(#lanternHalo)" />
        <polygon points="190,120 206,140 200,168 180,168 174,140" fill="#ffd055" stroke="#fff7cc" stroke-width="1.5" />
        <line x1="300" y1="48" x2="300" y2="100" stroke="#ffd055" stroke-width="2.5" />
        <circle cx="300" cy="134" r="46" fill="url(#lanternHalo)" />
        <polygon points="300,98 320,124 313,160 287,160 280,124" fill="#ffd768" stroke="#fffbe6" stroke-width="2" />
        <line x1="410" y1="68" x2="410" y2="122" stroke="#ffd055" stroke-width="2" />
        <circle cx="410" cy="148" r="34" fill="url(#lanternHalo)" />
        <polygon points="410,120 426,140 420,168 400,168 394,140" fill="#ffd055" stroke="#fff7cc" stroke-width="1.5" />
        <!-- Festive Sparkles -->
        <circle cx="135" cy="180" r="2.5" fill="#fff7cc" /><circle cx="245" cy="195" r="2" fill="#ffd055" />
        <circle cx="355" cy="195" r="2" fill="#ffd055" /><circle cx="465" cy="180" r="2.5" fill="#fff7cc" />
      `;
    case 'stars':
      return `
        <!-- Luminous Crescent Moon -->
        <circle cx="300" cy="122" r="42" fill="#ffe599" />
        <circle cx="318" cy="112" r="35" fill="#072830" />
        <!-- Starry Night Constellation -->
        <circle cx="155" cy="88" r="3" fill="#fff7cc" /><circle cx="205" cy="135" r="2" fill="#ffd055" />
        <circle cx="220" cy="75" r="2.5" fill="#fff7cc" /><circle cx="390" cy="82" r="3" fill="#fff7cc" />
        <circle cx="435" cy="128" r="2.5" fill="#ffd055" /><circle cx="465" cy="88" r="2" fill="#fff7cc" />
        <path d="M155 88 L220 75 M390 82 L435 128" stroke="#ffd055" stroke-width="0.8" opacity="0.35" />
        <!-- Courtyard Domes & Fountain Ripples -->
        <path d="M130 212 Q165 170 200 212 M400 212 Q435 170 470 212" fill="none" stroke="#ffd055" stroke-width="2" opacity="0.8" />
        <ellipse cx="300" cy="212" rx="95" ry="12" fill="none" stroke="#7dd3fc" stroke-width="1.5" opacity="0.6" />
        <ellipse cx="300" cy="212" rx="55" ry="6" fill="none" stroke="#ffd055" stroke-width="1.2" opacity="0.7" />
      `;
    case 'blessings':
      return `
        <defs>
          <radialGradient id="heartAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ff758f" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#ffd055" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="140" r="85" fill="url(#heartAura)" />
        <!-- Golden Laurel Medallion -->
        <circle cx="300" cy="140" r="62" fill="none" stroke="#ffd055" stroke-width="2.5" />
        <circle cx="300" cy="140" r="52" fill="none" stroke="#ffd055" stroke-width="1" stroke-dasharray="4,4" />
        <!-- Twin Intertwined Hearts -->
        <path d="M286 152 C264 134 264 114 278 110 C288 107 296 116 300 124 C304 116 312 107 322 110 C336 114 336 134 314 152 L300 166 Z" fill="#ff758f" stroke="#ffd055" stroke-width="2" />
        <!-- Blossoms -->
        <circle cx="224" cy="140" r="6" fill="#ffd055" /><circle cx="376" cy="140" r="6" fill="#ffd055" />
        <circle cx="246" cy="94" r="4" fill="#ff9ebb" /><circle cx="354" cy="94" r="4" fill="#ff9ebb" />
        <circle cx="246" cy="186" r="4" fill="#ff9ebb" /><circle cx="354" cy="186" r="4" fill="#ff9ebb" />
      `;
  }
}

/**
 * Generate a bespoke illustrated SVG keepsake artwork for each Memory Gallery frame
 */
function createKeepsakeImage(
  title: string,
  subtitle: string,
  color1: string,
  color2: string,
  theme: GalleryTheme
) {
  const artwork = renderThemeIllustration(theme);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color1}" />
        <stop offset="100%" stop-color="${color2}" />
      </linearGradient>
      <pattern id="pat" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="#dfb15b" stroke-width="0.75" opacity="0.24"/>
      </pattern>
    </defs>
    <rect width="600" height="400" fill="url(#grad)" />
    <rect width="600" height="400" fill="url(#pat)" />
    <rect x="18" y="18" width="564" height="364" rx="10" fill="none" stroke="#dfb15b" stroke-width="2.5" opacity="0.9" />
    <rect x="26" y="26" width="548" height="348" rx="6" fill="none" stroke="#ffd055" stroke-width="1" stroke-dasharray="6,4" opacity="0.55" />
    <!-- Corner Filigree Accents -->
    <circle cx="38" cy="38" r="6" fill="none" stroke="#ffd055" stroke-width="1.5" />
    <circle cx="562" cy="38" r="6" fill="none" stroke="#ffd055" stroke-width="1.5" />
    <circle cx="38" cy="362" r="6" fill="none" stroke="#ffd055" stroke-width="1.5" />
    <circle cx="562" cy="362" r="6" fill="none" stroke="#ffd055" stroke-width="1.5" />
    ${artwork}
    <line x1="170" y1="262" x2="430" y2="262" stroke="#ffd055" stroke-width="1.2" opacity="0.6" />
    <text x="300" y="295" font-family="Cinzel, Georgia, serif" font-size="24" font-weight="700" fill="#fcfbf7" text-anchor="middle" letter-spacing="1.5">${title}</text>
    <text x="300" y="325" font-family="sans-serif" font-size="11.5" fill="#ffd055" text-anchor="middle" letter-spacing="2.2">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    title: 'Golden Sunset Promenade',
    caption: 'A serene walk beneath the golden archways where gentle conversations revealed shared hopes for the future.',
    category: 'The Journey',
    image: createKeepsakeImage(
      'Golden Sunset Promenade',
      'CHAPTER I • DECEMBER 15, 2026',
      '#062c24',
      '#24302d',
      'sunset'
    ),
    position: [18, 2.5, -12],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'photo-2',
    title: 'The Engagement Celebration',
    caption: 'Laughter, prayers, and celebratory sweets surrounded by our closest family and cherished loved ones.',
    category: 'Celebration',
    image: createKeepsakeImage(
      'The Engagement Celebration',
      'CHAPTER II • CELEBRATION OF LOVE',
      '#0b4337',
      '#163b32',
      'celebration'
    ),
    position: [24, 2.5, -6],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'photo-3',
    title: 'Courtyard Under the Stars',
    caption: 'Admiring the crescent moon that would soon shine upon our wedding night, full of hope and gratitude.',
    category: 'Romance',
    image: createKeepsakeImage(
      'Courtyard Under the Stars',
      'CHAPTER III • WRITTEN IN FAITH',
      '#071f28',
      '#053127',
      'stars'
    ),
    position: [24, 2.5, 6],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'photo-4',
    title: 'Family Blessings',
    caption: 'Humble prayers and emotional blessings bestowed by our dearest parents as we prepare for this sacred bond.',
    category: 'Memories',
    image: createKeepsakeImage(
      'Family Blessings',
      'CHAPTER IV • UNITED IN BARAKAH',
      '#10392f',
      '#061e24',
      'blessings'
    ),
    position: [18, 2.5, 12],
    rotation: [0, -Math.PI / 2, 0],
  },
];

export const MEMORY_TOKENS: MemoryToken[] = [
  {
    id: 'token-1',
    name: 'Token of Patience (Sabr)',
    position: [20, 1.2, -8],
    collected: false,
  },
  {
    id: 'token-2',
    name: 'Token of Gratitude (Shukr)',
    position: [23, 1.2, 0],
    collected: false,
  },
  {
    id: 'token-3',
    name: 'Token of Affection (Mawaddah)',
    position: [20, 1.2, 8],
    collected: false,
  },
];
