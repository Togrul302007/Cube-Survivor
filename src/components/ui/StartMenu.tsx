import { motion } from 'motion/react';
import { Play, Shield, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import { GameMode, HighScoreRecord, PLAYER_SKINS, PlayerSkin } from '../../types';

interface StartMenuProps {
  gameMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  selectedSkin: PlayerSkin;
  onSelectSkin: (skin: PlayerSkin) => void;
  highScores: Record<GameMode, HighScoreRecord | null>;
  isMuted: boolean;
  onToggleMute: () => void;
  onStartGame: () => void;
}

export function StartMenu({
  gameMode,
  onSelectMode,
  selectedSkin,
  onSelectSkin,
  highScores,
  isMuted,
  onToggleMute,
  onStartGame,
}: StartMenuProps) {
  const currentHighScore = highScores[gameMode];

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-[#0a0a1a]/60 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] my-auto text-white relative overflow-hidden"
      >
        {/* Background Ambient Glow Orbs */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-[10%] w-48 h-48 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-full border border-indigo-400/30">
                  R3F Physics Simulator
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight uppercase text-white">
                Cube Survivor <span className="text-indigo-400 font-light text-sm tracking-[0.2em] ml-1">v1.0.4</span>
              </h1>
            </div>
          </div>

          <button
            onClick={onToggleMute}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white/80 hover:text-white transition-all shadow-lg active:scale-95 shrink-0"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-pink-400" /> : <Volume2 className="w-5 h-5 text-indigo-400" />}
          </button>
        </div>

        {/* Mode Selection */}
        <div className="mb-6 relative z-10">
          <label className="block text-[11px] font-bold text-indigo-300 uppercase tracking-widest mb-3">
            Difficulty Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => onSelectMode('SINGLE')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                gameMode === 'SINGLE'
                  ? 'bg-indigo-600/30 border-indigo-400 shadow-lg shadow-indigo-500/20'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white text-sm">Classic Single</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono border border-indigo-400/30">1.0x</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">Single center obstacle sweeper stick.</p>
            </button>

            <button
              onClick={() => onSelectMode('DOUBLE')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                gameMode === 'DOUBLE'
                  ? 'bg-pink-600/30 border-pink-400 shadow-lg shadow-pink-500/20'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white text-sm">Dual Sweepers</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 font-mono border border-pink-400/30">1.5x</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">Two cross sticks rotating in tandem.</p>
            </button>

            <button
              onClick={() => onSelectMode('CHAOS')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                gameMode === 'CHAOS'
                  ? 'bg-purple-600/30 border-purple-400 shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white text-sm">Chaos Opposing</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono border border-purple-400/30">2.0x</span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">Counter-rotating dual sweepers.</p>
            </button>
          </div>
        </div>

        {/* Skins & High Score */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 relative z-10">
          {/* Skins */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <label className="block text-[11px] font-bold text-indigo-300 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-indigo-400" /> Player Skin
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PLAYER_SKINS.map((skin) => (
                <button
                  key={skin.id}
                  onClick={() => onSelectSkin(skin)}
                  className={`p-2.5 rounded-xl border flex items-center gap-2.5 transition-all ${
                    selectedSkin.id === skin.id
                      ? 'bg-indigo-500/30 border-indigo-400 text-white'
                      : 'bg-black/20 border-white/5 text-white/70 hover:bg-white/5'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded shadow-sm border border-white/30 shrink-0"
                    style={{ backgroundColor: skin.color }}
                  />
                  <span className="text-xs font-medium truncate">{skin.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* High Score Telemetry */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <label className="block text-[11px] font-bold text-pink-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-pink-400" /> Best Telemetry ({gameMode})
              </label>
              {currentHighScore ? (
                <div>
                  <p className="text-3xl font-mono font-bold text-pink-400 leading-none mb-1">
                    {currentHighScore.score.toLocaleString()} <span className="text-xs text-white/50 font-sans font-normal">PTS</span>
                  </p>
                  <div className="flex gap-4 text-xs font-mono text-white/70 mt-2">
                    <span>⏱️ {currentHighScore.survivalTime.toFixed(1)}s</span>
                    <span>🔄 {currentHighScore.rotations} Rotations</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-white/50 py-2">No survival record yet in {gameMode} mode.</p>
              )}
            </div>
            <p className="text-[11px] text-white/40 mt-3 pt-2 border-t border-white/10">
              Jump with <kbd className="px-1.5 py-0.5 bg-white/10 rounded border border-white/20 text-indigo-300 font-mono text-[10px]">SPACE</kbd> to clear obstacle sweepers.
            </p>
          </div>
        </div>

        {/* Input Mapping Panel */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 relative z-10">
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">Controls & Key Bindings</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-black/30 p-2.5 rounded-xl border border-white/5 text-center">
              <span className="font-mono text-indigo-400 font-bold block mb-0.5">WASD / ARROWS</span>
              <span className="text-[10px] text-white/50 uppercase">Movement</span>
            </div>
            <div className="bg-black/30 p-2.5 rounded-xl border border-white/5 text-center">
              <span className="font-mono text-indigo-400 font-bold block mb-0.5">SPACEBAR</span>
              <span className="text-[10px] text-white/50 uppercase">Jump Impulse</span>
            </div>
            <div className="bg-black/30 p-2.5 rounded-xl border border-white/5 text-center">
              <span className="font-mono text-pink-400 font-bold block mb-0.5">1.1x / ROTATION</span>
              <span className="text-[10px] text-white/50 uppercase">Speed Scale</span>
            </div>
            <div className="bg-black/30 p-2.5 rounded-xl border border-white/5 text-center">
              <span className="font-mono text-indigo-300 font-bold block mb-0.5">P / ESC</span>
              <span className="text-[10px] text-white/50 uppercase">Pause State</span>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={onStartGame}
          id="start-game-btn"
          className="w-full relative z-10 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] py-4 rounded-xl hover:bg-indigo-300 transition-all shadow-lg shadow-white/10 flex items-center justify-center gap-3 active:scale-[0.99] cursor-pointer"
        >
          <Play className="w-5 h-5 fill-black" /> Launch Survival Physics Loop
        </button>
      </motion.div>
    </div>
  );
}
