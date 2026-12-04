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
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-between safe-area-inset py-2.5 [@media(min-height:560px)]:py-6 md:py-10 text-center select-none bg-gradient-to-t from-[#062c24]/85 via-transparent to-[#87c5e0]/25 pointer-events-none animate-fade-in overflow-y-auto">
      {/* Top Header Blessing */}
      <div className="pointer-events-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#062c24]/80 border border-palace-gold/40 backdrop-blur-md shadow-md shrink-0">
        <Sun className="w-3 h-3 [@media(min-height:560px)]:w-3.5 [@media(min-height:560px)]:h-3.5 text-palace-gold shrink-0" />
        <span className="text-[9px] [@media(min-height:560px)]:text-xs text-palace-gold-light uppercase tracking-[0.16em] [@media(min-height:560px)]:tracking-[0.22em] font-semibold">
          Kingdom of Nikah • Interactive Celebration
        </span>
        <Sparkles className="w-3 h-3 [@media(min-height:560px)]:w-3.5 [@media(min-height:560px)]:h-3.5 text-palace-gold shrink-0" />
      </div>

      {/* Center Cinematic Title Card (Fits comfortably on 360px+ landscape phones) */}
      <div className="pointer-events-auto w-full max-w-xl [@media(min-height:600px)]:max-w-2xl my-1.5 bg-[#062c24]/88 backdrop-blur-md p-3.5 [@media(min-height:540px)]:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-palace-gold/45 shadow-gold-glow shrink-0">
        <p className="hidden [@media(min-height:460px)]:block font-serif italic text-[11px] [@media(min-height:560px)]:text-sm text-palace-gold-light mb-1">
          {WEDDING_CONFIG.couple.welcomeGreeting}
        </p>

        <h1 className="font-serif text-xl sm:text-2xl [@media(min-height:540px)]:text-4xl font-bold text-palace-ivory tracking-wide mb-0.5 [@media(min-height:540px)]:mb-1.5 drop-shadow-md leading-tight">
          The Wedding of {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
        </h1>

        <p className="font-display text-[9px] [@media(min-height:540px)]:text-xs text-palace-gold uppercase tracking-[0.2em] mb-2 [@media(min-height:540px)]:mb-3">
          {WEDDING_CONFIG.couple.tagline}
        </p>

        <p className="hidden [@media(min-height:620px)]:block text-xs sm:text-sm text-palace-ivory-muted max-w-lg mx-auto font-light leading-relaxed mb-3">
          Explore our sunlit royal palace grounds, uncover cherished moments, and join us in celebrating our sacred union.
        </p>

        {/* Live Marriage Countdown (December 13, 2026 • 3:00 PM) */}
        <div className="mb-2.5 [@media(min-height:540px)]:mb-4">
          <WeddingCountdown variant="card" />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-row items-center justify-center gap-2 sm:gap-3.5">
          <button
            onClick={handleStart}
            className="flex-1 sm:flex-initial min-w-[140px] sm:min-w-[180px] px-4 sm:px-7 py-2 [@media(min-height:540px)]:py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs [@media(min-height:540px)]:text-sm tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
          >
            <Compass className="w-4 h-4 text-palace-dark shrink-0" />
            <span>Start Journey</span>
          </button>

          <button
            onClick={handleInvite}
            className="flex-1 sm:flex-initial min-w-[130px] sm:min-w-[160px] px-4 sm:px-6 py-2 [@media(min-height:540px)]:py-3 rounded-full bg-[#031c17]/80 backdrop-blur-md border border-palace-gold/40 text-palace-ivory hover:border-palace-gold hover:text-palace-gold font-display font-medium text-xs [@media(min-height:540px)]:text-sm tracking-wide transition-all flex items-center justify-center gap-1.5"
          >
            <Mail className="w-4 h-4 text-palace-gold shrink-0" />
            <span>View Invitation</span>
          </button>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="hidden [@media(min-height:420px)]:block pointer-events-auto text-[10px] text-palace-ivory-muted/90 bg-[#062c24]/65 px-3 py-0.5 rounded-full border border-palace-gold/20 backdrop-blur-sm tracking-wider shrink-0">
        {WEDDING_CONFIG.schedule.weddingDate} at {WEDDING_CONFIG.schedule.nikahTime} • {WEDDING_CONFIG.venue.name}, Vadakarai, Tenkasi
      </div>
    </div>
  );
};
