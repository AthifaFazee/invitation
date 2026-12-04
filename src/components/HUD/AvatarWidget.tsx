import React from 'react';
import { CharacterGender, TeamScores, WeddingTeam } from '../../types';
import { User } from 'lucide-react';

interface AvatarWidgetProps {
  gender: CharacterGender;
  team?: WeddingTeam;
  teamScores?: TeamScores;
  explorationProgress: number; // 0 to 100
}

export const AvatarWidget: React.FC<AvatarWidgetProps> = ({
  gender,
  team = 'bride',
  teamScores = { bride: 50, groom: 50 },
  explorationProgress,
}) => {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2.5 bg-palace-dark/85 backdrop-blur-md border border-palace-gold/35 rounded-full py-1 px-2 sm:py-1.5 sm:px-3 shadow-lg">
      {/* Avatar Icon */}
      <div
        className={`w-7 h-7 lg:w-10 lg:h-10 rounded-full flex items-center justify-center font-bold shadow-inner shrink-0 border ${
          team === 'bride'
            ? 'bg-gradient-to-tr from-pink-700 to-palace-gold border-pink-300/60'
            : 'bg-gradient-to-tr from-palace-emerald to-palace-gold border-palace-gold/60'
        }`}
      >
        <User className="w-3.5 h-3.5 lg:w-5 lg:h-5 text-palace-ivory" />
      </div>

      {/* Guest Info + Live Team Rally */}
      <div className="text-left leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-[10px] sm:text-xs lg:text-sm font-bold text-palace-ivory tracking-wide whitespace-nowrap">
            {team === 'bride' ? '🌸 Team Bride' : '👑 Team Groom'}
          </span>
          <span className="hidden lg:inline-block px-1.5 py-0.5 rounded text-[10px] bg-palace-gold/20 text-palace-gold font-semibold uppercase tracking-wider">
            {gender === 'female' ? 'Abaya' : 'Sherwani'}
          </span>
        </div>

        {/* Progress Bar + Live Team Scoreboard */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="w-10 sm:w-14 lg:w-20 h-1.5 bg-black/40 rounded-full overflow-hidden border border-palace-gold/20">
            <div
              className="h-full bg-gradient-to-r from-palace-gold-dark to-palace-gold transition-all duration-500 rounded-full"
              style={{ width: `${explorationProgress}%` }}
            />
          </div>
          <span className="text-[9px] sm:text-[10px] text-palace-gold font-mono font-medium">
            {explorationProgress}%
          </span>
          <span className="hidden md:inline-block text-[10px] px-1.5 py-0.2 rounded-full bg-black/45 border border-palace-gold/25 font-mono text-palace-ivory whitespace-nowrap">
            🌸{teamScores.bride} <span className="text-palace-gold/60">vs</span> 👑{teamScores.groom}
          </span>
        </div>
      </div>
    </div>
  );
};
