import React, { useRef, useState, useEffect } from 'react';
import { setVirtualJoystick, cameraLookDelta, triggerInteractInput } from '../../game/controls/useInputControls';
import { Sparkles, Eye } from 'lucide-react';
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
  // Joystick drag state
  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });
  const [isJoystickActive, setIsJoystickActive] = useState(false);
  const joystickTouchId = useRef<number | null>(null);

  // Look pad drag state
  const lookPadRef = useRef<HTMLDivElement>(null);
  const lookTouchId = useRef<number | null>(null);
  const lastLookPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastTouchTriggerRef = useRef<number>(0);

  // Reset joystick vector when component unmounts
  useEffect(() => {
    return () => {
      setVirtualJoystick(0, 0);
    };
  }, []);

  // Joystick touch listeners
  useEffect(() => {
    const base = joystickBaseRef.current;
    if (!base) return;

    const updateJoystick = (clientX: number, clientY: number) => {
      const rect = base.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const maxRadius = Math.max(20, rect.width / 2 - 10);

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

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (joystickTouchId.current !== null) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      joystickTouchId.current = touch.identifier;
      setIsJoystickActive(true);
      updateJoystick(touch.clientX, touch.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (joystickTouchId.current === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        if (touch.identifier === joystickTouchId.current) {
          e.preventDefault();
          e.stopPropagation();
          updateJoystick(touch.clientX, touch.clientY);
          break;
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === joystickTouchId.current) {
          joystickTouchId.current = null;
          setIsJoystickActive(false);
          setKnobPos({ x: 0, y: 0 });
          setVirtualJoystick(0, 0);
          break;
        }
      }
    };

    base.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      base.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);

  // Look pad touch listeners (non-passive & isolated from canvas pointer events)
  useEffect(() => {
    const pad = lookPadRef.current;
    if (!pad) return;

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (lookTouchId.current !== null) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      lookTouchId.current = touch.identifier;
      lastLookPos.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (lookTouchId.current === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        if (touch.identifier === lookTouchId.current) {
          e.preventDefault();
          e.stopPropagation();
          const dx = touch.clientX - lastLookPos.current.x;
          const dy = touch.clientY - lastLookPos.current.y;
          cameraLookDelta.dx += dx;
          cameraLookDelta.dy += dy;
          lastLookPos.current = { x: touch.clientX, y: touch.clientY };
          break;
        }
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === lookTouchId.current) {
          lookTouchId.current = null;
          break;
        }
      }
    };

    pad.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      pad.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);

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
      } virtual-joystick-zone pointer-events-none fixed inset-x-0 bottom-0 z-40 select-none pb-[max(0.65rem,env(safe-area-inset-bottom))] pl-[max(0.9rem,env(safe-area-inset-left))] pr-[max(0.9rem,env(safe-area-inset-right))] items-end justify-between`}
    >
      {/* Virtual Joystick (Left Thumb) */}
      <div className="pointer-events-auto relative flex items-center justify-center">
        <div
          ref={joystickBaseRef}
          onPointerDown={(e) => e.stopPropagation()}
          className={`w-20 h-20 [@media(min-height:520px)]:w-24 [@media(min-height:520px)]:h-24 rounded-full border-2 bg-palace-dark/65 backdrop-blur-md flex items-center justify-center transition-colors touch-none ${
            isJoystickActive ? 'border-palace-gold shadow-gold-glow' : 'border-palace-gold/40'
          }`}
        >
          {/* Outer ring dots */}
          <div className="absolute inset-2 rounded-full border border-dashed border-palace-gold/25 pointer-events-none" />

          {/* Draggable Knob */}
          <div
            className="w-9 h-9 [@media(min-height:520px)]:w-11 [@media(min-height:520px)]:h-11 rounded-full bg-gradient-to-br from-palace-gold to-palace-gold-dark shadow-md border border-palace-ivory/50 flex items-center justify-center text-palace-dark pointer-events-none transition-transform duration-75"
            style={{
              transform: `translate(${knobPos.x}px, ${knobPos.y}px)`,
            }}
          >
            <div className="w-3 h-3 rounded-full bg-palace-dark/40" />
          </div>
        </div>
      </div>

      {/* Right Thumb Controls: Contextual Action Button + Look Pad */}
      <div className="pointer-events-auto flex flex-col items-end gap-1.5">
        {hasNearbyInteraction && (
          <button
            type="button"
            onTouchStart={handleTouchAction}
            onClick={handleClickAction}
            className="animate-bounce flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-[11px] sm:text-xs tracking-wide shadow-gold-glow border border-palace-ivory/60 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="max-w-[175px] truncate">{interactionText || 'INTERACT'}</span>
          </button>
        )}

        {/* Touch Look Area */}
        <div
          ref={lookPadRef}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-20 h-16 [@media(min-height:520px)]:w-24 [@media(min-height:520px)]:h-20 rounded-2xl border border-palace-gold/35 bg-palace-dark/55 backdrop-blur-sm flex flex-col items-center justify-center text-center p-1.5 text-[9px] text-palace-ivory-muted/90 uppercase tracking-widest leading-tight touch-none"
        >
          <Eye className="w-3.5 h-3.5 text-palace-gold/80 mb-0.5" />
          <span>Look</span>
        </div>
      </div>
    </div>
  );
};
