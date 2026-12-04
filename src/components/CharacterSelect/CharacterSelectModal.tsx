import React, { useState } from 'react';
import { CharacterGender, WeddingTeam } from '../../types';
import { Sparkles, Check, User, ArrowRight } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface CharacterSelectModalProps {
  onSelect: (gender: CharacterGender, team: WeddingTeam) => void;
}

export const CharacterSelectModal: React.FC<CharacterSelectModalProps> = ({ onSelect }) => {
  const [selected, setSelected] = useState<CharacterGender>('male');
  const [team, setTeam] = useState<WeddingTeam>('bride');

  const handleConfirm = () => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.start();
    onSelect(selected, team);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] to-[#031311] border-2 border-palace-gold/40 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-gold-glow text-center my-auto">
        {/* Subtle Header Ornament */}
        <div className="flex items-center justify-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-palace-gold animate-pulse" />
          <span className="text-[10px] sm:text-xs tracking-[0.22em] text-palace-gold uppercase font-semibold">
            Royal Attire &amp; Squad Allegiance
          </span>
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-palace-gold animate-pulse" />
        </div>

        <h2 className="font-display text-lg sm:text-3xl text-palace-ivory font-bold mb-1 tracking-wide">
          Customize Your Guest Arrival
        </h2>
        <p className="hidden sm:block text-xs sm:text-sm text-palace-ivory-muted max-w-md mx-auto mb-4 font-light">
          Pick your modest royal attire and choose which celebration squad you are cheering for!
        </p>

        {/* Character Options Grid (2 columns in landscape) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 my-2.5 sm:mb-4 text-left">
          {/* Male Avatar Option */}
          <div
            onClick={() => setSelected('male')}
            className={`cursor-pointer relative p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${
              selected === 'male'
                ? 'bg-palace-emerald/60 border-palace-gold shadow-gold-glow'
                : 'bg-black/30 border-emerald-900/60 hover:border-palace-gold/50'
            }`}
          >
            {selected === 'male' && (
              <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-palace-gold text-palace-dark flex items-center justify-center font-bold">
                <Check className="w-3.5 h-3.5" />
              </div>
            )}
            <div className="flex items-center gap-2.5 sm:block">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#fcfbf7] to-[#dfb15b] flex items-center justify-center text-palace-dark sm:mb-2 shadow-md shrink-0">
                <User className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="font-display text-xs sm:text-base font-bold text-palace-ivory leading-tight">
                  Ivory &amp; Gold Sherwani
                </h3>
                <p className="text-[10px] sm:text-xs text-palace-gold font-medium">
                  Gentleman's Attire
                </p>
              </div>
            </div>
            <p className="hidden md:block text-[11px] text-palace-ivory-muted mt-1.5 leading-relaxed">
              Handcrafted gold embroidery paired with ceremonial headwear and silk waistband.
            </p>
          </div>

          {/* Female Avatar Option */}
          <div
            onClick={() => setSelected('female')}
            className={`cursor-pointer relative p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${
              selected === 'female'
                ? 'bg-palace-emerald/60 border-palace-gold shadow-gold-glow'
                : 'bg-black/30 border-emerald-900/60 hover:border-palace-gold/50'
            }`}
          >
            {selected === 'female' && (
              <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-palace-gold text-palace-dark flex items-center justify-center font-bold">
                <Check className="w-3.5 h-3.5" />
              </div>
            )}
            <div className="flex items-center gap-2.5 sm:block">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#0e4a3e] to-[#dfb15b] flex items-center justify-center text-palace-gold sm:mb-2 shadow-md shrink-0">
                <User className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="font-display text-xs sm:text-base font-bold text-palace-ivory leading-tight">
                  Emerald &amp; Gold Abaya
                </h3>
                <p className="text-[10px] sm:text-xs text-palace-gold font-medium">
                  Lady's Attire
                </p>
              </div>
            </div>
            <p className="hidden md:block text-[11px] text-palace-ivory-muted mt-1.5 leading-relaxed">
              Deep emerald silk abaya paired with matching hijab and champagne gold trims.
            </p>
          </div>
        </div>

        {/* Team Pledge Bar: Team Bride vs Team Groom */}
        <div className="mb-4 text-left">
          <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-palace-gold font-semibold text-center mb-1.5">
            Pledge Your Squad For Friendly Palace Rivalry
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => setTeam('bride')}
              className={`flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border-2 transition-all text-left ${
                team === 'bride'
                  ? 'bg-pink-950/60 border-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.3)]'
                  : 'bg-black/30 border-emerald-900/50 hover:border-pink-400/50'
              }`}
            >
              <span className="text-xl sm:text-2xl shrink-0">🌸</span>
              <div className="min-w-0">
                <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                  Team Bride
                </div>
                <div className="text-[10px] text-pink-300 truncate">
                  Ladkiwale • Hide &amp; Ransom Jootis!
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTeam('groom')}
              className={`flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border-2 transition-all text-left ${
                team === 'groom'
                  ? 'bg-amber-950/60 border-palace-gold shadow-gold-glow'
                  : 'bg-black/30 border-emerald-900/50 hover:border-palace-gold/50'
              }`}
            >
              <span className="text-xl sm:text-2xl shrink-0">👑</span>
              <div className="min-w-0">
                <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                  Team Groom
                </div>
                <div className="text-[10px] text-palace-gold truncate">
                  Ladkewale • Rescue &amp; Guard Jootis!
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Enter Button */}
        <button
          onClick={handleConfirm}
          className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 sm:px-10 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-sm sm:text-base tracking-wider hover:brightness-110 active:scale-95 shadow-gold-glow transition-all"
        >
          <span>Enter The Palace</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
};
