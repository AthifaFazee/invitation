import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Heart, Sparkles, MessageCircle, Smile, Users, Camera, Coffee, Utensils, Music } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

export type FriendType = 'bride_friend' | 'groom_friend';

interface SquadMember {
  id: string;
  name: string;
  role: string;
  badge: string;
  greeting: string;
  options: { text: string; reply: string }[];
}

const BRIDE_SQUAD: SquadMember[] = [
  {
    id: 'zainab',
    name: 'Zainab',
    role: "Bride's Maid of Honor & Sister",
    badge: '👑 Chief Bridesmaid',
    greeting:
      "As-salamu alaykum and welcome! Ahlan wa Sahlan! We are so overjoyed that you could join us today. The bride looks absolutely breathtaking in her royal emerald and gold attire. Her heart is so full seeing our dearest friends and family gathered here under Allah's blessings!",
    options: [
      {
        text: "Please convey our warmest love and heartfelt du'as to the bride!",
        reply:
          "JazakAllahu Khair! I will personally deliver your sweet congratulations to her right now in the bridal suite. It will bring the biggest smile to her face!",
      },
      {
        text: "Where do you recommend I begin exploring the palace?",
        reply:
          "Definitely stroll through the Moonlight Garden to read their love story chapters, then visit the Memory Gallery! And don't forget to write your du'a on the sacred blessing desk inside the Nikah Hall!",
      },
      {
        text: "Mubarak to both families, Zainab! What a magnificent celebration!",
        reply:
          "Khair Mubarak! Please step inside, savor some warm saffron kahwah, and enjoy every blessed moment!",
      },
    ],
  },
  {
    id: 'aisha',
    name: 'Aisha',
    role: 'Stylist & Bridal Henna Artist',
    badge: '✨ Henna Artist',
    greeting:
      "Marhaban! Look at the intricate bridal mehndi! We spent 6 hours designing Arabic floral patterns, mandalas, and hidden initials on the bride's palms. She was so patient and glowing the entire time!",
    options: [
      {
        text: "Did you hide the groom's name in the henna design?",
        reply:
          "Hahaha yes, absolutely! It's cleverly woven into the peacock feather pattern on her left wrist. The groom has to find it during the reception games!",
      },
      {
        text: "The bridal attire looks stunning! Who chose the emerald and gold theme?",
        reply:
          "The bride designed the color palette herself! Emerald green symbolizes vitality and modesty in Islamic tradition, paired with royal gold zardozi embroidery from artisan weavers.",
      },
    ],
  },
  {
    id: 'fatima',
    name: 'Fatima',
    role: 'The Witty Banter Friend',
    badge: '🌸 Banter Queen',
    greeting:
      "As-salamu alaykum! Welcome to the Bride Squad's territory! Let me tell you a secret: Farhan and the groom's gang think they can walk in easily, but we've got the shoe theft negotiation and gateway challenges completely planned out!",
    options: [
      {
        text: "How much are you planning to negotiate for the groom's shoes?",
        reply:
          "Let's just say Tariq and Farhan better have their wallets ready! We're accepting sweets, gold coins, or heartfelt promises to treat our girl like a queen forever!",
      },
      {
        text: "The groom's squad is looking pretty confident outside!",
        reply:
          "Confidence is good, but our bride squad has 100% sisterhood power! We've prepared a grand flower petal shower as soon as the Baraat approaches!",
      },
    ],
  },
  {
    id: 'maryam',
    name: 'Maryam',
    role: 'The Gentle Poet Cousin',
    badge: '📿 Poet & Du\'a Lead',
    greeting:
      "Wa alaykum as-salam, honored guest. 'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy' (Surah Ar-Rum 30:21). May their home be filled with sakina and light.",
    options: [
      {
        text: "Such a beautiful Quranic ayah. Ameen to your du'a!",
        reply:
          "Ameen, ya Rabb. Take one of these fresh Arabian jasmine gajras for your wrist — their sweet fragrance reminds us of paradise.",
      },
      {
        text: "How are the families feeling right now?",
        reply:
          "Both parents have tears of pure joy in their eyes. Seeing two righteous souls come together in love for the sake of Allah is the greatest gift parents can witness.",
      },
    ],
  },
  {
    id: 'sana',
    name: 'Sana',
    role: 'The Wedding Photographer Friend',
    badge: '📸 Photo Enthusiast',
    greeting:
      "Say Cheese! Smile! Look at that golden hour sunlight bouncing off the palace arches! I'm capturing candid polaroids of all our beloved guests for the bride's secret memory scrapbook!",
    options: [
      {
        text: "Take a photo of me welcoming the guests at the gate!",
        reply:
          "Snap! Perfect! That smile is radiant! I'm sticking this right next to the entrance chapter in the leather guest album!",
      },
      {
        text: "Where is the best photo spot inside the venue?",
        reply:
          "The illuminated grand throne dais under the cascading floral arch, and the reflective pool in the Moonlight Garden at twilight!",
      },
    ],
  },
];

const GROOM_SQUAD: SquadMember[] = [
  {
    id: 'farhan',
    name: 'Farhan',
    role: "Groom's Best Man & Childhood Friend",
    badge: '👑 Best Man & Wingman',
    greeting:
      "Wa alaykumu s-salam wa rahmatullah! Welcome, my brother! The groom has been glowing with pure excitement all morning. He is so eager to see everyone and celebrate this beautiful new chapter in faith and companionship.",
    options: [
      {
        text: "Send my warmest congratulations to the groom! May Allah shower them with barakah!",
        reply:
          "Ameen, brother! He will be so thrilled you're here. We've watched their journey from the start, and seeing them unite in Nikah is a true blessing.",
      },
      {
        text: "The palace looks incredible! What can we expect at the feast?",
        reply:
          "You're in for a royal feast! Slow-cooked Awadhi Dum Biryani, Shahi Korma, and Shahi Tukda with edible gold! Make sure to inspect the menu card at the dining tables!",
      },
      {
        text: "Mubarak Farhan! You and the boys are looking sharp in your sherwanis!",
        reply:
          "Shukran brother! We had bespoke silk sherwanis tailored just for today. Come right on in and celebrate with us!",
      },
    ],
  },
  {
    id: 'tariq',
    name: 'Tariq',
    role: 'The Energetic Hype Man',
    badge: '⚡ Dhol & Hype Leader',
    greeting:
      "YALLA! WELCOME TO THE WEDDING OF THE CENTURY! The energy today is off the charts! We've got the dhol beats lined up, the baraat is hyped, and we're ready to dance the groom all the way to the stage!",
    options: [
      {
        text: "Are you ready for the Bride Squad's entrance challenge at the door?",
        reply:
          "Hahaha, Zainab and Fatima think they can stop the boys gang?! We came prepared with bags of imported sweets and rosewater! Nobody hypes a wedding like us!",
      },
      {
        text: "Teach me the signature groom squad celebration move!",
        reply:
          "Easy: One hand adjusting your golden turban, one hand offering salaams, and a huge genuine smile from ear to ear!",
      },
    ],
  },
  {
    id: 'bilal',
    name: 'Bilal',
    role: 'Attar & Fragrance Specialist',
    badge: '🌹 Royal Attar Master',
    greeting:
      "As-salamu alaykum! Hold out your wrist, brother! I have an exclusive 20-year aged Taif Rose and Cambodian Royal Oud oil blended specifically for this royal wedding ceremony. Pure sunnah and heavenly fragrance!",
    options: [
      {
        text: "Masha'Allah, that fragrance is incredible! What are the notes?",
        reply:
          "Top notes of Turkish rose and crisp bergamot, a warm heart of amber and saffron, resting on deep velvety agarwood. A fragrance worthy of kings!",
      },
      {
        text: "Did the groom wear this same attar today?",
        reply:
          "Yes! We made sure he was doused in it before he put on his ivory sherwani. The whole stage is going to smell like a garden of Jannah!",
      },
    ],
  },
  {
    id: 'omar',
    name: 'Omar',
    role: 'Car & Cruiser Bike Enthusiast',
    badge: '🏎️ Ride Specialist',
    greeting:
      "Salaam brother! Did you see the Rolls-Royce Limousine parked out front with fresh red roses? And the groom's 650cc Royal Cruiser motorbike? We spent all afternoon polishing the chrome and tying satin ribbons!",
    options: [
      {
        text: "Who got to drive the luxury wedding car here?",
        reply:
          "I drove the convoy escort! Cruising up the grand driveway with the wedding ribbons fluttering in the breeze was pure royalty!",
      },
      {
        text: "Is the groom riding the bike after the Nikah?",
        reply:
          "That's the plan for the grand send-off! The groom and his bride are doing a celebratory victory lap around the palace fountain!",
      },
    ],
  },
  {
    id: 'zayd',
    name: 'Zayd',
    role: 'Banquet & Feasting Mastermind',
    badge: '🍲 Feast Mastermind',
    greeting:
      "Welcome, welcome! As the designated food ambassador of the Groom Squad, let me assure you: nobody leaves this wedding hungry! We have 8 courses of authentic Mughlai and Middle Eastern cuisine waiting inside!",
    options: [
      {
        text: "What dessert should I save room for?",
        reply:
          "Do NOT miss the Shahi Tukda dipped in saffron rabri with silver vark, or the warm saffron Kashmiri Kahwah with crushed almonds!",
      },
      {
        text: "Where is the dining pavilion located?",
        reply:
          "Head through the central courtyard past the octagonal fountain and look for the South Dining Pavilion with the grand banquet tables!",
      },
    ],
  },
];

interface FriendInteractionModalProps {
  friendType: FriendType;
  onClose: () => void;
}

export const FriendInteractionModal: React.FC<FriendInteractionModalProps> = ({
  friendType,
  onClose,
}) => {
  const isBrideSide = friendType === 'bride_friend';
  const squad = isBrideSide ? BRIDE_SQUAD : GROOM_SQUAD;

  const [selectedMemberId, setSelectedMemberId] = useState<string>(squad[0].id);
  const [selectedResponse, setSelectedResponse] = useState<string | null>(null);

  const currentMember = squad.find((m) => m.id === selectedMemberId) || squad[0];

  const handleMemberChange = (id: string) => {
    palaceAudio.playInteractionFeedback();
    setSelectedMemberId(id);
    setSelectedResponse(null);
  };

  const handleOptionClick = (reply: string) => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.playRandomChime();
    setSelectedResponse(reply);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.65 },
      colors: isBrideSide
        ? ['#ffd055', '#16baa3', '#ffffff', '#e0a996', '#9c274b']
        : ['#ffd055', '#14213d', '#ffffff', '#edd490', '#66101f'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-6 sm:p-8 shadow-gold-glow text-center my-6">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Squad Title Header */}
        <div className="flex items-center justify-center gap-2 mb-1 text-palace-gold">
          <Users className="w-5 h-5 text-palace-gold animate-bounce" />
          <span className="text-xs tracking-widest uppercase font-semibold text-palace-gold/90">
            {isBrideSide ? "Bride's Welcoming Squad (Ladkiwale)" : "Groom's Welcoming Squad (Ladkewale)"}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-palace-gold mb-1">
          {isBrideSide ? "The Bride's Friends Gang" : "The Groom's Friends Gang"}
        </h3>
        <p className="text-xs text-palace-gold/70 mb-4">
          Select any squad member to chat and hear their wedding banter!
        </p>

        {/* Squad Member Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-5">
          {squad.map((member) => {
            const isSelected = member.id === selectedMemberId;
            return (
              <button
                key={member.id}
                onClick={() => handleMemberChange(member.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                  isSelected
                    ? 'bg-palace-gold text-[#031311] border-palace-gold font-bold shadow-md scale-105'
                    : 'bg-black/40 text-palace-ivory/80 border-palace-gold/30 hover:border-palace-gold hover:text-palace-gold'
                }`}
              >
                {member.name}
              </button>
            );
          })}
        </div>

        {/* Active Friend Profile Card */}
        <div className="bg-black/35 border border-palace-gold/30 rounded-2xl p-4 sm:p-5 text-left mb-5">
          <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-palace-gold/20">
            <div>
              <h4 className="text-lg font-serif font-bold text-palace-ivory flex items-center gap-2">
                {currentMember.name}
                <span className="text-[11px] font-sans font-normal px-2 py-0.5 rounded-full bg-palace-gold/20 text-palace-gold border border-palace-gold/30">
                  {currentMember.badge}
                </span>
              </h4>
              <p className="text-xs text-palace-gold/70">{currentMember.role}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-palace-ivory/90 leading-relaxed italic">
            "{currentMember.greeting}"
          </p>
        </div>

        {/* Interactive Response Banner (if selected) */}
        {selectedResponse && (
          <div className="mb-5 p-4 rounded-2xl bg-palace-gold/15 border border-palace-gold/40 text-left animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-bold text-palace-gold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
              <span>{currentMember.name}'s Response:</span>
            </div>
            <p className="text-xs sm:text-sm text-palace-ivory leading-relaxed font-sans">
              {selectedResponse}
            </p>
          </div>
        )}

        {/* Chat / Interaction Options */}
        <div className="space-y-2 mb-4">
          <p className="text-xs font-semibold text-palace-gold/80 text-left uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-palace-gold" />
            <span>Ask or Say Something:</span>
          </p>
          {currentMember.options.map((option, idx) => (
            <button
              key={`opt-${idx}`}
              onClick={() => handleOptionClick(option.reply)}
              className="w-full text-left p-3 rounded-xl bg-black/40 hover:bg-palace-gold/20 border border-palace-gold/25 hover:border-palace-gold text-xs sm:text-sm text-palace-ivory hover:text-palace-gold transition-all duration-200 flex items-center justify-between gap-3 group"
            >
              <span>{option.text}</span>
              <span className="text-palace-gold/60 group-hover:text-palace-gold font-bold text-xs">
                💬
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Dismiss Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-palace-gold/90 to-yellow-500 text-[#031311] font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-md"
        >
          Proceed to Palace & Explore
        </button>
      </div>
    </div>
  );
};
