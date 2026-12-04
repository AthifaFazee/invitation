import React, { useState, useEffect } from 'react';
import { WEDDING_CONFIG } from '../../config/wedding';
import { CalendarHeart } from 'lucide-react';

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isTodayOrPast: boolean;
}

export function getWeddingTimeRemaining(
  targetIso: string = WEDDING_CONFIG.schedule.weddingDateTimeIso
): TimeRemaining {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isTodayOrPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isTodayOrPast: false };
}

interface WeddingCountdownProps {
  variant?: 'card' | 'pill' | 'hud' | 'light';
}

export const WeddingCountdown: React.FC<WeddingCountdownProps> = ({ variant = 'card' }) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() =>
    getWeddingTimeRemaining(WEDDING_CONFIG.schedule.weddingDateTimeIso)
  );

  useEffect(() => {
    setTimeLeft(getWeddingTimeRemaining(WEDDING_CONFIG.schedule.weddingDateTimeIso));
    const timer = window.setInterval(() => {
      setTimeLeft(getWeddingTimeRemaining(WEDDING_CONFIG.schedule.weddingDateTimeIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  if (variant === 'hud') {
    return (
      <div
        title={`Marriage Countdown • ${WEDDING_CONFIG.schedule.weddingDate}`}
        className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-full lg:rounded-2xl bg-[#041f19]/90 backdrop-blur-md border border-palace-gold/50 shadow-gold-glow text-palace-ivory"
      >
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <CalendarHeart className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-palace-gold shrink-0" />
          <span className="font-display font-bold text-[9px] sm:text-[10px] lg:text-[11px] text-palace-gold uppercase tracking-wider whitespace-nowrap">
            {WEDDING_CONFIG.schedule.shortDate}
          </span>
        </div>

        {timeLeft.isTodayOrPast ? (
          <span className="text-[10px] lg:text-[11px] font-bold text-emerald-300 whitespace-nowrap">
            Wedding Day! 💍
          </span>
        ) : (
          <>
            {/* Compact Mobile Landscape Timer */}
            <span className="lg:hidden font-mono text-[10px] font-bold text-palace-ivory whitespace-nowrap">
              {timeLeft.days}d {pad(timeLeft.hours)}h {pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s
            </span>
            {/* Desktop Badge Timer */}
            <div className="hidden lg:flex items-center gap-1 font-mono text-xs font-bold">
              <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/25 text-palace-gold">
                {timeLeft.days}d
              </span>
              <span className="text-palace-gold/60">:</span>
              <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/25 text-palace-ivory">
                {pad(timeLeft.hours)}h
              </span>
              <span className="text-palace-gold/60">:</span>
              <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/25 text-palace-ivory">
                {pad(timeLeft.minutes)}m
              </span>
              <span className="text-palace-gold/60">:</span>
              <span className="px-1.5 py-0.5 rounded bg-black/50 border border-palace-gold/35 text-emerald-300">
                {pad(timeLeft.seconds)}s
              </span>
            </div>
          </>
        )}
      </div>
    );
  }

  if (variant === 'pill') {
    return (
      <div
        title={`Marriage Countdown • ${WEDDING_CONFIG.schedule.weddingDate}`}
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-palace-dark/85 backdrop-blur-md border border-palace-gold/40 shadow-lg text-[10px] sm:text-xs font-mono text-palace-ivory"
      >
        <CalendarHeart className="w-3.5 h-3.5 text-palace-gold shrink-0" />
        <span className="font-display font-bold text-palace-gold uppercase tracking-wider">
          {WEDDING_CONFIG.schedule.shortDate}
        </span>
        <span className="text-palace-gold/50">•</span>
        {timeLeft.isTodayOrPast ? (
          <span className="text-emerald-300 font-bold">Mubarak! Wedding Day 💍</span>
        ) : (
          <span className="font-semibold tracking-tight text-palace-ivory">
            {timeLeft.days}d {pad(timeLeft.hours)}h {pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s
          </span>
        )}
      </div>
    );
  }

  const isLight = variant === 'light';

  return (
    <div
      className={`rounded-2xl border px-3.5 py-2.5 sm:px-4 sm:py-3 transition-colors ${
        isLight
          ? 'bg-[#ffffff]/75 border-[#cda250]/60 text-[#062c24] shadow-sm'
          : 'bg-black/35 border-palace-gold/40 text-palace-ivory shadow-inner'
      }`}
    >
      <div className="flex items-center justify-center gap-1.5 mb-2">
        <CalendarHeart className={`w-3.5 h-3.5 ${isLight ? 'text-[#a37526]' : 'text-palace-gold'}`} />
        <span
          className={`text-[10px] sm:text-[11px] font-display font-bold uppercase tracking-[0.18em] ${
            isLight ? 'text-[#a37526]' : 'text-palace-gold'
          }`}
        >
          Marriage Countdown • {WEDDING_CONFIG.schedule.weddingDate}
        </span>
      </div>

      {timeLeft.isTodayOrPast ? (
        <p className="font-serif text-sm sm:text-base font-bold text-center">
          Alf Mubarak! Today is the Wedding Day! 💍✨
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 max-w-sm mx-auto">
          {[
            { label: 'Days', value: String(timeLeft.days) },
            { label: 'Hours', value: pad(timeLeft.hours) },
            { label: 'Mins', value: pad(timeLeft.minutes) },
            { label: 'Secs', value: pad(timeLeft.seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className={`rounded-xl py-1.5 px-1 border text-center ${
                isLight
                  ? 'bg-[#08352b] text-[#ffd055] border-[#cda250]/50'
                  : 'bg-[#031c17]/90 text-palace-gold border-palace-gold/30'
              }`}
            >
              <div className="font-mono text-base sm:text-xl font-bold leading-none">
                {unit.value}
              </div>
              <div
                className={`text-[9px] sm:text-[10px] uppercase tracking-wider mt-1 font-semibold ${
                  isLight ? 'text-[#f7f2e7]/80' : 'text-palace-ivory-muted'
                }`}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
