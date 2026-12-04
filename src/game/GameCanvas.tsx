import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { PlayerCharacter, NavigationTarget, SeatedState } from './characters/PlayerCharacter';
import { ThirdPersonCamera } from './camera/ThirdPersonCamera';
import { LightingAndAtmosphere } from './environment/LightingAndAtmosphere';
import { PalaceWorld, InteractiveTarget } from './environment/PalaceWorld';
import { CharacterGender, TimeOfDay, WeddingTeam, WishLanternItem, ActiveClue, GalleryPhoto } from '../types';
import { BrideSideGroup, EmptyGuestChair } from '../config/brideSidePeople';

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
  const isUltrawide =
    typeof window !== 'undefined' && window.innerWidth / Math.max(1, window.innerHeight) > 1.9;
  const maxNativeDpr =
    typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 3.5) : 2;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto touch-none">
      <Canvas
        shadows={!lowGraphics}
        camera={{ position: [0, 5, 10], fov: isUltrawide ? 50 : 46, near: 0.1, far: 250 }}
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
        dpr={lowGraphics ? 1.25 : maxNativeDpr}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = !lowGraphics;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <Suspense fallback={null}>
          {/* Dynamic Time-of-Day Sky, Lighting & Atmospheric Motes */}
          <LightingAndAtmosphere lowGraphics={lowGraphics} timeOfDay={timeOfDay} />

          {/* Third Person Camera with Orbit and Collision Easing */}
          <ThirdPersonCamera
            targetPosition={playerPosition}
            navigationTarget={navigationTarget}
            cinematicMode={cinematicWelcome}
          />

          {/* Realistic Connected Palace Architecture & Grounds */}
          <PalaceWorld
            playerPosition={playerPosition}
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
