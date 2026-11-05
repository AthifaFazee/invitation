import React, { useState } from 'react';
import { CharacterGender } from '../../types';
import { Sparkles, Check, User, ArrowRight } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface CharacterSelectModalProps {
  onSelect: (gender: CharacterGender) => void;
}

export const CharacterSelectModal: React.FC<CharacterSelectModalProps> = ({ onSelect }) => {
  const [selected, setSelected] = useState<CharacterGender>('male');

  const handleConfirm = () => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.start();
    onSelect(selected);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] to-[#031311] border-2 border-palace-gold/40 rounded-3xl p-6 sm:p-10 shadow-gold-glow text-center">
        {/* Subtle Islamic Arch Header Ornament */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-palace-gold animate-pulse" />
          <span className="text-xs tracking-[0.25em] text-palace-gold uppercase font-semibold">
            Choose Your Royal Attire
          </span>
          <Sparkles className="w-5 h-5 text-palace-gold animate-pulse" />
        </div>

        <h2 className="font-display text-2xl sm:text-4xl text-palace-ivory font-bold mb-3 tracking-wide">
          Select Your Guest Avatar
        </h2>
        <p className="text-sm sm:text-base text-palace-ivory-muted max-w-md mx-auto mb-8 font-light">
          Step into the palace as an honoured guest. Select your modest, elegant celebratory attire to explore the royal grounds.
        </p>

        {/* Character Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-left">
          {/* Male Avatar Option */}
          <div
            onClick={() => setSelected('male')}
            className={`cursor-pointer relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:-translate-y-1 ${
              selected === 'male'
                ? 'bg-palace-emerald/60 border-palace-gold shadow-gold-glow'
                : 'bg-black/30 border-emerald-900/60 hover:border-palace-gold/50'
            }`}
          >
            {selected === 'male' && (
              <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-palace-gold text-palace-dark flex items-center justify-center font-bold">
                <Check className="w-4 h-4" />
              </div>
            )}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#fcfbf7] to-[#dfb15b] flex items-center justify-center text-palace-dark mb-4 shadow-md">
              <User className="w-8 h-8" />
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-palace-ivory mb-1">
              Ivory & Gold Sherwani
            </h3>
            <p className="text-xs text-palace-gold mb-2 font-medium">Gentleman's Traditional Attire</p>
            <p className="text-xs sm:text-sm text-palace-ivory-muted leading-relaxed">
              An elegant ivory bespoke sherwani adorned with handcrafted gold embroidery, matching sash, and royal headwear.
            </p>
          </div>

          {/* Female Avatar Option */}
          <div
            onClick={() => setSelected('female')}
            className={`cursor-pointer relative p-6 rounded-2xl border-2 transition-all duration-300 transform hover:-translate-y-1 ${
              selected === 'female'
                ? 'bg-palace-emerald/60 border-palace-gold shadow-gold-glow'
                : 'bg-black/30 border-emerald-900/60 hover:border-palace-gold/50'
            }`}
          >
            {selected === 'female' && (
              <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-palace-gold text-palace-dark flex items-center justify-center font-bold">
                <Check className="w-4 h-4" />
              </div>
            )}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0e4a3e] to-[#dfb15b] flex items-center justify-center text-palace-gold mb-4 shadow-md">
              <User className="w-8 h-8" />
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-palace-ivory mb-1">
              Emerald & Gold Abaya
            </h3>
            <p className="text-xs text-palace-gold mb-2 font-medium">Lady's Traditional Attire</p>
            <p className="text-xs sm:text-sm text-palace-ivory-muted leading-relaxed">
              A modest deep emerald silk abaya paired with an exquisite matching hijab and delicate champagne gold filigree trims.
            </p>
          </div>
        </div>

        {/* Enter Button */}
        <button
          onClick={handleConfirm}
          className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-base sm:text-lg tracking-wider hover:brightness-110 active:scale-95 shadow-gold-glow transition-all"
        >
          <span>Enter The Palace</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
