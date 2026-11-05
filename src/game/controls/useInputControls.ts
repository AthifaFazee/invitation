export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  jump: boolean;
  interact: boolean;
  sprint: boolean;
  joystickVector: { x: number; y: number };
}

// Global input singleton for ultra-low latency reading in useFrame
export const globalInputs: InputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  jump: false,
  interact: false,
  sprint: false,
  joystickVector: { x: 0, y: 0 },
};

// Global camera look delta for touch/mouse
export const cameraLookDelta = {
  dx: 0,
  dy: 0,
};

// Set virtual joystick from mobile controls
export function setVirtualJoystick(x: number, y: number) {
  globalInputs.joystickVector.x = x;
  globalInputs.joystickVector.y = y;
  // Also reflect in directional booleans
  globalInputs.forward = y > 0.15;
  globalInputs.backward = y < -0.15;
  globalInputs.left = x < -0.15;
  globalInputs.right = x > 0.15;
}

// Trigger contextual interaction
export function triggerInteractInput() {
  globalInputs.interact = true;
  setTimeout(() => {
    globalInputs.interact = false;
  }, 150);
}

// Direct keyboard listener attached at module load
if (typeof window !== 'undefined') {
  const handleKeyDown = (e: KeyboardEvent) => {
    // Ignore keystrokes when typing in text fields
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const code = e.code;
    const key = (e.key || '').toLowerCase();

    if (code === 'KeyW' || key === 'w' || code === 'ArrowUp') {
      globalInputs.forward = true;
    }
    if (code === 'KeyS' || key === 's' || code === 'ArrowDown') {
      globalInputs.backward = true;
    }
    if (code === 'KeyA' || key === 'a' || code === 'ArrowLeft') {
      globalInputs.left = true;
    }
    if (code === 'KeyD' || key === 'd' || code === 'ArrowRight') {
      globalInputs.right = true;
    }
    if (code === 'Space' || key === ' ') {
      globalInputs.jump = true;
    }
    if (code === 'KeyE' || key === 'e') {
      globalInputs.interact = true;
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight' || e.shiftKey) {
      globalInputs.sprint = true;
    }
  };

  const handleKeyUp = (e: KeyboardEvent) => {
    const code = e.code;
    const key = (e.key || '').toLowerCase();

    if (code === 'KeyW' || key === 'w' || code === 'ArrowUp') {
      globalInputs.forward = false;
    }
    if (code === 'KeyS' || key === 's' || code === 'ArrowDown') {
      globalInputs.backward = false;
    }
    if (code === 'KeyA' || key === 'a' || code === 'ArrowLeft') {
      globalInputs.left = false;
    }
    if (code === 'KeyD' || key === 'd' || code === 'ArrowRight') {
      globalInputs.right = false;
    }
    if (code === 'Space' || key === ' ') {
      globalInputs.jump = false;
    }
    if (code === 'KeyE' || key === 'e') {
      globalInputs.interact = false;
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight') {
      globalInputs.sprint = false;
    }
  };

  // Attach immediately to window
  window.addEventListener('keydown', handleKeyDown, { passive: true });
  window.addEventListener('keyup', handleKeyUp, { passive: true });
}

export function useInputControls() {
  return globalInputs;
}
