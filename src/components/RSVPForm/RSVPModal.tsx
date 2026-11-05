import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { RSVPFormData } from '../../types';
import { X, Send, Heart, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface RSVPModalProps {
  onClose: () => void;
  onSubmitSuccess: (data: RSVPFormData) => void;
}

export const RSVPModal: React.FC<RSVPModalProps> = ({ onClose, onSubmitSuccess }) => {
  const [formData, setFormData] = useState<RSVPFormData>({
    fullName: '',
    emailOrPhone: '',
    attendeesCount: 1,
    status: 'attending',
    dietaryOrNotes: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!formData.emailOrPhone.trim()) {
      errs.emailOrPhone = 'Please provide an email or phone number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    palaceAudio.playInteractionFeedback();

    if (formData.status === 'attending') {
      // Trigger joyous confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#dfb15b', '#edd28c', '#168b75', '#ffffff'],
      });
    }

    setIsSubmitted(true);
    onSubmitSuccess(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#062c24] via-[#07241e] to-[#031311] border-2 border-palace-gold/50 rounded-3xl p-6 sm:p-10 shadow-gold-glow text-center my-8">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <>
            <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold">
                Royal Reception & Nikah
              </span>
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-bold text-palace-ivory mb-2">
              RSVP Confirmation
            </h2>
            <p className="text-xs sm:text-sm text-palace-ivory-muted max-w-md mx-auto mb-6">
              Kindly confirm your presence by {WEDDING_CONFIG.schedule.rsvpDeadline} so we may prepare for your arrival.
            </p>

            {/* Honest Backend/Demo Status Banner */}
            <div className="mb-6 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-left text-xs text-amber-200">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
              <div>
                <strong className="font-semibold text-amber-300">Front-end Demonstration Mode: </strong>
                <span>
                  {WEDDING_CONFIG.rsvp.isBackendConnected
                    ? 'Submissions are stored directly in your cloud database.'
                    : 'Submissions are validated and stored locally in this browser session. To connect Firebase or Supabase backend, update src/config/wedding.ts.'}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Tariq Al-Mansoor & Family"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory placeholder-palace-ivory-muted/40 focus:outline-none focus:border-palace-gold text-sm"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email or Phone */}
              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Contact Email or Phone Number *
                </label>
                <input
                  type="text"
                  placeholder="name@example.com or +1 234 567 890"
                  value={formData.emailOrPhone}
                  onChange={(e) => setFormData({ ...formData, emailOrPhone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory placeholder-palace-ivory-muted/40 focus:outline-none focus:border-palace-gold text-sm"
                />
                {errors.emailOrPhone && (
                  <p className="text-xs text-red-400 mt-1">{errors.emailOrPhone}</p>
                )}
              </div>

              {/* Attendance Status */}
              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1.5">
                  Attendance Response *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'attending' })}
                    className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                      formData.status === 'attending'
                        ? 'bg-palace-emerald border-palace-gold text-palace-ivory shadow-gold-glow'
                        : 'bg-black/30 border-emerald-900/40 text-palace-ivory-muted'
                    }`}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'declined' })}
                    className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                      formData.status === 'declined'
                        ? 'bg-rose-950/60 border-rose-500/60 text-palace-ivory'
                        : 'bg-black/30 border-emerald-900/40 text-palace-ivory-muted'
                    }`}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </div>

              {/* Number of Attendees */}
              {formData.status === 'attending' && (
                <div>
                  <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                    Number of Guests Attending
                  </label>
                  <select
                    value={formData.attendeesCount}
                    onChange={(e) =>
                      setFormData({ ...formData, attendeesCount: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory focus:outline-none focus:border-palace-gold text-sm"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num} className="bg-palace-dark text-palace-ivory">
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Message / Dietary Restrictions */}
              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Congratulations Message or Dietary Preferences (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Share a sweet prayer or dietary note (Halal, vegetarian, etc.)"
                  value={formData.dietaryOrNotes}
                  onChange={(e) => setFormData({ ...formData, dietaryOrNotes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory placeholder-palace-ivory-muted/40 focus:outline-none focus:border-palace-gold text-sm"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full mt-2 py-3.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-sm tracking-wide shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Confirm RSVP Response</span>
              </button>
            </form>
          </>
        ) : (
          /* Confirmation Success View */
          <div className="py-6 animate-fade-in text-center">
            <div className="w-16 h-16 rounded-full bg-palace-emerald border-2 border-palace-gold text-palace-gold flex items-center justify-center mx-auto mb-4 shadow-gold-glow">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-display text-2xl font-bold text-palace-ivory mb-2">
              JazakAllah Khair!
            </h3>
            <p className="text-sm text-palace-gold mb-4 font-serif italic">
              Your response has been registered with heartfelt gratitude.
            </p>

            <div className="p-4 rounded-2xl bg-black/30 border border-palace-gold/30 text-left text-xs text-palace-ivory-muted space-y-1 mb-6">
              <div>
                <strong className="text-palace-gold">Guest: </strong> {formData.fullName}
              </div>
              <div>
                <strong className="text-palace-gold">Status: </strong>{' '}
                {formData.status === 'attending'
                  ? `Attending (${formData.attendeesCount} guests)`
                  : 'Declined with best wishes'}
              </div>
              {formData.dietaryOrNotes && (
                <div>
                  <strong className="text-palace-gold">Message: </strong> {formData.dietaryOrNotes}
                </div>
              )}
            </div>

            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onClose();
              }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-sm tracking-wide shadow-gold-glow hover:brightness-110 transition-all"
            >
              Continue Exploring Palace
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
