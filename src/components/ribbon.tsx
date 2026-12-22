export function Ribbon() {
  return (
    <div className="relative mt-10" aria-hidden="true">
      <div className="ribbon-line" />
      <svg
        viewBox="0 0 100 78"
        stroke="var(--rose)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="var(--petal)"
        className="bow"
      >
        <path d="M47 32C40 48 31 60 20 71L31 69 36 76C44 62 50 48 51 33ZM53 32C60 48 69 60 80 71L69 69 64 76C56 62 50 48 49 33Z" />
        <path d="M48 27C36 8 12 0 6 10 1 20 6 40 18 42 30 42 40 35 48 27ZM52 27C64 8 88 0 94 10 99 20 94 40 82 42 70 42 60 35 52 27Z" />
        <path
          d="M46 27C34 20 22 17 14 20M46 29C36 31 28 33 20 32M54 27C66 20 78 17 86 20M54 29C64 31 72 33 80 32"
          fill="none"
          strokeLinecap="round"
          opacity=".7"
        />
        <rect x="44" y="20" width="12" height="15" rx="5" fill="var(--petal-deep)" />
      </svg>
    </div>
  );
}
