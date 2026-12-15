import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import './RouteLine.css';

interface RouteLineProps {
  stops: readonly string[];
  label: string;
  /** Show the label above the line too, not only to screen readers. */
  showLabel?: boolean;
}

// A line with one stop per step. It is an ordered list, so screen readers
// get the steps in order; the line, stops, and dot are drawn in CSS. The dot
// travels once, after the line is mostly on screen.
//
// Narrow screens fold the line into two rows that turn at the right edge:
// the first half runs left to right, the rest comes back right to left.
// Each stop gets its place across its row (--x, 0 to 1) here, since CSS
// can't count back. The fold assumes an even number of stops (both routes
// on the site have eight), so the last stop lands on the left edge.
function RouteLine({ stops, label, showLabel = false }: RouteLineProps) {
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
      {showLabel && (
        <p id={labelId} className="route-label">
          {label}
        </p>
      )}
      <div
        ref={ref}
        className={`route${started ? ' route--started' : ''}`}
        style={{ '--stops': stops.length, '--per-row': perRow } as CSSProperties}
      >
        {/* Safari drops list semantics when list-style is none, so say it. */}
        <ol
          className="route-stops"
          role="list"
          aria-label={showLabel ? undefined : label}
          aria-labelledby={showLabel ? labelId : undefined}
        >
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
