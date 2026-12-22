export function PromptrPreview() {
  return (
    <div className="relative h-[180px] text-[14px] sm:h-[270px] sm:text-[17px]" aria-hidden="true">
      <div className="absolute top-[26px] left-1/2 h-[270px] w-[240px] -translate-x-1/2 rounded-[12px] border border-line bg-card px-4 py-3 sm:top-[38px] sm:w-[320px] sm:px-5 sm:py-4">
        <div className="mb-[9px] h-8 border-b sm:h-10 border-line">
          <span className="typing">review</span>
        </div>
        <p className="prompt prompt-gone">Write a test plan</p>
        <p className="prompt">Review this pull request</p>
        <p className="prompt prompt-gone">Explain this error</p>
        <p className="prompt">Review my SQL query</p>
      </div>
    </div>
  );
}

const code = ["function reverse(list) {", "  let prev = null", "  while (list) {", "    list = list.next"];

function Person({ color, late }: { color: string; late?: boolean }) {
  return (
    <div
      className="speaker grid h-[54px] sm:h-[88px] place-items-center rounded-[9px] border border-line bg-card"
      style={{ animationDelay: late ? "-2s" : undefined }}
    >
      <svg viewBox="0 0 30 34" className="h-8 sm:h-12" fill={color}>
        <circle cx="15" cy="8" r="7.500" />
        <path d="M0 33C0 23 6 18 15 18S30 23 30 33Z" />
      </svg>
    </div>
  );
}

export function PanellyPreview() {
  return (
    <div className="flex h-[180px] gap-3 px-[22px] pt-[26px] sm:h-[270px] sm:gap-4 sm:px-9 sm:pt-[38px]" aria-hidden="true">
      <div className="flex w-[84px] shrink-0 flex-col gap-[9px] sm:w-[124px] sm:gap-3">
        <Person color="var(--petal-deep)" />
        <Person color="#b7a8dd" late />
      </div>
      <div className="h-[117px] min-w-0 flex-1 sm:h-[188px] overflow-hidden rounded-[9px] border border-line bg-card p-3 font-mono text-[11px] sm:p-5 sm:text-[14px] leading-[1.9]">
        {code.map((line, i) => (
          <p key={line} className="code-line" style={{ animationDelay: `${i * 0.9}s` }}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
