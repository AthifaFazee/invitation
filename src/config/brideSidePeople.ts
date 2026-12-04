export type BrideSideGroup = 'bride_friends' | 'bride_family';

export interface BrideSidePersonLocation {
  id: string;
  name: string;
  group: BrideSideGroup;
  charPos: [number, number, number];
  standPos: [number, number, number];
}

export const BRIDE_SIDE_PEOPLE: BrideSidePersonLocation[] = [
  // Bride's Friends Table (-6.5, 20)
  {
    id: 'sai',
    name: 'Sai',
    group: 'bride_friends',
    charPos: [-8.3, 0, 20.0],
    standPos: [-9.65, 0, 20.0],
  },
  {
    id: 'mufi',
    name: 'Mufi',
    group: 'bride_friends',
    charPos: [-6.5, 0, 18.2],
    standPos: [-6.5, 0, 16.85],
  },
  {
    id: 'alru',
    name: 'Alru',
    group: 'bride_friends',
    charPos: [-4.7, 0, 20.0],
    standPos: [-3.35, 0, 20.0],
  },
  {
    id: 'rukku',
    name: 'Rukku',
    group: 'bride_friends',
    charPos: [-6.5, 0, 21.8],
    standPos: [-6.5, 0, 23.15],
  },

  // Bride's Family Table 1 (6.5, 20)
  {
    id: 'asi',
    name: 'Asi',
    group: 'bride_family',
    charPos: [4.7, 0, 20.0],
    standPos: [3.35, 0, 20.0],
  },
  {
    id: 'thasni',
    name: 'Thasni',
    group: 'bride_family',
    charPos: [6.5, 0, 18.2],
    standPos: [6.5, 0, 16.85],
  },
  {
    id: 'safri',
    name: 'Safri',
    group: 'bride_family',
    charPos: [8.3, 0, 20.0],
    standPos: [9.65, 0, 20.0],
  },
  {
    id: 'syed',
    name: 'Syed',
    group: 'bride_family',
    charPos: [6.5, 0, 21.8],
    standPos: [6.5, 0, 23.15],
  },

  // Bride's Family Table 2 (6.5, 27)
  {
    id: 'kuttapa',
    name: 'Kuttapa',
    group: 'bride_family',
    charPos: [4.7, 0, 27.0],
    standPos: [3.35, 0, 27.0],
  },
  {
    id: 'rafeek',
    name: 'Rafeek',
    group: 'bride_family',
    charPos: [6.5, 0, 25.2],
    standPos: [6.5, 0, 23.85],
  },
  {
    id: 'mansoor',
    name: 'Mansoor',
    group: 'bride_family',
    charPos: [8.3, 0, 27.0],
    standPos: [9.65, 0, 27.0],
  },
  {
    id: 'ameen',
    name: 'Ameen',
    group: 'bride_family',
    charPos: [6.5, 0, 28.8],
    standPos: [6.5, 0, 30.15],
  },
];

export const getBrideSidePersonById = (id: string): BrideSidePersonLocation | undefined =>
  BRIDE_SIDE_PEOPLE.find((person) => person.id === id);

export interface EmptyGuestChair {
  id: string;
  label: string;
  seatPos: [number, number, number];
  standOutPos: [number, number, number];
  rotationY: number;
}

export const EMPTY_GUEST_CHAIRS: EmptyGuestChair[] = [
  {
    id: 'guest-chair-west',
    label: 'West Guest Chair',
    seatPos: [-8.3, 0, 27.0],
    standOutPos: [-9.65, 0, 27.0],
    rotationY: Math.PI / 2,
  },
  {
    id: 'guest-chair-north',
    label: 'North Guest Chair',
    seatPos: [-6.5, 0, 25.2],
    standOutPos: [-6.5, 0, 23.85],
    rotationY: 0,
  },
  {
    id: 'guest-chair-east',
    label: 'East Guest Chair',
    seatPos: [-4.7, 0, 27.0],
    standOutPos: [-3.35, 0, 27.0],
    rotationY: -Math.PI / 2,
  },
  {
    id: 'guest-chair-south',
    label: 'South Guest Chair',
    seatPos: [-6.5, 0, 28.8],
    standOutPos: [-6.5, 0, 30.15],
    rotationY: Math.PI,
  },
];

export interface GuestSharedMember {
  id: string;
  name: string;
  wish: string;
  chairId: string;
  sharedAt: number;
}
