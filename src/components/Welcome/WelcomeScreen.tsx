import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { Sparkles, Compass, Mail, Sun } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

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
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-between p-6 sm:p-12 text-center select-none bg-gradient-to-t from-[#062c24]/85 via-transparent to-[#87c5e0]/25 pointer-events-none animate-fade-in">
      {/* Top Header Blessing */}
      <div className="pointer-events-auto flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#062c24]/80 border border-palace-gold/40 backdrop-blur-md shadow-md">
        <Sun className="w-3.5 h-3.5 text-palace-gold" />
        <span className="text-[11px] sm:text-xs text-palace-gold-light uppercase tracking-[0.25em] font-semibold">
          Kingdom of Nikah • An Interactive Celebration
        </span>
        <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
      </div>

      {/* Center Cinematic Title Card */}
      <div className="pointer-events-auto max-w-2xl bg-[#062c24]/80 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-palace-gold/40 shadow-gold-glow">
        <p className="font-serif italic text-sm sm:text-base text-palace-gold-light mb-2">
          {WEDDING_CONFIG.couple.welcomeGreeting}
        </p>

        <h1 className="font-serif text-3xl sm:text-6xl font-bold text-palace-ivory tracking-wide mb-2 drop-shadow-md">
          The Wedding of {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}
        </h1>

        <p className="font-display text-xs sm:text-sm text-palace-gold uppercase tracking-[0.3em] mb-4">
          {WEDDING_CONFIG.couple.tagline}
        </p>

        <p className="text-xs sm:text-sm text-palace-ivory-muted max-w-lg mx-auto font-light leading-relaxed mb-8">
          Explore our sunlit royal palace grounds, uncover cherished moments, and join us in celebrating our sacred union.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleStart}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-base tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2.5"
          >
            <Compass className="w-5 h-5 text-palace-dark" />
            <span>Start Your Journey</span>
          </button>

          <button
            onClick={handleInvite}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#031c17]/80 backdrop-blur-md border border-palace-gold/40 text-palace-ivory hover:border-palace-gold hover:text-palace-gold font-display font-medium text-sm tracking-wide transition-all flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-palace-gold" />
            <span>View Invitation</span>
          </button>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="pointer-events-auto text-[11px] text-palace-ivory-muted/90 bg-[#062c24]/60 px-4 py-1.5 rounded-full border border-palace-gold/20 backdrop-blur-sm tracking-wider">
        Playable on Desktop (WASD/Mouse) and Mobile (Virtual Joystick) • {WEDDING_CONFIG.schedule.weddingDate}
      </div>
    </div>
  );
};
