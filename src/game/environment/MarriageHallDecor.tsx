import React, { useMemo, useEffect } from 'react';
import * as THREE from 'three';
import {
  getMarbleTexture,
  getRoyalCarpetTexture,
  getRoyalCarpetNormalTexture,
  getEmeraldZellijTexture,
} from './ProceduralTextures';
import { WEDDING_CONFIG } from '../../config/wedding';
import { getWeddingTimeRemaining } from '../../components/Countdown/WeddingCountdown';

/**
 * Procedurally generates a photorealistic, illuminated gold & emerald
 * Stage Name Marquee Plaque displaying the Bride and Groom names.
 */
function createStageNameSignTexture(groom: string, bride: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // 1. Rich Imperial Emerald Velvet Gradient
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#04241d');
  grad.addColorStop(0.5, '#07362a');
  grad.addColorStop(1, '#021813');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle linen fabric overlay
  ctx.fillStyle = 'rgba(223, 177, 91, 0.04)';
  for (let y = 0; y < canvas.height; y += 4) {
    ctx.fillRect(0, y, canvas.width, 1);
  }

  // 2. Ornate Triple Gold Leaf Border
  ctx.strokeStyle = '#cda250';
  ctx.lineWidth = 12;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

  ctx.strokeStyle = '#ffd768';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

  ctx.strokeStyle = '#dfb86c';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  // Corner Botanical Lotus Rosettes
  const drawCornerRosette = (cx: number, cy: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#ffd055';
    ctx.fillStyle = '#062c24';
    ctx.lineWidth = 2;

    // Outer filigree ring
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 6 Rounded Lotus Petals
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.fillStyle = '#126e59';
      ctx.beginPath();
      ctx.ellipse(0, -8, 3.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Center gold pearl
    ctx.fillStyle = '#ffd768';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawCornerRosette(48, 48);
  drawCornerRosette(canvas.width - 48, 48);
  drawCornerRosette(48, canvas.height - 48);
  drawCornerRosette(canvas.width - 48, canvas.height - 48);

  // 3. Arabic Header Calligraphy: Alf Mubarak!
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd055';
  ctx.font = 'bold 38px "Traditional Arabic", "Amiri", Georgia, serif';
  ctx.fillText('أَلْف مَبْرُوك', canvas.width / 2, 80);

  // 4. Gold Crown & Heart Divider
  ctx.strokeStyle = '#dfb86c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 130, 118);
  ctx.lineTo(canvas.width / 2 + 130, 118);
  ctx.stroke();

  ctx.fillStyle = '#ffd055';
  ctx.font = '22px serif';
  ctx.fillText('👑  ❤️  👰', canvas.width / 2, 118);

  // 5. Bride and Groom Names — Grand Golden Serif Lettering with Gold Shimmer
  ctx.shadowColor = 'rgba(255, 208, 85, 0.85)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 64px "Playfair Display", Georgia, serif';
  const namesText = `${groom} & ${bride}`;
  ctx.fillText(namesText, canvas.width / 2, 230, 860);

  // Reset shadow
  ctx.shadowBlur = 0;

  // 6. Gold Embossed Subtitle
  ctx.fillStyle = '#ffd055';
  ctx.font = '600 22px "Cinzel", Georgia, serif';
  ctx.letterSpacing = '6px';
  ctx.fillText('TOGETHER FOREVER IN FAITH & LOVE', canvas.width / 2, 335);

  ctx.fillStyle = '#eed28b';
  ctx.font = 'italic 18px "Playfair Display", Georgia, serif';
  ctx.fillText('Celebration of Holy Nikah', canvas.width / 2, 385);

  // Bottom Floral Accents
  ctx.fillStyle = '#ffd055';
  ctx.font = '18px serif';
  ctx.fillText('❖   ❦   ❀   ❦   ❖', canvas.width / 2, 440);

  return new THREE.CanvasTexture(canvas);
}

/**
 * Royal Bride & Groom Twin High-Back Velvet & Gold Throne Armchairs
 */
export const RoyalThroneChairs: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const carpetTexture = useMemo(() => getRoyalCarpetTexture(), []);
  const carpetNormal = useMemo(() => getRoyalCarpetNormalTexture(), []);

  return (
    <group position={position}>
      {/* Platform Rug under Thrones */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.04, 2.2]} />
        <meshStandardMaterial
          map={carpetTexture}
          normalMap={carpetNormal}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughness={0.62}
        />
      </mesh>
      {/* Gold Rug Fringe */}
      <mesh position={[0, 0.05, 1.1]}>
        <boxGeometry args={[4.2, 0.02, 0.08]} />
        <meshStandardMaterial color="#ffd055" metalness={0.9} />
      </mesh>

      {/* Groom's Throne (Left: x = -1.0) & Bride's Throne (Right: x = 1.0) */}
      {[-1.0, 1.0].map((chairX, idx) => (
        <group key={`throne-${idx}`} position={[chairX, 0, 0]}>
          {/* Thick Velvet Seat Cushion */}
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[0.9, 0.22, 0.85]} />
            <meshStandardMaterial color="#0a4d3f" roughness={0.45} />
          </mesh>
          {/* Gold Seat Trim Border */}
          <mesh position={[0, 0.44, 0]} castShadow>
            <boxGeometry args={[0.94, 0.08, 0.89]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
          </mesh>

          {/* High-Back Ornate Velvet Backrest */}
          <mesh position={[0, 1.35, -0.38]} castShadow>
            <boxGeometry args={[0.88, 1.45, 0.16]} />
            <meshStandardMaterial color="#0a4d3f" roughness={0.45} />
          </mesh>

          {/* Gold Backrest Frame & Tufted Buttons */}
          <mesh position={[0, 1.35, -0.42]}>
            <boxGeometry args={[0.96, 1.55, 0.12]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
          </mesh>
          {/* Crown Arch at Top of Backrest */}
          <mesh position={[0, 2.15, -0.38]} rotation={[0, 0, 0]} castShadow>
            <cylinderGeometry args={[0.44, 0.44, 0.14, 16, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.14} />
          </mesh>
          {/* Crown Peak Finial */}
          <mesh position={[0, 2.38, -0.38]}>
            <coneGeometry args={[0.08, 0.2, 8]} />
            <meshStandardMaterial color="#ffe184" metalness={0.95} />
          </mesh>

          {/* Tufted Gold Buttons on Backrest */}
          {[-0.22, 0, 0.22].map((bx, bi) =>
            [0.95, 1.25, 1.55].map((by, bj) => (
              <mesh key={`btn-${bi}-${bj}`} position={[bx, by, -0.29]}>
                <sphereGeometry args={[0.022, 8, 8]} />
                <meshStandardMaterial color="#ffd768" metalness={0.95} />
              </mesh>
            ))
          )}

          {/* Left Armrest */}
          <mesh position={[-0.48, 0.82, 0.05]} castShadow>
            <boxGeometry args={[0.12, 0.1, 0.72]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[-0.48, 0.52, 0.32]} castShadow>
            <cylinderGeometry args={[0.05, 0.06, 0.55, 8]} />
            <meshStandardMaterial color="#ffd055" metalness={0.9} />
          </mesh>

          {/* Right Armrest */}
          <mesh position={[0.48, 0.82, 0.05]} castShadow>
            <boxGeometry args={[0.12, 0.1, 0.72]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[0.48, 0.52, 0.32]} castShadow>
            <cylinderGeometry args={[0.05, 0.06, 0.55, 8]} />
            <meshStandardMaterial color="#ffd055" metalness={0.9} />
          </mesh>

          {/* Four Carved Gold Chair Legs */}
          {[
            [-0.4, -0.35],
            [0.4, -0.35],
            [-0.4, 0.35],
            [0.4, 0.35],
          ].map(([lx, lz], li) => (
            <mesh key={`leg-${li}`} position={[lx, 0.22, lz]} castShadow>
              <cylinderGeometry args={[0.045, 0.035, 0.44, 8]} />
              <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

function drawStageCountdownCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const t = getWeddingTimeRemaining(WEDDING_CONFIG.schedule.weddingDateTimeIso);
  const pad = (n: number) => String(n).padStart(2, '0');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#04241d');
  grad.addColorStop(0.5, '#094335');
  grad.addColorStop(1, '#04241d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd055';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText(`DEC 15, 2026 • MARRIAGE COUNTDOWN`, canvas.width / 2, 34);

  ctx.fillStyle = '#fcfbf7';
  ctx.font = 'bold 34px monospace';
  const timerStr = t.isTodayOrPast
    ? 'ALF MUBARAK • TODAY IS THE DAY!'
    : `${t.days}D  :  ${pad(t.hours)}H  :  ${pad(t.minutes)}M  :  ${pad(t.seconds)}S`;
  ctx.fillText(timerStr, canvas.width / 2, 86);
}

const StageCountdownPlaque: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const { texture, canvas } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 128;
    drawStageCountdownCanvas(c);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { texture: tex, canvas: c };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      drawStageCountdownCanvas(canvas);
      texture.needsUpdate = true;
    }, 1000);
    return () => {
      window.clearInterval(id);
      texture.dispose();
    };
  }, [canvas, texture]);

  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[3.6, 0.72, 0.08]} />
        <meshStandardMaterial color="#ffd055" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[3.44, 0.6]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
};

/**
 * Grand Floral Wedding Stage Backdrop with Cascading Flowers & Fairy Lights
 */
export const FloralStageBackdrop: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const stageNameTexture = useMemo(
    () => createStageNameSignTexture(WEDDING_CONFIG.couple.groom, WEDDING_CONFIG.couple.bride),
    []
  );

  return (
    <group position={position}>
      {/* Main Structural Back Wall Screen */}
      <mesh position={[0, 4.0, 0]} castShadow receiveShadow>
        <boxGeometry args={[14.5, 7.5, 0.25]} />
        <meshStandardMaterial color="#08382e" roughness={0.5} />
      </mesh>

      {/* Three Grand Arched Gold Trellis Panels */}
      {[-4.2, 0, 4.2].map((tx, ti) => (
        <group key={`trellis-${ti}`} position={[tx, 0, 0.15]}>
          {/* Arched Gold Frame */}
          <mesh position={[0, 4.2, 0]} castShadow>
            <boxGeometry args={[3.6, 7.0, 0.12]} />
            <meshStandardMaterial
              color="#fcfbf7"
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 7.7, 0]}>
            <cylinderGeometry args={[1.8, 1.8, 0.12, 24, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.16} />
          </mesh>
          {/* Inner Geometric Lattice */}
          {[-1.2, -0.4, 0.4, 1.2].map((lx, li) => (
            <mesh key={`lat-${li}`} position={[lx, 4.2, 0.08]}>
              <boxGeometry args={[0.06, 6.8, 0.04]} />
              <meshStandardMaterial color="#ffd055" metalness={0.9} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Live 3D Stage Marriage Countdown Plaque */}
      <StageCountdownPlaque position={[0, 2.95, 0.28]} />

      {/* =========================================================================
          GRAND ILLUMINATED STAGE NAME MARQUEE SIGN (BRIDE & GROOM)
      ========================================================================== */}
      <group position={[0, 4.85, 0.28]}>
        {/* Outer Carved Gold Border Frame */}
        <mesh castShadow>
          <boxGeometry args={[5.2, 2.7, 0.1]} />
          <meshStandardMaterial color="#ffd055" metalness={0.94} roughness={0.16} />
        </mesh>

        {/* Inner Gold Bevel Rim */}
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[5.0, 2.5, 0.04]} />
          <meshStandardMaterial color="#dfb86c" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* High-Resolution Printed Velvet Name Face */}
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[4.88, 2.38]} />
          <meshStandardMaterial
            map={stageNameTexture}
            roughness={0.35}
            metalness={0.12}
            emissive="#0a3d31"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Royal Arch Crest on Top of Frame */}
        <group position={[0, 1.36, 0.04]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.04, 16, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.14} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshStandardMaterial color="#ffe184" metalness={0.98} />
          </mesh>
          <mesh position={[0, 0.08, 0.04]}>
            <octahedronGeometry args={[0.045]} />
            <meshStandardMaterial color="#0c6351" roughness={0.1} metalness={0.8} />
          </mesh>
        </group>

        {/* 4 Corner Floral Bouquets framing the Name Plaque */}
        {[
          [-2.42, 1.2],
          [2.42, 1.2],
          [-2.42, -1.2],
          [2.42, -1.2],
        ].map(([cx, cy], ci) => (
          <group key={`corner-bouquet-${ci}`} position={[cx, cy, 0.1]}>
            <mesh>
              <sphereGeometry args={[0.22, 8, 8]} />
              <meshStandardMaterial color="#1b5e20" roughness={0.7} />
            </mesh>
            {[-0.08, 0, 0.08].map((rx, ri) => (
              <mesh key={`rose-${ri}`} position={[rx, ri % 2 === 0 ? 0.06 : -0.06, 0.08]}>
                <sphereGeometry args={[0.09, 8, 8]} />
                <meshStandardMaterial
                  color={ri === 1 ? '#ffffff' : '#b7091e'}
                  roughness={0.35}
                />
              </mesh>
            ))}
          </group>
        ))}

        {/* Warm Fairy Light Beads around Name Frame */}
        {[-2.2, -1.5, -0.8, 0, 0.8, 1.5, 2.2].map((bx, bi) => (
          <group key={`bulb-top-${bi}`} position={[bx, 1.34, 0.08]}>
            <mesh>
              <sphereGeometry args={[0.032, 6, 6]} />
              <meshStandardMaterial
                color="#fff8d4"
                emissive="#ffd055"
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Cascading Floral Header (White Hydrangeas, Roses, Wisteria) */}
      <mesh position={[0, 7.2, 0.4]} castShadow>
        <boxGeometry args={[14.2, 1.4, 0.8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
      {/* Green Foliage Layer */}
      <mesh position={[0, 6.6, 0.35]}>
        <boxGeometry args={[14.4, 0.6, 0.7]} />
        <meshStandardMaterial color="#197155" roughness={0.65} />
      </mesh>


      {/* Warm Ambient Stage Lighting Glow */}
      <pointLight position={[0, 6.0, 2.5]} intensity={2.2} distance={14} color="#ffe8b8" />
    </group>
  );
};

/**
 * Luxury Round Banquet Dining Table with 4 Chiavari Chairs & Centerpiece
 */
export const RoundBanquetTable: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const zellijTexture = useMemo(() => getEmeraldZellijTexture(), []);

  return (
    <group position={position}>
      {/* Tabletop with Draped Ivory Tablecloth */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.6, 0.1, 24]} />
        <meshStandardMaterial color="#fcfbf7" roughness={0.35} />
      </mesh>
      {/* Draped Tablecloth Skirt */}
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.55, 1.7, 0.76, 24, 1, true]} />
        <meshStandardMaterial color="#fcfbf7" roughness={0.4} />
      </mesh>
      {/* Emerald Satin Table Runner / Overlay */}
      <mesh position={[0, 0.81, 0]}>
        <circleGeometry args={[1.2, 24]} />
        <meshStandardMaterial map={zellijTexture} roughness={0.25} />
      </mesh>

      {/* Center 5-Branch Gold Candelabra & Floral Centerpiece */}
      <group position={[0, 0.85, 0]}>
        {/* Flower Ring at Candelabra Base */}
        <mesh position={[0, 0.08, 0]} castShadow>
          <torusGeometry args={[0.35, 0.12, 10, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        {/* Central Gold Spire */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.08, 0.9, 10]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        {/* Candle Stems */}
        {[-0.22, 0.22].map((cx, ci) => (
          <group key={`candle-${ci}`} position={[cx, 0.9, 0]}>
            <mesh>
              <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
              <meshStandardMaterial color="#fffbe6" emissive="#ffc666" emissiveIntensity={0.3} />
            </mesh>
          </group>
        ))}
        {/* Center Candle with Single Efficient Center Warm Light */}
        <mesh position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
          <meshStandardMaterial color="#fffbe6" emissive="#ffc666" emissiveIntensity={0.5} />
        </mesh>
        <pointLight position={[0, 1.25, 0]} distance={3.2} intensity={0.75} color="#ffbe4d" />
      </group>

      {/* Place Settings (Gold Rim Plates) around Table */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, pi) => (
        <group
          key={`place-${pi}`}
          position={[Math.cos(angle) * 1.15, 0.82, Math.sin(angle) * 1.15]}
          rotation={[0, angle, 0]}
        >
          <mesh>
            <cylinderGeometry args={[0.16, 0.16, 0.02, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.15} />
          </mesh>
          <mesh position={[0, 0.015, 0]}>
            <torusGeometry args={[0.15, 0.012, 8, 16]} />
            <meshStandardMaterial color="#ffd055" metalness={0.92} />
          </mesh>
        </group>
      ))}

      {/* Four Gold Chiavari Chairs around Table */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, ci) => (
        <group
          key={`chiavari-${ci}`}
          position={[Math.cos(angle) * 1.9, 0, Math.sin(angle) * 1.9]}
          rotation={[0, angle + Math.PI, 0]}
        >
          {/* Seat Cushion */}
          <mesh position={[0, 0.48, 0]} castShadow>
            <boxGeometry args={[0.48, 0.08, 0.48]} />
            <meshStandardMaterial color="#0b5243" roughness={0.4} />
          </mesh>
          {/* Spindle Backrest */}
          <mesh position={[0, 0.95, -0.22]} castShadow>
            <boxGeometry args={[0.46, 0.85, 0.05]} />
            <meshStandardMaterial color="#ffd055" metalness={0.9} roughness={0.18} />
          </mesh>
          {/* Chair Legs */}
          {[-0.2, 0.2].map((lx, li) =>
            [-0.2, 0.2].map((lz, lj) => (
              <mesh key={`cleg-${li}-${lj}`} position={[lx, 0.24, lz]} castShadow>
                <cylinderGeometry args={[0.025, 0.02, 0.48, 6]} />
                <meshStandardMaterial color="#ffd055" metalness={0.9} />
              </mesh>
            ))
          )}
        </group>
      ))}
    </group>
  );
};

/**
 * Traditional Royal Saffron Kahwah & Dates Hospitality Cart
 */
export const RoyalKahwahStation: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  return (
    <group position={position}>
      {/* Wooden / Ivory Cart Table */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.9, 1.2]} />
        <meshStandardMaterial color="#f7f2e6" roughness={0.3} />
      </mesh>
      {/* Emerald Table Runner */}
      <mesh position={[0, 0.96, 0]}>
        <boxGeometry args={[1.8, 0.02, 0.8]} />
        <meshStandardMaterial color="#0d5747" roughness={0.3} />
      </mesh>

      {/* Traditional Brass / Gold Samovar */}
      <group position={[-0.45, 1.35, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.28, 0.75, 14]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} />
        </mesh>
      </group>

      {/* Royal Dates & Sweets Golden Platter */}
      <group position={[0.45, 1.02, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.32, 0.28, 0.06, 16]} />
          <meshStandardMaterial color="#ffd055" metalness={0.92} />
        </mesh>
        {/* Sweet Dates Pile */}
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.16, 10, 10]} />
          <meshStandardMaterial color="#422212" roughness={0.7} />
        </mesh>
      </group>

      {/* Cart Canopy Overhead */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <coneGeometry args={[1.4, 0.5, 4]} />
        <meshStandardMaterial color="#0a4d3f" roughness={0.5} />
      </mesh>
      {[-0.85, 0.85].map((cx, i) => (
        <mesh key={`post-${i}`} position={[cx, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.4, 6]} />
          <meshStandardMaterial color="#ffd055" metalness={0.9} />
        </mesh>
      ))}

      {/* Warm Hospitality Light */}
      <pointLight position={[0, 1.8, 0]} distance={4.5} intensity={1.1} color="#ffd266" />
    </group>
  );
};

/**
 * Ornate Welcome Easel Board
 */
export const WelcomeEaselBoard: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  return (
    <group position={position} rotation={[0, -0.2, 0]}>
      {/* 3 Wooden Easel Legs */}
      <mesh position={[-0.35, 0.9, 0]} rotation={[0, 0, 0.18]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.9, 6]} />
        <meshStandardMaterial color="#4a3522" roughness={0.7} />
      </mesh>
      <mesh position={[0.35, 0.9, 0]} rotation={[0, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.9, 6]} />
        <meshStandardMaterial color="#4a3522" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.85, -0.45]} rotation={[-0.3, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 1.8, 6]} />
        <meshStandardMaterial color="#4a3522" roughness={0.7} />
      </mesh>

      {/* Framed Board with Gold Border */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <boxGeometry args={[1.1, 1.45, 0.06]} />
        <meshStandardMaterial color="#ffd055" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, 1.25, 0.04]}>
        <planeGeometry args={[0.96, 1.3]} />
        <meshStandardMaterial color="#08382e" roughness={0.3} />
      </mesh>

      {/* Floral Garland draped on top of easel */}
      <mesh position={[0, 1.98, 0.08]} castShadow>
        <torusGeometry args={[0.42, 0.09, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
    </group>
  );
};
