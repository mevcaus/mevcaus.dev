import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { foldStops } from './routeFold';
import './RouteLine.css';

interface RouteLineProps {
  stops: readonly string[];
  /** Shown above the line. Screen readers hear it once, right before the
      list (a list name too would make VoiceOver read it twice). */
  label: string;
}

// A line with one stop per step. It is an ordered list, so screen readers
// get the steps in order; the line, stops, and dot are drawn in CSS. The dot
// travels once, after the line is mostly on screen.
//
// Narrow screens fold the line into two rows that turn at the right edge.
// foldStops works out each stop's place in its row here, since CSS can't
// count back.
function RouteLine({ stops, label }: RouteLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const perRow = Math.ceil(stops.length / 2);
  const folded = foldStops(stops);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <p className="route-label">
        {label}
      </p>
      <div
        ref={ref}
        className={`route${started ? ' route--started' : ''}`}
        style={{ '--stops': stops.length, '--per-row': perRow } as CSSProperties}
      >
        {/* One chevron per leg of the bottom row, shown only when the line
            folds (RouteLine.css). First, so they paint under the stops and
            the dot. */}
        {Array.from({ length: perRow - 1 }, (_, leg) => (
          <span
            key={leg}
            className="route-arrow"
            style={{ '--leg': leg } as CSSProperties}
            aria-hidden="true"
          />
        ))}
        {/* Safari drops list semantics when list-style is none, so say it. */}
        <ol className="route-stops" role="list">
          {stops.map((stop, i) => {
            const { back, x, before, others } = folded[i];
            const style = {
              '--i': i,
              '--x': x,
              '--before': before,
              '--others': others,
            } as CSSProperties;
            return (
              <li
                key={`${i}-${stop}`}
                className={`route-stop${back ? ' route-stop--back' : ''}`}
                style={style}
              >
                {stop}
              </li>
            );
          })}
        </ol>
        <span className="route-dot" aria-hidden="true" />
      </div>
    </>
  );
}

export default RouteLine;
