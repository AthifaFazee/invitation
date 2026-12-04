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
 * - Isolated pointerId tracking so mobile multi-touch (joystick + camera look) never conflicts
 * - Smooth drag orbit on both open 3D canvas and dedicated mobile Look Pad
 * - Two-finger pinch-to-zoom on touchscreens & mouse wheel zoom on desktop
 * - Cushioned position following & zero vertical bobbing
 */
export const ThirdPersonCamera: React.FC<ThirdPersonCameraProps> = React.memo(({
  navigationTarget,
  cinematicMode = false,
}) => {
  const { camera, gl } = useThree();

  // Target orbit parameters
  const targetAzimuth = useRef(0);
  const targetElevation = useRef(0.35);
  const targetDistance = useRef(5.5);

  // Current interpolated values
  const currentAzimuth = useRef(0);
  const currentElevation = useRef(0.35);
  const currentDistance = useRef(5.5);

  // Smoothly cushioned camera focus point
  const smoothCamTarget = useRef(new THREE.Vector3(0, 1.45, 42.5));

  // Track exact active pointerId so another finger on the joystick never hijacks camera orbit
  const activePointerId = useRef<number | null>(null);
  const lastPointerPos = useRef({ x: 0, y: 0 });
  const pinchStartDist = useRef<number | null>(null);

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
      // Ignore HUD, modals, or virtual joystick overlays
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('.hud-overlay, .virtual-joystick-zone')) return;
      if (activePointerId.current !== null) return;

      activePointerId.current = e.pointerId;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Ignore while pinching with two fingers on the canvas
      if (pinchStartDist.current !== null) return;
      if (activePointerId.current !== e.pointerId) return;

      const rawDx = e.clientX - lastPointerPos.current.x;
      const rawDy = e.clientY - lastPointerPos.current.y;
      lastPointerPos.current = { x: e.clientX, y: e.clientY };

      // Guard against browser coordinate spikes on touch resume
      const dx = THREE.MathUtils.clamp(rawDx, -60, 60);
      const dy = THREE.MathUtils.clamp(rawDy, -60, 60);

      const horizSens = e.pointerType === 'touch' ? 0.008 : 0.0045;
      const vertSens = e.pointerType === 'touch' ? 0.006 : 0.0045;
      targetAzimuth.current -= dx * horizSens;
      targetElevation.current = THREE.MathUtils.clamp(
        targetElevation.current + dy * vertSens,
        0.06,
        0.85
      );
    };

    const handlePointerEnd = (e: PointerEvent) => {
      if (activePointerId.current === e.pointerId) {
        activePointerId.current = null;
      }
    };

    const getTouchDistance = (t1: Touch, t2: Touch) => {
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const handleTouchStart = (e: TouchEvent) => {
      // Only enter pinch-zoom when TWO fingers are on the 3D canvas itself (targetTouches),
      // so walking with the left joystick while swiping camera with the right thumb never conflicts.
      if (e.targetTouches.length === 2) {
        pinchStartDist.current = getTouchDistance(e.targetTouches[0], e.targetTouches[1]);
        activePointerId.current = null;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.targetTouches.length === 2 && pinchStartDist.current !== null) {
        e.preventDefault();
        const dist = getTouchDistance(e.targetTouches[0], e.targetTouches[1]);
        const delta = pinchStartDist.current - dist;
        pinchStartDist.current = dist;
        targetDistance.current = THREE.MathUtils.clamp(
          targetDistance.current + delta * 0.015,
          3.2,
          9.0
        );
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.targetTouches.length < 2) {
        pinchStartDist.current = null;
      }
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
    window.addEventListener('pointerup', handlePointerEnd);
    window.addEventListener('pointercancel', handlePointerEnd);
    domElement.addEventListener('touchstart', handleTouchStart, { passive: true });
    domElement.addEventListener('touchmove', handleTouchMove, { passive: false });
    domElement.addEventListener('touchend', handleTouchEnd);
    domElement.addEventListener('touchcancel', handleTouchEnd);
    domElement.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
      domElement.removeEventListener('touchstart', handleTouchStart);
      domElement.removeEventListener('touchmove', handleTouchMove);
      domElement.removeEventListener('touchend', handleTouchEnd);
      domElement.removeEventListener('touchcancel', handleTouchEnd);
      domElement.removeEventListener('wheel', handleWheel);
    };
  }, [gl]);

  useFrame((state, delta) => {
    // Process mobile Look Pad delta
    if (cameraLookDelta.dx !== 0 || cameraLookDelta.dy !== 0) {
      const dx = THREE.MathUtils.clamp(cameraLookDelta.dx, -80, 80);
      const dy = THREE.MathUtils.clamp(cameraLookDelta.dy, -80, 80);
      const mobileSens = 0.007;
      targetAzimuth.current -= dx * mobileSens;
      targetElevation.current = THREE.MathUtils.clamp(
        targetElevation.current + dy * (mobileSens * 0.8),
        0.08,
        0.78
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

    camera.position.set(
      smoothCamTarget.current.x + offsetX,
      smoothCamTarget.current.y + offsetY,
      smoothCamTarget.current.z + offsetZ
    );
    camera.lookAt(smoothCamTarget.current);
  });

  return null;
});
