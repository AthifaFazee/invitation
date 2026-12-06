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

  // Grand Entrance Red Carpet Promenade Flanking Pedestals
  { type: 'box', minX: -4.4, maxX: -3.6, minZ: 32.5, maxZ: 36.8, name: 'Entrance Left Balustrade' },
  { type: 'box', minX: 3.6, maxX: 4.4, minZ: 32.5, maxZ: 36.8, name: 'Entrance Right Balustrade' },

  // Open Carved Gold Gate Doors
  { type: 'box', minX: -4.6, maxX: -2.8, minZ: 31.6, maxZ: 32.8, name: 'Left Gold Gate Door' },
  { type: 'box', minX: 2.8, maxX: 4.6, minZ: 31.6, maxZ: 32.8, name: 'Right Gold Gate Door' },

  // =========================================================================
  // LUXURY WEDDING VEHICLES & BIKES (Parked in Arrival Forecourt)
  // =========================================================================
  // 1. Royal Wedding Limousine (Rolls-Royce / Maybach with Floral Garlands)
  { type: 'box', minX: -8.6, maxX: -5.8, minZ: 38.2, maxZ: 43.8, name: 'Royal Wedding Car', blocksCamera: true },
  // 2. VIP Escort Luxury SUV
  { type: 'box', minX: 6.0, maxX: 9.0, minZ: 38.8, maxZ: 44.2, name: 'VIP Escort SUV', blocksCamera: true },
  // 3. Royal Cruiser Motorbike (Groom's Classic Cruiser)
  { type: 'box', minX: -5.4, maxX: -3.6, minZ: 37.2, maxZ: 39.8, name: 'Royal Cruiser Motorbike' },
  // 4. Modern Sport Cafe-Racer Motorbike
  { type: 'box', minX: 3.6, maxX: 5.4, minZ: 37.2, maxZ: 39.8, name: 'Modern Sport Motorbike' },
  // 5. Bride & Groom Wedding Welcome Poster on Easel Stand (Arrival Forecourt)
  { type: 'circle', x: -3.6, z: 40.0, radius: 0.85, name: 'Welcome Poster Easel Forecourt' },

  // Forecourt Royal Palm Trees & Flower Urns
  { type: 'circle', x: -14.0, z: 43.5, radius: 0.8, name: 'West Forecourt Palm' },
  { type: 'circle', x: 14.0, z: 43.5, radius: 0.8, name: 'East Forecourt Palm' },
  { type: 'circle', x: -4.5, z: 37.8, radius: 0.65, name: 'Forecourt Flower Urn NW' },
  { type: 'circle', x: 4.5, z: 37.8, radius: 0.65, name: 'Forecourt Flower Urn NE' },
  { type: 'circle', x: -4.5, z: 34.5, radius: 0.65, name: 'Forecourt Flower Urn SW' },
  { type: 'circle', x: 4.5, z: 34.5, radius: 0.65, name: 'Forecourt Flower Urn SE' },

  // Brass Stanchion Barrier Posts Along Red Carpet
  { type: 'circle', x: -3.1, z: 45.0, radius: 0.3, name: 'Stanchion L1' },
  { type: 'circle', x: -3.1, z: 40.5, radius: 0.3, name: 'Stanchion L2' },
  { type: 'circle', x: -3.1, z: 36.5, radius: 0.3, name: 'Stanchion L3' },
  { type: 'circle', x: -3.1, z: 32.5, radius: 0.3, name: 'Stanchion L4' },
  { type: 'circle', x: -3.1, z: 28.5, radius: 0.3, name: 'Stanchion L5' },
  { type: 'circle', x: -3.1, z: 24.5, radius: 0.3, name: 'Stanchion L6' },
  { type: 'circle', x: 3.1, z: 45.0, radius: 0.3, name: 'Stanchion R1' },
  { type: 'circle', x: 3.1, z: 40.5, radius: 0.3, name: 'Stanchion R2' },
  { type: 'circle', x: 3.1, z: 36.5, radius: 0.3, name: 'Stanchion R3' },
  { type: 'circle', x: 3.1, z: 32.5, radius: 0.3, name: 'Stanchion R4' },
  { type: 'circle', x: 3.1, z: 28.5, radius: 0.3, name: 'Stanchion R5' },
  { type: 'circle', x: 3.1, z: 24.5, radius: 0.3, name: 'Stanchion R6' },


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
  // Joota Chupai Hidden Shoes Cushion
  { type: 'circle', x: -31.5, z: -13.5, radius: 0.45, name: 'Hidden Jooti Cushion' },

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
  { type: 'circle', x: -6.5, z: 20, radius: 1.8, name: 'Banquet Table NW' },
  { type: 'circle', x: 6.5, z: 20, radius: 1.8, name: 'Banquet Table NE' },
  { type: 'circle', x: -6.5, z: 27, radius: 1.8, name: 'Banquet Table SW' },
  { type: 'circle', x: 6.5, z: 27, radius: 1.8, name: 'Banquet Table SE' },

  // Bride's Friends Seated at Dining Table (-6.5, 20)
  { type: 'circle', x: -8.3, z: 20.0, radius: 0.52, name: 'Dining Sai' },
  { type: 'circle', x: -6.5, z: 18.2, radius: 0.52, name: 'Dining Mufi' },
  { type: 'circle', x: -4.7, z: 20.0, radius: 0.52, name: 'Dining Alru' },
  { type: 'circle', x: -6.5, z: 21.8, radius: 0.52, name: 'Dining Rukku' },
  { type: 'circle', x: -6.5, z: 25.2, radius: 0.52, name: 'Dining Affrin' },
  { type: 'circle', x: -4.7, z: 27.0, radius: 0.52, name: 'Dining Munira' },

  // Bride's Family Seated at Dining Table 1 (6.5, 20): Sisters & Cousin
  { type: 'circle', x: 4.7, z: 20.0, radius: 0.52, name: 'Dining Asi' },
  { type: 'circle', x: 6.5, z: 18.2, radius: 0.52, name: 'Dining Thasni' },
  { type: 'circle', x: 8.3, z: 20.0, radius: 0.52, name: 'Dining Safri' },
  { type: 'circle', x: 6.5, z: 21.8, radius: 0.52, name: 'Dining Syed' },

  // Bride's Family Seated at Dining Table 2 (6.5, 27): Brothers & Uncles
  { type: 'circle', x: 4.7, z: 27.0, radius: 0.52, name: 'Dining Kuttapa' },
  { type: 'circle', x: 6.5, z: 25.2, radius: 0.52, name: 'Dining Rafeek' },
  { type: 'circle', x: 8.3, z: 27.0, radius: 0.52, name: 'Dining Mansoor' },
  { type: 'circle', x: 6.5, z: 28.8, radius: 0.52, name: 'Dining Ameen' },

  // Royal Kahwah Cart
  { type: 'box', minX: -11.9, maxX: -9.7, minZ: 22.8, maxZ: 24.2, name: 'Kahwah Cart' },

  // Directional Palace Wayfinder Handboards
  { type: 'circle', x: 3.8, z: 41.8, radius: 0.42, name: 'Forecourt Handboard' },
  { type: 'circle', x: 3.2, z: 8.2, radius: 0.42, name: 'Courtyard Handboard' },
  { type: 'circle', x: 3.6, z: 16.5, radius: 0.42, name: 'Pavilion Handboard' },
];

/**
 * Resolves character collision against all palace obstacles.
 * Uses continuous surface sliding physics (like RDR2) so the player smoothly slides
 * around objects instead of glitching or walking through them.
 */
export function resolvePlayerCollisions(
  px: number,
  pz: number,
  playerRadius: number = 0.44
): { x: number; z: number; collided: boolean; normalX: number; normalZ: number } {
  let currentX = px;
  let currentZ = pz;
  let hasCollided = false;
  let accumulatedNormalX = 0;
  let accumulatedNormalZ = 0;

  // Run 3 iterations for robust multi-collider convergence
  for (let pass = 0; pass < 3; pass++) {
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
            const nx = dx / dist;
            const nz = dz / dist;
            currentX += nx * overlap;
            currentZ += nz * overlap;
            accumulatedNormalX += nx;
            accumulatedNormalZ += nz;
          } else {
            currentZ += minDist;
            accumulatedNormalZ += 1;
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
            const nx = dx / dist;
            const nz = dz / dist;
            currentX += nx * overlap;
            currentZ += nz * overlap;
            accumulatedNormalX += nx;
            accumulatedNormalZ += nz;
          } else {
            // Center is inside box - push to closest edge
            const distLeft = currentX - col.minX;
            const distRight = col.maxX - currentX;
            const distTop = currentZ - col.minZ;
            const distBottom = col.maxZ - currentZ;

            const minOverlap = Math.min(distLeft, distRight, distTop, distBottom);

            if (minOverlap === distLeft) {
              currentX = col.minX - playerRadius;
              accumulatedNormalX -= 1;
            } else if (minOverlap === distRight) {
              currentX = col.maxX + playerRadius;
              accumulatedNormalX += 1;
            } else if (minOverlap === distTop) {
              currentZ = col.minZ - playerRadius;
              accumulatedNormalZ -= 1;
            } else {
              currentZ = col.maxZ + playerRadius;
              accumulatedNormalZ += 1;
            }
          }
        }
      }
    }
  }

  // World boundary limits (including extended arrival forecourt z: -35.5 to 52.0)
  currentX = Math.max(-35.5, Math.min(35.5, currentX));
  currentZ = Math.max(-35.5, Math.min(52.0, currentZ));

  // Normalize accumulated normal
  const nLen = Math.sqrt(accumulatedNormalX * accumulatedNormalX + accumulatedNormalZ * accumulatedNormalZ);
  const finalNx = nLen > 0.001 ? accumulatedNormalX / nLen : 0;
  const finalNz = nLen > 0.001 ? accumulatedNormalZ / nLen : 0;

  return { x: currentX, z: currentZ, collided: hasCollided, normalX: finalNx, normalZ: finalNz };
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
