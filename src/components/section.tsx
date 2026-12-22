export function Section({
  id,
  title,
  wide = false,
  children,
}: {
  id: string;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-20 sm:mt-24">
      <h2
        id={`${id}-title`}
        className="rise font-serif text-[30px] leading-tight tracking-[-.015em] text-rose-ink italic sm:text-[36px]"
      >
        {title}
      </h2>
      {wide ? children : <div className="mt-6 sm:mt-8">{children}</div>}
    </section>
  );
}
