import { useEffect, useRef, useState } from 'react';

export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  jump: boolean;
  interact: boolean;
  joystickVector: { x: number; y: number };
}

// Global input singleton for ultra-low latency reading in requestAnimationFrame / useFrame
export const globalInputs: InputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  jump: false,
  interact: false,
  joystickVector: { x: 0, y: 0 },
};

// Global camera rotation delta tracker for touch/mouse look
export const cameraLookDelta = {
  dx: 0,
  dy: 0,
};

export function setVirtualJoystick(x: number, y: number) {
  globalInputs.joystickVector.x = x;
  globalInputs.joystickVector.y = y;
  // Map joystick to digital flags as well
  globalInputs.forward = y > 0.2;
  globalInputs.backward = y < -0.2;
  globalInputs.left = x < -0.2;
  globalInputs.right = x > 0.2;
}

export function triggerInteractInput() {
  globalInputs.interact = true;
  setTimeout(() => {
    globalInputs.interact = false;
  }, 120);
}

export function useInputControls() {
  const [, setRenderTrigger] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger movement if focused on an input/textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          globalInputs.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          globalInputs.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          globalInputs.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          globalInputs.right = true;
          break;
        case 'Space':
          globalInputs.jump = true;
          break;
        case 'KeyE':
          globalInputs.interact = true;
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          globalInputs.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          globalInputs.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          globalInputs.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          globalInputs.right = false;
          break;
        case 'Space':
          globalInputs.jump = false;
          break;
        case 'KeyE':
          globalInputs.interact = false;
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return globalInputs;
}
