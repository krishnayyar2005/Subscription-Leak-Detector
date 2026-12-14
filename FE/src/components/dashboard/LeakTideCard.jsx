import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency.js';

// 1 = original speed of the old app, which felt too fast; 0.5 gives roughly 7-10 seconds per wave cycle; lower = slower, higher = faster.
const WAVE_SPEED_SCALE = 0.5;

// Tide level & swell bounds driven by budget utilization (or leak % when no budget is set).
const SVG_WIDTH = 1200;
const SVG_HEIGHT = 208;        // matches sm:h-52 (208px) graph box so bottom=0 stays anchored with zero gap
const LOW_MIN = 0.12;          // minimum water level so 0% / tiny leaks still show visible water at bottom
const LOW_MAX = 0.34;          // level at budget / 15% leak ceiling line
const MAX_LEVEL = 0.72;        // clamped strictly < 1 so wave crests stay inside the box below header pills
const LEAK_CEILING_PCT = 15;   // used only when no budget is set: 15% leak = the ceiling line

// Computes normalized water level [LOW_MIN..MAX_LEVEL] and wave swell from spend, budget, and leak %.
function computeTide(monthlyTotal, budget, leakPct) {
  let level;

  if (budget > 0) {
    const ratio = Number.isFinite(monthlyTotal / budget) && monthlyTotal > 0 ? monthlyTotal / budget : 0;
    level =
      ratio <= 1
        ? LOW_MIN + (LOW_MAX - LOW_MIN) * ratio
        : LOW_MAX + (MAX_LEVEL - LOW_MAX) * Math.min((ratio - 1) / 0.5, 1);
  } else {
    const safePct = Number.isFinite(leakPct) && leakPct > 0 ? leakPct : 0;
    level =
      safePct <= LEAK_CEILING_PCT
        ? LOW_MIN + (LOW_MAX - LOW_MIN) * (safePct / LEAK_CEILING_PCT)
        : LOW_MAX +
          (MAX_LEVEL - LOW_MAX) * Math.min((safePct - LEAK_CEILING_PCT) / (100 - LEAK_CEILING_PCT), 1);
  }

  level = Math.min(Math.max(level, LOW_MIN), MAX_LEVEL);

  const normalized = Math.min(Math.max((level - LOW_MIN) / (MAX_LEVEL - LOW_MIN), 0), 1);
  const swell = 0.7 + 0.5 * normalized;

  return { level, swell };
}

// Builds a closed SVG path anchored flush to the bottom edge (y = h) of the viewBox.
function createWavePath(t, w, h, baseAmps, speed, phase, baseHeight, amplitudeScale = 1) {
  let d = '';
  const step = 20;
  for (let x = 0; x <= w; x += step) {
    const rawY =
      baseHeight +
      Math.sin((x / w) * Math.PI * baseAmps[0] - t * speed + phase) * 16 * amplitudeScale +
      Math.sin((x / w) * Math.PI * baseAmps[1] - t * speed * 0.7) * 7 * amplitudeScale;
    const y = Math.max(8, Math.min(h - 4, rawY));
    if (x === 0) d += `M0,${y} `;
    else d += `L${x},${y} `;
  }
  d += `L${w},${h} L0,${h} Z`;
  return d;
}

// Full-width Leak Tide ratio card with dual SVG wave graphic (copied 1:1 from old_frontend/dashboard/dashboard.html & js/script.js).
export default function LeakTideCard({ monthlyTotal, totalLeak, budget }) {
  const navigate = useNavigate();
  const { formatMoney } = useCurrency();
  const waveContainerRef = useRef(null);
  const redPathRef = useRef(null);
  const greenPathRef = useRef(null);

  const safeTotal = monthlyTotal || 0;
  const safeLeak = totalLeak || 0;
  const healthySpend = Math.max(0, safeTotal - safeLeak);
  const leakPct = safeTotal > 0 ? Math.round((safeLeak / safeTotal) * 100) : 0;
  const leakPctExact = safeTotal > 0 ? ((safeLeak / safeTotal) * 100).toFixed(1) : '0.0';
  const { level, swell } = computeTide(safeTotal, budget, leakPct);

  const redBaseY = SVG_HEIGHT * (1 - level);
  const greenBaseY = Math.min(redBaseY + 14, SVG_HEIGHT - 12);
  const initialRedD = createWavePath(0, SVG_WIDTH, SVG_HEIGHT, [4, 6], 1.2 * WAVE_SPEED_SCALE, 0, redBaseY, swell);
  const initialGreenD = createWavePath(
    0,
    SVG_WIDTH,
    SVG_HEIGHT,
    [5, 7],
    1.8 * WAVE_SPEED_SCALE,
    Math.PI,
    greenBaseY,
    swell
  );

  const targetSwellRef = useRef(swell);
  const currentSwellRef = useRef(swell);
  const targetLevelRef = useRef(level);
  const currentLevelRef = useRef(level);

  useEffect(() => {
    targetSwellRef.current = swell;
    targetLevelRef.current = level;
  }, [swell, level]);

  useEffect(() => {
    // Respect reduced motion preference by keeping the static initial SVG paths.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let rafId = null;
    let startTime = null;
    let elapsedBeforePause = 0;

    const animateWaves = (now) => {
      if (startTime === null) {
        startTime = now - elapsedBeforePause;
      }
      const t = (now - startTime) / 1000;

      // Smoothly ease wave level & amplitude toward the current target tide.
      currentSwellRef.current += (targetSwellRef.current - currentSwellRef.current) * 0.04;
      currentLevelRef.current += (targetLevelRef.current - currentLevelRef.current) * 0.08;
      const amplitudeScale = currentSwellRef.current;
      const redY = SVG_HEIGHT * (1 - currentLevelRef.current);
      const greenY = Math.min(redY + 14, SVG_HEIGHT - 12);

      if (redPathRef.current && greenPathRef.current) {
        redPathRef.current.setAttribute(
          'd',
          createWavePath(
            t,
            SVG_WIDTH,
            SVG_HEIGHT,
            [4, 6],
            1.2 * WAVE_SPEED_SCALE,
            0,
            redY,
            amplitudeScale
          )
        );
        greenPathRef.current.setAttribute(
          'd',
          createWavePath(
            t,
            SVG_WIDTH,
            SVG_HEIGHT,
            [5, 7],
            1.8 * WAVE_SPEED_SCALE,
            Math.PI,
            greenY,
            amplitudeScale
          )
        );
      }

      rafId = window.requestAnimationFrame(animateWaves);
    };

    const startLoop = () => {
      if (rafId === null) {
        startTime = null;
        rafId = window.requestAnimationFrame(animateWaves);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        if (startTime !== null) {
          elapsedBeforePause = performance.now() - startTime;
        }
      }
    };

    // Pause the animation loop while the wave card is scrolled off-screen.
    const container = waveContainerRef.current;
    let observer = null;
    if (container && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver((entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      });
      observer.observe(container);
    } else {
      startLoop();
    }

    return () => {
      observer?.disconnect();
      stopLoop();
    };
  }, []);

  return (
    <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_var(--shadow-color)] overflow-hidden flex flex-col">
      <div className="p-space-lg border-b-2 border-on-surface flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-low">
        <div className="flex items-center gap-space-md">
          <div className="p-2.5 bg-primary-container text-on-primary border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_var(--shadow-color)]">
            <span className="material-symbols-outlined text-2xl leading-none">water</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-headline-md text-headline-md text-on-surface uppercase tracking-tight">
                Leak Tide
              </h2>
              <span className="px-2 py-0.5 bg-tertiary-container text-on-error font-label-sm text-label-sm rounded border border-on-surface font-bold tracking-widest animate-pulse">
                LEAKING
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Real-time ratio of productive versus duplicate/unallocated spend
            </p>
          </div>
        </div>
        <div className="flex items-baseline gap-2 self-start md:self-auto">
          <span
            className="font-display text-display text-tertiary font-bold"
            id="leak-tide-percentage"
          >
            {`${leakPct}%`}
          </span>
          <span className="font-label-lg text-label-lg text-on-surface-variant uppercase font-bold">
            of total burn
          </span>
        </div>
      </div>

      <div
        ref={waveContainerRef}
        className="relative w-full h-44 sm:h-52 bg-surface-container overflow-hidden border-b-2 border-on-surface flex items-end"
      >
        <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none z-20">
          <div className="flex justify-between items-center text-label-sm font-label-sm text-on-surface font-bold tracking-wider">
            <span className="bg-surface-container-lowest px-2 py-1 rounded border border-on-surface shadow-[1px_1px_0px_var(--shadow-color)]">
              OPTIMAL ZONE (&lt;10%)
            </span>
            <span className="bg-tertiary-fixed text-on-tertiary-fixed px-2 py-1 rounded border border-on-surface shadow-[1px_1px_0px_var(--shadow-color)]">
              {`CURRENT TIDE: ${leakPctExact}%`}
            </span>
          </div>
          <div className="border-b-2 border-dashed border-tertiary w-full relative mb-14">
            <span className="absolute -top-3.5 right-4 bg-tertiary-container text-on-error px-2 py-0.5 rounded text-label-sm font-label-sm font-bold border border-on-surface">
              CRITICAL CEILING: 15%
            </span>
          </div>
        </div>

        <svg
          id="leak-tide-wave-red"
          className="w-[200%] sm:w-[150%] absolute left-0 bottom-0 h-full opacity-70 text-tertiary-container fill-current translate-x-[-20%] motion-reduce:transition-none"
          preserveAspectRatio="none"
          viewBox="0 0 1200 208"
        >
          <path ref={redPathRef} d={initialRedD}></path>
        </svg>

        <div
          id="leak-tide-fill"
          style={{
            height: '100%',
            width: '100%',
            position: 'absolute',
            bottom: 0,
            transition: 'height 0.5s ease-out',
          }}
        >
          <svg
            id="leak-tide-wave-green"
            className="w-[200%] sm:w-[150%] absolute left-0 bottom-0 h-full text-secondary-container fill-current mix-blend-multiply opacity-90 motion-reduce:transition-none"
            preserveAspectRatio="none"
            viewBox="0 0 1200 208"
          >
            <path ref={greenPathRef} d={initialGreenD}></path>
          </svg>
        </div>
      </div>

      <div className="p-space-lg bg-surface-container-lowest flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
        <div className="flex flex-wrap items-center gap-space-lg">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-secondary-container border border-on-surface"></span>
            <span className="font-label-md text-label-md text-on-surface font-semibold">
              {`Healthy spend (${formatMoney(healthySpend)}/mo)`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-tertiary-container border border-on-surface"></span>
            <span className="font-label-md text-label-md text-on-surface font-semibold">
              Amount leaking (<span id="leak-tide-amount">{formatMoney(safeLeak)}</span>/mo)
            </span>
          </div>
        </div>
        <div className="flex items-center gap-space-sm w-full sm:w-auto">
          <button
            className="w-full sm:w-auto px-4 py-2 bg-secondary text-on-secondary font-label-lg text-label-lg rounded-lg border-2 border-on-surface shadow-[3px_3px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_var(--shadow-color)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-1.5"
            type="button"
            onClick={() => navigate('/overlaps')}
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            Plug Leaks Immediately
          </button>
        </div>
      </div>
    </div>
  );
}
