import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameCanvas } from '../game/GameCanvas';
import { InteractiveTarget } from '../game/environment/PalaceWorld';
import { WelcomeScreen } from '../components/Welcome/WelcomeScreen';
import { CharacterSelectModal } from '../components/CharacterSelect/CharacterSelectModal';
import { HUD } from '../components/HUD/HUD';
import { VirtualJoystick } from '../components/VirtualJoystick/VirtualJoystick';
import { InteractionPrompt } from '../components/InteractionPrompt/InteractionPrompt';
import { WeddingInfoModal } from '../components/WeddingInfo/WeddingInfoModal';
import { RSVPModal } from '../components/RSVPForm/RSVPModal';
import { StoryModal } from '../components/StoryModal/StoryModal';
import { GalleryLightbox } from '../components/GalleryLightbox/GalleryLightbox';
import { SettingsModal } from '../components/PauseSettings/SettingsModal';
import { JourneyCompleteModal } from '../components/Celebration/JourneyCompleteModal';
import { StagePhotoModal } from '../components/MarriageHall/StagePhotoModal';
import { DuaBlessingModal } from '../components/MarriageHall/DuaBlessingModal';
import { BanquetMenuModal } from '../components/MarriageHall/BanquetMenuModal';
import { FriendInteractionModal, FriendType } from '../components/MarriageHall/FriendInteractionModal';
import { VehicleInspectionModal } from '../components/MarriageHall/VehicleInspectionModal';
import { WeddingPosterModal } from '../components/MarriageHall/WeddingPosterModal';
import {
  CharacterGender,
  GameSettings,
  Quest,
  SceneLocation,
  StoryCard,
  GalleryPhoto,
  RSVPFormData,
} from '../types';
import { INITIAL_QUESTS } from '../config/quests';
import { STORY_CARDS } from '../config/story';
import { GALLERY_PHOTOS } from '../config/gallery';
import { palaceAudio } from '../game/audio/PalaceAudio';
import confetti from 'canvas-confetti';

export const App: React.FC = () => {
  // Game Flow State
  const [gamePhase, setGamePhase] = useState<'welcome' | 'character_select' | 'exploring'>('welcome');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterGender>('male');

  // Player 3D Position — Starts in the Arrival Forecourt in front of the Cars, Bikes & Grand Red Carpet at z = 42.5
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0, 42.5]);

  // Quests & Discoveries State
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [collectedTokens, setCollectedTokens] = useState<string[]>([]);
  const [readStories, setReadStories] = useState<string[]>([]);
  const [rsvpCompleted, setRsvpCompleted] = useState<boolean>(false);

  // Interaction State
  const [nearbyTarget, setNearbyTarget] = useState<InteractiveTarget | null>(null);

  // Active Modals State
  const [activeModal, setActiveModal] = useState<
    | 'wedding_info'
    | 'rsvp'
    | 'story'
    | 'gallery'
    | 'settings'
    | 'journey_complete'
    | 'stage_photo'
    | 'dua_blessing'
    | 'banquet_menu'
    | 'friend_interaction'
    | 'vehicle_inspection'
    | 'wedding_poster'
    | null
  >(null);
  const [selectedStory, setSelectedStory] = useState<StoryCard | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeFriend, setActiveFriend] = useState<FriendType>('bride_friend');
  const [activeVehicle, setActiveVehicle] = useState<'car' | 'bike'>('car');

  // Audio & Settings State
  const [isMuted, setIsMuted] = useState(false);
  const [settings, setSettings] = useState<GameSettings>({
    soundEnabled: true,
    volume: 0.5,
    lowGraphics: false,
    reducedMotion: false,
  });

  // Calculate exploration progress percentage (0 - 100%)
  const explorationProgress = useMemo(() => {
    const totalPoints = quests.length + STORY_CARDS.length + GALLERY_PHOTOS.length + 3;
    const completedQuests = quests.filter((q) => q.completed).length;
    const pointsEarned =
      completedQuests + readStories.length + collectedTokens.length + (rsvpCompleted ? 1 : 0);
    return Math.min(100, Math.round((pointsEarned / totalPoints) * 100));
  }, [quests, readStories, collectedTokens, rsvpCompleted]);

  // Determine current active quest
  const activeQuest = useMemo(() => {
    return quests.find((q) => !q.completed) || null;
  }, [quests]);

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
      case 'friend_bride': {
        setActiveFriend('bride_friend');
        setActiveModal('friend_interaction');
        break;
      }

      case 'friend_groom': {
        setActiveFriend('groom_friend');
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

      case 'stage_photo': {
        setActiveModal('stage_photo');
        completeQuest('quest-nikah');
        break;
      }

      case 'dua_blessing': {
        setActiveModal('dua_blessing');
        completeQuest('quest-nikah');
        break;
      }

      case 'banquet_menu': {
        setActiveModal('banquet_menu');
        break;
      }

      case 'petal_shower': {
        palaceAudio.playRandomChime();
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
        alert('✨ Savoring Royal Kahwah: You took a warm cup of aromatic Saffron-Cardamom Kahwah and sweet Medjool dates! May your life be filled with sweetness.');
        break;
      }

      case 'story': {
        const card = nearbyTarget.data as StoryCard;
        setSelectedStory(card);
        setActiveModal('story');

        if (!readStories.includes(card.id)) {
          const updated = [...readStories, card.id];
          setReadStories(updated);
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
          updateQuestProgress('quest-memories', updated.length, 3);
        }
        break;
      }

      case 'nikah_info': {
        setActiveModal('wedding_info');
        completeQuest('quest-nikah');
        break;
      }

      case 'rsvp': {
        setActiveModal('rsvp');
        break;
      }
    }
  }, [nearbyTarget, readStories, collectedTokens, completeQuest, updateQuestProgress]);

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

  // RSVP Submission Handler
  const handleRSVPSuccess = (data: RSVPFormData) => {
    setRsvpCompleted(true);
    completeQuest('quest-rsvp');

    const allDone = quests.filter((q) => q.id !== 'quest-rsvp').every((q) => q.completed);
    if (allDone) {
      setTimeout(() => {
        setActiveModal('journey_complete');
      }, 1500);
    }
  };

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMuted = palaceAudio.toggleMute();
    setIsMuted(nextMuted);
    setSettings((prev) => ({ ...prev, soundEnabled: !nextMuted }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-palace-dark select-none">
      {/* 3D WebGL Canvas Layer */}
      <GameCanvas
        selectedCharacter={selectedCharacter}
        playerPosition={playerPosition}
        onPlayerPositionChange={setPlayerPosition}
        onNearbyTargetChange={setNearbyTarget}
        collectedTokens={collectedTokens}
        readStories={readStories}
        lowGraphics={settings.lowGraphics}
        reducedMotion={settings.reducedMotion}
        cinematicWelcome={gamePhase === 'welcome'}
      />

      {/* Welcome Screen Overlay */}
      {gamePhase === 'welcome' && (
        <WelcomeScreen
          onStartJourney={() => setGamePhase('character_select')}
          onViewInvitation={() => setActiveModal('wedding_info')}
        />
      )}

      {/* Character Selection Modal */}
      {gamePhase === 'character_select' && (
        <CharacterSelectModal
          onSelect={(gender) => {
            setSelectedCharacter(gender);
            setGamePhase('exploring');
          }}
        />
      )}

      {/* Exploration HUD & Controls (when actively playing) */}
      {gamePhase === 'exploring' && (
        <>
          <HUD
            gender={selectedCharacter}
            quests={quests}
            activeQuest={activeQuest}
            explorationProgress={explorationProgress}
            playerPosition={playerPosition}
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onOpenInvitation={() => setActiveModal('wedding_info')}
            onOpenSettings={() => setActiveModal('settings')}
            onFastTravel={handleFastTravel}
          />

          {/* Desktop Contextual Prompt */}
          {nearbyTarget && !activeModal && (
            <InteractionPrompt
              actionText={nearbyTarget.actionText}
              onTrigger={handleTriggerInteraction}
            />
          )}

          {/* Mobile Virtual Joystick & Touch Look Pad */}
          <VirtualJoystick
            hasNearbyInteraction={Boolean(nearbyTarget && !activeModal)}
            interactionText={nearbyTarget?.actionText}
            onInteract={handleTriggerInteraction}
          />
        </>
      )}

      {/* =========================================================================
          ACTIVE MODAL POPUPS & INTERACTION OVERLAYS
      ========================================================================== */}
      {/* Bride & Groom Friends Welcoming Dialog */}
      {activeModal === 'friend_interaction' && (
        <FriendInteractionModal
          friendType={activeFriend}
          onClose={() => setActiveModal(null)}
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
          onOpenRSVP={() => setActiveModal('rsvp')}
        />
      )}

      {/* RSVP Form Modal */}
      {activeModal === 'rsvp' && (
        <RSVPModal
          onClose={() => setActiveModal(null)}
          onSubmitSuccess={handleRSVPSuccess}
        />
      )}

      {/* Stage Keepsake Photo Modal */}
      {activeModal === 'stage_photo' && (
        <StagePhotoModal
          gender={selectedCharacter}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Sacred Du'a & Wedding Blessing Modal */}
      {activeModal === 'dua_blessing' && (
        <DuaBlessingModal
          onClose={() => setActiveModal(null)}
          onDuaSubmitted={(dua, author) => {
            // Success logged
          }}
        />
      )}

      {/* Royal Wedding Banquet Menu Tasting Modal */}
      {activeModal === 'banquet_menu' && (
        <BanquetMenuModal
          onClose={() => setActiveModal(null)}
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
            setPlayerPosition([0, 0, 34.5]);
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
