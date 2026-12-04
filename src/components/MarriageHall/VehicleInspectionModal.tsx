import React, { useState } from 'react';
import { Sparkles, X, Volume2, Car, Compass } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface VehicleInspectionModalProps {
  vehicleType: 'car' | 'bike';
  onClose: () => void;
}

export const VehicleInspectionModal: React.FC<VehicleInspectionModalProps> = ({
  vehicleType,
  onClose,
}) => {
  const [hornHonked, setHornHonked] = useState(false);

  const handleSoundHorn = () => {
    palaceAudio.playCarHorn();
    setHornHonked(true);
    setTimeout(() => setHornHonked(false), 1200);
  };

  const isCar = vehicleType === 'car';

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl my-auto bg-gradient-to-b from-[#0b382f] to-[#041c17] rounded-3xl border border-amber-400/40 shadow-2xl p-5 sm:p-8 text-white overflow-hidden">
        {/* Subtle Moroccan background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffd055_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-black/40 text-amber-300 hover:text-white hover:bg-black/60 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon & Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-emerald-950 shadow-lg shadow-amber-500/20">
            {isCar ? <Car className="w-6 h-6" /> : <Compass className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                {isCar ? 'Royal Arrival Carriage' : "Groomsmen's Procession"}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
                VIP Arrival
              </span>
            </div>
            <h2 className="text-2xl font-serif text-amber-100 font-bold">
              {isCar ? 'Royal Wedding Limousine' : "Groom's Royal Cruiser (650cc)"}
            </h2>
          </div>
        </div>

        {/* Main Feature Visual Card */}
        <div className="my-5 p-5 rounded-2xl bg-black/30 border border-amber-400/20">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-100/90 leading-relaxed space-y-2">
              {isCar ? (
                <>
                  <p>
                    A bespoke twin-tone <strong>Rolls-Royce / Maybach style luxury limousine</strong> in
                    pristine ivory raw silk and metallic midnight emerald, prepared exclusively for the bride and
                    groom's royal entrance.
                  </p>
                  <p className="text-xs text-amber-200/80">
                    • <strong>Decorations:</strong> Cascading garland of Ecuadorian velvet red roses, white Arabian
                    jasmine blossoms, golden satin ribbons, and a gold-embossed "Just Married" ceremonial plate.
                  </p>
                  <p className="text-xs text-amber-200/80">
                    • <strong>Features:</strong> Stately chrome waterfall radiator grille, dual projector headlights with LED halo rings, and tinted privacy glass.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    A magnificent <strong>Classic 650cc Cruiser Motorbike</strong> with wire-spoked chrome wheels,
                    a sculpted teardrop fuel tank in royal emerald, and a swept pea-shooter chrome exhaust.
                  </p>
                  <p className="text-xs text-amber-200/80">
                    • <strong>Tradition:</strong> Parked by the groomsmen outside the grand royal gate, tied with
                    celebratory silk ribbons ready for the lively <em>Baraat</em> procession.
                  </p>
                  <p className="text-xs text-amber-200/80">
                    • <strong>Craftsmanship:</strong> Quilted saddle-tan leather split seating, dual chrome rear shocks, and twin-cylinder cooling fins.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
          <button
            onClick={handleSoundHorn}
            className={`w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium transition-all shadow-lg ${
              hornHonked
                ? 'bg-amber-300 text-emerald-950 scale-105'
                : 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 hover:shadow-amber-400/25'
            }`}
          >
            <Volume2 className="w-5 h-5" />
            <span>{isCar ? (hornHonked ? '🎶 Chime Sounding...' : 'Sound Royal Chime Horn') : (hornHonked ? 'Revving Engine...' : 'Sound Horn')}</span>
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-amber-200 border border-white/10 transition-colors font-medium text-center"
          >
            Walk Up Red Carpet Steps
          </button>
        </div>
      </div>
    </div>
  );
};
