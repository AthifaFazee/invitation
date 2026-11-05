import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GrandIslamicArch, MinaretTower, MashrabiyaScreen } from './IslamicArches';
import { RoyalFountain } from './Fountain';
import { ArabianLantern, PathLanternPedestal } from './Lanterns';
import { STORY_CARDS } from '../../config/story';
import { GALLERY_PHOTOS, MEMORY_TOKENS } from '../../config/gallery';
import { SceneLocation } from '../../types';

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
  // Collect all interactive points in the world
  const interactiveTargets: InteractiveTarget[] = useMemo(() => {
    const list: InteractiveTarget[] = [];

    // 1. Stories in Moonlight Garden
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

  // Check proximity every frame and report closest target within 2.8 units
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
          1. PALACE COURTYARD (Center: 0, 0, 0)
      ========================================================================== */}
      {/* Main Polished Marble Courtyard Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 76]} />
        <meshStandardMaterial
          color="#06201b"
          roughness={0.25}
          metalness={0.15}
        />
      </mesh>

      {/* Decorative Marble Star Medallion in Center */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[4.8, 12, 16]} />
        <meshStandardMaterial color="#0c3f35" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Outer Golden Courtyard Inlay Border */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[11.8, 12.2, 32]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Center Royal Fountain */}
      <RoyalFountain position={[0, 0, 0]} />

      {/* Four Courtyard Minarets */}
      <MinaretTower position={[-16, 0, -16]} />
      <MinaretTower position={[16, 0, -16]} />
      <MinaretTower position={[-16, 0, 16]} />
      <MinaretTower position={[16, 0, 16]} />

      {/* Courtyard Pathway Lanterns */}
      {[-10, -5, 5, 10].map((x, i) => (
        <React.Fragment key={`lantern-path-${i}`}>
          <PathLanternPedestal position={[x, 0, -6]} />
          <PathLanternPedestal position={[x, 0, 6]} />
        </React.Fragment>
      ))}

      {/* =========================================================================
          2. MOONLIGHT GARDEN (West Wing: -24, 0, 0)
      ========================================================================== */}
      {/* Entrance Arch to Garden */}
      <GrandIslamicArch position={[-14, 0, 0]} rotation={[0, Math.PI / 2, 0]} />

      {/* Garden Grass / Tile Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.02, 0]}>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial color="#04231c" roughness={0.7} />
      </mesh>

      {/* Garden Reflective Water Pool */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, 0.05, 0]}>
        <planeGeometry args={[6, 20]} />
        <meshStandardMaterial
          color="#08483f"
          roughness={0.1}
          metalness={0.6}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Water Pool Gold Rim */}
      <mesh position={[-25, 0.1, 0]}>
        <boxGeometry args={[6.2, 0.1, 20.2]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Date Palms in Garden */}
      {[-20, -30].map((x, idx) => (
        <React.Fragment key={`palm-${idx}`}>
          <PalmTree position={[x, 0, 9]} />
          <PalmTree position={[x, 0, -9]} />
        </React.Fragment>
      ))}

      {/* 4 Interactive Story Pedestals in Moonlight Garden */}
      {STORY_CARDS.map((card, idx) => {
        const isRead = readStories.includes(card.id);
        const isNearby = nearestTargetRef.current?.id === card.id;

        return (
          <group key={card.id} position={card.position}>
            {/* Base Pedestal */}
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.4, 0.5, 1.0, 8]} />
              <meshStandardMaterial color="#08382f" roughness={0.35} />
            </mesh>
            {/* Gold Rim */}
            <mesh position={[0, 1.02, 0]}>
              <cylinderGeometry args={[0.45, 0.45, 0.08, 8]} />
              <meshStandardMaterial
                color={isNearby ? '#fff3ba' : '#dfb15b'}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            {/* Glowing Quranic/Islamic Story Scroll / Book Display */}
            <mesh position={[0, 1.25, 0]} rotation={[0.4, 0, 0]}>
              <boxGeometry args={[0.5, 0.06, 0.4]} />
              <meshStandardMaterial
                color={isRead ? '#eed89f' : '#edd28c'}
                emissive="#9b7324"
                emissiveIntensity={isNearby ? 0.9 : 0.4}
                metalness={0.5}
                roughness={0.3}
              />
            </mesh>
            {/* Floating Story Number Beacon */}
            <mesh position={[0, 1.7, 0]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color={isNearby ? '#ffe299' : '#dfb15b'}
                emissive="#edd28c"
                emissiveIntensity={isNearby ? 1.5 : 0.8}
              />
            </mesh>
            {/* Glow Light */}
            <pointLight
              position={[0, 1.5, 0]}
              distance={4}
              intensity={isNearby ? 1.6 : 0.7}
              color="#edd28c"
            />
          </group>
        );
      })}

      {/* =========================================================================
          3. MEMORY GALLERY (East Wing: 24, 0, 0)
      ========================================================================== */}
      {/* Entrance Arch to Gallery */}
      <GrandIslamicArch position={[14, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />

      {/* Gallery Hall Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[25, 0.02, 0]}>
        <planeGeometry args={[22, 28]} />
        <meshStandardMaterial color="#082b24" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Gallery Back Wall with Arched Niches */}
      <mesh position={[35, 4, 0]}>
        <boxGeometry args={[1, 8, 28]} />
        <meshStandardMaterial color="#051f1a" roughness={0.5} />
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
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[3.2, 2.2, 0.15]} />
              <meshStandardMaterial
                color={isNearby ? '#fff3ba' : '#dfb15b'}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            {/* Photo Canvas */}
            <mesh position={[0, 0, 0.08]}>
              <planeGeometry args={[2.9, 1.9]} />
              <meshStandardMaterial
                color="#062c24"
                emissive="#0d3b32"
                emissiveIntensity={isNearby ? 0.7 : 0.3}
                roughness={0.4}
              />
            </mesh>
            {/* Accent Picture Light */}
            <pointLight
              position={[0, 1.3, 0.4]}
              distance={4}
              intensity={isNearby ? 1.8 : 0.8}
              color="#edd28c"
            />
          </group>
        );
      })}

      {/* 3 Collectible Memory Tokens (Floating glowing geometric emblems) */}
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -26]}>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial color="#0a3c32" roughness={0.2} metalness={0.3} />
      </mesh>

      {/* Royal Emerald Aisle Carpet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, -22]}>
        <planeGeometry args={[4.2, 16]} />
        <meshStandardMaterial color="#064e40" roughness={0.8} />
      </mesh>
      {/* Gold Carpet Edging */}
      <mesh position={[-2.15, 0.05, -22]}>
        <boxGeometry args={[0.1, 0.02, 16]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.9} />
      </mesh>
      <mesh position={[2.15, 0.05, -22]}>
        <boxGeometry args={[0.1, 0.02, 16]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.9} />
      </mesh>

      {/* Grand Ceremonial Dais / Stage */}
      <mesh position={[0, 0.4, -30]}>
        <boxGeometry args={[14, 0.8, 8]} />
        <meshStandardMaterial color="#0b4337" roughness={0.3} />
      </mesh>
      {/* Dais Gold Steps */}
      <mesh position={[0, 0.2, -25.5]}>
        <boxGeometry args={[6, 0.4, 1.2]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Floral Wedding Arch on Stage */}
      <GrandIslamicArch
        position={[0, 0.8, -32]}
        width={7}
        height={6.5}
        emeraldAccent={false}
      />

      {/* Majestic Crystal Chandelier above Sanctuary */}
      <Chandelier position={[0, 9, -24]} />

      {/* Interactive Nikah Ceremony Information Kiosk */}
      <group position={[0, 0, -24]}>
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.45, 0.6, 1.2, 8]} />
          <meshStandardMaterial color="#08382f" roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.1, 8]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'kiosk-nikah' ? '#fff3ba' : '#dfb15b'
            }
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Ceremonial Scroll Icon */}
        <mesh position={[0, 1.45, 0]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.5, 0.08, 0.35]} />
          <meshStandardMaterial color="#fffbe6" roughness={0.4} />
        </mesh>
        {/* Aura Light */}
        <pointLight
          position={[0, 1.8, 0]}
          distance={5}
          intensity={nearestTargetRef.current?.id === 'kiosk-nikah' ? 2.0 : 1.0}
          color="#dfb15b"
        />
      </group>

      {/* =========================================================================
          5. ROYAL CELEBRATION / RSVP (South Pavilion: 0, 0, 25)
      ========================================================================== */}
      {/* Entrance Arch to Celebration */}
      <GrandIslamicArch position={[0, 0, 14]} width={8} height={8.5} />

      {/* Celebration Pavillion Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 26]}>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial color="#0a3c32" roughness={0.25} metalness={0.2} />
      </mesh>

      {/* Banquet Tables on Left and Right */}
      {[-7, 7].map((x) => (
        <group key={`table-${x}`} position={[x, 0, 24]}>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[2.5, 0.9, 8]} />
            <meshStandardMaterial color="#063229" roughness={0.4} />
          </mesh>
          {/* Table Silk Runner */}
          <mesh position={[0, 0.96, 0]}>
            <boxGeometry args={[1.2, 0.02, 8]} />
            <meshStandardMaterial color="#edd28c" roughness={0.3} metalness={0.4} />
          </mesh>
          {/* Candelabra */}
          <mesh position={[0, 1.3, 0]}>
            <cylinderGeometry args={[0.08, 0.15, 0.6, 8]} />
            <meshStandardMaterial color="#dfb15b" metalness={0.9} />
          </mesh>
          <pointLight position={[0, 1.7, 0]} distance={4} intensity={0.9} color="#ffbe4d" />
        </group>
      ))}

      {/* Central RSVP Kiosk */}
      <group position={[0, 0, 24]}>
        {/* Pedestal */}
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.5, 0.65, 1.2, 8]} />
          <meshStandardMaterial color="#08382f" roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.1, 8]} />
          <meshStandardMaterial
            color={
              nearestTargetRef.current?.id === 'kiosk-rsvp' ? '#fff3ba' : '#dfb15b'
            }
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Golden Guestbook & Quill */}
        <mesh position={[0, 1.45, 0]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.55, 0.08, 0.4]} />
          <meshStandardMaterial color="#eed89f" roughness={0.3} metalness={0.3} />
        </mesh>
        <mesh position={[0.22, 1.6, 0]} rotation={[-0.4, 0, -0.2]}>
          <cylinderGeometry args={[0.015, 0.03, 0.35, 6]} />
          <meshStandardMaterial color="#dfb15b" metalness={0.9} />
        </mesh>
        {/* Aura Light */}
        <pointLight
          position={[0, 1.8, 0]}
          distance={5}
          intensity={nearestTargetRef.current?.id === 'kiosk-rsvp' ? 2.0 : 1.0}
          color="#ffc666"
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
          color={isNearby ? '#fff3ba' : '#dfb15b'}
          metalness={0.95}
          roughness={0.15}
          emissive="#c5973e"
          emissiveIntensity={isNearby ? 0.9 : 0.4}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.45, 0.45, 0.08]} />
        <meshStandardMaterial
          color={isNearby ? '#fff3ba' : '#dfb15b'}
          metalness={0.95}
          roughness={0.15}
          emissive="#c5973e"
          emissiveIntensity={isNearby ? 0.9 : 0.4}
        />
      </mesh>
      {/* Center Jewel */}
      <mesh>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial
          color="#168b75"
          emissive="#23bfa2"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>
      <pointLight
        distance={3.5}
        intensity={isNearby ? 1.6 : 0.8}
        color="#dfb15b"
      />
    </group>
  );
};

// Sub-component: Palm Tree
const PalmTree: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 3, 0]} rotation={[0.08, 0, 0.05]}>
        <cylinderGeometry args={[0.22, 0.38, 6, 8]} />
        <meshStandardMaterial color="#4a3721" roughness={0.8} />
      </mesh>
      {/* Fronds */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * Math.PI * 2) / 6;
        return (
          <mesh
            key={`frond-${i}`}
            position={[Math.cos(angle) * 1.2, 5.8, Math.sin(angle) * 1.2]}
            rotation={[0.6, angle, 0]}
          >
            <boxGeometry args={[0.4, 0.04, 2.6]} />
            <meshStandardMaterial color="#0a5240" roughness={0.7} />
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
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.12, 12, 32]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Inner Tier */}
      <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.09, 12, 24]} />
        <meshStandardMaterial color="#edd28c" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Bottom Drop Crystal */}
      <mesh position={[0, -1.4, 0]}>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Chandelier Glow Light */}
      <pointLight distance={16} intensity={2.4} color="#ffe4a0" />
    </group>
  );
};
