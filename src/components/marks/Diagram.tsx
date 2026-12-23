import type { DiagramSpec } from '../../data/diagrams';
import './Diagram.css';

const STOP_RADIUS = 4.5;

/** Draws a DiagramSpec at its own size: one unit is 1/16rem, so at the
    default 16px it's exactly the spec's px, and it grows with the reader's
    font size. Where that's too wide for the column, max-width scales it
    back, never below the spec's size on a 320px phone or wider (that
    relies on the gutters staying px, which leaves 288px at 320).
    Hidden from screen readers: wherever a diagram is placed, the paragraph
    next to it tells the same story, so it would be heard twice. */
function Diagram({ spec }: { spec: DiagramSpec }) {
  return (
    <svg
      className="diagram"
      width={spec.width}
      height={spec.height}
      viewBox={`0 0 ${spec.width} ${spec.height}`}
      style={{ width: `${spec.width / 16}rem` }}
      aria-hidden="true"
      focusable="false"
    >
      {spec.lines.map((d) => (
        <path key={d} className="diagram-line" d={d} />
      ))}
      {spec.dashed?.map((d) => (
        <path key={d} className="diagram-line diagram-dashed" d={d} />
      ))}
      {spec.stops.map(({ x, y, filled }) => (
        <circle
          key={`${x},${y}`}
          className={filled ? 'diagram-dot' : 'diagram-stop'}
          cx={x}
          cy={y}
          r={STOP_RADIUS}
        />
      ))}
      {spec.labels.map(({ x, y, text, ink }) => (
        <text
          key={`${x},${y}`}
          className={ink ? `diagram-label diagram-${ink}` : 'diagram-label'}
          x={x}
          y={y}
        >
          {text}
        </text>
      ))}
    </svg>
  );
}

export default Diagram;
