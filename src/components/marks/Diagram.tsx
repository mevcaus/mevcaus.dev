import type { DiagramSpec } from '../../data/diagrams';
import './Diagram.css';

const STOP_RADIUS = 4.5;

/** Draws a DiagramSpec at its own size, so the 12px labels never shrink.
    Hidden from screen readers: wherever a diagram is placed, the paragraph
    next to it tells the same story, so it would be heard twice. */
function Diagram({ spec }: { spec: DiagramSpec }) {
  return (
    <svg
      className="diagram"
      width={spec.width}
      height={spec.height}
      viewBox={`0 0 ${spec.width} ${spec.height}`}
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
      {spec.labels.map(({ x, y, text, note }) => (
        <text
          key={`${x},${y}`}
          className={note ? 'diagram-note' : 'diagram-label'}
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
