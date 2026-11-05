import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FriendProps {
  isNearby: boolean;
  onInteract?: () => void;
}

/**
 * Procedural Female Friend Character Component
 */
const FemaleFriendMesh: React.FC<{
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  robeColor: string;
  trimColor: string;
  hijabColor: string;
  skinColor?: string;
  prop?: 'rosewater' | 'henna' | 'gajra' | 'camera' | 'corsage';
  animOffset?: number;
  isNearby?: boolean;
}> = ({
  name,
  position,
  rotation = [0, 0, 0],
  robeColor,
  trimColor,
  hijabColor,
  skinColor = '#ecd5bf',
  prop,
  animOffset = 0,
  isNearby = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + animOffset;
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2.2) * 0.015;
    }
    if (armRef.current) {
      armRef.current.rotation.x = -0.3 + Math.sin(t * 1.8) * 0.07;
      armRef.current.rotation.z = -0.15 + Math.cos(t * 1.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Ground Greeting Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.42, 0.52, 20]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : trimColor}
          metalness={0.9}
          roughness={0.2}
          emissive={trimColor}
          emissiveIntensity={isNearby ? 0.8 : 0.25}
        />
      </mesh>

      {/* Body Assembly */}
      <group position={[0, 1.05, 0]}>
        {/* Head with Silk Hijab */}
        <group position={[0, 0.72, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.4} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          <mesh position={[0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          {/* Soft Silk Hijab */}
          <mesh position={[0, 0.04, -0.02]} castShadow>
            <sphereGeometry args={[0.255, 18, 18]} />
            <meshStandardMaterial color={hijabColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.15, 0.02]} rotation={[0.08, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.34, 0.26, 16]} />
            <meshStandardMaterial color={hijabColor} roughness={0.6} />
          </mesh>
          {/* Gold Hairpiece / Matha Patti Pin */}
          <mesh position={[0, 0.16, 0.2]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color={trimColor} metalness={0.92} />
          </mesh>
        </group>

        {/* Festive Silk Gown / Anarkali */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.32, 0.75, 16]} />
          <meshStandardMaterial color={robeColor} roughness={0.45} />
        </mesh>
        {/* Embroidered Front Trim */}
        <mesh position={[0, 0.15, 0.23]}>
          <boxGeometry args={[0.05, 0.72, 0.03]} />
          <meshStandardMaterial color={trimColor} metalness={0.9} />
        </mesh>
        {/* Lower Flowing Skirt */}
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.44, 0.75, 16]} />
          <meshStandardMaterial color={robeColor} roughness={0.5} />
        </mesh>
        {/* Gold Hem Ribbon */}
        <mesh position={[0, -0.78, 0]}>
          <torusGeometry args={[0.44, 0.02, 8, 20]} />
          <meshStandardMaterial color={trimColor} metalness={0.9} />
        </mesh>

        {/* Left Arm with Prop */}
        <group ref={armRef} position={[-0.34, 0.35, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={robeColor} roughness={0.45} />
          </mesh>

          {/* Props */}
          {prop === 'rosewater' && (
            <group position={[0, -0.42, 0.1]}>
              <mesh>
                <cylinderGeometry args={[0.04, 0.06, 0.18, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.1} />
              </mesh>
              <mesh position={[0, 0.12, 0]}>
                <coneGeometry args={[0.02, 0.08, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
            </group>
          )}

          {prop === 'henna' && (
            <group position={[0, -0.4, 0.08]} rotation={[0.4, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.12, 0.12, 0.02, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} />
              </mesh>
              <mesh position={[0, 0.03, 0]} rotation={[0, 0, Math.PI / 4]}>
                <coneGeometry args={[0.025, 0.14, 8]} />
                <meshStandardMaterial color="#593214" roughness={0.7} />
              </mesh>
            </group>
          )}

          {prop === 'gajra' && (
            <mesh position={[0, -0.4, 0.06]}>
              <torusGeometry args={[0.08, 0.03, 8, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
          )}

          {prop === 'camera' && (
            <group position={[0, -0.38, 0.1]} rotation={[0.2, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.12, 0.08, 0.06]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.03, 0.03, 0.02, 10]} />
                <meshStandardMaterial color="#111111" metalness={0.9} />
              </mesh>
            </group>
          )}

          {prop === 'corsage' && (
            <mesh position={[0, -0.38, 0.06]} castShadow>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.4} />
            </mesh>
          )}
        </group>

        {/* Right Arm */}
        <group position={[0.34, 0.35, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={robeColor} roughness={0.45} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * Procedural Male Friend Character Component
 */
const MaleFriendMesh: React.FC<{
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  sherwaniColor: string;
  trimColor: string;
  turbanColor: string;
  skinColor?: string;
  prop?: 'attar' | 'boutonniere' | 'shades' | 'sweets' | 'phone';
  animOffset?: number;
  isNearby?: boolean;
}> = ({
  name,
  position,
  rotation = [0, 0, 0],
  sherwaniColor,
  trimColor,
  turbanColor,
  skinColor = '#e5cbb3',
  prop,
  animOffset = 0,
  isNearby = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + animOffset;
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2.0) * 0.015;
    }
    if (armRef.current) {
      armRef.current.rotation.x = -0.3 + Math.sin(t * 1.8) * 0.07;
      armRef.current.rotation.z = 0.15 - Math.cos(t * 1.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Ground Greeting Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.42, 0.52, 20]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : trimColor}
          metalness={0.9}
          roughness={0.2}
          emissive={trimColor}
          emissiveIntensity={isNearby ? 0.8 : 0.25}
        />
      </mesh>

      {/* Body Assembly */}
      <group position={[0, 1.05, 0]}>
        {/* Head with Ceremonial Turban / Kufi */}
        <group position={[0, 0.72, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.4} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          <mesh position={[0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          {/* Wrapped Turban */}
          <mesh position={[0, 0.11, -0.01]} castShadow>
            <sphereGeometry args={[0.265, 18, 16]} />
            <meshStandardMaterial color={turbanColor} roughness={0.45} />
          </mesh>
          {/* Sarpech Brooch */}
          <mesh position={[0, 0.17, 0.23]}>
            <coneGeometry args={[0.035, 0.09, 8]} />
            <meshStandardMaterial color={trimColor} metalness={0.95} />
          </mesh>
        </group>

        {/* Bespoke Sherwani */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.32, 0.75, 16]} />
          <meshStandardMaterial color={sherwaniColor} roughness={0.45} />
        </mesh>
        {/* Gold Buttons */}
        {[-0.1, 0.05, 0.2, 0.35].map((by, i) => (
          <mesh key={`btn-${i}`} position={[0, by, 0.24]}>
            <sphereGeometry args={[0.018, 6, 6]} />
            <meshStandardMaterial color={trimColor} metalness={0.95} />
          </mesh>
        ))}
        {/* Waist Sash */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.28, 0.3, 0.11, 16]} />
          <meshStandardMaterial color={trimColor} metalness={0.9} />
        </mesh>
        {/* Lower Sherwani Coat Skirt */}
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.44, 0.75, 16]} />
          <meshStandardMaterial color={sherwaniColor} roughness={0.5} />
        </mesh>

        {/* Right Arm (Waving / Holding Prop) */}
        <group ref={armRef} position={[0.34, 0.35, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={sherwaniColor} roughness={0.45} />
          </mesh>

          {/* Props */}
          {prop === 'attar' && (
            <group position={[0, -0.4, 0.08]}>
              <mesh>
                <cylinderGeometry args={[0.03, 0.04, 0.12, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.1} />
              </mesh>
              <mesh position={[0, 0.08, 0]}>
                <sphereGeometry args={[0.02, 6, 6]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
            </group>
          )}

          {prop === 'sweets' && (
            <group position={[0, -0.38, 0.1]} rotation={[0.3, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.11, 0.11, 0.02, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} />
              </mesh>
              <mesh position={[0, 0.03, 0]}>
                <sphereGeometry args={[0.04, 6, 6]} />
                <meshStandardMaterial color="#e59866" roughness={0.6} />
              </mesh>
            </group>
          )}

          {prop === 'phone' && (
            <mesh position={[0, -0.36, 0.08]} rotation={[0.4, 0, 0]}>
              <boxGeometry args={[0.07, 0.13, 0.015]} />
              <meshStandardMaterial color="#1a202c" metalness={0.9} />
            </mesh>
          )}

          {prop === 'boutonniere' && (
            <mesh position={[-0.45, 0.0, 0.2]} castShadow>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshStandardMaterial color="#e63946" />
            </mesh>
          )}
        </group>

        {/* Left Arm */}
        <group position={[-0.34, 0.35, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={sherwaniColor} roughness={0.45} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * BrideSquad (Bride's Friends Gang)
 * Stationed on the Left Flank of the Grand Entrance
 * 5 distinct stylish bridesmaids / cousins: Zainab, Aisha, Fatima, Maryam, Sana
 */
export const BrideSquad: React.FC<FriendProps> = ({ isNearby }) => {
  return (
    <group>
      {/* 1. Zainab (Chief Bridesmaid & Sister) */}
      <FemaleFriendMesh
        name="Zainab"
        position={[-3.4, 0, 32.5]}
        rotation={[0, 0.2, 0]}
        robeColor="#0e5f4f" // Emerald green silk
        trimColor="#ffd055"
        hijabColor="#e0a996" // Soft rose peach
        prop="rosewater"
        animOffset={0}
        isNearby={isNearby}
      />

      {/* 2. Aisha (The Cheerful Henna Artist Friend) */}
      <FemaleFriendMesh
        name="Aisha"
        position={[-4.3, 0, 33.3]}
        rotation={[0, 0.35, 0]}
        robeColor="#9c274b" // Deep rose / berry
        trimColor="#ffd055"
        hijabColor="#f5d6ce" // Blush
        prop="henna"
        animOffset={1.2}
        isNearby={isNearby}
      />

      {/* 3. Fatima (The Witty Banter Friend) */}
      <FemaleFriendMesh
        name="Fatima"
        position={[-3.6, 0, 34.3]}
        rotation={[0, 0.1, 0]}
        robeColor="#1a4c64" // Royal sapphire teal
        trimColor="#ffd055"
        hijabColor="#d1e3ea" // Icy pearl
        prop="corsage"
        animOffset={2.4}
        isNearby={isNearby}
      />

      {/* 4. Maryam (The Sweet Poet Cousin) */}
      <FemaleFriendMesh
        name="Maryam"
        position={[-4.9, 0, 32.2]}
        rotation={[0, 0.45, 0]}
        robeColor="#386641" // Forest mint
        trimColor="#ffd055"
        hijabColor="#f2e8cf" // Vanilla cream
        prop="gajra"
        animOffset={3.6}
        isNearby={isNearby}
      />

      {/* 5. Sana (The Enthusiastic Wedding Photographer Friend) */}
      <FemaleFriendMesh
        name="Sana"
        position={[-5.1, 0, 34.1]}
        rotation={[0, 0.5, 0]}
        robeColor="#6a3866" // Festive plum violet
        trimColor="#ffd055"
        hijabColor="#e5d0e3" // Lilac silk
        prop="camera"
        animOffset={4.8}
        isNearby={isNearby}
      />

      {/* Squad Warm Welcoming Aura Light */}
      <pointLight
        position={[-4.2, 1.8, 33.2]}
        distance={6.0}
        intensity={isNearby ? 2.2 : 1.0}
        color="#ffe299"
      />
    </group>
  );
};

/**
 * GroomSquad (Groom's Friends Gang)
 * Stationed on the Right Flank of the Grand Entrance
 * 5 distinct stylish groomsmen / brothers: Farhan, Tariq, Bilal, Omar, Zayd
 */
export const GroomSquad: React.FC<FriendProps> = ({ isNearby }) => {
  return (
    <group>
      {/* 1. Farhan (Best Man & Wingman) */}
      <MaleFriendMesh
        name="Farhan"
        position={[3.4, 0, 32.5]}
        rotation={[0, -0.2, 0]}
        sherwaniColor="#faf7f0" // Ivory raw silk
        trimColor="#ffd055"
        turbanColor="#edd490" // Gold turban
        prop="boutonniere"
        animOffset={0.5}
        isNearby={isNearby}
      />

      {/* 2. Tariq (The High-Energy Hype Man) */}
      <MaleFriendMesh
        name="Tariq"
        position={[4.3, 0, 33.3]}
        rotation={[0, -0.35, 0]}
        sherwaniColor="#14213d" // Midnight royal navy
        trimColor="#ffd055"
        turbanColor="#e5a93b" // Royal saffron
        prop="phone"
        animOffset={1.7}
        isNearby={isNearby}
      />

      {/* 3. Bilal (The Attar & Fragrance Specialist) */}
      <MaleFriendMesh
        name="Bilal"
        position={[3.6, 0, 34.3]}
        rotation={[0, -0.1, 0]}
        sherwaniColor="#f3efe6" // Pearl white
        trimColor="#ffd055"
        turbanColor="#2a6f5f" // Emerald green turban
        prop="attar"
        animOffset={2.9}
        isNearby={isNearby}
      />

      {/* 4. Omar (The Car & Cruiser Bike Enthusiast) */}
      <MaleFriendMesh
        name="Omar"
        position={[4.9, 0, 32.2]}
        rotation={[0, -0.45, 0]}
        sherwaniColor="#2b3a41" // Charcoal slate
        trimColor="#ffd055"
        turbanColor="#d4af37" // Metallic gold
        prop="boutonniere"
        animOffset={4.1}
        isNearby={isNearby}
      />

      {/* 5. Zayd (The Feast & Banquet Mastermind) */}
      <MaleFriendMesh
        name="Zayd"
        position={[5.1, 0, 34.1]}
        rotation={[0, -0.5, 0]}
        sherwaniColor="#66101f" // Royal crimson maroon
        trimColor="#ffd055"
        turbanColor="#edd490" // Champagne gold
        prop="sweets"
        animOffset={5.3}
        isNearby={isNearby}
      />

      {/* Squad Warm Welcoming Aura Light */}
      <pointLight
        position={[4.2, 1.8, 33.2]}
        distance={6.0}
        intensity={isNearby ? 2.2 : 1.0}
        color="#ffe299"
      />
    </group>
  );
};

// Aliases for backwards compatibility
export const BridesFriendNPC = BrideSquad;
export const GroomsFriendNPC = GroomSquad;
