import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

export function PauseModal({ onResume, onRestart, onMainMenu }: PauseModalProps) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-[#0a0a1a]/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.6)] text-center text-white relative overflow-hidden"
      >
        <div className="w-12 h-12 bg-indigo-500/20 border border-indigo-400/30 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <Play className="w-6 h-6 text-indigo-300 ml-0.5 fill-indigo-300" />
        </div>

        <h2 className="text-2xl font-bold tracking-tight uppercase text-white mb-1">
          PHYSICS PAUSED
        </h2>
        <p className="text-white/50 text-xs mb-6 font-mono">SIMULATION SUSPENDED</p>

        <div className="flex flex-col gap-3">
          <button
            onClick={onResume}
            id="resume-btn"
            className="w-full py-4 px-5 rounded-xl bg-white text-black hover:bg-indigo-300 font-bold text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-black" /> Resume Loop
          </button>

          <button
            onClick={onRestart}
            id="pause-restart-btn"
            className="w-full py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-widest transition-all border border-white/10 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Restart Session
          </button>

          <button
            onClick={onMainMenu}
            id="pause-menu-btn"
            className="w-full py-3 px-5 rounded-xl bg-black/20 hover:bg-white/10 text-white/60 hover:text-white font-mono text-[11px] uppercase tracking-widest transition-all border border-white/5"
          >
            Quit to Menu
          </button>
        </div>
      </motion.div>
    </div>
  );
}
