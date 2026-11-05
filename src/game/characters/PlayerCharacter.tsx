import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CharacterGender } from '../../types';
import { globalInputs } from '../controls/useInputControls';
import { activeCameraState } from '../camera/ThirdPersonCamera';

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
  const lastReportedPos = useRef(new THREE.Vector3(...initialPosition));
  const lastUpdateTime = useRef(0);

  // Handle fast-travel teleport when parent position changes significantly
  useEffect(() => {
    const target = new THREE.Vector3(...initialPosition);
    if (playerPos.current.distanceTo(target) > 1.5) {
      playerPos.current.copy(target);
      velocity.current.set(0, 0, 0);
      if (groupRef.current) {
        groupRef.current.position.copy(target);
      }
    }
  }, [initialPosition]);

  // Character style palette
  const colors = useMemo(() => {
    if (gender === 'female') {
      return {
        robe: '#0e5a4a', // Radiant rich emerald
        trim: '#f5d77f', // Bright royal gold
        hijab: '#0a4337', // Modest emerald hijab
        skin: '#eed9c4',
        shadow: '#05241d',
      };
    } else {
      return {
        robe: '#fbf9f4', // Crisp ivory sherwani
        trim: '#dfb15b', // Royal gold trim
        hijab: '#edd28c', // Gold/ivory turban
        skin: '#e8ceb5',
        shadow: '#05241d',
      };
    }
  }, [gender]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Raw input axes:
    // Forward / Backward (-1 to 1)
    let inputForward = 0;
    let inputRight = 0;

    if (globalInputs.forward) inputForward += 1;
    if (globalInputs.backward) inputForward -= 1;
    if (globalInputs.left) inputRight -= 1;
    if (globalInputs.right) inputRight += 1;

    // Add joystick input
    if (
      Math.abs(globalInputs.joystickVector.x) > 0.05 ||
      Math.abs(globalInputs.joystickVector.y) > 0.05
    ) {
      inputRight = globalInputs.joystickVector.x;
      inputForward = globalInputs.joystickVector.y;
    }

    const inputMagnitude = Math.sqrt(inputRight * inputRight + inputForward * inputForward);
    isMoving.current = inputMagnitude > 0.08;

    const speed = 8.5; // units per second for brisk, responsive movement

    if (isMoving.current) {
      // Normalize input vector so diagonals don't exceed 1.0
      const normFactor = inputMagnitude > 1 ? 1 / inputMagnitude : 1;
      const moveX = inputRight * normFactor;
      const moveZ = inputForward * normFactor;

      // CAMERA-RELATIVE TRANSFORMATION:
      // When camera azimuth is theta, camera forward on XZ is (-sin(theta), -cos(theta)),
      // and camera right is (cos(theta), -sin(theta)).
      const theta = activeCameraState.azimuth;
      const camForwardX = -Math.sin(theta);
      const camForwardZ = -Math.cos(theta);
      const camRightX = Math.cos(theta);
      const camRightZ = -Math.sin(theta);

      // World movement vector
      const worldMoveX = (moveZ * camForwardX + moveX * camRightX) * speed;
      const worldMoveZ = (moveZ * camForwardZ + moveX * camRightZ) * speed;

      velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, worldMoveX, delta * 14);
      velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, worldMoveZ, delta * 14);

      // Character rotation to face direction of movement
      targetRotation.current = Math.atan2(worldMoveX, worldMoveZ);
    } else {
      velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, 0, delta * 12);
      velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, 0, delta * 12);
    }

    // Apply movement with palace boundary clamp
    playerPos.current.x += velocity.current.x * delta;
    playerPos.current.z += velocity.current.z * delta;

    playerPos.current.x = THREE.MathUtils.clamp(playerPos.current.x, -36, 36);
    playerPos.current.z = THREE.MathUtils.clamp(playerPos.current.z, -36, 36);

    groupRef.current.position.copy(playerPos.current);

    // Smooth rotation slerp
    let diff = targetRotation.current - currentRotation.current;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    currentRotation.current += diff * Math.min(1, delta * 14);
    groupRef.current.rotation.y = currentRotation.current;

    // Procedural walk animation & idle breathing
    const movingSpeed = Math.sqrt(
      velocity.current.x * velocity.current.x + velocity.current.z * velocity.current.z
    );

    if (movingSpeed > 0.3 && !reducedMotion) {
      walkCycle.current += delta * movingSpeed * 1.6;

      if (bodyRef.current) {
        bodyRef.current.position.y = 1.05 + Math.abs(Math.sin(walkCycle.current * 2)) * 0.08;
      }

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(walkCycle.current) * 0.5;
        rightLegRef.current.rotation.x = -Math.sin(walkCycle.current) * 0.5;
      }

      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -Math.sin(walkCycle.current) * 0.4;
        rightArmRef.current.rotation.x = Math.sin(walkCycle.current) * 0.4;
      }
    } else {
      // Idle gentle breathing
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

    // Throttled notification to React parent (every 120ms or on distance delta > 0.4)
    const now = state.clock.getElapsedTime();
    if (onPositionUpdate && (now - lastUpdateTime.current > 0.12 || lastReportedPos.current.distanceTo(playerPos.current) > 0.5)) {
      lastUpdateTime.current = now;
      lastReportedPos.current.copy(playerPos.current);
      onPositionUpdate([playerPos.current.x, playerPos.current.y, playerPos.current.z]);
    }
  });

  return (
    <group ref={groupRef} position={initialPosition}>
      {/* Ground soft shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[1.3, 1.3]} />
        <meshBasicMaterial color={colors.shadow} transparent opacity={0.3} />
      </mesh>

      {/* Main animated body assembly */}
      <group ref={bodyRef} position={[0, 1.05, 0]}>
        {/* Head / Modest Hijab or Turban */}
        <group position={[0, 0.72, 0]}>
          {gender === 'female' ? (
            <>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.26, 24, 24]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.5} />
              </mesh>
              {/* Hijab drape over shoulders */}
              <mesh position={[0, -0.16, 0.02]} rotation={[0.1, 0, 0]}>
                <cylinderGeometry args={[0.22, 0.34, 0.28, 20]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.6} />
              </mesh>
              {/* Gold headband/ornament */}
              <mesh position={[0, 0.06, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.18, 0.02, 12, 24, Math.PI]} />
                <meshStandardMaterial color={colors.trim} metalness={0.9} roughness={0.2} />
              </mesh>
            </>
          ) : (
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
              {/* Gold Sarpech Jewel */}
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
          <meshStandardMaterial color={colors.robe} roughness={0.5} />
        </mesh>

        {/* Gold embroidered royal sash / belt */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.29, 0.31, 0.12, 16]} />
          <meshStandardMaterial color={colors.trim} metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Lower flowing robe hem */}
        <mesh position={[0, -0.42, 0]}>
          <cylinderGeometry args={[0.34, 0.44, 0.75, 18]} />
          <meshStandardMaterial color={colors.robe} roughness={0.55} />
        </mesh>

        {/* Gold hem embroidery border */}
        <mesh position={[0, -0.78, 0]}>
          <torusGeometry args={[0.44, 0.025, 8, 24]} />
          <meshStandardMaterial color={colors.trim} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.36, 0.38, 0]}>
          <mesh position={[0, -0.25, 0]}>
            <capsuleGeometry args={[0.08, 0.4, 8, 12]} />
            <meshStandardMaterial color={colors.robe} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.04, 12]} />
            <meshStandardMaterial color={colors.trim} metalness={0.85} roughness={0.2} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.36, 0.38, 0]}>
          <mesh position={[0, -0.25, 0]}>
            <capsuleGeometry args={[0.08, 0.4, 8, 12]} />
            <meshStandardMaterial color={colors.robe} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.04, 12]} />
            <meshStandardMaterial color={colors.trim} metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Legs */}
      <group ref={leftLegRef} position={[-0.15, 0.45, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.07, 0.35, 8, 12]} />
          <meshStandardMaterial color="#0b2e25" roughness={0.7} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.15, 0.45, 0]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.07, 0.35, 8, 12]} />
          <meshStandardMaterial color="#0b2e25" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};
