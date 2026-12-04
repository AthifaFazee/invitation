import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { MapPin, Navigation, ExternalLink, Clock } from 'lucide-react';

interface VenueMapCardProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Interactive Google Maps Venue Locator & Directions Card
 * Pinned to Periya Pallivasal Mahal, Vadakarai, Tenkasi.
 */
export const VenueMapCard: React.FC<VenueMapCardProps> = ({
  variant = 'dark',
  compact = false,
}) => {
  const isLight = variant === 'light';

  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-colors ${
        isLight
          ? 'bg-[#ffffff]/80 border-[#cda250]/60 text-[#062c24] shadow-sm'
          : 'bg-black/35 border-palace-gold/40 text-palace-ivory shadow-inner'
      }`}
    >
      {/* Header Bar */}
      <div
        className={`px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 border-b ${
          isLight
            ? 'bg-amber-50/80 border-[#cda250]/35'
            : 'bg-[#041c17]/90 border-palace-gold/25'
        }`}
      >
        <div className="flex items-start gap-2 text-left">
          <MapPin
            className={`w-4 h-4 shrink-0 mt-0.5 ${
              isLight ? 'text-[#a37526]' : 'text-palace-gold'
            }`}
          />
          <div>
            <p className="font-serif font-bold text-xs sm:text-sm leading-tight">
              {WEDDING_CONFIG.venue.name}
            </p>
            <p className="text-[10px] sm:text-[11px] opacity-80">
              {WEDDING_CONFIG.venue.address}, {WEDDING_CONFIG.venue.cityAndCountry}
            </p>
          </div>
        </div>

        <div
          className={`inline-flex items-center gap-1 self-start sm:self-center px-2.5 py-1 rounded-full text-[10px] font-semibold border ${
            isLight
              ? 'bg-emerald-950 text-amber-200 border-[#cda250]/60'
              : 'bg-palace-gold/15 text-palace-gold border-palace-gold/40'
          }`}
        >
          <Clock className="w-3 h-3 shrink-0" />
          <span>
            {WEDDING_CONFIG.schedule.shortDate}, 2026 • {WEDDING_CONFIG.schedule.nikahTime}
          </span>
        </div>
      </div>

      {/* Embedded Interactive Map */}
      <div className={`relative w-full ${compact ? 'h-40 sm:h-48' : 'h-44 sm:h-56'} bg-[#062c24]`}>
        <iframe
          title={`${WEDDING_CONFIG.venue.name} Location Map`}
          src={WEDDING_CONFIG.venue.googleMapsEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Directions Action Strip */}
      <div
        className={`px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs ${
          isLight ? 'bg-amber-50/50' : 'bg-[#031612]/90'
        }`}
      >
        <span className="text-[10px] font-mono opacity-75">
          GPS: {WEDDING_CONFIG.venue.coordinatesLabel}
        </span>

        <div className="flex items-center gap-2 ml-auto">
          <a
            href={WEDDING_CONFIG.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
              isLight
                ? 'border-[#0d4738]/25 hover:border-[#0d4738] text-[#062c24]'
                : 'border-palace-gold/35 hover:border-palace-gold text-palace-ivory'
            }`}
          >
            <ExternalLink className="w-3 h-3" />
            <span>Open Map</span>
          </a>

          <a
            href={WEDDING_CONFIG.venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-display font-bold tracking-wide shadow-sm transition-all hover:brightness-110 ${
              isLight
                ? 'bg-[#062c24] text-[#ffd055]'
                : 'bg-gradient-to-r from-palace-gold to-[#edd28c] text-[#031311]'
            }`}
          >
            <Navigation className="w-3 h-3" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
};
