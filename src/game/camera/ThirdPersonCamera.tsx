import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { cameraLookDelta } from '../controls/useInputControls';
import { livePlayerPosition } from '../characters/PlayerCharacter';

// Expose active camera state for camera-relative character navigation
export const activeCameraState = {
  azimuth: 0,
};

interface ThirdPersonCameraProps {
  targetPosition?: [number, number, number];
  cinematicMode?: boolean;
}

/**
 * Pure 100% Player-Controlled Orbit Camera
 * Zero automated movement or distance jumping.
 * Controlled exclusively by mouse drag (desktop) or touch drag pad (mobile).
 * Frame-synced 1:1 with player position for zero stutter and zero glitch.
 */
export const ThirdPersonCamera: React.FC<ThirdPersonCameraProps> = ({
  cinematicMode = false,
}) => {
  const { camera, gl } = useThree();

  // Spherical orbit parameters (controlled entirely by player drag)
  // Azimuth = 0 places camera behind player looking North towards the gate
  const azimuth = useRef(0);
  const elevation = useRef(0.35); // Stable ~20° look-down angle
  const distance = useRef(5.5); // Comfortable, fixed framing distance
  const smoothTargetY = useRef(1.45); // Stable vertical level — zero up/down bobbing or jumping

  const isPointerDown = useRef(false);
  const lastPointerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const domElement = gl.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      // Don't intercept clicks on HUD buttons or modals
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

      // Clamp vertical pitch to prevent flipping
      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.08, 0.75);
    };

    const handlePointerUp = () => {
      isPointerDown.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      distance.current += e.deltaY * 0.003;
      distance.current = THREE.MathUtils.clamp(distance.current, 3.2, 9.0);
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
    // Process mobile touch look delta
    if (cameraLookDelta.dx !== 0 || cameraLookDelta.dy !== 0) {
      const mobileSens = 0.007;
      azimuth.current -= cameraLookDelta.dx * mobileSens;
      elevation.current += cameraLookDelta.dy * mobileSens;
      elevation.current = THREE.MathUtils.clamp(elevation.current, 0.08, 0.75);
      cameraLookDelta.dx = 0;
      cameraLookDelta.dy = 0;
    }

    if (cinematicMode) {
      const now = state.clock.getElapsedTime();
      azimuth.current = Math.sin(now * 0.15) * 0.35;
      elevation.current = 0.35 + Math.cos(now * 0.2) * 0.05;
      distance.current = 7.5;
    }

    // Expose azimuth for camera-relative player movement
    activeCameraState.azimuth = azimuth.current;

    const phi = Math.PI / 2 - elevation.current;
    const theta = azimuth.current;
    const currentDist = distance.current;

    // Ultra-smooth stable vertical camera level (never bobs or glitches up and down)
    smoothTargetY.current = THREE.MathUtils.lerp(
      smoothTargetY.current,
      livePlayerPosition.y + 1.45,
      delta * 2.0
    );

    // Use live 60 FPS frame-synced coordinates (zero React state lag)
    const targetX = livePlayerPosition.x;
    const targetY = smoothTargetY.current;
    const targetZ = livePlayerPosition.z;

    const offsetX = currentDist * Math.sin(phi) * Math.sin(theta);
    const offsetY = currentDist * Math.cos(phi);
    const offsetZ = currentDist * Math.sin(phi) * Math.cos(theta);

    // Frame-synced 1:1 camera positioning
    camera.position.set(targetX + offsetX, targetY + offsetY, targetZ + offsetZ);
    camera.lookAt(targetX, targetY, targetZ);
  });

  return null;
};
