import React from 'react';
import { Smartphone, RotateCw, Maximize2, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/wedding';

interface LandscapePromptOverlayProps {
  onRequestLandscape: () => void;
  onDismiss: () => void;
}

/**
 * Full-screen mobile prompt shown in Portrait orientation guiding the guest
 * to rotate their device into Landscape mode for optimal 3D exploration & dual-thumb controls.
 */
export const LandscapePromptOverlay: React.FC<LandscapePromptOverlayProps> = ({
  onRequestLandscape,
  onDismiss,
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#062c24] via-[#041d17] to-[#031311] text-center select-none animate-fade-in">
      {/* Decorative Border Frame */}
      <div className="absolute inset-4 rounded-3xl border border-palace-gold/30 pointer-events-none" />
      <div className="absolute inset-6 rounded-2xl border border-palace-gold/15 pointer-events-none" />

      {/* Top Royal Badge */}
      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-palace-gold/40 mb-8 shadow-md">
        <Sparkles className="w-3.5 h-3.5 text-palace-gold" />
        <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-palace-gold">
          Kingdom of Nikah • {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}
        </span>
      </div>

      {/* Animated Rotating Phone Graphic */}
      <div className="relative w-28 h-28 flex items-center justify-center mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-palace-gold/35 animate-spin [animation-duration:12s]" />
        <div className="animate-rotate-landscape flex items-center justify-center w-16 h-16 rounded-2xl bg-palace-gold/15 border-2 border-palace-gold text-palace-gold shadow-gold-glow">
          <Smartphone className="w-9 h-9" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-palace-gold text-palace-dark flex items-center justify-center shadow-lg">
          <RotateCw className="w-4 h-4" />
        </div>
      </div>

      <h2 className="font-display text-2xl font-bold text-palace-ivory tracking-wide mb-2">
        Rotate to Landscape View
      </h2>

      <p className="text-sm text-palace-ivory-muted max-w-xs leading-relaxed mb-8 font-light">
        Please tilt your phone horizontally into{' '}
        <span className="text-palace-gold font-medium">Landscape Mode</span> to enjoy the full 3D Royal Palace & dual-thumb controls.
      </p>

      {/* Auto-Rotate / Fullscreen Trigger (Works natively on Android/Chrome) */}
      <button
        onClick={onRequestLandscape}
        className="w-full max-w-xs px-6 py-4 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-sm tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2.5 mb-5"
      >
        <Maximize2 className="w-4 h-4 text-palace-dark" />
        <span>Switch to Landscape Mode</span>
      </button>

      {/* Subtle bypass if user prefers or device has hardware rotation locked */}
      <button
        onClick={onDismiss}
        className="text-xs text-palace-ivory-muted/70 hover:text-palace-gold underline underline-offset-4 transition-colors py-2 px-4"
      >
        Continue in Portrait Anyway
      </button>
    </div>
  );
};
