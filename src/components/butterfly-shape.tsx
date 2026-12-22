export function ButterflyShape({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 26 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`overflow-visible ${className ?? ""}`}
    >
      <path
        className="wings"
        fill="currentColor"
        fillOpacity=".5"
        stroke="currentColor"
        d="M13 11C10 4 4 1 1.500 3.500 0 7 4 12.500 13 12.500ZM13 12.500C7 12.500 3.500 15 4.500 19 6 22.500 11.500 20 13 13.500ZM13 11C16 4 22 1 24.500 3.500 26 7 22 12.500 13 12.500ZM13 12.500C19 12.500 22.500 15 21.500 19 20 22.500 14.500 20 13 13.500Z"
      />
      <path
        d="M13 8.500V17M13 8.500C12.500 6 11.500 4.500 10 3.500M13 8.500C13.500 6 14.500 4.500 16 3.500"
        stroke="var(--ink)"
        strokeOpacity=".8"
      />
    </svg>
  );
}
