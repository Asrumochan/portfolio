/** Hexagonal "AP" insignia used in the navbar and footer. */
function BrandMark() {
  return (
    <span className="nav-logo" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path
          d="M20 2.5 35.16 11.25v17.5L20 37.5 4.84 28.75v-17.5z"
          style={{ stroke: "var(--accent)" }}
          strokeWidth="1.5"
        />
        <path
          d="M20 7.5 30.83 13.75v12.5L20 32.5 9.17 26.25v-12.5z"
          style={{ stroke: "var(--accent-2)" }}
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>
      <span className="nav-logo-text">AP</span>
    </span>
  );
}

export default BrandMark;
