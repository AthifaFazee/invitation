import React from 'react';
import * as THREE from 'three';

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
  const pillarRadius = 0.42;
  const halfWidth = width / 2;

  return (
    <group position={position} rotation={rotation}>
      {/* Left Pillar */}
      <mesh position={[-halfWidth, height / 2, 0]}>
        <cylinderGeometry args={[pillarRadius, pillarRadius * 1.15, height, 16]} />
        <meshStandardMaterial
          color={emeraldAccent ? '#0e5f4f' : '#f9f6ed'}
          roughness={0.25}
          metalness={0.1}
        />
      </mesh>
      {/* Left Pillar Base & Capital */}
      <mesh position={[-halfWidth, 0.3, 0]}>
        <boxGeometry args={[1.2, 0.6, 1.2]} />
        <meshStandardMaterial color="#f0c252" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[-halfWidth, height - 0.2, 0]}>
        <boxGeometry args={[1.2, 0.5, 1.2]} />
        <meshStandardMaterial color="#ffd768" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Right Pillar */}
      <mesh position={[halfWidth, height / 2, 0]}>
        <cylinderGeometry args={[pillarRadius, pillarRadius * 1.15, height, 16]} />
        <meshStandardMaterial
          color={emeraldAccent ? '#0e5f4f' : '#f9f6ed'}
          roughness={0.25}
          metalness={0.1}
        />
      </mesh>
      {/* Right Pillar Base & Capital */}
      <mesh position={[halfWidth, 0.3, 0]}>
        <boxGeometry args={[1.2, 0.6, 1.2]} />
        <meshStandardMaterial color="#f0c252" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[halfWidth, height - 0.2, 0]}>
        <boxGeometry args={[1.2, 0.5, 1.2]} />
        <meshStandardMaterial color="#ffd768" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Pointed Arch Crown Span */}
      <mesh position={[0, height + 0.6, 0]}>
        <boxGeometry args={[width + 1.2, 1.2, 0.8]} />
        <meshStandardMaterial color="#0b5243" roughness={0.3} />
      </mesh>

      {/* Gold Arch Trim Spandrel */}
      <mesh position={[0, height + 0.1, 0]}>
        <torusGeometry args={[halfWidth, 0.25, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#ffd86b" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Decorative Gold Finial on Arch Peak */}
      <mesh position={[0, height + 1.6, 0]}>
        <coneGeometry args={[0.3, 0.8, 8]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.15} />
      </mesh>
    </group>
  );
};

export const MinaretTower: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Octagonal Base */}
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[1.6, 1.8, 8, 8]} />
        <meshStandardMaterial color="#0e5f4f" roughness={0.35} />
      </mesh>

      {/* Middle Shaft (Warm Sunlit Ivory Sandstone) */}
      <mesh position={[0, 11, 0]}>
        <cylinderGeometry args={[1.3, 1.5, 6, 16]} />
        <meshStandardMaterial color="#f7f2e6" roughness={0.25} />
      </mesh>

      {/* Balcony / Gallery */}
      <mesh position={[0, 14.5, 0]}>
        <cylinderGeometry args={[1.8, 1.2, 1.2, 16]} />
        <meshStandardMaterial color="#f5ce62" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Upper Lantern Pavilion */}
      <mesh position={[0, 16.5, 0]}>
        <cylinderGeometry args={[1.1, 1.2, 2.8, 16]} />
        <meshStandardMaterial color="#0b5243" roughness={0.4} />
      </mesh>

      {/* Brilliant Golden Onion Dome (Qubba) */}
      <mesh position={[0, 19, 0]}>
        <sphereGeometry args={[1.4, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.7]} />
        <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Crescent Finial */}
      <mesh position={[0, 21, 0]} rotation={[0, 0, 0.2]}>
        <torusGeometry args={[0.35, 0.06, 8, 16, Math.PI * 1.5]} />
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
      {/* Outer carved frame */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, 0.15]} />
        <meshStandardMaterial
          color="#0a4d3f"
          roughness={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Decorative gold lattice slats */}
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
        <mesh key={`v-${i}`} position={[x, height / 2, 0.02]}>
          <boxGeometry args={[0.08, height - 0.2, 0.08]} />
          <meshStandardMaterial color="#f5ce62" metalness={0.88} roughness={0.2} />
        </mesh>
      ))}
      {[-0.8, 0, 0.8].map((y, i) => (
        <mesh key={`h-${i}`} position={[0, height / 2 + y, 0.02]}>
          <boxGeometry args={[width - 0.2, 0.08, 0.08]} />
          <meshStandardMaterial color="#f5ce62" metalness={0.88} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
};
