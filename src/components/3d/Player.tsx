import { useFrame } from '@react-three/fiber';
import { RapierRigidBody, RigidBody } from '@react-three/rapier';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ControlsState, PlayerSkin } from '../../types';
import { soundFx } from '../../utils/audio';

interface PlayerProps {
  skin: PlayerSkin;
  controls: ControlsState;
  isPlaying: boolean;
  platformRadius?: number;
  onGameOver: () => void;
}

export function Player({
  skin,
  controls,
  isPlaying,
  platformRadius = 6.5,
  onGameOver,
}: PlayerProps) {
  const rbRef = useRef<RapierRigidBody>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const [isGrounded, setIsGrounded] = useState<boolean>(true);
  const lastJumpTimeRef = useRef<number>(0);
  const moveSpeed = 10;
  const maxVelocity = 9;

  // Trail history points for particle/trail effect
  const [trailPoints, setTrailPoints] = useState<THREE.Vector3[]>([]);

  // Spawn position slightly off-center to avoid starting right on top of the stick
  const spawnPos: [number, number, number] = [0, 1.2, 3.2];

  // Reset player state when starting a new game
  useEffect(() => {
    if (isPlaying && rbRef.current) {
      rbRef.current.setTranslation({ x: spawnPos[0], y: spawnPos[1], z: spawnPos[2] }, true);
      rbRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
      rbRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true);
      setTrailPoints([]);
    }
  }, [isPlaying]);

  useFrame((state) => {
    if (!isPlaying || !rbRef.current) return;

    const pos = rbRef.current.translation();
    const vel = rbRef.current.linvel();
    const now = state.clock.getElapsedTime();

    // 1. Loss detection (Out of Bounds or fallen off platform)
    const distFromCenterSq = pos.x * pos.x + pos.z * pos.z;
    const maxAllowedDist = platformRadius + 1.2;

    if (pos.y < -2.2 || distFromCenterSq > maxAllowedDist * maxAllowedDist) {
      soundFx.playGameOver();
      onGameOver();
      return;
    }

    // 2. Ground detection (Checking Y coordinate & Y velocity)
    // Platform surface is around y = 0.4 (height 0.8 centered at y = -0.4)
    const grounded = Math.abs(pos.y - 0.4) < 0.25 && Math.abs(vel.y) < 0.3;
    setIsGrounded(grounded);

    // 3. Movement input handling
    let inputX = 0;
    let inputZ = 0;

    if (controls.forward) inputZ -= 1;
    if (controls.backward) inputZ += 1;
    if (controls.left) inputX -= 1;
    if (controls.right) inputX += 1;

    // Normalize diagonal input
    if (inputX !== 0 && inputZ !== 0) {
      inputX *= 0.7071;
      inputZ *= 0.7071;
    }

    // Target linear velocity
    let targetVx = inputX * moveSpeed;
    let targetVz = inputZ * moveSpeed;

    // Smoothly lerp horizontal velocity
    const lerpFactor = grounded ? 0.25 : 0.12; // Air control slightly reduced
    let newVx = THREE.MathUtils.lerp(vel.x, targetVx, lerpFactor);
    let newVz = THREE.MathUtils.lerp(vel.z, targetVz, lerpFactor);

    // Clamp max velocity
    const horizontalSpeed = Math.sqrt(newVx * newVx + newVz * newVz);
    if (horizontalSpeed > maxVelocity) {
      const scale = maxVelocity / horizontalSpeed;
      newVx *= scale;
      newVz *= scale;
    }

    // Apply linear velocity preserving gravity (vel.y)
    rbRef.current.setLinvel({ x: newVx, y: vel.y, z: newVz }, true);

    // 4. Jump impulse
    if (controls.jump && grounded && now - lastJumpTimeRef.current > 0.22) {
      lastJumpTimeRef.current = now;
      rbRef.current.applyImpulse({ x: 0, y: 7.2, z: 0 }, true);
      soundFx.playJump();
    }

    // 5. Update visual trail points periodically
    if (grounded && (Math.abs(vel.x) > 0.5 || Math.abs(vel.z) > 0.5)) {
      if (Math.random() < 0.4) {
        setTrailPoints((prev) => [
          new THREE.Vector3(pos.x, pos.y - 0.3, pos.z),
          ...prev.slice(0, 8),
        ]);
      }
    }
  });

  return (
    <>
      <RigidBody
        ref={rbRef}
        type="dynamic"
        position={spawnPos}
        mass={1.0}
        linearDamping={1.2}
        angularDamping={3.0}
        restitution={0.2}
        friction={0.8}
        colliders="cuboid"
      >
        <mesh ref={meshRef} castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color={skin.color}
            roughness={skin.roughness}
            metalness={skin.metalness}
            emissive={skin.color}
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Inner Glowing Core */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
        </mesh>

        {/* Player Eyes/Front Directional Marker */}
        <mesh position={[0, 0.1, -0.41]}>
          <planeGeometry args={[0.4, 0.15]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </RigidBody>

      {/* Trail particles behind the player */}
      {trailPoints.map((pt, idx) => (
        <mesh key={idx} position={pt}>
          <boxGeometry args={[0.25 * (1 - idx / 10), 0.05, 0.25 * (1 - idx / 10)]} />
          <meshBasicMaterial
            color={skin.trailColor}
            transparent
            opacity={0.6 * (1 - idx / 10)}
          />
        </mesh>
      ))}
    </>
  );
}
