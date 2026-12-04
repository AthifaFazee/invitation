import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { GuestSharedMember } from '../../config/brideSidePeople';
import { DuaWishExportRow } from '../../utils/excelExport';
import { downloadWeddingExcelSheet } from '../../utils/weddingExcelWorkbook';
import {
  X,
  Heart,
  Sparkles,
  Send,
  CheckCircle2,
  FileSpreadsheet,
  MessageCircle,
  Mail,
  PlusCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

export interface SubmittedDuaPayload {
  author: string;
  duaTitle: string;
  duaText: string;
  message: string;
}

interface DuaBlessingModalProps {
  onClose: () => void;
  onDuaSubmitted: (payload: SubmittedDuaPayload) => void;
  releasedLanternCount?: number;
  duaEntries?: DuaWishExportRow[];
  sharedGuestMembers?: GuestSharedMember[];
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
    transliteration:
      "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama",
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
  duaEntries = [],
  sharedGuestMembers = [],
}) => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customAuthor, setCustomAuthor] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedDuaPayload | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const groomName = WEDDING_CONFIG.couple.groom;
  const brideName = WEDDING_CONFIG.couple.bride;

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

    const preset = PRESET_DUAS[selectedPresetIndex];
    const payload: SubmittedDuaPayload = {
      author: customAuthor.trim() || 'An Honoured Guest',
      duaTitle: preset.title,
      duaText: preset.transliteration,
      message: customMessage.trim(),
    };

    onDuaSubmitted(payload);
    setLastSubmitted(payload);
    setIsSubmitted(true);
  };

  const handleDownloadExcel = () => {
    palaceAudio.playInteractionFeedback();
    downloadWeddingExcelSheet(duaEntries, sharedGuestMembers);
  };

  const buildShareText = () => {
    const entry = lastSubmitted;
    if (!entry) {
      return `Heartfelt Du'as & Wedding Wishes for ${brideName} & ${groomName} (December 15, 2026)!`;
    }
    return [
      `🤲 Wedding Du'a & Message for ${brideName} & ${groomName} (Dec 15, 2026)`,
      `From: ${entry.author}`,
      `Du'a: ${entry.duaTitle} — "${entry.duaText}"`,
      entry.message ? `Message: "${entry.message}"` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(buildShareText())}`;
  const mailtoShareUrl = `mailto:${WEDDING_CONFIG.contact.inquiriesEmail}?subject=${encodeURIComponent(
    `Wedding Du'a & Message for ${brideName} & ${groomName} from ${lastSubmitted?.author || 'Guest'}`
  )}&body=${encodeURIComponent(buildShareText())}`;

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
              Offer a Holy Du’a &amp; Blessing
            </h3>
            <p className="text-xs text-palace-ivory-muted max-w-md mx-auto mb-5">
              Send your prayers and personal message for {groomName} &amp; {brideName}, and download the collected Excel sheet anytime.
            </p>

            {/* Preset Du'a Tabs */}
            <div className="space-y-2.5 mb-5 text-left">
              <label className="block text-xs font-display font-semibold text-palace-gold">
                Select a Prophetic Wedding Blessing:
              </label>

              {PRESET_DUAS.map((item, idx) => (
                <div
                  key={`preset-${idx}`}
                  onClick={() => setSelectedPresetIndex(idx)}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                    selectedPresetIndex === idx
                      ? 'bg-palace-emerald/80 border-palace-gold shadow-gold-glow'
                      : 'bg-black/30 border-emerald-900/50 hover:border-palace-gold/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-palace-ivory">{item.title}</span>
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

            {/* Custom Personal Blessing & Message */}
            <form
              onSubmit={handleSubmit}
              className="text-left space-y-3 border-t border-palace-gold/20 pt-4"
            >
              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name..."
                  value={customAuthor}
                  onChange={(e) => setCustomAuthor(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory text-xs focus:outline-none focus:border-palace-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-display font-semibold text-palace-gold mb-1">
                  Send a Personal Message to {brideName} &amp; {groomName}
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder={`Write your heartfelt prayer or message for ${brideName} & ${groomName}...`}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory text-xs focus:outline-none focus:border-palace-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Release Du’a, Save to Sheet &amp; Launch Lantern 🏮</span>
              </button>

              {/* Quick Excel Download Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleDownloadExcel}
                  className="w-full sm:w-auto flex-1 py-2 px-4 rounded-xl bg-emerald-900/60 hover:bg-emerald-800/75 border border-emerald-400/40 text-emerald-200 font-display font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-300" />
                  <span>
                    Download Excel Sheet (.xlsx) ({duaEntries.length + sharedGuestMembers.length})
                  </span>
                </button>
              </div>

              {releasedLanternCount > 0 && (
                <div className="text-center text-[11px] text-palace-gold/80">
                  🏮 {releasedLanternCount} blessed wish{' '}
                  {releasedLanternCount === 1 ? 'lantern is' : 'lanterns are'} glowing in the sky
                </div>
              )}
            </form>
          </>
        ) : (
          /* Success Screen with Excel Download & Send Actions */
          <div className="py-4 animate-fade-in text-center">
            <div className="w-16 h-16 rounded-full bg-palace-emerald border-2 border-palace-gold text-palace-gold flex items-center justify-center mx-auto mb-3 shadow-gold-glow">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h4 className="font-display text-2xl font-bold text-palace-ivory mb-1">
              Ameen Ya Rabb! 🏮
            </h4>
            <p className="font-serif italic text-xs sm:text-sm text-palace-gold-light mb-4 max-w-md mx-auto">
              Your du’a &amp; personal message for {brideName} &amp; {groomName} have been added to the Excel sheet and released as a sky wish lantern!
            </p>

            {/* Primary Download Excel Sheet Button */}
            <div className="space-y-2.5 max-w-md mx-auto mb-5">
              <button
                onClick={handleDownloadExcel}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:brightness-110 text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Download Excel Sheet (.xlsx) to Send</span>
              </button>

              {/* Direct Send Options for User */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-black/45 hover:bg-emerald-950/80 border border-emerald-400/40 text-emerald-200 font-display font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={mailtoShareUrl}
                  className="py-2.5 px-3 rounded-xl bg-black/45 hover:bg-palace-gold/20 border border-palace-gold/40 text-palace-gold font-display font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  <Mail className="w-4 h-4 text-palace-gold" />
                  <span>Send via Email</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <button
                onClick={() => {
                  palaceAudio.playInteractionFeedback();
                  setCustomAuthor('');
                  setCustomMessage('');
                  setIsSubmitted(false);
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-black/45 border border-palace-gold/40 text-palace-gold hover:bg-palace-gold/15 font-display font-bold text-xs tracking-wider flex items-center justify-center gap-1.5 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Another Message</span>
              </button>
              <button
                onClick={() => {
                  palaceAudio.playInteractionFeedback();
                  onClose();
                }}
                className="w-full sm:w-auto px-7 py-2.5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 transition-all"
              >
                Continue Celebrating
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
