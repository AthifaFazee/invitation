import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { WeddingTeam } from '../../types';
import { X, Sparkles, Trophy, Coins, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface JootaChupaiModalProps {
  team: WeddingTeam;
  alreadyClaimed: boolean;
  onClaimReward: (choiceLabel: string) => void;
  onClose: () => void;
}

const BRIDE_RANSOM_OPTIONS = [
  {
    id: 'coins',
    emoji: '🪙',
    title: '500 Royal Gold Coins & Saffron Mithai',
    subtitle: 'Classic royal demand — pay up to step off the stage!',
    outcome: 'The Groom’s squad chuckled and paid the golden mithai ransom in style!',
  },
  {
    id: 'serenade',
    emoji: '🎤',
    title: 'Sing a Romantic Nasheed on Stage',
    subtitle: 'All guests witness a sweet melody in exchange for the Jootis!',
    outcome: 'The Groom delivered a charming poetic verse and won applause across the courtyard!',
  },
  {
    id: 'hugs',
    emoji: '🤝',
    title: 'Peace Treaty with Infinite Du’as',
    subtitle: 'Return the embroidered shoes gracefully with boundless love!',
    outcome: 'Both squads cheered and embraced under a shower of rose petals!',
  },
];

const GROOM_RESCUE_OPTIONS = [
  {
    id: 'sneak',
    emoji: '🕶️',
    title: 'Mission Stealth: Slip Back to the Throne',
    subtitle: 'Rescue the golden Jootis unseen before the bridesmaids notice!',
    outcome: 'Agent Ladkewale mission accomplished — the Groom’s Jootis are back safe and shining!',
  },
  {
    id: 'treat',
    emoji: '🎁',
    title: 'Groom Squad Peace Offering of Perfumes',
    subtitle: 'Return proudly while gifting rose attar & chocolates to Team Bride!',
    outcome: 'A noble gesture that earned cheers and smiles from the entire banquet!',
  },
  {
    id: 'celebrate',
    emoji: '🏆',
    title: 'Victory Cheer for Team Groom!',
    subtitle: 'Raise the rescued golden Jootis high for +150 Rally Points!',
    outcome: 'The Palace Courtyard erupted in celebration for Team Groom!',
  },
];

export const JootaChupaiModal: React.FC<JootaChupaiModalProps> = ({
  team,
  alreadyClaimed,
  onClaimReward,
  onClose,
}) => {
  const [resolvedOutcome, setResolvedOutcome] = useState<string | null>(null);
  const options = team === 'bride' ? BRIDE_RANSOM_OPTIONS : GROOM_RESCUE_OPTIONS;

  const handleSelectOption = (opt: (typeof options)[number]) => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.playFireworksSound();

    confetti({
      particleCount: 120,
      spread: 95,
      origin: { y: 0.55 },
      colors:
        team === 'bride'
          ? ['#f472b6', '#ffd055', '#ffffff', '#e63946']
          : ['#ffd055', '#16baa3', '#ffffff', '#edd28c'],
    });

    setResolvedOutcome(opt.outcome);
    if (!alreadyClaimed) {
      onClaimReward(opt.title);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl my-auto bg-gradient-to-b from-[#062c24] via-[#093c31] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-4 sm:p-7 shadow-gold-glow text-center">
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-1.5 text-palace-gold">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="text-[11px] uppercase tracking-[0.24em] font-semibold">
            Joota Chupai Treasure Hunt
          </span>
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>

        {/* Shoe Showcase Badge */}
        <div className="inline-flex items-center justify-center gap-3 px-4 py-2 rounded-2xl bg-black/35 border border-palace-gold/40 my-2">
          <span className="text-3xl sm:text-4xl">👞✨</span>
          <div className="text-left">
            <div className="font-display text-sm sm:text-base font-bold text-palace-gold">
              The Groom’s Royal Golden Jootis!
            </div>
            <div className="text-[11px] text-palace-ivory-muted">
              {team === 'bride'
                ? 'Team Bride (Ladkiwale) Discovery'
                : 'Team Groom (Ladkewale) Rescue'}
            </div>
          </div>
        </div>

        {!resolvedOutcome && !alreadyClaimed ? (
          <>
            <h3 className="font-display text-lg sm:text-2xl font-bold text-palace-ivory mt-1">
              {team === 'bride'
                ? 'Aha! You Found the Hidden Wedding Shoes!'
                : 'Quick! You Rescued the Groom’s Shoes!'}
            </h3>
            <p className="text-xs sm:text-sm text-palace-ivory-muted max-w-md mx-auto mt-1 mb-4">
              {team === 'bride'
                ? `Hidden tucked away behind the palms for ${WEDDING_CONFIG.couple.groom}! Choose your playful Joota Chupai demand to score +150 points for Team Bride:`
                : `You spotted the secret hiding spot before anyone else! Choose how ${WEDDING_CONFIG.couple.groom}'s squad celebrates for +150 points:`}
            </p>

            <div className="space-y-2.5 text-left mb-4">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  className="w-full flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl bg-black/35 border border-palace-gold/30 hover:border-palace-gold hover:bg-palace-emerald/60 transition-all text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-palace-gold/15 border border-palace-gold/40 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                    {opt.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-xs sm:text-sm font-bold text-palace-ivory">
                      {opt.title}
                    </div>
                    <div className="text-[11px] text-palace-ivory-muted">{opt.subtitle}</div>
                  </div>
                  <Coins className="w-4 h-4 text-palace-gold shrink-0 opacity-75 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="py-3 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-palace-emerald border-2 border-palace-gold text-palace-gold flex items-center justify-center mx-auto mb-3 shadow-gold-glow">
              <Trophy className="w-7 h-7" />
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-palace-gold mb-1">
              {alreadyClaimed && !resolvedOutcome
                ? 'Joota Chupai Treasure Claimed!'
                : '+150 Team Points Awarded!'}
            </h3>
            <p className="text-xs sm:text-sm text-palace-ivory max-w-md mx-auto mb-5 leading-relaxed">
              {resolvedOutcome ||
                'The legendary Golden Jooti hunt in the Moonlight Garden has already been completed with joyful laughter!'}
            </p>

            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onClose();
              }}
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Return to Celebration</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
