import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getWaterNormalTexture,
  getMarbleTexture,
  getMarbleNormalTexture,
  getMarbleRoughnessTexture,
} from './ProceduralTextures';

export const RoyalFountain: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const waterRef = useRef<THREE.Mesh>(null);
  const waterJetRef = useRef<THREE.Mesh>(null);
  const sprayParticlesRef = useRef<THREE.Points>(null);

  const waterNormal = useMemo(() => getWaterNormalTexture(), []);
  const marbleTexture = useMemo(() => getMarbleTexture(), []);
  const marbleNormal = useMemo(() => getMarbleNormalTexture(), []);
  const marbleRoughness = useMemo(() => getMarbleRoughnessTexture(), []);

  // Fountain spray droplets
  const [sprayPositions, sprayCount] = useMemo(() => {
    const count = 45;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = 3.5 + Math.random() * 1.2;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return [pos, count];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Animate water normal map for realistic ripple distortion
    if (waterNormal) {
      waterNormal.offset.x = (t * 0.05) % 1;
      waterNormal.offset.y = (t * 0.04) % 1;
    }

    if (waterRef.current) {
      (waterRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.88 + Math.sin(t * 3) * 0.04;
    }

    if (waterJetRef.current) {
      waterJetRef.current.scale.y = 1 + Math.sin(t * 6) * 0.12;
      waterJetRef.current.rotation.y = t * 0.5;
    }

    // Animate water spray droplets falling into basin
    if (sprayParticlesRef.current) {
      const positions = sprayParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < sprayCount; i++) {
        positions[i * 3 + 1] -= delta * 2.2;
        if (positions[i * 3 + 1] < 1.0) {
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * 0.6;
          positions[i * 3] = Math.cos(angle) * radius;
          positions[i * 3 + 1] = 4.2 + Math.random() * 0.6;
          positions[i * 3 + 2] = Math.sin(angle) * radius;
        }
      }
      sprayParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      {/* Octagonal Outer Basin (Ivory Carved Marble) */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[4.4, 4.8, 0.9, 8]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.4, 0.4)}
          roughnessMap={marbleRoughness}
          roughness={0.18}
          metalness={0.06}
        />
      </mesh>

      {/* Gold Basin Trim */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[4.5, 4.5, 0.12, 8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Realistic Sunlit Turquoise Water Pool */}
      <mesh ref={waterRef} position={[0, 0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.1, 32]} />
        <meshStandardMaterial
          color="#12a893"
          normalMap={waterNormal}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughness={0.04}
          metalness={0.55}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Middle Tier Pedestal (Sunlit Fluted Ivory Marble) */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.9, 1.25, 1.3, 16]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.4, 0.4)}
          roughnessMap={marbleRoughness}
          roughness={0.18}
          metalness={0.06}
        />
      </mesh>

      {/* Middle Tier Basin (Emerald Marble with Gold Rim) */}
      <mesh position={[0, 2.15, 0]} castShadow>
        <cylinderGeometry args={[2.3, 1.6, 0.55, 16]} />
        <meshStandardMaterial color="#0e5f4f" roughness={0.25} metalness={0.15} />
      </mesh>
      <mesh position={[0, 2.44, 0]}>
        <torusGeometry args={[2.3, 0.09, 12, 32]} />
        <meshStandardMaterial color="#ffd768" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Water Pool in Middle Tier */}
      <mesh position={[0, 2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 24]} />
        <meshStandardMaterial
          color="#18c2a8"
          normalMap={waterNormal}
          roughness={0.05}
          metalness={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Overspill Water Cascade (Upper tier to lower basin) */}
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[2.15, 2.25, 1.0, 16, 1, true]} />
        <meshStandardMaterial
          color="#a2f7eb"
          transparent
          opacity={0.35}
          roughness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Upper Spire with Carved Floral Bud */}
      <mesh position={[0, 3.0, 0]}>
        <cylinderGeometry args={[0.35, 0.6, 1.4, 12]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Central Water Jet */}
      <mesh ref={waterJetRef} position={[0, 3.9, 0]}>
        <coneGeometry args={[0.3, 1.4, 16]} />
        <meshStandardMaterial
          color="#b8fff5"
          transparent
          opacity={0.8}
          roughness={0.04}
        />
      </mesh>

      {/* Water Spray Droplets */}
      <points ref={sprayParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={sprayCount}
            array={sprayPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color="#d5ffff"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Sparkling Water Light Glow */}
      <pointLight position={[0, 2.6, 0]} intensity={1.8} distance={10} color="#7febe0" />
    </group>
  );
};
