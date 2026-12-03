import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface InfiniteCarouselRenderMeta {
  isActive: boolean;
  isDuplicate: boolean;
}

interface InfiniteCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number, meta: InfiniteCarouselRenderMeta) => React.ReactNode;
  /** Interval in milliseconds between automatic page transitions. */
  autoplayIntervalMs?: number;
  /** Duration in milliseconds of each page transition. */
  transitionDurationMs?: number;
  /** Accessible label for the carousel region. */
  ariaLabel?: string;
}

const SLOT_OFFSETS = [-2, -1, 0, 1, 2] as const;
const SWIPE_THRESHOLD_PX = 45;

function wrapIndex(virtualSlot: number, length: number): number {
  return ((virtualSlot % length) + length) % length;
}

export default function InfiniteCarousel<T>({
  items,
  renderItem,
  autoplayIntervalMs = 4500,
  transitionDurationMs = 520,
  ariaLabel = 'Projects 3D carousel',
}: InfiniteCarouselProps<T>) {
  const [virtualIndex, setVirtualIndex] = useState<number>(0);
  const [manualTick, setManualTick] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const containerRef = useRef<HTMLElement>(null);
  const isTransitioningRef = useRef<boolean>(false);
  const transitionTimerRef = useRef<number | null>(null);

  // Discrete touch/pointer swipe tracking
  const swipeStartXRef = useRef<number | null>(null);
  const swipeStartYRef = useRef<number | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);
  const suppressClickTimerRef = useRef<number | null>(null);

  // Observe whether the Projects carousel is visible in the viewport.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause autoplay when the browser tab is hidden.
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Respect prefers-reduced-motion.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Clean up timers on unmount.
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
    };
  }, []);

  const performStep = useCallback(
    (direction: 1 | -1) => {
      if (items.length <= 1 || isTransitioningRef.current) return;

      if (!prefersReducedMotion) {
        isTransitioningRef.current = true;
        if (transitionTimerRef.current !== null) {
          window.clearTimeout(transitionTimerRef.current);
        }
        transitionTimerRef.current = window.setTimeout(() => {
          isTransitioningRef.current = false;
          transitionTimerRef.current = null;
        }, transitionDurationMs);
      }

      setVirtualIndex((prev) => prev + direction);
    },
    [items.length, prefersReducedMotion, transitionDurationMs]
  );

  const handleManualStep = useCallback(
    (direction: 1 | -1) => {
      if (items.length <= 1 || isTransitioningRef.current) return;
      performStep(direction);
      setManualTick((prev) => prev + 1);
    },
    [items.length, performStep]
  );

  // Automatic discrete page-by-page navigation while visible & tab active.
  // Intentionally does NOT pause on hover; resets timer on manual interaction.
  useEffect(() => {
    if (!isVisible || !isTabVisible || prefersReducedMotion || items.length <= 1) {
      return;
    }

    let timerId = 0;

    const scheduleNext = () => {
      timerId = window.setTimeout(() => {
        if (!isTransitioningRef.current) {
          performStep(1);
        }
        scheduleNext();
      }, autoplayIntervalMs);
    };

    scheduleNext();
    return () => window.clearTimeout(timerId);
  }, [autoplayIntervalMs, isTabVisible, isVisible, items.length, manualTick, performStep, prefersReducedMotion]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleManualStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleManualStep(1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    swipeStartXRef.current = e.clientX;
    swipeStartYRef.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null || swipeStartYRef.current === null) return;

    const dx = e.clientX - swipeStartXRef.current;
    const dy = e.clientY - swipeStartYRef.current;
    swipeStartXRef.current = null;
    swipeStartYRef.current = null;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      suppressNextClickRef.current = true;
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressNextClickRef.current = false;
        suppressClickTimerRef.current = null;
      }, 60);

      // Swiping left reveals the next card (right); swiping right reveals the previous card (left).
      handleManualStep(dx < 0 ? 1 : -1);
    }
  };

  const handlePointerCancel = () => {
    swipeStartXRef.current = null;
    swipeStartYRef.current = null;
  };

  if (items.length === 0) return null;

  const activeItemIndex = wrapIndex(virtualIndex, items.length);

  return (
    <section
      ref={containerRef}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="relative w-full select-none"
    >
      {/* 3D Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={(e) => {
          if (suppressNextClickRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        style={{ perspective: '1200px' }}
        className="relative w-full min-h-[450px] sm:min-h-[470px] md:min-h-[490px] overflow-hidden touch-pan-y [--spread:42%] sm:[--spread:58%] md:[--spread:66%]"
      >
        {SLOT_OFFSETS.map((slotOffset) => {
          const virtualSlot = virtualIndex + slotOffset;
          const itemIndex = wrapIndex(virtualSlot, items.length);
          const item = items[itemIndex];

          const isCenter = slotOffset === 0;
          const isImmediateNeighbor = Math.abs(slotOffset) === 1;
          const isHiddenBuffer = Math.abs(slotOffset) >= 2;

          // Hide duplicate slots if there is only 1 project
          if (items.length === 1 && !isCenter) return null;

          const scale = isCenter ? 1 : isImmediateNeighbor ? 0.84 : 0.68;
          const opacity = isCenter ? 1 : isImmediateNeighbor ? 0.45 : 0;
          const blurPx = prefersReducedMotion || isCenter ? 0 : isImmediateNeighbor ? 2 : 6;
          const rotateY = prefersReducedMotion ? 0 : slotOffset * -12;
          const zIndex = isCenter ? 30 : isImmediateNeighbor ? 20 : 10;
          const spreadFactor = isHiddenBuffer ? slotOffset * 0.82 : slotOffset;

          return (
            <div
              key={virtualSlot}
              aria-hidden={!isCenter || undefined}
              onClickCapture={(e) => {
                if (!isCenter) {
                  e.preventDefault();
                  e.stopPropagation();
                  if (isImmediateNeighbor) {
                    handleManualStep(slotOffset === 1 ? 1 : -1);
                  }
                }
              }}
              style={{
                zIndex,
                opacity,
                filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                transform: `translate3d(calc(-50% + ${spreadFactor} * var(--spread)), -50%, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                transition: prefersReducedMotion
                  ? 'none'
                  : `transform ${transitionDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${transitionDurationMs}ms ease, filter ${transitionDurationMs}ms ease`,
                pointerEvents: isHiddenBuffer ? 'none' : 'auto',
              }}
              className={`absolute left-1/2 top-1/2 w-[260px] sm:w-[360px] md:w-[420px] lg:w-[450px] rounded-sm will-change-transform ${isCenter
                ? 'bg-neutral-900/85 border border-neutral-600/60 shadow-[0_24px_60px_rgba(0,0,0,0.75)]'
                : 'bg-neutral-900/60 border border-neutral-800/60 shadow-[0_12px_30px_rgba(0,0,0,0.5)] cursor-pointer'
                }`}
            >
              {renderItem(item, itemIndex, {
                isActive: isCenter,
                isDuplicate: !isCenter,
              })}
            </div>
          );
        })}
      </div>

      {/* Left Arrow Button */}
      {/* {items.length > 1 && (
        <button
          type="button"
          onClick={() => handleManualStep(-1)}
          aria-label="Previous project"
          title="Previous project"
          className="absolute left-1 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-neutral-900/85 backdrop-blur-md border border-neutral-700/70 text-gray-300 hover:text-white hover:border-white hover:bg-neutral-800 hover:scale-105 active:scale-95 transition duration-300 flex items-center justify-center shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
      )} */}

      {/* Right Arrow Button */}
      {/* {items.length > 1 && (
        <button
          type="button"
          onClick={() => handleManualStep(1)}
          aria-label="Next project"
          title="Next project"
          className="absolute right-1 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-neutral-900/85 backdrop-blur-md border border-neutral-700/70 text-gray-300 hover:text-white hover:border-white hover:bg-neutral-800 hover:scale-105 active:scale-95 transition duration-300 flex items-center justify-center shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      )} */}

      {/* Subtle Slide Progress Indicator */}
      {items.length > 1 && (
        <div
          className="mt-4 flex items-center justify-center gap-2"
          aria-live="polite"
          aria-label={`Project ${activeItemIndex + 1} of ${items.length}`}
        >
          {items.map((_, idx) => {
            const isCurrent = idx === activeItemIndex;
            return (
              <span
                key={idx}
                aria-hidden="true"
                className={`h-1.5 rounded-full transition-all duration-300 ${isCurrent ? 'w-6 bg-white' : 'w-1.5 bg-neutral-600'
                  }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
