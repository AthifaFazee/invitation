import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { cameraLookDelta } from '../controls/useInputControls';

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
  const azimuth = useRef(0); // Horizontal angle
  const elevation = useRef(0.28); // Vertical angle (~16 degrees)
  const distance = useRef(6.8); // Distance from character
  const isPointerDown = useRef(false);
  const lastPointerPos = useRef({ x: 0, y: 0 });

  const currentCamPos = useRef(new THREE.Vector3(0, 4, 8));
  const currentLookAt = useRef(new THREE.Vector3(0, 1.4, 0));

  useEffect(() => {
    const domElement = gl.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      // Don't capture pointer if clicking UI elements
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

      // Clamp vertical elevation so camera doesn't flip or go under floor
      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.05, 0.85);
    };

    const handlePointerUp = () => {
      isPointerDown.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      distance.current += e.deltaY * 0.003;
      distance.current = THREE.MathUtils.clamp(distance.current, 4.0, 12.0);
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
    // Process touch look delta from mobile right-hand pad
    if (cameraLookDelta.dx !== 0 || cameraLookDelta.dy !== 0) {
      const mobileSens = 0.008;
      azimuth.current -= cameraLookDelta.dx * mobileSens;
      elevation.current += cameraLookDelta.dy * mobileSens;
      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.05, 0.85);
      cameraLookDelta.dx = 0;
      cameraLookDelta.dy = 0;
    }

    if (cinematicMode) {
      // Gentle cinematic panoramic view for welcome screen
      const time = state.clock.getElapsedTime();
      azimuth.current = Math.sin(time * 0.15) * 0.4;
      elevation.current = 0.32 + Math.cos(time * 0.2) * 0.05;
      distance.current = 9.0;
    }

    // Export current azimuth for player character navigation
    activeCameraState.azimuth = azimuth.current;

    // Convert spherical coordinates to cartesian offset
    const phi = Math.PI / 2 - elevation.current;
    const theta = azimuth.current;

    const offsetX = distance.current * Math.sin(phi) * Math.sin(theta);
    const offsetY = distance.current * Math.cos(phi);
    const offsetZ = distance.current * Math.sin(phi) * Math.cos(theta);

    // Camera target (character chest level)
    const targetX = targetPosition[0];
    const targetY = targetPosition[1] + 1.35;
    const targetZ = targetPosition[2];

    const desiredCamX = targetX + offsetX;
    const desiredCamY = Math.max(0.8, targetY + offsetY);
    const desiredCamZ = targetZ + offsetZ;

    // Smooth camera damping / easing
    const lerpSpeed = cinematicMode ? 3.0 : 8.0;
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
