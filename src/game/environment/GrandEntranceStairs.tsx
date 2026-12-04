import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getRoyalCarpetTexture, getRoyalCarpetNormalTexture } from './ProceduralTextures';

interface GrandEntranceStairsProps {
  marbleTexture?: THREE.Texture | null;
}

/**
 * GrandEntranceStairs (Grand Royal Red Carpet Promenade)
 * A seamless, flat, level royal red carpet promenade connecting the arrival forecourt
 * directly through the Grand Islamic Gate into the palace courtyard (all at ground y=0).
 * Features rich crimson velvet carpet, gold bullion fringe, polished brass stanchion posts,
 * scarlet velvet ropes, and warm glowing Moroccan lanterns with zero vertical step jitter.
 */
export const GrandEntranceStairs: React.FC<GrandEntranceStairsProps> = ({ marbleTexture }) => {
  const carpetWidth = 5.6;
  const runnerLength = 25.0; // from z=47.0 down to z=22.0
  const runnerCenterZ = 34.5; // (47 + 22) / 2

  const carpetTexture = useMemo(() => getRoyalCarpetTexture(), []);
  const carpetNormal = useMemo(() => getRoyalCarpetNormalTexture(), []);

  // Stanchion posts along both flanks of the red carpet
  const stanchionZPositions = [45.0, 40.5, 36.5, 32.5, 28.5, 24.5];
  const stanchionX = 3.1; // wide 6.2m open corridor

  return (
    <group>
      {/* =========================================================================
          1. SEAMLESS ROYAL RED CARPET PROMENADE (Level at y=0.015)
      ========================================================================== */}
      {/* Main Crimson Velvet Red Carpet Runner */}
      <mesh
        position={[0, 0.015, runnerCenterZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[carpetWidth, runnerLength]} />
        <meshStandardMaterial
          map={carpetTexture}
          normalMap={carpetNormal}
          normalScale={new THREE.Vector2(0.6, 0.6)}
          roughness={0.62}
        />
      </mesh>

      {/* Gold Bullion Piping / Border Fringe on Left and Right Edges */}
      <mesh position={[-carpetWidth / 2, 0.02, runnerCenterZ]}>
        <boxGeometry args={[0.08, 0.012, runnerLength]} />
        <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.16} />
      </mesh>
      <mesh position={[carpetWidth / 2, 0.02, runnerCenterZ]}>
        <boxGeometry args={[0.08, 0.012, runnerLength]} />
        <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.16} />
      </mesh>

      {/* Subtle Inlaid Gold Decorative Threshold Lines every 4 meters */}
      {[44.0, 40.0, 36.0, 32.0, 28.0, 24.0].map((lineZ) => (
        <mesh key={`gold-inlay-${lineZ}`} position={[0, 0.022, lineZ]}>
          <boxGeometry args={[carpetWidth - 0.16, 0.005, 0.06]} />
          <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Marble Border Plinth Along Outer Edges */}
      <mesh position={[-carpetWidth / 2 - 0.2, 0.01, runnerCenterZ]} receiveShadow>
        <boxGeometry args={[0.32, 0.02, runnerLength]} />
        <meshStandardMaterial
          map={marbleTexture || undefined}
          color={marbleTexture ? '#ffffff' : '#f5f3ee'}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[carpetWidth / 2 + 0.2, 0.01, runnerCenterZ]} receiveShadow>
        <boxGeometry args={[0.32, 0.02, runnerLength]} />
        <meshStandardMaterial
          map={marbleTexture || undefined}
          color={marbleTexture ? '#ffffff' : '#f5f3ee'}
          roughness={0.28}
        />
      </mesh>

      {/* =========================================================================
          2. POLISHED BRASS STANCHION POSTS & SCARLET VELVET ROPES (All Level y=0)
      ========================================================================== */}
      {stanchionZPositions.map((z, sIdx) => (
        <React.Fragment key={`stanchion-pair-${sIdx}`}>
          {/* Left Stanchion Post */}
          <group position={[-stanchionX, 0, z]}>
            <mesh position={[0, 0.03, 0]}>
              <cylinderGeometry args={[0.18, 0.22, 0.06, 20]} />
              <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0.48, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.9, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0.96, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.98} roughness={0.1} />
            </mesh>
          </group>

          {/* Right Stanchion Post */}
          <group position={[stanchionX, 0, z]}>
            <mesh position={[0, 0.03, 0]}>
              <cylinderGeometry args={[0.18, 0.22, 0.06, 20]} />
              <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0.48, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.9, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0.96, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.98} roughness={0.1} />
            </mesh>
          </group>
        </React.Fragment>
      ))}

      {/* Swagged Scarlet Velvet Ropes Connecting Stanchions */}
      {stanchionZPositions.slice(0, -1).map((zStart, rIdx) => {
        const zEnd = stanchionZPositions[rIdx + 1];
        const midZ = (zStart + zEnd) / 2;
        const length = Math.abs(zStart - zEnd);
        const ropeY = 0.72; // slight natural catenary droop below stanchion ball

        return (
          <React.Fragment key={`rope-segment-${rIdx}`}>
            {/* Left Velvet Rope */}
            <group position={[-stanchionX, ropeY, midZ]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.024, 0.024, length, 12]} />
                <meshStandardMaterial color="#9e1122" roughness={0.8} />
              </mesh>
            </group>

            {/* Right Velvet Rope */}
            <group position={[stanchionX, ropeY, midZ]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.024, 0.024, length, 12]} />
                <meshStandardMaterial color="#9e1122" roughness={0.8} />
              </mesh>
            </group>
          </React.Fragment>
        );
      })}

      {/* =========================================================================
          3. GATE ENTRANCE BALUSTRADE PEDESTALS & MOROCCAN LANTERNS
      ========================================================================== */}
      {/* Left Entrance Pedestal */}
      <group position={[-3.95, 0, 34.5]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.9, 4.0]} />
          <meshStandardMaterial
            map={marbleTexture || undefined}
            color={marbleTexture ? '#ffffff' : '#f0ede6'}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[0.48, 0.06, 4.05]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
        {/* Moroccan Brass Lantern */}
        <group position={[0, 1.05, 1.6]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.16, 0.35, 8]} />
            <meshStandardMaterial color="#d49b29" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <coneGeometry args={[0.16, 0.2, 8]} />
            <meshStandardMaterial color="#d49b29" metalness={0.9} roughness={0.2} />
          </mesh>
          <pointLight color="#fff0c0" intensity={0.6} distance={5} />
        </group>
      </group>

      {/* Right Entrance Pedestal */}
      <group position={[3.95, 0, 34.5]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.9, 4.0]} />
          <meshStandardMaterial
            map={marbleTexture || undefined}
            color={marbleTexture ? '#ffffff' : '#f0ede6'}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[0.48, 0.06, 4.05]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
        {/* Moroccan Brass Lantern */}
        <group position={[0, 1.05, 1.6]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.16, 0.35, 8]} />
            <meshStandardMaterial color="#d49b29" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <coneGeometry args={[0.16, 0.2, 8]} />
            <meshStandardMaterial color="#d49b29" metalness={0.9} roughness={0.2} />
          </mesh>
          <pointLight color="#fff0c0" intensity={0.6} distance={5} />
        </group>
      </group>
    </group>
  );
};
