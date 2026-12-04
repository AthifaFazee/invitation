import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { Sparkles, Compass, Mail, Sun } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';
import { WeddingCountdown } from '../Countdown/WeddingCountdown';

interface WelcomeScreenProps {
  onStartJourney: () => void;
  onViewInvitation: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartJourney,
  onViewInvitation,
}) => {
  const handleStart = () => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.start();
    onStartJourney();
  };

  const handleInvite = () => {
    palaceAudio.playInteractionFeedback();
    onViewInvitation();
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-between p-3 sm:p-6 md:p-10 text-center select-none bg-gradient-to-t from-[#062c24]/85 via-transparent to-[#87c5e0]/25 pointer-events-none animate-fade-in overflow-y-auto">
      {/* Top Header Blessing */}
      <div className="pointer-events-auto flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#062c24]/80 border border-palace-gold/40 backdrop-blur-md shadow-md shrink-0">
        <Sun className="w-3.5 h-3.5 text-palace-gold shrink-0" />
        <span className="text-[10px] sm:text-xs text-palace-gold-light uppercase tracking-[0.2em] sm:tracking-[0.25em] font-semibold">
          Kingdom of Nikah • An Interactive Celebration
        </span>
        <Sparkles className="w-3.5 h-3.5 text-palace-gold shrink-0" />
      </div>

      {/* Center Cinematic Title Card (Landscape-optimized spacing) */}
      <div className="pointer-events-auto max-w-2xl my-2 bg-[#062c24]/85 backdrop-blur-md p-4 sm:p-6 md:p-10 rounded-2xl sm:rounded-3xl border border-palace-gold/40 shadow-gold-glow shrink-0">
        <p className="font-serif italic text-xs sm:text-sm md:text-base text-palace-gold-light mb-1 sm:mb-2">
          {WEDDING_CONFIG.couple.welcomeGreeting}
        </p>

        <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-palace-ivory tracking-wide mb-1 sm:mb-2 drop-shadow-md leading-tight">
          The Wedding of {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}
        </h1>

        <p className="font-display text-[10px] sm:text-xs md:text-sm text-palace-gold uppercase tracking-[0.25em] mb-2 sm:mb-4">
          {WEDDING_CONFIG.couple.tagline}
        </p>

        <p className="hidden sm:block text-xs sm:text-sm text-palace-ivory-muted max-w-lg mx-auto font-light leading-relaxed mb-3 sm:mb-4">
          Explore our sunlit royal palace grounds, uncover cherished moments, and join us in celebrating our sacred union.
        </p>

        {/* Live Marriage Countdown (December 15, 2026) */}
        <div className="mb-3 sm:mb-5">
          <WeddingCountdown variant="card" />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-3 sm:mt-0">
          <button
            onClick={handleStart}
            className="flex-1 sm:flex-initial min-w-[170px] px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs sm:text-sm md:text-base tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-palace-dark" />
            <span>Start Your Journey</span>
          </button>

          <button
            onClick={handleInvite}
            className="flex-1 sm:flex-initial min-w-[150px] px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#031c17]/80 backdrop-blur-md border border-palace-gold/40 text-palace-ivory hover:border-palace-gold hover:text-palace-gold font-display font-medium text-xs sm:text-sm tracking-wide transition-all flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-palace-gold" />
            <span>View Invitation</span>
          </button>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="pointer-events-auto text-[10px] sm:text-[11px] text-palace-ivory-muted/90 bg-[#062c24]/60 px-3 sm:px-4 py-1 rounded-full border border-palace-gold/20 backdrop-blur-sm tracking-wider shrink-0">
        Playable on Desktop & Mobile Landscape • {WEDDING_CONFIG.schedule.weddingDate}
      </div>
    </div>
  );
};
