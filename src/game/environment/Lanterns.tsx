import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TimeOfDay, WishLanternItem } from '../../types';

interface LanternProps {
  position: [number, number, number];
  scale?: number;
  lightDistance?: number;
  lightIntensity?: number;
  highlighted?: boolean;
  hasLight?: boolean;
  timeOfDay?: TimeOfDay;
}

export const ArabianLantern: React.FC<LanternProps> = ({
  position,
  scale = 1,
  lightDistance = 4,
  lightIntensity = 0.8,
  highlighted = false,
  hasLight = false,
  timeOfDay = 'morning',
}) => {
  const lanternRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (lanternRef.current) {
      const t = state.clock.getElapsedTime();
      lanternRef.current.rotation.z = Math.sin(t * 1.5 + position[0]) * 0.02;
    }
  });

  const moodBoost = timeOfDay === 'midnight' ? 1.95 : timeOfDay === 'sunset' ? 1.35 : 0.85;

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Hanging Chain */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
        <meshStandardMaterial color="#c59a35" metalness={0.9} roughness={0.3} />
      </mesh>

      <group ref={lanternRef} position={[0, 0.6, 0]}>
        {/* Top Gold Cap */}
        <mesh position={[0, 0.55, 0]}>
          <coneGeometry args={[0.3, 0.4, 6]} />
          <meshStandardMaterial
            color={highlighted ? '#fff7cc' : '#ffd055'}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Pierced Glass Chamber with Rich Emissive Glow */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.26, 0.22, 0.55, 6]} />
          <meshStandardMaterial
            color="#fff0b8"
            emissive="#f5b842"
            emissiveIntensity={highlighted ? 2.1 : moodBoost}
            transparent
            opacity={0.92}
            roughness={0.2}
          />
        </mesh>

        {/* Lower Base Point */}
        <mesh position={[0, -0.25, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.24, 0.35, 6]} />
          <meshStandardMaterial
            color={highlighted ? '#fff7cc' : '#ffd055'}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Bottom Finial Bead */}
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#ffe184" metalness={0.95} />
        </mesh>

        {/* Dynamic Point Light rendered only when explicitly enabled or highlighted */}
        {(hasLight || highlighted) && (
          <pointLight
            position={[0, 0.15, 0]}
            color="#ffca66"
            distance={lightDistance}
            intensity={lightIntensity}
          />
        )}
      </group>
    </group>
  );
};

export const PathLanternPedestal: React.FC<{
  position: [number, number, number];
  timeOfDay?: TimeOfDay;
}> = ({ position, timeOfDay = 'morning' }) => {
  return (
    <group position={position}>
      {/* Ivory Marble Pedestal */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.25, 0.35, 1.2, 8]} />
        <meshStandardMaterial color="#f7f2e6" roughness={0.3} />
      </mesh>
      {/* Pedestal Gold Rim */}
      <mesh position={[0, 1.22, 0]}>
        <boxGeometry args={[0.55, 0.08, 0.55]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Lantern Mounted On Top */}
      <ArabianLantern position={[0, 1.4, 0]} scale={0.7} hasLight={false} timeOfDay={timeOfDay} />
    </group>
  );
};

// ============================================================================
// FLOATING 3D SKY WISH LANTERNS (Released from Du'as + Ambient Sky Glow)
// ============================================================================
const SingleSkyLantern: React.FC<{
  seed: number;
  baseX: number;
  baseZ: number;
  minY: number;
  maxY: number;
  speed: number;
  scale?: number;
  paperColor: string;
  emissiveIntensity: number;
  reducedMotion?: boolean;
}> = ({
  seed,
  baseX,
  baseZ,
  minY,
  maxY,
  speed,
  scale = 1,
  paperColor,
  emissiveIntensity,
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const phaseOffset = useMemo(() => (seed * 19.37) % (maxY - minY), [seed, minY, maxY]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const span = maxY - minY;
    const yProgress = reducedMotion ? phaseOffset : (t * speed + phaseOffset) % span;
    const y = minY + yProgress;

    const swayX = reducedMotion ? 0 : Math.sin(t * 0.65 + seed) * 1.15;
    const swayZ = reducedMotion ? 0 : Math.cos(t * 0.55 + seed * 1.4) * 1.15;

    groupRef.current.position.set(baseX + swayX, y, baseZ + swayZ);
    groupRef.current.rotation.y = t * 0.35 + seed;
    groupRef.current.rotation.z = reducedMotion ? 0 : Math.sin(t * 1.1 + seed) * 0.06;
  });

  return (
    <group ref={groupRef} scale={[scale, scale, scale]}>
      {/* Tapered Silk-Paper Lantern Cylinder */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.32, 0.19, 0.68, 10, 1, false]} />
        <meshStandardMaterial
          color={paperColor}
          emissive="#ff9f2e"
          emissiveIntensity={emissiveIntensity}
          transparent
          opacity={0.9}
          roughness={0.45}
        />
      </mesh>
      {/* Top Dome Cap */}
      <mesh position={[0, 0.69, 0]}>
        <sphereGeometry args={[0.315, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={paperColor}
          emissive="#ff9f2e"
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      {/* Golden Bamboo Base Ring */}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.018, 6, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Inner Warm Flame Spark */}
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.075, 8, 8]} />
        <meshBasicMaterial color="#fff9d6" />
      </mesh>
    </group>
  );
};

interface FloatingWishLanternsProps {
  wishLanterns: WishLanternItem[];
  timeOfDay?: TimeOfDay;
  reducedMotion?: boolean;
}

const AMBIENT_SKY_SEEDS = [
  { id: 'amb-1', x: -12, z: -18, seed: 1.2 },
  { id: 'amb-2', x: 11, z: -20, seed: 2.7 },
  { id: 'amb-3', x: -20, z: 4, seed: 4.1 },
  { id: 'amb-4', x: 19, z: -4, seed: 5.8 },
  { id: 'amb-5', x: -6, z: 12, seed: 7.3 },
  { id: 'amb-6', x: 8, z: 15, seed: 9.4 },
];

export const FloatingWishLanterns: React.FC<FloatingWishLanternsProps> = ({
  wishLanterns,
  timeOfDay = 'morning',
  reducedMotion = false,
}) => {
  const emissiveIntensity =
    timeOfDay === 'midnight' ? 1.85 : timeOfDay === 'sunset' ? 1.35 : 0.85;

  return (
    <group>
      {/* Subtle Ambient Floating Sky Lanterns across Courtyard & Gardens */}
      {AMBIENT_SKY_SEEDS.map((amb) => (
        <SingleSkyLantern
          key={amb.id}
          seed={amb.seed}
          baseX={amb.x}
          baseZ={amb.z}
          minY={10}
          maxY={38}
          speed={0.42}
          scale={0.85}
          paperColor="#ffbe6b"
          emissiveIntensity={emissiveIntensity}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Guest-Released Du'a Wish Lanterns Ascending from Stage Courtyard */}
      {wishLanterns.map((item, idx) => {
        const spreadX = (((idx * 7) % 13) - 6) * 1.15;
        const spreadZ = -22 + (((idx * 5) % 11) - 5) * 1.15;
        const color =
          item.team === 'bride'
            ? '#ffb5c2'
            : item.team === 'groom'
            ? '#ffe082'
            : '#ffc86b';

        return (
          <SingleSkyLantern
            key={item.id}
            seed={item.seed}
            baseX={spreadX}
            baseZ={spreadZ}
            minY={2.5}
            maxY={40}
            speed={0.75}
            scale={1.1}
            paperColor={color}
            emissiveIntensity={emissiveIntensity + 0.35}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </group>
  );
};
