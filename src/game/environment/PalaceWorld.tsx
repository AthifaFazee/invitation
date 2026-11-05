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
import { STORY_CARDS } from '../../config/story';
import { GALLERY_PHOTOS, MEMORY_TOKENS } from '../../config/gallery';
import { getMarbleTexture, getEmeraldZellijTexture, getWaterNormalTexture } from './ProceduralTextures';

export interface InteractiveTarget {
  id: string;
  type: 'story' | 'gallery' | 'token' | 'nikah_info' | 'rsvp' | 'portal';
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

    // 4. Nikah Hall Ceremony Kiosk
    list.push({
      id: 'kiosk-nikah',
      type: 'nikah_info',
      title: 'Sacred Nikah Ceremony Details',
      actionText: 'View Ceremony Details',
      position: [0, 1.2, -24],
    });

    // 5. Celebration Hall RSVP Kiosk
    list.push({
      id: 'kiosk-rsvp',
      type: 'rsvp',
      title: 'Royal RSVP Desk',
      actionText: 'Open RSVP Form',
      position: [0, 1.2, 24],
    });

    return list;
  }, [collectedTokens]);

  const nearestTargetRef = useRef<InteractiveTarget | null>(null);

  useFrame(() => {
    let closest: InteractiveTarget | null = null;
    let minDist = 3.2;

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
          1. PALACE COURTYARD (Center: 0, 0, 0) — Authentic Polished Marble & Zellij
      ========================================================================== */}
      {/* Main Polished Carrara Marble Courtyard Floor */}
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

      {/* Center Royal Multi-Tiered Fountain */}
      <RoyalFountain position={[0, 0, 0]} />

      {/* Four Courtyard Minarets */}
      <MinaretTower position={[-16, 0, -16]} />
      <MinaretTower position={[16, 0, -16]} />
      <MinaretTower position={[-16, 0, 16]} />
      <MinaretTower position={[16, 0, 16]} />

      {/* Ornate Flower Urns flanking courtyard portals */}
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
      {/* Entrance Arch to Garden */}
      <GrandIslamicArch position={[-14, 0, 0]} rotation={[0, Math.PI / 2, 0]} />

      {/* Garden Lush Sunlit Grass Lawn */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.02, 0]} receiveShadow>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial color="#1a7c64" roughness={0.7} />
      </mesh>

      {/* Garden Reflective Turquoise Water Pool with animated normal waves */}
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

      {/* Water Pool Gold Rim */}
      <mesh position={[-25, 0.1, 0]}>
        <boxGeometry args={[6.2, 0.1, 20.2]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.18} />
      </mesh>

      {/* Mediterranean Cypress Trees & Date Palms in Garden */}
      {[-20, -30].map((x, idx) => (
        <React.Fragment key={`trees-${idx}`}>
          <PalmTree position={[x, 0, 10]} />
          <PalmTree position={[x, 0, -10]} />
          <CypressTree position={[x + 4, 0, 6]} />
          <CypressTree position={[x + 4, 0, -6]} />
        </React.Fragment>
      ))}

      {/* 4 Interactive Story Pedestals in Morning Garden */}
      {STORY_CARDS.map((card, idx) => {
        const isRead = readStories.includes(card.id);
        const isNearby = nearestTargetRef.current?.id === card.id;

        return (
          <group key={card.id} position={card.position}>
            {/* Base Pedestal (Ivory Marble) */}
            <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.42, 0.52, 1.0, 12]} />
              <meshStandardMaterial map={marbleTexture} roughness={0.25} />
            </mesh>
            {/* Gold Rim */}
            <mesh position={[0, 1.02, 0]}>
              <cylinderGeometry args={[0.48, 0.48, 0.08, 12]} />
              <meshStandardMaterial
                color={isNearby ? '#fff7cc' : '#ffd055'}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
            {/* Story Scroll / Book Display */}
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
            {/* Floating Story Beacon */}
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
      {/* Entrance Arch to Gallery */}
      <GrandIslamicArch position={[14, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />

      {/* Gallery Hall Floor (Carrara Marble with Emerald Zellij Border) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[25, 0.02, 0]} receiveShadow>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.08} />
      </mesh>

      {/* Gallery Back Wall with Arched Niches */}
      <mesh position={[35, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 8, 28]} />
        <meshStandardMaterial color="#f9f6ef" roughness={0.3} />
      </mesh>

      {/* Gallery Mashrabiya Accent Screens */}
      <MashrabiyaScreen position={[34, 0, -8]} rotation={[0, -Math.PI / 2, 0]} />
      <MashrabiyaScreen position={[34, 0, 8]} rotation={[0, -Math.PI / 2, 0]} />

      {/* Interactive Gallery Photo Frames */}
      {GALLERY_PHOTOS.map((photo) => {
        const isNearby = nearestTargetRef.current?.id === photo.id;
        return (
          <group key={photo.id} position={photo.position} rotation={photo.rotation}>
            {/* Gold Ornamental Picture Frame */}
            <mesh position={[0, 0, 0]} castShadow>
              <boxGeometry args={[3.2, 2.2, 0.15]} />
              <meshStandardMaterial
                color={isNearby ? '#fff7cc' : '#ffd055'}
                metalness={0.92}
                roughness={0.16}
              />
            </mesh>
            {/* Photo Canvas */}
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

      {/* 3 Collectible Memory Tokens */}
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
          4. GRAND NIKAH HALL (North Sanctuary: 0, 0, -25)
      ========================================================================== */}
      {/* Grand Entrance Arch */}
      <GrandIslamicArch position={[0, 0, -14]} width={8} height={8.5} />

      {/* Sanctuary Marble Hall Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -26]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.18} metalness={0.1} />
      </mesh>

      {/* Royal Emerald Aisle Carpet */}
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

      {/* Grand Ceremonial Dais / Stage with Marble Steps */}
      <mesh position={[0, 0.4, -30]} castShadow receiveShadow>
        <boxGeometry args={[14, 0.8, 8]} />
        <meshStandardMaterial map={zellijTexture} roughness={0.25} />
      </mesh>
      {/* Dais Gold Steps */}
      <mesh position={[0, 0.2, -25.5]} castShadow receiveShadow>
        <boxGeometry args={[6, 0.4, 1.2]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.18} />
      </mesh>

      {/* Ceremonial Majlis Royal Velvet Sofa Seating */}
      <group position={[0, 0.8, -30]}>
        {/* Main Sofa Base */}
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[4.6, 0.5, 1.8]} />
          <meshStandardMaterial color="#0b5243" roughness={0.5} />
        </mesh>
        {/* Sofa Backrest */}
        <mesh position={[0, 0.85, -0.75]} castShadow>
          <boxGeometry args={[4.6, 0.7, 0.35]} />
          <meshStandardMaterial color="#0b5243" roughness={0.5} />
        </mesh>
        {/* Gold Silk Bolster Cushions */}
        {[-1.6, 0, 1.6].map((cx, i) => (
          <mesh key={`cushion-${i}`} position={[cx, 0.75, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.9, 14]} />
            <meshStandardMaterial color="#ffd768" metalness={0.7} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Floral Wedding Arch on Stage */}
      <GrandIslamicArch
        position={[0, 0.8, -33]}
        width={7}
        height={6.5}
        emeraldAccent={false}
      />

      {/* Majestic Crystal Chandelier above Sanctuary */}
      <Chandelier position={[0, 9, -24]} />

      {/* Interactive Nikah Ceremony Information Kiosk */}
      <group position={[0, 0, -24]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.6, 1.2, 12]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.1, 12]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'kiosk-nikah' ? '#fff7cc' : '#ffd055'
            }
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>
        {/* Ceremonial Scroll Icon */}
        <mesh position={[0, 1.45, 0]} rotation={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.08, 0.35]} />
          <meshStandardMaterial color="#0e5f4f" roughness={0.3} />
        </mesh>
        <pointLight
          position={[0, 1.8, 0]}
          distance={5}
          intensity={nearestTargetRef.current?.id === 'kiosk-nikah' ? 1.8 : 0.9}
          color="#ffd768"
        />
      </group>

      {/* =========================================================================
          5. ROYAL CELEBRATION / RSVP (South Pavilion: 0, 0, 25)
      ========================================================================== */}
      {/* Entrance Arch to Celebration */}
      <GrandIslamicArch position={[0, 0, 14]} width={8} height={8.5} />

      {/* Celebration Pavilion Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 26]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.08} />
      </mesh>

      {/* Banquet Tables with Silk Cloths and Gold Candelabras */}
      {[-7, 7].map((x) => (
        <group key={`table-${x}`} position={[x, 0, 24]}>
          {/* Table Base with Draped Ivory Cloth */}
          <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.9, 8]} />
            <meshStandardMaterial color="#fcfbf7" roughness={0.3} />
          </mesh>
          {/* Gold Silk Runner */}
          <mesh position={[0, 0.96, 0]}>
            <boxGeometry args={[1.2, 0.02, 8]} />
            <meshStandardMaterial color="#ffd055" roughness={0.22} metalness={0.4} />
          </mesh>
          {/* Fine Candelabra */}
          <mesh position={[0, 1.35, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.16, 0.7, 8]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} />
          </mesh>
          <pointLight position={[0, 1.75, 0]} distance={4} intensity={0.9} color="#ffd266" />
        </group>
      ))}

      {/* Central RSVP Kiosk */}
      <group position={[0, 0, 24]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.65, 1.2, 12]} />
          <meshStandardMaterial map={marbleTexture} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 12]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'kiosk-rsvp' ? '#fff7cc' : '#ffd055'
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
      {/* Octagram / Islamic 8-Pointed Star Token */}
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
      {/* Center Jewel */}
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

// Sub-component: Realistic Mediterranean Pencil Cypress Tree
const CypressTree: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Short Trunk */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.22, 1.0, 8]} />
        <meshStandardMaterial color="#4a3522" roughness={0.8} />
      </mesh>
      {/* Slender Conical Dense Foliage */}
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
      {/* Curved Natural Trunk */}
      <mesh position={[0, 3, 0]} rotation={[0.08, 0, 0.05]} castShadow>
        <cylinderGeometry args={[0.22, 0.38, 6, 8]} />
        <meshStandardMaterial color="#5c432d" roughness={0.75} />
      </mesh>
      {/* Fronds */}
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
      {/* Central Gold Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[2.5, 0.12, 12, 32]} />
        <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.14} />
      </mesh>
      {/* Inner Tier */}
      <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.5, 0.09, 12, 24]} />
        <meshStandardMaterial color="#ffe184" metalness={0.95} roughness={0.14} />
      </mesh>
      {/* Bottom Drop Crystal */}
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
