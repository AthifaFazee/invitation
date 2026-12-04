import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Heart, Sparkles, Send, Camera, Award, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';
import { WeddingCountdown } from '../Countdown/WeddingCountdown';

interface RoyalCoupleWishModalProps {
  onClose: () => void;
  onTakePortrait?: () => void;
  onOpenTrivia?: () => void;
  onTriggerFireworks?: () => void;
}

interface WishPreset {
  id: string;
  category: string;
  arabic?: string;
  text: string;
  meaning?: string;
  groomReply: string;
  brideReply: string;
}

const PRESET_WISHES: WishPreset[] = [
  {
    id: 'sunnah-dua',
    category: 'Sacred Sunnah Du’a',
    arabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    text: "Barakallahu lakuma wa baraka 'alaykuma wa jama'a baynakuma fee khayr.",
    meaning: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness and harmony.',
    groomReply:
      'Ameen, Ameen! JazakAllahu Khair for this sacred Sunnah prayer. May Allah grant you and your family abundant peace and blessings in return!',
    brideReply:
      'Ameen! Your du’a touches our hearts so deeply. Thank you for making our sacred covenant so special with your presence!',
  },
  {
    id: 'lifetime-joy',
    category: 'Heartfelt Congratulations',
    text: 'Alf Mubarak to the radiant couple! Wishing you both a lifetime filled with unconditional love, tranquility (Sakina), laughter, and boundless happiness.',
    groomReply:
      'Thank you so much! Seeing your smiling face here in the royal hall fills this day with genuine warmth and happiness.',
    brideReply:
      'Khair Mubarak! Having dear companions and well-wishers like you celebrate this milestone is the greatest gift we could ask for!',
  },
  {
    id: 'fairytale-praise',
    category: 'Palace Compliments',
    text: 'Masha’Allah, you two look breathtaking together on stage! Truly like royalty out of a fairy tale. May your union always be protected and illuminated.',
    groomReply:
      'Hahaha, thank you! The bride deserves all the credit — she looks absolutely majestic in her bridal crimson and gold embroidery!',
    brideReply:
      'You are far too kind! We are so humbled and thankful for your loving words and sweet compliments!',
  },
  {
    id: 'rose-petals',
    category: 'Celebratory Blessing',
    text: 'Showering fragrant rose petals and royal blessings over the groom and bride! Mubarak to both families!',
    groomReply:
      'Subhan’Allah, what a glorious celebration! Let the celebrations continue with our feast in the South Pavilion!',
    brideReply:
      'Mubarak to you as well! May every step of your own journey be paved with roses and radiant light!',
  },
];

export const RoyalCoupleWishModal: React.FC<RoyalCoupleWishModalProps> = ({
  onClose,
  onTakePortrait,
  onOpenTrivia,
  onTriggerFireworks,
}) => {
  const [selectedWish, setSelectedWish] = useState<WishPreset | null>(null);
  const [customWish, setCustomWish] = useState('');
  const [submittedCustom, setSubmittedCustom] = useState(false);
  const [wishesDeliveredCount, setWishesDeliveredCount] = useState(0);

  const groomName = WEDDING_CONFIG.couple.groom;
  const brideName = WEDDING_CONFIG.couple.bride;

  const handleSelectWish = (wish: WishPreset) => {
    setSelectedWish(wish);
    setWishesDeliveredCount((prev) => prev + 1);
    palaceAudio.playRandomChime();

    // Trigger joyful celebration confetti
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#e63946', '#ff4d6d', '#ffd055', '#ffffff', '#2a9d8f'],
    });
  };

  const handleSendCustomWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customWish.trim()) return;

    setSubmittedCustom(true);
    setWishesDeliveredCount((prev) => prev + 1);
    palaceAudio.playRandomChime();

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#ffd055', '#e63946', '#ffffff', '#2ec4b6'],
    });
  };

  const triggerPetalShower = () => {
    palaceAudio.playRandomChime();
    confetti({
      particleCount: 140,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#d90429', '#ef233c', '#ff758f', '#ffd055'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#041613] border-2 border-palace-gold/70 rounded-3xl shadow-gold-glow text-palace-ivory p-5 sm:p-8 my-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 border border-palace-gold/40 flex items-center justify-center text-palace-ivory hover:text-palace-gold hover:border-palace-gold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Ribbon */}
        <div className="text-center mb-6">
          <div className="flex flex-col items-center gap-1.5 mb-2.5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-palace-gold/15 border border-palace-gold/35">
              <Sparkles className="w-4 h-4 text-palace-gold" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-palace-gold">
                Royal Stage Audience
              </span>
              <Sparkles className="w-4 h-4 text-palace-gold" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-palace-emerald/60 border border-palace-gold/40 text-[10px] sm:text-[11px] font-bold text-palace-gold shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-palace-gold" />
              <span>Royal Pass Granted • All Celebration Challenges Completed!</span>
            </div>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-palace-gold drop-shadow-md">
            Wishes for the Bride & Groom
          </h2>
          <p className="text-xs sm:text-sm text-palace-ivory-muted mt-1 font-serif italic">
            "{WEDDING_CONFIG.couple.tagline}"
          </p>
          <div className="mt-3 max-w-md mx-auto">
            <WeddingCountdown variant="card" />
          </div>
        </div>

        {/* Royal Couple Stage Showcase Banner */}
        <div className="relative bg-gradient-to-r from-[#031c17] via-[#052b23] to-[#031c17] border border-palace-gold/40 rounded-2xl p-4 sm:p-5 mb-6 shadow-inner">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Groom Profile */}
            <div className="flex items-center gap-3.5 flex-1 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-[#faf7f0] border-2 border-palace-gold flex items-center justify-center text-2xl shadow-md shrink-0">
                👑
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-palace-gold/20 text-palace-gold border border-palace-gold/30">
                  The Royal Groom
                </span>
                <h3 className="font-display text-lg font-bold text-palace-ivory mt-0.5">
                  {groomName}
                </h3>
                <p className="text-[11px] text-palace-ivory-muted">
                  Ivory Raw Silk Sherwani & Ceremonial Safa
                </p>
              </div>
            </div>

            {/* Central Heart Crest */}
            <div className="flex flex-col items-center shrink-0">
              <div className="w-10 h-10 rounded-full bg-palace-gold/20 border border-palace-gold/60 flex items-center justify-center text-palace-gold">
                <Heart className="w-5 h-5 fill-palace-gold text-palace-gold animate-pulse" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-palace-gold/80 font-semibold mt-1">
                Holy Union
              </span>
            </div>

            {/* Bride Profile */}
            <div className="flex items-center gap-3.5 flex-1 text-center sm:text-right flex-row-reverse">
              <div className="w-14 h-14 rounded-2xl bg-[#8b1020] border-2 border-palace-gold flex items-center justify-center text-2xl shadow-md shrink-0">
                👰
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-palace-gold/20 text-palace-gold border border-palace-gold/30">
                  The Royal Bride
                </span>
                <h3 className="font-display text-lg font-bold text-palace-ivory mt-0.5">
                  {brideName}
                </h3>
                <p className="text-[11px] text-palace-ivory-muted">
                  Crimson & Gold Embroidered Bridal Lehenga
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Wish & Couple's Live Responses */}
        {selectedWish && (
          <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-[#041a15] border-2 border-palace-gold/60 shadow-lg animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase font-bold tracking-wider text-palace-gold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-palace-gold" />
                Wish Delivered to the Couple
              </span>
              <span className="text-[11px] text-palace-ivory-muted italic">
                {selectedWish.category}
              </span>
            </div>

            {selectedWish.arabic && (
              <p className="text-right font-serif text-lg text-palace-gold mb-1 leading-relaxed">
                {selectedWish.arabic}
              </p>
            )}
            <p className="text-xs sm:text-sm text-palace-ivory font-medium italic mb-4">
              "{selectedWish.text}"
            </p>

            <div className="space-y-3 pt-3 border-t border-palace-gold/20">
              {/* Groom's Response */}
              <div className="p-3 rounded-xl bg-black/40 border border-palace-gold/25 text-xs sm:text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">👑</span>
                  <span className="font-bold text-palace-gold">{groomName} (Groom):</span>
                </div>
                <p className="text-palace-ivory/90 pl-6 leading-relaxed">
                  "{selectedWish.groomReply}"
                </p>
              </div>

              {/* Bride's Response */}
              <div className="p-3 rounded-xl bg-black/40 border border-palace-gold/25 text-xs sm:text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">👰</span>
                  <span className="font-bold text-palace-gold">{brideName} (Bride):</span>
                </div>
                <p className="text-palace-ivory/90 pl-6 leading-relaxed">
                  "{selectedWish.brideReply}"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Custom Wish Delivered Box */}
        {submittedCustom && (
          <div className="mb-6 p-4 rounded-2xl bg-[#041a15] border-2 border-palace-gold/60 shadow-lg animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-bold text-palace-gold uppercase mb-2">
              <CheckCircle2 className="w-4 h-4 text-palace-gold" />
              Your Personal Wedding Du'a Was Delivered!
            </div>
            <p className="text-xs sm:text-sm italic text-palace-ivory bg-black/30 p-3 rounded-xl border border-palace-gold/20 mb-3">
              "{customWish}"
            </p>
            <div className="p-3 rounded-xl bg-black/40 border border-palace-gold/25 text-xs sm:text-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base">👑 👰</span>
                <span className="font-bold text-palace-gold">
                  {groomName} & {brideName}:
                </span>
              </div>
              <p className="text-palace-ivory/90 pl-6 leading-relaxed">
                "Jazakumullahu Khayran! Your beautiful words will forever be remembered in our hearts. May your life be filled with endless joy, serenity, and love!"
              </p>
            </div>
          </div>
        )}

        {/* Choose a Traditional Wedding Wish / Du'a */}
        <div className="mb-6">
          <h4 className="text-xs uppercase tracking-widest font-bold text-palace-gold mb-3 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
            Deliver a Blessing to the Couple:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRESET_WISHES.map((wish) => {
              const isCurrent = selectedWish?.id === wish.id;
              return (
                <button
                  key={wish.id}
                  onClick={() => handleSelectWish(wish)}
                  className={`text-left p-3.5 rounded-xl border transition-all text-xs sm:text-sm ${
                    isCurrent
                      ? 'bg-palace-gold/20 border-palace-gold text-palace-ivory shadow-md'
                      : 'bg-black/35 border-palace-gold/30 hover:border-palace-gold/70 text-palace-ivory/90 hover:bg-black/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold text-palace-gold text-[11px] mb-1">
                    <span>{wish.category}</span>
                    <Heart className="w-3 h-3 text-palace-gold" />
                  </div>
                  {wish.arabic && (
                    <p className="text-right font-serif text-xs text-palace-gold/90 mb-1 leading-snug">
                      {wish.arabic}
                    </p>
                  )}
                  <p className="line-clamp-2 text-palace-ivory/80 text-[11px] leading-relaxed">
                    {wish.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Wish Form */}
        <form onSubmit={handleSendCustomWish} className="mb-6">
          <label className="block text-xs uppercase tracking-widest font-bold text-palace-gold mb-2">
            Write Your Own Personal Message to the Couple:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customWish}
              onChange={(e) => setCustomWish(e.target.value)}
              placeholder="e.g. Dearest couple, congratulations on your holy Nikah! May Allah bless you always..."
              className="flex-1 bg-black/40 border border-palace-gold/40 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-palace-ivory placeholder-palace-ivory-muted/60 focus:outline-none focus:border-palace-gold"
            />
            <button
              type="submit"
              disabled={!customWish.trim()}
              className="px-4 py-2.5 bg-gradient-to-r from-palace-gold to-[#f0c85c] text-palace-dark font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110 transition-all flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <Send className="w-3.5 h-3.5" />
              Wish
            </button>
          </div>
        </form>

        {/* Fun Celebratory Mini-Games & Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-palace-gold/25">
          <button
            onClick={triggerPetalShower}
            className="px-3.5 py-2 rounded-xl bg-[#8b1020]/80 hover:bg-[#8b1020] border border-palace-gold/40 text-palace-ivory font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span>🌹</span>
            Shower Rose Petals
          </button>

          {onTriggerFireworks && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onTriggerFireworks();
              }}
              className="px-3.5 py-2 rounded-xl bg-[#ff9f1c]/20 hover:bg-[#ff9f1c]/30 border border-[#ff9f1c]/50 text-[#ffd055] font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span>🎆</span>
              Launch Fireworks!
            </button>
          )}

          {onOpenTrivia && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onOpenTrivia();
              }}
              className="px-3.5 py-2 rounded-xl bg-palace-emerald-light/40 hover:bg-palace-emerald-light/60 border border-palace-gold/50 text-palace-ivory font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span>🎮</span>
              Play Couple Quiz
            </button>
          )}

          {onTakePortrait && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onTakePortrait();
              }}
              className="px-4 py-2 rounded-xl bg-palace-gold text-palace-dark hover:bg-palace-gold-light font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-gold-glow"
            >
              <Camera className="w-4 h-4 text-palace-dark" />
              Stage Keepsake Photo
            </button>
          )}

          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onClose();
            }}
            className="px-3.5 py-2 rounded-xl bg-black/40 hover:bg-black/60 border border-palace-gold/30 text-palace-ivory-muted hover:text-palace-ivory text-xs transition-colors"
          >
            Close Audience
          </button>
        </div>
      </div>
    </div>
  );
};
