import { useState, useEffect, useCallback } from 'react';

export interface DeviceOrientationState {
  isTouchDevice: boolean;
  isPortrait: boolean;
  isMobileLandscape: boolean;
  isShortViewport: boolean;
  isFullscreen: boolean;
  requestLandscapeFullscreen: () => Promise<boolean>;
  exitFullscreen: () => Promise<void>;
}

function detectTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const hasCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const hasTouchEvents = 'ontouchstart' in window || (navigator.maxTouchPoints ?? 0) > 0;
  // Treat tablets & phones up to 1366px width with touch as mobile/touch gameplay devices
  return (hasCoarsePointer || hasTouchEvents) && window.innerWidth <= 1366;
}

export function useDeviceOrientation(): DeviceOrientationState {
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => detectTouchDevice());
  const [isPortrait, setIsPortrait] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false
  );
  const [isShortViewport, setIsShortViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerHeight <= 520 : false
  );
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );

  useEffect(() => {
    const updateMetrics = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setIsPortrait(h > w);
      setIsShortViewport(h <= 520);
      setIsTouchDevice(detectTouchDevice());
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      updateMetrics();
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    window.addEventListener('orientationchange', updateMetrics);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    // Try locking orientation automatically if already in fullscreen or supported webview
    try {
      const orientation = screen.orientation as any;
      if (orientation?.lock && document.fullscreenElement) {
        orientation.lock('landscape').catch(() => {});
      }
    } catch {
      // Ignored on browsers that restrict orientation lock without gesture
    }

    return () => {
      window.removeEventListener('resize', updateMetrics);
      window.removeEventListener('orientationchange', updateMetrics);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const requestLandscapeFullscreen = useCallback(async (): Promise<boolean> => {
    try {
      const docEl = document.documentElement as any;
      if (!document.fullscreenElement) {
        if (docEl.requestFullscreen) {
          await docEl.requestFullscreen({ navigationUI: 'hide' }).catch(() => docEl.requestFullscreen());
        } else if (docEl.webkitRequestFullscreen) {
          await docEl.webkitRequestFullscreen();
        }
      }

      const orientation = screen.orientation as any;
      if (orientation && typeof orientation.lock === 'function') {
        await orientation.lock('landscape').catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen();
      }
      const orientation = screen.orientation as any;
      if (orientation && typeof orientation.unlock === 'function') {
        orientation.unlock();
      }
    } catch {
      // Ignore safely
    }
  }, []);

  return {
    isTouchDevice,
    isPortrait,
    isMobileLandscape: isTouchDevice && !isPortrait,
    isShortViewport,
    isFullscreen,
    requestLandscapeFullscreen,
    exitFullscreen,
  };
}
