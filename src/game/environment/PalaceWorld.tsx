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
import { ArabianLantern, PathLanternPedestal } from './Lanterns';
import {
  RoyalThroneChairs,
  FloralStageBackdrop,
  RoundBanquetTable,
  RoyalKahwahStation,
} from './MarriageHallDecor';
import { BridesFriendNPC, GroomsFriendNPC } from './WeddingFriends';
import { RoyalWeddingCar, LuxuryEscortSUV, RoyalCruiserBike, ModernSportBike } from './Vehicles';
import { GrandEntranceStairs } from './GrandEntranceStairs';
import { WeddingPosterEasel } from './WeddingPosterEasel';
import { STORY_CARDS } from '../../config/story';
import { GALLERY_PHOTOS, MEMORY_TOKENS } from '../../config/gallery';
import { getMarbleTexture, getEmeraldZellijTexture, getWaterNormalTexture } from './ProceduralTextures';

export interface InteractiveTarget {
  id: string;
  type:
    | 'story'
    | 'gallery'
    | 'token'
    | 'nikah_info'
    | 'rsvp'
    | 'portal'
    | 'stage_photo'
    | 'dua_blessing'
    | 'banquet_menu'
    | 'petal_shower'
    | 'kahwah'
    | 'friend_bride'
    | 'friend_groom'
    | 'car_wedding'
    | 'bike_groom'
    | 'wedding_poster';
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
}

export const PalaceWorld: React.FC<PalaceWorldProps> = ({
  playerPosition,
  onNearbyTargetChange,
  collectedTokens,
  readStories,
}) => {
  const marbleTexture = useMemo(() => getMarbleTexture(), []);
  const zellijTexture = useMemo(() => getEmeraldZellijTexture(), []);
  const waterNormal = useMemo(() => getWaterNormalTexture(), []);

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

    // Bride's Friend on Left of Gate (Elevated on terrace)
    list.push({
      id: 'target-bride-friend',
      type: 'friend_bride',
      title: "Bride's Best Friend (Zainab)",
      actionText: "Greet Bride's Friend (Zainab)",
      position: [-2.8, 2.0, 32.5],
    });

    // Groom's Friend on Right of Gate (Elevated on terrace)
    list.push({
      id: 'target-groom-friend',
      type: 'friend_groom',
      title: "Groom's Best Friend (Farhan)",
      actionText: "Greet Groom's Friend (Farhan)",
      position: [2.8, 2.0, 32.5],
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
      id: 'target-stage-photo',
      type: 'stage_photo',
      title: 'Royal Stage Keepsake Photo',
      actionText: 'Ascend Stage & Take Keepsake Portrait',
      position: [0, 1.2, -28.5],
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
    list.push({
      id: 'target-menu',
      type: 'banquet_menu',
      title: 'Royal Wedding Dining Feast',
      actionText: 'Inspect Royal Banquet Menu',
      position: [0, 1.2, 21],
    });

    list.push({
      id: 'target-kahwah',
      type: 'kahwah',
      title: 'Royal Saffron Kahwah & Dates Cart',
      actionText: 'Savor Saffron Kahwah & Medjool Dates',
      position: [-7.5, 1.2, 21],
    });

    list.push({
      id: 'kiosk-rsvp',
      type: 'rsvp',
      title: 'Royal RSVP Desk',
      actionText: 'Open RSVP Form',
      position: [0, 1.2, 26],
    });

    return list;
  }, [collectedTokens]);

  const nearestTargetRef = useRef<InteractiveTarget | null>(null);

  useFrame(() => {
    let closest: InteractiveTarget | null = null;
    let minDist = 3.4;

    const px = playerPosition[0];
    const py = playerPosition[1];
    const pz = playerPosition[2];

    for (const target of interactiveTargets) {
      const dx = px - target.position[0];
      const dy = py - target.position[1];
      const dz = pz - target.position[2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < minDist) {
        minDist = dist;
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
        <meshStandardMaterial color="#222529" roughness={0.88} metalness={0.12} />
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
          GRAND ROYAL ENTRANCE GATE (Elevated at Terrace Level y=0.8)
      ========================================================================== */}
      {/* Grand Entrance Arch Portal at Gate (z = 32, elevated y = 0.8) */}
      <GrandIslamicArch position={[0, 0.8, 32]} width={7.6} height={8.2} />

      {/* Open Carved Gold Gate Doors (Elevated at y = 0.8) */}
      <group position={[-3.6, 0.8, 32]} rotation={[0, -0.9, 0]}>
        <mesh position={[1.6, 3.5, 0]} castShadow>
          <boxGeometry args={[3.2, 7.0, 0.12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
      </group>
      <group position={[3.6, 0.8, 32]} rotation={[0, 0.9, 0]}>
        <mesh position={[-1.6, 3.5, 0]} castShadow>
          <boxGeometry args={[3.2, 7.0, 0.12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
      </group>

      {/* =========================================================================
          BRIDE & GROOM FRIENDS (Standing on Elevated Gate Terrace at y=0.8)
      ========================================================================== */}
      {/* Left of Door: Bride's Friend (Zainab) */}
      <BridesFriendNPC
        position={[-2.8, 0.8, 32.5]}
        rotation={[0, 0.15, 0]}
        isNearby={nearestTargetRef.current?.id === 'target-bride-friend'}
      />

      {/* Right of Door: Groom's Friend (Farhan) */}
      <GroomsFriendNPC
        position={[2.8, 0.8, 32.5]}
        rotation={[0, -0.15, 0]}
        isNearby={nearestTargetRef.current?.id === 'target-groom-friend'}
      />

      {/* Entrance Welcoming Flower Urns outside gate */}
      <RoyalFlowerUrn position={[-4.5, 0, 34.5]} />
      <RoyalFlowerUrn position={[4.5, 0, 34.5]} />

      {/* =========================================================================
          1. PALACE COURTYARD (Center: 0, 0, 0)
      ========================================================================== */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 76]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.22} metalness={0.06} />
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
          <PathLanternPedestal position={[x, 0, -6]} />
          <PathLanternPedestal position={[x, 0, 6]} />
        </React.Fragment>
      ))}

      {/* =========================================================================
          2. SUNLIT MORNING GARDEN (West Wing: -24, 0, 0)
      ========================================================================== */}
      <GrandIslamicArch position={[-14, 0, 0]} rotation={[0, Math.PI / 2, 0]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.02, 0]} receiveShadow>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial color="#1a7c64" roughness={0.7} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.05, 0]}>
        <planeGeometry args={[6, 20]} />
        <meshStandardMaterial
          color="#16baa3"
          normalMap={waterNormal}
          roughness={0.06}
          metalness={0.4}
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
            <pointLight
              position={[0, 1.5, 0]}
              distance={4}
              intensity={isNearby ? 1.5 : 0.8}
              color="#ffd768"
            />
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
          <group key={photo.id} position={photo.position} rotation={photo.rotation}>
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[3.2, 2.2, 0.15]} />
              <meshStandardMaterial
                color={isNearby ? '#fff7cc' : '#ffd055'}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
            <mesh position={[0, 0, 0.08]}>
              <planeGeometry args={[2.9, 1.9]} />
              <meshStandardMaterial
                color="#0e5f4f"
                emissive="#094539"
                emissiveIntensity={isNearby ? 0.6 : 0.25}
                roughness={0.35}
              />
            </mesh>
            <pointLight
              position={[0, 1.3, 0.4]}
              distance={4}
              intensity={isNearby ? 1.6 : 0.8}
              color="#ffd768"
            />
          </group>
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
        <meshStandardMaterial map={marbleTexture} roughness={0.18} metalness={0.1} />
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
              <meshStandardMaterial color="#8b1420" roughness={0.7} />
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
          <ArabianLantern position={[0, 0, 0]} scale={0.6} lightIntensity={0.6} />
        </group>
      ))}

      <FloralStageBackdrop position={[0, 0.8, -33.8]} />
      <RoyalThroneChairs position={[0, 0.8, -30.5]} />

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
        <pointLight
          position={[0, 1.2, 0]}
          distance={4}
          intensity={
            nearestTargetRef.current?.id === 'target-stage-photo' ? 2.0 : 0.8
          }
          color="#ffd768"
        />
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
        <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.08} />
      </mesh>

      <RoundBanquetTable position={[-6.5, 0, 20]} />
      <RoundBanquetTable position={[6.5, 0, 20]} />
      <RoundBanquetTable position={[-6.5, 0, 27]} />
      <RoundBanquetTable position={[6.5, 0, 27]} />

      <RoyalKahwahStation position={[-7.5, 0, 21]} />

      <group position={[0, 0, 21]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.52, 1.1, 12]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 12]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'target-menu'
                ? '#fff7cc'
                : '#ffd055'
            }
            metalness={0.92}
          />
        </mesh>
        <mesh position={[0, 1.3, 0]} rotation={[0.35, 0, 0]} castShadow>
          <boxGeometry args={[0.48, 0.06, 0.38]} />
          <meshStandardMaterial color="#0e5f4f" roughness={0.3} />
        </mesh>
        <pointLight
          position={[0, 1.6, 0]}
          distance={4.5}
          intensity={
            nearestTargetRef.current?.id === 'target-menu' ? 2.0 : 0.9
          }
          color="#ffd266"
        />
      </group>

      <group position={[0, 0, 26]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.65, 1.2, 12]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 12]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'kiosk-rsvp'
                ? '#fff7cc'
                : '#ffd055'
            }
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[0, 1.45, 0]} rotation={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.55, 0.08, 0.4]} />
          <meshStandardMaterial color="#0e5f4f" roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0.22, 1.6, 0]} rotation={[-0.4, 0, -0.2]}>
          <cylinderGeometry args={[0.015, 0.03, 0.35, 6]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        <pointLight
          position={[0, 1.8, 0]}
          distance={5}
          intensity={nearestTargetRef.current?.id === 'kiosk-rsvp' ? 1.8 : 0.9}
          color="#ffd266"
        />
      </group>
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
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[0.45, 0.45, 0.08]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.95}
          roughness={0.14}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 0.9 : 0.4}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.45, 0.45, 0.08]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.95}
          roughness={0.14}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 0.9 : 0.4}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color="#1ecbb2"
          emissive="#23dfc3"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>
      <pointLight
        distance={3.5}
        intensity={isNearby ? 1.6 : 0.8}
        color="#ffd768"
      />
    </group>
  );
};

const CypressTree: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.22, 1.0, 8]} />
        <meshStandardMaterial color="#4a3522" roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.2, 0]} castShadow>
        <coneGeometry args={[0.85, 5.5, 12]} />
        <meshStandardMaterial color="#114a3a" roughness={0.65} />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow>
        <coneGeometry args={[0.95, 4.0, 12]} />
        <meshStandardMaterial color="#145946" roughness={0.65} />
      </mesh>
    </group>
  );
};

const PalmTree: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      <mesh position={[0, 3, 0]} rotation={[0.08, 0, 0.05]} castShadow>
        <cylinderGeometry args={[0.22, 0.38, 6, 8]} />
        <meshStandardMaterial color="#5c432d" roughness={0.75} />
      </mesh>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i * Math.PI * 2) / 8;
        return (
          <mesh
            key={`frond-${i}`}
            position={[Math.cos(angle) * 1.3, 5.8, Math.sin(angle) * 1.3]}
            rotation={[0.65, angle, 0]}
            castShadow
          >
            <boxGeometry args={[0.38, 0.04, 2.8]} />
            <meshStandardMaterial color="#166e57" roughness={0.6} />
          </mesh>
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
