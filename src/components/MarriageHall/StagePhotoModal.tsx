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
    plaqueBg: string;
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
    plaqueBg: 'rgba(3, 24, 19, 0.78)',
  },
  champagne: {
    label: 'Champagne Gold',
    bgTop: '#5e431a',
    bgBottom: '#2d1c08',
    cardOuter: '#fffdf7',
    border: '#d4a341',
    accent: '#ffe28a',
    textDark: '#3b2506',
    plaqueBg: 'rgba(36, 21, 5, 0.78)',
  },
  midnight: {
    label: 'Midnight Gala',
    bgTop: '#102447',
    bgBottom: '#050d1c',
    cardOuter: '#f8fafc',
    border: '#9ec4ff',
    accent: '#ffd055',
    textDark: '#0c1c36',
    plaqueBg: 'rgba(7, 17, 36, 0.80)',
  },
};

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHangingLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  dropLen: number,
  accent: string
) {
  ctx.save();
  // Hanging chain
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, topY);
  ctx.lineTo(x, topY + dropLen);
  ctx.stroke();

  const cy = topY + dropLen + 20;
  // Soft radial candle glow
  const glow = ctx.createRadialGradient(x, cy, 4, x, cy, 46);
  glow.addColorStop(0, 'rgba(255, 224, 130, 0.55)');
  glow.addColorStop(0.5, 'rgba(255, 200, 80, 0.18)');
  glow.addColorStop(1, 'rgba(255, 200, 80, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, cy, 46, 0, Math.PI * 2);
  ctx.fill();

  // Lantern dome & hexagonal body
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x, topY + dropLen);
  ctx.lineTo(x + 12, cy - 8);
  ctx.lineTo(x + 10, cy + 16);
  ctx.lineTo(x, cy + 24);
  ctx.lineTo(x - 10, cy + 16);
  ctx.lineTo(x - 12, cy - 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Finial tip
  ctx.beginPath();
  ctx.moveTo(x, cy + 24);
  ctx.lineTo(x, cy + 31);
  ctx.stroke();
  ctx.restore();
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sx: 1 | -1,
  sy: 1 | -1,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.lineTo(0, 0);
  ctx.lineTo(26, 0);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(7, 7, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function getGuestInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'HG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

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
  const [couplePortraitImg, setCouplePortraitImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setCouplePortraitImg(img);
    img.src = './royal-couple-portrait.jpg';
  }, []);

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

  // Generate crisp 2x Print-Quality (1680x2080) Keepsake PNG Data URL
  const keepsakeDataUrl = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1680;
    canvas.height = 2080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    // Draw on 840x1040 logical coordinate grid scaled cleanly 2x
    ctx.scale(2, 2);

    const theme = FRAME_THEMES[frameStyle];

    // Outer Ivory Polaroid Card
    ctx.fillStyle = theme.cardOuter;
    ctx.fillRect(0, 0, 840, 1040);

    // Outer Double Gold Trim Border + Corner Filigree
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 9;
    ctx.strokeRect(18, 18, 804, 1004);
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, 776, 976);
    drawCornerFlourish(ctx, 40, 40, 1, 1, theme.border);
    drawCornerFlourish(ctx, 800, 40, -1, 1, theme.border);
    drawCornerFlourish(ctx, 40, 1000, 1, -1, theme.border);
    drawCornerFlourish(ctx, 800, 1000, -1, -1, theme.border);

    // Inner Stage Artwork Window
    const imgX = 56;
    const imgY = 56;
    const imgW = 728;
    const imgH = 740;

    const grad = ctx.createLinearGradient(0, imgY, 0, imgY + imgH);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    // Ambient Royal Spotlight behind Centerpiece
    const halo = ctx.createRadialGradient(420, 325, 30, 420, 325, 290);
    halo.addColorStop(0, 'rgba(255, 214, 102, 0.28)');
    halo.addColorStop(0.6, 'rgba(255, 208, 85, 0.08)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    // Double Inner Gold & Hairline Frame
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(imgX, imgY, imgW, imgH);
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(imgX + 10, imgY + 10, imgW - 20, imgH - 20);
    ctx.restore();

    // Vector Hanging Moroccan Lanterns on Left & Right
    drawHangingLantern(ctx, 136, imgY + 10, 86, theme.accent);
    drawHangingLantern(ctx, 198, imgY + 10, 48, theme.accent);
    drawHangingLantern(ctx, 704, imgY + 10, 86, theme.accent);
    drawHangingLantern(ctx, 642, imgY + 10, 48, theme.accent);

    // Subtle Arch Ribbons & Gold Sparkle Bokeh
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(420, 335, 215, Math.PI * 0.92, Math.PI * 0.08);
    ctx.stroke();
    ctx.restore();

    const sparkCoords: [number, number, number][] = [
      [115, 240, 3.2], [255, 130, 2.5], [585, 130, 2.5], [725, 240, 3.2],
      [148, 430, 2.6], [692, 430, 2.6], [240, 355, 2], [600, 355, 2],
    ];
    sparkCoords.forEach(([sx, sy, sr]) => {
      ctx.save();
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Top Islamic Greeting Header
    ctx.fillStyle = theme.accent;
    ctx.textAlign = 'center';
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText('ALF MUBARAK  •  ROYAL NIKAH STAGE', 420, 114);

    // Ornamental Flanking Lines under Title
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(220, 128);
    ctx.lineTo(395, 128);
    ctx.moveTo(445, 128);
    ctx.lineTo(620, 128);
    ctx.stroke();
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(420, 123);
    ctx.lineTo(426, 128);
    ctx.lineTo(420, 133);
    ctx.lineTo(414, 128);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Central Royal Couple Illustration Cameo Medallion
    const portraitCx = 420;
    const portraitCy = 315;
    const portraitR = 148;

    // Outer Champagne Gold Bezel
    const bezelGrad = ctx.createLinearGradient(
      portraitCx - portraitR,
      portraitCy - portraitR,
      portraitCx + portraitR,
      portraitCy + portraitR
    );
    bezelGrad.addColorStop(0, '#fef08a');
    bezelGrad.addColorStop(0.5, theme.accent);
    bezelGrad.addColorStop(1, '#a16207');

    ctx.beginPath();
    ctx.arc(portraitCx, portraitCy, portraitR + 8, 0, Math.PI * 2);
    ctx.fillStyle = bezelGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(portraitCx, portraitCy, portraitR + 2, 0, Math.PI * 2);
    ctx.fillStyle = '#041f19';
    ctx.fill();

    if (couplePortraitImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(portraitCx, portraitCy, portraitR - 2, 0, Math.PI * 2);
      ctx.clip();
      const drawSize = portraitR * 2.06;
      ctx.drawImage(
        couplePortraitImg,
        portraitCx - drawSize / 2,
        portraitCy - drawSize / 2 + 4,
        drawSize,
        drawSize
      );
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(portraitCx, portraitCy, portraitR - 2, 0, Math.PI * 2);
      ctx.fillStyle = '#07362b';
      ctx.fill();
    }

    // Subtle Inner Gold Hairline Ring on Portrait
    ctx.save();
    ctx.beginPath();
    ctx.arc(portraitCx, portraitCy, portraitR - 3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // VIP Honoured Guest Plaque (replaces legacy emoji badges)
    const displayGuest = guestName.trim() || 'Honoured Guest';
    const px = 140;
    const py = 492;
    const pw = 560;
    const ph = 128;

    drawRoundedRectPath(ctx, px, py, pw, ph, 22);
    ctx.fillStyle = theme.plaqueBg;
    ctx.fill();
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Left Monogram Crest inside VIP Plaque
    const sealCx = px + 68;
    const sealCy = py + ph / 2;
    ctx.beginPath();
    ctx.arc(sealCx, sealCy, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#041c16';
    ctx.fill();
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sealCx, sealCy, 34, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 226, 138, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(getGuestInitials(displayGuest), sealCx, sealCy + 1);

    // Right VIP Guest Name & Attire Details
    const textX = px + 132;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = theme.accent;
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('VIP STAGE HONOURED GUEST', textX, py + 39);

    ctx.fillStyle = '#fcfbf7';
    ctx.font = 'bold 31px Georgia, serif';
    ctx.fillText(displayGuest, textX, py + 76, 405);

    ctx.fillStyle = '#d6d3c9';
    ctx.font = '15px sans-serif';
    ctx.fillText(
      gender === 'female' ? 'Emerald Silk Abaya Royal Attire' : 'Ivory & Gold Sherwani Royal Attire',
      textX,
      py + 104
    );

    // Optional Royal Foil Team Allegiance Ribbon
    if (showTeamRibbon) {
      const isBride = team === 'bride';
      const ribbonGrad = ctx.createLinearGradient(165, 646, 675, 646);
      if (isBride) {
        ribbonGrad.addColorStop(0, '#881337');
        ribbonGrad.addColorStop(0.5, '#be185d');
        ribbonGrad.addColorStop(1, '#881337');
      } else {
        ribbonGrad.addColorStop(0, '#78350f');
        ribbonGrad.addColorStop(0.5, '#b45309');
        ribbonGrad.addColorStop(1, '#78350f');
      }

      const rx = 165;
      const ry = 642;
      const rw = 510;
      const rh = 46;
      drawRoundedRectPath(ctx, rx, ry, rw, rh, 23);
      ctx.fillStyle = ribbonGrad;
      ctx.fill();
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#fffbeb';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(
        isBride ? '◆  PROUD MEMBER OF TEAM BRIDE (LADKIWALE)  ◆' : '◆  PROUD MEMBER OF TEAM GROOM (LADKEWALE)  ◆',
        420,
        671
      );
    }

    // Couple Blessing Footer inside artwork
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.font = 'italic 21px Georgia, serif';
    ctx.fillText(`"${WEDDING_CONFIG.couple.tagline}"`, 420, 748);

    // Polaroid Bottom Caption Area
    ctx.fillStyle = theme.textDark;
    ctx.font = 'italic bold 43px Georgia, serif';
    ctx.fillText(
      `${WEDDING_CONFIG.couple.groom} & ${WEDDING_CONFIG.couple.bride}`,
      420,
      882,
      740
    );

    ctx.fillStyle = '#8b6926';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText(
      `${WEDDING_CONFIG.schedule.weddingDate.toUpperCase()}  •  ${WEDDING_CONFIG.venue.hallName.toUpperCase()}`,
      420,
      932
    );

    ctx.fillStyle = '#6b7280';
    ctx.font = '14px sans-serif';
    ctx.fillText('Kingdom of Nikah  •  Official 4K Stage Keepsake Portrait', 420, 972);

    return canvas.toDataURL('image/png');
  }, [couplePortraitImg, frameStyle, gender, guestName, showTeamRibbon, team]);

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
