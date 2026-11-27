import React, { useEffect, useRef } from 'react';

interface JigsawPieceSvgProps {
  className?: string;
  strokeColor?: string;
  fillColor?: string;
  withSpiral?: boolean;
  spiralColor?: string;
}

/**
 * Interlocking Jigsaw puzzle piece SVG crafted for the Jigsaw Graphic Design Protocol.
 */
export const JigsawPieceSvg: React.FC<JigsawPieceSvgProps> = ({
  className = 'w-16 h-16',
  strokeColor = '#ef4444',
  fillColor = 'rgba(127, 29, 29, 0.22)',
  withSpiral = false,
  spiralColor = '#dfb15b',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Classic 4-edge interlocking puzzle piece */}
    <path
      d="M26 26 H49 C49 16, 71 16, 71 26 H94 V49 C104 49, 104 71, 94 71 V94 H71 C71 84, 49 84, 49 94 H26 V71 C16 71, 16 49, 26 49 Z"
      fill={fillColor}
      stroke={strokeColor}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Precision hairline inner bevel */}
    <path
      d="M32 32 H47 C51 24, 69 24, 73 32 H88 V47 C96 51, 96 69, 88 73 V88 H73 C69 80, 51 80, 47 88 H32 V73 C24 69, 24 51, 32 47 Z"
      stroke={strokeColor}
      strokeOpacity="0.35"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    {withSpiral && (
      <path
        d="M60 60 C60 56, 65 56, 65 60 C65 66, 54 67, 54 60 C54 51, 70 50, 70 60 C70 72, 49 73, 49 60 C49 46, 75 45, 75 60"
        stroke={spiralColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    )}
  </svg>
);

interface JigsawSpiralSvgProps {
  className?: string;
  strokeColor?: string;
}

/**
 * Hypnotic Jigsaw spiral sigil for the Reverse-Recruiter & Client Chamber.
 */
export const JigsawSpiralSvg: React.FC<JigsawSpiralSvgProps> = ({
  className = 'w-14 h-14',
  strokeColor = '#ef4444',
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="50"
      cy="50"
      r="44"
      stroke={strokeColor}
      strokeOpacity="0.32"
      strokeWidth="1.2"
      strokeDasharray="4 4"
    />
    <path
      d="M50 50 C50 45, 56 45, 56 50 C56 57, 43 58, 43 50 C43 40, 62 39, 62 50 C62 64, 37 65, 37 50 C37 33, 69 32, 69 50 C69 71, 30 72, 30 50 C30 26, 76 25, 76 50"
      stroke={strokeColor}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

interface PieceSpec {
  id: string;
  positionClass: string;
  sizeClass: string;
  kind: 'crimson' | 'gold' | 'spiral-piece' | 'spiral';
  baseRotate: number;
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  phase: number;
  rotateSpeed: number; // deg per second at full momentum
  wobbleAmp: number;
  parallaxDepth: number;
  baseOpacity: number;
  activeOpacity: number;
}

const JIGSAW_SPECS: PieceSpec[] = [
  {
    id: 'top-left-crimson',
    positionClass: 'top-[4%] left-[2%] sm:left-[4%]',
    sizeClass: 'w-20 h-20 sm:w-28 sm:h-28',
    kind: 'spiral-piece',
    baseRotate: -14,
    ampX: 16,
    ampY: 14,
    freqX: 0.9,
    freqY: 0.7,
    phase: 0.4,
    rotateSpeed: 12,
    wobbleAmp: 7,
    parallaxDepth: 1.2,
    baseOpacity: 0.28,
    activeOpacity: 0.56,
  },
  {
    id: 'top-right-gold',
    positionClass: 'top-[6%] right-[2%] sm:right-[5%]',
    sizeClass: 'w-16 h-16 sm:w-24 sm:h-24',
    kind: 'gold',
    baseRotate: 22,
    ampX: 14,
    ampY: 18,
    freqX: 0.75,
    freqY: 1.05,
    phase: 1.7,
    rotateSpeed: -14,
    wobbleAmp: 8,
    parallaxDepth: 1.4,
    baseOpacity: 0.24,
    activeOpacity: 0.52,
  },
  {
    id: 'mid-left-spiral',
    positionClass: 'top-[36%] left-[1%] hidden md:block',
    sizeClass: 'w-24 h-24',
    kind: 'spiral',
    baseRotate: 0,
    ampX: 12,
    ampY: 20,
    freqX: 0.65,
    freqY: 0.85,
    phase: 2.8,
    rotateSpeed: 20,
    wobbleAmp: 4,
    parallaxDepth: 0.9,
    baseOpacity: 0.22,
    activeOpacity: 0.48,
  },
  {
    id: 'mid-right-crimson',
    positionClass: 'top-[44%] right-[1.5%] hidden md:block',
    sizeClass: 'w-24 h-24',
    kind: 'crimson',
    baseRotate: -28,
    ampX: 18,
    ampY: 14,
    freqX: 0.8,
    freqY: 0.6,
    phase: 3.9,
    rotateSpeed: -11,
    wobbleAmp: 9,
    parallaxDepth: 1.35,
    baseOpacity: 0.25,
    activeOpacity: 0.54,
  },
  {
    id: 'lower-left-gold',
    positionClass: 'bottom-[14%] left-[2%] sm:left-[4%]',
    sizeClass: 'w-16 h-16 sm:w-22 sm:h-22',
    kind: 'gold',
    baseRotate: 15,
    ampX: 15,
    ampY: 16,
    freqX: 1.0,
    freqY: 0.8,
    phase: 4.7,
    rotateSpeed: 15,
    wobbleAmp: 6,
    parallaxDepth: 1.15,
    baseOpacity: 0.24,
    activeOpacity: 0.5,
  },
  {
    id: 'bottom-right-spiral-piece',
    positionClass: 'bottom-[8%] right-[2%] sm:right-[5%]',
    sizeClass: 'w-20 h-20 sm:w-28 sm:h-28',
    kind: 'spiral-piece',
    baseRotate: -18,
    ampX: 17,
    ampY: 13,
    freqX: 0.72,
    freqY: 0.96,
    phase: 5.3,
    rotateSpeed: -13,
    wobbleAmp: 8,
    parallaxDepth: 1.5,
    baseOpacity: 0.26,
    activeOpacity: 0.55,
  },
  {
    id: 'chamber-corner-top-spiral',
    positionClass: 'top-[20%] right-[14%] hidden lg:block',
    sizeClass: 'w-14 h-14',
    kind: 'spiral',
    baseRotate: 12,
    ampX: 10,
    ampY: 12,
    freqX: 1.1,
    freqY: 0.9,
    phase: 1.1,
    rotateSpeed: -24,
    wobbleAmp: 5,
    parallaxDepth: 0.75,
    baseOpacity: 0.16,
    activeOpacity: 0.36,
  },
  {
    id: 'chamber-lower-piece',
    positionClass: 'bottom-[24%] left-[12%] hidden lg:block',
    sizeClass: 'w-16 h-16',
    kind: 'crimson',
    baseRotate: 32,
    ampX: 11,
    ampY: 11,
    freqX: 0.95,
    freqY: 0.78,
    phase: 2.2,
    rotateSpeed: 10,
    wobbleAmp: 6,
    parallaxDepth: 0.85,
    baseOpacity: 0.16,
    activeOpacity: 0.34,
  },
];

interface JigsawAmbientOverlayProps {
  interactionEnergyRef: React.MutableRefObject<number>;
  pointerOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion?: boolean;
}

/**
 * Ambient Jigsaw puzzle pieces & spirals that sit poised at rest and gently drift & rotate
 * whenever the user interacts with the Jigsaw Protocol gatekeeper modal.
 */
export const JigsawAmbientOverlay: React.FC<JigsawAmbientOverlayProps> = ({
  interactionEnergyRef,
  pointerOffsetRef,
  scrollProgressRef,
  reducedMotion = false,
}) => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const anglesRef = useRef<number[]>(JIGSAW_SPECS.map(s => s.baseRotate));
  const driftPhaseRef = useRef<number>(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || prefersReduced) {
      JIGSAW_SPECS.forEach((spec, idx) => {
        const el = itemRefs.current[idx];
        if (el) {
          el.style.transform = `translate3d(0px, 0px, 0) rotate(${spec.baseRotate}deg)`;
          el.style.opacity = String(spec.baseOpacity);
        }
      });
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let smoothedEnergy = 0;
    let smoothedPointerX = 0;
    let smoothedPointerY = 0;
    let smoothedScroll = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Gently decay raw interaction energy over time when idle
      interactionEnergyRef.current = Math.max(0, interactionEnergyRef.current - dt * 0.24);
      const targetEnergy = Math.min(interactionEnergyRef.current, 1.35);

      // Smooth lerp for organic easing (fast pick-up on interact, gentle settle on pause)
      const energyLerp = targetEnergy > smoothedEnergy ? 0.14 : 0.045;
      smoothedEnergy += (targetEnergy - smoothedEnergy) * energyLerp;

      smoothedPointerX += (pointerOffsetRef.current.x - smoothedPointerX) * 0.08;
      smoothedPointerY += (pointerOffsetRef.current.y - smoothedPointerY) * 0.08;
      smoothedScroll += (scrollProgressRef.current - smoothedScroll) * 0.08;

      // Advance shared drift time proportional to interaction momentum
      driftPhaseRef.current += dt * (0.25 + smoothedEnergy * 1.45);
      const t = driftPhaseRef.current;

      JIGSAW_SPECS.forEach((spec, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        // Accumulate rotation smoothly based on momentum so it never snaps back
        anglesRef.current[idx] += dt * spec.rotateSpeed * smoothedEnergy;

        const motionAmount = Math.min(smoothedEnergy, 1.25);
        const driftX =
          Math.sin(t * spec.freqX + spec.phase) * spec.ampX * motionAmount +
          smoothedPointerX * spec.parallaxDepth * 22 * Math.max(0.15, motionAmount);
        const driftY =
          Math.cos(t * spec.freqY + spec.phase * 1.3) * spec.ampY * motionAmount +
          smoothedPointerY * spec.parallaxDepth * 18 * Math.max(0.15, motionAmount) -
          smoothedScroll * spec.parallaxDepth * 26 * Math.max(0.2, motionAmount);

        const wobble = Math.sin(t * 1.15 + spec.phase) * spec.wobbleAmp * motionAmount;
        const rotDeg = anglesRef.current[idx] + wobble;
        const scale = 1 + Math.min(motionAmount, 1) * 0.06;
        const opacity =
          spec.baseOpacity + (spec.activeOpacity - spec.baseOpacity) * Math.min(motionAmount, 1);

        el.style.transform = `translate3d(${driftX.toFixed(2)}px, ${driftY.toFixed(2)}px, 0) rotate(${rotDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [interactionEnergyRef, pointerOffsetRef, scrollProgressRef, reducedMotion]);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none select-none z-[4] jigsaw-motion-layer"
      aria-hidden="true"
    >
      {JIGSAW_SPECS.map((spec, idx) => (
        <div
          key={spec.id}
          ref={el => {
            itemRefs.current[idx] = el;
          }}
          style={{
            opacity: spec.baseOpacity,
            transform: `translate3d(0px, 0px, 0) rotate(${spec.baseRotate}deg)`,
            willChange: 'transform, opacity',
          }}
          className={`absolute ${spec.positionClass} ${spec.sizeClass} drop-shadow-[0_0_18px_rgba(220,38,38,0.28)]`}
        >
          {spec.kind === 'spiral' ? (
            <JigsawSpiralSvg className="w-full h-full" strokeColor="#ef4444" />
          ) : spec.kind === 'gold' ? (
            <JigsawPieceSvg
              className="w-full h-full"
              strokeColor="#dfb15b"
              fillColor="rgba(223, 177, 91, 0.09)"
            />
          ) : spec.kind === 'spiral-piece' ? (
            <JigsawPieceSvg
              className="w-full h-full"
              strokeColor="#ef4444"
              fillColor="rgba(127, 29, 29, 0.2)"
              withSpiral
              spiralColor="#dfb15b"
            />
          ) : (
            <JigsawPieceSvg
              className="w-full h-full"
              strokeColor="#ef4444"
              fillColor="rgba(153, 27, 27, 0.16)"
            />
          )}
        </div>
      ))}
    </div>
  );
};
