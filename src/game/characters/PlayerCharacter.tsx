import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CharacterGender } from '../../types';
import { globalInputs } from '../controls/useInputControls';
import { activeCameraState } from '../camera/ThirdPersonCamera';
import { resolvePlayerCollisions } from '../physics/CollisionSystem';
import { palaceAudio } from '../audio/PalaceAudio';

// Live 60 FPS frame-synced player position exposed directly for the camera
export const livePlayerPosition = new THREE.Vector3(0, 0, 42.5);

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
  const headRef = useRef<THREE.Group>(null);

  // Position and movement state stored in refs
  const playerPos = useRef(new THREE.Vector3(...initialPosition));
  const velocity = useRef(new THREE.Vector3());
  const targetRotation = useRef(0);
  const currentRotation = useRef(0);
  const walkCycle = useRef(0);
  const isMoving = useRef(false);
  const lastReportedPos = useRef(new THREE.Vector3(...initialPosition));
  const lastUpdateTime = useRef(0);
  const currentStepLevel = useRef(0);
  const isOnStairs = useRef(false);

  // Handle fast-travel teleport when parent position changes significantly
  useEffect(() => {
    const target = new THREE.Vector3(...initialPosition);
    if (playerPos.current.distanceTo(target) > 1.5) {
      playerPos.current.copy(target);
      livePlayerPosition.copy(target);
      velocity.current.set(0, 0, 0);
      if (groupRef.current) {
        groupRef.current.position.copy(target);
      }
    }
  }, [initialPosition]);

  // Character realistic palette
  const colors = useMemo(() => {
    if (gender === 'female') {
      return {
        robe: '#0d5747', // Radiant rich emerald silk
        trim: '#f5ce62', // Bright royal gold
        hijab: '#094336', // Modest emerald hijab
        skin: '#ecd5bf', // Natural warm skin
        eyes: '#2e1c14',
        shadow: '#06261f',
      };
    } else {
      return {
        robe: '#faf7f0', // Crisp ivory raw silk sherwani
        trim: '#e5b842', // Royal gold zardozi embroidery
        hijab: '#edd490', // Gold/ivory ceremonial turban
        skin: '#e5cbb3', // Natural warm skin
        eyes: '#2e1c14',
        shadow: '#06261f',
      };
    }
  }, [gender]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Movement axes
    let inputForward = 0;
    let inputRight = 0;

    if (globalInputs.forward) inputForward += 1;
    if (globalInputs.backward) inputForward -= 1;
    if (globalInputs.left) inputRight -= 1;
    if (globalInputs.right) inputRight += 1;

    // Joystick input
    if (
      Math.abs(globalInputs.joystickVector.x) > 0.05 ||
      Math.abs(globalInputs.joystickVector.y) > 0.05
    ) {
      inputRight = globalInputs.joystickVector.x;
      inputForward = globalInputs.joystickVector.y;
    }

    const inputMagnitude = Math.sqrt(inputRight * inputRight + inputForward * inputForward);
    isMoving.current = inputMagnitude > 0.08;

    // Adaptive speed: comfortable walking pace (5.8) or brisk sprint (8.2 with Shift)
    const baseSpeed = globalInputs.sprint ? 8.2 : 5.8;
    const speed = baseSpeed * (isOnStairs.current ? 0.88 : 1.0);

    if (isMoving.current) {
      const normFactor = inputMagnitude > 1 ? 1 / inputMagnitude : 1;
      const moveX = inputRight * normFactor;
      const moveZ = inputForward * normFactor;

      // Camera-relative navigation
      const theta = activeCameraState.azimuth;
      const camForwardX = -Math.sin(theta);
      const camForwardZ = -Math.cos(theta);
      const camRightX = Math.cos(theta);
      const camRightZ = -Math.sin(theta);

      const targetMoveX = (moveZ * camForwardX + moveX * camRightX) * speed;
      const targetMoveZ = (moveZ * camForwardZ + moveX * camRightZ) * speed;

      // Smooth acceleration with natural inertia
      velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, targetMoveX, delta * 8.5);
      velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, targetMoveZ, delta * 8.5);

      if (Math.abs(targetMoveX) > 0.1 || Math.abs(targetMoveZ) > 0.1) {
        targetRotation.current = Math.atan2(targetMoveX, targetMoveZ);
      }
    } else {
      // Smooth deceleration with natural ground friction (coasting gently to stop)
      velocity.current.x = THREE.MathUtils.lerp(velocity.current.x, 0, delta * 9.5);
      velocity.current.z = THREE.MathUtils.lerp(velocity.current.z, 0, delta * 9.5);
    }

    // Step forward with continuous velocity
    const nextX = playerPos.current.x + velocity.current.x * delta;
    const nextZ = playerPos.current.z + velocity.current.z * delta;

    // =========================================================================
    // RDR2-STYLE SOLID COLLISION RESOLUTION & SURFACE SLIDING
    // =========================================================================
    const collisionResult = resolvePlayerCollisions(nextX, nextZ, 0.44);
    playerPos.current.x = collisionResult.x;
    playerPos.current.z = collisionResult.z;

    if (collisionResult.collided) {
      velocity.current.multiplyScalar(0.92); // Fluid sliding friction along walls/obstacles
    }

    // =========================================================================
    // SMOOTH STAIR & PLATFORM ELEVATION (Zero Jitter, Zero Step-Jump Glitch)
    // =========================================================================
    let targetY = 0.0;
    const px = playerPos.current.x;
    const pz = playerPos.current.z;

    // 1. Outside Grand Entrance Red Carpet Stairs (z: 37.0 to 33.5, |x| <= 3.8)
    if (Math.abs(px) <= 3.8 && pz >= 33.5 && pz <= 37.0) {
      isOnStairs.current = true;
      const progress = (37.0 - pz) / 3.5; // 0.0 at z=37.0, 1.0 at z=33.5
      targetY = THREE.MathUtils.clamp(progress * 0.8, 0, 0.8);

      const stepIdx = Math.min(4, Math.max(0, Math.floor(progress * 5)));
      if (currentStepLevel.current !== stepIdx) {
        palaceAudio.playFootstep(stepIdx > currentStepLevel.current);
        currentStepLevel.current = stepIdx;
      }
    }
    // 2. Elevated Grand Gate Terrace (z: 31.5 to 33.5, |x| <= 4.2)
    else if (Math.abs(px) <= 4.2 && pz > 31.5 && pz < 33.5) {
      targetY = 0.8;
      isOnStairs.current = false;
      currentStepLevel.current = 5;
    }
    // 3. Inside Courtyard Descent Stairs (z: 28.0 to 31.5, |x| <= 3.8)
    else if (Math.abs(px) <= 3.8 && pz >= 28.0 && pz <= 31.5) {
      isOnStairs.current = true;
      const progress = (pz - 28.0) / 3.5; // 0.0 at z=28.0 (bottom), 1.0 at z=31.5 (top)
      targetY = THREE.MathUtils.clamp(progress * 0.8, 0, 0.8);

      const stepIdx = Math.min(4, Math.max(0, Math.floor(progress * 5)));
      if (currentStepLevel.current !== stepIdx) {
        palaceAudio.playFootstep(stepIdx > currentStepLevel.current);
        currentStepLevel.current = stepIdx;
      }
    }
    // 4. Grand Marriage Hall Stage Dais Stairs (z: -25.5 to -34.0, |x| <= 3.3)
    else if (Math.abs(px) <= 3.3 && pz <= -25.5 && pz >= -34.0) {
      if (pz > -26.8) {
        isOnStairs.current = true;
        const progress = (-pz - 25.5) / 1.3;
        targetY = THREE.MathUtils.clamp(progress * 0.8, 0, 0.8);

        const stepIdx = Math.min(3, Math.max(0, Math.floor(progress * 4)));
        if (currentStepLevel.current !== stepIdx) {
          palaceAudio.playFootstep(true);
          currentStepLevel.current = stepIdx;
        }
      } else {
        // Standing elevated on top of the royal stage platform
        targetY = 0.8;
        isOnStairs.current = false;
        currentStepLevel.current = 4;
      }
    }
    // Ground level everywhere else
    else {
      targetY = 0.0;
      isOnStairs.current = false;
      currentStepLevel.current = 0;
    }

    // Smooth physics vertical interpolation
    playerPos.current.y = THREE.MathUtils.lerp(playerPos.current.y, targetY, delta * 12);

    groupRef.current.position.copy(playerPos.current);
    livePlayerPosition.copy(playerPos.current);

    // Smooth character rotation blending (natural arcing turns, no instant snap)
    let diff = targetRotation.current - currentRotation.current;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    currentRotation.current += diff * Math.min(1, delta * 9.5);
    groupRef.current.rotation.y = currentRotation.current;

    // Walking animation
    const movingSpeed = Math.sqrt(
      velocity.current.x * velocity.current.x + velocity.current.z * velocity.current.z
    );

    if (movingSpeed > 0.25 && !reducedMotion) {
      // Natural cadence calibrated to ground velocity
      walkCycle.current += delta * movingSpeed * 1.05;
      const strideFactor = Math.min(1.2, movingSpeed / 5.5);

      if (bodyRef.current) {
        // Subtle vertical step impact bobbing
        const bobAmp = isOnStairs.current ? 0.08 : 0.05;
        bodyRef.current.position.y = 1.05 + Math.abs(Math.sin(walkCycle.current * 2)) * bobAmp;
        bodyRef.current.rotation.z = Math.sin(walkCycle.current) * 0.03 * strideFactor;
      }

      if (leftLegRef.current && rightLegRef.current) {
        if (isOnStairs.current) {
          // Distinct stair-climbing step knee and foot lift
          const swing = Math.sin(walkCycle.current);
          leftLegRef.current.rotation.x = swing * 0.65;
          rightLegRef.current.rotation.x = -swing * 0.65;
          leftLegRef.current.position.y = Math.max(0, swing) * 0.10;
          rightLegRef.current.position.y = Math.max(0, -swing) * 0.10;
        } else {
          // Standard ground walking swing dynamically scaled by movement velocity
          leftLegRef.current.position.y = 0;
          rightLegRef.current.position.y = 0;
          const legSwing = 0.50 * strideFactor;
          leftLegRef.current.rotation.x = Math.sin(walkCycle.current) * legSwing;
          rightLegRef.current.rotation.x = -Math.sin(walkCycle.current) * legSwing;
        }
      }

      if (leftArmRef.current && rightArmRef.current) {
        const armSwing = 0.38 * strideFactor;
        leftArmRef.current.rotation.x = -Math.sin(walkCycle.current) * armSwing;
        rightArmRef.current.rotation.x = Math.sin(walkCycle.current) * armSwing;
      }

      if (headRef.current) {
        headRef.current.rotation.x = -Math.abs(Math.sin(walkCycle.current * 2)) * 0.02;
      }
    } else {
      // Smoothly return body and limbs to graceful idle breathing pose (no pop)
      const idleTime = state.clock.getElapsedTime();
      if (bodyRef.current) {
        bodyRef.current.position.y = THREE.MathUtils.lerp(
          bodyRef.current.position.y,
          1.05 + Math.sin(idleTime * 2.4) * 0.02,
          delta * 6
        );
        bodyRef.current.rotation.z = THREE.MathUtils.lerp(bodyRef.current.rotation.z, 0, delta * 6);
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.position.y = THREE.MathUtils.lerp(leftLegRef.current.position.y, 0, delta * 8);
        rightLegRef.current.position.y = THREE.MathUtils.lerp(rightLegRef.current.position.y, 0, delta * 8);
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, delta * 8);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, delta * 8);
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.x,
          Math.sin(idleTime * 2) * 0.04,
          delta * 6
        );
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.x,
          -Math.sin(idleTime * 2) * 0.04,
          delta * 6
        );
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0, delta * 6);
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          Math.sin(idleTime * 0.8) * 0.05,
          delta * 6
        );
      }
    }

    // Throttled notification to React parent
    const now = state.clock.getElapsedTime();
    if (
      onPositionUpdate &&
      (now - lastUpdateTime.current > 0.12 ||
        lastReportedPos.current.distanceTo(playerPos.current) > 0.5)
    ) {
      lastUpdateTime.current = now;
      lastReportedPos.current.copy(playerPos.current);
      onPositionUpdate([playerPos.current.x, playerPos.current.y, playerPos.current.z]);
    }
  });

  return (
    <group ref={groupRef} position={initialPosition}>
      {/* Ground soft contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[1.35, 1.35]} />
        <meshBasicMaterial color={colors.shadow} transparent opacity={0.35} />
      </mesh>

      {/* Main animated body assembly */}
      <group ref={bodyRef} position={[0, 1.05, 0]}>
        {/* Head Assembly */}
        <group ref={headRef} position={[0, 0.72, 0]}>
          <mesh position={[0, 0, 0]} castShadow>
            <sphereGeometry args={[0.23, 24, 24]} />
            <meshStandardMaterial color={colors.skin} roughness={0.4} />
          </mesh>

          <mesh position={[-0.07, 0.04, 0.2]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color={colors.eyes} roughness={0.2} />
          </mesh>
          <mesh position={[0.07, 0.04, 0.2]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color={colors.eyes} roughness={0.2} />
          </mesh>

          {gender === 'female' ? (
            <>
              <mesh position={[0, 0.03, -0.02]} castShadow>
                <sphereGeometry args={[0.265, 24, 24]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.5} />
              </mesh>
              <mesh position={[0, -0.16, 0.02]} rotation={[0.08, 0, 0]} castShadow>
                <cylinderGeometry args={[0.23, 0.35, 0.28, 20]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.08, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.18, 0.022, 10, 24, Math.PI]} />
                <meshStandardMaterial color={colors.trim} metalness={0.92} roughness={0.16} />
              </mesh>
            </>
          ) : (
            <>
              <mesh position={[0, 0.13, -0.01]} castShadow>
                <sphereGeometry args={[0.285, 24, 18]} />
                <meshStandardMaterial color={colors.hijab} roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.06, 0.05]} rotation={[0.15, 0, 0]}>
                <torusGeometry args={[0.25, 0.04, 10, 24]} />
                <meshStandardMaterial color={colors.trim} metalness={0.85} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.18, 0.25]} castShadow>
                <coneGeometry args={[0.045, 0.11, 8]} />
                <meshStandardMaterial color={colors.trim} metalness={0.95} roughness={0.1} />
              </mesh>
            </>
          )}
        </group>

        {/* Torso */}
        <mesh position={[0, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.33, 0.78, 18]} />
          <meshStandardMaterial color={colors.robe} roughness={0.45} />
        </mesh>

        <mesh position={[0, 0.54, 0]}>
          <cylinderGeometry args={[0.19, 0.21, 0.1, 16]} />
          <meshStandardMaterial color={colors.trim} metalness={0.88} roughness={0.2} />
        </mesh>

        <mesh position={[0, 0.16, 0.25]} castShadow>
          <boxGeometry args={[0.07, 0.74, 0.05]} />
          <meshStandardMaterial color={colors.trim} metalness={0.92} roughness={0.18} />
        </mesh>
        {[-0.15, -0.05, 0.05, 0.15, 0.25].map((y, i) => (
          <mesh key={`btn-${i}`} position={[0, y, 0.29]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <meshStandardMaterial color="#fffbe6" metalness={0.95} />
          </mesh>
        ))}

        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.295, 0.315, 0.12, 18]} />
          <meshStandardMaterial color={colors.trim} metalness={0.88} roughness={0.2} />
        </mesh>

        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.33, 0.45, 0.76, 20]} />
          <meshStandardMaterial color={colors.robe} roughness={0.5} />
        </mesh>

        <mesh position={[0, -0.78, 0]}>
          <torusGeometry args={[0.45, 0.025, 8, 28]} />
          <meshStandardMaterial color={colors.trim} metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.36, 0.38, 0]}>
          <mesh position={[0, -0.25, 0]} castShadow>
            <capsuleGeometry args={[0.08, 0.42, 8, 12]} />
            <meshStandardMaterial color={colors.robe} roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.47, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.05, 12]} />
            <meshStandardMaterial color={colors.trim} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.54, 0]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial color={colors.skin} roughness={0.4} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.36, 0.38, 0]}>
          <mesh position={[0, -0.25, 0]} castShadow>
            <capsuleGeometry args={[0.08, 0.42, 8, 12]} />
            <meshStandardMaterial color={colors.robe} roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.47, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.05, 12]} />
            <meshStandardMaterial color={colors.trim} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.54, 0]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial color={colors.skin} roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* Legs */}
      <group ref={leftLegRef} position={[-0.15, 0.45, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.38, 8, 12]} />
          <meshStandardMaterial color="#0c382e" roughness={0.65} />
        </mesh>
        <mesh position={[0, -0.44, 0.06]} castShadow>
          <boxGeometry args={[0.1, 0.06, 0.2]} />
          <meshStandardMaterial color="#f5ce62" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      <group ref={rightLegRef} position={[0.15, 0.45, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.38, 8, 12]} />
          <meshStandardMaterial color="#0c382e" roughness={0.65} />
        </mesh>
        <mesh position={[0, -0.44, 0.06]} castShadow>
          <boxGeometry args={[0.1, 0.06, 0.2]} />
          <meshStandardMaterial color="#f5ce62" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};
