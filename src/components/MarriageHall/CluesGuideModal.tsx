import React from 'react';
import { ActiveClue, SceneLocation } from '../../types';
import { X, CheckCircle2, Sparkles, MapPin, ArrowRight, Trophy, Compass, Scroll } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

export interface GuideTaskItem {
  id: string;
  number: number;
  title: string;
  icon: string;
  locationName: string;
  sceneLocation: SceneLocation;
  clue: string;
  isCompleted: boolean;
  isActive: boolean;
}

interface CluesGuideModalProps {
  tasks: GuideTaskItem[];
  completedCount: number;
  totalCount: number;
  isAudienceUnlocked: boolean;
  onClose: () => void;
  onFastTravel: (loc: SceneLocation) => void;
  onOpenGate: () => void;
  onOpenTask?: (taskId: string) => void;
}

export const CluesGuideModal: React.FC<CluesGuideModalProps> = ({
  tasks,
  completedCount,
  totalCount,
  isAudienceUnlocked,
  onClose,
  onFastTravel,
  onOpenGate,
  onOpenTask,
}) => {
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] via-[#093c31] to-[#031411] border-2 border-palace-gold/70 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-gold-glow text-center my-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-palace-gold/15 border border-palace-gold/35 mb-2 text-palace-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest">
          <Compass className="w-3.5 h-3.5 text-palace-gold animate-bounce" />
          <span>Royal Wedding Clues &amp; Guidebook</span>
          <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
        </div>

        <h3 className="text-xl sm:text-2xl font-serif font-bold text-palace-gold mb-1">
          Wedding Games &amp; Clues Guide
        </h3>
        <p className="text-xs text-palace-gold/80 max-w-lg mx-auto mb-4">
          Complete each fun celebration game across the palace to unlock your personal royal audience and portrait with the Bride &amp; Groom!
        </p>

        {/* Progress Bar */}
        <div className="mb-4 bg-black/30 p-2.5 rounded-xl border border-palace-gold/30">
          <div className="flex items-center justify-between text-xs text-palace-gold font-semibold mb-1.5 px-1">
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Celebration Progress</span>
            </span>
            <span className="font-mono">
              {completedCount} of {totalCount} ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2.5 bg-black/50 rounded-full overflow-hidden border border-palace-gold/30">
            <div
              className="h-full bg-gradient-to-r from-palace-gold-dark via-palace-gold to-[#f5ce62] transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-2.5 max-h-[50dvh] overflow-y-auto pr-1 text-left mb-4">
          {tasks.map((task) => {
            return (
              <div
                key={task.id}
                className={`p-3 rounded-xl border transition-all ${
                  task.isCompleted
                    ? 'bg-palace-emerald/40 border-palace-gold/60'
                    : task.isActive
                    ? 'bg-palace-gold/15 border-palace-gold shadow-md ring-1 ring-palace-gold/50'
                    : 'bg-black/35 border-emerald-900/60'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="text-xl sm:text-2xl shrink-0 mt-0.5">{task.icon}</span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                          {task.number}. {task.title}
                        </span>
                        {task.isActive && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-palace-gold text-black animate-pulse">
                            Active Clue
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-palace-gold flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-palace-gold" />
                        <span>{task.locationName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    {task.isCompleted ? (
                      <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Done!</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          palaceAudio.playInteractionFeedback();
                          onClose();
                          onFastTravel(task.sceneLocation);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-palace-gold/20 hover:bg-palace-gold/35 border border-palace-gold/40 text-[10px] font-bold text-palace-gold flex items-center gap-1 transition-colors"
                      >
                        <span>Go There</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Clue */}
                <div className="mt-2 text-[11px] text-palace-ivory-muted pl-1 border-l-2 border-palace-gold/30">
                  <p>
                    <strong className="text-palace-gold">Clue:</strong> {task.clue}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Final Stage Audience Card */}
          <div
            className={`p-3 rounded-xl border transition-all ${
              isAudienceUnlocked
                ? 'bg-gradient-to-r from-palace-gold/30 via-yellow-500/20 to-palace-gold/30 border-palace-gold shadow-gold-glow'
                : 'bg-black/30 border-dashed border-palace-gold/30 opacity-80'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="text-xl sm:text-2xl shrink-0 mt-0.5">👑</span>
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory flex items-center gap-2">
                    <span>Grand Royal Audience with Bride &amp; Groom</span>
                    {isAudienceUnlocked && (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-palace-gold text-black animate-bounce">
                        Unlocked! ✨
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-palace-gold">Grand Nikah Hall • North Stage Dais</div>
                </div>
              </div>

              {isAudienceUnlocked ? (
                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onClose();
                    onOpenGate();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-palace-gold text-[#031311] font-bold text-xs uppercase tracking-wider flex items-center gap-1 shadow-md hover:brightness-110 active:scale-95 transition-all"
                >
                  <span>Enter Stage ➔</span>
                </button>
              ) : (
                <span className="text-[10px] text-palace-gold/70 font-mono">
                  Locked ({completedCount}/5 Games Done)
                </span>
              )}
            </div>

            <p className="mt-1.5 text-[11px] text-palace-ivory-muted pl-1 leading-snug">
              {isAudienceUnlocked
                ? 'All games are complete! Ascend the royal stage dais in the North Hall to offer your personal congratulations, launch stage fireworks, and download your stage keepsake portrait!'
                : 'Complete all 5 games above to unlock access to the royal thrones and greet the Bride & Groom!'}
            </p>
          </div>
        </div>

        {/* Footer Close */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="w-full py-2.5 rounded-xl bg-palace-gold text-palace-dark font-display font-bold text-xs uppercase tracking-wider hover:bg-palace-gold-light transition-all"
        >
          Return to Palace Exploration
        </button>
      </div>
    </div>
  );
};
