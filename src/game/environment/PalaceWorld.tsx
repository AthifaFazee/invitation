import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  GrandIslamicArch,
  MinaretTower,
  MashrabiyaScreen,
  MarbleBalustrade,
  RoyalFlowerUrn,
} from './IslamicArches';
import { RoyalFountain } from './Fountain';
import { ArabianLantern, PathLanternPedestal, FloatingWishLanterns } from './Lanterns';
import {
  RoyalThroneChairs,
  FloralStageBackdrop,
  RoundBanquetTable,
  RoyalKahwahStation,
} from './MarriageHallDecor';
import { DiningBrideFriends, DiningBrideFamily } from './WeddingFriends';
import { RoyalWeddingCar, LuxuryEscortSUV, RoyalCruiserBike, ModernSportBike } from './Vehicles';
import { GrandEntranceStairs } from './GrandEntranceStairs';
import { WeddingPosterEasel } from './WeddingPosterEasel';
import { RoyalCoupleStage } from './RoyalCoupleStage';
import { STORY_CARDS } from '../../config/story';
import { GALLERY_PHOTOS, MEMORY_TOKENS } from '../../config/gallery';
import {
  getMarbleTexture,
  getMarbleNormalTexture,
  getMarbleRoughnessTexture,
  getEmeraldZellijTexture,
  getWaterNormalTexture,
  getLawnGrassTexture,
  getLawnGrassNormalTexture,
  getPavedCobblestoneTexture,
  getPavedCobblestoneNormalTexture,
  getRoyalCarpetTexture,
  getRoyalCarpetNormalTexture,
} from './ProceduralTextures';
import { livePlayerPosition } from '../characters/PlayerCharacter';
import { TimeOfDay, WishLanternItem, ActiveClue } from '../../types';
import { BRIDE_SIDE_PEOPLE, BrideSideGroup, EMPTY_GUEST_CHAIRS, EmptyGuestChair } from '../../config/brideSidePeople';
import { DirectionHandboard } from './DirectionHandboard';
import { MemoryGalleryBoard } from './MemoryGalleryBoard';
import { GalleryPhoto } from '../../types';

export interface InteractiveTarget {
  id: string;
  type:
    | 'story'
    | 'gallery'
    | 'token'
    | 'nikah_info'
    | 'portal'
    | 'stage_photo'
    | 'dua_blessing'
    | 'petal_shower'
    | 'kahwah'
    | 'friend_bride_dining'
    | 'family_bride_dining'
    | 'car_wedding'
    | 'bike_groom'
    | 'wedding_poster'
    | 'royal_couple_wishes'
    | 'couple_trivia'
    | 'stage_fireworks'
    | 'joota_shoes'
    | 'handboard'
    | 'empty_chair';
  title: string;
  actionText: string;
  position: [number, number, number];
  data?: any;
}

interface PalaceWorldProps {
  playerPosition: [number, number, number];
  onNearbyTargetChange: (target: InteractiveTarget | null) => void;
  collectedTokens: string[];
  readStories: string[];
  timeOfDay?: TimeOfDay;
  wishLanterns?: WishLanternItem[];
  jootaFound?: boolean;
  reducedMotion?: boolean;
  isCoupleAudienceUnlocked?: boolean;
  completedGamesCount?: number;
  activeClue?: ActiveClue | null;
  onSelectBrideSidePerson?: (memberId: string, group: BrideSideGroup) => void;
  onSelectHandboard?: () => void;
  onSitInChair?: (chair: EmptyGuestChair) => void;
  onSelectGalleryPhoto?: (photo: GalleryPhoto) => void;
}

export const PalaceWorld: React.FC<PalaceWorldProps> = ({
  playerPosition,
  onNearbyTargetChange,
  collectedTokens,
  readStories,
  timeOfDay = 'morning',
  wishLanterns = [],
  jootaFound = false,
  reducedMotion = false,
  isCoupleAudienceUnlocked = false,
  completedGamesCount = 0,
  activeClue,
  onSelectBrideSidePerson,
  onSelectHandboard,
  onSitInChair,
  onSelectGalleryPhoto,
}) => {
  const marbleTexture = useMemo(() => getMarbleTexture(), []);
  const marbleNormal = useMemo(() => getMarbleNormalTexture(), []);
  const marbleRoughness = useMemo(() => getMarbleRoughnessTexture(), []);
  const zellijTexture = useMemo(() => getEmeraldZellijTexture(), []);
  const waterNormal = useMemo(() => getWaterNormalTexture(), []);
  const grassTexture = useMemo(() => getLawnGrassTexture(), []);
  const grassNormal = useMemo(() => getLawnGrassNormalTexture(), []);
  const cobblestoneTexture = useMemo(() => getPavedCobblestoneTexture(), []);
  const cobblestoneNormal = useMemo(() => getPavedCobblestoneNormalTexture(), []);
  const carpetTexture = useMemo(() => getRoyalCarpetTexture(), []);
  const carpetNormal = useMemo(() => getRoyalCarpetNormalTexture(), []);

  // Falling rose petal simulation
  const petalParticlesRef = useRef<THREE.Points>(null);
  const [petalPositions, petalCount] = useMemo(() => {
    const count = 150;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = Math.random() * 8 + 0.5;
      pos[i * 3 + 2] = -24 + (Math.random() - 0.5) * 12;
    }
    return [pos, count];
  }, []);

  useFrame((state, delta) => {
    if (petalParticlesRef.current) {
      const positions = petalParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < petalCount; i++) {
        positions[i * 3 + 1] -= delta * 1.4;
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 1.5 + i) * delta * 0.4;
        if (positions[i * 3 + 1] < 0.2) {
          positions[i * 3 + 1] = 8.5;
        }
      }
      petalParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Collect all interactive points in the world
  const interactiveTargets: InteractiveTarget[] = useMemo(() => {
    const list: InteractiveTarget[] = [];

    // =========================================================================
    // ARRIVAL FORECOURT VEHICLES & WELCOMING FRIENDS (Outside Gate)
    // =========================================================================
    // Bride & Groom Wedding Welcome Poster on Easel Stand (Arrival Forecourt)
    list.push({
      id: 'target-welcome-poster-forecourt',
      type: 'wedding_poster',
      title: 'Bride & Groom Wedding Welcome Poster',
      actionText: 'Inspect Wedding Welcome Poster (Portrait & Flowers)',
      position: [-3.6, 1.4, 40.0],
    });

    // Royal Wedding Limousine (Rolls-Royce / Maybach)
    list.push({
      id: 'target-wedding-car',
      type: 'car_wedding',
      title: 'Royal Wedding Limousine (Rolls-Royce)',
      actionText: 'Examine Royal Wedding Car (Decorated with Roses)',
      position: [-7.2, 1.2, 41.0],
    });

    // Groom's Royal Cruiser Motorbike
    list.push({
      id: 'target-cruiser-bike',
      type: 'bike_groom',
      title: "Groom's Royal Cruiser Motorbike",
      actionText: "Inspect Groom's Royal Cruiser (650cc)",
      position: [-4.5, 1.0, 38.5],
    });

    // =========================================================================
    // STORIES IN MORNING GARDEN
    // =========================================================================
    STORY_CARDS.forEach((card) => {
      list.push({
        id: card.id,
        type: 'story',
        title: card.title,
        actionText: `Read ${card.title}`,
        position: card.position,
        data: card,
      });
    });

    // =========================================================================
    // MEMORY GALLERY
    // =========================================================================
    GALLERY_PHOTOS.forEach((photo) => {
      list.push({
        id: photo.id,
        type: 'gallery',
        title: photo.title,
        actionText: `Inspect ${photo.title}`,
        position: photo.position,
        data: photo,
      });
    });

    MEMORY_TOKENS.forEach((token) => {
      if (!collectedTokens.includes(token.id)) {
        list.push({
          id: token.id,
          type: 'token',
          title: token.name,
          actionText: `Collect ${token.name}`,
          position: token.position,
          data: token,
        });
      }
    });

    // =========================================================================
    // MARRIAGE HALL & CEREMONY STAGE
    // =========================================================================
    list.push({
      id: 'target-welcome-poster-hall',
      type: 'wedding_poster',
      title: 'Royal Wedding Welcome Poster',
      actionText: 'Inspect Wedding Welcome Poster (Portrait & Flowers)',
      position: [-4.5, 1.4, -17],
    });

    list.push({
      id: 'target-royal-couple',
      type: 'royal_couple_wishes',
      title: isCoupleAudienceUnlocked
        ? 'The Royal Couple — Bride & Groom'
        : 'The Royal Couple (Audience Locked)',
      actionText: isCoupleAudienceUnlocked
        ? 'Congratulate & Wish the Couple (Mubarak!)'
        : `🔒 Complete Wedding Games to Greet Couple (${completedGamesCount}/5)`,
      position: [0, 1.2, -29.2],
    });

    // Fun Couple Trivia & Shoe Game Podium on Stage
    list.push({
      id: 'target-couple-trivia',
      type: 'couple_trivia',
      title: 'The Royal Couple Quiz & Shoe Game',
      actionText: 'Play Couple Quiz & Shoe Game (Who is More Likely To...)',
      position: [2.6, 1.2, -28.2],
    });

    // Stage Cold-Pyro Fireworks Cannon on Stage
    list.push({
      id: 'target-stage-fireworks',
      type: 'stage_fireworks',
      title: 'Stage Cold-Pyro Fireworks Cannon',
      actionText: 'Launch Royal Fireworks Spectacular (Mubarak!)',
      position: [-2.6, 1.2, -28.2],
    });

    list.push({
      id: 'target-stage-photo',
      type: 'stage_photo',
      title: 'Royal Stage Keepsake Photo',
      actionText: 'Ascend Stage & Take Keepsake Portrait',
      position: [0, 1.2, -28.2],
    });

    list.push({
      id: 'target-dua',
      type: 'dua_blessing',
      title: 'Sacred Du’a Offering Desk',
      actionText: 'Offer a Sacred Du’a & Wedding Blessing',
      position: [-3.8, 1.2, -25],
    });

    list.push({
      id: 'target-petals',
      type: 'petal_shower',
      title: 'Celebratory Rose Petal Shower',
      actionText: 'Shower Rose Petals (Mubarak!)',
      position: [3.8, 1.2, -25],
    });

    list.push({
      id: 'kiosk-nikah',
      type: 'nikah_info',
      title: 'Sacred Nikah Ceremony Details',
      actionText: 'View Welcome Sign & Ceremony Details',
      position: [-4.5, 1.2, -17],
    });

    // =========================================================================
    // RECEPTION & BANQUET DINING
    // =========================================================================
    // Bride's Friends & Family Seated at Banquet Tables
    for (const person of BRIDE_SIDE_PEOPLE) {
      const isFriend = person.group === 'bride_friends';
      list.push({
        id: isFriend ? `target-dining-bride-${person.id}` : `target-dining-family-${person.id}`,
        type: isFriend ? 'friend_bride_dining' : 'family_bride_dining',
        title: person.name,
        actionText: `Talk with ${person.name}`,
        position: [person.charPos[0], 1.2, person.charPos[2]],
        data: { friendId: person.id },
      });
    }

    list.push({
      id: 'target-kahwah',
      type: 'kahwah',
      title: 'Royal Saffron Kahwah & Dates Cart',
      actionText: 'Savor Saffron Kahwah & Medjool Dates',
      position: [-10.8, 1.2, 23.5],
    });

    // Empty Guest Chairs at South-West Table (-6.5, 27) — Sit & Become a Member to Share
    for (const chair of EMPTY_GUEST_CHAIRS) {
      list.push({
        id: `target-${chair.id}`,
        type: 'empty_chair',
        title: chair.label,
        actionText: 'Sit in Chair & Share Your Wish',
        position: [chair.seatPos[0], 1.0, chair.seatPos[2]],
        data: chair,
      });
    }

    // Directional Handboards Showing Where to Go
    const handboards: Array<{ id: string; title: string; pos: [number, number, number] }> = [
      { id: 'target-handboard-forecourt', title: 'Arrival Wayfinder Handboard', pos: [3.8, 1.2, 41.8] },
      { id: 'target-handboard-courtyard', title: 'Courtyard Crossroads Handboard', pos: [3.2, 1.2, 8.2] },
      { id: 'target-handboard-pavilion', title: 'Banquet Pavilion Handboard', pos: [3.6, 1.2, 16.5] },
    ];
    for (const hb of handboards) {
      list.push({
        id: hb.id,
        type: 'handboard',
        title: hb.title,
        actionText: 'Read Wayfinder Handboard (Where to Go)',
        position: hb.pos,
      });
    }

    // Joota Chupai Hidden Wedding Shoes Treasure in Moonlight Garden NW Palm Corner
    list.push({
      id: 'target-joota-shoes',
      type: 'joota_shoes',
      title: jootaFound ? 'Claimed Joota Chupai Cushion' : 'Hidden Golden Jootis (Joota Chupai!)',
      actionText: jootaFound
        ? 'Revisit Joota Chupai Treasure Cushion'
        : "Uncover the Groom's Hidden Golden Jootis!",
      position: [-31.5, 1.0, -13.5],
    });

    return list;
  }, [collectedTokens, jootaFound, isCoupleAudienceUnlocked, completedGamesCount]);

  const nearestTargetRef = useRef<InteractiveTarget | null>(null);

  useFrame(() => {
    let closest: InteractiveTarget | null = null;
    const maxDistSq = 3.4 * 3.4;
    let bestDistSq = maxDistSq;

    // Use live 60fps frame-synced player position (zero React latency)
    const px = livePlayerPosition.x;
    const py = livePlayerPosition.y;
    const pz = livePlayerPosition.z;

    for (let i = 0; i < interactiveTargets.length; i++) {
      const target = interactiveTargets[i];
      const dx = px - target.position[0];
      const dy = py - target.position[1];
      const dz = pz - target.position[2];
      const distSq = dx * dx + dy * dy + dz * dz;

      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        closest = target;
      }
    }

    if (closest?.id !== nearestTargetRef.current?.id) {
      nearestTargetRef.current = closest;
      onNearbyTargetChange(closest);
    }
  });

  return (
    <group>
      {/* =========================================================================
          ENCLOSED PALACE ENVIRONMENT (Perimeter Walls & Estate Architecture)
      ========================================================================== */}
      {/* North Perimeter Wall */}
      <mesh position={[0, 4.5, -36.2]} castShadow receiveShadow>
        <boxGeometry args={[74, 9, 1.4]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.3} />
      </mesh>
      {/* West Perimeter Wall (Enclosing palace courtyard + outer arrival forecourt) */}
      <mesh position={[-36.2, 4.5, 8.5]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 9, 90]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.3} />
      </mesh>
      {/* East Perimeter Wall (Enclosing palace courtyard + outer arrival forecourt) */}
      <mesh position={[36.2, 4.5, 8.5]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 9, 90]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.3} />
      </mesh>

      {/* South Entrance Facade Wall (Enclosed with Grand Gate in Center) */}
      <mesh position={[-20.5, 4.5, 32]} castShadow receiveShadow>
        <boxGeometry args={[33, 9, 1.4]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.3} />
      </mesh>
      <mesh position={[20.5, 4.5, 32]} castShadow receiveShadow>
        <boxGeometry args={[33, 9, 1.4]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.3} />
      </mesh>

      {/* Outer Arrival Forecourt Back Wall (South Boundary at z=53.5) */}
      <mesh position={[0, 4.5, 53.5]} castShadow receiveShadow>
        <boxGeometry args={[74, 9, 1.4]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.3} />
      </mesh>
      <mesh position={[0, 9.1, 53.5]}>
        <boxGeometry args={[74.4, 0.4, 1.8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Wall Gold Cornice Trims */}
      <mesh position={[0, 9.1, -36.2]}>
        <boxGeometry args={[74.4, 0.4, 1.8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh position={[-36.2, 9.1, 8.5]}>
        <boxGeometry args={[1.8, 0.4, 90.4]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh position={[36.2, 9.1, 8.5]}>
        <boxGeometry args={[1.8, 0.4, 90.4]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* =========================================================================
          OUTER ARRIVAL FORECOURT & DRIVEWAY (z: 32.0 to 53.0)
      ========================================================================== */}
      {/* Paved Luxury Driveway Ground (Granite / Dark Paver Road) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 42.5]} receiveShadow>
        <planeGeometry args={[74, 21]} />
        <meshStandardMaterial
          map={cobblestoneTexture}
          normalMap={cobblestoneNormal}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          roughness={0.78}
          metalness={0.12}
        />
      </mesh>

      {/* Driveway Curbs & Gold Trim */}
      <mesh position={[-18, 0.05, 42.5]}>
        <boxGeometry args={[0.3, 0.1, 21]} />
        <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[18, 0.05, 42.5]}>
        <boxGeometry args={[0.3, 0.1, 21]} />
        <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* VIP Vehicle Parking Bay Lines (Crisp Gold / White Inlay) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-7.2, 0.005, 41.0]}>
        <planeGeometry args={[3.2, 5.8]} />
        <meshStandardMaterial color="#2d3238" roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.5, 0.005, 41.5]}>
        <planeGeometry args={[3.2, 5.8]} />
        <meshStandardMaterial color="#2d3238" roughness={0.8} />
      </mesh>

      {/* =========================================================================
          GRAND RED CARPET WITH STEPS (Ascending & Stepping Mechanics)
      ========================================================================== */}
      <GrandEntranceStairs marbleTexture={marbleTexture} />

      {/* =========================================================================
          LUXURY WEDDING CARS & BIKES (Parked in Forecourt)
      ========================================================================== */}
      {/* 1. Royal Wedding Limousine (Rolls-Royce / Maybach with Fresh Roses & Ribbons) */}
      <RoyalWeddingCar
        position={[-7.2, 0, 41.0]}
        rotation={[0, 0.28, 0]}
        isNearby={nearestTargetRef.current?.id === 'target-wedding-car'}
      />

      {/* 2. Modern VIP Escort SUV */}
      <LuxuryEscortSUV
        position={[7.5, 0, 41.5]}
        rotation={[0, -0.25, 0]}
      />

      {/* 3. Groom's Royal Cruiser Motorbike (Classic 650cc) */}
      <RoyalCruiserBike
        position={[-4.5, 0, 38.5]}
        rotation={[0, 0.18, 0]}
        isNearby={nearestTargetRef.current?.id === 'target-cruiser-bike'}
      />

      {/* 4. Modern Sport Cafe-Racer Motorbike */}
      <ModernSportBike
        position={[4.5, 0, 38.5]}
        rotation={[0, -0.18, 0]}
      />

      {/* Bride & Groom Wedding Welcome Poster on Floral Easel Stand (Arrival Forecourt) */}
      <WeddingPosterEasel
        position={[-3.6, 0, 40.0]}
        rotation={[0, 0.24, 0]}
        isNearby={nearestTargetRef.current?.id === 'target-welcome-poster-forecourt'}
      />

      {/* Driveway Palm Trees & Entrance Flower Urns */}
      <PalmTree position={[-14, 0, 43.5]} />
      <PalmTree position={[14, 0, 43.5]} />
      <RoyalFlowerUrn position={[-4.5, 0, 37.8]} />
      <RoyalFlowerUrn position={[4.5, 0, 37.8]} />

      {/* =========================================================================
          GRAND ROYAL ENTRANCE GATE (Level Ground y=0)
      ========================================================================== */}
      {/* Grand Entrance Arch Portal at Gate (z = 32, level at y = 0) */}
      <GrandIslamicArch position={[0, 0, 32]} width={7.6} height={8.2} />

      {/* Open Carved Gold Gate Doors (Level at y = 0) */}
      <group position={[-3.6, 0, 32]} rotation={[0, -0.9, 0]}>
        <mesh position={[1.6, 3.5, 0]} castShadow>
          <boxGeometry args={[3.2, 7.0, 0.12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
      </group>
      <group position={[3.6, 0, 32]} rotation={[0, 0.9, 0]}>
        <mesh position={[-1.6, 3.5, 0]} castShadow>
          <boxGeometry args={[3.2, 7.0, 0.12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
      </group>

      {/* Entrance Welcoming Flower Urns outside gate */}
      <RoyalFlowerUrn position={[-4.5, 0, 34.5]} />
      <RoyalFlowerUrn position={[4.5, 0, 34.5]} />

      {/* =========================================================================
          1. PALACE COURTYARD (Center: 0, 0, 0)
      ========================================================================== */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 76]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.38, 0.38)}
          roughnessMap={marbleRoughness}
          roughness={0.16}
          metalness={0.06}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <ringGeometry args={[4.8, 12, 24]} />
        <meshStandardMaterial map={zellijTexture} roughness={0.25} metalness={0.15} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[11.8, 12.2, 32]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>

      <RoyalFountain position={[0, 0, 0]} />

      <MinaretTower position={[-16, 0, -16]} />
      <MinaretTower position={[16, 0, -16]} />
      <MinaretTower position={[-16, 0, 16]} />
      <MinaretTower position={[16, 0, 16]} />

      <RoyalFlowerUrn position={[-8, 0, -8]} />
      <RoyalFlowerUrn position={[8, 0, -8]} />
      <RoyalFlowerUrn position={[-8, 0, 8]} />
      <RoyalFlowerUrn position={[8, 0, 8]} />

      <MarbleBalustrade position={[-14, 0, -8]} rotation={[0, Math.PI / 2, 0]} length={10} />
      <MarbleBalustrade position={[-14, 0, 8]} rotation={[0, Math.PI / 2, 0]} length={10} />
      <MarbleBalustrade position={[14, 0, -8]} rotation={[0, Math.PI / 2, 0]} length={10} />
      <MarbleBalustrade position={[14, 0, 8]} rotation={[0, Math.PI / 2, 0]} length={10} />

      {[-10, -5, 5, 10].map((x, i) => (
        <React.Fragment key={`lantern-path-${i}`}>
          <PathLanternPedestal position={[x, 0, -6]} timeOfDay={timeOfDay} />
          <PathLanternPedestal position={[x, 0, 6]} timeOfDay={timeOfDay} />
        </React.Fragment>
      ))}

      {/* =========================================================================
          2. SUNLIT MORNING GARDEN (West Wing: -24, 0, 0)
      ========================================================================== */}
      <GrandIslamicArch position={[-14, 0, 0]} rotation={[0, Math.PI / 2, 0]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.02, 0]} receiveShadow>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial
          map={grassTexture}
          normalMap={grassNormal}
          normalScale={new THREE.Vector2(0.65, 0.65)}
          roughness={0.82}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.05, 0]}>
        <planeGeometry args={[6, 20]} />
        <meshStandardMaterial
          color="#14a38f"
          normalMap={waterNormal}
          normalScale={new THREE.Vector2(0.45, 0.45)}
          roughness={0.05}
          metalness={0.45}
          transparent
          opacity={0.88}
        />
      </mesh>

      <mesh position={[-25, 0.1, 0]}>
        <boxGeometry args={[6.2, 0.1, 20.2]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.18} />
      </mesh>

      {[-20, -30].map((x, idx) => (
        <React.Fragment key={`trees-${idx}`}>
          <PalmTree position={[x, 0, 10]} />
          <PalmTree position={[x, 0, -10]} />
          <CypressTree position={[x + 4, 0, 6]} />
          <CypressTree position={[x + 4, 0, -6]} />
        </React.Fragment>
      ))}

      {STORY_CARDS.map((card) => {
        const isRead = readStories.includes(card.id);
        const isNearby = nearestTargetRef.current?.id === card.id;

        return (
          <group key={card.id} position={card.position}>
            <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.42, 0.52, 1.0, 12]} />
              <meshStandardMaterial map={marbleTexture} roughness={0.25} />
            </mesh>
            <mesh position={[0, 1.02, 0]}>
              <cylinderGeometry args={[0.48, 0.48, 0.08, 12]} />
              <meshStandardMaterial
                color={isNearby ? '#fff7cc' : '#ffd055'}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
            <mesh position={[0, 1.25, 0]} rotation={[0.4, 0, 0]} castShadow>
              <boxGeometry args={[0.5, 0.06, 0.4]} />
              <meshStandardMaterial
                color={isRead ? '#0e5f4f' : '#fcfaf5'}
                emissive="#f5ce62"
                emissiveIntensity={isNearby ? 0.7 : 0.25}
                metalness={0.3}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, 1.7, 0]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color={isNearby ? '#fff2b3' : '#ffd055'}
                emissive="#ffd055"
                emissiveIntensity={isNearby ? 1.5 : 0.9}
              />
            </mesh>
            {isNearby && (
              <pointLight
                position={[0, 1.5, 0]}
                distance={3.5}
                intensity={1.6}
                color="#ffd768"
              />
            )}
          </group>
        );
      })}

      {/* =========================================================================
          3. MEMORY GALLERY (East Wing: 24, 0, 0)
      ========================================================================== */}
      <GrandIslamicArch position={[14, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[25, 0.02, 0]} receiveShadow>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.08} />
      </mesh>

      <mesh position={[35, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 8, 28]} />
        <meshStandardMaterial color="#f9f6ef" roughness={0.3} />
      </mesh>

      <MashrabiyaScreen position={[34, 0, -8]} rotation={[0, -Math.PI / 2, 0]} />
      <MashrabiyaScreen position={[34, 0, 8]} rotation={[0, -Math.PI / 2, 0]} />

      {GALLERY_PHOTOS.map((photo) => {
        const isNearby = nearestTargetRef.current?.id === photo.id;
        return (
          <MemoryGalleryBoard
            key={photo.id}
            photo={photo}
            isNearby={isNearby}
            onSelect={onSelectGalleryPhoto}
          />
        );
      })}

      {MEMORY_TOKENS.map((token) => {
        if (collectedTokens.includes(token.id)) return null;
        const isNearby = nearestTargetRef.current?.id === token.id;

        return (
          <CollectibleToken
            key={token.id}
            position={token.position}
            isNearby={isNearby}
          />
        );
      })}

      {/* =========================================================================
          4. GRAND MARRIAGE HALL & CEREMONY STAGE (North Sanctuary: 0, 0, -26)
      ========================================================================== */}
      <GrandIslamicArch position={[0, 0, -14]} width={8} height={8.5} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -26]} receiveShadow>
        <planeGeometry args={[26, 24]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.4, 0.4)}
          roughnessMap={marbleRoughness}
          roughness={0.16}
          metalness={0.08}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, -22]} receiveShadow>
        <planeGeometry args={[4.2, 16]} />
        <meshStandardMaterial color="#0c6351" roughness={0.65} />
      </mesh>
      <mesh position={[-2.15, 0.05, -22]}>
        <boxGeometry args={[0.1, 0.02, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} />
      </mesh>
      <mesh position={[2.15, 0.05, -22]}>
        <boxGeometry args={[0.1, 0.02, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} />
      </mesh>

      {/* Bride & Groom Wedding Welcome Poster on Floral Easel Stand (Marriage Hall Foyer) */}
      <WeddingPosterEasel
        position={[-4.5, 0, -17]}
        rotation={[0, -0.22, 0]}
        isNearby={nearestTargetRef.current?.id === 'target-welcome-poster-hall'}
      />

      {/* Royal Stage Raised Dais Platform (Elevated at y=0.8) */}
      <mesh position={[0, 0.4, -30]} castShadow receiveShadow>
        <boxGeometry args={[14, 0.8, 8]} />
        <meshStandardMaterial map={zellijTexture} roughness={0.25} />
      </mesh>

      {/* 4-Step Grand Stepped Red Carpet onto the Royal Throne Dais */}
      {[0, 1, 2, 3].map((stepIdx) => {
        const stepNum = stepIdx + 1;
        const stepH = stepNum * 0.2;
        const stepY = stepH / 2;
        const stepZ = -25.3 - stepIdx * 0.38;

        return (
          <group key={`stage-step-${stepIdx}`}>
            {/* Marble Base */}
            <mesh position={[0, stepY, stepZ]} castShadow receiveShadow>
              <boxGeometry args={[6.6, stepH, 0.38]} />
              <meshStandardMaterial color="#faf8f5" roughness={0.25} />
            </mesh>
            {/* Gold Step Nosing */}
            <mesh position={[0, stepH, stepZ + 0.19]}>
              <boxGeometry args={[6.64, 0.03, 0.03]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
            </mesh>
            {/* Red Carpet Tread */}
            <mesh position={[0, stepH + 0.005, stepZ]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[4.4, 0.38]} />
              <meshStandardMaterial
                map={carpetTexture}
                normalMap={carpetNormal}
                normalScale={new THREE.Vector2(0.5, 0.5)}
                roughness={0.65}
              />
            </mesh>
            {/* Red Carpet Gold Bullion Edging */}
            <mesh position={[-2.2, stepH + 0.01, stepZ]}>
              <boxGeometry args={[0.06, 0.01, 0.38]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} />
            </mesh>
            <mesh position={[2.2, stepH + 0.01, stepZ]}>
              <boxGeometry args={[0.06, 0.01, 0.38]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} />
            </mesh>
          </group>
        );
      })}

      {/* Decorative Stage Step Moroccan Lanterns */}
      {[-3.0, -1.8, 1.8, 3.0].map((lx, li) => (
        <group key={`step-lantern-${li}`} position={[lx, 0.85, -26.5]}>
          <ArabianLantern position={[0, 0, 0]} scale={0.6} lightIntensity={0.6} timeOfDay={timeOfDay} />
        </group>
      ))}

      <FloralStageBackdrop position={[0, 0.8, -33.8]} />
      <RoyalThroneChairs position={[0, 0.8, -30.5]} />

      {/* Royal Bride & Groom seated majestically on the Stage Thrones */}
      <RoyalCoupleStage
        position={[0, 0.8, -30.5]}
        isNearby={nearestTargetRef.current?.id === 'target-royal-couple'}
        isUnlocked={isCoupleAudienceUnlocked}
      />

      {/* =========================================================================
          STAGE FUN INTERACTIVE PROPS (FIREWORKS CANNON & COUPLE TRIVIA)
      ========================================================================== */}
      {/* 1. Stage Cold-Pyro Fireworks Cannon Launcher (x = -2.6) */}
      <group position={[-2.6, 0.8, -28.2]}>
        {/* Floor Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.5, 0.65, 20]} />
          <meshStandardMaterial
            color={nearestTargetRef.current?.id === 'target-stage-fireworks' ? '#fff7cc' : '#ffd055'}
            metalness={0.92}
            roughness={0.2}
            emissive="#ffd055"
            emissiveIntensity={nearestTargetRef.current?.id === 'target-stage-fireworks' ? 0.9 : 0.3}
          />
        </mesh>
        {/* Brass Pedestal */}
        <mesh position={[0, 0.32, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.28, 0.64, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* Cannon Fluted Nozzle */}
        <mesh position={[0, 0.68, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.22, 0.22, 12]} />
          <meshStandardMaterial color="#dfb15b" metalness={0.96} roughness={0.15} />
        </mesh>
        {/* Glowing Cold-Pyro Core */}
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color="#fffbe6" emissive="#ffd055" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* 2. Stage Couple Trivia & Shoe Game Podium (x = 2.6) */}
      <group position={[2.6, 0.8, -28.2]}>
        {/* Floor Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.5, 0.65, 20]} />
          <meshStandardMaterial
            color={nearestTargetRef.current?.id === 'target-couple-trivia' ? '#fff7cc' : '#ffd055'}
            metalness={0.92}
            roughness={0.2}
            emissive="#ffd055"
            emissiveIntensity={nearestTargetRef.current?.id === 'target-couple-trivia' ? 0.9 : 0.3}
          />
        </mesh>
        {/* Ivory & Gold Pedestal */}
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.32, 0.7, 12]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.3} />
        </mesh>
        {/* Gold Rim Platter */}
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.06, 16]} />
          <meshStandardMaterial color="#ffd055" metalness={0.94} />
        </mesh>
        {/* Velvet Cushion */}
        <mesh position={[0, 0.77, 0]}>
          <boxGeometry args={[0.42, 0.06, 0.42]} />
          <meshStandardMaterial color="#0c5a4a" roughness={0.5} />
        </mesh>
        {/* Groom's Mini Gold Mojari */}
        <mesh position={[-0.1, 0.82, 0]} rotation={[0, 0.2, 0]}>
          <boxGeometry args={[0.08, 0.04, 0.16]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} />
        </mesh>
        {/* Bride's Mini Crimson Shoe */}
        <mesh position={[0.1, 0.82, 0]} rotation={[0, -0.2, 0]}>
          <boxGeometry args={[0.08, 0.04, 0.16]} />
          <meshStandardMaterial color="#8b1020" roughness={0.4} />
        </mesh>
      </group>

      <group position={[0, 0.85, -28.5]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.85, 24]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'target-stage-photo'
                ? '#fff7cc'
                : '#ffd055'
            }
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>
        {nearestTargetRef.current?.id === 'target-stage-photo' && (
          <pointLight
            position={[0, 1.2, 0]}
            distance={4}
            intensity={2.0}
            color="#ffd768"
          />
        )}
      </group>

      <group position={[-3.8, 0, -25]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.52, 1.1, 10]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 10]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        <mesh position={[0, 1.3, 0]} rotation={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.46, 0.06, 0.36]} />
          <meshStandardMaterial color="#0e5f4f" roughness={0.3} />
        </mesh>
        <pointLight
          position={[0, 1.6, 0]}
          distance={4.5}
          intensity={
            nearestTargetRef.current?.id === 'target-dua' ? 2.0 : 0.9
          }
          color="#ffd768"
        />
      </group>

      <group position={[3.8, 0, -25]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.52, 1.1, 10]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 10]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        <mesh position={[0, 1.3, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.24, 0.22, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
        <pointLight
          position={[0, 1.6, 0]}
          distance={4.5}
          intensity={
            nearestTargetRef.current?.id === 'target-petals' ? 2.0 : 0.9
          }
          color="#ffd768"
        />
      </group>

      <points ref={petalParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={petalCount}
            array={petalPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.18}
          color="#e63946"
          transparent
          opacity={0.85}
        />
      </points>

      <Chandelier position={[0, 9, -24]} />

      {/* =========================================================================
          5. ROYAL RECEPTION & BANQUET DINING (South Pavilion: 0, 0, 24)
      ========================================================================== */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 24]} receiveShadow>
        <planeGeometry args={[26, 16]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.4, 0.4)}
          roughnessMap={marbleRoughness}
          roughness={0.18}
          metalness={0.08}
        />
      </mesh>

      <RoundBanquetTable position={[-6.5, 0, 20]} />
      <RoundBanquetTable position={[6.5, 0, 20]} />
      <RoundBanquetTable position={[-6.5, 0, 27]} />
      <RoundBanquetTable position={[6.5, 0, 27]} />

      {/* Bride's Friends seated around Banquet Table (-6.5, 20) */}
      <DiningBrideFriends
        isNearby={Boolean(nearestTargetRef.current?.id?.startsWith('target-dining-bride-'))}
        activeMemberId={nearestTargetRef.current?.data?.friendId}
        onSelectMember={onSelectBrideSidePerson}
      />

      {/* Bride's Family seated around Banquet Tables (6.5, 20 & 6.5, 27) */}
      <DiningBrideFamily
        isNearby={Boolean(nearestTargetRef.current?.id?.startsWith('target-dining-family-'))}
        activeMemberId={nearestTargetRef.current?.data?.friendId}
        onSelectMember={onSelectBrideSidePerson}
      />

      <RoyalKahwahStation position={[-10.8, 0, 23.5]} />

      {/* Empty Guest Chairs Highlight Rings (South-West Banquet Table -6.5, 27) */}
      {EMPTY_GUEST_CHAIRS.map((chair) => {
        const isChairNearby = nearestTargetRef.current?.id === `target-${chair.id}`;
        return (
          <group
            key={chair.id}
            position={chair.seatPos}
            onClick={(e) => {
              if (e.delta > 5 || !onSitInChair) return;
              e.stopPropagation();
              onSitInChair(chair);
            }}
            onPointerOver={(e) => {
              if (!onSitInChair) return;
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
              <ringGeometry args={[0.36, 0.48, 20]} />
              <meshStandardMaterial
                color={isChairNearby ? '#fff7cc' : '#34d399'}
                emissive={isChairNearby ? '#ffd055' : '#10b981'}
                emissiveIntensity={isChairNearby ? 1.1 : 0.45}
                metalness={0.8}
              />
            </mesh>
            {/* Invisible tap hitbox covering the empty chair for easy tapping */}
            <mesh position={[0, 0.65, 0]} visible={false}>
              <cylinderGeometry args={[0.45, 0.45, 1.2, 8]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
          </group>
        );
      })}

      {/* 3D Carved Directional Handboards Showing Where to Go */}
      <DirectionHandboard
        position={[3.8, 0, 41.8]}
        isNearby={nearestTargetRef.current?.id === 'target-handboard-forecourt'}
        onSelect={onSelectHandboard}
        arrows={[
          { label: 'Palace Gate & Hall', direction: 'forward', yOffset: 2.15 },
          { label: 'Welcome Poster', direction: 'left', yOffset: 1.7 },
        ]}
      />

      <DirectionHandboard
        position={[3.2, 0, 8.2]}
        isNearby={nearestTargetRef.current?.id === 'target-handboard-courtyard'}
        onSelect={onSelectHandboard}
        arrows={[
          { label: 'Nikah Stage & Dua', direction: 'forward', yOffset: 2.25 },
          { label: 'Moonlight Garden', direction: 'left', yOffset: 1.82 },
          { label: 'Memory Gallery', direction: 'right', yOffset: 1.4 },
          { label: 'Friends & Family', direction: 'back', yOffset: 0.98 },
        ]}
      />

      <DirectionHandboard
        position={[3.6, 0, 16.5]}
        isNearby={nearestTargetRef.current?.id === 'target-handboard-pavilion'}
        onSelect={onSelectHandboard}
        arrows={[
          { label: 'Friends & Share Seat', direction: 'left', yOffset: 2.15 },
          { label: "Bride's Family", direction: 'right', yOffset: 1.72 },
          { label: 'Nikah Stage', direction: 'forward', yOffset: 1.3 },
        ]}
      />

      {/* =========================================================================
          6. JOOTA CHUPAI HIDDEN SHOES IN MOONLIGHT GARDEN & FLOATING WISH LANTERNS
      ========================================================================== */}
      <HiddenJootiShoes
        position={[-31.5, 0, -13.5]}
        isNearby={nearestTargetRef.current?.id === 'target-joota-shoes'}
        claimed={jootaFound}
      />

      <FloatingWishLanterns
        wishLanterns={wishLanterns}
        timeOfDay={timeOfDay}
        reducedMotion={reducedMotion}
      />

      {/* 3D Waypoint Pillar & Glowing Beacon for Active Objective */}
      <ObjectiveWaypointBeacon activeClue={activeClue} />
    </group>
  );
};



const HiddenJootiShoes: React.FC<{
  position: [number, number, number];
  isNearby: boolean;
  claimed: boolean;
}> = ({ position, isNearby, claimed }) => {
  const haloRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (haloRef.current) {
      const t = state.clock.getElapsedTime();
      haloRef.current.rotation.y = t * 1.4;
      haloRef.current.position.y = 0.85 + Math.sin(t * 2.5) * 0.08;
    }
  });

  return (
    <group position={position}>
      {/* Velvet Gold-Bordered Floor Cushion */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.48, 0.32, 14]} />
        <meshStandardMaterial color="#0b5544" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.33, 0]}>
        <torusGeometry args={[0.41, 0.025, 8, 24]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Royal Embroidered Golden Jooti Pair (hidden here until found/claimed) */}
      {!claimed && (
        <group position={[0, 0.36, 0]}>
          {/* Left Jooti Slipper */}
          <group position={[-0.12, 0, 0]} rotation={[0, 0.25, 0]}>
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[0.11, 0.08, 0.26]} />
              <meshStandardMaterial color="#ffd055" metalness={0.85} roughness={0.22} />
            </mesh>
            {/* Iconic Curled Royal Toe */}
            <mesh position={[0, 0.055, 0.14]} rotation={[0.4, 0, 0]}>
              <coneGeometry args={[0.045, 0.12, 8]} />
              <meshStandardMaterial color="#fff2b3" metalness={0.95} roughness={0.15} />
            </mesh>
          </group>

          {/* Right Jooti Slipper */}
          <group position={[0.12, 0, 0.02]} rotation={[0, -0.25, 0]}>
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[0.11, 0.08, 0.26]} />
              <meshStandardMaterial color="#ffd055" metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.055, 0.14]} rotation={[0.4, 0, 0]}>
              <coneGeometry args={[0.045, 0.12, 8]} />
              <meshStandardMaterial color="#fff2b3" metalness={0.95} roughness={0.15} />
            </mesh>
          </group>
        </group>
      )}

      {/* Subtle Floating Golden Beacon Ring */}
      <group ref={haloRef} position={[0, 0.85, 0]}>
        <mesh>
          <torusGeometry args={[0.26, 0.022, 8, 20]} />
          <meshStandardMaterial
            color={claimed ? '#34d399' : '#ffd055'}
            emissive={claimed ? '#10b981' : '#ffd055'}
            emissiveIntensity={isNearby ? 1.4 : 0.75}
            metalness={0.9}
          />
        </mesh>
      </group>

      {isNearby && (
        <pointLight
          position={[0, 1.1, 0]}
          distance={4.0}
          intensity={1.8}
          color={claimed ? '#34d399' : '#ffd768'}
        />
      )}
    </group>
  );
};



// Sub-components
const CollectibleToken: React.FC<{
  position: [number, number, number];
  isNearby: boolean;
}> = ({ position, isNearby }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 1.6;
      meshRef.current.position.y = position[1] + Math.sin(t * 3) * 0.12;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Circular Golden Cameo Filigree Frame */}
      <mesh>
        <torusGeometry args={[0.3, 0.045, 10, 28]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.95}
          roughness={0.14}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 0.9 : 0.4}
        />
      </mesh>
      {/* Inner Gold Cameo Medallion Disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.05, 24]} />
        <meshStandardMaterial
          color={isNearby ? '#ffe999' : '#dfb15b'}
          metalness={0.92}
          roughness={0.18}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 0.65 : 0.25}
        />
      </mesh>
      {/* Four Pearl Accent Beads Around Frame */}
      {[
        [0, 0.3, 0],
        [0, -0.3, 0],
        [0.3, 0, 0],
        [-0.3, 0, 0],
      ].map(([bx, by, bz], bi) => (
        <mesh key={`pearl-${bi}`} position={[bx, by, bz]}>
          <sphereGeometry args={[0.042, 8, 8]} />
          <meshStandardMaterial color="#fffdf5" roughness={0.12} metalness={0.3} />
        </mesh>
      ))}
      {/* Glowing Emerald Jewel Cabochon Centerpiece */}
      <mesh>
        <sphereGeometry args={[0.13, 14, 14]} />
        <meshStandardMaterial
          color="#1ecbb2"
          emissive="#23dfc3"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>
      {isNearby && (
        <pointLight
          distance={3.5}
          intensity={1.6}
          color="#ffd768"
        />
      )}
    </group>
  );
};



const CypressTree: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 1.2, 8]} />
        <meshStandardMaterial color="#422f1f" roughness={0.85} />
      </mesh>
      {/* Tiered tapered evergreen foliage */}
      <mesh position={[0, 4.2, 0]} castShadow>
        <coneGeometry args={[0.65, 3.8, 12]} />
        <meshStandardMaterial color="#0e3d2f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 3.0, 0]} castShadow>
        <coneGeometry args={[0.85, 3.6, 12]} />
        <meshStandardMaterial color="#114a3a" roughness={0.72} />
      </mesh>
      <mesh position={[0, 1.8, 0]} castShadow>
        <coneGeometry args={[0.95, 2.8, 12]} />
        <meshStandardMaterial color="#145946" roughness={0.75} />
      </mesh>
    </group>
  );
};



const PalmTree: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Organic Curved Trunk with segmented bark rings */}
      <mesh position={[0, 3.1, 0]} rotation={[0.07, 0, 0.05]} castShadow>
        <cylinderGeometry args={[0.22, 0.38, 6.2, 10]} />
        <meshStandardMaterial color="#543d2b" roughness={0.8} />
      </mesh>
      {/* Trunk Ring Ridges */}
      {[1.2, 2.0, 2.8, 3.6, 4.4, 5.2].map((ry, ri) => (
        <mesh key={`ring-${ri}`} position={[0, ry, 0]}>
          <torusGeometry args={[0.3 - ri * 0.015, 0.035, 6, 12]} />
          <meshStandardMaterial color="#423021" roughness={0.85} />
        </mesh>
      ))}

      {/* Ripe Golden Date / Coconut Cluster */}
      {[0, 1.2, 2.4, 3.6, 4.8].map((ca, ci) => (
        <mesh
          key={`coco-${ci}`}
          position={[Math.cos(ca) * 0.25, 5.85, Math.sin(ca) * 0.25]}
        >
          <sphereGeometry args={[0.13, 8, 8]} />
          <meshStandardMaterial color="#8a5a2b" roughness={0.6} />
        </mesh>
      ))}

      {/* Lush Cascading Palm Fronds (10 curving fronds) */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const angle = (i * Math.PI * 2) / 10;
        const droop = i % 2 === 0 ? 0.68 : 0.82;
        return (
          <group
            key={`frond-grp-${i}`}
            position={[0, 6.0, 0]}
            rotation={[0, angle, 0]}
          >
            <mesh position={[0, -0.4, 1.4]} rotation={[droop, 0, 0]} castShadow>
              <boxGeometry args={[0.42, 0.03, 2.9]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#18785e' : '#14634e'} roughness={0.55} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};



const Chandelier: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[2.5, 0.12, 12, 32]} />
        <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.14} />
      </mesh>
      <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.5, 0.09, 12, 24]} />
        <meshStandardMaterial color="#ffe184" metalness={0.95} roughness={0.14} />
      </mesh>
      <mesh position={[0, -1.4, 0]}>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.04}
          metalness={0.92}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight distance={16} intensity={2.0} color="#fff1cc" />
    </group>
  );
};

const ObjectiveWaypointBeacon: React.FC<{ activeClue?: ActiveClue | null }> = ({ activeClue }) => {
  const ringRef = useRef<THREE.Mesh>(null);
  const gemRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      const s = 1 + Math.sin(t * 3.5) * 0.16;
      ringRef.current.scale.set(s, s, s);
    }
    if (gemRef.current && activeClue) {
      gemRef.current.rotation.y = t * 1.8;
      gemRef.current.position.y = 1.9 + Math.sin(t * 2.5) * 0.15;
    }
    if (beamRef.current) {
      (beamRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.22 + Math.sin(t * 2) * 0.08;
    }
  });

  if (!activeClue) return null;

  return (
    <group position={activeClue.coords}>
      {/* Expanding / Pulsing Ground Wave Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0.85, 1.2, 32]} />
        <meshBasicMaterial
          color="#ffd055"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Vertical Light Beacon Column */}
      <mesh ref={beamRef} position={[0, 6.5, 0]}>
        <cylinderGeometry args={[0.25, 0.8, 13, 16, 1, true]} />
        <meshBasicMaterial
          color="#ffe28a"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Floating 3D Golden Marker Jewel */}
      <group ref={gemRef} position={[0, 1.9, 0]}>
        <mesh>
          <octahedronGeometry args={[0.32]} />
          <meshStandardMaterial
            color="#ffd055"
            metalness={0.95}
            roughness={0.12}
            emissive="#ffd055"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[0.42, 0.48, 16]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Beacon Light Glow */}
      <pointLight distance={9} intensity={2.2} color="#ffd266" />
    </group>
  );
};



