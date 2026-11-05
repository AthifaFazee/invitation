import React from 'react';
import { CharacterGender } from '../../types';
import { User, Award } from 'lucide-react';

interface AvatarWidgetProps {
  gender: CharacterGender;
  explorationProgress: number; // 0 to 100
}

export const AvatarWidget: React.FC<AvatarWidgetProps> = ({ gender, explorationProgress }) => {
  return (
    <div className="flex items-center gap-3 bg-palace-dark/75 backdrop-blur-md border border-palace-gold/30 rounded-full py-1.5 px-3 sm:py-2 sm:px-4 shadow-lg">
      {/* Avatar Icon */}
      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-palace-emerald to-palace-gold flex items-center justify-center text-palace-dark font-bold shadow-inner">
        <User className="w-5 h-5 sm:w-6 sm:h-6 text-palace-ivory" />
      </div>

      {/* Guest Info */}
      <div className="text-left">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-xs sm:text-sm font-bold text-palace-ivory tracking-wide">
            Honoured Guest
          </span>
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] bg-palace-gold/20 text-palace-gold font-semibold uppercase tracking-wider">
            {gender === 'female' ? 'Emerald Abaya' : 'Ivory Sherwani'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 mt-1">
          <div className="w-20 sm:w-28 h-1.5 bg-black/40 rounded-full overflow-hidden border border-palace-gold/20">
            <div
              className="h-full bg-gradient-to-r from-palace-gold-dark to-palace-gold transition-all duration-500 rounded-full"
              style={{ width: `${explorationProgress}%` }}
            />
          </div>
          <span className="text-[10px] text-palace-gold font-mono font-medium">
            {explorationProgress}%
          </span>
        </div>
      </div>
    </div>
  );
};
