import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import './RouteLine.css';

interface RouteLineProps {
  stops: readonly string[];
  label: string;
}

// A line with one stop per step. It is an ordered list, so screen readers
// get the steps in order; the line, stops, and dot are drawn in CSS. The dot
// travels once, after the line is mostly on screen.
function RouteLine({ stops, label }: RouteLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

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
    <div
      ref={ref}
      className={`route${started ? ' route--started' : ''}`}
      style={{ '--stops': stops.length } as CSSProperties}
    >
      {/* Safari drops list semantics when list-style is none, so say it. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
      <ol className="route-stops" role="list" aria-label={label}>
        {stops.map((stop, i) => (
          <li
            key={`${i}-${stop}`}
            className="route-stop"
            style={{ '--i': i } as CSSProperties}
          >
            {stop}
          </li>
        ))}
      </ol>
      <span className="route-dot" aria-hidden="true" />
    </div>
  );
}

export default RouteLine;
