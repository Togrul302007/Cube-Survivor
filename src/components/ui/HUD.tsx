import { motion } from 'motion/react';
import { Pause, Volume2, VolumeX, Zap } from 'lucide-react';
import { GameMode } from '../../types';

interface HUDProps {
  timeSeconds: number;
  rotations: number;
  speedMultiplier: number;
  score: number;
  gameMode: GameMode;
  isSpeedingUp: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onPause: () => void;
}

export function HUD({
  timeSeconds,
  rotations,
  speedMultiplier,
  score,
  gameMode,
  isSpeedingUp,
  isMuted,
  onToggleMute,
  onPause,
}: HUDProps) {
  // Format time as 00:00.0
  const minutes = Math.floor(timeSeconds / 60);
  const seconds = Math.floor(timeSeconds % 60);
  const millis = Math.floor((timeSeconds % 1) * 10);
  const timeFormatted = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}.${millis}`;

  return (
    <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 pointer-events-none z-10 flex flex-col items-center">
      {/* Top Bar Controls & Telemetry */}
      <div className="w-full max-w-5xl flex items-center justify-between gap-3">
        {/* Left: Time & Score */}
        <div className="flex items-center gap-3">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-2.5 flex items-center gap-3 text-white shadow-xl pointer-events-auto">
            <div>
              <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">SURVIVAL TIME</p>
              <p className="text-xl sm:text-2xl font-mono leading-none text-indigo-300">{timeFormatted}</p>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-2.5 text-white shadow-xl pointer-events-auto hidden sm:block">
            <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">TELEMETRY SCORE</p>
            <p className="text-xl sm:text-2xl font-mono leading-none text-emerald-400">{score.toLocaleString()}</p>
          </div>
        </div>

        {/* Center: Rotations & Speed Multiplier */}
        <div className="flex items-center gap-2">
          <div className="bg-white/5 backdrop-blur-xl border border-pink-500/30 rounded-2xl px-4 py-2.5 text-center text-white shadow-xl pointer-events-auto">
            <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">ROTATIONS</p>
            <p className="text-lg sm:text-xl font-mono font-bold text-pink-400 leading-none">{rotations} 🔄</p>
          </div>

          <motion.div
            animate={isSpeedingUp ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 0.4 }}
            className={`bg-white/5 backdrop-blur-xl border rounded-2xl px-4 py-2.5 text-center shadow-xl pointer-events-auto transition-colors ${
              isSpeedingUp ? 'border-amber-400 bg-amber-500/20' : 'border-amber-500/30'
            }`}
          >
            <p className="text-[10px] text-amber-300 uppercase tracking-widest font-semibold flex items-center justify-center gap-1">
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400" /> MULTIPLIER
            </p>
            <p className="text-lg sm:text-xl font-mono font-bold text-amber-300 leading-none">
              x{speedMultiplier.toFixed(2)}
            </p>
          </motion.div>
        </div>

        {/* Right: Sound & Pause Buttons */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={onToggleMute}
            id="mute-toggle-btn"
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white/80 hover:text-white transition-all shadow-xl active:scale-95"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-pink-400" /> : <Volume2 className="w-5 h-5 text-indigo-400" />}
          </button>

          <button
            onClick={onPause}
            id="pause-game-btn"
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white/80 hover:text-white transition-all shadow-xl active:scale-95"
            title="Pause Game (P or Esc)"
          >
            <Pause className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Speed Up Alert Banner */}
      {isSpeedingUp && (
        <motion.div
          initial={{ opacity: 0, y: -15, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-6 bg-indigo-500/90 text-white border border-indigo-300/40 backdrop-blur-2xl font-mono text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-2xl flex items-center gap-2 uppercase tracking-widest"
        >
          <Zap className="w-4 h-4 text-amber-300 fill-amber-300" /> ROTATION {rotations} COMPLETE — STICK SPEED INCREASED TO x{speedMultiplier.toFixed(2)}
        </motion.div>
      )}

      {/* Mode Badge & Jump Hint */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-[10px] font-mono tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 backdrop-blur-md uppercase">
          MODE: <span className="text-indigo-400 font-bold">{gameMode}</span>
        </span>
        <span className="text-[10px] font-mono tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 backdrop-blur-md hidden sm:inline-block uppercase">
          PRESS <kbd className="px-1.5 py-0.5 bg-white/10 border border-white/20 rounded text-indigo-300 text-[9px]">SPACE</kbd> TO JUMP
        </span>
      </div>
    </div>
  );
}
