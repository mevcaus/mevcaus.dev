import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import './RouteLine.css';

interface RouteLineProps {
  stops: readonly string[];
  /** Shown above the line, and names the list for screen readers. */
  label: string;
}

// A line with one stop per step. It is an ordered list, so screen readers
// get the steps in order; the line, stops, and dot are drawn in CSS. The dot
// travels once, after the line is mostly on screen.
//
// Narrow screens fold the line into two rows that turn at the right edge:
// the first half runs left to right, the rest comes back right to left.
// Each stop gets its place across its row (--x, 0 to 1) here, since CSS
// can't count back. The fold assumes an even number of stops (the site's
// one route has eight), so the last stop lands on the left edge.
function RouteLine({ stops, label }: RouteLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const labelId = useId();
  const perRow = Math.ceil(stops.length / 2);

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
      <p id={labelId} className="route-label">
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
        <ol className="route-stops" role="list" aria-labelledby={labelId}>
          {stops.map((stop, i) => {
            const back = i >= perRow;
            const col = back ? 2 * perRow - 1 - i : i;
            const style = {
              '--i': i,
              '--x': col / (perRow - 1),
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
