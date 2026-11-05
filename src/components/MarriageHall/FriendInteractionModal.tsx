import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Heart, Sparkles, MessageCircle, Smile, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

export type FriendType = 'bride_friend' | 'groom_friend';

interface FriendInteractionModalProps {
  friendType: FriendType;
  onClose: () => void;
}

export const FriendInteractionModal: React.FC<FriendInteractionModalProps> = ({
  friendType,
  onClose,
}) => {
  const [selectedResponse, setSelectedResponse] = useState<string | null>(null);

  const isBrideSide = friendType === 'bride_friend';

  const friendData = isBrideSide
    ? {
        name: "Zainab",
        role: "Bride's Maid of Honor & Best Friend",
        attire: "Rose-Gold & Emerald Festive Gown",
        greeting:
          "As-salamu alaykum and welcome! Ahlan wa Sahlan! We are so overjoyed and blessed that you could join us today. The bride looks absolutely radiant, and her heart is full of gratitude knowing our dearest friends and family are gathered here under Allah's blessings.",
        options: [
          {
            text: "Please convey our warmest love and heartfelt du'as to the bride!",
            reply:
              "JazakAllahu Khair! I will personally deliver your sweet congratulations to her right now in the bridal suite. It will bring the biggest smile to her face!",
          },
          {
            text: "Where do you recommend I begin exploring the palace?",
            reply:
              "Definitely walk through the Moonlight Garden to read their love story chapters, then stop by the Memory Gallery! And don't forget to write your du'a on the sacred blessing desk inside the Nikah Hall!",
          },
          {
            text: "Thank you for the warm welcome, Zainab! Mubarak to both families!",
            reply:
              "Khair Mubarak! Please step inside, savor some warm saffron kahwah, and enjoy every moment of this blessed day!",
          },
        ],
      }
    : {
        name: "Farhan",
        role: "Groom's Best Man & Childhood Friend",
        attire: "Ivory & Gold Raw Silk Sherwani",
        greeting:
          "Wa alaykumu s-salam wa rahmatullah! Welcome, our honored guest! Brother, the groom has been glowing with joy all morning. He is so eager to see everyone and celebrate this beautiful new chapter in faith and companionship.",
        options: [
          {
            text: "Send my warmest congratulations to the groom! May Allah shower them with barakah!",
            reply:
              "Ameen, brother! He will be so thrilled you're here. We've watched their journey from the start, and seeing them unite in Nikah is a true blessing.",
          },
          {
            text: "The palace looks incredible! What can we expect at the feast?",
            reply:
              "You're in for a royal treat! The banquet hall in the South wing features slow-cooked Awadhi Dum Biryani, Shahi Korma, and Shahi Tukda with edible gold! Make sure to inspect the menu card at the dining tables!",
          },
          {
            text: "Thank you Farhan! BarakAllahu feekum, excited to celebrate with you all!",
            reply:
              "Wa feekum barakAllah! Come right on in, take a seat near the stage, and let us know if you need anything at all!",
          },
        ],
      };

  const handleOptionClick = (reply: string) => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.playRandomChime();
    setSelectedResponse(reply);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#ffd055', '#16baa3', '#ffffff', '#e0a996'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-6 sm:p-8 shadow-gold-glow text-center my-6">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
          <Smile className="w-4 h-4 text-palace-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">
            Royal Wedding Welcome Party
          </span>
          <Sparkles className="w-4 h-4 text-palace-gold" />
        </div>

        {/* Friend Avatar & Title */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-palace-emerald to-palace-gold p-0.5 mx-auto mb-3 shadow-md">
          <div className="w-full h-full rounded-full bg-[#062c24] flex items-center justify-center text-palace-gold font-display font-bold text-xl">
            {friendData.name[0]}
          </div>
        </div>

        <h3 className="font-display text-2xl font-bold text-palace-ivory mb-0.5">
          {friendData.name}
        </h3>
        <p className="text-xs text-palace-gold font-medium mb-4">
          {friendData.role}
        </p>

        {/* Friendly Greeting Speech Bubble */}
        <div className="p-4 rounded-2xl bg-black/35 border border-palace-gold/30 text-xs sm:text-sm text-palace-ivory leading-relaxed font-light mb-6 text-left relative">
          <p className="italic font-serif">"{friendData.greeting}"</p>
        </div>

        {/* Options / Reply Section */}
        {!selectedResponse ? (
          <div className="space-y-2.5 text-left mb-4">
            <div className="text-[11px] font-semibold text-palace-gold uppercase tracking-wider mb-1">
              Select Your Response:
            </div>
            {friendData.options.map((opt, idx) => (
              <button
                key={`opt-${idx}`}
                onClick={() => handleOptionClick(opt.reply)}
                className="w-full text-left p-3 rounded-xl bg-black/30 border border-emerald-900/60 hover:border-palace-gold/60 hover:bg-palace-emerald/60 text-xs text-palace-ivory transition-all group flex items-start gap-2.5"
              >
                <MessageCircle className="w-4 h-4 text-palace-gold mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>{opt.text}</span>
              </button>
            ))}
          </div>
        ) : (
          /* Response Display */
          <div className="p-4 rounded-2xl bg-palace-emerald/70 border border-palace-gold/40 text-left text-xs sm:text-sm text-palace-ivory mb-6 animate-fade-in space-y-3">
            <div className="flex items-center gap-2 text-palace-gold font-semibold text-xs">
              <Gift className="w-4 h-4" />
              <span>{friendData.name}'s Warm Reply:</span>
            </div>
            <p className="font-serif italic leading-relaxed text-palace-gold-light">
              "{selectedResponse}"
            </p>
            <div className="pt-2 text-right">
              <button
                onClick={() => {
                  palaceAudio.playInteractionFeedback();
                  onClose();
                }}
                className="px-6 py-2 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 transition-all"
              >
                Enter The Palace
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="text-xs text-palace-ivory-muted hover:text-palace-gold transition-colors"
        >
          Close Greeting
        </button>
      </div>
    </div>
  );
};
