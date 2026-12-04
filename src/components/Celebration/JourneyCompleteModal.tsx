import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Sparkles, Award, Heart, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface JourneyCompleteModalProps {
  onClose: () => void;
  onOpenInvitation: () => void;
}

export const JourneyCompleteModal: React.FC<JourneyCompleteModalProps> = ({
  onClose,
  onOpenInvitation,
}) => {
  React.useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#dfb15b', '#edd28c', '#168b75', '#ffffff'],
    });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg my-auto bg-gradient-to-b from-[#062c24] via-[#07241e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-5 sm:p-10 shadow-gold-glow text-center">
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

        <div className="w-16 h-16 rounded-full bg-palace-emerald border-2 border-palace-gold text-palace-gold flex items-center justify-center mx-auto mb-4 shadow-gold-glow">
          <Award className="w-9 h-9" />
        </div>

        <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">
            Quest Triumph
          </span>
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold text-palace-ivory mb-2">
          Royal Journey Complete!
        </h2>

        <p className="font-serif italic text-sm text-palace-gold-light mb-4">
          "May Allah bless this union and shower them with unending barakah and love."
        </p>

        <p className="text-xs sm:text-sm text-palace-ivory-muted max-w-md mx-auto mb-6 font-light leading-relaxed">
          You have traversed every corner of the palace, witnessed {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}'s chronicles, and discovered their holy celebration details.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onOpenInvitation();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>View Full Invitation</span>
          </button>

          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-transparent border border-palace-gold/40 text-palace-ivory hover:border-palace-gold text-xs font-semibold transition-all"
          >
            Keep Wandering
          </button>
        </div>
      </div>
    </div>
  );
};
