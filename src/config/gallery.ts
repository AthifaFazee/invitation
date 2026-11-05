import { GalleryPhoto, MemoryToken } from '../types';

/**
 * Generate a luxury placeholder SVG thumbnail for the gallery
 */
function createPlaceholderImage(title: string, color1: string, color2: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color1}" />
        <stop offset="100%" stop-color="${color2}" />
      </linearGradient>
      <pattern id="pat" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="#dfb15b" stroke-width="0.75" opacity="0.3"/>
      </pattern>
    </defs>
    <rect width="600" height="400" fill="url(#grad)" />
    <rect width="600" height="400" fill="url(#pat)" />
    <rect x="20" y="20" width="560" height="360" fill="none" stroke="#dfb15b" stroke-width="2" opacity="0.8" />
    <rect x="28" y="28" width="544" height="344" fill="none" stroke="#dfb15b" stroke-width="1" stroke-dasharray="6,4" opacity="0.6" />
    <circle cx="300" cy="180" r="45" fill="none" stroke="#edd28c" stroke-width="2" />
    <path d="M300 145 L300 215 M265 180 L335 180" stroke="#edd28c" stroke-width="1.5" opacity="0.7" />
    <text x="300" y="270" font-family="Cinzel, Georgia, serif" font-size="22" font-weight="600" fill="#fcfbf7" text-anchor="middle" letter-spacing="2">${title}</text>
    <text x="300" y="300" font-family="sans-serif" font-size="12" fill="#dfb15b" text-anchor="middle" letter-spacing="1.5">ROYAL ARCHIVE PLACEHOLDER</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    title: 'Golden Sunset Promenade',
    caption: 'A serene walk beneath the golden archways where gentle conversations revealed shared hopes for the future.',
    category: 'The Journey',
    image: createPlaceholderImage('Golden Sunset Promenade', '#062c24', '#0d2e3b'),
    position: [18, 2.5, -12],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'photo-2',
    title: 'The Engagement Feast',
    caption: 'Laughter, prayers, and celebratory sweets surrounded by our closest family and cherished loved ones.',
    category: 'Celebration',
    image: createPlaceholderImage('The Engagement Feast', '#0b4337', '#163b32'),
    position: [24, 2.5, -6],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'photo-3',
    title: 'Courtyard Under the Stars',
    caption: 'Admiring the crescent moon that would soon shine upon our wedding night, full of hope and gratitude.',
    category: 'Romance',
    image: createPlaceholderImage('Courtyard Under the Stars', '#071f28', '#053127'),
    position: [24, 2.5, 6],
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    id: 'photo-4',
    title: 'Family Blessings',
    caption: 'Humble prayers and emotional blessings bestowed by our dearest parents as we prepare for this sacred bond.',
    category: 'Memories',
    image: createPlaceholderImage('Family Blessings', '#10392f', '#061e24'),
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
