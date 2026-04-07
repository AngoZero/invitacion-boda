import { useState, useEffect } from 'react';
import type { CountdownState, EventDate } from '../../types/event';

interface CountdownTimerProps {
  targetDate: EventDate;
}

function buildTargetDate(target: EventDate): Date {
  return new Date(target.year, target.month - 1, target.day, target.hour, target.minute, 0, 0);
}

function calculateCountdown(nowMs: number, target: Date): CountdownState {
  const remainingMs = target.getTime() - nowMs;

  if (remainingMs <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(remainingMs / 1000);

  return {
    expired: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function padNumber(n: number): string {
  return String(n).padStart(2, '0');
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const target = buildTargetDate(targetDate);
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    calculateCountdown(Date.now(), target),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(calculateCountdown(Date.now(), target));
    }, 1000);

    return () => clearInterval(interval);
  }, [target.getTime()]);

  if (countdown.expired) {
    return (
      <div className="text-center font-display text-gold-400 text-2xl tracking-widest">
        ¡Hoy es el gran día!
      </div>
    );
  }

  const units = [
    { value: countdown.days, label: 'Días' },
    { value: countdown.hours, label: 'Horas' },
    { value: countdown.minutes, label: 'Minutos' },
    { value: countdown.seconds, label: 'Segundos' },
  ];

  return (
    <div className="flex justify-center gap-4 md:gap-8">
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <span className="font-display text-4xl md:text-6xl text-white tabular-nums">
            {padNumber(unit.value)}
          </span>
          <span className="font-display text-xs md:text-sm text-gold-400 tracking-[0.2em] uppercase mt-2">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
