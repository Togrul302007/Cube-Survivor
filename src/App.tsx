import { useCallback, useEffect, useRef, useState } from 'react';
import { Scene } from './components/3d/Scene';
import { GameOverModal } from './components/ui/GameOverModal';
import { HUD } from './components/ui/HUD';
import { MobileControls } from './components/ui/MobileControls';
import { PauseModal } from './components/ui/PauseModal';
import { StartMenu } from './components/ui/StartMenu';
import { ControlsState, GameMode, GameState, HighScoreRecord, PLAYER_SKINS, PlayerSkin } from './types';
import { soundFx } from './utils/audio';
import { getHighScores, saveHighScore } from './utils/storage';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [gameMode, setGameMode] = useState<GameMode>('SINGLE');
  const [selectedSkin, setSelectedSkin] = useState<PlayerSkin>(PLAYER_SKINS[0]);

  // Live game metrics
  const [timeSeconds, setTimeSeconds] = useState<number>(0);
  const [rotations, setRotations] = useState<number>(0);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1.0);
  const [isSpeedingUp, setIsSpeedingUp] = useState<boolean>(false);
  const speedUpTimerRef = useRef<NodeJS.Timeout | null>(null);

  // High score tracking
  const [highScores, setHighScores] = useState<Record<GameMode, HighScoreRecord | null>>(() => getHighScores());
  const [isNewHighScore, setIsNewHighScore] = useState<boolean>(false);

  // Audio mute
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Controls input state
  const [controls, setControls] = useState<ControlsState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
  });

  // Mode score multiplier
  const getModeMultiplier = (mode: GameMode) => {
    switch (mode) {
      case 'DOUBLE': return 1.5;
      case 'CHAOS': return 2.0;
      default: return 1.0;
    }
  };

  const calculatedScore = Math.floor(
    (timeSeconds * 12 + rotations * 300) * getModeMultiplier(gameMode)
  );

  // Survival Timer tick loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameState === 'PLAYING') {
      interval = setInterval(() => {
        setTimeSeconds((prev) => prev + 0.1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  // Start / Restart Game Session
  const handleStartGame = useCallback(() => {
    setTimeSeconds(0);
    setRotations(0);
    setSpeedMultiplier(1.0);
    setIsSpeedingUp(false);
    setIsNewHighScore(false);
    setGameState('PLAYING');
  }, []);

  // Handle Rotation Complete event from 3D Stick
  const handleRotationComplete = useCallback((newRotations: number, newMultiplier: number) => {
    setRotations(newRotations);
    setSpeedMultiplier(newMultiplier);
  }, []);

  // Trigger brief visual banner effect when stick speeds up
  const handleSpeedUpEffect = useCallback(() => {
    setIsSpeedingUp(true);
    if (speedUpTimerRef.current) clearTimeout(speedUpTimerRef.current);
    speedUpTimerRef.current = setTimeout(() => {
      setIsSpeedingUp(false);
    }, 1800);
  }, []);

  // Handle Game Over
  const handleGameOver = useCallback(() => {
    setGameState((prev) => {
      if (prev !== 'PLAYING') return prev;

      // Compute final score
      const finalScore = Math.floor(
        (timeSeconds * 12 + rotations * 300) * getModeMultiplier(gameMode)
      );

      const record: HighScoreRecord = {
        score: finalScore,
        survivalTime: timeSeconds,
        rotations,
        mode: gameMode,
        date: new Date().toLocaleDateString(),
      };

      const isHigh = saveHighScore(record);
      setIsNewHighScore(isHigh);
      setHighScores(getHighScores());

      return 'GAMEOVER';
    });
  }, [timeSeconds, rotations, gameMode]);

  // Audio mute toggle
  const handleToggleMute = useCallback(() => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  }, []);

  // Keyboard Event Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          setControls((prev) => ({ ...prev, forward: true }));
          break;
        case 'KeyS':
        case 'ArrowDown':
          setControls((prev) => ({ ...prev, backward: true }));
          break;
        case 'KeyA':
        case 'ArrowLeft':
          setControls((prev) => ({ ...prev, left: true }));
          break;
        case 'KeyD':
        case 'ArrowRight':
          setControls((prev) => ({ ...prev, right: true }));
          break;
        case 'Space':
          e.preventDefault();
          if (gameState === 'PLAYING') {
            setControls((prev) => ({ ...prev, jump: true }));
          } else if (gameState === 'MENU' || gameState === 'GAMEOVER') {
            handleStartGame();
          }
          break;
        case 'KeyP':
        case 'Escape':
          e.preventDefault();
          if (gameState === 'PLAYING') setGameState('PAUSED');
          else if (gameState === 'PAUSED') setGameState('PLAYING');
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          setControls((prev) => ({ ...prev, forward: false }));
          break;
        case 'KeyS':
        case 'ArrowDown':
          setControls((prev) => ({ ...prev, backward: false }));
          break;
        case 'KeyA':
        case 'ArrowLeft':
          setControls((prev) => ({ ...prev, left: false }));
          break;
        case 'KeyD':
        case 'ArrowRight':
          setControls((prev) => ({ ...prev, right: false }));
          break;
        case 'Space':
          setControls((prev) => ({ ...prev, jump: false }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, handleStartGame]);

  const handleMobileControlChange = (key: keyof ControlsState, active: boolean) => {
    setControls((prev) => ({ ...prev, [key]: active }));
  };

  return (
    <div className="w-screen h-screen overflow-hidden select-none relative font-sans bg-[#0a0a1a] text-white">
      {/* Frosted Glass Background Ambient Blur Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-pink-500/10 rounded-full blur-[100px]" />
      </div>

      {/* 3D Scene Viewport */}
      <Scene
        gameState={gameState}
        gameMode={gameMode}
        skin={selectedSkin}
        controls={controls}
        isSpeedingUp={isSpeedingUp}
        onRotationComplete={handleRotationComplete}
        onSpeedUpEffect={handleSpeedUpEffect}
        onGameOver={handleGameOver}
        onCollisionHit={() => soundFx.playHit(1.2)}
      />

      {/* Start Menu Layer */}
      {gameState === 'MENU' && (
        <StartMenu
          gameMode={gameMode}
          onSelectMode={setGameMode}
          selectedSkin={selectedSkin}
          onSelectSkin={setSelectedSkin}
          highScores={highScores}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onStartGame={handleStartGame}
        />
      )}

      {/* Live Gameplay HUD */}
      {gameState === 'PLAYING' && (
        <>
          <HUD
            timeSeconds={timeSeconds}
            rotations={rotations}
            speedMultiplier={speedMultiplier}
            score={calculatedScore}
            gameMode={gameMode}
            isSpeedingUp={isSpeedingUp}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onPause={() => setGameState('PAUSED')}
          />
          <MobileControls onControlChange={handleMobileControlChange} />
        </>
      )}

      {/* Pause Modal */}
      {gameState === 'PAUSED' && (
        <PauseModal
          onResume={() => setGameState('PLAYING')}
          onRestart={handleStartGame}
          onMainMenu={() => setGameState('MENU')}
        />
      )}

      {/* Game Over Modal */}
      {gameState === 'GAMEOVER' && (
        <GameOverModal
          score={calculatedScore}
          survivalTime={timeSeconds}
          rotations={rotations}
          speedMultiplier={speedMultiplier}
          gameMode={gameMode}
          isNewHighScore={isNewHighScore}
          onRestart={handleStartGame}
          onMainMenu={() => setGameState('MENU')}
        />
      )}
    </div>
  );
}
