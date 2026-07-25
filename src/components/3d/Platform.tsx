import { RigidBody } from '@react-three/rapier';
import { useRef } from 'react';
import * as THREE from 'three';

interface PlatformProps {
  radius?: number;
  height?: number;
  isSpeedingUp?: boolean;
}

export function Platform({ radius = 6.5, height = 0.8, isSpeedingUp = false }: PlatformProps) {
  const outerRingRef = useRef<THREE.Mesh>(null);

  return (
    <group position={[0, -height / 2, 0]}>
      {/* Physics RigidBody for the platform */}
      <RigidBody type="fixed" restitution={0.2} friction={0.9} colliders="hull">
        {/* Main Circular Platform */}
        <mesh receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[radius, radius, height, 64]} />
          <meshStandardMaterial
            color="#1e293b"
            roughness={0.2}
            metalness={0.7}
          />
        </mesh>

        {/* Platform Surface Inset Ring Pattern */}
        <mesh position={[0, height / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius * 0.3, radius * 0.32, 64]} />
          <meshBasicMaterial color="#38bdf8" opacity={0.6} transparent />
        </mesh>
        
        <mesh position={[0, height / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius * 0.6, radius * 0.62, 64]} />
          <meshBasicMaterial color="#818cf8" opacity={0.5} transparent />
        </mesh>

        <mesh position={[0, height / 2 + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius * 0.88, radius * 0.9, 64]} />
          <meshBasicMaterial color="#f43f5e" opacity={0.7} transparent />
        </mesh>
      </RigidBody>

      {/* Glowing Outer Edge Ring */}
      <mesh
        ref={outerRingRef}
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[radius, radius + 0.15, 64]} />
        <meshBasicMaterial
          color={isSpeedingUp ? '#fbbf24' : '#06b6d4'}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Center Spindle Pivot Base */}
      <mesh position={[0, height / 2 + 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.45, 0.6, 0.8, 32]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Spindle Top Light */}
      <mesh position={[0, height / 2 + 0.82, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color={isSpeedingUp ? '#f59e0b' : '#38bdf8'} />
      </mesh>
      
      <pointLight
        position={[0, height / 2 + 0.9, 0]}
        color={isSpeedingUp ? '#f59e0b' : '#38bdf8'}
        intensity={2.5}
        distance={8}
      />
    </group>
  );
}
