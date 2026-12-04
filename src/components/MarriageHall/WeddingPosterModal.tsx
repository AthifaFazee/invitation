import React from 'react';
import { X, Sparkles, Heart, Flower2, Camera } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/wedding';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';
import { WeddingCountdown } from '../Countdown/WeddingCountdown';
import { VenueMapCard } from '../VenueMap/VenueMapCard';

interface WeddingPosterModalProps {
  onClose: () => void;
  onOpenDua?: () => void;
  onOpenPhoto?: () => void;
}

export const WeddingPosterModal: React.FC<WeddingPosterModalProps> = ({
  onClose,
  onOpenDua,
  onOpenPhoto,
}) => {
  const groomName = WEDDING_CONFIG.couple.groom || 'Groom';
  const brideName = WEDDING_CONFIG.couple.bride || 'Bride';

  const handleCelebrate = () => {
    palaceAudio.playRandomChime();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ffd055', '#e63946', '#ffffff', '#2a9d8f'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl my-auto bg-gradient-to-b from-[#fdfbf7] via-[#faf5ea] to-[#f2e8d5] rounded-3xl border-[3px] border-amber-400/90 shadow-[0_25px_70px_-15px_rgba(255,208,85,0.38)] p-5 sm:p-9 text-emerald-950 overflow-hidden">
        {/* Subtle Moroccan arabesque background watermark */}
        <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:22px_22px] opacity-15 pointer-events-none" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-300/15 rounded-full blur-3xl pointer-events-none" />

        {/* Ornate Gold Inner Filigree Frame & Corner Accents */}
        <div className="absolute inset-3 rounded-2xl border-2 border-emerald-900/15 pointer-events-none" />
        <div className="absolute inset-4 rounded-xl border border-amber-500/35 pointer-events-none" />
        <span className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-amber-600/70 rounded-tl-lg pointer-events-none" />
        <span className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-amber-600/70 rounded-tr-lg pointer-events-none" />
        <span className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-amber-600/70 rounded-bl-lg pointer-events-none" />
        <span className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-amber-600/70 rounded-br-lg pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-emerald-950/10 hover:bg-emerald-950/20 text-emerald-900 transition-colors z-20"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Islamic Bismillah Calligraphy */}
        <div className="text-center mb-3 sm:mb-4 relative z-10">
          <p className="font-serif text-2xl sm:text-3xl text-amber-700 tracking-wider font-semibold font-arabic">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-emerald-800/90 font-semibold mt-1">
            In the Name of Allah, Most Gracious, Most Merciful
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-amber-500/80" />
            <Flower2 className="w-4 h-4 text-amber-600" />
            <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-amber-500/80" />
          </div>
        </div>

        {/* Welcome Subtitle */}
        <div className="text-center mb-4 sm:mb-5 relative z-10">
          <p className="font-serif italic text-sm sm:text-lg text-emerald-900/85">
            Welcome to the Royal Wedding Celebration of
          </p>
        </div>

        {/* Central Illustrated Royal Couple Portrait Cameo */}
        <div className="relative mx-auto flex flex-col items-center mb-5 z-10">
          <div className="relative flex items-center justify-center">
            {/* Soft Royal Gold Halo */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-amber-400/25 via-amber-200/30 to-emerald-700/15 blur-xl pointer-events-none" />

            {/* Outer Antique Gold Bezel */}
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full p-[5px] bg-gradient-to-br from-amber-200 via-amber-500 to-amber-700 shadow-[0_18px_40px_-12px_rgba(6,44,36,0.55)]">
              {/* Inner Emerald Matting */}
              <div className="w-full h-full rounded-full p-[3px] bg-[#062c24]">
                {/* Crisp Inner Gold Hairline & Portrait Image */}
                <div className="w-full h-full rounded-full overflow-hidden ring-1 ring-amber-300/60 bg-[#062c24]">
                  <img
                    src="./royal-couple-portrait.jpg"
                    alt={`${groomName} and ${brideName} royal wedding illustration`}
                    className="w-full h-full object-cover object-top scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Nikah Emblem Ribbon */}
          <div className="-mt-3.5 relative z-10 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-950 via-[#08382c] to-emerald-950 border border-amber-400/80 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
            <span className="text-[10px] sm:text-[11px] font-serif uppercase tracking-[0.24em] text-amber-200 font-semibold">
              Nikah • {WEDDING_CONFIG.schedule.weddingDate}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
          </div>
        </div>

        {/* Calligraphic Couple Names */}
        <div className="text-center mb-4 relative z-10">
          <h1 className="text-2xl sm:text-4xl md:text-[2.65rem] leading-tight font-serif text-emerald-950 font-bold tracking-tight">
            {groomName}{' '}
            <span className="font-serif italic text-amber-600 font-normal mx-1 sm:mx-1.5">&amp;</span>{' '}
            {brideName}
          </h1>
          <p className="text-xs sm:text-sm tracking-[0.12em] text-amber-800 font-semibold mt-1.5 font-arabic">
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
        </div>

        {/* Quranic Verse Plaque */}
        <div className="my-4 sm:my-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-amber-50/90 to-[#f7eedc]/90 border border-amber-400/50 shadow-inner text-center relative z-10">
          <p className="font-serif italic text-sm sm:text-base text-emerald-900 leading-relaxed">
            &ldquo;And We created you in pairs.&rdquo;
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-800 font-semibold mt-1">
            — Surah An-Naba (78:8) —
          </p>
          <div className="mt-3 pt-3 border-t border-amber-300/60 text-xs text-emerald-900/80 leading-relaxed">
            May Allah bless this union with boundless tranquility (Sakinah), deep love (Mawaddah), and unending mercy (Rahmah).
          </div>
        </div>

        {/* Ceremony & Sanctuary Details Badge */}
        <div className="text-center mb-4 text-xs text-emerald-900/80 space-y-2.5 relative z-10">
          <p className="font-semibold text-emerald-950 uppercase tracking-[0.16em] text-[11px]">
            {WEDDING_CONFIG.venue.name} • {WEDDING_CONFIG.venue.address}
          </p>
          <p className="text-xs font-serif font-semibold text-amber-800">
            {WEDDING_CONFIG.schedule.weddingDate} • Nikah at {WEDDING_CONFIG.schedule.nikahTime}
          </p>
          <WeddingCountdown variant="light" />
          <VenueMapCard variant="light" compact />
        </div>

        {/* Interactive Action Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 relative z-10">
          <button
            onClick={handleCelebrate}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-emerald-950 font-semibold shadow-lg shadow-amber-500/20 transition-all"
          >
            <Sparkles className="w-5 h-5" />
            <span>Shower Rose Petals &amp; Confetti</span>
          </button>

          {onOpenDua && (
            <button
              onClick={() => {
                onClose();
                onOpenDua();
              }}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-200 font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Heart className="w-4 h-4 text-amber-400" />
              <span>Offer Du&apos;a</span>
            </button>
          )}

          {onOpenPhoto && (
            <button
              onClick={() => {
                onClose();
                onOpenPhoto();
              }}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-emerald-900/10 hover:bg-emerald-900/20 text-emerald-900 font-medium border border-emerald-900/20 transition-colors flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4 text-emerald-800" />
              <span>Photo</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
