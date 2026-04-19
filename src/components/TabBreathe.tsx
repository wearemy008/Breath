import React, { useState, useEffect } from 'react';
import { useTranslation } from '../i18n';

export default function TabBreathe() {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (phase === 'idle') return;

    let timer: number;
    if (secondsLeft > 0) {
      timer = window.setInterval(() => {
        setSecondsLeft((s) => s - 1);
      }, 1000);
    } else {
      // Transition phases when time is up
      if (phase === 'inhale') {
        setPhase('hold');
        setSecondsLeft(7);
      } else if (phase === 'hold') {
        setPhase('exhale');
        setSecondsLeft(8);
      } else if (phase === 'exhale') {
        setPhase('inhale');
        setSecondsLeft(4);
      }
    }

    return () => window.clearInterval(timer);
  }, [phase, secondsLeft]);

  const startBreathing = () => {
    setPhase('inhale');
    setSecondsLeft(4);
  };

  const resetBreathing = () => {
    setPhase('idle');
    setSecondsLeft(0);
  };

  // Determine circle size and animation duration based on phase
  const getCircleStyles = () => {
    if (phase === 'idle') return { transform: 'scale(1)', transition: 'transform 1s ease-in-out', opacity: 0.1 };
    if (phase === 'inhale') return { transform: 'scale(2.5)', transition: 'transform 4s ease-out', opacity: 0.3 };
    if (phase === 'hold') return { transform: 'scale(2.5)', transition: 'transform 0s', opacity: 0.3 };
    if (phase === 'exhale') return { transform: 'scale(1)', transition: 'transform 8s ease-in-out', opacity: 0.1 };
    return {};
  };

  return (
    <div className="relative z-20 w-full h-full flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Expanding breath circle */}
      <div 
        className="absolute w-64 h-64 rounded-full bg-primary -z-10 mix-blend-screen pointer-events-none"
        style={getCircleStyles()}
      />

      <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-light text-on-surface tracking-wide mb-16 opacity-90 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] italic text-center transition-all duration-1000">
        {phase === 'idle' && t('breathe.title')}
        {phase === 'inhale' && t('breathe.inhale')}
        {phase === 'hold' && t('breathe.hold')}
        {phase === 'exhale' && t('breathe.exhale')}
      </h1>

      {phase !== 'idle' && (
        <div className="text-4xl font-headline text-primary mb-12 opacity-80 h-10">
          {secondsLeft}
        </div>
      )}

      {phase === 'idle' ? (
        <button 
          onClick={startBreathing}
          className="btn-gradient rounded-none px-12 py-4 font-label tracking-widest text-sm uppercase shadow-ambient transition-all duration-500 ease-in-out"
        >
          {t('breathe.btn')}
        </button>
      ) : (
        <button 
          onClick={resetBreathing}
          className="bg-transparent border border-outline-variant/30 text-on-surface-variant hover:text-on-surface rounded-none px-8 py-3 font-label tracking-widest text-xs uppercase shadow-none transition-all duration-300"
        >
          {t('breathe.reset')}
        </button>
      )}
    </div>
  );
}
