import React, { useState, useEffect, useMemo } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { GuestSharedMember } from '../../config/brideSidePeople';
import {
  BrideSideWishMember,
  getBrideFriendsWishes,
  getBrideFamilyWishes,
} from '../../config/brideSideWishes';
import { X, Heart, Sparkles, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

export type FriendType = 'bride_friends' | 'bride_family';
export type SquadMember = BrideSideWishMember;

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
    const base = getBrideFriendsWishes(groomName, brideName);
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
  const brideFamilyList = useMemo(() => getBrideFamilyWishes(groomName, brideName), [groomName, brideName]);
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
            <p className="text-xs sm:text-[13.5px] text-palace-ivory leading-relaxed whitespace-pre-line">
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
