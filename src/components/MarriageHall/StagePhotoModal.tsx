import React, { useState, useEffect, useMemo } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { CharacterGender, WeddingTeam } from '../../types';
import { X, Camera, Download, Sparkles, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { palaceAudio } from '../../game/audio/PalaceAudio';

interface StagePhotoModalProps {
  gender: CharacterGender;
  team?: WeddingTeam;
  onClose: () => void;
  onPhotoDownloaded?: () => void;
}

type FrameStyle = 'emerald' | 'champagne' | 'midnight';

const FRAME_THEMES: Record<
  FrameStyle,
  {
    label: string;
    bgTop: string;
    bgBottom: string;
    cardOuter: string;
    border: string;
    accent: string;
    textDark: string;
  }
> = {
  emerald: {
    label: 'Royal Emerald',
    bgTop: '#0b4e40',
    bgBottom: '#031d17',
    cardOuter: '#fcfaf5',
    border: '#dfb15b',
    accent: '#ffd055',
    textDark: '#062c24',
  },
  champagne: {
    label: 'Champagne Gold',
    bgTop: '#5e431a',
    bgBottom: '#2d1c08',
    cardOuter: '#fffdf7',
    border: '#d4a341',
    accent: '#ffe28a',
    textDark: '#3b2506',
  },
  midnight: {
    label: 'Midnight Gala',
    bgTop: '#102447',
    bgBottom: '#050d1c',
    cardOuter: '#f8fafc',
    border: '#9ec4ff',
    accent: '#ffd055',
    textDark: '#0c1c36',
  },
};

export const StagePhotoModal: React.FC<StagePhotoModalProps> = ({
  gender,
  team = 'bride',
  onClose,
  onPhotoDownloaded,
}) => {
  const [isFlashing, setIsFlashing] = useState(true);
  const [guestName, setGuestName] = useState('Honoured Guest');
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('emerald');
  const [showTeamRibbon, setShowTeamRibbon] = useState(true);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFlashing(false);
      palaceAudio.playRandomChime();
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ffd055', '#16baa3', '#ffffff', '#edd28c'],
      });
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  // Generate crisp 840x1040 Polaroid Keepsake Card as PNG Data URL
  const keepsakeDataUrl = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 840;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const theme = FRAME_THEMES[frameStyle];

    // Outer Ivory Polaroid Card
    ctx.fillStyle = theme.cardOuter;
    ctx.fillRect(0, 0, 840, 1040);

    // Outer Gold Trim Border
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 804, 1004);
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, 776, 976);

    // Inner Stage Artwork Area
    const imgX = 56;
    const imgY = 56;
    const imgW = 728;
    const imgH = 740;

    const grad = ctx.createLinearGradient(0, imgY, 0, imgY + imgH);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(imgX, imgY, imgW, imgH);

    // Subtle Starlight & Rose Garland Arches at Top
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(420, 410, 310, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(420, 410, 285, Math.PI, 0);
    ctx.stroke();
    ctx.restore();

    // Twinkling Golden Sparkles in Sky
    const sparkCoords = [
      [130, 140], [220, 110], [610, 120], [700, 165], [160, 290], [675, 310],
      [420, 95], [300, 155], [530, 150],
    ];
    sparkCoords.forEach(([sx, sy]) => {
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top Islamic Greeting
    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('ALF MUBARAK • ROYAL NIKAH STAGE', 420, 145);

    // Decorative Golden Medallion Thrones
    const drawPortraitBadge = (
      cx: number,
      cy: number,
      radius: number,
      emoji: string,
      label: string,
      isCenter: boolean
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
      ctx.fillStyle = isCenter ? theme.accent : 'rgba(255,208,85,0.45)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#041f19';
      ctx.fill();

      ctx.font = `${Math.round(radius * 0.95)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(emoji, cx, cy + 4);

      ctx.fillStyle = '#f8f5ec';
      ctx.font = `bold ${isCenter ? 20 : 17}px Georgia, serif`;
      ctx.fillText(label, cx, cy + radius + 34);
      ctx.restore();
    };

    drawPortraitBadge(215, 395, 70, '👑', WEDDING_CONFIG.couple.groom, false);
    drawPortraitBadge(625, 395, 70, '👰', WEDDING_CONFIG.couple.bride, false);
    drawPortraitBadge(
      420,
      365,
      92,
      gender === 'female' ? '🧕' : '👳',
      guestName.trim() || 'Honoured Guest',
      true
    );

    // Guest Attire Subtitle
    ctx.fillStyle = '#e5dfd2';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      gender === 'female' ? 'Emerald Silk Abaya Attire' : 'Ivory & Gold Sherwani Attire',
      420,
      545
    );

    // Optional Team Allegiance Ribbon
    if (showTeamRibbon) {
      const ribbonColor = team === 'bride' ? '#db2777' : '#d97706';
      const ribbonText =
        team === 'bride'
          ? '🌸 PROUD MEMBER OF TEAM BRIDE (LADKIWALE)'
          : '👑 PROUD MEMBER OF TEAM GROOM (LADKEWALE)';
      const rx = 160;
      const ry = 585;
      const rw = 520;
      const rh = 52;
      const rr = 26;

      ctx.beginPath();
      ctx.moveTo(rx + rr, ry);
      ctx.lineTo(rx + rw - rr, ry);
      ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rr);
      ctx.lineTo(rx + rw, ry + rh - rr);
      ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rr, ry + rh);
      ctx.lineTo(rx + rr, ry + rh);
      ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rr);
      ctx.lineTo(rx, ry + rr);
      ctx.quadraticCurveTo(rx, ry, rx + rr, ry);
      ctx.closePath();

      ctx.fillStyle = ribbonColor;
      ctx.fill();
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(ribbonText, 420, 617);
    }

    // Couple Blessing Footer inside artwork
    ctx.fillStyle = theme.accent;
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText(`"${WEDDING_CONFIG.couple.tagline}"`, 420, 720);

    // Polaroid Bottom Caption Area
    ctx.fillStyle = theme.textDark;
    ctx.font = 'italic bold 42px Georgia, serif';
    ctx.fillText(
      `${WEDDING_CONFIG.couple.groom} & ${WEDDING_CONFIG.couple.bride}`,
      420,
      882,
      740
    );

    ctx.fillStyle = '#8b6926';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(
      `${WEDDING_CONFIG.schedule.weddingDate}  •  ${WEDDING_CONFIG.venue.hallName.toUpperCase()}`,
      420,
      934
    );

    ctx.fillStyle = '#6b7280';
    ctx.font = '15px sans-serif';
    ctx.fillText('Kingdom of Nikah • Official Interactive Stage Keepsake', 420, 974);

    return canvas.toDataURL('image/png');
  }, [frameStyle, gender, guestName, showTeamRibbon, team]);

  const handleDownloadPng = () => {
    if (!keepsakeDataUrl) return;
    palaceAudio.playInteractionFeedback();
    palaceAudio.playRandomChime();

    const link = document.createElement('a');
    link.href = keepsakeDataUrl;
    const safeName = (guestName.trim() || 'guest').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.download = `royal-nikah-keepsake-${safeName}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true);
    onPhotoDownloaded?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center p-2.5 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      {/* Camera White Flash Transition */}
      {isFlashing && (
        <div className="fixed inset-0 z-50 bg-white pointer-events-none transition-opacity duration-300 opacity-90" />
      )}

      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#062c24] via-[#08382e] to-[#031311] border-2 border-palace-gold/60 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-gold-glow text-center my-auto">
        {/* Close button */}
        <button
          onClick={() => {
            palaceAudio.playInteractionFeedback();
            onClose();
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/40 border border-palace-gold/30 flex items-center justify-center text-palace-ivory hover:text-palace-gold"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-1 text-palace-gold">
          <Camera className="w-4 h-4 text-palace-gold" />
          <span className="text-[11px] uppercase tracking-[0.22em] font-semibold">
            Stage Keepsake Photo Booth
          </span>
          <Sparkles className="w-4 h-4 text-palace-gold" />
        </div>

        <h3 className="font-display text-lg sm:text-2xl font-bold text-palace-ivory mb-3">
          Download Your Royal Stage Portrait
        </h3>

        {/* Two-column compact grid so mobile landscape views preview + buttons side-by-side cleanly */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center text-left">
          {/* Generated PNG Canvas Preview */}
          <div className="flex justify-center">
            {keepsakeDataUrl && (
              <img
                src={keepsakeDataUrl}
                alt="Royal Nikah Stage Keepsake Polaroid"
                className="w-48 sm:w-60 rounded-xl shadow-2xl border-2 border-palace-gold/50 transform -rotate-1 hover:rotate-0 transition-transform"
              />
            )}
          </div>

          {/* Customization & Download Controls */}
          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-display font-semibold text-palace-gold mb-1">
                Name Printed on Keepsake
              </label>
              <input
                type="text"
                maxLength={28}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-palace-gold/30 text-palace-ivory text-xs focus:outline-none focus:border-palace-gold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-display font-semibold text-palace-gold mb-1">
                Polaroid Frame Style
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(FRAME_THEMES) as FrameStyle[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFrameStyle(key)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-semibold border transition-all ${
                      frameStyle === key
                        ? 'bg-palace-emerald border-palace-gold text-palace-gold'
                        : 'bg-black/35 border-palace-gold/20 text-palace-ivory-muted hover:border-palace-gold/50'
                    }`}
                  >
                    {FRAME_THEMES[key].label.split(' ')[1] || FRAME_THEMES[key].label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between p-2.5 rounded-xl bg-black/30 border border-palace-gold/25 cursor-pointer">
              <span className="text-[11px] font-semibold text-palace-ivory">
                Show {team === 'bride' ? 'Team Bride 🌸' : 'Team Groom 👑'} Ribbon
              </span>
              <input
                type="checkbox"
                checked={showTeamRibbon}
                onChange={(e) => setShowTeamRibbon(e.target.checked)}
                className="accent-[#ffd055] w-4 h-4"
              />
            </label>

            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleDownloadPng}
                className="w-full py-2.5 sm:py-3 px-5 rounded-full bg-gradient-to-r from-palace-gold to-[#edd28c] text-palace-dark font-display font-bold text-xs tracking-wider shadow-gold-glow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Downloaded! Save Another Copy</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download PNG Keepsake</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  palaceAudio.playInteractionFeedback();
                  onClose();
                }}
                className="w-full py-2 px-4 rounded-full bg-transparent border border-palace-gold/40 text-palace-ivory hover:border-palace-gold text-[11px] font-semibold transition-all"
              >
                Step Down from Stage
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
