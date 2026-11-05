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
    id: 'quest-nikah',
    title: 'Visit the Grand Nikah Hall',
    description: 'Ascend to the grand sanctuary to view the sacred ceremony details.',
    targetLocation: 'nikah',
    completed: false,
  },
  {
    id: 'quest-rsvp',
    title: 'Complete the RSVP',
    description: 'Enter the Royal Celebration hall and respond to the invitation.',
    targetLocation: 'celebration',
    completed: false,
  },
];
