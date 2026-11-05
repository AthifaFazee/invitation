import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CharacterGender } from '../../types';
import { globalInputs } from '../controls/useInputControls';

interface PlayerCharacterProps {
  gender: CharacterGender;
  position: [number, number, number];
  onPositionUpdate?: (pos: [number, number, number]) => void;
  reducedMotion?: boolean;
}

export const PlayerCharacter: React.FC<PlayerCharacterProps> = ({
  gender,
  position: initialPosition,
  onPositionUpdate,
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  // Position and movement state stored in refs for maximum performance
  const playerPos = useRef(new THREE.Vector3(...initialPosition));
  const velocity = useRef(new THREE.Vector3());
  const targetRotation = useRef(0);
  const currentRotation = useRef(0);
  const walkCycle = useRef(0);
  const isMoving = useRef(false);

  // Character style palette
  const colors = useMemo(() => {
    if (gender === 'female') {
      return {
        robe: '#08483b', // Deep emerald
        trim: '#edd28c', // Warm gold
        hijab: '#06382e', // Emerald hijab
        skin: '#eed9c4',
        shadow: '#031311',
      };
    } else {
      return {
        robe: '#f4efe3', // Ivory sherwani
        trim: '#dfb15b', // Royal gold trim
        hijab: '#edd28c', // Gold/ivory turban
        skin: '#e8ceb5',
        shadow: '#031311',
      };
    }
  }, [gender]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Movement calculation
    let moveX = 0;
    let moveZ = 0;

    // Check keyboard inputs
    if (globalInputs.forward) moveZ -= 1;
    if (globalInputs.backward) moveZ += 1;
    if (globalInputs.left) moveX -= 1;
    if (globalInputs.right) moveX += 1;

    // Check joystick input
    if (
      Math.abs(globalInputs.joystickVector.x) > 0.05 ||
      Math.abs(globalInputs.joystickVector.y) > 0.05
    ) {
      moveX = globalInputs.joystickVector.x;
      moveZ = -globalInputs.joystickVector.y;
    }

    const inputMagnitude = Math.sqrt(moveX * moveX + moveZ * moveZ);
    isMoving.current = inputMagnitude > 0.05;

    const speed = 7.5; // units per second
    if (isMoving.current) {
      // Normalize if keyboard diagonal
      const normFactor = inputMagnitude > 1 ? 1 / inputMagnitude : 1;
      const vx = moveX * normFactor * speed;
      const vz = moveZ * normFactor * speed;

      velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, vx, delta * 12);
      velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, vz, delta * 12);

      // Smooth character rotation toward movement angle
      targetRotation.current = Math.atan2(moveX, moveZ);
    } else {
      velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, 0, delta * 10);
      velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, 0, delta * 10);
    }

    // Apply movement with simple bounding box clamp for the connected palace
    playerPos.current.x += velocity.current.x * delta;
    playerPos.current.z += velocity.current.z * delta;

    // Keep player within palace boundaries (-38 to 38 on X, -38 to 38 on Z)
    playerPos.current.x = THREE.MathUtils.clamp(playerPos.current.x, -36, 36);
    playerPos.current.z = THREE.MathUtils.clamp(playerPos.current.z, -36, 36);

    // Apply position
    groupRef.current.position.copy(playerPos.current);

    // Smoothly slerp rotation
    let diff = targetRotation.current - currentRotation.current;
    // Normalize angle to -PI..PI
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    currentRotation.current += diff * Math.min(1, delta * 12);
    groupRef.current.rotation.y = currentRotation.current;

    // Animation: Walk cycle & idle breathing
    const movingSpeed = Math.sqrt(
      velocity.current.x * velocity.current.x + velocity.current.z * velocity.current.z
    );

    if (movingSpeed > 0.2 && !reducedMotion) {
      walkCycle.current += delta * movingSpeed * 1.8;

      // Bobbing
      if (bodyRef.current) {
        bodyRef.current.position.y = 1.05 + Math.abs(Math.sin(walkCycle.current * 2)) * 0.07;
      }

      // Leg swings
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(walkCycle.current) * 0.45;
        rightLegRef.current.rotation.x = -Math.sin(walkCycle.current) * 0.45;
      }

      // Arm swings opposite to legs
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -Math.sin(walkCycle.current) * 0.35;
        rightArmRef.current.rotation.x = Math.sin(walkCycle.current) * 0.35;
      }
    } else {
      // Idle breathing
      const idleTime = state.clock.getElapsedTime();
      if (bodyRef.current) {
        bodyRef.current.position.y = 1.05 + Math.sin(idleTime * 2.5) * 0.02;
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, delta * 8);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, delta * 8);
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = Math.sin(idleTime * 2) * 0.05;
        rightArmRef.current.rotation.x = -Math.sin(idleTime * 2) * 0.05;
      }
    }

    // Notify parent for HUD/minimap/quest distance calculations
    if (onPositionUpdate) {
      onPositionUpdate([playerPos.current.x, playerPos.current.y, playerPos.current.z]);
    }
  });

  return (
    <group ref={groupRef} position={initialPosition}>
      {/* Ground soft shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshBasicMaterial color={colors.shadow} transparent opacity={0.4} />
      </mesh>

      {/* Main animated body assembly */}
      <group ref={bodyRef} position={[0, 1.05, 0]}>
        {/* Head / Modest Hijab or Turban */}
        <group position={[0, 0.72, 0]}>
          {gender === 'female' ? (
            // Modest Hijab & subtle crown ornament
            <>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.26, 24, 24]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.6} />
              </mesh>
              {/* Hijab drape over shoulders */}
              <mesh position={[0, -0.16, 0.02]} rotation={[0.1, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.34, 0.28, 20]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.7} />
              </mesh>
              {/* Gold headband/ornament */}
              <mesh position={[0, 0.06, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.18, 0.02, 12, 24, Math.PI]} />
                <meshStandardMaterial color={colors.trim} metalness={0.9} roughness={0.2} />
              </mesh>
            </>
          ) : (
            // Elegant Sherwani Turban / Keffiyeh wrap
            <>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.24, 24, 24]} />
                <meshStandardMaterial color={colors.skin} roughness={0.5} />
              </mesh>
              {/* Royal Turban */}
              <mesh position={[0, 0.12, 0]}>
                <sphereGeometry args={[0.28, 24, 16]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.5} />
              </mesh>
              {/* Gold Sarpech / Turban Jewel */}
              <mesh position={[0, 0.18, 0.24]}>
                <coneGeometry args={[0.04, 0.1, 8]} />
                <meshStandardMaterial color={colors.trim} metalness={0.9} roughness={0.2} />
              </mesh>
            </>
          )}
        </group>

        {/* Torso / Sherwani / Abaya */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.25, 0.34, 0.8, 16]} />
          <meshStandardMaterial color={colors.robe} roughness={0.65} />
        </mesh>

        {/* Gold embroidered royal sash / belt */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.29, 0.31, 0.12, 16]} />
          <meshStandardMaterial color={colors.trim} metalness={0.8} roughness={0.25} />
        </mesh>

        {/* Lower flowing robe hem */}
        <mesh position={[0, -0.42, 0]}>
          <cylinderGeometry args={[0.34, 0.44, 0.75, 18]} />
          <meshStandardMaterial color={colors.robe} roughness={0.7} />
        </mesh>

        {/* Gold hem embroidery border */}
        <mesh position={[0, -0.78, 0]}>
          <torusGeometry args={[0.44, 0.025, 8, 24]} />
          <meshStandardMaterial color={colors.trim} metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.36, 0.38, 0]}>
          <mesh position={[0, -0.25, 0]}>
            <capsuleGeometry args={[0.08, 0.4, 8, 12]} />
            <meshStandardMaterial color={colors.robe} roughness={0.65} />
          </mesh>
          {/* Gold wrist cuff */}
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.04, 12]} />
            <meshStandardMaterial color={colors.trim} metalness={0.8} roughness={0.3} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.36, 0.38, 0]}>
          <mesh position={[0, -0.25, 0]}>
            <capsuleGeometry args={[0.08, 0.4, 8, 12]} />
            <meshStandardMaterial color={colors.robe} roughness={0.65} />
          </mesh>
          {/* Gold wrist cuff */}
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.04, 12]} />
            <meshStandardMaterial color={colors.trim} metalness={0.8} roughness={0.3} />
          </mesh>
        </group>

        {/* Subtle royal lantern / light bearer glow */}
        <pointLight position={[0, 0.4, 0.3]} intensity={0.4} distance={3} color="#f5e3ad" />
      </group>

      {/* Legs */}
      <group ref={leftLegRef} position={[-0.15, 0.45, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.07, 0.35, 8, 12]} />
          <meshStandardMaterial color="#051d18" roughness={0.7} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.15, 0.45, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.07, 0.35, 8, 12]} />
          <meshStandardMaterial color="#051d18" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};
