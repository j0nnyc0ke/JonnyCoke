import React, { useEffect, useRef } from 'react';
import { AlertTriangle, Radio, ShieldAlert, X } from 'lucide-react';
import { soundEngine } from '../game/audio';

export type ProtocolTransitionPhase = 'browsing' | 'parody_flash' | 'countdown' | 'static_burst' | 'complete';

interface ProtocolTransitionHUDProps {
  phase: ProtocolTransitionPhase;
  secondsRemaining: number;
  parodyMessageIndex?: number;
  onDismissParodyFlash: () => void;
  onSkipToStaticNow?: () => void;
  reducedMotion?: boolean;
}

const PARODY_MESSAGES = [
  {
    code: 'ERR_403 // 4.7_SECOND_SKIM_DETECTED',
    headline: 'Wait... Did you actually inspect the kerning, or are you skimming?',
    detail:
      'Minimalist white gallery privileges are being revoked. Initiating Reverse-Recruiter Jigsaw Protocol in 10 seconds. Keep browsing while you still can.',
  },
  {
    code: 'ERR_418 // SPEC_WORK_FIREWALL_TRIPPED',
    headline: 'Unpaid brief & generic portfolio review vibes detected.',
    detail:
      'Too much tasteful whitespace makes hiring managers reckless. Switching studio frequency to Jigsaw Chamber in 10 seconds.',
  },
];

/**
 * Displays the Parody Error Flash, non-blocking Corner Analog+Digital 10s Clock Countdown,
 * and full-screen CRT Static transition into the Jigsaw Protocol & Arcade Website.
 */
export const ProtocolTransitionHUD: React.FC<ProtocolTransitionHUDProps> = ({
  phase,
  secondsRemaining,
  parodyMessageIndex = 0,
  onDismissParodyFlash,
  onSkipToStaticNow,
  reducedMotion = false,
}) => {
  const staticCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const msg = PARODY_MESSAGES[parodyMessageIndex % PARODY_MESSAGES.length];

  // Subtle ticking sound in the final 5 seconds of the countdown
  useEffect(() => {
    if (phase === 'countdown' && secondsRemaining > 0 && secondsRemaining <= 5) {
      soundEngine.playSawVoiceBlip();
    }
  }, [phase, secondsRemaining]);

  // Real animated CRT static snow & horizontal glitch scan bars during 'static_burst'
  useEffect(() => {
    if (phase !== 'static_burst') return;
    const canvas = staticCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 320;
    const h = 180;
    canvas.width = w;
    canvas.height = h;
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    let rafId = 0;
    let tickCount = 0;

    const renderStatic = () => {
      tickCount += 1;
      // Fast monochrome/crimson analog static grain
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        const crimsonSpike = Math.random() > 0.965;
        data[i] = crimsonSpike ? 239 : v;
        data[i + 1] = crimsonSpike ? 35 : v * 0.96;
        data[i + 2] = crimsonSpike ? 48 : v * 0.98;
        data[i + 3] = 245;
      }
      ctx.putImageData(imgData, 0, 0);

      // Horizontal VHS/CRT tracking tear bands
      const tearCount = reducedMotion ? 1 : 4;
      for (let t = 0; t < tearCount; t++) {
        const y = Math.floor(((tickCount * 11 + t * 47) % h));
        const bandH = 3 + Math.floor(Math.random() * 10);
        ctx.fillStyle =
          t % 2 === 0 ? 'rgba(220, 38, 38, 0.35)' : 'rgba(255, 255, 255, 0.45)';
        ctx.fillRect(0, y, w, bandH);
      }

      rafId = requestAnimationFrame(renderStatic);
    };

    rafId = requestAnimationFrame(renderStatic);
    return () => cancelAnimationFrame(rafId);
  }, [phase, reducedMotion]);

  if (phase === 'browsing' || phase === 'complete') return null;

  // Clock progress calculations (10s -> 0s)
  const totalSeconds = 10;
  const clamped = Math.max(0, Math.min(totalSeconds, secondsRemaining));
  const progress = clamped / totalSeconds;
  const radius = 23;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const secondHandDeg = ((totalSeconds - clamped) / totalSeconds) * 360;
  const isUrgent = clamped <= 5;

  return (
    <>
      {/* 1. PARODY ERROR MESSAGE FLASH */}
      {phase === 'parody_flash' && (
        <div
          role="alertdialog"
          aria-live="assertive"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150"
        >
          {/* Subtle scanlines over parody modal */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.45)_51%)] bg-[length:100%_4px]"
            aria-hidden="true"
          />

          <div
            className={`relative max-w-xl w-full bg-[#090d16] border-2 border-red-600 rounded-2xl p-6 sm:p-8 shadow-[0_0_80px_rgba(220,38,38,0.55)] text-slate-100 ${
              reducedMotion ? '' : 'parody-glitch-jitter'
            }`}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-red-900/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500 flex items-center justify-center text-red-400 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold text-red-400 tracking-wider uppercase">
                    {msg.code}
                  </div>
                  <div className="text-[11px] font-mono text-amber-300">
                    SYSTEM PARODY NOTICE · SUITE 8B OVERRIDE
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissParodyFlash}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                aria-label="Dismiss error flash and continue browsing during countdown"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {msg.headline}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {msg.detail}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-red-400">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>10-SECOND COUNTDOWN INITIATED</span>
              </div>
              <button
                type="button"
                onClick={onDismissParodyFlash}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold transition cursor-pointer"
              >
                Keep Browsing (10s Timer)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. NON-BLOCKING CORNER CLOCK COUNTDOWN (Website stays 100% functional) */}
      {(phase === 'countdown' || phase === 'parody_flash') && (
        <aside
          aria-label="Jigsaw Protocol Override Countdown"
          className={`fixed bottom-5 right-5 z-[85] rounded-2xl border backdrop-blur-xl shadow-2xl transition-all duration-300 p-3.5 sm:p-4 flex items-center gap-3.5 select-none ${
            isUrgent
              ? 'bg-[#12070b]/95 border-red-500 shadow-[0_0_36px_rgba(220,38,38,0.5)]'
              : 'bg-[#0b1220]/95 border-slate-700/90 shadow-[0_12px_36px_rgba(15,23,42,0.45)]'
          }`}
        >
          {/* Analog + Ring Progress Clock Display */}
          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 60 60" className="w-full h-full -rotate-90" aria-hidden="true">
              {/* Outer track */}
              <circle
                cx="30"
                cy="30"
                r={radius}
                fill="rgba(15, 23, 42, 0.9)"
                stroke="rgba(148, 163, 184, 0.22)"
                strokeWidth="3"
              />
              {/* Depleting countdown arc */}
              <circle
                cx="30"
                cy="30"
                r={radius}
                fill="none"
                stroke={isUrgent ? '#ef4444' : '#38bdf8'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset,stroke] duration-500 ease-linear"
              />
              {/* 12 subtle clock tick marks */}
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const x1 = 30 + Math.cos(angle) * 16.5;
                const y1 = 30 + Math.sin(angle) * 16.5;
                const x2 = 30 + Math.cos(angle) * 19;
                const y2 = 30 + Math.sin(angle) * 19;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(226, 232, 240, 0.45)"
                    strokeWidth={i % 3 === 0 ? '1.5' : '0.9'}
                  />
                );
              })}
            </svg>

            {/* Sweeping analog clock second hand */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{
                transform: `rotate(${secondHandDeg}deg)`,
                transition: reducedMotion ? 'none' : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              aria-hidden="true"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <div
                  className={`w-[2px] h-4 rounded-full -translate-y-2 ${
                    isUrgent ? 'bg-red-400' : 'bg-[#dfb15b]'
                  }`}
                />
              </div>
            </div>
            <div
              className={`absolute w-2 h-2 rounded-full ${
                isUrgent ? 'bg-red-500' : 'bg-[#dfb15b]'
              }`}
              aria-hidden="true"
            />
          </div>

          {/* Tabular Clock Readout & Controls */}
          <div className="min-w-[148px]">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400">
              <ShieldAlert className={`w-3 h-3 ${isUrgent ? 'text-red-400 animate-pulse' : 'text-sky-400'}`} />
              <span>{isUrgent ? 'Signal Failing' : 'Override Clock'}</span>
            </div>
            <div
              className={`text-2xl font-mono font-bold tabular-nums tracking-tight leading-none mt-1 ${
                isUrgent ? 'text-red-400' : 'text-white'
              }`}
            >
              00:{String(clamped).padStart(2, '0')}
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="text-slate-400">Site still active</span>
              {onSkipToStaticNow && (
                <button
                  type="button"
                  onClick={onSkipToStaticNow}
                  className="text-amber-300 hover:text-amber-200 underline cursor-pointer"
                >
                  Trigger now
                </button>
              )}
            </div>
          </div>
        </aside>
      )}

      {/* Light edge static interference creeping in during the final 3 seconds */}
      {phase === 'countdown' && clamped <= 3 && !reducedMotion && (
        <div
          className="fixed inset-0 z-[70] pointer-events-none transition-opacity duration-300"
          style={{
            opacity: clamped === 3 ? 0.08 : clamped === 2 ? 0.16 : 0.28,
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.22) 0px, rgba(0,0,0,0.4) 2px, transparent 4px)',
          }}
          aria-hidden="true"
        />
      )}

      {/* 3. FULL-SCREEN CRT STATIC TRANSITION INTO JIGSAW PROTOCOL */}
      {phase === 'static_burst' && (
        <div
          className="fixed inset-0 z-[100] pointer-events-auto bg-black overflow-hidden animate-in fade-in duration-150"
          aria-hidden="true"
        >
          <canvas
            ref={staticCanvasRef}
            className="w-full h-full object-cover opacity-95"
            style={{ imageRendering: 'pixelated' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.75)_100%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="px-4 py-2 rounded-lg bg-black/85 border border-red-600/80 text-red-400 font-mono text-xs sm:text-sm font-bold tracking-widest uppercase shadow-2xl">
              SIGNAL HIJACKED // ENGAGING JIGSAW PROTOCOL...
            </div>
          </div>
        </div>
      )}
    </>
  );
};
