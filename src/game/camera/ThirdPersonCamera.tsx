import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { cameraLookDelta } from '../controls/useInputControls';
import { clampCameraDistance } from '../physics/CollisionSystem';
import { playerMotionState } from '../characters/PlayerCharacter';

// Expose active camera state for camera-relative character navigation
export const activeCameraState = {
  azimuth: 0,
};

interface ThirdPersonCameraProps {
  targetPosition: [number, number, number];
  cinematicMode?: boolean;
}

export const ThirdPersonCamera: React.FC<ThirdPersonCameraProps> = ({
  targetPosition,
  cinematicMode = false,
}) => {
  const { camera, gl } = useThree();

  // Spherical orbit parameters
  // Azimuth = 0 places camera behind player (looking North towards the gate)
  const azimuth = useRef(0);
  const elevation = useRef(0.28);
  const distance = useRef(5.4); // Comfortable, cinematic player framing
  const isPointerDown = useRef(false);
  const lastPointerPos = useRef({ x: 0, y: 0 });
  const lastManualTime = useRef(0);

  const currentCamPos = useRef(new THREE.Vector3(0, 3.5, 6));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.4, 0));

  useEffect(() => {
    const domElement = gl.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('.hud-overlay')) return;
      isPointerDown.current = true;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };
      lastManualTime.current = performance.now() / 1000;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isPointerDown.current) return;
      const dx = e.clientX - lastPointerPos.current.x;
      const dy = e.clientY - lastPointerPos.current.y;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };
      lastManualTime.current = performance.now() / 1000;

      const sensitivity = 0.005;
      azimuth.current -= dx * sensitivity;
      elevation.current += dy * sensitivity;

      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.08, 0.75);
    };

    const handlePointerUp = () => {
      isPointerDown.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      distance.current += e.deltaY * 0.003;
      distance.current = THREE.MathUtils.clamp(distance.current, 3.2, 8.5);
      lastManualTime.current = performance.now() / 1000;
    };

    domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    domElement.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      domElement.removeEventListener('wheel', handleWheel);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const now = state.clock.getElapsedTime();

    // Process touch look delta from mobile right-hand pad
    if (cameraLookDelta.dx !== 0 || cameraLookDelta.dy !== 0) {
      const mobileSens = 0.008;
      azimuth.current -= cameraLookDelta.dx * mobileSens;
      elevation.current += cameraLookDelta.dy * mobileSens;
      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.08, 0.75);
      cameraLookDelta.dx = 0;
      cameraLookDelta.dy = 0;
      lastManualTime.current = now;
    }

    if (cinematicMode) {
      azimuth.current = Math.sin(now * 0.15) * 0.4;
      elevation.current = 0.32 + Math.cos(now * 0.2) * 0.05;
      distance.current = 8.0;
    } else {
      // =========================================================================
      // DYNAMIC MOTION-ALIGNED AUTO-FOLLOW CAMERA ("According to the movement")
      // =========================================================================
      // When the player is moving, smoothly rotate camera behind movement direction
      const moveSpeed = Math.sqrt(
        playerMotionState.vx * playerMotionState.vx +
        playerMotionState.vz * playerMotionState.vz
      );

      const timeSinceManual = now - lastManualTime.current;

      if (moveSpeed > 0.8 && !isPointerDown.current && timeSinceManual > 0.35) {
        // Compute the angle directly behind character's motion direction
        const desiredMotionAzimuth = Math.atan2(-playerMotionState.vx, -playerMotionState.vz);

        // Shortest angular difference
        let diff = desiredMotionAzimuth - azimuth.current;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;

        // Smooth follow rate proportional to movement speed
        const followRate = THREE.MathUtils.clamp(moveSpeed * 0.38, 1.8, 3.8);
        azimuth.current += diff * Math.min(1, delta * followRate);
      }
    }

    activeCameraState.azimuth = azimuth.current;

    const phi = Math.PI / 2 - elevation.current;
    const theta = azimuth.current;

    // Desired camera target position (character chest / shoulder level)
    const targetX = targetPosition[0];
    const targetY = targetPosition[1] + 1.35;
    const targetZ = targetPosition[2];

    const rawOffsetX = distance.current * Math.sin(phi) * Math.sin(theta);
    const rawOffsetZ = distance.current * Math.sin(phi) * Math.cos(theta);

    // =========================================================================
    // LINE-OF-SIGHT RAYCAST CAMERA COLLISION (Never hides behind objects)
    // =========================================================================
    const safeDist = clampCameraDistance(
      targetX,
      targetZ,
      targetX + rawOffsetX,
      targetZ + rawOffsetZ,
      distance.current
    );

    // When an object or wall compresses the camera distance,
    // elevate slightly so the player remains clearly visible in frame
    const occlusionLift = safeDist < distance.current ? (1.0 - safeDist / distance.current) * 0.55 : 0;

    const safeOffsetX = safeDist * Math.sin(phi) * Math.sin(theta);
    const safeOffsetY = safeDist * Math.cos(phi) + occlusionLift;
    const safeOffsetZ = safeDist * Math.sin(phi) * Math.cos(theta);

    const desiredCamX = targetX + safeOffsetX;
    const desiredCamY = Math.max(0.85, targetY + safeOffsetY);
    const desiredCamZ = targetZ + safeOffsetZ;

    // Adaptive camera follow smoothing (faster when occluded to prevent clipping)
    const lerpSpeed = safeDist < distance.current * 0.85 ? 18.0 : (cinematicMode ? 3.0 : 10.0);
    currentCamPos.current.x = THREE.MathUtils.lerp(currentCamPos.current.x, desiredCamX, delta * lerpSpeed);
    currentCamPos.current.y = THREE.MathUtils.lerp(currentCamPos.current.y, desiredCamY, delta * lerpSpeed);
    currentCamPos.current.z = THREE.MathUtils.lerp(currentCamPos.current.z, desiredCamZ, delta * lerpSpeed);

    currentLookAt.current.x = THREE.MathUtils.lerp(currentLookAt.current.x, targetX, delta * lerpSpeed);
    currentLookAt.current.y = THREE.MathUtils.lerp(currentLookAt.current.y, targetY, delta * lerpSpeed);
    currentLookAt.current.z = THREE.MathUtils.lerp(currentLookAt.current.z, targetZ, delta * lerpSpeed);

    camera.position.copy(currentCamPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};
