import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LightingProps {
  lowGraphics?: boolean;
}

export const LightingAndAtmosphere: React.FC<LightingProps> = ({ lowGraphics = false }) => {
  const particlesRef = useRef<THREE.Points>(null);

  // Floating pollen/gold dust particles
  const [particlePositions, particleCount] = useMemo(() => {
    const count = lowGraphics ? 120 : 350;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = Math.random() * 12 + 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    return [positions, count];
  }, [lowGraphics]);

  useFrame((state, delta) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Slow gentle upward float with subtle breeze sway
        positions[i * 3 + 1] += delta * 0.25;
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.4 + i) * delta * 0.15;
        if (positions[i * 3 + 1] > 14) {
          positions[i * 3 + 1] = 0.2;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Night Sky Fog */}
      <color attach="background" args={['#031311']} />
      <fog attach="fog" args={['#031311', 18, 70]} />

      {/* Ambient Night Light */}
      <ambientLight intensity={0.4} color="#083832" />

      {/* Main Moonlight Directional */}
      <directionalLight
        position={[25, 45, -20]}
        intensity={1.2}
        color="#c7e6e2"
        castShadow={!lowGraphics}
        shadow-mapSize-width={lowGraphics ? 512 : 1024}
        shadow-mapSize-height={lowGraphics ? 512 : 1024}
        shadow-camera-near={10}
        shadow-camera-far={120}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
      />

      {/* Warm Golden Fill Light from palace lanterns */}
      <directionalLight position={[-15, 20, 20]} intensity={0.5} color="#dfb15b" />

      {/* Crescent Moon in the distant sky */}
      <group position={[40, 55, -55]} rotation={[0.2, -0.6, 0.3]}>
        <mesh>
          <sphereGeometry args={[4.2, 32, 32]} />
          <meshBasicMaterial color="#fffbe6" />
        </mesh>
        {/* Dark eclipse sphere to create a glowing crescent */}
        <mesh position={[-1.2, 0.4, 1.2]}>
          <sphereGeometry args={[4.1, 32, 32]} />
          <meshBasicMaterial color="#031311" />
        </mesh>
        {/* Moon aura glow */}
        <pointLight intensity={2.5} distance={150} color="#edd28c" />
      </group>

      {/* Background Star Dome */}
      <mesh>
        <sphereGeometry args={[85, 24, 24]} />
        <meshBasicMaterial color="#03110f" side={THREE.BackSide} />
      </mesh>

      {/* Floating Golden Dust Particles */}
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
          size={lowGraphics ? 0.12 : 0.18}
          color="#edd28c"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};
