import React, { useMemo } from 'react';
import * as THREE from 'three';
import { GalleryPhoto } from '../../types';

interface MemoryGalleryBoardProps {
  photo: GalleryPhoto;
  isNearby: boolean;
  onSelect?: (photo: GalleryPhoto) => void;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
}

function createGalleryBoardTexture(photo: GalleryPhoto): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Rich emerald-night gradient backdrop
  const grad = ctx.createLinearGradient(0, 0, 768, 512);
  if (photo.id === 'photo-1') {
    grad.addColorStop(0, '#07352b');
    grad.addColorStop(0.55, '#124c48');
    grad.addColorStop(1, '#3b2c1d');
  } else if (photo.id === 'photo-2') {
    grad.addColorStop(0, '#093c31');
    grad.addColorStop(0.6, '#145343');
    grad.addColorStop(1, '#06261f');
  } else if (photo.id === 'photo-3') {
    grad.addColorStop(0, '#061f2b');
    grad.addColorStop(0.6, '#0a333b');
    grad.addColorStop(1, '#041c18');
  } else {
    grad.addColorStop(0, '#0a3a2f');
    grad.addColorStop(0.55, '#134e40');
    grad.addColorStop(1, '#05231c');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 512);

  // Subtle geometric diamond trellis pattern
  ctx.strokeStyle = 'rgba(255, 208, 85, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 768; x += 48) {
    for (let y = 0; y < 512; y += 48) {
      ctx.beginPath();
      ctx.moveTo(x + 24, y);
      ctx.lineTo(x + 48, y + 24);
      ctx.lineTo(x + 24, y + 48);
      ctx.lineTo(x, y + 24);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Ornate double gold filigree border
  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, 736, 480);
  ctx.strokeStyle = 'rgba(255, 215, 104, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 712, 456);

  // Bespoke centerpiece illustration by photo id
  ctx.save();
  ctx.translate(384, 155);
  if (photo.id === 'photo-1') {
    // Glowing Sunset Archway
    const sunGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, 68);
    sunGrad.addColorStop(0, '#fff7cc');
    sunGrad.addColorStop(0.5, '#ffd055');
    sunGrad.addColorStop(1, 'rgba(255, 170, 70, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffd055';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 12, 54, Math.PI, 0);
    ctx.lineTo(54, 58);
    ctx.lineTo(-54, 58);
    ctx.closePath();
    ctx.stroke();
  } else if (photo.id === 'photo-2') {
    // Three Hanging Golden Celebration Lanterns
    [-64, 0, 64].forEach((lx, idx) => {
      const ly = idx === 1 ? -10 : 8;
      ctx.strokeStyle = '#ffd055';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx, -65);
      ctx.lineTo(lx, ly - 18);
      ctx.stroke();

      ctx.fillStyle = '#ffd768';
      ctx.beginPath();
      ctx.moveTo(lx, ly - 18);
      ctx.lineTo(lx + 14, ly);
      ctx.lineTo(lx + 9, ly + 22);
      ctx.lineTo(lx - 9, ly + 22);
      ctx.lineTo(lx - 14, ly);
      ctx.closePath();
      ctx.fill();
    });
  } else if (photo.id === 'photo-3') {
    // Luminous Crescent Moon & Starry Sky
    ctx.fillStyle = '#ffe599';
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0a333b';
    ctx.beginPath();
    ctx.arc(14, -8, 30, 0, Math.PI * 2);
    ctx.fill();

    const stars: Array<[number, number, number]> = [
      [-85, -35, 3],
      [-55, 25, 2.5],
      [68, -32, 3.5],
      [92, 18, 2.5],
      [42, 38, 2],
    ];
    ctx.fillStyle = '#fff7cc';
    stars.forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Intertwined Golden Heart & Laurel Medallion
    ctx.strokeStyle = '#ffd055';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ff758f';
    ctx.font = '48px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('❤️', 0, 4);
  }
  ctx.restore();

  // Category Pill
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd055';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText(`❖  ${photo.category.toUpperCase()}  ❖`, 384, 248);

  // Main Memory Title
  ctx.fillStyle = '#fcfbf7';
  ctx.font = 'bold 38px Georgia, serif';
  ctx.fillText(photo.title, 384, 296, 660);

  // Decorative Gold Divider
  ctx.strokeStyle = 'rgba(255, 208, 85, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, 328);
  ctx.lineTo(548, 328);
  ctx.stroke();

  // Memory Caption
  ctx.fillStyle = '#e7e2d4';
  ctx.font = 'italic 22px Georgia, serif';
  wrapText(ctx, `"${photo.caption}"`, 384, 366, 620, 30);

  // Footer Interactive Hint
  ctx.fillStyle = '#ffd055';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('✨ Tap or Press E to Inspect Keepsake ✨', 384, 456);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export const MemoryGalleryBoard: React.FC<MemoryGalleryBoardProps> = ({
  photo,
  isNearby,
  onSelect,
}) => {
  const boardTexture = useMemo(() => createGalleryBoardTexture(photo), [photo]);

  return (
    <group
      position={photo.position}
      rotation={photo.rotation}
      onClick={(e) => {
        if (e.delta > 5 || !onSelect) return;
        e.stopPropagation();
        onSelect(photo);
      }}
      onPointerOver={(e) => {
        if (!onSelect) return;
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Ornate Brass/Gold Backing Frame */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[3.2, 2.2, 0.15]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.82}
          roughness={0.2}
        />
      </mesh>

      {/* Illustrated Memory Canvas Face */}
      <mesh position={[0, 0, 0.082]}>
        <planeGeometry args={[2.94, 1.94]} />
        <meshBasicMaterial map={boardTexture} />
      </mesh>

      {isNearby && (
        <pointLight
          position={[0, 1.3, 0.5]}
          distance={3.8}
          intensity={1.6}
          color="#ffd768"
        />
      )}
    </group>
  );
};
