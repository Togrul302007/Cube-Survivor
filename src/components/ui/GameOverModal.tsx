import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { RotateCcw, Trophy } from 'lucide-react';
import { useEffect } from 'react';
import { GameMode } from '../../types';

interface GameOverModalProps {
  score: number;
  survivalTime: number;
  rotations: number;
  speedMultiplier: number;
  gameMode: GameMode;
  isNewHighScore: boolean;
  onRestart: () => void;
  onMainMenu: () => void;
}

export function GameOverModal({
  score,
  survivalTime,
  rotations,
  speedMultiplier,
  gameMode,
  isNewHighScore,
  onRestart,
  onMainMenu,
}: GameOverModalProps) {
  useEffect(() => {
    if (isNewHighScore) {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#818cf8', '#f43f5e', '#fbbf24', '#c084fc'],
      });
    }
  }, [isNewHighScore]);

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-[#0a0a1a]/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.6)] text-center text-white relative overflow-hidden"
      >
        {/* Background Ambient Glow */}
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-pink-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

        {/* New Record Banner */}
        {isNewHighScore && (
          <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-400 text-pink-300 text-xs font-mono font-bold uppercase tracking-widest animate-pulse">
            <Trophy className="w-4 h-4 text-pink-400" /> NEW RECORD SET!
          </div>
        )}

        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase mb-1">
          PHYSICS OUT-OF-BOUNDS
        </h2>
        <p className="text-white/60 text-xs sm:text-sm mb-6">
          Knocked off platform surface in <span className="text-indigo-400 font-semibold">{gameMode}</span> mode.
        </p>

        {/* Final Score Card */}
        <div className="bg-black/30 border border-white/10 rounded-2xl p-5 mb-6">
          <p className="text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1">TOTAL TELEMETRY SCORE</p>
          <p className="text-4xl sm:text-5xl font-mono font-bold text-pink-400 leading-none">
            {score.toLocaleString()}
          </p>

          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/10 text-center font-mono">
            <div>
              <p className="text-[10px] text-white/40 uppercase">SURVIVAL</p>
              <p className="text-sm font-bold text-indigo-300">{survivalTime.toFixed(1)}s</p>
            </div>
            <div>
              <p className="text-[10px] text-white/40 uppercase">ROTATIONS</p>
              <p className="text-sm font-bold text-pink-300">{rotations} 🔄</p>
            </div>
            <div>
              <p className="text-[10px] text-white/40 uppercase">TOP SPEED</p>
              <p className="text-sm font-bold text-amber-300">x{speedMultiplier.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onRestart}
            id="retry-game-btn"
            className="flex-1 py-4 px-5 rounded-xl bg-white hover:bg-indigo-300 text-black font-bold text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 group active:scale-[0.98] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" /> Retry Loop (SPACE)
          </button>

          <button
            onClick={onMainMenu}
            id="main-menu-btn"
            className="py-4 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest transition-all border border-white/10 active:scale-[0.98] cursor-pointer"
          >
            Main Menu
          </button>
        </div>
      </motion.div>
    </div>
  );
}
