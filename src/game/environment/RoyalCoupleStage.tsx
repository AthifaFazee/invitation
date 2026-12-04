import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WEDDING_CONFIG } from '../../config/wedding';

interface RoyalCoupleStageProps {
  position: [number, number, number];
  isNearby: boolean;
  isUnlocked?: boolean;
}

/**
 * Royal Bride & Groom seated majestically on the stage thrones.
 * Features:
 * - Royal groom in ivory raw silk sherwani with gold zardozi embroidery, safa turban, and maroon stole
 * - Royal bride in radiant crimson and rose-gold lehenga with ornate veil, kundan jewelry, and bridal rose bouquet
 * - Smooth breathing, head turning towards the player, and welcoming "Adab / Salam" greeting gestures
 * - Dynamic proximity illumination and interactive golden halo
 */
export const RoyalCoupleStage: React.FC<RoyalCoupleStageProps> = ({
  position,
  isNearby = false,
  isUnlocked = false,
}) => {
  const groomGroupRef = useRef<THREE.Group>(null);
  const groomHeadRef = useRef<THREE.Group>(null);
  const groomRightArmRef = useRef<THREE.Group>(null);

  const brideGroupRef = useRef<THREE.Group>(null);
  const brideHeadRef = useRef<THREE.Group>(null);
  const brideArmRef = useRef<THREE.Group>(null);

  const haloRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Subtle natural breathing motion
    if (groomGroupRef.current) {
      groomGroupRef.current.position.y = 0.66 + Math.sin(t * 1.8) * 0.008;
    }
    if (brideGroupRef.current) {
      brideGroupRef.current.position.y = 0.66 + Math.sin(t * 1.8 + 0.4) * 0.008;
    }

    // Interactive awareness: Groom & Bride acknowledge approaching guests
    if (groomHeadRef.current) {
      const targetGroomHeadY = isNearby ? 0.12 : Math.sin(t * 0.6) * 0.04;
      const targetGroomHeadX = isNearby ? 0.06 : 0;
      groomHeadRef.current.rotation.y = THREE.MathUtils.damp(
        groomHeadRef.current.rotation.y,
        targetGroomHeadY,
        6.0,
        delta
      );
      groomHeadRef.current.rotation.x = THREE.MathUtils.damp(
        groomHeadRef.current.rotation.x,
        targetGroomHeadX,
        6.0,
        delta
      );
    }

    if (groomRightArmRef.current) {
      // Groom raises right hand in respectful traditional "Adab / Salam" greeting
      const targetArmX = isNearby ? -0.85 : -0.35;
      const targetArmZ = isNearby ? 0.35 : 0.08;
      groomRightArmRef.current.rotation.x = THREE.MathUtils.damp(
        groomRightArmRef.current.rotation.x,
        targetArmX,
        5.0,
        delta
      );
      groomRightArmRef.current.rotation.z = THREE.MathUtils.damp(
        groomRightArmRef.current.rotation.z,
        targetArmZ,
        5.0,
        delta
      );
    }

    if (brideHeadRef.current) {
      const targetBrideHeadY = isNearby ? -0.12 : Math.sin(t * 0.6 + 1) * 0.04;
      const targetBrideHeadX = isNearby ? 0.05 : 0;
      brideHeadRef.current.rotation.y = THREE.MathUtils.damp(
        brideHeadRef.current.rotation.y,
        targetBrideHeadY,
        6.0,
        delta
      );
      brideHeadRef.current.rotation.x = THREE.MathUtils.damp(
        brideHeadRef.current.rotation.x,
        targetBrideHeadX,
        6.0,
        delta
      );
    }

    if (brideArmRef.current) {
      const targetBrideArmX = isNearby ? -0.58 : -0.48;
      brideArmRef.current.rotation.x = THREE.MathUtils.damp(
        brideArmRef.current.rotation.x,
        targetBrideArmX,
        5.0,
        delta
      );
    }

    if (haloRef.current) {
      haloRef.current.rotation.y = t * 1.2;
    }
  });

  return (
    <group position={position}>
      {/* =========================================================================
          1. THE ROYAL GROOM (Seated on Left Throne: x = -1.0)
      ========================================================================== */}
      <group position={[-1.0, 0, 0]}>
        <group ref={groomGroupRef} position={[0, 0.66, 0.05]}>
          {/* Groom Head, Facial Features & Ceremonial Safa Turban */}
          <group ref={groomHeadRef} position={[0, 0.76, 0]}>
            {/* Handsome Warm Face */}
            <mesh castShadow>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color="#e5cbb3" roughness={0.4} />
            </mesh>

            {/* Groom Gentle Smiling Eyes */}
            <mesh position={[-0.065, 0.03, 0.195]}>
              <sphereGeometry args={[0.02, 6, 6]} />
              <meshStandardMaterial color="#2a1a12" />
            </mesh>
            <mesh position={[0.065, 0.03, 0.195]}>
              <sphereGeometry args={[0.02, 6, 6]} />
              <meshStandardMaterial color="#2a1a12" />
            </mesh>

            {/* Royal Ceremonial Ivory & Gold Safa (Turban) */}
            <group position={[0, 0.08, -0.02]}>
              {/* Turban Dome Body */}
              <mesh castShadow>
                <sphereGeometry args={[0.248, 16, 16]} />
                <meshStandardMaterial color="#faf5ea" roughness={0.5} />
              </mesh>
              {/* Gold Embroidered Swirl Bands (Pheta Wraps) */}
              <mesh position={[0, -0.04, 0.04]} rotation={[0.1, 0, 0]}>
                <torusGeometry args={[0.245, 0.04, 8, 20]} />
                <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
              </mesh>
              <mesh position={[0, 0.04, 0.02]} rotation={[-0.08, 0, 0]}>
                <torusGeometry args={[0.235, 0.035, 8, 20]} />
                <meshStandardMaterial color="#f3d078" metalness={0.88} roughness={0.2} />
              </mesh>
              {/* Turban Fan Crest (Turra / Shamla) */}
              <mesh position={[0, 0.28, 0.04]} rotation={[-0.1, 0, 0]}>
                <cylinderGeometry args={[0.12, 0.02, 0.22, 12]} />
                <meshStandardMaterial color="#faf5ea" roughness={0.5} />
              </mesh>
              {/* Royal Emerald & Diamond Brooch (Sarpech / Kalgi) */}
              <mesh position={[0, 0.14, 0.24]}>
                <cylinderGeometry args={[0.035, 0.035, 0.015, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
              {/* Emerald Gem Centerpiece */}
              <mesh position={[0, 0.14, 0.255]}>
                <octahedronGeometry args={[0.022]} />
                <meshStandardMaterial color="#0c6351" roughness={0.1} metalness={0.8} />
              </mesh>
              {/* White Pearl Strand hanging on Turban */}
              <mesh position={[0.1, 0.05, 0.22]} rotation={[0, 0, 0.4]}>
                <torusGeometry args={[0.08, 0.012, 6, 12, Math.PI]} />
                <meshStandardMaterial color="#ffffff" metalness={0.3} roughness={0.2} />
              </mesh>
            </group>
          </group>

          {/* Groom Sherwani Bodice (Ivory Raw Silk with Gold Zardozi Embroidery) */}
          <group position={[0, 0.16, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.27, 0.33, 0.82, 16]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.38} />
            </mesh>
            {/* Mandarin Collar */}
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.18, 0.19, 0.1, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} />
            </mesh>
            {/* Central Gold Zardozi Placket & Buttons */}
            <mesh position={[0, 0.08, 0.25]}>
              <boxGeometry args={[0.06, 0.72, 0.03]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
            </mesh>
            {/* 5 Tiny Pearl-Gold Buttons */}
            {[-0.18, -0.09, 0, 0.09, 0.18].map((by, bi) => (
              <mesh key={`groom-btn-${bi}`} position={[0, 0.12 + by, 0.27]}>
                <sphereGeometry args={[0.014, 6, 6]} />
                <meshStandardMaterial color="#ffe184" metalness={0.96} />
              </mesh>
            ))}
            {/* Royal Maroon Brocade Pocket Square */}
            <mesh position={[-0.14, 0.22, 0.23]} rotation={[0, 0, 0.2]}>
              <boxGeometry args={[0.07, 0.03, 0.02]} />
              <meshStandardMaterial color="#8b1020" roughness={0.4} />
            </mesh>
          </group>

          {/* Royal Ceremonial Maroon & Gold Stole (Doshala Shawl draped over shoulder) */}
          <group position={[-0.18, 0.18, 0.06]} rotation={[0, 0, 0.15]}>
            <mesh castShadow>
              <boxGeometry args={[0.16, 0.85, 0.38]} />
              <meshStandardMaterial color="#8b1020" roughness={0.4} />
            </mesh>
            {/* Gold Border Fringe on Shawl */}
            <mesh position={[0, -0.42, 0]}>
              <boxGeometry args={[0.17, 0.04, 0.39]} />
              <meshStandardMaterial color="#ffd055" metalness={0.9} />
            </mesh>
          </group>

          {/* Seated Thighs & Knees (Draped in Churidar Raw Silk) */}
          <group position={[0, -0.22, 0.28]} rotation={[1.45, 0, 0]}>
            {/* Left Thigh */}
            <mesh position={[-0.16, 0, 0]} castShadow>
              <capsuleGeometry args={[0.11, 0.44, 8, 8]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.4} />
            </mesh>
            {/* Right Thigh */}
            <mesh position={[0.16, 0, 0]} castShadow>
              <capsuleGeometry args={[0.11, 0.44, 8, 8]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.4} />
            </mesh>
          </group>

          {/* Calves & Gold Embroidered Mojari Shoes resting on dais */}
          <group position={[0, -0.52, 0.48]}>
            {/* Left Lower Leg & Shoe */}
            <mesh position={[-0.16, 0, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.08, 0.38, 8]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.4} />
            </mesh>
            <mesh position={[-0.16, -0.22, 0.08]} castShadow>
              <boxGeometry args={[0.11, 0.08, 0.24]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
            </mesh>

            {/* Right Lower Leg & Shoe */}
            <mesh position={[0.16, 0, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.08, 0.38, 8]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.4} />
            </mesh>
            <mesh position={[0.16, -0.22, 0.08]} castShadow>
              <boxGeometry args={[0.11, 0.08, 0.24]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>

          {/* Left Arm Resting Regally on Armrest */}
          <group position={[-0.36, 0.38, 0.05]} rotation={[-0.3, 0, 0.12]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.075, 0.42, 8, 8]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.38} />
            </mesh>
            {/* Hand with Gold Ring on Armrest */}
            <mesh position={[0, -0.25, 0.05]}>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshStandardMaterial color="#e5cbb3" roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.26, 0.05]}>
              <torusGeometry args={[0.04, 0.01, 6, 10]} />
              <meshStandardMaterial color="#ffd055" metalness={0.95} />
            </mesh>
          </group>

          {/* Right Arm (Dynamic Salam / Adab Welcoming Gesture) */}
          <group ref={groomRightArmRef} position={[0.36, 0.38, 0.05]} rotation={[-0.35, 0, 0.08]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.075, 0.42, 8, 8]} />
              <meshStandardMaterial color="#faf7f0" roughness={0.38} />
            </mesh>
            {/* Groom Hand Raised in Gracious Welcome */}
            <mesh position={[0, -0.26, 0.06]}>
              <sphereGeometry args={[0.055, 8, 8]} />
              <meshStandardMaterial color="#e5cbb3" roughness={0.4} />
            </mesh>
          </group>
        </group>
      </group>

      {/* =========================================================================
          2. THE ROYAL BRIDE (Seated on Right Throne: x = 1.0)
      ========================================================================== */}
      <group position={[1.0, 0, 0]}>
        <group ref={brideGroupRef} position={[0, 0.66, 0.05]}>
          {/* Bride Head, Bridal Veil (Chunni / Hijab) & Kundan Jewelry */}
          <group ref={brideHeadRef} position={[0, 0.74, 0]}>
            {/* Radiant Natural Warm Face */}
            <mesh castShadow>
              <sphereGeometry args={[0.21, 16, 16]} />
              <meshStandardMaterial color="#ecd5bf" roughness={0.4} />
            </mesh>

            {/* Radiant Expressive Smiling Eyes */}
            <mesh position={[-0.065, 0.03, 0.185]}>
              <sphereGeometry args={[0.02, 6, 6]} />
              <meshStandardMaterial color="#2a1a12" />
            </mesh>
            <mesh position={[0.065, 0.03, 0.185]}>
              <sphereGeometry args={[0.02, 6, 6]} />
              <meshStandardMaterial color="#2a1a12" />
            </mesh>

            {/* Crimson & Gold Royal Bridal Veil (Dupatta / Chunni / Hijab) */}
            <group position={[0, 0.03, -0.02]}>
              {/* Veil Body Drape */}
              <mesh castShadow>
                <sphereGeometry args={[0.25, 18, 18]} />
                <meshStandardMaterial color="#8b1020" roughness={0.42} />
              </mesh>
              {/* Cascading Veil Sheer Cape behind Shoulders */}
              <mesh position={[0, -0.22, -0.06]} rotation={[-0.15, 0, 0]} castShadow>
                <cylinderGeometry args={[0.26, 0.42, 0.52, 16]} />
                <meshStandardMaterial color="#8b1020" roughness={0.45} />
              </mesh>
              {/* Scalloped Gold Zari Lace Border around Veil Face Edge */}
              <mesh position={[0, 0.04, 0.18]} rotation={[0.4, 0, 0]}>
                <torusGeometry args={[0.22, 0.025, 8, 20]} />
                <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.16} />
              </mesh>
            </group>

            {/* Bridal Maang Tikka & Matha Patti (Forehead Gold Jewelry) */}
            <mesh position={[0, 0.18, 0.18]}>
              <cylinderGeometry args={[0.015, 0.015, 0.12, 6]} />
              <meshStandardMaterial color="#ffd055" metalness={0.95} />
            </mesh>
            {/* Sparkling Tikka Jewel Pendant */}
            <mesh position={[0, 0.1, 0.2]}>
              <octahedronGeometry args={[0.022]} />
              <meshStandardMaterial color="#ffe184" metalness={0.95} />
            </mesh>

            {/* Twin Gold Bridal Jhumka Earrings */}
            {[-0.2, 0.2].map((ex, ei) => (
              <group key={`jhumka-${ei}`} position={[ex, -0.04, 0.04]}>
                <mesh>
                  <sphereGeometry args={[0.018, 6, 6]} />
                  <meshStandardMaterial color="#ffd055" metalness={0.95} />
                </mesh>
                <mesh position={[0, -0.03, 0]}>
                  <coneGeometry args={[0.022, 0.03, 8]} />
                  <meshStandardMaterial color="#ffe184" metalness={0.95} />
                </mesh>
              </group>
            ))}

            {/* Layered Multi-Strand Kundan Gold Necklace (Haar) */}
            <mesh position={[0, -0.16, 0.14]} rotation={[0.45, 0, 0]}>
              <torusGeometry args={[0.13, 0.016, 6, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
            </mesh>
            <mesh position={[0, -0.22, 0.16]} rotation={[0.45, 0, 0]}>
              <torusGeometry args={[0.16, 0.02, 6, 16]} />
              <meshStandardMaterial color="#ffd768" metalness={0.95} roughness={0.15} />
            </mesh>
          </group>

          {/* Bride Embroidered Velvet & Silk Bodice (Choli / Gown) */}
          <group position={[0, 0.15, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.24, 0.31, 0.76, 16]} />
              <meshStandardMaterial color="#8b1020" roughness={0.4} />
            </mesh>
            {/* Gold Floral Zari Neckline & Waistband */}
            <mesh position={[0, 0.32, 0]}>
              <torusGeometry args={[0.24, 0.02, 6, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} />
            </mesh>
            <mesh position={[0, -0.32, 0]}>
              <torusGeometry args={[0.31, 0.025, 6, 16]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} />
            </mesh>
          </group>

          {/* Cascading Flared Crimson & Gold Bridal Lehenga (Seated Skirt) */}
          <group position={[0, -0.25, 0.22]} rotation={[0.45, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.34, 0.58, 0.65, 18]} />
              <meshStandardMaterial color="#8b1020" roughness={0.45} />
            </mesh>
            {/* Heavy Gold Embroidered Lehenga Border */}
            <mesh position={[0, -0.3, 0]}>
              <torusGeometry args={[0.56, 0.04, 8, 20]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <torusGeometry args={[0.51, 0.02, 6, 18]} />
              <meshStandardMaterial color="#ffd055" metalness={0.9} />
            </mesh>
          </group>

          {/* Draped Bridal Gold Dupatta Pleats across the Lap */}
          <mesh position={[-0.12, -0.06, 0.26]} rotation={[0.35, 0.2, 0]}>
            <boxGeometry args={[0.22, 0.45, 0.12]} />
            <meshStandardMaterial color="#e5b842" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Bride Arms with Bridal Red & Gold Chooda Bangles */}
          {/* Left Arm Resting on Throne Armrest */}
          <group position={[-0.34, 0.36, 0.02]} rotation={[-0.38, 0, -0.08]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.07, 0.4, 8, 8]} />
              <meshStandardMaterial color="#8b1020" roughness={0.4} />
            </mesh>
            {/* Bridal Chooda Bangles */}
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.076, 0.076, 0.08, 12]} />
              <meshStandardMaterial color="#ffd055" metalness={0.95} />
            </mesh>
            {/* Henna Mehndi Decorated Hand */}
            <mesh position={[0, -0.24, 0.04]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color="#ecd5bf" roughness={0.4} />
            </mesh>
          </group>

          {/* Right Arm Holding Fresh Fragrant Bridal Rose Bouquet in Lap */}
          <group ref={brideArmRef} position={[0.34, 0.36, 0.02]} rotation={[-0.52, 0, -0.2]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.07, 0.4, 8, 8]} />
              <meshStandardMaterial color="#8b1020" roughness={0.4} />
            </mesh>
            {/* Bridal Chooda Bangles */}
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.076, 0.076, 0.08, 12]} />
              <meshStandardMaterial color="#ffd055" metalness={0.95} />
            </mesh>
            <mesh position={[0, -0.24, 0.04]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color="#ecd5bf" roughness={0.4} />
            </mesh>
          </group>

          {/* Gorgeous Fresh Bridal Rose Bouquet resting on Bride's lap */}
          <group position={[0.05, -0.08, 0.42]}>
            {/* Green Leaf Collar */}
            <mesh position={[0, -0.04, 0]}>
              <coneGeometry args={[0.22, 0.16, 8]} />
              <meshStandardMaterial color="#1b5e20" roughness={0.65} />
            </mesh>
            {/* Cluster of Velvet Red Roses & White Jasmine Buds */}
            {[
              [0, 0.06, 0],
              [-0.07, 0.04, 0.05],
              [0.07, 0.04, 0.05],
              [-0.05, 0.05, -0.05],
              [0.05, 0.05, -0.05],
              [0, 0.08, 0.06],
            ].map(([rx, ry, rz], rIdx) => (
              <mesh key={`bouquet-rose-${rIdx}`} position={[rx, ry, rz]}>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshStandardMaterial
                  color={rIdx % 3 === 0 ? '#ffffff' : '#b7091e'}
                  roughness={0.35}
                />
              </mesh>
            ))}
            {/* Satin Gold Ribbon Wrap */}
            <mesh position={[0, -0.12, 0]}>
              <cylinderGeometry args={[0.045, 0.05, 0.12, 10]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} />
            </mesh>
          </group>
        </group>
      </group>

      {/* =========================================================================
          3. INTERACTIVE GUEST WISHING CARPET HALO (Floor at y = 0.02 relative to group)
      ========================================================================== */}
      <group position={[0, 0.02, 1.3]}>
        {/* Soft Golden Wish Ring on Stage Carpet */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.9, 1.1, 32]} />
          <meshStandardMaterial
            color={isNearby ? '#fff7cc' : '#ffd055'}
            metalness={0.94}
            roughness={0.16}
            emissive="#ffd055"
            emissiveIntensity={isNearby ? 0.9 : 0.3}
          />
        </mesh>

        {/* Outer Pulsing Filigree Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.2, 1.26, 32]} />
          <meshBasicMaterial color="#ffe184" transparent opacity={isNearby ? 0.8 : 0.35} />
        </mesh>
      </group>

      {/* Dynamic Proximity Spotlight (Only enabled when approached for 60fps performance) */}
      {isNearby && (
        <pointLight
          position={[0, 1.8, 0.8]}
          distance={4.2}
          intensity={1.8}
          color="#fff5db"
        />
      )}

      {/* Floating Mubarak Interaction Icon Overhead */}
      {isNearby && (
        <group ref={haloRef} position={[0, 2.8, 0.1]}>
          {/* Rotating Double Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.03, 8, 24]} />
            <meshStandardMaterial
              color={isUnlocked ? '#ffd055' : '#e0a96d'}
              emissive={isUnlocked ? '#ffd055' : '#c97a3e'}
              emissiveIntensity={isUnlocked ? 0.6 : 0.3}
            />
          </mesh>
          {/* Center Mubarak Star or Royal Audience Emblem */}
          <mesh>
            <octahedronGeometry args={[0.12]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={isUnlocked ? '#ffd055' : '#e0a96d'}
              emissiveIntensity={isUnlocked ? 1.4 : 0.6}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
