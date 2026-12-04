import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Sparkles, Award, Heart, CheckCircle2, RotateCcw, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface CoupleTriviaModalProps {
  onClose: () => void;
  onOpenWishes?: () => void;
  onTriggerFireworks?: () => void;
  onTriviaCompleted?: (score: number) => void;
}

interface Question {
  id: number;
  question: string;
  category: string;
  groomVoteAnswer: 'groom' | 'bride';
  brideVoteAnswer: 'groom' | 'bride';
  groomComment: string;
  brideComment: string;
}

export const CoupleTriviaModal: React.FC<CoupleTriviaModalProps> = ({
  onClose,
  onOpenWishes,
  onTriggerFireworks,
  onTriviaCompleted,
}) => {
  const groomName = WEDDING_CONFIG.couple.groom;
  const brideName = WEDDING_CONFIG.couple.bride;

  const QUESTIONS: Question[] = [
    {
      id: 1,
      question: 'Who takes longer to get ready for a grand palace gala?',
      category: 'Wedding Style & Preparation',
      groomVoteAnswer: 'bride',
      brideVoteAnswer: 'bride',
      groomComment: 'Haha 100% true! Do you know how many pins it takes to secure a royal bridal dupatta?!',
      brideComment: 'Hey! Perfection takes patience! But in my defense, your turban took 40 minutes to wrap too!',
    },
    {
      id: 2,
      question: 'Who confessed their feelings and said "I love you" first?',
      category: 'Romantic Milestones',
      groomVoteAnswer: 'groom',
      brideVoteAnswer: 'groom',
      groomComment: 'It was me! In the garden under the stars, I simply could not keep it to myself any longer.',
      brideComment: 'Aww, he was so nervous his voice was trembling! It was the sweetest moment of my life.',
    },
    {
      id: 3,
      question: 'Who is more likely to finish the entire pot of midnight Dum Biryani?',
      category: 'Feast & Foodies',
      groomVoteAnswer: 'groom',
      brideVoteAnswer: 'groom',
      groomComment: 'Guilty as charged! When that Awadhi saffron aroma hits at 2 AM, resistance is impossible!',
      brideComment: 'I literally had to hide the second plate in the fridge so we would have lunch tomorrow!',
    },
    {
      id: 4,
      question: 'Who is the better driver when navigating the royal motorcade?',
      category: 'Palace Cruising',
      groomVoteAnswer: 'groom',
      brideVoteAnswer: 'bride',
      groomComment: 'I drive the cruiser bike and the limousine like a pro! Clean racing lines only.',
      brideComment: 'Excuse me?! Who successfully parallel parked the SUV between the two marble columns?!',
    },
    {
      id: 5,
      question: 'Who gets more emotional during heartfelt family wedding du’as?',
      category: 'Heartfelt Tears & Love',
      groomVoteAnswer: 'bride',
      brideVoteAnswer: 'groom',
      groomComment: 'She cried tears of pure joy when her grandmother gave her the heirloom bridal pendant!',
      brideComment: 'Look who is talking! You were hiding behind your tissue box during the Nikah vows!',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, 'groom' | 'bride'>>({});
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = QUESTIONS[currentIndex];

  const handleChoose = (choice: 'groom' | 'bride') => {
    if (showAnswerFeedback) return;

    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: choice }));
    setShowAnswerFeedback(true);
    palaceAudio.playRandomChime();

    // Check consensus
    const isMatch = choice === currentQ.groomVoteAnswer || choice === currentQ.brideVoteAnswer;
    if (isMatch) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ffd055', '#2ec4b6', '#ffffff'],
      });
    }
  };

  const handleNext = () => {
    setShowAnswerFeedback(false);
    if (currentIndex + 1 < QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
      onTriviaCompleted?.(score);
      palaceAudio.playRandomChime();
      confetti({
        particleCount: 130,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#ffd055', '#e63946', '#ffffff', '#2ec4b6'],
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setUserAnswers({});
    setShowAnswerFeedback(false);
    setIsFinished(false);
    setScore(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031411] border-2 border-palace-gold/70 rounded-3xl p-5 sm:p-8 shadow-gold-glow text-palace-ivory my-auto overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Ribbon */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-palace-gold/20 border border-palace-gold/40 text-[10px] font-bold text-palace-gold uppercase tracking-widest mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Royal Couple Fun Trivia & Shoe Game</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-palace-ivory drop-shadow-sm">
            Who is Most Likely To...?
          </h2>
          <p className="text-[11px] text-palace-ivory-muted font-serif italic">
            Test how well you know {groomName} & {brideName}!
          </p>
        </div>

        {/* Quiz Body */}
        {!isFinished ? (
          <div>
            {/* Progress Bar & Question Category */}
            <div className="flex items-center justify-between text-xs text-palace-gold mb-2 font-semibold">
              <span className="uppercase tracking-wider text-[10px] text-palace-ivory-muted">
                {currentQ.category}
              </span>
              <span>
                Question {currentIndex + 1} of {QUESTIONS.length}
              </span>
            </div>

            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mb-5 border border-palace-gold/20">
              <div
                className="h-full bg-gradient-to-r from-palace-gold to-[#f5ce62] transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#031d17] border border-palace-gold/40 text-center mb-5 shadow-inner">
              <p className="font-serif text-base sm:text-lg font-bold text-palace-ivory leading-relaxed">
                "{currentQ.question}"
              </p>
            </div>

            {/* Interactive Shoe Choice Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {/* Groom Button */}
              <button
                disabled={showAnswerFeedback}
                onClick={() => handleChoose('groom')}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 group ${
                  userAnswers[currentQ.id] === 'groom'
                    ? 'bg-palace-gold/30 border-palace-gold shadow-gold-glow scale-[1.02]'
                    : 'bg-black/40 border-palace-gold/30 hover:border-palace-gold/80 hover:bg-black/60 active:scale-95'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#faf7f0] border-2 border-palace-gold flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform">
                  👑
                </div>
                <div className="text-center">
                  <span className="text-xs uppercase font-bold tracking-wider text-palace-gold block">
                    The Groom
                  </span>
                  <span className="text-sm font-serif font-bold text-palace-ivory">
                    {groomName}
                  </span>
                </div>
              </button>

              {/* Bride Button */}
              <button
                disabled={showAnswerFeedback}
                onClick={() => handleChoose('bride')}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 group ${
                  userAnswers[currentQ.id] === 'bride'
                    ? 'bg-palace-gold/30 border-palace-gold shadow-gold-glow scale-[1.02]'
                    : 'bg-black/40 border-palace-gold/30 hover:border-palace-gold/80 hover:bg-black/60 active:scale-95'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#8b1020] border-2 border-palace-gold flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform">
                  👰
                </div>
                <div className="text-center">
                  <span className="text-xs uppercase font-bold tracking-wider text-palace-gold block">
                    The Bride
                  </span>
                  <span className="text-sm font-serif font-bold text-palace-ivory">
                    {brideName}
                  </span>
                </div>
              </button>
            </div>

            {/* Couple's Live Banter & Reveal Box */}
            {showAnswerFeedback && (
              <div className="p-4 rounded-2xl bg-black/50 border border-palace-gold/40 mb-4 animate-fade-in space-y-2.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-palace-gold">
                  <PartyPopper className="w-4 h-4 text-palace-gold" />
                  <span>The Royal Couple's Verdict:</span>
                </div>
                <div className="pl-2 border-l-2 border-palace-gold/40 space-y-2">
                  <p className="text-palace-ivory/95">
                    <span className="font-bold text-palace-gold">👑 {groomName}: </span>
                    "{currentQ.groomComment}"
                  </p>
                  <p className="text-palace-ivory/95">
                    <span className="font-bold text-[#ff758f]">👰 {brideName}: </span>
                    "{currentQ.brideComment}"
                  </p>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-palace-gold to-[#f5ce62] text-palace-dark font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-md"
                >
                  {currentIndex + 1 < QUESTIONS.length ? 'Next Question →' : 'View Final Score 🏆'}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Final Results Screen */
          <div className="text-center py-2 animate-fade-in">
            <div className="w-20 h-20 rounded-full mx-auto mb-3 bg-palace-gold/20 border-2 border-palace-gold flex items-center justify-center text-3xl shadow-gold-glow">
              🏆
            </div>

            <span className="text-[10px] font-bold uppercase tracking-widest text-palace-gold px-3 py-1 rounded-full bg-palace-gold/15 border border-palace-gold/30">
              Celebration Completed!
            </span>

            <h3 className="font-display text-2xl font-bold text-palace-ivory mt-2">
              {score >= 4 ? 'Royal Palace Matchmaker' : 'Joyful Royal Guest'}
            </h3>

            <p className="text-xs text-palace-ivory-muted max-w-xs mx-auto mt-1 mb-5">
              You matched {score} of {QUESTIONS.length} fun predictions with {groomName} & {brideName}!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              {onTriggerFireworks && (
                <button
                  onClick={() => {
                    palaceAudio.playInteractionFeedback();
                    onTriggerFireworks();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#8b1020] text-palace-ivory font-bold text-xs tracking-wider border border-palace-gold/50 hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>🎆</span>
                  <span>Launch Stage Fireworks!</span>
                </button>
              )}

              <button
                onClick={handleRestart}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory-muted hover:text-palace-ivory text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Play Again</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-palace-gold text-palace-dark font-display font-bold text-xs uppercase tracking-wider hover:bg-palace-gold-light transition-all"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
