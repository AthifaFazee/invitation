import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { GuestSharedMember } from '../../config/brideSidePeople';
import { X, Heart, Sparkles, Send, CheckCircle2, UserPlus, Footprints } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface GuestMemberShareModalProps {
  sharedMembers: GuestSharedMember[];
  onShareMemberWish: (name: string, wish: string) => void;
  onStandUp: () => void;
  onCloseStaySeated: () => void;
}

const SAMPLE_WISHES = [
  'Wishing you both a lifetime filled with love, endless laughter, and gentle moments together! ❤️',
  'May your marriage always be blessed with barakah, peace, and beautiful memories every single day!',
  'Here is to growing together, supporting each other’s dreams, and choosing love forever!',
];

export const GuestMemberShareModal: React.FC<GuestMemberShareModalProps> = ({
  sharedMembers,
  onShareMemberWish,
  onStandUp,
  onCloseStaySeated,
}) => {
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const brideName = WEDDING_CONFIG.couple.bride;
  const groomName = WEDDING_CONFIG.couple.groom;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !wish.trim()) return;

    palaceAudio.playInteractionFeedback();
    palaceAudio.playRandomChime();
    onShareMemberWish(name.trim(), wish.trim());
    setJustSubmitted(true);
    setName('');
    setWish('');

    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ffd055', '#16baa3', '#ffffff', '#ff758f'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/65 rounded-3xl p-5 sm:p-7 shadow-gold-glow text-center my-auto">
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onCloseStaySeated();
          }}
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
          title="Stay Seated & Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-palace-gold/15 border border-palace-gold/35 mb-2 text-palace-gold text-[11px] font-bold uppercase tracking-widest">
          <UserPlus className="w-3.5 h-3.5 text-palace-gold" />
          <span>Seated at Bride&apos;s Table • Share Your Wish</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-palace-ivory mb-1">
          Join the Celebration &amp; Share!
        </h3>
        <p className="text-xs text-palace-ivory-muted mb-4">
          Now that you&apos;ve taken a seat, add your name and a heartfelt wish for {brideName} &amp; {groomName} to become a sharing member!
        </p>

        {justSubmitted && (
          <div className="mb-4 p-3 rounded-2xl bg-emerald-950/70 border border-emerald-400/50 text-emerald-200 text-xs flex items-center justify-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>Your heartfelt message has been added as a Bride&apos;s Table Member! ❤️</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-left mb-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-palace-gold mb-1">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              maxLength={40}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-palace-gold/35 text-sm text-palace-ivory placeholder:text-palace-ivory/40 focus:outline-none focus:border-palace-gold"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-palace-gold">
                Your Message for {brideName} &amp; {groomName}
              </label>
              <button
                type="button"
                onClick={() => {
                  const pick = SAMPLE_WISHES[Math.floor(Math.random() * SAMPLE_WISHES.length)];
                  setWish(pick);
                }}
                className="text-[10px] text-palace-gold/80 hover:text-palace-gold underline"
              >
                Use Inspiration ✨
              </button>
            </div>
            <textarea
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder={`Write a heart-touching wish for ${brideName} & ${groomName}...`}
              rows={3}
              maxLength={400}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-palace-gold/35 text-sm text-palace-ivory placeholder:text-palace-ivory/40 focus:outline-none focus:border-palace-gold resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-palace-gold to-[#edd28c] text-[#031311] font-display font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow hover:brightness-110 active:scale-[0.99] transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Share My Wish as a Member</span>
          </button>
        </form>

        {/* Shared Members Preview */}
        {sharedMembers.length > 0 && (
          <div className="mb-4 text-left bg-black/30 border border-palace-gold/25 rounded-2xl p-3 max-h-36 overflow-y-auto space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-palace-gold flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[#ff758f]" />
              <span>Shared Guest Wishes ({sharedMembers.length})</span>
            </div>
            {sharedMembers.map((m) => (
              <div key={m.id} className="p-2 rounded-xl bg-[#041d17]/90 border border-palace-gold/20 text-xs">
                <div className="font-bold text-palace-gold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>{m.name}</span>
                </div>
                <p className="text-palace-ivory/90 text-[11px] mt-0.5 leading-snug">"{m.wish}"</p>
              </div>
            ))}
          </div>
        )}

        {/* Stay Seated vs Stand Up & Explore Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onCloseStaySeated();
            }}
            className="py-2.5 rounded-xl bg-black/45 hover:bg-palace-gold/15 border border-palace-gold/40 text-palace-gold font-display font-bold text-xs uppercase tracking-wider transition-all"
          >
            🪑 Stay Seated at Table
          </button>
          <button
            type="button"
            onClick={() => {
              palaceAudio.playInteractionFeedback();
              onStandUp();
            }}
            className="py-2.5 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 border border-emerald-400/50 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
          >
            <Footprints className="w-4 h-4" />
            <span>Stand Up &amp; Explore</span>
          </button>
        </div>
      </div>
    </div>
  );
};
