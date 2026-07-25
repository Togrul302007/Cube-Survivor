import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { ControlsState } from '../../types';

interface MobileControlsProps {
  onControlChange: (key: keyof ControlsState, active: boolean) => void;
}

export function MobileControls({ onControlChange }: MobileControlsProps) {
  const handleTouchStart = (key: keyof ControlsState) => (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    onControlChange(key, true);
  };

  const handleTouchEnd = (key: keyof ControlsState) => (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    onControlChange(key, false);
  };

  return (
    <div className="absolute bottom-6 left-0 right-0 px-6 pointer-events-none z-10 flex items-end justify-between sm:hidden">
      {/* Directional D-Pad */}
      <div className="pointer-events-auto grid grid-cols-3 gap-2 bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-2xl">
        <div />
        <button
          onTouchStart={handleTouchStart('forward')}
          onTouchEnd={handleTouchEnd('forward')}
          onMouseDown={handleTouchStart('forward')}
          onMouseUp={handleTouchEnd('forward')}
          className="p-3 bg-white/10 active:bg-indigo-500 rounded-xl text-white flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
        <div />

        <button
          onTouchStart={handleTouchStart('left')}
          onTouchEnd={handleTouchEnd('left')}
          onMouseDown={handleTouchStart('left')}
          onMouseUp={handleTouchEnd('left')}
          className="p-3 bg-white/10 active:bg-indigo-500 rounded-xl text-white flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <button
          onTouchStart={handleTouchStart('backward')}
          onTouchEnd={handleTouchEnd('backward')}
          onMouseDown={handleTouchStart('backward')}
          onMouseUp={handleTouchEnd('backward')}
          className="p-3 bg-white/10 active:bg-indigo-500 rounded-xl text-white flex items-center justify-center transition-colors"
        >
          <ArrowDown className="w-6 h-6" />
        </button>

        <button
          onTouchStart={handleTouchStart('right')}
          onTouchEnd={handleTouchEnd('right')}
          onMouseDown={handleTouchStart('right')}
          onMouseUp={handleTouchEnd('right')}
          className="p-3 bg-white/10 active:bg-indigo-500 rounded-xl text-white flex items-center justify-center transition-colors"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      {/* Jump Button */}
      <div className="pointer-events-auto">
        <button
          onTouchStart={handleTouchStart('jump')}
          onTouchEnd={handleTouchEnd('jump')}
          onMouseDown={handleTouchStart('jump')}
          onMouseUp={handleTouchEnd('jump')}
          className="w-20 h-20 bg-white text-black font-mono font-bold text-xs tracking-widest uppercase rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform border border-white/40"
        >
          JUMP
        </button>
      </div>
    </div>
  );
}
