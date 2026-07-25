import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { useRef } from 'react';
import * as THREE from 'three';
import { ControlsState, GameMode, GameState, PlayerSkin } from '../../types';
import { Effects } from './Effects';
import { Platform } from './Platform';
import { Player } from './Player';
import { RotatingStick } from './RotatingStick';

interface SceneProps {
  gameState: GameState;
  gameMode: GameMode;
  skin: PlayerSkin;
  controls: ControlsState;
  isSpeedingUp: boolean;
  onRotationComplete: (rotations: number, speedMultiplier: number) => void;
  onSpeedUpEffect: () => void;
  onGameOver: () => void;
  onCollisionHit?: () => void;
}

// Camera controller that provides smooth dynamic angle during gameplay
function DynamicCamera({ isPlaying }: { isPlaying: boolean }) {
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ camera }) => {
    if (isPlaying) {
      // Keep camera smoothly positioned at optimal gameplay angle
      camera.position.lerp(new THREE.Vector3(0, 11, 13.5), 0.05);
      targetLookAt.current.lerp(new THREE.Vector3(0, 0.2, 0), 0.05);
      camera.lookAt(targetLookAt.current);
    }
  });

  return null;
}

export function Scene({
  gameState,
  gameMode,
  skin,
  controls,
  isSpeedingUp,
  onRotationComplete,
  onSpeedUpEffect,
  onGameOver,
  onCollisionHit,
}: SceneProps) {
  const isPlaying = gameState === 'PLAYING';

  return (
    <div className="w-full h-full relative bg-[#0a0a1a]">
      <Canvas
        shadows
        camera={{ position: [0, 12, 14], fov: 48 }}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
      >
        <color attach="background" args={['#0a0a1a']} />

        <DynamicCamera isPlaying={isPlaying} />

        {/* Orbit Controls enabled in MENU, PAUSED or GAMEOVER modes for free view */}
        {!isPlaying && (
          <OrbitControls
            enablePan={false}
            maxPolarAngle={Math.PI / 2 - 0.05}
            minDistance={8}
            maxDistance={22}
            autoRotate={gameState === 'MENU'}
            autoRotateSpeed={1.2}
          />
        )}

        {/* Lighting & Environmental Particles */}
        <Effects isSpeedingUp={isSpeedingUp} />

        {/* Rapier Physics World */}
        <Physics gravity={[0, -20, 0]}>
          {/* Circular Platform */}
          <Platform radius={6.5} height={0.8} isSpeedingUp={isSpeedingUp} />

          {/* Rotating Obstacle Stick(s) */}
          <RotatingStick
            platformRadius={6.5}
            gameMode={gameMode}
            isPlaying={isPlaying}
            onRotationComplete={onRotationComplete}
            onSpeedUpEffect={onSpeedUpEffect}
            onCollisionHit={onCollisionHit}
          />

          {/* Player Cube */}
          <Player
            skin={skin}
            controls={controls}
            isPlaying={isPlaying}
            platformRadius={6.5}
            onGameOver={onGameOver}
          />
        </Physics>
      </Canvas>
    </div>
  );
}
