const petals = [0, 72, 144, 216, 288];
const stamens = [20, 65, 110, 155, 200, 245, 290, 335];

export function Blossom({ delay = 0 }: { delay?: number }) {
  return (
    <g className="bloom" style={{ animationDelay: `${delay}s` }}>
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`} stroke="var(--petal-deep)">
          <path
            d="M0-2C-13-8-15-22-6-28L0-24 6-28C15-22 13-8 0-2Z"
            fill="var(--petal)"
            strokeWidth=".9"
          />
          <path d="M0-3V-12" strokeWidth="1.2" />
        </g>
      ))}
      {stamens.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0V-8" stroke="var(--rose)" strokeWidth=".8" />
          <circle cy="-9" r="1.4" fill="#e6b85c" />
        </g>
      ))}
    </g>
  );
}
