const petals = [0, 1, 2, 3, 4, 5, 6];

export function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1300px] overflow-hidden">
      {petals.map((i) => (
        <span
          key={i}
          className={`petal ${i > 2 ? "max-sm:hidden" : ""}`}
          style={{
            right: 40 + i * 97,
            animationDuration: `${13 + i * 2.3}s`,
            animationDelay: `${3 + i * 2.1}s`,
          }}
        />
      ))}
    </div>
  );
}
