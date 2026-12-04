import React from 'react';
import { StoryCard } from '../../types';
import { X, Sparkles, BookOpen, ChevronRight, ChevronLeft, Heart } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface StoryModalProps {
  story: StoryCard;
  allStories: StoryCard[];
  onClose: () => void;
  onSelectStory: (story: StoryCard) => void;
}

const ChapterIllustration: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    return (
      <svg viewBox="0 0 240 90" className="w-44 h-16 mx-auto drop-shadow-[0_0_12px_rgba(255,208,85,0.35)]">
        <defs>
          <radialGradient id="ch1Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7cc" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffd055" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="120" cy="45" r="38" fill="url(#ch1Glow)" />
        <path d="M75 78 L75 40 Q120 8 165 40 L165 78" fill="none" stroke="#ffd055" strokeWidth="2" />
        <circle cx="105" cy="38" r="10" fill="#ffe599" />
        <circle cx="110" cy="35" r="8.5" fill="#062c24" />
        <line x1="142" y1="22" x2="142" y2="38" stroke="#ffd055" strokeWidth="1.5" />
        <polygon points="142,36 149,44 146,55 138,55 135,44" fill="#ffd768" />
        <circle cx="52" cy="30" r="1.8" fill="#fff7cc" />
        <circle cx="188" cy="28" r="2" fill="#ffd055" />
        <line x1="40" y1="78" x2="200" y2="78" stroke="#ffd055" strokeWidth="1.2" opacity="0.6" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 240 90" className="w-44 h-16 mx-auto drop-shadow-[0_0_12px_rgba(255,208,85,0.35)]">
        <path d="M35 65 Q120 30 205 65" fill="none" stroke="#ffd055" strokeWidth="1.4" strokeDasharray="4,4" opacity="0.7" />
        <circle cx="106" cy="44" r="18" fill="none" stroke="#ffd055" strokeWidth="2.5" />
        <circle cx="134" cy="44" r="18" fill="none" stroke="#ffe184" strokeWidth="2.5" />
        <circle cx="72" cy="48" r="4" fill="#ff758f" />
        <circle cx="168" cy="48" r="4" fill="#ff758f" />
        <circle cx="120" cy="20" r="2.5" fill="#fff7cc" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 240 90" className="w-44 h-16 mx-auto drop-shadow-[0_0_12px_rgba(255,117,143,0.35)]">
        <circle cx="120" cy="44" r="28" fill="none" stroke="#ffd055" strokeWidth="1.8" />
        <circle cx="120" cy="44" r="23" fill="none" stroke="#ffd055" strokeWidth="1" strokeDasharray="3,3" />
        <path
          d="M111 52 C98 41 98 29 107 26 C113 24 118 29 120 34 C122 29 127 24 133 26 C142 29 142 41 129 52 L120 60 Z"
          fill="#ff758f"
          stroke="#ffd055"
          strokeWidth="1.5"
        />
        <circle cx="76" cy="44" r="3" fill="#ffd055" />
        <circle cx="164" cy="44" r="3" fill="#ffd055" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 90" className="w-44 h-16 mx-auto drop-shadow-[0_0_12px_rgba(255,208,85,0.4)]">
      <circle cx="120" cy="48" r="22" fill="#ffd768" opacity="0.28" />
      <circle cx="120" cy="48" r="12" fill="#fff7cc" />
      <path d="M84 78 L84 42 Q102 22 120 42 Q138 22 156 42 L156 78" fill="none" stroke="#ffd055" strokeWidth="2.2" />
      <line x1="60" y1="78" x2="180" y2="78" stroke="#ffd055" strokeWidth="1.5" />
      <circle cx="66" cy="30" r="2" fill="#ffd055" />
      <circle cx="174" cy="30" r="2" fill="#ffd055" />
    </svg>
  );
};

export const StoryModal: React.FC<StoryModalProps> = ({
  story,
  allStories,
  onClose,
  onSelectStory,
}) => {
  const currentIndex = allStories.findIndex((s) => s.id === story.id);
  const prevStory = currentIndex > 0 ? allStories[currentIndex - 1] : null;
  const nextStory = currentIndex < allStories.length - 1 ? allStories[currentIndex + 1] : null;

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl my-auto bg-gradient-to-b from-[#062c24] via-[#073127] to-[#031311] border-2 border-palace-gold/65 rounded-3xl p-5 sm:p-8 shadow-gold-glow text-center overflow-hidden">
        {/* Subtle Gold Arabesque Dot Pattern */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[radial-gradient(#ffd055_1.2px,transparent_1.2px)] [background-size:20px_20px]" />

        {/* Inner Double Filigree Frame */}
        <div className="absolute inset-2.5 sm:inset-3 rounded-2xl border border-palace-gold/30 pointer-events-none" />

        {/* Corner Medallions */}
        {['top-4 left-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, idx) => (
          <div
            key={`corner-${idx}`}
            className={`absolute ${pos} w-4 h-4 rounded-full border border-palace-gold/50 flex items-center justify-center pointer-events-none opacity-80`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-palace-gold" />
          </div>
        ))}

        {/* Close button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/50 border border-palace-gold/40 flex items-center justify-center text-palace-ivory hover:text-palace-gold hover:border-palace-gold transition-colors"
          aria-label="Close Memory"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Chapter Header (padded clear of close button) */}
        <div className="relative z-10 px-10 mb-2">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-palace-gold/15 border border-palace-gold/35 text-palace-gold">
            <BookOpen className="w-3.5 h-3.5 text-palace-gold shrink-0" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.18em] font-semibold">
              {story.chapter} • Moonlight Chronicles
            </span>
          </div>
        </div>

        {/* Custom Chapter Illustration */}
        <div className="relative z-10 my-2">
          <ChapterIllustration index={Math.max(0, currentIndex)} />
        </div>

        <h3 className="relative z-10 font-serif text-2xl sm:text-3xl font-bold text-palace-ivory mb-1 drop-shadow-sm">
          {story.title}
        </h3>
        <p className="relative z-10 font-display text-[11px] sm:text-xs text-palace-gold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3 h-3 text-palace-gold" />
          <span>{story.datePlaceholder}</span>
          <Sparkles className="w-3 h-3 text-palace-gold" />
        </p>

        {/* Ornate Story Memory Box */}
        <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#041d17]/95 to-[#02120f]/95 border border-palace-gold/40 shadow-inner mb-5">
          <div className="flex justify-center mb-2">
            <Heart className="w-4 h-4 text-[#ff758f] fill-[#ff758f]/35" />
          </div>
          <p className="text-sm sm:text-base text-palace-ivory/95 leading-relaxed font-serif italic">
            "{story.description}"
          </p>
        </div>

        {/* Clickable Chapter Selector Dots */}
        <div className="relative z-10 flex items-center justify-center gap-2 mb-4">
          {allStories.map((s, idx) => {
            const isActive = s.id === story.id;
            return (
              <button
                key={s.id}
                onClick={() => {
                  palaceAudio.playInteractionFeedback();
                  onSelectStory(s);
                }}
                className={`h-2 rounded-full transition-all ${
                  isActive
                    ? 'w-7 bg-palace-gold shadow-[0_0_8px_rgba(255,208,85,0.8)]'
                    : 'w-2 bg-palace-gold/30 hover:bg-palace-gold/60'
                }`}
                title={`${s.chapter}: ${s.title}`}
                aria-label={`Go to ${s.title}`}
              />
            );
          })}
        </div>

        {/* Story Navigation */}
        <div className="relative z-10 flex items-center justify-between border-t border-palace-gold/25 pt-3.5 gap-2">
          {prevStory ? (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onSelectStory(prevStory);
              }}
              className="flex items-center gap-1 text-xs font-medium text-palace-gold hover:text-palace-ivory transition-colors text-left"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[120px] sm:max-w-none">{prevStory.title}</span>
            </button>
          ) : (
            <div />
          )}

          <span className="text-[11px] text-palace-ivory-muted font-mono shrink-0">
            {currentIndex + 1} of {allStories.length}
          </span>

          {nextStory ? (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onSelectStory(nextStory);
              }}
              className="flex items-center gap-1 text-xs font-medium text-palace-gold hover:text-palace-ivory transition-colors text-right"
            >
              <span className="truncate max-w-[120px] sm:max-w-none">{nextStory.title}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};
