import React from 'react';
import { GameSettings, TimeOfDay, WeddingTeam } from '../../types';
import { X, Volume2, VolumeX, Eye, Sparkles, RefreshCw, UserCheck } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface SettingsModalProps {
  settings: GameSettings;
  timeOfDay?: TimeOfDay;
  onSetTimeOfDay?: (mode: TimeOfDay) => void;
  team?: WeddingTeam;
  onSetTeam?: (team: WeddingTeam) => void;
  onUpdateSettings: (settings: Partial<GameSettings>) => void;
  onClose: () => void;
  onChangeCharacter: () => void;
  onResetJourney: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  timeOfDay = 'morning',
  onSetTimeOfDay,
  team = 'bride',
  onSetTeam,
  onUpdateSettings,
  onClose,
  onChangeCharacter,
  onResetJourney,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-md my-auto bg-gradient-to-b from-[#062c24] to-[#031311] border-2 border-palace-gold/50 rounded-3xl p-5 sm:p-8 shadow-gold-glow text-center">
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

        <h3 className="font-display text-2xl font-bold text-palace-ivory mb-1">
          Palace Settings & Controls
        </h3>
        <p className="text-xs text-palace-ivory-muted mb-6">
          Adjust audio, visual quality, and comfort settings.
        </p>

        <div className="space-y-4 text-left mb-6">
          {/* Sound Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-black/30 border border-palace-gold/20">
            <div className="flex items-center gap-3">
              {settings.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-palace-gold" />
              ) : (
                <VolumeX className="w-5 h-5 text-red-400" />
              )}
              <div>
                <div className="text-sm font-semibold text-palace-ivory">Ambient Music</div>
                <div className="text-[11px] text-palace-ivory-muted">Serene palace soundscape</div>
              </div>
            </div>
            <button
              onClick={() => {
                const nextVal = !settings.soundEnabled;
                palaceAudio.setMuted(!nextVal);
                onUpdateSettings({ soundEnabled: nextVal });
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                settings.soundEnabled
                  ? 'bg-palace-emerald border-palace-gold text-palace-ivory'
                  : 'bg-black/40 border-gray-600 text-gray-400'
              }`}
            >
              {settings.soundEnabled ? 'Enabled' : 'Muted'}
            </button>
          </div>

          {/* Graphics Quality */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-black/30 border border-palace-gold/20">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-palace-gold" />
              <div>
                <div className="text-sm font-semibold text-palace-ivory">Graphics Performance</div>
                <div className="text-[11px] text-palace-ivory-muted">
                  {settings.lowGraphics ? 'Power saver for older devices' : 'Crystal HD clarity & smooth 60fps'}
                </div>
              </div>
            </div>
            <button
              onClick={() => onUpdateSettings({ lowGraphics: !settings.lowGraphics })}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                !settings.lowGraphics
                  ? 'bg-palace-emerald border-palace-gold text-palace-ivory'
                  : 'bg-black/40 border-palace-gold/30 text-palace-gold'
              }`}
            >
              {settings.lowGraphics ? 'Power Saver' : 'Crystal HD'}
            </button>
          </div>

          {/* Reduced Motion */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-black/30 border border-palace-gold/20">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-palace-gold" />
              <div>
                <div className="text-sm font-semibold text-palace-ivory">Reduced Motion</div>
                <div className="text-[11px] text-palace-ivory-muted">Disables head bobbing & sway</div>
              </div>
            </div>
            <button
              onClick={() => onUpdateSettings({ reducedMotion: !settings.reducedMotion })}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                settings.reducedMotion
                  ? 'bg-palace-emerald border-palace-gold text-palace-ivory'
                  : 'bg-black/40 border-gray-600 text-gray-400'
              }`}
            >
              {settings.reducedMotion ? 'On' : 'Off'}
            </button>
          </div>

          {/* Time of Day Picker */}
          {onSetTimeOfDay && (
            <div className="p-3.5 rounded-xl bg-black/30 border border-palace-gold/20">
              <div className="text-xs font-semibold text-palace-ivory mb-2">
                Palace Time of Day Mood
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['morning', 'sunset', 'midnight'] as TimeOfDay[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      palaceAudio.playInteractionFeedback();
                      onSetTimeOfDay(m);
                    }}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all ${
                      timeOfDay === m
                        ? 'bg-palace-emerald border-palace-gold text-palace-gold'
                        : 'bg-black/40 border-gray-700 text-palace-ivory-muted'
                    }`}
                  >
                    {m === 'morning' ? '☀️ Morning' : m === 'sunset' ? '🌅 Sunset' : '🌙 Gala'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Team Allegiance Switcher */}
          {onSetTeam && (
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-black/30 border border-palace-gold/20">
              <div>
                <div className="text-sm font-semibold text-palace-ivory">Wedding Squad</div>
                <div className="text-[11px] text-palace-ivory-muted">
                  Switch cheer allegiance anytime
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => onSetTeam('bride')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    team === 'bride'
                      ? 'bg-pink-900/60 border-pink-400 text-pink-200'
                      : 'bg-black/40 border-gray-700 text-gray-400'
                  }`}
                >
                  🌸 Bride
                </button>
                <button
                  onClick={() => onSetTeam('groom')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    team === 'groom'
                      ? 'bg-amber-900/60 border-palace-gold text-palace-gold'
                      : 'bg-black/40 border-gray-700 text-gray-400'
                  }`}
                >
                  👑 Groom
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Change Avatar & Reset Buttons */}
        <div className="grid grid-cols-2 gap-3 border-t border-palace-gold/20 pt-4">
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onChangeCharacter();
            }}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-black/40 border border-palace-gold/30 text-xs font-semibold text-palace-ivory hover:border-palace-gold transition-colors"
          >
            <UserCheck className="w-4 h-4 text-palace-gold" />
            <span>Switch Avatar</span>
          </button>

          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onResetJourney();
            }}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-black/40 border border-rose-500/30 text-xs font-semibold text-rose-300 hover:border-rose-400 transition-colors"
          >
            <RefreshCw className="w-4 h-4 text-rose-400" />
            <span>Reset Journey</span>
          </button>
        </div>
      </div>
    </div>
  );
};
