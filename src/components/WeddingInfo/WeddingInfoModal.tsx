import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Calendar, Clock, MapPin, Sparkles, Navigation, Heart, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';
import { WeddingCountdown } from '../Countdown/WeddingCountdown';
import { VenueMapCard } from '../VenueMap/VenueMapCard';

interface WeddingInfoModalProps {
  onClose: () => void;
}

export const WeddingInfoModal: React.FC<WeddingInfoModalProps> = ({ onClose }) => {
  const [posterTheme, setPosterTheme] = useState<'champagne' | 'emerald'>('champagne');

  const groomName = WEDDING_CONFIG.couple.groom;
  const brideName = WEDDING_CONFIG.couple.bride;

  const handleShowerBlessings = () => {
    palaceAudio.playRandomChime();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ffd055', '#e63946', '#ffffff', '#2a9d8f', '#edd28c'],
    });
  };

  const isChampagne = posterTheme === 'champagne';

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      {/* Outer Poster Shadow & Wrapper */}
      <div className="relative w-full max-w-xl my-auto py-2">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute -top-1 -right-1 z-30 w-10 h-10 rounded-full bg-black/70 border-2 border-palace-gold text-palace-ivory hover:text-palace-gold hover:scale-105 transition-all flex items-center justify-center shadow-lg"
          aria-label="Close Poster"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Theme Quick Toggle (Champagne Gold / Imperial Emerald) */}
        <div className="absolute top-3 left-4 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm p-1 rounded-full border border-palace-gold/40 text-[10px] font-semibold">
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              setPosterTheme('champagne');
            }}
            className={`px-2.5 py-1 rounded-full transition-all ${
              isChampagne
                ? 'bg-gradient-to-r from-[#eed28b] to-[#dfb15b] text-[#062c24] font-bold shadow-sm'
                : 'text-palace-ivory/80 hover:text-palace-gold'
            }`}
          >
            Champagne Gold
          </button>
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              setPosterTheme('emerald');
            }}
            className={`px-2.5 py-1 rounded-full transition-all ${
              !isChampagne
                ? 'bg-gradient-to-r from-[#0d4738] to-[#062c24] text-[#ffd055] font-bold border border-palace-gold/50 shadow-sm'
                : 'text-palace-ivory/80 hover:text-palace-gold'
            }`}
          >
            Imperial Emerald
          </button>
        </div>

        {/* =========================================================================
            THE ROYAL INVITATION POSTER CARD
        ========================================================================== */}
        <div
          className={`relative w-full rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-[0_25px_65px_-12px_rgba(0,0,0,0.85)] border-4 transition-colors duration-500 overflow-hidden select-text ${
            isChampagne
              ? 'bg-gradient-to-b from-[#fdfbf7] via-[#f7f2e7] to-[#ede3d0] border-[#cda250] text-[#08352b]'
              : 'bg-gradient-to-b from-[#062c24] via-[#08392f] to-[#031914] border-[#dfb15b] text-[#fcfbf7]'
          }`}
        >
          {/* Subtle Linen & Arabesque Background Watermark */}
          <div
            className={`absolute inset-0 opacity-[0.06] pointer-events-none ${
              isChampagne
                ? 'bg-[radial-gradient(#08352b_1.2px,transparent_1.2px)] [background-size:22px_22px]'
                : 'bg-[radial-gradient(#dfb15b_1.2px,transparent_1.2px)] [background-size:22px_22px]'
            }`}
          />

          {/* Intricate Multi-Layered Gold Filigree Foil Borders */}
          <div
            className={`absolute inset-2 sm:inset-3 rounded-xl sm:rounded-2xl border-2 pointer-events-none transition-colors ${
              isChampagne ? 'border-[#cda250]/80' : 'border-[#dfb15b]/80'
            }`}
          />
          <div
            className={`absolute inset-3 sm:inset-4 rounded-lg sm:rounded-xl border pointer-events-none transition-colors ${
              isChampagne ? 'border-[#0d4738]/25' : 'border-[#ffd055]/30'
            }`}
          />

          {/* Corner Floral Filigree Ring Medallions */}
          {[
            'bottom-4 left-4 sm:bottom-5 sm:left-5',
            'bottom-4 right-4 sm:bottom-5 sm:right-5',
          ].map((pos, ci) => (
            <div
              key={`medallion-${ci}`}
              className={`absolute ${pos} w-6 h-6 sm:w-7 sm:h-7 pointer-events-none flex items-center justify-center opacity-90`}
            >
              <div
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isChampagne
                    ? 'border-[#cda250] bg-[#f7f2e7]'
                    : 'border-[#dfb15b] bg-[#062c24]'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    isChampagne ? 'bg-[#0d4738]' : 'bg-[#ffd055]'
                  }`}
                />
              </div>
            </div>
          ))}

          {/* Decorative Corner Floral Garlands */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 pointer-events-none text-xl sm:text-2xl opacity-80 select-none">
            🌺🍃
          </div>
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 pointer-events-none text-xl sm:text-2xl opacity-80 select-none transform scale-x-[-1]">
            🌺🍃
          </div>

          {/* =========================================================================
              1. POSTER HEADER: BISMILLAH & SACRED CALLIGRAPHY
          ========================================================================== */}
          <div className="text-center pt-2 mb-4 relative z-10">
            {/* Arabic Bismillah Calligraphy */}
            <p
              className={`font-serif text-2xl sm:text-3xl font-bold tracking-wider leading-relaxed ${
                isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'
              }`}
              style={{ fontFamily: '"Traditional Arabic", "Amiri", "Scheherazade", serif' }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <p
              className={`font-display text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-semibold mt-1 ${
                isChampagne ? 'text-[#0d4738]/90' : 'text-[#f5e3ad]'
              }`}
            >
              IN THE NAME OF ALLAH, MOST GRACIOUS, MOST MERCIFUL
            </p>

            {/* Gold Filigree Divider */}
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className={`h-[1px] w-12 sm:w-16 ${isChampagne ? 'bg-[#cda250]/70' : 'bg-[#dfb15b]/70'}`} />
              <Sparkles className={`w-3.5 h-3.5 ${isChampagne ? 'text-[#cda250]' : 'text-[#ffd055]'}`} />
              <span className={`h-[1px] w-12 sm:w-16 ${isChampagne ? 'bg-[#cda250]/70' : 'bg-[#dfb15b]/70'}`} />
            </div>
          </div>

          {/* =========================================================================
              2. INVITATION PROCLAMATION & ROYAL COUPLE MONOGRAM
          ========================================================================== */}
          <div className="text-center mb-5 relative z-10">
            <p
              className={`font-display text-[9px] sm:text-[11px] uppercase tracking-[0.22em] font-medium mb-2 ${
                isChampagne ? 'text-[#0d4738]/80' : 'text-[#e6e2d8]/90'
              }`}
            >
              WITH THE BLESSINGS OF ALLAH & OUR FAMILIES
            </p>

            {/* Royal Couple Illustration Cameo Medallion */}
            <div className="relative mx-auto flex flex-col items-center my-3 sm:my-4">
              <div className="relative flex items-center justify-center">
                <div
                  className={`absolute -inset-2.5 rounded-full blur-xl pointer-events-none ${
                    isChampagne ? 'bg-amber-400/25' : 'bg-[#ffd055]/25'
                  }`}
                />
                {/* Outer Antique Gold Filigree Bezel */}
                <div
                  className={`relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-[4px] shadow-xl ${
                    isChampagne
                      ? 'bg-gradient-to-br from-amber-200 via-[#cda250] to-amber-700'
                      : 'bg-gradient-to-br from-[#ffe89e] via-[#ffd055] to-[#b58428]'
                  }`}
                >
                  <div className="w-full h-full rounded-full p-[3px] bg-[#062c24]">
                    <div className="w-full h-full rounded-full overflow-hidden ring-1 ring-amber-300/60 bg-[#062c24]">
                      <img
                        src="./royal-couple-portrait.jpg"
                        alt={`${groomName} and ${brideName} royal Nikah illustration`}
                        className="w-full h-full object-cover object-top scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Nikah Emblem Ribbon */}
              <div
                className={`-mt-3 relative z-10 inline-flex items-center gap-2 px-4 py-1 rounded-full border shadow-md ${
                  isChampagne
                    ? 'bg-gradient-to-r from-[#062c24] via-[#0b473a] to-[#062c24] border-[#cda250] text-[#ffd055]'
                    : 'bg-gradient-to-r from-[#041f19] via-[#0a3c30] to-[#041f19] border-[#ffd055] text-[#ffd055]'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-85" />
                <span className="text-[10px] font-display uppercase tracking-[0.24em] font-bold">
                  Nikah
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-85" />
              </div>
            </div>

            {/* Couple Names — Balanced Regal Display Calligraphy */}
            <h1
              className={`font-serif text-2xl sm:text-4xl md:text-[2.75rem] leading-tight font-extrabold tracking-wide my-2 drop-shadow-sm ${
                isChampagne ? 'text-[#062c24]' : 'text-[#fcfbf7]'
              }`}
            >
              <span className="block sm:inline">{groomName}</span>
              <span
                className={`block sm:inline sm:mx-2.5 text-xl sm:text-3xl italic font-serif font-normal ${
                  isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'
                }`}
              >
                &amp;
              </span>
              <span className="block sm:inline">{brideName}</span>
            </h1>

            {/* Romantic Sacred Tagline */}
            <p
              className={`font-display text-[10px] sm:text-xs uppercase tracking-[0.22em] font-semibold ${
                isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'
              }`}
            >
              {WEDDING_CONFIG.couple.tagline}
            </p>

            {/* Invitation Subheading */}
            <p
              className={`font-serif italic text-xs sm:text-sm max-w-md mx-auto mt-2 leading-relaxed ${
                isChampagne ? 'text-[#08352b]/85' : 'text-[#e6e2d8]/85'
              }`}
            >
              "{WEDDING_CONFIG.couple.subheading}"
            </p>
          </div>

          {/* =========================================================================
              3. BESPOKE WEDDING POSTER DETAILS (DATE, SCHEDULE & VENUE)
          ========================================================================== */}
          <div className="relative z-10 my-4 sm:my-6">
            {/* Center Decorative Divider */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className={`h-[1px] flex-1 ${isChampagne ? 'bg-[#cda250]/40' : 'bg-[#dfb15b]/40'}`} />
              <span
                className={`font-display text-[10px] sm:text-xs uppercase tracking-[0.25em] font-bold ${
                  isChampagne ? 'text-[#0d4738]' : 'text-[#ffd055]'
                }`}
              >
                ❖ CEREMONY & CELEBRATION ❖
              </span>
              <span className={`h-[1px] flex-1 ${isChampagne ? 'bg-[#cda250]/40' : 'bg-[#dfb15b]/40'}`} />
            </div>

            {/* Poster Schedule & Venue Columns (Presented as Classic Invitation Lettering) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center sm:text-left">
              {/* Left Column: Date & Program */}
              <div
                className={`p-4 rounded-xl border transition-colors ${
                  isChampagne
                    ? 'bg-[#ffffff]/60 border-[#cda250]/50 shadow-sm'
                    : 'bg-black/35 border-[#dfb15b]/35 shadow-inner'
                }`}
              >
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1.5">
                  <Calendar className={`w-4 h-4 ${isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'}`} />
                  <span
                    className={`font-display text-[11px] uppercase tracking-wider font-bold ${
                      isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'
                    }`}
                  >
                    THE WEDDING DATE
                  </span>
                </div>

                <p
                  className={`font-serif text-base sm:text-lg font-bold leading-tight ${
                    isChampagne ? 'text-[#062c24]' : 'text-[#fcfbf7]'
                  }`}
                >
                  {WEDDING_CONFIG.schedule.weddingDate}
                </p>

                <div className="mt-2.5 space-y-1 text-xs">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5">
                    <Clock className="w-3.5 h-3.5 opacity-70" />
                    <span>Nikah Ceremony: {WEDDING_CONFIG.schedule.nikahTime}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5">
                    <Clock className="w-3.5 h-3.5 opacity-70" />
                    <span>Celebration: {WEDDING_CONFIG.schedule.receptionTime}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Palace Venue */}
              <div
                className={`p-4 rounded-xl border transition-colors ${
                  isChampagne
                    ? 'bg-[#ffffff]/60 border-[#cda250]/50 shadow-sm'
                    : 'bg-black/35 border-[#dfb15b]/35 shadow-inner'
                }`}
              >
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1.5">
                  <MapPin className={`w-4 h-4 ${isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'}`} />
                  <span
                    className={`font-display text-[11px] uppercase tracking-wider font-bold ${
                      isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'
                    }`}
                  >
                    ROYAL VENUE
                  </span>
                </div>

                <p
                  className={`font-serif text-base sm:text-lg font-bold leading-tight ${
                    isChampagne ? 'text-[#062c24]' : 'text-[#fcfbf7]'
                  }`}
                >
                  {WEDDING_CONFIG.venue.name}
                </p>

                <p className="mt-1 text-xs opacity-85 leading-snug">
                  {WEDDING_CONFIG.venue.address}, {WEDDING_CONFIG.venue.cityAndCountry}
                </p>

                <a
                  href={WEDDING_CONFIG.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold mt-2 hover:underline ${
                    isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'
                  }`}
                >
                  <Navigation className="w-3 h-3" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Live Marriage Countdown */}
            <div className="mt-4">
              <WeddingCountdown variant={isChampagne ? 'light' : 'card'} />
            </div>

            {/* Interactive Venue Location Map (Periya Pallivasal Mahal, Vadakarai, Tenkasi) */}
            <div className="mt-4">
              <VenueMapCard variant={isChampagne ? 'light' : 'dark'} compact />
            </div>

            {/* Poster Etiquette & Dress Code Ribbon */}
            <div
              className={`mt-4 p-3.5 rounded-xl border text-center text-xs leading-relaxed transition-colors ${
                isChampagne
                  ? 'bg-[#f4ebe0] border-[#cda250]/40 text-[#0d4738]'
                  : 'bg-[#04241d]/80 border-[#dfb15b]/30 text-[#e6e2d8]'
              }`}
            >
              <p>
                <strong className={`font-display uppercase tracking-wider text-[11px] ${isChampagne ? 'text-[#a37526]' : 'text-[#ffd055]'}`}>
                  Dress Code:
                </strong>{' '}
                {WEDDING_CONFIG.ceremony.dressCode}
              </p>
              <p className="mt-1 text-[11px] opacity-80 italic">
                {WEDDING_CONFIG.ceremony.photographyNote}
              </p>
            </div>
          </div>

          {/* =========================================================================
              4. ROYAL WAX SEAL EMBLEM & ACTION BUTTONS
          ========================================================================== */}
          <div className="relative z-10 pt-4 border-t border-[#cda250]/40 flex flex-col items-center">
            {/* Gold Wax Seal Medallion */}
            <div className="flex items-center justify-center gap-2 mb-4 text-[10px] font-display uppercase tracking-[0.25em] opacity-80 font-bold">
              <span>❀</span>
              <span>OFFICIAL ROYAL WEDDING INVITATION</span>
              <span>❀</span>
            </div>

            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3">
              {/* Shower Rose Petals Button */}
              <button
                onClick={handleShowerBlessings}
                className={`w-full sm:w-auto px-7 py-3 rounded-full text-xs font-display font-bold uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 border ${
                  isChampagne
                    ? 'bg-gradient-to-r from-[#0d4738] to-[#062c24] text-[#ffd055] border-[#cda250] hover:brightness-110'
                    : 'bg-gradient-to-r from-[#ffd055] to-[#dfb15b] text-[#062c24] border-[#ffd055] hover:brightness-110 shadow-gold-glow'
                }`}
              >
                <span>🌹</span>
                <span>Shower Blessings</span>
              </button>

              {/* Back to Palace Button */}
              <button
                onClick={() => {
                  palaceAudio.playInteractionFeedback();
                  onClose();
                }}
                className={`w-full sm:w-auto px-6 py-3 rounded-full text-xs font-medium border transition-colors ${
                  isChampagne
                    ? 'border-[#0d4738]/30 hover:border-[#0d4738] text-[#0d4738]'
                    : 'border-[#dfb15b]/30 hover:border-[#dfb15b] text-[#e6e2d8]'
                }`}
              >
                Return to Palace
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
