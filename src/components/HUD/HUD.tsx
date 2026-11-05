import React from 'react';
import { CharacterGender, Quest, SceneLocation } from '../../types';
import { AvatarWidget } from './AvatarWidget';
import { QuestWidget } from './QuestWidget';
import { MiniMap } from './MiniMap';
import { ControlHints } from './ControlHints';
import { Volume2, VolumeX, Mail, Settings } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface HUDProps {
  gender: CharacterGender;
  quests: Quest[];
  activeQuest: Quest | null;
  explorationProgress: number;
  playerPosition: [number, number, number];
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenInvitation: () => void;
  onOpenSettings: () => void;
  onFastTravel: (loc: SceneLocation) => void;
}

export const HUD: React.FC<HUDProps> = ({
  gender,
  quests,
  activeQuest,
  explorationProgress,
  playerPosition,
  isMuted,
  onToggleMute,
  onOpenInvitation,
  onOpenSettings,
  onFastTravel,
}) => {
  return (
    <div className="hud-overlay pointer-events-none fixed inset-0 z-30 p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Top Header Bar */}
      <div className="flex items-start justify-between w-full">
        {/* Top Left: Avatar & Progress */}
        <div className="pointer-events-auto">
          <AvatarWidget gender={gender} explorationProgress={explorationProgress} />
        </div>

        {/* Top Right: Quests, Fast Travel, Mute, Invitation, Settings */}
        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
          <QuestWidget quests={quests} activeQuest={activeQuest} />

          <MiniMap playerPosition={playerPosition} onFastTravel={onFastTravel} />

          {/* Quick Traditional Invitation Button */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onOpenInvitation();
            }}
            title="View Wedding Invitation"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 text-palace-gold shadow-lg hover:border-palace-gold hover:text-palace-ivory transition-all text-xs font-display font-semibold"
          >
            <Mail className="w-4 h-4 text-palace-gold" />
            <span>Invitation</span>
          </button>

          {/* Sound Mute/Unmute */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onToggleMute();
            }}
            title={isMuted ? 'Unmute Ambient Music' : 'Mute Ambient Music'}
            className="w-10 h-10 rounded-full bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 flex items-center justify-center text-palace-gold shadow-lg hover:border-palace-gold transition-all"
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Settings / Pause */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onOpenSettings();
            }}
            title="Settings & Controls"
            className="w-10 h-10 rounded-full bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 flex items-center justify-center text-palace-gold shadow-lg hover:border-palace-gold transition-all"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex items-end justify-between w-full">
        {/* Bottom Left: Controls reminder */}
        <div className="pointer-events-auto">
          <ControlHints />
        </div>

        {/* Empty right placeholder for spacing against mobile joystick pad */}
        <div />
      </div>
    </div>
  );
};
