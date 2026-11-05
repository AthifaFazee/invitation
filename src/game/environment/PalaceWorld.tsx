import React, { useRef, useMemo, useState } from 'react';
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
  WelcomeEaselBoard,
} from './MarriageHallDecor';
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
    | 'kahwah';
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

  // Rose Petal shower particle simulation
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
    // Animate falling rose petals over the wedding stage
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

    // 1. Stories in Morning Garden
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

    // 2. Photos in Memory Gallery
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

    // 3. Memory Tokens in Memory Gallery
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
    // MARRIAGE HALL INTERACTIVE TARGETS
    // =========================================================================
    // 4. Grand Stage Keepsake Photo
    list.push({
      id: 'target-stage-photo',
      type: 'stage_photo',
      title: 'Royal Stage Keepsake Photo',
      actionText: 'Ascend Stage & Take Keepsake Portrait',
      position: [0, 1.2, -28.5],
    });

    // 5. Sacred Wedding Du'a Offering Station
    list.push({
      id: 'target-dua',
      type: 'dua_blessing',
      title: 'Sacred Du’a Offering Desk',
      actionText: 'Offer a Sacred Du’a & Wedding Blessing',
      position: [-3.8, 1.2, -25],
    });

    // 6. Shower Rose Petals
    list.push({
      id: 'target-petals',
      type: 'petal_shower',
      title: 'Celebratory Rose Petal Shower',
      actionText: 'Shower Rose Petals (Mubarak!)',
      position: [3.8, 1.2, -25],
    });

    // 7. Welcome Easel & Ceremony Details
    list.push({
      id: 'kiosk-nikah',
      type: 'nikah_info',
      title: 'Sacred Nikah Ceremony Details',
      actionText: 'View Welcome Sign & Ceremony Details',
      position: [-4.5, 1.2, -17],
    });

    // 8. Royal Banquet Menu
    list.push({
      id: 'target-menu',
      type: 'banquet_menu',
      title: 'Royal Wedding Dining Feast',
      actionText: 'Inspect Royal Banquet Menu',
      position: [0, 1.2, 21],
    });

    // 9. Traditional Saffron Kahwah Station
    list.push({
      id: 'target-kahwah',
      type: 'kahwah',
      title: 'Royal Saffron Kahwah & Dates Cart',
      actionText: 'Savor Saffron Kahwah & Medjool Dates',
      position: [-7.5, 1.2, 21],
    });

    // 10. Celebration Hall RSVP Kiosk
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
          1. PALACE COURTYARD (Center: 0, 0, 0)
      ========================================================================== */}
      {/* Main Polished Marble Courtyard Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 76]} />
        <meshStandardMaterial
          map={marbleTexture}
          roughness={0.22}
          metalness={0.06}
        />
      </mesh>

      {/* Decorative Emerald Star Medallion in Center */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <ringGeometry args={[4.8, 12, 24]} />
        <meshStandardMaterial
          map={zellijTexture}
          roughness={0.25}
          metalness={0.15}
        />
      </mesh>

      {/* Outer Golden Courtyard Inlay Border */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[11.8, 12.2, 32]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Center Royal Fountain */}
      <RoyalFountain position={[0, 0, 0]} />

      {/* Four Courtyard Minarets */}
      <MinaretTower position={[-16, 0, -16]} />
      <MinaretTower position={[16, 0, -16]} />
      <MinaretTower position={[-16, 0, 16]} />
      <MinaretTower position={[16, 0, 16]} />

      {/* Flower Urns */}
      <RoyalFlowerUrn position={[-8, 0, -8]} />
      <RoyalFlowerUrn position={[8, 0, -8]} />
      <RoyalFlowerUrn position={[-8, 0, 8]} />
      <RoyalFlowerUrn position={[8, 0, 8]} />

      {/* Marble Balustrades bordering Courtyard walk */}
      <MarbleBalustrade position={[-14, 0, -8]} rotation={[0, Math.PI / 2, 0]} length={10} />
      <MarbleBalustrade position={[-14, 0, 8]} rotation={[0, Math.PI / 2, 0]} length={10} />
      <MarbleBalustrade position={[14, 0, -8]} rotation={[0, Math.PI / 2, 0]} length={10} />
      <MarbleBalustrade position={[14, 0, 8]} rotation={[0, Math.PI / 2, 0]} length={10} />

      {/* Pathway Lantern Pedestals */}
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

      {/* Garden Trees */}
      {[-20, -30].map((x, idx) => (
        <React.Fragment key={`trees-${idx}`}>
          <PalmTree position={[x, 0, 10]} />
          <PalmTree position={[x, 0, -10]} />
          <CypressTree position={[x + 4, 0, 6]} />
          <CypressTree position={[x + 4, 0, -6]} />
        </React.Fragment>
      ))}

      {/* Story Pedestals */}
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

      {/* Marriage Hall Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -26]} receiveShadow>
        <planeGeometry args={[26, 24]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.18} metalness={0.1} />
      </mesh>

      {/* Royal Emerald Aisle of Honor Carpet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, -22]} receiveShadow>
        <planeGeometry args={[4.2, 16]} />
        <meshStandardMaterial color="#0c6351" roughness={0.65} />
      </mesh>
      {/* Gold Carpet Edging */}
      <mesh position={[-2.15, 0.05, -22]}>
        <boxGeometry args={[0.1, 0.02, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} />
      </mesh>
      <mesh position={[2.15, 0.05, -22]}>
        <boxGeometry args={[0.1, 0.02, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} />
      </mesh>

      {/* Welcome Easel Board at Entrance of Marriage Hall */}
      <WelcomeEaselBoard position={[-4.5, 0, -17]} />

      {/* Grand Elevated Stage Platform with Marble & Gold Steps */}
      <mesh position={[0, 0.4, -30]} castShadow receiveShadow>
        <boxGeometry args={[14, 0.8, 8]} />
        <meshStandardMaterial map={zellijTexture} roughness={0.25} />
      </mesh>
      {/* Stage Gold Steps */}
      <mesh position={[0, 0.2, -25.5]} castShadow receiveShadow>
        <boxGeometry args={[6.5, 0.4, 1.4]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.18} />
      </mesh>

      {/* Moroccan Brass Lanterns on Stage Steps */}
      {[-2.8, -1.2, 1.2, 2.8].map((lx, li) => (
        <group key={`step-lantern-${li}`} position={[lx, 0.45, -25.5]}>
          <ArabianLantern position={[0, 0, 0]} scale={0.6} lightIntensity={0.6} />
        </group>
      ))}

      {/* Grand Floral Wedding Stage Backdrop */}
      <FloralStageBackdrop position={[0, 0.8, -33.8]} />

      {/* Twin Royal High-Back Velvet & Gold Throne Armchairs */}
      <RoyalThroneChairs position={[0, 0.8, -30.5]} />

      {/* Stage Photo Spot Marker Pill */}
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

      {/* Sacred Du'a Offering Desk on Left Side of Stage */}
      <group position={[-3.8, 0, -25]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.52, 1.1, 10]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 10]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        {/* Holy Quranic Du'a Book Display */}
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

      {/* Rose Petal Shower Station on Right Side of Stage */}
      <group position={[3.8, 0, -25]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.52, 1.1, 10]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 10]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        {/* Flower Petal Basket */}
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

      {/* Falling Rose Petals Shower over Stage */}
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

      {/* Crystal Chandelier over Hall */}
      <Chandelier position={[0, 9, -24]} />

      {/* =========================================================================
          5. ROYAL RECEPTION & BANQUET DINING (South Pavilion: 0, 0, 24)
      ========================================================================== */}
      <GrandIslamicArch position={[0, 0, 14]} width={8} height={8.5} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 26]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.08} />
      </mesh>

      {/* 4 Luxury Round Banquet Tables with Chiavari Chairs & Centerpieces */}
      <RoundBanquetTable position={[-6.5, 0, 20]} />
      <RoundBanquetTable position={[6.5, 0, 20]} />
      <RoundBanquetTable position={[-6.5, 0, 28]} />
      <RoundBanquetTable position={[6.5, 0, 28]} />

      {/* Royal Saffron Kahwah & Dates Hospitality Cart */}
      <RoyalKahwahStation position={[-7.5, 0, 21]} />

      {/* Center Banquet Menu Tasting Podium */}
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
        {/* Menu Plaque */}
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

      {/* Royal RSVP Desk */}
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
        {/* Golden Guestbook & Quill */}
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

// Sub-component: Floating collectible memory token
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

// Sub-component: Mediterranean Cypress Tree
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

// Sub-component: Palm Tree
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

// Sub-component: Grand Crystal Chandelier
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
