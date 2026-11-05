import React from 'react';
import * as THREE from 'three';

interface VehicleProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  isNearby?: boolean;
}

/**
 * Royal Wedding Limousine (Rolls-Royce / Maybach Style)
 * Highly detailed procedural 3D model with dual-tone paint, chrome grille,
 * glass windows, realistic wheels, and lavish wedding floral decorations.
 */
export const RoyalWeddingCar: React.FC<VehicleProps> = ({
  position,
  rotation = [0, 0, 0],
  isNearby = false,
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Soft Ground Contact Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.5, 5.2]} />
        <meshBasicMaterial color="#041210" transparent opacity={0.65} />
      </mesh>

      {/* Main Lower Chassis & Body (Ivory Pearl Raw Silk Paint) */}
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.58, 4.9]} />
        <meshStandardMaterial
          color="#fdfbf7"
          roughness={0.16}
          metalness={0.75}
        />
      </mesh>

      {/* Lower Rocker Sills / Chrome Side Skirts */}
      <mesh position={[-1.07, 0.28, 0]}>
        <boxGeometry args={[0.06, 0.12, 4.8]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.96} roughness={0.1} />
      </mesh>
      <mesh position={[1.07, 0.28, 0]}>
        <boxGeometry args={[0.06, 0.12, 4.8]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.96} roughness={0.1} />
      </mesh>

      {/* Upper Cabin Greenhouse / Roof (Midnight Emerald / Royal Onyx) */}
      <mesh position={[0, 1.1, -0.22]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.62, 2.7]} />
        <meshStandardMaterial
          color="#08382d"
          roughness={0.12}
          metalness={0.82}
        />
      </mesh>

      {/* Front Windshield (Angled tinted luxury automotive glass) */}
      <mesh position={[0, 1.05, 1.18]} rotation={[0.42, 0, 0]}>
        <planeGeometry args={[1.72, 0.7]} />
        <meshStandardMaterial
          color="#0f2b24"
          roughness={0.05}
          metalness={0.9}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Rear Windshield */}
      <mesh position={[0, 1.05, -1.62]} rotation={[-0.42, 0, 0]}>
        <planeGeometry args={[1.72, 0.7]} />
        <meshStandardMaterial
          color="#0f2b24"
          roughness={0.05}
          metalness={0.9}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Side Privacy Windows (Left & Right) */}
      <mesh position={[-0.92, 1.1, -0.22]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[2.55, 0.52]} />
        <meshStandardMaterial
          color="#0d241f"
          roughness={0.05}
          metalness={0.92}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh position={[0.92, 1.1, -0.22]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.55, 0.52]} />
        <meshStandardMaterial
          color="#0d241f"
          roughness={0.05}
          metalness={0.92}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Chrome Window Trim Surround */}
      <mesh position={[0, 1.42, -0.22]}>
        <boxGeometry args={[1.86, 0.04, 2.74]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.96} roughness={0.1} />
      </mesh>

      {/* Front Radiator Waterfall Chrome Grille */}
      <group position={[0, 0.58, 2.47]}>
        <mesh>
          <boxGeometry args={[1.1, 0.52, 0.08]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
        </mesh>
        {/* Grille Vertical Slats */}
        {[-0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42].map((gx, idx) => (
          <mesh key={`grille-slat-${idx}`} position={[gx, 0, 0.045]}>
            <boxGeometry args={[0.03, 0.46, 0.02]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
        {/* Spirit of Ecstasy / Royal Golden Crescent Hood Ornament */}
        <mesh position={[0, 0.35, -0.04]}>
          <coneGeometry args={[0.045, 0.12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.98} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.42, -0.04]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.98} roughness={0.1} />
        </mesh>
      </group>

      {/* Front Dual Projector Headlights with Glowing Halo Rings */}
      <group position={[-0.82, 0.62, 2.44]}>
        <mesh>
          <boxGeometry args={[0.34, 0.2, 0.08]} />
          <meshStandardMaterial color="#f8fcff" emissive="#e8f4ff" emissiveIntensity={0.65} />
        </mesh>
        <pointLight color="#fff7e6" intensity={0.8} distance={6} />
      </group>
      <group position={[0.82, 0.62, 2.44]}>
        <mesh>
          <boxGeometry args={[0.34, 0.2, 0.08]} />
          <meshStandardMaterial color="#f8fcff" emissive="#e8f4ff" emissiveIntensity={0.65} />
        </mesh>
        <pointLight color="#fff7e6" intensity={0.8} distance={6} />
      </group>

      {/* Front Chrome Bumper */}
      <mesh position={[0, 0.24, 2.48]}>
        <boxGeometry args={[2.08, 0.16, 0.12]} />
        <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
      </mesh>

      {/* Front Royal Gold License Plate */}
      <group position={[0, 0.24, 2.55]}>
        <mesh>
          <boxGeometry args={[0.6, 0.12, 0.02]} />
          <meshStandardMaterial color="#111111" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <boxGeometry args={[0.56, 0.09, 0.01]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* Rear Crystal Ruby Taillights */}
      <mesh position={[-0.85, 0.62, -2.46]}>
        <boxGeometry args={[0.28, 0.18, 0.06]} />
        <meshStandardMaterial color="#d41122" emissive="#960b17" emissiveIntensity={0.5} roughness={0.1} />
      </mesh>
      <mesh position={[0.85, 0.62, -2.46]}>
        <boxGeometry args={[0.28, 0.18, 0.06]} />
        <meshStandardMaterial color="#d41122" emissive="#960b17" emissiveIntensity={0.5} roughness={0.1} />
      </mesh>

      {/* Rear Chrome Bumper & Dual Exhaust Tips */}
      <mesh position={[0, 0.24, -2.48]}>
        <boxGeometry args={[2.08, 0.16, 0.12]} />
        <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
      </mesh>
      <mesh position={[-0.72, 0.18, -2.52]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.98} roughness={0.1} />
      </mesh>
      <mesh position={[0.72, 0.18, -2.52]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.98} roughness={0.1} />
      </mesh>

      {/* Rear Wedding Banner Plate ("JUST MARRIED") */}
      <group position={[0, 0.48, -2.47]}>
        <mesh>
          <boxGeometry args={[0.85, 0.22, 0.02]} />
          <meshStandardMaterial color="#faf7f0" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <boxGeometry args={[0.81, 0.18, 0.01]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.2} />
        </mesh>
      </group>

      {/* Side View Chrome Mirrors */}
      <group position={[-1.08, 0.88, 1.1]}>
        <mesh>
          <boxGeometry args={[0.18, 0.12, 0.14]} />
          <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.1} />
        </mesh>
        <mesh position={[-0.095, 0, -0.01]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.12, 0.1]} />
          <meshStandardMaterial color="#d8e8f8" metalness={0.99} roughness={0.02} />
        </mesh>
      </group>
      <group position={[1.08, 0.88, 1.1]}>
        <mesh>
          <boxGeometry args={[0.18, 0.12, 0.14]} />
          <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.1} />
        </mesh>
        <mesh position={[0.095, 0, -0.01]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.12, 0.1]} />
          <meshStandardMaterial color="#d8e8f8" metalness={0.99} roughness={0.02} />
        </mesh>
      </group>

      {/* 4 Detailed Wheels (Tire rubber + Chrome Multi-Spoke Rims + Brake Caliper) */}
      {[
        [-1.04, 0.38, 1.55], // Front Left
        [1.04, 0.38, 1.55],  // Front Right
        [-1.04, 0.38, -1.45], // Rear Left
        [1.04, 0.38, -1.45],  // Rear Right
      ].map((pos, idx) => (
        <group key={`wheel-${idx}`} position={pos as [number, number, number]}>
          {/* Rubber Tire */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.38, 0.38, 0.24, 28]} />
            <meshStandardMaterial color="#1c1c1c" roughness={0.85} metalness={0.1} />
          </mesh>
          {/* Chrome Multi-spoke Rim */}
          <mesh rotation={[0, 0, Math.PI / 2]} position={[pos[0] > 0 ? 0.02 : -0.02, 0, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.25, 24]} />
            <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.12} />
          </mesh>
          {/* Wheel Gold Center Hub Cap */}
          <mesh rotation={[0, 0, Math.PI / 2]} position={[pos[0] > 0 ? 0.13 : -0.13, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
            <meshStandardMaterial color="#ffd055" metalness={0.98} roughness={0.1} />
          </mesh>
        </group>
      ))}

      {/* =========================================================================
          WEDDING FLORAL DECORATIONS (Bonnet Garland, Satin Ribbons & Door Bouquets)
      ========================================================================== */}
      {/* V-Shaped Gold/Ivory Satin Ribbons from Hood Mascot to Mirrors */}
      <mesh position={[-0.48, 0.82, 1.75]} rotation={[-0.22, 0.42, 0.12]}>
        <boxGeometry args={[0.06, 0.015, 1.55]} />
        <meshStandardMaterial color="#fcedbb" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0.48, 0.82, 1.75]} rotation={[-0.22, -0.42, -0.12]}>
        <boxGeometry args={[0.06, 0.015, 1.55]} />
        <meshStandardMaterial color="#fcedbb" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Cascading Royal Floral Garland on Hood (White Jasmine & Velvet Red Roses) */}
      <group position={[0, 0.84, 1.95]}>
        {/* Curved garland base arch */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.65, 0.08, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#1b5e20" roughness={0.6} />
        </mesh>
        {/* Velvet Red Roses */}
        {[-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].map((fx, idx) => (
          <group key={`rose-${idx}`} position={[fx, 0.08, -Math.abs(fx) * 0.3]}>
            <mesh>
              <sphereGeometry args={[0.075, 10, 10]} />
              <meshStandardMaterial color="#9e1122" roughness={0.5} />
            </mesh>
            {/* Gold baby's breath accents */}
            <mesh position={[0.05, 0.04, 0.02]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshStandardMaterial color="#fffbe6" roughness={0.3} />
            </mesh>
          </group>
        ))}
        {/* Arabian White Jasmine Flowers */}
        {[-0.4, -0.2, 0, 0.2, 0.4].map((jx, idx) => (
          <mesh key={`jasmine-${idx}`} position={[jx, 0.11, -Math.abs(jx) * 0.25 + 0.05]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Door Handle Wedding Ribbon Rosettes */}
      {[
        [-1.07, 0.68, 0.4],
        [-1.07, 0.68, -0.7],
        [1.07, 0.68, 0.4],
        [1.07, 0.68, -0.7],
      ].map((pos, idx) => (
        <group key={`handle-ribbon-${idx}`} position={pos as [number, number, number]}>
          <mesh>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#fcedbb" roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <boxGeometry args={[0.02, 0.14, 0.04]} />
            <meshStandardMaterial color="#d41122" roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Interactive Floating Halo Indicator */}
      {isNearby && (
        <group position={[0, 2.2, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.5, 0.65, 32]} />
            <meshBasicMaterial color="#ffd055" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/**
 * Modern Royal VIP Escort SUV (G-Class / Range Rover Style)
 * Sleek metallic onyx black finish, privacy glass, flared fenders, and alloy wheels.
 */
export const LuxuryEscortSUV: React.FC<VehicleProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Ground Contact Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.4, 5.0]} />
        <meshBasicMaterial color="#041210" transparent opacity={0.65} />
      </mesh>

      {/* Lower Main SUV Body */}
      <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.72, 4.7]} />
        <meshStandardMaterial color="#121619" roughness={0.18} metalness={0.88} />
      </mesh>

      {/* Upper Tall Cabin */}
      <mesh position={[0, 1.34, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.76, 2.8]} />
        <meshStandardMaterial color="#121619" roughness={0.18} metalness={0.88} />
      </mesh>

      {/* Tinted Privacy Glass Windows */}
      <mesh position={[0, 1.32, 1.28]} rotation={[0.3, 0, 0]}>
        <planeGeometry args={[1.76, 0.72]} />
        <meshStandardMaterial color="#080a0c" roughness={0.05} metalness={0.9} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 1.32, -1.56]} rotation={[-0.1, 0, 0]}>
        <planeGeometry args={[1.76, 0.72]} />
        <meshStandardMaterial color="#080a0c" roughness={0.05} metalness={0.9} transparent opacity={0.9} />
      </mesh>
      <mesh position={[-0.96, 1.34, -0.15]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[2.7, 0.66]} />
        <meshStandardMaterial color="#080a0c" roughness={0.05} metalness={0.9} transparent opacity={0.92} />
      </mesh>
      <mesh position={[0.96, 1.34, -0.15]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.7, 0.66]} />
        <meshStandardMaterial color="#080a0c" roughness={0.05} metalness={0.9} transparent opacity={0.92} />
      </mesh>

      {/* Roof Rails */}
      <mesh position={[-0.85, 1.76, -0.15]}>
        <boxGeometry args={[0.06, 0.06, 2.6]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.95} roughness={0.1} />
      </mesh>
      <mesh position={[0.85, 1.76, -0.15]}>
        <boxGeometry args={[0.06, 0.06, 2.6]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Front Aggressive Grille & LED Headlights */}
      <mesh position={[0, 0.72, 2.37]}>
        <boxGeometry args={[1.3, 0.44, 0.08]} />
        <meshStandardMaterial color="#1e1e1e" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-0.8, 0.76, 2.35]}>
        <boxGeometry args={[0.32, 0.22, 0.06]} />
        <meshStandardMaterial color="#ffffff" emissive="#d0e8ff" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.8, 0.76, 2.35]}>
        <boxGeometry args={[0.32, 0.22, 0.06]} />
        <meshStandardMaterial color="#ffffff" emissive="#d0e8ff" emissiveIntensity={0.7} />
      </mesh>

      {/* Rear Mounted Spare Wheel Cover with Chrome Ring */}
      <group position={[0, 1.05, -2.44]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 0.22, 28]} />
          <meshStandardMaterial color="#16181b" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.42, 0.03, 12, 32]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
        </mesh>
      </group>

      {/* 4 Large Off-Road SUV Alloy Wheels */}
      {[
        [-1.06, 0.44, 1.45],
        [1.06, 0.44, 1.45],
        [-1.06, 0.44, -1.45],
        [1.06, 0.44, -1.45],
      ].map((pos, idx) => (
        <group key={`suv-wheel-${idx}`} position={pos as [number, number, number]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.44, 0.44, 0.28, 28]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[pos[0] > 0 ? 0.03 : -0.03, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.29, 16]} />
            <meshStandardMaterial color="#404040" metalness={0.88} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Classic Royal Cruiser Motorbike (Royal Enfield Classic / Cruiser Style)
 * Authentic motorcycle anatomy: Spoked wheels, teardrop tank, chrome engine block,
 * swept exhaust silencer, quilted leather seat, round headlight, and kickstand lean.
 */
export const RoyalCruiserBike: React.FC<VehicleProps> = ({
  position,
  rotation = [0, 0, 0],
  isNearby = false,
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Bike Chassis assembly tilted slightly on its kickstand (7.5 deg lean) */}
      <group rotation={[0, 0, -0.12]}>
        {/* Soft Ground Contact Shadow */}
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.0, 2.4]} />
          <meshBasicMaterial color="#041210" transparent opacity={0.6} />
        </mesh>

        {/* Tubular Steel Double-Cradle Frame */}
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.16, 0.42, 1.2]} />
          <meshStandardMaterial color="#111111" roughness={0.4} metalness={0.7} />
        </mesh>

        {/* Front Wheel (19-inch spoked rim + rubber tire) */}
        <group position={[0, 0.48, 0.95]}>
          {/* Rubber Tire */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.38, 0.075, 12, 28]} />
            <meshStandardMaterial color="#222222" roughness={0.85} />
          </mesh>
          {/* Chrome Spoked Wheel Hub & Rim */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.34, 0.34, 0.05, 24]} />
            <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.12} wireframe={true} />
          </mesh>
          {/* Wheel Axle Hub */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.14, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.12} />
          </mesh>
          {/* Chrome Front Mudguard */}
          <mesh position={[0, 0.12, 0]} rotation={[0.4, 0, 0]}>
            <boxGeometry args={[0.16, 0.04, 0.65]} />
            <meshStandardMaterial color="#09382d" roughness={0.2} metalness={0.8} />
          </mesh>
        </group>

        {/* Rear Wheel (18-inch spoked rim + rubber tire + chain sprocket) */}
        <group position={[0, 0.45, -0.85]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.36, 0.085, 12, 28]} />
            <meshStandardMaterial color="#222222" roughness={0.85} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.32, 0.32, 0.06, 24]} />
            <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.12} wireframe={true} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.16, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.96} roughness={0.12} />
          </mesh>
          {/* Rear Emerald Mudguard */}
          <mesh position={[0, 0.16, 0]} rotation={[-0.3, 0, 0]}>
            <boxGeometry args={[0.18, 0.04, 0.68]} />
            <meshStandardMaterial color="#09382d" roughness={0.2} metalness={0.8} />
          </mesh>
        </group>

        {/* Front Telescopic Forks & Triple Clamp Tree */}
        <group position={[0, 0.8, 0.82]} rotation={[-0.35, 0, 0]}>
          <mesh position={[-0.11, -0.15, 0]}>
            <cylinderGeometry args={[0.024, 0.024, 0.65, 12]} />
            <meshStandardMaterial color="#f5f5f5" metalness={0.98} roughness={0.08} />
          </mesh>
          <mesh position={[0.11, -0.15, 0]}>
            <cylinderGeometry args={[0.024, 0.024, 0.65, 12]} />
            <meshStandardMaterial color="#f5f5f5" metalness={0.98} roughness={0.08} />
          </mesh>

          {/* Classic Round Chrome Bucket Headlight */}
          <group position={[0, 0.22, 0.08]} rotation={[0.35, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.12, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#f8f8f8" metalness={0.96} roughness={0.1} />
            </mesh>
            {/* Glass Lens & Warm Beam */}
            <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.11, 20]} />
              <meshStandardMaterial
                color="#fffbe8"
                emissive="#fffae0"
                emissiveIntensity={0.8}
                roughness={0.1}
              />
            </mesh>
            <pointLight color="#fff8e7" intensity={0.6} distance={4} />
          </group>

          {/* Chrome Handlebars with Rubber Grips & Levers */}
          <group position={[0, 0.32, -0.02]}>
            {/* Bar */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.016, 0.016, 0.72, 12]} />
              <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
            </mesh>
            {/* Textured Handgrips */}
            <mesh position={[-0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.024, 0.024, 0.12, 12]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            <mesh position={[0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.024, 0.024, 0.12, 12]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            {/* Dual Chrome Circular Rearview Mirrors */}
            <mesh position={[-0.28, 0.14, 0.04]}>
              <cylinderGeometry args={[0.048, 0.048, 0.015, 16]} />
              <meshStandardMaterial color="#ffffff" metalness={0.99} roughness={0.05} />
            </mesh>
            <mesh position={[0.28, 0.14, 0.04]}>
              <cylinderGeometry args={[0.048, 0.048, 0.015, 16]} />
              <meshStandardMaterial color="#ffffff" metalness={0.99} roughness={0.05} />
            </mesh>
            {/* Speedometer Instrument Dial */}
            <mesh position={[0, 0.08, 0.04]} rotation={[0.4, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.03, 16]} />
              <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Wedding Ribbon on Handlebar */}
            <mesh position={[-0.18, 0, 0]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial color="#fcedbb" roughness={0.3} />
            </mesh>
          </group>
        </group>

        {/* Sculpted Teardrop Fuel Tank (Royal Emerald & Gold Pinstripe) */}
        <group position={[0, 0.82, 0.32]}>
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.26, 0.58]} />
            <meshStandardMaterial
              color="#0d4738"
              roughness={0.15}
              metalness={0.8}
            />
          </mesh>
          {/* Gold Royal Tank Badge & Pinstripe */}
          <mesh position={[-0.155, 0.02, 0]}>
            <circleGeometry args={[0.05, 16]} />
            <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.15} />
          </mesh>
          <mesh position={[0.155, 0.02, 0]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.05, 16]} />
            <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.15} />
          </mesh>
          {/* Chrome Monza Fuel Filler Cap */}
          <mesh position={[0, 0.14, 0.12]}>
            <cylinderGeometry args={[0.035, 0.035, 0.02, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.05} />
          </mesh>
        </group>

        {/* Chrome Engine Block & Cooling Fins */}
        <group position={[0, 0.5, 0.18]}>
          {/* Cylinder Block */}
          <mesh>
            <boxGeometry args={[0.26, 0.32, 0.32]} />
            <meshStandardMaterial color="#c8c8c8" metalness={0.92} roughness={0.18} />
          </mesh>
          {/* Horizontal Cooling Fins */}
          {[-0.1, -0.04, 0.02, 0.08].map((fy, idx) => (
            <mesh key={`cooling-fin-${idx}`} position={[0, fy, 0]}>
              <boxGeometry args={[0.29, 0.015, 0.35]} />
              <meshStandardMaterial color="#e0e0e0" metalness={0.95} roughness={0.12} />
            </mesh>
          ))}
          {/* Round Crankcase Side Cover */}
          <mesh position={[0.14, -0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.04, 20]} />
            <meshStandardMaterial color="#f0f0f0" metalness={0.98} roughness={0.1} />
          </mesh>
        </group>

        {/* Swept Chrome Exhaust Header & Pea-Shooter Silencer */}
        <group position={[0.16, 0.32, -0.2]}>
          {/* Header pipe curving down */}
          <mesh position={[0, 0.12, 0.32]} rotation={[-0.4, 0, 0]}>
            <cylinderGeometry args={[0.026, 0.026, 0.45, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.06} />
          </mesh>
          {/* Long chrome silencer pipe running back */}
          <mesh position={[0, -0.04, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.042, 0.036, 0.85, 16]} />
            <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.06} />
          </mesh>
        </group>

        {/* Quilted Dark Tan Leather Seat (Split Saddle + Pillion) */}
        <group position={[0, 0.78, -0.24]}>
          {/* Rider Saddle */}
          <mesh position={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[0.28, 0.1, 0.38]} />
            <meshStandardMaterial color="#4a2511" roughness={0.65} metalness={0.15} />
          </mesh>
          {/* Pillion Seat */}
          <mesh position={[0, 0.04, -0.32]} castShadow>
            <boxGeometry args={[0.22, 0.1, 0.32]} />
            <meshStandardMaterial color="#4a2511" roughness={0.65} metalness={0.15} />
          </mesh>
        </group>

        {/* Rear Dual Chrome Shocks */}
        <mesh position={[-0.12, 0.52, -0.6]} rotation={[-0.3, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.28, 12]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
        </mesh>
        <mesh position={[0.12, 0.52, -0.6]} rotation={[-0.3, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.28, 12]} />
          <meshStandardMaterial color="#ffffff" metalness={0.98} roughness={0.08} />
        </mesh>

        {/* Rear Vintage Round Red Taillight */}
        <mesh position={[0, 0.68, -1.14]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#d41122" emissive="#960b17" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Side Stand (Grounded on driveway) */}
      <mesh position={[-0.18, 0.16, -0.05]} rotation={[0.2, 0, -0.45]}>
        <cylinderGeometry args={[0.015, 0.015, 0.34, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Interactive Floating Halo Indicator */}
      {isNearby && (
        <group position={[0, 1.6, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.35, 0.45, 24]} />
            <meshBasicMaterial color="#ffd055" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/**
 * Modern Cafe Racer / Sport Cruiser Bike
 * Inverted gold forks, clip-on bars, racing solo cowl, matte black finish.
 */
export const ModernSportBike: React.FC<VehicleProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      <group rotation={[0, 0, 0.12]}>
        {/* Ground Contact Shadow */}
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.9, 2.2]} />
          <meshBasicMaterial color="#041210" transparent opacity={0.6} />
        </mesh>

        {/* Matte Black Frame */}
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[0.18, 0.45, 1.15]} />
          <meshStandardMaterial color="#1a1c1e" roughness={0.3} metalness={0.6} />
        </mesh>

        {/* Wheels with Low-Profile Performance Tires */}
        <group position={[0, 0.46, 0.9]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.36, 0.075, 12, 28]} />
            <meshStandardMaterial color="#1e1e1e" roughness={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.06, 16]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
          </mesh>
        </group>

        <group position={[0, 0.46, -0.8]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.36, 0.09, 12, 28]} />
            <meshStandardMaterial color="#1e1e1e" roughness={0.9} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.08, 16]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
          </mesh>
        </group>

        {/* Gold Anodized Inverted Front Forks */}
        <group position={[0, 0.8, 0.8]} rotation={[-0.32, 0, 0]}>
          <mesh position={[-0.1, -0.15, 0]}>
            <cylinderGeometry args={[0.026, 0.026, 0.65, 12]} />
            <meshStandardMaterial color="#f0b429" metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[0.1, -0.15, 0]}>
            <cylinderGeometry args={[0.026, 0.026, 0.65, 12]} />
            <meshStandardMaterial color="#f0b429" metalness={0.95} roughness={0.15} />
          </mesh>

          {/* LED Ring Projector Headlight */}
          <group position={[0, 0.2, 0.06]} rotation={[0.32, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.09, 0.06, 20]} />
              <meshStandardMaterial color="#111111" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.08, 20]} />
              <meshStandardMaterial color="#ffffff" emissive="#e8f4ff" emissiveIntensity={0.9} />
            </mesh>
          </group>
        </group>

        {/* Fuel Tank & Tail Cowl (Sleek Obsidian & Gold Accents) */}
        <mesh position={[0, 0.84, 0.3]} castShadow>
          <boxGeometry args={[0.32, 0.28, 0.54]} />
          <meshStandardMaterial color="#141416" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.8, -0.2]}>
          <boxGeometry args={[0.24, 0.08, 0.36]} />
          <meshStandardMaterial color="#222222" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.84, -0.44]}>
          <coneGeometry args={[0.14, 0.28, 4]} />
          <meshStandardMaterial color="#141416" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      {/* Side Stand */}
      <mesh position={[0.18, 0.16, -0.05]} rotation={[0.2, 0, 0.45]}>
        <cylinderGeometry args={[0.015, 0.015, 0.34, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
};
