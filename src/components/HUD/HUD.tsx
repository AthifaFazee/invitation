import React from 'react';
import { CharacterGender, Quest, SceneLocation, TeamScores, TimeOfDay, WeddingTeam } from '../../types';
import { AvatarWidget } from './AvatarWidget';
import { QuestWidget } from './QuestWidget';
import { MiniMap } from './MiniMap';
import { ControlHints } from './ControlHints';
import { Volume2, VolumeX, Mail, Settings, Maximize2, Minimize2, Signpost, Footprints, MessageSquarePlus } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';
import { WeddingCountdown } from '../Countdown/WeddingCountdown';

interface HUDProps {
  gender: CharacterGender;
  team?: WeddingTeam;
  teamScores?: TeamScores;
  timeOfDay: TimeOfDay;
  onCycleTimeOfDay: () => void;
  quests: Quest[];
  activeQuest: Quest | null;
  explorationProgress: number;
  playerPosition: [number, number, number];
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenInvitation: () => void;
  onOpenSettings: () => void;
  onFastTravel: (loc: SceneLocation) => void;
  onTriggerFireworks?: () => void;
  onTriggerDance?: () => void;
  onOpenCluesGuide?: () => void;
  onOpenHandboard?: () => void;
  isSeated?: boolean;
  onStandUp?: () => void;
  onOpenShareModal?: () => void;
  isTouchDevice?: boolean;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

const TIME_META: Record<TimeOfDay, { icon: string; label: string; cls: string }> = {
  morning: {
    icon: '☀️',
    label: 'Morning',
    cls: 'bg-sky-500/20 border-sky-300/60 text-sky-200 hover:bg-sky-500/35',
  },
  sunset: {
    icon: '🌅',
    label: 'Evening',
    cls: 'bg-amber-500/25 border-amber-400/70 text-amber-200 hover:bg-amber-500/40',
  },
  midnight: {
    icon: '🌙',
    label: 'Night',
    cls: 'bg-indigo-600/35 border-indigo-300/70 text-indigo-100 hover:bg-indigo-600/50',
  },
};

export const HUD: React.FC<HUDProps> = ({
  gender,
  team = 'bride',
  teamScores = { bride: 50, groom: 50 },
  timeOfDay,
  onCycleTimeOfDay,
  quests,
  activeQuest,
  explorationProgress,
  playerPosition,
  isMuted,
  onToggleMute,
  onOpenInvitation,
  onOpenSettings,
  onFastTravel,
  onTriggerFireworks,
  onTriggerDance,
  onOpenCluesGuide,
  onOpenHandboard,
  isSeated = false,
  onStandUp,
  onOpenShareModal,
  isTouchDevice = false,
  isFullscreen = false,
  onToggleFullscreen,
}) => {
  const mood = TIME_META[timeOfDay];

  return (
    <div className="hud-overlay pointer-events-none fixed inset-0 z-30 p-2.5 sm:p-4 lg:p-6 pt-[max(0.6rem,env(safe-area-inset-top))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] flex flex-col justify-between select-none">
      {/* Top Header Bar */}
      <div className="flex items-start justify-between gap-2 w-full">
        {/* Top Left: Avatar, Progress, Team Scoreboard & Dec 15 Countdown */}
        <div className="pointer-events-auto shrink-0 flex flex-col items-start gap-1.5">
          <AvatarWidget
            gender={gender}
            team={team}
            teamScores={teamScores}
            explorationProgress={explorationProgress}
          />
          <WeddingCountdown variant="hud" />
        </div>

        {/* Top Right: Mood Switcher, Fireworks, Dance, Quests, Map, Invitation, Fullscreen, Mute, Settings */}
        <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2 pointer-events-auto flex-wrap justify-end">
          {/* Live Time-of-Day Switcher (Morning / Sunset / Midnight Gala) */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onCycleTimeOfDay();
            }}
            title={`Switch Time of Day (Current: ${mood.label})`}
            className={`flex items-center gap-1 px-2 sm:px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-2xl backdrop-blur-md border shadow-lg hover:scale-105 active:scale-95 transition-all text-xs font-display font-semibold ${mood.cls}`}
          >
            <span>{mood.icon}</span>
            <span className="hidden lg:inline">{mood.label}</span>
          </button>
          {/* Fun Fireworks Action */}
          {onTriggerFireworks && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onTriggerFireworks();
              }}
              title="Launch Royal Fireworks (Mubarak!)"
              className="flex items-center gap-1 px-2 sm:px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-2xl bg-[#ff9f1c]/25 backdrop-blur-md border border-[#ff9f1c]/60 text-[#ffd055] shadow-lg hover:bg-[#ff9f1c]/40 hover:scale-105 active:scale-95 transition-all text-xs font-display font-semibold"
            >
              <span>🎆</span>
              <span className="hidden lg:inline">Fireworks</span>
            </button>
          )}

          {/* Fun Dance Action */}
          {onTriggerDance && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onTriggerDance();
              }}
              title="Celebratory Wedding Dance!"
              className="flex items-center gap-1 px-2 sm:px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-2xl bg-[#e63946]/25 backdrop-blur-md border border-[#e63946]/60 text-[#ff758f] shadow-lg hover:bg-[#e63946]/40 hover:scale-105 active:scale-95 transition-all text-xs font-display font-semibold"
            >
              <span>💃</span>
              <span className="hidden lg:inline">Dance</span>
            </button>
          )}

          <QuestWidget quests={quests} activeQuest={activeQuest} />

          {/* Royal Clues & Objectives Guide Button */}
          {onOpenCluesGuide && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onOpenCluesGuide();
              }}
              title="Royal Celebration Clues & Objectives Guide"
              className="flex items-center gap-1 px-2 sm:px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-2xl bg-amber-500/20 backdrop-blur-md border border-palace-gold/60 text-palace-gold shadow-lg hover:bg-amber-500/35 hover:scale-105 active:scale-95 transition-all text-xs font-display font-semibold"
            >
              <span>🧭</span>
              <span className="hidden sm:inline">Clues</span>
            </button>
          )}

          <MiniMap playerPosition={playerPosition} onFastTravel={onFastTravel} />

          {/* Handboard Wayfinder Button */}
          {onOpenHandboard && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onOpenHandboard();
              }}
              title="Where to Go • Wayfinder Handboard"
              className="flex items-center gap-1 px-2 sm:px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-2xl bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 text-palace-gold shadow-lg hover:border-palace-gold hover:text-palace-ivory transition-all text-xs font-display font-semibold"
            >
              <Signpost className="w-4 h-4 text-palace-gold shrink-0" />
              <span className="hidden lg:inline">Directions</span>
            </button>
          )}

          {/* Quick Traditional Invitation Button */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onOpenInvitation();
            }}
            title="View Wedding Invitation"
            className="flex items-center justify-center gap-1.5 w-9 h-9 lg:w-auto lg:h-auto lg:px-3 lg:py-2 rounded-full lg:rounded-2xl bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 text-palace-gold shadow-lg hover:border-palace-gold hover:text-palace-ivory transition-all text-xs font-display font-semibold"
          >
            <Mail className="w-4 h-4 text-palace-gold shrink-0" />
            <span className="hidden lg:inline">Invitation</span>
          </button>

          {/* Landscape Fullscreen Toggle */}
          {onToggleFullscreen && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onToggleFullscreen();
              }}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Landscape Mode'}
              className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 flex items-center justify-center text-palace-gold shadow-lg hover:border-palace-gold transition-all"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 lg:w-5 lg:h-5" />
              ) : (
                <Maximize2 className="w-4 h-4 lg:w-5 lg:h-5" />
              )}
            </button>
          )}

          {/* Sound Mute/Unmute */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onToggleMute();
            }}
            title={isMuted ? 'Unmute Ambient Music' : 'Mute Ambient Music'}
            className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 flex items-center justify-center text-palace-gold shadow-lg hover:border-palace-gold transition-all"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 lg:w-5 lg:h-5 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4 lg:w-5 lg:h-5" />
            )}
          </button>

          {/* Settings / Pause */}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onOpenSettings();
            }}
            title="Settings & Controls"
            className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 flex items-center justify-center text-palace-gold shadow-lg hover:border-palace-gold transition-all"
          >
            <Settings className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
        </div>
      </div>

      {/* Seated Table Actions: Share Wish + Stand Up & Explore */}
      {isSeated && (
        <div className="pointer-events-auto fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-2.5 px-3 max-w-[95vw] animate-fade-in">
          {onOpenShareModal && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onOpenShareModal();
              }}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-[#031311] font-display font-bold text-xs sm:text-sm uppercase tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Share My Wish</span>
            </button>
          )}
          {onStandUp && (
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onStandUp();
              }}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-emerald-700/95 hover:bg-emerald-600 border-2 border-emerald-300/70 text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg active:scale-95 transition-all"
            >
              <Footprints className="w-4 h-4" />
              <span>Stand Up to Explore</span>
            </button>
          )}
        </div>
      )}

      {/* Bottom Row */}
      <div className="flex items-end justify-between w-full">
        {/* Bottom Left: Desktop Controls reminder (hidden on touch devices) */}
        <div className="pointer-events-auto">
          {!isTouchDevice && <ControlHints />}
        </div>

        {/* Empty right placeholder for spacing against mobile joystick pad */}
        <div />
      </div>
    </div>
  );
};
