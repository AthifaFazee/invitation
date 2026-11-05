import * as THREE from 'three';

export interface CircleCollider {
  type: 'circle';
  x: number;
  z: number;
  radius: number;
  name?: string;
  blocksCamera?: boolean;
}

export interface BoxCollider {
  type: 'box';
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  name?: string;
  blocksCamera?: boolean;
}

export type Collider = CircleCollider | BoxCollider;

/**
 * Complete list of physical solid colliders across the enclosed palace grounds and marriage hall
 */
export const PALACE_COLLIDERS: Collider[] = [
  // =========================================================================
  // ENCLOSED PALACE PERIMETER WALLS (Closed Environment)
  // =========================================================================
  // North Perimeter Wall
  { type: 'box', minX: -37.0, maxX: 37.0, minZ: -37.0, maxZ: -35.2, name: 'North Perimeter Wall', blocksCamera: true },
  // West Perimeter Wall (Courtyard + Outer Driveway)
  { type: 'box', minX: -37.0, maxX: -35.2, minZ: -37.0, maxZ: 54.0, name: 'West Perimeter Wall', blocksCamera: true },
  // East Perimeter Wall (Courtyard + Outer Driveway)
  { type: 'box', minX: 35.2, maxX: 37.0, minZ: -37.0, maxZ: 54.0, name: 'East Perimeter Wall', blocksCamera: true },

  // South Entrance Facade Wall with Grand Gate Portal (Opening at x: [-3.8, 3.8])
  { type: 'box', minX: -37.0, maxX: -3.8, minZ: 31.2, maxZ: 32.8, name: 'South Gate Wall Left', blocksCamera: true },
  { type: 'box', minX: 3.8, maxX: 37.0, minZ: 31.2, maxZ: 32.8, name: 'South Gate Wall Right', blocksCamera: true },

  // Outer Arrival Driveway Perimeter Wall (Behind player when starting outside)
  { type: 'box', minX: -37.0, maxX: 37.0, minZ: 52.5, maxZ: 54.5, name: 'Outer Driveway Back Wall', blocksCamera: true },

  // Grand Entrance Staircase Balustrades (Keeps player on the red carpet stairs)
  { type: 'box', minX: -4.3, maxX: -3.6, minZ: 33.0, maxZ: 37.2, name: 'Stair Left Balustrade' },
  { type: 'box', minX: 3.6, maxX: 4.3, minZ: 33.0, maxZ: 37.2, name: 'Stair Right Balustrade' },

  // =========================================================================
  // LUXURY WEDDING VEHICLES & BIKES (Parked in Arrival Forecourt)
  // =========================================================================
  // 1. Royal Wedding Limousine (Rolls-Royce / Maybach with Floral Garlands)
  { type: 'box', minX: -8.5, maxX: -5.9, minZ: 38.4, maxZ: 43.6, name: 'Royal Wedding Car', blocksCamera: true },
  // 2. VIP Escort Luxury SUV
  { type: 'box', minX: 6.2, maxX: 8.8, minZ: 39.0, maxZ: 44.0, name: 'VIP Escort SUV', blocksCamera: true },
  // 3. Royal Cruiser Motorbike (Groom's Classic Cruiser)
  { type: 'box', minX: -5.2, maxX: -3.8, minZ: 37.4, maxZ: 39.6, name: 'Royal Cruiser Motorbike' },
  // 4. Modern Sport Cafe-Racer Motorbike
  { type: 'box', minX: 3.8, maxX: 5.2, minZ: 37.4, maxZ: 39.6, name: 'Modern Sport Motorbike' },
  // 5. Bride & Groom Wedding Welcome Poster on Easel Stand (Arrival Forecourt)
  { type: 'circle', x: -3.6, z: 40.0, radius: 0.75, name: 'Welcome Poster Easel Forecourt' },

  // =========================================================================
  // ENTRANCE FRIENDS (Bride & Groom Friends standing on Gate Terrace)
  // =========================================================================
  { type: 'circle', x: -2.8, z: 32.5, radius: 0.55, name: "Bride's Friend (Zainab)" },
  { type: 'circle', x: 2.8, z: 32.5, radius: 0.55, name: "Groom's Friend (Farhan)" },

  // =========================================================================
  // CENTRAL COURTYARD PROPS
  // =========================================================================
  // 1. Central Octagonal Fountain (Center 0,0, radius 4.5m)
  { type: 'circle', x: 0, z: 0, radius: 4.5, name: 'Royal Fountain' },

  // 2. Four Corner Minaret Towers (radius 2.0m)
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
  // Reflective Sunlit Turquoise Water Pool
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

  // 8. GRAND MARRIAGE HALL (North Sanctuary)
  // Welcome Easel Board
  { type: 'circle', x: -4.5, z: -17, radius: 0.75, name: 'Welcome Easel' },
  // Floral Backdrop Wall & Trellises
  { type: 'box', minX: -7.5, maxX: 7.5, minZ: -34.8, maxZ: -33.2, name: 'Floral Stage Backdrop', blocksCamera: true },
  // Stage Dais Side Boundaries
  { type: 'box', minX: -7.2, maxX: -3.3, minZ: -34.0, maxZ: -25.8, name: 'Stage Left Wing' },
  { type: 'box', minX: 3.3, maxX: 7.2, minZ: -34.0, maxZ: -25.8, name: 'Stage Right Wing' },
  // Twin Royal Throne Armchairs on Stage
  { type: 'box', minX: -2.0, maxX: 2.0, minZ: -31.4, maxZ: -29.6, name: 'Throne Armchairs' },
  // Sacred Du'a Offering Desk
  { type: 'circle', x: -3.8, z: -25, radius: 0.65, name: 'Dua Desk' },
  // Rose Petal Station
  { type: 'circle', x: 3.8, z: -25, radius: 0.65, name: 'Petal Station' },

  // 9. ROYAL CELEBRATION & BANQUET DINING (South Pavilion)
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
            currentX += (dx / dist) * overlap;
            currentZ += (dz / dist) * overlap;
          } else {
            currentZ += minDist;
          }
        }
      } else if (col.type === 'box') {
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

  // World boundary limits (including extended arrival forecourt z: -35.5 to 52.0)
  currentX = Math.max(-35.5, Math.min(35.5, currentX));
  currentZ = Math.max(-35.5, Math.min(52.0, currentZ));

  return { x: currentX, z: currentZ, collided: hasCollided };
}

/**
 * RDR2-Style Line-of-Sight Camera Collision Prevention
 * Casts a physical ray from the player's chest (targetX, targetZ) to the desired camera position.
 * If ANY obstacle, wall, vehicle, tree, or pillar is between the player and the camera,
 * the camera is immediately clamped IN FRONT of the obstacle so the player is never hidden.
 */
export function clampCameraDistance(
  targetX: number,
  targetZ: number,
  desiredCamX: number,
  desiredCamZ: number,
  desiredDist: number
): number {
  const dx = desiredCamX - targetX;
  const dz = desiredCamZ - targetZ;
  const totalDist = Math.sqrt(dx * dx + dz * dz);
  if (totalDist < 0.001) return desiredDist;

  const dirX = dx / totalDist;
  const dirZ = dz / totalDist;

  let safeDistance = desiredDist;
  const cameraBuffer = 0.45; // Safety margin to keep camera off surfaces

  for (const col of PALACE_COLLIDERS) {
    // Only test large solid architectural barriers and vehicles that actually occlude the view
    if (!col.blocksCamera) continue;

    if (col.type === 'box') {
      const bMinX = col.minX - cameraBuffer;
      const bMaxX = col.maxX + cameraBuffer;
      const bMinZ = col.minZ - cameraBuffer;
      const bMaxZ = col.maxZ + cameraBuffer;

      // Check if target is already inside (skip self)
      if (
        targetX >= bMinX &&
        targetX <= bMaxX &&
        targetZ >= bMinZ &&
        targetZ <= bMaxZ
      ) {
        continue;
      }

      // 2D Slab method ray-box intersection
      let tmin = 0;
      let tmax = safeDistance;

      if (Math.abs(dirX) > 1e-6) {
        let t1 = (bMinX - targetX) / dirX;
        let t2 = (bMaxX - targetX) / dirX;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      } else {
        if (targetX < bMinX || targetX > bMaxX) continue;
      }

      if (Math.abs(dirZ) > 1e-6) {
        let t1 = (bMinZ - targetZ) / dirZ;
        let t2 = (bMaxZ - targetZ) / dirZ;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      } else {
        if (targetZ < bMinZ || targetZ > bMaxZ) continue;
      }

      // Intersection occurs along ray before safeDistance
      if (tmin > 0.05 && tmin < safeDistance) {
        safeDistance = Math.min(safeDistance, Math.max(1.8, tmin - 0.2));
      }
    } else if (col.type === 'circle') {
      const radiusWithBuffer = col.radius + cameraBuffer;
      const cx = col.x - targetX;
      const cz = col.z - targetZ;
      const proj = cx * dirX + cz * dirZ;

      if (proj > 0 && proj < safeDistance + radiusWithBuffer) {
        const dSq = (cx * cx + cz * cz) - proj * proj;
        if (dSq < radiusWithBuffer * radiusWithBuffer) {
          const halfChord = Math.sqrt(radiusWithBuffer * radiusWithBuffer - dSq);
          const tHit = proj - halfChord;
          if (tHit > 0.05 && tHit < safeDistance) {
            safeDistance = Math.min(safeDistance, Math.max(1.8, tHit - 0.2));
          }
        }
      }
    }
  }

  return safeDistance;
}
