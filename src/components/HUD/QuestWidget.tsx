import React, { useState } from 'react';
import { Quest } from '../../types';
import { Scroll, CheckCircle2, ChevronDown, ChevronUp, Compass, X } from 'lucide-react';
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
    <div className="relative pointer-events-auto shrink-0">
      {/* Current Objective Pill / Trigger */}
      <button
        type="button"
        onClick={toggleExpand}
        title={activeQuest ? activeQuest.title : 'All Quests Completed!'}
        className="flex items-center gap-1.5 lg:gap-2 bg-palace-dark/85 backdrop-blur-md border border-palace-gold/40 rounded-xl lg:rounded-2xl h-8 px-2 lg:h-auto lg:py-1.5 lg:px-3 shadow-lg hover:border-palace-gold transition-all"
      >
        <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-md bg-palace-emerald flex items-center justify-center text-palace-gold shrink-0">
          <Scroll className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
        </div>

        <div className="text-left hidden md:block max-w-[130px] lg:max-w-[180px]">
          <div className="flex items-center gap-1">
            <span className="text-[9px] lg:text-[10px] text-palace-gold uppercase tracking-wider font-semibold whitespace-nowrap">
              Quest
            </span>
            <span className="text-[9px] lg:text-[10px] text-palace-ivory-muted font-mono">
              ({completedCount}/{quests.length})
            </span>
          </div>
          <p className="text-[10px] lg:text-xs font-medium text-palace-ivory truncate">
            {activeQuest ? activeQuest.title : 'All Quests Completed!'}
          </p>
        </div>

        <span className="md:hidden text-[10px] font-mono font-bold text-palace-gold whitespace-nowrap">
          {completedCount}/{quests.length}
        </span>

        <div className="text-palace-gold">
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </div>
      </button>

      {/* Expanded Quest Board Drawer (fixed so it never clips inside scrollable HUD bars) */}
      {isExpanded && (
        <div className="fixed top-12 right-3 sm:right-4 lg:right-6 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-[#062c24]/95 backdrop-blur-lg border border-palace-gold/50 rounded-2xl p-3.5 sm:p-4 shadow-gold-glow z-50 animate-fade-in text-left">
          <div className="flex items-center justify-between border-b border-palace-gold/20 pb-2 mb-2.5">
            <div className="flex items-center gap-2 text-palace-gold font-display font-bold text-sm">
              <Compass className="w-4 h-4" />
              <span>Royal Quests ({completedCount}/{quests.length})</span>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2 max-h-[55dvh] overflow-y-auto pr-1">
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
