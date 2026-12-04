import React, { useState } from 'react';
import { Map, X, Navigation, Compass } from 'lucide-react';
import { SceneLocation } from '../../types';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface MiniMapProps {
  playerPosition: [number, number, number];
  onFastTravel: (location: SceneLocation) => void;
}

const DESTINATIONS: {
  id: SceneLocation;
  name: string;
  subtitle: string;
  mapX: number; // % in minimap (0-100)
  mapY: number; // % in minimap (0-100)
}[] = [
  {
    id: 'gate',
    name: 'Arrival Forecourt & Gate',
    subtitle: 'Cars, Bikes & Red Carpet Steps',
    mapX: 50,
    mapY: 94,
  },
  {
    id: 'celebration',
    name: 'Royal Celebration',
    subtitle: 'Dining Banquet & Kahwah',
    mapX: 50,
    mapY: 76,
  },
  {
    id: 'courtyard',
    name: 'Royal Courtyard',
    subtitle: 'Fountain & Colonnades',
    mapX: 50,
    mapY: 48,
  },
  {
    id: 'garden',
    name: 'Moonlight Garden',
    subtitle: 'Story Pedestals & Palms',
    mapX: 20,
    mapY: 48,
  },
  {
    id: 'gallery',
    name: 'Memory Gallery',
    subtitle: 'Photos & Tokens',
    mapX: 80,
    mapY: 48,
  },
  {
    id: 'nikah',
    name: 'Grand Nikah Hall',
    subtitle: 'Ceremony Stage & Thrones',
    mapX: 50,
    mapY: 18,
  },
];

export const MiniMap: React.FC<MiniMapProps> = ({ playerPosition, onFastTravel }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Map 3D coordinates (-36 to 36) to percentage (0 to 100)
  const normX = ((playerPosition[0] + 36) / 72) * 100;
  const normY = ((playerPosition[2] + 36) / 72) * 100;

  const handleTeleport = (dest: SceneLocation | 'gate') => {
    palaceAudio.playInteractionFeedback();
    onFastTravel(dest);
    setIsOpen(false);
  };

  return (
    <div className="relative pointer-events-auto">
      {/* MiniMap Toggle Icon */}
      <button
        onClick={() => {
          palaceAudio.playInteractionFeedback();
          setIsOpen(!isOpen);
        }}
        title="Open Palace Map / Fast Travel"
        className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl lg:rounded-full bg-palace-dark/85 backdrop-blur-md border border-palace-gold/40 flex items-center justify-center text-palace-gold shadow-lg hover:border-palace-gold transition-all shrink-0"
      >
        <Map className="w-4 h-4 lg:w-5 lg:h-5" />
      </button>

      {/* Full Interactive Palace Map Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-center overflow-y-auto p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl my-auto bg-gradient-to-b from-[#062c24] to-[#031311] border-2 border-palace-gold/50 rounded-3xl p-4 sm:p-6 shadow-gold-glow text-center">
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center gap-2 mb-1">
              <Compass className="w-5 h-5 text-palace-gold animate-spin-slow" />
              <h3 className="font-display text-lg sm:text-2xl font-bold text-palace-ivory">
                Palace Map & Fast Travel
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-palace-ivory-muted mb-3 sm:mb-5">
              Click any pavilion, courtyard, or arrival gate to travel immediately.
            </p>

            {/* Visual 2D Palace Map Canvas */}
            <div className="relative w-full aspect-square max-w-[min(22rem,50dvh)] mx-auto bg-[#041c17] border-2 border-palace-gold/40 rounded-2xl overflow-hidden shadow-inner p-3">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15">
                <div className="w-48 h-48 rounded-full border-2 border-dashed border-palace-gold" />
                <div className="absolute w-60 h-0.5 bg-palace-gold" />
                <div className="absolute h-60 w-0.5 bg-palace-gold" />
              </div>

              {/* North Indicator */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-palace-gold tracking-widest uppercase">
                ▲ North (Grand Stage & Sanctuary)
              </div>

              {/* Destination Nodes */}
              {DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  onClick={() => handleTeleport(dest.id)}
                  style={{
                    left: `${dest.mapX}%`,
                    top: `${dest.mapY}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute group z-10 flex flex-col items-center p-1 rounded-xl hover:scale-110 transition-transform active:scale-95"
                >
                  <div className="w-8 h-8 rounded-full bg-palace-emerald border-2 border-palace-gold shadow-gold-glow flex items-center justify-center text-palace-gold text-xs font-bold group-hover:bg-palace-gold group-hover:text-palace-dark transition-colors">
                    <Navigation className="w-4 h-4" />
                  </div>
                  <span className="mt-1 px-2 py-0.5 rounded text-[9px] font-display font-bold bg-palace-dark/90 text-palace-ivory border border-palace-gold/30 whitespace-nowrap shadow">
                    {dest.name}
                  </span>
                </button>
              ))}

              {/* Guest Player Marker */}
              <div
                style={{
                  left: `${normX}%`,
                  top: `${normY}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute z-20 pointer-events-none flex items-center justify-center"
              >
                <div className="w-4 h-4 rounded-full bg-cyan-400 border border-white shadow-lg animate-ping absolute" />
                <div className="w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-md relative" />
              </div>
            </div>

            <div className="mt-4 text-[11px] text-palace-gold/80">
              ● Blue indicator marks your current location in the palace grounds
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
