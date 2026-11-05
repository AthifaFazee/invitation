import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { cameraLookDelta } from '../controls/useInputControls';
import { clampCameraDistance } from '../physics/CollisionSystem';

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
  const elevation = useRef(0.35); // Elevated ~20° look-down angle to clearly view paths over cars
  const baseDistance = useRef(5.2);
  const currentDampedDist = useRef(5.2);

  const isPointerDown = useRef(false);
  const lastPointerPos = useRef({ x: 0, y: 0 });

  const currentCamPos = useRef(new THREE.Vector3(0, 3.5, 6));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.4, 0));

  useEffect(() => {
    const domElement = gl.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('.hud-overlay')) return;
      isPointerDown.current = true;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isPointerDown.current) return;
      const dx = e.clientX - lastPointerPos.current.x;
      const dy = e.clientY - lastPointerPos.current.y;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };

      const sensitivity = 0.005;
      azimuth.current -= dx * sensitivity;
      elevation.current += dy * sensitivity;

      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.1, 0.72);
    };

    const handlePointerUp = () => {
      isPointerDown.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      baseDistance.current += e.deltaY * 0.003;
      baseDistance.current = THREE.MathUtils.clamp(baseDistance.current, 3.2, 8.0);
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
      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.1, 0.72);
      cameraLookDelta.dx = 0;
      cameraLookDelta.dy = 0;
    }

    if (cinematicMode) {
      azimuth.current = Math.sin(now * 0.15) * 0.4;
      elevation.current = 0.35 + Math.cos(now * 0.2) * 0.05;
      baseDistance.current = 7.5;
    }

    activeCameraState.azimuth = azimuth.current;

    const phi = Math.PI / 2 - elevation.current;
    const theta = azimuth.current;

    // Desired camera target position (character shoulder / upper chest level)
    const targetX = targetPosition[0];
    const targetY = targetPosition[1] + 1.4;
    const targetZ = targetPosition[2];

    const rawOffsetX = baseDistance.current * Math.sin(phi) * Math.sin(theta);
    const rawOffsetZ = baseDistance.current * Math.sin(phi) * Math.cos(theta);

    // =========================================================================
    // LINE-OF-SIGHT RAYCAST CAMERA COLLISION (Smooth, Glitch-Free Occlusion)
    // =========================================================================
    const safeDist = clampCameraDistance(
      targetX,
      targetZ,
      targetX + rawOffsetX,
      targetZ + rawOffsetZ,
      baseDistance.current
    );

    // Smoothly damp distance changes (rapid pull-in when occluded, graceful glide out)
    if (safeDist < currentDampedDist.current) {
      currentDampedDist.current = THREE.MathUtils.lerp(currentDampedDist.current, safeDist, delta * 14);
    } else {
      currentDampedDist.current = THREE.MathUtils.lerp(currentDampedDist.current, safeDist, delta * 4);
    }

    // Slightly elevate camera when close to a wall to look over shoulder cleanly
    const isOccluded = currentDampedDist.current < baseDistance.current * 0.85;
    const occlusionLift = isOccluded ? (1.0 - currentDampedDist.current / baseDistance.current) * 0.45 : 0;

    const finalOffsetX = currentDampedDist.current * Math.sin(phi) * Math.sin(theta);
    const finalOffsetY = currentDampedDist.current * Math.cos(phi) + occlusionLift;
    const finalOffsetZ = currentDampedDist.current * Math.sin(phi) * Math.cos(theta);

    const desiredCamX = targetX + finalOffsetX;
    const desiredCamY = Math.max(0.85, targetY + finalOffsetY);
    const desiredCamZ = targetZ + finalOffsetZ;

    // Smooth camera position tracking
    const followLerp = cinematicMode ? 3.0 : 9.0;
    currentCamPos.current.x = THREE.MathUtils.lerp(currentCamPos.current.x, desiredCamX, delta * followLerp);
    currentCamPos.current.y = THREE.MathUtils.lerp(currentCamPos.current.y, desiredCamY, delta * followLerp);
    currentCamPos.current.z = THREE.MathUtils.lerp(currentCamPos.current.z, desiredCamZ, delta * followLerp);

    currentLookAt.current.x = THREE.MathUtils.lerp(currentLookAt.current.x, targetX, delta * followLerp);
    currentLookAt.current.y = THREE.MathUtils.lerp(currentLookAt.current.y, targetY, delta * followLerp);
    currentLookAt.current.z = THREE.MathUtils.lerp(currentLookAt.current.z, targetZ, delta * followLerp);

    camera.position.copy(currentCamPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};
