export type CharacterGender = 'male' | 'female';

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

export interface RSVPFormData {
  fullName: string;
  emailOrPhone: string;
  attendeesCount: number;
  status: 'attending' | 'declined';
  dietaryOrNotes: string;
}

export interface GameSettings {
  soundEnabled: boolean;
  volume: number;
  lowGraphics: boolean;
  reducedMotion: boolean;
}
