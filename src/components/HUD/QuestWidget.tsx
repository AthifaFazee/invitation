import React, { useState } from 'react';
import { Quest } from '../../types';
import { Scroll, CheckCircle2, ChevronDown, ChevronUp, Compass } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface QuestWidgetProps {
  quests: Quest[];
  activeQuest: Quest | null;
}

export const QuestWidget: React.FC<QuestWidgetProps> = ({ quests, activeQuest }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const completedCount = quests.filter((q) => q.completed).length;

  const toggleExpand = () => {
    palaceAudio.playInteractionFeedback();
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="relative pointer-events-auto">
      {/* Current Objective Pill / Trigger */}
      <div
        onClick={toggleExpand}
        className="cursor-pointer flex items-center gap-2 lg:gap-2.5 bg-palace-dark/80 backdrop-blur-md border border-palace-gold/40 rounded-2xl py-1.5 px-2.5 lg:py-2 lg:px-3.5 shadow-lg hover:border-palace-gold transition-all"
      >
        <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg bg-palace-emerald flex items-center justify-center text-palace-gold shrink-0">
          <Scroll className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
        </div>

        <div className="text-left max-w-[115px] sm:max-w-[150px] lg:max-w-[200px]">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] lg:text-[10px] text-palace-gold uppercase tracking-wider font-semibold whitespace-nowrap">
              Palace Quest
            </span>
            <span className="text-[9px] lg:text-[10px] text-palace-ivory-muted font-mono">
              ({completedCount}/{quests.length})
            </span>
          </div>
          <p className="text-[11px] lg:text-xs font-medium text-palace-ivory truncate">
            {activeQuest ? activeQuest.title : 'All Quests Completed!'}
          </p>
        </div>

        <div className="text-palace-gold ml-0.5">
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </div>

      {/* Expanded Quest Board Drawer */}
      {isExpanded && (
        <div className="absolute top-11 lg:top-12 right-0 w-72 sm:w-80 max-h-[75dvh] overflow-y-auto bg-[#062c24]/95 backdrop-blur-lg border border-palace-gold/50 rounded-2xl p-3.5 sm:p-4 shadow-gold-glow z-50 animate-fade-in text-left">
          <div className="flex items-center justify-between border-b border-palace-gold/20 pb-2 mb-3">
            <div className="flex items-center gap-2 text-palace-gold font-display font-bold text-sm">
              <Compass className="w-4 h-4" />
              <span>Royal Quests</span>
            </div>
            <span className="text-xs text-palace-ivory-muted">
              {completedCount === quests.length
                ? 'All Complete! ✨'
                : `${quests.length - completedCount} remaining`}
            </span>
          </div>

          <div className="space-y-2.5 max-h-[52dvh] overflow-y-auto pr-1">
            {quests.map((q) => (
              <div
                key={q.id}
                className={`p-2.5 rounded-xl border text-xs transition-colors ${
                  q.completed
                    ? 'bg-palace-emerald-light/40 border-palace-gold/40 text-palace-ivory'
                    : 'bg-black/30 border-emerald-900/40 text-palace-ivory-muted'
                }`}
              >
                <div className="flex items-start gap-2">
                  <div className="mt-0.5">
                    {q.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-palace-gold flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-palace-gold/40 flex-shrink-0" />
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-palace-ivory">{q.title}</div>
                    <div className="text-[11px] text-palace-ivory-muted mt-0.5">
                      {q.description}
                    </div>
                    {q.progress && !q.completed && (
                      <div className="mt-1 text-[10px] text-palace-gold font-mono">
                        Progress: {q.progress.current} / {q.progress.total}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
