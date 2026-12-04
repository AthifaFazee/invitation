import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { cameraLookDelta } from '../controls/useInputControls';
import { livePlayerPosition, NavigationTarget } from '../characters/PlayerCharacter';

// Expose active camera state for camera-relative character navigation
export const activeCameraState = {
  azimuth: 0,
};

interface ThirdPersonCameraProps {
  targetPosition?: [number, number, number];
  navigationTarget?: NavigationTarget | null;
  cinematicMode?: boolean;
}

/**
 * Silky-Smooth Cinematic Third-Person Orbit Camera
 * Features:
 * - Ultra-responsive drag orbit with exponential inertia damping (zero abrupt stops)
 * - Smooth exponential zoom dampening
 * - Cushioned position following for a fluid, cinematic AAA game feel
 * - Rock-solid level camera height (zero vertical bobbing or glitching)
 */
export const ThirdPersonCamera: React.FC<ThirdPersonCameraProps> = ({
  navigationTarget,
  cinematicMode = false,
}) => {
  const { camera, gl } = useThree();

  // Target orbit parameters (where the player wants to look)
  const targetAzimuth = useRef(0);
  const targetElevation = useRef(0.35); // ~20° look-down angle
  const targetDistance = useRef(5.5);

  // Current interpolated values for silky-smooth motion
  const currentAzimuth = useRef(0);
  const currentElevation = useRef(0.35);
  const currentDistance = useRef(5.5);

  // Smoothly cushioned camera focus point (follows player with gentle fluid damping)
  const smoothCamTarget = useRef(new THREE.Vector3(0, 1.45, 42.5));

  const isPointerDown = useRef(false);
  const lastPointerPos = useRef({ x: 0, y: 0 });

  // Orient camera smoothly toward tapped character when navigating
  useEffect(() => {
    if (!navigationTarget) return;
    const dx = navigationTarget.position[0] - navigationTarget.lookAt[0];
    const dz = navigationTarget.position[2] - navigationTarget.lookAt[2];
    if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001) {
      targetAzimuth.current = Math.atan2(dx, dz);
    }
  }, [navigationTarget]);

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

      const sensitivity = 0.0045;
      targetAzimuth.current -= dx * sensitivity;
      targetElevation.current = THREE.MathUtils.clamp(
        targetElevation.current + dy * sensitivity,
        0.08,
        0.75
      );
    };

    const handlePointerUp = () => {
      isPointerDown.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      targetDistance.current = THREE.MathUtils.clamp(
        targetDistance.current + e.deltaY * 0.003,
        3.2,
        9.0
      );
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
      const mobileSens = 0.006;
      targetAzimuth.current -= cameraLookDelta.dx * mobileSens;
      targetElevation.current = THREE.MathUtils.clamp(
        targetElevation.current + cameraLookDelta.dy * mobileSens,
        0.08,
        0.75
      );
      cameraLookDelta.dx = 0;
      cameraLookDelta.dy = 0;
    }

    if (cinematicMode) {
      const now = state.clock.getElapsedTime();
      targetAzimuth.current = Math.sin(now * 0.15) * 0.35;
      targetElevation.current = 0.35 + Math.cos(now * 0.2) * 0.05;
      targetDistance.current = 7.5;
    }

    // Frame-rate independent exponential damping for camera orbit
    currentAzimuth.current = THREE.MathUtils.damp(
      currentAzimuth.current,
      targetAzimuth.current,
      18.0,
      delta
    );
    currentElevation.current = THREE.MathUtils.damp(
      currentElevation.current,
      targetElevation.current,
      18.0,
      delta
    );
    currentDistance.current = THREE.MathUtils.damp(
      currentDistance.current,
      targetDistance.current,
      12.0,
      delta
    );

    // Expose azimuth for camera-relative player movement
    activeCameraState.azimuth = currentAzimuth.current;

    // Smoothly damp focus point towards live player position
    const targetY = livePlayerPosition.y + 1.45;
    smoothCamTarget.current.x = THREE.MathUtils.damp(
      smoothCamTarget.current.x,
      livePlayerPosition.x,
      16.0,
      delta
    );
    smoothCamTarget.current.y = THREE.MathUtils.damp(
      smoothCamTarget.current.y,
      targetY,
      16.0,
      delta
    );
    smoothCamTarget.current.z = THREE.MathUtils.damp(
      smoothCamTarget.current.z,
      livePlayerPosition.z,
      16.0,
      delta
    );

    const phi = Math.PI / 2 - currentElevation.current;
    const theta = currentAzimuth.current;
    const dist = currentDistance.current;

    const offsetX = dist * Math.sin(phi) * Math.sin(theta);
    const offsetY = dist * Math.cos(phi);
    const offsetZ = dist * Math.sin(phi) * Math.cos(theta);

    // Position camera relative to the smoothly damped focus target
    camera.position.set(
      smoothCamTarget.current.x + offsetX,
      smoothCamTarget.current.y + offsetY,
      smoothCamTarget.current.z + offsetZ
    );
    camera.lookAt(smoothCamTarget.current);
  });

  return null;
};
