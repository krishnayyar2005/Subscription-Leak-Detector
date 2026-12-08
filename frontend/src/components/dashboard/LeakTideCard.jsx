import { useEffect, useRef } from 'react';
import { useCurrency } from '../../hooks/useCurrency.js';

// 1 = original speed of the old app, which felt too fast; 0.5 gives roughly 7-10 seconds per wave cycle; lower = slower, higher = faster.
const WAVE_SPEED_SCALE = 0.5;

// Builds a closed SVG path string for a composite dual-sine wave at elapsed time t (seconds).
function createWavePath(t, w, h, baseAmps, speed, phase, baseHeight) {
  let d = '';
  const step = 20;
  for (let x = 0; x <= w; x += step) {
    const y =
      baseHeight +
      Math.sin((x / w) * Math.PI * baseAmps[0] - t * speed + phase) * 25 +
      Math.sin((x / w) * Math.PI * baseAmps[1] - t * speed * 0.7) * 12;
    if (x === 0) d += `M0,${y} `;
    else d += `L${x},${y} `;
  }
  d += `L${w},${h} L0,${h} Z`;
  return d;
}

// Full-width Leak Tide ratio card with dual SVG wave graphic (copied 1:1 from old_frontend/dashboard/dashboard.html & js/script.js).
export default function LeakTideCard({ monthlyTotal, totalLeak }) {
  const { formatMoney } = useCurrency();
  const waveContainerRef = useRef(null);
  const redPathRef = useRef(null);
  const greenPathRef = useRef(null);

  const leakPct = monthlyTotal > 0 ? Math.round((totalLeak / monthlyTotal) * 100) : 0;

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

      if (redPathRef.current && greenPathRef.current) {
        redPathRef.current.setAttribute(
          'd',
          createWavePath(t, 1200, 120, [4, 6], 1.2 * WAVE_SPEED_SCALE, 0, 45)
        );
        greenPathRef.current.setAttribute(
          'd',
          createWavePath(t, 1200, 120, [5, 7], 1.8 * WAVE_SPEED_SCALE, Math.PI, 60)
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
    <div className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-xl shadow-[6px_6px_0px_#1a1a28] overflow-hidden flex flex-col">
      <div className="p-space-lg border-b-2 border-on-surface flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-low">
        <div className="flex items-center gap-space-md">
          <div className="p-2.5 bg-primary-container text-on-primary border-2 border-on-surface rounded-lg shadow-[2px_2px_0px_#1a1a28]">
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
            <span className="bg-surface-container-lowest px-2 py-1 rounded border border-on-surface shadow-[1px_1px_0px_#1a1a28]">
              OPTIMAL ZONE (&lt;10%)
            </span>
            <span className="bg-tertiary-fixed text-on-tertiary-fixed px-2 py-1 rounded border border-on-surface shadow-[1px_1px_0px_#1a1a28]">
              CURRENT TIDE: 24.5%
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
          className="w-[200%] sm:w-[150%] absolute bottom-0 left-0 h-40 opacity-70 text-tertiary-container fill-current translate-x-[-20%]"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            ref={redPathRef}
            d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,60 L1200,120 L0,120 Z"
          ></path>
        </svg>

        <div
          id="leak-tide-fill"
          style={{
            height: `${leakPct}%`,
            width: '100%',
            position: 'absolute',
            bottom: 0,
            transition: 'height 0.5s ease-out',
          }}
        >
          <svg
            id="leak-tide-wave-green"
            className="w-[200%] sm:w-[150%] absolute bottom-0 left-0 h-32 text-secondary-container fill-current mix-blend-multiply opacity-90"
            preserveAspectRatio="none"
            viewBox="0 0 1200 120"
          >
            <path
              ref={greenPathRef}
              d="M0,30 C200,100 450,10 700,70 C950,130 1100,20 1200,40 L1200,120 L0,120 Z"
            ></path>
          </svg>
        </div>
      </div>

      <div className="p-space-lg bg-surface-container-lowest flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
        <div className="flex flex-wrap items-center gap-space-lg">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-secondary-container border border-on-surface"></span>
            <span className="font-label-md text-label-md text-on-surface font-semibold">
              Healthy spend ($1,382.50/mo)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-tertiary-container border border-on-surface"></span>
            <span className="font-label-md text-label-md text-on-surface font-semibold">
              Amount leaking (<span id="leak-tide-amount">{formatMoney(totalLeak)}</span>/mo)
            </span>
          </div>
        </div>
        <div className="flex items-center gap-space-sm w-full sm:w-auto">
          <button
            className="w-full sm:w-auto px-4 py-2 bg-secondary text-on-secondary font-label-lg text-label-lg rounded-lg border-2 border-on-surface shadow-[3px_3px_0px_#1a1a28] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#1a1a28] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-1.5"
            type="button"
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            Plug Leaks Immediately
          </button>
        </div>
      </div>
    </div>
  );
}
