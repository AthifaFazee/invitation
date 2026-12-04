import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { X, Heart, Sparkles, Send, CheckCircle2, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface DuaBlessingModalProps {
  onClose: () => void;
  onDuaSubmitted: (duaText: string, authorName: string) => void;
  releasedLanternCount?: number;
}

const PRESET_DUAS = [
  {
    title: 'Sunnah Nikah Blessing (Prophetic Du’a)',
    arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    transliteration: "BarakAllahu laka wa baraka 'alayka wa jama'a baynakuma fee khayr",
    meaning:
      'May Allah bless you, shower His boundless blessings upon you, and unite both of your hearts in goodness, love, and piety. (Abu Dawud & Tirmidhi)',
  },
  {
    title: 'Du’a for Loving Family & Comfort (Surah Al-Furqan 25:74)',
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    transliteration: "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama",
    meaning:
      'Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us leaders of the righteous.',
  },
  {
    title: 'Du’a for Boundless Mawaddah (Affection & Mercy)',
    arabic: 'اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِهِمَا كَمَا أَلَّفْتَ بَيْنَ القُلُوبِ الصَّالِحَةِ',
    transliteration: "Allahumma allif bayna quloobihima kama allafta baynal quloobis-saliha",
    meaning:
      'O Allah, unite their hearts in deep mutual tenderness, enduring patience (Sabr), and endless affection (Mawaddah).',
  },
];

export const DuaBlessingModal: React.FC<DuaBlessingModalProps> = ({
  onClose,
  onDuaSubmitted,
  releasedLanternCount = 0,
}) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customAuthor, setCustomAuthor] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    palaceAudio.playInteractionFeedback();
    palaceAudio.playRandomChime();

    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ffd055', '#16baa3', '#ffffff', '#edd28c'],
    });

    const chosenDua = customMessage.trim()
      ? customMessage
      : PRESET_DUAS[selectedPresetIndex].transliteration;
    const author = customAuthor.trim() ? customAuthor : 'An Honoured Guest';

    onDuaSubmitted(chosenDua, author);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-3xl p-5 sm:p-8 shadow-gold-glow text-center my-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <>
            <div className="flex items-center justify-center gap-2 mb-2 text-palace-gold">
              <Heart className="w-4 h-4 text-palace-gold" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold">
                Sacred Wedding Du’as
              </span>
              <Sparkles className="w-4 h-4 text-palace-gold" />
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-palace-ivory mb-1">
              Offer a Holy Du’a & Blessing
            </h3>
            <p className="text-xs text-palace-ivory-muted max-w-md mx-auto mb-6">
              Bestow prayers of barakah, harmony, and eternal joy for {WEDDING_CONFIG.couple.groom} & {WEDDING_CONFIG.couple.bride}.
            </p>

            {/* Preset Du'a Tabs */}
            <div className="space-y-3 mb-6 text-left">
              <label className="block text-xs font-display font-semibold text-palace-gold">
                Select a Prophetic Wedding Blessing:
              </label>

              {PRESET_DUAS.map((item, idx) => (
                <div
                  key={`preset-${idx}`}
                  onClick={() => setSelectedPresetIndex(idx)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    selectedPresetIndex === idx
                      ? 'bg-palace-emerald/80 border-palace-gold shadow-gold-glow'
                      : 'bg-black/30 border-emerald-900/50 hover:border-palace-gold/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-palace-ivory">
                      {item.title}
                    </span>
                    {selectedPresetIndex === idx && (
                      <span className="w-2.5 h-2.5 rounded-full bg-palace-gold shadow-sm" />
                    )}
                  </div>
                  <div className="text-sm font-serif text-right text-palace-gold-light my-1 leading-relaxed">
                    {item.arabic}
                  </div>
                  <div className="text-[11px] italic text-palace-ivory font-serif">
                    "{item.transliteration}"
                  </div>
                  <div className="text-[10px] text-palace-ivory-muted mt-1 leading-normal">
                    {item.meaning}
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Personal Blessing */}
            <form onSubmit={handleSubmit} className="text-left space-y-3.5 border-t border-palace-gold/20 pt-4">
              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tariq & Aisha Al-Mansoor"
                  value={customAuthor}
                  onChange={(e) => setCustomAuthor(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory text-xs focus:outline-none focus:border-palace-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Write Your Personal Prayer or Message (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Add your heartfelt words of love and blessings..."
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory text-xs focus:outline-none focus:border-palace-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Release Du’a &amp; Sky Wish Lantern 🏮</span>
              </button>
              {releasedLanternCount > 0 && (
                <div className="text-center text-[11px] text-palace-gold/80 pt-1">
                  🏮 {releasedLanternCount} blessed wish {releasedLanternCount === 1 ? 'lantern is' : 'lanterns are'} currently glowing in the sky
                </div>
              )}
            </form>
          </>
        ) : (
          /* Success Screen */
          <div className="py-6 animate-fade-in text-center">
            <div className="w-16 h-16 rounded-full bg-palace-emerald border-2 border-palace-gold text-palace-gold flex items-center justify-center mx-auto mb-4 shadow-gold-glow">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h4 className="font-display text-2xl font-bold text-palace-ivory mb-2">
              Ameen Ya Rabb! 🏮
            </h4>
            <p className="font-serif italic text-sm text-palace-gold-light mb-4">
              Your du’a wish lantern has been ignited and released into the palace sky! Look up above the Nikah stage to see it soaring.
            </p>

            <button
              onClick={() => {
                palaceAudio.playInteractionFeedback();
                onClose();
              }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 transition-all"
            >
              Continue Celebrating
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
