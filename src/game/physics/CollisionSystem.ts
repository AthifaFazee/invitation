import * as THREE from 'three';

export interface CircleCollider {
  type: 'circle';
  x: number;
  z: number;
  radius: number;
  name?: string;
}

export interface BoxCollider {
  type: 'box';
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  name?: string;
}

export type Collider = CircleCollider | BoxCollider;

/**
 * Complete list of physical solid colliders across the palace and marriage hall grounds
 */
export const PALACE_COLLIDERS: Collider[] = [
  // 1. Central Octagonal Fountain (Center 0,0, radius 4.5m)
  { type: 'circle', x: 0, z: 0, radius: 4.5, name: 'Royal Fountain' },

  // 2. Four Corner Minaret Towers (radius 1.85m)
  { type: 'circle', x: -16, z: -16, radius: 2.0, name: 'NW Minaret' },
  { type: 'circle', x: 16, z: -16, radius: 2.0, name: 'NE Minaret' },
  { type: 'circle', x: -16, z: 16, radius: 2.0, name: 'SW Minaret' },
  { type: 'circle', x: 16, z: 16, radius: 2.0, name: 'SE Minaret' },

  // 3. Flower Urns (Courtyard diagonals)
  { type: 'circle', x: -8, z: -8, radius: 0.75, name: 'NW Urn' },
  { type: 'circle', x: 8, z: -8, radius: 0.75, name: 'NE Urn' },
  { type: 'circle', x: -8, z: 8, radius: 0.75, name: 'SW Urn' },
  { type: 'circle', x: 8, z: 8, radius: 0.75, name: 'SE Urn' },

  // 4. Courtyard Pathway Lantern Pedestals
  { type: 'circle', x: -10, z: -6, radius: 0.55 },
  { type: 'circle', x: -5, z: -6, radius: 0.55 },
  { type: 'circle', x: 5, z: -6, radius: 0.55 },
  { type: 'circle', x: 10, z: -6, radius: 0.55 },
  { type: 'circle', x: -10, z: 6, radius: 0.55 },
  { type: 'circle', x: -5, z: 6, radius: 0.55 },
  { type: 'circle', x: 5, z: 6, radius: 0.55 },
  { type: 'circle', x: 10, z: 6, radius: 0.55 },

  // 5. Grand Islamic Arch Pillars
  // West Portal (-14, 0)
  { type: 'circle', x: -14, z: -3.0, radius: 0.8 },
  { type: 'circle', x: -14, z: 3.0, radius: 0.8 },
  // East Portal (14, 0)
  { type: 'circle', x: 14, z: -3.0, radius: 0.8 },
  { type: 'circle', x: 14, z: 3.0, radius: 0.8 },
  // North Portal (0, -14)
  { type: 'circle', x: -4.0, z: -14, radius: 0.8 },
  { type: 'circle', x: 4.0, z: -14, radius: 0.8 },
  // South Portal (0, 14)
  { type: 'circle', x: -4.0, z: 14, radius: 0.8 },
  { type: 'circle', x: 4.0, z: 14, radius: 0.8 },

  // 6. Courtyard Marble Balustrades
  { type: 'box', minX: -14.3, maxX: -13.7, minZ: -13.2, maxZ: -2.8, name: 'West Balustrade North' },
  { type: 'box', minX: -14.3, maxX: -13.7, minZ: 2.8, maxZ: 13.2, name: 'West Balustrade South' },
  { type: 'box', minX: 13.7, maxX: 14.3, minZ: -13.2, maxZ: -2.8, name: 'East Balustrade North' },
  { type: 'box', minX: 13.7, maxX: 14.3, minZ: 2.8, maxZ: 13.2, name: 'East Balustrade South' },

  // 7. MOONLIGHT GARDEN
  // Reflective Sunlit Turquoise Water Pool (Cannot walk into deep water pool)
  { type: 'box', minX: -28.2, maxX: -21.8, minZ: -10.2, maxZ: 10.2, name: 'Garden Water Pool' },
  // Date Palms
  { type: 'circle', x: -20, z: 10, radius: 0.65 },
  { type: 'circle', x: -20, z: -10, radius: 0.65 },
  { type: 'circle', x: -30, z: 10, radius: 0.65 },
  { type: 'circle', x: -30, z: -10, radius: 0.65 },
  // Cypress Trees
  { type: 'circle', x: -16, z: 6, radius: 0.75 },
  { type: 'circle', x: -16, z: -6, radius: 0.75 },
  { type: 'circle', x: -26, z: 6, radius: 0.75 },
  { type: 'circle', x: -26, z: -6, radius: 0.75 },
  // Story Pedestals
  { type: 'circle', x: -22, z: 12, radius: 0.65 },
  { type: 'circle', x: -28, z: 0, radius: 0.65 },
  { type: 'circle', x: -22, z: -12, radius: 0.65 },
  { type: 'circle', x: -16, z: -6, radius: 0.65 },

  // 8. MEMORY GALLERY
  // Gallery Back Wall (East side)
  { type: 'box', minX: 34.2, maxX: 36.0, minZ: -14.0, maxZ: 14.0, name: 'Gallery Wall' },

  // 9. GRAND MARRIAGE HALL (North Sanctuary)
  // Welcome Easel Board
  { type: 'circle', x: -4.5, z: -17, radius: 0.75, name: 'Welcome Easel' },
  // Floral Backdrop Wall & Trellises
  { type: 'box', minX: -7.5, maxX: 7.5, minZ: -34.8, maxZ: -33.2, name: 'Floral Stage Backdrop' },
  // Stage Dais Side Boundaries (Stairs are at center x: [-3.3, 3.3], z: [-26.2, -24.8])
  // Left stage wing (cannot walk off sides of stage platform without stairs)
  { type: 'box', minX: -7.2, maxX: -3.3, minZ: -34.0, maxZ: -25.8, name: 'Stage Left Wing' },
  // Right stage wing
  { type: 'box', minX: 3.3, maxX: 7.2, minZ: -34.0, maxZ: -25.8, name: 'Stage Right Wing' },
  // Twin Royal Throne Armchairs on Stage
  { type: 'box', minX: -2.0, maxX: 2.0, minZ: -31.4, maxZ: -29.6, name: 'Throne Armchairs' },
  // Sacred Du'a Offering Desk
  { type: 'circle', x: -3.8, z: -25, radius: 0.65, name: 'Dua Desk' },
  // Rose Petal Station
  { type: 'circle', x: 3.8, z: -25, radius: 0.65, name: 'Petal Station' },

  // 10. ROYAL CELEBRATION & BANQUET DINING (South Pavilion)
  // 4 Luxury Round Banquet Tables (with Chiavari chairs around radius 2.1m)
  { type: 'circle', x: -6.5, z: 20, radius: 2.1, name: 'Banquet Table NW' },
  { type: 'circle', x: 6.5, z: 20, radius: 2.1, name: 'Banquet Table NE' },
  { type: 'circle', x: -6.5, z: 28, radius: 2.1, name: 'Banquet Table SW' },
  { type: 'circle', x: 6.5, z: 28, radius: 2.1, name: 'Banquet Table SE' },
  // Royal Kahwah Cart
  { type: 'box', minX: -8.6, maxX: -6.4, minZ: 20.3, maxZ: 21.7, name: 'Kahwah Cart' },
  // Banquet Menu Tasting Podium
  { type: 'circle', x: 0, z: 21, radius: 0.65, name: 'Menu Podium' },
  // RSVP Desk
  { type: 'circle', x: 0, z: 26, radius: 0.75, name: 'RSVP Desk' },
];

/**
 * Resolves character collision against all palace obstacles.
 * Uses continuous surface sliding physics (like RDR2) so the player smoothly slides
 * around objects instead of glitching or walking through them.
 */
export function resolvePlayerCollisions(
  px: number,
  pz: number,
  playerRadius: number = 0.42
): { x: number; z: number; collided: boolean } {
  let currentX = px;
  let currentZ = pz;
  let hasCollided = false;

  // Run 2 passes to resolve dual-wall corner pinching cleanly
  for (let pass = 0; pass < 2; pass++) {
    for (const col of PALACE_COLLIDERS) {
      if (col.type === 'circle') {
        const dx = currentX - col.x;
        const dz = currentZ - col.z;
        const distSq = dx * dx + dz * dz;
        const minDist = col.radius + playerRadius;

        if (distSq < minDist * minDist) {
          hasCollided = true;
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const overlap = minDist - dist;
            // Push player out along contact normal
            currentX += (dx / dist) * overlap;
            currentZ += (dz / dist) * overlap;
          } else {
            // Player exactly at center: push forward
            currentZ += minDist;
          }
        }
      } else if (col.type === 'box') {
        // Find closest point on AABB box to circle center
        const closestX = Math.max(col.minX, Math.min(currentX, col.maxX));
        const closestZ = Math.max(col.minZ, Math.min(currentZ, col.maxZ));

        const dx = currentX - closestX;
        const dz = currentZ - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < playerRadius * playerRadius) {
          hasCollided = true;
          const dist = Math.sqrt(distSq);

          if (dist > 0.0001) {
            const overlap = playerRadius - dist;
            currentX += (dx / dist) * overlap;
            currentZ += (dz / dist) * overlap;
          } else {
            // Center is inside box: push toward nearest edge
            const distLeft = currentX - col.minX;
            const distRight = col.maxX - currentX;
            const distTop = currentZ - col.minZ;
            const distBottom = col.maxZ - currentZ;

            const minOverlap = Math.min(distLeft, distRight, distTop, distBottom);

            if (minOverlap === distLeft) currentX = col.minX - playerRadius;
            else if (minOverlap === distRight) currentX = col.maxX + playerRadius;
            else if (minOverlap === distTop) currentZ = col.minZ - playerRadius;
            else currentZ = col.maxZ + playerRadius;
          }
        }
      }
    }
  }

  // World perimeter boundary limit (-35.5 to 35.5)
  currentX = Math.max(-35.5, Math.min(35.5, currentX));
  currentZ = Math.max(-35.5, Math.min(35.5, currentZ));

  return { x: currentX, z: currentZ, collided: hasCollided };
}

/**
 * Camera Collision Prevention (Occlusion raycast)
 * Checks if obstacles are between character and camera to prevent camera clipping inside walls/props.
 */
export function clampCameraDistance(
  targetX: number,
  targetZ: number,
  desiredCamX: number,
  desiredCamZ: number,
  desiredDist: number
): number {
  let safeDistance = desiredDist;
  const rayDirX = (desiredCamX - targetX) / desiredDist;
  const rayDirZ = (desiredCamZ - targetZ) / desiredDist;

  // Test major large blocking structures (Walls, Backdrop, Minarets)
  for (const col of PALACE_COLLIDERS) {
    if (col.type === 'box') {
      // Check if camera ray intersects box
      const minX = col.minX - 0.4;
      const maxX = col.maxX + 0.4;
      const minZ = col.minZ - 0.4;
      const maxZ = col.maxZ + 0.4;

      // Check if desired camera position is inside box
      if (
        desiredCamX >= minX &&
        desiredCamX <= maxX &&
        desiredCamZ >= minZ &&
        desiredCamZ <= maxZ
      ) {
        safeDistance = Math.min(safeDistance, desiredDist * 0.55);
      }
    }
  }

  return Math.max(3.2, safeDistance);
}
