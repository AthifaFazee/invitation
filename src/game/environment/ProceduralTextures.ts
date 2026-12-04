import * as THREE from 'three';

// Cache generated textures so they are created once and shared across components
const textureCache: { [key: string]: THREE.CanvasTexture } = {};

/**
 * Helper to configure standard texture repeat & filtering
 */
function finalizeTexture(
  key: string,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 4;
  textureCache[key] = texture;
  return texture;
}

/**
 * 1. Royal Polished Makrana White & Ivory Marble Diffuse Map (1024x1024)
 * High-definition procedural marble with natural calcite clouding and golden/grey veins.
 */
export function getMarbleTexture(): THREE.CanvasTexture {
  if (textureCache['marble']) return textureCache['marble'];

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Warm royal ivory-white crystalline base
  const grad = ctx.createLinearGradient(0, 0, 1024, 1024);
  grad.addColorStop(0, '#fdfbf7');
  grad.addColorStop(0.3, '#f7f2e8');
  grad.addColorStop(0.7, '#faf6ef');
  grad.addColorStop(1, '#f5efe3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Soft cloudy mineral undertones
  for (let c = 0; c < 18; c++) {
    const cx = Math.random() * 1024;
    const cy = Math.random() * 1024;
    const rad = 120 + Math.random() * 220;
    const cloudGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, rad);
    cloudGrad.addColorStop(0, 'rgba(230, 222, 210, 0.28)');
    cloudGrad.addColorStop(0.5, 'rgba(240, 235, 225, 0.15)');
    cloudGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = cloudGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Polished tile grid seams (2x2 luxury slabs per 1024px)
  ctx.strokeStyle = 'rgba(165, 145, 120, 0.32)';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 1024, 1024);
  ctx.beginPath();
  ctx.moveTo(512, 0);
  ctx.lineTo(512, 1024);
  ctx.moveTo(0, 512);
  ctx.lineTo(1024, 512);
  ctx.stroke();

  // Natural branching calcite and gold veins
  ctx.save();
  for (let v = 0; v < 16; v++) {
    ctx.beginPath();
    let x = Math.random() * 1024;
    let y = Math.random() * 1024;
    ctx.moveTo(x, y);

    const isGoldVein = Math.random() > 0.55;
    ctx.strokeStyle = isGoldVein
      ? `rgba(215, 178, 62, ${0.14 + Math.random() * 0.18})`
      : `rgba(135, 142, 138, ${0.12 + Math.random() * 0.14})`;
    ctx.lineWidth = 1.2 + Math.random() * 3.2;

    const steps = 22;
    for (let s = 0; s < steps; s++) {
      x += (Math.random() - 0.48) * 80;
      y += (Math.random() - 0.48) * 80;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  return finalizeTexture('marble', canvas, 8, 8);
}

/**
 * 2. Royal Marble Normal Map (1024x1024)
 * Tangent-space normal map with beveled tile seams and subtle stone grain.
 */
export function getMarbleNormalTexture(): THREE.CanvasTexture {
  if (textureCache['marbleNormal']) return textureCache['marbleNormal'];

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Neutral tangent normal base (128, 128, 255)
  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 1024, 1024);

  // Beveled tile seams
  ctx.strokeStyle = 'rgba(100, 100, 240, 0.45)';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 1024, 1024);
  ctx.beginPath();
  ctx.moveTo(512, 0);
  ctx.lineTo(512, 1024);
  ctx.moveTo(0, 512);
  ctx.lineTo(1024, 512);
  ctx.stroke();

  // Micro stone surface noise
  const imgData = ctx.getImageData(0, 0, 1024, 1024);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noiseX = (Math.random() - 0.5) * 6;
    const noiseY = (Math.random() - 0.5) * 6;
    data[i] = Math.min(255, Math.max(0, data[i] + noiseX));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noiseY));
  }
  ctx.putImageData(imgData, 0, 0);

  return finalizeTexture('marbleNormal', canvas, 8, 8);
}

/**
 * 3. Royal Marble Roughness Map (1024x1024)
 * High specular gloss on tile surface (~0.12), with higher roughness on seams (~0.4).
 */
export function getMarbleRoughnessTexture(): THREE.CanvasTexture {
  if (textureCache['marbleRoughness']) return textureCache['marbleRoughness'];

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // High gloss polished base (~0.14 roughness)
  ctx.fillStyle = '#262626';
  ctx.fillRect(0, 0, 1024, 1024);

  // Tile grout seams have higher roughness (~0.45)
  ctx.strokeStyle = '#757575';
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, 1024, 1024);
  ctx.beginPath();
  ctx.moveTo(512, 0);
  ctx.lineTo(512, 1024);
  ctx.moveTo(0, 512);
  ctx.lineTo(1024, 512);
  ctx.stroke();

  return finalizeTexture('marbleRoughness', canvas, 8, 8);
}

/**
 * 4. Royal Crimson Velvet Red Carpet Runner Texture (512x1024)
 * Rich Mughal crimson velvet with gold damask floral and arabesque borders.
 */
export function getRoyalCarpetTexture(): THREE.CanvasTexture {
  if (textureCache['royalCarpet']) return textureCache['royalCarpet'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Deep crimson velvet radial gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#5a0a14');
  grad.addColorStop(0.12, '#85121e');
  grad.addColorStop(0.5, '#9e1524');
  grad.addColorStop(0.88, '#85121e');
  grad.addColorStop(1, '#5a0a14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 1024);

  // Outer Gold Braided Bullion Fringe Borders
  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 0, 498, 1024);

  ctx.strokeStyle = '#e5b842';
  ctx.lineWidth = 6;
  ctx.strokeRect(22, 0, 468, 1024);

  // Inner Gold Arabesque Floral Vine Border (Left & Right Flanks)
  for (let y = 30; y < 1024; y += 64) {
    [38, 474].forEach((bx) => {
      ctx.fillStyle = '#ffd055';
      ctx.beginPath();
      ctx.ellipse(bx, y, 6, 12, y % 128 === 0 ? 0.4 : -0.4, 0, Math.PI * 2);
      ctx.fill();

      // Connecting vine
      ctx.strokeStyle = '#dfb86c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, y + 32, 10, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    });
  }

  // Center Field Woven Medallions every 256px
  for (let my = 128; my < 1024; my += 256) {
    const cx = 256;

    // Outer gold medallion ring
    ctx.strokeStyle = 'rgba(255, 208, 85, 0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, my, 56, 0, Math.PI * 2);
    ctx.stroke();

    // 8-Petal Gold Lotus in Medallion Center
    for (let p = 0; p < 8; p++) {
      ctx.save();
      ctx.translate(cx, my);
      ctx.rotate((p * Math.PI) / 4);
      ctx.fillStyle = 'rgba(255, 220, 110, 0.85)';
      ctx.beginPath();
      ctx.ellipse(0, -26, 9, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Center Gold Gem
    ctx.fillStyle = '#ffd768';
    ctx.beginPath();
    ctx.arc(cx, my, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture('royalCarpet', canvas, 1, 4);
}

/**
 * 5. Royal Carpet Normal Map (512x1024)
 * Tangent normal map with textile fiber weave and raised gold embroidery.
 */
export function getRoyalCarpetNormalTexture(): THREE.CanvasTexture {
  if (textureCache['royalCarpetNormal']) return textureCache['royalCarpetNormal'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 512, 1024);

  // Raised borders
  ctx.strokeStyle = 'rgba(120, 90, 255, 0.6)';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 0, 498, 1024);

  // Micro-weave noise
  const imgData = ctx.getImageData(0, 0, 512, 1024);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 12;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
  }
  ctx.putImageData(imgData, 0, 0);

  return finalizeTexture('royalCarpetNormal', canvas, 1, 4);
}

/**
 * 6. Manicured Royal Garden Lawn Turf Texture (512x512)
 * High-definition botanical grass texture with blade variations and soft moss tones.
 */
export function getLawnGrassTexture(): THREE.CanvasTexture {
  if (textureCache['lawnGrass']) return textureCache['lawnGrass'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rich emerald botanical base
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#156149');
  grad.addColorStop(0.5, '#19785b');
  grad.addColorStop(1, '#135c45');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Draw natural grass blade flecks
  ctx.save();
  for (let b = 0; b < 2400; b++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const len = 4 + Math.random() * 8;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.7;

    const bladeColor =
      Math.random() > 0.4
        ? `rgba(32, 148, 112, ${0.45 + Math.random() * 0.35})`
        : `rgba(45, 175, 134, ${0.35 + Math.random() * 0.35})`;

    ctx.strokeStyle = bladeColor;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();

  return finalizeTexture('lawnGrass', canvas, 6, 6);
}

/**
 * 7. Lawn Grass Normal Map (512x512)
 * Adds realistic grass blade surface relief for sunlight specular glints.
 */
export function getLawnGrassNormalTexture(): THREE.CanvasTexture {
  if (textureCache['lawnGrassNormal']) return textureCache['lawnGrassNormal'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 512, 512);

  const imgData = ctx.getImageData(0, 0, 512, 512);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const nx = (Math.random() - 0.5) * 22;
    const ny = (Math.random() - 0.5) * 22;
    d[i] = Math.min(255, Math.max(0, d[i] + nx));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + ny));
  }
  ctx.putImageData(imgData, 0, 0);

  return finalizeTexture('lawnGrassNormal', canvas, 6, 6);
}

/**
 * 8. Paved Dark Charcoal Granite Cobblestone Road Texture (512x512)
 * Luxury arrival driveway with interlocking granite pavers and sand joints.
 */
export function getPavedCobblestoneTexture(): THREE.CanvasTexture {
  if (textureCache['cobblestone']) return textureCache['cobblestone'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep granite ground
  ctx.fillStyle = '#1c1f24';
  ctx.fillRect(0, 0, 512, 512);

  // Cobblestone running bond pattern
  const blockW = 64;
  const blockH = 32;

  for (let y = 0; y < 512; y += blockH) {
    const rowOffset = (y / blockH) % 2 === 0 ? 0 : blockW / 2;
    for (let x = -blockW; x < 512 + blockW; x += blockW) {
      const px = x + rowOffset;

      // Paver body gradient
      const paverGrad = ctx.createLinearGradient(px, y, px + blockW, y + blockH);
      const shade = 38 + Math.floor(Math.random() * 22);
      paverGrad.addColorStop(0, `rgb(${shade + 8}, ${shade + 10}, ${shade + 12})`);
      paverGrad.addColorStop(1, `rgb(${shade - 6}, ${shade - 4}, ${shade - 2})`);

      ctx.fillStyle = paverGrad;
      ctx.fillRect(px + 2, y + 2, blockW - 4, blockH - 4);

      // Subtle stone bevel highlight
      ctx.strokeStyle = `rgba(255, 255, 255, 0.08)`;
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 3, y + 3, blockW - 6, blockH - 6);
    }
  }

  return finalizeTexture('cobblestone', canvas, 8, 8);
}

/**
 * 9. Cobblestone Normal Map (512x512)
 * Tangent normal map providing physical 3D relief for individual stone blocks.
 */
export function getPavedCobblestoneNormalTexture(): THREE.CanvasTexture {
  if (textureCache['cobblestoneNormal']) return textureCache['cobblestoneNormal'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 512, 512);

  const blockW = 64;
  const blockH = 32;

  for (let y = 0; y < 512; y += blockH) {
    const rowOffset = (y / blockH) % 2 === 0 ? 0 : blockW / 2;
    for (let x = -blockW; x < 512 + blockW; x += blockW) {
      const px = x + rowOffset;
      // Grout grooves in normal map
      ctx.strokeStyle = 'rgba(70, 70, 240, 0.6)';
      ctx.lineWidth = 3;
      ctx.strokeRect(px + 1, y + 1, blockW - 2, blockH - 2);
    }
  }

  return finalizeTexture('cobblestoneNormal', canvas, 8, 8);
}

/**
 * 10. Luxury Emerald Botanical Lotus & Scalloped Lattice Zellij Tile texture (512x512)
 */
export function getEmeraldZellijTexture(): THREE.CanvasTexture {
  if (textureCache['zellij']) return textureCache['zellij'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const cx = 256;
  const cy = 256;

  // Deep rich emerald radial gradient base
  const baseGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 340);
  baseGrad.addColorStop(0, '#126e59');
  baseGrad.addColorStop(0.65, '#0d5646');
  baseGrad.addColorStop(1, '#07382d');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle corner scalloped quatrefoil arches in warm gold
  ctx.strokeStyle = 'rgba(229, 184, 66, 0.55)';
  ctx.lineWidth = 4;
  [
    [0, 0],
    [512, 0],
    [0, 512],
    [512, 512],
  ].forEach(([kx, ky]) => {
    ctx.beginPath();
    ctx.arc(kx, ky, 130, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(kx, ky, 108, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Central Circular Mughal Medallion Halo
  ctx.fillStyle = '#0e614f';
  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 148, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 225, 132, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 132, 0, Math.PI * 2);
  ctx.stroke();

  // 8-Petal Botanical Lotus Flower Rosette (curved oval petals, non-star filigree)
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((i * Math.PI) / 4);
    ctx.fillStyle = i % 2 === 0 ? '#168b75' : '#117461';
    ctx.strokeStyle = '#ffd055';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(0, -68, 28, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Inner Pearl Ring & Golden Centerpiece
  ctx.fillStyle = '#084235';
  ctx.strokeStyle = '#ffd768';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffe596';
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.fill();

  // Outer champagne-gold framing border
  ctx.strokeStyle = '#e5b842';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 504);

  ctx.strokeStyle = 'rgba(255, 232, 160, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 480);

  return finalizeTexture('zellij', canvas, 4, 4);
}

/**
 * 11. Animated Water Ripple Normal Map (512x512)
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
  for (let i = 0; i < 45; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 512;
    const radius = 22 + Math.random() * 65;
    const grad = ctx.createRadialGradient(rx, ry, radius * 0.25, rx, ry, radius);
    grad.addColorStop(0, 'rgba(165, 165, 255, 0.65)');
    grad.addColorStop(0.5, 'rgba(105, 105, 255, 0.45)');
    grad.addColorStop(1, 'rgba(128, 128, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(rx, ry, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture('waterNormal', canvas, 6, 6);
}

/**
 * 12. Secondary Counter-Ripple Water Normal Map (512x512) for wave interference
 */
export function getWaterSecondaryNormalTexture(): THREE.CanvasTexture {
  if (textureCache['waterSecondaryNormal']) return textureCache['waterSecondaryNormal'];

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 40; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 512;
    const radius = 35 + Math.random() * 75;
    const grad = ctx.createRadialGradient(rx, ry, radius * 0.2, rx, ry, radius);
    grad.addColorStop(0, 'rgba(175, 175, 255, 0.6)');
    grad.addColorStop(0.5, 'rgba(95, 95, 255, 0.4)');
    grad.addColorStop(1, 'rgba(128, 128, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(rx, ry, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture('waterSecondaryNormal', canvas, 8, 8);
}

/**
 * 13. Hand-Burnished 24K Gold Bump Texture (256x256)
 * Fine micro-hammered relief for royal arches, crowns, and chandeliers.
 */
export function getBrushedGoldNormalTexture(): THREE.CanvasTexture {
  if (textureCache['goldBump']) return textureCache['goldBump'];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, 256, 256);

  // Micro-hammered gold indentations
  for (let i = 0; i < 300; i++) {
    const gx = Math.random() * 256;
    const gy = Math.random() * 256;
    const rad = 2 + Math.random() * 4;
    const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
    grad.addColorStop(0, 'rgba(160, 160, 255, 0.5)');
    grad.addColorStop(1, 'rgba(128, 128, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(gx, gy, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeTexture('goldBump', canvas, 4, 4);
}

/**
 * 14. Atmospheric Rayleigh Sky Dome Gradient Texture (512x1024)
 * Smooth natural vertical transition from zenith to horizon for realistic lighting.
 */
export function getSkyGradientTexture(timeOfDay: string): THREE.CanvasTexture {
  const cacheKey = `skyGradient_${timeOfDay}`;
  if (textureCache[cacheKey]) return textureCache[cacheKey];

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);

  if (timeOfDay === 'sunset') {
    grad.addColorStop(0, '#24133d'); // Deep twilight violet
    grad.addColorStop(0.35, '#6a1d48'); // Rich burgundy rose
    grad.addColorStop(0.68, '#c94f32'); // Warm amber vermillion
    grad.addColorStop(0.9, '#f4823a'); // Vibrant apricot gold
    grad.addColorStop(1, '#ffb86c'); // Warm radiant horizon
  } else if (timeOfDay === 'midnight') {
    grad.addColorStop(0, '#020611'); // Pitch black cosmic zenith
    grad.addColorStop(0.38, '#061329'); // Deep midnight navy
    grad.addColorStop(0.72, '#0c2242'); // Royal sapphire dusk
    grad.addColorStop(0.92, '#143560'); // Luminous horizon haze
    grad.addColorStop(1, '#1b4478');
  } else {
    // Morning / Golden Day
    grad.addColorStop(0, '#2b78b5'); // Mediterranean azure zenith
    grad.addColorStop(0.35, '#5ea8dc'); // Cerulean sky
    grad.addColorStop(0.7, '#a5d9f5'); // Soft atmospheric blue
    grad.addColorStop(0.9, '#fae0ba'); // Warm golden sun glow
    grad.addColorStop(1, '#ffeacc'); // Pale gold horizon
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  const texture = new THREE.CanvasTexture(canvas);
  textureCache[cacheKey] = texture;
  return texture;
}
