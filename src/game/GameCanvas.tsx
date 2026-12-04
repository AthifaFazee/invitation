import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { PlayerCharacter, NavigationTarget, SeatedState } from './characters/PlayerCharacter';
import { ThirdPersonCamera } from './camera/ThirdPersonCamera';
import { LightingAndAtmosphere } from './environment/LightingAndAtmosphere';
import { PalaceWorld, InteractiveTarget } from './environment/PalaceWorld';
import { CharacterGender, TimeOfDay, WeddingTeam, WishLanternItem, ActiveClue, GalleryPhoto } from '../types';
import { BrideSideGroup, EmptyGuestChair } from '../config/brideSidePeople';

interface DisplayProfile {
  isTouch: boolean;
  isUltrawide: boolean;
  targetDpr: number;
}

function getDisplayProfile(lowGraphics: boolean): DisplayProfile {
  if (typeof window === 'undefined') {
    return { isTouch: false, isUltrawide: false, targetDpr: 2.0 };
  }
  const hasCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const isTouch = (hasCoarse || (navigator.maxTouchPoints ?? 0) > 0) && window.innerWidth <= 1366;
  const isUltrawide = window.innerWidth / Math.max(1, window.innerHeight) > 1.9;
  const nativeDpr = window.devicePixelRatio || 1;

  if (lowGraphics) {
    return { isTouch, isUltrawide, targetDpr: 1.25 };
  }

  // Keep crystal-clear QHD/4K sharpness (2.25x mobile, 2.5x desktop) without 3.5x pixel-fill stall
  const cap = isTouch ? 2.25 : 2.5;
  return {
    isTouch,
    isUltrawide,
    targetDpr: Math.min(nativeDpr, cap),
  };
}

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
  const profile = useMemo(() => getDisplayProfile(lowGraphics), [lowGraphics]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto touch-none">
      <Canvas
        shadows={!lowGraphics}
        camera={{
          position: [0, 5, 10],
          fov: profile.isUltrawide ? 50 : 46,
          near: 0.1,
          far: 240,
        }}
        gl={{
          antialias: !lowGraphics,
          powerPreference: 'high-performance',
          precision: 'highp',
          alpha: false,
          stencil: false,
          depth: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        dpr={profile.targetDpr}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = !lowGraphics;
          gl.shadowMap.type = THREE.PCFShadowMap;
        }}
      >
        <Suspense fallback={null}>
          {/* Dynamic Time-of-Day Sky, Lighting & Atmospheric Motes */}
          <LightingAndAtmosphere
            lowGraphics={lowGraphics}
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
