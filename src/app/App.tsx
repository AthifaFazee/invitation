import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { GameCanvas } from '../game/GameCanvas';
import { NavigationTarget, SeatedState } from '../game/characters/PlayerCharacter';
import { InteractiveTarget } from '../game/environment/PalaceWorld';
import {
  BrideSideGroup,
  EmptyGuestChair,
  GuestSharedMember,
  getBrideSidePersonById,
} from '../config/brideSidePeople';
import { WelcomeScreen } from '../components/Welcome/WelcomeScreen';
import { CharacterSelectModal } from '../components/CharacterSelect/CharacterSelectModal';
import { HUD } from '../components/HUD/HUD';
import { VirtualJoystick } from '../components/VirtualJoystick/VirtualJoystick';
import { InteractionPrompt } from '../components/InteractionPrompt/InteractionPrompt';
import { WeddingInfoModal } from '../components/WeddingInfo/WeddingInfoModal';
import { StoryModal } from '../components/StoryModal/StoryModal';
import { GalleryLightbox } from '../components/GalleryLightbox/GalleryLightbox';
import { SettingsModal } from '../components/PauseSettings/SettingsModal';
import { JourneyCompleteModal } from '../components/Celebration/JourneyCompleteModal';
import { StagePhotoModal } from '../components/MarriageHall/StagePhotoModal';
import { DuaBlessingModal } from '../components/MarriageHall/DuaBlessingModal';
import { DuaWishExportRow } from '../utils/excelExport';
import { FriendInteractionModal, FriendType } from '../components/MarriageHall/FriendInteractionModal';
import { VehicleInspectionModal } from '../components/MarriageHall/VehicleInspectionModal';
import { WeddingPosterModal } from '../components/MarriageHall/WeddingPosterModal';
import { RoyalCoupleWishModal } from '../components/MarriageHall/RoyalCoupleWishModal';
import { CoupleTriviaModal } from '../components/MarriageHall/CoupleTriviaModal';
import { JootaChupaiModal } from '../components/MarriageHall/JootaChupaiModal';
import { CoupleTasksGateModal } from '../components/MarriageHall/CoupleTasksGateModal';
import { CluesGuideModal, GuideTaskItem } from '../components/MarriageHall/CluesGuideModal';
import { HandboardDirectionsModal } from '../components/MarriageHall/HandboardDirectionsModal';
import { GuestMemberShareModal } from '../components/MarriageHall/GuestMemberShareModal';
import {
  CharacterGender,
  GameSettings,
  Quest,
  SceneLocation,
  StoryCard,
  GalleryPhoto,
  TeamScores,
  TimeOfDay,
  WeddingTeam,
  WishLanternItem,
  ActiveClue,
} from '../types';
import { INITIAL_QUESTS } from '../config/quests';
import { STORY_CARDS } from '../config/story';
import { GALLERY_PHOTOS } from '../config/gallery';
import { setVirtualJoystick } from '../game/controls/useInputControls';
import { palaceAudio } from '../game/audio/PalaceAudio';
import { useDeviceOrientation } from '../hooks/useDeviceOrientation';
import { LandscapePromptOverlay } from '../components/MobileOrientation/LandscapePromptOverlay';
import confetti from 'canvas-confetti';

export const App: React.FC = () => {
  // Device orientation & mobile landscape detection
  const {
    isTouchDevice,
    isPortrait,
    isFullscreen,
    requestLandscapeFullscreen,
    exitFullscreen,
  } = useDeviceOrientation();
  const [portraitPromptDismissed, setPortraitPromptDismissed] = useState(false);

  // Reset portrait bypass if user actually rotates into landscape
  useEffect(() => {
    if (!isPortrait && portraitPromptDismissed) {
      setPortraitPromptDismissed(false);
    }
  }, [isPortrait, portraitPromptDismissed]);

  // Game Flow State
  const [gamePhase, setGamePhase] = useState<'welcome' | 'character_select' | 'exploring'>('welcome');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterGender>('male');
  const [weddingTeam, setWeddingTeam] = useState<WeddingTeam>('bride');
  const [teamScores, setTeamScores] = useState<TeamScores>({ bride: 50, groom: 50 });
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 17) return 'morning';
    if (hour >= 17 && hour < 20) return 'sunset';
    return 'midnight';
  });
  const manualTimeOverrideRef = useRef(false);

  // Automatically update Morning / Evening / Night based on user's local timezone unless manually overridden
  useEffect(() => {
    const getTimezonePhase = (): TimeOfDay => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 17) return 'morning';
      if (hour >= 17 && hour < 20) return 'sunset';
      return 'midnight';
    };

    const syncInterval = window.setInterval(() => {
      if (!manualTimeOverrideRef.current) {
        setTimeOfDay(getTimezonePhase());
      }
    }, 30000);

    return () => window.clearInterval(syncInterval);
  }, []);
  const [danceTrigger, setDanceTrigger] = useState<number>(0);
  const [wishLanterns, setWishLanterns] = useState<WishLanternItem[]>([]);
  const [jootaFound, setJootaFound] = useState<boolean>(false);
  const [triviaCompleted, setTriviaCompleted] = useState<boolean>(false);
  const [audienceUnlockedFanfarePlayed, setAudienceUnlockedFanfarePlayed] = useState<boolean>(false);

  // Player 3D Position — Starts in the Arrival Forecourt in front of the Cars, Bikes & Grand Red Carpet at z = 42.5
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0, 42.5]);
  const [navigationTarget, setNavigationTarget] = useState<NavigationTarget | null>(null);
  const [seatedChair, setSeatedChair] = useState<EmptyGuestChair | null>(null);
  const [sharedGuestMembers, setSharedGuestMembers] = useState<GuestSharedMember[]>(() => {
    try {
      const raw = localStorage.getItem('kingdom_of_nikah_guest_members_v1');
      return raw ? (JSON.parse(raw) as GuestSharedMember[]) : [];
    } catch {
      return [];
    }
  });
  const [duaEntries, setDuaEntries] = useState<DuaWishExportRow[]>(() => {
    try {
      const raw = localStorage.getItem('kingdom_of_nikah_dua_entries_v1');
      return raw ? (JSON.parse(raw) as DuaWishExportRow[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kingdom_of_nikah_guest_members_v1', JSON.stringify(sharedGuestMembers));
    } catch {
      // Ignore storage quota errors
    }
  }, [sharedGuestMembers]);

  useEffect(() => {
    try {
      localStorage.setItem('kingdom_of_nikah_dua_entries_v1', JSON.stringify(duaEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [duaEntries]);

  // Quests & Discoveries State
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [collectedTokens, setCollectedTokens] = useState<string[]>([]);
  const [readStories, setReadStories] = useState<string[]>([]);
  const [chattedFriends, setChattedFriends] = useState<string[]>([]);
  const [journeyCompletedShown, setJourneyCompletedShown] = useState<boolean>(false);

  // Interaction State
  const [nearbyTarget, setNearbyTarget] = useState<InteractiveTarget | null>(null);

  // Active Modals State
  const [activeModal, setActiveModal] = useState<
    | 'wedding_info'
    | 'story'
    | 'gallery'
    | 'settings'
    | 'journey_complete'
    | 'stage_photo'
    | 'dua_blessing'
    | 'friend_interaction'
    | 'vehicle_inspection'
    | 'wedding_poster'
    | 'royal_couple_wishes'
    | 'couple_trivia'
    | 'joota_chupai'
    | 'couple_tasks_gate'
    | 'clues_guide'
    | 'handboard_directions'
    | 'guest_chair_share'
    | null
  >(null);
  const [selectedStory, setSelectedStory] = useState<StoryCard | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeFriend, setActiveFriend] = useState<FriendType>('bride_friends');
  const [activeFriendMemberId, setActiveFriendMemberId] = useState<string | undefined>(undefined);
  const [activeVehicle, setActiveVehicle] = useState<'car' | 'bike'>('car');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Audio & Settings State
  const [isMuted, setIsMuted] = useState(false);
  const [settings, setSettings] = useState<GameSettings>({
    soundEnabled: true,
    volume: 0.5,
    lowGraphics: false,
    reducedMotion: false,
  });

  // Clear virtual joystick whenever a modal opens or player sits down
  useEffect(() => {
    if (activeModal || seatedChair) {
      setVirtualJoystick(0, 0);
    }
  }, [activeModal, seatedChair]);

  const showCelebrationToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  }, []);

  const awardTeamPoints = useCallback(
    (points: number) => {
      setTeamScores((prev) => ({
        ...prev,
        [weddingTeam]: prev[weddingTeam] + points,
      }));
    },
    [weddingTeam]
  );

  const cycleTimeOfDay = useCallback(() => {
    manualTimeOverrideRef.current = true;
    setTimeOfDay((prev) => {
      const next: TimeOfDay =
        prev === 'morning' ? 'sunset' : prev === 'sunset' ? 'midnight' : 'morning';
      const msg =
        next === 'morning'
          ? '☀️ Radiant Morning Sunlight activated!'
          : next === 'sunset'
          ? '🌅 Warm Evening Twilight activated!'
          : '🌙 Enchanted Night Gala activated — look at the lanterns & stars!';
      showCelebrationToast(msg);
      return next;
    });
  }, [showCelebrationToast]);

  const triggerRoyalFireworks = useCallback(() => {
    palaceAudio.playFireworksSound();
    awardTeamPoints(30);
    showCelebrationToast('🎆 Royal Fireworks Launched! +30 Team Points!');

    confetti({
      particleCount: 140,
      spread: 95,
      origin: { x: 0.2, y: 0.4 },
      colors: ['#ffd055', '#e63946', '#ffffff', '#2ec4b6'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 110,
        origin: { x: 0.8, y: 0.35 },
        colors: ['#ff758f', '#dfb15b', '#00f5d4', '#ffffff'],
      });
    }, 280);

    setTimeout(() => {
      confetti({
        particleCount: 180,
        spread: 120,
        origin: { x: 0.5, y: 0.25 },
        colors: ['#ffd055', '#ff0054', '#ffffff', '#390099', '#ffbd00'],
      });
    }, 600);
  }, [awardTeamPoints, showCelebrationToast]);

  const triggerCelebrationDance = useCallback(() => {
    palaceAudio.playDanceBeat();
    setDanceTrigger((n) => n + 1);
    awardTeamPoints(25);
    showCelebrationToast('💃 3D Celebration Dance! +25 Team Points!');
    confetti({
      particleCount: 100,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#ffd055', '#e63946', '#ff4d6d', '#ffffff'],
    });
  }, [awardTeamPoints, showCelebrationToast]);

  // Calculate exploration progress percentage (0 - 100%)
  const explorationProgress = useMemo(() => {
    const totalPoints = quests.length + STORY_CARDS.length + 3;
    const completedQuests = quests.filter((q) => q.completed).length;
    const pointsEarned = completedQuests + readStories.length + collectedTokens.length;
    return Math.min(100, Math.round((pointsEarned / totalPoints) * 100));
  }, [quests, readStories, collectedTokens]);

  // Determine current active quest
  const activeQuest = useMemo(() => {
    return quests.find((q) => !q.completed) || null;
  }, [quests]);

  // 5 Core Wedding Celebration Games for Royal Stage Audience with Bride & Groom
  const brideFriendsIds = useMemo(() => ['sai', 'mufi', 'alru', 'rukku', 'affrin', 'munira'], []);
  const brideFamilyIds = useMemo(
    () => ['asi', 'thasni', 'safri', 'kuttapa', 'rafeek', 'mansoor', 'syed', 'ameen'],
    []
  );
  const hasChattedBrideFriend = chattedFriends.some((id) => brideFriendsIds.includes(id));
  const hasChattedBrideFamily = chattedFriends.some((id) => brideFamilyIds.includes(id));
  const isFriendsDone = hasChattedBrideFriend && hasChattedBrideFamily;

  const isJootaDone = jootaFound;
  const isTriviaDone = triviaCompleted;
  const isDuaDone = wishLanterns.length > 0;
  const isMemoriesDone = collectedTokens.length >= 3 || readStories.length >= 4;

  const completedGamesCount =
    (isJootaDone ? 1 : 0) +
    (isTriviaDone ? 1 : 0) +
    (isFriendsDone ? 1 : 0) +
    (isDuaDone ? 1 : 0) +
    (isMemoriesDone ? 1 : 0);

  const isCoupleAudienceUnlocked = completedGamesCount === 5;

  // Active Sequential Celebration Clue for HUD Compass and 3D Waypoint Pillar
  const activeClue: ActiveClue = useMemo(() => {
    if (!isJootaDone) {
      return {
        id: 'joota',
        stepNumber: 1,
        totalSteps: 5,
        taskTitle: "Joota Chupai: Find Groom's Golden Shoes",
        clueText:
          "The bride squad has tucked away the groom's embroidered shoes in the Moonlight Garden — can you find where they are hidden?",
        locationName: "Moonlight Garden (West Wing)",
        sceneLocation: 'garden',
        coords: [-31.5, 0, -13.5],
        icon: '👞',
        completed: false,
      };
    }
    if (!isFriendsDone) {
      return {
        id: 'friends',
        stepNumber: 2,
        totalSteps: 5,
        taskTitle: "Bride's Friends & Family Wishes",
        clueText: !hasChattedBrideFriend
          ? "Pull up a chair with Sai, Mufi, Alru, Rukku, Affrin & Munira at the Bride's Friends Tables in the South Pavilion!"
          : "Now visit the Bride's Family Tables (Asi, Thasni, Safri, Syed, Kuttapa, Rafeek, Mansoor & Ameen) to hear their heartfelt wishes!",
        locationName: "Royal Banquet Tables (South Pavilion)",
        sceneLocation: 'celebration',
        coords: !hasChattedBrideFriend ? [-6.5, 0, 20.0] : [6.5, 0, 20.0],
        icon: '💬',
        completed: false,
      };
    }
    if (!isTriviaDone) {
      return {
        id: 'trivia',
        stepNumber: 3,
        totalSteps: 5,
        taskTitle: "Couple Quiz & Shoe Game",
        clueText:
          "Walk up to the gold podium beside the North Stage thrones to test your couple knowledge in the Shoe Game!",
        locationName: "Stage Podium (North Grand Hall)",
        sceneLocation: 'nikah',
        coords: [2.6, 0.8, -28.2],
        icon: '🎮',
        completed: false,
      };
    }
    if (!isDuaDone) {
      return {
        id: 'dua',
        stepNumber: 4,
        totalSteps: 5,
        taskTitle: "Offer Du’a & Release Sky Wish Lantern",
        clueText:
          "Offer your heartfelt prayer of barakah at the Sacred Sanctuary and send a glowing sky lantern into the heavens!",
        locationName: "Du'a Sanctuary Desk (North Grand Hall)",
        sceneLocation: 'nikah',
        coords: [-3.8, 0, -25.0],
        icon: '🏮',
        completed: false,
      };
    }
    if (!isMemoriesDone) {
      return {
        id: 'memories',
        stepNumber: 5,
        totalSteps: 5,
        taskTitle: "Find the 3 Palace Memory Tokens",
        clueText:
          "Explore the East Wing gallery to discover the three sacred virtues of marriage (Sabr, Shukr, Mawaddah)!",
        locationName: "Memory Gallery (East Wing)",
        sceneLocation: 'gallery',
        coords: [24.0, 0, 0],
        icon: '💎',
        completed: false,
      };
    }
    return {
      id: 'audience',
      stepNumber: 5,
      totalSteps: 5,
      taskTitle: "Ascend Stage for Royal Couple Audience",
      clueText:
        "All 5 wedding games complete! Ascend the Grand Stage to personally congratulate the Bride & Groom and take your keepsake portrait!",
      locationName: "Royal Thrones Dais (North Grand Hall)",
      sceneLocation: 'nikah',
      coords: [0, 0.8, -29.2],
      icon: '👑',
      completed: true,
    };
  }, [
    isJootaDone,
    isFriendsDone,
    isTriviaDone,
    isDuaDone,
    isMemoriesDone,
    hasChattedBrideFriend,
  ]);

  // Full Tasks & Clues Guidebook Array
  const guideTasks = useMemo<GuideTaskItem[]>(
    () => [
      {
        id: 'joota',
        number: 1,
        title: "Joota Chupai: Groom's Golden Shoes",
        icon: '👞',
        locationName: "Moonlight Garden (West Wing)",
        sceneLocation: 'garden',
        clue: "The bride squad has tucked away the groom's embroidered shoes near the fragrant garden palms!",
        isCompleted: isJootaDone,
        isActive: activeClue.id === 'joota',
      },
      {
        id: 'friends',
        number: 2,
        title: "Bride's Friends & Family Wishes",
        icon: '💬',
        locationName: "Royal Banquet Tables (South Pavilion)",
        sceneLocation: 'celebration',
        clue: hasChattedBrideFriend
          ? "Now visit the Bride's Family Tables (Asi, Thasni, Safri, Syed, Kuttapa, Rafeek, Mansoor & Ameen) to hear their heartfelt wishes!"
          : "Pull up a chair with Sai, Mufi, Alru, Rukku, Affrin & Munira at the Bride's Friends Tables to read their wishes!",
        isCompleted: isFriendsDone,
        isActive: activeClue.id === 'friends',
      },
      {
        id: 'trivia',
        number: 3,
        title: "Couple Quiz & Shoe Game",
        icon: '🎮',
        locationName: "Stage Podium (North Grand Hall)",
        sceneLocation: 'nikah',
        clue: "Who is more likely to lose their keys? Who made the first move? Test your couple knowledge!",
        isCompleted: isTriviaDone,
        isActive: activeClue.id === 'trivia',
      },
      {
        id: 'dua',
        number: 4,
        title: "Du’a & Wish Sky Lantern",
        icon: '🏮',
        locationName: "Du'a Sanctuary Desk (North Grand Hall)",
        sceneLocation: 'nikah',
        clue: "Pen your personal prayer of barakah and release a glowing sky lantern above the palace.",
        isCompleted: isDuaDone,
        isActive: activeClue.id === 'dua',
      },
      {
        id: 'memories',
        number: 5,
        title: "Palace Memory Tokens (Sabr, Shukr, Mawaddah)",
        icon: '💎',
        locationName: "Memory Gallery (East Wing)",
        sceneLocation: 'gallery',
        clue: "Seek out the 3 floating golden virtue medallions honoring love, patience, and gratitude.",
        isCompleted: isMemoriesDone,
        isActive: activeClue.id === 'memories',
      },
    ],
    [
      isJootaDone,
      isFriendsDone,
      isTriviaDone,
      isDuaDone,
      isMemoriesDone,
      activeClue.id,
      hasChattedBrideFriend,
    ]
  );

  // Celebrate unlocking the Royal Audience the instant the 5th game is completed
  useEffect(() => {
    if (isCoupleAudienceUnlocked && !audienceUnlockedFanfarePlayed && gamePhase === 'exploring') {
      setAudienceUnlockedFanfarePlayed(true);
      palaceAudio.playFireworksSound();
      showCelebrationToast(
        '🎉 ALL 5 CELEBRATION GAMES COMPLETED! Stage Audience with the Bride & Groom is UNLOCKED! 👑👰'
      );
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#ffd055', '#e63946', '#ffffff', '#2ec4b6', '#ff758f'],
      });
    }
  }, [isCoupleAudienceUnlocked, audienceUnlockedFanfarePlayed, gamePhase, showCelebrationToast]);

  // Mark Quest as complete helper
  const completeQuest = useCallback((questId: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId && !q.completed) {
          palaceAudio.playRandomChime();
          return { ...q, completed: true };
        }
        return q;
      })
    );
  }, []);

  // Update Quest progress helper
  const updateQuestProgress = useCallback((questId: string, current: number, total: number) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId) {
          const isDone = current >= total;
          if (isDone && !q.completed) {
            palaceAudio.playRandomChime();
          }
          return {
            ...q,
            completed: isDone,
            progress: { current, total },
          };
        }
        return q;
      })
    );
  }, []);

  // Navigate player character directly near a tapped Bride-side Friend or Family member
  const navigateToBrideSideMember = useCallback((memberId: string) => {
    const person = getBrideSidePersonById(memberId);
    if (!person) return;
    setSeatedChair(null);
    setPlayerPosition(person.standPos);
    setNavigationTarget({
      position: person.standPos,
      lookAt: person.charPos,
      nonce: Date.now() + Math.random(),
    });
  }, []);

  // Sit player down in an empty chair and open member sharing modal
  const handleSitInChair = useCallback((chair: EmptyGuestChair) => {
    palaceAudio.playInteractionFeedback();
    setSeatedChair(chair);
    setPlayerPosition(chair.seatPos);
    setNavigationTarget({
      position: chair.seatPos,
      lookAt: [-6.5, 0, 27],
      nonce: Date.now() + Math.random(),
    });
    setActiveModal('guest_chair_share');
  }, []);

  // Stand up from seated chair so user can explore again
  const handleStandUpFromChair = useCallback(() => {
    if (!seatedChair) return;
    const standPos = seatedChair.standOutPos;
    const chairPos = seatedChair.seatPos;
    setSeatedChair(null);
    setActiveModal(null);
    setPlayerPosition(standPos);
    setNavigationTarget({
      position: standPos,
      lookAt: chairPos,
      nonce: Date.now() + Math.random(),
    });
    showCelebrationToast('🚶 Standing up — ready to explore the palace!');
  }, [seatedChair, showCelebrationToast]);

  // Record shared guest member message
  const handleShareGuestMemberWish = useCallback(
    (name: string, wish: string) => {
      const chairId = seatedChair?.id || 'guest-chair';
      const newMember: GuestSharedMember = {
        id: `guest-member-${Date.now()}`,
        name,
        wish,
        chairId,
        sharedAt: Date.now(),
      };
      setSharedGuestMembers((prev) => [...prev, newMember]);
      awardTeamPoints(30);
      showCelebrationToast(`❤️ ${name}'s wish shared as a Bride's Table Member! +30 Pts`);
    },
    [seatedChair, awardTeamPoints, showCelebrationToast]
  );

  const seatedState: SeatedState | null = useMemo(
    () => (seatedChair ? { seatPos: seatedChair.seatPos, rotationY: seatedChair.rotationY } : null),
    [seatedChair]
  );

  // Direct 3D tap on a seated Friend or Family character
  const handleSelectBrideSidePerson = useCallback(
    (memberId: string, group: BrideSideGroup) => {
      palaceAudio.playInteractionFeedback();
      navigateToBrideSideMember(memberId);
      setActiveFriend(group);
      setActiveFriendMemberId(memberId);
      setActiveModal('friend_interaction');
    },
    [navigateToBrideSideMember]
  );

  // Callback when a friend or family member is consulted
  const handleFriendConsulted = useCallback(
    (friendId: string, friendName: string, _squad: 'bride_friends' | 'bride_family') => {
      setChattedFriends((prev) => {
        if (prev.includes(friendId)) return prev;
        const updated = [...prev, friendId];
        awardTeamPoints(20);
        showCelebrationToast(`💐 ${friendName}'s heartfelt wedding wish unlocked! +20 Team Points!`);

        const hasFriend = updated.some((id) => brideFriendsIds.includes(id));
        const hasFamily = updated.some((id) => brideFamilyIds.includes(id));
        const count = (hasFriend ? 1 : 0) + (hasFamily ? 1 : 0);
        updateQuestProgress('quest-friends', count, 2);
        if (hasFriend && hasFamily) {
          completeQuest('quest-friends');
        }
        return updated;
      });
    },
    [
      awardTeamPoints,
      showCelebrationToast,
      brideFriendsIds,
      brideFamilyIds,
      updateQuestProgress,
      completeQuest,
    ]
  );

  // Check palace entrance quest upon moving through the gate (z < 30)
  useEffect(() => {
    if (gamePhase === 'exploring' && playerPosition[2] < 30) {
      completeQuest('quest-palace');
    }
  }, [gamePhase, playerPosition, completeQuest]);

  // Handle interaction trigger (from keyboard 'E' or mobile button)
  const handleTriggerInteraction = useCallback(() => {
    if (!nearbyTarget) return;

    palaceAudio.playInteractionFeedback();

    switch (nearbyTarget.type) {
      case 'friend_bride_dining': {
        awardTeamPoints(15);
        setActiveFriend('bride_friends');
        setActiveFriendMemberId(nearbyTarget.data?.friendId);
        setActiveModal('friend_interaction');
        break;
      }

      case 'family_bride_dining': {
        awardTeamPoints(15);
        setActiveFriend('bride_family');
        setActiveFriendMemberId(nearbyTarget.data?.friendId);
        setActiveModal('friend_interaction');
        break;
      }

      case 'car_wedding': {
        setActiveVehicle('car');
        setActiveModal('vehicle_inspection');
        break;
      }

      case 'bike_groom': {
        setActiveVehicle('bike');
        setActiveModal('vehicle_inspection');
        break;
      }

      case 'wedding_poster': {
        setActiveModal('wedding_poster');
        break;
      }

      case 'royal_couple_wishes': {
        if (!isCoupleAudienceUnlocked) {
          setActiveModal('couple_tasks_gate');
        } else {
          setActiveModal('royal_couple_wishes');
          completeQuest('quest-nikah');
        }
        break;
      }

      case 'couple_trivia': {
        setActiveModal('couple_trivia');
        break;
      }

      case 'stage_fireworks': {
        triggerRoyalFireworks();
        break;
      }

      case 'stage_photo': {
        setActiveModal('stage_photo');
        break;
      }

      case 'dua_blessing': {
        setActiveModal('dua_blessing');
        break;
      }

      case 'petal_shower': {
        palaceAudio.playRandomChime();
        awardTeamPoints(20);
        showCelebrationToast('🌹 Celebratory Rose Petal Shower! +20 Team Points!');
        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#e63946', '#ff4d6d', '#ffd055', '#ffffff'],
        });
        break;
      }

      case 'kahwah': {
        palaceAudio.playRandomChime();
        awardTeamPoints(20);
        showCelebrationToast('☕ Warm Saffron Kahwah & Dates savored! +20 Team Points!');
        break;
      }

      case 'story': {
        const card = nearbyTarget.data as StoryCard;
        setSelectedStory(card);
        setActiveModal('story');

        if (!readStories.includes(card.id)) {
          const updated = [...readStories, card.id];
          setReadStories(updated);
          awardTeamPoints(25);
          updateQuestProgress('quest-story', updated.length, STORY_CARDS.length);
        }
        break;
      }

      case 'gallery': {
        const photo = nearbyTarget.data as GalleryPhoto;
        setSelectedPhoto(photo);
        setActiveModal('gallery');
        break;
      }

      case 'token': {
        const tokenId = nearbyTarget.id;
        if (!collectedTokens.includes(tokenId)) {
          const updated = [...collectedTokens, tokenId];
          setCollectedTokens(updated);
          awardTeamPoints(25);
          updateQuestProgress('quest-memories', updated.length, 3);
        }
        break;
      }

      case 'nikah_info': {
        setActiveModal('wedding_info');
        completeQuest('quest-nikah');
        break;
      }

      case 'joota_shoes': {
        setActiveModal('joota_chupai');
        break;
      }

      case 'handboard': {
        setActiveModal('handboard_directions');
        break;
      }

      case 'empty_chair': {
        const chair = nearbyTarget.data as EmptyGuestChair;
        handleSitInChair(chair);
        break;
      }
    }
  }, [
    nearbyTarget,
    readStories,
    collectedTokens,
    completeQuest,
    updateQuestProgress,
    awardTeamPoints,
    showCelebrationToast,
    triggerRoyalFireworks,
    handleSitInChair,
  ]);

  // Keyboard shortcut listener for 'E' and 'Escape'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyE' && nearbyTarget && !activeModal && gamePhase === 'exploring') {
        handleTriggerInteraction();
      } else if (e.code === 'Escape') {
        if (activeModal) {
          setActiveModal(null);
        } else if (gamePhase === 'exploring') {
          setActiveModal('settings');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nearbyTarget, activeModal, gamePhase, handleTriggerInteraction]);

  // Fast Travel / Teleport Handler
  const handleFastTravel = (location: SceneLocation | 'gate') => {
    setSeatedChair(null);
    const coords: Record<SceneLocation | 'gate', [number, number, number]> = {
      gate: [0, 0, 42.5],
      courtyard: [0, 0, 5],
      garden: [-22, 0, 0],
      gallery: [22, 0, 0],
      nikah: [0, 0, -20],
      celebration: [0, 0, 20],
    };
    setPlayerPosition(coords[location]);

    if (location === 'nikah') {
      completeQuest('quest-nikah');
    }
  };

  // Show journey complete modal once all quests are finished
  useEffect(() => {
    if (
      gamePhase === 'exploring' &&
      !journeyCompletedShown &&
      !activeModal &&
      quests.length > 0 &&
      quests.every((q) => q.completed)
    ) {
      setJourneyCompletedShown(true);
      const timer = setTimeout(() => {
        setActiveModal('journey_complete');
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [gamePhase, journeyCompletedShown, activeModal, quests]);

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMuted = palaceAudio.toggleMute();
    setIsMuted(nextMuted);
    setSettings((prev) => ({ ...prev, soundEnabled: !nextMuted }));
  };

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-palace-dark select-none">
      {/* 3D WebGL Canvas Layer */}
      <GameCanvas
        selectedCharacter={selectedCharacter}
        weddingTeam={weddingTeam}
        timeOfDay={timeOfDay}
        wishLanterns={wishLanterns}
        jootaFound={jootaFound}
        danceTrigger={danceTrigger}
        isCoupleAudienceUnlocked={isCoupleAudienceUnlocked}
        completedGamesCount={completedGamesCount}
        activeClue={activeClue}
        playerPosition={playerPosition}
        navigationTarget={navigationTarget}
        seatedState={seatedState}
        onPlayerPositionChange={setPlayerPosition}
        onNearbyTargetChange={setNearbyTarget}
        onSelectBrideSidePerson={handleSelectBrideSidePerson}
        onSelectHandboard={() => {
          palaceAudio.playInteractionFeedback();
          setActiveModal('handboard_directions');
        }}
        onSitInChair={handleSitInChair}
        onSelectGalleryPhoto={(photo) => {
          palaceAudio.playInteractionFeedback();
          setSelectedPhoto(photo);
          setActiveModal('gallery');
        }}
        collectedTokens={collectedTokens}
        readStories={readStories}
        lowGraphics={settings.lowGraphics}
        reducedMotion={settings.reducedMotion}
        cinematicWelcome={gamePhase === 'welcome'}
      />

      {/* Welcome Screen Overlay */}
      {gamePhase === 'welcome' && (
        <WelcomeScreen
          onStartJourney={() => {
            if (isTouchDevice) {
              void requestLandscapeFullscreen();
            }
            setGamePhase('character_select');
          }}
          onViewInvitation={() => setActiveModal('wedding_info')}
        />
      )}

      {/* Character Selection Modal */}
      {gamePhase === 'character_select' && (
        <CharacterSelectModal
          onSelect={(gender, team) => {
            setSelectedCharacter(gender);
            setWeddingTeam(team);
            setGamePhase('exploring');
          }}
        />
      )}

      {/* Exploration HUD & Controls (when actively playing) */}
      {gamePhase === 'exploring' && (
        <>
          <HUD
            gender={selectedCharacter}
            team={weddingTeam}
            teamScores={teamScores}
            timeOfDay={timeOfDay}
            onCycleTimeOfDay={cycleTimeOfDay}
            quests={quests}
            activeQuest={activeQuest}
            explorationProgress={explorationProgress}
            playerPosition={playerPosition}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onOpenInvitation={() => setActiveModal('wedding_info')}
            onOpenSettings={() => setActiveModal('settings')}
            onFastTravel={handleFastTravel}
            onTriggerFireworks={triggerRoyalFireworks}
            onTriggerDance={triggerCelebrationDance}
            onOpenCluesGuide={() => setActiveModal('clues_guide')}
            onOpenHandboard={() => setActiveModal('handboard_directions')}
            isSeated={Boolean(seatedChair)}
            onStandUp={handleStandUpFromChair}
            onOpenShareModal={() => setActiveModal('guest_chair_share')}
            isTouchDevice={isTouchDevice}
            isFullscreen={isFullscreen}
            onToggleFullscreen={
              isFullscreen
                ? () => void exitFullscreen()
                : () => void requestLandscapeFullscreen()
            }
          />

          {/* Celebration Floating Toast Banner */}
          {toastMessage && (
            <div className="fixed top-14 sm:top-20 left-1/2 -translate-x-1/2 z-40 px-4 sm:px-5 py-2 sm:py-2.5 max-w-[90vw] text-center rounded-full bg-palace-dark/95 border-2 border-palace-gold text-palace-gold text-xs sm:text-sm font-display font-bold shadow-gold-glow animate-fade-in pointer-events-none">
              {toastMessage}
            </div>
          )}

          {/* Desktop Contextual Prompt (hidden on touch devices or while seated) */}
          {nearbyTarget && !activeModal && !isTouchDevice && !seatedChair && (
            <InteractionPrompt
              actionText={nearbyTarget.actionText}
              onTrigger={handleTriggerInteraction}
            />
          )}

          {/* Mobile Virtual Joystick & Touch Look Pad (hidden when modal open or seated) */}
          {!activeModal && !seatedChair && (
            <VirtualJoystick
              hasNearbyInteraction={Boolean(nearbyTarget)}
              interactionText={nearbyTarget?.actionText}
              onInteract={handleTriggerInteraction}
              isTouchDevice={isTouchDevice}
            />
          )}
        </>
      )}

      {/* Mobile Portrait -> Landscape Rotation Guide Overlay */}
      {isTouchDevice && isPortrait && !portraitPromptDismissed && (
        <LandscapePromptOverlay
          onRequestLandscape={() => requestLandscapeFullscreen()}
          onDismiss={() => setPortraitPromptDismissed(true)}
        />
      )}

      {/* =========================================================================
          ACTIVE MODAL POPUPS & INTERACTION OVERLAYS
      ========================================================================== */}
      {/* Bride's Friends & Family Welcoming Dialog */}
      {activeModal === 'friend_interaction' && (
        <FriendInteractionModal
          friendType={activeFriend}
          initialMemberId={activeFriendMemberId}
          unlockedFriends={chattedFriends}
          sharedMembers={sharedGuestMembers}
          onFriendConsulted={handleFriendConsulted}
          onNavigateToMember={navigateToBrideSideMember}
          onSwitchSquad={(nextType) => {
            setActiveFriend(nextType);
            setActiveFriendMemberId(nextType === 'bride_friends' ? 'sai' : 'asi');
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Wayfinder Handboard Directions Modal */}
      {activeModal === 'handboard_directions' && (
        <HandboardDirectionsModal
          playerPosition={playerPosition}
          onFastTravel={handleFastTravel}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Seated Empty Chair Guest Member Share Modal */}
      {activeModal === 'guest_chair_share' && (
        <GuestMemberShareModal
          sharedMembers={sharedGuestMembers}
          onShareMemberWish={handleShareGuestMemberWish}
          onStandUp={handleStandUpFromChair}
          onCloseStaySeated={() => setActiveModal(null)}
        />
      )}

      {/* Luxury Wedding Vehicle Inspection (Rolls-Royce & Groom's Cruiser Bike) */}
      {activeModal === 'vehicle_inspection' && (
        <VehicleInspectionModal
          vehicleType={activeVehicle}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Bride & Groom Wedding Welcome Poster (Illustrated Cameo, Quranic Ayah & Flowers) */}
      {activeModal === 'wedding_poster' && (
        <WeddingPosterModal
          onClose={() => setActiveModal(null)}
          onOpenDua={() => setActiveModal('dua_blessing')}
          onOpenPhoto={() => setActiveModal('stage_photo')}
        />
      )}

      {/* Traditional Wedding Invitation / Grand Nikah Details */}
      {activeModal === 'wedding_info' && (
        <WeddingInfoModal
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Royal Couple Audience & Wishing Modal */}
      {activeModal === 'royal_couple_wishes' && (
        <RoyalCoupleWishModal
          onClose={() => setActiveModal(null)}
          onTakePortrait={() => setActiveModal('stage_photo')}
          onOpenTrivia={() => setActiveModal('couple_trivia')}
          onTriggerFireworks={triggerRoyalFireworks}
        />
      )}

      {/* Royal Couple Fun Trivia & Shoe Game Modal */}
      {activeModal === 'couple_trivia' && (
        <CoupleTriviaModal
          onClose={() => setActiveModal(null)}
          onOpenWishes={() => {
            if (!isCoupleAudienceUnlocked) {
              setActiveModal('couple_tasks_gate');
            } else {
              setActiveModal('royal_couple_wishes');
              completeQuest('quest-nikah');
            }
          }}
          onTriggerFireworks={triggerRoyalFireworks}
          onTriviaCompleted={(quizScore) => {
            setTriviaCompleted(true);
            const pts = Math.max(20, quizScore * 20);
            awardTeamPoints(pts);
            showCelebrationToast(`🏆 Couple Trivia Complete! +${pts} Team Points!`);
          }}
        />
      )}

      {/* Royal Audience Celebration Games Gate Modal */}
      {activeModal === 'couple_tasks_gate' && (
        <CoupleTasksGateModal
          completedCount={completedGamesCount}
          totalCount={5}
          isUnlocked={isCoupleAudienceUnlocked}
          taskStatuses={{
            joota: isJootaDone,
            trivia: isTriviaDone,
            friends: isFriendsDone,
            dua: isDuaDone,
            memories: isMemoriesDone,
          }}
          hasBrideFriend={hasChattedBrideFriend}
          hasBrideFamily={hasChattedBrideFamily}
          onClose={() => setActiveModal(null)}
          onOpenAudience={() => {
            setActiveModal('royal_couple_wishes');
            completeQuest('quest-nikah');
          }}
          onFastTravel={handleFastTravel}
          onOpenTrivia={() => setActiveModal('couple_trivia')}
          onOpenDua={() => setActiveModal('dua_blessing')}
          onOpenFriends={(squad, memberId) => {
            const targetId = memberId || (squad === 'bride_friends' ? 'sai' : 'asi');
            navigateToBrideSideMember(targetId);
            setActiveFriend(squad);
            setActiveFriendMemberId(targetId);
            setActiveModal('friend_interaction');
          }}
        />
      )}

      {/* Royal Wedding Clues & Guidebook Modal */}
      {activeModal === 'clues_guide' && (
        <CluesGuideModal
          tasks={guideTasks}
          completedCount={completedGamesCount}
          totalCount={5}
          isAudienceUnlocked={isCoupleAudienceUnlocked}
          onClose={() => setActiveModal(null)}
          onFastTravel={handleFastTravel}
          onOpenGate={() => setActiveModal('couple_tasks_gate')}
          onOpenTask={(taskId) => {
            if (taskId === 'joota') {
              handleFastTravel('garden');
            } else if (taskId === 'friends') {
              const targetSquad = hasChattedBrideFriend ? 'bride_family' : 'bride_friends';
              const targetId = hasChattedBrideFriend ? 'syed' : 'sai';
              navigateToBrideSideMember(targetId);
              setActiveFriend(targetSquad);
              setActiveFriendMemberId(targetId);
              setActiveModal('friend_interaction');
            } else if (taskId === 'trivia') {
              handleFastTravel('nikah');
              setActiveModal('couple_trivia');
            } else if (taskId === 'dua') {
              handleFastTravel('nikah');
              setActiveModal('dua_blessing');
            } else if (taskId === 'memories') {
              handleFastTravel('gallery');
            }
          }}
        />
      )}

      {/* Joota Chupai Shoe Treasure Hunt Modal */}
      {activeModal === 'joota_chupai' && (
        <JootaChupaiModal
          team={weddingTeam}
          alreadyClaimed={jootaFound}
          onClaimReward={() => {
            setJootaFound(true);
            awardTeamPoints(150);
            completeQuest('quest-joota');
            showCelebrationToast(
              weddingTeam === 'bride'
                ? '👞✨ Team Bride found the Hidden Jootis! +150 Points!'
                : '👞✨ Team Groom rescued the Hidden Jootis! +150 Points!'
            );
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Stage Keepsake Photo Modal */}
      {activeModal === 'stage_photo' && (
        <StagePhotoModal
          gender={selectedCharacter}
          team={weddingTeam}
          onClose={() => setActiveModal(null)}
          onPhotoDownloaded={() => {
            awardTeamPoints(35);
            showCelebrationToast('📸 Keepsake PNG Downloaded! +35 Team Points!');
          }}
        />
      )}

      {/* Sacred Du'a & Wedding Blessing Modal */}
      {activeModal === 'dua_blessing' && (
        <DuaBlessingModal
          onClose={() => setActiveModal(null)}
          releasedLanternCount={wishLanterns.length}
          onDuaSubmitted={({ author, duaTitle, duaText, message }) => {
            const lanternDisplay = message ? `${message} (${duaText})` : duaText;
            const newLantern: WishLanternItem = {
              id: `lantern-${Date.now()}`,
              author,
              text: lanternDisplay,
              seed: Math.random() * 100,
              spawnedAt: Date.now(),
              team: weddingTeam,
            };
            const newEntry: DuaWishExportRow = {
              id: `dua-${Date.now()}`,
              submittedAt: new Date().toLocaleString(),
              author,
              duaTitle,
              duaText,
              message,
              source: "Offer Sacred Du'a",
            };
            setWishLanterns((prev) => [...prev, newLantern]);
            setDuaEntries((prev) => [...prev, newEntry]);
            awardTeamPoints(40);
            showCelebrationToast(
              `🏮 Wish Lantern released for ${author}! Look up above the courtyard! (+40 Pts)`
            );
          }}
        />
      )}

      {/* Story Chapter Lightbox */}
      {activeModal === 'story' && selectedStory && (
        <StoryModal
          story={selectedStory}
          allStories={STORY_CARDS}
          onClose={() => setActiveModal(null)}
          onSelectStory={(story) => {
            setSelectedStory(story);
            if (!readStories.includes(story.id)) {
              const updated = [...readStories, story.id];
              setReadStories(updated);
              updateQuestProgress('quest-story', updated.length, STORY_CARDS.length);
            }
          }}
        />
      )}

      {/* Gallery Lightbox */}
      {activeModal === 'gallery' && selectedPhoto && (
        <GalleryLightbox
          photo={selectedPhoto}
          allPhotos={GALLERY_PHOTOS}
          onClose={() => setActiveModal(null)}
          onSelectPhoto={setSelectedPhoto}
        />
      )}

      {/* Pause & Settings Modal */}
      {activeModal === 'settings' && (
        <SettingsModal
          settings={settings}
          timeOfDay={timeOfDay}
          onSetTimeOfDay={(mode) => {
            setTimeOfDay(mode);
          }}
          team={weddingTeam}
          onSetTeam={(nextTeam) => setWeddingTeam(nextTeam)}
          onUpdateSettings={(newSettings) => setSettings((prev) => ({ ...prev, ...newSettings }))}
          onClose={() => setActiveModal(null)}
          onChangeCharacter={() => {
            setActiveModal(null);
            setGamePhase('character_select');
          }}
          onResetJourney={() => {
            setActiveModal(null);
            setQuests(INITIAL_QUESTS);
            setCollectedTokens([]);
            setReadStories([]);
            setWishLanterns([]);
            setJootaFound(false);
            setTriviaCompleted(false);
            setAudienceUnlockedFanfarePlayed(false);
            setTeamScores({ bride: 50, groom: 50 });
            setTimeOfDay('morning');
            setJourneyCompletedShown(false);
            setPlayerPosition([0, 0, 42.5]);
            setGamePhase('welcome');
          }}
        />
      )}

      {/* Journey Complete Modal */}
      {activeModal === 'journey_complete' && (
        <JourneyCompleteModal
          onClose={() => setActiveModal(null)}
          onOpenInvitation={() => setActiveModal('wedding_info')}
        />
      )}
    </div>
  );
};
