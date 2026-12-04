import React, { useMemo } from 'react';
import * as THREE from 'three';
import { WEDDING_CONFIG } from '../../config/wedding';

interface WeddingPosterEaselProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  isNearby?: boolean;
}

/**
 * Creates a high-resolution, photorealistic procedural canvas texture
 * for the Bride & Groom Wedding Welcome Poster.
 */
function createWeddingPosterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // 1. Rich Ivory/Champagne Canvas Textured Background
  const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGradient.addColorStop(0, '#fdfbf7');
  bgGradient.addColorStop(0.5, '#f7f2e7');
  bgGradient.addColorStop(1, '#eee6d5');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle linen texture overlay
  ctx.fillStyle = 'rgba(180, 150, 100, 0.04)';
  for (let y = 0; y < canvas.height; y += 4) {
    ctx.fillRect(0, y, canvas.width, 1);
  }
  for (let x = 0; x < canvas.width; x += 4) {
    ctx.fillRect(x, 0, 1, canvas.height);
  }

  // 2. Ornate Emerald & Gold Leaf Outer Border
  ctx.strokeStyle = '#cda250';
  ctx.lineWidth = 14;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  ctx.strokeStyle = '#0d4738';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

  ctx.strokeStyle = '#dfb86c';
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

  // Corner Botanical Lotus Rosette Flourishes
  const drawCornerFlourish = (cx: number, cy: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#cda250';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.stroke();

    // 6 Rounded Emerald Floral Petals
    ctx.fillStyle = '#0d4738';
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, -11, 5.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Center gold medallion pearl
    ctx.fillStyle = '#cda250';
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawCornerFlourish(74, 74);
  drawCornerFlourish(canvas.width - 74, 74);
  drawCornerFlourish(74, canvas.height - 74);
  drawCornerFlourish(canvas.width - 74, canvas.height - 74);

  // 3. Arabic Bismillah Calligraphy Header
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#b88628';
  ctx.font = 'bold 36px "Traditional Arabic", "Amiri", "Scheherazade", serif';
  ctx.fillText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', canvas.width / 2, 130);

  ctx.fillStyle = '#0d4738';
  ctx.font = '600 20px "Cinzel", "Playfair Display", Georgia, serif';
  ctx.letterSpacing = '6px';
  ctx.fillText('IN THE NAME OF ALLAH, MOST GRACIOUS, MOST MERCIFUL', canvas.width / 2, 175);

  // Thin Gold Divider with Floral Ornament
  ctx.strokeStyle = '#cda250';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 180, 215);
  ctx.lineTo(canvas.width / 2 + 180, 215);
  ctx.stroke();

  ctx.fillStyle = '#cda250';
  ctx.font = '22px serif';
  ctx.fillText('❀  ❖  ❀', canvas.width / 2, 215);

  // 4. Welcome Text
  ctx.fillStyle = '#4a3b2c';
  ctx.font = 'italic 34px "Playfair Display", Georgia, serif';
  ctx.fillText('Welcome to the Wedding Celebration of', canvas.width / 2, 275);

  // 5. Illustrated Bride & Groom Cameo Silhouette Oval with Golden Laurel Wreath
  const ovalCenterX = canvas.width / 2;
  const ovalCenterY = 570;
  const ovalRadiusX = 230;
  const ovalRadiusY = 220;

  // Outer Gold Foliage Ring
  ctx.save();
  ctx.strokeStyle = '#dfb86c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(ovalCenterX, ovalCenterY, ovalRadiusX + 16, ovalRadiusY + 16, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Inner Emerald Cameo Background
  ctx.fillStyle = '#093c30';
  ctx.beginPath();
  ctx.ellipse(ovalCenterX, ovalCenterY, ovalRadiusX, ovalRadiusY, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cameo Shimmer & Border
  ctx.strokeStyle = '#fad67f';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Silhouette / Illustration of Bride and Groom facing each other
  // Groom Silhouette (Left)
  ctx.fillStyle = '#f8f4ea';
  // Groom Turban & Head
  ctx.beginPath();
  ctx.arc(ovalCenterX - 75, ovalCenterY - 65, 34, 0, Math.PI * 2);
  ctx.fill();
  // Turban jewel feather
  ctx.fillStyle = '#ffd055';
  ctx.beginPath();
  ctx.ellipse(ovalCenterX - 75, ovalCenterY - 100, 8, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // Groom Sherwani Coat
  ctx.fillStyle = '#f8f4ea';
  ctx.beginPath();
  ctx.moveTo(ovalCenterX - 140, ovalCenterY + 120);
  ctx.lineTo(ovalCenterX - 115, ovalCenterY - 20);
  ctx.quadraticCurveTo(ovalCenterX - 75, ovalCenterY - 35, ovalCenterX - 35, ovalCenterY - 20);
  ctx.lineTo(ovalCenterX - 10, ovalCenterY + 120);
  ctx.closePath();
  ctx.fill();
  // Gold Sherwani Collar & Zardozi embroidery
  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(ovalCenterX - 75, ovalCenterY - 25);
  ctx.lineTo(ovalCenterX - 75, ovalCenterY + 115);
  ctx.stroke();

  // Bride Silhouette (Right)
  ctx.fillStyle = '#e8d4b8'; // Warm Skin
  ctx.beginPath();
  ctx.arc(ovalCenterX + 75, ovalCenterY - 65, 30, 0, Math.PI * 2);
  ctx.fill();
  // Bride Emerald & Gold Hijab / Dupatta Veil
  ctx.fillStyle = '#0d5747';
  ctx.beginPath();
  ctx.ellipse(ovalCenterX + 75, ovalCenterY - 70, 38, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  // Bridal Gold Maang Tikka & Henna Jewels
  ctx.fillStyle = '#ffd055';
  ctx.beginPath();
  ctx.arc(ovalCenterX + 75, ovalCenterY - 95, 7, 0, Math.PI * 2);
  ctx.fill();
  // Bridal Dress / Abaya silhouette
  ctx.fillStyle = '#0d5747';
  ctx.beginPath();
  ctx.moveTo(ovalCenterX + 10, ovalCenterY + 120);
  ctx.lineTo(ovalCenterX + 35, ovalCenterY - 20);
  ctx.quadraticCurveTo(ovalCenterX + 75, ovalCenterY - 35, ovalCenterX + 115, ovalCenterY - 20);
  ctx.lineTo(ovalCenterX + 140, ovalCenterY + 120);
  ctx.closePath();
  ctx.fill();
  // Gold Bridal Dupatta Draping & Embroidery
  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(ovalCenterX + 75, ovalCenterY - 15, 35, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Heart Between the Couple
  ctx.fillStyle = '#df3548';
  ctx.beginPath();
  ctx.arc(ovalCenterX - 10, ovalCenterY - 25, 14, Math.PI, 0);
  ctx.arc(ovalCenterX + 10, ovalCenterY - 25, 14, Math.PI, 0);
  ctx.lineTo(ovalCenterX, ovalCenterY + 6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // 6. Bride & Groom Calligraphic Names
  const groomName = WEDDING_CONFIG.couple.groom || 'Groom';
  const brideName = WEDDING_CONFIG.couple.bride || 'Bride';

  ctx.fillStyle = '#0d4738';
  ctx.font = 'bold 64px "Playfair Display", "Cinzel", Georgia, serif';
  ctx.fillText(`${groomName}  &  ${brideName}`, canvas.width / 2, 875, 840);

  // Gold flourishing underline
  ctx.strokeStyle = '#cda250';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 240, 925);
  ctx.lineTo(canvas.width / 2 + 240, 925);
  ctx.stroke();

  ctx.fillStyle = '#cda250';
  ctx.font = '28px serif';
  ctx.fillText('❦  BARAKALLAHU LAKUMA  ❦', canvas.width / 2, 970);

  // 7. Sacred Quranic Verse
  ctx.fillStyle = '#3a3226';
  ctx.font = 'italic 28px "Playfair Display", Georgia, serif';
  ctx.fillText('"And We created you in pairs"', canvas.width / 2, 1035);

  ctx.fillStyle = '#8a6e3c';
  ctx.font = '600 20px "Cinzel", Georgia, serif';
  ctx.fillText('— SURAH AN-NABA (78:8) —', canvas.width / 2, 1075);

  // 8. Ceremony Schedule & Venue Badge
  ctx.strokeStyle = '#cda250';
  ctx.lineWidth = 2;
  ctx.strokeRect(canvas.width / 2 - 280, 1120, 560, 150);

  ctx.fillStyle = '#0d4738';
  ctx.font = 'bold 24px "Cinzel", Georgia, serif';
  ctx.fillText('THE ROYAL NIKAH CEREMONY & BANQUET', canvas.width / 2, 1165);

  ctx.fillStyle = '#554836';
  ctx.font = '500 22px Georgia, serif';
  ctx.fillText('The Grand Crystal Palace Sanctuary', canvas.width / 2, 1205);
  ctx.fillText('Honored Guests & Beloved Family', canvas.width / 2, 1238);

  // Bottom Floral Crest
  ctx.fillStyle = '#cda250';
  ctx.font = '26px serif';
  ctx.fillText('❖  ❀  ❖', canvas.width / 2, 1335);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * 3D Luxury Wedding Welcome Poster on Artist Tripod Easel Stand
 * Features a carved baroque gold frame, canvas poster, cascading corner floral spray,
 * and a companion base bouquet with glowing candle lanterns.
 */
export const WeddingPosterEasel: React.FC<WeddingPosterEaselProps> = ({
  position,
  rotation = [0, 0, 0],
  isNearby = false,
}) => {
  const posterTexture = useMemo(() => createWeddingPosterTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      {/* Soft Ground Contact Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 1.6]} />
        <meshBasicMaterial color="#041210" transparent opacity={0.55} />
      </mesh>

      {/* =========================================================================
          1. CARVED WALNUT & GOLD ARTIST TRIPOD EASEL STAND
      ========================================================================== */}
      {/* Left Front Leg (Tapered Walnut Wood with Brass Foot Ferrule) */}
      <group position={[-0.45, 1.1, 0.12]} rotation={[0.08, 0, 0.2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.028, 0.038, 2.3, 8]} />
          <meshStandardMaterial color="#3b2615" roughness={0.65} metalness={0.15} />
        </mesh>
        {/* Brass Foot Ferrule */}
        <mesh position={[0, -1.08, 0]}>
          <cylinderGeometry args={[0.04, 0.042, 0.12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* Right Front Leg */}
      <group position={[0.45, 1.1, 0.12]} rotation={[0.08, 0, -0.2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.028, 0.038, 2.3, 8]} />
          <meshStandardMaterial color="#3b2615" roughness={0.65} metalness={0.15} />
        </mesh>
        <mesh position={[0, -1.08, 0]}>
          <cylinderGeometry args={[0.04, 0.042, 0.12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* Rear Support Leg (Angled Backwards with Brass Hinge) */}
      <group position={[0, 1.1, -0.42]} rotation={[-0.4, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.026, 0.034, 2.2, 8]} />
          <meshStandardMaterial color="#3b2615" roughness={0.65} metalness={0.15} />
        </mesh>
        <mesh position={[0, -1.02, 0]}>
          <cylinderGeometry args={[0.036, 0.038, 0.12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>

      {/* Top Easel Mast & Brass Finial */}
      <group position={[0, 1.45, 0.08]}>
        <mesh castShadow>
          <boxGeometry args={[0.07, 1.8, 0.05]} />
          <meshStandardMaterial color="#3b2615" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.94, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.96} roughness={0.15} />
        </mesh>
      </group>

      {/* Horizontal Wooden Shelf Ledge holding the framed poster */}
      <group position={[0, 0.78, 0.15]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.35, 0.06, 0.14]} />
          <meshStandardMaterial color="#3b2615" roughness={0.65} />
        </mesh>
        {/* Brass Adjustment Knobs */}
        <mesh position={[-0.4, -0.04, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.06, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} />
        </mesh>
        <mesh position={[0.4, -0.04, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.06, 12]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} />
        </mesh>
      </group>

      {/* =========================================================================
          2. ORNATE GOLD FRAMED CANVAS POSTER (Bride & Groom Portrait)
      ========================================================================== */}
      {/* Tilted Poster Board Assembly resting on easel shelf */}
      <group position={[0, 1.45, 0.22]} rotation={[-0.12, 0, 0]}>
        {/* Carved Baroque Gold Outer Picture Frame */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.28, 1.68, 0.08]} />
          <meshStandardMaterial
            color="#ffd055"
            metalness={0.94}
            roughness={0.16}
          />
        </mesh>

        {/* Inner Frame Molding Bevel */}
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[1.18, 1.58, 0.02]} />
          <meshStandardMaterial color="#dfb86c" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* High-Resolution Printed Canvas Face */}
        <mesh position={[0, 0, 0.048]}>
          <planeGeometry args={[1.12, 1.52]} />
          <meshStandardMaterial
            map={posterTexture}
            roughness={0.35}
            metalness={0.08}
          />
        </mesh>

        {/* Top-Right & Bottom-Left Frame Corner Filigree Medallions */}
        {[
          [-0.58, 0.78],
          [0.58, 0.78],
          [-0.58, -0.78],
          [0.58, -0.78],
        ].map(([cx, cy], ci) => (
          <mesh key={`corner-filigree-${ci}`} position={[cx, cy, 0.048]}>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshStandardMaterial color="#ffe184" metalness={0.98} roughness={0.12} />
          </mesh>
        ))}

        {/* =========================================================================
            3. TOP-LEFT CORNER CASCADING WEDDING FLORAL SPRAY
        ========================================================================== */}
        <group position={[-0.52, 0.76, 0.08]}>
          {/* Green Foliage Base Cushion (Eucalyptus & Ivy) */}
          <mesh position={[0, 0, -0.02]}>
            <sphereGeometry args={[0.18, 8, 8]} />
            <meshStandardMaterial color="#1b5e20" roughness={0.7} />
          </mesh>

          {/* Velvet Red Ecuador Roses */}
          {[
            [-0.04, 0.05, 0.04],
            [0.08, -0.02, 0.06],
            [-0.08, -0.08, 0.05],
          ].map((pos, idx) => (
            <group key={`spray-rose-red-${idx}`} position={pos as [number, number, number]}>
              <mesh>
                <sphereGeometry args={[0.085, 10, 10]} />
                <meshStandardMaterial color="#9e1122" roughness={0.45} />
              </mesh>
              {/* Petal layering ring */}
              <mesh rotation={[0.4, 0.2, 0]}>
                <torusGeometry args={[0.07, 0.025, 8, 16]} />
                <meshStandardMaterial color="#800a18" roughness={0.5} />
              </mesh>
            </group>
          ))}

          {/* Soft Blush-Pink Garden Roses */}
          {[
            [0.12, 0.08, 0.04],
            [-0.02, -0.16, 0.05],
          ].map((pos, idx) => (
            <mesh key={`spray-rose-pink-${idx}`} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.075, 10, 10]} />
              <meshStandardMaterial color="#f7cad0" roughness={0.4} />
            </mesh>
          ))}

          {/* White Hydrangea / Baby's Breath Clusters */}
          {[
            [0.02, 0.12, 0.03],
            [-0.14, 0.02, 0.04],
            [0.15, -0.08, 0.04],
          ].map((pos, idx) => (
            <mesh key={`spray-hydrangea-${idx}`} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.065, 8, 8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
          ))}

          {/* Cascading Trailing Jasmine & Greenery draping down the frame side */}
          {[-0.26, -0.38, -0.52].map((dropY, idx) => (
            <group key={`trailing-drop-${idx}`} position={[-0.06, dropY, 0.02]}>
              <mesh>
                <sphereGeometry args={[0.045, 8, 8]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} />
              </mesh>
              <mesh position={[0.03, 0.02, -0.01]}>
                <coneGeometry args={[0.035, 0.1, 6]} />
                <meshStandardMaterial color="#2e7d32" roughness={0.6} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* =========================================================================
          4. BASE FLORAL BOUQUET & WARM CANDLE LANTERNS
      ========================================================================== */}
      {/* Ground Flower Cluster around bottom of easel */}
      <group position={[0.35, 0.12, 0.25]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.3, 0.18, 12]} />
          <meshStandardMaterial color="#1b5e20" roughness={0.7} />
        </mesh>
        {/* Red & White Roses */}
        {[-0.12, 0, 0.12].map((bx, idx) => (
          <mesh key={`base-rose-${idx}`} position={[bx, 0.12, idx % 2 === 0 ? 0.06 : -0.06]}>
            <sphereGeometry args={[0.075, 8, 8]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#9e1122' : '#ffffff'} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Glass Hurricane Tea-Light Lantern on Ground */}
      <group position={[-0.48, 0, 0.35]}>
        {/* Gold Brass Lantern Base */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 16]} />
          <meshStandardMaterial color="#ffd055" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Clear Glass Cylinder */}
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.28, 16, 1, true]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.35} roughness={0.05} />
        </mesh>
        {/* Glowing Candle Flame */}
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="#fff3cc" emissive="#ffc107" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Warm Ambient Spotlight casting glow on the Welcome Poster when approached */}
      {isNearby && (
        <pointLight position={[0, 2.2, 0.8]} intensity={1.4} distance={3.8} color="#fff6e0" />
      )}

      {/* Interactive Floating Halo Indicator */}
      {isNearby && (
        <group position={[0, 2.6, 0.2]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.35, 0.48, 24]} />
            <meshBasicMaterial color="#ffd055" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
};
