import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FriendProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  isNearby: boolean;
}

/**
 * Bride's Friend (Standing on Left of Gate)
 * Modest festive rose-gold & emerald attire with a silk hijab and floral corsage
 */
export const BridesFriendNPC: React.FC<FriendProps> = ({
  position,
  rotation = [0, 0, 0],
  isNearby,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Gentle breathing
      groupRef.current.position.y = position[1] + Math.sin(t * 2.2) * 0.02;
    }
    if (armRef.current) {
      // Welcoming gesture
      armRef.current.rotation.x = -0.3 + Math.sin(t * 1.8) * 0.08;
      armRef.current.rotation.z = -0.2 + Math.cos(t * 1.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Ground Greeting Marker */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.65, 0.8, 24]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.92}
          roughness={0.2}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 0.9 : 0.3}
        />
      </mesh>

      {/* Body assembly */}
      <group position={[0, 1.05, 0]}>
        {/* Head with Modest Silk Hijab */}
        <group position={[0, 0.72, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.23, 20, 20]} />
            <meshStandardMaterial color="#ecd5bf" roughness={0.4} />
          </mesh>
          {/* Eyes & Smile */}
          <mesh position={[-0.07, 0.03, 0.2]}>
            <sphereGeometry args={[0.022, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          <mesh position={[0.07, 0.03, 0.2]}>
            <sphereGeometry args={[0.022, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          {/* Soft Silk Peach/Rose Hijab */}
          <mesh position={[0, 0.04, -0.02]} castShadow>
            <sphereGeometry args={[0.265, 20, 20]} />
            <meshStandardMaterial color="#e0a996" roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.16, 0.02]} rotation={[0.08, 0, 0]} castShadow>
            <cylinderGeometry args={[0.23, 0.35, 0.28, 18]} />
            <meshStandardMaterial color="#e0a996" roughness={0.6} />
          </mesh>
          {/* Gold Hairpiece Pin */}
          <mesh position={[0.18, 0.08, 0.12]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} />
          </mesh>
        </group>

        {/* Festive Emerald & Rose-Gold Silk Gown / Abaya */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.33, 0.78, 16]} />
          <meshStandardMaterial color="#0e5f4f" roughness={0.45} />
        </mesh>
        {/* Gold Embroidered Front Trim */}
        <mesh position={[0, 0.15, 0.24]}>
          <boxGeometry args={[0.06, 0.74, 0.04]} />
          <meshStandardMaterial color="#ffd055" metalness={0.9} />
        </mesh>
        {/* Lower Flowing Skirt */}
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.33, 0.44, 0.75, 18]} />
          <meshStandardMaterial color="#0e5f4f" roughness={0.5} />
        </mesh>
        {/* Gold Hem Ribbon */}
        <mesh position={[0, -0.78, 0]}>
          <torusGeometry args={[0.44, 0.022, 8, 24]} />
          <meshStandardMaterial color="#ffd055" metalness={0.9} />
        </mesh>

        {/* Left Arm with Floral Wrist Corsage */}
        <group ref={armRef} position={[-0.35, 0.36, 0]}>
          <mesh position={[0, -0.24, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.4, 8, 10]} />
            <meshStandardMaterial color="#0e5f4f" roughness={0.45} />
          </mesh>
          {/* Fresh White Rose Floral Wrist Corsage */}
          <mesh position={[0, -0.42, 0.06]} castShadow>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.42, 0]}>
            <cylinderGeometry args={[0.082, 0.082, 0.04, 10]} />
            <meshStandardMaterial color="#ffd055" metalness={0.9} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.35, 0.36, 0]}>
          <mesh position={[0, -0.24, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.4, 8, 10]} />
            <meshStandardMaterial color="#0e5f4f" roughness={0.45} />
          </mesh>
        </group>
      </group>

      {/* Greeting Soft Aura Light */}
      <pointLight
        position={[0, 1.6, 0.4]}
        distance={4.5}
        intensity={isNearby ? 1.8 : 0.8}
        color="#ffd768"
      />
    </group>
  );
};

/**
 * Groom's Friend / Best Man (Standing on Right of Gate)
 * Elegant bespoke Ivory & Gold Sherwani with a golden boutonnière
 */
export const GroomsFriendNPC: React.FC<FriendProps> = ({
  position,
  rotation = [0, 0, 0],
  isNearby,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2.0 + 1) * 0.02;
    }
    if (armRef.current) {
      // Welcoming gesture
      armRef.current.rotation.x = -0.3 + Math.sin(t * 1.8 + 1) * 0.08;
      armRef.current.rotation.z = 0.2 - Math.cos(t * 1.5 + 1) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Ground Greeting Marker */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.65, 0.8, 24]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.92}
          roughness={0.2}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 0.9 : 0.3}
        />
      </mesh>

      {/* Body assembly */}
      <group position={[0, 1.05, 0]}>
        {/* Head with Ceremonial Turban */}
        <group position={[0, 0.72, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.23, 20, 20]} />
            <meshStandardMaterial color="#e5cbb3" roughness={0.4} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.07, 0.03, 0.2]}>
            <sphereGeometry args={[0.022, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          <mesh position={[0.07, 0.03, 0.2]}>
            <sphereGeometry args={[0.022, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          {/* Gold Wrapped Turban */}
          <mesh position={[0, 0.12, -0.01]} castShadow>
            <sphereGeometry args={[0.275, 20, 16]} />
            <meshStandardMaterial color="#edd490" roughness={0.45} />
          </mesh>
          {/* Sarpech Brooch */}
          <mesh position={[0, 0.18, 0.24]}>
            <coneGeometry args={[0.04, 0.1, 8]} />
            <meshStandardMaterial color="#ffd055" metalness={0.95} />
          </mesh>
        </group>

        {/* Ivory & Gold Bespoke Sherwani */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.33, 0.78, 16]} />
          <meshStandardMaterial color="#faf7f0" roughness={0.45} />
        </mesh>
        {/* Rose Boutonnière on Lapel */}
        <mesh position={[-0.14, 0.34, 0.24]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color="#e63946" />
        </mesh>
        {/* Gold Waist Sash */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.295, 0.315, 0.12, 16]} />
          <meshStandardMaterial color="#ffd055" metalness={0.9} />
        </mesh>
        {/* Lower Sherwani Coat Skirt */}
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.33, 0.44, 0.75, 18]} />
          <meshStandardMaterial color="#faf7f0" roughness={0.5} />
        </mesh>

        {/* Right Arm (Waving Welcome Gesture) */}
        <group ref={armRef} position={[0.35, 0.36, 0]}>
          <mesh position={[0, -0.24, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.4, 8, 10]} />
            <meshStandardMaterial color="#faf7f0" roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.44, 0]}>
            <cylinderGeometry args={[0.082, 0.082, 0.04, 10]} />
            <meshStandardMaterial color="#ffd055" metalness={0.9} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group position={[-0.35, 0.36, 0]}>
          <mesh position={[0, -0.24, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.4, 8, 10]} />
            <meshStandardMaterial color="#faf7f0" roughness={0.45} />
          </mesh>
        </group>
      </group>

      {/* Greeting Soft Aura Light */}
      <pointLight
        position={[0, 1.6, 0.4]}
        distance={4.5}
        intensity={isNearby ? 1.8 : 0.8}
        color="#ffd768"
      />
    </group>
  );
};
