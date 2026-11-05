import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const RoyalFountain: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const waterRef = useRef<THREE.Mesh>(null);
  const waterJetRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.rotation.z = t * 0.08;
      (waterRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.88 + Math.sin(t * 3) * 0.04;
    }
    if (waterJetRef.current) {
      waterJetRef.current.scale.y = 1 + Math.sin(t * 5) * 0.12;
    }
  });

  return (
    <group position={position}>
      {/* Octagonal Outer Basin (Ivory & Emerald Marble) */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[4.2, 4.6, 0.8, 8]} />
        <meshStandardMaterial color="#f7f2e6" roughness={0.2} metalness={0.1} />
      </mesh>

      {/* Gold Basin Trim */}
      <mesh position={[0, 0.82, 0]}>
        <cylinderGeometry args={[4.3, 4.3, 0.1, 8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Basin Sparkling Sunlit Turquoise Water Pool */}
      <mesh ref={waterRef} position={[0, 0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.9, 32]} />
        <meshStandardMaterial
          color="#1ecbb2"
          roughness={0.08}
          metalness={0.5}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Middle Tier Pedestal (Sunlit Ivory) */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.9, 1.2, 1.4, 16]} />
        <meshStandardMaterial color="#faf6ee" roughness={0.2} />
      </mesh>

      {/* Middle Tier Basin (Emerald Marble) */}
      <mesh position={[0, 2.0, 0]}>
        <cylinderGeometry args={[2.2, 1.6, 0.5, 16]} />
        <meshStandardMaterial color="#0e5f4f" roughness={0.25} />
      </mesh>
      {/* Middle Tier Gold Rim */}
      <mesh position={[0, 2.26, 0]}>
        <torusGeometry args={[2.2, 0.08, 8, 24]} />
        <meshStandardMaterial color="#ffd768" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Upper Spire */}
      <mesh position={[0, 2.8, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 1.2, 12]} />
        <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Central Water Jet */}
      <mesh ref={waterJetRef} position={[0, 3.6, 0]}>
        <coneGeometry args={[0.25, 1.2, 12]} />
        <meshStandardMaterial
          color="#95f9ea"
          transparent
          opacity={0.75}
          roughness={0.05}
        />
      </mesh>

      {/* Sparkling Water Light Glow */}
      <pointLight position={[0, 2.5, 0]} intensity={1.5} distance={10} color="#7febe0" />
    </group>
  );
};
