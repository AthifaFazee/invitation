import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LanternProps {
  position: [number, number, number];
  scale?: number;
  lightDistance?: number;
  lightIntensity?: number;
  highlighted?: boolean;
}

export const ArabianLantern: React.FC<LanternProps> = ({
  position,
  scale = 1,
  lightDistance = 6,
  lightIntensity = 1.0,
  highlighted = false,
}) => {
  const lightRef = useRef<THREE.PointLight>(null);
  const lanternRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (lightRef.current) {
      // Natural flame flicker
      lightRef.current.intensity =
        lightIntensity * (0.9 + Math.sin(t * 7 + position[0]) * 0.08 + Math.cos(t * 11) * 0.05);
    }
    if (lanternRef.current) {
      // Gentle hanging sway
      lanternRef.current.rotation.z = Math.sin(t * 1.5 + position[0]) * 0.03;
      lanternRef.current.rotation.x = Math.cos(t * 1.2 + position[2]) * 0.02;
    }
  });

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Hanging Chain */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
        <meshStandardMaterial color="#8c6a2c" metalness={0.9} roughness={0.3} />
      </mesh>

      <group ref={lanternRef} position={[0, 0.6, 0]}>
        {/* Top Gold Cap */}
        <mesh position={[0, 0.55, 0]}>
          <coneGeometry args={[0.3, 0.4, 6]} />
          <meshStandardMaterial
            color={highlighted ? '#fff3ba' : '#dfb15b'}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Pierced Glass Chamber */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.26, 0.22, 0.55, 6]} />
          <meshStandardMaterial
            color="#ffe299"
            emissive="#df9429"
            emissiveIntensity={highlighted ? 1.2 : 0.8}
            transparent
            opacity={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Lower Base Point */}
        <mesh position={[0, -0.25, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.24, 0.35, 6]} />
          <meshStandardMaterial
            color={highlighted ? '#fff3ba' : '#dfb15b'}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Bottom Finial Bead */}
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#edd28c" metalness={0.95} />
        </mesh>

        {/* Warm Amber Point Light */}
        <pointLight
          ref={lightRef}
          position={[0, 0.15, 0]}
          color="#ffb84d"
          distance={lightDistance}
          intensity={lightIntensity}
        />
      </group>
    </group>
  );
};

export const PathLanternPedestal: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  return (
    <group position={position}>
      {/* Marble Pedestal */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.25, 0.35, 1.2, 8]} />
        <meshStandardMaterial color="#0b3e34" roughness={0.4} />
      </mesh>
      {/* Pedestal Gold Rim */}
      <mesh position={[0, 1.22, 0]}>
        <boxGeometry args={[0.55, 0.08, 0.55]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Lantern Mounted On Top */}
      <ArabianLantern position={[0, 1.4, 0]} scale={0.7} lightDistance={5} lightIntensity={0.8} />
    </group>
  );
};
