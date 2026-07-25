import { Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

interface EffectsProps {
  isSpeedingUp: boolean;
}

export function Effects({ isSpeedingUp }: EffectsProps) {
  const lightRef = useRef<THREE.DirectionalLight>(null);

  return (
    <>
      {/* Ambient Light for baseline visibility */}
      <ambientLight intensity={0.6} />

      {/* Main Key Light with Shadows */}
      <directionalLight
        ref={lightRef}
        position={[10, 18, 12]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={35}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />

      {/* Fill Light for deep shadows */}
      <directionalLight position={[-10, 8, -10]} intensity={0.4} color="#6366f1" />

      {/* Rim light from underneath for neon glow */}
      <pointLight position={[0, -5, 0]} intensity={1.5} color="#ec4899" distance={20} />

      {/* Sparkles / Ambient Dust floating around scene */}
      <Sparkles
        count={70}
        scale={[18, 12, 18]}
        size={3.5}
        speed={0.8}
        opacity={0.7}
        color={isSpeedingUp ? '#fbbf24' : '#38bdf8'}
      />

      {/* Dynamic Background Dark Fog for depth */}
      <fog attach="fog" args={['#0a0a1a', 15, 38]} />
    </>
  );
}
