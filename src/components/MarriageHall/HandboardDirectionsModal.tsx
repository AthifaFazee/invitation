import React from 'react';
import { SceneLocation } from '../../types';
import { X, Compass, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Signpost, MapPin } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';
import { VenueMapCard } from '../VenueMap/VenueMapCard';

interface HandboardDirectionsModalProps {
  playerPosition: [number, number, number];
  onFastTravel: (loc: SceneLocation | 'gate') => void;
  onClose: () => void;
}

const WAYPOINTS: Array<{
  id: SceneLocation | 'gate';
  title: string;
  subtitle: string;
  directionLabel: string;
  coords: [number, number, number];
  icon: 'up' | 'down' | 'left' | 'right';
}> = [
  {
    id: 'nikah',
    title: 'Grand Nikah Stage & Du’a Hall',
    subtitle: 'Royal Thrones, Shoe Trivia, Fireworks & Sky Lantern Du’a',
    directionLabel: 'North Wing (Straight Ahead)',
    coords: [0, 0, -24],
    icon: 'up',
  },
  {
    id: 'garden',
    title: 'Moonlight Garden & Hidden Jootis',
    subtitle: 'Couple Love Story Pedestals & Joota Chupai Treasure',
    directionLabel: 'West Wing (Turn Left)',
    coords: [-22, 0, 0],
    icon: 'left',
  },
  {
    id: 'gallery',
    title: 'Memory Gallery & Virtue Tokens',
    subtitle: 'Photo Keepsake Frames & Sabr / Shukr / Mawaddah Tokens',
    directionLabel: 'East Wing (Turn Right)',
    coords: [22, 0, 0],
    icon: 'right',
  },
  {
    id: 'celebration',
    title: "Bride's Friends, Family & Guest Chairs",
    subtitle: 'Read Wishes, Sit in an Empty Chair & Share Your Own Message',
    directionLabel: 'South Pavilion',
    coords: [0, 0, 20],
    icon: 'down',
  },
  {
    id: 'gate',
    title: 'Arrival Forecourt & Welcome Cars',
    subtitle: 'Wedding Limousine, Cruiser Bike & Welcome Poster Easel',
    directionLabel: 'Outer Gate (Far South)',
    coords: [0, 0, 42.5],
    icon: 'down',
  },
];

export const HandboardDirectionsModal: React.FC<HandboardDirectionsModalProps> = ({
  playerPosition,
  onFastTravel,
  onClose,
}) => {
  const renderArrowIcon = (icon: 'up' | 'down' | 'left' | 'right') => {
    switch (icon) {
      case 'up':
        return <ArrowUp className="w-4 h-4 text-palace-gold" />;
      case 'down':
        return <ArrowDown className="w-4 h-4 text-palace-gold" />;
      case 'left':
        return <ArrowLeft className="w-4 h-4 text-palace-gold" />;
      case 'right':
        return <ArrowRight className="w-4 h-4 text-palace-gold" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-5 sm:p-7 shadow-gold-glow text-center my-auto">
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-palace-gold/15 border border-palace-gold/35 mb-2 text-palace-gold text-xs font-bold uppercase tracking-widest">
          <Signpost className="w-4 h-4 text-palace-gold" />
          <span>Palace Wayfinder Handboard</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-palace-ivory mb-1">
          Where Would You Like to Go?
        </h3>
        <p className="text-xs text-palace-ivory-muted mb-4">
          Follow the carved palace handboards or tap any destination below to go straight there.
        </p>

        <div className="space-y-2.5 text-left mb-5">
          {WAYPOINTS.map((wp) => {
            const dx = wp.coords[0] - playerPosition[0];
            const dz = wp.coords[2] - playerPosition[2];
            const dist = Math.round(Math.sqrt(dx * dx + dz * dz));

            return (
              <div
                key={wp.id}
                className="p-3 rounded-2xl bg-black/35 border border-palace-gold/30 hover:border-palace-gold/70 transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-palace-gold/15 border border-palace-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                    {renderArrowIcon(wp.icon)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                      {wp.title}
                    </div>
                    <div className="text-[11px] text-palace-ivory-muted leading-snug">
                      {wp.subtitle}
                    </div>
                    <div className="text-[10px] text-palace-gold font-mono mt-0.5 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{wp.directionLabel}</span>
                      <span>•</span>
                      <span>{dist}m away</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onFastTravel(wp.id);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-palace-gold text-[#031311] font-display font-bold text-[11px] uppercase tracking-wider shrink-0 hover:brightness-110 active:scale-95 transition-all flex items-center gap-1"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Go</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="mb-4">
          <VenueMapCard variant="dark" compact />
        </div>

        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="w-full py-2.5 rounded-xl bg-black/45 border border-palace-gold/40 text-palace-gold font-display font-bold text-xs uppercase tracking-wider hover:bg-palace-gold/15 transition-all"
        >
          Keep Exploring on Foot
        </button>
      </div>
    </div>
  );
};
