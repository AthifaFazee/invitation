import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LightingProps {
  lowGraphics?: boolean;
}

export const LightingAndAtmosphere: React.FC<LightingProps> = ({ lowGraphics = false }) => {
  const particlesRef = useRef<THREE.Points>(null);
  const sunCoronaRef = useRef<THREE.Mesh>(null);

  // Floating morning sun motes
  const [particlePositions, particleCount] = useMemo(() => {
    const count = lowGraphics ? 100 : 250;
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
        // Gentle upward drift with morning breeze
        positions[i * 3 + 1] += delta * 0.3;
        positions[i * 3] += Math.sin(t * 0.3 + i) * delta * 0.12;
        if (positions[i * 3 + 1] > 16) {
          positions[i * 3 + 1] = 0.3;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
    if (sunCoronaRef.current) {
      sunCoronaRef.current.rotation.z = t * 0.05;
    }
  });

  return (
    <>
      {/* Luminous Morning Sky & Atmospheric Haze */}
      <color attach="background" args={['#a8ddf2']} />
      <fog attach="fog" args={['#ccebf7', 40, 160]} />

      {/* Radiant Hemisphere Light: Sky blue above, warm ivory-marble bounce below */}
      <hemisphereLight
        args={['#c8f0fe', '#f5ede0', 1.15]}
      />

      {/* Primary Morning Golden Sun Directional Light */}
      <directionalLight
        position={[35, 60, -25]}
        intensity={2.4}
        color="#fff4db"
        castShadow={!lowGraphics}
        shadow-mapSize-width={lowGraphics ? 1024 : 2048}
        shadow-mapSize-height={lowGraphics ? 1024 : 2048}
        shadow-camera-near={10}
        shadow-camera-far={140}
        shadow-camera-left={-42}
        shadow-camera-right={42}
        shadow-camera-top={42}
        shadow-camera-bottom={-42}
        shadow-bias={-0.0005}
      />

      {/* Warm Ambient Fill from opposite courtyard side */}
      <directionalLight
        position={[-30, 25, 30]}
        intensity={0.65}
        color="#ffe2b8"
      />

      {/* Morning Sky Dome (Soft Sky Blue to Horizon Peach) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[90, 24, 24]} />
        <meshBasicMaterial
          color="#9dd5ee"
          side={THREE.BackSide}
        />
      </mesh>

      {/* Horizon Warm Golden Morning Glow Ring */}
      <mesh position={[0, 10, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[82, 88, 32]} />
        <meshBasicMaterial
          color="#fde4b8"
          side={THREE.DoubleSide}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Radiant Morning Sun in the Sky */}
      <group position={[50, 75, -55]}>
        {/* Sun Core */}
        <mesh>
          <sphereGeometry args={[5.5, 32, 32]} />
          <meshBasicMaterial color="#fffaed" />
        </mesh>
        {/* Inner Sun Halo */}
        <mesh>
          <sphereGeometry args={[7.2, 24, 24]} />
          <meshBasicMaterial
            color="#ffe9b3"
            transparent
            opacity={0.4}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        {/* Outer Radiant Corona */}
        <mesh ref={sunCoronaRef} position={[0, 0, -0.5]}>
          <planeGeometry args={[26, 26]} />
          <meshBasicMaterial
            color="#ffd67a"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        {/* Sun Direct Light Aura */}
        <pointLight intensity={2.0} distance={180} color="#fff1cc" />
      </group>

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
          size={lowGraphics ? 0.14 : 0.22}
          color="#ffd66b"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};
