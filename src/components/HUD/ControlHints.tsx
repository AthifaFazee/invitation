import React, { useState } from 'react';
import { X } from 'lucide-react';

export const ControlHints: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="hidden lg:flex items-center gap-3 bg-palace-dark/70 backdrop-blur-md border border-palace-gold/25 rounded-2xl py-2 px-3.5 text-xs text-palace-ivory-muted shadow group">
      <div className="flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/30 text-palace-gold font-mono font-bold text-[10px]">
          WASD
        </span>
        <span>Move</span>
      </div>
      <div className="w-1 h-1 rounded-full bg-palace-gold/30" />
      <div className="flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/30 text-palace-gold font-mono font-bold text-[10px]">
          Mouse Drag
        </span>
        <span>Look</span>
      </div>
      <div className="w-1 h-1 rounded-full bg-palace-gold/30" />
      <div className="flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/30 text-palace-gold font-mono font-bold text-[10px]">
          E
        </span>
        <span>Interact</span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="opacity-50 hover:opacity-100 transition-opacity ml-1 p-0.5 text-palace-ivory-muted hover:text-palace-gold"
        title="Hide controls"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
