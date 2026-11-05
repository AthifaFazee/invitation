import React from 'react';
import { StoryCard } from '../../types';
import { X, Sparkles, BookOpen, ChevronRight, ChevronLeft } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface StoryModalProps {
  story: StoryCard;
  allStories: StoryCard[];
  onClose: () => void;
  onSelectStory: (story: StoryCard) => void;
}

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#062c24] via-[#07241e] to-[#031311] border-2 border-palace-gold/50 rounded-3xl p-6 sm:p-8 shadow-gold-glow text-center">
        {/* Close button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Chapter Header */}
        <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
          <BookOpen className="w-4 h-4 text-palace-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">
            {story.chapter} • Moonlight Garden Chronicles
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-palace-ivory mb-1">
          {story.title}
        </h3>
        <p className="font-display text-xs text-palace-gold uppercase tracking-wider mb-6">
          {story.datePlaceholder}
        </p>

        {/* Story Text Box with subtle ornamental border */}
        <div className="p-6 rounded-2xl bg-black/35 border border-palace-gold/30 text-sm sm:text-base text-palace-ivory leading-relaxed font-serif italic mb-6">
          "{story.description}"
        </div>

        {/* Story Navigation */}
        <div className="flex items-center justify-between border-t border-palace-gold/20 pt-4">
          {prevStory ? (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onSelectStory(prevStory);
              }}
              className="flex items-center gap-1.5 text-xs text-palace-gold hover:text-palace-ivory transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{prevStory.title}</span>
            </button>
          ) : (
            <div />
          )}

          <span className="text-[11px] text-palace-ivory-muted font-mono">
            {currentIndex + 1} of {allStories.length}
          </span>

          {nextStory ? (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onSelectStory(nextStory);
              }}
              className="flex items-center gap-1.5 text-xs text-palace-gold hover:text-palace-ivory transition-colors"
            >
              <span>{nextStory.title}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};
