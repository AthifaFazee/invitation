import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LightingProps {
  lowGraphics?: boolean;
}

export const LightingAndAtmosphere: React.FC<LightingProps> = ({ lowGraphics = false }) => {
  const particlesRef = useRef<THREE.Points>(null);
  const sunCoronaRef = useRef<THREE.Mesh>(null);
  const sunbeamsRef = useRef<THREE.Group>(null);

  // Floating morning sun motes
  const [particlePositions, particleCount] = useMemo(() => {
    const count = lowGraphics ? 120 : 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = Math.random() * 14 + 0.3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    return [positions, count];
  }, [lowGraphics]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += delta * 0.32;
        positions[i * 3] += Math.sin(t * 0.35 + i) * delta * 0.14;
        if (positions[i * 3 + 1] > 16) {
          positions[i * 3 + 1] = 0.3;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
    if (sunCoronaRef.current) {
      sunCoronaRef.current.rotation.z = t * 0.04;
    }
    if (sunbeamsRef.current) {
      // Gentle subtle breathing of morning sun shafts
      const beamScale = 1 + Math.sin(t * 0.8) * 0.03;
      sunbeamsRef.current.scale.set(beamScale, 1, beamScale);
    }
  });

  return (
    <>
      {/* Luminous Morning Sky & Atmospheric Haze */}
      <color attach="background" args={['#a2d9f2']} />
      <fog attach="fog" args={['#d0eefb', 45, 175]} />

      {/* Radiant Hemisphere Light: Clear sky cyan above, warm ivory-marble bounce below */}
      <hemisphereLight
        args={['#c8effe', '#f5eee3', 1.25]}
      />

      {/* Primary Morning Golden Sun Directional Light */}
      <directionalLight
        position={[38, 65, -28]}
        intensity={2.6}
        color="#fff4dc"
        castShadow={!lowGraphics}
        shadow-mapSize-width={lowGraphics ? 1024 : 2048}
        shadow-mapSize-height={lowGraphics ? 1024 : 2048}
        shadow-camera-near={10}
        shadow-camera-far={150}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
        shadow-bias={-0.0004}
      />

      {/* Secondary Soft Fill from opposite side to eliminate pitch black shadows */}
      <directionalLight
        position={[-32, 28, 32]}
        intensity={0.7}
        color="#ffe2ba"
      />

      {/* Ground Bounce Fill Light */}
      <directionalLight
        position={[0, -20, 0]}
        intensity={0.25}
        color="#e8dcc4"
      />

      {/* Morning Sky Dome (Rich Sky Blue down to Warm Peach Horizon) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[95, 32, 32]} />
        <meshBasicMaterial
          color="#92cfed"
          side={THREE.BackSide}
        />
      </mesh>

      {/* Horizon Warm Morning Glow Ring */}
      <mesh position={[0, 8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[82, 94, 32]} />
        <meshBasicMaterial
          color="#fde4b8"
          side={THREE.DoubleSide}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Radiant Morning Sun in the Sky */}
      <group position={[52, 78, -58]}>
        {/* Core Sun Disk */}
        <mesh>
          <sphereGeometry args={[6.0, 32, 32]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {/* Inner Sun Halo */}
        <mesh>
          <sphereGeometry args={[8.5, 24, 24]} />
          <meshBasicMaterial
            color="#ffeaae"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Outer Radiant Corona */}
        <mesh ref={sunCoronaRef} position={[0, 0, -0.5]}>
          <planeGeometry args={[32, 32]} />
          <meshBasicMaterial
            color="#ffd978"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Direct Sun Aura */}
        <pointLight intensity={2.5} distance={200} color="#fff1cc" />
      </group>

      {/* Volumetric Morning Sunbeams / Sun Shafts */}
      {!lowGraphics && (
        <group ref={sunbeamsRef} position={[25, 45, -20]} rotation={[0.45, -0.6, 0.2]}>
          {[-12, -4, 4, 12].map((xOffset, i) => (
            <mesh key={`sunbeam-${i}`} position={[xOffset, 0, 0]} rotation={[0, 0, 0]}>
              <cylinderGeometry args={[1.5, 9.0, 65, 12, 1, true]} />
              <meshBasicMaterial
                color="#ffecc0"
                transparent
                opacity={0.075}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Floating Golden Morning Light Dust Motes */}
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
          size={lowGraphics ? 0.15 : 0.24}
          color="#ffd66b"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
};
