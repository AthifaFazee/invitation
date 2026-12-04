import React, { useState, useEffect, useMemo } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { GuestSharedMember } from '../../config/brideSidePeople';
import { X, Heart, Sparkles, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

export type FriendType = 'bride_friends' | 'bride_family';

export interface SquadMember {
  id: string;
  name: string;
  relationship: string;
  role: string;
  badge: string;
  greeting: string;
  heartWish: string;
  bondStory: string;
  options: { text: string; reply: string }[];
}

const getBrideFriends = (groomName: string, brideName: string): SquadMember[] => [
  {
    id: 'sai',
    name: 'Sai',
    relationship: 'Friend',
    role: "Bride's Best Friend",
    badge: '🌸 Bride Bestie',
    greeting:
      `Welcome, dear guest! Pull up a chair at our table — my heart is overflowing seeing ${brideName} look so radiant today. Come share in the warmth, laughter, and heartfelt wishes we've gathered for ${brideName} & ${groomName}!`,
    heartWish:
      `Dearest ${brideName} & ${groomName}, watching my best friend step into forever with someone who treasures her soul is the greatest gift. May your marriage always keep that spark of best-friendship alive — quiet glances across crowded rooms, unshakable patience on hard days, endless laughter, and a love that only grows softer and deeper with every season.`,
    bondStory:
      `Through every late-night heart-to-heart, crazy dream, and milestone, ${brideName} and I have been inseparable. Seeing the calm, genuine joy ${groomName} brings to her eyes tells us everything we ever prayed for her future.`,
    options: [
      {
        text: `Sai, what makes ${brideName} & ${groomName}'s bond so special to you?`,
        reply:
          `It's the way they listen to each other with so much respect and kindness. Even in the busiest wedding moments, one smile between them turns everything peaceful. Please pass along our warmest love when you meet them on stage!`,
      },
      {
        text: 'Send Sai’s heartfelt wishes along to the couple!',
        reply:
          `Thank you so much for carrying our love to ${brideName} & ${groomName}! Make sure you visit the Du'a Sanctuary and stage to add your own blessing to their forever! 🌸`,
      },
    ],
  },
  {
    id: 'mufi',
    name: 'Mufi',
    relationship: 'Friend',
    role: "Bride's Close Friend",
    badge: '💖 Forever Friend',
    greeting:
      `Hello and welcome to the Bride's table! So happy you stopped by to celebrate with us — take a sip of saffron tea and let me share how proud and emotional we all feel today!`,
    heartWish:
      `To our dearest ${brideName} and ${groomName} — from old inside jokes and endless memories to watching you build a home together, my heart is so full. May your days be filled with gentle understanding, laughter that heals every tired evening, and a lifetime of choosing each other with grace and warmth.`,
    bondStory:
      `I have known ${brideName} through every season of life, and she has the kindest, most loyal heart. Knowing she has found a partner in ${groomName} who matches that warmth makes today feel like a true fairytale.`,
    options: [
      {
        text: 'What is your favorite memory with the bride before the big day?',
        reply:
          `Every time we got together over food and endless laughter! Even during wedding prep, seeing ${brideName} light up whenever ${groomName} checked on her melted all of our hearts.`,
      },
      {
        text: 'Any message you want every guest to know today?',
        reply:
          `Just that every smile in this hall is a prayer for their happiness! Don't forget to greet ${brideName}'s sisters and family at the neighboring tables too!`,
      },
    ],
  },
  {
    id: 'alru',
    name: 'Alru',
    relationship: 'Friend',
    role: "Bride's Dear Friend",
    badge: '✨ Soul Sister',
    greeting:
      `Hey there, honored guest! We're so thrilled to have you celebrating ${brideName}'s happiest day with us. Ready to hear our favorite blessing for the bride and groom?`,
    heartWish:
      `Wishing ${brideName} & ${groomName} a love so safe, gentle, and radiant that even ordinary mornings feel like a celebration. May you always be each other's calmest shelter, loudest cheerleader, and favorite adventure — today, tomorrow, and for all the years to come.`,
    bondStory:
      `${brideName} is the friend who always shows up for everyone else with a full heart. Today, it's our turn to surround her and ${groomName} with all the joy, du'as, and celebration they so richly deserve.`,
    options: [
      {
        text: `How is the Bride's Squad feeling seeing ${brideName} on the stage?`,
        reply:
          `Honestly, half of us are smiling from ear to ear and the other half are holding back happy tears! She looks breathtaking, and ${groomName} couldn't look happier beside her.`,
      },
      {
        text: 'Where should we explore next in the palace?',
        reply:
          `Walk across to the Bride's Family tables to meet Asi, Thasni, Safri, Kuttapa, Rafeek, Syed, and the Uncles — their wishes for the couple will truly touch your heart!`,
      },
    ],
  },
  {
    id: 'rukku',
    name: 'Rukku',
    relationship: 'Friend',
    role: "Bride's Dearest Friend",
    badge: '🌷 Memory Keeper',
    greeting:
      `Welcome, welcome! It means the world to see friends and loved ones filling this palace with warmth. Come sit by our table and share in our joy for ${brideName} & ${groomName}!`,
    heartWish:
      `Dear ${brideName} & ${groomName}, seeing the peace and happiness in your eyes fills all of us with gratitude. May your life together be woven from countless small kindnesses, quiet strength, joyful travels, and memories that still make your eyes sparkle decades from now.`,
    bondStory:
      `Watching our dear ${brideName} glow like this is unforgettable. Every conversation we had about her dreams for the future led right here to this blessed union with ${groomName}.`,
    options: [
      {
        text: 'Rukku, what wish do you hold closest for their first year together?',
        reply:
          `May their first year be gentle, playful, and full of little discoveries — turning a new house into a home filled with laughter, good food, and endless affection!`,
      },
      {
        text: 'Can guests also sit at the table and leave their own wish?',
        reply:
          `Yes! Right behind our table are empty guest chairs — walk up and sit down to add your own name and heartfelt wish for ${brideName} & ${groomName}!`,
      },
    ],
  },
];

const getBrideFamily = (groomName: string, brideName: string): SquadMember[] => [
  {
    id: 'asi',
    name: 'Asi',
    relationship: 'Sister',
    role: "Bride's Sister",
    badge: '💐 Loving Sister',
    greeting:
      `As-salamu alaykum and welcome to our family table! Having you here to witness our sister ${brideName}'s wedding day fills our entire household with joy and gratitude.`,
    heartWish:
      `My dearest sister ${brideName} and brother ${groomName}, letting go of a sister's hand is the sweetest, most emotional moment of my life. Today our family doesn't lose a daughter or sister — we gain a wonderful brother in ${groomName}. May your home always overflow with tenderness, patience, laughter, and a love that forever feels like home.`,
    bondStory:
      `Growing up side by side with ${brideName}, sharing every childhood secret, laugh, and tear, nothing makes a sister's heart happier than seeing her cherished and respected the way ${groomName} cherishes her.`,
    options: [
      {
        text: 'Asi, how does it feel seeing your sister as a bride today?',
        reply:
          `My heart is bursting with pride and happy tears! She has always brought so much light into our home, and now she gets to build that same warmth with ${groomName}.`,
      },
      {
        text: 'Share a warm word with the Groom from the Bride’s sisters!',
        reply:
          `Dear ${groomName}, take good care of our girl's heart — she's a rare gem, and we're always right here cheering for both of you!`,
      },
    ],
  },
  {
    id: 'thasni',
    name: 'Thasni',
    relationship: 'Sister',
    role: "Bride's Sister",
    badge: '✨ Dearest Sister',
    greeting:
      `Welcome, dear guest! Look at how beautifully the palace glows tonight — almost as brightly as ${brideName}'s smile! Pull up a chair with us sisters.`,
    heartWish:
      `Dear ${brideName} & ${groomName}, from midnight kitchen talks and childhood memories to watching you begin this sacred chapter, my heart is overflowing with love for you both. May Allah bless your union with Sakina (peace), endless mercy, and hands that never let go through every high and low.`,
    bondStory:
      `As sisters, we've shared a thousand quiet moments that shaped who we are. Seeing ${brideName} step into marriage with someone so gentle and caring makes every prayer we ever whispered for her come true.`,
    options: [
      {
        text: 'What part of today’s celebration means the most to you, Thasni?',
        reply:
          `Seeing our whole family and ${brideName}'s closest friends smiling together under one roof — and of course, giving her the biggest sister hug before she walks into her new chapter!`,
      },
      {
        text: 'Did the sisters plan any playful Joota Chupai surprises?',
        reply:
          `Haha, of course! Check the Moonlight Garden if you haven't found the hidden golden Jootis yet — we sisters never go easy on the groom!`,
      },
    ],
  },
  {
    id: 'safri',
    name: 'Safri',
    relationship: 'Sister',
    role: "Bride's Sister",
    badge: '🌸 Beloved Sister',
    greeting:
      `Ahlan wa Sahlan! Thank you for bringing your smiles and blessings to ${brideName} & ${groomName}'s celebration. Let me share a sister's wish straight from the heart.`,
    heartWish:
      `To my sweet sister ${brideName} and dear ${groomName} — no matter how many miles or years lie ahead, your sisters will always be your loudest cheerleaders. Wishing you a marriage woven with deep friendship, shared prayers, joyful noise, and a love that grows softer and stronger every single year.`,
    bondStory:
      `Our house was never quiet with all of us sisters together! Knowing ${brideName} and ${groomName} are building a warm, joyful sanctuary of their own fills me with endless happiness.`,
    options: [
      {
        text: 'Safri, what will you miss most having your sister at home?',
        reply:
          `Our spontaneous laughter over nothing at all! Though knowing she's happy with ${groomName} — and only a phone call away — makes my heart completely at ease.`,
      },
      {
        text: 'Any blessing you’d like guests to say for the couple?',
        reply:
          `Just pray that Allah keeps their hearts gentle with one another and fills every corner of their life with barakah and laughter!`,
      },
    ],
  },
  {
    id: 'kuttapa',
    name: 'Kuttapa',
    relationship: 'Brother',
    role: "Bride's Brother",
    badge: '🛡️ Proud Brother',
    greeting:
      `Welcome, my friend! Glad you made it to the family table. Today is a huge milestone for our family — seeing our sister ${brideName} smile like this means everything to us brothers.`,
    heartWish:
      `To my sister ${brideName} and my new brother ${groomName}: for years I've looked out for my sister from the sidelines, and today, seeing the genuine respect and warmth in ${groomName}'s eyes gives me total peace. Brother, welcome to the family. Wishing you both unbreakable loyalty, strength through every storm, and a lifetime of happiness side by side.`,
    bondStory:
      `A brother's love isn't always full of long speeches — it's in the quiet pride of watching your sister find someone worthy of her kindness. Today, that pride fills my whole heart.`,
    options: [
      {
        text: 'Kuttapa, how do you feel welcoming the groom into the family?',
        reply:
          `${groomName} has earned our deepest respect from day one. Seeing how happy he makes ${brideName} tells me we couldn't have asked for a better brother-in-law!`,
      },
      {
        text: 'What advice does a brother give the newlyweds?',
        reply:
          `Always stay on the same team, laugh through the little things, and remember our doors and hearts are always wide open for you both!`,
      },
    ],
  },
  {
    id: 'rafeek',
    name: 'Rafeek',
    relationship: 'Brother',
    role: "Bride's Brother",
    badge: '👑 Caring Brother',
    greeting:
      `Salaam and welcome! Pull up a chair with us — we're celebrating our sister ${brideName} and ${groomName} in royal style tonight. Let me share a brother's wish from the heart.`,
    heartWish:
      `Dear ${brideName} & ${groomName}, as a brother you spend half your life teasing your sister and the other half quietly wishing her the whole world. Seeing her shine beside you today is priceless. May your life together be packed with joyful adventures, rock-solid companionship, laughter that echoes for decades, and blessings that never run dry!`,
    bondStory:
      `From childhood pranks to standing proudly beside her on her wedding day, watching ${brideName} step into this new chapter with ${groomName} is a memory our family will treasure forever.`,
    options: [
      {
        text: 'Rafeek, are the brothers ready for the grand feast and fireworks?',
        reply:
          `Always ready! Make sure you hit the Royal Fireworks on the stage and enjoy the biryani and shahi tukda — tonight we celebrate with full hearts!`,
      },
      {
        text: 'What makes you happiest looking at your sister today?',
        reply:
          `That peaceful, effortless smile she's wearing. When your sister is truly happy, every brother knows everything is right with the world.`,
      },
    ],
  },
  {
    id: 'mansoor',
    name: 'Mansoor',
    relationship: 'Uncle',
    role: "Bride's Uncle",
    badge: '🤲 Respected Uncle',
    greeting:
      `As-salamu alaykum, dear guest. May peace and blessings be upon you. Please sit with us elders for a moment — watching our beloved niece ${brideName} begin her marriage is a true blessing from Allah.`,
    heartWish:
      `My dear niece ${brideName} and dear ${groomName}, it feels like only yesterday we held our little girl in our arms, and today we watch her step gracefully into a new life. From an uncle's heart, I pray your home is forever sheltered by Allah's barakah, guided by wisdom, kindness, and patience, and blessed with lifelong harmony and affection.`,
    bondStory:
      `Elders carry a special kind of joy on wedding days — we remember every step of ${brideName}'s journey from childhood to today, and our hearts overflow with du'as for her and ${groomName}.`,
    options: [
      {
        text: 'Uncle Mansoor, what blessing do you pray most for their marriage?',
        reply:
          `That Allah places boundless Mawaddah (love) and Rahmah (mercy) between their hearts, and grants them a home filled with peace, gratitude, and good health.`,
      },
      {
        text: 'What wisdom would you share with the newlyweds?',
        reply:
          `Never let pride sit between two loving hearts. Speak gently, forgive quickly, and always honor one another in private just as kindly as in public.`,
      },
    ],
  },
  {
    id: 'syed',
    name: 'Syed',
    relationship: 'Cousin',
    role: "Bride's Cousin",
    badge: '❤️ Cousin & Well-Wisher',
    greeting:
      `Hey! So glad you stopped by the family table! Being ${brideName}'s cousin means growing up with endless family memories — and I wrote something straight from the heart for ${brideName} & ${groomName}!`,
    heartWish:
      `Wishing you both a lifetime of love, laughter, little arguments, beautiful adventures, unforgettable trips, and countless cherished memories. May you embrace every emotion, every high and low, and every little moment life brings your way. Keep growing together, choosing each other, and finding new reasons to fall in love every day. May your journey be as beautiful as the love that brought you together. Here's to a lifetime of togetherness and a forever full of happiness! ❤️`,
    bondStory:
      `Cousins are your built-in lifelong friends who share the same family roots and celebrations. Watching ${brideName} and ${groomName} start their forever together feels like a dream come true for all of us!`,
    options: [
      {
        text: 'Syed, that wish is so touching! What inspired every word?',
        reply:
          `Because real love isn't just the picture-perfect days — it's choosing each other through the little arguments, the wild trips, the quiet evenings, and every high and low life brings! ❤️`,
      },
      {
        text: 'Where do you hope the couple goes on their unforgettable trips?',
        reply:
          `Anywhere the road takes them — mountains, coastlines, and new cities — as long as they're laughing together and making memories they'll tell us all about for years!`,
      },
    ],
  },
  {
    id: 'ameen',
    name: 'Ameen',
    relationship: 'Uncle',
    role: "Bride's Uncle",
    badge: '🌿 Elder Uncle',
    greeting:
      `Wa alaykum as-salam, welcome! Thank you for gracing our family's celebration with your presence. Let an uncle share a few heartfelt words for our dear ${brideName} and ${groomName}.`,
    heartWish:
      `Dearest ${brideName} & ${groomName}, watching our niece begin this sacred covenant fills our entire family with pride and quiet tears of joy. May the two of you always listen with open hearts, forgive with grace, cherish even the smallest blessings, and grow old together forever grateful for the gift of one another.`,
    bondStory:
      `Every family gathering has been brighter because of ${brideName}'s warmth and respect for everyone young and old. Seeing her united with ${groomName} brings peace and joy to all of our elders.`,
    options: [
      {
        text: 'Uncle Ameen, how is the family feeling seeing everyone gathered here?',
        reply:
          `Deeply blessed! A wedding is not just two people joining hands — it is love, prayer, and family unity shining across generations.`,
      },
      {
        text: 'Any final blessing before we head to greet the couple on stage?',
        reply:
          `Carry all our love and du'as up those red-carpet steps to ${brideName} & ${groomName}! Tell them their uncles, cousins, brothers, sisters, and friends love them beyond words.`,
      },
    ],
  },
];

interface FriendInteractionModalProps {
  friendType: FriendType;
  initialMemberId?: string;
  unlockedFriends?: string[];
  sharedMembers?: GuestSharedMember[];
  onFriendConsulted?: (friendId: string, friendName: string, squad: 'bride_friends' | 'bride_family') => void;
  onNavigateToMember?: (memberId: string) => void;
  onSwitchSquad?: (squad: FriendType) => void;
  onClose: () => void;
}

export const FriendInteractionModal: React.FC<FriendInteractionModalProps> = ({
  friendType,
  initialMemberId,
  unlockedFriends = [],
  sharedMembers = [],
  onFriendConsulted,
  onNavigateToMember,
  onSwitchSquad,
  onClose,
}) => {
  const [currentSquadType, setCurrentSquadType] = useState<FriendType>(friendType);
  const isFriendsTab = currentSquadType === 'bride_friends';
  const groomName = WEDDING_CONFIG.couple.groom;
  const brideName = WEDDING_CONFIG.couple.bride;

  const brideFriendsList = useMemo(() => {
    const base = getBrideFriends(groomName, brideName);
    const guestMembers: SquadMember[] = sharedMembers.map((gm) => ({
      id: gm.id,
      name: gm.name,
      relationship: 'Member',
      role: 'Bride Table Guest Member',
      badge: '🌟 Guest Member',
      greeting: `Thank you for stopping by! I took a seat at the Bride's Table to share my wishes for ${brideName} & ${groomName}.`,
      heartWish: gm.wish,
      bondStory: `Shared warmly in person from a seat at the Royal Banquet Pavilion in celebration of ${brideName} & ${groomName}'s wedding!`,
      options: [
        {
          text: `Send love & blessings back to ${gm.name}!`,
          reply: `JazakAllahu Khair! Wishing you and the happy couple endless joy, peace, and unforgettable memories! ❤️`,
        },
      ],
    }));
    return [...base, ...guestMembers];
  }, [groomName, brideName, sharedMembers]);
  const brideFamilyList = useMemo(() => getBrideFamily(groomName, brideName), [groomName, brideName]);
  const activeGroup = isFriendsTab ? brideFriendsList : brideFamilyList;

  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    initialMemberId && activeGroup.some((m) => m.id === initialMemberId)
      ? initialMemberId
      : activeGroup[0].id
  );
  const [selectedResponse, setSelectedResponse] = useState<string | null>(null);

  useEffect(() => {
    setCurrentSquadType(friendType);
    const targetList = friendType === 'bride_friends' ? brideFriendsList : brideFamilyList;
    if (initialMemberId && targetList.some((m) => m.id === initialMemberId)) {
      setSelectedMemberId(initialMemberId);
    } else {
      setSelectedMemberId(targetList[0].id);
    }
    setSelectedResponse(null);
  }, [friendType, initialMemberId, brideFriendsList, brideFamilyList]);

  const currentMember = activeGroup.find((m) => m.id === selectedMemberId) || activeGroup[0];

  // Auto record friend/family wish consultation when viewing their card
  useEffect(() => {
    if (currentMember && onFriendConsulted) {
      onFriendConsulted(
        currentMember.id,
        currentMember.name,
        isFriendsTab ? 'bride_friends' : 'bride_family'
      );
    }
  }, [currentMember.id, isFriendsTab, onFriendConsulted, currentMember.name]);

  const handleMemberChange = (id: string) => {
    palaceAudio.playInteractionFeedback();
    setSelectedMemberId(id);
    setSelectedResponse(null);
    onNavigateToMember?.(id);
  };

  const handleSwitchSquad = (nextType: FriendType) => {
    palaceAudio.playInteractionFeedback();
    const nextList = nextType === 'bride_friends' ? brideFriendsList : brideFamilyList;
    const firstMemberId = nextList[0].id;
    setCurrentSquadType(nextType);
    setSelectedMemberId(firstMemberId);
    setSelectedResponse(null);
    onSwitchSquad?.(nextType);
    onNavigateToMember?.(firstMemberId);
  };

  const handleOptionClick = (reply: string) => {
    palaceAudio.playInteractionFeedback();
    palaceAudio.playRandomChime();
    setSelectedResponse(reply);
    onFriendConsulted?.(
      currentMember.id,
      currentMember.name,
      isFriendsTab ? 'bride_friends' : 'bride_family'
    );
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#ffd055', '#16baa3', '#ffffff', '#e0a996', '#ff758f'],
    });
  };

  const hasBrideFriend = brideFriendsList.some((m) => unlockedFriends.includes(m.id));
  const hasBrideFamily = brideFamilyList.some((m) => unlockedFriends.includes(m.id));
  const isWishesChallengeDone = hasBrideFriend && hasBrideFamily;
  const totalVisitedCount = [...brideFriendsList, ...brideFamilyList].filter((m) =>
    unlockedFriends.includes(m.id)
  ).length;
  const isCurrentStoryUnlocked = unlockedFriends.includes(currentMember.id);

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-4 sm:p-7 shadow-gold-glow text-center my-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Bride-Side Switcher Tabs (Friends vs Family) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
          <button
            onClick={() => handleSwitchSquad('bride_friends')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 border ${
              isFriendsTab
                ? 'bg-palace-gold text-[#031311] border-palace-gold shadow-md scale-105'
                : 'bg-black/50 text-palace-ivory/80 border-palace-gold/30 hover:text-palace-gold'
            }`}
          >
            <span>🌸 Bride's Friends ({brideFriendsList.length})</span>
            {hasBrideFriend && (
              <span className="text-[10px] text-emerald-950 bg-white/90 px-1.5 py-0.2 rounded-full font-bold">
                ✓
              </span>
            )}
          </button>
          <button
            onClick={() => handleSwitchSquad('bride_family')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 border ${
              !isFriendsTab
                ? 'bg-palace-gold text-[#031311] border-palace-gold shadow-md scale-105'
                : 'bg-black/50 text-palace-ivory/80 border-palace-gold/30 hover:text-palace-gold'
            }`}
          >
            <span>💐 Bride's Family (8)</span>
            {hasBrideFamily && (
              <span className="text-[10px] text-emerald-950 bg-white/90 px-1.5 py-0.2 rounded-full font-bold">
                ✓
              </span>
            )}
          </button>
        </div>

        {/* Heartfelt Wishes Progress Banner */}
        <div className="bg-palace-gold/15 border border-palace-gold/35 rounded-xl px-3 py-1.5 mb-3 flex flex-wrap items-center justify-between gap-1 text-[11px] text-palace-gold">
          <div className="flex items-center gap-1.5 text-left">
            <Sparkles className="w-3.5 h-3.5 text-palace-gold shrink-0" />
            <span className="font-bold">Bride's Side Wishes ({totalVisitedCount}/{brideFriendsList.length + brideFamilyList.length}):</span>
            <span className="text-palace-ivory/80 hidden sm:inline">
              Hear heartfelt wishes from Friends &amp; Family!
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs">
            <span
              className={`px-1.5 py-0.5 rounded ${
                hasBrideFriend ? 'bg-emerald-900/60 text-emerald-300 font-bold' : 'bg-black/40 text-palace-gold/80'
              }`}
            >
              Friends: {hasBrideFriend ? '✓ Heard' : 'Pending'}
            </span>
            <span
              className={`px-1.5 py-0.5 rounded ${
                hasBrideFamily ? 'bg-emerald-900/60 text-emerald-300 font-bold' : 'bg-black/40 text-palace-gold/80'
              }`}
            >
              Family: {hasBrideFamily ? '✓ Heard' : 'Pending'}
            </span>
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-serif font-bold text-palace-gold mb-0.5">
          {isFriendsTab ? "The Bride's Closest Friends" : "The Bride's Loving Family"}
        </h3>
        <p className="text-[11px] sm:text-xs text-palace-gold/75 mb-3">
          Select someone below to read their heartfelt wish for {brideName} &amp; {groomName} and chat with them!
        </p>

        {/* Member Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-3.5">
          {activeGroup.map((member) => {
            const isSelected = member.id === selectedMemberId;
            const isConsulted = unlockedFriends.includes(member.id);
            const isSyed = member.id === 'syed';

            return (
              <button
                key={member.id}
                onClick={() => handleMemberChange(member.id)}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 border flex items-center gap-1 ${
                  isSelected
                    ? 'bg-palace-gold text-[#031311] border-palace-gold font-bold shadow-md scale-105'
                    : isSyed
                    ? 'bg-palace-gold/20 text-palace-gold border-palace-gold/60 hover:bg-palace-gold hover:text-black font-semibold'
                    : 'bg-black/40 text-palace-ivory/80 border-palace-gold/30 hover:border-palace-gold hover:text-palace-gold'
                }`}
              >
                <span>{member.name}</span>
                {isConsulted && (
                  <span className={`text-[10px] font-bold ml-0.5 ${isSelected ? 'text-emerald-950' : 'text-emerald-300'}`}>
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Person Profile + Greeting to User */}
        <div className="bg-black/35 border border-palace-gold/30 rounded-2xl p-3.5 sm:p-4 text-left mb-3">
          <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-palace-gold/20">
            <div>
              <h4 className="text-base sm:text-lg font-serif font-bold text-palace-ivory flex flex-wrap items-center gap-2">
                {currentMember.name}
              </h4>
            </div>
            {isCurrentStoryUnlocked && (
              <span className="text-[10px] sm:text-xs font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 px-2 py-1 rounded-full shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-300" />
                <span>Wish Read!</span>
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-palace-ivory/90 leading-relaxed italic">
            "{currentMember.greeting}"
          </p>
        </div>

        {/* Heartfelt Wish & Relationship Bond */}
        <div className="space-y-3 mb-3.5 text-left">
          {/* Heart-Touching Wish for Bride & Groom */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-[#062b22] to-[#031813] border border-palace-gold/50 shadow-inner">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-display font-bold text-palace-gold uppercase tracking-wider mb-1.5">
              <Heart className="w-3.5 h-3.5 text-[#ff758f] shrink-0 fill-[#ff758f]/30" />
              <span>Heartfelt Wish for {brideName} &amp; {groomName}</span>
            </div>
            <p className="text-xs sm:text-[13.5px] text-palace-ivory leading-relaxed">
              "{currentMember.heartWish}"
            </p>
          </div>

          {/* Relationship & Bond */}
          <div className="p-3 sm:p-3.5 rounded-2xl bg-[#041d17]/90 border border-palace-gold/30 shadow-inner">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-display font-bold text-palace-gold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 text-palace-gold shrink-0" />
              <span>Cherished Memories &amp; Bond</span>
            </div>
            <p className="text-xs sm:text-[13px] text-palace-ivory-muted leading-relaxed">
              {currentMember.bondStory}
            </p>
          </div>
        </div>

        {/* Interactive Response Banner */}
        {selectedResponse && (
          <div className="mb-3 p-3 rounded-2xl bg-palace-gold/15 border border-palace-gold/40 text-left animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-bold text-palace-gold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
              <span>{currentMember.name}'s Reply:</span>
            </div>
            <p className="text-xs sm:text-sm text-palace-ivory leading-relaxed font-sans">
              {selectedResponse}
            </p>
          </div>
        )}

        {/* Chat / Interaction Options */}
        <div className="space-y-2 mb-3.5">
          <p className="text-[11px] font-semibold text-palace-gold/80 text-left uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-palace-gold" />
            <span>Interact with {currentMember.name}:</span>
          </p>
          {currentMember.options.map((option, idx) => (
            <button
              key={`opt-${idx}`}
              onClick={() => handleOptionClick(option.reply)}
              className="w-full text-left p-2.5 sm:p-3 rounded-xl bg-black/40 hover:bg-palace-gold/20 border border-palace-gold/25 hover:border-palace-gold text-xs sm:text-sm text-palace-ivory hover:text-palace-gold transition-all duration-200 flex items-center justify-between gap-3 group"
            >
              <span>{option.text}</span>
              <span className="text-palace-gold/60 group-hover:text-palace-gold font-bold text-xs shrink-0">
                💬
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Dismiss / Navigation Button */}
        <div className="flex flex-col sm:flex-row items-center gap-2">
          {!isWishesChallengeDone && (
            <button
              onClick={() => handleSwitchSquad(isFriendsTab ? 'bride_family' : 'bride_friends')}
              className="w-full sm:w-1/2 py-2.5 rounded-xl bg-palace-gold/20 hover:bg-palace-gold/30 border border-palace-gold/40 text-palace-gold font-bold text-xs uppercase tracking-wider transition-all"
            >
              {isFriendsTab ? `➔ Meet Bride's Family (${brideFamilyList.length})` : `➔ Meet Bride's Friends (${brideFriendsList.length})`}
            </button>
          )}
          <button
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onClose();
            }}
            className={`w-full ${
              !isWishesChallengeDone ? 'sm:w-1/2' : ''
            } py-2.5 rounded-xl bg-gradient-to-r from-palace-gold/90 to-yellow-500 text-[#031311] font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-md`}
          >
            Back to Palace Grounds
          </button>
        </div>
      </div>
    </div>
  );
};
