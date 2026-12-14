// Two stops joined by a line, the last one filled. Same drawing as the
// favicon. Decorative: the link around it carries the name.
function RouteGlyph() {
  return (
    <svg
      className="route-glyph"
      viewBox="0 0 32 32"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
    >
      <line
        x1="10.5"
        y1="21.5"
        x2="19"
        y2="13"
        stroke="currentColor"
        strokeWidth="3"
      />
      <circle
        cx="8"
        cy="24"
        r="4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <circle cx="23" cy="9" r="6" fill="var(--accent)" />
    </svg>
  );
}

export default RouteGlyph;
