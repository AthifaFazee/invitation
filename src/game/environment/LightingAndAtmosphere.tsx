import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TimeOfDay } from '../../types';
import { getSkyGradientTexture } from './ProceduralTextures';

interface LightingProps {
  lowGraphics?: boolean;
  isTouch?: boolean;
  timeOfDay?: TimeOfDay;
}

interface AtmospherePreset {
  bg: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  domeColor: string;
  horizonColor: string;
  horizonOpacity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  keyPos: [number, number, number];
  keyColor: string;
  keyIntensity: number;
  fillPos: [number, number, number];
  fillColor: string;
  fillIntensity: number;
  bounceColor: string;
  bounceIntensity: number;
  celestialPos: [number, number, number];
  celestialCore: string;
  celestialHalo: string;
  celestialCorona: string;
  celestialPointIntensity: number;
  beamColor: string;
  beamOpacity: number;
  showBeams: boolean;
  moteColor: string;
  moteSize: number;
  moteOpacity: number;
  starOpacity: number;
}

const PRESETS: Record<TimeOfDay, AtmospherePreset> = {
  morning: {
    bg: '#a2d9f2',
    fog: '#d0eefb',
    fogNear: 45,
    fogFar: 175,
    domeColor: '#92cfed',
    horizonColor: '#fde4b8',
    horizonOpacity: 0.55,
    hemiSky: '#c8effe',
    hemiGround: '#f5eee3',
    hemiIntensity: 1.25,
    keyPos: [38, 65, -28],
    keyColor: '#fff4dc',
    keyIntensity: 2.6,
    fillPos: [-32, 28, 32],
    fillColor: '#ffe2ba',
    fillIntensity: 0.7,
    bounceColor: '#e8dcc4',
    bounceIntensity: 0.25,
    celestialPos: [52, 78, -58],
    celestialCore: '#ffffff',
    celestialHalo: '#ffeaae',
    celestialCorona: '#ffd978',
    celestialPointIntensity: 2.5,
    beamColor: '#ffecc0',
    beamOpacity: 0.075,
    showBeams: true,
    moteColor: '#ffd66b',
    moteSize: 0.24,
    moteOpacity: 0.75,
    starOpacity: 0,
  },
  sunset: {
    bg: '#e28670',
    fog: '#eda17f',
    fogNear: 42,
    fogFar: 168,
    domeColor: '#cb6f72',
    horizonColor: '#ffb36b',
    horizonOpacity: 0.78,
    hemiSky: '#ffc299',
    hemiGround: '#d4a38c',
    hemiIntensity: 1.05,
    keyPos: [58, 26, -42],
    keyColor: '#ff9b54',
    keyIntensity: 2.35,
    fillPos: [-30, 26, 30],
    fillColor: '#c38fd4',
    fillIntensity: 0.65,
    bounceColor: '#e5a07a',
    bounceIntensity: 0.28,
    celestialPos: [68, 30, -56],
    celestialCore: '#fff3d1',
    celestialHalo: '#ff944d',
    celestialCorona: '#ff6f42',
    celestialPointIntensity: 2.2,
    beamColor: '#ffb36b',
    beamOpacity: 0.095,
    showBeams: true,
    moteColor: '#ffc257',
    moteSize: 0.28,
    moteOpacity: 0.88,
    starOpacity: 0.35,
  },
  midnight: {
    bg: '#081326',
    fog: '#0d1e3a',
    fogNear: 42,
    fogFar: 160,
    domeColor: '#061124',
    horizonColor: '#193b69',
    horizonOpacity: 0.45,
    hemiSky: '#3b64ab',
    hemiGround: '#4a3820',
    hemiIntensity: 0.92,
    keyPos: [-35, 58, -32],
    keyColor: '#b8d4ff',
    keyIntensity: 1.4,
    fillPos: [30, 25, 35],
    fillColor: '#ffd080',
    fillIntensity: 0.72,
    bounceColor: '#56749e',
    bounceIntensity: 0.28,
    celestialPos: [-48, 72, -55],
    celestialCore: '#f4f8ff',
    celestialHalo: '#a3c6ff',
    celestialCorona: '#73a6ff',
    celestialPointIntensity: 1.7,
    beamColor: '#a8cbff',
    beamOpacity: 0.04,
    showBeams: false,
    moteColor: '#ffe073',
    moteSize: 0.32,
    moteOpacity: 0.92,
    starOpacity: 0.95,
  },
};

export const LightingAndAtmosphere: React.FC<LightingProps> = React.memo(({
  lowGraphics = false,
  isTouch = false,
  timeOfDay = 'morning',
}) => {
  const particlesRef = useRef<THREE.Points>(null);
  const starsRef = useRef<THREE.Points>(null);
  const sunCoronaRef = useRef<THREE.Mesh>(null);
  const sunbeamsRef = useRef<THREE.Group>(null);

  const preset = PRESETS[timeOfDay];
  const skyGradientTexture = useMemo(() => getSkyGradientTexture(timeOfDay), [timeOfDay]);

  // Floating golden dust motes / evening fireflies
  const [particlePositions, particleCount] = useMemo(() => {
    const count = lowGraphics ? 36 : isTouch ? 60 : 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 70;
      positions[i * 3 + 1] = Math.random() * 12 + 0.3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    return [positions, count];
  }, [lowGraphics, isTouch]);

  // Overhead Starfield for Sunset dusk & Midnight Gala sky dome
  const [starPositions, starCount] = useMemo(() => {
    const count = lowGraphics ? 70 : isTouch ? 120 : 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.42; // upper dome hemisphere
      const r = 88;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return [positions, count];
  }, [lowGraphics, isTouch]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      const riseSpeed = timeOfDay === 'midnight' ? 0.22 : 0.32;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += delta * riseSpeed;
        positions[i * 3] += Math.sin(t * 0.4 + i) * delta * 0.16;
        if (positions[i * 3 + 1] > 16) {
          positions[i * 3 + 1] = 0.3;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (starsRef.current && preset.starOpacity > 0) {
      starsRef.current.rotation.y = t * 0.004;
    }

    if (sunCoronaRef.current) {
      sunCoronaRef.current.rotation.z = t * 0.04;
    }

    if (sunbeamsRef.current) {
      const beamScale = 1 + Math.sin(t * 0.8) * 0.03;
      sunbeamsRef.current.scale.set(beamScale, 1, beamScale);
    }
  });

  return (
    <>
      {/* Dynamic Sky Color & Atmospheric Fog */}
      <color attach="background" args={[preset.bg]} />
      <fog attach="fog" args={[preset.fog, preset.fogNear, preset.fogFar]} />

      {/* Hemisphere Light */}
      <hemisphereLight args={[preset.hemiSky, preset.hemiGround, preset.hemiIntensity]} />

      {/* Primary Key Celestial Light (Sun or Moon) */}
      <directionalLight
        position={preset.keyPos}
        intensity={preset.keyIntensity}
        color={preset.keyColor}
        castShadow={!lowGraphics}
        shadow-mapSize-width={lowGraphics || isTouch ? 1024 : 2048}
        shadow-mapSize-height={lowGraphics || isTouch ? 1024 : 2048}
        shadow-camera-near={10}
        shadow-camera-far={125}
        shadow-camera-left={-36}
        shadow-camera-right={36}
        shadow-camera-top={36}
        shadow-camera-bottom={-36}
        shadow-bias={-0.0002}
      />

      {/* Secondary Fill Light */}
      <directionalLight
        position={preset.fillPos}
        intensity={preset.fillIntensity}
        color={preset.fillColor}
      />

      {/* Ground Bounce Fill Light */}
      <directionalLight
        position={[0, -20, 0]}
        intensity={preset.bounceIntensity}
        color={preset.bounceColor}
      />

      {/* Realistic Atmospheric Sky Dome with Rayleigh Gradient */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[95, 32, 32]} />
        <meshBasicMaterial map={skyGradientTexture} side={THREE.BackSide} />
      </mesh>

      {/* Horizon Atmospheric Glow Ring */}
      <mesh position={[0, 8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[82, 94, 32]} />
        <meshBasicMaterial
          color={preset.horizonColor}
          side={THREE.DoubleSide}
          transparent
          opacity={preset.horizonOpacity}
        />
      </mesh>

      {/* Overhead Twinkling Starfield (Sunset dusk & Midnight Gala) */}
      {preset.starOpacity > 0 && (
        <points ref={starsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={starCount}
              array={starPositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={lowGraphics ? 0.5 : 0.72}
            color="#f5f8ff"
            transparent
            opacity={preset.starOpacity}
            depthWrite={false}
          />
        </points>
      )}

      {/* Celestial Sun / Full Moon Disc */}
      <group position={preset.celestialPos}>
        {/* Core Disk */}
        <mesh>
          <sphereGeometry args={[timeOfDay === 'midnight' ? 5.2 : 6.0, 32, 32]} />
          <meshBasicMaterial color={preset.celestialCore} />
        </mesh>
        {/* Inner Halo */}
        <mesh>
          <sphereGeometry args={[timeOfDay === 'midnight' ? 7.6 : 8.5, 24, 24]} />
          <meshBasicMaterial
            color={preset.celestialHalo}
            transparent
            opacity={0.48}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Outer Corona */}
        <mesh ref={sunCoronaRef} position={[0, 0, -0.5]}>
          <planeGeometry args={[32, 32]} />
          <meshBasicMaterial
            color={preset.celestialCorona}
            transparent
            opacity={timeOfDay === 'midnight' ? 0.25 : 0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Celestial Light Aura */}
        <pointLight
          intensity={preset.celestialPointIntensity}
          distance={200}
          color={preset.celestialHalo}
        />
      </group>

      {/* Volumetric Sunbeams / Sun Shafts */}
      {!lowGraphics && preset.showBeams && (
        <group
          ref={sunbeamsRef}
          position={timeOfDay === 'sunset' ? [34, 28, -28] : [25, 45, -20]}
          rotation={timeOfDay === 'sunset' ? [0.65, -0.75, 0.32] : [0.45, -0.6, 0.2]}
        >
          {[-12, -4, 4, 12].map((xOffset, i) => (
            <mesh key={`sunbeam-${i}`} position={[xOffset, 0, 0]}>
              <cylinderGeometry args={[1.5, 9.0, 65, 12, 1, true]} />
              <meshBasicMaterial
                color={preset.beamColor}
                transparent
                opacity={preset.beamOpacity}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Floating Sun Motes / Midnight Gala Fireflies */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={lowGraphics ? preset.moteSize * 0.7 : preset.moteSize}
          color={preset.moteColor}
          transparent
          opacity={preset.moteOpacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
});
