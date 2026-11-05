import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const RoyalFountain: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const waterRef = useRef<THREE.Mesh>(null);
  const waterJetRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (waterRef.current) {
      // Subtle surface shimmer
      waterRef.current.rotation.z = t * 0.08;
      (waterRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.8 + Math.sin(t * 3) * 0.05;
    }
    if (waterJetRef.current) {
      // Pulsing fountain jet
      waterJetRef.current.scale.y = 1 + Math.sin(t * 5) * 0.12;
    }
  });

  return (
    <group position={position}>
      {/* Octagonal Outer Basin */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[4.2, 4.6, 0.8, 8]} />
        <meshStandardMaterial color="#08382f" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Gold Basin Trim */}
      <mesh position={[0, 0.82, 0]}>
        <cylinderGeometry args={[4.3, 4.3, 0.1, 8]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Basin Water Pool */}
      <mesh ref={waterRef} position={[0, 0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.9, 32]} />
        <meshStandardMaterial
          color="#168b75"
          roughness={0.1}
          metalness={0.4}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Middle Tier Pedestal */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.9, 1.2, 1.4, 16]} />
        <meshStandardMaterial color="#ece6d8" roughness={0.35} />
      </mesh>

      {/* Middle Tier Basin */}
      <mesh position={[0, 2.0, 0]}>
        <cylinderGeometry args={[2.2, 1.6, 0.5, 16]} />
        <meshStandardMaterial color="#0b4337" roughness={0.3} />
      </mesh>
      {/* Middle Tier Gold Rim */}
      <mesh position={[0, 2.26, 0]}>
        <torusGeometry args={[2.2, 0.08, 8, 24]} />
        <meshStandardMaterial color="#edd28c" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Upper Spire */}
      <mesh position={[0, 2.8, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 1.2, 12]} />
        <meshStandardMaterial color="#dfb15b" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Central Water Jet */}
      <mesh ref={waterJetRef} position={[0, 3.6, 0]}>
        <coneGeometry args={[0.25, 1.2, 12]} />
        <meshStandardMaterial
          color="#a2f3e4"
          transparent
          opacity={0.7}
          roughness={0.1}
        />
      </mesh>

      {/* Soft Blue-Teal Water Glow Light */}
      <pointLight position={[0, 2.5, 0]} intensity={1.8} distance={8} color="#7fe3d3" />
    </group>
  );
};
