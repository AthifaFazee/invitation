import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PlayerCharacter, NavigationTarget, SeatedState } from './characters/PlayerCharacter';
import { ThirdPersonCamera } from './camera/ThirdPersonCamera';
import { LightingAndAtmosphere } from './environment/LightingAndAtmosphere';
import { PalaceWorld, InteractiveTarget } from './environment/PalaceWorld';
import { CharacterGender, TimeOfDay, WeddingTeam, WishLanternItem, ActiveClue, GalleryPhoto } from '../types';
import { BrideSideGroup, EmptyGuestChair } from '../config/brideSidePeople';

interface DeviceProfile {
  isTouch: boolean;
  isLowEnd: boolean;
  isUltrawide: boolean;
  targetDpr: number;
}

function getDeviceProfile(lowGraphics: boolean): DeviceProfile {
  if (typeof window === 'undefined') {
    return { isTouch: false, isLowEnd: false, isUltrawide: false, targetDpr: 1.5 };
  }
  const hasCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const isTouch = (hasCoarse || (navigator.maxTouchPoints ?? 0) > 0) && window.innerWidth <= 1366;
  const cores = navigator.hardwareConcurrency ?? 8;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8;
  const isLowEnd = cores <= 4 || mem <= 4;
  const isUltrawide = window.innerWidth / Math.max(1, window.innerHeight) > 1.9;
  const nativeDpr = window.devicePixelRatio || 1;

  if (lowGraphics || isLowEnd) {
    return { isTouch, isLowEnd: true, isUltrawide, targetDpr: 1.0 };
  }

  // Cap mobile DPR at 1.85 and desktop at 2.0 to keep frame times under 16ms everywhere
  const cap = isTouch ? 1.85 : 2.0;
  return {
    isTouch,
    isLowEnd: false,
    isUltrawide,
    targetDpr: Math.min(nativeDpr, cap),
  };
}

/**
 * Monitors real frame deltas and steps down pixel ratio / shadows automatically
 * if a device sustains < 42 FPS, guaranteeing smooth play on all hardware tiers.
 */
const AdaptiveFpsGuard: React.FC<{ initialDpr: number }> = ({ initialDpr }) => {
  const { gl } = useThree();
  const frameCount = useRef(0);
  const deltaSum = useRef(0);
  const currentDpr = useRef(initialDpr);
  const shadowsDisabled = useRef(false);

  useFrame((_, delta) => {
    // Ignore tab-switch spikes
    if (delta > 0.15) return;
    frameCount.current += 1;
    deltaSum.current += delta;

    if (frameCount.current >= 45) {
      const avgDelta = deltaSum.current / frameCount.current;
      frameCount.current = 0;
      deltaSum.current = 0;

      if (avgDelta > 0.024) {
        if (currentDpr.current > 1.05) {
          currentDpr.current = Math.max(1.0, Number((currentDpr.current - 0.3).toFixed(2)));
          gl.setPixelRatio(currentDpr.current);
        } else if (!shadowsDisabled.current && gl.shadowMap.enabled) {
          shadowsDisabled.current = true;
          gl.shadowMap.enabled = false;
        }
      }
    }
  });

  return null;
};

interface GameCanvasProps {
  selectedCharacter: CharacterGender;
  weddingTeam?: WeddingTeam;
  timeOfDay?: TimeOfDay;
  wishLanterns?: WishLanternItem[];
  jootaFound?: boolean;
  danceTrigger?: number;
  isCoupleAudienceUnlocked?: boolean;
  completedGamesCount?: number;
  activeClue?: ActiveClue | null;
  playerPosition: [number, number, number];
  navigationTarget?: NavigationTarget | null;
  seatedState?: SeatedState | null;
  onPlayerPositionChange: (pos: [number, number, number]) => void;
  onNearbyTargetChange: (target: InteractiveTarget | null) => void;
  onSelectBrideSidePerson?: (memberId: string, group: BrideSideGroup) => void;
  onSelectHandboard?: () => void;
  onSitInChair?: (chair: EmptyGuestChair) => void;
  onSelectGalleryPhoto?: (photo: GalleryPhoto) => void;
  collectedTokens: string[];
  readStories: string[];
  lowGraphics?: boolean;
  reducedMotion?: boolean;
  cinematicWelcome?: boolean;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  selectedCharacter,
  weddingTeam = 'bride',
  timeOfDay = 'morning',
  wishLanterns = [],
  jootaFound = false,
  danceTrigger = 0,
  isCoupleAudienceUnlocked = false,
  completedGamesCount = 0,
  activeClue,
  playerPosition,
  navigationTarget,
  seatedState = null,
  onPlayerPositionChange,
  onNearbyTargetChange,
  onSelectBrideSidePerson,
  onSelectHandboard,
  onSitInChair,
  onSelectGalleryPhoto,
  collectedTokens,
  readStories,
  lowGraphics = false,
  reducedMotion = false,
  cinematicWelcome = false,
}) => {
  const profile = useMemo(() => getDeviceProfile(lowGraphics), [lowGraphics]);
  const effectiveLow = lowGraphics || profile.isLowEnd;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto touch-none">
      <Canvas
        shadows={!effectiveLow}
        camera={{
          position: [0, 5, 10],
          fov: profile.isUltrawide ? 50 : 46,
          near: 0.1,
          far: 220,
        }}
        gl={{
          antialias: !effectiveLow && !profile.isTouch,
          powerPreference: 'high-performance',
          precision: effectiveLow ? 'mediump' : 'highp',
          alpha: false,
          stencil: false,
          depth: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        dpr={profile.targetDpr}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = !effectiveLow;
          gl.shadowMap.type = THREE.PCFShadowMap;
        }}
      >
        <Suspense fallback={null}>
          {/* Real-time FPS monitor protecting smooth play across all devices */}
          <AdaptiveFpsGuard initialDpr={profile.targetDpr} />

          {/* Dynamic Time-of-Day Sky, Lighting & Atmospheric Motes */}
          <LightingAndAtmosphere
            lowGraphics={effectiveLow}
            isTouch={profile.isTouch}
            timeOfDay={timeOfDay}
          />

          {/* Third Person Camera with Orbit and Collision Easing */}
          <ThirdPersonCamera
            navigationTarget={navigationTarget}
            cinematicMode={cinematicWelcome}
          />

          {/* Realistic Connected Palace Architecture & Grounds */}
          <PalaceWorld
            onNearbyTargetChange={onNearbyTargetChange}
            onSelectBrideSidePerson={onSelectBrideSidePerson}
            onSelectHandboard={onSelectHandboard}
            onSitInChair={onSitInChair}
            onSelectGalleryPhoto={onSelectGalleryPhoto}
            collectedTokens={collectedTokens}
            readStories={readStories}
            timeOfDay={timeOfDay}
            wishLanterns={wishLanterns}
            jootaFound={jootaFound}
            reducedMotion={reducedMotion}
            isCoupleAudienceUnlocked={isCoupleAudienceUnlocked}
            completedGamesCount={completedGamesCount}
            activeClue={activeClue}
          />

          {/* Playable 3D Character Avatar */}
          {!cinematicWelcome && (
            <PlayerCharacter
              gender={selectedCharacter}
              team={weddingTeam}
              position={playerPosition}
              navigationTarget={navigationTarget}
              seatedState={seatedState}
              onPositionUpdate={onPlayerPositionChange}
              reducedMotion={reducedMotion}
              danceTrigger={danceTrigger}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
