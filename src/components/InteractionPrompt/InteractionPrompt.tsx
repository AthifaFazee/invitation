import React from 'react';
import { Sparkles } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface InteractionPromptProps {
  actionText: string;
  onTrigger: () => void;
}

export const InteractionPrompt: React.FC<InteractionPromptProps> = ({ actionText, onTrigger }) => {
  const handleClick = () => {
    palaceAudio.playInteractionFeedback();
    onTrigger();
  };

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 pointer-events-auto animate-fade-in hidden md:block">
      <button
        onClick={handleClick}
        className="group flex items-center gap-3 px-6 py-3 rounded-full bg-palace-dark/85 backdrop-blur-md border border-palace-gold text-palace-ivory shadow-gold-glow hover:bg-palace-emerald/80 transition-all active:scale-95"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-palace-gold text-palace-dark font-display font-bold text-sm shadow">
          E
        </span>
        <span className="font-display text-sm tracking-wide text-palace-ivory font-medium group-hover:text-palace-gold-light transition-colors">
          {actionText}
        </span>
        <Sparkles className="w-4 h-4 text-palace-gold animate-pulse" />
      </button>
    </div>
  );
};
