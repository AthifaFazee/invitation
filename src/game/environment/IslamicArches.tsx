import React, { useMemo } from 'react';
import * as THREE from 'three';
import {
  getMarbleTexture,
  getMarbleNormalTexture,
  getMarbleRoughnessTexture,
  getEmeraldZellijTexture,
} from './ProceduralTextures';

interface ArchProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  emeraldAccent?: boolean;
}

export const GrandIslamicArch: React.FC<ArchProps> = ({
  position,
  rotation = [0, 0, 0],
  width = 6,
  height = 7,
  emeraldAccent = true,
}) => {
  const pillarRadius = 0.44;
  const halfWidth = width / 2;
  const marbleTexture = useMemo(() => getMarbleTexture(), []);
  const marbleNormal = useMemo(() => getMarbleNormalTexture(), []);
  const marbleRoughness = useMemo(() => getMarbleRoughnessTexture(), []);
  const zellijTexture = useMemo(() => getEmeraldZellijTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      {/* Left Column (Fluted Marble) */}
      <mesh position={[-halfWidth, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[pillarRadius, pillarRadius * 1.12, height, 18]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.35, 0.35)}
          roughnessMap={marbleRoughness}
          color={emeraldAccent ? '#e8f2ef' : '#fcfaf5'}
          roughness={0.2}
          metalness={0.06}
        />
      </mesh>
      {/* Left Base Pedestal */}
      <mesh position={[-halfWidth, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.7, 1.25]} />
        <meshStandardMaterial color="#f0c252" metalness={0.88} roughness={0.18} />
      </mesh>
      {/* Left Capital (Muqarnas / Corinthian style tiered corbel) */}
      <mesh position={[-halfWidth, height - 0.25, 0]} castShadow>
        <boxGeometry args={[1.3, 0.55, 1.3]} />
        <meshStandardMaterial color="#ffd768" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Right Column (Fluted Marble) */}
      <mesh position={[halfWidth, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[pillarRadius, pillarRadius * 1.12, height, 18]} />
        <meshStandardMaterial
          map={marbleTexture}
          normalMap={marbleNormal}
          normalScale={new THREE.Vector2(0.35, 0.35)}
          roughnessMap={marbleRoughness}
          color={emeraldAccent ? '#e8f2ef' : '#fcfaf5'}
          roughness={0.2}
          metalness={0.06}
        />
      </mesh>
      {/* Right Base Pedestal */}
      <mesh position={[halfWidth, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.7, 1.25]} />
        <meshStandardMaterial color="#f0c252" metalness={0.88} roughness={0.18} />
      </mesh>
      {/* Right Capital */}
      <mesh position={[halfWidth, height - 0.25, 0]} castShadow>
        <boxGeometry args={[1.3, 0.55, 1.3]} />
        <meshStandardMaterial color="#ffd768" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Pointed Arch Crown Span with Zellij Mosaic */}
      <mesh position={[0, height + 0.65, 0]} castShadow>
        <boxGeometry args={[width + 1.3, 1.3, 0.85]} />
        <meshStandardMaterial
          map={emeraldAccent ? zellijTexture : marbleTexture}
          roughness={0.25}
        />
      </mesh>

      {/* Layered Outer Gold Arch Moldings */}
      <mesh position={[0, height + 0.12, 0]}>
        <torusGeometry args={[halfWidth, 0.28, 14, 28, Math.PI]} />
        <meshStandardMaterial color="#ffd86b" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Inner Scalloped Gold Arch Trim */}
      <mesh position={[0, height + 0.12, 0.12]}>
        <torusGeometry args={[halfWidth - 0.25, 0.12, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#f5ce62" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Decorative Gold Finial / Sarpech Peak */}
      <mesh position={[0, height + 1.7, 0]} castShadow>
        <coneGeometry args={[0.35, 0.9, 8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.15} />
      </mesh>
    </group>
  );
};

export const MinaretTower: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const marbleTexture = useMemo(() => getMarbleTexture(), []);
  const zellijTexture = useMemo(() => getEmeraldZellijTexture(), []);

  return (
    <group position={position}>
      {/* Octagonal Base with Zellij Inlay */}
      <mesh position={[0, 4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.65, 1.85, 8, 8]} />
        <meshStandardMaterial
          map={zellijTexture}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Base Gold Cornice */}
      <mesh position={[0, 8.1, 0]}>
        <cylinderGeometry args={[1.9, 1.6, 0.35, 8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.18} />
      </mesh>

      {/* Middle Shaft (Sunlit Carrara Marble) */}
      <mesh position={[0, 11.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.3, 1.5, 6, 16]} />
        <meshStandardMaterial
          map={marbleTexture}
          roughness={0.25}
          metalness={0.08}
        />
      </mesh>

      {/* Balcony / Gallery with Gold Muqarnas Bracket */}
      <mesh position={[0, 14.6, 0]} castShadow>
        <cylinderGeometry args={[1.85, 1.25, 1.2, 16]} />
        <meshStandardMaterial color="#f5ce62" metalness={0.88} roughness={0.18} />
      </mesh>

      {/* Upper Lantern Pavilion */}
      <mesh position={[0, 16.6, 0]} castShadow>
        <cylinderGeometry args={[1.1, 1.25, 2.8, 16]} />
        <meshStandardMaterial map={zellijTexture} roughness={0.35} />
      </mesh>

      {/* Brilliant Golden Onion Dome (Qubba) with Ribbed Geometry */}
      <mesh position={[0, 19.2, 0]} castShadow>
        <sphereGeometry args={[1.45, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.7]} />
        <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
      </mesh>

      {/* Gold Spire and Crescent Finial */}
      <mesh position={[0, 20.8, 0]}>
        <cylinderGeometry args={[0.08, 0.2, 1.6, 8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.95} />
      </mesh>
      <mesh position={[0, 21.6, 0]} rotation={[0, 0, 0.2]}>
        <torusGeometry args={[0.38, 0.065, 8, 16, Math.PI * 1.5]} />
        <meshStandardMaterial color="#ffe184" metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  );
};

export const MashrabiyaScreen: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
}> = ({ position, rotation = [0, 0, 0], width = 4, height = 3.5 }) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Outer carved wooden / emerald frame */}
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[width, height, 0.16]} />
        <meshStandardMaterial
          color="#0a4d3f"
          roughness={0.45}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Decorative gold lattice slats */}
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
        <mesh key={`v-${i}`} position={[x, height / 2, 0.03]} castShadow>
          <boxGeometry args={[0.09, height - 0.2, 0.08]} />
          <meshStandardMaterial color="#f5ce62" metalness={0.88} roughness={0.2} />
        </mesh>
      ))}
      {[-0.8, 0, 0.8].map((y, i) => (
        <mesh key={`h-${i}`} position={[0, height / 2 + y, 0.03]} castShadow>
          <boxGeometry args={[width - 0.2, 0.09, 0.08]} />
          <meshStandardMaterial color="#f5ce62" metalness={0.88} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
};

// Ornate Marble Balustrade Railing for realistic walkways
export const MarbleBalustrade: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
}> = ({ position, rotation = [0, 0, 0], length = 6 }) => {
  const marbleTexture = useMemo(() => getMarbleTexture(), []);
  const postsCount = Math.floor(length / 0.8);

  return (
    <group position={position} rotation={rotation}>
      {/* Top Handrail */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <boxGeometry args={[length, 0.15, 0.3]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.2} />
      </mesh>
      {/* Bottom Base Rail */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <boxGeometry args={[length, 0.24, 0.35]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.25} />
      </mesh>
      {/* Turned Baluster Posts */}
      {Array.from({ length: postsCount }).map((_, i) => {
        const x = -length / 2 + 0.4 + i * ((length - 0.8) / (postsCount - 1 || 1));
        return (
          <mesh key={`post-${i}`} position={[x, 0.54, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 0.65, 8]} />
            <meshStandardMaterial color="#f5ede0" roughness={0.3} />
          </mesh>
        );
      })}
    </group>
  );
};

// Carved Stone Planter Urn with Blooming White Roses & Foliage
export const RoyalFlowerUrn: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  return (
    <group position={position}>
      {/* Sculpted Marble Urn */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.3, 0.9, 12]} />
        <meshStandardMaterial color="#f7f2e6" roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <torusGeometry args={[0.52, 0.06, 8, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Lush Green Foliage Bush */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <sphereGeometry args={[0.58, 14, 14]} />
        <meshStandardMaterial color="#177054" roughness={0.65} />
      </mesh>
      {/* White Rose Blossoms */}
      {[
        [-0.25, 1.4, 0.2],
        [0.22, 1.35, -0.22],
        [0.0, 1.55, 0.1],
        [-0.28, 1.25, -0.2],
        [0.3, 1.3, 0.22],
      ].map((rosePos, i) => (
        <group key={`rose-${i}`} position={rosePos as [number, number, number]}>
          <mesh>
            <sphereGeometry args={[0.11, 8, 8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <sphereGeometry args={[0.04, 6, 6]} />
            <meshStandardMaterial color="#fff2aa" />
          </mesh>
        </group>
      ))}
    </group>
  );
};
