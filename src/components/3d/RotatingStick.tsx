import { useFrame } from '@react-three/fiber';
import { RapierRigidBody, RigidBody } from '@react-three/rapier';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GameMode } from '../../types';
import { soundFx } from '../../utils/audio';

interface RotatingStickProps {
  platformRadius?: number;
  gameMode: GameMode;
  isPlaying: boolean;
  onRotationComplete: (rotations: number, currentMultiplier: number) => void;
  onSpeedUpEffect: () => void;
  onCollisionHit?: () => void;
}

export function RotatingStick({
  platformRadius = 6.5,
  gameMode,
  isPlaying,
  onRotationComplete,
  onSpeedUpEffect,
  onCollisionHit,
}: RotatingStickProps) {
  // Primary stick rigid body reference
  const rbRef1 = useRef<RapierRigidBody>(null);
  // Secondary stick rigid body reference (for DOUBLE & CHAOS modes)
  const rbRef2 = useRef<RapierRigidBody>(null);

  // Rotation parameters
  const angleRef = useRef<number>(0);
  const totalAngleRef = useRef<number>(0);
  const rotationsCountRef = useRef<number>(0);
  const baseSpeed = 1.6; // Base angular speed (radians/sec)
  const speedMultiplierRef = useRef<number>(1.0);

  // Reset parameters when game restarts
  useEffect(() => {
    if (isPlaying) {
      angleRef.current = 0;
      totalAngleRef.current = 0;
      rotationsCountRef.current = 0;
      speedMultiplierRef.current = 1.0;
    }
  }, [isPlaying]);

  useFrame((_, delta) => {
    if (!isPlaying) return;

    // Constrain delta to prevent huge jumps if tab was backgrounded
    const dt = Math.min(delta, 0.05);

    // Current angular speed
    const currentAngularSpeed = baseSpeed * speedMultiplierRef.current;
    const deltaAngle = currentAngularSpeed * dt;

    angleRef.current += deltaAngle;
    totalAngleRef.current += deltaAngle;

    // Check if full rotation (2 * PI radians) completed
    const requiredTotalAngle = (rotationsCountRef.current + 1) * Math.PI * 2;
    if (totalAngleRef.current >= requiredTotalAngle) {
      rotationsCountRef.current += 1;
      // 1.1x speed multiplier per complete rotation!
      speedMultiplierRef.current *= 1.1;

      soundFx.playSpeedUp();
      onRotationComplete(rotationsCountRef.current, speedMultiplierRef.current);
      onSpeedUpEffect();
    }

    // Update Stick 1 Kinematic Rotation
    if (rbRef1.current) {
      const q = new THREE.Quaternion();
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), angleRef.current);
      rbRef1.current.setNextKinematicRotation(q);
    }

    // Update Stick 2 Kinematic Rotation (for DOUBLE / CHAOS modes)
    if (rbRef2.current) {
      const q2 = new THREE.Quaternion();
      // For DOUBLE: Perpendicular stick (90 deg offset)
      // For CHAOS: Opposite rotation direction or 180 deg offset
      const angleOffset = gameMode === 'DOUBLE' ? Math.PI / 2 : Math.PI;
      const secondAngle = gameMode === 'CHAOS' ? -angleRef.current * 1.2 : angleRef.current + angleOffset;
      q2.setFromAxisAngle(new THREE.Vector3(0, 1, 0), secondAngle);
      rbRef2.current.setNextKinematicRotation(q2);
    }
  });

  const stickLength = platformRadius * 1.85; // Reach across most of the platform
  const stickThickness = 0.35;
  const stickHeight = 0.45;

  return (
    <group position={[0, 0.25, 0]}>
      {/* Primary Sweeper Stick */}
      <RigidBody
        ref={rbRef1}
        type="kinematicPosition"
        restitution={1.2} // Bouncy hit on collision
        friction={0.8}
        onCollisionEnter={() => {
          if (onCollisionHit) onCollisionHit();
        }}
      >
        <group position={[0, 0, 0]}>
          {/* Main Stick Mesh */}
          <mesh castShadow receiveShadow position={[0, 0, 0]}>
            <boxGeometry args={[stickLength, stickHeight, stickThickness]} />
            <meshStandardMaterial
              color="#e11d48"
              emissive="#881337"
              emissiveIntensity={0.6}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>

          {/* Glowing Tip Lights on both ends */}
          <mesh position={[stickLength / 2 - 0.1, 0, 0]}>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshBasicMaterial color="#f43f5e" />
          </mesh>
          <mesh position={[-stickLength / 2 + 0.1, 0, 0]}>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshBasicMaterial color="#f43f5e" />
          </mesh>
        </group>
      </RigidBody>

      {/* Secondary Stick for DOUBLE or CHAOS Modes */}
      {(gameMode === 'DOUBLE' || gameMode === 'CHAOS') && (
        <RigidBody
          ref={rbRef2}
          type="kinematicPosition"
          restitution={1.2}
          friction={0.8}
          onCollisionEnter={() => {
            if (onCollisionHit) onCollisionHit();
          }}
        >
          <group position={[0, gameMode === 'CHAOS' ? 0.35 : 0, 0]}>
            <mesh castShadow receiveShadow position={[0, 0, 0]}>
              <boxGeometry args={[stickLength * 0.9, stickHeight, stickThickness]} />
              <meshStandardMaterial
                color="#7c3aed"
                emissive="#4c1d95"
                emissiveIntensity={0.6}
                roughness={0.2}
                metalness={0.8}
              />
            </mesh>

            <mesh position={[(stickLength * 0.9) / 2 - 0.1, 0, 0]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshBasicMaterial color="#a855f7" />
            </mesh>
            <mesh position={[-(stickLength * 0.9) / 2 + 0.1, 0, 0]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshBasicMaterial color="#a855f7" />
            </mesh>
          </group>
        </RigidBody>
      )}
    </group>
  );
}
