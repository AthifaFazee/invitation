import React from 'react';
import * as THREE from 'three';

interface GrandEntranceStairsProps {
  marbleTexture?: THREE.Texture | null;
}

/**
 * GrandEntranceStairs
 * A majestic flight of marble stairs covered with an authentic stepped royal red carpet,
 * gold step nosing, polished brass stanchion posts, and scarlet velvet ropes.
 * Connects the arrival driveway (y=0) to the elevated grand gate terrace (y=0.8)
 * and descends gracefully into the central courtyard.
 */
export const GrandEntranceStairs: React.FC<GrandEntranceStairsProps> = ({ marbleTexture }) => {
  // Steps configuration: 5 steps ascending from z=37.0 to z=33.5, each 0.16m high
  const stepCount = 5;
  const stepRise = 0.16; // 5 * 0.16 = 0.80m total elevation
  const stepTread = 0.70; // 5 * 0.70 = 3.5m total run
  const stairWidth = 7.6;
  const carpetWidth = 5.2;

  // Stanchion posts positions along outer staircase
  const stanchionZPositions = [36.9, 35.5, 34.1, 32.7];

  return (
    <group>
      {/* =========================================================================
          1. OUTSIDE GRAND STAIRS (Ascending from Driveway y=0 to Gate Terrace y=0.8)
      ========================================================================== */}
      {/* 5 Stepped Marble Platforms */}
      {Array.from({ length: stepCount }).map((_, idx) => {
        const stepNum = idx + 1;
        const currentY = (stepNum * stepRise) / 2;
        const height = stepNum * stepRise;
        // z position runs from 36.65 down to 33.85
        const zPos = 37.0 - idx * stepTread - stepTread / 2;

        return (
          <group key={`entrance-step-${idx}`}>
            {/* Marble Step Base */}
            <mesh position={[0, currentY, zPos]} castShadow receiveShadow>
              <boxGeometry args={[stairWidth, height, stepTread]} />
              <meshStandardMaterial
                map={marbleTexture || undefined}
                color={marbleTexture ? '#ffffff' : '#f5f3ee'}
                roughness={0.25}
              />
            </mesh>

            {/* Step Gold Nosing / Bullnose Trim on Edge */}
            <mesh position={[0, height, zPos + stepTread / 2]}>
              <boxGeometry args={[stairWidth + 0.04, 0.03, 0.04]} />
              <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.15} />
            </mesh>

            {/* Stepped Red Carpet Section (Tread) */}
            <mesh
              position={[0, height + 0.005, zPos]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[carpetWidth, stepTread]} />
              <meshStandardMaterial color="#8b1420" roughness={0.7} />
            </mesh>

            {/* Stepped Red Carpet Section (Riser face) */}
            <mesh position={[0, height - stepRise / 2, zPos + stepTread / 2 + 0.002]}>
              <planeGeometry args={[carpetWidth, stepRise]} />
              <meshStandardMaterial color="#7a101b" roughness={0.75} />
            </mesh>

            {/* Red Carpet Gold Bullion Fringe on Left and Right Edges */}
            <mesh position={[-carpetWidth / 2, height + 0.01, zPos]}>
              <boxGeometry args={[0.08, 0.01, stepTread]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
            </mesh>
            <mesh position={[carpetWidth / 2, height + 0.01, zPos]}>
              <boxGeometry args={[0.08, 0.01, stepTread]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>
        );
      })}

      {/* Extended Arrival Driveway Red Carpet Runner (from z=45.0 to z=37.0) */}
      <mesh
        position={[0, 0.015, 41.0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[carpetWidth, 8.0]} />
        <meshStandardMaterial color="#8b1420" roughness={0.7} />
      </mesh>
      {/* Gold Border Piping on Driveway Carpet */}
      <mesh position={[-carpetWidth / 2, 0.02, 41.0]}>
        <boxGeometry args={[0.08, 0.01, 8.0]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[carpetWidth / 2, 0.02, 41.0]}>
        <boxGeometry args={[0.08, 0.01, 8.0]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* =========================================================================
          2. ELEVATED GRAND GATE TERRACE (Platform at y=0.8, z=31.5 to 33.5)
      ========================================================================== */}
      {/* Terrace Base Substructure */}
      <mesh position={[0, 0.4, 32.5]} castShadow receiveShadow>
        <boxGeometry args={[14.0, 0.8, 2.0]} />
        <meshStandardMaterial
          map={marbleTexture || undefined}
          color={marbleTexture ? '#ffffff' : '#f5f3ee'}
          roughness={0.25}
        />
      </mesh>

      {/* Terrace Top Red Carpet Floor */}
      <mesh
        position={[0, 0.805, 32.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[carpetWidth, 2.0]} />
        <meshStandardMaterial color="#8b1420" roughness={0.7} />
      </mesh>
      <mesh position={[-carpetWidth / 2, 0.81, 32.5]}>
        <boxGeometry args={[0.08, 0.01, 2.0]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[carpetWidth / 2, 0.81, 32.5]}>
        <boxGeometry args={[0.08, 0.01, 2.0]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* =========================================================================
          3. INSIDE COURTYARD DESCENT STAIRS (Descending from y=0.8 to y=0.0)
      ========================================================================== */}
      {Array.from({ length: stepCount }).map((_, idx) => {
        const stepNum = stepCount - idx;
        const currentY = (stepNum * stepRise) / 2;
        const height = stepNum * stepRise;
        // z position runs from 31.15 down to 28.35
        const zPos = 31.5 - idx * stepTread - stepTread / 2;

        return (
          <group key={`courtyard-descent-step-${idx}`}>
            <mesh position={[0, currentY, zPos]} castShadow receiveShadow>
              <boxGeometry args={[stairWidth, height, stepTread]} />
              <meshStandardMaterial
                map={marbleTexture || undefined}
                color={marbleTexture ? '#ffffff' : '#f5f3ee'}
                roughness={0.25}
              />
            </mesh>

            <mesh position={[0, height, zPos - stepTread / 2]}>
              <boxGeometry args={[stairWidth + 0.04, 0.03, 0.04]} />
              <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.15} />
            </mesh>

            {/* Stepped Red Carpet Section */}
            <mesh
              position={[0, height + 0.005, zPos]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <planeGeometry args={[carpetWidth, stepTread]} />
              <meshStandardMaterial color="#8b1420" roughness={0.7} />
            </mesh>
            <mesh position={[0, height - stepRise / 2, zPos - stepTread / 2 - 0.002]}>
              <planeGeometry args={[carpetWidth, stepRise]} />
              <meshStandardMaterial color="#7a101b" roughness={0.75} />
            </mesh>

            {/* Carpet Gold Edging */}
            <mesh position={[-carpetWidth / 2, height + 0.01, zPos]}>
              <boxGeometry args={[0.08, 0.01, stepTread]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
            </mesh>
            <mesh position={[carpetWidth / 2, height + 0.01, zPos]}>
              <boxGeometry args={[0.08, 0.01, stepTread]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>
        );
      })}

      {/* =========================================================================
          4. POLISHED GOLD BRASS STANCHION POSTS & RED VELVET SWAG ROPES
      ========================================================================== */}
      {stanchionZPositions.map((z, sIdx) => {
        // Calculate appropriate height for stanchion based on stair incline
        const progress = Math.max(0, Math.min(1, (37.0 - z) / 3.5));
        const baseY = progress * 0.8;

        return (
          <React.Fragment key={`stanchion-pair-${sIdx}`}>
            {/* Left Stanchion Post */}
            <group position={[-2.8, baseY, z]}>
              {/* Heavy Tiered Round Brass Base */}
              <mesh position={[0, 0.03, 0]}>
                <cylinderGeometry args={[0.18, 0.22, 0.06, 20]} />
                <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
              </mesh>
              {/* Vertical Polished Brass Pole */}
              <mesh position={[0, 0.48, 0]}>
                <cylinderGeometry args={[0.032, 0.032, 0.9, 16]} />
                <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.12} />
              </mesh>
              {/* Spherical Crown Finial */}
              <mesh position={[0, 0.96, 0]}>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial color="#ffd055" metalness={0.98} roughness={0.1} />
              </mesh>
            </group>

            {/* Right Stanchion Post */}
            <group position={[2.8, baseY, z]}>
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
        );
      })}

      {/* Swagged Red Velvet Ropes connecting stanchions */}
      {stanchionZPositions.slice(0, -1).map((zStart, rIdx) => {
        const zEnd = stanchionZPositions[rIdx + 1];
        const progStart = (37.0 - zStart) / 3.5;
        const progEnd = (37.0 - zEnd) / 3.5;
        const yStart = progStart * 0.8 + 0.82;
        const yEnd = progEnd * 0.8 + 0.82;

        const midZ = (zStart + zEnd) / 2;
        const midY = (yStart + yEnd) / 2 - 0.12; // Catenary sag
        const deltaZ = zEnd - zStart;
        const deltaY = yEnd - yStart;
        const length = Math.sqrt(deltaZ * deltaZ + deltaY * deltaY);
        const angleX = Math.atan2(deltaY, deltaZ);

        return (
          <React.Fragment key={`rope-segment-${rIdx}`}>
            {/* Left Velvet Rope */}
            <group position={[-2.8, midY, midZ]} rotation={[angleX, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.024, 0.024, length, 12]} />
                <meshStandardMaterial color="#9e1122" roughness={0.8} />
              </mesh>
            </group>

            {/* Right Velvet Rope */}
            <group position={[2.8, midY, midZ]} rotation={[angleX, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.024, 0.024, length, 12]} />
                <meshStandardMaterial color="#9e1122" roughness={0.8} />
              </mesh>
            </group>
          </React.Fragment>
        );
      })}

      {/* =========================================================================
          5. STAIRCASE SIDE MARBLE BALUSTRADES & ORNATE BRASS LANTERNS
      ========================================================================== */}
      {/* Left Stepped Balustrade */}
      <group position={[-4.05, 0, 35.0]}>
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 1.3, 4.4]} />
          <meshStandardMaterial color="#f0ede6" roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.32, 0]}>
          <boxGeometry args={[0.48, 0.08, 4.45]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
        {/* Moroccan Brass Lantern on lower pedestal */}
        <group position={[0, 1.45, 1.9]}>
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

      {/* Right Stepped Balustrade */}
      <group position={[4.05, 0, 35.0]}>
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 1.3, 4.4]} />
          <meshStandardMaterial color="#f0ede6" roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.32, 0]}>
          <boxGeometry args={[0.48, 0.08, 4.45]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
        {/* Moroccan Brass Lantern on lower pedestal */}
        <group position={[0, 1.45, 1.9]}>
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
