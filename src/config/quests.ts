import { Quest } from '../types';

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'quest-palace',
    title: 'Enter the Royal Palace',
    description: 'Walk through the grand gates into the palace courtyard.',
    targetLocation: 'courtyard',
    completed: false,
  },
  {
    id: 'quest-story',
    title: "Discover the Couple's Story",
    description: 'Visit the Moonlight Garden and discover the story pedestals.',
    targetLocation: 'garden',
    completed: false,
    progress: {
      current: 0,
      total: 4,
    },
  },
  {
    id: 'quest-memories',
    title: 'Find Three Memories',
    description: 'Explore the Memory Gallery and collect the 3 glowing memory tokens.',
    targetLocation: 'gallery',
    completed: false,
    progress: {
      current: 0,
      total: 3,
    },
  },
  {
    id: 'quest-joota',
    title: "Joota Chupai: Find Groom's Shoes",
    description:
      'Search behind the northwest palm trees in the Moonlight Garden to find the hidden golden Jooti shoes!',
    targetLocation: 'garden',
    completed: false,
  },
  {
    id: 'quest-friends',
    title: "Bride's Friends & Family Wishes",
    description:
      "Talk with the Bride's Friends (Sai, Mufi, Alru, Rukku, Affrin, Munira) and Family (Asi, Thasni, Safri, Kuttapa, Rafeek, Mansoor, Syed, Ameen) to hear their heartfelt wishes!",
    targetLocation: 'celebration',
    completed: false,
    progress: {
      current: 0,
      total: 2,
    },
  },
  {
    id: 'quest-nikah',
    title: 'Royal Stage Audience with Couple',
    description: 'Complete the fun wedding games to unlock the stage audience with the Bride & Groom!',
    targetLocation: 'nikah',
    completed: false,
  },
];
