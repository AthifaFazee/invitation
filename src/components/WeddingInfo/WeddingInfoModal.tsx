import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Calendar, Clock, MapPin, Sparkles, Navigation, Send } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface WeddingInfoModalProps {
  onClose: () => void;
  onOpenRSVP: () => void;
}

export const WeddingInfoModal: React.FC<WeddingInfoModalProps> = ({ onClose, onOpenRSVP }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] via-[#07241e] to-[#031311] border-2 border-palace-gold/50 rounded-3xl p-6 sm:p-10 shadow-gold-glow text-center my-8">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Islamic Greeting & Bismillah */}
        <div className="mb-4">
          <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold">
              The Royal Nikah Invitation
            </span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <p className="font-serif italic text-sm sm:text-base text-palace-gold-light max-w-lg mx-auto">
            "{WEDDING_CONFIG.couple.welcomeGreeting}"
          </p>
        </div>

        {/* Couple Names */}
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-palace-ivory tracking-wide mb-1">
          {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}
        </h1>
        <p className="font-display text-xs sm:text-sm text-palace-gold uppercase tracking-[0.2em] mb-6">
          {WEDDING_CONFIG.couple.tagline}
        </p>

        {/* Invitation Text */}
        <p className="text-xs sm:text-sm text-palace-ivory-muted max-w-md mx-auto mb-8 font-light leading-relaxed">
          {WEDDING_CONFIG.couple.subheading}
        </p>

        {/* Ceremony Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-left">
          {/* Date & Time */}
          <div className="p-4 rounded-2xl bg-black/30 border border-palace-gold/30">
            <div className="flex items-center gap-2 text-palace-gold mb-2 font-display text-sm font-semibold">
              <Calendar className="w-4 h-4" />
              <span>Wedding Date</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-palace-ivory mb-1">
              {WEDDING_CONFIG.schedule.weddingDate}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-palace-gold-light">
              <Clock className="w-3.5 h-3.5" />
              <span>Nikah Ceremony: {WEDDING_CONFIG.schedule.nikahTime}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-palace-gold-light mt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Reception Feast: {WEDDING_CONFIG.schedule.receptionTime}</span>
            </div>
          </div>

          {/* Venue & Location */}
          <div className="p-4 rounded-2xl bg-black/30 border border-palace-gold/30">
            <div className="flex items-center gap-2 text-palace-gold mb-2 font-display text-sm font-semibold">
              <MapPin className="w-4 h-4" />
              <span>Ceremony Venue</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-palace-ivory mb-1">
              {WEDDING_CONFIG.venue.name}
            </p>
            <p className="text-xs text-palace-ivory-muted mb-2">
              {WEDDING_CONFIG.venue.address}, {WEDDING_CONFIG.venue.cityAndCountry}
            </p>
            <a
              href={WEDDING_CONFIG.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-palace-gold hover:underline"
            >
              <Navigation className="w-3 h-3" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        {/* Dress Code & Notes */}
        <div className="p-4 rounded-2xl bg-palace-emerald/40 border border-palace-gold/20 text-xs text-palace-ivory-muted text-left mb-8 space-y-1.5">
          <p>
            <strong className="text-palace-gold font-display">Dress Code: </strong>
            {WEDDING_CONFIG.ceremony.dressCode}
          </p>
          <p>
            <strong className="text-palace-gold font-display">Respectful Etiquette: </strong>
            {WEDDING_CONFIG.ceremony.photographyNote}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onOpenRSVP();
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-sm tracking-wide shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Respond to RSVP</span>
          </button>

          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onClose();
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-transparent border border-palace-gold/40 text-palace-ivory hover:border-palace-gold text-sm font-medium transition-all"
          >
            Back to Palace
          </button>
        </div>
      </div>
    </div>
  );
};
