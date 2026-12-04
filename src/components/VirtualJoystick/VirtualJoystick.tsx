import React, { useRef, useState, useEffect } from 'react';
import { setVirtualJoystick, triggerInteractInput } from '../../game/controls/useInputControls';
import { Sparkles, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface VirtualJoystickProps {
  hasNearbyInteraction: boolean;
  interactionText?: string;
  onInteract?: () => void;
  isTouchDevice?: boolean;
}

export const VirtualJoystick: React.FC<VirtualJoystickProps> = ({
  hasNearbyInteraction,
  interactionText,
  onInteract,
  isTouchDevice = false,
}) => {
  // Joystick drag state (isolated via pointerId so right-side camera swipe works simultaneously)
  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });
  const [isJoystickActive, setIsJoystickActive] = useState(false);
  const joystickPointerId = useRef<number | null>(null);
  const lastTouchTriggerRef = useRef<number>(0);
  const [showCameraHint, setShowCameraHint] = useState(true);

  // Reset joystick vector when component unmounts
  useEffect(() => {
    const timer = window.setTimeout(() => setShowCameraHint(false), 4500);
    return () => {
      window.clearTimeout(timer);
      setVirtualJoystick(0, 0);
    };
  }, []);

  const updateJoystick = (clientX: number, clientY: number) => {
    const base = joystickBaseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxRadius = Math.max(26, rect.width / 2 - 14);

    let dx = clientX - centerX;
    let dy = clientY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > maxRadius) {
      dx = (dx / distance) * maxRadius;
      dy = (dy / distance) * maxRadius;
    }

    setKnobPos({ x: dx, y: dy });

    // Normalized vector (-1 to 1)
    const normX = dx / maxRadius;
    const normY = -dy / maxRadius; // invert Y so up is positive forward
    setVirtualJoystick(normX, normY);
  };

  const resetJoystick = () => {
    joystickPointerId.current = null;
    setIsJoystickActive(false);
    setKnobPos({ x: 0, y: 0 });
    setVirtualJoystick(0, 0);
  };

  const handleJoystickPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (joystickPointerId.current !== null) return;
    joystickPointerId.current = e.pointerId;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsJoystickActive(true);
    updateJoystick(e.clientX, e.clientY);
  };

  const handleJoystickPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joystickPointerId.current !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    updateJoystick(e.clientX, e.clientY);
  };

  const handleJoystickPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joystickPointerId.current !== e.pointerId) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    resetJoystick();
  };

  const triggerInteraction = () => {
    palaceAudio.playInteractionFeedback();
    triggerInteractInput();
    if (onInteract) onInteract();
  };

  const handleTouchAction = (e: React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    lastTouchTriggerRef.current = Date.now();
    triggerInteraction();
  };

  const handleClickAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Avoid double-triggering right after touchstart
    if (Date.now() - lastTouchTriggerRef.current < 450) return;
    triggerInteraction();
  };

  return (
    <div
      className={`${
        isTouchDevice ? 'flex' : 'flex md:hidden'
      } virtual-joystick-zone pointer-events-none fixed inset-x-0 bottom-0 z-40 select-none pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] items-end justify-between`}
    >
      {/* Ergonomic Virtual Joystick (Left Thumb) */}
      <div className="pointer-events-auto relative flex items-center justify-center p-1">
        <div
          ref={joystickBaseRef}
          data-joystick-pad="true"
          onPointerDown={handleJoystickPointerDown}
          onPointerMove={handleJoystickPointerMove}
          onPointerUp={handleJoystickPointerEnd}
          onPointerCancel={handleJoystickPointerEnd}
          onLostPointerCapture={resetJoystick}
          className={`relative w-24 h-24 [@media(min-height:520px)]:w-28 [@media(min-height:520px)]:h-28 rounded-full border-2 bg-palace-dark/70 backdrop-blur-md flex items-center justify-center transition-all touch-none ${
            isJoystickActive
              ? 'border-palace-gold shadow-[0_0_24px_rgba(255,208,85,0.45)] scale-105'
              : 'border-palace-gold/45 shadow-lg'
          }`}
        >
          {/* Inner Track Ring & Directional Cues */}
          <div className="absolute inset-2.5 rounded-full border border-dashed border-palace-gold/25 pointer-events-none" />
          <ChevronUp className="w-3 h-3 text-palace-gold/45 absolute top-1.5 left-1/2 -translate-x-1/2 pointer-events-none" />
          <ChevronDown className="w-3 h-3 text-palace-gold/45 absolute bottom-1.5 left-1/2 -translate-x-1/2 pointer-events-none" />
          <ChevronLeft className="w-3 h-3 text-palace-gold/45 absolute left-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <ChevronRight className="w-3 h-3 text-palace-gold/45 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />

          {/* Tactile Gold Thumb Knob */}
          <div
            className={`w-10 h-10 [@media(min-height:520px)]:w-12 [@media(min-height:520px)]:h-12 rounded-full bg-gradient-to-br from-[#ffe28a] via-palace-gold to-[#b88928] shadow-lg border-2 border-palace-ivory/75 flex items-center justify-center pointer-events-none ${
              isJoystickActive ? 'scale-110' : 'transition-transform duration-100'
            }`}
            style={{
              transform: `translate(${knobPos.x}px, ${knobPos.y}px)`,
            }}
          >
            <div className="w-3.5 h-3.5 rounded-full bg-palace-dark/45 ring-1 ring-palace-ivory/40" />
          </div>
        </div>
      </div>

      {/* Right Side: Open Canvas Camera Orbit (no Look pad) + Contextual Action Button */}
      <div className="flex flex-col items-end gap-2">
        {showCameraHint && !hasNearbyInteraction && (
          <div className="pointer-events-none flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-palace-dark/65 backdrop-blur-sm border border-palace-gold/30 text-[10px] text-palace-ivory/90 tracking-wide shadow-md animate-fade-in">
            <RotateCw className="w-3 h-3 text-palace-gold" />
            <span>Swipe right side to rotate camera</span>
          </div>
        )}

        {hasNearbyInteraction && (
          <button
            type="button"
            onTouchStart={handleTouchAction}
            onClick={handleClickAction}
            className="pointer-events-auto animate-bounce flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wide shadow-gold-glow border border-palace-ivory/70 active:scale-95"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="max-w-[180px] truncate">{interactionText || 'INTERACT'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
