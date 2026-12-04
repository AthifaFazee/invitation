import React, { useMemo } from 'react';
import * as THREE from 'three';

export interface HandboardArrow {
  label: string;
  direction: 'left' | 'right' | 'forward' | 'back';
  yOffset: number;
  yawOffset?: number;
}

interface DirectionHandboardProps {
  position: [number, number, number];
  rotationY?: number;
  arrows: HandboardArrow[];
  isNearby?: boolean;
  onSelect?: () => void;
}

function createPlankTexture(
  label: string,
  arrowChar: string,
  flipArrowRight: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // Rich emerald-wood background gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, '#07382e');
  grad.addColorStop(0.5, '#0c5242');
  grad.addColorStop(1, '#062d24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Crisp inner gold border
  ctx.strokeStyle = '#ffd055';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 112);

  // Label & directional arrow
  ctx.fillStyle = '#fcfbf7';
  ctx.font = 'bold 36px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';

  const text = flipArrowRight ? `${label}  ${arrowChar}` : `${arrowChar}  ${label}`;
  ctx.fillText(text, 256, 66, 444);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createArrowTipGeometry(pointRight: boolean): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  if (pointRight) {
    shape.moveTo(0, -0.17);
    shape.lineTo(0.24, 0);
    shape.lineTo(0, 0.17);
    shape.closePath();
  } else {
    shape.moveTo(0, -0.17);
    shape.lineTo(-0.24, 0);
    shape.lineTo(0, 0.17);
    shape.closePath();
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -0.04);
  return geo;
}

const ArrowPlank: React.FC<{
  label: string;
  direction: 'left' | 'right' | 'forward' | 'back';
  yOffset: number;
  yawOffset?: number;
}> = ({ label, direction, yOffset, yawOffset }) => {
  const plankWidth = 1.42;

  const { texFront, texBack, plankYaw, pointRight, tipGeo } = useMemo(() => {
    let yaw = yawOffset ?? 0;
    let right = true;
    let arrow = '➜';

    if (yawOffset === undefined) {
      if (direction === 'right') {
        yaw = 0;
        right = true;
        arrow = '➜';
      } else if (direction === 'left') {
        yaw = 0;
        right = false;
        arrow = '⬅';
      } else if (direction === 'forward') {
        yaw = Math.PI / 2;
        right = true;
        arrow = '➜';
      } else {
        yaw = -Math.PI / 2;
        right = true;
        arrow = '➜';
      }
    }

    return {
      texFront: createPlankTexture(label, arrow, right),
      texBack: createPlankTexture(label, arrow, !right),
      plankYaw: yaw,
      pointRight: right,
      tipGeo: createArrowTipGeometry(right),
    };
  }, [label, direction, yawOffset]);

  // Position entire plank cleanly OUTSIDE the center pole (pole radius = 0.065)
  const poleClearGap = 0.09;
  const centerX = pointRight
    ? poleClearGap + plankWidth / 2
    : -(poleClearGap + plankWidth / 2);
  const tipAttachX = pointRight
    ? poleClearGap + plankWidth
    : -(poleClearGap + plankWidth);

  return (
    <group position={[0, yOffset, 0]} rotation={[0, plankYaw, 0]}>
      {/* Brass Mounting Collar Around Pole */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.085, 0.085, 0.14, 14]} />
        <meshStandardMaterial color="#ffd055" metalness={0.75} roughness={0.22} />
      </mesh>
      {/* Short Brass Bracket Arm Connecting Collar to Plank */}
      <mesh position={[pointRight ? 0.07 : -0.07, 0, 0]}>
        <boxGeometry args={[0.1, 0.09, 0.06]} />
        <meshStandardMaterial color="#ffd055" metalness={0.75} roughness={0.22} />
      </mesh>

      {/* Main Sign Plank (100% clear of the pole) */}
      <group position={[centerX, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[plankWidth, 0.34, 0.08]} />
          <meshStandardMaterial color="#093b30" roughness={0.4} />
        </mesh>

        {/* Gold Trim Top & Bottom */}
        <mesh position={[0, 0.175, 0]}>
          <boxGeometry args={[plankWidth + 0.02, 0.024, 0.09]} />
          <meshStandardMaterial color="#ffd055" metalness={0.7} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.175, 0]}>
          <boxGeometry args={[plankWidth + 0.02, 0.024, 0.09]} />
          <meshStandardMaterial color="#ffd055" metalness={0.7} roughness={0.22} />
        </mesh>

        {/* Front & Back Label Faces */}
        <mesh position={[0, 0, 0.043]}>
          <planeGeometry args={[plankWidth - 0.04, 0.3]} />
          <meshBasicMaterial map={texFront} />
        </mesh>
        <mesh position={[0, 0, -0.043]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[plankWidth - 0.04, 0.3]} />
          <meshBasicMaterial map={texBack} />
        </mesh>
      </group>

      {/* Flush Pointed Gold Arrow Tip */}
      <mesh position={[tipAttachX, 0, 0]} geometry={tipGeo} castShadow>
        <meshStandardMaterial color="#ffd055" metalness={0.65} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const DirectionHandboard: React.FC<DirectionHandboardProps> = ({
  position,
  rotationY = 0,
  arrows,
  isNearby = false,
  onSelect,
}) => {
  return (
    <group
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        if (e.delta > 5 || !onSelect) return;
        e.stopPropagation();
        onSelect();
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
      {/* Ground Highlight Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[0.45, 0.58, 24]} />
        <meshStandardMaterial
          color={isNearby ? '#fff7cc' : '#ffd055'}
          metalness={0.8}
          roughness={0.2}
          emissive="#ffd055"
          emissiveIntensity={isNearby ? 1.0 : 0.3}
        />
      </mesh>

      {/* Marble Base Plinth */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.36, 0.32, 16]} />
        <meshStandardMaterial color="#f6f2e8" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.06, 16]} />
        <meshStandardMaterial color="#ffd055" metalness={0.75} roughness={0.22} />
      </mesh>

      {/* Sleek Vertical Timber Post */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.07, 2.3, 12]} />
        <meshStandardMaterial color="#4a2c18" roughness={0.55} />
      </mesh>

      {/* Top Golden Finial Orb */}
      <mesh position={[0, 2.68, 0]}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial color="#ffd055" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Stacked Directional Arrow Planks */}
      {arrows.map((arrow, idx) => (
        <ArrowPlank
          key={`arrow-${idx}`}
          label={arrow.label}
          direction={arrow.direction}
          yOffset={arrow.yOffset}
          yawOffset={arrow.yawOffset}
        />
      ))}

      {isNearby && (
        <pointLight position={[0, 2.2, 0]} distance={4.5} intensity={1.8} color="#ffd768" />
      )}
    </group>
  );
};
