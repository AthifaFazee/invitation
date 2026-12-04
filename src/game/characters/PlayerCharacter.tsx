import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CharacterGender, WeddingTeam } from '../../types';
import { globalInputs } from '../controls/useInputControls';
import { activeCameraState } from '../camera/ThirdPersonCamera';
import { resolvePlayerCollisions } from '../physics/CollisionSystem';
import { palaceAudio } from '../audio/PalaceAudio';

// Live 60 FPS frame-synced player position exposed directly for the camera
export const livePlayerPosition = new THREE.Vector3(0, 0, 42.5);

export interface NavigationTarget {
  position: [number, number, number];
  lookAt: [number, number, number];
  nonce: number;
}

export interface SeatedState {
  seatPos: [number, number, number];
  rotationY: number;
}

interface PlayerCharacterProps {
  gender: CharacterGender;
  team?: WeddingTeam;
  position: [number, number, number];
  navigationTarget?: NavigationTarget | null;
  seatedState?: SeatedState | null;
  onPositionUpdate?: (pos: [number, number, number]) => void;
  reducedMotion?: boolean;
  danceTrigger?: number;
}

export const PlayerCharacter: React.FC<PlayerCharacterProps> = ({
  gender,
  team = 'bride',
  position: initialPosition,
  navigationTarget,
  seatedState = null,
  onPositionUpdate,
  reducedMotion = false,
  danceTrigger = 0,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const danceRingRef = useRef<THREE.Mesh>(null);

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

  // Celebratory 3D Dance Animation state
  const pendingDanceRef = useRef(false);
  const danceStartTimeRef = useRef(-10);
  const danceEndTimeRef = useRef(-10);
  const danceSpinOffset = useRef(0);

  useEffect(() => {
    if (danceTrigger > 0) {
      pendingDanceRef.current = true;
    }
  }, [danceTrigger]);

  // Handle explicit navigation to a tapped character (works at any distance)
  useEffect(() => {
    if (!navigationTarget) return;
    const resolved = resolvePlayerCollisions(
      navigationTarget.position[0],
      navigationTarget.position[2],
      0.44
    );
    const target = new THREE.Vector3(resolved.x, navigationTarget.position[1], resolved.z);
    playerPos.current.copy(target);
    livePlayerPosition.copy(target);
    velocity.current.set(0, 0, 0);
    if (groupRef.current) {
      groupRef.current.position.copy(target);
    }

    const dx = navigationTarget.lookAt[0] - target.x;
    const dz = navigationTarget.lookAt[2] - target.z;
    if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001) {
      targetRotation.current = Math.atan2(dx, dz);
      currentRotation.current = targetRotation.current;
      if (groupRef.current) {
        groupRef.current.rotation.y = currentRotation.current;
      }
    }

    onPositionUpdate?.([target.x, target.y, target.z]);
  }, [navigationTarget, onPositionUpdate]);

  // Handle fast-travel teleport when parent position changes significantly
  useEffect(() => {
    if (seatedState) return;
    const target = new THREE.Vector3(...initialPosition);
    if (playerPos.current.distanceTo(target) > 1.5) {
      playerPos.current.copy(target);
      livePlayerPosition.copy(target);
      velocity.current.set(0, 0, 0);
      if (groupRef.current) {
        groupRef.current.position.copy(target);
      }
    }
  }, [initialPosition, seatedState]);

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

    // Seated pose at banquet table chair
    if (seatedState) {
      playerPos.current.set(seatedState.seatPos[0], seatedState.seatPos[1], seatedState.seatPos[2]);
      livePlayerPosition.copy(playerPos.current);
      velocity.current.set(0, 0, 0);
      groupRef.current.position.copy(playerPos.current);
      currentRotation.current = seatedState.rotationY;
      targetRotation.current = seatedState.rotationY;
      groupRef.current.rotation.y = seatedState.rotationY;

      const t = state.clock.getElapsedTime();
      if (bodyRef.current) {
        bodyRef.current.position.y = THREE.MathUtils.damp(
          bodyRef.current.position.y,
          0.65 + Math.sin(t * 1.6) * 0.008,
          10.0,
          delta
        );
        bodyRef.current.rotation.z = THREE.MathUtils.damp(bodyRef.current.rotation.z, 0, 8.0, delta);
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = THREE.MathUtils.damp(leftArmRef.current.rotation.x, -0.55, 8.0, delta);
        rightArmRef.current.rotation.x = THREE.MathUtils.damp(rightArmRef.current.rotation.x, -0.45, 8.0, delta);
        leftArmRef.current.rotation.z = THREE.MathUtils.damp(leftArmRef.current.rotation.z, 0.08, 8.0, delta);
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, -0.08, 8.0, delta);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.damp(
          headRef.current.rotation.y,
          Math.sin(t * 0.8) * 0.06,
          7.0,
          delta
        );
      }
      if (danceRingRef.current) {
        danceRingRef.current.visible = false;
      }
      return;
    }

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
    const speed = baseSpeed;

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

      // Smooth acceleration with frame-rate independent inertia damping
      velocity.current.x = THREE.MathUtils.damp(velocity.current.x, targetMoveX, 9.5, delta);
      velocity.current.z = THREE.MathUtils.damp(velocity.current.z, targetMoveZ, 9.5, delta);

      if (Math.abs(targetMoveX) > 0.1 || Math.abs(targetMoveZ) > 0.1) {
        targetRotation.current = Math.atan2(targetMoveX, targetMoveZ);
      }
    } else {
      // Smooth deceleration with natural ground friction (coasting gently to stop)
      velocity.current.x = THREE.MathUtils.damp(velocity.current.x, 0, 11.0, delta);
      velocity.current.z = THREE.MathUtils.damp(velocity.current.z, 0, 11.0, delta);
    }

    // =========================================================================
    // AIRTIGHT CONTINUOUS COLLISION DETECTION & SURFACE SLIDING (ZERO PENETRATION)
    // =========================================================================
    // Sub-stepping ensures fast movement / sprinting can NEVER tunnel inside any object
    const subSteps = 2;
    const subDelta = delta / subSteps;
    for (let step = 0; step < subSteps; step++) {
      const stepNextX = playerPos.current.x + velocity.current.x * subDelta;
      const stepNextZ = playerPos.current.z + velocity.current.z * subDelta;
      const res = resolvePlayerCollisions(stepNextX, stepNextZ, 0.44);
      playerPos.current.x = res.x;
      playerPos.current.z = res.z;

      if (res.collided) {
        // Cancel velocity pointing directly into the obstacle (slide along tangent)
        const dot = velocity.current.x * res.normalX + velocity.current.z * res.normalZ;
        if (dot < 0) {
          velocity.current.x -= dot * res.normalX;
          velocity.current.z -= dot * res.normalZ;
        }
        velocity.current.multiplyScalar(0.96);
      }
    }

    // =========================================================================
    // SEAMLESS FLAT GROUND & STAGE DAIS ELEVATION
    // =========================================================================
    let targetY = 0.0;
    const px = playerPos.current.x;
    const pz = playerPos.current.z;

    // Grand Marriage Hall Royal Stage Dais (z: -25.5 to -34.0, |x| <= 3.3)
    if (Math.abs(px) <= 3.3 && pz <= -25.5 && pz >= -34.0) {
      if (pz > -26.8) {
        isOnStairs.current = true;
        const progress = (-pz - 25.5) / 1.3;
        targetY = THREE.MathUtils.clamp(progress * 0.8, 0, 0.8);
      } else {
        targetY = 0.8;
        isOnStairs.current = false;
      }
    } else {
      targetY = 0.0;
      isOnStairs.current = false;
    }

    // Smooth physics vertical interpolation
    playerPos.current.y = THREE.MathUtils.damp(playerPos.current.y, targetY, 14.0, delta);

    const now = state.clock.getElapsedTime();

    // Activate 3.8s celebratory dance trigger synced to R3F clock
    if (pendingDanceRef.current) {
      danceStartTimeRef.current = now;
      danceEndTimeRef.current = now + 3.8;
      pendingDanceRef.current = false;
    }

    const isDancing = !reducedMotion && now < danceEndTimeRef.current;

    groupRef.current.position.copy(playerPos.current);
    livePlayerPosition.copy(playerPos.current);

    // Frame-rate independent smooth rotational turning (natural arcing turns, no instant snap)
    let diff = targetRotation.current - currentRotation.current;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    currentRotation.current += diff * Math.min(1, 1 - Math.exp(-12.0 * delta));

    // Walking / Dancing / Idle animation state machine
    const movingSpeed = Math.sqrt(
      velocity.current.x * velocity.current.x + velocity.current.z * velocity.current.z
    );

    if (isDancing && movingSpeed <= 0.45) {
      // Celebratory 3D Wedding Dance! (Bhangra/Dabke hops, raised waving hands & joyful spins)
      const beat = now * 11.0;
      const elapsedDance = now - danceStartTimeRef.current;
      // Two smooth celebratory 360-degree spins across the 3.8s dance
      danceSpinOffset.current = (elapsedDance / 3.8) * Math.PI * 4;
      groupRef.current.rotation.y = currentRotation.current + danceSpinOffset.current;

      if (bodyRef.current) {
        bodyRef.current.position.y = 1.05 + Math.abs(Math.sin(beat)) * 0.22;
        bodyRef.current.rotation.z = Math.sin(beat * 0.5) * 0.14;
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.position.y = Math.max(0, Math.sin(beat)) * 0.14;
        rightLegRef.current.position.y = Math.max(0, -Math.sin(beat)) * 0.14;
        leftLegRef.current.rotation.x = Math.sin(beat) * 0.45;
        rightLegRef.current.rotation.x = -Math.sin(beat) * 0.45;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = -1.95 - Math.sin(beat) * 0.42;
        rightArmRef.current.rotation.z = 1.95 + Math.cos(beat) * 0.42;
        leftArmRef.current.rotation.x = Math.sin(beat) * 0.35;
        rightArmRef.current.rotation.x = -Math.sin(beat) * 0.35;
      }
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(beat * 0.5) * 0.12;
        headRef.current.rotation.y = Math.sin(beat * 0.25) * 0.2;
      }
      if (danceRingRef.current) {
        danceRingRef.current.visible = true;
        danceRingRef.current.scale.setScalar(1 + Math.sin(beat) * 0.14);
      }
    } else if (movingSpeed > 0.25 && !reducedMotion) {
      danceSpinOffset.current = THREE.MathUtils.damp(danceSpinOffset.current, 0, 10.0, delta);
      groupRef.current.rotation.y = currentRotation.current + danceSpinOffset.current;

      // Natural cadence calibrated to ground velocity
      walkCycle.current += delta * movingSpeed * 1.05;
      const strideFactor = Math.min(1.2, movingSpeed / 5.5);

      if (bodyRef.current) {
        // Subtle vertical step impact bobbing
        bodyRef.current.position.y = 1.05 + Math.abs(Math.sin(walkCycle.current * 2)) * 0.035;
        bodyRef.current.rotation.z = Math.sin(walkCycle.current) * 0.025 * strideFactor;
      }

      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.position.y = 0;
        rightLegRef.current.position.y = 0;
        const legSwing = 0.48 * strideFactor;
        leftLegRef.current.rotation.x = Math.sin(walkCycle.current) * legSwing;
        rightLegRef.current.rotation.x = -Math.sin(walkCycle.current) * legSwing;
      }

      if (leftArmRef.current && rightArmRef.current) {
        if (isDancing) {
          // Keep joyful raised waving arms even while walking!
          const beat = now * 11.0;
          leftArmRef.current.rotation.z = -1.65 - Math.sin(beat) * 0.35;
          rightArmRef.current.rotation.z = 1.65 + Math.cos(beat) * 0.35;
        } else {
          leftArmRef.current.rotation.z = THREE.MathUtils.damp(leftArmRef.current.rotation.z, 0, 10.0, delta);
          rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, 0, 10.0, delta);
        }
        const armSwing = 0.36 * strideFactor;
        leftArmRef.current.rotation.x = -Math.sin(walkCycle.current) * armSwing;
        rightArmRef.current.rotation.x = Math.sin(walkCycle.current) * armSwing;
      }

      if (headRef.current) {
        headRef.current.rotation.x = -Math.abs(Math.sin(walkCycle.current * 2)) * 0.02;
        headRef.current.rotation.z = THREE.MathUtils.damp(headRef.current.rotation.z, 0, 10.0, delta);
      }

      if (danceRingRef.current) {
        danceRingRef.current.visible = isDancing;
      }
    } else {
      danceSpinOffset.current = THREE.MathUtils.damp(danceSpinOffset.current, 0, 8.0, delta);
      groupRef.current.rotation.y = currentRotation.current + danceSpinOffset.current;

      // Smoothly return body and limbs to graceful idle breathing pose (zero jerk)
      const idleTime = now;
      if (bodyRef.current) {
        bodyRef.current.position.y = THREE.MathUtils.damp(
          bodyRef.current.position.y,
          1.05 + Math.sin(idleTime * 2.4) * 0.02,
          7.0,
          delta
        );
        bodyRef.current.rotation.z = THREE.MathUtils.damp(bodyRef.current.rotation.z, 0, 7.0, delta);
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.position.y = THREE.MathUtils.damp(leftLegRef.current.position.y, 0, 9.0, delta);
        rightLegRef.current.position.y = THREE.MathUtils.damp(rightLegRef.current.position.y, 0, 9.0, delta);
        leftLegRef.current.rotation.x = THREE.MathUtils.damp(leftLegRef.current.rotation.x, 0, 9.0, delta);
        rightLegRef.current.rotation.x = THREE.MathUtils.damp(rightLegRef.current.rotation.x, 0, 9.0, delta);
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.damp(leftArmRef.current.rotation.z, 0, 9.0, delta);
        rightArmRef.current.rotation.z = THREE.MathUtils.damp(rightArmRef.current.rotation.z, 0, 9.0, delta);
        leftArmRef.current.rotation.x = THREE.MathUtils.damp(
          leftArmRef.current.rotation.x,
          Math.sin(idleTime * 2) * 0.035,
          7.0,
          delta
        );
        rightArmRef.current.rotation.x = THREE.MathUtils.damp(
          rightArmRef.current.rotation.x,
          -Math.sin(idleTime * 2) * 0.035,
          7.0,
          delta
        );
      }
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.damp(headRef.current.rotation.z, 0, 8.0, delta);
        headRef.current.rotation.x = THREE.MathUtils.damp(headRef.current.rotation.x, 0, 7.0, delta);
        headRef.current.rotation.y = THREE.MathUtils.damp(
          headRef.current.rotation.y,
          Math.sin(idleTime * 0.8) * 0.045,
          7.0,
          delta
        );
      }
      if (danceRingRef.current) {
        danceRingRef.current.visible = false;
      }
    }

    // Only notify React parent when player moved significantly (eliminates idle re-renders)
    const distSq = lastReportedPos.current.distanceToSquared(playerPos.current);
    const shouldReportMove = distSq >= 0.64 && now - lastUpdateTime.current >= 0.28;
    const shouldReportStop = movingSpeed < 0.08 && distSq >= 0.04 && now - lastUpdateTime.current >= 0.2;
    if (onPositionUpdate && (shouldReportMove || shouldReportStop)) {
      lastUpdateTime.current = now;
      lastReportedPos.current.copy(playerPos.current);
      onPositionUpdate([playerPos.current.x, playerPos.current.y, playerPos.current.z]);
    }
  });

  return (
    <group ref={groupRef} position={initialPosition}>
      {/* Ground soft realistic contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[0.62, 24]} />
        <meshBasicMaterial color="#020e0c" transparent opacity={0.4} />
      </mesh>

      {/* Joyous Golden Dance Celebration Aura Ring */}
      <mesh ref={danceRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} visible={false}>
        <ringGeometry args={[0.72, 0.96, 28]} />
        <meshBasicMaterial
          color={team === 'bride' ? '#f472b6' : '#ffd055'}
          transparent
          opacity={0.82}
          side={THREE.DoubleSide}
        />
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

        {/* Team Allegiance Waist Sash (Rose Silk for Team Bride / Gold for Team Groom) */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.295, 0.315, 0.12, 18]} />
          <meshStandardMaterial
            color={team === 'bride' ? '#ec4899' : colors.trim}
            metalness={team === 'bride' ? 0.55 : 0.88}
            roughness={team === 'bride' ? 0.25 : 0.2}
          />
        </mesh>

        {seatedState ? (
          <group position={[0, -0.28, 0.14]} rotation={[0.45, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.31, 0.43, 0.58, 20]} />
              <meshStandardMaterial color={colors.robe} roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.28, 0]}>
              <torusGeometry args={[0.43, 0.025, 8, 28]} />
              <meshStandardMaterial color={colors.trim} metalness={0.92} roughness={0.18} />
            </mesh>
          </group>
        ) : (
          <>
            <mesh position={[0, -0.42, 0]} castShadow>
              <cylinderGeometry args={[0.33, 0.45, 0.76, 20]} />
              <meshStandardMaterial color={colors.robe} roughness={0.5} />
            </mesh>

            <mesh position={[0, -0.78, 0]}>
              <torusGeometry args={[0.45, 0.025, 8, 28]} />
              <meshStandardMaterial color={colors.trim} metalness={0.92} roughness={0.18} />
            </mesh>
          </>
        )}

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
