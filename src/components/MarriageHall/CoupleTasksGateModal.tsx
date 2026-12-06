import React from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { SceneLocation } from '../../types';
import { X, Lock, CheckCircle2, Sparkles, ArrowRight, Trophy, Heart } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface CoupleTasksGateModalProps {
  completedCount: number;
  totalCount: number;
  isUnlocked: boolean;
  taskStatuses: {
    joota: boolean;
    trivia: boolean;
    friends: boolean;
    dua: boolean;
    memories: boolean;
  };
  hasBrideFriend?: boolean;
  hasBrideFamily?: boolean;
  onClose: () => void;
  onOpenAudience: () => void;
  onFastTravel: (loc: SceneLocation) => void;
  onOpenTrivia: () => void;
  onOpenDua: () => void;
  onOpenFriends?: (squad: 'bride_friends' | 'bride_family', memberId?: string) => void;
}

export const CoupleTasksGateModal: React.FC<CoupleTasksGateModalProps> = ({
  completedCount,
  totalCount,
  isUnlocked,
  taskStatuses,
  hasBrideFriend = false,
  hasBrideFamily = false,
  onClose,
  onOpenAudience,
  onFastTravel,
  onOpenTrivia,
  onOpenDua,
  onOpenFriends,
}) => {
  const groomName = WEDDING_CONFIG.couple.groom;
  const brideName = WEDDING_CONFIG.couple.bride;

  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] via-[#093c31] to-[#031411] border-2 border-palace-gold/70 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-gold-glow text-center my-auto">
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

        {/* Header Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-palace-gold/15 border border-palace-gold/35 mb-2 text-palace-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest">
          {isUnlocked ? (
            <>
              <Trophy className="w-3.5 h-3.5 text-palace-gold" />
              <span>Royal Audience Pass Unlocked!</span>
              <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5 text-palace-gold" />
              <span>Stage Audience Requires Celebration Games</span>
            </>
          )}
        </div>

        {/* Couple Greeting Showcase */}
        <div className="relative bg-gradient-to-r from-[#031d17] via-[#052b23] to-[#031d17] border border-palace-gold/40 rounded-2xl p-3 sm:p-4 mb-4 shadow-inner">
          <div className="flex items-center justify-center gap-3 sm:gap-6 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl">👑</span>
              <span className="font-display font-bold text-sm sm:text-base text-palace-ivory">
                {groomName}
              </span>
            </div>
            <Heart className="w-4 h-4 fill-palace-gold text-palace-gold animate-pulse" />
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm sm:text-base text-palace-ivory">
                {brideName}
              </span>
              <span className="text-2xl sm:text-3xl">👰</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-palace-ivory-muted font-serif italic max-w-lg mx-auto">
            {isUnlocked
              ? `"Masha'Allah! You played all our wedding games and filled the palace with joy! We are delighted to welcome you to our stage dais."`
              : `"Welcome honoured guest! Before coming to the royal stage for our personal congratulations and photo, join in our fun wedding celebration games across the palace!"`}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-palace-gold font-semibold mb-1.5 px-1">
            <span>Wedding Games Completed</span>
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

        {/* 4 Task Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-left mb-5">
          {/* 1. Joota Chupai Card */}
          <div
            className={`p-3 rounded-xl border transition-all ${
              taskStatuses.joota
                ? 'bg-palace-emerald/40 border-palace-gold/60'
                : 'bg-black/35 border-emerald-900/60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">👞</span>
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                    Joota Chupai Treasure Hunt
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-palace-gold">Moonlight Garden</div>
                </div>
              </div>
              {taskStatuses.joota ? (
                <div className="flex items-center gap-1 text-[11px] font-bold text-palace-gold shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-palace-gold" />
                  <span>Found!</span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onFastTravel('garden');
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-palace-gold/20 hover:bg-palace-gold/35 border border-palace-gold/40 text-[10px] font-bold text-palace-gold shrink-0 transition-colors"
                >
                  Go to Garden ➔
                </button>
              )}
            </div>
            <p className="text-[11px] text-palace-ivory-muted mt-1.5 leading-snug">
              Search behind the northwest palm trees to find and rescue the Groom's golden shoes!
            </p>
          </div>

          {/* 2. Couple Trivia Card */}
          <div
            className={`p-3 rounded-xl border transition-all ${
              taskStatuses.trivia
                ? 'bg-palace-emerald/40 border-palace-gold/60'
                : 'bg-black/35 border-emerald-900/60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">🎮</span>
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                    Couple Quiz &amp; Shoe Game
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-palace-gold">Stage Podium</div>
                </div>
              </div>
              {taskStatuses.trivia ? (
                <div className="flex items-center gap-1 text-[11px] font-bold text-palace-gold shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-palace-gold" />
                  <span>Played!</span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onClose();
                    onOpenTrivia();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-palace-gold/20 hover:bg-palace-gold/35 border border-palace-gold/40 text-[10px] font-bold text-palace-gold shrink-0 transition-colors"
                >
                  Play Quiz ➔
                </button>
              )}
            </div>
            <p className="text-[11px] text-palace-ivory-muted mt-1.5 leading-snug">
              Step up to the stage podium to test your knowledge in "Who is More Likely To..."!
            </p>
          </div>

          {/* 3. Bride's Friends & Family Wishes Card */}
          <div
            className={`p-3 rounded-xl border transition-all sm:col-span-2 ${
              taskStatuses.friends
                ? 'bg-palace-emerald/40 border-palace-gold/60'
                : 'bg-black/35 border-emerald-900/60'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">💬</span>
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory flex flex-wrap items-center gap-2">
                    <span>Hear Bride&apos;s Friends &amp; Family Wishes</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-palace-gold/20 text-palace-gold border border-palace-gold/30">
                      Bride&apos;s Side
                    </span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-palace-gold">
                    Banquet Tables • Sai, Mufi, Alru, Rukku, Affrin, Munira &amp; Bride&apos;s Loving Family 💐
                  </div>
                </div>
              </div>

              {taskStatuses.friends ? (
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 px-2.5 py-1 rounded-full shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Wishes Heard! (2/2)</span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      palaceAudio.playInteractionFeedback();
                      onClose();
                      onOpenFriends?.('bride_friends', 'sai');
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-colors flex items-center gap-1 ${
                      hasBrideFriend
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                        : 'bg-palace-gold/20 hover:bg-palace-gold/35 text-palace-gold border-palace-gold/40'
                    }`}
                  >
                    <span>{hasBrideFriend ? "✓ Bride's Friends" : "Talk to Friends 🌸 ➔"}</span>
                  </button>
                  <button
                    onClick={() => {
                      palaceAudio.playInteractionFeedback();
                      onClose();
                      onOpenFriends?.('bride_family', 'syed');
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-colors flex items-center gap-1 ${
                      hasBrideFamily
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                        : 'bg-palace-gold/20 hover:bg-palace-gold/35 text-palace-gold border-palace-gold/40'
                    }`}
                  >
                    <span>{hasBrideFamily ? "✓ Bride's Family" : "Talk to Family 💐 ➔"}</span>
                  </button>
                </div>
              )}
            </div>

            <p className="text-[11px] text-palace-ivory-muted mt-1.5 leading-snug">
              Read heartfelt wedding wishes for {brideName} &amp; {groomName} from the Bride&apos;s Friends (Sai, Mufi, Alru, Rukku, Affrin, Munira) and Family (Asi, Thasni, Safri, Kuttapa, Rafeek, Mansoor, Syed, Ameen)!
            </p>
          </div>

          {/* 3. Sacred Du'a & Wish Lantern Card */}
          <div
            className={`p-3 rounded-xl border transition-all ${
              taskStatuses.dua
                ? 'bg-palace-emerald/40 border-palace-gold/60'
                : 'bg-black/35 border-emerald-900/60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">🏮</span>
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                    Sacred Du’a &amp; Sky Lantern
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-palace-gold">Sanctuary Desk</div>
                </div>
              </div>
              {taskStatuses.dua ? (
                <div className="flex items-center gap-1 text-[11px] font-bold text-palace-gold shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-palace-gold" />
                  <span>Released!</span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onClose();
                    onOpenDua();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-palace-gold/20 hover:bg-palace-gold/35 border border-palace-gold/40 text-[10px] font-bold text-palace-gold shrink-0 transition-colors"
                >
                  Offer Du’a ➔
                </button>
              )}
            </div>
            <p className="text-[11px] text-palace-ivory-muted mt-1.5 leading-snug">
              Bestow prayers of barakah and ignite a glowing sky wish lantern over the courtyard!
            </p>
          </div>

          {/* 4. Memory Tokens Scavenger Hunt Card */}
          <div
            className={`p-3 rounded-xl border transition-all ${
              taskStatuses.memories
                ? 'bg-palace-emerald/40 border-palace-gold/60'
                : 'bg-black/35 border-emerald-900/60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">💎</span>
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                    Palace Memory Tokens
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-palace-gold">East Gallery</div>
                </div>
              </div>
              {taskStatuses.memories ? (
                <div className="flex items-center gap-1 text-[11px] font-bold text-palace-gold shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-palace-gold" />
                  <span>Found!</span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onFastTravel('gallery');
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-palace-gold/20 hover:bg-palace-gold/35 border border-palace-gold/40 text-[10px] font-bold text-palace-gold shrink-0 transition-colors"
                >
                  Go to Gallery ➔
                </button>
              )}
            </div>
            <p className="text-[11px] text-palace-ivory-muted mt-1.5 leading-snug">
              Explore the Memory Gallery to collect the 3 glowing tokens (Sabr, Shukr, Mawaddah)!
            </p>
          </div>
        </div>

        {/* Action Button */}
        {isUnlocked ? (
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onClose();
              onOpenAudience();
            }}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-palace-gold via-[#edd28c] to-palace-gold text-palace-dark font-display font-bold text-sm sm:text-base tracking-wider hover:brightness-110 active:scale-95 shadow-gold-glow transition-all inline-flex items-center justify-center gap-2"
          >
            <span>Enter Royal Audience &amp; Wish the Couple</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-palace-gold text-palace-dark font-display font-bold text-xs tracking-wider hover:bg-palace-gold-light transition-all"
            >
              Continue Playing Wedding Games
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
