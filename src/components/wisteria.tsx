const strands = [
  { x: 40, y: 34, length: 8, delay: 0.5 },
  { x: 118, y: 46, length: 12, delay: 0.7 },
  { x: 196, y: 40, length: 7, delay: 0.9 },
  { x: 268, y: 52, length: 14, delay: 0.6 },
  { x: 352, y: 38, length: 9, delay: 1 },
  { x: 430, y: 30, length: 12, delay: 0.8 },
  { x: 506, y: 18, length: 6, delay: 1.1 },
];

const tones = ["#cdbff0", "#b7a8dd", "#e2d8f8", "var(--petal)"];

export function Wisteria() {
  return (
    <svg
      viewBox="0 0 560 320"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-16 right-0 w-[78vw] max-w-[760px] overflow-visible sm:top-0 sm:w-[54vw]"
    >
      <path
        d="M580 6C500 12 470 34 400 34 320 34 300 58 230 48 150 36 90 52 10 26"
        pathLength={1}
        className="twig"
        strokeWidth="4"
      />
      {strands.map((s, i) => (
        <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
          <g className="hang" style={{ animationDelay: `${-i * 1.3}s` }}>
            <path d={`M0 0V${s.length * 14}`} stroke="var(--leaf)" strokeWidth="1.6" />
            {Array.from({ length: s.length }, (_, row) => {
              const spread = Math.round(21 * Math.sin(Math.PI * Math.min(0.92, 0.3 + (row / s.length) * 0.68)));
              return [-1, 0, 1].map((side) => (
                <g key={`${row}${side}`} transform={`translate(${side * spread + ((row * 7 + i * 3) % 7) - 3} ${row * 14 + 16 + side * 5}) rotate(${side * -38 + ((row * 23) % 30) - 15}) scale(${(1 - (row / s.length) * 0.45).toFixed(2)})`}>
                  <path
                    className="bloom"
                    style={{ animationDelay: `${(s.delay + row * 0.07).toFixed(2)}s` }}
                    d="M0 11C-11 4-13-8-6-10-2-11 0-7 0-5 0-7 2-11 6-10 13-8 11 4 0 11Z"
                    fill={tones[(row + side + i + 4) % 4]}
                    stroke="#a897d3"
                    strokeOpacity=".5"
                    strokeWidth=".7"
                  />
                </g>
              ));
            })}
          </g>
        </g>
      ))}
    </svg>
  );
}
