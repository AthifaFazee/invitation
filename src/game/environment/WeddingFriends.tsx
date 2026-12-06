import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BrideSideGroup } from '../../config/brideSidePeople';

interface FriendProps {
  isNearby: boolean;
  activeMemberId?: string;
  onInteract?: () => void;
  onSelectMember?: (memberId: string, group: BrideSideGroup) => void;
}

/**
 * Procedural Female Friend Character Component
 * Supports both standing pose (entrance) and seated dining pose (banquet tables)
 */
const FemaleFriendMesh: React.FC<{
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  robeColor: string;
  trimColor: string;
  hijabColor: string;
  skinColor?: string;
  prop?: 'rosewater' | 'henna' | 'gajra' | 'camera' | 'corsage' | 'teacup' | 'sweets';
  animOffset?: number;
  isNearby?: boolean;
  isSeated?: boolean;
  onSelect?: () => void;
}> = ({
  name: _name,
  position,
  rotation = [0, 0, 0],
  robeColor,
  trimColor,
  hijabColor,
  skinColor = '#ecd5bf',
  prop,
  animOffset = 0,
  isNearby = false,
  isSeated = false,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + animOffset;
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * (isSeated ? 1.6 : 2.2)) * (isSeated ? 0.008 : 0.015);
    }
    if (armRef.current) {
      if (isSeated) {
        // Subtle dining / conversational gesture
        armRef.current.rotation.x = -0.55 + Math.sin(t * 1.4) * 0.04;
        armRef.current.rotation.z = -0.1 + Math.cos(t * 1.2) * 0.03;
      } else {
        // Welcoming greeting gesture
        armRef.current.rotation.x = -0.3 + Math.sin(t * 1.8) * 0.07;
        armRef.current.rotation.z = -0.15 + Math.cos(t * 1.5) * 0.05;
      }
    }
  });

  const baseBodyY = isSeated ? 0.65 : 1.05;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        if (e.delta > 5 || !onSelect) return;
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        if (!onSelect) return;
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Ground Greeting Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.38, 0.48, 20]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : trimColor}
          metalness={0.9}
          roughness={0.2}
          emissive={trimColor}
          emissiveIntensity={isNearby ? 0.8 : 0.25}
        />
      </mesh>

      {/* Body Assembly */}
      <group position={[0, baseBodyY, 0]}>
        {/* Head with Silk Hijab */}
        <group position={[0, 0.72, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.4} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          <mesh position={[0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          {/* Soft Silk Hijab */}
          <mesh position={[0, 0.04, -0.02]} castShadow>
            <sphereGeometry args={[0.255, 18, 18]} />
            <meshStandardMaterial color={hijabColor} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.15, 0.02]} rotation={[0.08, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.34, 0.26, 16]} />
            <meshStandardMaterial color={hijabColor} roughness={0.6} />
          </mesh>
          {/* Gold Hairpiece Pin */}
          <mesh position={[0, 0.16, 0.2]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color={trimColor} metalness={0.92} />
          </mesh>
        </group>

        {/* Festive Silk Gown / Anarkali */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.32, 0.75, 16]} />
          <meshStandardMaterial color={robeColor} roughness={0.45} />
        </mesh>
        {/* Embroidered Front Trim */}
        <mesh position={[0, 0.15, 0.23]}>
          <boxGeometry args={[0.05, 0.72, 0.03]} />
          <meshStandardMaterial color={trimColor} metalness={0.9} />
        </mesh>

        {/* Lower Skirt (Draped seated or standing) */}
        {isSeated ? (
          <group position={[0, -0.28, 0.12]} rotation={[0.42, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.42, 0.58, 16]} />
              <meshStandardMaterial color={robeColor} roughness={0.5} />
            </mesh>
          </group>
        ) : (
          <mesh position={[0, -0.42, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.44, 0.75, 16]} />
            <meshStandardMaterial color={robeColor} roughness={0.5} />
          </mesh>
        )}

        {/* Gold Hem Ribbon */}
        <mesh position={[0, isSeated ? -0.52 : -0.78, isSeated ? 0.22 : 0]}>
          <torusGeometry args={[0.42, 0.02, 8, 20]} />
          <meshStandardMaterial color={trimColor} metalness={0.9} />
        </mesh>

        {/* Left Arm with Prop */}
        <group ref={armRef} position={[-0.34, 0.35, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={robeColor} roughness={0.45} />
          </mesh>

          {/* Props */}
          {prop === 'rosewater' && (
            <group position={[0, -0.42, 0.1]}>
              <mesh>
                <cylinderGeometry args={[0.04, 0.06, 0.18, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.1} />
              </mesh>
              <mesh position={[0, 0.12, 0]}>
                <coneGeometry args={[0.02, 0.08, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
            </group>
          )}

          {prop === 'teacup' && (
            <group position={[0, -0.38, 0.12]}>
              {/* Gold rim fine china teacup */}
              <mesh>
                <cylinderGeometry args={[0.045, 0.03, 0.06, 12]} />
                <meshStandardMaterial color="#fcfbf7" roughness={0.2} />
              </mesh>
              {/* Saffron tea liquid */}
              <mesh position={[0, 0.025, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.01, 12]} />
                <meshStandardMaterial color="#d48a1c" roughness={0.1} />
              </mesh>
              {/* Saucer */}
              <mesh position={[0, -0.032, 0]}>
                <cylinderGeometry args={[0.07, 0.07, 0.01, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.92} />
              </mesh>
            </group>
          )}

          {prop === 'henna' && (
            <group position={[0, -0.4, 0.08]} rotation={[0.4, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.12, 0.12, 0.02, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} />
              </mesh>
              <mesh position={[0, 0.03, 0]} rotation={[0, 0, Math.PI / 4]}>
                <coneGeometry args={[0.025, 0.14, 8]} />
                <meshStandardMaterial color="#593214" roughness={0.7} />
              </mesh>
            </group>
          )}

          {prop === 'gajra' && (
            <mesh position={[0, -0.4, 0.06]}>
              <torusGeometry args={[0.08, 0.03, 8, 12]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
          )}

          {prop === 'camera' && (
            <group position={[0, -0.38, 0.1]} rotation={[0.2, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.12, 0.08, 0.06]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.03, 0.03, 0.02, 10]} />
                <meshStandardMaterial color="#111111" metalness={0.9} />
              </mesh>
            </group>
          )}

          {prop === 'corsage' && (
            <mesh position={[0, -0.38, 0.06]} castShadow>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.4} />
            </mesh>
          )}
        </group>

        {/* Right Arm */}
        <group position={[0.34, 0.35, 0]}>
          <mesh
            position={[0, -0.22, 0]}
            rotation={isSeated ? [-0.4, 0, 0] : [0, 0, 0]}
            castShadow
          >
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={robeColor} roughness={0.45} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * Procedural Male Friend Character Component
 * Supports both standing pose and seated banquet dining pose
 */
const MaleFriendMesh: React.FC<{
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  sherwaniColor: string;
  trimColor: string;
  turbanColor: string;
  skinColor?: string;
  prop?: 'attar' | 'boutonniere' | 'shades' | 'sweets' | 'phone' | 'goblet';
  animOffset?: number;
  isNearby?: boolean;
  isSeated?: boolean;
  isElder?: boolean;
  onSelect?: () => void;
}> = ({
  name: _name,
  position,
  rotation = [0, 0, 0],
  sherwaniColor,
  trimColor,
  turbanColor,
  skinColor = '#e5cbb3',
  prop,
  animOffset = 0,
  isNearby = false,
  isSeated = false,
  isElder = false,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + animOffset;
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * (isSeated ? 1.6 : 2.0)) * (isSeated ? 0.008 : 0.015);
    }
    if (armRef.current) {
      if (isSeated) {
        armRef.current.rotation.x = -0.55 + Math.sin(t * 1.4) * 0.04;
        armRef.current.rotation.z = 0.1 - Math.cos(t * 1.2) * 0.03;
      } else {
        armRef.current.rotation.x = -0.3 + Math.sin(t * 1.8) * 0.07;
        armRef.current.rotation.z = 0.15 - Math.cos(t * 1.5) * 0.05;
      }
    }
  });

  const baseBodyY = isSeated ? 0.65 : 1.05;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        if (e.delta > 5 || !onSelect) return;
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        if (!onSelect) return;
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Ground Greeting Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.38, 0.48, 20]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : trimColor}
          metalness={0.9}
          roughness={0.2}
          emissive={trimColor}
          emissiveIntensity={isNearby ? 0.8 : 0.25}
        />
      </mesh>

      {/* Body Assembly */}
      <group position={[0, baseBodyY, 0]}>
        {/* Head with Ceremonial Turban / Kufi */}
        <group position={[0, 0.72, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshStandardMaterial color={skinColor} roughness={0.4} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          <mesh position={[0.065, 0.03, 0.19]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshStandardMaterial color="#2a1a12" />
          </mesh>
          {/* Distinguished Silver Beard & Gold Spectacles for Uncles */}
          {isElder && (
            <group>
              <mesh position={[0, -0.095, 0.125]} castShadow>
                <sphereGeometry args={[0.145, 12, 12]} />
                <meshStandardMaterial color="#cbd5e1" roughness={0.75} />
              </mesh>
              <mesh position={[-0.065, 0.035, 0.215]}>
                <torusGeometry args={[0.036, 0.006, 6, 16]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
              </mesh>
              <mesh position={[0.065, 0.035, 0.215]}>
                <torusGeometry args={[0.036, 0.006, 6, 16]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
              </mesh>
              <mesh position={[0, 0.04, 0.215]}>
                <boxGeometry args={[0.05, 0.006, 0.006]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
            </group>
          )}
          {/* Wrapped Turban */}
          <mesh position={[0, 0.11, -0.01]} castShadow>
            <sphereGeometry args={[0.265, 18, 16]} />
            <meshStandardMaterial color={turbanColor} roughness={0.45} />
          </mesh>
          {/* Sarpech Brooch */}
          <mesh position={[0, 0.17, 0.23]}>
            <coneGeometry args={[0.035, 0.09, 8]} />
            <meshStandardMaterial color={trimColor} metalness={0.95} />
          </mesh>
        </group>

        {/* Bespoke Sherwani */}
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.32, 0.75, 16]} />
          <meshStandardMaterial color={sherwaniColor} roughness={0.45} />
        </mesh>
        {/* Gold Buttons */}
        {[-0.1, 0.05, 0.2, 0.35].map((by, i) => (
          <mesh key={`btn-${i}`} position={[0, by, 0.24]}>
            <sphereGeometry args={[0.018, 6, 6]} />
            <meshStandardMaterial color={trimColor} metalness={0.95} />
          </mesh>
        ))}
        {/* Waist Sash */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.28, 0.3, 0.11, 16]} />
          <meshStandardMaterial color={trimColor} metalness={0.9} />
        </mesh>

        {/* Lower Sherwani Coat Skirt */}
        {isSeated ? (
          <group position={[0, -0.28, 0.12]} rotation={[0.42, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.42, 0.58, 16]} />
              <meshStandardMaterial color={sherwaniColor} roughness={0.5} />
            </mesh>
          </group>
        ) : (
          <mesh position={[0, -0.42, 0]} castShadow>
            <cylinderGeometry args={[0.32, 0.44, 0.75, 16]} />
            <meshStandardMaterial color={sherwaniColor} roughness={0.5} />
          </mesh>
        )}

        {/* Right Arm */}
        <group ref={armRef} position={[0.34, 0.35, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={sherwaniColor} roughness={0.45} />
          </mesh>

          {/* Props */}
          {prop === 'goblet' && (
            <group position={[0, -0.38, 0.12]}>
              <mesh>
                <cylinderGeometry args={[0.045, 0.015, 0.1, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.12} />
              </mesh>
              <mesh position={[0, -0.06, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.01, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
            </group>
          )}

          {prop === 'attar' && (
            <group position={[0, -0.4, 0.08]}>
              <mesh>
                <cylinderGeometry args={[0.03, 0.04, 0.12, 8]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.1} />
              </mesh>
              <mesh position={[0, 0.08, 0]}>
                <sphereGeometry args={[0.02, 6, 6]} />
                <meshStandardMaterial color="#ffd055" metalness={0.95} />
              </mesh>
            </group>
          )}

          {prop === 'sweets' && (
            <group position={[0, -0.38, 0.1]} rotation={[0.3, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.11, 0.11, 0.02, 12]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} />
              </mesh>
              <mesh position={[0, 0.03, 0]}>
                <sphereGeometry args={[0.04, 6, 6]} />
                <meshStandardMaterial color="#e59866" roughness={0.6} />
              </mesh>
            </group>
          )}

          {prop === 'phone' && (
            <mesh position={[0, -0.36, 0.08]} rotation={[0.4, 0, 0]}>
              <boxGeometry args={[0.07, 0.13, 0.015]} />
              <meshStandardMaterial color="#1a202c" metalness={0.9} />
            </mesh>
          )}

          {prop === 'boutonniere' && (
            <mesh position={[-0.45, 0.0, 0.2]} castShadow>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshStandardMaterial color="#e63946" />
            </mesh>
          )}
        </group>

        {/* Left Arm */}
        <group position={[-0.34, 0.35, 0]}>
          <mesh
            position={[0, -0.22, 0]}
            rotation={isSeated ? [-0.4, 0, 0] : [0, 0, 0]}
            castShadow
          >
            <capsuleGeometry args={[0.07, 0.38, 8, 8]} />
            <meshStandardMaterial color={sherwaniColor} roughness={0.45} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/**
 * DiningBrideFriends (Bride's Friends Gang seated around Banquet Table at x=-6.5, z=20)
 * Sai, Mufi, Alru, Rukku
 */
export const DiningBrideFriends: React.FC<FriendProps> = ({
  isNearby,
  activeMemberId,
  onSelectMember,
}) => {
  return (
    <group>
      {/* 1. Sai seated on West chair facing Table Center */}
      <FemaleFriendMesh
        name="Sai"
        position={[-8.3, 0, 20.0]}
        rotation={[0, Math.PI / 2, 0]}
        robeColor="#0e5f4f"
        trimColor="#ffd055"
        hijabColor="#e0a996"
        prop="teacup"
        animOffset={0}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'sai')}
        isSeated={true}
        onSelect={() => onSelectMember?.('sai', 'bride_friends')}
      />

      {/* 2. Mufi seated on North chair facing South */}
      <FemaleFriendMesh
        name="Mufi"
        position={[-6.5, 0, 18.2]}
        rotation={[0, 0, 0]}
        robeColor="#9c274b"
        trimColor="#ffd055"
        hijabColor="#f5d6ce"
        prop="corsage"
        animOffset={1.1}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'mufi')}
        isSeated={true}
        onSelect={() => onSelectMember?.('mufi', 'bride_friends')}
      />

      {/* 3. Alru seated on East chair facing Table Center */}
      <FemaleFriendMesh
        name="Alru"
        position={[-4.7, 0, 20.0]}
        rotation={[0, -Math.PI / 2, 0]}
        robeColor="#1a4c64"
        trimColor="#ffd055"
        hijabColor="#d1e3ea"
        prop="teacup"
        animOffset={2.2}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'alru')}
        isSeated={true}
        onSelect={() => onSelectMember?.('alru', 'bride_friends')}
      />

      {/* 4. Rukku seated on South chair facing North */}
      <FemaleFriendMesh
        name="Rukku"
        position={[-6.5, 0, 21.8]}
        rotation={[0, Math.PI, 0]}
        robeColor="#6a3866"
        trimColor="#ffd055"
        hijabColor="#e5d0e3"
        prop="gajra"
        animOffset={3.3}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'rukku')}
        isSeated={true}
        onSelect={() => onSelectMember?.('rukku', 'bride_friends')}
      />

      {/* 5. Affrin seated on North chair of adjacent SW table (-6.5, 27) facing South */}
      <FemaleFriendMesh
        name="Affrin"
        position={[-6.5, 0, 25.2]}
        rotation={[0, 0, 0]}
        robeColor="#0f6b5b"
        trimColor="#ffd055"
        hijabColor="#f7d6e0"
        prop="teacup"
        animOffset={4.1}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'affrin')}
        isSeated={true}
        onSelect={() => onSelectMember?.('affrin', 'bride_friends')}
      />

      {/* 6. Munira seated on East chair of adjacent SW table (-6.5, 27) facing West */}
      <FemaleFriendMesh
        name="Munira"
        position={[-4.7, 0, 27.0]}
        rotation={[0, -Math.PI / 2, 0]}
        robeColor="#7c2d50"
        trimColor="#ffd055"
        hijabColor="#f5e6d3"
        prop="corsage"
        animOffset={5.0}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'munira')}
        isSeated={true}
        onSelect={() => onSelectMember?.('munira', 'bride_friends')}
      />
    </group>
  );
};

/**
 * DiningBrideFamily (Bride's Family seated at Banquet Tables at x=6.5, z=20 & z=27)
 */
export const DiningBrideFamily: React.FC<FriendProps> = ({
  isNearby,
  activeMemberId,
  onSelectMember,
}) => {
  return (
    <group>
      {/* --- FAMILY TABLE 1 (x=6.5, z=20) --- */}
      {/* 1. Asi seated on West chair */}
      <FemaleFriendMesh
        name="Asi"
        position={[4.7, 0, 20.0]}
        rotation={[0, Math.PI / 2, 0]}
        robeColor="#116956"
        trimColor="#ffd055"
        hijabColor="#f4dcd6"
        prop="teacup"
        animOffset={0.3}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'asi')}
        isSeated={true}
        onSelect={() => onSelectMember?.('asi', 'bride_family')}
      />

      {/* 2. Thasni seated on North chair */}
      <FemaleFriendMesh
        name="Thasni"
        position={[6.5, 0, 18.2]}
        rotation={[0, 0, 0]}
        robeColor="#7b1e3b"
        trimColor="#ffd055"
        hijabColor="#f5e6cc"
        prop="henna"
        animOffset={1.4}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'thasni')}
        isSeated={true}
        onSelect={() => onSelectMember?.('thasni', 'bride_family')}
      />

      {/* 3. Safri seated on East chair */}
      <FemaleFriendMesh
        name="Safri"
        position={[8.3, 0, 20.0]}
        rotation={[0, -Math.PI / 2, 0]}
        robeColor="#264653"
        trimColor="#ffd055"
        hijabColor="#e9d8a6"
        prop="gajra"
        animOffset={2.5}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'safri')}
        isSeated={true}
        onSelect={() => onSelectMember?.('safri', 'bride_family')}
      />

      {/* 4. Syed seated on South chair */}
      <MaleFriendMesh
        name="Syed"
        position={[6.5, 0, 21.8]}
        rotation={[0, Math.PI, 0]}
        sherwaniColor="#faf7f0"
        trimColor="#ffd055"
        turbanColor="#d4af37"
        prop="goblet"
        animOffset={3.6}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'syed')}
        isSeated={true}
        onSelect={() => onSelectMember?.('syed', 'bride_family')}
      />

      {/* --- FAMILY TABLE 2 (x=6.5, z=27) --- */}
      {/* 5. Kuttapa seated on West chair */}
      <MaleFriendMesh
        name="Kuttapa"
        position={[4.7, 0, 27.0]}
        rotation={[0, Math.PI / 2, 0]}
        sherwaniColor="#14213d"
        trimColor="#ffd055"
        turbanColor="#e5a93b"
        prop="goblet"
        animOffset={0.8}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'kuttapa')}
        isSeated={true}
        onSelect={() => onSelectMember?.('kuttapa', 'bride_family')}
      />

      {/* 6. Rafeek seated on North chair */}
      <MaleFriendMesh
        name="Rafeek"
        position={[6.5, 0, 25.2]}
        rotation={[0, 0, 0]}
        sherwaniColor="#66101f"
        trimColor="#ffd055"
        turbanColor="#edd490"
        prop="attar"
        animOffset={1.9}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'rafeek')}
        isSeated={true}
        onSelect={() => onSelectMember?.('rafeek', 'bride_family')}
      />

      {/* 7. Mansoor seated on East chair */}
      <MaleFriendMesh
        name="Mansoor"
        position={[8.3, 0, 27.0]}
        rotation={[0, -Math.PI / 2, 0]}
        sherwaniColor="#f3efe6"
        trimColor="#ffd055"
        turbanColor="#2a6f5f"
        prop="sweets"
        animOffset={3.0}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'mansoor')}
        isSeated={true}
        isElder={true}
        onSelect={() => onSelectMember?.('mansoor', 'bride_family')}
      />

      {/* 8. Ameen seated on South chair */}
      <MaleFriendMesh
        name="Ameen"
        position={[6.5, 0, 28.8]}
        rotation={[0, Math.PI, 0]}
        sherwaniColor="#0e4a3e"
        trimColor="#ffd055"
        turbanColor="#edd490"
        prop="attar"
        animOffset={4.1}
        isNearby={isNearby && (!activeMemberId || activeMemberId === 'ameen')}
        isSeated={true}
        isElder={true}
        onSelect={() => onSelectMember?.('ameen', 'bride_family')}
      />
    </group>
  );
};

// Aliases for backwards compatibility
export const DiningBrideSquad = DiningBrideFriends;
export const BridesFriendNPC = DiningBrideFriends;
