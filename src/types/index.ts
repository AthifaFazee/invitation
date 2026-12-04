export type CharacterGender = 'male' | 'female';

export type WeddingTeam = 'bride' | 'groom';

export type TimeOfDay = 'morning' | 'sunset' | 'midnight';

export interface WishLanternItem {
  id: string;
  author: string;
  text: string;
  seed: number;
  spawnedAt: number;
  team?: WeddingTeam;
}

export interface TeamScores {
  bride: number;
  groom: number;
}

export interface CharacterConfig {
  id: CharacterGender;
  title: string;
  attire: string;
  description: string;
  primaryColor: string;
  accentColor: string;
}

export type SceneLocation = 
  | 'gate'
  | 'courtyard'
  | 'garden'
  | 'gallery'
  | 'nikah'
  | 'celebration';

export interface LocationInfo {
  id: SceneLocation;
  title: string;
  subtitle: string;
  description: string;
  coordinates: [number, number, number];
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  targetLocation?: SceneLocation;
  completed: boolean;
  progress?: {
    current: number;
    total: number;
  };
}

export interface StoryCard {
  id: string;
  chapter: string;
  title: string;
  datePlaceholder: string;
  description: string;
  position: [number, number, number];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  position: [number, number, number];
  rotation: [number, number, number];
}

export interface MemoryToken {
  id: string;
  name: string;
  position: [number, number, number];
  collected: boolean;
}

export interface GameSettings {
  soundEnabled: boolean;
  volume: number;
  lowGraphics: boolean;
  reducedMotion: boolean;
}

export interface ActiveClue {
  id: string;
  taskTitle: string;
  clueText: string;
  locationName: string;
  sceneLocation: SceneLocation;
  coords: [number, number, number];
  icon: string;
  completed: boolean;
  stepNumber: number;
  totalSteps: number;
}
