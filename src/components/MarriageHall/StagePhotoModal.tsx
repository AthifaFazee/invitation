import React, { useState, useEffect } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { CharacterGender } from '../../types';
import { X, Camera, Download, Sparkles, Award, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface StagePhotoModalProps {
  gender: CharacterGender;
  onClose: () => void;
}

export const StagePhotoModal: React.FC<StagePhotoModalProps> = ({ gender, onClose }) => {
  const [hasSnapped, setHasSnapped] = useState(false);
  const [isFlashing, setIsFlashing] = useState(true);

  useEffect(() => {
    // Camera flash simulation on mount
    const timer = setTimeout(() => {
      setIsFlashing(false);
      setHasSnapped(true);
      palaceAudio.playRandomChime();
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ffd055', '#16baa3', '#ffffff', '#edd28c'],
      });
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      {/* Camera White Flash Transition */}
      {isFlashing && (
        <div className="fixed inset-0 z-50 bg-white pointer-events-none transition-opacity duration-300 opacity-90" />
      )}

      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-6 sm:p-8 shadow-gold-glow text-center my-6">
        {/* Close button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
          <Camera className="w-4 h-4 text-palace-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">
            Stage Keepsake Photo
          </span>
          <Sparkles className="w-4 h-4 text-palace-gold" />
        </div>

        <h3 className="font-display text-2xl font-bold text-palace-ivory mb-1">
          Royal Wedding Stage Portrait
        </h3>
        <p className="text-xs text-palace-ivory-muted mb-5">
          Commemorative portrait captured on the Bride & Groom's dais.
        </p>

        {/* Polaroid Commemorative Frame */}
        <div className="relative p-4 pb-6 bg-[#fcfaf5] rounded-2xl shadow-2xl border-4 border-[#edd490] text-palace-dark max-w-xs mx-auto mb-6 transform rotate-[-1deg] hover:rotate-0 transition-transform">
          {/* Portrait Graphic Canvas */}
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-b from-[#0a4d3f] to-[#04261e] border border-palace-gold/40 flex flex-col items-center justify-center p-4 text-center">
            {/* Stage Backdrop Mini Illustration */}
            <div className="w-20 h-20 rounded-full border-2 border-palace-gold/50 flex items-center justify-center bg-black/20 mb-2 shadow-inner">
              <Award className="w-10 h-10 text-palace-gold animate-pulse" />
            </div>

            <div className="text-xs font-display font-bold text-palace-ivory uppercase tracking-wider">
              {gender === 'female' ? 'Honoured Guest (Lady in Emerald)' : 'Honoured Guest (Gentleman in Ivory)'}
            </div>
            <div className="text-[10px] text-palace-gold-light mt-0.5">
              At The Royal Wedding Stage
            </div>
          </div>

          {/* Gold Embossed Seal & Caption */}
          <div className="mt-3 text-center">
            <div className="font-serif italic font-bold text-sm text-[#062c24]">
              {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}
            </div>
            <div className="font-display text-[9px] uppercase tracking-widest text-[#a37b31] mt-0.5">
              {WEDDING_CONFIG.schedule.weddingDate} • {WEDDING_CONFIG.venue.name}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              alert("Commemorative Keepsake Snapshot saved to your session gallery!");
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Save Keepsake Snapshot</span>
          </button>

          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onClose();
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-full bg-transparent border border-palace-gold/40 text-palace-ivory hover:border-palace-gold text-xs font-semibold transition-all"
          >
            Step Down from Stage
          </button>
        </div>
      </div>
    </div>
  );
};
