import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { PlayerCharacter } from './characters/PlayerCharacter';
import { ThirdPersonCamera } from './camera/ThirdPersonCamera';
import { LightingAndAtmosphere } from './environment/LightingAndAtmosphere';
import { PalaceWorld, InteractiveTarget } from './environment/PalaceWorld';
import { CharacterGender } from '../types';

interface GameCanvasProps {
  selectedCharacter: CharacterGender;
  playerPosition: [number, number, number];
  onPlayerPositionChange: (pos: [number, number, number]) => void;
  onNearbyTargetChange: (target: InteractiveTarget | null) => void;
  collectedTokens: string[];
  readStories: string[];
  lowGraphics?: boolean;
  reducedMotion?: boolean;
  cinematicWelcome?: boolean;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  selectedCharacter,
  playerPosition,
  onPlayerPositionChange,
  onNearbyTargetChange,
  collectedTokens,
  readStories,
  lowGraphics = false,
  reducedMotion = false,
  cinematicWelcome = false,
}) => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto">
      <Canvas
        shadows={!lowGraphics}
        camera={{ position: [0, 5, 10], fov: 46, near: 0.1, far: 250 }}
        gl={{
          antialias: !lowGraphics,
          powerPreference: 'high-performance',
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        dpr={lowGraphics ? 1 : Math.min(window.devicePixelRatio || 1, 2)}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <Suspense fallback={null}>
          {/* Radiant Morning Sun, Atmosphere & Sun Rays */}
          <LightingAndAtmosphere lowGraphics={lowGraphics} />

          {/* Third Person Camera with Orbit and Collision Easing */}
          <ThirdPersonCamera
            targetPosition={playerPosition}
            cinematicMode={cinematicWelcome}
          />

          {/* Realistic Connected Palace Architecture & Grounds */}
          <PalaceWorld
            playerPosition={playerPosition}
            onNearbyTargetChange={onNearbyTargetChange}
            collectedTokens={collectedTokens}
            readStories={readStories}
          />

          {/* Playable 3D Character Avatar */}
          {!cinematicWelcome && (
            <PlayerCharacter
              gender={selectedCharacter}
              position={playerPosition}
              onPositionUpdate={onPlayerPositionChange}
              reducedMotion={reducedMotion}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
