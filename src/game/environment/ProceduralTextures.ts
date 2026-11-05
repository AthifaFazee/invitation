import * as THREE from 'three';

// Cache generated textures so they are created once
const textureCache: { [key: string]: THREE.CanvasTexture } = {};

/**
 * Generate a luxury Polished White/Ivory Marble texture with realistic veining
 */
export function getMarbleTexture(): THREE.CanvasTexture {
  if (textureCache['marble']) return textureCache['marble'];

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Warm ivory marble base
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#fbf8f2');
  grad.addColorStop(0.5, '#f5efe4');
  grad.addColorStop(1, '#f9f6ed');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle marble tile grid (2x2 tiles per repeat)
  ctx.strokeStyle = 'rgba(180, 160, 130, 0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 1024, 1024);
  ctx.beginPath();
  ctx.moveTo(512, 0);
  ctx.lineTo(512, 1024);
  ctx.moveTo(0, 512);
  ctx.lineTo(1024, 512);
  ctx.stroke();

  // Draw natural branching marble veins
  ctx.save();
  for (let v = 0; v < 14; v++) {
    ctx.beginPath();
    let x = Math.random() * 1024;
    let y = Math.random() * 1024;
    ctx.moveTo(x, y);

    const isGoldVein = Math.random() > 0.6;
    ctx.strokeStyle = isGoldVein
      ? `rgba(212, 175, 55, ${0.12 + Math.random() * 0.15})`
      : `rgba(140, 150, 145, ${0.1 + Math.random() * 0.12})`;
    ctx.lineWidth = 1.5 + Math.random() * 3.5;

    const steps = 18;
    for (let s = 0; s < steps; s++) {
      x += (Math.random() - 0.45) * 85;
      y += (Math.random() - 0.45) * 85;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  textureCache['marble'] = texture;
  return texture;
}

/**
 * Generate a luxury Emerald Zellij Islamic Geometric Tile texture
 */
export function getEmeraldZellijTexture(): THREE.CanvasTexture {
  if (textureCache['zellij']) return textureCache['zellij'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep rich emerald base
  ctx.fillStyle = '#0e5f4f';
  ctx.fillRect(0, 0, 512, 512);

  // Draw intricate 8-pointed star Islamic geometry
  const cx = 256;
  const cy = 256;
  const r = 180;

  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 5;

  // Star squares rotated 45 degrees
  ctx.strokeRect(cx - r / 2, cy - r / 2, r, r);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.strokeRect(-r / 2, -r / 2, r, r);
  ctx.restore();

  // Inner turquoise star
  ctx.fillStyle = '#168b75';
  ctx.beginPath();
  ctx.arc(cx, cy, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Outer gold border
  ctx.strokeStyle = '#e5b842';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 504);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  textureCache['zellij'] = texture;
  return texture;
}

/**
 * Generate an animated Water Normal ripple map
 */
export function getWaterNormalTexture(): THREE.CanvasTexture {
  if (textureCache['waterNormal']) return textureCache['waterNormal'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Neutral tangent normal base RGB (128, 128, 255)
  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 512, 512);

  // Soft concentric ripple waves
  for (let i = 0; i < 40; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 512;
    const radius = 25 + Math.random() * 60;
    const grad = ctx.createRadialGradient(rx, ry, radius * 0.2, rx, ry, radius);
    grad.addColorStop(0, 'rgba(160, 160, 255, 0.6)');
    grad.addColorStop(0.5, 'rgba(110, 110, 255, 0.4)');
    grad.addColorStop(1, 'rgba(128, 128, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(rx, ry, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  textureCache['waterNormal'] = texture;
  return texture;
}
